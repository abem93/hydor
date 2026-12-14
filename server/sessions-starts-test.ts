// Script test for one agent process per session: two starts at once start it once (SessionManager.start), a second
// process attached to the same session stops the first (attach), each run reads MCP files of its own
// (server/agents/claude.ts mcpRunFiles), the files of runs that are gone are swept (sweepMcpRunFiles), and which messages
// an Antigravity CLI session gets (deliverOrQueue: a person's and its lead's, and its Hydor subagents' replies, not the app's own),
// the mode a resumed session starts in (an ACP agent's none picked stays none, once "auto"), the one-time clean-up of that "auto"
// in SessionManager's constructor, and the modes of Antigravity CLI and Grok Build in the agent catalog before any session.
// Two starts 105 ms apart on 23 November 2026 left a session with two agent processes; after a restart the app followed
// one and the other's tools answered "No session runs with that address". A run an agent switch starts answers for its
// session while it starts (startRunner), since the switch attaches it only after.
// Build and run with a scratch data folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/sessions-starts-test.ts
//   DATA_DIR=/tmp/hydor-test-starts node dist/dev/sessions-starts-test.js
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { acpControl } from './agents/acp-accounts.ts';
import { AcpLive, CONSOLE_ID } from './agents/acp.ts';
import { claudeSpec, mcpRunFiles, removeMcpRunFiles } from './agents/claude.ts';
import { config } from './config.ts';
import { kvGet, kvSet, openDb } from './db.ts';
import { Runner } from './runner/client.ts';
import { SessionManager } from './sessions.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
fs.mkdirSync(config.dataDir, { recursive: true });

let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);
const proto = SessionManager.prototype as any;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const KEY = 'claude:00000000-0000-0000-0000-0000000000aa';

/** A stand-in for the manager: what start() and attach() read. */
function manager(startNow?: () => Promise<void>) {
  const m: any = {
    lives: new Map(),
    agentStarts: new Map(),
    timelines: new Map(),
    timeline: async () => {},
    queueSummary() {},
    queueAncestors() {},
    watchJoins() {},
    queues: new Map(),
    switchRuns: new Map(),
  };
  m.startNow = startNow ?? (async () => {});
  return m;
}

/** A stand-in for a running agent process of `key`. */
function live(key: string, runId: string) {
  const adapter: any = new EventEmitter();
  adapter.state = { status: 'idle' };
  adapter.stops = 0;
  adapter.stop = () => adapter.stops++;
  return { key, agent: 'claude', cwd: '/', adapter, runner: { meta: { runId } } };
}

test('two starts at once start the agent once, and both wait for it', async () => {
  let n = 0;
  const m = manager();
  m.startNow = async () => {
    n++;
    await sleep(80);
    m.lives.set(KEY, live(KEY, 'r1'));
  };
  const [a, b] = [proto.start.call(m, KEY), proto.start.call(m, KEY)];
  await Promise.all([a, b]);
  assert.equal(n, 1);
  assert.equal(m.agentStarts.size, 0, 'the start is forgotten once it is over');
  await proto.start.call(m, KEY);
  assert.equal(n, 1, 'a running session is not started again');
});

test('a start that fails lets the next one try again', async () => {
  let n = 0;
  const m = manager();
  m.startNow = async () => {
    n++;
    await sleep(20);
    if (n === 1) throw new Error('did not start');
    m.lives.set(KEY, live(KEY, 'r2'));
  };
  await assert.rejects(Promise.all([proto.start.call(m, KEY), proto.start.call(m, KEY)]), /did not start/);
  assert.equal(n, 1, 'both callers shared the one failed start');
  await proto.start.call(m, KEY);
  assert.equal(n, 2);
  assert.ok(m.lives.has(KEY));
});

test('starts of two sessions do not wait for each other', async () => {
  const seen: string[] = [];
  const m = manager();
  m.startNow = async (key: string) => {
    seen.push(key);
    await sleep(30);
  };
  await Promise.all([proto.start.call(m, 'claude:one'), proto.start.call(m, 'claude:two')]);
  assert.deepEqual(seen.sort(), ['claude:one', 'claude:two']);
});

test('a second agent process attached to a session stops the first, and the session follows the second', () => {
  const m = manager();
  const first = live(KEY, 'run-a');
  const second = live(KEY, 'run-b');
  const warn = console.warn;
  console.warn = () => {};
  try {
    proto.attach.call(m, first);
    assert.equal(first.adapter.stops, 0);
    proto.attach.call(m, second);
    assert.equal(first.adapter.stops, 1, 'the older process stops');
    assert.equal(second.adapter.stops, 0);
    assert.equal(m.lives.get(KEY), second);
    proto.attach.call(m, second);
    assert.equal(second.adapter.stops, 0, 'the same process attached again is not stopped');
  } finally {
    console.warn = warn;
  }
});

test('Antigravity CLI gets a person’s messages and its lead’s; the app’s own show as a note, never sent', async () => {
  const sent: string[] = [];
  const held: string[] = [];
  const m = { ...manager(), acpAccountAgentOf: () => 'antigravity' as string | null, holdForPerson: (_k: string, t: string) => held.push(t), send: async (_k: string, t: string) => sent.push(t) };
  await proto.deliverOrQueue.call(m, 'acp:a', 'a result of a subagent');
  await proto.deliverOrQueue.call(m, 'acp:a', 'the answer on a card', { person: true });
  await proto.deliverOrQueue.call(m, 'acp:a', 'more to do, from its lead', { lead: true });
  assert.deepEqual(held, ['a result of a subagent']);
  assert.deepEqual(sent, ['the answer on a card', 'more to do, from its lead']);
  // Another agent gets them all.
  m.acpAccountAgentOf = () => 'grok';
  await proto.deliverOrQueue.call(m, 'acp:g', 'a result of a subagent');
  assert.equal(sent.at(-1), 'a result of a subagent');
});

test('Antigravity CLI gets its Hydor subagents’ replies (news): now when it is free, in its queue at work, held for the person at its plan’s limit or signed out', async () => {
  const sent: string[] = [];
  const held: string[] = [];
  const queued: { key: string; text: string; args: unknown[] }[] = [];
  const m: any = {
    ...manager(),
    acpAccountAgentOf: () => 'antigravity' as string | null,
    holdForPerson: (_k: string, t: string) => held.push(t),
    send: async (_k: string, t: string) => sent.push(t),
    enqueue: (key: string, text: string, ...args: unknown[]) => queued.push({ key, text, args }),
  };
  const adapter = (status: string, flags: Record<string, boolean> = {}) => ({ state: { status }, limitStopped: false, signedOut: false, ...flags });
  // Free (or not running at all): sent.
  await proto.deliverOrQueue.call(m, 'acp:a', 'reply 1', { news: true });
  m.lives.set('acp:b', { adapter: adapter('idle') });
  await proto.deliverOrQueue.call(m, 'acp:b', 'reply 2', { news: true });
  assert.deepEqual(sent, ['reply 1', 'reply 2']);
  assert.deepEqual(held, [], 'not held for the person');
  assert.equal(queued.length, 0);
  // At work: queued for after its turn, in the ordinary queue (not held).
  for (const status of ['working', 'waiting', 'starting']) {
    m.lives.set('acp:w', { adapter: adapter(status) });
    await proto.deliverOrQueue.call(m, 'acp:w', `reply at ${status}`, { news: true });
  }
  assert.deepEqual(queued.map((q) => [q.key, q.text, q.args.length]), [['acp:w', 'reply at working', 0], ['acp:w', 'reply at waiting', 0], ['acp:w', 'reply at starting', 0]], 'no images, no files, no hold');
  assert.deepEqual(sent, ['reply 1', 'reply 2']);
  assert.deepEqual(held, []);
  // The plan’s limit stopped its last turn, or it is signed out: the reply would only fail as that message did, so it waits in the held queue.
  queued.length = 0;
  for (const [name, flags] of [['limit', { limitStopped: true }], ['signedOut', { signedOut: true }]] as const)
    for (const status of ['idle', 'working']) {
      m.lives.set('acp:x', { adapter: adapter(status, flags) });
      await proto.deliverOrQueue.call(m, 'acp:x', `reply ${name} ${status}`, { news: true });
    }
  assert.deepEqual(
    queued.map((q) => [q.text, q.args]),
    ['limit idle', 'limit working', 'signedOut idle', 'signedOut working'].map((t) => [`reply ${t}`, [[], [], true]]),
    'queued as held (the last argument), with no images or files',
  );
  assert.deepEqual(sent, ['reply 1', 'reply 2'], 'none of them sent');
  assert.deepEqual(held, [], 'and not turned into a note: they are the person’s to send');
  // What a lead sends, or a person, is not news: the limit does not hold it back here (it is the caller's to decide).
  m.lives.set('acp:x', { adapter: adapter('idle', { limitStopped: true }) });
  await proto.deliverOrQueue.call(m, 'acp:x', 'from the lead', { lead: true });
  await proto.deliverOrQueue.call(m, 'acp:x', 'from the person', { person: true });
  assert.deepEqual(sent.slice(-2), ['from the lead', 'from the person']);
  // Continuing after the limit (Resume after usage limits) is sent as for every agent.
  await proto.deliverOrQueue.call(m, 'acp:x', 'Continue where you left off.', { resume: true });
  assert.equal(sent.at(-1), 'Continue where you left off.');
  // At the limit with a resume coming: a reply waits in the ordinary queue for that resume, not held for the person.
  queued.length = 0;
  m.resumeLookup = (k: string) => (k === 'acp:x' ? Date.now() + 60_000 : undefined);
  await proto.deliverOrQueue.call(m, 'acp:x', 'reply before the resume', { news: true });
  assert.deepEqual(queued.map((q) => [q.text, q.args]), [['reply before the resume', []]]);
  m.resumeLookup = undefined;
  // Without news it is still the app’s own: a note, never sent.
  await proto.deliverOrQueue.call(m, 'acp:b', 'a schedule’s prompt');
  await proto.deliverOrQueue.call(m, 'acp:b', 'an app’s answer', { news: false });
  assert.deepEqual(held, ['a schedule’s prompt', 'an app’s answer']);
  // Other programs are not held, news or not.
  m.acpAccountAgentOf = () => 'grok';
  await proto.deliverOrQueue.call(m, 'acp:g', 'plain');
  await proto.deliverOrQueue.call(m, 'acp:g', 'news', { news: true });
  assert.deepEqual(sent.slice(-2), ['plain', 'news']);
  m.lives.set('acp:g2', { adapter: adapter('idle', { limitStopped: true }) });
  queued.length = 0;
  await proto.deliverOrQueue.call(m, 'acp:g2', 'a limit on Grok Build is another path', { news: true });
  assert.equal(queued.length, 0, 'the hold at a limit is Antigravity CLI’s alone');
});

test('what is held for the person says what Antigravity CLI does get, and how to pass the rest on', async () => {
  const notes: string[] = [];
  const adapter = Object.create(AcpLive.prototype);
  adapter.note = (t: string) => notes.push(t);
  adapter.state = { status: 'idle' };
  const m: any = { ...manager(), acpAccountAgentOf: () => 'antigravity', holdForPerson: proto.holdForPerson, noteInSession: proto.noteInSession, send: async () => assert.fail('never sent') };
  m.lives.set('acp:n', { adapter });
  await proto.deliverOrQueue.call(m, 'acp:n', 'Run the tests again.');
  assert.equal(
    notes[0],
    'Not sent: Hydor starts no turns of its own on your Google AI plan, so Antigravity CLI gets only the messages you send, its subagents’ replies and the end of its runs in Experiments. To pass it on, send it yourself:\n\nRun the tests again.',
  );
  assert.match(notes[0], /and the end of its runs in Experiments\. To pass it on, send it yourself:\n\n/);
  assert.equal(notes.length, 1);
});

test('the MCP servers reached through the app wait for a run while it starts, and no longer', async () => {
  // Codex 0.172 asks the app's MCP server for its tools right after answering thread/start, a moment before its session
  // is attached under the key that answer gives (seen 28 November 2026: a 404 then, and the session had none of them).
  const m = manager();
  m.booting = new Map();
  m.liveByRun = proto.liveByRun;
  const CODEX = 'codex:01a22488-f884-7310-ab4f-fecfd23d7616';
  const done = proto.markBooting.call(m, 'r9');
  const asked = proto.liveByRunSoon.call(m, 'r9', 5000);
  await sleep(40);
  m.lives.set(CODEX, { ...live(CODEX, 'r9'), agent: 'codex' });
  done();
  assert.equal((await asked)?.key, CODEX);
  assert.equal(m.booting.size, 0, 'forgotten once attached');
  assert.equal((await proto.liveByRunSoon.call(m, 'r9', 5000))?.key, CODEX, 'an attached run answers at once');
  // A run nobody started, and a start that failed, answer at once.
  let t = Date.now();
  assert.equal(await proto.liveByRunSoon.call(m, 'nope', 5000), null);
  const failed = proto.markBooting.call(m, 'r10');
  const gone = proto.liveByRunSoon.call(m, 'r10', 5000);
  failed();
  assert.equal(await gone, null);
  assert.ok(Date.now() - t < 1000, 'no waiting for those');
  // A start that hangs is waited for only so long.
  proto.markBooting.call(m, 'r11');
  t = Date.now();
  assert.equal(await proto.liveByRunSoon.call(m, 'r11', 60), null);
  assert.ok(Date.now() - t >= 50);
});

test('a run an agent switch starts answers for its session at once, until it is attached or ends', async () => {
  // Switching a session to another program starts the new one apart and attaches it only once it has started, while
  // Claude Code's start waits for its tools: the app's MCP server answered it 404 and it had none all session (seen
  // 8 December 2026, a Codex session switched to Claude Code, whose lead then started a deploy with `hydor run`).
  const m = manager();
  m.booting = new Map();
  m.liveByRun = proto.liveByRun;
  const LEAD = 'codex:01a25288-607b-72e3-9811-6708c657bb89';
  const start = Runner.start;
  const runners: EventEmitter[] = [];
  let fail = false;
  (Runner as any).start = async (meta: any) => {
    if (fail) throw new Error('no runner');
    const r: any = new EventEmitter();
    r.meta = meta;
    runners.push(r);
    return r;
  };
  const meta = (runId: string, agent = 'claude') => ({ runId, agent, key: LEAD, createdAt: 0, cwd: '/work', opts: {} });
  try {
    // The old program is still the session's while the new one starts: its run answers as itself.
    m.lives.set(LEAD, { ...live(LEAD, 'old'), agent: 'codex' });
    const next = await proto.startRunner.call(m, meta('s1'), { cmd: 'claude', args: [], cwd: '/work', env: {} }, true);
    const t = Date.now();
    assert.deepEqual(await proto.liveByRunSoon.call(m, 's1', 5000), { key: LEAD, agent: 'claude', cwd: '/work', acpAgent: undefined });
    assert.ok(Date.now() - t < 1000, 'no waiting for it');
    assert.equal(proto.liveByRun.call(m, 'old')?.agent, 'codex');
    // Attached: the session's own process now (the old one stops), and the switch forgets it.
    const warn = console.warn;
    console.warn = () => {};
    try {
      proto.attach.call(m, { ...live(LEAD, 's1'), runner: next });
    } finally {
      console.warn = warn;
    }
    assert.equal(m.switchRuns.size, 0);
    assert.equal(proto.liveByRun.call(m, 's1')?.key, LEAD);
    // A switch given up on: its process ends, and its address answers no more.
    m.lives.clear();
    const dropped = await proto.startRunner.call(m, { ...meta('s2', 'acp'), connectionDelegation: 'grant' }, { cmd: 'agy', args: [], cwd: '/work', env: {} }, true, 'antigravity');
    assert.equal(proto.liveByRun.call(m, 's2')?.acpAgent, 'antigravity');
    assert.equal(proto.liveByRun.call(m, 's2')?.connectionDelegation, 'grant');
    dropped.emit('exit');
    assert.equal(proto.liveByRun.call(m, 's2'), null);
    // A start that failed is not kept, and an ordinary start (attached as it starts) is never noted here.
    fail = true;
    await assert.rejects(proto.startRunner.call(m, meta('s3'), { cmd: 'claude', args: [], cwd: '/work', env: {} }, true), /no runner/);
    fail = false;
    await proto.startRunner.call(m, meta('s4'), { cmd: 'claude', args: [], cwd: '/work', env: {} }, false);
    assert.equal(m.switchRuns.size, 0);
    assert.equal(proto.liveByRun.call(m, 's4'), null);
  } finally {
    (Runner as any).start = start;
  }
});

test('each run of a session reads MCP servers of its own, with its own address', () => {
  const o = (runId: string) => ({ cwd: '/', sessionId: '00000000-0000-0000-0000-0000000000aa', pageServer: `http://127.0.0.1:8790/mcp/run/${runId}.sig`, runId });
  const files = ['run-one', 'run-two'].map((runId) => {
    const spec = claudeSpec(o(runId), {});
    const file = spec.args[spec.args.indexOf('--mcp-config') + 1];
    assert.equal(file, mcpRunFiles(runId).config);
    return file;
  });
  assert.notEqual(files[0], files[1]);
  assert.match(fs.readFileSync(files[0], 'utf8'), /run-one\.sig/);
  assert.match(fs.readFileSync(files[1], 'utf8'), /run-two\.sig/, 'the second run did not overwrite the first one’s file');
  assert.equal((fs.statSync(files[0]).mode & 0o777).toString(8), '600');
  removeMcpRunFiles('run-one');
  assert.ok(!fs.existsSync(files[0]));
  assert.ok(fs.existsSync(files[1]));
  removeMcpRunFiles('run-two');
});

test('the sweep keeps the files of running agents and of runs just starting, and removes the rest', () => {
  const dir = path.dirname(mcpRunFiles('x').config);
  fs.mkdirSync(dir, { recursive: true });
  const old = Date.now() / 1000 - 3600;
  const make = (name: string, fresh = false) => {
    const p = path.join(dir, name);
    fs.writeFileSync(p, '{}');
    if (!fresh) fs.utimesSync(p, old, old);
    return p;
  };
  const kept = [make('run-live.json'), make('11111111-2222-3333-4444-555555555555.json'), make('run-new.json', true)];
  const gone = [make('run-gone.json'), make('run-gone-instructions.md')];
  const m = manager();
  m.lives.set('claude:11111111-2222-3333-4444-555555555555', live('claude:11111111-2222-3333-4444-555555555555', 'run-live'));
  proto.sweepMcpRunFiles.call(m);
  for (const p of kept) assert.ok(fs.existsSync(p), `kept: ${path.basename(p)}`);
  for (const p of gone) assert.ok(!fs.existsSync(p), `removed: ${path.basename(p)}`);
  for (const p of kept) fs.rmSync(p, { force: true });
});

// ---- the mode a resumed session starts in ------------------------------------------------------------------------------------------

const scratch = fs.mkdtempSync(path.join(config.dataDir, 'starts-'));
const row = (db: ReturnType<typeof openDb>, key: string, o: { agent: string; acp?: string | null; mode?: string | null }) =>
  db.prepare('insert into app_sessions (key, agent, acp_agent, cwd, mode, created_at, updated_at) values (?, ?, ?, ?, ?, 1, 1)').run(key, o.agent, o.acp ?? null, scratch, o.mode ?? null);
const modeOf = (db: ReturnType<typeof openDb>, key: string) => (db.prepare('select mode from app_sessions where key = ?').get(key) as { mode: string | null }).mode;

/** startNow (a resumed session's start) over stand-ins for the agent's start, with what each is asked to start in. */
async function resumed(db: ReturnType<typeof openDb>, key: string, o: { prefs?: Record<string, string>; cfg?: Record<string, string> } = {}) {
  const spawned: any[] = [];
  const m: any = Object.create(proto);
  Object.assign(m, {
    db,
    lives: new Map(),
    agentStarts: new Map(),
    external: { get: () => null },
    sessionCwd: () => scratch,
    summary: () => ({ prefs: o.prefs ?? {} }),
    transcriptFor: () => null,
    accountOf: () => undefined,
    spawn: async (agent: string, _cwd: string, opts: any) => void spawned.push({ agent, ...opts }),
  });
  await proto.startNow.call(m, key, o.cfg ?? {});
  return spawned[0];
}

test('a resumed ACP session with no mode picked starts in none (it used to be kept as "auto"), and none is stored', async () => {
  const db = openDb(path.join(scratch, 'resume.db'));
  for (const acp of ['antigravity', 'grok', 'goose', CONSOLE_ID]) {
    const key = `acp:${acp}-1`;
    row(db, key, { agent: 'acp', acp });
    const o = await resumed(db, key);
    assert.equal(o.mode, undefined, acp);
    assert.equal(o.acpAgent, acp);
    assert.equal(modeOf(db, key), null, `${acp}: nothing is stored as picked`);
  }
});

test('a resumed ACP session with a mode picked keeps it, and one asked for now wins over it', async () => {
  const db = openDb(path.join(scratch, 'resume2.db'));
  row(db, 'acp:agy-2', { agent: 'acp', acp: 'antigravity', mode: 'bypass' });
  assert.equal((await resumed(db, 'acp:agy-2', { prefs: { mode: 'bypass' } })).mode, 'bypass');
  assert.equal(modeOf(db, 'acp:agy-2'), 'bypass');
  assert.equal((await resumed(db, 'acp:agy-2', { prefs: { mode: 'bypass' }, cfg: { mode: 'plan' } })).mode, 'plan');
  assert.equal(modeOf(db, 'acp:agy-2'), 'plan', 'and it is the one kept');
  row(db, 'acp:grok-2', { agent: 'acp', acp: 'grok', mode: 'edits' });
  assert.equal((await resumed(db, 'acp:grok-2', { prefs: { mode: 'edits' } })).mode, 'edits');
});

test('a resumed Claude Code session starts in Ask and a Codex one in Auto when none is picked, as before', async () => {
  const db = openDb(path.join(scratch, 'resume3.db'));
  row(db, 'claude:c-3', { agent: 'claude' });
  row(db, 'codex:x-3', { agent: 'codex' });
  assert.equal((await resumed(db, 'claude:c-3')).mode, 'default');
  assert.equal((await resumed(db, 'codex:x-3')).mode, 'auto');
  assert.equal(modeOf(db, 'claude:c-3'), 'default');
  assert.equal(modeOf(db, 'codex:x-3'), 'auto');
  assert.equal((await resumed(db, 'claude:c-3', { prefs: { mode: 'bypassPermissions' } })).mode, 'bypassPermissions');
});

// ---- the one-time clean-up of the "auto" nobody picked --------------------------------------------------------------------------------

const manage = (db: ReturnType<typeof openDb>) => new SessionManager(db, Object.assign(new EventEmitter(), { poke() {} }) as any, {} as any, {} as any);

test('the constructor clears "auto" of ACP sessions once, except Custom’s, and leaves every other mode and agent alone', () => {
  const db = openDb(path.join(scratch, 'clean.db'));
  const rows: [string, { agent: string; acp?: string | null; mode?: string | null }, string | null][] = [
    ['acp:agy', { agent: 'acp', acp: 'antigravity', mode: 'auto' }, null],
    ['acp:grok', { agent: 'acp', acp: 'grok', mode: 'auto' }, null],
    ['acp:goose', { agent: 'acp', acp: 'goose', mode: 'auto' }, null],
    ['acp:none', { agent: 'acp', acp: null, mode: 'auto' }, null],
    ['acp:custom', { agent: 'acp', acp: CONSOLE_ID, mode: 'auto' }, 'auto'],
    ['acp:agy-bypass', { agent: 'acp', acp: 'antigravity', mode: 'bypass' }, 'bypass'],
    ['acp:agy-plan', { agent: 'acp', acp: 'antigravity', mode: 'plan' }, 'plan'],
    ['acp:agy-none', { agent: 'acp', acp: 'antigravity', mode: null }, null],
    ['claude:a', { agent: 'claude', mode: 'auto' }, 'auto'],
    ['codex:a', { agent: 'codex', mode: 'auto' }, 'auto'],
  ];
  for (const [key, o] of rows) row(db, key, o);
  assert.ok(!kvGet(db, 'acp.auto-mode'));
  manage(db);
  for (const [key, , want] of rows) assert.equal(modeOf(db, key), want, key);
  assert.equal(kvGet(db, 'acp.auto-mode'), '1');
  // Once: a session that is put in Auto later (the app’s own Auto, picked) is kept at the next start.
  db.prepare("update app_sessions set mode = 'auto' where key = 'acp:agy'").run();
  manage(db);
  assert.equal(modeOf(db, 'acp:agy'), 'auto');
});

test('the clean-up does not run again once it has, and it runs on a database that has no session yet', () => {
  const db = openDb(path.join(scratch, 'clean2.db'));
  manage(db);
  assert.equal(kvGet(db, 'acp.auto-mode'), '1');
  kvSet(db, 'acp.auto-mode', '1');
  row(db, 'acp:late', { agent: 'acp', acp: 'grok', mode: 'auto' });
  manage(db);
  assert.equal(modeOf(db, 'acp:late'), 'auto');
});

// ---- the catalog before any session ---------------------------------------------------------------------------------------------------

test('the catalog of Antigravity CLI and Grok Build lists their modes before any session, with Ask as the default; no program runs', async () => {
  const db = openDb(path.join(scratch, 'catalog.db'));
  kvSet(db, 'acp_agents', JSON.stringify([{ id: 'antigravity', name: 'Antigravity CLI', command: 'agy', args: ['acp'] }, { id: 'grok', name: 'Grok Build', command: 'grok', args: ['agent', 'stdio'] }, { id: 'goose', name: 'Goose', command: 'goose', args: ['acp'] }]));
  // The program is asked for its models briefly: stood in for, so that none runs.
  let asked = 0;
  for (const a of ['antigravity', 'grok'] as const) acpControl(db, a).models = async () => (asked++, [{ value: 'm1', label: 'M1' }]) as any;
  const m = manage(db);
  const agy = await m.catalog('acp', 'antigravity');
  assert.deepEqual(agy.modes.map((x) => x.value), ['default', 'accept-edits', 'auto', 'plan', 'bypass']);
  assert.deepEqual(agy.modes.map((x) => x.label), ['Ask', 'Accept edits', 'Auto', 'Plan', 'Bypass']);
  for (const x of agy.modes) assert.ok(x.description, x.value);
  assert.equal(agy.defaultMode, 'default');
  assert.deepEqual(agy.models.map((x) => x.value), ['m1']);
  const grok = await m.catalog('acp', 'grok');
  assert.deepEqual(grok.modes.map((x) => x.value), ['default', 'edits', 'bypass']);
  assert.equal(grok.defaultMode, 'default');
  assert.ok(asked >= 2, 'their models were asked of the (stand-in) programs');
  // Another ACP agent lists its own and has no default of the app's.
  const other = await m.catalog('acp', 'goose');
  assert.deepEqual(other.modes, []);
  assert.equal(other.defaultMode, '');
  // Once a session has opened, what the program said is listed (the app's own beside it, as the session lists them).
  (m as any).acpOffers.set('antigravity', { models: [], modes: [{ value: 'default', label: 'Ask', description: 'x' }, { value: 'plan', label: 'Plan', description: 'y' }] });
  const after = await m.catalog('acp', 'antigravity');
  assert.deepEqual(after.modes.map((x) => x.value), ['default', 'plan']);
  assert.equal(after.defaultMode, 'default');
});

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}\n     ${(e as Error).stack ?? e}`);
  }
}
console.log(`${passed}/${tests.length} passed`);
fs.rmSync(scratch, { recursive: true, force: true });
process.exit(passed === tests.length ? 0 : 1);
