// Script tests for Custom's models of your Grok plan (server/models/grok-plan.ts, planModels and planChat in subscription.ts):
// what the program is given for a step (its arguments, the prompt and instructions in files, a home of its own, the sign-in
// kept where the account has it, no API key), the stream it answers with, a reply cut where its calls end, each error, the
// folder gone afterwards, and each account tried in turn. A stand-in `grok` (a Node script in a folder put first on the
// account's PATH) answers: the real program is never run, and nothing here may start it (it would install itself into ~/.grok).
// Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/models/grok-plan-test.ts
//   HOME=/tmp/hydor-test-grok-home DATA_DIR=/tmp/hydor-test-grok node dist/dev/grok-plan-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

if (!process.env.DATA_DIR?.startsWith('/tmp/') || !process.env.HOME?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… and HOME=/tmp/… so nothing touches real data or the real ~/.grok.');
  process.exit(2);
}
fs.mkdirSync(process.env.HOME, { recursive: true });

const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-grok-plan-test-')));
// Every folder a step makes is made here: when the steps are over it must be empty.
const tmp = path.join(dir, 'tmp');
fs.mkdirSync(tmp);
process.env.TMPDIR = tmp;
// Claude's shared temporary files must not be mistaken for a leaked Grok step.
process.env.CLAUDE_CODE_TMPDIR = path.join(dir, 'claude-tmp');
fs.mkdirSync(process.env.CLAUDE_CODE_TMPDIR);
// The main account's sign-in folder, as the app finds it (a real one would be ~/.grok).
const mainHome = path.join(dir, 'main-grok');
const workHome = path.join(dir, 'work-grok');
process.env.GROK_HOME = mainHome;
// A billed key in this process and in an account's own environment: neither may reach the program.
process.env.XAI_API_KEY = 'xai-process-key';

// The stand-in program: writes down what it was given (to FAKE_GROK_LOG) and answers by FAKE_GROK.
const bin = path.join(dir, 'bin');
fs.mkdirSync(bin);
const log = path.join(dir, 'log.jsonl');
fs.writeFileSync(
  path.join(bin, 'grok'),
  `#!${process.execPath}
const fs = require('fs');
const args = process.argv.slice(2);
const at = (f) => args[args.indexOf(f) + 1];
const mode = process.env.FAKE_GROK || 'ok';
const out = (o) => process.stdout.write(JSON.stringify(o) + '\\n');
const mode3 = (f) => { try { return fs.statSync(f).mode & 0o777; } catch { return null; } };
const read = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return null; } };
const home = process.env.GROK_HOME;
const prompt = read(at('--prompt-file'));
const system = read(at('--system-prompt-file'));
const seen = {
  args, prompt, system, cwd: process.cwd(), home, auth: process.env.GROK_AUTH_PATH,
  config: home && read(home + '/config.toml'),
  modes: { prompt: mode3(at('--prompt-file')), system: mode3(at('--system-prompt-file')), config: home && mode3(home + '/config.toml'), root: mode3(require('path').dirname(at('--prompt-file'))) },
  xai: process.env.XAI_API_KEY ?? null, codeXai: process.env.GROK_CODE_XAI_API_KEY ?? null,
  program: process.argv[1], user: [process.env.HOME, process.env.USERPROFILE], theirs: ['XDG_CONFIG_HOME', 'CLAUDE_CONFIG_DIR', 'CODEX_HOME'].filter((k) => process.env[k]),
  memory: process.env.GROK_MEMORY, workflows: process.env.GROK_WORKFLOWS, updater: process.env.GROK_DISABLE_AUTOUPDATER,
};
fs.appendFileSync(process.env.FAKE_GROK_LOG, JSON.stringify(seen) + '\\n');
const usage = { input_tokens: 60, output_tokens: 20, cache_read_input_tokens: 40, cache_creation_input_tokens: 5, reasoning_tokens: 5 };
const start = () => out({ type: 'available_commands', tools: mode === 'tools' ? [{ name: 'bash' }, { name: 'read_file' }] : [], commands: [] });
const fail = (message) => { out({ type: 'error', message }); process.stderr.write(message + '\\n'); process.exit(1); };
start();
if (mode === 'out') fail('Not signed in. To authenticate without a browser, run: grok login --device-auth');
if (mode === '401') fail('Internal error: {\\n  "message": "Unauthorized (401) from https://api.x.ai/v1/chat/completions",\\n  "http_status": 401\\n}');
if (mode === 'limit') fail('usage_limit_reached: You hit your weekly limit. Resets in 3 days.');
if (mode === '403') fail('Internal error: {\\n  "message": "API error (status 403 Forbidden): The caller does not have permission to execute the specified operation: You have either run out of available resources or do not have an active Grok subscription. Manage your subscription at https://grok.com/?_s=usage",\\n  "http_status": 403\\n}');
if (mode === 'long') fail('Internal error: {\\n  "message": "This model\\'s maximum prompt length is 256000 tokens but the request contains 300000 tokens: prompt is too long",\\n  "http_status": 400\\n}');
if (mode === 'other') fail('Internal error: {\\n  "message": "The model is overloaded",\\n  "http_status": 503\\n}');
if (mode === 'midcut') { out({ type: 'text', data: 'Partial answer' }); fail('connection reset by the server'); }
if (mode === 'empty') process.exit(0);
if (mode === 'hang' || mode === 'stubborn') {
  if (mode === 'stubborn') process.on('SIGTERM', () => {});
  fs.writeFileSync(process.env.FAKE_GROK_PID, String(process.pid));
  setInterval(() => {}, 1000);
  out({ type: 'text', data: 'working' });
} else if (mode === 'calls') {
  // A reply that writes a call, then the result it imagines and another call, and goes on writing as if for it.
  fs.writeFileSync(process.env.FAKE_GROK_PID, String(process.pid));
  process.on('SIGTERM', () => process.exit(0));
  const t = (data) => out({ type: 'text', data });
  if (process.env.FAKE_GROK_EARLY) out({ type: 'usage', usage: { input_tokens: 10, output_tokens: 3, cache_read_input_tokens: 100, cache_creation_input_tokens: 0 } });
  t('Checking.\\n');
  t('<tool_call>\\n{"name": "bash", ');
  t('"arguments": {"command": "ls"}}\\n</tool_call>');
  t('\\n<tool_response>\\nmade up\\n</tool_response>\\n');
  t('<tool_call>\\n{"name": "bash", "arguments": {"command": "pwd"}}\\n</tool_call>');
  setTimeout(() => { out({ type: 'text', data: 'never read' }); out({ type: 'end', stopReason: 'end_turn', usage }); }, 8000);
} else {
  const summary = JSON.stringify({ model: at('-m'), effort: args.includes('--effort') ? at('--effort') : null });
  out({ type: 'thought', data: 'hmm' });
  for (const piece of ['<assi', 'stant>', summary.slice(0, 8), summary.slice(8), '</assistant>']) out({ type: 'text', data: piece });
  out({ type: 'usage', usage });
  out({ type: 'end', stopReason: mode === 'max' ? 'max_tokens' : 'end_turn', usage });
}
`,
  { mode: 0o755 },
);

const { agentBaseEnv } = await import('../env.ts');
const { initPlans, planChat, planModels } = await import('./subscription.ts');
const { grokStep } = await import('./grok-plan.ts');
const { isSignedOut, markSignedIn } = await import('../signin.ts');
const { ContextOverflow, StreamCut } = await import('../agent/llm.ts');
const { PlanLimit, PlanSignedOut } = await import('./plan-parts.ts');
const { findCommand } = await import('../agents/acp.ts');

/** An account's environment: the stand-in first on its PATH, so the real program is never found. */
const env = (more: Record<string, string> = {}): Record<string, string> => ({ PATH: `${bin}:${agentBaseEnv().PATH ?? '/usr/bin:/bin'}`, HOME: process.env.HOME!, FAKE_GROK_LOG: log, FAKE_GROK_PID: path.join(dir, 'pid'), ...more });
assert.equal(findCommand('grok', env()), path.join(bin, 'grok'), 'the stand-in is the program found');

const model = { id: 'grok/grok-4.7', label: 'Grok 4.7', provider: 'grok' as const, baseUrl: '', model: 'grok-4.7', contextLength: 256_000, tools: 'text' as const, vision: false, reasoning: true, efforts: ['low', 'high'] };
const plain = { ...model, id: 'grok/grok-4.7-fast', label: 'Grok 4.7 Fast', model: 'grok-4.7-fast', reasoning: false, efforts: [] };
const quiet = { onText: () => {}, onReasoning: () => {} };
const seenSteps = (): any[] => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const left = () => fs.readdirSync(tmp);
const step = (m: typeof model, mode: string, more: Record<string, string> = {}, o: Record<string, unknown> = {}) => {
  let text = '';
  let thought = '';
  const p = grokStep(m, { messages: [{ role: 'system', content: 'Be brief.' }, { role: 'user', content: 'Hi' }], signal: new AbortController().signal, onText: (t) => (text += t), onReasoning: (t) => (thought += t), ...o }, { env: env({ FAKE_GROK: mode, ...more }) });
  return p.then((r) => ({ r, text, thought }));
};

let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

test('a step: the arguments, the prompt and instructions in files of this user’s alone, a home of its own, the account’s sign-in, no API key', async () => {
  fs.rmSync(log, { force: true });
  const theirs = { XDG_CONFIG_HOME: '/home/x/.config', CLAUDE_CONFIG_DIR: '/home/x/.claude', CODEX_HOME: '/home/x/.codex' };
  const { r, text, thought } = await step(model, 'ok', { XAI_API_KEY: 'xai-account-key', GROK_CODE_XAI_API_KEY: 'code-key', ...theirs }, { effort: 'high' });
  const [s] = seenSteps();
  assert.deepEqual(s.args, [
    '--prompt-file', s.args[1], '--verbatim', '-m', 'grok-4.7', '--effort', 'high', '--output-format', 'streaming-json', '--system-prompt-file', s.args[10],
    '--tools', 'todo_write', '--disallowed-tools', 'todo_write,search_tool,use_tool,update_goal', '--no-plan', '--no-subagents', '--no-memory', '--disable-web-search', '--max-turns', '1', '--permission-mode', 'dontAsk',
  ]);
  assert.equal(s.prompt, 'Hi', 'a first message alone goes as it is');
  assert.equal(s.system, 'Be brief.');
  assert.equal(s.modes.prompt, 0o600);
  assert.equal(s.modes.system, 0o600);
  assert.equal(s.modes.root, 0o700);
  assert.equal(s.modes.config, 0o600);
  assert.equal(s.config, '[features]\nturn_summary = false\nsession_recap = false\ntitle_refresh = false\n');
  assert.notEqual(s.home, mainHome, 'its own home, not the account’s');
  assert.equal(path.dirname(s.home), path.dirname(s.args[1]));
  assert.equal(s.cwd, path.join(path.dirname(s.args[1]), 'work'), 'the working folder is empty and its own');
  assert.equal(s.auth, path.join(mainHome, 'auth.json'), 'the sign-in stays in the account’s own file');
  assert.equal(s.xai, null, 'no API key of the process or of the account');
  assert.equal(s.codeXai, null);
  // The person's own home is not its: their Claude Code hooks, MCP servers, CLAUDE.md and rules are not found from there.
  assert.deepEqual(s.user, [s.home, s.home]);
  assert.deepEqual(s.theirs, []);
  assert.equal(s.program, path.join(bin, 'grok'), 'the command found, when its installers put none in its home');
  assert.deepEqual([s.memory, s.workflows, s.updater], ['0', '0', '1']);
  assert.equal(thought, 'hmm');
  assert.equal(text, '{"model":"grok-4.7","effort":"high"}', 'the transcript’s tag is trimmed from the streamed text');
  assert.equal(r.text, text);
  assert.equal(r.reasoning, 'hmm');
  assert.equal(r.finish, 'stop');
  // input 60 + cache read 40 + cache creation 5; output 20; cached 40.
  assert.deepEqual(r.usage, { prompt: 105, completion: 20, cached: 40 });
  assert.deepEqual(left(), [], 'the folder of the step is gone');
});

test('the program its installers put in its home comes before the command found, which may be npm’s launcher', async () => {
  const own = path.join(mainHome, 'bin', 'grok');
  fs.mkdirSync(path.dirname(own), { recursive: true });
  fs.copyFileSync(path.join(bin, 'grok'), own);
  fs.chmodSync(own, 0o755);
  fs.rmSync(log, { force: true });
  await step(model, 'ok');
  await step(model, 'ok', { GROK_HOME: workHome });
  assert.deepEqual(seenSteps().map((s) => s.program), [own, own], 'an added account runs it too');
  fs.rmSync(mainHome, { recursive: true });
});

test('an added account’s sign-in is its own file; the effort goes only when the model lists it; later steps are a transcript', async () => {
  fs.rmSync(log, { force: true });
  await step(model, 'ok', { GROK_HOME: workHome }, { effort: 'turbo' });
  await step(plain, 'ok', {}, { effort: 'high' });
  await step(model, 'ok', {}, { effort: 'HIGH' });
  const [a, b, c] = seenSteps();
  assert.equal(a.auth, path.join(workHome, 'auth.json'));
  assert.notEqual(a.home, workHome);
  assert.ok(!a.args.includes('--effort'), 'an effort the model does not list');
  assert.ok(!b.args.includes('--effort'), 'a model that lists none');
  assert.equal(c.args[c.args.indexOf('--effort') + 1], 'high');
  // A conversation of several turns: the head, each message in its own block, no pictures.
  fs.rmSync(log, { force: true });
  await grokStep(model, { messages: [{ role: 'system', content: 'S' }, { role: 'user', content: [{ type: 'text', text: 'Weather in Paris?' }, { type: 'image_url', image_url: { url: 'data:image/png;base64,AAAA' } }] }, { role: 'assistant', content: '<tool_call>\n{"name": "w", "arguments": {}}\n</tool_call>' }, { role: 'user', content: '<tool_response name="w">\nsunny\n</tool_response>' }], signal: new AbortController().signal, ...quiet }, { env: env() });
  const [d] = seenSteps();
  assert.match(d.prompt, /^The conversation so far follows/);
  assert.match(d.prompt, /<user>\nWeather in Paris\?\n<\/user>/);
  assert.match(d.prompt, /<assistant>\n<tool_call>/);
  assert.match(d.prompt, /<tool_response name="w">\nsunny\n<\/tool_response>$/);
  assert.ok(!d.prompt.includes('AAAA'), 'pictures are left out');
});

test('a reply that goes on after its calls is cut where they end, and the program is stopped', async () => {
  const pid = path.join(dir, 'pid');
  fs.rmSync(pid, { force: true });
  const began = Date.now();
  const { r, text } = await step(model, 'calls');
  assert.ok(Date.now() - began < 6000, 'it did not wait for the rest');
  assert.equal(r.text, 'Checking.\n<tool_call>\n{"name": "bash", "arguments": {"command": "ls"}}\n</tool_call>');
  assert.equal(text, r.text);
  assert.ok(!r.text.includes('made up') && !r.text.includes('pwd'));
  assert.equal(r.finish, 'stop');
  // The program had not said what it used when it was stopped: roughly what it was given ("Be brief." and "Hi"), and what it wrote.
  assert.equal(r.usage?.prompt, 3);
  assert.ok(r.usage!.completion >= Math.ceil(r.text.length / 4), 'what it wrote counts, a little past the cut too');
  assert.equal(r.usage?.cached, undefined);
  // One that said it while streaming: that, as it said it.
  const early = await step(model, 'calls', { FAKE_GROK_EARLY: '1' });
  assert.deepEqual(early.r.usage, { prompt: 110, completion: early.r.usage!.completion, cached: 100 });
  const stopped = Number(fs.readFileSync(pid, 'utf8'));
  await new Promise((res) => setTimeout(res, 300));
  assert.throws(() => process.kill(stopped, 0), 'the program is gone');
  assert.deepEqual(left(), []);
});

const fails = async (mode: string, more: Record<string, string> = {}) => step(model, mode, more).then(() => assert.fail(`${mode} did not fail`), (e: Error) => e);

test('each error: signed out, a token refused, a limit, no plan, too long, cut mid-reply, anything else', async () => {
  const out = await fails('out');
  assert.ok(out instanceof PlanSignedOut);
  assert.match(out.message, /^Not signed in/);
  const refused = await fails('401');
  assert.ok(refused instanceof PlanSignedOut);
  assert.equal(refused.message, 'Unauthorized (401) from https://api.x.ai/v1/chat/completions', 'the sentence inside "Internal error: {…}"');
  const limit = await fails('limit');
  assert.ok(limit instanceof PlanLimit);
  assert.match(limit.message, /weekly limit/);
  const noPlan = await fails('403');
  assert.ok(noPlan instanceof PlanLimit, 'a plan without access hands the step on like a limit');
  assert.match(noPlan.message, /^API error \(status 403 Forbidden\)/);
  assert.ok(!noPlan.message.includes('Internal error'));
  const long = await fails('long');
  assert.ok(long instanceof ContextOverflow);
  const cut = await fails('midcut');
  assert.ok(cut instanceof StreamCut);
  assert.match(cut.message, /Grok 4\.7 stopped mid-reply: connection reset/);
  const other = await fails('other');
  assert.equal(other.message, 'Grok 4.7 (through Grok Build): The model is overloaded');
  const empty = await fails('empty');
  assert.match(empty.message, /^Grok 4\.7 \(through Grok Build\): Grok Build gave no answer/);
  assert.deepEqual(left(), [], 'the folder is gone after every error');
});

test('a program that is not installed is said so, and nothing is made', async () => {
  const e = await grokStep(model, { messages: [{ role: 'user', content: 'Hi' }], signal: new AbortController().signal, ...quiet }, { env: { PATH: path.join(dir, 'nothing-here'), HOME: process.env.HOME! } }).then(() => null, (x: Error) => x);
  assert.equal(e?.message, 'Grok Build is not installed here');
  assert.deepEqual(left(), []);
});

test('an abort stops the program (SIGKILL when it ignores SIGTERM) and the folder goes', async () => {
  for (const mode of ['hang', 'stubborn']) {
    const pid = path.join(dir, 'pid');
    fs.rmSync(pid, { force: true });
    const ac = new AbortController();
    const began = Date.now();
    const p = step(model, mode, {}, { signal: ac.signal });
    for (let i = 0; i < 100 && !fs.existsSync(pid); i++) await new Promise((res) => setTimeout(res, 50));
    assert.ok(fs.existsSync(pid), `${mode} started`);
    ac.abort();
    const e = await p.then(() => null, (x: Error) => x);
    assert.equal(e?.message, 'aborted');
    const stopped = Number(fs.readFileSync(pid, 'utf8'));
    assert.throws(() => process.kill(stopped, 0), `${mode}: the program is gone`);
    assert.ok(Date.now() - began < (mode === 'stubborn' ? 9000 : 3000));
    assert.deepEqual(left(), [], `${mode}: the folder is gone`);
  }
});

test('tools the program lists are warned about once, and the step goes on', async () => {
  const warned: string[] = [];
  const was = console.warn;
  console.warn = (...a: unknown[]) => void warned.push(a.join(' '));
  try {
    await step(model, 'tools');
    await step(model, 'tools');
  } finally {
    console.warn = was;
  }
  assert.equal(warned.length, 1);
  assert.match(warned[0], /bash, read_file/);
});

const GROK = { setUp: true, installed: true, signedIn: true, models: [{ value: 'grok-4.7', label: 'Grok 4.7', efforts: ['low', 'high'], contextLength: 500_000 }, { value: 'grok-4.7-fast', label: 'Grok 4.7 Fast', efforts: [] }] };
const base = { codexToken: async () => ({ token: null, method: null }), claudeModels: async () => [], codexModels: async () => [] };

test('the models of a Grok plan: only while signed in, with their efforts and context; the state row always', async () => {
  initPlans({ ...base, accounts: () => [{ env: env() }], grok: async () => GROK });
  const { models, state } = await planModels();
  assert.deepEqual(models.map((m) => m.id), ['grok/grok-4.7', 'grok/grok-4.7-fast']);
  assert.deepEqual(models[0], { id: 'grok/grok-4.7', label: 'Grok 4.7', provider: 'grok', baseUrl: '', model: 'grok-4.7', contextLength: 500_000, tools: 'text', vision: false, reasoning: true, efforts: ['low', 'high'] });
  assert.equal(models[1].contextLength, 256_000, 'no context said: 256K');
  assert.equal(models[1].reasoning, false);
  assert.deepEqual(state.find((s) => s.provider === 'grok'), { provider: 'grok', program: 'Grok Build', installed: true, signedIn: true, notSetUp: false, models: [{ id: 'grok/grok-4.7', label: 'Grok 4.7' }, { id: 'grok/grok-4.7-fast', label: 'Grok 4.7 Fast' }] });
  // Not set up: a row that says so, no models, and nothing asked of the program.
  initPlans({ ...base, accounts: () => [{ env: env() }], grok: async () => ({ setUp: false, installed: false, signedIn: false, models: [] }) });
  const none = await planModels();
  assert.deepEqual(none.models, []);
  assert.deepEqual(none.state.find((s) => s.provider === 'grok'), { provider: 'grok', program: 'Grok Build', installed: false, signedIn: false, notSetUp: true, models: [] });
  // Set up, program here, signed out: the row, no models.
  initPlans({ ...base, accounts: () => [{ env: env() }], grok: async () => ({ ...GROK, signedIn: false, models: [] }) });
  assert.equal((await planModels()).state.find((s) => s.provider === 'grok')?.signedIn, false);
  // Found signed out while asking: its models go until it is signed in again.
  initPlans({ ...base, accounts: () => [{ account: 'gone', env: env() }], grok: async () => GROK });
  const { markSignedOut } = await import('../signin.ts');
  markSignedOut('grok', 'gone', 'Not signed in');
  assert.deepEqual((await planModels()).models, []);
  markSignedIn('grok', 'gone');
  assert.equal((await planModels()).models.length, 2);
  // No Grok dependency: no row at all (as before it existed).
  initPlans({ ...base, accounts: () => [{ env: env() }] });
  assert.ok(!(await planModels()).state.some((s) => s.provider === 'grok'));
  // A dependency that fails: the row says not signed in, nothing breaks.
  initPlans({ ...base, accounts: () => [{ env: env() }], grok: async () => Promise.reject(new Error('boom')) });
  assert.equal((await planModels()).state.find((s) => s.provider === 'grok')?.signedIn, false);
});

test('two accounts: the first at its limit, or signed out, hands the step to the next', async () => {
  initPlans({
    ...base,
    accounts: () => [
      { account: 'first', env: env({ FAKE_GROK: 'limit' }) },
      { account: 'second', env: env({ FAKE_GROK: 'ok', GROK_HOME: workHome }) },
    ],
    grok: async () => GROK,
  });
  fs.rmSync(log, { force: true });
  const ask = (m: typeof model) => planChat(m, { messages: [{ role: 'system', content: 'S' }, { role: 'user', content: 'Hi' }], signal: new AbortController().signal, ...quiet });
  const r = await ask(model);
  assert.match(r.text, /grok-4\.7/);
  assert.deepEqual(seenSteps().map((s) => s.auth), [path.join(mainHome, 'auth.json'), path.join(workHome, 'auth.json')], 'the first was asked, then the second');
  assert.ok(!isSignedOut('grok', 'first'), 'a limit is no sign-out');
  // Signed out: the first is marked, the second answers; the first is not asked again.
  initPlans({
    ...base,
    accounts: () => [
      { account: 'out', env: env({ FAKE_GROK: '401' }) },
      { account: 'second', env: env({ FAKE_GROK: 'ok', GROK_HOME: workHome }) },
    ],
    grok: async () => GROK,
  });
  fs.rmSync(log, { force: true });
  await ask(model);
  assert.ok(isSignedOut('grok', 'out'));
  assert.equal(seenSteps().length, 2);
  fs.rmSync(log, { force: true });
  await ask(model);
  assert.equal(seenSteps().length, 1, 'an account found signed out is not asked again');
  markSignedIn('grok', 'out');
  // Every account at its limit: the error says so, naming Grok Build.
  initPlans({ ...base, accounts: () => [{ account: 'a', env: env({ FAKE_GROK: 'limit' }) }, { account: 'b', env: env({ FAKE_GROK: '403' }) }], grok: async () => GROK });
  const e = await ask(model).then(() => null, (x: Error) => x);
  assert.match(e?.message ?? '', /^Grok 4\.7: .*\(every Grok Build account is at its limit\)$/);
  // Every account signed out.
  initPlans({ ...base, accounts: () => [{ account: 'x', env: env({ FAKE_GROK: 'out' }) }], grok: async () => GROK });
  const o = await ask(model).then(() => null, (x: Error) => x);
  assert.equal(o?.message, 'Grok 4.7 cannot answer: Grok Build is signed out. Sign in again in Settings → Agents → Accounts.');
  markSignedIn('grok', 'x');
  assert.deepEqual(left(), []);
});

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`✓ ${name}`);
  } catch (e) {
    console.error(`✗ ${name}\n`, e);
    process.exitCode = 1;
  }
}
fs.rmSync(dir, { recursive: true, force: true });
console.log(`${passed}/${tests.length} passed`);
process.exit(process.exitCode ?? 0);
