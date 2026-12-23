// Checks for child sessions: starting one (agent, model, folder, mode never freer than the parent's, a
// share of the cap, the card in the parent's conversation), one level only, how many run at once, the
// reply flowing back to the parent (whole, summarized when long, stopped, failed, refused by a cap),
// its news read back from a message (one, or several in one), message_child and child_sessions. Sessions are a stub; the helper model is a tiny fake server.
// Build and run with a scratch data folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/children/children-test.ts
//   DATA_DIR=/tmp/hydor-test-children PRICES_URL= node dist/dev/children-test.js
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { childLabel, childRepliesOf, childReplyOf, isChildNews, type ChildNote } from '../../shared/children.ts';
import type { Agent, AgentModel, ExternalState, LiveState, SessionSummary, TimelineItem } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import { budget } from '../budget/index.ts';
import { delegationOf, describeDelegation } from '../connections/delegation.ts';
import { kvSet, openDb } from '../db.ts';
import type { Deps, RunCtx, RunTool } from '../features/types.ts';
import { AGENT_FILE } from '../models/config.ts';
import { notesOf } from '../notes.ts';
import { setPriceOverrides } from '../prices.ts';
import type { CreateOpts, LimitAfter } from '../sessions.ts';
import { setSessionExtra } from '../sessionExtra.ts';
import { saveAssistant } from '../assistants/store.ts';
import { noteModels, setTeam, setTiers } from '../assistants/tiers.ts';
import { agyModels } from '../agents/antigravity.ts';
import { costWords, SAME_MODEL, teamInstructions } from './team.ts';
import { inboxOf, inboxTurnEnded, pump, standingKey } from '../assistants/inbox.ts';
import { sessionExtra } from '../sessionExtra.ts';
import { ACP_PRESETS, CUT_BY_RESTART, saveAcpAgent } from '../agents/acp.ts';
import { codexSettings } from '../agents/codex.ts';
import { initPrograms, programStatus, resetPrograms } from '../agents/programs.ts';
import { catchUp, CHILD_INSTRUCTIONS, children, commandSubagent, findModel, liftsAt, LONG_REPLY, OWN_SUBAGENTS_NOTE, reportTurn, resultMessage } from './index.ts';
import { jobsToken } from '../jobs/auth.ts';
import { mergeTables } from '../features/registry.ts';
import type { SpawnAdditions } from '../features/types.ts';
import { ancestorsOf, betweenAgents, childKeys, FROM_LEAD, parentOf, queueGoesOn, runningBelow, runningChildren, stillRunning, workStatus } from './family.ts';
import { childMode, modeFamily, modeLevel, neverAsks } from './modes.ts';
import { namedIn, noteAsked } from './asked.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/') || process.env.PRICES_URL !== '') {
  console.error('Run with DATA_DIR=/tmp/… and PRICES_URL= (empty) so nothing touches real data or the network.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-children-test-'));
const db = openDb(path.join(tmp, 'test.db'));
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

// ---- a fake model server, for the helper ----------------------------------------------------------

const asked: string[] = [];
/** What the helper model says when it checks a helper's work (stepping up). */
let verdict = '{"pass": true, "why": "it does the job"}';
/** Runs as the helper model is asked to check a helper's work (a test acts while the check runs); it answers after. */
let onCheck: (() => unknown) | undefined;
/** The same, as it is asked to sum up a long reply. */
let onSummary: (() => unknown) | undefined;
const srv = http.createServer((req, res) => {
  let b = '';
  req.on('data', (c) => (b += c));
  req.on('end', async () => {
    const body = JSON.parse(b);
    asked.push(String(body.messages.at(-1).content));
    const checking = String(body.messages[0]?.content ?? '').startsWith('You check the work');
    await (checking ? onCheck : onSummary)?.();
    res.writeHead(200, { 'content-type': 'text/event-stream' });
    res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: checking ? verdict : 'SUMMARY: three files changed, tests pass.' }, finish_reason: 'stop' }] })}\n\n`);
    res.end('data: [DONE]\n\n');
  });
});
await new Promise<void>((r) => srv.listen(0, '127.0.0.1', r));
const port = (srv.address() as { port: number }).port;
const MODELS: AgentModel[] = [
  { id: 'openrouter/qwen/qwen3-coder', label: 'Qwen3 Coder', provider: 'openrouter', baseUrl: `http://127.0.0.1:${port}`, model: 'qwen/qwen3-coder', tools: 'native' },
  { id: 'ollama/llama3', label: 'llama3', provider: 'ollama', baseUrl: `http://127.0.0.1:${port}`, model: 'llama3', tools: 'text' },
  { id: 'endpoint/lab/helper', label: 'Helper', provider: 'endpoint', baseUrl: `http://127.0.0.1:${port}`, model: 'helper', tools: 'native' },
];
fs.mkdirSync(path.dirname(AGENT_FILE), { recursive: true });
fs.writeFileSync(AGENT_FILE, JSON.stringify({ models: MODELS }));
kvSet(db, 'helper.model', 'endpoint/lab/helper');
setPriceOverrides(db, { 'test-model': { input: 10, output: 30 } });

// ---- the session manager, as much as children use of it -----------------------------------------------

interface Fake {
  agent: Agent;
  acpAgent?: string;
  cwd: string;
  title: string;
  model?: string;
  /** The effort it thinks at (a live session's). */
  effort?: string;
  mode?: string;
  live?: LiveState['status'];
  /** Background tasks of its own that are running (kind: local_bash, local_agent…). */
  tasks?: { id: string; description: string; kind: string; status: string }[];
  /** Run by another app (a terminal, another copy of Hydor on this computer). */
  external?: ExternalState;
  items: TimelineItem[];
}

class Sessions extends EventEmitter {
  relisted = new Set<string>();
  queueSummary(key: string) {
    this.relisted.add(key);
  }
  all = new Map<string, Fake>();
  created: CreateOpts[] = [];
  delivered: { key: string; text: string; lead?: boolean; news?: boolean }[] = [];
  queued: { key: string; text: string }[] = [];
  /** Makes create() wait, to see calls that overlap. */
  gate: Promise<void> | null = null;
  afterRegistration?: () => Promise<void>;
  n = 0;
  add(key: string, f: Partial<Fake> & { agent: Agent }) {
    this.all.set(key, { cwd: tmp, title: key, items: [], ...f });
    db.prepare('insert or ignore into app_sessions (key, agent, created_at, updated_at) values (?, ?, ?, ?)').run(key, f.agent, Date.now(), Date.now() + this.n++);
  }
  summary(key: string): SessionSummary | null {
    const f = this.all.get(key);
    if (!f) return null;
    const extra = (db.prepare('select extra from app_sessions where key = ?').get(key) as { extra: string | null } | undefined)?.extra;
    return {
      key,
      agent: f.agent,
      id: key,
      title: f.title,
      cwd: f.cwd,
      acpAgent: f.acpAgent,
      acpName: f.acpAgent === 'console' ? 'Custom' : undefined,
      model: f.model,
      stats: {} as any,
      live: f.live ? { status: f.live, startedAt: 1, pendingApprovals: 0, mode: f.mode, model: f.model, effort: f.effort, backgroundTasks: f.tasks } : null,
      external: f.external ?? null,
      extra: extra ? JSON.parse(extra) : undefined,
      updatedAt: Date.now(),
    };
  }
  async create(o: CreateOpts): Promise<string> {
    this.created.push(o);
    if (this.gate) await this.gate;
    const key = `${o.agent}:child${this.created.length}`;
    this.add(key, { agent: o.agent, acpAgent: o.acpAgent, cwd: o.cwd, title: o.title ?? '', model: o.model, mode: o.mode, live: 'working', items: [{ kind: 'user', id: `${key}-u1`, seq: 0, ts: Date.now(), text: o.prompt ?? '' }] });
    if (o.extra) setSessionExtra(db, key, o.extra);
    o.onRegistered?.(key);
    await this.afterRegistration?.();
    return key;
  }
  async timeline(key: string) {
    return { parser: { items: this.all.get(key)?.items ?? [] }, readMore: async () => {} };
  }
  async deliverOrQueue(key: string, text: string, o: { lead?: boolean; news?: boolean } = {}) {
    await budget.beforeSend!(key, deps);
    this.delivered.push({ key, text, ...(o.lead ? { lead: true } : {}), ...(o.news ? { news: true } : {}) });
  }
  /** Whether each queued message was put in a held queue. */
  queuedHeld: boolean[] = [];
  enqueue(key: string, text: string, _images: unknown[] = [], _files: unknown[] = [], hold = false) {
    this.queued.push({ key, text });
    this.queuedHeld.push(hold);
  }
  /** Sessions whose last turn their plan's usage limit stopped. */
  limited = new Set<string>();
  stoppedAtLimit(key: string) {
    return this.limited.has(key);
  }
  /** How each session a usage limit stopped carries on, once the move is settled (null: it stays stopped). */
  afters = new Map<string, Promise<LimitAfter | null>>();
  afterLimit(key: string) {
    return this.afters.get(key);
  }
  /** A session moved to a tier's model (its own step up). */
  moved: { key: string; tier: string; pick: { model?: string; effort?: string }; why: { event: string; why?: string } }[] = [];
  async moveToTier(key: string, tier: string, pick: { model?: string; effort?: string }, why: { event: string; why?: string }) {
    this.moved.push({ key, tier, pick, why });
    const f = this.all.get(key);
    if (f && pick.model) f.model = pick.model;
  }
  /** The account picked for each session (an added one's id, or "own"); none: Automatic. */
  picked = new Map<string, string>();
  pickedAccount(key: string) {
    return this.picked.get(key);
  }
  /** The session each run of a jobs token is in (a run's id to its session's key). */
  runs = new Map<string, string>();
  liveByRun(runId: string) {
    const key = this.runs.get(runId);
    if (!key) return null;
    return { key, agent: this.all.get(key)?.agent ?? ('claude' as Agent), cwd: tmp };
  }
}

const sessions = new Sessions();
const deps = { app: {}, db, sessions, broadcast: () => {}, toSubscribers: () => {}, publicBase: () => 'https://naget.test' } as unknown as Deps;
const ctxOf = (key: string): RunCtx => {
  const f = sessions.all.get(key)!;
  return { runId: 'r1', key, agent: f.agent, acpAgent: f.acpAgent, cwd: f.cwd, deps };
};
const tool = (key: string, name: string): RunTool => {
  const t = children.tools!(ctxOf(key)).find((x) => x.name === name);
  if (!t) throw new Error(`no ${name} for ${key}`);
  return t;
};
const call = async (key: string, name: string, args: Record<string, unknown>) => {
  const r = await tool(key, name).run(args, ctxOf(key));
  return typeof r === 'string' ? r : r.text;
};

let seq = 0;
const user = (text: string): TimelineItem => ({ kind: 'user', id: `u${++seq}`, seq, ts: Date.now(), text });
const said = (text: string): TimelineItem => ({ kind: 'assistant', id: `a${++seq}`, seq, text });
const step = (title: string): TimelineItem => ({ kind: 'tool', id: `t${++seq}`, seq, tool: { name: 'Bash', category: 'command', title, status: 'ok' } });
const end = (status = 'completed'): TimelineItem => ({ kind: 'turn', id: `e${++seq}`, seq, status });

// ---- starting a child -----------------------------------------------------------------------------

sessions.add('claude:p', { agent: 'claude', live: 'working', mode: 'acceptEdits', title: 'Parent', items: [user('Build the report'), step('ls')] });
noteAsked(db, 'claude:p', 'Use Custom with Qwen3 Coder or llama3 for the bulk work, and Codex or Claude where it helps.');

test('a model of Custom’s is found by its id or a name only it has', () => {
  assert.equal(findModel(MODELS, 'openrouter/qwen/qwen3-coder')?.label, 'Qwen3 Coder');
  assert.equal(findModel(MODELS, 'qwen3-coder')?.id, 'openrouter/qwen/qwen3-coder');
  assert.equal(findModel(MODELS, 'Qwen3 Coder')?.id, 'openrouter/qwen/qwen3-coder');
  assert.equal(findModel(MODELS, 'gpt-9'), undefined);
});

test('modes: the parent’s, never freer (plan < ask < edits < auto < full)', () => {
  assert.equal(childMode({ family: 'claude', mode: 'acceptEdits' }, 'custom'), 'edits');
  assert.equal(childMode({ family: 'claude', mode: 'acceptEdits' }, 'codex'), 'read-only');
  assert.equal(childMode({ family: 'custom', mode: 'auto' }, 'claude'), 'auto');
  assert.equal(childMode({ family: 'custom', mode: 'auto' }, 'codex'), 'auto');
  // Full access is equally free across Custom, Claude Code and Codex.
  assert.equal(childMode({ family: 'custom', mode: 'full' }, 'claude'), 'bypassPermissions');
  assert.equal(childMode({ family: 'claude', mode: 'bypassPermissions' }, 'custom'), 'full');
  assert.equal(childMode({ family: 'codex', mode: 'full' }, 'codex'), 'full');
  assert.equal(childMode({ family: 'claude', mode: 'plan' }, 'codex'), 'plan');
  assert.equal(childMode({ family: 'codex', mode: 'auto-review' }, 'codex'), 'auto-review');
  // A mode not known, or another ACP agent's: ask; and that agent keeps its own default.
  assert.equal(childMode({ family: null, mode: 'yolo' }, 'claude'), 'default');
  assert.equal(childMode({ family: 'claude', mode: 'default' }, null), undefined);
});

test('start_child_session: Custom with a named model, the parent’s folder, a mode no freer, a card in the parent’s turn', async () => {
  const out = await call('claude:p', 'start_child_session', { brief: 'Count the words in every chapter and report a table.', agent: 'custom', model: 'qwen3-coder', title: 'Count words', sidebar_role: 'task' });
  const o = sessions.created.at(-1)!;
  assert.equal(o.agent, 'acp');
  assert.equal(o.acpAgent, 'console');
  assert.equal(o.model, 'openrouter/qwen/qwen3-coder');
  assert.equal(o.mode, 'edits');
  assert.equal(o.cwd, tmp);
  // A subagent, not a person's own session: Antigravity CLI may run it, and the app still starts nothing of its own on it.
  assert.equal(o.subagent, true);
  assert.equal(o.person, undefined);
  assert.equal(o.remember, false);
  assert.equal(o.prompt, 'Count the words in every chapter and report a table.');
  assert.deepEqual(o.extra, { parent: 'claude:p', sidebarRole: 'task' });
  const key = /Started Hydor subagent (\S+):/.exec(out)?.[1];
  assert.equal(key, 'acp:child1');
  assert.equal(parentOf(db, key!), 'claude:p');
  assert.deepEqual(childKeys(db, 'claude:p'), [key]);
  const [note] = notesOf(db, 'claude:p', 'child');
  assert.equal(note.anchor, sessions.all.get('claude:p')!.items[0].id);
  const d = note.data as ChildNote;
  assert.equal(d.child, key);
  assert.equal(d.label, 'Custom · Qwen3 Coder');
  assert.equal(d.title, 'Count words');
  assert.match(out, /its reply comes to you as a message, between two of your steps while you work/);
});

test('start_child_session: Claude Code and another folder; errors that say what to do', async () => {
  const sub = path.join(tmp, 'book');
  fs.mkdirSync(sub, { recursive: true });
  await call('claude:p', 'start_child_session', { brief: 'Proofread chapter 2.', agent: 'claude', model: 'sonnet', cwd: 'book' });
  const o = sessions.created.at(-1)!;
  assert.deepEqual([o.agent, o.model, o.mode, o.cwd], ['claude', 'sonnet', 'acceptEdits', sub]);
  await assert.rejects(call('claude:p', 'start_child_session', { brief: 'x', agent: 'custom' }), /Name the model for Custom\. Its models: openrouter\/qwen\/qwen3-coder \(Qwen3 Coder\)/);
  await assert.rejects(call('claude:p', 'start_child_session', { brief: 'x', agent: 'custom', model: 'gpt-9' }), /Custom has no model "gpt-9"/);
  await assert.rejects(call('claude:p', 'start_child_session', { brief: 'x', agent: 'robot' }), /There is no agent "robot"\. Pick custom \(with a model\), claude, codex/);
  await assert.rejects(call('claude:p', 'start_child_session', { brief: '  ' }), /brief is empty/);
  await assert.rejects(call('claude:p', 'start_child_session', { brief: 'x', cwd: 'nowhere' }), /There is no folder/);
});

test('one level only: a child gets no child tools, and cannot start one', async () => {
  const kid = 'acp:child1';
  assert.deepEqual(children.tools!(ctxOf(kid)), []);
  const start = children.tools!(ctxOf('claude:p')).find((t) => t.name === 'start_child_session')!;
  await assert.rejects(start.run({ brief: 'x', agent: 'custom', model: 'llama3' }, ctxOf(kid)), /cannot start Hydor subagents of its own/);
  assert.deepEqual(children.spawn!({ agent: 'acp', acpAgent: 'console', cwd: tmp, runId: 'r', resume: false, extra: { parent: 'claude:p' } }, deps), { instructions: [CHILD_INSTRUCTIONS] });
});

test('subagents are Hydor’s alone: each program’s own is switched off in every session, a subagent’s too', () => {
  const given = (agent: Agent, acpAgent?: string, extra: Record<string, unknown> = {}) => children.spawn!({ agent, acpAgent, cwd: tmp, runId: 'r', resume: false, extra }, deps) as SpawnAdditions;
  for (const extra of [{}, { parent: 'claude:p' }, { confidential: true }]) {
    // Claude Code: its Agent tool (and Task, its old name), its workflows and its cloud agents.
    const claude = given('claude', undefined, extra);
    assert.deepEqual(claude.disallowedTools, ['Agent', 'Task', 'Workflow', 'RemoteTrigger']);
    assert.deepEqual(claude.env, { CLAUDE_CODE_DISABLE_WORKFLOWS: '1' });
    assert.ok(!claude.instructions!.includes(OWN_SUBAGENTS_NOTE));
    // Codex: spawn_agent and its kin. Its flags alone leave them to the models that bring them (seen with 0.172).
    assert.deepEqual(given('codex', undefined, extra).codexConfig, { agents: { enabled: false }, features: { multi_agent: false, multi_agent_v2: false } });
    // A program with no known switch is told; Custom has no subagents of its own.
    assert.ok(given('acp', 'gemini', extra).instructions!.includes(OWN_SUBAGENTS_NOTE));
    assert.ok(!given('acp', 'console', extra).instructions!.includes(OWN_SUBAGENTS_NOTE));
  }
  // A Codex before 0.145 refuses a thread given [agents] enabled: it gets the flags alone, and whatever else is in the table.
  const codex = given('codex').codexConfig!;
  const agent = (v: string) => `web_agent/${v} (Ubuntu 24.4.0; x86_64) unknown (web_agent; 0)`;
  for (const v of ['0.145.0', '0.161.0', '0.172.0', '0.171.0-alpha.13.2', '0.1000.0', '1.0.0', '0.0.0']) assert.deepEqual(codexSettings(agent(v), codex), codex, v);
  assert.deepEqual(codexSettings('/usr/bin/codex:321244472:1796067178649', codex), codex, 'a version that is not told is taken for a new one');
  for (const v of ['0.144.6', '0.142.5', '0.99.0']) assert.deepEqual(codexSettings(agent(v), codex), { features: { multi_agent: false, multi_agent_v2: false } }, v);
  assert.deepEqual(codexSettings(agent('0.144.6'), { agents: { enabled: false, max_threads: 2 }, web_search: 'disabled' }), { agents: { max_threads: 2 }, web_search: 'disabled' });
  assert.deepEqual(codexSettings(agent('0.144.6'), { web_search: 'disabled' }), { web_search: 'disabled' });
  assert.deepEqual(codexSettings(agent('0.172.0')), {});
  assert.deepEqual(codex, given('codex').codexConfig, 'what a capability gave is not changed');
  // Two capabilities that both set Codex's features keep both (memory's memories, the subagents' multi_agent).
  const shared = { features: { memories: false } };
  const merged = mergeTables(mergeTables({}, shared), { features: { multi_agent: false }, web_search: 'disabled' });
  assert.deepEqual(merged, { features: { memories: false, multi_agent: false }, web_search: 'disabled' });
  assert.deepEqual(shared, { features: { memories: false } }, 'the table a capability gave is not changed');
});

test('at most N working at once (busy children and ones still starting count)', async () => {
  kvSet(db, 'children.maxRunning', '2');
  // Two children of claude:p are working already.
  await assert.rejects(call('claude:p', 'start_child_session', { brief: 'third', agent: 'custom', model: 'llama3' }), /2 of your Hydor subagents are working already, the most at once/);
  sessions.all.get('acp:child1')!.live = 'idle';
  // A burst: the first is still being created when the second comes.
  let open!: () => void;
  sessions.gate = new Promise((r) => (open = r));
  const first = call('claude:p', 'start_child_session', { brief: 'fourth', agent: 'custom', model: 'llama3' });
  await assert.rejects(call('claude:p', 'start_child_session', { brief: 'fifth', agent: 'custom', model: 'llama3' }), /working already/);
  open();
  sessions.gate = null;
  await first;
  kvSet(db, 'children.maxRunning', '4');
});

test('a child visible before create returns occupies just one slot', async () => {
  const k = 'codex:overlap';
  sessions.add(k, { agent: 'codex', live: 'working' });
  const start = (sidebar_role: 'task' | 'internal' = 'internal') => call(k, 'start_child_session', { brief: 'Check the output.', sidebar_role });
  kvSet(db, 'children.maxRunning', '2');
  sessions.afterRegistration = async () => {
    sessions.afterRegistration = undefined;
    await start();
    await assert.rejects(start(), /2 of your Hydor subagents are working already/);
  };
  try {
    await start('task');
    const keys = childKeys(db, k);
    assert.equal(keys.length, 2);
    assert.deepEqual(keys.map(key => sessionExtra(db, key).sidebarRole).sort(), ['internal', 'task']);
    assert(keys.every(key => sessionExtra(db, key).parent === k));
  } finally {
    sessions.afterRegistration = undefined;
    kvSet(db, 'children.maxRunning', '4');
  }
});

test('a child gets a share of the parent’s cap; none when the cap is spent', async () => {
  sessions.add('codex:q', { agent: 'codex', live: 'working', mode: 'full', items: [user('Plan the trip')] });
  noteAsked(db, 'codex:q', 'Use llama3 from Custom for the bulk searches.');
  setSessionExtra(db, 'codex:q', { capUsd: 5 });
  db.prepare("insert into sessions (key, agent, id, path, model, tokens_in, tokens_out) values ('codex:q', 'codex', 'q', '/tmp/q', 'test-model', 100000, 0)").run();
  await call('codex:q', 'start_child_session', { brief: 'Find trains.', agent: 'custom', model: 'llama3' });
  const o = sessions.created.at(-1)!;
  // Spent $1 of $5: (5 - 1) / (4 + 1).
  assert.deepEqual(o.extra, { parent: 'codex:q', sidebarRole: 'internal', capUsd: 0.8 });
  assert.equal(o.mode, 'full');
  db.prepare("update sessions set tokens_in = 600000 where key = 'codex:q'").run();
  await assert.rejects(call('codex:q', 'start_child_session', { brief: 'more', agent: 'custom', model: 'llama3' }), /spending cap is reached \(\$6\.00 of \$5\.00\)/);
});

// ---- a session `hydor run` starts from an agent's session: the lead's Hydor subagent (commandSubagent) ----------

sessions.add('codex:run', { agent: 'codex', live: 'working', mode: 'full', title: 'Deploy', items: [user('Deploy the site')] });
sessions.runs.set('run-lead', 'codex:run');
sessions.runs.set('run-ghost', 'codex:ghost');
sessions.add('claude:conf', { agent: 'claude', live: 'working', mode: 'acceptEdits', title: 'Private', items: [user('Keep it private')] });
setSessionExtra(db, 'claude:conf', { confidential: true });
sessions.runs.set('run-conf', 'claude:conf');

test('commandSubagent: a run of a live session makes the new one its lead’s Hydor subagent, keeping what it was given', () => {
  const o: CreateOpts = { agent: 'acp', acpAgent: 'console', cwd: tmp, prompt: 'hydor run deploy', extra: { memory: false }, remember: true, subagent: false } as CreateOpts;
  assert.equal(commandSubagent(deps, jobsToken('run-lead'), o), 'codex:run');
  assert.equal(o.extra!.parent, 'codex:run');
  assert.equal(o.extra!.command, true);
  assert.equal(o.extra!.memory, false, 'the extra fields given beforehand are kept');
  assert.equal('capUsd' in o.extra!, false, 'the lead has no cap, so none is given');
  assert.equal(o.remember, false);
  assert.equal(o.subagent, true);
});

test('commandSubagent: a lead’s cap is shared out (a share of what is left, or the own cap when lower)', () => {
  // A lead with no cap: a share of nothing; a cap the command gave is kept.
  const given: CreateOpts = { agent: 'acp', acpAgent: 'console', cwd: tmp, prompt: 'x', extra: { capUsd: 2 } } as CreateOpts;
  commandSubagent(deps, jobsToken('run-lead'), given);
  assert.equal(given.extra!.capUsd, 2);
  // A lead with a $5 cap and nothing spent yet: its share is $5 over (4 + 1) slots.
  kvSet(db, 'children.maxRunning', '4');
  sessions.add('codex:capped', { agent: 'codex', live: 'working', mode: 'full', items: [user('Plan')] });
  sessions.runs.set('run-capped', 'codex:capped');
  setSessionExtra(db, 'codex:capped', { capUsd: 5 });
  const share = (own?: number) => {
    const o = { agent: 'acp', acpAgent: 'console', cwd: tmp, prompt: 'x', extra: own === undefined ? {} : { capUsd: own } } as unknown as CreateOpts;
    commandSubagent(deps, jobsToken('run-capped'), o);
    return o.extra!.capUsd;
  };
  assert.equal(share(), 1);
  assert.equal(share(0.5), 0.5, 'a lower own cap is kept');
  assert.equal(share(3), 1, 'a higher own cap comes back lowered to the share');
  // A lead whose cap is used up: $6 spent of $5, so nothing is left for a subagent, and nothing is changed.
  sessions.add('codex:spent', { agent: 'codex', live: 'working', mode: 'full', items: [user('Plan more')] });
  sessions.runs.set('run-spent', 'codex:spent');
  setSessionExtra(db, 'codex:spent', { capUsd: 5 });
  db.prepare("insert into sessions (key, agent, id, path, model, tokens_in, tokens_out) values ('codex:spent', 'codex', 'spent', '/tmp/spent', 'test-model', 600000, 0)").run();
  const o: CreateOpts = { agent: 'acp', acpAgent: 'console', cwd: tmp, prompt: 'x', extra: {} } as CreateOpts;
  const before = structuredClone(o);
  assert.throws(() => commandSubagent(deps, jobsToken('run-spent'), o), /spending cap is reached/);
  assert.deepEqual(o, before);
});

test('commandSubagent: null, and the options left as they were, for a token that is not a run here, a lead not here, or a confidential one', () => {
  const o = (): CreateOpts => ({ agent: 'acp', acpAgent: 'console', cwd: tmp, prompt: 'x', extra: { memory: false }, remember: true }) as CreateOpts;
  const untouched = (token: unknown, why: string) => {
    const x = o();
    const before = structuredClone(x);
    assert.equal(commandSubagent(deps, token, x), null, why);
    assert.deepEqual(x, before, `${why}: the options are left alone`);
  };
  untouched(undefined, 'no token');
  untouched(42, 'a token that is not a string');
  untouched('abc.def', 'a forged token');
  untouched(jobsToken('run-unknown'), 'a valid token whose run is not live here');
  untouched(jobsToken('run-ghost'), 'a lead with no summary');
  untouched(jobsToken('run-conf'), 'a confidential lead');
});

test('reportTurn: a command child’s first reply stays with the command; its later replies go to the lead as any child’s', async () => {
  const k = 'acp:cmd1';
  const first = user('Deploy the site');
  sessions.add(k, { agent: 'acp', acpAgent: 'console', live: 'idle', title: 'Deploy', items: [first, said('Deployed to staging.'), end()] });
  setSessionExtra(db, k, { parent: 'claude:p', command: true });
  const delivered = sessions.delivered.length;
  const queued = sessions.queued.length;
  await reportTurn(deps, { key: k, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.delivered.length, delivered, 'nothing is delivered to the lead');
  assert.equal(sessions.queued.length, queued, 'nothing is queued for the lead');
  assert.equal(sessionExtra(db, k).reported, first.id);
  // A second turn, after the command: its reply goes to the lead.
  const f = sessions.all.get(k)!;
  const later = user('Now the logs');
  f.items.push(later, said('The logs are clean.'), end());
  await reportTurn(deps, { key: k, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.delivered.length, delivered + 1);
  const m = sessions.delivered.at(-1)!;
  assert.equal(m.key, 'claude:p');
  assert.equal(m.text, '[Reply from the Hydor subagent "Deploy" (acp:cmd1, Custom)]\n\nThe logs are clean.');
  assert.equal(sessionExtra(db, k).reported, later.id, 'the later turn is the one reported');
});

// ---- another program than the session's own: only when the person asks for it by name ------------------

sessions.add('claude:same', { agent: 'claude', live: 'working', mode: 'acceptEdits', title: 'Same', items: [user('Write the docs')] });
sessions.add('codex:same', { agent: 'codex', live: 'working', mode: 'full', title: 'Same Codex', items: [user('Plan the tests')] });

test('a Hydor subagent on another program than the session’s own is refused unless the person asked for it: nothing is started', async () => {
  const before = sessions.created.length;
  await assert.rejects(
    call('claude:same', 'start_child_session', { brief: 'Write the tests.', agent: 'codex' }),
    /runs on Claude Code, the program the user picked for it[\s\S]*Codex works only when the user asks for it by name/,
  );
  assert.equal(sessions.created.length, before, 'nothing created');
});

test('a subagent runs as the account picked for its lead when it runs on the lead\'s program, and on Automatic when the lead is', async () => {
  sessions.add('claude:acct', { agent: 'claude', live: 'working', mode: 'acceptEdits', title: 'Accounts', items: [user('Write the docs')] });
  sessions.add('codex:acct', { agent: 'codex', live: 'working', mode: 'full', title: 'Accounts Codex', items: [user('Plan the tests')] });
  const run = async (lead: string, args: Record<string, unknown>) => {
    await call(lead, 'start_child_session', { brief: 'Write the unit tests.', ...args });
    const o = sessions.created.at(-1)!;
    // Done at once, so that the number of subagents at work stays low.
    const f = sessions.all.get(`${o.agent}:child${sessions.created.length}`);
    if (f) f.live = undefined;
    return o;
  };
  try {
    // Automatic: no account is passed, so the child picks the one with the most usage left, as a session of its own.
    assert.equal((await run('claude:acct', { tier: 'standard' })).account, undefined, 'the lead is on Automatic');
    // An added account picked for the lead, and "own" for the program's own sign-in.
    sessions.picked.set('claude:acct', 'acct-work');
    const child = await run('claude:acct', { tier: 'standard' });
    assert.equal(child.agent, 'claude');
    assert.equal(child.account, 'acct-work');
    sessions.picked.set('claude:acct', 'own');
    assert.equal((await run('claude:acct', { tier: 'standard' })).account, 'own');
    // The same for a Codex lead and a Codex child.
    sessions.picked.set('codex:acct', 'acct-codex');
    const codexChild = await run('codex:acct', { agent: 'codex', brief: 'Count the tests.' });
    assert.equal(codexChild.agent, 'codex');
    assert.equal(codexChild.account, 'acct-codex');
    // Another program than the lead's: its account is of no use there, so none is passed (the person named Codex).
    noteAsked(db, 'claude:acct', 'let Codex write the tests');
    const other = await run('claude:acct', { agent: 'codex' });
    assert.equal(other.agent, 'codex');
    assert.equal(other.account, undefined, 'a Codex child of a Claude Code lead has no account of the lead\'s');
    // And one of Custom's models (an ACP agent) takes no account at all.
    noteAsked(db, 'codex:acct', 'try qwen for this');
    const custom = await run('codex:acct', { model: 'qwen3-coder' });
    assert.equal(custom.agent, 'acp');
    assert.equal(custom.account, undefined);
  } finally {
    sessions.picked.clear();
  }
});

test('a Claude Code session’s subagent with a tier and no program runs on Claude Code', async () => {
  await call('claude:same', 'start_child_session', { brief: 'Write the unit tests.', tier: 'standard' });
  const o = sessions.created.at(-1)!;
  assert.equal(o.agent, 'claude');
  assert.equal(o.model, 'sonnet');
});

test('once the person names Codex in the session, a Claude Code session’s subagent may run on Codex', async () => {
  noteAsked(db, 'claude:same', 'let Codex write the tests');
  await call('claude:same', 'start_child_session', { brief: 'Write the tests for the parser.', agent: 'codex' });
  assert.equal(sessions.created.at(-1)!.agent, 'codex');
});

test('a Codex session’s subagent asked for one of Custom’s models is refused until the person names it, then runs on Custom', async () => {
  const before = sessions.created.length;
  await assert.rejects(
    call('codex:same', 'start_child_session', { brief: 'Count the tests.', model: 'qwen3-coder' }),
    /runs on Codex, the program the user picked for it/,
  );
  assert.equal(sessions.created.length, before, 'nothing created');
  noteAsked(db, 'codex:same', 'try qwen for this');
  await call('codex:same', 'start_child_session', { brief: 'Count the tests.', model: 'qwen3-coder' });
  const o = sessions.created.at(-1)!;
  assert.equal(o.agent, 'acp');
  assert.equal(o.acpAgent, 'console');
  assert.equal(o.model, 'openrouter/qwen/qwen3-coder');
});

test('what a message names: a program, one of Custom’s models or an agent, as a word of its own; a path, a picture model or a common word names none', () => {
  const yes: [string, string][] = [
    ['let Codex write the tests', 'codex'],
    ['Codexでテストを書いて', 'codex'],
    ['compare with gpt-5', 'codex'],
    ['ask Claude to review', 'claude'],
    ['use a Custom model', 'custom'],
    ['run the searches with custom subagents', 'custom'],
    ['Custom subagents for the tests', 'custom'],
    ['Use Claude Code for the hard part, and Custom for the rest.', 'custom'],
    ['run codex subagents for the tests', 'codex'],
    ['two Codexes and one Claude', 'codex'],
    ['use custom models', 'custom'],
    ['qwen3', 'custom:openrouter/qwen/qwen3-coder'],
    ['use llama', 'custom:ollama/llama3'],
  ];
  const no: [string, string][] = [
    ['make it with GPT Image 2', 'codex'],
    ['update CLAUDE.md', 'claude'],
    ['see ~/.codex/config.toml', 'codex'],
    ['write a custom parser', 'custom'],
    ['Custom work is fine here.', 'custom'],
    ['Done. Custom builds next.', 'custom'],
    ['Write A Custom Parser', 'custom'],
    ['pay the Customs fee', 'custom'],
    ['update CLAUDES.md', 'claude'],
    ['a helper', 'custom:endpoint/lab/helper'],
  ];
  for (const [text, id] of yes) assert.ok(namedIn(db, text).includes(id), `“${text}” names ${id}`);
  for (const [text, id] of no) assert.ok(!namedIn(db, text).includes(id), `“${text}” does not name ${id}`);
  assert.deepEqual(namedIn(db, 'Continue where you left off.'), []);
});

test('the start_child_session tool says that a Claude Code session’s subagents run on Claude Code, another program only when asked for by name', () => {
  const t = tool('claude:same', 'start_child_session');
  assert.match(t.description, /It runs on Claude Code, the program the user picked for this session/);
  assert.match(t.description, /only when the user asks for it by name in this conversation/);
  assert.match(t.description, /set agent .* on every subagent they meant it for, a swarm's or campaign's members included/);
});

test('a step up keeps the program its first try ran on, without asking again', async () => {
  const k = 'claude:stepup';
  sessions.add(k, { agent: 'claude', live: 'working', mode: 'acceptEdits', title: 'Step up', items: [user('Ship the release')] });
  noteAsked(db, k, 'let Codex write the tests');
  await call(k, 'start_child_session', { brief: 'Write the release notes.', agent: 'codex', tier: 'quick' });
  const a = newest();
  assert.equal(sessions.created.at(-1)!.agent, 'codex');
  // The person's ask is gone: the step up is not a new ask.
  db.prepare('delete from kv where k = ?').run('asked:claude:stepup');
  finish(a, 'Notes: things changed.');
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  const out = await call(k, 'step_up_child', { key: a, why: 'too thin: name each change' });
  assert.match(out, /It runs again on Standard/);
  assert.equal(sessions.created.at(-1)!.agent, 'codex');
});

// ---- replies flow back --------------------------------------------------------------------------------

const kid = 'acp:child1';

test('a child’s turn ends: its reply goes to the parent, once', async () => {
  const f = sessions.all.get(kid)!;
  f.live = 'idle';
  f.items.push(step('wc -w ch*.md'), said('Looking.'), step('cat ch1.md'), said('| Chapter | Words |\n| 1 | 1200 |'), end());
  await reportTurn(deps, { key: kid, startedAt: Date.now() - 1000, external: false });
  const m = sessions.delivered.at(-1)!;
  assert.equal(m.key, 'claude:p');
  assert.equal(m.text, `[Reply from the Hydor subagent "Count words" (${kid}, Custom · Qwen3 Coder)]\n\n| Chapter | Words |\n| 1 | 1200 |`);
  const n = sessions.delivered.length;
  await reportTurn(deps, { key: kid, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.delivered.length, n);
  // Not a child, or run outside the app: nothing to report.
  await reportTurn(deps, { key: 'claude:p', startedAt: 0, external: false });
  assert.equal(sessions.delivered.length, n);
});

test('a turn that ended while the app was down is reported once it starts, and only once', async () => {
  const f = sessions.all.get(kid)!;
  f.items.push(user('Message from the session that started you:\n\nCount the appendix too.'), said('The appendix has 300 words.'), end());
  const n = sessions.delivered.length;
  await catchUp(deps);
  assert.equal(sessions.delivered.length, n + 1);
  assert.match(sessions.delivered.at(-1)!.text, /The appendix has 300 words\.$/);
  // Kept with the child: not again, by a turn's end or another start.
  await catchUp(deps);
  await reportTurn(deps, { key: kid, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.delivered.length, n + 1);
});

test('a long reply comes back as a summary, with the way to read it whole', async () => {
  const f = sessions.all.get(kid)!;
  f.items.push(user('Message from the session that started you:\n\nNow the appendix.'), said(`Appendix:\n${'word '.repeat(LONG_REPLY / 4)}`), end());
  await reportTurn(deps, { key: kid, startedAt: Date.now() - 1000, external: false });
  const m = sessions.delivered.at(-1)!.text;
  assert.match(m, /Its reply is long \([\d,]+ characters\), so here is a summary\. child_sessions with key "acp:child1" gives the whole of it; the user can open it at https:\/\/naget\.test\/s\/acp%3Achild1\./);
  assert.match(m, /SUMMARY: three files changed, tests pass\.$/);
  assert.match(asked.at(-1)!, /^Appendix:/);
});

test('stopped, failed, or no reply: the parent hears how it ended', () => {
  const base = { key: 'acp:x', title: 'T', label: 'Custom · M', link: 'L' };
  const t = (o: Partial<{ reply: string; status: string }>) => ({ items: [], files: [], commands: [], last: end(), reply: '', ...o });
  assert.equal(resultMessage({ ...base, turn: t({ status: 'interrupted', reply: 'half' }), stopped: 'its spending cap was reached' }), '[The Hydor subagent "T" (acp:x, Custom · M) was stopped before it finished: its spending cap was reached. What it wrote is below.]\n\nhalf');
  assert.equal(resultMessage({ ...base, turn: t({ status: 'failed' }), error: 'model not found' }), '[The Hydor subagent "T" (acp:x, Custom · M) stopped with an error: model not found]\n(It wrote no reply. child_sessions shows how it stands; the user can open it at L.)');
});

test('a usage limit stopped it and it carries on: the parent hears how, not an error', () => {
  const base = { key: 'acp:x', title: 'T', label: 'Custom · M', link: 'L' };
  const t = (o: Partial<{ reply: string; status: string }>) => ({ items: [], files: [], commands: [], last: end(), reply: '', ...o });
  const hit = { ...base, turn: t({ status: 'failed', reply: 'You’ve hit your limit' }), error: 'You’ve hit your limit · resets 9am (UTC)' };
  const head = '[The Hydor subagent "T" (acp:x, Custom · M) reached a usage limit and carries on';
  const tail = '\n(Its reply comes when it finishes, so there is no need to start its work again. child_sessions shows how it stands; the user can open it at L.)';
  const now = Date.UTC(2026, 10, 17, 3, 0);
  assert.equal(resultMessage({ ...hit, after: { goes: 'account', to: 'Work 2' } }), `${head} with Work 2, an account with usage left.]${tail}`);
  assert.equal(resultMessage({ ...hit, after: { goes: 'credit' } }), `${head} with API credit, as every account is at its limit.]${tail}`);
  assert.equal(resultMessage({ ...hit, after: { goes: 'resume', at: Date.UTC(2026, 10, 17, 9, 1) } }, now), `${head} by itself when the limit lifts, at 09:01 UTC on 17 November (in about 6 hours).]${tail}`);
  assert.equal(resultMessage({ ...hit, after: { goes: 'on' } }), `${head}.]${tail}`);
  // Read back in the parent's conversation: how it carries on, and nothing it wrote (its reply comes in a message of its own).
  const who = { title: 'T', key: 'acp:x', label: 'Custom · M' };
  assert.deepEqual(childReplyOf(resultMessage({ ...hit, after: { goes: 'account', to: 'Work (personal)' } })), { ...who, ended: 'continues', why: 'with Work (personal), an account with usage left', text: '' });
  assert.deepEqual(childReplyOf(resultMessage({ ...hit, after: { goes: 'on' } })), { ...who, ended: 'continues', text: '' });
  // When the limit lifts: the time in UTC, and how long from now in minutes, hours or days.
  assert.equal(liftsAt(now + 25 * 60_000, now), 'at 03:25 UTC on 17 November (in about 25 minutes)');
  assert.equal(liftsAt(now + 60 * 60_000, now), 'at 04:00 UTC on 17 November (in about 1 hour)');
  assert.equal(liftsAt(now + 3 * 86_400_000, now), 'at 03:00 UTC on 20 November (in about 3 days)');
});

test('the parent’s conversation reads each kind of reply back as it was sent', () => {
  const base = { key: 'claude:x-1', title: 'Find "the" papers (2018)', label: 'Claude Code · claude-opus-5-5', link: 'https://naget.test/s/claude%3Ax-1' };
  const t = (o: Partial<{ reply: string; status: string }>) => ({ items: [], files: [], commands: [], last: end(), reply: '', ...o });
  const who = { title: base.title, key: base.key, label: base.label };
  assert.deepEqual(childReplyOf(resultMessage({ ...base, turn: t({ reply: '# Found\n\nTwelve papers.' }) })), { ...who, ended: 'replied', text: '# Found\n\nTwelve papers.' });
  assert.deepEqual(childReplyOf(resultMessage({ ...base, turn: t({ reply: 'x'.repeat(5000) }), summary: 'Twelve papers, two disputed.\n\nOne gap.' })), { ...who, ended: 'replied', summaryOf: 5000, text: 'Twelve papers, two disputed.\n\nOne gap.' });
  assert.deepEqual(childReplyOf(resultMessage({ ...base, turn: t({ status: 'interrupted', reply: 'half' }), stopped: 'its spending cap was reached' })), { ...who, ended: 'stopped', why: 'its spending cap was reached', text: 'half' });
  assert.deepEqual(childReplyOf(resultMessage({ ...base, turn: t({ status: 'interrupted' }) })), { ...who, ended: 'stopped', text: '' });
  assert.deepEqual(childReplyOf(resultMessage({ ...base, turn: t({ status: 'failed' }), error: 'model not found [404]' })), { ...who, ended: 'failed', why: 'model not found [404]', text: '' });
  // Transcripts from before the rename ("child session") read back the same, and so do the new words.
  const old = (o: string) => childReplyOf(o)!;
  assert.deepEqual(old('[Reply from the child session "Find \"the\" papers (2018)" (claude:x-1, Claude Code · claude-opus-5-5)]\n\nTwelve papers.'), { title: 'Find "the" papers (2018)', key: 'claude:x-1', label: 'Claude Code · claude-opus-5-5', ended: 'replied', text: 'Twelve papers.' });
  assert.deepEqual(old('[The child session "T" (acp:x, Custom · M) was stopped before it finished: its spending cap was reached. What it wrote is below.]\n\nhalf'), { title: 'T', key: 'acp:x', label: 'Custom · M', ended: 'stopped', why: 'its spending cap was reached', text: 'half' });
  assert.deepEqual(old('[The child session "T" (acp:x, Custom · M) stopped with an error: model not found]'), { title: 'T', key: 'acp:x', label: 'Custom · M', ended: 'failed', why: 'model not found', text: '' });
  assert.deepEqual(childReplyOf('[Reply from the Hydor subagent "T" (acp:x, Custom · M)]\n\nDone.'), { title: 'T', key: 'acp:x', label: 'Custom · M', ended: 'replied', text: 'Done.' });
  // Anything else is a message like any other.
  assert.equal(childReplyOf('[Reply from me] hello'), null);
  assert.equal(childReplyOf('papers on latent sparse retrieval'), null);
});

test('a parent over its cap gets the reply in its queue instead', async () => {
  setSessionExtra(db, 'claude:p', { capUsd: 1 });
  db.prepare("insert into sessions (key, agent, id, path, model, tokens_in, tokens_out) values ('claude:p', 'claude', 'p', '/tmp/p', 'test-model', 200000, 0)").run();
  const f = sessions.all.get(kid)!;
  f.items.push(user('one more'), said('Done: 3 tables.'), end());
  const n = sessions.delivered.length;
  await reportTurn(deps, { key: kid, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.delivered.length, n);
  assert.match(sessions.queued.at(-1)!.text, /Done: 3 tables\.$/);
  setSessionExtra(db, 'claude:p', { capUsd: null });
});

// ---- steering ---------------------------------------------------------------------------------------

test('message_child: only one’s own children; queued while it works', async () => {
  await assert.rejects(call('claude:p', 'message_child', { key: 'codex:q', text: 'hi' }), /not one of your Hydor subagents/);
  sessions.all.get(kid)!.live = 'idle';
  assert.match(await call('claude:p', 'message_child', { key: kid, text: 'Add a total row.' }), /^Sent\./);
  assert.equal(sessions.delivered.at(-1)!.text, 'Message from the session that started you:\n\nAdd a total row.');
  assert.equal(sessions.delivered.at(-1)!.lead, true, 'from its lead');
  sessions.all.get(kid)!.live = 'working';
  assert.match(await call('claude:p', 'message_child', { key: kid, text: 'And a chart.' }), /^Queued:/);
});

test('child_sessions: each child’s state, and one’s whole latest reply', async () => {
  const list = await call('claude:p', 'child_sessions', {});
  assert.match(list, /- acp:child1 · "Count words" · Custom · openrouter\/qwen\/qwen3-coder · working · last active just now · spent \$0\.00/);
  assert.match(list, /latest reply: Done: 3 tables\./);
  assert.match(list, /- claude:child2 · "Proofread chapter 2\." · claude · sonnet · working/);
  assert.equal(await call('claude:p', 'child_sessions', { key: kid }), `Latest reply of ${kid}:\n\nDone: 3 tables.`);
  await assert.rejects(call('claude:p', 'child_sessions', { key: 'codex:q' }), /not one of your Hydor subagents/);
});

test('the setting: how many at once', async () => {
  const routes = new Map<string, (req: any) => Promise<any>>();
  children.routes!({ ...deps, app: { get: (p: string, h: any) => routes.set(`GET ${p}`, h), put: (p: string, h: any) => routes.set(`PUT ${p}`, h) } } as unknown as Deps);
  assert.deepEqual(await routes.get('GET /api/children/settings')!({}), { maxRunning: 4, swarmSize: 5 });
  assert.deepEqual(await routes.get('PUT /api/children/settings')!({ body: { maxRunning: 6 } }), { maxRunning: 6, swarmSize: 5 });
  await assert.rejects(routes.get('PUT /api/children/settings')!({ body: { maxRunning: 0 } }), (e: unknown) => e instanceof HttpError && e.status === 400);
});

// ---- named agents and tiers ---------------------------------------------------------------------------

const leadKey = (n: string) => {
  const key = `claude:lead-${n}`;
  sessions.add(key, { agent: 'claude', live: 'working', mode: 'acceptEdits', title: 'Lead', items: [user('Ship the release')] });
  return key;
};

test('a tier picks the child’s model for its program: Claude Code’s own names by default, Custom’s as set', async () => {
  const k = leadKey('t1');
  noteAsked(db, k, 'Sort these with the Custom model llama3.');
  const out = await call(k, 'start_child_session', { brief: 'List the commits since the last release.', tier: 'quick' });
  let o = sessions.created.at(-1)!;
  assert.equal(o.agent, 'claude');
  assert.equal(o.model, 'haiku');
  assert.match(out, /Quick/);
  const d = notesOf(db, k, 'child').at(-1)!.data as ChildNote;
  assert.equal(d.tier, 'quick');
  // A model named wins over the tier.
  await call(k, 'start_child_session', { brief: 'Same, on Opus.', tier: 'quick', model: 'opus' });
  assert.equal(sessions.created.at(-1)!.model, 'opus');
  // Custom: its tiers name its own models; a model that is gone is passed over (the named one is needed then).
  setTiers(db, { console: { quick: { model: 'ollama/llama3' } } });
  await call(k, 'start_child_session', { brief: 'Sort these lines.', agent: 'custom', tier: 'quick' });
  o = sessions.created.at(-1)!;
  assert.equal(o.acpAgent, 'console');
  assert.equal(o.model, 'ollama/llama3');
  setTiers(db, { console: { quick: { model: 'ollama/gone' } } });
  await assert.rejects(call(k, 'start_child_session', { brief: 'Sort these lines.', agent: 'custom', tier: 'quick' }), /Name the model for Custom/);
  setTiers(db, null);
});

test('an agent’s highest tier for helpers: asked for above it, or none asked, the child gets that tier', async () => {
  const boss = saveAssistant(db, { name: 'Release boss', instructions: 'Ship it.', helperMax: 'standard' });
  const k = leadKey('t2');
  setSessionExtra(db, k, { assistant: boss.id });
  await call(k, 'start_child_session', { brief: 'Plan the whole migration.', tier: 'best' });
  assert.equal(sessions.created.at(-1)!.model, 'sonnet');
  await call(k, 'start_child_session', { brief: 'Count the files.' });
  assert.equal(sessions.created.at(-1)!.model, 'sonnet');
  await call(k, 'start_child_session', { brief: 'Count the lines.', tier: 'quick' });
  assert.equal(sessions.created.at(-1)!.model, 'haiku');
  // The tool says so, and offers no tier above it.
  const t = tool(k, 'start_child_session');
  assert.match(t.description, /A Hydor subagent never thinks with a tier above standard\./);
  assert.match(t.description, /^Hand a self-contained part of the job to a Hydor subagent: a new session of its own that works on it in parallel\./);
  assert.match(t.description, /Internal support work \(including adversarial reviews\) stays out of the sidebar/);
  assert.deepEqual((t.inputSchema as any).properties.tier.enum, ['quick', 'standard']);
});

// ---- the team: a lead on Best or Max, helpers on cheaper tiers -----------------------------------------

/** A lead that thinks with a model of its own. */
const leadOn = (n: string, model: string | undefined, agent: Agent = 'claude') => {
  const key = `${agent}:team-${n}`;
  sessions.add(key, { agent, model, live: 'working', mode: agent === 'claude' ? 'acceptEdits' : 'auto', title: 'Lead', items: [user('Ship the release')] });
  return key;
};
/** What the team tells a session's main agent (undefined when it is not told), apart from what every session is told. */
const spawnOf = (o: { agent?: Agent; acpAgent?: string; key?: string; model?: string; extra?: Record<string, unknown> }) => {
  const a = children.spawn!({ agent: o.agent ?? 'claude', acpAgent: o.acpAgent, key: o.key, cwd: tmp, runId: 'r', resume: false, extra: o.extra ?? {}, model: o.model }, deps) as SpawnAdditions;
  const team = (a.instructions ?? []).filter((t) => t.startsWith('# Working with subagents'));
  return team.length ? { instructions: team } : undefined;
};

test('in a team a child asked for with no tier gets Standard; with the team off, its program’s own model', async () => {
  const k = leadOn('a', undefined);
  await call(k, 'start_child_session', { brief: 'Add the --json flag to the export command as specified.' });
  assert.equal(sessions.created.at(-1)!.model, 'sonnet');
  assert.equal((notesOf(db, k, 'child').at(-1)!.data as ChildNote).tier, 'standard');
  assert.match(tool(k, 'start_child_session').description, /With no tier a Hydor subagent gets standard\./);
  // A model named for it is used as named, with no tier.
  await call(k, 'start_child_session', { brief: 'Same, on Opus.', model: 'opus' });
  assert.equal(sessions.created.at(-1)!.model, 'opus');
  assert.equal((notesOf(db, k, 'child').at(-1)!.data as ChildNote).tier, undefined);
  setTeam(db, { on: false });
  await call(k, 'start_child_session', { brief: 'Add the --csv flag too.' });
  assert.equal(sessions.created.at(-1)!.model, undefined);
  assert.doesNotMatch(tool(k, 'start_child_session').description, /With no tier/);
  setTeam(db, { on: true });
  // A tier that says nothing for the child's program is no tier: Custom before its tiers are set runs its lead's model, with nothing to step up to.
  const custom = 'acp:team-custom';
  sessions.add(custom, { agent: 'acp', acpAgent: 'console', model: 'ollama/llama3', live: 'working', mode: 'edits', title: 'Custom lead', items: [user('Sort the files')] });
  await call(custom, 'start_child_session', { brief: 'Sort the lines of every file in data/.' });
  assert.equal(sessions.created.at(-1)!.model, 'ollama/llama3');
  assert.equal((notesOf(db, custom, 'child').at(-1)!.data as ChildNote).tier, undefined);
  assert.equal(sessionExtra(db, newest()).stepUp, undefined);
});

test('a helper never thinks with a tier above its lead’s own: Sonnet leads Standard at most, Max may hand out max', async () => {
  // A lead on Sonnet: best is not offered, and asked for it gives Standard.
  const low = leadOn('b', 'sonnet');
  assert.deepEqual((tool(low, 'start_child_session').inputSchema as any).properties.tier.enum, ['quick', 'standard']);
  await call(low, 'start_child_session', { brief: 'Design the whole thing.', tier: 'best' });
  assert.equal(sessions.created.at(-1)!.model, 'sonnet');
  // A lead on Opus (or its program's default, or a model the tiers do not know): up to Best.
  for (const model of [undefined, 'opus', 'claude-opus-5-5', 'mystery-9']) {
    const k = leadOn(`c-${model}`, model);
    assert.deepEqual((tool(k, 'start_child_session').inputSchema as any).properties.tier.enum, ['quick', 'standard', 'best'], String(model));
    await call(k, 'start_child_session', { brief: 'The hardest part.', tier: 'max' });
    assert.equal(sessions.created.at(-1)!.model, 'opus', String(model));
  }
  // A lead on Max: every tier, and its helpers step up by themselves no higher than Best.
  const top = leadOn('d', 'fable');
  assert.deepEqual((tool(top, 'start_child_session').inputSchema as any).properties.tier.enum, ['quick', 'standard', 'best', 'max']);
  assert.match(tool(top, 'start_child_session').description, /or max \(only the hardest part of a hard problem\)/);
  await call(top, 'start_child_session', { brief: 'Find the invariant.', tier: 'max' });
  assert.equal(sessions.created.at(-1)!.model, 'fable');
  assert.equal(sessionExtra(db, newest()).stepUp, undefined, 'nothing above Max');
  await call(top, 'start_child_session', { brief: 'Check the base case.', tier: 'best', title: 'Base case' });
  const best = newest();
  assert.deepEqual({ tier: (sessionExtra(db, best).stepUp as any).tier, max: (sessionExtra(db, best).stepUp as any).max }, { tier: 'best', max: 'max' });
  verdict = '{"pass": false, "why": "it proves the wrong claim"}';
  finish(best, 'Proved something else.');
  const n = sessions.created.length;
  await reportTurn(deps, { key: best, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n, 'a failed check does not put a helper on Max by itself');
  verdict = '{"pass": true, "why": "it does the job"}';
  // Its lead may: step_up_child runs it again on Max.
  assert.match(await call(top, 'step_up_child', { key: best, why: 'it proves the wrong claim' }), /It runs again on Max/);
  assert.equal(sessions.created.at(-1)!.model, 'fable');
});

test('what a session’s main agent is told: to lead subagents on cheaper tiers, in the same words each time', () => {
  const told = spawnOf({ extra: { auto: true } })!.instructions;
  assert.equal(told.length, 1);
  assert.match(told[0], /^# Working with subagents\nYou are this session’s main agent/);
  assert.match(told[0], /^- Sort the work before you start on it/m);
  assert.match(told[0], /^- Hand over the doing, keep the deciding\./m);
  assert.match(told[0], /^- quick, for a job specified so exactly/m);
  assert.match(told[0], /^- standard, for a clear part/m);
  assert.match(told[0], /You answer for what subagents hand back/);
  // With no prices known, what subagents cost is said in words alone.
  assert.match(told[0], /one on quick costs a small fraction of what you do, one on standard clearly less than you\./);
  // Every part goes to a Hydor subagent (Claude Code's own Agent tool is off); it may step itself up.
  assert.doesNotMatch(told[0], /Agent tool|Two kinds of subagent/);
  assert.match(told[0], /^- Start parts that do not depend on each other together with start_child_session, then end your turn/m);
  assert.match(told[0], /call step_up_session/);
  assert.equal(told[0], teamInstructions({ stepUp: true }));
  // The same for a lead on Opus, on Max, and on a model the tiers do not know.
  for (const model of ['opus', 'fable', 'mystery-9']) assert.deepEqual(spawnOf({ model, extra: { auto: true } })!.instructions, told, model);
  // A session whose model was picked by name leads subagents too, but stays on its model: no word of stepping up.
  assert.equal(spawnOf({ model: 'opus' })!.instructions[0], teamInstructions());
  // Codex is told the same; before it lists its models its tiers differ by effort alone.
  assert.equal(spawnOf({ agent: 'codex' })!.instructions[0], teamInstructions());
  // What a helper costs beside its lead, from the prices: a fortieth, a half, nothing for a model on this computer.
  assert.equal(costWords(0.025), 'about 1/40 of what you do');
  assert.equal(costWords(0.0125), 'about 1/80 of what you do');
  assert.equal(costWords(0.1), 'about 1/10 of what you do');
  assert.equal(costWords(0.25), 'about a quarter of what you do');
  assert.equal(costWords(0.5), 'about half of what you do');
  assert.equal(costWords(1), 'about what you do');
  assert.equal(costWords(0), 'nothing');
  setPriceOverrides(db, { 'test-model': { input: 10, output: 30 }, opus: { input: 4, output: 20 }, sonnet: { input: 2, output: 10 }, haiku: { input: 0.1, output: 0.5 } });
  assert.match(spawnOf({ model: 'opus' })!.instructions[0], /one on quick costs about 1\/40 of what you do, one on standard about half of what you do\./);
  setPriceOverrides(db, { 'test-model': { input: 10, output: 30 } });
  // Not told: a main agent on a cheaper tier itself, a swarm's lead, an app's run, a question on Help, a confidential
  // session, a program without tiers, Custom before its tiers are set, and the team turned off.
  assert.equal(spawnOf({ model: 'sonnet' }), undefined);
  assert.equal(spawnOf({ model: 'haiku' }), undefined);
  assert.equal(spawnOf({ extra: { swarm: true } }), undefined);
  assert.equal(spawnOf({ extra: { swarm: 'campaign' } }), undefined);
  assert.equal(spawnOf({ extra: { app: { run: 'r1' } } }), undefined);
  assert.equal(spawnOf({ extra: { help: true } }), undefined);
  assert.equal(spawnOf({ extra: { confidential: true } }), undefined);
  assert.equal(spawnOf({ agent: 'acp', acpAgent: 'gemini' }), undefined);
  assert.equal(spawnOf({ agent: 'acp', acpAgent: 'console' }), undefined);
  setTiers(db, { console: { standard: { model: 'ollama/llama3' } } });
  assert.match(spawnOf({ agent: 'acp', acpAgent: 'console' })!.instructions[0], /^# Working with subagents/);
  setTiers(db, null);
  setTeam(db, { on: false });
  assert.equal(spawnOf({}), undefined);
  setTeam(db, { on: true, hard: false });
  assert.doesNotMatch(spawnOf({ extra: { auto: true } })!.instructions[0], /step_up_session/);
  setTeam(db, { hard: true });
  // An agent of the user's that names its own tier stays on it: no step up for it.
  const fixed = saveAssistant(db, { name: 'Fixed tier', instructions: 'Work.', tier: 'best' });
  assert.doesNotMatch(spawnOf({ extra: { assistant: fixed.id, auto: true } })!.instructions[0], /step_up_session/);
});

test('step_up_session: on Automatic the main agent carries on with Max when its problem proves hard; not twice, not when turned off', async () => {
  // A session whose model was picked by name stays on it.
  assert.equal(children.tools!(ctxOf(leadOn('e0', 'opus'))).some((t) => t.name === 'step_up_session'), false);
  /** A lead that started on Automatic. */
  const autoOn = (n: string, model: string, agent: Agent = 'claude') => {
    const key = leadOn(n, model, agent);
    setSessionExtra(db, key, { auto: true });
    return key;
  };
  const k = autoOn('e', 'opus');
  assert.ok(children.tools!(ctxOf(k)).some((t) => t.name === 'step_up_session'));
  const out = await call(k, 'step_up_session', { why: 'the deadlock survives two fixes' });
  assert.match(out, /^You now think with fable\. Carry on from where you are\.$/);
  assert.deepEqual(sessions.moved.at(-1), { key: k, tier: 'max', pick: { model: 'fable' }, why: { event: 'stepUp', why: 'the deadlock survives two fixes' } });
  // On Max now: the tool is gone, and a call that still comes says so.
  assert.equal(children.tools!(ctxOf(k)).some((t) => t.name === 'step_up_session'), false);
  const again = autoOn('f', 'opus');
  const stale = tool(again, 'step_up_session');
  sessions.all.get(again)!.model = 'fable';
  await assert.rejects(stale.run({ why: 'x' }, ctxOf(again)), /strongest model already/);
  // Codex takes a new model with its next turn: it is told to end this one, and is woken to carry on.
  setTiers(db, { codex: { best: { model: 'gpt-6.1-sol', effort: 'high' }, max: { model: 'gpt-6.2-astra', effort: 'high' } } });
  const cx = autoOn('g', 'gpt-6.1-sol', 'codex');
  const n = sessions.delivered.length;
  assert.match(await call(cx, 'step_up_session', { why: 'no cause found' }), /From your next turn you think with gpt-6\.2-astra\. End this turn now/);
  assert.match(sessions.delivered[n].text, /^\[You now think with gpt-6\.2-astra\. Carry on with the task from where you stopped\.\]$/);
  assert.equal(sessions.delivered[n].key, cx);
  setTiers(db, null);
  // Not offered: to a child, to an agent with a tier of its own, with Max for hard problems off, or where Max is Best.
  assert.equal(children.tools!(ctxOf('acp:child1')).length, 0);
  const fixed = saveAssistant(db, { name: 'Fixed tier 2', instructions: 'Work.', tier: 'best' });
  const own = autoOn('h', 'opus');
  setSessionExtra(db, own, { assistant: fixed.id });
  assert.equal(children.tools!(ctxOf(own)).some((t) => t.name === 'step_up_session'), false);
  setTeam(db, { hard: false });
  const off = autoOn('i', 'opus');
  assert.equal(children.tools!(ctxOf(off)).some((t) => t.name === 'step_up_session'), false);
  setTeam(db, { hard: true });
  setTiers(db, { claude: { max: { model: 'opus' } } });
  assert.equal(children.tools!(ctxOf(autoOn('j', 'opus'))).some((t) => t.name === 'step_up_session'), false);
  setTiers(db, null);
});

test('as: one of the user’s agents works the part, with its own settings and tier; only where it works, and when allowed', async () => {
  const translator = saveAssistant(db, {
    name: 'Translator',
    description: 'Translates the guide',
    instructions: 'Translate into Chinese and Greek.',
    tier: 'quick',
    tools: ['read', 'edit'],
    connections: ['deepl'],
    mode: 'ask',
  });
  // A session as no agent of yours (or a built-in one) may ask any agent.
  const k = leadKey('t3');
  assert.match(tool(k, 'start_child_session').description, /Translator \(Translates the guide; Quick\)/);
  const out = await call(k, 'start_child_session', { brief: 'Translate docs/guide/05-agents.md.', as: 'translator' });
  const o = sessions.created.at(-1)!;
  assert.equal(o.model, 'haiku');
  // Its own mode, stricter than the parent's.
  assert.equal(o.mode, 'default');
  assert.deepEqual({ ...o.extra, stepUp: undefined }, { parent: k, sidebarRole: 'internal', assistant: translator.id, connections: { deepl: true }, stepUp: undefined });
  assert.equal((o.extra?.stepUp as { tier: string }).tier, 'quick');
  assert.match(out, /Translator · Claude Code · haiku · Quick/);
  const d = notesOf(db, k, 'child').at(-1)!.data as ChildNote;
  assert.equal(d.as, 'Translator');
  assert.equal(d.asId, translator.id);
  // Its card names the agent and the tier by themselves, so its program and model come without them.
  assert.equal(childLabel(d), 'Claude Code · haiku');
  // An agent of yours asks only those it lists.
  const lone = saveAssistant(db, { name: 'Lone', instructions: 'Work alone.' });
  const k2 = leadKey('t4');
  setSessionExtra(db, k2, { assistant: lone.id });
  assert.doesNotMatch(tool(k2, 'start_child_session').description, /Translator/);
  await assert.rejects(call(k2, 'start_child_session', { brief: 'Translate.', as: 'Translator' }), /Lone may not hand work to Translator/);
  saveAssistant(db, { ...lone, canAsk: [translator.id] });
  await call(k2, 'start_child_session', { brief: 'Translate.', as: 'Translator' });
  assert.equal(sessions.created.at(-1)!.extra?.assistant, translator.id);
  // One that takes no work from other agents, one that works only in its projects, one that is not there.
  saveAssistant(db, { ...translator, askable: false });
  await assert.rejects(call(k, 'start_child_session', { brief: 'Translate.', as: 'Translator' }), /does not take work from other agents/);
  saveAssistant(db, { ...translator, projects: ['sp-hydor'] });
  await assert.rejects(call(k, 'start_child_session', { brief: 'Translate.', as: 'Translator' }), /works only in its own projects/);
  setSessionExtra(db, k, { space: 'sp-hydor' });
  await call(k, 'start_child_session', { brief: 'Translate.', as: 'Translator' });
  assert.equal(sessions.created.at(-1)!.extra?.assistant, translator.id);
  await assert.rejects(call(k, 'start_child_session', { brief: 'Translate.', as: 'Nobody' }), /no agent "Nobody"/);
});

// ---- stepping up ---------------------------------------------------------------------------------

/** A child's turn as it ends: what it was asked, then its reply (or an error). */
const finish = (key: string, reply: string, status = 'completed') => {
  const f = sessions.all.get(key)!;
  f.live = 'idle';
  f.items.push(user('Message from the session that started you:\n\nAgain.'), ...(reply ? [said(reply)] : []), end(status));
};
const newest = () => `${sessions.created.at(-1)!.agent}:child${sessions.created.length}`;

test('a helper on a tier that fails the check runs again one tier up, up to Best; then its reply goes as it is', async () => {
  const k = leadKey('s1');
  await call(k, 'start_child_session', { brief: 'Find the bug in parser.ts and fix it.', tier: 'quick', title: 'Fix the parser' });
  const first = newest();
  assert.equal(sessions.created.at(-1)!.model, 'haiku');
  assert.equal((sessionExtra(db, first).stepUp as { tier: string }).tier, 'quick');
  verdict = '{"pass": false, "why": "it gave up without fixing anything"}';
  finish(first, 'I could not find the bug.');
  await reportTurn(deps, { key: first, startedAt: Date.now() - 1000, external: false });
  const second = newest();
  assert.notEqual(second, first);
  assert.equal(sessions.created.at(-1)!.model, 'sonnet');
  assert.match(sessions.created.at(-1)!.prompt!, /^Find the bug in parser\.ts and fix it\.\n\n\(A try on Quick fell short: it gave up without fixing anything\./);
  assert.match(sessions.delivered.at(-1)!.text, /on Quick fell short: it gave up without fixing anything\. It runs again on Standard\.\]\nStarted Hydor subagent/);
  const note = notesOf(db, k, 'child').at(-1)!.data as ChildNote;
  assert.deepEqual(note.steppedFrom, { key: first, tier: 'quick', why: 'it gave up without fixing anything' });
  assert.equal(note.tier, 'standard');
  // Standard falls short too: Best. Best falls short: nothing above it, so its reply goes back.
  finish(second, 'Still nothing.');
  await reportTurn(deps, { key: second, startedAt: Date.now() - 1000, external: false });
  const third = newest();
  assert.equal(sessions.created.at(-1)!.model, 'opus');
  assert.equal(sessionExtra(db, third).stepUp, undefined);
  const n = sessions.created.length;
  finish(third, 'Fixed it: the loop was off by one.');
  await reportTurn(deps, { key: third, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n);
  assert.match(sessions.delivered.at(-1)!.text, /Fixed it: the loop was off by one\.$/);
  verdict = '{"pass": true, "why": "it does the job"}';
});

test('stepping up: an error steps up without asking; a reply that passes goes back; never above the lead’s highest, nor when its agent says no', async () => {
  const k = leadKey('s2');
  await call(k, 'start_child_session', { brief: 'Translate the README.', tier: 'quick' });
  const a = newest();
  finish(a, '', 'failed');
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.at(-1)!.model, 'sonnet');
  const b = newest();
  finish(b, 'Done: README.zh.md and README.el.md.');
  const n = sessions.created.length;
  await reportTurn(deps, { key: b, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n);
  assert.match(sessions.delivered.at(-1)!.text, /README\.zh\.md/);
  // A lead whose agent lets helpers go no higher than Standard: a Standard helper never steps up.
  const capped = saveAssistant(db, { name: 'Capped lead', instructions: 'Lead.', helperMax: 'standard' });
  const k2 = leadKey('s3');
  setSessionExtra(db, k2, { assistant: capped.id });
  await call(k2, 'start_child_session', { brief: 'Sum up the logs.', tier: 'standard' });
  assert.equal(sessionExtra(db, newest()).stepUp, undefined);
  // A lead whose agent says no to stepping up: the reply goes back as it is.
  const steady = saveAssistant(db, { name: 'Steady lead', instructions: 'Lead.', stepUp: false });
  const k3 = leadKey('s4');
  setSessionExtra(db, k3, { assistant: steady.id });
  await call(k3, 'start_child_session', { brief: 'Sum up the logs.', tier: 'quick' });
  const c = newest();
  verdict = '{"pass": false, "why": "too short"}';
  finish(c, 'Logs: fine.');
  const m = sessions.created.length;
  await reportTurn(deps, { key: c, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, m);
  verdict = '{"pass": true, "why": "it does the job"}';
});

test('only the reply to the brief is checked: a later turn, answering a message, never runs the whole job again', async () => {
  const k = leadKey('s9');
  await call(k, 'start_child_session', { brief: 'Write the comparison pages.', tier: 'standard', title: 'Pages' });
  const a = newest();
  finish(a, 'Done: four pages, each with its sources.');
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  const n = sessions.created.length;
  // Asked afterwards to open one in a browser, it says only that: judged by the whole brief it would fail.
  verdict = '{"pass": false, "why": "it only opened a page"}';
  finish(a, 'I opened the overview in the browser and it loads.');
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n, 'no helper started again');
  assert.match(sessions.delivered.at(-1)!.text, /it loads\.$/);
  verdict = '{"pass": true, "why": "it does the job"}';
});

/** Runs `fn` with a plan's model among Custom's (as Settings → Models lists it when Claude Code is signed in), then puts them back. */
async function withPlanModel(fn: () => Promise<void>) {
  const plan: AgentModel = { id: 'claude/sonnet', label: 'Claude Sonnet 5.5', provider: 'claude', baseUrl: '', model: 'sonnet', tools: 'text' };
  const astra: AgentModel = { id: 'codex/gpt-6.3-astra', label: 'GPT-6.3 Astra', provider: 'codex', baseUrl: '', model: 'gpt-6.3-astra', tools: 'native' };
  fs.writeFileSync(AGENT_FILE, JSON.stringify({ models: [...MODELS, plan, astra] }));
  try {
    await fn();
  } finally {
    fs.writeFileSync(AGENT_FILE, JSON.stringify({ models: MODELS }));
  }
}

test('a Codex plan id or label starts on Codex and an explicit Custom request still needs permission', async () => {
  await withPlanModel(async () => {
    const k = 'codex:astra';
    sessions.add(k, { agent: 'codex', live: 'working', items: [user('Use Astra agents.')] });
    noteAsked(db, k, 'Use Astra agents.');
    const schema = tool(k, 'start_child_session').inputSchema as any;
    assert.match(schema.properties.model.description, /On Codex use gpt-6\.3-astra/);
    for (const args of [
      { brief: 'Use Astra agents.', model: 'codex/gpt-6.3-astra' },
      { brief: 'Use Astra agents.', agent: 'codex', model: 'codex/gpt-6.3-astra' },
      { brief: 'Use Astra agents.', model: 'GPT-6.3 Astra' },
    ]) {
      await call(k, 'start_child_session', args);
      const o = sessions.created.at(-1)!;
      assert.equal(o.agent, 'codex');
      assert.equal(o.model, 'gpt-6.3-astra');
    }
    await assert.rejects(call(k, 'start_child_session', { brief: 'Use Astra agents.', agent: 'custom', model: 'codex/gpt-6.3-astra' }), /Custom .*works only when the user asks/);
    noteAsked(db, k, 'Use the Custom model GPT-6.3 Astra through Custom for this part.');
    await call(k, 'start_child_session', { brief: 'Use Astra agents.', agent: 'custom', model: 'codex/gpt-6.3-astra' });
    const o = sessions.created.at(-1)!;
    assert.equal(o.agent, 'acp');
    assert.equal(o.acpAgent, 'console');
    assert.equal(o.model, 'codex/gpt-6.3-astra');
  });
});

test('a Claude Code parent’s Standard helper stays Claude Code on Sonnet, though Custom has a plan model of that name; its exact id, or a Custom parent, still gives Custom', async () => {
  await withPlanModel(async () => {
    const k = leadKey('plan1');
    noteAsked(db, k, 'Send the Custom model Sonnet through Custom for this part.');
    // The tier's model is Claude Code's own name, sonnet: the same program as its parent, with its own tools.
    await call(k, 'start_child_session', { brief: 'Add the --json flag to the export command as specified.', tier: 'standard' });
    let o = sessions.created.at(-1)!;
    assert.equal(o.agent, 'claude');
    assert.equal(o.acpAgent, undefined);
    assert.equal(o.model, 'sonnet');
    assert.equal((notesOf(db, k, 'child').at(-1)!.data as ChildNote).tier, 'standard');
    // The model named by the plain name does the same.
    await call(k, 'start_child_session', { brief: 'Same, on Sonnet by name.', model: 'sonnet' });
    o = sessions.created.at(-1)!;
    assert.equal(o.agent, 'claude');
    assert.equal(o.model, 'sonnet');
    // Its exact id in Custom's list is a request for Custom.
    await call(k, 'start_child_session', { brief: 'Same, through Custom.', model: 'claude/sonnet' });
    o = sessions.created.at(-1)!;
    assert.equal(o.agent, 'acp');
    assert.equal(o.acpAgent, 'console');
    assert.equal(o.model, 'claude/sonnet');
    // A Custom parent that names sonnet gets Custom's model of that name: it has no Claude Code of its own to stay with.
    const custom = 'acp:plan-custom';
    sessions.add(custom, { agent: 'acp', acpAgent: 'console', model: 'ollama/llama3', live: 'working', mode: 'edits', title: 'Custom lead', items: [user('Sort the files')] });
    await call(custom, 'start_child_session', { brief: 'Sort the lines of every file in data/.', model: 'sonnet' });
    o = sessions.created.at(-1)!;
    assert.equal(o.agent, 'acp');
    assert.equal(o.acpAgent, 'console');
    assert.equal(o.model, 'claude/sonnet');
  });
});

test('a Grok plan’s model named plainly goes to Custom from a Claude Code parent, and stays with a Grok Build parent; its exact id is always Custom', async () => {
  const grok: AgentModel = { id: 'grok/grok-4.7', label: 'Grok 4.7', provider: 'grok', baseUrl: '', model: 'grok-4.7', tools: 'text' };
  fs.writeFileSync(AGENT_FILE, JSON.stringify({ models: [...MODELS, grok] }));
  try {
    const k = leadKey('grok1');
    noteAsked(db, k, 'Send the Custom model Grok 4.7 through Custom for this part.');
    await call(k, 'start_child_session', { brief: 'Check the numbers in the report.', model: 'grok-4.7' });
    let o = sessions.created.at(-1)!;
    assert.deepEqual([o.agent, o.acpAgent, o.model], ['acp', 'console', 'grok/grok-4.7'], 'Claude Code has no Grok of its own: Custom runs it on the plan');
    await call(k, 'start_child_session', { brief: 'Same, by its exact id.', model: 'grok/grok-4.7' });
    o = sessions.created.at(-1)!;
    assert.deepEqual([o.agent, o.acpAgent, o.model], ['acp', 'console', 'grok/grok-4.7']);
    // A Grok Build parent stays with its own program (the agent must be one the person added).
    saveAcpAgent(db, ACP_PRESETS.find((a) => a.id === 'grok')!);
    const g = 'acp:grok-lead';
    sessions.add(g, { agent: 'acp', acpAgent: 'grok', model: 'grok-4.7', live: 'working', mode: 'edits', title: 'Grok lead', items: [user('Fix it')] });
    await call(g, 'start_child_session', { brief: 'Check the numbers in the report.', model: 'grok-4.7' });
    o = sessions.created.at(-1)!;
    assert.deepEqual([o.agent, o.acpAgent, o.model], ['acp', 'grok', 'grok-4.7']);
    noteAsked(db, g, 'Send the Custom model Grok 4.7 through Custom for this part.');
    await call(g, 'start_child_session', { brief: 'Same, through Custom.', model: 'grok/grok-4.7' });
    o = sessions.created.at(-1)!;
    assert.deepEqual([o.agent, o.acpAgent, o.model], ['acp', 'console', 'grok/grok-4.7']);
  } finally {
    fs.writeFileSync(AGENT_FILE, JSON.stringify({ models: MODELS }));
  }
});

test('a helper whose turn a restart of the app cut is not run again a tier up; one that failed otherwise is', async () => {
  const k = leadKey('cut1');
  await call(k, 'start_child_session', { brief: 'Write the six tasks.', tier: 'quick', title: 'Cut' });
  const a = newest();
  sessions.all.get(a)!.items.push(said('Half done.'), { kind: 'turn', id: 'cut-1', seq: 9001, status: 'failed' } as TimelineItem, { kind: 'system', id: 'cut-2', seq: 9002, level: 'error', text: CUT_BY_RESTART } as TimelineItem);
  sessions.all.get(a)!.live = 'idle';
  const n = sessions.created.length;
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n, 'no helper started again');
  // The cut turn was the brief's: a later turn answers a message (here one that fails), and is not judged by the brief.
  sessions.all.get(a)!.items.push(user('Message from the session that started you:\n\nWait for the index.'), said('Waiting.'), { kind: 'turn', id: 'cut-5', seq: 9005, status: 'failed' } as TimelineItem, { kind: 'system', id: 'cut-6', seq: 9006, level: 'error', text: 'The model refused' } as TimelineItem);
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n, 'a turn after the cut one, answering a message, is not run again a tier up');
  // Any other error steps up, as before.
  await call(k, 'start_child_session', { brief: 'Write the six tasks again.', tier: 'quick', title: 'Failed' });
  const b = newest();
  sessions.all.get(b)!.items.push(said('Half done.'), { kind: 'turn', id: 'cut-3', seq: 9003, status: 'failed' } as TimelineItem, { kind: 'system', id: 'cut-4', seq: 9004, level: 'error', text: 'The model refused' } as TimelineItem);
  sessions.all.get(b)!.live = 'idle';
  const m = sessions.created.length;
  await reportTurn(deps, { key: b, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, m + 1, 'a helper started again, a tier up');
});

test('a helper whose first turn ends with work of its own still running is not judged, nor are its later turns; one with nothing running is judged as before', async () => {
  const k = leadKey('bg1');
  await call(k, 'start_child_session', { brief: 'Translate the docs into seven languages.', tier: 'quick', title: 'Translations' });
  const a = newest();
  verdict = '{"pass": false, "why": "it says the translations are not finished"}';
  sessions.all.get(a)!.tasks = [{ id: 't1', description: 'npm run i18n:translate', kind: 'local_bash', status: 'running' }];
  finish(a, 'The translations are still running, I will check them when they finish.');
  const n = sessions.created.length;
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n, 'not run again beside itself');
  assert.ok(sessionExtra(db, a).stepJudged, 'marked as judged');
  assert.match(sessions.delivered.at(-1)!.text, /still running/);
  // Its next turn, once the command has ended, answers a message and is not judged by the brief either.
  sessions.all.get(a)!.tasks = [];
  finish(a, 'I could not finish the Greek one.');
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n, 'its next turn is not judged either');
  // Nothing running: judged as before.
  await call(k, 'start_child_session', { brief: 'Translate the docs into seven languages.', tier: 'quick', title: 'Translations 2' });
  const b = newest();
  finish(b, 'I gave up on the Greek one.');
  const m = sessions.created.length;
  await reportTurn(deps, { key: b, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, m + 1, 'judged, and run again a tier up');
  verdict = '{"pass": true, "why": "it does the job"}';
});

test('R3: a helper on a tier whose reply fails its check is not run again a tier up when its lead was stopped since the turn began: the reply goes as it is, held', async () => {
  const k = leadKey('r3');
  await call(k, 'start_child_session', { brief: 'Find the bug in lexer.ts and fix it.', tier: 'quick', title: 'Fix the lexer' });
  const a = newest();
  verdict = '{"pass": false, "why": "it gave up without fixing anything"}';
  finish(a, 'I could not find the bug.');
  const startedAt = Date.now() - 1000;
  // The lead was stopped (Stop all, its goal's limit) after this turn began.
  setSessionExtra(db, k, { stoppedAll: Date.now() });
  const n = sessions.created.length;
  const q = sessions.queued.length;
  await reportTurn(deps, { key: a, startedAt, external: false });
  assert.equal(sessions.created.length, n, 'no new helper one tier up: it would spend after the stop');
  assert.equal(sessions.queued.length, q + 1);
  assert.equal(sessions.queuedHeld.at(-1), true, 'held, not waking the lead');
  assert.match(sessions.queued.at(-1)!.text, /I could not find the bug\.$/);
  verdict = '{"pass": true, "why": "it does the job"}';
});

test('S3 (third review): the lead stopped while a helper’s reply was being checked (a check may take 45 seconds): no helper is started a tier up once the check returns; the reply goes as it is, held', async () => {
  const k = leadKey('s3-judge');
  await call(k, 'start_child_session', { brief: 'Find the bug in lexer.ts and fix it.', tier: 'quick', title: 'Fix the lexer' });
  const a = newest();
  verdict = '{"pass": false, "why": "it gave up without fixing anything"}';
  finish(a, 'I could not find the bug.');
  const startedAt = Date.now() - 1000;
  let checked = false;
  onCheck = () => {
    checked = true;
    setSessionExtra(db, k, { stoppedAll: Date.now() });
  };
  const n = sessions.created.length;
  const q = sessions.queued.length;
  try {
    await reportTurn(deps, { key: a, startedAt, external: false });
  } finally {
    onCheck = undefined;
    verdict = '{"pass": true, "why": "it does the job"}';
  }
  assert.equal(checked, true, 'its reply was checked');
  assert.equal(sessions.created.length, n, 'no new helper one tier up: it would spend after the stop');
  assert.equal(sessions.queued.length, q + 1);
  assert.equal(sessions.queuedHeld.at(-1), true, 'held, not waking the lead');
  assert.match(sessions.queued.at(-1)!.text, /I could not find the bug\.$/);
});

test('a helper its plan’s usage limit stopped is not run again a tier up: another account takes it over, or it waits', async () => {
  const k = leadKey('s6');
  await call(k, 'start_child_session', { brief: 'Write the six tasks.', tier: 'standard', title: 'Tasks' });
  const a = newest();
  // The session manager saw the limit end its turn.
  sessions.limited.add(a);
  finish(a, '', 'failed');
  const n = sessions.created.length;
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, n);
  sessions.limited.delete(a);
  // Or the turn's own error says so (read back after a restart).
  await call(k, 'start_child_session', { brief: 'Write the six tasks again.', tier: 'quick', title: 'Tasks 2' });
  const b = newest();
  sessions.all.get(b)!.items.push(said('Half done.'), { kind: 'turn', id: 'lim-1', seq: 9999, status: 'failed' } as TimelineItem, { kind: 'system', id: 'lim-2', seq: 10000, level: 'error', text: 'You’ve hit your session limit · resets 9am (UTC)' } as TimelineItem);
  sessions.all.get(b)!.live = 'idle';
  const m = sessions.created.length;
  await reportTurn(deps, { key: b, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.created.length, m);
});

test('a helper the limit stopped that carries on: its lead hears so once the move is settled; one that stays stopped, an error', async () => {
  const k = leadKey('s8');
  await call(k, 'start_child_session', { brief: 'Write the migration.', tier: 'standard', title: 'Migration' });
  const a = newest();
  sessions.limited.add(a);
  finish(a, '', 'failed');
  let settle!: (v: LimitAfter | null) => void;
  sessions.afters.set(a, new Promise((r) => (settle = r)));
  const n = sessions.delivered.length;
  const m = sessions.created.length;
  const report = reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(sessions.delivered.length, n, 'nothing until the move is settled');
  settle({ goes: 'account', to: 'Work 2' });
  await report;
  assert.equal(sessions.delivered.length, n + 1);
  assert.match(sessions.delivered.at(-1)!.text, /^\[The Hydor subagent "Migration" \(claude:child\d+, [^)]+\) reached a usage limit and carries on with Work 2, an account with usage left\.\]\n\(Its reply comes when it finishes/);
  assert.equal(sessions.created.length, m, 'not run again a tier up');
  // Its reply, once it finishes on the other account, comes as any other.
  sessions.limited.delete(a);
  sessions.afters.delete(a);
  finish(a, 'Migration written.');
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.match(sessions.delivered.at(-1)!.text, /^\[Reply from the Hydor subagent "Migration" [^\n]*\]\n\nMigration written\.$/);
  // No account, credit or resume to carry it on: the error, as before, and still no step up.
  await call(k, 'start_child_session', { brief: 'Write the migration again.', tier: 'standard', title: 'Migration 2' });
  const b = newest();
  sessions.limited.add(b);
  finish(b, '', 'failed');
  sessions.afters.set(b, Promise.resolve(null));
  const m2 = sessions.created.length;
  await reportTurn(deps, { key: b, startedAt: Date.now() - 1000, external: false });
  assert.match(sessions.delivered.at(-1)!.text, /^\[The Hydor subagent "Migration 2" [^\n]* stopped with an error: /);
  assert.equal(sessions.created.length, m2);
  sessions.limited.delete(b);
  sessions.afters.delete(b);
});

test('step_up_child: the lead runs a finished helper’s brief again one tier up, saying why', async () => {
  const k = leadKey('s5');
  await call(k, 'start_child_session', { brief: 'Write the release notes.', tier: 'quick' });
  const a = newest();
  await assert.rejects(call(k, 'step_up_child', { key: a, why: 'too thin' }), /still working/);
  finish(a, 'Notes: things changed.');
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  const out = await call(k, 'step_up_child', { key: a, why: 'too thin: name each change' });
  assert.match(out, /fell short: too thin: name each change\. It runs again on Standard/);
  assert.equal(sessions.created.at(-1)!.model, 'sonnet');
  await assert.rejects(call(k, 'step_up_child', { key: 'claude:nobody', why: 'x' }), /not one of your Hydor subagents/);
});

test('start_child_session: an optional restriction survives messages and a step up with the same deadline and revocation', async () => {
  const k = leadKey('scoped');
  const other = leadKey('unrelated-lead');
  const brief = 'Write release notes from the local history.';
  await assert.rejects(call(k, 'start_child_session', { brief, delegation: { tools: [] } }), /expires_in_seconds/);
  const started = await call(k, 'start_child_session', { brief, tier: 'quick', delegation: { expires_in_seconds: 60, tools: [] } });
  assert.match(started, /Allowlist: empty/);
  const child = newest();
  const ref = delegationOf(db, child)!;
  assert.ok(ref);
  assert.match(await call(k, 'child_sessions', {}), /Connected-tool delegation expires/);
  assert.equal(children.tools!(ctxOf(child)).some((t) => t.name === 'revoke_child_delegation'), false);
  await assert.rejects(call(other, 'revoke_child_delegation', { key: child }), /not one of your Hydor subagents/);
  await call(k, 'message_child', { key: child, text: 'Add a summary.' });
  assert.equal(delegationOf(db, child), ref);
  setSessionExtra(db, child, { connections: { mail: false } });
  finish(child, 'Notes.');
  await call(k, 'step_up_child', { key: child, why: 'List the changes.' });
  const retry = newest();
  assert.notEqual(retry, child);
  assert.equal(delegationOf(db, retry), ref);
  assert.deepEqual(sessionExtra(db, retry).connections, { mail: false });
  assert.equal(describeDelegation(db, ref), started.split('\n')[1]);
  await call(k, 'revoke_child_delegation', { key: retry });
  assert.match(describeDelegation(db, delegationOf(db, child)!), /revoked/);
  assert.match(await call(k, 'child_sessions', {}), /Connected-tool delegation revoked/);
  finish(retry, 'New notes.');
  assert.match(await call(k, 'step_up_child', { key: retry, why: 'Check for omissions.' }), /delegation revoked/);
  assert.equal(delegationOf(db, newest()), ref);
});

test('as: an agent that keeps a conversation of its own takes the brief in its inbox; its answer comes back as a message', async () => {
  const keeper = saveAssistant(db, { name: 'Docs keeper', description: 'Keeps the guide current', instructions: 'Keep the guide current.', standing: true });
  const k = leadKey('s6');
  await assert.rejects(call(k, 'start_child_session', { brief: 'Update the guide.', as: 'Docs keeper', delegation: { expires_in_seconds: 60, tools: [] } }), /existing inbox/);
  const out = await call(k, 'start_child_session', { brief: 'Update the guide for the new Agents page.', as: 'Docs keeper' });
  assert.match(out, /Put in Docs keeper's inbox/);
  await new Promise((r) => setTimeout(r, 50));
  const own = standingKey(db, keeper.id)!;
  assert.ok(own);
  // Its conversation was at work (as the fake makes every new session): the message waits, and goes in once it is free.
  assert.equal(inboxOf(db, keeper.id)[0].status, 'queued');
  sessions.all.get(own)!.live = 'idle';
  await pump(deps, keeper.id);
  assert.equal(sessionExtra(db, own).standing, keeper.id);
  assert.equal(sessionExtra(db, own).parent, undefined);
  const [item] = inboxOf(db, keeper.id);
  assert.equal(item.status, 'sent');
  const sent = sessions.delivered.at(-1)!;
  assert.equal(sent.key, own);
  assert.match(sent.text, new RegExp(`^From Lead \\(another agent\\) · inbox ${item.id.slice(0, 6)} · your reply goes back to it\\n\\nUpdate the guide`));
  // A second message waits its turn.
  await call(k, 'start_child_session', { brief: 'And the API topic.', as: 'Docs keeper' });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(inboxOf(db, keeper.id)[0].status, 'queued');
  // Its turn ends: the answer goes back to the lead, and the next message goes in.
  const f = sessions.all.get(own)!;
  f.live = 'idle';
  f.items.push(user(sent.text), said('Done: the Agents topic is updated.'), end());
  await inboxTurnEnded(deps, { key: own });
  const back = sessions.delivered.filter((x) => x.key === k).at(-1)!;
  assert.equal(back.text, '[Reply from Docs keeper, to the message you put in its inbox]\n\nDone: the Agents topic is updated.');
  const items = inboxOf(db, keeper.id);
  assert.equal(items[1].status, 'answered');
  assert.equal(items[1].reply, 'Done: the Agents topic is updated.');
  assert.equal(items[0].status, 'sent');
  assert.match(sessions.delivered.at(-1)!.text, /And the API topic\.$/);
});

// ---- running helpers: a lead is not done while its child sessions run ------------------------------------

/** The running-children map as plain arrays, for comparing. */
const running = (statuses: [string, string | undefined][]) => Object.fromEntries([...runningChildren(db, statuses)].map(([k, v]) => [k, [...v].sort()]));

test('running helpers: starting, working and waiting children count; idle, ended and errored ones do not', () => {
  setSessionExtra(db, 'claude:hl', {});
  for (const c of ['c1', 'c2', 'c3', 'c4', 'c5']) setSessionExtra(db, `claude:hl-${c}`, { parent: 'claude:hl' });
  assert.deepEqual(running([['claude:hl-c1', 'starting'], ['claude:hl-c2', 'working'], ['claude:hl-c3', 'waiting'], ['claude:hl-c4', 'idle'], ['claude:hl-c5', 'exited']]), { 'claude:hl': ['claude:hl-c1', 'claude:hl-c2', 'claude:hl-c3'] });
  // A child waiting for you is still running; one that errored is not.
  assert.deepEqual(running([['claude:hl-c3', 'waiting'], ['claude:hl-c1', 'error']]), { 'claude:hl': ['claude:hl-c3'] });
  assert.deepEqual(running([['claude:hl-c1', 'idle'], ['claude:hl-c3', 'exited'], ['claude:hl-c4', undefined]]), {});
  // The lead's own status does not matter: its process may have stopped between turns (it is not live at all).
  assert.deepEqual(running([['claude:hl-c2', 'working'], ['claude:hl', 'idle']]), { 'claude:hl': ['claude:hl-c2'] });
  // Every running one is among the lead's child sessions.
  for (const k of ['claude:hl-c1', 'claude:hl-c2', 'claude:hl-c3']) assert.ok(childKeys(db, 'claude:hl').includes(k));
});

test('running helpers: a child kept working by running children of its own counts, all the way up', () => {
  setSessionExtra(db, 'claude:g0', {});
  setSessionExtra(db, 'claude:g1', { parent: 'claude:g0' });
  setSessionExtra(db, 'claude:g2', { parent: 'claude:g1' });
  setSessionExtra(db, 'claude:g2b', { parent: 'claude:g1' });
  assert.deepEqual(ancestorsOf(db, 'claude:g2'), ['claude:g1', 'claude:g0']);
  // Only the grandchild runs, and its parent is idle: both above it are at work.
  assert.deepEqual(running([['claude:g2', 'working'], ['claude:g1', 'idle']]), { 'claude:g1': ['claude:g2'], 'claude:g0': ['claude:g1'] });
  // Two grandchildren: the middle one is still one child of the top one.
  assert.deepEqual(running([['claude:g2', 'waiting'], ['claude:g2b', 'starting']]), { 'claude:g1': ['claude:g2', 'claude:g2b'], 'claude:g0': ['claude:g1'] });
  // The middle child works itself and has a running child: counted once.
  assert.deepEqual(running([['claude:g1', 'working'], ['claude:g2', 'working']]), { 'claude:g1': ['claude:g2'], 'claude:g0': ['claude:g1'] });
  // Nothing below running: nothing above counts.
  assert.deepEqual(running([['claude:g0', 'working']]), {});
});

test('running helpers: a child between turns whose background tasks still run is at work; ended tasks or an ended process are not', () => {
  setSessionExtra(db, 'claude:bw', {});
  for (const c of ['c1', 'c2', 'c3', 'c4']) setSessionExtra(db, `claude:bw-${c}`, { parent: 'claude:bw' });
  const task = (kind: string, status: string) => ({ id: `${kind}-${status}`, description: 'x', kind, status });
  const live = (status: LiveState['status'], tasks: ReturnType<typeof task>[]) => ({ status, backgroundTasks: tasks });
  assert.equal(workStatus(live('idle', [task('local_bash', 'running')])), 'working');
  assert.equal(workStatus(live('idle', [task('local_agent', 'running')])), 'working');
  assert.equal(workStatus(live('idle', [task('local_bash', 'completed')])), 'idle');
  assert.equal(workStatus(live('idle', [])), 'idle');
  // A process that ended or failed keeps no task running, whatever its last list said.
  assert.equal(workStatus(live('exited', [task('local_agent', 'running')])), 'exited');
  assert.equal(workStatus(live('error', [task('local_bash', 'running')])), 'error');
  assert.equal(workStatus(live('waiting', [])), 'waiting');
  const statuses: [string, string][] = [
    ['claude:bw-c1', workStatus(live('idle', [task('local_bash', 'running')]))],
    ['claude:bw-c2', workStatus(live('idle', [task('local_agent', 'completed')]))],
    ['claude:bw-c3', workStatus(live('exited', [task('local_agent', 'running')]))],
    ['claude:bw-c4', workStatus(live('idle', [task('monitor', 'running')]))],
  ];
  assert.deepEqual(running(statuses), { 'claude:bw': ['claude:bw-c1', 'claude:bw-c4'] });
});

test('an open command keeps an idle child working until completion or exit', () => {
  const live: LiveState = { status: 'idle', startedAt: 1, pendingApprovals: 0, openCommands: 1 };
  assert.equal(workStatus(live), 'working');
  assert.equal(stillRunning({ live }), '1 background task it started is still running');
  live.status = 'exited';
  assert.equal(workStatus(live), 'exited');
  assert.equal(stillRunning({ live }), '');
});

test('what a session still has at work, in words for its parent agent', () => {
  const task = (kind: string, status = 'running') => ({ id: Math.random().toString(36), description: 'x', kind, status });
  const s = (status: LiveState['status'], tasks: ReturnType<typeof task>[], helpers?: number) => ({ live: { status, startedAt: 0, pendingApprovals: 0, backgroundTasks: tasks }, helpers });
  assert.equal(stillRunning(s('idle', [])), '');
  assert.equal(stillRunning(s('idle', [task('local_bash', 'completed')])), '');
  assert.equal(stillRunning(s('idle', [task('local_bash')])), '1 background task it started is still running');
  assert.equal(stillRunning(s('idle', [task('local_agent'), task('local_agent'), task('local_bash')])), '2 subagents and 1 background task it started are still running');
  // Hydor subagents count as subagents, also when its own process has stopped between turns.
  assert.equal(stillRunning({ live: null, helpers: 1 }), '1 subagent it started is still running');
  assert.equal(stillRunning(s('idle', [task('local_agent')], 1)), '2 subagents it started are still running');
  assert.equal(stillRunning(s('exited', [task('local_bash')])), '');
});

test('a reply from a Hydor subagent that is still at work says so', () => {
  const base = { key: 'acp:x', title: 'T', label: 'Custom · M', link: 'L' };
  const t = (o: Partial<{ reply: string; status: string }>) => ({ items: [], files: [], commands: [], last: end(), reply: '', ...o });
  const still = '1 background task it started is still running';
  assert.equal(
    resultMessage({ ...base, turn: t({ status: 'completed', reply: 'Started the build.' }), still }),
    '[Reply from the Hydor subagent "T" (acp:x, Custom · M)]\n(It is still working: 1 background task it started is still running; it goes on afterwards, and its next reply comes to you too.)\n\nStarted the build.',
  );
  assert.equal(resultMessage({ ...base, turn: t({ status: 'completed', reply: 'Done.' }) }), '[Reply from the Hydor subagent "T" (acp:x, Custom · M)]\n\nDone.');
});

test('running helpers: a loop in who started whom ends, and a session is never its own helper', () => {
  setSessionExtra(db, 'claude:x1', { parent: 'claude:x2' });
  setSessionExtra(db, 'claude:x2', { parent: 'claude:x1' });
  setSessionExtra(db, 'claude:x3', { parent: 'claude:x3' });
  assert.deepEqual(ancestorsOf(db, 'claude:x1'), ['claude:x2']);
  assert.deepEqual(running([['claude:x1', 'working']]), { 'claude:x2': ['claude:x1'] });
  assert.deepEqual(running([['claude:x3', 'working']]), {});
});

// ---- stop all ----------------------------------------------------------------------------------------

test('stop all: what it stops below a session is its running children, theirs in turn, each once, after the one that started it', () => {
  setSessionExtra(db, 'claude:s0', {});
  setSessionExtra(db, 'claude:s1', { parent: 'claude:s0' });
  setSessionExtra(db, 'claude:s1b', { parent: 'claude:s0' });
  setSessionExtra(db, 'claude:s2', { parent: 'claude:s1' });
  // The middle child is idle, kept at work by its running child; the other child is done.
  const below = (st: [string, string][]) => runningBelow(runningChildren(db, st), 'claude:s0');
  assert.deepEqual(below([['claude:s2', 'working'], ['claude:s1', 'idle'], ['claude:s1b', 'idle']]), ['claude:s1', 'claude:s2']);
  assert.deepEqual(below([['claude:s1b', 'waiting'], ['claude:s2', 'starting']]), ['claude:s1b', 'claude:s1', 'claude:s2']);
  assert.deepEqual(below([['claude:s0', 'working']]), []);
  // A loop in who started whom ends, and the session itself is never in the list.
  setSessionExtra(db, 'claude:l1', { parent: 'claude:l2' });
  setSessionExtra(db, 'claude:l2', { parent: 'claude:l1' });
  assert.deepEqual(runningBelow(runningChildren(db, [['claude:l1', 'working'], ['claude:l2', 'working']]), 'claude:l1'), ['claude:l2']);
});

test('stop all: a child cut short with its parent is not reported back, and a report after the stop waits in the held queue', async () => {
  sessions.add('claude:sp', { agent: 'claude', live: 'idle', title: 'Stopped parent', items: [user('Go')] });
  sessions.add('claude:sc', { agent: 'claude', live: 'idle', title: 'Stopped child', items: [user('Do it'), said('Half of it.'), end('interrupted')] });
  setSessionExtra(db, 'claude:sc', { parent: 'claude:sp' });
  const started = Date.now() - 1000;
  const n = { delivered: sessions.delivered.length, queued: sessions.queued.length };
  // Stopped with its parent after its turn began: nothing is told.
  setSessionExtra(db, 'claude:sc', { stoppedWithParent: Date.now() });
  await reportTurn(deps, { key: 'claude:sc', startedAt: started, external: false });
  assert.equal(sessions.delivered.length, n.delivered);
  assert.equal(sessions.queued.length, n.queued);
  // Stopped before its turn began (an older stop): the turn is reported as any other.
  sessions.all.get('claude:sc')!.items.push(user('Again'), said('Part two.'), end('interrupted'));
  setSessionExtra(db, 'claude:sc', { stoppedWithParent: started - 5000 });
  await reportTurn(deps, { key: 'claude:sc', startedAt: started, external: false });
  assert.equal(sessions.delivered.length, n.delivered + 1);
  assert.match(sessions.delivered.at(-1)!.text, /was stopped before it finished/);
  // The parent was stopped after the turn began: even a finished turn's report waits, held, instead of waking it.
  sessions.all.get('claude:sc')!.items.push(user('Third'), said('All done.'), end());
  setSessionExtra(db, 'claude:sp', { stoppedAll: Date.now() });
  await reportTurn(deps, { key: 'claude:sc', startedAt: started, external: false });
  assert.equal(sessions.delivered.length, n.delivered + 1);
  assert.equal(sessions.queued.length, n.queued + 1);
  assert.match(sessions.queued.at(-1)!.text, /All done\.$/);
  assert.equal(sessions.queuedHeld.at(-1), true);
  // A turn that began after the stop reports as usual.
  sessions.all.get('claude:sc')!.items.push(user('Fourth'), said('Later.'), end());
  await reportTurn(deps, { key: 'claude:sc', startedAt: Date.now() + 1000, external: false });
  assert.equal(sessions.delivered.length, n.delivered + 2);
  assert.match(sessions.delivered.at(-1)!.text, /Later\.$/);
});

test('at a start, a helper another app runs is left to it: its turn is neither judged nor reported until that app lets go', async () => {
  const k = leadKey('elsewhere');
  await call(k, 'start_child_session', { brief: 'Re-annotate the rows on the cluster, then build the dataset.', tier: 'standard', title: 'Re-annotate' });
  const a = newest();
  const mine = () => ({ created: sessions.created.filter((o) => o.extra?.parent === k).length, told: sessions.delivered.filter((m) => m.key === k).length });
  const before = mine();
  // What a copy of the app tried out on a copy of the sessions saw on 2026-11-19: a helper at work in the app in use,
  // not running here, its transcript so far read as a turn that ended on a line about its next step.
  verdict = '{"pass": false, "why": "it only says what it will do next"}';
  finish(a, 'Next I sync the source tree and set up a smoke pool.');
  sessions.all.get(a)!.live = undefined;
  sessions.all.get(a)!.external = { status: 'working', client: 'another app', pid: 4242 };
  await catchUp(deps);
  assert.deepEqual(mine(), before, 'not run again a tier up beside the one at work, nor its lead woken');
  // Between turns there, it is still that app's.
  sessions.all.get(a)!.external = { status: 'idle', client: 'terminal', pid: 4242 };
  await catchUp(deps);
  assert.deepEqual(mine(), before);
  // Let go of there, the turn it ended is this app's to report, as any other one it missed.
  verdict = '{"pass": true, "why": "it does the job"}';
  sessions.all.get(a)!.external = undefined;
  finish(a, 'Re-annotated the rows; the new dataset is built.');
  await catchUp(deps);
  assert.deepEqual(mine(), { created: before.created, told: before.told + 1 });
  assert.match(sessions.delivered.filter((m) => m.key === k).at(-1)!.text, /the new dataset is built\.$/);
});

test('the turn that ended is reported, not the next one its waiting message began as it ended; that one is reported when it ends', async () => {
  // As on 2026-11-21: the lead's message waited in the queue and went out as the turn ended, before the turn was read, so
  // the report took the new turn's first words and its own reply was later dropped as already sent.
  const began = Date.now() - 60_000;
  const at = (text: string, ts: number): TimelineItem => ({ ...user(text), ts });
  sessions.add('claude:qp', { agent: 'claude', live: 'idle', title: 'Lead', items: [user('Build the server half')] });
  sessions.add('claude:qc', {
    agent: 'claude',
    live: 'working',
    title: 'Server half',
    items: [at('Do the four additions.', began), step('npm test'), said('All four additions are done.'), end(), at(`${FROM_LEAD}\n\nNow items 5 and 6.`, began + 50_000), said('Starting items 5 and 6.')],
  });
  setSessionExtra(db, 'claude:qc', { parent: 'claude:qp' });
  const n = sessions.delivered.length;
  await reportTurn(deps, { key: 'claude:qc', startedAt: began, endedAt: began + 49_700, external: false });
  assert.equal(sessions.delivered.length, n + 1);
  assert.equal(
    sessions.delivered.at(-1)!.text,
    '[Reply from the Hydor subagent "Server half" (claude:qc, Claude Code)]\n(It is at work again, on the next message it was sent; its reply to that comes to you too.)\n\nAll four additions are done.',
  );
  // The whole of that reply, while the next turn runs (a summary of a long one points there).
  assert.equal(await call('claude:qp', 'child_sessions', { key: 'claude:qc' }), 'Latest reply of claude:qc (it is at work on its next turn now):\n\nAll four additions are done.');
  // The next turn ends: it is reported in turn, not taken for one already sent.
  const f = sessions.all.get('claude:qc')!;
  f.items.push(step('npm test'), said('Items 5 and 6 are done.'), end());
  f.live = 'idle';
  await reportTurn(deps, { key: 'claude:qc', startedAt: began + 50_000, endedAt: Date.now(), external: false });
  assert.equal(sessions.delivered.length, n + 2);
  assert.equal(sessions.delivered.at(-1)!.text, '[Reply from the Hydor subagent "Server half" (claude:qc, Claude Code)]\n\nItems 5 and 6 are done.');
  assert.equal(await call('claude:qp', 'child_sessions', { key: 'claude:qc' }), 'Latest reply of claude:qc:\n\nItems 5 and 6 are done.');
  // Once only, and a turn that ended while the app was down (no end time) is still the latest.
  await reportTurn(deps, { key: 'claude:qc', startedAt: began + 50_000, endedAt: Date.now(), external: false });
  await catchUp(deps);
  assert.equal(sessions.delivered.length, n + 2);
});

test('a stale end event after a usage limit leaves the resumed turn for its final reply', async () => {
  const parent = 'claude:limit-lead';
  const key = 'claude:limit-child';
  const began = Date.now() - 60_000;
  const resumeAt = began + 50_000;
  const first = { ...user('Run the benchmark.'), ts: began };
  const resumed = { ...user('Continue on API credit.'), ts: resumeAt };
  sessions.add(parent, { agent: 'claude', live: 'idle' });
  sessions.add(key, { agent: 'claude', live: 'working', items: [first, end('failed'), resumed, step('job wait')] });
  setSessionExtra(db, key, { parent });
  sessions.afters.set(key, Promise.resolve({ goes: 'credit' }));
  const before = sessions.delivered.length;
  const queued = sessions.queued.length;
  await reportTurn(deps, { key, startedAt: began, endedAt: resumeAt - 1000, external: false });
  sessions.afters.delete(key);
  assert.match(sessions.delivered.at(-1)!.text, /carries on with API credit/);
  const stale = { key, startedAt: resumeAt, endedAt: resumeAt + 100, external: false };
  await reportTurn(deps, stale);
  const child = sessions.all.get(key)!;
  child.items.push(said('Checking the output.'), step('cat results'));
  await reportTurn(deps, stale);
  await catchUp(deps);
  assert.equal(sessions.delivered.length, before + 1, 'only the limit notice went out');
  assert.equal(sessions.queued.length, queued);
  assert.equal(sessionExtra(db, key).reported, first.id);

  child.items.push(said('Benchmark complete.'), end());
  child.live = 'idle';
  const done = { ...stale, endedAt: Date.now() };
  await reportTurn(deps, done);
  assert.equal(sessions.delivered.at(-1)!.key, parent);
  assert.match(sessions.delivered.at(-1)!.text, /Benchmark complete\.$/);
  assert.equal(sessionExtra(db, key).reported, resumed.id);
  await catchUp(deps);
  await reportTurn(deps, done);
  assert.equal(sessions.delivered.length, before + 2, 'one final reply even across catch-up and a duplicate callback');
});

test('a background completion can bring a new reply to the same Claude prompt, including across a restart', async () => {
  const parent = 'claude:job-lead';
  const key = 'claude:job-child';
  const prompt = user('Build the index.');
  const build = step('build');
  const progress = said('Building the index.');
  sessions.add(parent, { agent: 'claude', live: 'idle' });
  sessions.add(key, {
    agent: 'claude', live: 'idle', items: [prompt, build, progress, end()],
    tasks: [{ id: 'task', description: 'build', kind: 'local_bash', status: 'running' }],
  });
  setSessionExtra(db, key, { parent });
  const event = { key, startedAt: prompt.ts!, endedAt: Date.now(), external: false };
  const before = sessions.delivered.length;
  await reportTurn(deps, event);
  assert.match(sessions.delivered.at(-1)!.text, /still working[\s\S]*Building the index\.$/);
  const child = sessions.all.get(key)!;
  child.tasks = [];
  const notice: TimelineItem = { kind: 'system', id: 'notice', seq: ++seq, level: 'info', text: 'Background task completed: build' };
  child.items.push(notice);
  await reportTurn(deps, event);
  assert.equal(sessions.delivered.length, before + 1, 'the task notification alone is not another reply');
  // Claude records no new user prompt for a task notification. Reopening the file closes the turn at the end.
  child.items = [prompt, build, progress, notice, said('The index is ready.'), end()];
  await catchUp(deps);
  assert.equal(sessions.delivered.at(-1)!.text.split('\n\n').at(-1), 'The index is ready.');
  await reportTurn(deps, event);
  await catchUp(deps);
  assert.equal(sessions.delivered.length, before + 2, 'no duplicate from the callback or restart');
});

test('a final reply that arrives while a progress report is being summarized goes out after it', async () => {
  const parent = 'claude:overlap-lead';
  const key = 'claude:overlap-child';
  const prompt = user('Run the benchmark.');
  sessions.add(parent, { agent: 'claude', live: 'idle' });
  sessions.add(key, { agent: 'claude', live: 'idle', items: [prompt, said('Progress. '.repeat(LONG_REPLY / 8)), end()] });
  setSessionExtra(db, key, { parent });
  const event = { key, startedAt: prompt.ts!, endedAt: Date.now(), external: false };
  const before = sessions.delivered.length;
  let final: Promise<void> | undefined;
  onSummary = () => {
    onSummary = undefined;
    sessions.all.get(key)!.items.push(step('read results'), said('Benchmark complete.'));
    final = reportTurn(deps, event);
  };
  try {
    await reportTurn(deps, event);
    await final;
    await catchUp(deps);
  } finally {
    onSummary = undefined;
  }
  assert.ok(sessions.relisted.has(parent), 'the lead is refreshed after delivery');
  assert.equal(sessions.delivered.length, before + 2);
  assert.match(sessions.delivered.at(-1)!.text, /Benchmark complete\.$/);
});

test('after a restart, a queue of what agents sent each other (or the goal loop sent) goes out for a session still at work; anything a person wrote, an attachment, or a Stop all after it keeps it for Resume', () => {
  const base = { key: 'acp:x', title: 'T', label: 'Custom · M', link: 'L' };
  const t = (o: Partial<{ reply: string; status: string }>) => ({ items: [], files: [], commands: [], last: end(), reply: '', ...o });
  // What the app sends between agents: a lead's message_child, each kind of report back, a step up.
  for (const text of [
    `${FROM_LEAD}\n\nOne more for the same reply.`,
    resultMessage({ ...base, turn: t({ status: 'completed', reply: 'Done.' }) }),
    resultMessage({ ...base, turn: t({ status: 'interrupted' }) }),
    resultMessage({ ...base, turn: t({ status: 'failed' }), error: 'boom' }),
    resultMessage({ ...base, turn: t({}), after: { goes: 'resume', at: Date.now() + 3600_000 } as LimitAfter }),
    '[The Hydor subagent "T" (acp:x) on Standard fell short: it wrote no reply. It runs again on Best.]\nStarted …',
  ])
    assert.equal(betweenAgents(text), true, text);
  assert.equal(betweenAgents('Message from the session that started you: (typed by hand, all on one line)'), false);
  assert.equal(betweenAgents('Also fix the README'), false);
  const lead = { text: `${FROM_LEAD}\n\nOne more for the same reply.`, at: 2000, attachments: 0 };
  const report = { text: '[Reply from the Hydor subagent "T" (acp:x, Custom · M)]\n\nDone.', at: 2500, attachments: 0 };
  assert.equal(queueGoesOn([lead], {}), true);
  assert.equal(queueGoesOn([lead, report], { stoppedAll: 1000 }), true, 'a Stop all before any of it');
  assert.equal(queueGoesOn([], {}), false);
  assert.equal(queueGoesOn([lead, { text: 'Also fix the README', at: 3000, attachments: 0 }], {}), false);
  assert.equal(queueGoesOn([{ ...lead, attachments: 1 }], {}), false);
  assert.equal(queueGoesOn([lead, report], { stoppedAll: 2000 }), false);
  assert.equal(queueGoesOn([report], { stoppedWithParent: 2600 }), false);
  // The app's goal loop sends its rounds through the queue too: nobody presses Resume for those either.
  const round = { text: '[Goal · round 3 of 12]\n\nThe goal: “Fast export”', at: 2700, attachments: 0 };
  assert.equal(queueGoesOn([round], {}), true);
  assert.equal(queueGoesOn([lead, round], {}), true);
  assert.equal(queueGoesOn([round, { text: 'Also fix the README', at: 3000, attachments: 0 }], {}), false, 'a person’s message still waits for Resume');
  assert.equal(queueGoesOn([{ ...round, text: 'Goal · round 3 (typed by hand)' }], {}), false);
  // S7: the swarm board's batches for a lead and its messages for a member are between agents too: a lead at work when the
  // app restarted, with a batch queued, takes it when its turn ends instead of holding it for Resume (with a goal, holding
  // it stopped the whole swarm after every deploy).
  const batch = { text: '[Swarm board · 2 new posts]\n- “Speed” (claude:m1) · finding: the cache halves it\n(swarm_read shows the members and the whole board; swarm_post answers everyone or one member.)', at: 2800, attachments: 0 };
  const forMember = { text: '[Swarm board · a message for you]\n- the lead · note: try the index', at: 2900, attachments: 0 };
  assert.equal(betweenAgents(batch.text), true);
  assert.equal(betweenAgents(forMember.text), true);
  assert.equal(queueGoesOn([batch], {}), true);
  assert.equal(queueGoesOn([round, batch, report], {}), true);
  assert.equal(queueGoesOn([batch], { stoppedAll: 3000 }), false, 'a Stop all after it still holds it');
  assert.equal(betweenAgents('Swarm board · 2 new posts (typed by hand)'), false);
});

// ---- programs not signed in --------------------------------------------------------------------------

test('a Hydor subagent is never started on a Claude Code or Codex not signed in: said why, and that custom works; none offered', async () => {
  // account() faked: Claude Code signed out, Codex signed in.
  let signedIn: Agent[] = ['codex'];
  initPrograms({ db, accounts: () => [undefined], account: async (p) => ({ agent: p, loggedIn: signedIn.includes(p) }) });
  try {
    await programStatus();
    const k = 'acp:programs-lead';
    sessions.add(k, { agent: 'acp', acpAgent: 'console', model: 'ollama/llama3', live: 'working', mode: 'edits', title: 'Custom lead', items: [user('Fix it')] });
    noteAsked(db, k, 'Use Claude Code or Codex for the hard part, and Custom for the rest.');
    const t = tool(k, 'start_child_session');
    assert.match(t.description, /Another program \(Codex or another agent of this app\) only when the user asks for it by name in this conversation/);
    assert.match(t.description, /Claude Code is not signed in here: do not ask for it\./);
    assert.match((t.inputSchema as any).properties.agent.description, /custom \(the app’s own agent: name the model, or let its tier pick\), codex, or/);
    // Codex signed out too: it is left out of the other programs offered, and the description says so.
    signedIn = [];
    await programStatus({ fresh: true });
    const bothOut = tool(k, 'start_child_session').description;
    assert.match(bothOut, /Another program \(another agent of this app\) only when the user asks for it by name in this conversation/);
    assert.doesNotMatch(bothOut, /Another program \([^)]*Codex/);
    assert.match(bothOut, /Claude Code and Codex are not signed in here: do not ask for them\./);
    signedIn = ['codex'];
    await programStatus({ fresh: true });
    assert.doesNotMatch((t.inputSchema as any).properties.model.description, /Claude Code|claude or codex/);
    const before = sessions.created.length;
    await assert.rejects(call(k, 'start_child_session', { brief: 'Do the hard part.', agent: 'claude' }), /^Error: Claude Code is not signed in here, so no Hydor subagent can run on it\. agent: "custom" works \(name one of its models\)\./);
    // One of the user's agents that runs on it, likewise.
    const reviewer = saveAssistant(db, { name: 'Signed-out reviewer', instructions: 'Review.', agent: 'claude' });
    await assert.rejects(call(k, 'start_child_session', { brief: 'Review it.', as: reviewer.name }), /Signed-out reviewer runs on Claude Code, which is not signed in here/);
    assert.equal(sessions.created.length, before, 'nothing started');
    // A Custom parent with no agent named stays on Custom, whatever is signed in.
    await call(k, 'start_child_session', { brief: 'Count the files.' });
    assert.equal(sessions.created.at(-1)!.acpAgent, 'console');
    await call(k, 'start_child_session', { brief: 'On Codex.', agent: 'codex' });
    assert.equal(sessions.created.at(-1)!.agent, 'codex');
    // Signed in from a terminal since: read again before refusing.
    signedIn = ['claude', 'codex'];
    await call(k, 'start_child_session', { brief: 'On Claude Code now.', agent: 'claude' });
    assert.equal(sessions.created.at(-1)!.agent, 'claude');
  } finally {
    resetPrograms();
  }
});

// ---- several children's news in one message, and a long reply that is checked ------------------------------------

const newsBase = { key: 'claude:x-1', title: 'Find papers', label: 'Claude Code · claude-opus-5-5', link: 'https://naget.test/s/claude%3Ax-1' };
const newsTurn = (o: Partial<{ reply: string; status: string }>) => ({ items: [], files: [], commands: [], last: end(), reply: '', ...o });
const newsWho = { title: newsBase.title, key: newsBase.key, label: newsBase.label };

test('childRepliesOf: one child’s news is a list of one, as childReplyOf reads it', () => {
  const m = resultMessage({ ...newsBase, turn: newsTurn({ reply: '# Found\n\nTwelve papers.' }) });
  assert.deepEqual(childRepliesOf(m), [{ ...newsWho, ended: 'replied', text: '# Found\n\nTwelve papers.' }]);
  assert.deepEqual(childRepliesOf(m), [childReplyOf(m)!]);
  assert.equal(isChildNews(m), true);
});

test('childRepliesOf: three in one message (a reply, a stop, one that carries on), joined by a blank line, each read back in order', () => {
  const reply = resultMessage({ ...newsBase, turn: newsTurn({ reply: 'Twelve papers.\n\nTwo are disputed.' }) });
  const stopped = resultMessage({ ...newsBase, key: 'claude:y-2', title: 'Check links', turn: newsTurn({ status: 'interrupted', reply: 'half' }), stopped: 'its spending cap was reached' });
  const goes = resultMessage({ ...newsBase, key: 'acp:z-3', title: 'Count words', label: 'Custom · M', turn: newsTurn({ status: 'failed', reply: 'You’ve hit your limit' }), error: 'You’ve hit your limit', after: { goes: 'account', to: 'Work 2' } });
  const got = childRepliesOf([reply, stopped, goes].join('\n\n'))!;
  assert.equal(got.length, 3);
  assert.deepEqual(got[0], { ...newsWho, ended: 'replied', text: 'Twelve papers.\n\nTwo are disputed.' });
  assert.deepEqual(got[1], { title: 'Check links', key: 'claude:y-2', label: newsBase.label, ended: 'stopped', why: 'its spending cap was reached', text: 'half' });
  assert.deepEqual(got[2], { title: 'Count words', key: 'acp:z-3', label: 'Custom · M', ended: 'continues', why: 'with Work 2, an account with usage left', text: '' });
  // Whichever order they came in.
  assert.deepEqual(childRepliesOf([goes, reply].join('\n\n'))!.map((r) => r.ended), ['continues', 'replied']);
});

test('childRepliesOf: a line of a reply that starts like a head but is none stays that reply’s own words', () => {
  const text = 'Notes:\n[Reply from the Hydor subagent "x" is what I would expect to see]\n[The Hydor subagent "Z" (acp:z, M) did well]\nEnd.';
  const reply = resultMessage({ ...newsBase, turn: newsTurn({ reply: text }) });
  const other = resultMessage({ ...newsBase, key: 'claude:y-2', title: 'Other', turn: newsTurn({ reply: 'Second.' }) });
  const got = childRepliesOf(`${reply}\n\n${other}`)!;
  assert.equal(got.length, 2);
  assert.equal(got[0].text, text);
  assert.equal(got[1].title, 'Other');
  assert.equal(childRepliesOf(reply)!.length, 1);
});

test('childRepliesOf: one that runs again a tier up says which, and why, and what follows (the new subagent and its tier)', () => {
  const again = '[The Hydor subagent "T" (claude:x) on Standard fell short: its tests were not run. It runs again on Best.]\nStarted Hydor subagent claude:y: "T" (Claude Code · opus, tier Best).\nIt works on its own now.';
  assert.deepEqual(childRepliesOf(again), [{ title: 'T', key: 'claude:x', label: 'Standard', ended: 'again', why: 'its tests were not run', next: { key: 'claude:y', tier: 'Best' }, text: '' }]);
  assert.equal(isChildNews(again), true);
  // After a reply in one message.
  const reply = resultMessage({ ...newsBase, turn: newsTurn({ reply: 'Done.' }) });
  const got = childRepliesOf(`${reply}\n\n${again}`)!;
  assert.deepEqual(got.map((r) => r.ended), ['replied', 'again']);
  assert.equal(got[1].next?.key, 'claude:y');
});

test('childRepliesOf: a subagent whose account was signed out, or its Claude subscription refused, carries on', () => {
  const out = '[The Hydor subagent "T" (claude:x, Claude Code · claude-sonnet-5-5) found its account signed out and carries on with Work 2, an account that is signed in.]\n(Its reply comes when it finishes.)';
  assert.deepEqual(childRepliesOf(out), [{ title: 'T', key: 'claude:x', label: 'Claude Code · claude-sonnet-5-5', ended: 'continues', why: 'with Work 2, an account that is signed in', text: '' }]);
  // As the app writes both.
  const failed = { ...newsBase, turn: newsTurn({ status: 'failed', reply: 'Not logged in · Please run /login' }), error: 'Not logged in' };
  const signedOut = resultMessage({ ...failed, after: { goes: 'account', to: 'Work 2', signedOut: true } });
  assert.match(signedOut, /found its account signed out and carries on/);
  assert.deepEqual(childRepliesOf(signedOut), [{ ...newsWho, ended: 'continues', why: 'with Work 2, another account', text: '' }]);
  const noPlan = resultMessage({ ...failed, after: { goes: 'account', to: 'Work 2', subscriptionRefused: true } });
  assert.match(noPlan, /could not use its Claude subscription and carries on/);
  assert.equal(childRepliesOf(noPlan)![0].ended, 'continues');
  const refused = '[The Hydor subagent "T" (claude:x, Claude Code · claude-sonnet-5-5) could not use its Claude subscription and carries on with API credit.]';
  assert.equal(childRepliesOf(refused)![0].ended, 'continues');
  assert.equal(isChildNews(refused), true);
});

test('a refused Claude subscription: the parent hears it carries on by itself on another account, or with API credit, and reads it back as a notice', () => {
  const failed = { ...newsBase, turn: newsTurn({ status: 'failed', reply: 'Claude Code can’t use your Claude subscription' }), error: 'Claude Code can’t use your Claude subscription' };
  const head = `[The Hydor subagent "${newsBase.title}" (${newsBase.key}, ${newsBase.label}) could not use its Claude subscription and carries on`;
  const tail = `\n(Its reply comes when it finishes, so there is no need to start its work again. child_sessions shows how it stands; the user can open it at ${newsBase.link}.)`;
  const now = Date.UTC(2026, 10, 17, 3, 0);
  const at = Date.UTC(2026, 10, 17, 9, 1);
  const resume = resultMessage({ ...failed, after: { goes: 'resume', at, subscriptionRefused: true } }, now);
  assert.equal(resume.startsWith(`${head} by itself on another account with usage left, at 09:01 UTC on 17 November (in about 6 hours).]`), true, resume);
  assert.equal(resume.endsWith(tail), true);
  const credit = resultMessage({ ...failed, after: { goes: 'credit', subscriptionRefused: true } }, now);
  assert.equal(credit.startsWith(`${head} with API credit, as no other account has usage left.]`), true, credit);
  assert.equal(credit.endsWith(tail), true);
  // The usage limit's own wording stays for a limit.
  const limit = resultMessage({ ...failed, after: { goes: 'resume', at } }, now);
  assert.match(limit, /reached a usage limit and carries on by itself when the limit lifts, at 09:01 UTC/);
  assert.match(resultMessage({ ...failed, after: { goes: 'credit' } }), /reached a usage limit and carries on with API credit, as every account is at its limit\./);
  // A subscriptionRefused of 'on' says nothing more than it carries on.
  assert.match(resultMessage({ ...failed, after: { goes: 'on' } }), /reached a usage limit and carries on\.\]/);
  // The parent's conversation reads both as "carries on" notices, with nothing it wrote.
  assert.deepEqual(childRepliesOf(resume), [{ ...newsWho, ended: 'continues', why: 'by itself on another account with usage left, at 09:01 UTC on 17 November (in about 6 hours)', text: '' }]);
  assert.deepEqual(childRepliesOf(credit), [{ ...newsWho, ended: 'continues', why: 'with API credit, as no other account has usage left', text: '' }]);
  assert.equal(isChildNews(resume), true);
  assert.equal(isChildNews(credit), true);
});

test('childRepliesOf: a person’s message, or anything that only looks like news, is none', () => {
  assert.equal(childRepliesOf('Please look at the logs too'), null);
  assert.equal(childRepliesOf('[Reply from me] hello'), null);
  assert.equal(childRepliesOf('[Reply from the Hydor subagent "x"'), null, 'a head that is not whole');
  assert.equal(isChildNews('Please look at the logs too'), false);
  const quoted = 'Look at this:\n[Reply from the Hydor subagent "T" (claude:x, C)]\nDone.';
  assert.equal(isChildNews(quoted), false, 'only a message that begins with the news is news');
  assert.equal(childRepliesOf(quoted), null, 'a person quotes one');
  assert.equal(isChildNews(''), false);
});

test('a long reply is summed up while it is checked: the report still holds the summary when the check passes', async () => {
  const k = leadKey('sum1');
  await call(k, 'start_child_session', { brief: 'Write the appendix.', tier: 'standard', title: 'Appendix' });
  const a = newest();
  const long = `Appendix:\n${'word '.repeat(LONG_REPLY / 4)}`;
  finish(a, long);
  const before = asked.length;
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  const m = sessions.delivered.at(-1)!.text;
  assert.match(m, /^\[Reply from the Hydor subagent "Appendix"/);
  assert.match(m, /Its reply is long \([\d,]+ characters\), so here is a summary\./);
  assert.match(m, /SUMMARY: three files changed, tests pass\.$/);
  const calls = asked.slice(before);
  assert.equal(calls.length, 2, 'the summary and the check were both asked, once');
  assert.ok(calls.some((c) => c.startsWith('Appendix:')), 'the reply was summed up');
  assert.deepEqual(childRepliesOf(m)![0].summaryOf, long.trim().length);
});

test('a long reply’s summary is asked for while its check still runs; one that comes after the check is waited for', async () => {
  const k = leadKey('sum3');
  await call(k, 'start_child_session', { brief: 'Write the appendix.', tier: 'standard', title: 'Appendix' });
  const a = newest();
  const log: string[] = [];
  let summing!: () => void;
  const asks = new Promise<void>((r) => (summing = r));
  let checked!: () => void;
  const check = new Promise<void>((r) => (checked = r));
  const atMost = (p: Promise<void>) => Promise.race([p.then(() => true), new Promise<boolean>((r) => setTimeout(() => r(false), 2000).unref())]);
  // The check's answer waits for the summary to be asked, the summary's for the check's answer to have gone (2 s each at most).
  onCheck = async () => {
    const came = await atMost(asks);
    log.push(came ? 'checked, the summary asked for already' : 'checked, no summary asked for');
    setTimeout(checked, 60);
  };
  onSummary = async () => {
    summing();
    log.push((await atMost(check)) ? 'summed up after the check' : 'summed up, no check asked for');
  };
  try {
    finish(a, `Appendix:\n${'word '.repeat(LONG_REPLY / 4)}`);
    await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  } finally {
    onCheck = onSummary = undefined;
  }
  assert.deepEqual(log, ['checked, the summary asked for already', 'summed up after the check']);
  assert.match(sessions.delivered.at(-1)!.text, /^\[Reply from the Hydor subagent "Appendix"[^]*SUMMARY: three files changed, tests pass\.$/);
});

test('a short reply is checked and not summed up', async () => {
  const k = leadKey('sum4');
  await call(k, 'start_child_session', { brief: 'Count the words.', tier: 'standard', title: 'Count words' });
  const a = newest();
  finish(a, '42 words.');
  const before = asked.length;
  await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
  assert.equal(asked.length - before, 1, 'the check alone');
  const [r] = childRepliesOf(sessions.delivered.at(-1)!.text)!;
  assert.equal(r.text, '42 words.');
  assert.equal(r.summaryOf, undefined);
});

test('a long reply that fails its check: the step-up message goes to the lead, not the summary', async () => {
  const k = leadKey('sum2');
  await call(k, 'start_child_session', { brief: 'Write the appendix.', tier: 'quick', title: 'Appendix' });
  const a = newest();
  verdict = '{"pass": false, "why": "it never reached the tables"}';
  // The summary is still being written when the check fails: it is not waited for.
  let write!: () => void;
  onSummary = () => new Promise<void>((r) => {
    write = r;
    setTimeout(r, 2000).unref();
  });
  try {
    finish(a, `Appendix:\n${'word '.repeat(LONG_REPLY / 4)}`);
    const made = sessions.created.length;
    const told = sessions.delivered.length;
    await reportTurn(deps, { key: a, startedAt: Date.now() - 1000, external: false });
    write();
    await new Promise((r) => setTimeout(r, 60));
    assert.equal(sessions.delivered.length, told + 1, 'one message: the summary that came later is let go');
    assert.equal(sessions.created.length, made + 1, 'it runs again one tier up');
    const m = sessions.delivered.at(-1)!.text;
    assert.match(m, /on Quick fell short: it never reached the tables\. It runs again on Standard\.\]\nStarted Hydor subagent/);
    assert.doesNotMatch(m, /SUMMARY|Its reply is long/);
    const [r] = childRepliesOf(m)!;
    assert.equal(r.ended, 'again');
    assert.equal(r.why, 'it never reached the tables');
    assert.equal(r.next?.key, newest());
    assert.equal(r.summaryOf, undefined);
  } finally {
    onSummary = undefined;
    verdict = '{"pass": true, "why": "it does the job"}';
  }
});

// ---- Grok Build and Antigravity CLI lead subagents of their own program ------------------------------------

const AGY_LIST = agyModels(
  [
    'gemini-4-neon-high\tGemini 4 Neon (High)',
    'gemini-4-neon-xhigh\tGemini 4 Neon (XHigh)',
    'gemini-4-neon-medium\tGemini 4 Neon (Medium)',
    'gemini-4-neon-low\tGemini 4 Neon (Low)',
    'gemini-4-carbon-medium\tGemini 4 Carbon (Medium)',
    'gemini-4-carbon-high\tGemini 4 Carbon (High)',
    'gemini-4-carbon-low\tGemini 4 Carbon (Low)',
    'gemini-4-hydrogen-high\tGemini 4 Hydrogen (High)',
    'gemini-4-hydrogen-xhigh\tGemini 4 Hydrogen (XHigh)',
    'gemini-4-hydrogen-medium\tGemini 4 Hydrogen (Medium)',
    'gemini-4-hydrogen-low\tGemini 4 Hydrogen (Low)',
    'gemini-pro-orchestrator-neon\tOrchestrator (Neon)',
    'gemini-pro-orchestrator\tOrchestrator (Carbon)',
  ].join('\n'),
);
const GROK_LIST = [
  { value: 'grok-4.7', label: 'Grok 4.7', efforts: ['low', 'medium', 'high', 'xhigh'], isDefault: true },
  { value: 'grok-4.6', label: 'Grok 4.6', efforts: ['low', 'medium', 'high', 'xhigh'] },
];

/** A lead on Antigravity CLI or Grok Build (the preset saved, its models noted), thinking with a model at an effort. */
const programLead = (n: string, acpAgent: 'antigravity' | 'grok', o: { model?: string; effort?: string; mode?: string; auto?: boolean } = {}) => {
  saveAcpAgent(db, ACP_PRESETS.find((a) => a.id === acpAgent)!);
  noteModels(db, 'antigravity', AGY_LIST);
  noteModels(db, 'grok', GROK_LIST);
  const key = `acp:${acpAgent}-${n}`;
  sessions.add(key, {
    agent: 'acp',
    acpAgent,
    model: o.model ?? (acpAgent === 'grok' ? 'grok-4.7' : 'gemini-4-neon'),
    effort: o.effort,
    live: 'working',
    mode: o.mode ?? (acpAgent === 'grok' ? 'agent' : 'accept-edits'),
    title: 'Lead',
    items: [user('Ship the release')],
  });
  if (o.auto) setSessionExtra(db, key, { auto: true });
  return key;
};

test('modes of Antigravity CLI and Grok Build: the same program keeps the parent’s own mode; across programs, never freer', () => {
  // The same ACP program: the parent’s own mode, whatever it is called.
  assert.equal(childMode({ family: 'acp:grok', mode: 'edits' }, 'acp:grok'), 'edits');
  // A mode of Grok Build’s that is not one of the app’s (it lists none of its own) is ask, for the same program too.
  assert.equal(childMode({ family: 'acp:grok', mode: 'whatever' }, 'acp:grok'), 'default');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'accept-edits' }, 'acp:antigravity'), 'accept-edits');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'plan' }, 'acp:antigravity'), 'plan');
  // No mode of the lead's said yet: ask, which is where a Grok Build session starts.
  assert.equal(childMode({ family: 'acp:grok', mode: undefined }, 'acp:grok'), 'default');
  // Their own among the app’s (agents/acp-modes.ts): Bypass and Auto, and Grok Build’s Accept edits.
  for (const m of ['bypass', 'auto', 'default', 'plan']) assert.equal(childMode({ family: 'acp:antigravity', mode: m }, 'acp:antigravity'), m);
  for (const m of ['bypass', 'edits', 'default', 'plan']) assert.equal(childMode({ family: 'acp:grok', mode: m }, 'acp:grok'), m);
  // Antigravity CLI's modes sit in the scale: accept-edits is as free as Claude Code's acceptEdits, plan as plan.
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'accept-edits' }, 'claude'), 'acceptEdits');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'auto' }, 'claude'), 'auto');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'bypass' }, 'claude'), 'bypassPermissions');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'bypass' }, 'codex'), 'full');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'bypass' }, 'custom'), 'full');
  assert.equal(childMode({ family: 'acp:grok', mode: 'bypass' }, 'claude'), 'bypassPermissions');
  assert.equal(childMode({ family: 'acp:grok', mode: 'bypass' }, 'codex'), 'full');
  assert.equal(childMode({ family: 'acp:grok', mode: 'edits' }, 'claude'), 'acceptEdits');
  assert.equal(childMode({ family: 'acp:grok', mode: 'plan' }, 'claude'), 'plan');
  // From the others to theirs: the freest of theirs that is no freer than the parent’s.
  assert.equal(childMode({ family: 'claude', mode: 'bypassPermissions' }, 'acp:antigravity'), 'bypass');
  assert.equal(childMode({ family: 'claude', mode: 'bypassPermissions' }, 'acp:grok'), 'bypass');
  assert.equal(childMode({ family: 'codex', mode: 'full' }, 'acp:antigravity'), 'bypass');
  assert.equal(childMode({ family: 'codex', mode: 'full' }, 'acp:grok'), 'bypass');
  assert.equal(childMode({ family: 'custom', mode: 'full' }, 'acp:grok'), 'bypass');
  assert.equal(childMode({ family: 'custom', mode: 'auto' }, 'acp:antigravity'), 'auto');
  assert.equal(childMode({ family: 'claude', mode: 'auto' }, 'acp:antigravity'), 'auto');
  assert.equal(childMode({ family: 'claude', mode: 'acceptEdits' }, 'acp:antigravity'), 'accept-edits');
  assert.equal(childMode({ family: 'claude', mode: 'acceptEdits' }, 'acp:grok'), 'edits');
  // Grok Build has no Auto: an Auto parent gets its Accept edits, never freer than the parent.
  assert.equal(childMode({ family: 'custom', mode: 'auto' }, 'acp:grok'), 'edits');
  assert.equal(childMode({ family: 'claude', mode: 'default' }, 'acp:grok'), 'default');
  assert.equal(childMode({ family: 'claude', mode: 'default' }, 'acp:antigravity'), 'default');
  // Plan both ways.
  assert.equal(childMode({ family: 'claude', mode: 'plan' }, 'acp:antigravity'), 'plan');
  assert.equal(childMode({ family: 'claude', mode: 'plan' }, 'acp:grok'), 'plan');
  assert.equal(childMode({ family: 'codex', mode: 'plan' }, 'acp:grok'), 'plan');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'plan' }, 'codex'), 'plan');
  assert.equal(childMode({ family: 'acp:grok', mode: 'plan' }, 'custom'), 'plan');
  assert.equal(childMode({ family: 'acp:grok', mode: 'plan' }, 'acp:antigravity'), 'plan');
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'plan' }, 'acp:grok'), 'plan');
  // A mode not known is ask: for them and from them.
  assert.equal(childMode({ family: 'acp:grok', mode: 'agent' }, 'claude'), 'default', 'a mode not known is ask');
  assert.equal(childMode({ family: 'acp:grok', mode: 'agent' }, 'acp:antigravity'), 'default');
  assert.equal(childMode({ family: 'acp:grok', mode: 'agent' }, 'acp:grok'), 'default');
  assert.equal(childMode({ family: 'acp:grok', mode: 'never-heard' }, 'codex'), 'read-only');
  // A mode of another program’s family that this one does not have: the freest of its own no freer than the parent's.
  assert.equal(childMode({ family: 'acp:antigravity', mode: 'never-heard' }, 'acp:antigravity'), 'default');
  // Another ACP program, whose modes are not known here: its own default, from any parent.
  assert.equal(childMode({ family: 'claude', mode: 'bypassPermissions' }, 'acp:gemini'), undefined);
  assert.equal(childMode({ family: 'acp:grok', mode: 'bypass' }, 'acp:gemini'), undefined);
  assert.equal(modeFamily('acp', 'antigravity'), 'acp:antigravity');
  assert.equal(modeFamily('acp', 'grok'), 'acp:grok');
  assert.equal(modeFamily('acp', 'console'), 'custom');
  assert.equal(modeFamily('acp'), null);
  assert.equal(modeFamily('claude'), 'claude');
  assert.equal(modeFamily('codex'), 'codex');
});

test('neverAsks: Bypass of Antigravity CLI and of Grok Build, with Claude Code’s, Codex’s and Custom’s, and no other mode', () => {
  for (const family of ['acp:antigravity', 'acp:grok']) {
    assert.equal(neverAsks(family, 'bypass'), true, family);
    for (const m of ['default', 'accept-edits', 'edits', 'auto', 'plan', 'agent', 'whatever', undefined]) assert.equal(neverAsks(family, m), false, `${family} ${m}`);
  }
  assert.equal(neverAsks('claude', 'bypassPermissions'), true);
  assert.equal(neverAsks('codex', 'full'), true);
  assert.equal(neverAsks('custom', 'full'), true);
  // The names of the one are no way to never ask in another.
  assert.equal(neverAsks('claude', 'bypass'), false);
  assert.equal(neverAsks('acp:grok', 'full'), false);
  assert.equal(neverAsks('acp:antigravity', 'bypassPermissions'), false);
  assert.equal(neverAsks('acp:gemini', 'bypass'), false, 'an ACP agent whose modes are not known');
  assert.equal(neverAsks(null, 'bypass'), false);
  // How free: Accept edits and Auto of Antigravity CLI sit where Claude Code’s do.
  assert.equal(modeLevel('acp:antigravity', 'accept-edits'), modeLevel('claude', 'acceptEdits'));
  assert.equal(modeLevel('acp:antigravity', 'auto'), modeLevel('claude', 'auto'));
  assert.equal(modeLevel('acp:grok', 'edits'), modeLevel('claude', 'acceptEdits'));
  assert.equal(modeLevel('acp:grok', 'plan'), modeLevel('claude', 'plan'));
});

test('an Antigravity CLI lead’s subagent: its own program and the tier’s model at the tier’s effort, in the lead’s mode, said by name in the card', async () => {
  const k = programLead('a', 'antigravity', { effort: 'high' });
  const quick = await call(k, 'start_child_session', { brief: 'List the commits since the last release.', tier: 'quick', title: 'Commits' });
  let o = sessions.created.at(-1)!;
  assert.deepEqual([o.agent, o.acpAgent, o.model, o.effort, o.subagent], ['acp', 'antigravity', 'gemini-4-hydrogen', 'low', true]);
  assert.equal(o.mode, 'accept-edits', 'the lead’s own');
  assert.equal(o.person, undefined);
  assert.deepEqual(o.extra!.parent, k);
  const d = notesOf(db, k, 'child').at(-1)!.data as ChildNote;
  assert.equal(d.label, 'Antigravity CLI · Gemini 4 Hydrogen · Quick');
  assert.equal(d.tier, 'quick');
  assert.match(quick, /Quick/);
  // No tier in a team: Standard, which is Neon at medium.
  await call(k, 'start_child_session', { brief: 'Add the --json flag to the export command as specified.' });
  o = sessions.created.at(-1)!;
  assert.deepEqual([o.acpAgent, o.model, o.effort, o.mode], ['antigravity', 'gemini-4-neon', 'medium', 'accept-edits']);
  assert.equal((notesOf(db, k, 'child').at(-1)!.data as ChildNote).tier, 'standard');
  // Best: Neon at high. The lead is at high on Neon (Best): never a tier above its own.
  await call(k, 'start_child_session', { brief: 'Design the whole thing.', tier: 'max' });
  o = sessions.created.at(-1)!;
  assert.deepEqual([o.model, o.effort], ['gemini-4-neon', 'high'], 'a lead on Best hands out Best at most');
  assert.deepEqual((tool(k, 'start_child_session').inputSchema as any).properties.tier.enum, ['quick', 'standard', 'best']);
  // A model named wins over the tier, and has no effort of the tier's.
  await call(k, 'start_child_session', { brief: 'Same, on Carbon.', model: 'gemini-4-carbon' });
  o = sessions.created.at(-1)!;
  assert.deepEqual([o.acpAgent, o.model, o.effort], ['antigravity', 'gemini-4-carbon', undefined]);
  assert.equal((notesOf(db, k, 'child').at(-1)!.data as ChildNote).label, 'Antigravity CLI · Gemini 4 Carbon', 'a model named has no tier to say');
  // The lead's mode follows it: never freer than its own, and the program's own name for it.
  const plan = programLead('b', 'antigravity', { mode: 'plan' });
  await call(plan, 'start_child_session', { brief: 'Read the code and say how it works.', tier: 'quick' });
  assert.equal(sessions.created.at(-1)!.mode, 'plan');
});

test('an Antigravity CLI lead’s tool: says its program, and that a subagent its limit stopped gets its work again from the lead; a Claude Code lead’s says it carries on', () => {
  const k = programLead('c', 'antigravity', { effort: 'high' });
  const t = tool(k, 'start_child_session').description;
  assert.match(t, /It runs on Antigravity CLI, the program the user picked for this session, with its tier’s model\./);
  assert.match(t, /never because a usage limit stops Antigravity CLI \(wait for it to lift: a Hydor subagent the limit stopped gets its work again from you then, with message_child\)/);
  assert.doesNotMatch(t, /the limit stopped carries on then/);
  const c = tool(leadKey('desc'), 'start_child_session').description;
  assert.match(c, /\(wait for it to lift: a Hydor subagent the limit stopped carries on then\)/);
  assert.doesNotMatch(c, /message_child\)/);
  // Grok Build's own is waited out as the others': it carries on.
  const g = tool(programLead('c', 'grok', { effort: 'high' }), 'start_child_session').description;
  assert.match(g, /It runs on Grok Build, the program the user picked/);
  assert.match(g, /the limit stopped carries on then/);
});

test('a model its program lists stays with the program, though Custom has a model of that name too; a Claude Code lead’s goes to Custom when asked to', async () => {
  const neon: AgentModel = { id: 'openrouter/google/gemini-4-neon', label: 'Google: Gemini 4 Neon', provider: 'openrouter', baseUrl: `http://127.0.0.1:${port}`, model: 'google/gemini-4-neon', tools: 'native' };
  fs.writeFileSync(AGENT_FILE, JSON.stringify({ models: [...MODELS, neon] }));
  try {
    const k = programLead('d', 'antigravity', { effort: 'high' });
    await call(k, 'start_child_session', { brief: 'Check the numbers in the report.', model: 'gemini-4-neon' });
    let o = sessions.created.at(-1)!;
    assert.deepEqual([o.agent, o.acpAgent, o.model], ['acp', 'antigravity', 'gemini-4-neon'], 'Antigravity CLI lists it itself');
    // Custom's own id, or by asking for Custom: still Custom.
    noteAsked(db, k, 'Send the Custom model Gemini 4 Neon through Custom for this part.');
    await call(k, 'start_child_session', { brief: 'Same, by its exact id.', model: 'openrouter/google/gemini-4-neon' });
    o = sessions.created.at(-1)!;
    assert.deepEqual([o.agent, o.acpAgent, o.model], ['acp', 'console', 'openrouter/google/gemini-4-neon']);
    // From Claude Code, which has no such model: Custom's.
    const c = leadKey('neon');
    noteAsked(db, c, 'Send the Custom model Gemini 4 Neon through Custom for this part.');
    await call(c, 'start_child_session', { brief: 'Check the numbers in the report.', model: 'gemini-4-neon' });
    o = sessions.created.at(-1)!;
    assert.deepEqual([o.agent, o.acpAgent, o.model], ['acp', 'console', 'openrouter/google/gemini-4-neon']);
  } finally {
    fs.writeFileSync(AGENT_FILE, JSON.stringify({ models: MODELS }));
  }
});

test('a Grok Build lead’s subagent: Grok 4.7 at the tier’s effort, in its own program, said by name in the card', async () => {
  const k = programLead('e', 'grok', { effort: 'xhigh', mode: 'edits' });
  await call(k, 'start_child_session', { brief: 'List the commits since the last release.', tier: 'quick', title: 'Commits' });
  let o = sessions.created.at(-1)!;
  assert.deepEqual([o.agent, o.acpAgent, o.model, o.effort, o.subagent], ['acp', 'grok', 'grok-4.7', 'low', true]);
  assert.equal(o.mode, 'edits', 'the lead’s own mode');
  const d = notesOf(db, k, 'child').at(-1)!.data as ChildNote;
  assert.equal(d.label, 'Grok Build · Grok 4.7 · Quick');
  await call(k, 'start_child_session', { brief: 'Do the part as specified.' });
  o = sessions.created.at(-1)!;
  assert.deepEqual([o.model, o.effort], ['grok-4.7', 'medium'], 'Standard');
  assert.deepEqual({ tier: (sessionExtra(db, newest()).stepUp as any).tier, max: (sessionExtra(db, newest()).stepUp as any).max }, { tier: 'standard', max: 'max' }, 'it may be run again a tier up when its reply fails the check');
  // Max for the lead on Max itself.
  await call(k, 'start_child_session', { brief: 'Prove it.', tier: 'max' });
  o = sessions.created.at(-1)!;
  assert.deepEqual([o.model, o.effort], ['grok-4.7', 'xhigh']);
});

test('a subagent’s reply goes to its lead as news: deliverOrQueue(…, { news: true }); what the lead sends it does not', async () => {
  const k = programLead('f', 'antigravity', { effort: 'high' });
  await call(k, 'start_child_session', { brief: 'Write the summary.', tier: 'quick', title: 'Summary' });
  const child = newest();
  verdict = '{"pass": true, "why": "it does the job"}';
  finish(child, 'The summary is written.');
  const n = sessions.delivered.length;
  await reportTurn(deps, { key: child, startedAt: Date.now() - 1000, external: false });
  assert.equal(sessions.delivered.length, n + 1);
  const m = sessions.delivered.at(-1)!;
  assert.equal(m.key, k);
  assert.equal(m.news, true);
  assert.match(m.text, /The summary is written\.$/);
  assert.equal(m.lead, undefined);
  // The lead's own message to it is the lead's: no news.
  await call(k, 'message_child', { key: child, text: 'Add a total row.' });
  const sent = [...sessions.delivered, ...sessions.queued.map((q) => ({ ...q, lead: undefined, news: undefined }))].filter((x) => x.key === child).at(-1)!;
  assert.equal(sent.news, undefined);
});

test('what the main agent of Grok Build and Antigravity CLI is told of subagents: the team, and what each costs beside it; not with the team off', () => {
  noteModels(db, 'antigravity', AGY_LIST);
  noteModels(db, 'grok', GROK_LIST);
  const told = (o: { acpAgent: string; model?: string; extra?: Record<string, unknown> }) => spawnOf({ agent: 'acp', ...o });
  // One model on every tier (Grok 4.7 at four efforts): no price tells what a subagent saves, its lower effort does.
  const g = told({ acpAgent: 'grok', model: 'grok-4.7' })!.instructions[0];
  assert.match(g, /^# Working with subagents\n/);
  assert.match(g, /one on quick or standard thinks with your own model at less effort, which costs less\./);
  assert.doesNotMatch(g, /one on quick costs/);
  assert.equal(g, teamInstructions({ costs: { quick: SAME_MODEL, standard: SAME_MODEL } }));
  // Neon leads on Hydrogen (Quick) and Neon at less effort (Standard): Hydrogen's cost beside Neon's when known, else in words.
  const a = told({ acpAgent: 'antigravity', model: 'gemini-4-neon' })!.instructions[0];
  assert.match(a, /^# Working with subagents\n/);
  assert.match(a, /one on quick costs a small fraction of what you do, one on standard clearly less than you\./);
  setPriceOverrides(db, { 'test-model': { input: 10, output: 30 }, 'gemini-4-neon': { input: 2, output: 10 }, 'gemini-4-hydrogen': { input: 0.1, output: 0.4 } });
  try {
    assert.match(told({ acpAgent: 'antigravity', model: 'gemini-4-neon' })!.instructions[0], /one on quick costs about 1\/25 of what you do, one on standard less than you do \(your own model at less effort\)\./);
  } finally {
    setPriceOverrides(db, { 'test-model': { input: 10, output: 30 } });
  }
  // Told by a lead on Hydrogen too? No: it leads on a tier below Best.
  assert.equal(told({ acpAgent: 'antigravity', model: 'gemini-4-hydrogen', extra: {} }), undefined, 'at no effort Hydrogen is Quick');
  // On Automatic: told of stepping up as every program is.
  assert.match(told({ acpAgent: 'antigravity', model: 'gemini-4-neon', extra: { auto: true } })!.instructions[0], /call step_up_session/);
  assert.match(told({ acpAgent: 'grok', model: 'grok-4.7', extra: { auto: true } })!.instructions[0], /call step_up_session/);
  // Not with the team off, nor in a swarm.
  setTeam(db, { on: false });
  try {
    assert.equal(told({ acpAgent: 'grok', model: 'grok-4.7' }), undefined);
    assert.equal(told({ acpAgent: 'antigravity', model: 'gemini-4-neon' }), undefined);
  } finally {
    setTeam(db, { on: true });
  }
  assert.equal(told({ acpAgent: 'grok', model: 'grok-4.7', extra: { swarm: true } }), undefined);
  assert.equal(told({ acpAgent: 'gemini', model: 'x' }), undefined, 'a program without tiers');
});

test('teamInstructions: what subagents cost says one sentence when both tiers are the lead’s own model; mixed or missing, as before', () => {
  assert.equal(SAME_MODEL, 'less than you do (your own model at less effort)');
  const both = teamInstructions({ costs: { quick: SAME_MODEL, standard: SAME_MODEL } });
  assert.match(both, /: one on quick or standard thinks with your own model at less effort, which costs less\.\n/);
  assert.doesNotMatch(both, /costs less than you do/);
  // One of them on another model: each in its own words.
  assert.match(teamInstructions({ costs: { quick: 'about 1/40 of what you do', standard: SAME_MODEL } }), /one on quick costs about 1\/40 of what you do, one on standard less than you do \(your own model at less effort\)\./);
  assert.match(teamInstructions({ costs: { quick: SAME_MODEL, standard: 'about half of what you do' } }), /one on quick costs less than you do \(your own model at less effort\), one on standard about half of what you do\./);
  assert.match(teamInstructions({ costs: { quick: 'about 1/40 of what you do', standard: 'about half of what you do' } }), /one on quick costs about 1\/40 of what you do, one on standard about half of what you do\./);
  // Only one known, or none: in words alone.
  for (const costs of [{ quick: SAME_MODEL }, { standard: SAME_MODEL }, { quick: 'about half of what you do' }, {}, undefined]) {
    assert.match(teamInstructions({ costs }), /one on quick costs a small fraction of what you do, one on standard clearly less than you\./, JSON.stringify(costs));
  }
  assert.equal(teamInstructions(), teamInstructions({}));
});

test('step_up_session on an Antigravity CLI lead started on Automatic: Carbon at high, from its next turn; woken as news', async () => {
  const k = programLead('g', 'antigravity', { effort: 'high', auto: true });
  assert.ok(children.tools!(ctxOf(k)).some((t) => t.name === 'step_up_session'));
  const n = sessions.delivered.length;
  const out = await call(k, 'step_up_session', { why: 'the proof has a gap I cannot close' });
  assert.deepEqual(sessions.moved.at(-1), { key: k, tier: 'max', pick: { model: 'gemini-4-carbon', effort: 'high' }, why: { event: 'stepUp', why: 'the proof has a gap I cannot close' } });
  assert.match(out, /^From your next turn you think with Gemini 4 Carbon\. End this turn now/);
  assert.equal(sessions.delivered.length, n + 1);
  const wake = sessions.delivered.at(-1)!;
  assert.equal(wake.key, k);
  assert.equal(wake.text, '[You now think with Gemini 4 Carbon. Carry on with the task from where you stopped.]');
  assert.equal(wake.news, true);
  // The same for Grok Build: its one model at xhigh.
  const g = programLead('h', 'grok', { effort: 'high', auto: true });
  const out2 = await call(g, 'step_up_session', { why: 'no cause found' });
  assert.match(out2, /^From your next turn you think with Grok 4\.7 · xhigh\. End this turn now/);
  assert.equal(sessions.moved.at(-1)!.key, g);
  assert.deepEqual(sessions.moved.at(-1)!.pick, { model: 'grok-4.7', effort: 'xhigh' });
  assert.equal(sessions.delivered.at(-1)!.news, true);
  // Custom takes it at once and is not woken.
  const m = sessions.delivered.length;
  const cu = 'acp:agy-custom-lead';
  sessions.add(cu, { agent: 'acp', acpAgent: 'console', model: 'ollama/llama3', live: 'working', mode: 'edits', title: 'Custom lead', items: [user('x')] });
  setSessionExtra(db, cu, { auto: true });
  setTiers(db, { console: { best: { model: 'ollama/llama3' }, max: { model: 'openrouter/qwen/qwen3-coder' } } });
  try {
    await call(cu, 'step_up_session', { why: 'harder than it looked' });
    assert.equal(sessions.delivered.length, m, 'Custom is not woken');
  } finally {
    setTiers(db, null);
  }
});

// ---- run ---------------------------------------------------------------------------------------------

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
srv.close();
fs.rmSync(tmp, { recursive: true, force: true });
