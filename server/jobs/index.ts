// The Jobs section (/jobs): long work that sessions run in the background, all in one place (shared/jobs.ts). This
// capability gathers it, follows its progress, estimates the time left, keeps what ended for a week, decides when a job
// run with the `job` command may start, serves the page (/api/jobs) and the command (/agent/jobs), sorts the work by its
// tags, gives every session's shell the command's address and token and the marks of its agent, takes in as jobs the
// work an agent left running on its own (detached.ts), and has the SLURM jobs agents submit followed (slurm.ts).
import fs from 'node:fs';
import path from 'node:path';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { pickMetric, type SessionWork } from '../../shared/doing.ts';
import { commandSig } from '../../shared/job-progress.ts';
import { JOB_ENDED, normalTags, type JobCounts, type JobEntry, type JobGo, type JobLog, type JobRegister, type JobRegistered, type JobReport, type JobServerSet, type JobSlurmAdd, type JobSlurmAdded, type JobsList, type JobsQuery, type JobTagsSet } from '../../shared/jobs.ts';
import { AuthManager, HttpError } from '../auth.ts';
import { ancestorsOf } from '../children/family.ts';
import { paths } from '../config.ts';
import { redact } from '../connections/vault.ts';
import { files } from '../experiments/local.ts';
import { runView } from '../experiments/api.ts';
import { getEvaluation } from '../experiments/evaluations.ts';
import { stopRun } from '../experiments/queue.ts';
import { awayIds, getRun, runFolder } from '../experiments/records.ts';
import type { Deps, Feature } from '../features/types.ts';
import type { TimelineItem } from '../../shared/types.ts';
import { allSpaces } from '../spaces/index.ts';
import { plain, readTail, readTaskLog, taskOutputPath } from '../tasklog.ts';
import { jobsRunOf, signedIn } from './auth.ts';
import { detachedRoots, listProcesses, servesLoopback, tcpListeners, workOf, type Proc } from './detached.ts';
import { jobsCommandEnv, marksEnv } from './env.ts';
import { cut, Gatherer, sessionHref, sessionInfo, type Observed, type Seen } from './gather.ts';
import { doneAt, folderProjects, onlyProjects, onlySession, projectIds, withProject } from './projects.ts';
import { adopt, adoptFound, checkRunners, logOfJob, pendingDeps, register, report, save, schedule, stopRegistered, waitingWords } from './schedule.ts';
import { activeRegistered, countTags, endedRows, entryId, forgetItemTags, forgetSeen, getRegistered, getSeen, hideEnded, historyMs, isEnded, itemTags, jobKey, jobsSchema, prune, saveSeen, setItemTags, tagKnown, tagsInUse, withTags, type Registered } from './store.ts';
import { SlurmJobs, type SlurmOptions } from './slurm.ts';
import { confidentialSession, HelperTags, helperTagger, type TagWork } from './tags.ts';
import { estimateRunning, Watcher } from './watch.ts';

const LOG_BYTES = 64 << 10;
const PRUNE_EVERY_MS = 3600_000;
/** Sessions change often while agents work: however often, they are looked at once in this long. */
const POKE_MS = 1000;
const NO_OUTPUT = 'This job has no output to show.';
/** How many tags in use a list holds, and a registration names. */
const LISTED_TAGS = 50;
const NAMED_TAGS = 12;

export interface JobsOptions {
  /** Between looks while something runs or waits, and while nothing does. */
  tickMs?: number;
  idleMs?: number;
  /** The longest GET /agent/jobs/:id/go holds its answer. */
  pollMs?: number;
  /** From asking a command to end to killing it. */
  killMs?: number;
  /** Picks tags for work that has none (default: the helper model). */
  tagWork?: TagWork;
  /** Following SLURM jobs (slurm.ts). */
  slurm?: SlurmOptions;
}

export interface Jobs extends Feature {
  /** Looks once: runners gone, jobs to start, what runs and what ended; tells the pages new counts. */
  tick(now?: number): Observed;
  list(ended?: number, now?: number): JobsList;
  stop(): void;
  /** The SLURM jobs followed (the tests'). */
  slurm(): SlurmJobs;
}

/** Who a request to /agent/jobs is: a session's run (`live` while its agent process is there), or someone signed in. */
interface Caller {
  session?: string;
  runId?: string;
  live: boolean;
}

/** The capability; a function so a test can give it deps and times of its own. */
export function createJobs(o: JobsOptions = {}): Jobs {
  const tickMs = o.tickMs ?? 5000;
  const idleMs = o.idleMs ?? 30_000;
  const pollMs = o.pollMs ?? 25_000;
  const killMs = o.killMs ?? 10_000;
  let d: Deps;
  let gather: Gatherer;
  let helperTags: HelperTags;
  let slurm: SlurmJobs;
  const watcher = new Watcher();
  /** What was at work at the last look, to notice what ended without saying so. */
  let before = new Map<string, Seen>();
  /** Hydor subagents stopped from here, by session. */
  const stoppedChildren = new Set<string>();
  /** The `job` commands waiting to hear whether to start. */
  const waiters = new Map<string, Set<() => void>>();
  let counts: JobCounts = { running: 0, queued: 0 };
  /** By session: its jobs and runs of Experiments that wait or run (SessionSummary.jobs, less jobTasks still running). */
  let bySession = new Map<string, number>();
  /**
   * By session: its background tasks that run one of those jobs (`job run` as a command of its own), at the last look.
   * Each counts among its background tasks while it runs, so its job is not counted twice; whether it still runs is
   * asked as the summary is made, so a job counts from the moment its task ends, not from the next look (a moment
   * between, with neither counted, showed the session as Ready and let its "Finished" notice go out).
   */
  let jobTasks = new Map<string, Set<string>>();
  /** By session: the jobs and runs at work for the list's line (SessionSummary.work), and each session's metric as last shown, for its trend. */
  let workBy = new Map<string, SessionWork>();
  type DependencyJob = Pick<JobEntry, 'id' | 'name' | 'state' | 'exitUnknown'>;
  let dependenciesBySession = new Map<string, DependencyJob[]>();
  const metricSeen = new Map<string, { name: string; value: number; trend?: 'up' | 'down' }>();
  /**
   * The session of each run of an agent, as it became known: a new Codex thread's processes carry only their run. A run's
   * work is found within a look or two of its end, so the newest few thousand runs are plenty.
   */
  const runKeys = new Map<string, string>();
  const knowRun = (run: string, key: string) => {
    runKeys.delete(run);
    runKeys.set(run, key);
    if (runKeys.size > 2000) runKeys.delete(runKeys.keys().next().value!);
  };
  let timer: NodeJS.Timeout | null = null;
  let poking: NodeJS.Timeout | null = null;
  let started = false;
  let prunedAt = 0;

  const wake = (id: string) => {
    for (const fn of waiters.get(id) ?? []) fn();
  };

  // ---- looking -----------------------------------------------------------------------------------------------------------

  /** Keeps something that ended, with what its output said last. */
  function record(s: Seen, now: number) {
    const id = s.entry.id;
    const read = s.file ? watcher.read(id, s.file, now) : watcher.get(id);
    const entry: JobEntry = { ...s.entry, stoppable: undefined, endedAt: s.entry.endedAt ?? now, progress: s.progress ?? read?.progress, lastLine: read?.lastLine };
    saveSeen(d.db, entry, s.sig);
  }

  /** How something that was at work at the last look, and is neither at work nor listed as ended, ended. */
  function vanished(was: Seen, seen: Observed, now: number) {
    const { id, kind } = was.entry;
    if (kind === 'experiment') {
      const run = gather.runEnded(id);
      if (run) record(run, now);
    } else if (kind === 'hydor-subagent') {
      const key = id.slice('child:'.length);
      record(gather.childEnded(was, seen.work, stoppedChildren.delete(key), now), now);
    } else if (was.task && !seen.hidden.has(id)) {
      const there = was.task.external || seen.work.some((w) => w.key === was.task!.key && w.status !== 'exited' && w.status !== 'error');
      // Without a word of how it went, it says nothing about how long the command takes.
      const entry: JobEntry = { ...was.entry, state: there ? 'done' : 'stopped', ...(there ? { exitUnknown: true } : {}), reason: there ? 'It ended; how is not known' : 'Its session’s agent stopped', endedAt: now };
      record({ ...was, entry, sig: undefined }, now);
    }
  }

  function follow(seen: Observed, jobs: Registered[], now: number) {
    for (const s of seen.running) {
      if (s.entry.kind === 'experiment') {
        watcher.note(s.entry.id, s.progress, now);
        if (s.file) {
          // Its record says how far it is; its log only what it said last.
          const read = watcher.read(`${s.entry.id}:log`, s.file, now);
          const own = watcher.get(s.entry.id)!;
          own.lastLine = read.lastLine;
        }
      } else watcher.read(s.entry.id, s.file, now);
    }
    for (const j of jobs) if (j.state === 'running' && !j.slurm) watcher.read(jobKey(j.id), logOfJob(j), now, j.progressPattern, j.progressTotal);
    const keep = new Set([...seen.running.flatMap((s) => [s.entry.id, `${s.entry.id}:log`]), ...jobs.map((j) => jobKey(j.id))]);
    watcher.keepOnly(keep);
  }

  /** A session whose count changed is listed again, and so are those above it, which count it among their helpers. */
  function relist(key: string) {
    d.sessions.queueSummary(key);
    for (const k of ancestorsOf(d.db, key)) d.sessions.queueSummary(k);
  }

  /** The session a found process is the work of: the one it names, else the one its run was of. */
  function sessionOf(p: Proc): string | undefined {
    if (p.session && d.sessions.summary(p.session)) return p.session;
    if (!p.run) return undefined;
    const key = runKeys.get(p.run) ?? d.sessions.liveByRun(p.run)?.key;
    if (key && !runKeys.has(p.run)) knowRun(p.run, key);
    return key;
  }

  /**
   * Takes in the work agents left running on its own (detached.ts) as jobs of their sessions. One that is not a server
   * counts for its session at once. `force`: from a fresh look at the processes.
   */
  function sweepDetached(now: number, force = false) {
    try {
      const procs = listProcesses(force);
      if (!procs) return;
      // The app itself and each live agent's runner: what is under them is the agent's own.
      const anchors = new Set([process.pid, ...(d.sessions.liveRuns?.() ?? []).map((r) => r.pid)]);
      const registered = activeRegistered(d.db);
      const skip = new Set(registered.flatMap((j) => (j.slurm ? [] : j.commandPid ? [j.pid, j.commandPid] : [j.pid])));
      let listeners: ReturnType<typeof tcpListeners> | undefined;
      const listening = (p: Proc) => servesLoopback(p, () => (listeners ??= tcpListeners()));
      if (!force) {
        // A process may have been found before it began to listen. The tick recomputes the session counts below.
        for (const j of registered) {
          if (!j.found || j.server !== false) continue;
          const p = procs.get(j.pid);
          if (!p || p.start !== j.pidStart || !listening(p)) continue;
          j.server = true;
          save(d.db, j);
        }
      }
      for (const p of detachedRoots(procs, anchors, skip, paths.runs + path.sep)) {
        const session = sessionOf(p);
        const job = session ? adoptFound(d.db, p, workOf(procs, p), { session, runId: p.run }, now, listening(p)) : null;
        if (!session || !job) continue;
        if (!job.server) {
          bySession.set(session, (bySession.get(session) ?? 0) + 1);
          relist(session);
        }
        // Asked for between two looks: the next one tells the pages.
        if (force) poke();
      }
    } catch (e) {
      console.error(`[jobs] looking for work left running: ${(e as Error).message}`);
    }
  }

  /**
   * What each session still has at work here that its own summary does not count: its registered jobs queued or running
   * (but servers, which run until they are stopped) and the runs of Experiments it started that wait or run, less its
   * own background tasks that run one of those jobs while they run (jobTasks: those count among its background tasks
   * already). A session whose count changed is listed again, and so shows Working, or its held "Finished" notice goes
   * out, as its work ends.
   */
  function perSession(seen: Observed, jobs: Registered[]) {
    const next = new Map<string, number>();
    const add = (key: string | undefined, n: number) => {
      if (key) next.set(key, (next.get(key) ?? 0) + n);
    };
    for (const j of jobs) if (!j.server) add(j.session, 1);
    for (const s of [...seen.running, ...seen.queued]) if (s.entry.kind === 'experiment') add(s.entry.session?.key, 1);
    const tasks = new Map<string, Set<string>>();
    for (const w of seen.work)
      for (const t of w.running)
        if (seen.hidden.has(`task:${w.key}:${t.id}`) && next.has(w.key)) tasks.set(w.key, (tasks.get(w.key) ?? new Set()).add(t.id));
    const was = new Map([...bySession.keys()].map((k) => [k, atWork(k)]));
    bySession = next;
    jobTasks = tasks;
    for (const k of new Set([...was.keys(), ...next.keys()])) if (was.get(k) !== atWork(k)) relist(k);
  }

  /** A session's jobs and runs at work beside its own background tasks: those its tasks run count while the tasks do. */
  function atWork(key: string): number {
    const n = bySession.get(key) ?? 0;
    const own = jobTasks.get(key);
    if (!n || !own?.size) return n;
    const now = d.sessions.runningTaskIds?.(key);
    let still = 0;
    for (const id of own) if (!now || now.has(id)) still++;
    return Math.max(0, n - still);
  }

  /**
   * What each session has going, for its row in the list: how many jobs and runs run and wait, how far the one that ends last
   * is, and a run's metric. A session whose line changed is listed again.
   */
  function workNow(seen: Observed, jobs: Registered[], now: number) {
    type Acc = { running: number; queued: number; runs: boolean; end?: { endsAt: number; pct?: number; text?: string }; far?: { pct: number; text?: string }; run?: NonNullable<Seen['run']> };
    const acc = new Map<string, Acc>();
    const of = (key: string) => acc.get(key) ?? (acc.set(key, { running: 0, queued: 0, runs: false }), acc.get(key)!);
    const note = (a: Acc, est: { endsAt: number } | undefined, p: { fraction?: number; text?: string } | undefined) => {
      const pct = p?.fraction !== undefined ? Math.round(Math.min(1, Math.max(0, p.fraction)) * 100) : undefined;
      if (est && (!a.end || est.endsAt > a.end.endsAt)) a.end = { endsAt: est.endsAt, pct, text: p?.text };
      else if (!est && pct !== undefined && (!a.far || pct < a.far.pct)) a.far = { pct, text: p?.text };
    };
    for (const j of jobs) {
      if (j.server || !j.session) continue;
      const a = of(j.session);
      if (j.state === 'queued') a.queued++;
      else if (j.state === 'running') {
        a.running++;
        const id = jobKey(j.id);
        const read = watcher.get(id);
        const est = estimateRunning({ reading: read, samples: watcher.samples(id), startedAt: j.startedAt, etaMs: j.etaMs, historyMs: j.slurm ? undefined : historyMs(d.db, commandSig(j.command), j.cwd), now });
        note(a, est, read?.progress);
      }
    }
    for (const s of seen.queued) {
      const key = s.entry.session?.key;
      if (s.entry.kind === 'experiment' && key) {
        const a = of(key);
        a.queued++;
        a.runs = true;
      }
    }
    for (const s of seen.running) {
      const key = s.entry.session?.key;
      if (s.entry.kind !== 'experiment' || !key) continue;
      const a = of(key);
      a.running++;
      a.runs = true;
      a.run ??= s.run;
      const read = watcher.get(s.entry.id);
      note(a, estimateRunning({ reading: read, samples: watcher.samples(s.entry.id), startedAt: s.entry.startedAt, historyMs: historyMs(d.db, s.sig, s.entry.cwd), now }), s.progress ?? read?.progress);
    }
    const next = new Map<string, SessionWork>();
    for (const [key, a] of acc) {
      if (!a.running && !a.queued) continue;
      const w: SessionWork = { running: a.running, queued: a.queued, runs: a.runs };
      const p = a.end ?? a.far;
      if (p?.pct !== undefined) w.pct = p.pct;
      if (p?.text) w.text = p.text;
      // To the half minute: the line says minutes, and a time that drifts each look would list the session each look.
      if (a.end) w.endsAt = Math.round(a.end.endsAt / 30_000) * 30_000;
      const m = a.run ? pickMetric(a.run.metrics?.last, namedMetric(a.run)) : undefined;
      if (m) {
        const was = metricSeen.get(key);
        const trend = was && was.name === m.name && was.value !== m.value ? (m.value > was.value ? 'up' : 'down') : was?.name === m.name ? was.trend : undefined;
        metricSeen.set(key, { ...m, trend });
        w.metric = { ...m, ...(trend ? { trend } : {}) };
      } else metricSeen.delete(key);
      next.set(key, w);
    }
    for (const k of [...metricSeen.keys()]) if (!next.get(k)?.metric) metricSeen.delete(k);
    const was = workBy;
    workBy = next;
    for (const k of new Set([...was.keys(), ...next.keys()])) if (JSON.stringify(was.get(k)) !== JSON.stringify(next.get(k))) relist(k);
  }

  /** The metric a run's experiment or evaluation names, when one does. */
  function namedMetric(run: NonNullable<Seen['run']>): string | undefined {
    const ev = run.sealed?.[0]?.evaluation;
    const named = ev ? getEvaluation(d.db, ev)?.metric : undefined;
    return named ?? run.stopWhen?.find((r) => r.metric)?.metric;
  }

  function tell(now: JobCounts) {
    if (now.running === counts.running && now.queued === counts.queued) return;
    const idle = !(counts.running + counts.queued);
    counts = now;
    d.broadcast({ t: 'jobs', ...now });
    // Something runs where nothing did: looked at often from now on.
    if (started && idle) next();
  }

  function tick(now = Date.now()): Observed {
    if (now - prunedAt >= PRUNE_EVERY_MS) {
      prunedAt = now;
      prune(d.db, now);
    }
    for (const id of [...checkRunners(d.db, now), ...schedule(d.db, now)]) wake(id);
    sweepDetached(now);
    // Asks clusters over ssh as their turn comes: nothing here waits for them.
    if (started) slurm.tick(now);
    const seen = gather.observe(now);
    for (const s of seen.ended) record(s, now);
    const at = new Map([...seen.running, ...seen.queued].map((s) => [s.entry.id, s]));
    const listed = new Set(seen.ended.map((s) => s.entry.id));
    for (const [id, was] of before) if (!at.has(id) && !listed.has(id)) vanished(was, seen, now);
    // A task taken for ended that is there again, and one that turned out to be a job, are not in the Finished list.
    for (const id of [...at.keys(), ...seen.hidden]) forgetSeen(d.db, id);
    before = at;
    const jobs = activeRegistered(d.db);
    const next = new Map<string, DependencyJob[]>();
    const add = (key: string | undefined, job: DependencyJob) => {
      if (!key) return;
      const list = next.get(key) ?? [];
      list.push(job);
      next.set(key, list);
    };
    for (const j of jobs) if (!j.server) add(j.session, { id: jobKey(j.id), name: j.name, state: j.state });
    for (const { entry } of at.values()) {
      if (entry.kind === 'experiment') add(entry.session?.key, { id: entry.id, name: entry.name, state: entry.state });
    }
    const was = dependenciesBySession;
    dependenciesBySession = next;
    for (const key of new Set([...was.keys(), ...next.keys()])) {
      if (JSON.stringify(was.get(key)) !== JSON.stringify(next.get(key))) relist(key);
    }
    follow(seen, jobs, now);
    perSession(seen, jobs);
    workNow(seen, jobs, now);
    // Servers run until stopped: they are not counted with the jobs that run.
    const work = seen.running.filter((s) => s.entry.kind !== 'server').length;
    tell({ running: work + jobs.filter((j) => j.state === 'running' && !j.server).length, queued: seen.queued.length + jobs.filter((j) => j.state === 'queued').length });
    return seen;
  }

  function safeTick() {
    try {
      tick();
    } catch (e) {
      console.error(`[jobs] ${(e as Error).message}`);
    }
  }

  function next() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(
      () => {
        safeTick();
        next();
      },
      counts.running + counts.queued ? tickMs : idleMs,
    );
    timer.unref();
  }

  /** SLURM jobs came, changed or ended: looked at now, and the pages read the list again. */
  function slurmChanged() {
    safeTick();
    d.broadcast({ t: 'jobs', ...counts });
  }

  const onItems = (key: string, items: TimelineItem[], _total?: number, _reset?: boolean, initial?: boolean) => {
    // What a transcript held when it was first read is old history.
    if (!initial) slurm.observe(key, items);
  };

  /** Something changed: looked at in a moment. */
  function poke() {
    if (!started || poking) return;
    poking = setTimeout(() => {
      poking = null;
      safeTick();
    }, POKE_MS);
    poking.unref();
  }

  // ---- entries -----------------------------------------------------------------------------------------------------------

  /** What a job's output said, with any saved key it printed masked: a command run with keys may write them. */
  const masked = (s: string | undefined) => (s ? redact(s) : s);

  function registeredEntry(j: Registered, sessions: Map<string, JobEntry['session']>): JobEntry {
    if (j.session && !sessions.has(j.session)) sessions.set(j.session, sessionInfo(d, j.session));
    const id = jobKey(j.id);
    const active = !isEnded(j.state);
    const read = active ? watcher.get(id) : undefined;
    return {
      id,
      kind: j.server ? 'server' : 'job',
      state: j.state,
      found: j.found || undefined,
      movable: j.state === 'running' || undefined,
      name: j.name,
      command: cut(j.command, 500),
      cwd: j.cwd || undefined,
      session: j.session ? sessions.get(j.session) : undefined,
      // An adopted job never waited: it was at work before it was a job.
      queuedAt: j.adopted ? undefined : j.queuedAt,
      startedAt: j.startedAt,
      endedAt: j.endedAt,
      exitCode: j.exitCode,
      exitUnknown: j.exitUnknown,
      after: j.after.length ? j.after : undefined,
      queue: j.queue,
      tags: j.tags,
      tagsFrom: j.tags ? (j.tagsBy ?? 'agent') : undefined,
      progress: read?.progress ?? j.progress,
      lastLine: masked(read?.lastLine ?? j.lastLine),
      reason: j.reason,
      output: j.log || j.slurm?.out ? { kind: 'job' } : undefined,
      href: j.session ? sessionHref(j.session) : undefined,
      stoppable: active && !j.stopAsked && !j.foreign ? true : undefined,
      slurm: j.slurm && { host: j.slurm.host, id: j.slurm.id, ...(j.slurm.array ? { array: true as const } : {}), ...(active && j.slurm.unreachable ? { unreachable: j.slurm.unreachable } : {}) },
    };
  }

  function runningEntry(s: Seen, now: number): JobEntry {
    const read = watcher.get(s.entry.id);
    const estimate = estimateRunning({ reading: read, samples: watcher.samples(s.entry.id), startedAt: s.entry.startedAt, historyMs: historyMs(d.db, s.sig, s.entry.cwd), now });
    return { ...s.entry, progress: s.progress ?? read?.progress, lastLine: read?.lastLine, estimate };
  }

  /**
   * The registered jobs at work: running ones with their time left; queued ones, in the order they were registered, with
   * when they should start (when everything before them should end) and end, and their place in their queue.
   */
  function registeredNow(sessions: Map<string, JobEntry['session']>, now: number): { running: JobEntry[]; queued: JobEntry[] } {
    const jobs = activeRegistered(d.db);
    const ends = new Map<string, number | undefined>();
    /** The job ahead in each queue, and how many wait in it. */
    const ahead = new Map<string, string>();
    const places = new Map<string, number>();
    const running = jobs
      .filter((j) => j.state === 'running')
      .map((j) => {
        const id = jobKey(j.id);
        // What the command that sent a SLURM job took before says nothing of the job.
        const history = j.slurm ? undefined : historyMs(d.db, commandSig(j.command), j.cwd);
        // A server has no end to wait for.
        const estimate = j.server ? undefined : estimateRunning({ reading: watcher.get(id), samples: watcher.samples(id), startedAt: j.startedAt, etaMs: j.etaMs, historyMs: history, now });
        ends.set(id, estimate?.endsAt);
        if (j.queue) ahead.set(j.queue, id);
        return { ...registeredEntry(j, sessions), estimate };
      });
    const queued = jobs
      .filter((j) => j.state === 'queued')
      .map((j) => {
        const id = jobKey(j.id);
        // A SLURM job waits in its cluster's queue, which says why and sometimes when it expects to start it.
        if (j.slurm) {
          const entry: JobEntry = { ...registeredEntry(j, sessions), waitingFor: j.slurm.why ?? 'In the cluster’s queue' };
          if (j.slurm.starts && j.slurm.starts > now) {
            entry.startsAt = j.slurm.starts;
            if (j.etaMs) entry.estimate = { endsAt: entry.startsAt + j.etaMs, source: 'agent', confidence: 'low' };
          }
          ends.set(id, entry.estimate?.endsAt);
          return entry;
        }
        const entry: JobEntry = { ...registeredEntry(j, sessions), waitingFor: waitingWords(d.db, j) };
        const blockers = pendingDeps(d.db, j).map((x) => jobKey(x.id));
        if (j.queue) {
          const front = ahead.get(j.queue);
          if (front) blockers.push(front);
          ahead.set(j.queue, id);
          places.set(j.queue, (places.get(j.queue) ?? 0) + 1);
          entry.position = places.get(j.queue);
        }
        const until = blockers.map((b) => ends.get(b));
        // One that is over its estimate says nothing about when it will end.
        if (until.every((t): t is number => t !== undefined && t > now)) {
          entry.startsAt = Math.max(now, ...(until as number[]));
          const history = historyMs(d.db, commandSig(j.command), j.cwd);
          const takes = j.etaMs ?? history;
          if (takes) entry.estimate = { endsAt: entry.startsAt + takes, source: j.etaMs ? 'agent' : 'history', confidence: 'low' };
        }
        ends.set(id, entry.estimate?.endsAt);
        return entry;
      });
    return { running, queued };
  }

  /** The list as it is now, each entry with its tags (store.ts withTags). */
  function gathered(limit: number, now: number): JobsList {
    const seen = tick(now);
    const sessions = new Map<string, JobEntry['session']>();
    const mine = registeredNow(sessions, now);
    const live = [...mine.running, ...seen.running.map((s) => runningEntry(s, now))].sort((a, b) => (a.startedAt ?? a.queuedAt ?? now) - (b.startedAt ?? b.queuedAt ?? now));
    const running = live.filter((e) => e.kind !== 'server');
    const servers = live.filter((e) => e.kind === 'server');
    const queued = [...mine.queued, ...seen.queued.map((s) => s.entry)].sort((a, b) => (a.startsAt ?? Infinity) - (b.startsAt ?? Infinity) || (a.queuedAt ?? 0) - (b.queuedAt ?? 0));
    const at = new Set([...live, ...queued].map((e) => e.id));
    // An experiment run that was archived leaves Finished with it.
    const away = awayIds(d.db);
    const ended = endedRows(d.db, now, limit, at)
      .map((r) => ('job' in r ? registeredEntry(r.job, sessions) : r.entry))
      .filter((e) => !(e.kind === 'experiment' && away.has(e.id.slice('run:'.length))));
    const allDoneAt = doneAt([...running, ...queued], now);
    const items = itemTags(d.db);
    const byFolder = folderProjects(allSpaces(d.db));
    const tagged = (entries: JobEntry[]) => entries.map((e) => withProject(withTags(e, items), byFolder));
    return { running: tagged(running), queued: tagged(queued), servers: tagged(servers), ended: tagged(ended), allDoneAt, tags: tagsInUse(d.db, LISTED_TAGS), at: now };
  }

  /** The list for someone who asked for it: work with no tags is then put to the helper model, in the background. */
  function list(limit = 100, now = Date.now(), project?: string, session?: string): JobsList {
    const l = gathered(limit, now);
    helperTags.ask([...l.running, ...l.queued, ...l.servers, ...l.ended], now);
    const p = project ? onlyProjects(l, projectIds(project, allSpaces(d.db))) : l;
    return session ? onlySession(p, session) : p;
  }

  /** One job by its id, wherever it is in the list; also one cleared from the Finished list. */
  function find(id: string): JobEntry | null {
    const now = gathered(500, Date.now());
    const listed = [...now.running, ...now.queued, ...now.servers, ...now.ended].find((e) => e.id === id);
    if (listed) return listed;
    const j = getRegistered(d.db, id);
    const e = j ? registeredEntry(j, new Map()) : getSeen(d.db, id);
    return e && withProject(withTags(e, itemTags(d.db)), folderProjects(allSpaces(d.db)));
  }

  function mustFind(id: string): JobEntry {
    const e = find(entryId(id));
    if (!e) throw new HttpError(404, 'There is no such job');
    return e;
  }

  // ---- tags -----------------------------------------------------------------------------------------------------------------

  /** Counts tags given into those in use; a confidential session's words stay out of them, which others are told. */
  function count(session: string | undefined, tags: string[], now: number) {
    if (!session || !confidentialSession(d.db, session)) countTags(d.db, tags, now);
  }

  /** Tags given on the page or by `job tag`, for any entry: a `job` job's own; for other work, those kept for it. None clears them. */
  function setTags(id: string, b: Partial<JobTagsSet> | null | undefined, by: 'person' | 'agent'): { job: JobEntry } {
    if (!Array.isArray(b?.tags)) throw new HttpError(400, 'Which tags? A list of them, empty to clear them');
    const e = mustFind(id);
    const tags = normalTags(b.tags);
    const now = Date.now();
    const job = getRegistered(d.db, e.id);
    if (job) {
      job.tags = tags.length ? tags : undefined;
      job.tagsBy = tags.length ? by : undefined;
      save(d.db, job);
    } else if (tags.length) setItemTags(d.db, e.id, tags, by, now);
    else forgetItemTags(d.db, e.id);
    count(e.session?.key, tags, now);
    d.broadcast({ t: 'jobs', ...counts });
    return { job: mustFind(id) };
  }

  // ---- stopping, clearing, output ----------------------------------------------------------------------------------------

  async function stopJob(id: string) {
    const e = mustFind(id);
    if (JOB_ENDED.includes(e.state)) throw new HttpError(409, 'It has already ended');
    const job = getRegistered(d.db, e.id);
    if (job?.slurm) {
      await slurm.stop(job);
      d.broadcast({ t: 'jobs', ...counts });
    } else if (job) {
      stopRegistered(d.db, job, Date.now(), killMs);
      wake(e.id);
    } else if (e.kind === 'experiment') await stopRun(d, e.id.slice('run:'.length));
    else if (e.kind === 'hydor-subagent') {
      const key = e.id.slice('child:'.length);
      stoppedChildren.add(key);
      await d.sessions.stop(key);
    } else {
      const task = before.get(e.id)?.task;
      if (!task || !e.stoppable) throw new HttpError(409, 'It cannot be stopped from here');
      await d.sessions.stopTask(task.key, task.id);
    }
    safeTick();
  }

  /** Puts a running registered job under Servers, where its session does not wait for it, or back. */
  function moveJob(id: string, b: Partial<JobServerSet> | null | undefined) {
    if (typeof b?.server !== 'boolean') throw new HttpError(400, 'Under Servers or not? server: true or false');
    const j = getRegistered(d.db, mustFind(id).id);
    if (!j || j.state !== 'running') throw new HttpError(409, 'Only a job that runs can be moved');
    // For a found job, false means there is still no automatic evidence. An explicit move back ends detection.
    j.server = b.server || undefined;
    save(d.db, j);
    safeTick();
  }

  function clearOne(id: string) {
    const e = mustFind(id);
    if (!JOB_ENDED.includes(e.state)) throw new HttpError(409, 'It has not ended yet');
    hideEnded(d.db, e.id);
  }

  const logOf = (file: string): JobLog => {
    const t = readTail(file, LOG_BYTES);
    return { text: redact(plain(t.text)), size: t.size, truncated: t.truncated, updatedAt: fs.statSync(file).mtimeMs };
  };

  /** The end of a job's output as plain text; an agent's task gives its steps, one a line. */
  async function log(id: string): Promise<JobLog> {
    const e = mustFind(id);
    const out = e.output;
    if (out?.kind === 'job') {
      const j = getRegistered(d.db, e.id);
      const there = j?.slurm ? await slurm.log(j) : null;
      if (there) return there;
      const file = j ? logOfJob(j) : undefined;
      if (file && fs.existsSync(file)) return logOf(file);
    } else if (out?.kind === 'task') {
      const s = d.sessions.summary(out.sessionKey);
      const file = s?.agent === 'claude' ? taskOutputPath(s.id, out.taskId) : null;
      if (file && fs.existsSync(file)) {
        const t = readTaskLog(file);
        const text = t.kind === 'agent' ? (t.entries ?? []).map((x) => [x.tool, x.text].filter(Boolean).join(': ')).join('\n') : (t.text ?? '');
        return { text, size: t.size, truncated: t.truncated, updatedAt: t.updatedAt };
      }
    } else if (out?.kind === 'run') {
      const r = getRun(d.db, out.runId);
      if (r?.remote) return { text: plain((await runView(d, r.id, 300)).log), updatedAt: r.outputAt ?? Date.now() };
      const file = r ? files(r.folder ?? runFolder(r.id)).log : null;
      if (file && fs.existsSync(file)) return logOf(file);
    }
    throw new HttpError(404, NO_OUTPUT);
  }

  // ---- the `job` command ---------------------------------------------------------------------------------------------------

  /** The app's own sign-in may say whose work it is (a person, or an agent adopting another session's); a run is its own. */
  function named(session: unknown, who: Caller): Caller {
    const key = typeof session === 'string' ? session.trim() : '';
    if (!key || who.runId) return who;
    if (!d.sessions.summary(key)) throw new HttpError(400, `There is no session ${key}`);
    return { ...who, session: key };
  }

  function registerJob(b: Partial<JobRegister>, who: Caller): JobRegistered {
    const now = Date.now();
    who = named(b.session, who);
    const job = b.adoptPid === undefined ? register(d.db, b, who, now) : adopt(d.db, b, who, now);
    // Whether one of its tags is new is asked before they are counted.
    const given = normalTags(b.tags);
    const newTag = given.some((t) => !tagKnown(d.db, t));
    count(job.session, given, now);
    const tags = job.tags ?? [];
    // The tags in use, then the broad ones not used yet.
    const others = () =>
      tagsInUse(d.db, NAMED_TAGS + tags.length)
        .map((t) => t.name)
        .filter((t) => !tags.includes(t))
        .slice(0, NAMED_TAGS);
    const tagged = { ...(tags.length ? { tags } : {}), ...(!tags.length || newTag ? { tagsInUse: others() } : {}) };
    const id = jobKey(job.id);
    for (const changed of schedule(d.db, now)) wake(changed);
    const after = getRegistered(d.db, id)!;
    safeTick();
    const waitingFor = after.state === 'queued' ? waitingWords(d.db, after) : after.reason;
    return { id: job.id, log: job.log, start: after.state === 'running', ...(after.state === 'running' ? {} : { waitingFor }), ...tagged };
  }

  /** `job slurm`: follows jobs that were submitted out of the app's sight. */
  async function addSlurm(b: Partial<JobSlurmAdd>, who: Caller): Promise<JobSlurmAdded> {
    who = named(b.session, who);
    // Whether one of its tags is new is asked before they are counted.
    const newTag = normalTags(b.tags).some((t) => !tagKnown(d.db, t));
    const { added, tags } = await slurm.add(b, who);
    count(who.session, tags, Date.now());
    const others = () =>
      tagsInUse(d.db, NAMED_TAGS + tags.length)
        .map((t) => t.name)
        .filter((t) => !tags.includes(t))
        .slice(0, NAMED_TAGS);
    return { jobs: added, ...(tags.length ? { tags } : {}), ...(!tags.length || newTag ? { tagsInUse: others() } : {}) };
  }

  function goNow(id: string): JobGo | null {
    const j = getRegistered(d.db, id);
    if (!j) return { cancel: 'There is no such job' };
    if (j.state === 'running') return { start: true };
    return isEnded(j.state) ? { cancel: j.reason ?? 'It has ended' } : null;
  }

  /** Holds the answer until the job may start or never will, `pollMs` at most. */
  async function go(id: string, reply: FastifyReply): Promise<JobGo> {
    safeTick();
    const now = goNow(id);
    if (now) return now;
    await new Promise<void>((resolve) => {
      const set = waiters.get(id) ?? new Set<() => void>();
      waiters.set(id, set);
      const done = () => {
        clearTimeout(t);
        reply.raw.off('close', done);
        set.delete(done);
        if (!set.size) waiters.delete(id);
        resolve();
      };
      const t = setTimeout(done, pollMs);
      set.add(done);
      reply.raw.on('close', done);
    });
    const j = getRegistered(d.db, id);
    return goNow(id) ?? { wait: waitingWords(d.db, j!) };
  }

  function caller(auth: AuthManager, req: FastifyRequest): Caller | null {
    const bearer = /^Bearer\s+(\S+)$/i.exec(String(req.headers.authorization ?? ''))?.[1];
    const runId = bearer ? jobsRunOf(bearer) : null;
    if (runId) {
      const live = d.sessions.liveByRun(runId);
      return { runId, session: live?.key, live: !!live };
    }
    return signedIn(d.db, auth, req) ? { live: true } : null;
  }

  function agentRoutes() {
    const auth = new AuthManager(d.db);
    /** The caller; a run whose agent process has ended may still speak for the jobs it registered (`own`). */
    const who = (req: FastifyRequest, own?: string): Caller => {
      const c = caller(auth, req);
      if (!c || (!c.live && !(own && getRegistered(d.db, own)?.runId === c.runId))) throw new HttpError(401, 'Not a running session of Hydor, and not signed in');
      return c;
    };
    const idOf = (req: FastifyRequest) => entryId((req.params as { id: string }).id);
    const mine = (id: string): Registered => {
      const j = getRegistered(d.db, id);
      if (!j) throw new HttpError(404, 'There is no such job');
      return j;
    };
    const { app } = d;
    app.post('/agent/jobs', { bodyLimit: 64 * 1024 }, async (req) => registerJob((req.body ?? {}) as Partial<JobRegister>, who(req)));
    app.post('/agent/jobs/slurm', { bodyLimit: 16 * 1024 }, async (req) => addSlurm((req.body ?? {}) as Partial<JobSlurmAdd>, who(req)));
    app.get('/agent/jobs', async (req) => {
      who(req);
      return list(limitOf(req), Date.now(), projectOf(req), sessionQuery(req));
    });
    app.get('/agent/jobs/:id', async (req) => {
      who(req, idOf(req));
      return { job: mustFind(idOf(req)) };
    });
    app.get('/agent/jobs/:id/go', async (req, reply) => {
      const id = idOf(req);
      who(req, id);
      mine(id);
      return go(id, reply);
    });
    app.post('/agent/jobs/:id', { bodyLimit: 16 * 1024 }, async (req) => {
      const id = idOf(req);
      who(req, id);
      report(d.db, mine(id), (req.body ?? {}) as JobReport, Date.now(), killMs);
      for (const changed of [id, ...schedule(d.db, Date.now())]) wake(changed);
      safeTick();
      return { ok: true };
    });
    app.post('/agent/jobs/:id/stop', async (req) => {
      who(req, idOf(req));
      await stopJob(idOf(req));
      return { ok: true };
    });
    app.put('/agent/jobs/:id/tags', { bodyLimit: 16 * 1024 }, async (req) => {
      who(req, idOf(req));
      return setTags(idOf(req), req.body as Partial<JobTagsSet>, 'agent');
    });
  }

  const limitOf = (req: FastifyRequest) => {
    const n = Number((req.query as JobsQuery).ended ?? 100);
    return Number.isFinite(n) ? Math.min(500, Math.max(0, Math.floor(n))) : 100;
  };
  const projectOf = (req: FastifyRequest) => {
    const p = (req.query as JobsQuery).project;
    return typeof p === 'string' && p.trim() ? p.trim() : undefined;
  };
  const sessionQuery = (req: FastifyRequest) => {
    const s = (req.query as JobsQuery).session;
    return typeof s === 'string' && s.trim() ? s.trim() : undefined;
  };

  return {
    id: 'jobs',
    routes(deps: Deps) {
      d = deps;
      jobsSchema(d.db);
      gather = new Gatherer(d);
      helperTags = new HelperTags(d, o.tagWork ?? helperTagger(d.db), () => d.broadcast({ t: 'jobs', ...counts }));
      slurm = new SlurmJobs(() => d, o.slurm ?? {}, slurmChanged, relist);
      // A command that submits is at work while it is looked into, before it has become a job.
      d.sessions.jobsAtWork = (key) => atWork(key) + slurm.looking(key);
      d.sessions.workAt = (key) => workBy.get(key);
      d.sessions.activeDependencyJobs = (key) => dependenciesBySession.get(key) ?? [];
      d.sessions.dependencyJob = (key, raw) => {
        const id = entryId(raw);
        const job = getRegistered(d.db, id);
        if (job) return job.session === key ? { id, name: job.name, state: job.state, exitUnknown: job.exitUnknown } : undefined;
        const entry = before.get(id)?.entry ?? getSeen(d.db, id);
        return entry?.session?.key === key ? { id, name: entry.name, state: entry.state, exitUnknown: entry.exitUnknown } : undefined;
      };
      d.sessions.jobSessions = () => [...new Set([...[...bySession.keys()].filter((k) => atWork(k) > 0), ...slurm.lookingSessions()])];
      d.sessions.sweepDetached = () => sweepDetached(Date.now(), true);
      const idOf = (req: FastifyRequest) => (req.params as { id: string }).id;
      d.app.get('/api/jobs', async (req) => list(limitOf(req), Date.now(), projectOf(req), sessionQuery(req)));
      d.app.get('/api/jobs/:id/log', async (req) => log(idOf(req)));
      d.app.post('/api/jobs/:id/stop', async (req) => {
        await stopJob(idOf(req));
        return { ok: true };
      });
      d.app.put('/api/jobs/:id/tags', { bodyLimit: 16 * 1024 }, async (req) => setTags(idOf(req), req.body as Partial<JobTagsSet>, 'person'));
      d.app.post('/api/jobs/:id/server', { bodyLimit: 1024 }, async (req) => {
        moveJob(idOf(req), req.body as Partial<JobServerSet>);
        return { ok: true };
      });
      d.app.delete('/api/jobs/ended', async () => {
        hideEnded(d.db);
        return { ok: true };
      });
      d.app.delete('/api/jobs/:id', async (req) => {
        clearOne(idOf(req));
        return { ok: true };
      });
      agentRoutes();
    },
    spawn(s) {
      if (s.key) knowRun(s.runId, s.key);
      const env = jobsCommandEnv(s.runId, s.extra);
      return env && { env: { ...env, ...marksEnv(s.key, s.runId) } };
    },
    event(e) {
      if (e.t === 'sessions' || (e.t === 'feature' && e.id === 'experiments')) poke();
    },
    start() {
      started = true;
      d.sessions.on?.('items', onItems);
      safeTick();
      next();
    },
    stop() {
      started = false;
      d?.sessions.off?.('items', onItems);
      slurm?.close();
      if (timer) clearTimeout(timer);
      if (poking) clearTimeout(poking);
      timer = poking = null;
      for (const set of [...waiters.values()]) for (const fn of [...set]) fn();
    },
    tick,
    list,
    slurm: () => slurm,
  };
}

export const jobs = createJobs();
