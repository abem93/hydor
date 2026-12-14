// Script test for the work tray's list (work.ts): which Hydor subagents (child sessions) and background tasks it holds, their states, the
// order (what needs you, what runs, what ended newest first), which rows are shown, what Stop says it stops, and how a
// turn's group of subagents counts its rows and orders them.
// Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs web/src/lib/work-test.ts && node dist/dev/work-test.js
import assert from 'node:assert/strict';
import type { BackgroundTask, SessionSummary, TimelineItem, ToolSubagent } from '@shared/types';
import { childrenOf, childState, groupCounts, groupOrder, isLiveState, needsLine, programSubs, stopWords, taskKindLabel, taskKindOf, taskState, workItems, workSummary, type WorkState } from './work';

let n = 0;
const ses = (more: Partial<SessionSummary> = {}): SessionSummary => ({ key: `claude:c${++n}`, agent: 'claude', id: String(n), title: `Child ${n}`, stats: {} as SessionSummary['stats'], ...more });
const live = (status: string, more: Record<string, unknown> = {}) => ({ status, startedAt: 1, pendingApprovals: 0, ...more }) as unknown as SessionSummary['live'];
const task = (id: string, status: string, more: Partial<BackgroundTask> = {}): BackgroundTask => ({ id, description: id, kind: 'local_bash', status, ...more });
const call = (id: string, sub: Partial<ToolSubagent> = {}, ts = 100): TimelineItem =>
  ({ kind: 'tool', id, seq: 1, ts, tool: { name: 'Agent', title: 'Agent', category: 'agent', status: 'completed', subagent: { title: `Sub ${id}`, state: 'running', ...sub } } }) as unknown as TimelineItem;
let passed = 0;
let total = 0;
const test = (name: string, fn: () => void) => {
  total++;
  try {
    fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}\n${(e as Error).stack}`);
    process.exitCode = 1;
  }
};

test('a session’s children are the sessions that name it as their parent, oldest first; a swarm lead has none here', () => {
  const lead = ses({ key: 'claude:lead' });
  const a = ses({ extra: { parent: 'claude:lead' }, createdAt: 20 });
  const b = ses({ extra: { parent: 'claude:lead' }, createdAt: 10 });
  const other = ses({ extra: { parent: 'claude:else' } });
  const byKey = Object.fromEntries([lead, a, b, other].map((x) => [x.key, x]));
  assert.deepEqual(childrenOf(byKey, 'claude:lead').map((x) => x.key), [b.key, a.key]);
  assert.deepEqual(childrenOf(byKey, 'claude:none'), []);
  const swarm = { ...lead, extra: { swarm: true as const } };
  assert.deepEqual(childrenOf({ ...byKey, [swarm.key]: swarm }, 'claude:lead'), []);
});

test('a child is waiting for you, at work (also kept working by helpers of its own), done, failed, or stopped with its parent', () => {
  assert.equal(childState(ses({ live: live('waiting') })), 'needs');
  assert.equal(childState(ses({ live: live('working') })), 'running');
  assert.equal(childState(ses({ live: live('starting') })), 'running');
  assert.equal(childState(ses({ live: live('idle'), helpers: 1 })), 'running');
  assert.equal(childState(ses({ live: live('idle') })), 'done');
  assert.equal(childState(ses({ live: null, updatedAt: 5 })), 'done');
  assert.equal(childState(ses({ live: live('error', { error: 'boom' }) })), 'failed');
  assert.equal(childState(ses({ live: null, updatedAt: 1000, extra: { stoppedWithParent: 990 } })), 'stopped');
  // It went on after the stop (you gave it more to do, and it finished): done.
  assert.equal(childState(ses({ live: null, updatedAt: 990 + 10 * 60_000, extra: { stoppedWithParent: 990 } })), 'done');
});

test('a task’s state and kind', () => {
  assert.equal(taskState(task('a', 'running')), 'running');
  assert.equal(taskState(task('a', 'completed')), 'done');
  assert.equal(taskState(task('a', 'failed')), 'failed');
  assert.equal(taskState(task('a', 'stopped')), 'stopped');
  assert.equal(taskState(task('a', 'killed')), 'stopped');
  assert.deepEqual(['local_bash', 'local_agent', 'monitor_mcp', 'local_workflow', 'x', undefined].map(taskKindOf), ['command', 'subagent', 'monitor', 'workflow', 'task', 'task']);
  assert.deepEqual(['local_bash', 'local_agent', 'monitor', 'workflow', 'x'].map((k) => taskKindLabel(k)), ['Command', 'Subagent', 'Monitor', 'Workflow', 'Background task']);
  // With the program's name, a subagent task says whose it is; the other kinds do not change.
  assert.equal(taskKindLabel('local_agent', 'Claude Code'), 'Claude Code subagent');
  assert.equal(taskKindLabel('local_agent', 'Codex'), 'Codex subagent');
  assert.equal(taskKindLabel('local_bash', 'Claude Code'), 'Command');
  assert.equal(taskKindLabel('monitor', 'Codex'), 'Monitor');
});

test('the order: what needs you, what runs (oldest first), then what ended, newest first, children and tasks together', () => {
  const waits = ses({ key: 'claude:waits', live: live('waiting', { turnStartedAt: 500 }) });
  const runsOld = ses({ key: 'claude:old', live: live('working', { turnStartedAt: 100 }) });
  const doneKid = ses({ key: 'claude:doneKid', live: null, updatedAt: 3000 });
  const items = workItems(
    [doneKid, runsOld, waits],
    [task('t-done-old', 'completed', { startedAt: 1, endedAt: 2000 }), task('t-run', 'running', { startedAt: 300 }), task('t-failed', 'failed', { startedAt: 1, endedAt: 4000 }), task('t-stopped', 'stopped', { startedAt: 1 })],
  );
  assert.deepEqual(
    items.map((i) => i.id),
    ['claude:waits', 'claude:old', 't-run', 't-failed', 'claude:doneKid', 't-done-old', 't-stopped'],
  );
  assert.deepEqual(items.map((i) => i.state), ['needs', 'running', 'running', 'failed', 'done', 'done', 'stopped']);
});

test('a task listed twice is one row, and nothing at all is an empty list', () => {
  assert.deepEqual(workItems([], [task('a', 'running'), task('a', 'completed')]).map((i) => [i.id, i.state]), [['a', 'running']]);
  assert.deepEqual(workItems([], []), []);
});

test('the summary keeps needs-you and running items first, and failures out of folded history', () => {
  const waiting = ses({ live: live('waiting') });
  const working = ses({ live: live('working') });
  const done = ses({ live: null, updatedAt: 200 });
  const w = workSummary(workItems(
    [working, done, waiting],
    [task('active', 'running'), task('completed', 'completed', { endedAt: 400 }), task('failed', 'failed'), task('stopped', 'stopped')],
  ));
  assert.deepEqual(w.active.map((i) => i.id), [waiting.key, 'active', working.key]);
  assert.deepEqual(w.failed.map((i) => i.id), ['failed']);
  assert.deepEqual(w.finished.map((i) => i.id), ['completed', done.key, 'stopped']);
  assert.deepEqual([w.needs, w.children, w.tasks], [1, 2, 1]);
  assert.equal(needsLine(1), '1 needs you');
  assert.equal(needsLine(3), '3 need you');
});

test('the program’s subagents: one for each call that started one, one for each task no call matched', () => {
  const items = [call('c1', { id: 'a1', type: 'Explore', model: 'sonnet' }), call('c2', { state: 'done', endedAt: 900 }, 200), { kind: 'assistant', id: 'x', seq: 3, text: 'hi' } as TimelineItem];
  // No tasks: the call's own state, its key made from its id.
  let subs = programSubs('claude', items, [], true);
  assert.equal(subs.length, 2);
  assert.deepEqual(subs[0], { key: 'claude:agent-a1', id: 'a1', toolUseId: 'c1', title: 'Sub c1', type: 'Explore', model: 'sonnet', state: 'running', startedAt: 100 });
  assert.deepEqual([subs[1].key, subs[1].state, subs[1].startedAt, subs[1].endedAt], [undefined, 'done', 200, 900]);
  // A running subagent died with its program when that no longer runs.
  assert.deepEqual(programSubs('claude', items, [], false).map((x) => x.state), ['stopped', 'done']);
  // Codex's older rollouts never wrote that a subagent finished: with its program gone, it counts as done.
  assert.deepEqual(programSubs('codex', items, [], false).map((x) => x.state), ['done', 'done']);
  // A task by the subagent's id, or by the call's id, says how it stands, and gives a call without a key its key.
  const byId = task('a1', 'completed', { kind: 'local_agent', startedAt: 150, endedAt: 450 });
  const byCall = task('t9', 'failed', { kind: 'local_agent', toolUseId: 'c2', startedAt: 250 });
  subs = programSubs('claude', items, [byId, byCall], true);
  assert.deepEqual(subs.map((x) => [x.state, x.startedAt, x.endedAt]), [['done', 150, 450], ['failed', 250, 900]]);
  assert.deepEqual(subs.map((x) => x.key), ['claude:agent-a1', 'claude:agent-t9']);
  // Codex keys are the thread's id.
  assert.equal(programSubs('codex', [call('c1', { id: 'th1' })], [], true)[0].key, 'codex:th1');
  // A task no call matched is one of its own, titled by its description; commands are not subagents; a task listed twice is one.
  const lone = task('z1', 'running', { kind: 'local_agent', description: 'Search the docs', startedAt: 50, toolUseId: 'gone' });
  subs = programSubs('claude', [call('c1', { id: 'a1' })], [lone, { ...lone, status: 'completed' }, task('cmd', 'running')], true);
  assert.equal(subs.length, 2);
  assert.deepEqual([subs[1].key, subs[1].title, subs[1].state, subs[1].toolUseId], ['claude:agent-z1', 'Search the docs', 'running', 'gone']);
});

test('the tray: a program subagent replaces the agent tasks it covers and counts once toward Stop all', () => {
  const items = [call('c1', { id: 'a1' }, 100), call('c2', { id: 'a2', state: 'done', endedAt: 5000 }, 200)];
  const tasks = [task('a1', 'running', { kind: 'local_agent', startedAt: 100 }), task('a2', 'completed', { kind: 'local_agent', endedAt: 4000 }), task('cmd', 'running', { startedAt: 300 })];
  const subs = programSubs('claude', items, tasks, true);
  const w = workItems([], tasks, subs);
  // No duplicates: the two agent tasks are the two subagent rows, and the command stays a task.
  assert.deepEqual(w.map((i) => [i.type, i.id, i.state]), [['sub', 'claude:agent-a1', 'running'], ['task', 'cmd', 'running'], ['sub', 'claude:agent-a2', 'done']]);
  const sum = workSummary(w);
  assert.equal(sum.active.length, 2);
  assert.equal(sum.finished.length, 1);
  assert.deepEqual([sum.children, sum.tasks], [0, 2]);
  // A program subagent can stop only when its program allows it, separately from a Hydor child.
  const mixed = workSummary(workItems([ses({ live: live('working') })], tasks, subs));
  assert.deepEqual([mixed.children, mixed.tasks], [1, 2]);
  // Without the subagents given, an agent task is a task row, as before.
  assert.deepEqual(workItems([], tasks).map((i) => i.type), ['task', 'task', 'task']);
  // A subagent still running that nothing lists (its program is gone) is stopped and does not count as running.
  const dead = workItems([], [], programSubs('claude', [call('c1', { id: 'a1' })], [], false));
  assert.deepEqual(dead.map((i) => i.state), ['stopped']);
  assert.equal(workSummary(dead).finished.length, 1);
});

test('what Stop says it stops: the turn, the subagents and the background tasks, each case in its own words', () => {
  assert.deepEqual(stopWords(true, 0, 0), { note: null, label: 'Stop the current turn' });
  assert.equal(stopWords(true, 2, 1).note, 'Stops this turn, 2 subagents and 1 background task');
  assert.equal(stopWords(true, 2, 1).label, 'Stop this turn, 2 subagents and 1 background task');
  assert.equal(stopWords(true, 2, 0).note, 'Stops this turn and 2 subagents');
  assert.equal(stopWords(true, 1, 0).label, 'Stop this turn and 1 subagent');
  assert.equal(stopWords(true, 0, 1).note, 'Stops this turn and 1 background task');
  assert.equal(stopWords(true, 0, 2).label, 'Stop this turn and 2 background tasks');
  assert.equal(stopWords(false, 2, 1).note, 'Stops 2 subagents and 1 background task');
  assert.equal(stopWords(false, 1, 3).label, 'Stop 1 subagent and 3 background tasks');
  assert.equal(stopWords(false, 2, 0).note, 'Stops 2 subagents');
  assert.equal(stopWords(false, 0, 1).note, 'Stops 1 background task');
  assert.equal(stopWords(false, 0, 3).label, 'Stop 3 background tasks');
});

test('a group counts its rows by state, only the states that have any, in the header’s order', () => {
  assert.deepEqual(groupCounts([]), []);
  assert.deepEqual(groupCounts(['done', 'running', 'done', 'failed', 'needs', 'running', 'running', 'stopped']), [
    { state: 'needs', n: 1 },
    { state: 'running', n: 3 },
    { state: 'done', n: 2 },
    { state: 'stopped', n: 1 },
    { state: 'failed', n: 1 },
  ]);
  assert.deepEqual(groupCounts(['done', 'done']), [{ state: 'done', n: 2 }]);
  assert.deepEqual(['needs', 'running', 'done', 'stopped', 'failed'].map((x) => isLiveState(x as WorkState)), [true, true, false, false, false]);
});

test('an open group lists what needs you, then what runs in start order, then failed rows, then what ended newest first', () => {
  const r = (id: string, state: WorkState, startedAt?: number, endedAt?: number) => ({ id, state, startedAt, endedAt });
  const rows = [r('d-old', 'done', 1, 50), r('run-late', 'running', 30), r('fail', 'failed', 5, 9), r('run-early', 'running', 10), r('need', 'needs', 40), r('stop', 'stopped', 2, 70), r('d-new', 'done', 3, 90), r('run-tie-a', 'running', 20), r('run-tie-b', 'running', 20)];
  const o = groupOrder(rows);
  assert.deepEqual(o.live.map((x) => x.id), ['need', 'run-early', 'run-tie-a', 'run-tie-b', 'run-late']);
  assert.deepEqual(o.failed.map((x) => x.id), ['fail']);
  assert.deepEqual(o.ended.map((x) => x.id), ['d-new', 'stop', 'd-old']);
  // Every row is in exactly one list, and the rows given are not reordered.
  assert.equal(o.live.length + o.failed.length + o.ended.length, rows.length);
  assert.equal(rows[0]!.id, 'd-old');
  // An ended row with no end time counts from when it began.
  assert.deepEqual(groupOrder([r('a', 'done', 5), r('b', 'done', 8), r('c', 'done', 1, 100)]).ended.map((x) => x.id), ['c', 'b', 'a']);
  assert.deepEqual(groupOrder([]), { live: [], failed: [], ended: [] });
});

console.log(`${passed}/${total} passed`);

test('dependency waits stay near the top of the tray and idle entries never count as finished', () => {
  const blocked = ses({ workState: { kind: 'waiting-dependency', dependencies: [], issues: ['cycle'] } });
  const idle = ses({ workState: { kind: 'idle' } });
  const done = ses({ workState: { kind: 'done' } });
  const person = ses({ workState: { kind: 'waiting-person', person: { kind: 'approve' } } });
  const work = workSummary(workItems([done, idle, blocked, person], []));
  assert.deepEqual(work.active.map((x) => x.state), ['needs', 'blocked']);
  assert.equal(work.blocked, 1);
  assert.equal(work.children, 1);
  assert.deepEqual(work.idle.map((x) => x.id), [idle.key]);
  assert.deepEqual(work.finished.map((x) => x.id), [done.key]);
});
