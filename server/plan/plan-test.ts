// Checks for the session's plan (shared/plan.ts, server/plan/): the store with its versions and the person's edits, the
// agent's to-do lists mirrored into it (Claude Code's TodoWrite through its transcript parser, Codex's plan updates through
// its live adapter and its rollout parser), the four tools, what the agent is told (a change of the person's, a compaction,
// a session starting again, Custom's turns), a fork's copy, a scheduled task's next run, a goal's rounds, the routes, and that
// a confidential session keeps out; and the messages the person pins, which ride with the plan (kept through a compaction, a
// restart and a fork, told to the agent as they are made, listed by plan_get). No model is called.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/plan/plan-test.ts
//   DATA_DIR=/tmp/hydor-test-plan node dist/dev/plan-test.js
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describeChange, PIN_CHARS, PINS_MAX, planLine, planText, type Plan } from '../../shared/plan.ts';
import type { SessionSummary, TimelineItem } from '../../shared/types.ts';
import { CodexLive } from '../agents/codex.ts';
import { HttpError } from '../auth.ts';
import { migrateRuns, startRun, setRun } from '../automations/runs.ts';
import { openDb } from '../db.ts';
import type { Deps, RunCtx } from '../features/types.ts';
import { ClaudeParser } from '../history/claude.ts';
import { CodexParser } from '../history/codex.ts';
import { AcpParser } from '../history/acp.ts';
import { Scheduler } from '../scheduler.ts';
import { setSessionExtra } from '../sessionExtra.ts';
import type { SessionManager } from '../sessions.ts';
import { roundSteps } from './goal.ts';
import { handoverText, plan as feature } from './index.ts';
import { PLAN_TOOLS } from './tools.ts';
import { addPin, clear, copyPlan, edit, getPlan, hasPlan, lastPlanOfTask, mirror, removePin, restore, setSteps, versions } from './store.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-plan-test-'));
const db = openDb(path.join(tmp, 'test.db'));
migrateRuns(db);
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

// ---- fixtures ------------------------------------------------------------------------------------------------------

class Sessions extends EventEmitter {
  agents = new Map<string, { agent: string; acpAgent?: string }>();
  created: { prompt: string; extra?: Record<string, unknown> }[] = [];
  summary(key: string) {
    if (key === 'claude:gone') return null;
    const a = this.agents.get(key) ?? { agent: key.slice(0, key.indexOf(':')) };
    return { key, agent: a.agent, acpAgent: a.acpAgent, title: key, stats: {} } as unknown as SessionSummary;
  }
  async create(o: { prompt: string; extra?: Record<string, unknown> }) {
    this.created.push(o);
    const key = `claude:run-${this.created.length}`;
    db.prepare('insert or ignore into app_sessions (key, agent, created_at, updated_at) values (?, ?, ?, ?)').run(key, 'claude', Date.now(), Date.now());
    return key;
  }
  queueSummary() {}
  stoppedAtLimit() {
    return false;
  }
}
const sessions = new Sessions();
const routes = new Map<string, (req: any) => Promise<any>>();
const fakeApp = Object.fromEntries(['get', 'put', 'post', 'patch', 'delete'].map((m) => [m, (p: string, h: any) => routes.set(`${m.toUpperCase()} ${p}`, h)]));
const told: { key: string; plan: Plan | null }[] = [];
const scheduler = new Scheduler(db, sessions as unknown as SessionManager);
const deps = { app: fakeApp, db, sessions, scheduler, broadcast: () => {}, toSubscribers: (key: string, e: any) => told.push({ key, plan: e.data.plan }), publicBase: () => 'http://127.0.0.1:1' } as unknown as Deps;
feature.routes!(deps);
feature.start!(deps);

let n = 0;
const fresh = (agent = 'claude') => {
  const key = `${agent}:s${++n}`;
  db.prepare('insert or ignore into app_sessions (key, agent, created_at, updated_at) values (?, ?, ?, ?)').run(key, agent, Date.now(), Date.now());
  return key;
};
const ctx = (key: string): RunCtx => ({ runId: 'r', key, agent: 'claude', cwd: tmp, deps });
const tool = async (key: string, name: string, args: Record<string, unknown> = {}) => {
  const out = await PLAN_TOOLS.find((t) => t.name === name)!.run(args, ctx(key));
  return typeof out === 'string' ? { text: out, isError: false } : { text: out.text, isError: !!out.isError };
};
const call = (k: string, p: string, body: unknown = {}, params: Record<string, string> = {}) => routes.get(k)!({ params: { key: p, ...params }, body });
const texts = (key: string) => getPlan(db, key)!.steps.map((s) => s.text);
const states = (key: string) => getPlan(db, key)!.steps.map((s) => s.state);

// A Claude Code transcript line with a TodoWrite call, and the items its parser makes of it.
let t0 = 1_700_000_000_000;
function claudeTodo(parser: ClaudeParser, id: string, todos: { content: string; status: string }[]): TimelineItem[] {
  parser.feed(JSON.stringify({ type: 'assistant', uuid: `a-${id}`, timestamp: new Date((t0 += 1000)).toISOString(), message: { id: `m-${id}`, role: 'assistant', model: 'x', content: [{ type: 'tool_use', id: `tu-${id}`, name: 'TodoWrite', input: { todos: todos.map((t) => ({ ...t, activeForm: t.content })) } }] } }));
  return parser.takeDirty();
}
const items = (key: string, list: TimelineItem[], initial = false) => sessions.emit('items', key, list, list.length, false, initial);

// ---- the store ---------------------------------------------------------------------------------------------------

test('the person adds, rewords, moves and removes steps; each change is a version with who made it', () => {
  const key = fresh();
  assert.equal(hasPlan(db, key), false);
  edit(db, key, { add: { text: 'Read the failing test' } });
  edit(db, key, { add: { text: 'Fix the parser' } });
  edit(db, key, { add: { text: 'Run the tests', at: 1 } });
  assert.deepEqual(texts(key), ['Read the failing test', 'Run the tests', 'Fix the parser']);
  const id = getPlan(db, key)!.steps[1].id;
  edit(db, key, { edit: { id, text: 'Run the parser tests', state: 'working' } });
  edit(db, key, { move: { id, to: 2 } });
  assert.deepEqual(texts(key), ['Read the failing test', 'Fix the parser', 'Run the parser tests']);
  assert.deepEqual(states(key), ['todo', 'todo', 'working']);
  edit(db, key, { remove: getPlan(db, key)!.steps[0].id });
  assert.deepEqual(texts(key), ['Fix the parser', 'Run the parser tests']);
  const v = versions(db, key);
  assert.equal(v.length, 6);
  assert.equal(v[0].version, 6);
  assert.ok(v.every((x) => x.by === 'you'));
  assert.match(v[0].summary, /^Removed “Read the failing test”$/);
  assert.match(v[2].summary, /reworded|now working/i);
  assert.throws(() => edit(db, key, { add: { text: '  ' } }), /Say what the step is/);
  assert.throws(() => edit(db, key, { remove: 'nope' }), /No such step/);
});

test('an earlier version can be put back, as a new version', () => {
  const key = fresh();
  edit(db, key, { add: { text: 'One' } });
  edit(db, key, { add: { text: 'Two' } });
  edit(db, key, { remove: getPlan(db, key)!.steps[0].id });
  assert.deepEqual(texts(key), ['Two']);
  const p = restore(db, key, 2);
  assert.deepEqual(p.steps.map((s) => s.text), ['One', 'Two']);
  assert.equal(p.version, 4);
  assert.equal(versions(db, key)[0].summary, 'Went back to version 2');
  assert.throws(() => restore(db, key, 99), /not kept/);
});

test('only the last 60 versions are kept', () => {
  const key = fresh();
  edit(db, key, { add: { text: 'Step' } });
  const id = getPlan(db, key)!.steps[0].id;
  for (let i = 1; i < 70; i++) edit(db, key, { edit: { id, text: `Step ${i}` } });
  const v = versions(db, key);
  assert.equal(v.length, 60);
  assert.equal(v[0].version, 70);
  assert.equal(v.at(-1)!.version, 11);
});

test('a sentence for what changed', () => {
  const a = [{ id: '1', text: 'A', state: 'todo' as const }, { id: '2', text: 'B', state: 'todo' as const }];
  assert.equal(describeChange(a, [a[0], { ...a[1], state: 'done' }]), '“B” is now done');
  assert.equal(describeChange(a, [...a, { id: '3', text: 'C', state: 'todo' }]), 'Added “C”');
  assert.equal(describeChange(a, [a[1], a[0]]), 'Reordered the steps');
  assert.equal(describeChange(a, [{ ...a[0], state: 'done' }, { ...a[1], state: 'done' }]), '2 steps are now done');
  assert.equal(planLine([{ ...a[0], state: 'done' }, a[1]]), 'Plan · 1 of 2 done');
});

// ---- mirroring ---------------------------------------------------------------------------------------------------

test('Claude Code’s to-do list is mirrored as its transcript is read; the same list again changes nothing', () => {
  const key = fresh();
  const parser = new ClaudeParser({ retain: true, collectChunks: false });
  items(key, claudeTodo(parser, '1', [{ content: 'Read the code', status: 'in_progress' }, { content: 'Write the fix', status: 'pending' }]));
  assert.deepEqual(texts(key), ['Read the code', 'Write the fix']);
  assert.deepEqual(states(key), ['working', 'todo']);
  assert.equal(getPlan(db, key)!.version, 1);
  items(key, claudeTodo(parser, '2', [{ content: 'Read the code', status: 'completed' }, { content: 'Write the fix', status: 'in_progress' }, { content: 'Run the tests', status: 'pending' }]));
  assert.deepEqual(states(key), ['done', 'working', 'todo']);
  const before = getPlan(db, key)!;
  items(key, claudeTodo(parser, '3', [{ content: 'Read the code', status: 'completed' }, { content: 'Write the fix', status: 'in_progress' }, { content: 'Run the tests', status: 'pending' }]));
  assert.equal(getPlan(db, key)!.version, before.version, 'an identical list is no new version');
  // The pages showing the session were told of each change.
  assert.ok(told.filter((t) => t.key === key).length >= 2);
  assert.equal(told.filter((t) => t.key === key).at(-1)!.plan!.steps.length, 3);
  // What a transcript held when first read is the pages' own to fetch: not mirrored.
  const other = fresh();
  items(other, claudeTodo(new ClaudeParser({ retain: true, collectChunks: false }), 'x', [{ content: 'Old', status: 'pending' }]), true);
  assert.equal(hasPlan(db, other), false);
});

test('Codex’s plan updates are mirrored as they happen, and from its rollout', () => {
  const key = fresh('codex');
  const lines: any = Object.assign(new EventEmitter(), { writeLine() {}, say(m: unknown) { lines.emit('line', JSON.stringify(m), false); } });
  const live = new CodexLive(lines as any, { cwd: tmp, model: 'gpt-test' });
  lines.say({ method: 'turn/plan/updated', params: { turnId: 't1', plan: [{ step: 'Find the bug', status: 'inProgress' }, { step: 'Fix it', status: 'pending' }] } });
  sessions.emit('live', key, null, live.overlay());
  assert.deepEqual(texts(key), ['Find the bug', 'Fix it']);
  assert.deepEqual(states(key), ['working', 'todo']);
  lines.say({ method: 'turn/plan/updated', params: { turnId: 't1', plan: [{ step: 'Find the bug', status: 'completed' }, { step: 'Fix it', status: 'inProgress' }] } });
  sessions.emit('live', key, null, live.overlay());
  assert.deepEqual(states(key), ['done', 'working']);
  // The rollout has the same update as a call of update_plan.
  const parser = new CodexParser({ retain: true, collectChunks: false });
  parser.feed(JSON.stringify({ type: 'response_item', timestamp: new Date(t0 += 1000).toISOString(), payload: { type: 'function_call', name: 'update_plan', call_id: 'c1', arguments: JSON.stringify({ plan: [{ step: 'Find the bug', status: 'completed' }, { step: 'Fix it', status: 'completed' }] }) } }));
  const key2 = fresh('codex');
  items(key2, parser.takeDirty());
  assert.deepEqual(states(key2), ['done', 'done']);
});

test('Antigravity mirrors only accepted step lists, including an update that sends just the status', () => {
  const key = fresh('acp');
  const parser = new AcpParser({ retain: true, collectChunks: false });
  parser.feed(JSON.stringify({ t: 'meta', agent: 'antigravity' }));
  const send = (u: object) => {
    parser.feed(JSON.stringify({ t: 'update', u }));
    items(key, parser.takeDirty());
  };
  const call = { sessionUpdate: 'tool_call', name: 'update_steps', kind: 'other', title: 'Update steps' };
  const steps = [
    { title: 'Read', status: 'done' },
    { title: 'Fix', status: 'in_progress' },
    { title: 'Test', status: 'pending' },
    { title: 'Build', status: 'failed' },
  ];
  send({ ...call, toolCallId: 'x', status: 'in_progress', rawInput: { steps } });
  assert.ok(!hasPlan(db, key));
  send({ sessionUpdate: 'tool_call_update', toolCallId: 'x', status: 'completed' });
  assert.deepEqual(states(key), ['done', 'working', 'todo', 'failed']);
  assert.deepEqual(texts(key), ['Read', 'Fix', 'Test', 'Build']);
  send({ ...call, toolCallId: 'y', status: 'failed', rawInput: { steps: [steps[0]] } });
  send({ ...call, toolCallId: 'z', status: 'completed', rawInput: { steps: [steps[0], null] } });
  assert.deepEqual(texts(key), ['Read', 'Fix', 'Test', 'Build']);
});

test('a step that needs the person or failed stays so while the agent’s to-do list says to do or working', () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Deploy', status: 'in_progress' }, { text: 'Tell the team', status: 'pending' }]);
  const id = getPlan(db, key)!.steps[0].id;
  edit(db, key, { edit: { id, state: 'needs_you' } });
  assert.ok(feature.beforeMessage!(key, deps), 'the agent is told');
  mirror(db, key, [{ text: 'Deploy', status: 'in_progress' }, { text: 'Tell the team', status: 'in_progress' }]);
  assert.deepEqual(states(key), ['needs_you', 'working']);
  mirror(db, key, [{ text: 'Deploy', status: 'completed' }, { text: 'Tell the team', status: 'in_progress' }]);
  assert.deepEqual(states(key), ['done', 'working']);
  assert.equal(getPlan(db, key)!.steps[0].id, id, 'the step is the same step');
});

// ---- the person’s edits reach the agent --------------------------------------------------------------------------

test('what the person changed comes with their next message, once, and says what changed', () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Read', status: 'completed' }, { text: 'Write', status: 'in_progress' }]);
  assert.equal(feature.beforeMessage!(key, deps), null, 'nothing the agent has not seen');
  assert.equal(getPlan(db, key)!.unseen, false);
  edit(db, key, { add: { text: 'Update the docs' } });
  assert.equal(getPlan(db, key)!.unseen, true);
  const note = feature.beforeMessage!(key, deps)!;
  assert.match(note, /^The user changed your plan since you last saw it \(added “Update the docs”\)\. It now reads, version 2:/);
  assert.match(note, /3\. \[to do\] Update the docs/);
  assert.match(note, /plan_set replaces the steps/);
  assert.equal(feature.beforeMessage!(key, deps), null, 'told once');
  assert.equal(getPlan(db, key)!.unseen, false);
});

test('a to-do list the agent writes from before their change does not wipe it', () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Read', status: 'in_progress' }, { text: 'Write', status: 'pending' }]);
  const [read, write] = getPlan(db, key)!.steps;
  edit(db, key, { remove: read.id });
  edit(db, key, { edit: { id: write.id, text: 'Write the fix' } });
  edit(db, key, { add: { text: 'Mine' } });
  // The agent, who has not heard yet, writes its old list with one new step.
  mirror(db, key, [{ text: 'Read', status: 'completed' }, { text: 'Write', status: 'in_progress' }, { text: 'Test', status: 'pending' }]);
  assert.deepEqual(texts(key), ['Write the fix', 'Mine', 'Test']);
  assert.equal(getPlan(db, key)!.unseen, true, 'still to be told');
  const note = feature.beforeMessage!(key, deps)!;
  assert.match(note, /Write the fix/);
  // Told: its list now is the plan.
  mirror(db, key, [{ text: 'Write the fix', status: 'completed' }]);
  assert.deepEqual(texts(key), ['Write the fix']);
});

// ---- the four tools ----------------------------------------------------------------------------------------------

test('plan_set, plan_step, plan_note and plan_get', async () => {
  const key = fresh();
  assert.match((await tool(key, 'plan_get')).text, /There is no plan yet/);
  assert.match((await tool(key, 'plan_set', { steps: [] })).text, /Give the steps/);
  const set = await tool(key, 'plan_set', { steps: [{ text: 'Survey' }, { text: 'Draft', state: 'working' }, { text: 'Review' }], note: 'Three parts' });
  assert.match(set.text, /^The plan is set\. 0 of 3 done \(version 1\)\./);
  const step = await tool(key, 'plan_step', { step: 2, state: 'done', note: 'Done in one pass' });
  assert.match(step.text, /^Step 2 \(Draft\) is done\. 1 of 3 done/);
  assert.equal((await tool(key, 'plan_step', { step: 9, state: 'done' })).isError, true);
  assert.match((await tool(key, 'plan_note', { text: 'The survey is in notes.md' })).text, /^Noted\./);
  const got = (await tool(key, 'plan_get', { history: true })).text;
  assert.match(got, /^The plan, version 3:/);
  assert.match(got, /2\. \[done\] Draft — Done in one pass/);
  assert.match(got, /Notes:/);
  assert.match(got, /Earlier versions:\n- v3 .* by you: Added a note/);
  // The agent's own changes are known to it: nothing waits for it.
  assert.equal(getPlan(db, key)!.unseen, false);
  assert.equal(feature.beforeMessage!(key, deps), null);
  // The pages were told of every change.
  assert.equal(told.filter((t) => t.key === key).at(-1)!.plan!.notes.length, 2);
});

test('an agent that writes from an older picture of the plan is shown the person’s first', async () => {
  const key = fresh();
  await tool(key, 'plan_set', { steps: [{ text: 'A' }, { text: 'B' }] });
  edit(db, key, { add: { text: 'C, from the person' } });
  const r = await tool(key, 'plan_set', { steps: [{ text: 'A', state: 'done' }, { text: 'B' }] });
  assert.match(r.text, /^Not written: the user changed the plan since you last looked\. It now reads, version 2:/);
  assert.match(r.text, /3\. \[to do\] C, from the person/);
  assert.deepEqual(texts(key), ['A', 'B', 'C, from the person']);
  assert.equal(getPlan(db, key)!.unseen, false, 'it has seen it now');
  const again = await tool(key, 'plan_set', { steps: [{ text: 'A', state: 'done' }, { text: 'B' }, { text: 'C, from the person' }] });
  assert.match(again.text, /^The plan is set\. 1 of 3 done/);
  // plan_step goes through, and says what it missed.
  edit(db, key, { edit: { id: getPlan(db, key)!.steps[1].id, text: 'B, reworded' } });
  const s = await tool(key, 'plan_step', { step: 1, note: 'checked' });
  assert.match(s.text, /^The user changed the plan since you last looked: reworded “B”\. It now reads:/);
  assert.equal(getPlan(db, key)!.unseen, false);
});

test('the tools are on the session’s own server with descriptions that say what the app does', () => {
  assert.deepEqual(PLAN_TOOLS.map((t) => t.name), ['plan_get', 'plan_set', 'plan_step', 'plan_note']);
  assert.deepEqual(feature.tools!(ctx(fresh())).map((t) => t.name), ['plan_get', 'plan_set', 'plan_step', 'plan_note']);
  for (const t of PLAN_TOOLS) assert.match(t.description, /the app keeps/i);
  assert.equal(PLAN_TOOLS[0].annotations?.readOnlyHint, true);
});

// ---- compaction, resume, Custom ----------------------------------------------------------------------------------

test('after a compaction the plan comes back with the next message, or with the next call of the app’s tools', async () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Survey', status: 'completed' }, { text: 'Draft', status: 'in_progress' }]);
  await tool(key, 'plan_note', { text: 'The survey is in notes.md' });
  const parser = new ClaudeParser({ retain: true, collectChunks: false });
  parser.feed(JSON.stringify({ type: 'system', subtype: 'compact_boundary', uuid: 'cb1', timestamp: new Date(t0 += 1000).toISOString(), compactMetadata: { trigger: 'auto', preTokens: 100 } }));
  const list = parser.takeDirty();
  assert.ok(list.some((i) => i.kind === 'system' && /compacted/i.test(i.text)), 'the parser shows a compaction');
  items(key, list);
  const note = feature.beforeMessage!(key, deps)!;
  assert.match(note, /^Your conversation was compacted\. Your plan for this session, which the app keeps outside it, version \d+:/);
  assert.match(note, /2\. \[working\] Draft/);
  assert.match(note, /The survey is in notes\.md/);
  assert.equal(feature.beforeMessage!(key, deps), null);
  // The same compaction sent to the pages again is not another one.
  items(key, list);
  assert.equal(feature.beforeMessage!(key, deps), null);
  // A compaction in the middle of a turn: the next call of one of the app’s tools carries it.
  const next = new ClaudeParser({ retain: true, collectChunks: false });
  next.feed(JSON.stringify({ type: 'system', subtype: 'compact_boundary', uuid: 'cb2', timestamp: new Date(t0 += 1000).toISOString(), compactMetadata: { trigger: 'auto', preTokens: 100 } }));
  items(key, next.takeDirty());
  const around = (await feature.aroundTool!('web_search', ctx(key), {}))!;
  assert.match(around.note!, /\[working\] Draft/);
  assert.equal(await feature.aroundTool!('web_search', ctx(key), {}), null, 'once');
  assert.equal(feature.beforeMessage!(key, deps), null, 'and not again with the message');
  // A plan with nothing left to do has nothing to say after a compaction.
  const done = fresh();
  mirror(db, done, [{ text: 'All', status: 'completed' }]);
  items(done, list);
  assert.equal(feature.beforeMessage!(done, deps), null);
});

test('a session starting again is given the plan with its first message, when a step is left', () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Survey', status: 'completed' }, { text: 'Draft', status: 'in_progress' }]);
  const spawn = feature.spawn!({ agent: 'claude', key, cwd: tmp, runId: 'r', resume: true, extra: {} }, deps) as { guides?: { tools: string[]; text: string }[]; notes?: string[] };
  assert.deepEqual(spawn.guides![0].tools, ['plan_get', 'plan_set', 'plan_step', 'plan_note']);
  assert.match(spawn.notes![0], /^You are picking this session up again\. Your plan for it, which the app keeps, version 1:/);
  assert.equal(feature.beforeMessage!(key, deps), null, 'not again');
  // A new session, or one with nothing left to do, is given none.
  assert.equal((feature.spawn!({ agent: 'claude', key: fresh(), cwd: tmp, runId: 'r', resume: false, extra: {} }, deps) as any).notes, undefined);
  const done = fresh();
  mirror(db, done, [{ text: 'All', status: 'completed' }]);
  assert.equal((feature.spawn!({ agent: 'claude', key: done, cwd: tmp, runId: 'r', resume: true, extra: {} }, deps) as any).notes, undefined);
  // The plan survives a restart: it is in the database, read afresh.
  const again = openDb(path.join(tmp, 'test.db'));
  assert.equal((again.prepare('select count(*) as n from session_plans where key = ?').get(key) as { n: number }).n, 1);
  again.close();
});

test('Custom hears the plan with its turns: after its conversation was condensed, and what the person changed', () => {
  const key = fresh('acp');
  sessions.agents.set(key, { agent: 'acp', acpAgent: 'console' });
  mirror(db, key, [{ text: 'Survey', status: 'in_progress' }]);
  assert.match(feature.context!({ key, cwd: tmp, extra: {}, epoch: 0 }, deps) as string, /keeps a plan for this session/);
  assert.equal(feature.beforeMessage!(key, deps), null, 'not through the message: Custom has its turns');
  assert.equal(feature.turnNotes!({ key, cwd: tmp, extra: {}, query: 'go on' }, deps), null);
  feature.context!({ key, cwd: tmp, extra: {}, epoch: 1 }, deps);
  assert.match(feature.turnNotes!({ key, cwd: tmp, extra: {}, query: 'go on' }, deps) as string, /^Your conversation was compacted\./);
  assert.equal(feature.turnNotes!({ key, cwd: tmp, extra: {}, query: 'again' }, deps), null);
  edit(db, key, { add: { text: 'Mine' } });
  assert.match(feature.turnNotes!({ key, cwd: tmp, extra: {}, query: 'go on' }, deps) as string, /^The user changed your plan since you last saw it/);
  // Its spawn gives the guide only (its notes come with its turns).
  assert.equal((feature.spawn!({ agent: 'acp', acpAgent: 'console', key, cwd: tmp, runId: 'r', resume: true, extra: {} }, deps) as any).notes, undefined);
});

// ---- forks, scheduled tasks, goals -------------------------------------------------------------------------------

test('a fork has a copy of the plan and its versions, and is told of it with its first message', () => {
  const key = fresh();
  mirror(db, key, [{ text: 'One', status: 'completed' }, { text: 'Two', status: 'in_progress' }]);
  void tool(key, 'plan_note', { text: 'Keep going' });
  const fork = fresh();
  copyPlan(db, key, fork);
  assert.deepEqual(getPlan(db, fork)!.steps.map((s) => s.text), ['One', 'Two']);
  assert.equal(getPlan(db, fork)!.version, getPlan(db, key)!.version);
  assert.equal(versions(db, fork).length, versions(db, key).length);
  // The two are apart from then on.
  edit(db, fork, { add: { text: 'Only in the fork' } });
  assert.equal(getPlan(db, key)!.steps.length, 2);
  const f2 = fresh();
  copyPlan(db, key, f2);
  assert.match(feature.beforeMessage!(f2, deps)!, /\[working\] Two/);
  // The session manager copies it when it forks (server/sessions.ts, fork).
  assert.match(fs.readFileSync(path.join(process.cwd(), 'server/sessions.ts'), 'utf8'), /copyPlan\(this\.db, key, l\.key\);/);
});

test('a scheduled task’s next run starts from the last run’s plan and notes', async () => {
  const task = scheduler.save({ name: 'Weekly sweep', agent: 'claude', cwd: tmp, prompt: 'Sweep the repo', schedule: { kind: 'daily', time: '09:00' } });
  const first = await scheduler.runNow(task.id);
  assert.match(sessions.created[0].prompt, /Sweep the repo/);
  assert.doesNotMatch(sessions.created[0].prompt, /last-plan/, 'no plan before the first run');
  // The first run plans its work, partly done, and leaves a note.
  await tool(first!, 'plan_set', { steps: [{ text: 'Scan the modules', state: 'done' }, { text: 'Fix the lint errors', state: 'working' }, { text: 'Update the changelog' }] });
  await tool(first!, 'plan_note', { text: 'Stopped in server/plan; lint errors there are left' });
  const second = await scheduler.runNow(task.id);
  const prompt = sessions.created[1].prompt;
  assert.match(prompt, /<last-plan>\n1\. \[done\] Scan the modules\n2\. \[working\] Fix the lint errors\n3\. \[to do\] Update the changelog/);
  assert.match(prompt, /Stopped in server\/plan; lint errors there are left/);
  assert.match(prompt, /Your plan from the last run/);
  // A run that made no plan hands the earlier one on.
  await scheduler.runNow(task.id);
  assert.match(sessions.created[2].prompt, /Fix the lint errors/);
  assert.equal(lastPlanOfTask(db, task.id)!.key, first);
  assert.equal(hasPlan(db, second!), false);
  // A test run neither takes nor gives one.
  assert.match(handoverText(getPlan(db, first!)!), /^Your plan from the last run, /);
});

test('a goal’s rounds are steps of the plan, apart from the agent’s own', () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Own step', status: 'in_progress' }]);
  const goal = (over: object) => ({ key, status: 'working', round: 3, reason: undefined, question: undefined, rounds: [{ n: 0, outcome: 'start', results: [], score: 0 }, { n: 1, outcome: 'kept', did: 'Added the cache. It is fast.', why: 'Speed improved', results: [] }, { n: 2, outcome: 'undone', did: 'Tried a rewrite', why: 'Two checks broke', results: [] }], ...over });
  const event = (g: unknown) => feature.event!({ t: 'feature', id: 'goal', key, data: { goal: g } } as any, deps);
  event(goal({}));
  const p = getPlan(db, key)!;
  assert.deepEqual(p.steps.map((s) => [s.text, s.state, s.round]), [
    ['Own step', 'working', undefined],
    ['Round 1: Added the cache. It is fast.', 'done', 1],
    ['Round 2 (undone): Tried a rewrite', 'failed', 2],
    ['Round 3', 'working', 3],
  ]);
  // The agent's list leaves them alone, and the person cannot edit them.
  mirror(db, key, [{ text: 'Own step', status: 'completed' }]);
  assert.equal(getPlan(db, key)!.steps.length, 4);
  assert.throws(() => edit(db, key, { remove: p.steps[1].id }), /kept by the goal/);
  assert.equal(roundSteps(goal({ status: 'agreeing', round: undefined, rounds: [] }) as any)[0].state, 'needs_you');
  event(goal({ round: undefined, status: 'reached' }));
  assert.equal(getPlan(db, key)!.steps.length, 3);
  event(null);
  assert.deepEqual(texts(key), ['Own step']);
});

// ---- the routes ---------------------------------------------------------------------------------------------------

test('the routes: the plan, steps, moves, notes, versions, restore and clear', async () => {
  const key = fresh();
  sessions.agents.set(key, { agent: 'claude' });
  assert.deepEqual(await call('GET /api/sessions/:key/plan', key), { plan: null });
  const a = await call('POST /api/sessions/:key/plan/steps', key, { text: 'First' });
  await call('POST /api/sessions/:key/plan/steps', key, { text: 'Second', state: 'working' });
  assert.deepEqual(a.plan.steps.map((s: any) => s.text), ['First']);
  const [s1, s2] = (await call('GET /api/sessions/:key/plan', key)).plan.steps;
  assert.equal(s2.state, 'working');
  const e = await call('POST /api/sessions/:key/plan/steps/:id', key, { text: 'First, reworded', state: 'needs_you' }, { id: s1.id });
  assert.equal(e.plan.steps[0].state, 'needs_you');
  const m = await call('POST /api/sessions/:key/plan/steps/:id/move', key, { to: 1 }, { id: s1.id });
  assert.deepEqual(m.plan.steps.map((s: any) => s.text), ['Second', 'First, reworded']);
  const nn = await call('POST /api/sessions/:key/plan/notes', key, { text: 'A note' });
  assert.equal(nn.plan.notes[0].text, 'A note');
  const v = await call('GET /api/sessions/:key/plan/versions', key);
  assert.equal(v.versions.length, 5);
  const one = await call('GET /api/sessions/:key/plan/versions/:version', key, {}, { version: '1' });
  assert.deepEqual(one.version.steps.map((s: any) => s.text), ['First']);
  const back = await call('POST /api/sessions/:key/plan/restore', key, { version: 1 });
  assert.deepEqual(back.plan.steps.map((s: any) => s.text), ['First']);
  await assert.rejects(call('POST /api/sessions/:key/plan/steps', key, { text: '' }), (err: unknown) => err instanceof HttpError && err.status === 400);
  await assert.rejects(call('GET /api/sessions/:key/plan', 'claude:gone'), (err: unknown) => err instanceof HttpError && err.status === 404);
  const del = await call('DELETE /api/sessions/:key/plan/steps/:id', key, {}, { id: back.plan.steps[0].id });
  assert.deepEqual(del.plan.steps, []);
  await call('DELETE /api/sessions/:key/plan', key);
  assert.deepEqual(await call('GET /api/sessions/:key/plan', key), { plan: null });
  assert.equal(told.at(-1)!.plan, null);
  assert.equal(versions(db, key).length, 0);
});

test('a session that is removed takes its plan along; a confidential one keeps the agent out of it', async () => {
  const key = fresh();
  mirror(db, key, [{ text: 'X', status: 'pending' }]);
  feature.event!({ t: 'sessions', upsert: [], remove: [key] } as any, deps);
  sessions.agents.set(key, { agent: 'claude' });
  assert.equal(hasPlan(db, key), true, 'while the session is still there');
  sessions.agents.delete(key);
  (sessions as any).summary = (k: string) => (k === key ? null : Sessions.prototype.summary.call(sessions, k));
  feature.event!({ t: 'sessions', upsert: [], remove: [key] } as any, deps);
  assert.equal(hasPlan(db, key), false);
  delete (sessions as any).summary;
  // Confidential: its to-do list is not read, its compactions are not noted, the agent is given nothing of the app’s.
  const secret = fresh();
  setSessionExtra(db, secret, { confidential: true });
  items(secret, claudeTodo(new ClaudeParser({ retain: true, collectChunks: false }), 'c', [{ content: 'Private step', status: 'pending' }]));
  assert.equal(hasPlan(db, secret), false);
  const { CONFIDENTIAL_TOOLS } = await import('../confidential/index.ts');
  for (const t of PLAN_TOOLS) assert.equal(CONFIDENTIAL_TOOLS.has(t.name), false, `${t.name} is off in a confidential session`);
  // A task’s plan is not handed on from a confidential run either (its tools are off, and nothing was mirrored).
  assert.equal(planText({ steps: [], notes: [] }), '(no steps yet)');
});

// ---- pinned messages ---------------------------------------------------------------------------------------------

const compaction = (id: string) => {
  const parser = new ClaudeParser({ retain: true, collectChunks: false });
  parser.feed(JSON.stringify({ type: 'system', subtype: 'compact_boundary', uuid: id, timestamp: new Date(t0 += 1000).toISOString(), compactMetadata: { trigger: 'auto', preTokens: 100 } }));
  return parser.takeDirty();
};

test('pins: a snapshot of a message with its item and role, once per item, cut to 4,000 characters, at most 20', () => {
  const key = fresh();
  const p = addPin(db, key, { itemId: 'u-1', role: 'user', text: '  Use the staging database, never production.  ', seq: 12 });
  assert.equal(p.pins.length, 1);
  assert.deepEqual({ ...p.pins[0], id: '', at: 0 }, { id: '', itemId: 'u-1', seq: 12, role: 'user', text: 'Use the staging database, never production.', at: 0 });
  assert.equal(p.steps.length, 0, 'a pin is not a step');
  assert.equal(p.version, 0);
  assert.equal(addPin(db, key, { itemId: 'u-1', role: 'user', text: 'again' }).pins.length, 1, 'the same message again changes nothing');
  assert.equal(getPlan(db, key)!.pins[0].text, 'Use the staging database, never production.');
  const long = addPin(db, key, { itemId: 'a-1', role: 'assistant', text: 'x'.repeat(PIN_CHARS + 500) });
  assert.equal(long.pins[1].text.length, PIN_CHARS);
  assert.throws(() => addPin(db, key, { itemId: '', role: 'user', text: 'x' }), /Say which message/);
  assert.throws(() => addPin(db, key, { itemId: 'z', role: 'system', text: 'x' }), /whose message/);
  assert.throws(() => addPin(db, key, { itemId: 'z', role: 'user', text: '   ' }), /no text/);
  for (let i = 0; i < PINS_MAX - 2; i++) addPin(db, key, { itemId: `m-${i}`, role: 'user', text: `m ${i}` });
  assert.equal(getPlan(db, key)!.pins.length, PINS_MAX);
  assert.throws(() => addPin(db, key, { itemId: 'one-more', role: 'user', text: 'x' }), /At most 20/);
  // Unpin by the pin's id or the item's.
  const first = getPlan(db, key)!.pins[0];
  assert.equal(removePin(db, key, first.id)!.pins.length, PINS_MAX - 1);
  assert.equal(removePin(db, key, 'a-1')!.pins.some((x) => x.itemId === 'a-1'), false);
  assert.throws(() => removePin(db, key, 'nope'), /No such pin/);
  // The last pin of a session with no plan takes its record along.
  const only = fresh();
  addPin(db, only, { itemId: 'u', role: 'user', text: 'x' });
  assert.equal(removePin(db, only, 'u'), null);
  assert.equal(hasPlan(db, only), false);
});

test('pins stay when the plan is cleared, and are not in its versions; a plan may be empty and hold only them', () => {
  const key = fresh();
  edit(db, key, { add: { text: 'A step' } });
  addPin(db, key, { itemId: 'u-1', role: 'user', text: 'Keep this' });
  assert.equal(versions(db, key).length, 1, 'pinning is not a version of the plan');
  clear(db, key);
  const p = getPlan(db, key)!;
  assert.deepEqual(p.steps, []);
  assert.deepEqual(p.pins.map((x) => x.text), ['Keep this']);
  assert.equal(versions(db, key).length, 0);
  // Its tools and what lists the plan say there is none, but plan_get still lists the pins.
  assert.equal(lastPlanOfTask(db, 'no-such-task'), null);
});

test('after a compaction the pinned messages come back with the plan, or alone when there is no plan', async () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Draft', status: 'in_progress' }]);
  addPin(db, key, { itemId: 'u-1', role: 'user', text: 'The report is for the board: no jargon.' });
  addPin(db, key, { itemId: 'a-1', role: 'assistant', text: 'Decision: we use the 2025 data.\nSecond line.' });
  // The agent is told of the pins as they are made (below), so mark them heard first.
  assert.match(feature.beforeMessage!(key, deps)!, /The user pinned these messages/);
  items(key, compaction('pc1'));
  const note = feature.beforeMessage!(key, deps)!;
  assert.match(note, /^Your conversation was compacted\. Your plan for this session/);
  assert.match(note, /Messages the user pinned in this session:\n1\. The user’s message: The report is for the board: no jargon\.\n2\. Your reply: Decision: we use the 2025 data\.\n   Second line\./);
  assert.equal(feature.beforeMessage!(key, deps), null, 'once');
  // A compaction the next call of the app's tools carries.
  items(key, compaction('pc2'));
  assert.match((await feature.aroundTool!('web_search', ctx(key), {}))!.note!, /Messages the user pinned in this session:/);
  assert.equal(feature.beforeMessage!(key, deps), null);
  // A session with pins and no plan at all is given the pins alone; one whose plan is all done, too.
  const bare = fresh();
  addPin(db, bare, { itemId: 'u-1', role: 'user', text: 'Only ever touch src/' });
  feature.beforeMessage!(bare, deps);
  items(bare, compaction('pc3'));
  const alone = feature.beforeMessage!(bare, deps)!;
  assert.match(alone, /^Messages the user pinned in this session:\n1\. The user’s message: Only ever touch src\/$/);
  const done = fresh();
  mirror(db, done, [{ text: 'All', status: 'completed' }]);
  addPin(db, done, { itemId: 'u-1', role: 'user', text: 'Pinned and done' });
  feature.beforeMessage!(done, deps);
  items(done, compaction('pc4'));
  assert.match(feature.beforeMessage!(done, deps)!, /^Messages the user pinned in this session:/);
  // A session with no pin and nothing left to do hears nothing, as before.
  const none = fresh();
  mirror(db, none, [{ text: 'All', status: 'completed' }]);
  items(none, compaction('pc5'));
  assert.equal(feature.beforeMessage!(none, deps), null);
});

test('a pin made while the agent works reaches it with its next message (or its next call of the app’s tools), once', async () => {
  const key = fresh();
  assert.equal(feature.beforeMessage!(key, deps), null);
  addPin(db, key, { itemId: 'u-1', role: 'user', text: 'No new dependencies.' });
  const note = feature.beforeMessage!(key, deps)!;
  assert.equal(note, 'The user pinned a message in this session, so it matters to them:\n1. The user’s message: No new dependencies.');
  assert.equal(feature.beforeMessage!(key, deps), null);
  addPin(db, key, { itemId: 'a-1', role: 'assistant', text: 'We go with option B.' });
  assert.match((await feature.aroundTool!('web_search', ctx(key), {}))!.note!, /^\n\nThe user pinned a message in this session, so it matters to them:\n1\. Your reply: We go with option B\.$/);
  assert.equal(feature.beforeMessage!(key, deps), null, 'told once');
  // A plan change and a pin come in one note.
  edit(db, key, { add: { text: 'Mine' } });
  addPin(db, key, { itemId: 'u-2', role: 'user', text: 'Ask before deleting.' });
  const both = feature.beforeMessage!(key, deps)!;
  assert.match(both, /^The user changed your plan since you last saw it/);
  assert.match(both, /The user pinned a message in this session[^]*Ask before deleting\./);
  // Unpinning a pin the agent was not told of yet takes it out of what it will hear.
  addPin(db, key, { itemId: 'u-3', role: 'user', text: 'Changed my mind' });
  removePin(db, key, 'u-3');
  assert.equal(feature.beforeMessage!(key, deps), null);
});

test('plan_get lists the pinned messages in full, with or without a plan', async () => {
  const key = fresh();
  assert.match((await tool(key, 'plan_get')).text, /^There is no plan yet/);
  const big = `${'Long pinned message. '.repeat(120)}END`;
  addPin(db, key, { itemId: 'u-1', role: 'user', text: big });
  const bare = (await tool(key, 'plan_get')).text;
  assert.match(bare, /There is no plan yet[^]*Messages the user pinned in this session:\n1\. The user’s message: Long pinned message\./);
  assert.ok(bare.includes('END'), 'the whole of it, not the note’s cut');
  assert.equal(feature.beforeMessage!(key, deps), null, 'reading them with plan_get counts as told');
  await tool(key, 'plan_set', { steps: [{ text: 'Do it' }] });
  const withPlan = (await tool(key, 'plan_get')).text;
  assert.match(withPlan, /The plan, version 1:[^]*Messages the user pinned in this session:/);
  // The note cuts a long message and points at plan_get.
  const k2 = fresh();
  addPin(db, k2, { itemId: 'u-1', role: 'user', text: big });
  const note = feature.beforeMessage!(k2, deps)!;
  assert.ok(!note.includes('END') && /plan_get has the whole/.test(note));
  // The agent has no way to pin: no tool does, and its routes refuse.
  assert.equal(PLAN_TOOLS.some((t) => /pin/i.test(t.name)), false);
  assert.match(fs.readFileSync(path.join(process.cwd(), 'server/guide/api.ts'), 'utf8'), /\^\\\/api\\\/sessions\\\/\[\^\/\]\+\\\/pins/);
});

test('a session starting again is given its pinned messages with its first message, even with nothing left to do', () => {
  const key = fresh();
  mirror(db, key, [{ text: 'Draft', status: 'in_progress' }]);
  addPin(db, key, { itemId: 'u-1', role: 'user', text: 'Never email the client.' });
  const spawn = feature.spawn!({ agent: 'claude', key, cwd: tmp, runId: 'r', resume: true, extra: {} }, deps) as { notes?: string[] };
  assert.match(spawn.notes![0], /^You are picking this session up again\. Your plan for it[^]*\n\nMessages the user pinned in this session:\n1\. The user’s message: Never email the client\.$/);
  assert.equal(feature.beforeMessage!(key, deps), null, 'not again');
  const bare = fresh();
  addPin(db, bare, { itemId: 'u-1', role: 'user', text: 'Pinned alone' });
  assert.deepEqual((feature.spawn!({ agent: 'claude', key: bare, cwd: tmp, runId: 'r', resume: true, extra: {} }, deps) as any).notes, ['Messages the user pinned in this session:\n1. The user’s message: Pinned alone']);
  assert.equal((feature.spawn!({ agent: 'claude', key: fresh(), cwd: tmp, runId: 'r', resume: false, extra: {} }, deps) as any).notes, undefined);
  // A new session is not given pins it has none of; one that is not resumed hears them as they are made.
  const live = fresh();
  addPin(db, live, { itemId: 'u-1', role: 'user', text: 'Hi' });
  assert.equal((feature.spawn!({ agent: 'claude', key: live, cwd: tmp, runId: 'r', resume: false, extra: {} }, deps) as any).notes, undefined);
});

test('Custom hears its pins with its turns, after its conversation was condensed', () => {
  const key = fresh('acp');
  sessions.agents.set(key, { agent: 'acp', acpAgent: 'console' });
  addPin(db, key, { itemId: 'u-1', role: 'user', text: 'Keep answers short' });
  feature.context!({ key, cwd: tmp, extra: {}, epoch: 0 }, deps);
  assert.match(feature.turnNotes!({ key, cwd: tmp, extra: {}, query: 'go' }, deps) as string, /The user pinned a message/);
  assert.equal(feature.turnNotes!({ key, cwd: tmp, extra: {}, query: 'go' }, deps), null);
  feature.context!({ key, cwd: tmp, extra: {}, epoch: 1 }, deps);
  assert.match(feature.turnNotes!({ key, cwd: tmp, extra: {}, query: 'go' }, deps) as string, /^Messages the user pinned in this session:/);
});

test('a fork copies the pins, and is told of them with its first message; the two are apart after', () => {
  const key = fresh();
  addPin(db, key, { itemId: 'u-1', role: 'user', text: 'Pinned in the original' });
  feature.beforeMessage!(key, deps);
  const fork = fresh();
  copyPlan(db, key, fork);
  assert.deepEqual(getPlan(db, fork)!.pins.map((x) => x.text), ['Pinned in the original']);
  assert.match(feature.beforeMessage!(fork, deps)!, /Pinned in the original/);
  addPin(db, fork, { itemId: 'u-2', role: 'user', text: 'Only in the fork' });
  assert.equal(getPlan(db, key)!.pins.length, 1);
});

test('the routes: pin, list and unpin; the pages are told; confidential and unknown sessions refuse; a removed session takes its pins', async () => {
  const key = fresh();
  sessions.agents.set(key, { agent: 'claude' });
  assert.deepEqual(await call('GET /api/sessions/:key/pins', key), { pins: [] });
  const r = await call('POST /api/sessions/:key/pins', key, { itemId: 'u-9', role: 'user', text: 'Pin me', seq: 4 });
  assert.equal(r.pins.length, 1);
  assert.equal(r.pins[0].seq, 4);
  assert.deepEqual(told.at(-1)!.plan!.pins.map((x) => x.itemId), ['u-9'], 'the plan event carries the pins');
  assert.equal((await call('GET /api/sessions/:key/pins', key)).pins.length, 1);
  assert.equal((await call('GET /api/sessions/:key/plan', key)).plan.pins.length, 1);
  await assert.rejects(call('POST /api/sessions/:key/pins', key, { itemId: 'u-9', role: 'user', text: '' }), (e: unknown) => e instanceof HttpError && e.status === 400);
  await assert.rejects(call('POST /api/sessions/:key/pins', 'claude:gone', { itemId: 'x', role: 'user', text: 'x' }), (e: unknown) => e instanceof HttpError && e.status === 404);
  await assert.rejects(call('DELETE /api/sessions/:key/pins/:id', key, {}, { id: 'nope' }), (e: unknown) => e instanceof HttpError && e.status === 400);
  const del = await call('DELETE /api/sessions/:key/pins/:id', key, {}, { id: r.pins[0].id });
  assert.deepEqual(del, { pins: [] });
  assert.equal(told.at(-1)!.plan, null, 'nothing left: the pages are told there is no plan');
  const secret = fresh();
  setSessionExtra(db, secret, { confidential: true });
  await assert.rejects(call('POST /api/sessions/:key/pins', secret, { itemId: 'x', role: 'user', text: 'x' }), (e: unknown) => e instanceof HttpError && e.status === 400 && /confidential/.test(e.message));
  // Clearing the plan keeps the pins and tells the pages of a plan with only them.
  const k2 = fresh();
  await call('POST /api/sessions/:key/plan/steps', k2, { text: 'S' });
  await call('POST /api/sessions/:key/pins', k2, { itemId: 'u-1', role: 'user', text: 'Stay' });
  await call('DELETE /api/sessions/:key/plan', k2);
  assert.deepEqual(told.at(-1)!.plan!.steps, []);
  assert.equal(told.at(-1)!.plan!.pins.length, 1);
  // A session removed takes its pins along.
  (sessions as any).summary = (k: string) => (k === k2 ? null : Sessions.prototype.summary.call(sessions, k));
  feature.event!({ t: 'sessions', upsert: [], remove: [k2] } as any, deps);
  assert.equal(hasPlan(db, k2), false);
  delete (sessions as any).summary;
});

// ---- run ---------------------------------------------------------------------------------------------------------

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}\n${(e as Error).stack}`);
    process.exitCode = 1;
  }
}
console.log(`${passed}/${tests.length} passed`);
void setRun;
void startRun;
void restore;
void setSteps;
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(process.exitCode ?? 0);
