// A session's turns, what survives a restart, and what callers waiting on a run hear.
// Run with DATA_DIR=/tmp/… and HYDOR_APPS_DIR=/tmp/… (npm test -- run-lifecycle).
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { mock } from 'node:test';
import { setImmediate } from 'node:timers/promises';
import { cleanRecipe } from '../../shared/apps.ts';
import { openDb } from '../db.ts';
import type { Deps } from '../features/types.ts';
import { flowRunner } from './flow.ts';
import { finish, onFinished, saveResult, startRun, startRuns, stopRun, useFlows, waitFor, watchRuns } from './runs.ts';
import { ensureTables, getRun, getStep, insertRun, listRuns, saveApp, saveStep, updateRun } from './store.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/') || !process.env.HYDOR_APPS_DIR?.startsWith('/tmp/')) throw new Error('Run with scratch folders under /tmp');

const db = openDb(':memory:');
ensureTables(db);
const recipe = cleanRecipe({ name: 'Report', prompt: 'Write a report', answer: [{ id: 'summary', type: 'text', required: true }] });
const result = { summary: 'The saved report' };

class Sessions extends EventEmitter {
  items = new Map<string, { kind: 'user' | 'assistant'; text: string }[]>();
  status = new Map<string, string>();
  reminders: string[] = [];
  reject = new Set<string>();
  async create({ prompt }: { prompt: string }) {
    const key = `claude:test-${this.items.size}`;
    this.items.set(key, [{ kind: 'user', text: prompt }]);
    this.status.set(key, 'working');
    return key;
  }
  setFlags() {}
  summary(key: string) {
    return { key, stats: { tokensIn: 0, tokensOut: 0 }, live: { status: this.status.get(key), error: 'Connection lost' } };
  }
  async timeline(key: string) {
    return { parser: { items: this.items.get(key) }, readMore: async () => {} };
  }
  work(key: string, text: string) {
    this.items.get(key)!.push({ kind: 'user', text });
    this.status.set(key, 'working');
    this.emit('live', key);
  }
  async deliverOrQueue(key: string, text: string) {
    this.reminders.push(key);
    if (this.reject.has(key)) throw new Error('Delivery failed');
    this.work(key, text);
  }
  async end(key: string, text: string, status = 'idle') {
    if (text) this.items.get(key)!.push({ kind: 'assistant', text });
    this.status.set(key, status);
    this.emit('live', key);
    // Let the transcript settle and the async checks finish without sleeping.
    mock.timers.tick(1750);
    await setImmediate();
  }
}

const sessions = new Sessions();
const ended: string[] = [];
onFinished((r) => ended.push(r.id));
const read = (id: string) => getRun(db, id)!;
async function launch(answer = recipe.answer) {
  const { id } = startRun({ app: 'report', slug: 'report', source: 'test', recipe: { ...recipe, answer }, inputs: {} });
  await setImmediate();
  const key = read(id).key;
  assert.ok(key);
  return { id, key };
}

const tests: [string, () => Promise<void>][] = [];
const test = (name: string, run: () => Promise<void>) => tests.push([name, run]);

test('Prose cannot replace the result. Keep the useful reply before the reminder', async () => {
  const { id, key } = await launch();
  const prose = 'The report covers three cities and their train connections.';
  await sessions.end(key, prose);
  assert.equal(read(id).status, 'running');
  assert.equal(read(id).nudged, true);
  await sessions.end(key, 'Done.');
  assert.equal(sessions.reminders.filter((k) => k === key).length, 1);
  assert.equal(read(id).status, 'failed');
  assert.match(read(id).error!, /result.*summary/);
  assert.equal(read(id).reply, prose);
});

test('A failed reminder leaves the reply and error for the waiting caller', async () => {
  const { id, key } = await launch();
  sessions.reject.add(key);
  const waiting = waitFor(id, 10_000);
  await sessions.end(key, 'The draft is available.');
  const r = await waiting;
  assert.equal(r?.status, 'failed');
  assert.match(r.error!, /reminder.*Delivery failed/);
  assert.equal(r.reply, 'The draft is available.');
});

test('A result handed in after the reminder succeeds, as does prose without answer fields', async () => {
  const { id, key } = await launch();
  await sessions.end(key, 'The first draft.');
  saveResult(id, result);
  await sessions.end(key, 'Saved.');
  assert.equal(read(id).status, 'done');
  assert.deepEqual(read(id).result, result);
  const plain = await launch([]);
  await sessions.end(plain.key, 'Only prose.');
  assert.equal(read(plain.id).status, 'done');
  assert.equal(read(plain.id).reply, 'Only prose.');
  assert.ok(!sessions.reminders.includes(plain.key));
});

test('A run already reminded before restart gets no second reminder', async () => {
  await sessions.end(restartedKey, 'No result.');
  assert.equal(read(restarted.id).status, 'failed');
  assert.ok(!sessions.reminders.includes(restartedKey));
});

test('An agent error after submission stays visible alongside the result', async () => {
  const { id, key } = await launch();
  saveResult(id, result);
  await sessions.end(key, 'I was still working.', 'error');
  assert.equal(read(id).status, 'failed');
  assert.match(read(id).error!, /Connection lost/);
  assert.deepEqual(read(id).result, result);
});

test('A failed follow-up or change reminder keeps the earlier answer', async () => {
  const { id, key } = await launch();
  saveResult(id, result);
  await sessions.end(key, 'Ready.');
  sessions.work(key, 'Change it.');
  await sessions.end(key, '', 'error');
  assert.equal(read(id).status, 'done');
  assert.match(read(id).error!, /follow-up.*Connection lost/);
  assert.deepEqual(read(id).result, result);
  assert.equal(read(id).reply, 'Ready.');
  sessions.work(key, 'Try again.');
  sessions.reject.add(key);
  await sessions.end(key, 'A proposed change. '.repeat(20));
  assert.equal(read(id).status, 'done');
  assert.match(read(id).error!, /Delivery failed/);
  assert.deepEqual(read(id).result, result);
  assert.equal(read(id).reply, 'Ready.');
});

test('A submission while reading the transcript counts for the finishing turn', async () => {
  const { id } = await launch();
  finish(id, 'done');
  saveResult(id, result);
  await setImmediate();
  assert.equal(read(id).status, 'done');
  assert.deepEqual(read(id).result, result);
  assert.equal(ended.filter((r) => r === id).length, 1);
});

test('Stopping a queued run wakes its waiters and does not trigger completion twice', async () => {
  const { id } = startRun({ app: 'report', slug: 'report', recipe, inputs: {}, source: 'test', queued: true });
  const waiting = waitFor(id, 10_000);
  await stopRun(id);
  await stopRun(id);
  assert.equal((await waiting)?.status, 'stopped');
  assert.equal(ended.filter((r) => r === id).length, 1);
});

test('Two finishes racing the transcript notify once and a follow-up in that window reopens it', async () => {
  const { id, key } = await launch();
  saveResult(id, result);
  const waiting = waitFor(id, 10_000);
  finish(id, 'done');
  finish(id, 'failed', 'Too late');
  sessions.work(key, 'A change');
  await setImmediate();
  assert.equal((await waiting)?.status, 'done');
  assert.equal(ended.filter((r) => r === id).length, 1);
  assert.equal(read(id).status, 'running');
  await sessions.end(key, 'No changes needed.');
  assert.equal(read(id).status, 'done');
  assert.equal(ended.filter((r) => r === id).length, 2);
});

test('A follow-up already in the transcript does not hide the first plain answer from waiters', async () => {
  const { id, key } = await launch([]);
  sessions.items.get(key)!.push({ kind: 'assistant', text: 'First report' });
  const waiting = waitFor(id, 10_000);
  finish(id, 'done');
  sessions.work(key, 'Try another format');
  const first = await waiting;
  assert.equal(first?.status, 'done');
  assert.equal(first.reply, 'First report');
  await sessions.end(key, 'Half of a revision', 'error');
  assert.equal(read(id).reply, 'First report');
});

// The step was running when the server stopped. Its child had started, but the step's child_run link was lost.
function parent(step: Record<string, unknown> = { do: 'app', app: 'report' }) {
  const flow = cleanRecipe({ name: 'Parent', answer: recipe.answer, flow: { steps: [{ id: 'child', ...step }] } });
  const run = insertRun(db, { app: 'parent', appName: flow.name, recipe: flow, source: 'test', inputs: {}, status: 'running' });
  saveStep(db, { run: run.id, path: 'child', id: 'child', title: 'Child', kind: String(step.do), status: 'running', startedAt: Date.now() });
  return run;
}

function child(run: string, source: 'step' | 'app', status: 'running' | 'done' | 'failed', step = 'child') {
  const { id } = insertRun(db, { app: source === 'step' ? 'parent' : 'report', appName: recipe.name, recipe, source, inputs: {}, parent: run, step, status });
  if (status === 'done') updateRun(db, id, { result, costUsd: 0.25 });
  if (status === 'failed') updateRun(db, id, { error: 'Child failed' });
  return id;
}

test('A write interrupted by a restart cannot be sent again or delegated to a fallback', async () => {
  const run = parent({ do: 'tool', tool: 'http_request', with: { url: 'https://example.invalid/test', method: 'POST' }, failed: 'agent' });
  for (let restart = 0; restart < 2; restart++) {
    updateRun(db, run.id, { status: 'running', endedAt: null, error: null });
    flowRunner.resume(read(run.id));
    await setImmediate();
    assert.equal(read(run.id).status, 'failed');
    assert.match(read(run.id).error!, /Check whether this action took effect/);
    assert.equal(getStep(db, run.id, 'child')?.status, 'running', 'uncertain outcome stays recorded across restarts');
    assert.equal(listRuns(db, { parent: run.id }).length, 0, 'a restart cannot delegate the uncertain action');
  }
});

test('Restart follows a running app child and repairs the link before it finishes', async () => {
  const run = parent();
  const id = child(run.id, 'app', 'running');
  child(run.id, 'step', 'done');
  child(run.id, 'app', 'done', 'other');
  flowRunner.resume(run);
  await setImmediate();
  assert.equal(getStep(db, run.id, 'child')?.childRun, id);
  assert.equal(read(run.id).status, 'running');
  finish(id, 'done', undefined, { result, costUsd: 0.5 });
  await setImmediate();
  assert.equal(read(run.id).status, 'done', read(run.id).error);
  assert.deepEqual(read(run.id).result, result);
  assert.equal(read(run.id).costUsd, 0.5);
  assert.equal(listRuns(db, { parent: run.id }).length, 3);
});

test('Restart finds the latest agent attempt, even with equal timestamps and a broken link', async () => {
  const run = parent({ do: 'agent', instructions: 'Write', outputs: recipe.answer });
  saveStep(db, { ...getStep(db, run.id, 'child')!, childRun: 'gone' });
  child(run.id, 'step', 'failed');
  const id = child(run.id, 'step', 'done');
  flowRunner.resume(run);
  await setImmediate();
  assert.equal(read(run.id).status, 'done', read(run.id).error);
  assert.deepEqual(read(run.id).result, result);
  assert.equal(getStep(db, run.id, 'child')?.childRun, id);
  assert.equal(listRuns(db, { parent: run.id }).length, 2);
});

test('A failed app child is not silently launched again on restart', async () => {
  const run = parent();
  const id = child(run.id, 'app', 'failed');
  flowRunner.resume(run);
  await setImmediate();
  assert.equal(read(run.id).status, 'failed');
  assert.match(read(run.id).error!, /Child failed/);
  assert.equal(getStep(db, run.id, 'child')?.childRun, id);
  assert.equal(listRuns(db, { parent: run.id }).length, 1);
});

test('A fallback agent is recovered separately from the failed app at the same step', async () => {
  const run = parent({ do: 'app', app: 'report', failed: 'agent' });
  const failed = child(run.id, 'app', 'failed');
  saveStep(db, { ...getStep(db, run.id, 'child')!, status: 'failed', childRun: failed, error: 'Child failed' });
  const rescue = child(run.id, 'step', 'done');
  flowRunner.resume(run);
  await setImmediate();
  assert.equal(read(run.id).status, 'done', read(run.id).error);
  assert.equal(getStep(db, run.id, 'child')?.childRun, rescue);
  assert.ok(getStep(db, run.id, 'child')?.rescued);
  assert.equal(listRuns(db, { parent: run.id }).length, 2);
});

test('A fresh attempt ignores older children and saves its link before the new child starts', async () => {
  const report = saveApp(db, { recipe });
  const run = parent({ do: 'app', app: report.id });
  const old = child(run.id, 'app', 'done');
  mock.timers.tick(1);
  saveStep(db, { ...getStep(db, run.id, 'child')!, startedAt: Date.now() });
  let linked: string | undefined;
  const stop = watchRuns((r) => {
    if (r.parent === run.id && r.status === 'starting') linked = getStep(db, run.id, 'child')?.childRun;
  });
  flowRunner.resume(run);
  await setImmediate();
  stop();
  const next = listRuns(db, { parent: run.id }).find((r) => r.id !== old);
  assert.ok(next?.key);
  assert.equal(linked, next.id);
  saveResult(next.id, result);
  await sessions.end(next.key, 'Saved');
  assert.equal(read(run.id).status, 'done', read(run.id).error);
});

const restarted = insertRun(db, { app: 'report', appName: recipe.name, recipe, source: 'test', inputs: {}, status: 'running' });
const restartedKey = await sessions.create(recipe);
updateRun(db, restarted.id, { key: restartedKey, nudged: true });
mock.timers.enable({ apis: ['Date', 'setTimeout', 'setInterval'], now: Date.now() });
useFlows(flowRunner);
startRuns({ db, sessions, broadcast() {} } as unknown as Deps);
try {
  for (const [name, run] of tests) {
    try {
      await run();
      console.log('ok', name);
    } catch (e) {
      console.error('FAIL', name, e);
      process.exitCode = 1;
    }
  }
} finally {
  mock.timers.reset();
  db.close();
}
