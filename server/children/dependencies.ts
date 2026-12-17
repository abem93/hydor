// State for Hydor's lead and child sessions. Work that wakes a session is known to Hydor. A peer message or
// a reference to another session only becomes a wait when the agent declares that it needs its result.
import { isConfidential } from '../../shared/confidential.ts';
import { continuing, sessionState, type DependencyRef, type SessionDependency, type SessionStateEvidence } from '../../shared/session-dependencies.ts';
import type { Ending } from '../../shared/ending.ts';
import type { JobEntry } from '../../shared/jobs.ts';
import type { SessionSummary } from '../../shared/types.ts';
import type { DB } from '../db.ts';
import type { Feature, RunTool } from '../features/types.ts';
import { parseExtra, sessionExtra, setSessionExtra } from '../sessionExtra.ts';
import { getSessionOwner } from '../users/store.ts';
import { childKeys, parentOf, workStatus } from './family.ts';
import { peerLogOf } from './peers.ts';
import type { PeerLog } from './peer-log.ts';

const MAX_WAITS = 12;
const sessionHref = (key: string) => `/s/${encodeURIComponent(key)}`;
const kinds = ['session', 'job', 'peer'] as const;
type JobEvidence = Pick<JobEntry, 'id' | 'name' | 'state' | 'exitUnknown'>;

function parseRefs(value: unknown): DependencyRef[] | null {
  if (!Array.isArray(value) || value.length > MAX_WAITS) return null;
  const refs = new Map<string, DependencyRef>();
  for (const entry of value) {
    if (!entry || !kinds.includes(entry.kind) || typeof entry.id !== 'string' || !/^[\w:.-]{1,240}$/.test(entry.id)) return null;
    const kind: DependencyRef['kind'] = entry.kind;
    const id = kind === 'job' && /^j-[a-z0-9]+$/.test(entry.id) ? `job:${entry.id}` : entry.id;
    refs.set(`${kind}:${id}`, { kind, id });
  }
  return [...refs.values()];
}

export const dependencyRefs = (s: SessionSummary) => parseRefs(s.extra?.dependencyWait) ?? [];

/** A declaration describes why the current turn is yielding. A fresh turn can declare what it still needs. */
export function endDependencyWait(db: DB, key: string, turnStartedAt?: number) {
  if (!turnStartedAt) return;
  const extra = sessionExtra(db, key);
  if (extra.dependencyWait && typeof extra.dependencyWaitAt === 'number' && turnStartedAt > extra.dependencyWaitAt) {
    setSessionExtra(db, key, { dependencyWait: null, dependencyWaitAt: null });
  }
}

function inFamily(from: SessionSummary, to: SessionSummary): boolean {
  const parent = from.extra?.parent;
  return from.key === to.key || parent === to.key || to.extra?.parent === from.key || (!!parent && parent === to.extra?.parent);
}

function phaseOf(s: SessionSummary, ending?: Ending): SessionStateEvidence {
  const status = s.live?.status ?? s.external?.status;
  if (status === 'waiting' || s.live?.pendingApprovals) return {
    phase: 'waiting-person',
    person: { kind: s.live?.need?.kind ?? (s.external ? 'external' : s.live?.pendingApprovals ? 'approve' : 'unknown'), href: sessionHref(s.key) },
  };
  if (status === 'working' || status === 'starting' || (status === 'stopping')) return { phase: 'working' };
  if (status === 'error' || s.live?.error) return { phase: 'failed' };
  if (s.queueHeld && s.queue?.length) return { phase: 'waiting-person', person: { kind: 'queue', href: sessionHref(s.key) } };
  if (continuing(s) || (s.live ? workStatus(s.live) === 'working' : s.external?.backgroundTasks?.some((t) => t.status === 'running'))) return { phase: 'working' };
  const stopped = s.extra?.stoppedWithParent;
  if (typeof stopped === 'number' && (s.endedAt ?? 0) <= stopped && (s.live?.turnStartedAt ?? 0) <= stopped) return { phase: 'stopped' };
  const currentEnding = (s.live?.turnStartedAt ?? 0) <= (s.endedAt ?? 0) ? ending : undefined;
  return { phase: 'idle', ending: currentEnding ?? (s.doneAt && s.doneAt === s.endedAt ? 'done' : undefined) };
}

export interface DependencySources {
  db: DB;
  read: (key: string) => SessionSummary | null;
  children: ReadonlyMap<string, ReadonlySet<string>>;
  ending: (key: string) => Ending | undefined;
  jobs?: (key: string) => readonly JobEvidence[];
  job?: (key: string, id: string) => JobEvidence | undefined;
  peers?: Pick<PeerLog, 'get'>;
}

function jobReason(job: JobEvidence): SessionDependency {
  const condition = job.state === 'queued' || job.state === 'running' ? 'pending'
    : job.state === 'done' ? (job.exitUnknown ? 'stale' : 'done') : 'failed';
  return { kind: 'job', id: job.id, title: job.name, href: `/jobs?job=${encodeURIComponent(job.id)}`, condition };
}

/** Adorns the public summaries using one snapshot of the related sessions. Resolving a reference never loads a transcript. */
export function withDependencyStates(summaries: SessionSummary[], src: DependencySources): SessionSummary[] {
  const sessions = new Map<string, SessionSummary | null>(summaries.map((s) => [s.key, s]));
  const get = (key: string) => {
    if (!sessions.has(key)) sessions.set(key, src.read(key));
    return sessions.get(key);
  };
  const owner = new Map<string, string | null>();
  const ownerOf = (key: string) => {
    if (!owner.has(key)) owner.set(key, getSessionOwner(src.db, key));
    return owner.get(key);
  };
  const maySee = (s: SessionSummary, target: SessionSummary) =>
    ownerOf(s.key) === ownerOf(target.key) && isConfidential(s.extra) === isConfidential(target.extra);
  const graph = new Map<string, SessionStateEvidence>();
  const linked: { reason: SessionDependency; target: SessionSummary }[] = [];

  // Reading referenced sessions appends them to the map. Iterate until all the reachable evidence is present.
  for (const [key, s] of sessions) {
    if (!s) continue;
    const node = phaseOf(s, s.endedAt ? src.ending(key) : undefined);
    graph.set(key, node);
    if (node.phase !== 'idle') continue;
    const refs = dependencyRefs(s);
    const named = new Set(refs.map((r) => `${r.kind}:${r.id}`));
    const deps: SessionDependency[] = [];
    for (const job of src.jobs?.(key) ?? []) {
      if (!named.has(`job:${job.id}`)) deps.push(jobReason(job));
    }
    for (const id of src.children.get(key) ?? []) {
      if (!named.has(`session:${id}`)) refs.push({ kind: 'session', id });
    }
    for (const ref of refs) {
      const missing: SessionDependency = { ...ref, condition: 'missing' };
      if (ref.kind === 'job') {
        const job = src.job?.(key, ref.id);
        deps.push(job ? jobReason(job) : missing);
        continue;
      }
      const message = ref.kind === 'peer' ? src.peers?.get(ref.id) : undefined;
      const target = ref.kind === 'session' ? get(ref.id) : message?.from === key ? get(message.to) : undefined;
      if (!target || !maySee(s, target) || (ref.kind === 'session' && !inFamily(s, target))) {
        deps.push(missing);
        continue;
      }
      const reason: SessionDependency = { ...ref, target: target.key, title: target.title, href: sessionHref(target.key), condition: 'pending' };
      if (message?.state === 'answered') reason.condition = 'done';
      else if (message?.state === 'stopped') reason.condition = 'failed';
      else if (message?.state === 'done' || (message?.state === 'limit' && !message.until) || (message && target.archived)) reason.condition = 'stale';
      if (reason.condition === 'pending') linked.push({ reason, target });
      deps.push(reason);
    }
    node.dependencies = deps;
  }

  // A declared session wait follows the target's outstanding work. A specific peer reply follows the message
  // lifecycle, even if the target has finished other work at the same time.
  for (const { reason, target } of linked) {
    const x = graph.get(target.key)!;
    if (x.phase === 'waiting-person') reason.needsPerson = true;
    if (reason.kind !== 'session') continue;
    if (x.phase === 'failed' || x.phase === 'stopped') reason.condition = 'failed';
    else if (target.archived) reason.condition = x.ending === 'done' ? 'done' : x.ending ? 'failed' : 'stale';
  }
  // Resolve quiet leaves starting at the end of the chain. Pending cycles stay pending for the graph check.
  const dependents = new Map<string, { from: string; dep: SessionDependency }[]>();
  const counts = new Map<string, number>();
  const settled: string[] = [];
  for (const [key, node] of graph) {
    if (node.phase !== 'idle' || sessions.get(key)?.resumeAt) continue;
    const remaining = node.dependencies?.filter((d) => d.condition !== 'done') ?? [];
    counts.set(key, remaining.length);
    if (!remaining.length) settled.push(key);
    for (const d of remaining) {
      if (d.kind !== 'session' || !d.target || d.condition !== 'pending') continue;
      const list = dependents.get(d.target) ?? [];
      list.push({ from: key, dep: d });
      dependents.set(d.target, list);
    }
  }
  // A resolved edge can itself settle the owner.
  for (let i = 0; i < settled.length; i++) {
    const key = settled[i]!;
    const ending = graph.get(key)?.ending;
    for (const { from, dep: d } of dependents.get(key) ?? []) {
      // The child can have a final answer while its report is still on the way to its lead.
      if (src.children.get(from)?.has(key)) continue;
      d.condition = ending === 'done' ? 'done' : ending ? 'failed' : 'stale';
      if (d.condition !== 'done') continue;
      const n = (counts.get(from) ?? 0) - 1;
      counts.set(from, n);
      if (n === 0) settled.push(from);
    }
  }
  return summaries.map((s) => ({ ...s, workState: sessionState(s.key, graph) }));
}

/** Watch declared waits across the sidebar's list window, including transitive waits and removed targets. */
export function dependencyWaiters(db: DB, changed: ReadonlySet<string>, peers?: Pick<PeerLog, 'get'>): Set<string> {
  const byTarget = new Map<string, Set<string>>();
  const rows = db.prepare(`select key, extra from app_sessions where instr(extra, '"dependencyWait":') > 0`).all() as { key: string; extra: string }[];
  const add = (target: string, waiter: string) => {
    const keys = byTarget.get(target) ?? new Set();
    keys.add(waiter);
    byTarget.set(target, keys);
  };
  for (const row of rows) {
    for (const ref of parseRefs(parseExtra(row.extra).dependencyWait) ?? []) {
      if (ref.kind === 'session') add(ref.id, row.key);
      if (ref.kind === 'peer') {
        const m = peers?.get(ref.id);
        if (m?.from === row.key) add(m.to, row.key);
      }
    }
  }
  const all = new Set(changed);
  for (const key of all) {
    for (const next of byTarget.get(key) ?? []) all.add(next);
    const parent = parentOf(db, key);
    if (parent) all.add(parent);
  }
  return all;
}

export const SESSION_DEPENDENCIES: RunTool = {
  name: 'session_dependencies',
  description: 'Read the current work state of this session and its Hydor lead, subagents or siblings. Pass waits to replace what your session explicitly waits for, or an empty array to clear it. Report waits just before yielding so the user and lead know what must happen next. Use session for a Hydor family session key, job for an ID of one of your Jobs, or peer for a message_session message ID you sent and need a reply to. Omit waits to only read. This reports state without sending any messages or changing how a session runs.',
  inputSchema: {
    type: 'object',
    properties: { waits: { type: 'array', maxItems: MAX_WAITS, items: {
      type: 'object', required: ['kind', 'id'], properties: { kind: { enum: kinds }, id: { type: 'string' } },
    } } },
  },
  async run(args, ctx) {
    const { db, sessions } = ctx.deps;
    const me = sessions.summary(ctx.key);
    if (!me) throw new Error('The session is not available yet.');
    if (args.waits !== undefined) {
      const refs = parseRefs(args.waits);
      if (!refs) throw new Error('Give up to 12 waits, each with a kind (session, job or peer) and an ID.');
      const peers = refs.some((r) => r.kind === 'peer') ? peerLogOf(ctx.deps) : undefined;
      for (const ref of refs) {
        if (ref.kind === 'session') {
          const target = sessions.summary(ref.id);
          if (target && (!inFamily(me, target) || getSessionOwner(db, me.key) !== getSessionOwner(db, target.key) || isConfidential(me.extra) !== isConfidential(target.extra))) {
            throw new Error('Use a session ID from your Hydor family, or a peer message ID you sent.');
          }
        }
        if (ref.kind === 'peer' && peers?.get(ref.id)?.from !== me.key) throw new Error('Use the ID of a peer message this session sent.');
      }
      setSessionExtra(db, me.key, { dependencyWait: refs.length ? refs : null, dependencyWaitAt: refs.length ? Date.now() : null });
      sessions.queueSummary(me.key);
    }
    const parent = parentOf(db, me.key);
    const keys = new Set([me.key, ...(parent ? [parent] : []), ...childKeys(db, parent ?? me.key)]);
    const states = [...keys].flatMap((key) => {
      const s = sessions.summary(key);
      return s && getSessionOwner(db, me.key) === getSessionOwner(db, key) && isConfidential(me.extra) === isConfidential(s.extra)
        ? [{ key, title: s.title, state: s.workState }] : [];
    });
    return JSON.stringify({ ...(args.waits !== undefined ? { waits: dependencyRefs(sessions.summary(me.key) ?? me) } : {}), sessions: states });
  },
};

export const sessionDependencies: Feature = {
  id: 'session-dependencies',
  tools: () => [SESSION_DEPENDENCIES],
  spawn: () => ({ instructions: ['When yielding on a specific Hydor family session, job, or peer reply, use session_dependencies to record the wait or inspect what your team is waiting for. A new turn clears the declaration, so report any wait that still applies before yielding again.'] }),
};
