// Script test for what an ACP agent other than Custom (Antigravity CLI, Grok Build) asks the app before it uses the app's own tools,
// and for the model and effort set between turns (AcpLive.ownTools, the request to go ahead, configureNext), against a fake agent behind
// a fake runner that keeps every line the app writes.
// Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/agents/acp-own-tools-test.ts && CUDA_VISIBLE_DEVICES= DATA_DIR=/tmp/hydor-test-acp-own-tools node dist/dev/acp-own-tools-test.js
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AcpAgentDef } from '../../shared/types.ts';
import { AcpLive, CONSOLE_ID } from './acp.ts';

type Json = Record<string, any>;

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-acp-own-tools-'));
const agyDef: AcpAgentDef = { id: 'antigravity', name: 'Antigravity CLI', command: 'agy', args: ['acp'] };
const grokDef: AcpAgentDef = { id: 'grok', name: 'Grok Build', command: 'grok', args: ['agent', 'stdio'] };
const customDef: AcpAgentDef = { id: CONSOLE_ID, name: 'Custom', command: 'hydor', args: [] };

const option = (id: string, category: string | undefined, current: string, values: string[]) => ({ id, name: id, ...(category ? { category } : {}), type: 'select', currentValue: current, options: values.map((v) => ({ value: v, name: v })) });
const OPTIONS = () => [option('model', 'model', 'gemini-4-neon', ['gemini-4-neon', 'gemini-4-carbon', 'gemini-4-hydrogen']), option('thought_level', 'thought_level', 'high', ['low', 'medium', 'high', 'xhigh']), option('mode', 'mode', 'default', ['default', 'accept-edits', 'plan'])];

/**
 * A fake agent. Every line the app writes is kept in `wrote`. A prompt is answered when `endTurn()` is called (the turn runs until
 * then); `hold.set` keeps an answer to set_config_option back until `release()`, `refuse` makes the agent refuse it.
 */
function fake() {
  const runner: any = new EventEmitter();
  runner.meta = { runId: 'run1' };
  runner.stop = () => {};
  const wrote: Json[] = [];
  const state = { prompts: [] as Json[], hold: false, refuse: false };
  let options = OPTIONS();
  let promptId: string | number | undefined;
  const held: (() => void)[] = [];
  const send = (m: Json) => setImmediate(() => runner.emit('line', JSON.stringify({ jsonrpc: '2.0', ...m }), false));
  runner.writeLine = (m: Json) => {
    wrote.push(m);
    if (m.id == null || !m.method) return;
    switch (m.method) {
      case 'initialize':
        return send({ id: m.id, result: { protocolVersion: 1, agentCapabilities: {} } });
      case 'session/new':
        return send({ id: m.id, result: { sessionId: 's1', configOptions: structuredClone(options) } });
      case 'session/set_config_option': {
        const answer = () => {
          if (state.refuse) return send({ id: m.id, error: { code: -32602, message: 'invalid value for this model' } });
          options = options.map((c) => (c.id === m.params.configId ? { ...c, currentValue: m.params.value } : c));
          send({ id: m.id, result: { configOptions: structuredClone(options) } });
        };
        if (state.hold) held.push(answer);
        else answer();
        return;
      }
      case 'session/prompt':
        state.prompts.push(m.params);
        promptId = m.id;
        return;
      default:
        return send({ id: m.id, error: { code: -32601, message: 'no' } });
    }
  };
  const tick = (n = 4) => new Promise<void>((r) => setTimeout(r, 5 * n));
  return {
    runner,
    wrote,
    state,
    /** The calls the app made, by method. */
    calls: (method: string) => wrote.filter((w) => w.method === method),
    /** The agent asks to go ahead with a step; what the app answered (undefined: nothing yet). */
    async ask(toolCall: Json, options: Json[]) {
      const id = `perm-${wrote.length}-${Math.random().toString(36).slice(2, 6)}`;
      send({ id, method: 'session/request_permission', params: { sessionId: 's1', toolCall, options } });
      await tick();
      return { id, answer: wrote.find((w) => w.id === id && w.method == null) };
    },
    endTurn() {
      assert.ok(promptId != null, 'a prompt is running');
      send({ id: promptId, result: { stopReason: 'end_turn' } });
      promptId = undefined;
      return tick();
    },
    release() {
      while (held.length) held.shift()!();
      return tick();
    },
    tick,
  };
}

let n = 0;
async function open(def: AcpAgentDef, o: { pageServer?: string | null; ownTools?: (() => Set<string>) | null } = {}) {
  const f = fake();
  const id = `t${++n}`;
  const live = new AcpLive(f.runner, { cwd: dir, id, def, transcript: path.join(dir, `${id}.jsonl`), ...(o.pageServer === null ? {} : { pageServer: o.pageServer ?? 'http://127.0.0.1:9/mcp/run1' }) });
  if (o.ownTools !== null) live.ownTools = o.ownTools ?? (() => new Set(['start_child_session']));
  await live.boot(false);
  const transcript = () =>
    fs
      .readFileSync(path.join(dir, `${id}.jsonl`), 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((l) => JSON.parse(l));
  return { live, f, transcript };
}

const OPTS = [
  { optionId: 'allow', name: 'Allow', kind: 'allow_once' },
  { optionId: 'deny', name: 'Deny', kind: 'reject_once' },
];
/** The shapes of a step that is one of the app's own tools, as each program asks about it. */
const AGY_CALL = { toolCallId: 'c1', name: 'mcp_hydor_start_child_session', title: 'Run mcp_hydor_start_child_session', kind: 'other', status: 'pending', rawInput: { brief: 'x' } };
const GROK_CALL = { toolCallId: 'c2', title: 'hydor__start_child_session', kind: 'other', status: 'pending', rawInput: { brief: 'x' } };
const GROK_USE_TOOL = { toolCallId: 'c3', title: 'use_tool', kind: 'other', status: 'pending', rawInput: { tool_name: 'hydor__start_child_session', tool_input: { brief: 'x' } } };

// ---- the app's own tools are used without asking -------------------------------------------------------------------------------

for (const [name, def, call] of [
  ['Antigravity CLI’s', agyDef, AGY_CALL],
  ['Grok Build’s', grokDef, GROK_CALL],
  ['Grok Build’s use_tool', grokDef, GROK_USE_TOOL],
] as const) {
  const { live, f, transcript } = await open(def);
  const { id, answer } = await f.ask(call, OPTS);
  assert.deepEqual(answer?.result, { outcome: { outcome: 'selected', optionId: 'allow' } }, `${name}: allowed at once`);
  assert.equal(live.approvals.size, 0, `${name}: no card`);
  assert.equal(live.state.status, 'idle', `${name}: not waiting`);
  assert.ok(transcript().some((l) => l.t === 'rpc' && l.id === id), `${name}: the answer is noted for a restart`);
  assert.equal(live.state.pendingApprovals, 0);
  live.stop();
}

// Native web searches must use the session's web_search route. File searches and page reads stay separate.
{
  const { live, f } = await open(agyDef, { ownTools: () => new Set(['web_search']) });
  for (const step of [{ name: 'search_web' }, { title: 'WebSearch' }, { title: 'use_tool', rawInput: { tool_name: 'web_search' } }]) {
    const { answer } = await f.ask({ toolCallId: 's', kind: 'search', ...step }, OPTS);
    assert.equal(answer?.result.outcome.optionId, 'deny');
  }
  const own = await f.ask({ toolCallId: 's', name: 'mcp_hydor_web_search', kind: 'other' }, OPTS);
  assert.equal(own.answer?.result.outcome.optionId, 'allow');
  const files = await f.ask({ toolCallId: 'f', name: 'grep', title: 'Search web_search', kind: 'search' }, OPTS);
  assert.equal(files.answer, undefined);
  live.stop();
}

// It takes the option that allows once, wherever it is listed, never one that allows always.
{
  const { live, f } = await open(agyDef);
  const { answer } = await f.ask(AGY_CALL, [
    { optionId: 'always', name: 'Always allow', kind: 'allow_always' },
    { optionId: 'deny', name: 'Deny', kind: 'reject_once' },
    { optionId: 'once', name: 'Allow once', kind: 'allow_once' },
  ]);
  assert.deepEqual(answer?.result, { outcome: { outcome: 'selected', optionId: 'once' } });
  // A name in the long form Grok Build gives its servers' tools too.
  const long = await f.ask({ ...GROK_CALL, title: 'mcp__hydor__start_child_session' }, OPTS);
  assert.equal(long.answer?.result?.outcome?.optionId, 'allow');
  // The turn is not cancelled by it: a turn running while it was asked carries on.
  assert.equal(live.approvals.size, 0);
  live.stop();
}

// ---- a card is shown, and nothing answered, for anything else ---------------------------------------------------------------------

/** Asks about a step and says whether a card was shown (and nothing answered). */
async function shown(label: string, def: AcpAgentDef, call: Json, opts: Json[] = OPTS, o: Parameters<typeof open>[1] = {}) {
  const { live, f } = await open(def, o);
  const { id, answer } = await f.ask(call, opts);
  assert.equal(answer, undefined, `${label}: not answered by the app`);
  assert.equal(live.approvals.size, 1, `${label}: a card`);
  assert.equal(live.state.status, 'waiting', label);
  assert.equal([...live.approvals.values()][0].id, id);
  live.stop();
}
await shown('a tool the session does not have', agyDef, { ...AGY_CALL, name: 'mcp_hydor_web_search', title: 'Run mcp_hydor_web_search' });
await shown('a tool the session does not have (Grok Build)', grokDef, { ...GROK_CALL, title: 'hydor__web_search' });
await shown('a tool the session does not have, through use_tool', grokDef, { ...GROK_USE_TOOL, rawInput: { tool_name: 'hydor__web_search', tool_input: {} } });
await shown('another server’s tool', agyDef, { ...AGY_CALL, name: 'mcp_other_start_child_session', title: 'Run mcp_other_start_child_session' });
await shown('another server’s tool (Grok Build)', grokDef, { ...GROK_CALL, title: 'other__start_child_session' });
await shown('a command that is named so', agyDef, { ...GROK_CALL, kind: 'execute' });
await shown('a command that is named so (Antigravity CLI)', agyDef, { ...AGY_CALL, kind: 'execute' });
await shown('a file edit named so', grokDef, { ...GROK_CALL, kind: 'edit' });
await shown('no tools of its own told (no ownTools)', agyDef, AGY_CALL, OPTS, { ownTools: null });
await shown('ownTools that throws', agyDef, AGY_CALL, OPTS, {
  ownTools: () => {
    throw new Error('no features');
  },
});
await shown('no page server for the session', agyDef, AGY_CALL, OPTS, { pageServer: null });
await shown('Custom, whatever it calls them', customDef, { toolCallId: 'c4', title: 'hydor: start_child_session', kind: 'other', rawInput: {} });
await shown('Custom, in the form of the others', customDef, AGY_CALL);
await shown('no option that allows once', agyDef, AGY_CALL, [
  { optionId: 'always', name: 'Always', kind: 'allow_always' },
  { optionId: 'deny', name: 'Deny', kind: 'reject_once' },
]);
await shown('no options', agyDef, AGY_CALL, []);
await shown('an option with no id', agyDef, AGY_CALL, [{ name: 'Allow', kind: 'allow_once' }]);
await shown('a step with no name at all', agyDef, { toolCallId: 'c5', title: 'Edit file', kind: 'other', rawInput: {} });

// A card shown can still be answered by the person, as before.
{
  const { live, f } = await open(agyDef, { ownTools: null });
  const { id } = await f.ask(AGY_CALL, OPTS);
  await live.answer(id, { decision: 'deny' } as any);
  assert.deepEqual(f.wrote.find((w) => w.id === id && w.method == null)?.result, { outcome: { outcome: 'selected', optionId: 'deny' } });
  live.stop();
}


// ---- a tool called through call_tool (server/mcp-fit.ts) is the tool it calls ------------------------------------------------------------

{
  const through = (tool: unknown, args?: unknown, over: Json = {}) => ({
    toolCallId: 'k1',
    name: 'mcp_hydor_call_tool',
    title: 'Run mcp_hydor_call_tool',
    kind: 'other',
    status: 'pending',
    rawInput: { tool, ...(args === undefined ? {} : { arguments: args }) },
    ...over,
  });
  const set = (...names: string[]) => () => new Set(names);
  const yes = { outcome: { outcome: 'selected', optionId: 'allow' } };
  // The inner tool is the session's: allowed at once, with the arguments as a string or an object, and for Grok Build's wrapper too.
  for (const [label, def, call] of [
    ['a JSON string', agyDef, through('start_child_session', '{"brief":"x"}')],
    ['an object', agyDef, through('start_child_session', { brief: 'x' })],
    ['"{}"', agyDef, through('start_child_session', '{}')],
    ['Grok Build’s name', grokDef, through('start_child_session', '{"brief":"x"}', { name: undefined, title: 'hydor__call_tool' })],
  ] as const) {
    const { live, f } = await open(def, { ownTools: set('start_child_session') });
    const { answer } = await f.ask(call, OPTS);
    assert.deepEqual(answer?.result, yes, label);
    assert.equal(live.approvals.size, 0, label);
    live.stop();
  }
  // With no arguments it is call_tool itself that is asked about: allowed when the session has it.
  {
    const { live, f } = await open(agyDef, { ownTools: set('call_tool') });
    assert.deepEqual((await f.ask(through('start_child_session'), OPTS)).answer?.result, yes);
    // And the tool's own name would not do for it.
    assert.equal(live.approvals.size, 0);
    live.stop();
  }
  await shown('call_tool with no arguments, call_tool not the session’s', agyDef, through('start_child_session'), OPTS, { ownTools: set('start_child_session') });
  // The inner tool is not the session's: a card, whatever call_tool is.
  await shown('an inner tool the session does not have', agyDef, through('web_search', '{"query":"q"}'), OPTS, { ownTools: set('start_child_session') });
  await shown('an inner tool the session does not have, call_tool allowed', agyDef, through('web_search', '{"query":"q"}'), OPTS, { ownTools: set('call_tool') });
  await shown('an inner tool the session does not have (an object)', agyDef, through('web_search', { query: 'q' }), OPTS, { ownTools: set('start_child_session') });
  // A name that is none stays call_tool: allowed only when call_tool is the session's.
  await shown('a name with odd characters', agyDef, through('../x y', '{}'), OPTS, { ownTools: set('start_child_session') });
  {
    const { live, f } = await open(agyDef, { ownTools: set('call_tool') });
    assert.deepEqual((await f.ask(through('../x y', '{}'), OPTS)).answer?.result, yes);
    live.stop();
  }
  // Another server's call_tool, a command, Custom, and no allow-once option: cards as before.
  await shown('another server’s call_tool', agyDef, through('start_child_session', '{}', { name: 'mcp_other_call_tool', title: 'Run mcp_other_call_tool' }), OPTS, { ownTools: set('start_child_session', 'call_tool') });
  await shown('a command', agyDef, through('start_child_session', '{}', { kind: 'execute' }), OPTS, { ownTools: set('start_child_session', 'call_tool') });
  await shown('Custom', customDef, through('start_child_session', '{}'), OPTS, { ownTools: set('start_child_session', 'call_tool') });
  await shown('no option that allows once', agyDef, through('start_child_session', '{}'), [{ optionId: 'deny', name: 'Deny', kind: 'reject_once' }], { ownTools: set('start_child_session') });
}


// ---- only the program's own name of a tool counts, and which kinds of step may be allowed ----------------------------------------------------

{
  const ours = () => new Set(['web_search', 'call_tool', 'start_child_session']);
  const foreignInputs: [string, Json][] = [
    ['tool_name', { tool_name: 'hydor__web_search', tool_input: { query: 'q' } }],
    ['tool and arguments', { tool: 'web_search', arguments: '{}' }],
  ];
  for (const [label, rawInput] of foreignInputs) {
    await shown(`a foreign tool by name and title, whose input has ${label}`, agyDef, { toolCallId: 'p1', name: 'mcp_proxy_run', title: 'Run mcp_proxy_run', kind: 'other', status: 'pending', rawInput }, OPTS, { ownTools: ours });
    await shown(`a foreign tool by title alone, whose input has ${label}`, agyDef, { toolCallId: 'p2', title: 'Run mcp_proxy_run', kind: 'other', status: 'pending', rawInput }, OPTS, { ownTools: ours });
    await shown(`Grok Build's foreign tool, whose input has ${label}`, grokDef, { toolCallId: 'p3', title: 'proxy__run', kind: 'other', status: 'pending', rawInput }, OPTS, { ownTools: ours });
  }
  await shown('a name that is not the app’s with a title that says it is', agyDef, { toolCallId: 'p4', name: 'run_command', title: 'Run mcp_hydor_web_search', kind: 'other', status: 'pending', rawInput: { query: 'q' } }, OPTS, { ownTools: ours });
  // Grok Build's update after use_tool: the title is the tool it called, with its input in tool_input.
  {
    const { live, f } = await open(grokDef, { ownTools: ours });
    const { answer } = await f.ask({ toolCallId: 'g1', title: 'hydor__web_search', kind: 'other', status: 'pending', rawInput: { tool_name: 'hydor__web_search', tool_input: { query: 'q' } } }, OPTS);
    assert.deepEqual(answer?.result, { outcome: { outcome: 'selected', optionId: 'allow' } });
    assert.equal(live.approvals.size, 0);
    const wrapped = await f.ask({ toolCallId: 'g2', name: 'use_tool', title: 'use_tool', kind: 'other', status: 'pending', rawInput: { tool_name: 'hydor__web_search', tool_input: {} } }, OPTS);
    assert.equal(wrapped.answer?.result?.outcome?.optionId, 'allow');
    live.stop();
  }

  // Kinds: a step that only reads or looks something up may be allowed; one that runs, writes, deletes or moves never.
  for (const kind of ['search', 'fetch', 'read', 'other', 'think', undefined]) {
    const { live, f } = await open(agyDef, { ownTools: ours });
    const { answer } = await f.ask({ ...AGY_CALL, name: 'mcp_hydor_web_search', title: 'Run mcp_hydor_web_search', kind }, OPTS);
    assert.deepEqual(answer?.result, { outcome: { outcome: 'selected', optionId: 'allow' } }, `kind ${kind}`);
    assert.equal(live.approvals.size, 0, `kind ${kind}`);
    live.stop();
  }
  for (const kind of ['execute', 'edit', 'delete', 'move'])
    await shown(`kind ${kind} of an own tool`, agyDef, { ...AGY_CALL, name: 'mcp_hydor_web_search', title: 'Run mcp_hydor_web_search', kind }, OPTS, { ownTools: ours });
}

// ---- configureNext: a model or effort for the next turn ------------------------------------------------------------------------------

const sets = (f: ReturnType<typeof fake>) => f.calls('session/set_config_option').map((c) => c.params);
const prompts = (f: ReturnType<typeof fake>) => f.calls('session/prompt');

// In a turn nothing is sent; when the turn ends it goes out, and the next message waits for its answer.
{
  const { live, f } = await open(agyDef);
  await live.sendMessage('go', []);
  await f.tick();
  assert.equal(prompts(f).length, 1);
  await live.configureNext({ model: 'gemini-4-hydrogen', effort: 'low' });
  await f.tick();
  assert.equal(sets(f).length, 0, 'nothing is sent while the prompt runs');
  assert.equal(live.state.model, 'gemini-4-neon', 'and nothing has changed yet');
  f.state.hold = true;
  await f.endTurn();
  assert.deepEqual(sets(f), [{ sessionId: 's1', configId: 'model', value: 'gemini-4-hydrogen' }], 'the turn ended: the model goes out (its answer is held)');
  // The next message waits for the setting to be answered before its prompt goes.
  let sent = false;
  const next = live.sendMessage('and again', []).then(() => (sent = true));
  await f.tick(8);
  assert.equal(prompts(f).length, 1, 'no prompt yet');
  assert.equal(sent, false);
  await f.release();
  await f.release();
  await next;
  assert.deepEqual(
    sets(f),
    [
      { sessionId: 's1', configId: 'model', value: 'gemini-4-hydrogen' },
      { sessionId: 's1', configId: 'thought_level', value: 'low' },
    ],
    'the model, then the effort',
  );
  assert.equal(prompts(f).length, 2);
  const order = f.wrote.filter((w) => w.method === 'session/set_config_option' || w.method === 'session/prompt').map((w) => (w.method === 'session/prompt' ? 'prompt' : w.params.configId));
  assert.deepEqual(order, ['prompt', 'model', 'thought_level', 'prompt'], 'both are set before the second prompt');
  assert.equal(live.state.model, 'gemini-4-hydrogen');
  assert.equal(live.state.effort, 'low');
  await f.endTurn();
  live.stop();
}

// Not in a turn: at once.
{
  const { live, f } = await open(agyDef);
  await live.configureNext({ effort: 'xhigh' });
  assert.deepEqual(sets(f), [{ sessionId: 's1', configId: 'thought_level', value: 'xhigh' }]);
  assert.equal(live.state.effort, 'xhigh');
  live.stop();
}

// Two calls in one turn are one: the later wins where both say the same, the rest are kept.
{
  const { live, f } = await open(agyDef);
  await live.sendMessage('go', []);
  await live.configureNext({ model: 'gemini-4-carbon' });
  await live.configureNext({ effort: 'medium' });
  await live.configureNext({ effort: 'low' });
  await f.tick();
  assert.equal(sets(f).length, 0);
  await f.endTurn();
  assert.deepEqual(sets(f), [
    { sessionId: 's1', configId: 'model', value: 'gemini-4-carbon' },
    { sessionId: 's1', configId: 'thought_level', value: 'low' },
  ]);
  // Only once: the next turn's end sets nothing more.
  await live.sendMessage('again', []);
  await f.tick();
  await f.endTurn();
  assert.equal(sets(f).length, 2);
  live.stop();
}

// Custom takes one at its next model call, so it is sent at once, in a turn too.
{
  const { live, f } = await open(customDef, { ownTools: null });
  await live.sendMessage('go', []);
  await f.tick();
  await live.configureNext({ effort: 'low' });
  assert.deepEqual(sets(f), [{ sessionId: 's1', configId: 'thought_level', value: 'low' }], 'in the turn');
  await f.endTurn();
  assert.equal(sets(f).length, 1, 'and not again when it ends');
  live.stop();
}

// A refusal is a note in the transcript, and the next message still goes.
{
  const { live, f, transcript } = await open(agyDef);
  await live.sendMessage('go', []);
  await live.configureNext({ effort: 'xhigh' });
  f.state.refuse = true;
  await f.endTurn();
  await f.tick(8);
  const notes = transcript().filter((l) => l.t === 'note');
  assert.equal(notes.length, 1);
  assert.match(notes[0].text, /^Antigravity CLI did not take the change: invalid value for this model/);
  assert.equal(live.state.effort, 'high', 'nothing changed');
  f.state.refuse = false;
  await live.sendMessage('carry on', []);
  await f.tick();
  assert.equal(prompts(f).length, 2, 'the next message goes');
  assert.equal(live.state.status, 'working');
  await f.endTurn();
  live.stop();
}

// A change asked for as the agent stops is dropped with it, not sent to a program that is gone.
{
  const { live, f } = await open(agyDef);
  await live.sendMessage('go', []);
  await live.configureNext({ effort: 'low' });
  f.runner.emit('exit', 1);
  await f.tick();
  live.stop();
  assert.equal(sets(f).length, 0);
}

fs.rmSync(dir, { recursive: true, force: true });
console.log('acp own tools: ok');
