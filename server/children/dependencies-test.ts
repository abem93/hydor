import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import type { SessionState, DependencyRef } from '../../shared/session-dependencies.ts';
import type { LiveState, SessionSummary } from '../../shared/types.ts';
import { openDb } from '../db.ts';
import type { RunCtx } from '../features/types.ts';
import { sessionExtra, setSessionExtra } from '../sessionExtra.ts';
import { setSessionOwner } from '../users/store.ts';
import { dependencyWaiters, endDependencyWait, SESSION_DEPENDENCIES, withDependencyStates, type DependencySources } from './dependencies.ts';

const lead = 'claude:lead';
const child = 'claude:child';
const peer = 'claude:peer';
const active = (status: LiveState['status'], rest: Partial<LiveState> = {}): LiveState =>
  ({ status, startedAt: 10, pendingApprovals: 0, ...rest });

function fixture(t: { after: (fn: () => void) => void }) {
  assert.ok(process.env.DATA_DIR?.startsWith('/tmp/'));
  const dir = fs.mkdtempSync(path.join(process.env.DATA_DIR!, 'dependency-test-'));
  const db = openDb(path.join(dir, 'test.db'));
  t.after(() => {
    db.close();
    fs.rmSync(dir, { recursive: true });
  });
  const sessions = new Map<string, SessionSummary>();
  const outcomes = new Map<string, ReturnType<DependencySources['ending']>>();
  const children = new Map<string, Set<string>>();
  const src: DependencySources = { db, read: (key) => sessions.get(key) ?? null, ending: (key) => outcomes.get(key), children };
  const put = (key: string, partial: Partial<SessionSummary> = {}) => {
    const s = { key, id: key, title: key, agent: 'claude', stats: {} as SessionSummary['stats'], ...partial } satisfies SessionSummary;
    sessions.set(key, s);
    return s;
  };
  const get = (key: string): SessionState => withDependencyStates([sessions.get(key)!], src)[0]!.workState!;
  return { db, sessions, outcomes, children, src, put, get };
}
const wait = (state: SessionState) => {
  if (state.kind !== 'waiting-dependency') assert.fail(`Expected a dependency wait, got ${state.kind}`);
  return state;
};

test('a finished child still has a report on the way, then the lead is delivering it', (t) => {
  const f = fixture(t);
  const parent = f.put(lead, { live: active('idle') });
  f.put(child, { extra: { parent: lead }, live: active('idle'), endedAt: 30 });
  f.outcomes.set(child, 'done');
  f.children.set(lead, new Set([child]));
  assert.equal(wait(f.get(lead)).dependencies[0]?.condition, 'pending');
  f.children.clear();
  parent.delivering = true;
  assert.equal(f.get(lead).kind, 'working');
  parent.delivering = false;
  assert.equal(f.get(lead).kind, 'idle');
});

test('an idle lead waits on a real child approval, then the child is done while the lead becomes idle', (t) => {
  const f = fixture(t);
  f.put(lead);
  f.children.set(lead, new Set([child]));
  f.put(child, { extra: { parent: lead }, live: active('waiting', { pendingApprovals: 1, need: { kind: 'plan' } }) });
  assert.equal(f.get(child).kind, 'waiting-person');
  const [dep] = wait(f.get(lead)).dependencies;
  assert.equal(dep?.needsPerson, true);
  assert.equal(dep?.href, '/s/claude%3Achild');
  f.children.clear();
  f.put(child, { extra: { parent: lead }, live: active('idle'), endedAt: 30 });
  f.outcomes.set(child, 'done');
  assert.deepEqual(f.get(child), { kind: 'done' });
  assert.deepEqual(f.get(lead), { kind: 'idle' });
});

test('declared edges survive reload, follow chains outside a list page, detect cycles and update when a target is removed', (t) => {
  const f = fixture(t);
  const writes = (key: string, dependencyWait: DependencyRef[], parent?: string) => {
    const extra = setSessionExtra(f.db, key, { parent, dependencyWait });
    f.put(key, { extra });
  };
  writes(lead, [{ kind: 'session', id: child }]);
  writes(child, [{ kind: 'session', id: peer }], lead);
  writes(peer, [{ kind: 'session', id: lead }], lead);
  assert.deepEqual(wait(f.get(lead)).issues, ['cycle']);
  assert.deepEqual(dependencyWaiters(f.db, new Set([peer])), new Set([peer, child, lead]));
  f.sessions.delete(peer);
  assert.deepEqual(wait(f.get(lead)).issues, ['missing']);
  assert.equal(wait(f.get(child)).dependencies[0]?.href, undefined);
  f.put(peer, { extra: { parent: lead } });
  assert.deepEqual(wait(f.get(lead)).issues, ['stale']);
  f.put(peer, { extra: { parent: lead }, endedAt: 100 });
  f.outcomes.set(peer, 'done');
  f.put(child, { extra: sessionExtra(f.db, child), endedAt: 100 });
  f.outcomes.set(child, 'done');
  assert.deepEqual(f.get(lead), { kind: 'idle' });
  assert.deepEqual(f.get(child), { kind: 'done' });
});

test('job and peer records show pending, failed and stale independently of a quiet process', (t) => {
  const f = fixture(t);
  const id = 'job:j-123';
  const leadRow = f.put(lead, { endedAt: 30 });
  f.outcomes.set(lead, 'done');
  f.put(peer, { title: 'Peer title', live: active('working') });
  f.src.jobs = () => [{ id, state: 'queued', name: 'Build' }];
  assert.deepEqual(wait(f.get(lead)).dependencies.map((d) => d.href), ['/jobs?job=job%3Aj-123']);
  f.src.jobs = undefined;
  leadRow.extra = { dependencyWait: [{ kind: 'job', id }, { kind: 'peer', id: 'pm-one' }] };
  let job: 'failed' | 'done' = 'failed';
  let state: 'done' | 'answered' | 'working' = 'working';
  f.src.job = () => ({ id, state: job, name: 'Build' });
  f.src.peers = { get: () => ({ id: 'pm-one', from: lead, to: peer, sentAt: 10, stateAt: 20, kind: 'agent', text: '', state }) };
  assert.deepEqual(wait(f.get(lead)).issues, ['failed']);
  job = 'done';
  state = 'done';
  assert.deepEqual(wait(f.get(lead)).issues, ['stale']);
  state = 'answered';
  assert.equal(f.get(lead).kind, 'done');
});

test('agent reporting normalizes job IDs, protects session links and clears a declaration on the next turn', async (t) => {
  const f = fixture(t);
  const me = f.put(lead, { live: active('working', { turnStartedAt: 20 }) });
  const other = f.put(child, { extra: { parent: lead, confidential: true } });
  setSessionExtra(f.db, child, other.extra!);
  setSessionOwner(f.db, child, 'another-user');
  const queued = new Set<string>();
  const ctx = { key: lead, deps: { db: f.db, sessions: {
    summary: (key: string) => key === me.key ? { ...me, extra: sessionExtra(f.db, key), workState: f.get(key) } : f.sessions.get(key),
    queueSummary: (key: string) => queued.add(key),
  } } } as unknown as RunCtx;
  await assert.rejects(SESSION_DEPENDENCIES.run({ waits: [{ kind: 'session', id: child }] }, ctx), /Hydor family/);
  const json = await SESSION_DEPENDENCIES.run({ waits: [{ kind: 'job', id: 'j-123' }, { kind: 'job', id: 'job:j-123' }] }, ctx);
  assert.deepEqual(JSON.parse(String(json)), { waits: [{ kind: 'job', id: 'job:j-123' }], sessions: [{ key: lead, title: lead, state: { kind: 'working' } }] });
  assert.deepEqual(queued, new Set([lead]));
  const at = sessionExtra(f.db, lead).dependencyWaitAt!;
  endDependencyWait(f.db, lead, at - 1);
  assert.ok(sessionExtra(f.db, lead).dependencyWait);
  endDependencyWait(f.db, lead, at + 1);
  assert.equal(sessionExtra(f.db, lead).dependencyWait, undefined);
});
