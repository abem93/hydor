// The whole agent check against stand-in programs (server/agentchecks/standins): one that passes everything (Claude Code, Custom),
// ones that fail some checks, one that says it cannot, ones that hang, one that is not installed, with a scratch Hydor started for
// the run as it is for real, and then `npm run bench:agents` itself. No model is called and no account is used. It builds the app's
// server into dist/test-agentchecks-server first (about half a minute), and takes it away again.
// Build and run with a scratch data folder and home:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/agentchecks/bench-test.ts
//   DATA_DIR=/tmp/hydor-test-bench HOME=/tmp/hydor-test-bench-home node dist/dev/bench-test.js
import assert from 'node:assert/strict';
import { execFile, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { CHECKS, differencesOf, type CheckId, type CheckProgram } from '../../shared/agent-checks.ts';
import { CHECK_ROOT_PREFIX } from '../../shared/check-scratch.ts';
import { APP_ROOT, config } from '../config.ts';
import { runChecks } from './run.ts';
import { makeStandins, startModels, type Scenarios } from './standins/index.ts';

const exec = promisify(execFile);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-bench-test-'));
const server = path.join(APP_ROOT, 'dist', 'test-agentchecks-server');
const tests: [string, () => Promise<void>][] = [];
const test = (name: string, fn: () => Promise<void>) => tests.push([name, fn]);

const build = (...entry: string[]) => execFileSync(process.execPath, ['scripts/build-server.mjs', ...entry], { cwd: APP_ROOT, env: { ...process.env, OUTDIR: server }, stdio: 'pipe', timeout: 5 * 60_000 });
/** A scratch folder named as a run names its own (the app in use hides the sessions that work in one). */
const scratchIn = (dir: string) => fs.mkdtempSync(path.join(dir, CHECK_ROOT_PREFIX));
const encode = (p: string) => p.replace(/[^a-zA-Z0-9]/g, '-');
/** Every file under a folder whose path or first lines name `needle`. */
const leftOf = (dir: string, needle: string): string[] => {
  const out: string[] = [];
  const walk = (d: string) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (f.includes(encode(needle)) || (e.isFile() && fs.readFileSync(f, 'utf8').slice(0, 8192).includes(needle))) out.push(f);
      else if (e.isDirectory()) walk(f);
    }
  };
  walk(dir);
  return out;
};
const alive = (needle: string) => execFileSync('ps', ['-axo', 'args='], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }).split('\n').filter((l) => l.includes(needle));
const tiers = { console: { quick: { model: 'endpoint/standin/standin-mini' }, standard: { model: 'endpoint/standin/standin-pro' } } };
const limits = { startMs: 20_000, turnMs: 15_000, programMs: 120_000 };

const SCENARIOS: Scenarios = {
  claude: {},
  codex: { fail: ['usage'] },
  gemini: { lack: ['image'] },
  opencode: { fail: ['tool', 'resume'] },
  grok: { lack: ['resume'] },
  antigravity: { hang: 'turn' },
  qwen: 'missing',
  goose: { fail: ['model'] },
  kimi: { hang: 'start' },
  auggie: { fail: ['stop'] },
  custom: {},
};

test('a run over stand-ins: what passes, what fails, what is not there, what hangs, what is not installed', async () => {
  const dir = path.join(tmp, 'a');
  const st = makeStandins(path.join(dir, 'standins'), SCENARIOS);
  const models = await startModels(path.join(dir, 'models'), {});
  fs.mkdirSync(dir, { recursive: true });
  const root = scratchIn(dir);
  const seen: string[] = [];
  try {
    const r = await runChecks({ env: st.env, commands: st.commands, prepare: models.prepare, tiers, limits, server, root, onProgress: (p) => void (p.check && seen.push(`${p.program}/${p.check}`)) });
    const by = Object.fromEntries(r.programs.map((p) => [p.id, p]));
    const outcome = (id: CheckProgram, c: CheckId) => by[id].checks[c]?.outcome;
    // The programs that work do everything their declaration says.
    for (const id of ['claude', 'custom'] as const) for (const c of CHECKS) assert.equal(outcome(id, c.id), 'pass', `${id}/${c.id}: ${by[id].checks[c.id]?.note}`);
    assert.equal(by.claude.version, '2.1.99');
    assert.equal(by.claude.model, 'haiku');
    assert.equal(by.claude.effort, 'low');
    assert.ok((by.claude.tokens?.in ?? 0) > 0 && (by.claude.tokens?.out ?? 0) > 0, 'claude’s usage was read from its turns');
    assert.equal(by.custom.model, 'endpoint/standin/standin-mini');
    // Codex starts where it does (Auto: it writes inside the folder without asking, as it should). The checks put the session in its
    // read-only mode before they ask it to write, so it asks, and writes after it is allowed and not after it is refused.
    assert.equal(outcome('codex', 'approval'), 'pass', by.codex.checks.approval?.note);
    assert.equal(outcome('codex', 'denial'), 'pass', by.codex.checks.denial?.note);
    // A turn that was stopped does not stand for the answer after it.
    assert.equal(outcome('claude', 'stop'), 'pass', by.claude.checks.stop?.note);
    // Where Hydor offers no fork, it is not tried as a failure.
    assert.equal(outcome('gemini', 'fork'), 'unsupported');
    // The ones that cannot, say so, and that is no difference.
    assert.equal(outcome('gemini', 'image'), 'unsupported');
    assert.equal(outcome('grok', 'resume'), 'unsupported');
    // Each failure is found by looking at what happened, with a note.
    assert.equal(outcome('opencode', 'tool'), 'fail');
    assert.match(by.opencode.checks.tool!.note ?? '', /did not call the tool/);
    assert.equal(outcome('opencode', 'resume'), 'fail');
    assert.equal(outcome('codex', 'usage'), 'fail');
    assert.equal(outcome('goose', 'model'), 'fail');
    assert.equal(outcome('auggie', 'stop'), 'fail');
    // A program that never answers fails its start, and what needs it is skipped.
    for (const id of ['antigravity', 'kimi'] as const) {
      assert.equal(outcome(id, 'start'), 'fail', id);
      assert.equal(outcome(id, 'tool'), 'skipped', id);
      assert.equal(outcome(id, 'effort'), 'skipped', id);
    }
    assert.equal(by.qwen.state, 'not-installed');
    assert.deepEqual(by.qwen.checks, {});
    // The differences are those of the table, and a run finds them again from its results.
    const got = r.differences.map((d) => `${d.program}/${d.check}/${d.kind}`).sort();
    assert.deepEqual(got, ['antigravity/start/broken', 'auggie/stop/broken', 'codex/usage/broken', 'goose/model/broken', 'kimi/start/broken', 'opencode/resume/broken', 'opencode/tool/broken'], JSON.stringify(r.programs.map(p => ({ id: p.id, checks: p.checks }))));
    assert.deepEqual(differencesOf(r.programs), r.differences);
    assert.ok(seen.includes('claude/fork') && seen.includes('gemini/stop'), 'progress named the checks');
    assert.ok(r.endedAt && r.endedAt >= r.startedAt && !r.stopped);
  } finally {
    models.stop();
  }
  // Nothing of the run is left: no process of it, no folder, nothing in the programs’ own histories.
  assert.deepEqual(alive(root), [], 'no process of the scratch app is left');
  assert.deepEqual(alive(st.dir), [], 'no stand-in program is left');
  assert.equal(fs.existsSync(root), false);
  assert.deepEqual(leftOf(path.join(st.env.CLAUDE_CONFIG_DIR, 'projects'), root), [], 'nothing of Claude Code’s history of the run is left');
  assert.deepEqual(leftOf(path.join(st.env.CODEX_HOME, 'sessions'), root), [], 'nothing of Codex’s history of the run is left');
});

test('a run that is stopped ends the programs and says it was stopped', async () => {
  const dir = path.join(tmp, 'b');
  const st = makeStandins(path.join(dir, 'standins'), { gemini: {} }, ['gemini']);
  fs.mkdirSync(dir, { recursive: true });
  const root = scratchIn(dir);
  const ctrl = new AbortController();
  const r = await runChecks({ only: ['gemini'], env: st.env, commands: st.commands, limits, server, root, signal: ctrl.signal, onProgress: (p) => p.check === 'tool' && ctrl.abort() });
  assert.equal(r.stopped, true);
  assert.notEqual(r.programs[0]?.checks.effort?.outcome, 'pass');
  assert.deepEqual(alive(root), []);
  assert.equal(fs.existsSync(root), false);
  // Stopped, the history of what it did is taken away too.
  assert.deepEqual(leftOf(path.join(st.env.CLAUDE_CONFIG_DIR, 'projects'), root), []);
  assert.deepEqual(leftOf(path.join(st.env.CODEX_HOME, 'sessions'), root), []);
});

test('Custom with no models of its own runs on the models of a plan; with none at all it says why, and never tells the person to add a model', async () => {
  const dir = path.join(tmp, 'c');
  const st = makeStandins(path.join(dir, 'standins'), { claude: {}, custom: {} }, ['claude', 'custom']);
  fs.mkdirSync(dir, { recursive: true });
  const r = await runChecks({ only: ['custom'], env: st.env, commands: st.commands, limits, server, root: scratchIn(dir) });
  const c = r.programs[0];
  // Which plan model: the cheapest the plan lists (Claude Code's Haiku), with the program signed in as the scratch app finds it.
  assert.equal(c.state, 'done', c.note);
  assert.match(c.model ?? '', /^claude\//);
  // No program signed in, and no endpoint: no model, and the note says what is missing.
  const bare = path.join(tmp, 'd');
  const none = makeStandins(path.join(bare, 'standins'), { claude: 'missing', custom: {} }, ['custom']);
  fs.mkdirSync(bare, { recursive: true });
  const r2 = await runChecks({ only: ['custom'], env: none.env, commands: none.commands, limits, server, root: scratchIn(bare) });
  assert.equal(r2.programs[0].state, 'not-set-up');
  assert.match(r2.programs[0].note ?? '', /need keys, which the checks do not copy/);
  assert.doesNotMatch(r2.programs[0].note ?? '', /add one|Settings → Models/);
});

test('a program that gives up instead of asking is not a failure, one told to ask does, and the task’s id is as good as its name', async () => {
  const dir = path.join(tmp, 'e');
  const st = makeStandins(path.join(dir, 'standins'), { claude: { fail: ['invited', 'taskid'] }, gemini: { fail: ['giveup'] }, custom: {} }, ['claude', 'gemini', 'custom']);
  const models = await startModels(path.join(dir, 'models'), { fail: ['taskid'] });
  fs.mkdirSync(dir, { recursive: true });
  try {
    const r = await runChecks({ only: ['claude', 'gemini', 'custom'], env: st.env, commands: st.commands, prepare: models.prepare, tiers, limits, server, root: scratchIn(dir) });
    const by = Object.fromEntries(r.programs.map((p) => [p.id, p]));
    // Told to ask for approval when it needs it, a model that would have given up asks.
    assert.equal(by.claude.checks.approval?.outcome, 'pass', by.claude.checks.approval?.note);
    // Told only to stop when refused, it asks as well.
    assert.equal(by.claude.checks.denial?.outcome, 'pass', by.claude.checks.denial?.note);
    // The tool’s result reached the model: it read back the task’s id, not its name.
    assert.equal(by.claude.checks.tool?.outcome, 'pass', by.claude.checks.tool?.note);
    assert.equal(by.custom.checks.tool?.outcome, 'pass', by.custom.checks.tool?.note);
    // One that neither asks nor writes did not fail: the model chose not to try, so the check was not tried.
    for (const c of ['approval', 'denial'] as const) {
      assert.equal(by.gemini.checks[c]?.outcome, 'skipped', c);
      assert.match(by.gemini.checks[c]?.note ?? '', /neither asked nor wrote the file \(it gave up\)/);
    }
    assert.deepEqual(r.differences.filter((d) => d.program === 'gemini' && /approval|denial/.test(d.check)), []);
  } finally {
    models.stop();
  }
});

test('programs that take their time to end and write their history once more as they go leave nothing behind, and what an earlier run left is swept at the next', async () => {
  const dir = path.join(tmp, 'f');
  const st = makeStandins(path.join(dir, 'standins'), { claude: { late: 2500 }, codex: { late: 2500 } }, ['claude', 'codex']);
  fs.mkdirSync(dir, { recursive: true });
  const claudeDir = path.join(st.env.CLAUDE_CONFIG_DIR, 'projects');
  const codexDir = path.join(st.env.CODEX_HOME, 'sessions');
  const root = scratchIn(dir);
  // The server is stopped, then each program ends in its own time and writes once more: the run waits for them before it tidies.
  const r = await runChecks({ only: ['claude', 'codex'], env: st.env, commands: st.commands, limits, server, root });
  assert.ok(r.programs.every((p) => p.state === 'done'), JSON.stringify(r.programs.map((p) => p.note)));
  assert.deepEqual(alive(root), []);
  assert.deepEqual(leftOf(claudeDir, root), [], 'nothing of Claude Code’s is left, though it wrote after the server ended');
  assert.deepEqual(leftOf(codexDir, root), [], 'nothing of Codex’s is left, though it wrote after the server ended');
  assert.ok((r.tidied ?? 0) > 0, 'the run says what it removed');
  // A run that was killed leaves its folders; the next run takes them away, and leaves a folder that is there.
  const old = scratchIn(dir);
  const enc = (p: string) => p.replace(/[^a-zA-Z0-9]/g, '-');
  fs.rmSync(old, { recursive: true });
  fs.mkdirSync(path.join(claudeDir, `${enc(old)}-work-claude`), { recursive: true });
  fs.writeFileSync(path.join(claudeDir, `${enc(old)}-work-claude`, 'x.jsonl'), '{}\n');
  const under = scratchIn(dir);
  fs.mkdirSync(path.join(claudeDir, `${enc(under)}-work-claude`), { recursive: true });
  const r2 = await runChecks({ only: ['claude'], env: st.env, commands: st.commands, limits, server, root: scratchIn(dir) });
  assert.ok((r2.tidied ?? 0) >= 1);
  assert.equal(fs.existsSync(path.join(claudeDir, `${enc(old)}-work-claude`)), false, 'the leftover of the earlier run is gone');
  assert.equal(fs.existsSync(path.join(claudeDir, `${enc(under)}-work-claude`)), true, 'a folder that is still there is left');
});

test('npm run bench:agents: shows the cost first, asks, runs on stand-ins, marks the differences and exits 1', async () => {
  build('server/agentchecks/bench-agents.ts');
  const cli = path.join(server, 'bench-agents.js');
  const env = { ...process.env, DATA_DIR: path.join(tmp, 'cli-data'), HOME: path.join(tmp, 'cli-home') };
  const base = ['--demo', 'mixed', '--server', server, '--turn', '15'];
  const args = [...base, '--only', 'claude,opencode,qwen'];
  // Without a yes and without a terminal it only shows the estimate.
  const asked = await exec(process.execPath, [cli, ...args], { env }).then(() => ({ code: 0, out: '' }), (e) => ({ code: e.code as number, out: String(e.stdout) }));
  assert.equal(asked.code, 2);
  assert.match(asked.out, /about 28 model calls/);
  assert.match(asked.out, /Qwen Code\s+not installed/);
  assert.doesNotMatch(asked.out, /Program\s+start/);
  const ran = await exec(process.execPath, [cli, ...args, '--yes'], { env, maxBuffer: 10_000_000 }).then(() => ({ code: 0, out: '' }), (e) => ({ code: e.code as number, out: String(e.stdout) }));
  assert.equal(ran.code, 1, ran.out);
  assert.match(ran.out, /Claude Code\s+✓\s+✓\s+✓\s+✓\s+✓\s+✓\s+✓\s+✓\s+✓\s+✓\s+✓\s*\n/);
  assert.match(ran.out, /OpenCode\s+✓\s+✗!/);
  assert.match(ran.out, /Qwen Code\s+not installed/);
  assert.match(ran.out, /2 differences from what Hydor expects/);
  assert.match(ran.out, /OpenCode: “Hydor’s tool” did not work/);
  const json = await exec(process.execPath, [cli, ...base, '--only', 'gemini', '--yes', '--json'], { env, maxBuffer: 10_000_000 }).then((r) => r.stdout, (e) => String(e.stdout));
  // With --json stdout is the JSON alone: the cost and the table are on stderr.
  const parsed = JSON.parse(json);
  assert.equal(parsed.trigger, 'cli');
  assert.equal(parsed.programs[0].id, 'gemini');
  const bad = await exec(process.execPath, [cli, '--only', 'nope'], { env }).then(() => 0, (e) => e.code as number);
  assert.equal(bad, 2);
});

fs.rmSync(server, { recursive: true, force: true });
build();
let passed = 0;
try {
  for (const [name, fn] of tests) {
    try {
      await fn();
      passed++;
    } catch (e) {
      console.error(`FAIL ${name}\n${(e as Error).stack}`);
      process.exitCode = 1;
    }
  }
} finally {
  console.log(`${passed}/${tests.length} passed`);
  fs.rmSync(server, { recursive: true, force: true });
  fs.rmSync(tmp, { recursive: true, force: true });
}
