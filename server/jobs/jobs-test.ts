// Checks for the Jobs section's server (server/jobs): the `job` command's routes and who may call them; a job's life
// (registered, started, reported, ended) with its progress, time left and log; waiting for other jobs and for a queue's
// turn; dependencies that fail; an unknown job to wait for; a `job` process that is gone; stopping (also a command that
// ignores it); adopting a process that already runs; how long the same command took before; and what else the section gathers: sessions' background tasks
// (the `job run` ones told apart), Hydor subagents and runs of Experiments, the counts the pages are sent, clearing the
// Finished list, a week's keeping, and what a session's environment gets. And the tags: a job's own, the ones in use,
// a session's (a person's, its jobs', the helper model's pick, made here by a stand-in). And the work left running on its
// own (detached.ts), with real processes on Linux: taken in, counted, moved, forgotten, stopped; run_with_secrets' marks.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/jobs/jobs-test.ts
//   DATA_DIR=/tmp/hydor-test-jobs CUDA_VISIBLE_DEVICES= node dist/dev/jobs-test.js
import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import { looksLikeService } from '../../shared/job-progress.ts';
import { BROAD_TAGS, normalTag, normalTags, type JobEntry, type JobRegistered, type JobsList } from '../../shared/jobs.ts';
import type { Space } from '../../shared/spaces.ts';
import type { BackgroundTask, ServerEvent } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import { APP_ROOT } from '../config.ts';
import { runWithSecrets } from '../connections/run.ts';
import { saveSecret, useMaskDb, vaultTables } from '../connections/vault.ts';
import { openDb } from '../db.ts';
import { insertRun, markRun, updateRun } from '../experiments/records.ts';
import type { Deps, RunCtx, SpawnInfo } from '../features/types.ts';
import { INTERNAL_HEADER, internalHeaders } from '../internal.ts';
import { createAccessToken } from '../machines.ts';
import { SessionManager, type BackgroundWork } from '../sessions.ts';
import { offeredShellTools, shelltools } from '../shelltools/index.ts';
import { createSpace } from '../spaces/index.ts';
import { startFromPs, taskOutputOf } from './adopt.ts';
import { jobsRunOf, jobsToken } from './auth.ts';
import { detachedRoots, parsePs, workOf, type Proc } from './detached.ts';
import { isJobTask, kindOf, runsJob } from './gather.ts';
import { createJobs } from './index.ts';
import { folderProjects } from './projects.ts';
import { processAlive } from './schedule.ts';
import { getRegistered, historyMs, ITEM_TAG_KEEP_MS, KEEP_MS, prune, saveRegistered, setHelperTag, setItemTags, TAG_KEEP_MS, tagsInUse, type Registered } from './store.ts';
import { tagPrompt, type TagQuestion, type TagWork } from './tags.ts';
import { estimateRunning } from './watch.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
process.env.CUDA_VISIBLE_DEVICES = '';
delete process.env.HYDOR_JOBS_TAGGER;
// Run by an agent of the app, this test and what it starts would carry that agent's marks.
for (const name of ['HYDOR_SESSION', 'HYDOR_SESSION_RUN', 'HYDOR_RUN']) delete process.env[name];

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-jobs-test-'));
const db = openDb(path.join(tmp, 'test.db'));
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function until(fn: () => boolean, what: string, ms = 5000) {
  const end = Date.now() + ms;
  while (!fn()) {
    if (Date.now() > end) assert.fail(`timed out waiting for ${what}`);
    await sleep(25);
  }
}

// ---- processes that stand in for the `job` command and what it runs --------------------------------------------------

const children: ChildProcess[] = [];
/** A process that stays until killed, leading its own group as a job's command does. */
function proc(script = 'sleep 60'): ChildProcess {
  const c = spawn('sh', ['-c', script], { detached: true, stdio: 'ignore' });
  children.push(c);
  return c;
}
const kill = (c: ChildProcess) =>
  new Promise<void>((resolve) => {
    if (c.exitCode !== null || c.signalCode !== null) return resolve();
    c.once('exit', () => resolve());
    try {
      process.kill(-c.pid!, 'SIGKILL');
    } catch {
      resolve();
    }
  });

// ---- the session manager, as much as Jobs uses of it -----------------------------------------------------------------

const work = new Map<string, BackgroundWork>();
const runs = new Map<string, string>();
const titles = new Map<string, { title: string; extra?: Record<string, unknown> }>();
const commands = new Map<string, string>();
const stopped: string[] = [];
/** The live runners (liveRuns): what is under them is an agent's own. */
let liveRunners: { key: string; pid: number }[] = [];
/** Sessions listed again (queueSummary), as each one's count of jobs at work changed. */
const relisted: string[] = [];
const sessions = {
  jobsAtWork: undefined as undefined | ((key: string) => number),
  jobSessions: undefined as undefined | (() => string[]),
  sweepDetached: undefined as undefined | (() => void),
  liveRuns: () => liveRunners,
  queueSummary: (key: string) => void relisted.push(key),
  backgroundWork: () => [...work.values()],
  runningTaskIds: (key: string) => new Set((work.get(key)?.running ?? []).filter((t) => t.status === 'running').map((t) => t.id)),
  summary(key: string) {
    const s = titles.get(key);
    return s ? { key, id: key.split(':')[1], agent: key.split(':')[0], title: s.title, cwd: tmp, extra: s.extra } : null;
  },
  liveByRun: (run: string) => (runs.has(run) ? { key: runs.get(run)!, agent: 'claude', cwd: tmp } : null),
  taskCommand: (_key: string, toolUseId: string) => commands.get(toolUseId),
  timeline: async () => null,
  async stopTask(key: string, id: string) {
    stopped.push(`task ${key} ${id}`);
  },
  async stop(key: string) {
    stopped.push(`session ${key}`);
    work.delete(key);
  },
};

const space = createSpace(db, { name: 'Search', folder: tmp });
function session(key: string, title: string, extra: Record<string, unknown> = {}, o: Partial<BackgroundWork> = {}): BackgroundWork {
  titles.set(key, { title, extra });
  db.prepare('insert or replace into app_sessions (key, agent, extra, created_at, updated_at) values (?, ?, ?, ?, ?)').run(key, key.split(':')[0], JSON.stringify(extra), Date.now(), Date.now());
  const w: BackgroundWork = { key, external: false, status: 'idle', running: [], ended: [], ...o };
  work.set(key, w);
  return w;
}

const told: ServerEvent[] = [];
const http = Fastify();
http.setErrorHandler((err: Error & { statusCode?: number }, _req, reply) => {
  reply.code(err instanceof HttpError ? err.status : (err.statusCode ?? 500)).send({ error: err.message });
});
const deps = { app: http, db, sessions: sessions as any, scheduler: null as any, models: null as any, broadcast: (e: ServerEvent) => void told.push(e), toSubscribers: () => {}, publicBase: () => 'http://test.local' } as Deps;
// A stand-in for the helper model, which no test may ask: what it was asked, and what it says (nothing, unless a test says).
const asked: TagQuestion[] = [];
let answer: TagWork = async (q) => q.items.map(() => null);
const jobs = createJobs({ pollMs: 400, killMs: 300, tagWork: (q) => (asked.push(q), answer(q)) });
jobs.routes!(deps);
await http.ready();

const RUN = 'aaaabbbbcccc';
const KEY = 'claude:lead';
runs.set(RUN, KEY);
session(KEY, 'Index the corpus', { space: space.id });
work.get(KEY)!.status = 'working';

const bearer = (run = RUN) => ({ authorization: `Bearer ${jobsToken(run)}` });
const call = async (method: 'GET' | 'POST' | 'PUT' | 'DELETE', url: string, body?: unknown, headers: Record<string, string> = bearer()) => {
  const r = await http.inject({ method, url, headers: url.startsWith('/api/') ? internalHeaders() : headers, ...(body ? { payload: body as object } : {}) });
  return { status: r.statusCode, body: r.json() as any };
};
const listed = async () => (await call('GET', '/api/jobs')).body as JobsList;
const entry = async (id: string) => (await call('GET', `/agent/jobs/${id}`)).body.job as JobEntry;

/** Registers a job whose `job` command is a live process; what the command would be given. */
async function register(name: string, o: Record<string, unknown> = {}) {
  const runner = proc();
  const r = await call('POST', '/agent/jobs', { name, command: `make ${name.replace(/\s+/g, '-')}`, cwd: tmp, pid: runner.pid, ...o });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return { ...(r.body as JobRegistered), runner };
}
const finish = (id: string, state = 'done', exitCode = 0) => call('POST', `/agent/jobs/${id}`, { state, exitCode });

// ---- tests -------------------------------------------------------------------------------------------------------------

test('a token signed for a run, or the app’s sign-in, and nothing else', async () => {
  assert.equal(jobsRunOf(jobsToken(RUN)), RUN);
  assert.equal(jobsRunOf(`${RUN}.nonsense`), null);
  assert.equal((await call('GET', '/agent/jobs', undefined, {})).status, 401);
  assert.equal((await call('GET', '/agent/jobs', undefined, { authorization: `Bearer ${RUN}.AAAAAAAAAAAAAAAAAAAAAA` })).status, 401);
  assert.equal((await call('GET', '/agent/jobs', undefined, { authorization: 'Bearer acm_not-a-token' })).status, 401);
  assert.equal((await call('GET', '/agent/jobs')).status, 200);
  assert.equal((await call('GET', '/agent/jobs', undefined, internalHeaders())).status, 200);
  assert.ok(internalHeaders()[INTERNAL_HEADER]);
  // The command line's own token, and with it a job that belongs to no session.
  const cli = { authorization: `Bearer ${createAccessToken(db, 'This computer’s command line').token}` };
  const shell = proc();
  const own = await call('POST', '/agent/jobs', { name: 'by hand', command: 'true', cwd: tmp, pid: shell.pid }, cli);
  assert.equal(own.status, 200);
  assert.equal((await entry((own.body as JobRegistered).id)).session, undefined);
  await call('POST', `/agent/jobs/${own.body.id}`, { state: 'done', exitCode: 0 }, cli);
  // The app's own sign-in may say whose work it is; an unknown session is refused, and a session's run cannot say so.
  const named = await call('POST', '/agent/jobs', { name: 'for the lead', command: 'true', cwd: tmp, pid: shell.pid, session: KEY }, cli);
  assert.equal((await entry((named.body as JobRegistered).id)).session?.key, KEY);
  await call('POST', `/agent/jobs/${named.body.id}`, { state: 'done', exitCode: 0 }, cli);
  assert.equal((await call('POST', '/agent/jobs', { name: 'x', command: 'true', cwd: tmp, pid: shell.pid, session: 'claude:nobody' }, cli)).status, 400);
  // A run whose agent has ended speaks only for its own jobs.
  const gone = 'ddddeeeeffff';
  runs.set(gone, KEY);
  const runner = proc();
  const mine = (await call('POST', '/agent/jobs', { name: 'old', command: 'true', cwd: tmp, pid: runner.pid }, bearer(gone))).body as JobRegistered;
  const other = await register('someone else’s');
  runs.delete(gone);
  assert.equal((await call('GET', '/agent/jobs', undefined, bearer(gone))).status, 401);
  assert.equal((await call('GET', `/agent/jobs/${other.id}`, undefined, bearer(gone))).status, 401);
  assert.equal((await call('POST', `/agent/jobs/${mine.id}`, { state: 'done', exitCode: 0 }, bearer(gone))).status, 200);
  await finish(other.id);
});

test('a job is registered, runs with its progress, and ends', async () => {
  await call('DELETE', '/api/jobs/ended');
  const job = await register('Build the index', { etaMs: 3600_000 });
  assert.match(job.id, /^j-[0-9a-f]{6}$/);
  assert.equal(job.start, true);
  assert.equal(job.log, path.join(process.env.DATA_DIR!, 'jobs', `${job.id}.log`));
  assert.ok(fs.existsSync(job.log));
  const command = proc();
  assert.equal((await call('POST', `/agent/jobs/${job.id}`, { state: 'running', pid: command.pid })).status, 200);
  let l = await listed();
  const e = l.running.find((x) => x.id === `job:${job.id}`)!;
  assert.equal(e.kind, 'job');
  assert.equal(e.state, 'running');
  assert.deepEqual(e.session, { key: KEY, title: 'Index the corpus', project: { id: space.id, name: 'Search' } });
  assert.equal(e.href, `/s/${encodeURIComponent(KEY)}`);
  assert.equal(e.stoppable, true);
  assert.deepEqual(e.output, { kind: 'job' });
  assert.equal(e.estimate?.source, 'agent', 'the agent’s guess until the job says more');
  assert.equal(e.estimate!.endsAt, e.startedAt! + 3600_000);
  assert.equal(l.allDoneAt, e.estimate!.endsAt);
  assert.ok(l.at > 0);
  fs.writeFileSync(job.log, 'loading\n 50%|#####     | 5/10 [00:10<00:20,  2.00s/it]\n\x1b[32mshard 5 written\x1b[0m\n');
  l = await listed();
  const read = l.running.find((x) => x.id === e.id)!;
  assert.equal(read.progress?.fraction, 0.5);
  assert.equal(read.lastLine, 'shard 5 written');
  assert.equal(read.estimate?.source, 'output', 'its own time left comes first');
  assert.ok(Math.abs(read.estimate!.endsAt - (Date.now() + 20_000)) < 5000);
  const log = (await call('GET', `/api/jobs/${encodeURIComponent(e.id)}/log`)).body;
  assert.match(log.text, /shard 5 written/);
  assert.ok(!log.text.includes('\x1b'), 'plain text');
  assert.equal(log.truncated, false);
  assert.equal((await call('DELETE', `/api/jobs/${encodeURIComponent(e.id)}`)).status, 409, 'not while it runs');
  await finish(job.id);
  l = await listed();
  assert.ok(!l.running.some((x) => x.id === e.id));
  const done = l.ended.find((x) => x.id === e.id)!;
  assert.equal(done.state, 'done');
  assert.equal(done.exitCode, 0);
  assert.equal(done.lastLine, 'shard 5 written');
  assert.equal(done.progress?.fraction, 0.5);
  assert.equal(done.stoppable, undefined);
  assert.equal((await call('POST', `/api/jobs/${encodeURIComponent(e.id)}/stop`)).status, 409);
  assert.equal((await call('DELETE', `/api/jobs/${encodeURIComponent(e.id)}`)).status, 200);
  assert.ok(!(await listed()).ended.some((x) => x.id === e.id));
  assert.equal((await entry(job.id)).state, 'done', '`job status` still knows a cleared one');
  assert.equal((await call('GET', '/agent/jobs/j-ffffff')).status, 404);
  assert.deepEqual((await call('GET', '/agent/jobs/j-ffffff')).body, { error: 'There is no such job' });
});

test('a failed job says its exit code', async () => {
  const job = await register('breaks');
  await finish(job.id, 'failed', 2);
  const e = await entry(job.id);
  assert.equal(e.state, 'failed');
  assert.equal(e.reason, 'Exit code 2');
});

test('--after waits, and starts when the job it waits for is done', async () => {
  const first = await register('Fetch');
  const second = await register('Embed', { after: ['Fetch'], etaMs: 1000 });
  assert.equal(second.start, false);
  assert.equal(second.waitingFor, 'Fetch');
  const q = (await listed()).queued.find((x) => x.id === `job:${second.id}`)!;
  assert.deepEqual(q.after, [`job:${first.id}`]);
  assert.equal(q.waitingFor, 'Fetch');
  assert.equal(q.startsAt, undefined, 'Fetch has no estimate');
  assert.deepEqual((await call('GET', `/agent/jobs/${second.id}/go`)).body, { wait: 'Fetch' }, 'held, then still waiting');
  const go = call('GET', `/agent/jobs/${second.id}/go`);
  await sleep(100);
  const at = Date.now();
  await finish(first.id);
  assert.deepEqual((await go).body, { start: true });
  assert.ok(Date.now() - at < 300, 'told as soon as it may start');
  assert.equal((await entry(second.id)).state, 'running');
  // By id too, and one already done lets it start at once.
  const third = await register('Report', { after: [first.id] });
  assert.equal(third.start, true);
  await finish(second.id);
  await finish(third.id);
});

test('a dependency that fails or is stopped cancels what waits for it, and so on', async () => {
  const a = await register('Compile');
  const b = await register('Test', { after: [a.id] });
  const c = await register('Ship', { after: ['Test'] });
  const go = call('GET', `/agent/jobs/${c.id}/go`);
  await sleep(50);
  await finish(a.id, 'failed', 1);
  assert.deepEqual((await go).body, { cancel: 'Waited for Test, which never started' });
  assert.equal((await entry(b.id)).reason, 'Waited for Compile, which failed');
  assert.equal((await entry(b.id)).state, 'cancelled');
  assert.equal((await entry(c.id)).state, 'cancelled');
  const late = await register('Late', { after: ['Compile'] });
  assert.equal(late.start, false);
  assert.equal(late.waitingFor, 'Waited for Compile, which failed');
});

test('one at a time in a queue, in the order they came', async () => {
  const a = await register('one', { queue: 'gpu', etaMs: 60_000 });
  const b = await register('two', { queue: 'gpu', etaMs: 30_000 });
  const c = await register('three', { queue: 'gpu', etaMs: 10_000 });
  const other = await register('elsewhere', { queue: 'cpu', etaMs: 5000 });
  assert.deepEqual([a.start, b.start, c.start, other.start], [true, false, false, true]);
  assert.equal(b.waitingFor, 'its turn in queue gpu');
  const l = await listed();
  const [two, three] = l.queued.filter((x) => x.queue === 'gpu');
  assert.deepEqual([two.name, two.position, three.name, three.position], ['two', 1, 'three', 2]);
  const one = l.running.find((x) => x.name === 'one')!;
  assert.equal(two.startsAt, one.estimate!.endsAt);
  assert.equal(two.estimate!.endsAt, two.startsAt! + 30_000);
  assert.equal(three.startsAt, two.estimate!.endsAt);
  assert.equal(l.allDoneAt, three.estimate!.endsAt);
  await finish(a.id);
  assert.equal((await entry(b.id)).state, 'running');
  assert.equal((await entry(c.id)).state, 'queued');
  assert.equal((await entry(c.id)).position, 1);
  await finish(b.id, 'failed', 1);
  assert.equal((await entry(c.id)).state, 'running', 'a queue goes on after a failure');
  await finish(c.id);
  await finish(other.id);
});

test('an unknown job to wait for, or a bad progress pattern, is refused in words', async () => {
  const runner = proc();
  const r = await call('POST', '/agent/jobs', { name: 'x', command: 'true', cwd: tmp, pid: runner.pid, after: ['No such thing'] });
  assert.equal(r.status, 400);
  assert.deepEqual(r.body, { error: 'There is no job called "No such thing" to wait for' });
  assert.equal((await call('POST', '/agent/jobs', { name: 'x', command: 'true', cwd: tmp, pid: runner.pid, progress: '(' })).status, 400);
  assert.equal((await call('POST', '/agent/jobs', { name: 'x', command: 'true', cwd: tmp, pid: 1 })).status, 400);
});

test('a job whose job command is gone ends failed, or stopped when that was asked', async () => {
  const a = await register('orphan');
  const b = await register('waits', { after: [a.id] });
  await kill(a.runner);
  jobs.tick();
  assert.equal((await entry(a.id)).state, 'failed');
  assert.equal((await entry(a.id)).reason, 'Its job command ended without a word');
  assert.equal((await entry(b.id)).state, 'cancelled');
  const c = await register('asked');
  await call('POST', `/agent/jobs/${c.id}/stop`);
  assert.equal((await entry(c.id)).state, 'running', 'asked, and not yet ended');
  await kill(c.runner);
  jobs.tick();
  assert.equal((await entry(c.id)).state, 'stopped');
});

test('stopping one that waits cancels it at once', async () => {
  const a = await register('ahead', { queue: 'q' });
  const b = await register('behind', { queue: 'q' });
  const go = call('GET', `/agent/jobs/${b.id}/go`);
  await sleep(50);
  assert.equal((await call('POST', `/api/jobs/job:${b.id}/stop`)).status, 200);
  assert.deepEqual((await go).body, { cancel: 'Stopped while it waited' });
  assert.equal((await entry(b.id)).state, 'cancelled');
  await finish(a.id);
});

test('stopping a running one ends its command’s group, killing what ignores it', async () => {
  const job = await register('stubborn');
  const command = proc("trap '' TERM; sleep 60");
  await call('POST', `/agent/jobs/${job.id}`, { state: 'running', pid: command.pid });
  await sleep(100);
  assert.equal((await call('POST', `/agent/jobs/${job.id}/stop`)).status, 200);
  assert.equal((await entry(job.id)).stoppable, undefined, 'asked once');
  await until(() => command.signalCode === 'SIGKILL', 'the kill');
  assert.equal(processAlive(command.pid!), false);
  await call('POST', `/agent/jobs/${job.id}`, { state: 'failed', exitCode: 137 });
  assert.equal((await entry(job.id)).state, 'stopped', 'it was stopped, whatever its command said');
  // Stopped before its command said which process it is: ended when it does.
  const late = await register('late');
  await call('POST', `/agent/jobs/${late.id}/stop`);
  const c2 = proc();
  await call('POST', `/agent/jobs/${late.id}`, { state: 'running', pid: c2.pid });
  await until(() => c2.signalCode !== null, 'the stop of a late start');
  await finish(late.id, 'stopped', 143);
});

test('the same command in the same folder took this long before', async () => {
  const past = (id: string, ms: number, state: Registered['state'] = 'done') =>
    saveRegistered(db, { id, state, name: 'tune', command: 'make tune', cwd: tmp, pid: 99999, log: path.join(tmp, id), after: [], queuedAt: 1000, startedAt: Date.now() - 100_000 - ms, endedAt: Date.now() - 100_000 }, 'make tune');
  [10, 20, 30, 40, 50].forEach((m, i) => past(`j-h${i}`, m * 60_000));
  past('j-hf', 1000, 'failed');
  assert.equal(historyMs(db, 'make tune', tmp), 30 * 60_000);
  assert.equal(historyMs(db, 'make tune', '/elsewhere'), undefined);
  const job = await register('tune');
  const e = (await listed()).running.find((x) => x.id === `job:${job.id}`)!;
  assert.equal(e.estimate?.source, 'history');
  assert.equal(e.estimate!.endsAt, e.startedAt! + 30 * 60_000);
  await finish(job.id);
});

test('the estimate takes the job’s own figure, then its progress, the agent, history', () => {
  const now = 1_000_000;
  const samples = [{ at: now - 60_000, fraction: 0.25 }, { at: now, fraction: 0.5 }];
  const all = { samples, startedAt: now - 120_000, etaMs: 5000, historyMs: 7000, now };
  assert.deepEqual(estimateRunning({ ...all, reading: { leftMs: 3000, leftAt: now - 1000 } }), { endsAt: now + 2000, source: 'output', confidence: 'high' });
  assert.equal(estimateRunning(all)?.source, 'progress');
  assert.equal(estimateRunning(all)?.endsAt, now + 120_000);
  assert.deepEqual(estimateRunning({ ...all, samples: [] }), { endsAt: now - 115_000, source: 'agent', confidence: 'low' });
  assert.equal(estimateRunning({ ...all, samples: [], etaMs: undefined })?.source, 'history');
  assert.equal(estimateRunning({ ...all, samples: [], etaMs: undefined, historyMs: undefined }), undefined);
});

test('which background task is a `job run`', () => {
  assert.ok(runsJob('job run --name x -- make'));
  assert.ok(runsJob('cd a && job run -- make'));
  assert.ok(runsJob('/data/shelltools/bin/job run -- make'));
  assert.ok(!runsJob('job list'));
  assert.ok(!runsJob('cronjob run'));
  const j = { id: 'j-abc123', queuedAt: 10_000 } as Registered;
  const t: BackgroundTask = { id: 't', description: 'Train the model', status: 'running', startedAt: 9000 };
  assert.ok(isJobTask(t, 'job run -- train', [j], () => '', 20_000));
  assert.ok(isJobTask(t, undefined, [j], () => 'job j-abc123 started: Train\n', 20_000));
  assert.ok(!isJobTask(t, 'make', [j], () => 'ok', 20_000));
  assert.ok(!isJobTask({ ...t, description: 'job run tests' }, 'make check', [j], () => '', 20_000), 'the command is known: its words about itself do not count');
  assert.ok(isJobTask({ ...t, description: 'job run --name x -- make' }, undefined, [j], () => '', 20_000));
  assert.ok(!isJobTask({ ...t, kind: 'local_agent', description: 'Fix job run' }, undefined, [j], () => `job ${j.id} started`, 20_000), 'a subagent is never a job');
  assert.ok(!isJobTask(t, 'job run -- train', [], () => '', 20_000), 'no job registered: it is shown');
  assert.ok(!isJobTask({ ...t, startedAt: 100_000 }, 'job run -- x', [j], () => '', 200_000), 'another job’s time');
  assert.ok(!isJobTask(t, 'job run -- train && sleep 999', [{ ...j, endedAt: 20_000 }], () => '', 200_000), 'what runs on after its job is a task again');
  assert.equal(kindOf('local_bash'), 'command');
  assert.equal(kindOf('local_agent'), 'subagent');
  assert.equal(kindOf('monitor'), 'monitor');
  assert.equal(kindOf(undefined), 'task');
});

const taskFiles = path.join(os.tmpdir(), `claude-${os.userInfo().uid}`, 'jobs-test-project');
function taskOutput(sid: string, task: string, text: string) {
  const dir = path.join(taskFiles, sid, 'tasks');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${task}.output`), text);
}

test('sessions’ background tasks: followed, recorded when they end, cleared for good', async () => {
  const w = session('claude:jobstest-tasks', 'Serve the model');
  const started = Date.now() - 60_000;
  const t: BackgroundTask = { id: 'b1', description: 'Build the site', kind: 'local_bash', status: 'running', startedAt: started, toolUseId: 'use1' };
  commands.set('use1', 'npm run site');
  w.running = [t];
  taskOutput('jobstest-tasks', 'b1', 'page 30/120\n');
  let l = await listed();
  const id = 'task:claude:jobstest-tasks:b1';
  const e = l.running.find((x) => x.id === id)!;
  assert.deepEqual([e.kind, e.name, e.command, e.cwd, e.session?.title], ['command', 'Build the site', 'npm run site', tmp, 'Serve the model']);
  assert.equal(e.progress?.fraction, 0.25);
  assert.equal(e.lastLine, 'page 30/120');
  assert.equal(e.stoppable, true);
  assert.equal((await call('GET', `/api/jobs/${encodeURIComponent(id)}/log`)).body.text, 'page 30/120\n');
  assert.equal((await call('POST', `/api/jobs/${encodeURIComponent(id)}/stop`)).status, 200);
  assert.ok(stopped.includes('task claude:jobstest-tasks b1'));
  w.running = [];
  w.ended = [{ ...t, status: 'completed', endedAt: Date.now() }];
  l = await listed();
  assert.ok(!l.running.some((x) => x.id === id));
  const done = l.ended.find((x) => x.id === id)!;
  assert.deepEqual([done.state, done.lastLine, done.stoppable], ['done', 'page 30/120', undefined]);
  await call('DELETE', '/api/jobs/ended');
  assert.deepEqual((await listed()).ended, [], 'cleared, and still listed by the session: it stays cleared');
  // One that disappears without a word, its session still there.
  w.ended = [];
  w.running = [{ ...t, id: 'b2' }];
  jobs.tick();
  w.running = [];
  l = await listed();
  assert.equal(l.ended.find((x) => x.id === 'task:claude:jobstest-tasks:b2')!.reason, 'It ended; how is not known');
  assert.equal(l.ended.find((x) => x.id === 'task:claude:jobstest-tasks:b2')!.exitUnknown, true, 'the page says Ended, not Done');
  // And one whose session's agent stopped.
  w.running = [{ ...t, id: 'b3' }];
  jobs.tick();
  work.delete(w.key);
  l = await listed();
  assert.equal(l.ended.find((x) => x.id === 'task:claude:jobstest-tasks:b3')!.state, 'stopped');
  // Outside the app: shown, not stoppable.
  const ext = session('claude:jobstest-ext', 'In VS Code', {}, { external: true });
  ext.running = [{ id: 'x1', description: 'watch the log', kind: 'monitor', status: 'running' }];
  const x = (await listed()).running.find((y) => y.id === 'task:claude:jobstest-ext:x1')!;
  assert.deepEqual([x.kind, x.stoppable], ['monitor', undefined]);
  assert.equal((await call('POST', `/api/jobs/${encodeURIComponent(x.id)}/stop`)).status, 409);
  work.delete(ext.key);
});

test('a session’s `job run` task is the job, not a task beside it', async () => {
  const w = session(KEY, 'Index the corpus', { space: space.id }, { status: 'working' });
  const started = Date.now() - 1000;
  w.running = [
    { id: 'c1', description: 'Train in the background', kind: 'local_bash', status: 'running', startedAt: started, toolUseId: 'use2' },
    { id: 'c2', description: 'Another training', kind: 'local_bash', status: 'running', startedAt: started },
    { id: 'c3', description: 'Lint', kind: 'local_bash', status: 'running', startedAt: started },
  ];
  commands.set('use2', 'job run --name Train -- python train.py');
  const job = await register('Train');
  taskOutput('lead', 'c2', `job ${job.id} started: Train\nstep 1\n`);
  let l = await listed();
  const mine = l.running.filter((x) => x.session?.key === KEY).map((x) => x.id);
  assert.deepEqual(mine.sort(), [`job:${job.id}`, `task:${KEY}:c3`].sort());
  await finish(job.id);
  w.ended = w.running.slice(0, 2).map((t) => ({ ...t, status: 'completed', endedAt: Date.now() }));
  w.running = [];
  l = await listed();
  assert.ok(!l.ended.some((x) => x.id === `task:${KEY}:c1` || x.id === `task:${KEY}:c2`), 'nor in the Finished list');
  assert.ok(l.ended.some((x) => x.id === `job:${job.id}`));
  fs.rmSync(path.join(taskFiles, 'lead'), { recursive: true, force: true });
  work.get(KEY)!.ended = [];
  jobs.tick();
});

test('a session is at work while its jobs and runs wait or run, its own `job run` task counted once', async () => {
  const at = (key = KEY) => sessions.jobsAtWork!(key);
  const w = session(KEY, 'Index the corpus', { space: space.id }, { status: 'idle' });
  jobs.tick();
  assert.equal(at(), 0);
  relisted.length = 0;
  // A job started detached (or adopted, or outliving its agent's process): no background task of the session runs it.
  const first = await register('Crawl');
  jobs.tick();
  assert.equal(at(), 1);
  assert.ok(relisted.includes(KEY), 'its list entry says so');
  // One that waits its turn counts too.
  const second = await register('Index after crawl', { after: [first.id] });
  jobs.tick();
  assert.equal(at(), 2);
  // A `job run` under the session's own background task: that task already counts, so the job does not again.
  const started = Date.now() - 1000;
  w.running = [{ id: 'b1', description: 'Train in the background', kind: 'local_bash', status: 'running', startedAt: started, toolUseId: 'use9' }];
  commands.set('use9', 'job run --name Train -- python train.py');
  const third = await register('Train');
  jobs.tick();
  assert.equal(at(), 2);
  // `setsid job run … & disown` in that task: the task ends and the job runs on. It counts at once, before the next
  // look, so the summary the task's end brings never shows the session with nothing at work.
  const task = w.running;
  w.running = [];
  assert.equal(at(), 3, 'the job counts as soon as the task that ran it ends');
  w.running = task;
  // A run of Experiments it started, while it waits.
  insertRun(db, { id: 'r-mine', spec: { name: 'sweep', command: 'python sweep.py', cwd: tmp, gpus: 1 }, status: 'waiting', why: 'Waiting for a free GPU', info: { startedBy: { session: KEY } } });
  jobs.tick();
  assert.equal(at(), 3);
  assert.equal(at('claude:someone-else'), 0);
  // As each ends, the count goes down, and the session is listed again each time.
  relisted.length = 0;
  updateRun(db, 'r-mine', { status: 'stopped', endedAt: Date.now() });
  await finish(third.id);
  w.running = [];
  assert.equal((await call('POST', `/api/jobs/${second.id}/stop`)).status, 200);
  await finish(first.id);
  jobs.tick();
  assert.equal(at(), 0);
  assert.ok(relisted.includes(KEY), 'listed again once nothing is left');
  relisted.length = 0;
  jobs.tick();
  assert.deepEqual(relisted, [], 'not again while nothing changes');
});

test('Hydor subagents while they work, and how they ended', async () => {
  const child = session('claude:child', 'Review the diff', { parent: KEY }, { status: 'working', turnStartedAt: Date.now() - 5000 });
  let l = await listed();
  const e = l.running.find((x) => x.id === 'child:claude:child')!;
  assert.deepEqual([e.kind, e.name, e.session?.key, e.href, e.stoppable], ['hydor-subagent', 'Review the diff', KEY, '/s/claude%3Achild', true]);
  child.status = 'idle';
  l = await listed();
  assert.equal(l.ended.find((x) => x.id === e.id)!.state, 'done');
  child.status = 'working';
  l = await listed();
  assert.ok(l.running.some((x) => x.id === e.id) && !l.ended.some((x) => x.id === e.id));
  assert.equal((await call('POST', `/api/jobs/${encodeURIComponent(e.id)}/stop`)).status, 200);
  assert.ok(stopped.includes('session claude:child'));
  assert.equal((await listed()).ended.find((x) => x.id === e.id)!.state, 'stopped');
});

test('runs of Experiments, waiting, running and ended', async () => {
  insertRun(db, { id: 'r-one', spec: { name: 'bm25', command: 'python eval.py', cwd: tmp, gpus: 1 }, status: 'waiting', why: 'Waiting for a free GPU', info: { startedBy: { session: KEY } } });
  insertRun(db, { id: 'r-two', spec: { name: 'dense', command: 'python eval.py --dense', cwd: tmp }, status: 'running' });
  updateRun(db, 'r-two', { startedAt: Date.now() - 10_000, metrics: { last: {}, progress: { done: 40, total: 100, at: Date.now() } } });
  let l = await listed();
  const q = l.queued.find((x) => x.id === 'run:r-one')!;
  assert.deepEqual([q.kind, q.waitingFor, q.href, q.session?.key], ['experiment', 'Waiting for a free GPU', '/experiments/r-one', KEY]);
  const r = l.running.find((x) => x.id === 'run:r-two')!;
  assert.deepEqual(r.progress && [r.progress.fraction, r.progress.text], [0.4, '40/100']);
  assert.equal(r.estimate?.source, 'progress');
  assert.equal(l.allDoneAt, undefined, 'one has no estimate');
  assert.equal((await call('POST', `/api/jobs/${encodeURIComponent('run:r-one')}/stop`)).status, 200);
  updateRun(db, 'r-two', { status: 'failed', endedAt: Date.now() });
  l = await listed();
  assert.equal(l.ended.find((x) => x.id === 'run:r-one')!.state, 'cancelled');
  assert.equal(l.ended.find((x) => x.id === 'run:r-two')!.state, 'failed');
  // An archived run leaves Finished, and comes back with it.
  markRun(db, 'r-two', { archived: true });
  assert.equal((await listed()).ended.some((x) => x.id === 'run:r-two'), false);
  markRun(db, 'r-two', { archived: false });
  assert.equal((await listed()).ended.some((x) => x.id === 'run:r-two'), true);
});

test('the project a folder is in: the innermost, never the home folder’s or a root’s, nor a group’s', () => {
  const at = (id: string, folder: string, members?: string[]) => ({ id, name: id, folder, ...(members ? { members } : {}) }) as Space;
  const find = folderProjects([at('home', '/home/x'), at('root', '/'), at('code', '/home/x/code'), at('app', '/home/x/code/app'), at('lab', '/home/x/lab', ['code'])], '/home/x');
  assert.equal(find('/home/x/notes'), undefined);
  assert.equal(find('/srv/data'), undefined);
  assert.equal(find('/home/x/code/src')?.id, 'code');
  assert.equal(find('/home/x/code')?.id, 'code');
  assert.equal(find('/home/x/code/app/web')?.id, 'app');
  assert.equal(find('/home/x/codebase'), undefined);
  assert.equal(find('/home/x/lab/run'), undefined);
  assert.equal(find(undefined), undefined);
});

test('each job’s project: its session’s, else its folder’s; ?project= keeps one project’s, a group’s its projects’', async () => {
  const evalDir = path.join(tmp, 'eval');
  fs.mkdirSync(evalDir, { recursive: true });
  const evals = createSpace(db, { name: 'Eval', folder: evalDir });
  const group = createSpace(db, { name: 'Lab', folder: fs.mkdtempSync(path.join(tmp, 'lab-')), members: [evals.id] });
  insertRun(db, { id: 'r-eval', spec: { name: 'held-out', command: 'python eval.py --split test', cwd: path.join(evalDir, 'runs') }, status: 'running' });
  insertRun(db, { id: 'r-away', spec: { name: 'elsewhere', command: 'python away.py', cwd: os.tmpdir() }, status: 'running' });
  // The session's project wins over the folder its job runs in.
  const job = await register('score eval', { cwd: evalDir });
  try {
    const l = await listed();
    const of = (id: string) => [...l.running, ...l.queued].find((x) => x.id === id)?.project;
    assert.deepEqual(of('run:r-eval'), { id: evals.id, name: 'Eval' });
    assert.equal(of('run:r-away'), undefined);
    assert.deepEqual(of(`job:${job.id}`), { id: space.id, name: 'Search' });
    const ids = async (project: string) => {
      const p = (await call('GET', `/api/jobs?project=${project}`)).body as JobsList;
      return [...p.running, ...p.queued, ...p.servers, ...p.ended].map((x) => x.id);
    };
    const inEval = await ids(evals.id);
    assert.ok(inEval.includes('run:r-eval') && !inEval.includes(`job:${job.id}`) && !inEval.includes('run:r-away'), inEval.join());
    assert.ok((await ids(group.id)).includes('run:r-eval'));
    const inSearch = await ids(space.id);
    assert.ok(inSearch.includes(`job:${job.id}`) && !inSearch.includes('run:r-eval'), inSearch.join());
    assert.deepEqual(await ids('sp-none'), []);
    // ?session= keeps the jobs one session started (its work tray).
    const ofSession = async (key: string) => {
      const p = (await call('GET', `/api/jobs?ended=0&session=${encodeURIComponent(key)}`)).body as JobsList;
      return [...p.running, ...p.queued].map((x) => x.id);
    };
    const mineNow = await ofSession(KEY);
    assert.ok(mineNow.includes(`job:${job.id}`) && !mineNow.includes('run:r-away'), mineNow.join());
    assert.deepEqual(await ofSession('claude:nobody'), []);
  } finally {
    await finish(job.id);
    for (const id of ['r-eval', 'r-away']) updateRun(db, id, { status: 'done', endedAt: Date.now() });
  }
});

test('the pages hear the counts when they change; the list is capped; a week is kept', async () => {
  jobs.tick();
  told.length = 0;
  const a = await register('count me');
  const b = await register('me too', { after: [a.id] });
  jobs.tick();
  const counts = told.filter((e) => e.t === 'jobs');
  assert.deepEqual(counts.at(-1), { t: 'jobs', running: 1, queued: 1 });
  assert.equal(counts.length, 2, 'only when they change');
  await finish(a.id);
  await finish(b.id);
  assert.equal(((await call('GET', '/api/jobs?ended=1')).body as JobsList).ended.length, 1);
  const newest = ((await call('GET', '/agent/jobs?ended=1')).body as JobsList).ended[0];
  assert.equal(newest.id, `job:${b.id}`, 'newest first');
  const log = b.log;
  assert.ok(prune(db, Date.now() + KEEP_MS + 1000) > 0);
  assert.ok(!fs.existsSync(log), 'its log goes with it');
});

test('a session’s environment has the command’s address and token', async () => {
  const s = { agent: 'claude', cwd: tmp, runId: RUN, resume: false, extra: {} } as SpawnInfo;
  const env = (await jobs.spawn!(s, deps))!.env!;
  assert.match(env.HYDOR_JOBS_URL, /^http:\/\/127\.0\.0\.1:\d+\/agent\/jobs$/);
  assert.equal(jobsRunOf(env.HYDOR_JOBS_TOKEN), RUN);
  assert.deepEqual([env.HYDOR_SESSION, env.HYDOR_SESSION_RUN], [undefined, RUN], 'a new Codex thread has no key yet');
  assert.equal((await jobs.spawn!({ ...s, key: KEY }, deps))!.env!.HYDOR_SESSION, KEY);
  assert.equal(await jobs.spawn!({ ...s, extra: { browserOnly: true } as any }, deps), undefined);
  assert.equal(await jobs.spawn!({ ...s, extra: { app: { public: true } } as any }, deps), undefined);
});

const adoptIt = (pid: number, o: Record<string, unknown> = {}) => call('POST', '/agent/jobs', { name: 'crawl', command: 'python crawl.py', cwd: tmp, pid, adoptPid: pid, ...o });

test('adopting a process that already runs: from its own start, with its log, until it is gone', async () => {
  for (const pid of [0, 1, -1, 1.5, NaN]) assert.equal(taskOutputOf(pid), undefined);
  const spawned = Date.now();
  const p = proc();
  assert.equal(taskOutputOf(p.pid!), undefined, 'a non-task stdout is never used as a task log');
  await sleep(1200);
  const log = path.join(tmp, 'crawl.log');
  fs.writeFileSync(log, 'page 30/120\n');
  const r = await adoptIt(p.pid!, { logFile: log });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.deepEqual([r.body.start, r.body.log], [true, log]);
  const id = `job:${r.body.id}`;
  const e = (await listed()).running.find((x) => x.id === id)!;
  assert.ok(Math.abs(e.startedAt! - spawned) < 1500, `started ${e.startedAt! - spawned} ms from when it did`);
  assert.ok(startFromPs(p.pid!) !== undefined && Math.abs(startFromPs(p.pid!)! - spawned) < 2000, 'as ps tells it too');
  assert.deepEqual([e.kind, e.queuedAt, e.progress?.fraction, e.lastLine, e.stoppable, e.session?.key], ['job', undefined, 0.25, 'page 30/120', true, KEY]);
  assert.equal(e.estimate, undefined, 'one reading in its first seconds gives no estimate yet');
  assert.equal((await call('GET', `/api/jobs/${encodeURIComponent(id)}/log`)).body.text, 'page 30/120\n');
  assert.equal((await adoptIt(p.pid!)).body.id, r.body.id, 'the same pid again: the same job');
  assert.equal((await call('POST', `/agent/jobs/${r.body.id}`, { state: 'done', exitCode: 0 })).status, 400);
  const after = await register('after the crawl', { after: ['crawl'] });
  assert.equal(after.start, false);
  assert.equal(after.waitingFor, 'crawl');
  const go = call('GET', `/agent/jobs/${after.id}/go`);
  await kill(p);
  jobs.tick();
  const done = await entry(id);
  assert.deepEqual([done.state, done.exitUnknown, done.exitCode, done.reason], ['done', true, undefined, undefined]);
  assert.deepEqual((await go).body, { start: true }, 'gone counts as done for --after');
  await finish(after.id);
  assert.equal(historyMs(db, 'python crawl.py', tmp), undefined, 'how it ended is not known: not how long it takes');
  prune(db, Date.now() + KEEP_MS + 1000);
  assert.ok(fs.existsSync(log), 'the user’s file stays');
  assert.equal(fs.readFileSync(log, 'utf8'), 'page 30/120\n');
});

test('what cannot be adopted', async () => {
  const p = proc();
  assert.deepEqual((await adoptIt(p.pid!, { after: ['x'] })).status, 400);
  assert.equal((await adoptIt(p.pid!, { queue: 'gpu' })).status, 400);
  assert.equal((await adoptIt(p.pid!, { logFile: 'relative.log' })).status, 400);
  // Nothing of the app's own data, and nothing that is not an ordinary file.
  const secret = path.join(process.env.DATA_DIR!, 'links.key');
  assert.ok(fs.existsSync(secret));
  assert.equal((await adoptIt(p.pid!, { logFile: secret })).status, 400);
  assert.equal((await adoptIt(p.pid!, { logFile: tmp })).status, 400);
  // Nor through a link made after.
  const link = path.join(tmp, 'later.log');
  const r = await adoptIt(p.pid!, { logFile: link });
  assert.equal(r.status, 200);
  fs.symlinkSync(secret, link);
  jobs.tick();
  assert.equal((await call('GET', `/api/jobs/job%3A${r.body.id}/log`)).status, 404);
  assert.equal((await entry(r.body.id)).lastLine, undefined);
  await kill(p);
  const gone = await adoptIt(p.pid!);
  assert.equal(gone.status, 400);
  assert.deepEqual(gone.body, { error: `There is no running process with pid ${p.pid}` });
  assert.equal((await adoptIt(1)).status, 400);
  assert.equal((await adoptIt(process.pid)).status, 400);
});

test('stopping an adopted job signals that process alone, and kills it if it stays', async () => {
  const pidFile = path.join(tmp, 'child.pid');
  const parent = proc(`sleep 60 & echo $! > ${pidFile}; wait`);
  await until(() => fs.existsSync(pidFile) && !!fs.readFileSync(pidFile, 'utf8').trim(), 'the child');
  const child = Number(fs.readFileSync(pidFile, 'utf8'));
  const r = await adoptIt(parent.pid!);
  assert.equal((await call('POST', `/agent/jobs/${r.body.id}/stop`)).status, 200);
  await until(() => parent.signalCode === 'SIGTERM', 'its end');
  assert.ok(processAlive(child), 'not its group');
  process.kill(child, 'SIGKILL');
  jobs.tick();
  assert.deepEqual([(await entry(r.body.id)).state, (await entry(r.body.id)).exitUnknown], ['stopped', undefined]);
  const stubborn = proc("trap '' TERM; while :; do sleep 0.2; done");
  await sleep(100);
  const s = await adoptIt(stubborn.pid!);
  await call('POST', `/agent/jobs/${s.body.id}/stop`);
  await until(() => stubborn.signalCode === 'SIGKILL', 'the kill');
  jobs.tick();
  assert.equal((await entry(s.body.id)).state, 'stopped');
});

test('a session task whose process is adopted is shown once, as the job', async () => {
  const w = session('claude:jobstest-adopt', 'Crawl');
  taskOutput('jobstest-adopt', 'a1', '');
  const out = path.join(taskFiles, 'jobstest-adopt', 'tasks', 'a1.output');
  w.running = [{ id: 'a1', description: 'Crawl the archive', kind: 'local_bash', status: 'running', startedAt: Date.now() }];
  const id = 'task:claude:jobstest-adopt:a1';
  assert.ok((await listed()).running.some((x) => x.id === id));
  // As Claude Code runs it: the process's output is the task's file.
  const fd = fs.openSync(out, 'a');
  const p = spawn('sh', ['-c', 'echo "step 3/6"; exec sleep 60'], { detached: true, stdio: ['ignore', fd, fd] });
  children.push(p);
  fs.closeSync(fd);
  await until(() => fs.readFileSync(out, 'utf8').includes('step'), 'its line');
  const r = await adoptIt(p.pid!);
  let l = await listed();
  assert.ok(!l.running.some((x) => x.id === id) && !l.ended.some((x) => x.id === id));
  const e = l.running.find((x) => x.id === `job:${r.body.id}`)!;
  assert.deepEqual([e.progress?.fraction, e.lastLine], [0.5, 'step 3/6'], 'read from the task’s output when no log is named');
  await kill(p);
  w.running = [];
  w.ended = [{ id: 'a1', description: 'Crawl the archive', kind: 'local_bash', status: 'completed', startedAt: Date.now() - 1000, endedAt: Date.now() }];
  l = await listed();
  assert.ok(!l.ended.some((x) => x.id === id), 'nor once it is over');
  assert.equal(l.ended.find((x) => x.id === `job:${r.body.id}`)!.exitUnknown, true);
  work.delete(w.key);
});

test('the `job` command itself, against these routes', async () => {
  const run = 'eeeeffff0000';
  runs.set(run, KEY);
  const url = `${await http.listen({ host: '127.0.0.1', port: 0 })}/agent/jobs`;
  const bin = path.join(APP_ROOT, 'scripts', 'agent-tools', 'bin', 'job');
  const env = { ...process.env, HYDOR_JOBS_URL: url, HYDOR_JOBS_TOKEN: jobsToken(run), JOB_TEST_SPEEDUP: '20' };
  const job = (...args: string[]) => {
    const c = spawn(process.execPath, [bin, ...args], { cwd: tmp, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    c.stdout.on('data', (b) => (out += b));
    c.stderr.on('data', (b) => (out += b));
    const done = new Promise<number | null>((resolve) => c.on('close', resolve));
    return { out: () => out, done };
  };
  const first = job('run', '--name', 'e2e first', '--queue', 'e2e', '--', 'echo step 1/4; sleep 1.5');
  await until(() => first.out().includes('started'), 'the first to start', 15_000);
  const second = job('run', '--name', 'e2e second', '--after', 'e2e first', '--', 'echo second ran');
  await until(() => second.out().includes('waits'), 'the second to wait', 15_000);
  await until(() => jobs.list().running.find((e) => e.name === 'e2e first')?.progress?.fraction === 0.25, 'its progress', 10_000);
  assert.equal(jobs.list().queued.find((e) => e.name === 'e2e second')?.waitingFor, 'e2e first');
  assert.equal(await first.done, 0, first.out());
  assert.equal(await second.done, 0, second.out());
  assert.match(second.out(), /second ran/);
  const ended = jobs.list().ended.filter((e) => e.name.startsWith('e2e'));
  assert.deepEqual(ended.map((e) => [e.name, e.state]).sort(), [['e2e first', 'done'], ['e2e second', 'done']]);
  // Stopped from the app: the command ends, and `job` says so.
  const third = job('run', '--name', 'e2e stop', '--', 'sleep 60');
  await until(() => third.out().includes('started'), 'the third to start', 15_000);
  const id = jobs.list().running.find((e) => e.name === 'e2e stop')!.id;
  await sleep(300);
  assert.equal((await call('POST', `/api/jobs/${id}/stop`)).status, 200);
  assert.notEqual(await third.done, 0);
  assert.equal((await entry(id)).state, 'stopped');
  const seen = job('list', '--all');
  assert.equal(await seen.done, 0, seen.out());
  assert.match(seen.out(), /e2e stop/);
  const wait = job('wait', id.slice('job:'.length));
  assert.equal(await wait.done, 1, wait.out());
  // And adopting work that already runs.
  const running = proc('sleep 2');
  const adopted = job('adopt', '--pid', String(running.pid), '--name', 'e2e adopted');
  assert.equal(await adopted.done, 0, adopted.out());
  const short = /job (j-[0-9a-f]+) adopted: e2e adopted/.exec(adopted.out())![1];
  const over = job('wait', short);
  assert.equal(await over.done, 0, over.out());
  assert.match(over.out(), /exit code not known/);
});

// ---- tags -------------------------------------------------------------------------------------------------------------------

const clearTags = () => db.exec('delete from bg_job_tags; delete from bg_job_item_tags');
const put = (id: string, tags: string[]) => call('PUT', `/api/jobs/${encodeURIComponent(id)}/tags`, { tags });
const every = (l: JobsList) => [...l.running, ...l.queued, ...l.servers, ...l.ended];
const find = async (id: string) => every(await listed()).find((e) => e.id === id)!;
const tagsOf = (e: JobEntry) => [e.tags, e.tagsFrom];
const task = (id: string, o: Partial<BackgroundTask> = {}): BackgroundTask => ({ id, description: `Work ${id}`, kind: 'local_bash', status: 'running', startedAt: Date.now() - 1000, ...o });
const use = (name: string) => tagsInUse(db, 100).find((t) => t.name === name)?.uses || undefined;
const BROAD = BROAD_TAGS.map((t) => t.name);

test('tags are kept lower case, hyphened, three at most, in any script', () => {
  assert.equal(normalTag('  Intent data '), 'intent-data');
  assert.equal(normalTag('word_suggest'), 'word-suggest');
  assert.equal(normalTag('--A//b!!--'), 'a-b');
  assert.equal(normalTag('Αναζήτηση Εργασιών'), 'αναζήτηση-εργασιών');
  assert.equal(normalTag('?!'), '');
  assert.equal(normalTag('x'.repeat(40)).length, 32);
  assert.deepEqual(normalTags(['UI, ui', 'Intent data', '', 'c', 'd']), ['ui', 'intent-data', 'c']);
  assert.deepEqual(normalTags('a,b'), ['a', 'b']);
  assert.deepEqual(normalTags([3, null, 'ok']), ['ok']);
  assert.deepEqual(normalTags(undefined), []);
});

test('a job’s own tags, by an agent or a person; the tags in use named when it got none or a new one', async () => {
  clearTags();
  const first = await register('tag one', { tags: ['Intent Data, UI'] });
  assert.deepEqual([first.tags, first.tagsInUse], [['intent-data', 'ui'], BROAD], 'new, and no others in use yet: the broad ones');
  assert.deepEqual(tagsOf(await find(`job:${first.id}`)), [['intent-data', 'ui'], 'agent']);
  await sleep(5);
  const second = await register('tag two', { tags: ['ui'] });
  assert.deepEqual([second.tags, second.tagsInUse], [['ui'], undefined], 'in use already: nothing to say');
  const broad = await register('tag broad', { tags: ['Builds'] });
  assert.deepEqual([broad.tags, broad.tagsInUse], [['builds'], undefined], 'a broad tag is known even while unused');
  await sleep(5);
  const rest = BROAD.filter((t) => t !== 'builds');
  const third = await register('tag three', { tags: ['checkout'] });
  assert.deepEqual([third.tags, third.tagsInUse], [['checkout'], ['builds', 'ui', 'intent-data', ...rest].slice(0, 12)], 'the one used last first, then the broad ones, without its own');
  const bare = await register('tag none');
  assert.deepEqual([bare.tags, bare.tagsInUse], [undefined, ['checkout', 'builds', 'ui', 'intent-data', ...rest].slice(0, 12)]);
  // Tags in use, the one used last first, then the broad ones not used yet in their order, with what each covers.
  const l = await listed();
  const unused = BROAD_TAGS.filter((t) => t.name !== 'builds');
  assert.deepEqual(l.tags!.map((t) => [t.name, t.uses]), [['checkout', 1], ['builds', 1], ['ui', 2], ['intent-data', 1], ...unused.map((t) => [t.name, 0])]);
  assert.ok(l.tags!.slice(0, 4).every((t) => Math.abs(t.lastAt - Date.now()) < 5000));
  assert.deepEqual(l.tags!.slice(4).map((t) => [t.lastAt, t.covers]), unused.map((t) => [0, t.covers]));
  assert.equal(l.tags!.find((t) => t.name === 'builds')!.covers, BROAD_TAGS.find((t) => t.name === 'builds')!.covers, 'a broad tag in use says what it covers too');
  assert.equal(l.tags!.find((t) => t.name === 'checkout')!.covers, undefined);
  await finish(first.id);
  assert.deepEqual(tagsOf(await find(`job:${first.id}`)), [['intent-data', 'ui'], 'agent'], 'ended ones too');
  // A person on the page, or an agent with `job tag`, changes them; clearing leaves the job with none.
  const set = await put(`job:${bare.id}`, ['Tests']);
  assert.deepEqual(tagsOf(set.body.job), [['tests'], 'person']);
  assert.deepEqual(tagsOf(await find(`job:${bare.id}`)), [['tests'], 'person']);
  const viaAgent = await call('PUT', `/agent/jobs/${bare.id}/tags`, { tags: ['analysis'] }, bearer());
  assert.deepEqual(tagsOf(viaAgent.body.job), [['analysis'], 'agent']);
  assert.deepEqual(tagsOf((await put(`job:${bare.id}`, [])).body.job), [undefined, undefined]);
  assert.equal((await call('PUT', `/agent/jobs/${bare.id}/tags`, { tags: ['x'] }, {})).status, 401);
  assert.equal((await put('job:j-ffffff', ['x'])).status, 404);
  assert.equal((await call('PUT', `/api/jobs/job%3A${bare.id}/tags`, {})).status, 400, 'no list is not an empty one');
  for (const j of [second, broad, third, bare]) await finish(j.id);
  // Twelve are named at most.
  for (let i = 0; i < 14; i++) await finish((await register(`many ${i}`, { tags: [`t${i}`] })).id);
  const many = await register('tag many');
  assert.equal(many.tagsInUse!.length, 12);
  await finish(many.id);
  // A tag not given for 180 days is forgotten; the tags kept for one entry, after 8 days.
  setItemTags(db, 'task:claude:old:t1', ['ui'], 'person', Date.now());
  setHelperTag(db, 'task:claude:old:t2', 'ui', Date.now());
  const kept = () => (db.prepare('select id from bg_job_item_tags order by id').all() as { id: string }[]).map((r) => r.id);
  prune(db, Date.now() + ITEM_TAG_KEEP_MS - 1000);
  assert.deepEqual(kept(), ['task:claude:old:t1', 'task:claude:old:t2']);
  prune(db, Date.now() + ITEM_TAG_KEEP_MS + 1000);
  assert.deepEqual(kept(), []);
  assert.ok(tagsInUse(db, 100).some((t) => t.uses > 0));
  prune(db, Date.now() + TAG_KEEP_MS + 1000);
  assert.deepEqual(tagsInUse(db, 100).map((t) => [t.name, t.uses]), BROAD.map((t) => [t, 0]), 'only the broad ones, unused, are left');
  assert.deepEqual(db.prepare(`select name from sqlite_master where name = 'bg_job_session_tags'`).all(), [], 'the session tags of the first version are gone');
});

test('each piece of work has its own tags: a task, a subagent, a server; its session’s do not pass on', async () => {
  clearTags();
  const key = 'claude:tagged';
  const run = '111122223333';
  runs.set(run, key);
  const w = session(key, 'Collect intent data');
  w.running = [task('s1'), task('srv', { description: 'Serve', toolUseId: 'serve1' }), task('s2')];
  commands.set('serve1', 'npm run dev');
  w.ended = [task('e1', { status: 'completed', endedAt: Date.now() })];
  jobs.tick();
  const mine = await register('mine', { tags: ['analysis'] });
  assert.equal((await find(`task:${key}:s1`)).tags, undefined, 'a job with tags does not tag the other work of its session');
  // A person on the page, on a task and on a server; an agent on another; each by who did it.
  told.length = 0;
  const set = await put(`task:${key}:s1`, ['Tests', 'ui']);
  assert.equal(set.status, 200, JSON.stringify(set.body));
  assert.deepEqual(tagsOf(set.body.job), [['tests', 'ui'], 'person']);
  assert.ok(told.some((e) => e.t === 'jobs'), 'open pages reload');
  assert.deepEqual(tagsOf((await put(`task:${key}:srv`, ['Deployment'])).body.job), [['deployment'], 'person']);
  const viaAgent = await call('PUT', `/agent/jobs/${encodeURIComponent(`task:${key}:s2`)}/tags`, { tags: ['Builds'] }, bearer(run));
  assert.deepEqual(tagsOf(viaAgent.body.job), [['builds'], 'agent']);
  const l = await listed();
  assert.ok(l.servers.some((e) => e.id === `task:${key}:srv`));
  assert.deepEqual(tagsOf(every(l).find((e) => e.id === `task:${key}:s1`)!), [['tests', 'ui'], 'person']);
  assert.deepEqual(tagsOf(every(l).find((e) => e.id === `task:${key}:srv`)!), [['deployment'], 'person']);
  assert.deepEqual(tagsOf(every(l).find((e) => e.id === `task:${key}:s2`)!), [['builds'], 'agent']);
  assert.deepEqual(tagsOf(every(l).find((e) => e.id === `job:${mine.id}`)!), [['analysis'], 'agent'], 'its own stay');
  assert.equal(every(l).find((e) => e.id === `task:${key}:e1`)!.tags, undefined);
  assert.deepEqual([use('tests'), use('ui'), use('deployment'), use('builds')], [1, 1, 1, 1]);
  // One that ended keeps them; its stored entry holds none, they are kept beside it.
  assert.deepEqual(tagsOf((await put(`task:${key}:e1`, ['maintenance'])).body.job), [['maintenance'], 'person']);
  const stored = db.prepare('select data from bg_jobs where id = ?').get(`task:${key}:e1`) as { data: string };
  assert.ok(!stored.data.includes('maintenance'), 'resolved tags are not stored with the entry');
  assert.deepEqual(tagsOf(await find(`task:${key}:e1`)), [['maintenance'], 'person']);
  // A Hydor subagent has its own, not its lead's.
  session('claude:tagged-child', 'Helper', { parent: key }, { status: 'working', turnStartedAt: Date.now() });
  assert.equal((await find('child:claude:tagged-child')).tags, undefined);
  assert.deepEqual(tagsOf((await put('child:claude:tagged-child', ['development'])).body.job), [['development'], 'person']);
  assert.deepEqual(tagsOf(await find(`task:${key}:s1`)), [['tests', 'ui'], 'person'], 'the lead’s work stays as it was');
  assert.deepEqual(tagsOf(await find('child:claude:tagged-child')), [['development'], 'person']);
  // Cleared, it has none (the helper model may tag it again later).
  assert.deepEqual(tagsOf((await put(`task:${key}:s1`, [])).body.job), [undefined, undefined]);
  assert.equal((await call('PUT', `/api/jobs/task%3A${key}%3As1/tags`, { tags: 'ui' })).status, 400);
  await finish(mine.id);
  work.delete('claude:tagged-child');
  work.delete(key);
  jobs.tick();
});

test('a run of Experiments is tagged experiments, and is never asked about; a person can change it', async () => {
  insertRun(db, { id: 'r-alone', spec: { name: 'alone', command: 'python x.py', cwd: tmp }, status: 'running' });
  asked.length = 0;
  assert.deepEqual(tagsOf(await find('run:r-alone')), [['experiments'], 'kind']);
  await sleep(30);
  assert.ok(!asked.some((q) => q.items.some((i) => i.name === 'alone')), 'the helper model is not asked about it');
  assert.equal(use('experiments'), undefined, 'a kind’s tag is not a count');
  const r = await put('run:r-alone', ['evaluation-runs']);
  assert.deepEqual([r.status, tagsOf(r.body.job)], [200, [['evaluation-runs'], 'person']]);
  assert.deepEqual(tagsOf((await put('run:r-alone', [])).body.job), [['experiments'], 'kind']);
  updateRun(db, 'r-alone', { status: 'done', endedAt: Date.now() });
  assert.deepEqual(tagsOf(await find('run:r-alone')), [['experiments'], 'kind'], 'ended too');
});

test('a job of no session can be tagged; a confidential session’s tags stay out of the ones in use', async () => {
  const cli = { authorization: `Bearer ${createAccessToken(db, 'The command line again').token}` };
  const shell = proc();
  const own = (await call('POST', '/agent/jobs', { name: 'by hand', command: 'true', cwd: tmp, pid: shell.pid }, cli)).body as JobRegistered;
  assert.deepEqual(tagsOf((await put(`job:${own.id}`, ['by-hand'])).body.job), [['by-hand'], 'person']);
  await call('POST', `/agent/jobs/${own.id}`, { state: 'done', exitCode: 0 }, cli);
  session('custom:secret', 'Secret work', { confidential: true });
  const hidden = (await call('POST', '/agent/jobs', { name: 'quiet', command: 'true', cwd: tmp, pid: shell.pid, session: 'custom:secret', tags: ['secret-name'] }, cli)).body as JobRegistered;
  assert.deepEqual(hidden.tags, ['secret-name']);
  assert.equal(use('secret-name'), undefined);
  await call('POST', `/agent/jobs/${hidden.id}`, { state: 'done', exitCode: 0 }, cli);
  work.delete('custom:secret');
});

test('adopting with tags, and again with others', async () => {
  const p = proc();
  const a = await adoptIt(p.pid!, { tags: ['crawl'] });
  assert.deepEqual(a.body.tags, ['crawl']);
  const again = await adoptIt(p.pid!, { tags: ['archive'] });
  assert.deepEqual([again.body.id, again.body.tags], [a.body.id, ['archive']]);
  assert.deepEqual((await adoptIt(p.pid!)).body.tags, ['archive'], 'none given: they stay');
  assert.deepEqual(tagsOf(await entry(a.body.id)), [['archive'], 'agent']);
  await kill(p);
  jobs.tick();
});

test('work with no tags is put to the helper model, each piece by itself: one call, when the work is listed', async () => {
  // Whatever earlier tests left is asked about first, so that only these are new.
  await listed();
  await sleep(20);
  clearTags();
  await finish((await register('seed', { tags: ['word-suggest'] })).id);
  asked.length = 0;
  const a = session('claude:ask-a', 'Fix the checkout page', { space: space.id });
  session('custom:ask-secret', 'Private numbers', { confidential: true }, { running: [task('p1', { description: 'Private job' })] });
  const long = `python ${'x'.repeat(300)}`;
  commands.set('longcmd', long);
  a.running = [
    task('a1', { description: 'Run the page tests' }),
    task('a2', { description: 'Train the page ranker', toolUseId: 'longcmd' }),
    task('a3', { description: 'Watch the build', kind: 'monitor' }),
  ];
  jobs.tick();
  assert.equal(asked.length, 0, 'never from a look of its own');
  const say: Record<string, string> = { 'Run the page tests': 'Tests', 'Train the page ranker': 'experiments', 'Watch the build': 'A New Kind!' };
  answer = async (q) => q.items.map((i) => say[i.name] ?? null);
  told.length = 0;
  const first = await listed();
  assert.equal(first.running.find((e) => e.id === 'task:claude:ask-a:a1')!.tags, undefined, 'the list does not wait for it');
  await until(() => !!use('tests'), 'the picks');
  assert.equal(asked.length, 1);
  const q = asked[0];
  assert.deepEqual(q.items.map((i) => i.name).sort(), ['Run the page tests', 'Train the page ranker', 'Watch the build']);
  const item = (n: string) => q.items.find((i) => i.name === n)!;
  assert.deepEqual(item('Run the page tests'), { name: 'Run the page tests', kind: 'command', session: 'Fix the checkout page' });
  assert.equal(item('Watch the build').kind, 'monitor');
  assert.equal(item('Train the page ranker').command, `${long.slice(0, 199)}…`, 'a command is cut to 200 characters');
  assert.ok(!q.items.some((i) => i.name === 'Private job'), 'nothing of a confidential session is sent');
  assert.ok(!q.items.some((i) => i.name === 'seed'), 'work that has tags is not asked about');
  // The vocabulary: those in use with how often, then every broad one with what it covers.
  assert.deepEqual(q.tags[0], { name: 'word-suggest', uses: 1 });
  assert.deepEqual(q.tags.slice(1), BROAD_TAGS.map((t) => ({ name: t.name, uses: 0, covers: t.covers })));
  const prompt = tagPrompt(q);
  assert.match(prompt, /- word-suggest \(1\)[^]*- experiments: training, evaluation, sweeps, benchmarks[^]*1\. Run the page tests \(command\)\n {3}session: Fix the checkout page/);
  assert.match(prompt, /2\. Train the page ranker \(command\)\n {3}command: python x+…/);
  assert.match(prompt, /broad kind of work[^]*Never a project, product, topic or session name/);
  assert.ok(told.some((e) => e.t === 'jobs'), 'the page is told to reload');
  // Two pieces of one session get different picks, normalized, and counted.
  assert.deepEqual(tagsOf(await find('task:claude:ask-a:a1')), [['tests'], 'helper']);
  assert.deepEqual(tagsOf(await find('task:claude:ask-a:a2')), [['experiments'], 'helper']);
  assert.deepEqual(tagsOf(await find('task:claude:ask-a:a3')), [['a-new-kind'], 'helper']);
  assert.deepEqual([use('tests'), use('experiments'), use('a-new-kind')], [1, 1, 1]);
  assert.equal(asked.length, 1, 'tagged work is not asked about again, nor work asked about in the last day');
  // A person's tag stands over a pick.
  await put('task:claude:ask-a:a1', ['maintenance']);
  assert.deepEqual(tagsOf(await find('task:claude:ask-a:a1')), [['maintenance'], 'person']);

  // A failure is one line, throws nothing, and waits a day for that work.
  session('claude:ask-c', 'Something else', {}, { running: [task('c1')] });
  answer = async () => {
    throw new Error('no model\nanswers');
  };
  const said: string[] = [];
  const error = console.error;
  console.error = (s: string) => void said.push(s);
  try {
    assert.equal((await call('GET', '/agent/jobs')).status, 200, '`job list` asks too');
    await until(() => said.length > 0, 'the line');
  } finally {
    console.error = error;
  }
  assert.deepEqual(said, ['[jobs] tagging: no model answers']);
  assert.equal(asked.length, 2);
  assert.deepEqual(asked[1].items.map((i) => i.name), ['Work c1']);
  await listed();
  assert.equal(asked.length, 2, 'not asked again the same day');

  // A day later it is. One call at a time; and a person who tagged it while the model thought keeps their tags.
  let reply!: (t: (string | null)[]) => void;
  answer = () => new Promise((resolve) => (reply = resolve));
  const tomorrow = Date.now() + 25 * 3600_000;
  jobs.list(100, tomorrow);
  assert.equal(asked.length, 3);
  assert.ok(asked[2].items.some((i) => i.name === 'Work c1'));
  session('claude:ask-d', 'Newer', {}, { running: [task('d1')] });
  await listed();
  assert.equal(asked.length, 3, 'none while one is under way');
  await put('task:claude:ask-c:c1', ['mine']);
  reply(asked[2].items.map(() => 'theirs'));
  await sleep(20);
  answer = async (x) => x.items.map(() => null);
  assert.deepEqual(tagsOf(await find('task:claude:ask-c:c1')), [['mine'], 'person']);
  assert.equal(asked.length, 4, 'what waited is asked about at the next look');
  assert.deepEqual(asked[3].items.map((i) => i.name), ['Work d1']);

  // Turned off by the environment.
  session('claude:ask-e', 'Newest', {}, { running: [task('e1')] });
  process.env.HYDOR_JOBS_TAGGER = '0';
  await listed();
  assert.equal(asked.length, 4);
  delete process.env.HYDOR_JOBS_TAGGER;
  await listed();
  assert.equal(asked.length, 5);
  assert.deepEqual(asked[4].items.map((i) => i.name), ['Work e1']);
  for (const k of ['claude:ask-a', 'custom:ask-secret', 'claude:ask-c', 'claude:ask-d', 'claude:ask-e']) work.delete(k);
  jobs.tick();
});

// ---- work left running on its own ------------------------------------------------------------------------------------------

test('which words say a command found left running serves others', () => {
  for (const c of ['python -m backend.worker', 'bash models/serve.sh', 'node /x/dist/server/index.js', 'python3 -m http.server 4419', 'celery -A app worker', 'syncd --daemon'])
    assert.equal(looksLikeService(c), true, c);
  for (const c of ['python attr_extract.py --workers 4', 'bash run_after_paper.sh', 'python eval_server_logs.py', 'bash data/attributes/run/papers_full.sh', 'python train.py'])
    assert.equal(looksLikeService(c), false, c);
});

const listedProc = (pid: number, ppid: number, cmd: string, o: Partial<Proc> = {}): [number, Proc] => [pid, { pid, ppid, pgid: pid, start: '1', comm: path.basename(cmd.split(' ')[0]!), cmd, ...o }];

test('which processes are work left running: the top of a marked tree outside the agents’ own', () => {
  const m = { session: 'claude:x', run: 'r1' };
  const procs = new Map<number, Proc>([
    listedProc(10, 1, 'node server.js'),
    listedProc(20, 10, 'node /app/runner.js /data/runs/r1'),
    listedProc(21, 20, 'claude', m),
    listedProc(30, 1, 'bash train.sh', m),
    listedProc(31, 30, 'python train.py', m),
    listedProc(40, 1, 'python sweep.py', { ...m, experiment: true }),
    listedProc(50, 1, 'node /app/bin/job run --name x -- make', m),
    listedProc(60, 1, 'gpg-agent --daemon', m),
    listedProc(61, 1, 'ssh: /home/x/.ssh/cm-host [mux]', { ...m, comm: 'ssh' }),
    // A runner left by another start of the app, and what is under it: the agent's own tree.
    listedProc(70, 1, 'node /app/runner.js /data/runs/old'),
    listedProc(71, 70, 'claude', m),
    // Under a job that is one already, and a job's own process.
    listedProc(80, 1, 'node job-runner'),
    listedProc(81, 80, 'make', m),
    listedProc(90, 1, 'python crawl.py', m),
    // Marked with the run alone, and with nothing; under a parent that is gone from the list.
    listedProc(95, 1, 'python a.py', { run: 'r2' }),
    listedProc(96, 1, 'python b.py'),
    listedProc(97, 4242, 'python c.py', m),
  ]);
  const found = detachedRoots(procs, new Set([10]), new Set([80, 90]), '/data/runs/').map((p) => p.pid);
  assert.deepEqual(found, [30, 95, 97]);
  assert.deepEqual(detachedRoots(procs, new Set([10, 4242]), new Set([80, 90, 30]), '/data/runs/').map((p) => p.pid), [95]);
});

test('a tool’s shell left waiting: the command under it is the work, or the words the agent gave the tool', () => {
  const m = { session: 'claude:x', run: 'r1' };
  const wrap = (words: string) => `/bin/bash -c source /home/x/.claude/shell-snapshots/snapshot-bash-1-a.sh 2>/dev/null || true && eval '${words}' < /dev/null && pwd -P >| /tmp/claude-1-cwd`;
  const procs = new Map<number, Proc>([
    // `cd x && setsid nohup python … &`: the command took a group of its own.
    listedProc(100, 1, wrap('cd /x && setsid nohup python bench.py > log &\njob list'), { ...m, comm: 'bash' }),
    listedProc(101, 100, 'python bench.py', m),
    // `cd x && nohup python … &`: it stayed in the shell's group, which is stopped whole.
    listedProc(200, 1, wrap('cd /srv/server && nohup python train.py &'), { ...m, comm: 'bash' }),
    listedProc(201, 200, 'python train.py', { ...m, pgid: 200 }),
    // A loop in the background has no one command under it.
    listedProc(300, 1, wrap(`while true; do date; sleep 5; done & echo '"'"'ok'"'"'`), { ...m, comm: 'bash' }),
    // A `job run` started so registers itself.
    listedProc(400, 1, wrap('cd /x && setsid nohup job run --name y -- make &'), { ...m, comm: 'bash' }),
    listedProc(401, 400, 'node /app/bin/job run --name y -- make', m),
  ]);
  const found = detachedRoots(procs, new Set(), new Set(), '/data/runs/');
  assert.deepEqual(found.map((p) => p.pid), [101, 200, 300]);
  assert.deepEqual(found.map((p) => [workOf(procs, p).at.pid, workOf(procs, p).command]), [
    [101, 'python bench.py'],
    [201, 'python train.py'],
    [300, "while true; do date; sleep 5; done & echo 'ok'"],
  ]);
  assert.deepEqual(detachedRoots(procs, new Set(), new Set([101, 200, 300]), '/data/runs/'), [], 'taken in once');
});

test('what ps prints on macOS: each process, its marks, and its command without its variables', () => {
  const rows = parsePs(
    [
      '    1     0     1 Mon Nov 30 08:00:00 2026     /sbin/launchd',
      '  501     1   501 Wed Dec  2 10:11:12 2026     /usr/local/bin/python3 train.py --epochs 3 HOME=/Users/x HYDOR_SESSION=claude:abc HYDOR_SESSION_RUN=0011aabb PATH=/usr/bin:/bin',
      '  502   501   501 Wed Dec  2 10:11:13 2026     sleep 5 HYDOR_RUN=k3j4h5 HYDOR_SESSION=acp:y',
      '  503     1   503 Wed Dec  2 10:11:14 2026     /bin/zsh -l NOT_HYDOR_SESSION=claude:no HYDOR_RUNNER_CHECK_MS=100',
      'ps: nonsense',
      '',
    ].join('\n'),
  );
  assert.deepEqual(
    rows.map((r) => r.proc),
    [
      { pid: 1, ppid: 0, pgid: 1, start: 'Mon Nov 30 08:00:00 2026', comm: 'launchd', cmd: '/sbin/launchd' },
      { pid: 501, ppid: 1, pgid: 501, start: 'Wed Dec 2 10:11:12 2026', comm: 'python3', cmd: '/usr/local/bin/python3 train.py --epochs 3', session: 'claude:abc', run: '0011aabb' },
      { pid: 502, ppid: 501, pgid: 501, start: 'Wed Dec 2 10:11:13 2026', comm: 'sleep', cmd: 'sleep 5', session: 'acp:y', experiment: true },
      { pid: 503, ppid: 1, pgid: 503, start: 'Wed Dec 2 10:11:14 2026', comm: 'zsh', cmd: '/bin/zsh -l' },
    ],
  );
  assert.match(rows[1]!.rest, /--epochs 3 HOME=/);
});

const LEFT = 'claude:left';
const LEFT_RUN = '1111aaaa2222';
/** The processes these tests leave running, each leading a group of its own: killed at the end. */
const leftPids: number[] = [];
const commandOf = (pid: number) => {
  try {
    return fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0').filter(Boolean).join(' ');
  } catch {
    return '';
  }
};
const childrenOf = (pid: number) => fs.readFileSync(`/proc/${pid}/task/${pid}/children`, 'utf8').trim().split(/\s+/).filter(Boolean).map(Number);
const gone = (...pids: number[]) => until(() => pids.every((p) => !processAlive(p)), 'its end');

/** A process left running on its own, as an agent's `setsid … &` leaves one: the shell that started it is gone at once. */
async function leftRunning(argv: string[], marks: Record<string, string> = { HYDOR_SESSION: LEFT, HYDOR_SESSION_RUN: LEFT_RUN }, log = '/dev/null'): Promise<number> {
  const env = { PATH: process.env.PATH!, ...marks };
  const sh = spawn('sh', ['-c', 'log="$1"; shift; setsid "$@" > "$log" 2>&1 < /dev/null & echo $!', 'sh', log, ...argv], { cwd: tmp, env, stdio: ['ignore', 'pipe', 'ignore'] });
  let out = '';
  sh.stdout!.on('data', (b) => (out += b));
  await new Promise((resolve) => sh.on('close', resolve));
  const pid = Number(out.trim());
  assert.ok(pid > 1, `started ${argv.join(' ')}`);
  leftPids.push(pid);
  await until(() => commandOf(pid) === argv.join(' '), `${argv.join(' ')} to start`);
  return pid;
}
const script = (name: string, text: string) => {
  const file = path.join(tmp, name);
  fs.writeFileSync(file, text);
  return file;
};
const foundJob = async (pid: number) => {
  const l = await listed();
  return [...l.running, ...l.servers].find((e) => e.found && getRegistered(db, e.id)!.pid === pid);
};
const atWork = (key = LEFT) => sessions.jobsAtWork!(key);
/** Real processes, read from /proc: Linux. */
const leftTest = (name: string, fn: () => Promise<void>) => {
  if (process.platform !== 'linux') return;
  test(name, async () => {
    session(LEFT, 'Left running');
    await fn();
  });
};

leftTest('a process left running on its own is a job of its session, which is at work; stopping it ends its group', async () => {
  jobs.tick();
  assert.equal(atWork(), 0);
  relisted.length = 0;
  const train = script('train.sh', 'echo "step 1/4"\nsleep 60\ntrue\n');
  const log = path.join(tmp, 'train.log');
  const spawned = Date.now();
  const pid = await leftRunning(['sh', train], undefined, log);
  await until(() => fs.readFileSync(log, 'utf8').includes('step') && childrenOf(pid).length === 1, 'its work');
  jobs.tick();
  assert.equal(atWork(), 1);
  assert.ok(relisted.includes(LEFT), 'its list entry says so');
  const e = (await foundJob(pid))!;
  assert.deepEqual(
    [e.kind, e.state, e.found, e.movable, e.stoppable, e.session?.key, e.name, e.command, e.cwd, e.lastLine, e.progress?.fraction, e.queuedAt],
    ['job', 'running', true, true, true, LEFT, `sh ${train}`, `sh ${train}`, fs.realpathSync(tmp), 'step 1/4', 0.25, undefined],
  );
  assert.ok(Math.abs(e.startedAt! - spawned) < 2000, `started ${e.startedAt! - spawned} ms from when it did`);
  const kept = getRegistered(db, e.id)!;
  assert.deepEqual([kept.adopted, kept.found, kept.leads, kept.server, kept.runId, kept.log], [true, true, true, false, LEFT_RUN, fs.realpathSync(log)]);
  // Its child is part of it, not a job of its own, and it is taken in once.
  const [child] = childrenOf(pid);
  jobs.tick();
  assert.equal((await listed()).running.filter((x) => x.session?.key === LEFT).length, 1);
  assert.equal((await call('POST', `/api/jobs/${e.id}/stop`)).status, 200);
  await gone(pid, child!);
  jobs.tick();
  assert.equal(atWork(), 0);
  assert.equal((await entry(e.id)).state, 'stopped', 'one that was asked to stop is kept, however soon it went');
});

leftTest('not taken in: what is under a live runner, a run of Experiments, an unknown session; a run’s mark finds its session', async () => {
  // A stand-in for a runner that is not under this process, with an agent's marked command under it.
  const runner = await leftRunning(['sh', script('stand-in.sh', `HYDOR_SESSION=${LEFT} sleep 61 &\nwait\n`)], {});
  await until(() => childrenOf(runner).length === 1 && commandOf(childrenOf(runner)[0]!) === 'sleep 61', 'the command under it');
  const inside = childrenOf(runner)[0]!;
  liveRunners = [{ key: LEFT, pid: runner }];
  const run = await leftRunning(['sleep', '62'], { HYDOR_SESSION: LEFT, HYDOR_SESSION_RUN: LEFT_RUN, HYDOR_RUN: 'r12345' });
  const stranger = await leftRunning(['sleep', '63'], { HYDOR_SESSION: 'claude:nobody', HYDOR_SESSION_RUN: '999999999999' });
  jobs.tick();
  assert.deepEqual([await foundJob(inside), await foundJob(run), await foundJob(stranger), await foundJob(runner)], [undefined, undefined, undefined, undefined]);
  assert.equal(atWork(), 0);
  // Without its runner among the live ones, the same command is work on its own.
  liveRunners = [];
  jobs.tick();
  const e = (await foundJob(inside))!;
  assert.equal(e.session?.key, LEFT);
  assert.equal(getRegistered(db, e.id)!.leads, false, 'it does not lead its group');
  process.kill(inside, 'SIGKILL');
  // A new Codex thread's processes carry only their run: of a live one, or of one told when it started.
  runs.set('3333bbbb4444', LEFT);
  await jobs.spawn!({ agent: 'codex', key: LEFT, cwd: tmp, runId: '5555cccc6666', resume: false, extra: {} } as SpawnInfo, deps);
  const live = await leftRunning(['sleep', '64'], { HYDOR_SESSION_RUN: '3333bbbb4444' });
  const ended = await leftRunning(['sleep', '65'], { HYDOR_SESSION_RUN: '5555cccc6666' });
  jobs.tick();
  assert.deepEqual([(await foundJob(live))?.session?.key, (await foundJob(ended))?.session?.key], [LEFT, LEFT]);
  assert.equal(atWork(), 2);
  runs.delete('3333bbbb4444');
  for (const p of [live, ended]) process.kill(p, 'SIGKILL');
  await gone(inside, live, ended);
  jobs.tick();
  assert.equal(atWork(), 0);
});

leftTest('one that looks like a server is listed with them and not waited for; a running job moves between the two', async () => {
  const counted = () => (told.filter((x) => x.t === 'jobs').at(-1) as { running: number } | undefined)?.running ?? 0;
  jobs.tick();
  const before = [(await listed()).running.length, counted()];
  const pid = await leftRunning(['sh', script('serve.sh', 'sleep 60\ntrue\n')]);
  jobs.tick();
  let l = await listed();
  const id = (await foundJob(pid))!.id;
  const e = l.servers.find((x) => x.id === id)!;
  assert.deepEqual([e.kind, e.found, e.movable, e.estimate], ['server', true, true, undefined]);
  assert.deepEqual([atWork(), l.running.length, counted()], [0, ...before]);
  relisted.length = 0;
  const moved = await call('POST', `/api/jobs/${encodeURIComponent(id)}/server`, { server: false });
  assert.deepEqual([moved.status, moved.body], [200, { ok: true }]);
  assert.deepEqual([atWork(), counted(), relisted.includes(LEFT)], [1, before[1]! + 1, true]);
  l = await listed();
  assert.deepEqual([l.running.find((x) => x.id === id)?.kind, l.servers.some((x) => x.id === id)], ['job', false]);
  assert.equal((await call('POST', `/api/jobs/${id}/server`, { server: true })).status, 200);
  assert.deepEqual([atWork(), counted()], [0, before[1]]);
  assert.ok((await listed()).servers.some((x) => x.id === id));
  assert.equal((await call('POST', `/api/jobs/${id}/server`, {})).status, 400);
  assert.equal((await call('POST', '/api/jobs/job:j-000000/server', { server: true })).status, 404);
  assert.equal((await call('POST', `/api/jobs/${id}/stop`)).status, 200);
  await gone(pid);
  jobs.tick();
  const over = await call('POST', `/api/jobs/${id}/server`, { server: false });
  assert.deepEqual([over.status, over.body], [409, { error: 'Only a job that runs can be moved' }]);
  // A `job run` job moves too; one that waits does not.
  const job = await register('Preview the docs');
  const waiting = await register('after the docs', { after: [job.id] });
  assert.deepEqual([(await entry(job.id)).movable, (await entry(waiting.id)).movable], [true, undefined]);
  assert.equal((await call('POST', `/api/jobs/${waiting.id}/server`, { server: true })).status, 409);
  const mine = jobs.list().running.length;
  assert.equal((await call('POST', `/api/jobs/${job.id}/server`, { server: true })).status, 200);
  assert.deepEqual([jobs.list().running.length, (await entry(job.id)).kind], [mine - 1, 'server']);
  await finish(job.id);
  await finish(waiting.id);
});

leftTest('a process that starts listening on loopback after discovery stops keeping its session working', async () => {
  const file = script('task-late.js', `
    const fs = require('node:fs');
    const http = require('node:http');
    const retry = setInterval(() => {
      if (!fs.existsSync(process.argv[2])) return;
      clearInterval(retry);
      const listener = http.createServer((_req, res) => res.end('ok'));
      listener.listen(0, '127.0.0.1', () => process.stdout.write('READY\\n'));
    }, 25);
  `);
  const log = path.join(tmp, 'task-late.log');
  const start = path.join(tmp, 'task-late-start');
  const pid = await leftRunning([process.execPath, file, start], undefined, log);
  try {
    jobs.tick();
    const first = (await foundJob(pid))!;
    assert.ok((await listed()).running.some((e) => e.id === first.id));
    assert.equal(atWork(), 1);
    fs.writeFileSync(start, '');
    await until(() => fs.readFileSync(log, 'utf8').includes('READY'), 'the listener readiness marker');
    jobs.tick();
    const l = await listed();
    assert.ok(l.servers.some((e) => e.id === first.id), 'the discovered process is now under Servers');
    assert.ok(!l.running.some((e) => e.id === first.id));
    assert.equal(atWork(), 0);
  } finally {
    process.kill(pid, 'SIGKILL');
    await gone(pid);
    jobs.tick();
  }
});

leftTest('moving a loopback listener to Running sticks across later discovery sweeps', async () => {
  const file = script('task-live.js', `
    const http = require('node:http');
    const listener = http.createServer((_req, res) => res.end('ok'));
    listener.listen(0, '127.0.0.1', () => process.stdout.write('READY\\n'));
  `);
  const log = path.join(tmp, 'task-live.log');
  const pid = await leftRunning([process.execPath, file], undefined, log);
  try {
    await until(() => fs.readFileSync(log, 'utf8').includes('READY'), 'the listener readiness marker');
    jobs.tick();
    const e = (await foundJob(pid))!;
    assert.ok((await listed()).servers.some((item) => item.id === e.id), 'initial discovery recognizes the listener');
    assert.equal((await call('POST', `/api/jobs/${encodeURIComponent(e.id)}/server`, { server: false })).status, 200);
    for (let i = 0; i < 3; i++) {
      jobs.tick();
      const l = await listed();
      assert.ok(l.running.some((item) => item.id === e.id), `sweep ${i + 1} keeps the explicit Running choice`);
      assert.ok(!l.servers.some((item) => item.id === e.id));
      assert.equal(atWork(), 1);
    }
  } finally {
    process.kill(pid, 'SIGKILL');
    await gone(pid);
    jobs.tick();
  }
});

leftTest('one gone within a minute of being found leaves no row; one that lasted longer ends as an adopted job does', async () => {
  const short = await leftRunning(['sleep', '1']);
  jobs.tick();
  const id = (await foundJob(short))!.id;
  assert.equal(atWork(), 1);
  await gone(short);
  jobs.tick();
  assert.equal(atWork(), 0);
  assert.equal(getRegistered(db, id), null);
  const l = await listed();
  assert.ok(![...l.running, ...l.servers, ...l.queued, ...l.ended].some((e) => e.id === id));
  const long = await leftRunning(['sleep', '66']);
  jobs.tick();
  const kept = (await foundJob(long))!.id;
  process.kill(long, 'SIGKILL');
  await gone(long);
  jobs.tick(Date.now() + 61_000);
  const done = await entry(kept);
  assert.deepEqual([done.state, done.exitUnknown, done.found], ['done', true, true]);
});

leftTest('`job adopt` of one that was found makes it the agent’s job, as it describes it', async () => {
  const pid = await leftRunning(['sh', script('serve-rows.sh', 'sleep 60\ntrue\n')]);
  jobs.tick();
  const was = (await foundJob(pid))!;
  assert.equal(was.kind, 'server');
  const log = path.join(tmp, 'rows.log');
  fs.writeFileSync(log, 'row 2/8\n');
  const r = await adoptIt(pid, { name: 'Fill the table', logFile: log, tags: ['data-processing'] });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(`job:${r.body.id}`, was.id, 'the same job');
  const e = (await listed()).running.find((x) => x.id === was.id)!;
  assert.deepEqual([e.name, e.kind, e.found, e.tags, e.lastLine, e.session?.key], ['Fill the table', 'job', undefined, ['data-processing'], 'row 2/8', KEY]);
  process.kill(-pid, 'SIGKILL');
  await gone(pid);
  jobs.tick();
  assert.equal((await entry(was.id)).state, 'done', 'kept, however soon it went');
});

/** The session manager's own parts, run on the little they read of it. */
const real = SessionManager.prototype as any;
function manager() {
  const m: any = Object.create(real);
  const notices: unknown[] = [];
  Object.assign(m, { db, lives: new Map(), endedTurns: new Map(), queues: new Map(), summary: sessions.summary, heldDone: new Map(), jobsAtWork: sessions.jobsAtWork, jobSessions: sessions.jobSessions, sweepDetached: sessions.sweepDetached, notify: (n: unknown) => notices.push(n), lastReply: () => 'Started it.' });
  return { m, notices };
}

leftTest('a “Finished” notice is held when work left running is found at the turn’s end', async () => {
  jobs.tick();
  const { m, notices } = manager();
  const pid = await leftRunning(['sleep', '67']);
  // The summary from before the look knows nothing of it.
  const s = { key: LEFT, title: 'Left running', agent: 'claude', live: { status: 'idle', backgroundTasks: [] } };
  real.finishedNotice.call(m, s, 'idle', true, Date.now());
  assert.equal(atWork(), 1, 'found at once');
  assert.ok(m.heldDone.has(LEFT));
  await sleep(1700);
  assert.equal(notices.length, 0);
  process.kill(pid, 'SIGKILL');
  await gone(pid);
  jobs.tick();
  real.finishedNotice.call(m, s, 'idle', false, Date.now());
  await until(() => notices.length === 1, 'the notice');
});

leftTest('a lead counts a Hydor subagent whose only work is a job left running', async () => {
  const child = 'claude:left-child';
  session(child, 'Helper', { parent: LEFT });
  jobs.tick();
  const { m } = manager();
  assert.equal(real.runningHelpers.call(m).get(LEFT), undefined);
  relisted.length = 0;
  const pid = await leftRunning(['sleep', '68'], { HYDOR_SESSION: child });
  jobs.tick();
  assert.deepEqual([...real.runningHelpers.call(m).get(LEFT)], [child]);
  assert.ok(relisted.includes(child) && relisted.includes(LEFT), 'the lead is listed again too');
  // A server of its own does not keep the lead waiting.
  const id = (await foundJob(pid))!.id;
  relisted.length = 0;
  await call('POST', `/api/jobs/${id}/server`, { server: true });
  assert.equal(real.runningHelpers.call(m).get(LEFT), undefined);
  assert.ok(relisted.includes(LEFT));
  process.kill(pid, 'SIGKILL');
  await gone(pid);
  jobs.tick();
  work.delete(child);
});

leftTest('run_with_secrets: its command carries the marks and the `job` command, and what it leaves running is found, keys masked', async () => {
  vaultTables(db);
  useMaskDb(db);
  const value = 'tok-very-secret-0123456789';
  saveSecret(db, { name: 'LEFT_KEY', value, commands: true });
  // A key by one of the app's own names does not replace them.
  saveSecret(db, { name: 'HYDOR_SESSION', value: 'claude:another-one', commands: true });
  shelltools.start!(deps);
  await shelltools.ready();
  assert.ok(offeredShellTools().includes('job'));
  const ctx = { runId: LEFT_RUN, key: LEFT, agent: 'claude', cwd: tmp, deps: { ...deps, sessions: { adapterByRun: () => ({ state: { mode: 'bypassPermissions' } }) } } } as unknown as RunCtx;
  const r = await runWithSecrets({ command: 'echo "$HYDOR_SESSION|$HYDOR_SESSION_RUN|$HYDOR_JOBS_URL|$HYDOR_JOBS_TOKEN|$(command -v job)"', secrets: ['LEFT_KEY', 'HYDOR_SESSION'] }, ctx);
  assert.equal(r.isError, false, r.text);
  const [key, run, url, token, job] = r.text.trim().split('\n').at(-1)!.split('|');
  assert.deepEqual([key, run, jobsRunOf(token!), job], [LEFT, LEFT_RUN, LEFT_RUN, path.join(shelltools.dir(), 'job')]);
  assert.match(url!, /^http:\/\/127\.0\.0\.1:\d+\/agent\/jobs$/);
  // Left running from it, with the key in its words.
  const task = script('with-key.sh', 'echo "key is $1"\nsleep 60\ntrue\n');
  const left = await runWithSecrets({ command: `setsid nohup sh ${task} "$LEFT_KEY" > with-key.log 2>&1 &\necho "pid $!"`, secrets: ['LEFT_KEY'] }, ctx);
  const pid = Number(/pid (\d+)/.exec(left.text)![1]);
  leftPids.push(pid);
  await until(() => commandOf(pid).startsWith('sh ') && fs.readFileSync(path.join(tmp, 'with-key.log'), 'utf8').includes('key is'), 'its start');
  jobs.tick();
  const e = (await foundJob(pid))!;
  assert.deepEqual([e.session?.key, e.command, e.lastLine], [LEFT, `sh ${task} [secret LEFT_KEY]`, 'key is [secret LEFT_KEY]']);
  const kept = getRegistered(db, e.id)!;
  assert.ok(!JSON.stringify([await listed(), (await call('GET', `/api/jobs/${e.id}/log`)).body, kept.command, kept.name]).includes(value));
  process.kill(-pid, 'SIGKILL');
  await gone(pid);
  jobs.tick();
  useMaskDb(openDb(path.join(tmp, 'no-keys.db')));
});

// ---- run ------------------------------------------------------------------------------------------------------------------

let failed = 0;
try {
  for (const [name, fn] of tests) {
    try {
      await fn();
      passed++;
    } catch (e) {
      failed++;
      console.error(`✗ ${name}\n${(e as Error).stack}`);
    }
  }
} finally {
  jobs.stop();
  await Promise.all(children.map(kill));
  for (const pid of leftPids) {
    try {
      process.kill(-pid, 'SIGKILL');
    } catch {
      // Gone already.
    }
  }
  await http.close();
  fs.rmSync(taskFiles, { recursive: true, force: true });
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
