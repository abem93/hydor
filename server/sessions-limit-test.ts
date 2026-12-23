// Script test for how a session moves to another account at the plan's usage limit (SessionManager.afterTurn,
// switchAtLimit, switchForSubagents, beforeResume), above all for its own background subagents the limit stopped:
// a turn the agent starts by itself on a subagent's notice and the limit refuses at once is a "quick turn" that still
// counts; the move waits for subagents still at work; a session that is idle with subagents stopped at the limit moves
// too; and what it tells the agent names them. Also what happens when that move fails (the error toast, and the
// continue at the reset with Resume after usage limits on), and moveToAccount over a stale copy of the history the
// other account already holds (cleared before the agent stops, or refused with the agent left running). The model
// counts too: a limit of another model alone (Weekly · Fable only) does not hold a Sonnet session back, and an account
// whose plan turned the session's model away is passed over for it.
// Build and run with a scratch data folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/sessions-limit-test.ts
//   DATA_DIR=/tmp/hydor-test-limit CLAUDE_CONFIG_DIR=/tmp/hydor-test-limit/claude CODEX_HOME=/tmp/hydor-test-limit/codex GROK_HOME=/tmp/hydor-test-limit/grok node dist/dev/sessions-limit-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { accountById, addAccount, clearRefused, noteRefused, removeAccount, setApiKey, subscriptionRefused } from './accounts.ts';
import { config } from './config.ts';
import { vaultTables } from './connections/vault.ts';
import { HttpError } from './auth.ts';
import { kvGet, kvSet, openDb } from './db.ts';
import { LIMIT_RETRY_MS, REFUSED_LOOK_MS, SessionManager, subagentsLine } from './sessions.ts';
import { isSignedOut, markSignedIn, markSignedOut, markVerified, needSignIn, needVerify, noteSignIn, onSignedIn, onVerified, resetSignIn, signInNeeds } from './signin.ts';
import { OWN_ACCOUNT } from '../shared/account-agents.ts';
import { antigravityControl } from './agents/antigravity.ts';
import { acpTranscriptPath } from './agents/acp.ts';
import { setSessionExtra } from './sessionExtra.ts';
import { reportBegins, reportEnds } from './children/family.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-limit-test-'));
const db = openDb(path.join(tmp, 'test.db'));
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

const KEY = 'claude:00000000-0000-0000-0000-000000000001';
const proto = SessionManager.prototype as any;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const okLimited = { ok: true, limited: { label: 'x', resetsAt: null }, windows: [] };

type Task = { status: string; kind: string; description: string };
const agentTask = (description: string, status = 'running'): Task => ({ status, kind: 'local_agent', description });

/** A stand-in for a running Claude Code session's adapter. */
function fakeAdapter(status = 'idle') {
  return { tasks: new Map<string, Task>(), limitTasks: new Map<string, string>(), state: { status }, limitStopped: undefined as boolean | undefined, signedOut: undefined as boolean | undefined, exited: false };
}

/** The manager's own methods, with stand-ins for everything that would reach an agent, an account or the network. */
function manager(opts: { adapter?: ReturnType<typeof fakeAdapter>; free?: { id: string } | null; usage?: unknown } = {}) {
  const adapter = opts.adapter ?? fakeAdapter();
  const calls = {
    switchAtLimit: [] as unknown[][],
    switchForSubagents: [] as unknown[][],
    carryOver: [] as unknown[][],
    delivered: [] as string[],
    sent: [] as unknown[][],
    usageOf: [] as unknown[][],
    toasts: [] as unknown[],
  };
  let from: string | undefined = 'a';
  const m: any = {
    db,
    lives: new Map([[KEY, { adapter }]]),
    statuses: new Map(),
    endedTurns: new Map(),
    turnHeads: new Map(),
    limitHits: new Set<string>(),
    limitEnds: new Map(),
    signedOutHits: new Set<string>(),
    signedOutEnds: new Map<string, number>(),
    subscriptionEnds: new Map<string, number>(),
    subscriptionRecoveries: new Map(),
    switching: new Set<string>(),
    userStopped: new Set<string>(),
    moveNotes: new Map<string, string>(),
    limitAfter: new Map(),
    limitReads: new Map(),
    moveTurns: new Map(),
    arriving: new Map(),
    landings: new Map(),
    onLimited: () => {},
    resumeLookup: undefined as undefined | ((k: string) => number | undefined),
    external: { get: () => null },
    // What watchStatus would otherwise run for real.
    notify: () => {},
    keepEnding: () => {},
    retitle: async () => {},
    chargeOwner: () => {},
    heldDone: new Map<string, number>(),
    stillAtWork: () => false,
    runningHelpers: () => new Map(),
    lastReply: () => null,
    queueSummary: () => {},
    leaveCredit: async () => {},
    setFlags: () => {},
    emit: (...a: unknown[]) => {
      if (a[0] === 'toast') calls.toasts.push(a[1]);
      return true;
    },
    controlFor: () => ({ lastUsage: { limited: null } }),
    accountOf: () => from,
    accountName: (_agent: string, id: string | undefined) => `Account ${id ?? 'default'}`,
    usageOf: async (...a: unknown[]) => {
      calls.usageOf.push(a);
      return opts.usage;
    },
    freeAccount: async () => (opts.free === undefined ? { id: 'b', used: 0 } : opts.free),
    carryOver: async (...a: unknown[]) => {
      calls.carryOver.push(a);
      return false;
    },
    deliverOrQueue: async (_key: string, text: string) => {
      calls.delivered.push(text);
    },
    send: async (...a: unknown[]) => {
      calls.sent.push(a);
    },
    toCredit: async () => false,
    creditKey: async () => null,
    resumeAfterLimit: async () => {},
    row: () => undefined,
    summary: () => null,
    exists: () => true,
  };
  m.accountAgentOf = proto.accountAgentOf.bind(m);
  m.familyOf = proto.familyOf.bind(m);
  m.refusesModel = proto.refusesModel.bind(m);
  m.refusedSubscription = proto.refusedSubscription.bind(m);
  m.acpAccountAgentOf = proto.acpAccountAgentOf.bind(m);
  m.lastUsageOf = proto.lastUsageOf.bind(m);
  m.afterTurn = proto.afterTurn.bind(m);
  m.finishedNotice = proto.finishedNotice.bind(m);
  m.releaseHeld = proto.releaseHeld.bind(m);
  m.afterLimit = proto.afterLimit.bind(m);
  m.afterSignOut = proto.afterSignOut.bind(m);
  m.afterSubscriptionRefusal = proto.afterSubscriptionRefusal.bind(m);
  m.waitForAccount = proto.waitForAccount.bind(m);
  m.stoppedBySubscription = proto.stoppedBySubscription.bind(m);
  m.switchAtLimit = proto.switchAtLimit.bind(m);
  m.switchForSubagents = proto.switchForSubagents.bind(m);
  m.subagentsAtWork = proto.subagentsAtWork.bind(m);
  m.subagentsToContinue = proto.subagentsToContinue.bind(m);
  // The real waiting, with short timings.
  m.subagentsStop = (key: string) => proto.subagentsStop.call(m, key, 300, 20);
  m.takeMoveNote = proto.takeMoveNote.bind(m);
  // Moves by themselves: in turn (inTurn), what they landed as (landed, landingOn, keptFor), and the limit's time.
  m.inTurn = proto.inTurn.bind(m);
  m.landed = proto.landed.bind(m);
  m.landingOn = proto.landingOn.bind(m);
  m.keptFor = proto.keptFor.bind(m);
  m.limitKept = proto.limitKept.bind(m);
  m.leaveLimit = proto.leaveLimit.bind(m);
  m.limitLiftsAt = proto.limitLiftsAt.bind(m);
  m.busyOn = proto.busyOn.bind(m);
  m.usageSoon = proto.usageSoon.bind(m);
  return {
    m,
    adapter,
    calls,
    setFrom: (a: string | undefined) => (from = a),
    watchStatus: proto.watchStatus.bind(m) as (list: unknown[]) => void,
    switchAtLimit: proto.switchAtLimit.bind(m) as (key: string, resetsAt: number | undefined) => Promise<unknown>,
    switchForSubagents: proto.switchForSubagents.bind(m) as (key: string) => Promise<unknown>,
    beforeResume: proto.beforeResume.bind(m) as (key: string) => Promise<boolean>,
    continueAfterLimit: proto.continueAfterLimit.bind(m) as (key: string) => Promise<'goal' | 'send' | 'wait'>,
    resumeAfterLimit: proto.resumeAfterLimit.bind(m) as (key: string, resetsAt: number | undefined) => Promise<unknown>,
    takeMoveNote: m.takeMoveNote as (key: string, text: string) => string,
  };
}

const summary = (status: string, extra: Record<string, unknown> = {}) => ({ key: KEY, agent: 'claude', cwd: tmp, title: 'A session', account: 'a', live: { status }, ...extra });

/** Records watchStatus's calls to the two moves instead of running them. */
function recording(t: ReturnType<typeof manager>) {
  t.m.switchAtLimit = (...a: unknown[]) => (t.calls.switchAtLimit.push(a), Promise.resolve());
  t.m.switchForSubagents = (...a: unknown[]) => (t.calls.switchForSubagents.push(a), Promise.resolve());
}

/** A turn that began and ended between two looks at the session. */
function quickTurn(t: ReturnType<typeof manager>, extra: Record<string, unknown> = {}) {
  t.m.statuses.set(KEY, { status: 'idle', turnStart: 0 });
  t.m.endedTurns.set(KEY, Date.now() - 500);
  t.watchStatus([summary('idle', extra)]);
}

// ---- the "Finished" notice waits while what the session started still runs ----------------------------

/** watchStatus with the real notice parts, recording the notices; a held one goes out 30 ms after its work ends. */
function noticing() {
  const t = manager();
  const notices: { kind: string; body?: string }[] = [];
  let current: unknown = summary('idle');
  t.m.notify = (n: { kind: string }) => notices.push(n);
  t.m.stillAtWork = proto.stillAtWork.bind(t.m);
  t.m.releaseHeld = (key: string, grace = 30) => proto.releaseHeld.call(t.m, key, grace);
  t.m.summary = () => current;
  const look = (s: unknown) => {
    current = s;
    t.watchStatus([s]);
  };
  /** Its turn (of `ms`) ends now, with these background tasks still listed. */
  const turnEnds = (ms: number, tasks: unknown[]) => {
    t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() - ms });
    look(summary('idle', { live: { status: 'idle', backgroundTasks: tasks } }));
  };
  return { t, notices, look, turnEnds };
}
const command = (status = 'running') => ({ id: 'b1', kind: 'local_bash', description: 'npm run build', status });
const done = (notices: { kind: string }[]) => notices.filter((n) => n.kind === 'done').length;

test('a lead stays busy from child completion through the transcript delay and overlapping reports', async () => {
  const { m, watchStatus } = manager();
  const key = 'claude:report-child';
  const parent = 'claude:report-lead';
  setSessionExtra(db, key, { parent });
  m.queues = new Map();
  m.runningHelpers = proto.runningHelpers.bind(m);
  const pending = () => m.runningHelpers().get(parent)?.size ?? 0;
  m.endedTurns.set(key, Date.now() - 500);
  assert.equal(pending(), 1, 'the first summary is built before watchStatus');
  watchStatus([summary('idle', { key, extra: { parent } })]);
  assert.equal(pending(), 1, 'waiting for the transcript');
  reportBegins(key);
  try {
    await sleep(1600);
    assert.equal(pending(), 1, 'the report is still being delivered');
  } finally {
    reportEnds(key);
  }
  assert.equal(pending(), 0);
  db.prepare('delete from app_sessions where key = ?').run(key);
});

for (const fresh of ['job', 'turn'] as const) {
  test(`finished notice: a fresh ${fresh} during the 1500 ms delay holds the notice until work ends`, async () => {
    const { notices, look, turnEnds } = noticing();
    turnEnds(60_000, []);
    look(fresh === 'job' ? summary('idle', { jobs: 1 }) : summary('working'));
    await sleep(1600);
    const premature = done(notices);
    look(summary('idle', { jobs: 0 }));
    await sleep(1650);
    assert.deepEqual([premature, done(notices)], [0, 1], `fresh ${fresh} holds the notice, then exactly one follows`);
  });
}

test('finished notice: open commands hold it until completion', async () => {
  const { t, notices, look } = noticing();
  t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() - 60_000 });
  look(summary('idle', { live: { status: 'idle', openCommands: 1 } }));
  await sleep(1600);
  assert.equal(done(notices), 0);
  assert.ok(t.m.heldDone.has(KEY));
  look(summary('idle', { live: { status: 'idle', openCommands: 0 } }));
  await sleep(100);
  assert.equal(done(notices), 1);
});

test('finished notice: held while a background command still runs, sent once it ends with no turn after it', async () => {
  const { t, notices, look, turnEnds } = noticing();
  turnEnds(60_000, [command()]);
  await sleep(1700);
  assert.equal(done(notices), 0);
  assert.ok(t.m.heldDone.has(KEY));
  // The command ends, and the agent takes no turn on it.
  look(summary('idle', { live: { status: 'idle', backgroundTasks: [] } }));
  await sleep(150);
  assert.equal(done(notices), 1);
  assert.equal(t.m.heldDone.has(KEY), false);
});

test('finished notice: a held one goes out at the end of the next turn, however short, once nothing runs', async () => {
  const { notices, turnEnds } = noticing();
  turnEnds(60_000, [command()]);
  // The command ends and wakes the agent for a 2-second turn.
  turnEnds(2_000, [command('completed')]);
  await sleep(1700);
  assert.equal(done(notices), 1);
  // A short turn with no notice held sends none, as before.
  turnEnds(2_000, []);
  await sleep(1700);
  assert.equal(done(notices), 1);
});

test('finished notice: sent at once with nothing running; held while a Hydor subagent works; dropped when the process ends', async () => {
  const { t, notices, look, turnEnds } = noticing();
  turnEnds(60_000, []);
  await sleep(1700);
  assert.equal(done(notices), 1);
  t.m.runningHelpers = () => new Map([[KEY, new Set(['claude:child'])]]);
  turnEnds(60_000, []);
  await sleep(1700);
  assert.equal(done(notices), 1);
  assert.ok(t.m.heldDone.has(KEY));
  // Its process ends: the notice held for that work no longer comes, even once the subagent is done.
  look(summary('off', { live: null }));
  assert.equal(t.m.heldDone.has(KEY), false);
  t.m.runningHelpers = () => new Map();
  look(summary('idle', { live: { status: 'idle', backgroundTasks: [] } }));
  await sleep(150);
  assert.equal(done(notices), 1);
});

test('finished notice: held while its jobs wait or run, also once its process ends, and sent when they are over', async () => {
  const { t, notices, look } = noticing();
  t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() - 60_000 });
  look(summary('idle', { live: { status: 'idle', backgroundTasks: [] }, jobs: 2 }));
  await sleep(1700);
  assert.equal(done(notices), 0);
  assert.ok(t.m.heldDone.has(KEY));
  // Its process ends: a detached job runs on, and the notice waits for it.
  look(summary('off', { live: null, jobs: 1 }));
  assert.ok(t.m.heldDone.has(KEY));
  look(summary('off', { live: null, jobs: 1 }));
  await sleep(150);
  assert.equal(done(notices), 0);
  // The last job ends with no turn after it.
  look(summary('off', { live: null }));
  await sleep(150);
  assert.equal(done(notices), 1);
  assert.equal(t.m.heldDone.has(KEY), false);
});

// ---- watchStatus -> afterTurn ---------------------------------------------------------

test('a quick turn that hit the limit moves the session, once, and forgets the hit', () => {
  const t = manager();
  recording(t);
  t.m.limitHits.add(KEY);
  quickTurn(t);
  assert.equal(t.calls.switchAtLimit.length, 1);
  assert.equal(t.calls.switchAtLimit[0][0], KEY);
  assert.equal(t.calls.switchForSubagents.length, 0);
  assert.equal(t.m.limitHits.has(KEY), false);
  assert.ok(t.m.limitEnds.has(KEY), 'the turn end at the limit is noted');
});

test('a quick turn without a hit but with subagents the limit stopped moves it for them', () => {
  const t = manager();
  recording(t);
  t.adapter.limitTasks.set('t1', 'Check the logs');
  quickTurn(t);
  assert.equal(t.calls.switchAtLimit.length, 0);
  assert.equal(t.calls.switchForSubagents.length, 1);
  assert.equal(t.calls.switchForSubagents[0][0], KEY);
});

test('a quick turn with neither moves nothing', () => {
  const t = manager();
  recording(t);
  quickTurn(t);
  assert.equal(t.calls.switchAtLimit.length, 0);
  assert.equal(t.calls.switchForSubagents.length, 0);
});

test('nothing moves with Switch accounts off, for an external session, for acp, without onLimited, or with a resume set', () => {
  const cases: [string, (t: ReturnType<typeof manager>) => Record<string, unknown>][] = [
    ['external', () => ({ external: { client: 'VS Code', status: 'idle' } })],
    ['acp', () => ({ agent: 'acp' })],
    ['no onLimited', (t) => ((t.m.onLimited = undefined), {})],
    ['resume set', (t) => ((t.m.resumeLookup = () => 123), {})],
  ];
  for (const [name, setup] of cases) {
    const t = manager();
    recording(t);
    t.adapter.limitTasks.set('t1', 'A');
    t.m.limitHits.add(KEY);
    quickTurn(t, setup(t));
    assert.equal(t.calls.switchAtLimit.length + t.calls.switchForSubagents.length, 0, name);
  }
  kvSet(db, 'auto_switch', '0');
  try {
    const t = manager();
    recording(t);
    t.adapter.limitTasks.set('t1', 'A');
    t.m.limitHits.add(KEY);
    quickTurn(t);
    assert.equal(t.calls.switchAtLimit.length + t.calls.switchForSubagents.length, 0, 'Switch accounts off');
  } finally {
    kvSet(db, 'auto_switch', '1');
  }
});

test('a normal turn end (working to idle) with a hit moves the session', () => {
  const t = manager();
  recording(t);
  t.m.limitHits.add(KEY);
  t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() });
  t.watchStatus([summary('idle')]);
  assert.equal(t.calls.switchAtLimit.length, 1);
  assert.equal(t.calls.switchForSubagents.length, 0);
  assert.equal(t.m.limitHits.has(KEY), false);
});

test('a normal turn end without a hit moves nothing, with subagents stopped at the limit it moves for them', () => {
  const t = manager();
  recording(t);
  t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() });
  t.watchStatus([summary('idle')]);
  assert.equal(t.calls.switchAtLimit.length + t.calls.switchForSubagents.length, 0);
  t.adapter.limitTasks.set('t1', 'A');
  t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() });
  t.watchStatus([summary('idle')]);
  assert.equal(t.calls.switchForSubagents.length, 1);
});

// ---- switchAtLimit --------------------------------------------------------------------

test('switchAtLimit waits for a subagent still at work, then moves and names the ones the limit stopped', async () => {
  const t = manager();
  const task = agentTask('Check the logs');
  t.adapter.tasks.set('t1', task);
  setTimeout(() => {
    task.status = 'failed';
    t.adapter.limitTasks.set('t1', 'Check the logs');
  }, 100);
  const started = Date.now();
  await t.switchAtLimit(KEY, undefined);
  assert.ok(Date.now() - started >= 90, 'it waited');
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'limit']]);
  assert.equal(t.calls.delivered.length, 1);
  const msg = t.calls.delivered[0];
  assert.ok(msg.includes('reached its usage limit, so this session now runs on Account b'), msg);
  assert.ok(msg.includes('"Check the logs"'), msg);
  assert.ok(msg.includes('SendMessage'), msg);
  assert.equal(t.m.switching.has(KEY), false, 'the move is over');
});

test('switchAtLimit names the subagents the limit stopped and the ones still at work, once each', async () => {
  const t = manager();
  t.adapter.limitTasks.set('t1', 'Check the logs');
  t.adapter.limitTasks.set('t2', 'Read the docs');
  t.adapter.tasks.set('t3', agentTask('Read the docs'));
  const stopping = setTimeout(() => t.adapter.tasks.get('t3')!.status === 'running' && (t.adapter.tasks.get('t3')!.status = 'stopped'), 60);
  await t.switchAtLimit(KEY, undefined);
  clearTimeout(stopping);
  const msg = t.calls.delivered[0];
  assert.ok(msg.includes('"Check the logs" and "Read the docs"'), msg);
  assert.equal(msg.split('"Read the docs"').length, 2, 'named once');
});

test('switchAtLimit does not move when, while it waited, a turn got through (limitStopped false)', async () => {
  const t = manager();
  const task = agentTask('A');
  t.adapter.tasks.set('t1', task);
  setTimeout(() => {
    t.adapter.limitStopped = false;
    task.status = 'completed';
  }, 100);
  await t.switchAtLimit(KEY, undefined);
  assert.equal(t.calls.carryOver.length, 0);
  assert.equal(t.calls.delivered.length, 0);
});

test('switchAtLimit does not move when, while it waited, you stopped the session', async () => {
  const t = manager();
  const task = agentTask('A');
  t.adapter.tasks.set('t1', task);
  setTimeout(() => {
    t.m.userStopped.add(KEY);
    task.status = 'stopped';
  }, 100);
  await t.switchAtLimit(KEY, undefined);
  assert.equal(t.calls.carryOver.length, 0);
  assert.equal(t.calls.delivered.length, 0);
});

test('switchAtLimit does not move when, while it waited, the session moved to another account', async () => {
  const t = manager();
  const task = agentTask('A');
  t.adapter.tasks.set('t1', task);
  setTimeout(() => {
    t.setFrom('c');
    task.status = 'stopped';
  }, 100);
  await t.switchAtLimit(KEY, undefined);
  assert.equal(t.calls.carryOver.length, 0);
});

test('switchAtLimit with nothing to wait for moves at once, whatever limitStopped says', async () => {
  const t = manager();
  t.adapter.limitStopped = false;
  t.m.userStopped.add(KEY);
  await t.switchAtLimit(KEY, undefined);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'limit']]);
  assert.ok(!t.calls.delivered[0].includes('subagent'), 'no subagent line without subagents');
});

test('switchAtLimit also waits while the turn the agent starts on a notice is working', async () => {
  const t = manager();
  t.adapter.state.status = 'working';
  setTimeout(() => (t.adapter.state.status = 'idle'), 100);
  const started = Date.now();
  await t.switchAtLimit(KEY, undefined);
  assert.ok(Date.now() - started >= 90, 'it waited');
  assert.equal(t.calls.carryOver.length, 1);
});

// ---- switchAtLimit: how the session carries on -----------------------------------------

/** Makes switchAtLimit wait for a subagent at work, which `during` changes after 100 ms. */
function waitsFor(t: ReturnType<typeof manager>, during: (done: () => void) => void) {
  const task = agentTask('A');
  t.adapter.tasks.set('t1', task);
  setTimeout(() => during(() => (task.status = 'stopped')), 100);
}

test('switchAtLimit says it moved to the other account', async () => {
  const t = manager();
  assert.deepEqual(await t.switchAtLimit(KEY, undefined), { goes: 'account', to: 'Account b' });
});

test('switchAtLimit says it moved to API credit when no account has usage left and credit is on', async () => {
  const t = manager({ free: null });
  t.m.toCredit = async () => true;
  assert.deepEqual(await t.switchAtLimit(KEY, undefined), { goes: 'credit' });
  assert.equal(t.calls.delivered.length, 1);
  assert.ok(t.calls.delivered[0].includes('API credit'), t.calls.delivered[0]);
});

test('Codex switches to credit after finding no free plan account', async () => {
  const t = manager({ free: null });
  const key = 'codex:credit-test';
  t.m.lives.set(key, { adapter: t.adapter });
  t.m.accountAgentOf = () => 'codex';
  let called = 0;
  t.m.toCredit = async (k: string) => { assert.equal(k, key); called++; return true; };
  assert.deepEqual(await t.switchAtLimit(key, undefined), { goes: 'credit' });
  assert.equal(called, 1);
});

test('Codex can continue on credit with account switching disabled, without moving to a spare account', async () => {
  const t = manager();
  const undoSwitch = kvTemp('auto_switch', '0');
  const undoCredit = kvTemp('api_credit', '1');
  try {
    t.m.accountAgentOf = () => 'codex';
    t.m.toCredit = async () => true;
    t.m.afterTurn({ key: KEY, agent: 'codex' }, true, Date.now());
    assert.deepEqual(await t.m.limitAfter.get(KEY).after, { goes: 'credit' });
    assert.equal(t.calls.carryOver.length, 0);
  } finally {
    undoSwitch();
    undoCredit();
  }
});

test('Codex leaving credit checks the Codex plan and stops when it has room', async () => {
  const t = manager();
  const key = 'codex:credit-test';
  t.m.lives.set(key, { adapter: t.adapter, apiCredit: true });
  t.m.accountAgentOf = () => 'codex';
  t.m.usageOf = async (...args: unknown[]) => { t.calls.usageOf.push(args); return { ok: true, limited: null, windows: [] }; };
  let stopped = '';
  t.m.stopAndWait = async (k: string) => { stopped = k; };
  await proto.leaveCredit.call(t.m, key);
  assert.deepEqual(t.calls.usageOf, [['codex', 'a', 600_000]]);
  assert.equal(stopped, key);
});

test('Codex credit key requires its own key, readable limited usage and no spare plan', async () => {
  const t = manager({ free: null });
  const undoCredit = kvTemp('api_credit', '1');
  const undoSwitch = kvTemp('auto_switch', '1');
  vaultTables(db);
  const credit = () => proto.creditKey.call(t.m, 'credit-test', null, 'codex');
  try {
    setApiKey(db, 'credit-test', 'fake-claude-key', 'test', 'claude');
    t.m.usageOf = async () => okLimited;
    assert.equal(await credit(), null, 'a Claude key cannot pay for Codex');
    setApiKey(db, 'credit-test', 'fake-codex-key', 'test', 'codex');
    t.m.usageOf = async () => null;
    assert.equal(await credit(), null, 'unknown usage cannot start paid work');
    t.m.usageOf = async () => ({ ok: false });
    assert.equal(await credit(), null, 'signed-out or failed usage cannot start paid work');
    t.m.usageOf = async () => ({ ...okLimited, signedOut: true });
    assert.equal(await credit(), null, 'signed-out usage cannot authorize credit even with cached exhausted windows');
    t.m.usageOf = async () => ({ ...okLimited, fetchedAt: Date.now() - 2000, limited: { label: 'x', resetsAt: Date.now() - 1000 } });
    assert.equal(await credit(), null, 'a cached limit past its reset cannot authorize credit');
    t.m.usageOf = async () => okLimited;
    t.m.freeAccount = async () => ({ id: 'spare' });
    assert.equal(await credit(), null, 'a spare plan takes priority');
    t.m.freeAccount = async () => null;
    kvSet(db, 'api_credit', '0');
    assert.equal(await credit(), null, 'credit is disabled');
    kvSet(db, 'api_credit', '1');
    assert.equal(await credit(), 'fake-codex-key');
    t.m.usageOf = async () => { kvSet(db, 'api_credit', '0'); return okLimited; };
    assert.equal(await credit(), null, 'disabling credit while usage loads revokes the pending decision');
    kvSet(db, 'api_credit', '1');
    t.m.usageOf = async () => { setApiKey(db, 'credit-test', null, 'test', 'codex'); return okLimited; };
    assert.equal(await credit(), null, 'removing the key while usage loads revokes the pending decision');
    setApiKey(db, 'credit-test', 'fake-codex-key', 'test', 'codex');
    t.m.usageOf = async () => okLimited;
    t.m.controlFor = () => ({ limitsUnavailable: true });
    assert.equal(await credit(), null, 'cached limits after a failed read cannot authorize a charge');
  } finally {
    setApiKey(db, 'credit-test', null, 'test', 'claude');
    setApiKey(db, 'credit-test', null, 'test', 'codex');
    undoCredit();
    undoSwitch();
  }
});

test('switchAtLimit with no account free and Resume after usage limits on says what the resume says', async () => {
  const t = manager({ free: null });
  const resume = { goes: 'resume', at: 123 };
  const asked: unknown[][] = [];
  t.m.resumeAfterLimit = async (...a: unknown[]) => (asked.push(a), resume);
  kvSet(db, 'auto_resume', '1');
  try {
    assert.deepEqual(await t.switchAtLimit(KEY, 99), resume);
    assert.deepEqual(asked, [[KEY, 99]]);
  } finally {
    kvSet(db, 'auto_resume', '0');
  }
});

test('switchAtLimit with no account free and Resume after usage limits off says nothing carries on', async () => {
  const t = manager({ free: null });
  kvSet(db, 'auto_resume', '0');
  assert.equal(await t.switchAtLimit(KEY, undefined), null);
  assert.equal(t.calls.delivered.length, 0);
});

test('switchAtLimit says nothing carries on when, while it waited, you stopped the session', async () => {
  const t = manager();
  waitsFor(t, (done) => (t.m.userStopped.add(KEY), done()));
  assert.equal(await t.switchAtLimit(KEY, undefined), null);
});

test('switchAtLimit says where the session went when, while it waited, it moved to another account', async () => {
  const t = manager();
  waitsFor(t, (done) => (t.setFrom('c'), done()));
  assert.deepEqual(await t.switchAtLimit(KEY, undefined), { goes: 'account', to: 'Account c' });
  assert.equal(t.calls.carryOver.length, 0);
});

test('switchAtLimit says it went on when, while it waited, a turn got through', async () => {
  const t = manager();
  waitsFor(t, (done) => ((t.adapter.limitStopped = false), done()));
  assert.deepEqual(await t.switchAtLimit(KEY, undefined), { goes: 'on' });
  assert.equal(t.calls.carryOver.length, 0);
});

test('switchAtLimit says nothing carries on when another move is already under way', async () => {
  const t = manager();
  t.m.switching.add(KEY);
  assert.equal(await t.switchAtLimit(KEY, undefined), null);
  assert.equal(t.calls.carryOver.length, 0);
});

// ---- resumeAfterLimit -------------------------------------------------------------------

/** The real resumeAfterLimit, with the time the limit lifts and the scheduling stood in for. */
function resuming(lifts: number | null | undefined, opts: { usage?: unknown } = {}) {
  const t = manager({ usage: opts.usage });
  const scheduled: [string, number, { hold?: boolean } | undefined][] = [];
  t.m.limitLiftsAt = () => lifts;
  t.m.onLimited = (key: string, at: number, o?: { hold?: boolean }) => scheduled.push([key, at, o]);
  t.m.resumeLookup = (key: string) => scheduled.find((s) => s[0] === key)?.[1];
  return { ...t, scheduled };
}

test('resumeAfterLimit schedules the resume a minute after the limit lifts and says when', async () => {
  const lifts = Date.now() + 3_600_000;
  const t = resuming(lifts);
  assert.deepEqual(await t.resumeAfterLimit(KEY, undefined), { goes: 'resume', at: lifts + 60_000 });
  assert.deepEqual(t.scheduled, [[KEY, lifts + 60_000, undefined]]);
});

test('resumeAfterLimit schedules nothing again when a resume is set, and says when it is', async () => {
  const t = resuming(Date.now() + 3_600_000);
  t.m.resumeLookup = () => 456;
  assert.deepEqual(await t.resumeAfterLimit(KEY, undefined), { goes: 'resume', at: 456 });
  assert.equal(t.scheduled.length, 0);
});

test('resumeAfterLimit schedules nothing for a session you stopped', async () => {
  const t = resuming(Date.now() + 3_600_000);
  t.m.userStopped.add(KEY);
  assert.equal(await t.resumeAfterLimit(KEY, undefined), null);
  assert.equal(t.scheduled.length, 0);
});

test('resumeAfterLimit says it went on, and schedules nothing, when a turn got through', async () => {
  const t = resuming(Date.now() + 3_600_000);
  t.adapter.limitStopped = false;
  assert.deepEqual(await t.resumeAfterLimit(KEY, undefined), { goes: 'on' });
  assert.equal(t.scheduled.length, 0);
});

test('resumeAfterLimit schedules a held fallback retry when usage lags (lifts is null) and no reset time is known', async () => {
  const before = Date.now();
  const t = resuming(null);
  const res = (await t.resumeAfterLimit(KEY, undefined)) as { goes: string; at: number };
  const after = Date.now();
  assert.equal(res?.goes, 'resume');
  assert.ok(res.at >= before + LIMIT_RETRY_MS && res.at <= after + LIMIT_RETRY_MS, 'scheduled LIMIT_RETRY_MS out');
  assert.deepEqual(t.scheduled[0][2], { hold: true }, 'held so syncResumes does not slam the account on a lagging reading');
  assert.equal(t.calls.usageOf.length, 1, 'it looked at the usage');
});

test('resumeAfterLimit schedules an unheld fallback retry when reset time is unknown (lifts is undefined)', async () => {
  const before = Date.now();
  const t = resuming(undefined);
  const res = (await t.resumeAfterLimit(KEY, undefined)) as { goes: string; at: number };
  const after = Date.now();
  assert.equal(res?.goes, 'resume');
  assert.ok(res.at >= before + LIMIT_RETRY_MS && res.at <= after + LIMIT_RETRY_MS, 'scheduled LIMIT_RETRY_MS out');
  assert.equal(t.scheduled[0][2], undefined, 'not held so syncResumes brings it forward as soon as usage says so');
});

test('resumeAfterLimit returns null when no scheduler is attached', async () => {
  const t = resuming(undefined);
  t.m.onLimited = undefined;
  t.m.resumeLookup = () => undefined;
  assert.equal(await t.resumeAfterLimit(KEY, undefined), null);
});

test('resumeAfterLimit does nothing for an acp session', async () => {
  const t = resuming(Date.now() + 3_600_000);
  assert.equal(await t.resumeAfterLimit('acp:00000000-0000-0000-0000-000000000001', undefined), null);
  assert.equal(t.scheduled.length, 0);
});

// ---- afterTurn -> afterLimit ----------------------------------------------------------------

test('afterLimit tells how the move at the limit went, once it is settled', async () => {
  const t = manager();
  t.m.switchAtLimit = async () => ({ goes: 'account', to: 'Account b' });
  t.m.limitHits.add(KEY);
  quickTurn(t);
  assert.deepEqual(await t.m.afterLimit(KEY, 0), { goes: 'account', to: 'Account b' });
});

test('afterLimit knows nothing of a turn that ended before the time asked about', async () => {
  const t = manager();
  t.m.switchAtLimit = async () => ({ goes: 'account', to: 'Account b' });
  t.m.limitHits.add(KEY);
  quickTurn(t);
  assert.equal(t.m.afterLimit(KEY, Date.now() + 60_000), undefined);
});

test('afterLimit with a resume already set says when it resumes, and moves nothing', async () => {
  const t = manager();
  recording(t);
  t.m.resumeLookup = () => 456;
  t.m.limitHits.add(KEY);
  quickTurn(t);
  assert.deepEqual(await t.m.afterLimit(KEY, 0), { goes: 'resume', at: 456 });
  assert.equal(t.calls.switchAtLimit.length, 0);
});

test('afterLimit knows nothing of a turn the limit did not stop', () => {
  const t = manager();
  recording(t);
  quickTurn(t);
  assert.equal(t.m.afterLimit(KEY, 0), undefined);
});

test('afterLimit says nothing carries on with Switch accounts and Resume after usage limits off', async () => {
  kvSet(db, 'auto_switch', '0');
  kvSet(db, 'auto_resume', '0');
  try {
    const t = manager();
    recording(t);
    t.m.limitHits.add(KEY);
    quickTurn(t);
    assert.equal(await t.m.afterLimit(KEY, 0), null);
    assert.equal(t.calls.switchAtLimit.length, 0);
  } finally {
    kvSet(db, 'auto_switch', '1');
  }
});

test('afterLimit with Switch accounts off and Resume after usage limits on says what the resume says', async () => {
  kvSet(db, 'auto_switch', '0');
  kvSet(db, 'auto_resume', '1');
  try {
    const t = manager();
    t.m.resumeAfterLimit = async () => ({ goes: 'resume', at: 789 });
    t.m.limitHits.add(KEY);
    quickTurn(t);
    assert.deepEqual(await t.m.afterLimit(KEY, 0), { goes: 'resume', at: 789 });
  } finally {
    kvSet(db, 'auto_switch', '1');
    kvSet(db, 'auto_resume', '0');
  }
});

test('afterLimit turns a move with no answer into nothing carries on', async () => {
  const t = manager();
  t.m.switchAtLimit = async () => undefined;
  t.m.limitHits.add(KEY);
  quickTurn(t);
  assert.equal(await t.m.afterLimit(KEY, 0), null);
});

test('afterLimit knows nothing for an acp session', () => {
  const t = manager();
  recording(t);
  t.m.limitHits.add(KEY);
  quickTurn(t, { agent: 'acp' });
  assert.equal(t.m.afterLimit(KEY, 0), undefined);
});

test('afterLimit says nothing carries on when the move fails, and the failure is toasted once', async () => {
  const t = manager();
  t.m.switchAtLimit = () => Promise.reject(new Error('no luck'));
  t.m.limitHits.add(KEY);
  quickTurn(t);
  const after = await t.m.afterLimit(KEY, 0);
  assert.equal(t.calls.toasts.length, 1);
  const toast = t.calls.toasts[0] as { level: string; text: string };
  assert.equal(toast.level, 'error');
  assert.ok(toast.text.includes('no luck'), toast.text);
  assert.equal(after, null);
});

// ---- switchForSubagents ---------------------------------------------------------------

test('switchForSubagents moves an idle session whose account is used up, naming the subagents', async () => {
  const t = manager({ usage: okLimited });
  t.adapter.limitTasks.set('t1', 'Check the logs');
  t.adapter.limitTasks.set('t2', 'Read the docs');
  await t.switchForSubagents(KEY);
  assert.deepEqual(t.calls.usageOf, [['claude', 'a', 60_000]]);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b']]);
  assert.equal(t.calls.delivered.length, 1);
  const msg = t.calls.delivered[0];
  assert.ok(msg.includes('"Check the logs" and "Read the docs"'), msg);
  assert.ok(msg.includes('now runs on Account b'), msg);
  assert.equal(t.m.switching.has(KEY), false);
});

test('switchForSubagents moves nothing when the usage could not be read', async () => {
  const t = manager({ usage: { ok: false, windows: [] } });
  t.adapter.limitTasks.set('t1', 'A');
  await t.switchForSubagents(KEY);
  assert.equal(t.calls.carryOver.length + t.calls.delivered.length, 0);
});

test('switchForSubagents moves nothing when the account is not at a limit', async () => {
  const t = manager({ usage: { ok: true, limited: null, windows: [{ usedPercent: 40 }] } });
  t.adapter.limitTasks.set('t1', 'A');
  await t.switchForSubagents(KEY);
  assert.equal(t.calls.carryOver.length + t.calls.delivered.length, 0);
});

test('switchForSubagents moves nothing while a subagent is at work', async () => {
  const t = manager({ usage: okLimited });
  t.adapter.limitTasks.set('t1', 'A');
  t.adapter.tasks.set('t2', agentTask('B'));
  await t.switchForSubagents(KEY);
  assert.equal(t.calls.carryOver.length + t.calls.delivered.length, 0);
  assert.equal(t.calls.usageOf.length, 0, 'it did not even look at the usage');
});

test('switchForSubagents moves nothing while the session is working', async () => {
  const t = manager({ usage: okLimited, adapter: fakeAdapter('working') });
  t.adapter.limitTasks.set('t1', 'A');
  await t.switchForSubagents(KEY);
  assert.equal(t.calls.carryOver.length + t.calls.delivered.length, 0);
});

test('switchForSubagents moves nothing when no account has usage left', async () => {
  const t = manager({ usage: okLimited, free: null });
  t.adapter.limitTasks.set('t1', 'A');
  await t.switchForSubagents(KEY);
  assert.equal(t.calls.carryOver.length + t.calls.delivered.length, 0);
});

test('switchForSubagents moves nothing when there are no subagents to continue', async () => {
  const t = manager({ usage: okLimited });
  await t.switchForSubagents(KEY);
  assert.equal(t.calls.carryOver.length + t.calls.delivered.length, 0);
});

test('switchForSubagents moves nothing while it is already moving', async () => {
  const t = manager({ usage: okLimited });
  t.adapter.limitTasks.set('t1', 'A');
  t.m.switching.add(KEY);
  await t.switchForSubagents(KEY);
  assert.equal(t.calls.carryOver.length, 0);
});

// ---- beforeResume and its note --------------------------------------------------------

test('beforeResume moves to the account with usage left and leaves a note, taken once, not by a command', async () => {
  const t = manager({ usage: okLimited });
  t.adapter.limitTasks.set('t1', 'Check the logs');
  t.adapter.limitTasks.set('t2', 'Read the docs');
  assert.equal(await t.beforeResume(KEY), false);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'limit']]);
  assert.equal(t.takeMoveNote(KEY, '/compact'), '', 'a command leaves it');
  assert.equal(t.takeMoveNote(KEY, '  /compact'), '', 'also after spaces');
  const note = t.takeMoveNote(KEY, 'carry on');
  assert.ok(note.includes('Account a'), note);
  assert.ok(note.includes('now runs on Account b'), note);
  assert.ok(note.includes('which has usage left'), note);
  assert.ok(note.includes('"Check the logs" and "Read the docs"'), note);
  assert.equal(t.takeMoveNote(KEY, 'carry on'), '', 'only once');
});

test('beforeResume leaves no note when it does not move', async () => {
  const t = manager({ usage: { ok: true, limited: null, windows: [] } });
  assert.equal(await t.beforeResume(KEY), false);
  assert.equal(t.calls.carryOver.length, 0);
  assert.equal(t.takeMoveNote(KEY, 'hi'), '');
});

// ---- Grok Build sessions ---------------------------------------------------------------

const GROK_KEY = 'acp:00000000-0000-0000-0000-000000000002';
const grokUsage = (limited: boolean, used = 10) => ({ agent: 'grok', ok: true, fetchedAt: Date.now(), windows: [{ id: 'w', label: 'Weekly', usedPercent: used, resetsAt: null }], limited: limited ? { label: 'Weekly limit', resetsAt: Date.now() + 3600_000 } : null });

/** A manager whose Grok session (an ACP session of Grok Build) is the one in `lives`, with its real account helpers. */
function grokManager(opts: Parameters<typeof manager>[0] = {}) {
  const t = manager(opts);
  t.m.lives.set(GROK_KEY, { adapter: { ...t.adapter, agent: 'acp' } });
  t.m.acpAccountAgentOf = (key: string) => (key === GROK_KEY ? 'grok' : null);
  t.m.accountAgentOf = proto.accountAgentOf.bind(t.m);
  return t;
}
const grokSummary = (status: string, extra: Record<string, unknown> = {}) => ({ ...summary(status), key: GROK_KEY, agent: 'acp', acpAgent: 'grok', ...extra });

test('freeAccount for Grok Build picks the added account with usage left, the least used first', async () => {
  const a = addAccount(db, 'grok', 'Work');
  const b = addAccount(db, 'grok', 'Personal');
  const c = addAccount(db, 'grok', 'Spare');
  try {
    const reads = new Map<string | undefined, ReturnType<typeof grokUsage> | undefined>([
      [undefined, grokUsage(true)],
      [a.id, grokUsage(true)],
      [b.id, grokUsage(false, 60)],
      [c.id, grokUsage(false, 20)],
    ]);
    const asked: unknown[][] = [];
    const m: any = { db, busyOn: () => 0, usageOf: async (agent: string, id: string | undefined) => (asked.push([agent, id]), reads.get(id)) };
    const free = (except: string | undefined) => proto.freeAccount.call(m, 'grok', except) as Promise<{ id: string | undefined } | null>;
    assert.equal((await free(undefined))?.id, c.id, 'the own account and Work are at their limit; Spare is the least used');
    assert.ok(asked.every((x) => x[0] === 'grok'));
    assert.equal((await free(c.id))?.id, b.id);
    // The one the session runs as is never picked, and an unreadable account is skipped.
    reads.set(b.id, { ...grokUsage(false), ok: false });
    reads.set(c.id, grokUsage(true));
    assert.equal(await free(a.id), null);
    reads.set(undefined, grokUsage(false, 5));
    const own = await free(a.id);
    assert.ok(own && own.id === undefined, 'the own account takes it when it has usage left');
    // Claude Code's pool is its own.
    assert.equal(await proto.freeAccount.call(Object.assign(m, { usageOf: async () => grokUsage(false) }), 'claude', undefined), null);
  } finally {
    for (const x of [a, b, c]) removeAccount(db, x.id, true);
  }
});

test('a Grok session the limit stopped moves to another account, told in the same words, with no subagent or credit steps', async () => {
  const t = grokManager({ free: { id: 'b' } });
  t.adapter.limitTasks.set('t1', 'A');
  t.adapter.tasks.set('t1', agentTask('A'));
  t.m.limitHits.add(GROK_KEY);
  t.m.statuses.set(GROK_KEY, { status: 'working', turnStart: Date.now() });
  t.m.switchAtLimit = proto.switchAtLimit.bind(t.m);
  t.m.lastUsageOf = proto.lastUsageOf.bind(t.m);
  t.m.lastUsageOf = () => grokUsage(true);
  t.watchStatus([grokSummary('idle')]);
  const after = t.m.limitAfter.get(GROK_KEY);
  assert.ok(after, 'the turn is followed');
  assert.deepEqual(await after.after, { goes: 'account', to: 'Account b' });
  assert.deepEqual(t.calls.carryOver, [[GROK_KEY, 'a', 'b', 'limit']]);
  assert.deepEqual(t.calls.delivered, ['Account a reached its usage limit, so this session now runs on Account b. Continue where you left off.']);
});

test('a Grok session waits for the usage reading its limit hit started, to know when the limit lifts', async () => {
  const t = grokManager({ free: null });
  kvSet(db, 'auto_resume', '1');
  try {
    let resets: number | undefined;
    t.m.resumeAfterLimit = async (_key: string, at: number | undefined) => ((resets = at), { goes: 'resume', at: (at ?? 0) + 60_000 });
    let last: unknown = null;
    t.m.lastUsageOf = () => last;
    t.m.limitReads.set(GROK_KEY, new Promise<void>((r) => setTimeout(() => ((last = grokUsage(true)), r()), 30)));
    t.m.limitHits.add(GROK_KEY);
    t.m.statuses.set(GROK_KEY, { status: 'working', turnStart: Date.now() });
    t.watchStatus([grokSummary('idle')]);
    const done = await t.m.limitAfter.get(GROK_KEY).after;
    assert.ok(resets && resets > Date.now(), 'the reset time from the fresh reading');
    assert.equal((done as { goes: string }).goes, 'resume');
  } finally {
    kvSet(db, 'auto_resume', '0');
  }
});

test('an ACP session of another agent, and a Grok turn with no hit, move nothing', async () => {
  const other = grokManager();
  other.m.acpAccountAgentOf = () => null;
  other.m.limitHits.add(GROK_KEY);
  other.m.statuses.set(GROK_KEY, { status: 'working', turnStart: Date.now() });
  other.watchStatus([grokSummary('idle')]);
  assert.equal(other.m.limitAfter.get(GROK_KEY), undefined);
  const t = grokManager();
  recording(t);
  t.adapter.limitTasks.set('t1', 'A');
  t.m.statuses.set(GROK_KEY, { status: 'working', turnStart: Date.now() });
  t.watchStatus([grokSummary('idle')]);
  assert.equal(t.calls.switchAtLimit.length + t.calls.switchForSubagents.length, 0, 'subagent moves are Claude Code’s');
});

test('beforeResume for a Grok session moves it to the account with usage left, with the note for its next message', async () => {
  const t = grokManager({ free: { id: 'b' }, usage: grokUsage(true) });
  t.m.beforeResume = proto.beforeResume.bind(t.m);
  assert.equal(await t.m.beforeResume(GROK_KEY), false);
  assert.deepEqual(t.calls.carryOver, [[GROK_KEY, 'a', 'b', 'limit']]);
  assert.deepEqual(t.calls.usageOf, [['grok', 'a', 60_000]]);
  assert.equal(t.takeMoveNote(GROK_KEY, 'hi'), 'Account a reached its usage limit, so this session now runs on Account b, which has usage left.');
});

// ---- an account signed out ------------------------------------------------------------

/** A signed-out turn of the session ended (as the adapter's 'signedout' leaves it, the account marked), seen as it went idle. */
function signedOutTurn(t: ReturnType<typeof manager>, extra: Record<string, unknown> = {}) {
  markSignedOut('claude', 'a');
  t.m.signedOutHits.add(KEY);
  t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() });
  t.watchStatus([summary('idle', extra)]);
}

/** Runs a signed-out test with no marks or prompts left over from another. */
const signedOutTest = (name: string, fn: () => void | Promise<void>) =>
  test(name, async () => {
    resetSignIn();
    try {
      await fn();
    } finally {
      resetSignIn();
    }
  });

function subscriptionRefusedTurn(t: ReturnType<typeof manager>) {
  t.adapter.state.status = 'error';
  const live = t.m.lives.get(KEY);
  live.key = KEY;
  live.account = t.m.accountOf(KEY);
  t.m.afterSubscriptionRefusal(live);
  return t.m.afterLimit(KEY);
}

signedOutTest('a Claude subscription refusal moves the session and continues with subscription billing only', async () => {
  const t = manager({ free: { id: 'b' } });
  const checked: unknown[][] = [];
  t.m.freeAccount = async (...args: unknown[]) => (checked.push(args), { id: 'b', used: 0 });
  const since = Date.now();
  assert.deepEqual(await subscriptionRefusedTurn(t), { goes: 'account', to: 'Account b', subscriptionRefused: true });
  assert.deepEqual(checked, [['claude', 'a', null, false, true, true]]);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'subscription']]);
  assert.equal(t.calls.sent.length, 1);
  assert.equal(t.calls.sent[0][0], KEY);
  assert.match(String(t.calls.sent[0][1]), /Continue the last request/);
  assert.equal(t.calls.sent[0][4], true);
  assert.equal(t.m.stoppedBySubscription(KEY, since), true);
  assert.equal(t.m.subscriptionRecoveries.has(KEY), false);
  assert.equal(isSignedOut('claude', 'a'), false);
  assert.deepEqual(signInNeeds(), []);
  t.m.arriving.get(KEY)?.done();
});

signedOutTest('a Claude subscription refusal stays failed when account switching is off', async () => {
  const before = kvGet(db, 'auto_switch');
  kvSet(db, 'auto_switch', '0');
  try {
    const t = manager();
    t.m.freeAccount = async () => assert.fail('should not look for accounts while switching is off');
    await subscriptionRefusedTurn(t);
    assert.equal(t.adapter.state.status, 'error');
    assert.deepEqual(t.calls.carryOver, []);
    assert.deepEqual(t.calls.sent, []);
    assert.deepEqual(signInNeeds(), []);
  } finally {
    kvSet(db, 'auto_switch', before ?? '1');
  }
});

signedOutTest('a Claude subscription refusal with no eligible account and Resume after usage limits off leaves the failed turn for the user', async () => {
  const t = manager({ free: null });
  t.m.toCredit = async () => assert.fail('should not switch to API credit');
  t.m.resumeAfterLimit = async () => assert.fail('should not wait for a usage reset');
  assert.equal(await subscriptionRefusedTurn(t), null);
  assert.equal(t.adapter.state.status, 'error');
  assert.deepEqual(t.calls.carryOver, []);
  assert.deepEqual(t.calls.sent, []);
  assert.deepEqual(t.calls.toasts, []);
  assert.deepEqual(signInNeeds(), []);
});

test('a Claude subscription refusal does not move a session that stopped or took another turn while checking accounts', async () => {
  for (const stop of [true, false]) {
    const t = manager();
    let proceed!: (account: { id: string; used: number }) => void;
    const eligible = new Promise<{ id: string; used: number }>((resolve) => (proceed = resolve));
    let checked!: () => void;
    const checking = new Promise<void>((resolve) => (checked = resolve));
    t.m.freeAccount = () => {
      checked();
      return eligible;
    };
    const after = subscriptionRefusedTurn(t);
    await checking;
    if (stop) t.m.userStopped.add(KEY);
    else t.adapter.state.status = 'working';
    proceed({ id: 'b', used: 0 });
    assert.equal(await after, null);
    assert.deepEqual(t.calls.carryOver, []);
    assert.deepEqual(t.calls.sent, []);
  }
});

signedOutTest('a session whose account is signed out moves to another account with usage, and is told so', async () => {
  const t = manager({ free: { id: 'b' } });
  signedOutTurn(t);
  assert.ok(t.m.signedOutHits.size === 0, 'the hit is taken at the turn end');
  assert.deepEqual(await t.m.limitAfter.get(KEY).after, { goes: 'account', to: 'Account b', signedOut: true });
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'signedout']]);
  assert.deepEqual(t.calls.delivered, ['Account a is signed out, so this session now runs on Account b. Continue where you left off.']);
  assert.deepEqual(signInNeeds(), [], 'nobody is asked while another account can do the work');
  assert.equal(isSignedOut('claude', 'a'), true);
  assert.equal(t.calls.switchAtLimit.length, 0);
  assert.ok(t.m.signedOutEnds.has(KEY));
  assert.equal(t.m.switching.has(KEY), false);
});

signedOutTest('a moved session that a goal continues by itself is not told to continue again', async () => {
  const t = manager({ free: { id: 'b' } });
  t.m.carryOver = async (...a: unknown[]) => (t.calls.carryOver.push(a), true);
  signedOutTurn(t);
  await t.m.limitAfter.get(KEY).after;
  assert.equal(t.calls.carryOver.length, 1);
  assert.deepEqual(t.calls.delivered, []);
});

signedOutTest('with no other account to take it, the user is asked to sign in again, for this session', async () => {
  const t = manager({ free: null });
  signedOutTurn(t);
  assert.equal(await t.m.limitAfter.get(KEY).after, null);
  assert.equal(t.calls.carryOver.length + t.calls.delivered.length, 0);
  const [need] = signInNeeds();
  assert.deepEqual([need.agent, need.account, need.sessions, need.background], ['claude', 'a', [KEY], false]);
});

signedOutTest('with Switch accounts off, or an external session, the user is asked and nothing moves', async () => {
  kvSet(db, 'auto_switch', '0');
  try {
    const t = manager({ free: { id: 'b' } });
    signedOutTurn(t);
    await t.m.limitAfter.get(KEY).after;
    assert.equal(t.calls.carryOver.length, 0);
    assert.deepEqual(signInNeeds().map((n) => n.sessions), [[KEY]]);
  } finally {
    kvSet(db, 'auto_switch', '1');
  }
  resetSignIn();
  const t = manager({ free: { id: 'b' } });
  signedOutTurn(t, { external: { client: 'VS Code', status: 'idle' } });
  await t.m.limitAfter.get(KEY).after;
  assert.equal(t.calls.carryOver.length, 0);
  assert.deepEqual(signInNeeds().map((n) => n.sessions), [[KEY]]);
});

signedOutTest('a quick signed-out turn (begun and ended between two looks) is acted on too', async () => {
  const t = manager({ free: null });
  markSignedOut('claude', 'a');
  t.m.signedOutHits.add(KEY);
  quickTurn(t);
  await t.m.limitAfter.get(KEY).after;
  assert.deepEqual(signInNeeds().map((n) => n.sessions), [[KEY]]);
});

signedOutTest('a session you stopped yourself is not asked about; one already moving is left to that move', async () => {
  const t = manager({ free: null });
  t.m.userStopped.add(KEY);
  markSignedOut('claude', 'a');
  // The adapter's own handler does not count a hit for a turn you stopped; one that slipped in is still not asked about.
  t.m.signedOutHits.add(KEY);
  t.m.statuses.set(KEY, { status: 'working', turnStart: Date.now() });
  t.watchStatus([summary('idle')]);
  await t.m.limitAfter.get(KEY).after;
  assert.deepEqual(signInNeeds(), []);
  const u = manager({ free: null });
  u.m.switching.add(KEY);
  signedOutTurn(u);
  assert.equal(u.m.limitAfter.get(KEY), undefined);
  assert.deepEqual(signInNeeds(), []);
});

signedOutTest('a move that fails asks the user instead, and says why', async () => {
  const t = manager({ free: { id: 'b' } });
  t.m.carryOver = async () => {
    throw new Error('no luck');
  };
  signedOutTurn(t);
  assert.equal(await t.m.limitAfter.get(KEY).after, null);
  assert.deepEqual(signInNeeds().map((n) => n.sessions), [[KEY]]);
  assert.equal((t.calls.toasts[0] as { text: string }).text, 'A session: could not switch accounts: no luck');
  assert.equal(t.m.switching.has(KEY), false);
});

signedOutTest('after a sign-in the session it stopped is stopped and told to continue; others are left', async () => {
  const t = manager({ free: null });
  const stopped: string[] = [];
  t.m.exists = (k: string) => k !== 'claude:gone';
  t.m.accountOf = (k: string) => t.m.lives.get(k)?.account ?? 'a';
  t.m.stopAndWait = async (k: string) => void stopped.push(k);
  t.m.continueAfterSignIn = proto.continueAfterSignIn.bind(t.m);
  // The constructor's own wiring.
  const off = onSignedIn((agent, account, keys, byPerson) => void t.m.continueAfterSignIn(agent, account, keys, 'signin', byPerson));
  try {
    const WORKING = 'claude:00000000-0000-0000-0000-000000000002';
    const OTHER = 'claude:00000000-0000-0000-0000-000000000003';
    t.m.lives.set(WORKING, { adapter: { ...fakeAdapter('working') }, account: 'a' });
    t.m.lives.set(OTHER, { adapter: fakeAdapter(), account: 'z' });
    t.m.lives.get(KEY).account = 'a';
    markSignedOut('claude', 'a');
    for (const k of [KEY, WORKING, OTHER, 'claude:gone']) needSignIn({ agent: 'claude', account: 'a', session: k });
    markSignedIn('claude', 'a');
    await sleep(30);
    assert.deepEqual(stopped, [KEY]);
    assert.deepEqual(t.calls.delivered, ['Signed in again. Continue where you left off.']);
    assert.deepEqual(signInNeeds(), []);
    assert.equal(isSignedOut('claude', 'a'), false);
  } finally {
    off();
  }
});

signedOutTest('a sign-in nobody was waiting on continues nothing', async () => {
  const t = manager({ free: null });
  t.m.continueAfterSignIn = proto.continueAfterSignIn.bind(t.m);
  const off = onSignedIn((agent, account, keys, byPerson) => void t.m.continueAfterSignIn(agent, account, keys, 'signin', byPerson));
  try {
    markSignedOut('claude', 'a');
    markSignedIn('claude', 'a');
    await sleep(20);
    assert.deepEqual(t.calls.delivered, []);
  } finally {
    off();
  }
});

signedOutTest('a message to a session whose account is signed out moves it first, and it no longer waits for a sign-in', async () => {
  const t = manager({ free: { id: 'b' } });
  t.m.switchBeforeSend = proto.switchBeforeSend.bind(t.m);
  t.m.leaveSignedOut = proto.leaveSignedOut.bind(t.m);
  t.m.beforeResume = async () => assert.fail('a sign-out is not a limit');
  markSignedOut('claude', 'a');
  needSignIn({ agent: 'claude', account: 'a', session: KEY });
  await t.m.switchBeforeSend(KEY);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'signedout']]);
  assert.equal(t.m.moveNotes.get(KEY), 'Account a is signed out, so this session now runs on Account b.');
  assert.deepEqual(signInNeeds(), []);
  assert.equal(t.m.switching.has(KEY), false);
});

signedOutTest('a message goes on as it is when no other account can take the session, or its account is not signed out', async () => {
  const none = manager({ free: null });
  none.m.switchBeforeSend = proto.switchBeforeSend.bind(none.m);
  none.m.leaveSignedOut = proto.leaveSignedOut.bind(none.m);
  markSignedOut('claude', 'a');
  await none.m.switchBeforeSend(KEY);
  assert.equal(none.calls.carryOver.length, 0);
  resetSignIn();
  const fine = manager({ free: { id: 'b' } });
  fine.m.switchBeforeSend = proto.switchBeforeSend.bind(fine.m);
  fine.m.leaveSignedOut = proto.leaveSignedOut.bind(fine.m);
  await fine.m.switchBeforeSend(KEY);
  assert.equal(fine.calls.carryOver.length, 0);
});

signedOutTest('a turn stopped by a sign-out is not the work failing', () => {
  const t = manager();
  t.m.stoppedAtLimit = proto.stoppedAtLimit.bind(t.m);
  assert.equal(t.m.stoppedAtLimit(KEY, 0), false);
  t.adapter.signedOut = true;
  assert.equal(t.m.stoppedAtLimit(KEY, 0), true);
  t.adapter.signedOut = false;
  t.m.signedOutHits.add(KEY);
  assert.equal(t.m.stoppedAtLimit(KEY, 0), true);
  t.m.signedOutHits.clear();
  t.m.signedOutEnds.set(KEY, 1000);
  assert.equal(t.m.stoppedAtLimit(KEY, 500), true);
  assert.equal(t.m.stoppedAtLimit(KEY, 2000), false);
});

signedOutTest('freeAccount passes over an account found signed out, and still the one asked to leave', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const usage = { agent: 'claude', ok: true, fetchedAt: Date.now(), windows: [{ id: 'w', label: 'Weekly', usedPercent: 10, resetsAt: null }], limited: null };
    const m: any = { db, busyOn: () => 0, usageOf: async () => usage };
    const free = (except: string | undefined) => proto.freeAccount.call(m, 'claude', except) as Promise<{ id: string | undefined } | null>;
    assert.equal((await free(a.id))?.id, undefined, 'the program\'s own account, the first listed among equals');
    markSignedOut('claude', undefined);
    markSignedOut('claude', b.id);
    assert.equal(await free(a.id), null);
    markSignedIn('claude', b.id);
    assert.equal((await free(a.id))?.id, b.id);
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('the lead of a subagent that moved for a sign-out hears so, not of a usage limit', async () => {
  const { resultMessage } = await import('./children/index.ts');
  const text = resultMessage({ key: 'claude:c', title: 'T', label: 'Claude Code', link: '/s/c', turn: { reply: '' } as any, after: { goes: 'account', to: 'Work', signedOut: true } });
  assert.match(text, /^\[The Hydor subagent "T" \(claude:c, Claude Code\) found its account signed out and carries on with Work, another account\.\]/);
});

// ---- afterTurn: a move that fails -----------------------------------------------------------

/** Sets a kv value for the test (undefined: none), giving back what undoes it. */
function kvTemp(k: string, v: string | undefined) {
  const was = kvGet(db, k);
  const put = (x: string | undefined) => (x === undefined ? db.prepare('delete from kv where k = ?').run(k) : kvSet(db, k, x));
  put(v);
  return () => put(was);
}

/** A session at its limit whose move to another account fails with 'boom', its account's usage saying when it lifts. */
async function failedMove(autoResume: string, resetsAt: number) {
  const restore = kvTemp('auto_resume', autoResume);
  try {
    const t = manager();
    const scheduled: [string, number][] = [];
    t.m.switchAtLimit = async () => {
      throw new Error('boom');
    };
    // The real resumeAfterLimit, with the scheduling stood in for.
    t.m.resumeAfterLimit = proto.resumeAfterLimit.bind(t.m);
    t.m.limitLiftsAt = () => undefined;
    t.m.onLimited = (key: string, at: number) => scheduled.push([key, at]);
    t.m.resumeLookup = (key: string) => scheduled.find((x) => x[0] === key)?.[1];
    t.m.controlFor = () => ({ lastUsage: { ok: true, windows: [], limited: { label: 'x', resetsAt } } });
    t.m.afterTurn({ key: KEY, agent: 'claude', cwd: tmp, title: 'A session', account: 'a' }, true, Date.now());
    const after = await t.m.limitAfter.get(KEY).after;
    return { t, scheduled, after };
  } finally {
    restore();
  }
}

test('a move at the limit that fails tells you why, and with Resume after usage limits on continues at the reset', async () => {
  const resetsAt = Date.now() + 3_600_000;
  const { t, scheduled, after } = await failedMove('1', resetsAt);
  assert.equal(t.calls.toasts.length, 1);
  const toast = t.calls.toasts[0] as { level: string; text: string };
  assert.equal(toast.level, 'error');
  assert.ok(toast.text.includes('could not switch accounts: boom'), toast.text);
  assert.deepEqual(scheduled, [[KEY, resetsAt + 60_000]], 'it continues a minute after its own account resets');
  assert.deepEqual(after, { goes: 'resume', at: resetsAt + 60_000 });
});

test('a move at the limit that fails with Resume after usage limits off only tells you why', async () => {
  const { t, scheduled, after } = await failedMove('0', Date.now() + 3_600_000);
  assert.equal(t.calls.toasts.length, 1);
  assert.ok((t.calls.toasts[0] as { text: string }).text.includes('could not switch accounts: boom'));
  assert.deepEqual(scheduled, [], 'nothing continues by itself');
  assert.equal(after, null);
});

// ---- moveToAccount ------------------------------------------------------------------------------

const MOVE_ID = KEY.slice('claude:'.length);

/** Two Claude accounts, the session's history in the first one's projects folder, and what moveToAccount touches of the manager. */
function moving(opts: { transcript?: (file: string) => string } = {}) {
  const a = addAccount(db, 'claude', `From ${Math.random().toString(36).slice(2, 8)}`);
  const b = addAccount(db, 'claude', `To ${Math.random().toString(36).slice(2, 8)}`);
  const projects = (id: string) => path.join(accountById(db, id)!.dir, 'projects');
  const rel = path.join('-tmp-proj', `${MOVE_ID}.jsonl`);
  const subRel = path.join('-tmp-proj', MOVE_ID, 'subagents', 'agent-x.jsonl');
  const inA = { file: path.join(projects(a.id), rel), sub: path.join(projects(a.id), subRel), folder: path.join(projects(a.id), '-tmp-proj', MOVE_ID) };
  const inB = { file: path.join(projects(b.id), rel), sub: path.join(projects(b.id), subRel), folder: path.join(projects(b.id), '-tmp-proj', MOVE_ID) };
  for (const f of [inA.file, inA.sub]) {
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, `history of ${path.basename(f)}\n`);
  }
  db.prepare('insert or replace into app_sessions (key, agent, account) values (?, ?, ?)').run(KEY, 'claude', a.id);
  db.prepare('insert or replace into sessions (key, agent, id, path) values (?, ?, ?, ?)').run(KEY, 'claude', MOVE_ID, inA.file);
  const calls = { stopped: 0, poked: [] as unknown[], stoppedWith: [] as boolean[] };
  const m: any = {
    db,
    lives: new Map(),
    external: { get: () => null },
    timelines: new Map(),
    indexer: { poke: (files: unknown) => calls.poked.push(files) },
    queueSummary: () => {},
    accountOf: () => a.id,
    transcriptFor: () => (opts.transcript ? opts.transcript(inA.file) : inA.file),
    stopAndWait: async () => {
      calls.stopped++;
      // What the other account held of the history when the agent was stopped.
      calls.stoppedWith.push(fs.existsSync(inB.file) || fs.existsSync(inB.folder));
    },
  };
  const move = () => proto.moveToAccount.call(m, KEY, b.id) as Promise<void>;
  const done = () => {
    db.prepare('delete from app_sessions where key = ?').run(KEY);
    db.prepare('delete from sessions where key = ?').run(KEY);
    for (const x of [a, b]) removeAccount(db, x.id, true);
  };
  return { a, b, inA, inB, calls, move, done };
}

/** The Trash entries (in the app's data folder) that end with a name; removed when `take`. */
function trashed(suffix: string, take = false) {
  const dir = path.join(config.dataDir, 'trash');
  const names = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith(suffix)) : [];
  const found = names.map((n) => ({ name: n, text: fs.readFileSync(path.join(dir, n), 'utf8') }));
  if (take) for (const n of names) fs.rmSync(path.join(dir, n), { recursive: true, force: true });
  return found;
}

test('moveToAccount over a stale copy that is only links of the history: the copy goes before the agent stops, the history moves', async () => {
  const t = moving();
  try {
    // The stale copy: hard links of the transcript and of its subagent's, as the app's own kept links were.
    fs.mkdirSync(path.dirname(t.inB.file), { recursive: true });
    fs.linkSync(t.inA.file, t.inB.file);
    fs.mkdirSync(path.dirname(t.inB.sub), { recursive: true });
    fs.linkSync(t.inA.sub, t.inB.sub);
    await t.move();
    assert.equal(fs.readFileSync(t.inB.file, 'utf8'), `history of ${path.basename(t.inA.file)}\n`, 'the other account holds the transcript');
    assert.equal(fs.readFileSync(t.inB.sub, 'utf8'), 'history of agent-x.jsonl\n', 'and its subagent’s');
    assert.equal(fs.existsSync(t.inA.file), false, 'the old transcript is gone');
    assert.equal(fs.existsSync(t.inA.folder), false, 'and the old folder');
    assert.equal(t.calls.stopped, 1, 'the agent stopped once');
    assert.deepEqual(t.calls.stoppedWith, [false], 'the stale copy was cleared before the agent stopped');
    assert.equal((db.prepare('select account from app_sessions where key = ?').get(KEY) as { account: string }).account, t.b.id, 'the session runs as the other account');
    assert.equal((db.prepare('select path from sessions where key = ?').get(KEY) as { path: string }).path, t.inB.file, 'the index follows the history');
    assert.deepEqual(trashed(`-${MOVE_ID}.jsonl`), [], 'a copy that is only links is not kept in the Trash');
  } finally {
    t.done();
  }
});

test('moveToAccount over a different file at the transcript’s place: the history takes it, the old file is in the Trash', async () => {
  const t = moving();
  try {
    fs.mkdirSync(path.dirname(t.inB.file), { recursive: true });
    fs.writeFileSync(t.inB.file, 'an older, different copy\n');
    await t.move();
    assert.equal(fs.readFileSync(t.inB.file, 'utf8'), `history of ${path.basename(t.inA.file)}\n`, 'the other account holds the history that moved');
    assert.equal(fs.existsSync(t.inA.file), false);
    assert.equal(t.calls.stopped, 1);
    const set = trashed(`-${MOVE_ID}.jsonl`, true);
    assert.equal(set.length, 1, 'the old file is in the Trash');
    assert.equal(set[0].text, 'an older, different copy\n');
    assert.ok(set[0].name.endsWith(`-${MOVE_ID}.jsonl`));
  } finally {
    t.done();
  }
});

test('moveToAccount that cannot be made says so and leaves the agent running', async () => {
  const stray = path.join(tmp, 'elsewhere', `${MOVE_ID}.jsonl`);
  fs.mkdirSync(path.dirname(stray), { recursive: true });
  fs.writeFileSync(stray, 'x\n');
  const t = moving({ transcript: () => stray });
  try {
    await assert.rejects(t.move(), (e) => e instanceof HttpError && e.status === 409);
    assert.equal(t.calls.stopped, 0, 'the agent was not stopped');
    assert.equal((db.prepare('select account from app_sessions where key = ?').get(KEY) as { account: string }).account, t.a.id, 'the session stays on its account');
    assert.ok(fs.existsSync(t.inA.file), 'its history stays');
  } finally {
    t.done();
  }
});

// ---- the session's model: limits of one model alone, and a plan that does not include it ----------------------

const HOUR = 3600_000;
/** Claude Code usage: its windows (`model` on one of a model alone), and the limit it shows when one is full. */
const claudeUsageOf = (windows: [id: string, used: number, model?: string][], limited: { label: string; resetsAt: number; model?: string } | null = null) => ({
  agent: 'claude',
  ok: true,
  fetchedAt: Date.now(),
  windows: windows.map(([id, used, model]) => ({ id, label: model ? `Weekly · ${model} only` : id, usedPercent: used, resetsAt: Date.now() + 5 * HOUR, ...(model ? { model } : {}) })),
  limited,
});
const fableOnly = (resetsAt = Date.now() + 5 * HOUR) => ({ label: 'Weekly · Fable only', resetsAt, model: 'fable' });
/** A manager that knows which accounts turn which model families away (for their plans), by account. */
const refusing = (refuses: (id: string | undefined, family: string) => boolean) => ({ refuses }) as const;

signedOutTest('subscription recovery skips recently refused Claude accounts and requires a usage window for the model', async () => {
  const refused = addAccount(db, 'claude', 'Previously refused');
  const empty = addAccount(db, 'claude', 'Empty usage');
  const eligible = addAccount(db, 'claude', 'Available');
  try {
    const t = manager();
    const usage = new Map<string, ReturnType<typeof claudeUsageOf>>([
      [refused.id, claudeUsageOf([['weekly_all', 0]])],
      [empty.id, claudeUsageOf([])],
      [eligible.id, claudeUsageOf([['weekly_all', 25]])],
    ]);
    const asked: (string | undefined)[] = [];
    t.m.controlFor = () => ({ refuses: () => false });
    t.m.usageOf = async (_agent: string, id: string) => (asked.push(id), usage.get(id));
    noteRefused(db, refused.id);
    const select = () => proto.freeAccount.call(t.m, 'claude', undefined, 'sonnet', false, true, true);
    assert.deepEqual(await select(), { id: eligible.id, used: 25 });
    usage.set(eligible.id, claudeUsageOf([['weekly_fable', 0, 'fable']]));
    assert.equal(await select(), null);
  } finally {
    for (const account of [refused, empty, eligible]) removeAccount(db, account.id, true);
  }
});

signedOutTest('freeAccount for a Sonnet session takes an account whose only full window is a Fable-only one, and passes it over for a Fable session', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const usage = claudeUsageOf([['weekly_all', 40], ['weekly_fable', 100, 'fable']], fableOnly());
    const m: any = { db, busyOn: () => 0, usageOf: async (_agent: string, id: string | undefined) => (id === a.id ? usage : undefined), controlFor: () => ({ refuses: () => false }) };
    m.refusesModel = proto.refusesModel.bind(m);
    m.refusedSubscription = proto.refusedSubscription.bind(m);
    const free = (family: string | null) => proto.freeAccount.call(m, 'claude', undefined, family) as Promise<{ id: string | undefined } | null>;
    assert.equal((await free('sonnet'))?.id, a.id, 'a limit of Fable alone leaves Sonnet its usage');
    assert.equal(await free('fable'), null, 'it holds a Fable session back');
    assert.equal(await free(null), null, 'and one whose model is not known: every limit counts');
    // With anyLimit (subagents of unknown models) every limit counts, as for an unknown model.
    assert.equal(await proto.freeAccount.call(m, 'claude', undefined, 'sonnet', true), null);
    // A limit of the whole account holds every model back.
    usage.windows[0].usedPercent = 100;
    assert.equal(await free('sonnet'), null);
  } finally {
    removeAccount(db, a.id, true);
  }
});

signedOutTest('freeAccount passes over an account whose plan turned the family away, for that family only', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const reads = new Map<string | undefined, ReturnType<typeof claudeUsageOf>>([
      [a.id, claudeUsageOf([['weekly_all', 10]])],
      [b.id, claudeUsageOf([['weekly_all', 50]])],
    ]);
    const asked: (string | undefined)[] = [];
    const m: any = {
      db,
      busyOn: () => 0,
      usageOf: async (_agent: string, id: string | undefined) => (asked.push(id), reads.get(id)),
      controlFor: (_agent: string, id: string | undefined) => refusing((f) => f === 'fable' && id === a.id),
    };
    m.refusesModel = proto.refusesModel.bind(m);
    m.refusedSubscription = proto.refusedSubscription.bind(m);
    const free = (family: string | null) => proto.freeAccount.call(m, 'claude', undefined, family) as Promise<{ id: string | undefined } | null>;
    assert.equal((await free('sonnet'))?.id, a.id, 'Work takes a Sonnet session: the least used');
    assert.equal((await free(null))?.id, a.id);
    asked.length = 0;
    assert.equal((await free('fable'))?.id, b.id, 'Work\'s plan does not include Fable: Personal takes it');
    assert.ok(!asked.includes(a.id), 'the usage of an account that refuses is not even read');
    // Claude Code's refusals are its own: another agent's accounts are not asked.
    assert.equal(m.refusesModel('codex', a.id, 'fable'), false);
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('freeAccount picks the least used by the windows that hold the model back', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const reads = new Map<string | undefined, ReturnType<typeof claudeUsageOf>>([
      [a.id, claudeUsageOf([['weekly_all', 90], ['weekly_fable', 10, 'fable']])],
      [b.id, claudeUsageOf([['weekly_all', 50], ['weekly_fable', 99, 'fable']])],
    ]);
    const m: any = { db, busyOn: () => 0, usageOf: async (_agent: string, id: string | undefined) => reads.get(id), controlFor: () => ({ refuses: () => false }) };
    m.refusesModel = proto.refusesModel.bind(m);
    m.refusedSubscription = proto.refusedSubscription.bind(m);
    const free = (family: string | null, anyLimit = false) => proto.freeAccount.call(m, 'claude', undefined, family, anyLimit) as Promise<{ id: string | undefined } | null>;
    assert.equal((await free('sonnet'))?.id, b.id, 'for Sonnet the Fable window counts for nothing: 50 beats 90');
    assert.equal((await free('fable'))?.id, a.id, 'for Fable both count: 90 beats 99');
    assert.equal((await free(null))?.id, a.id, 'with no model known all count');
    assert.equal((await free('sonnet', true))?.id, a.id, 'and with anyLimit');
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

/** A manager for a Claude Code session on that model, whose accounts turn away the families `refuses` says. */
function modelManager(model: string, opts: Parameters<typeof manager>[0] = {}, refuses: (f: string) => boolean = () => false) {
  const t = manager(opts);
  (t.adapter.state as any).model = model;
  t.m.controlFor = () => ({ lastUsage: { limited: null }, refuses });
  return t;
}

test('beforeResume moves a Fable session whose own account has usage but whose plan does not include Fable, with a note that says so', async () => {
  const t = modelManager('claude-fable-5-2', { usage: claudeUsageOf([['weekly_all', 10]]) }, (f) => f === 'fable');
  assert.equal(await t.beforeResume(KEY), false);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'model']]);
  assert.equal(t.takeMoveNote(KEY, 'carry on'), "Account a's plan does not include Fable, so this session now runs on Account b, which has usage left.");
  // A Sonnet session on the same account has no reason to leave it.
  const s = modelManager('claude-sonnet-5', { usage: claudeUsageOf([['weekly_all', 10]]) }, (f) => f === 'fable');
  assert.equal(await s.beforeResume(KEY), false);
  assert.equal(s.calls.carryOver.length, 0);
  assert.equal(s.takeMoveNote(KEY, 'carry on'), '');
});

test('beforeResume does not move a Sonnet session whose account is only at a Fable-only limit, and moves a Fable one for the limit', async () => {
  const usage = claudeUsageOf([['weekly_all', 40], ['weekly_fable', 100, 'fable']], fableOnly());
  const sonnet = modelManager('claude-sonnet-5', { usage });
  assert.equal(await sonnet.beforeResume(KEY), false);
  assert.equal(sonnet.calls.carryOver.length, 0);
  assert.equal(sonnet.takeMoveNote(KEY, 'hi'), '');
  // Its model is not in the session's state: the stored one counts, without building its summary again.
  const viaRow = modelManager('', { usage });
  (viaRow.adapter.state as any).model = undefined;
  viaRow.m.row = () => ({ model: 'sonnet' });
  await viaRow.beforeResume(KEY);
  assert.equal(viaRow.calls.carryOver.length, 0);
  const fable = modelManager('fable', { usage });
  await fable.beforeResume(KEY);
  assert.deepEqual(fable.calls.carryOver, [[KEY, 'a', 'b', 'limit']]);
  assert.equal(fable.takeMoveNote(KEY, 'hi'), 'Account a reached its usage limit, so this session now runs on Account b, which has usage left.');
});

test('switchAtLimit after a refusal says the plan does not include the model, and moves for that reason', async () => {
  const t = modelManager('claude-fable-5-2', {}, (f) => f === 'fable');
  await t.switchAtLimit(KEY, undefined);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'model']]);
  assert.deepEqual(t.calls.delivered, ["Account a's plan does not include Fable, so this session now runs on Account b. Continue where you left off."]);
  // The same refusal for another model than the session's changes nothing: a plain limit.
  const s = modelManager('claude-sonnet-5', {}, (f) => f === 'fable');
  await s.switchAtLimit(KEY, undefined);
  assert.deepEqual(s.calls.carryOver, [[KEY, 'a', 'b', 'limit']]);
  assert.deepEqual(s.calls.delivered, ['Account a reached its usage limit, so this session now runs on Account b. Continue where you left off.']);
});

signedOutTest('limitLiftsAt leaves out an account that turned the model away, and counts only the limits that hold the model back', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const now = Date.now();
    const later = now + 9 * HOUR;
    const sooner = now + 3 * HOUR;
    const reads = new Map<string | undefined, ReturnType<typeof claudeUsageOf>>();
    let family: string | null = 'fable';
    let refused = true;
    const m: any = {
      db,
      accountAgentOf: () => 'claude',
      familyOf: () => family,
      accountOf: () => undefined,
      lives: new Map(),
      landings: new Map(),
      lastUsageOf: (_agent: string, id: string | undefined) => reads.get(id),
      controlFor: (_agent: string, id: string | undefined) => refusing((f) => refused && f === 'fable' && id === a.id),
    };
    m.refusesModel = proto.refusesModel.bind(m);
    m.refusedSubscription = proto.refusedSubscription.bind(m);
    m.landingOn = proto.landingOn.bind(m);
    m.keptFor = proto.keptFor.bind(m);
    const lifts = () => proto.limitLiftsAt.call(m, KEY) as number | null | undefined;
    // The session's own account (the main one) and Personal are at the Fable-only limit; Work has usage but turns Fable away.
    const fableLimitUntil = (resetsAt: number) => {
      const u = claudeUsageOf([['weekly_all', 20], ['weekly_fable', 100, 'fable']], fableOnly(resetsAt));
      u.windows[1].resetsAt = resetsAt;
      return u;
    };
    reads.set(undefined, fableLimitUntil(later));
    reads.set(a.id, claudeUsageOf([['weekly_all', 10]]));
    reads.set(b.id, fableLimitUntil(sooner));
    assert.equal(lifts(), sooner, 'Work is left out for Fable: the earliest Fable reset among the others');
    refused = false;
    assert.equal(lifts(), null, 'where Work takes Fable, a session can go on there now');
    refused = true;
    family = 'sonnet';
    assert.equal(lifts(), null, 'a Sonnet session is not held back by a limit of Fable alone: usage now');
    // With no model known, every limit counts: Work (which turns nothing away for it) has usage, the others do not.
    family = null;
    assert.equal(lifts(), null);
    reads.set(a.id, fableLimitUntil(later + HOUR));
    assert.equal(lifts(), sooner, 'and with Work at the limit too, the earliest reset of them all');
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

// ---- subagentsLine --------------------------------------------------------------------

test('subagentsLine for none, one and several names', () => {
  assert.equal(subagentsLine([]), '');
  const one = subagentsLine(['A']);
  assert.ok(one.startsWith(' Your subagent "A" stopped at that limit and can go on now: send it a message (SendMessage)'), one);
  const three = subagentsLine(['A', 'B', 'C']);
  assert.ok(three.includes('"A", "B" and "C"'), three);
  assert.ok(three.includes('send each one a message'), three);
  assert.ok(three.startsWith(' Your subagents '), three);
});

// ---- usageOf and backFirst ----------------------------------------------------------------

test('usageOf answers from the cached reading while it is young and its limit has not reset, and reads again otherwise', async () => {
  const now = Date.now();
  const cached = (ago: number, limited: { label: string; resetsAt: number } | null = null) => ({ agent: 'codex', ok: true, fetchedAt: now - ago, windows: [], limited });
  /** A codex account whose cached reading is `last`: how many reads happened, and what usageOf returned. */
  const run = async (last: unknown, fresh?: number) => {
    const reading = { agent: 'codex', ok: true, fetchedAt: Date.now(), windows: [], limited: null };
    const m: any = { db, usageReads: new Map(), lastUsageOf: () => last, emit: () => {}, liveClaudeUsage: () => undefined, reads: 0 };
    m.controlFor = () => ({ usage: async () => (m.reads++, reading) });
    const u = await (fresh === undefined ? proto.usageOf.call(m, 'codex', undefined) : proto.usageOf.call(m, 'codex', undefined, fresh));
    return { u, reads: m.reads, reading };
  };
  const young = cached(30_000);
  let r = await run(young);
  assert.equal(r.u, young, 'cached 30 s old, no limit: the cached reading');
  assert.equal(r.reads, 0, 'and no read');
  r = await run(cached(30_000, { label: 'x', resetsAt: now - 10_000 }));
  assert.equal(r.reads, 1, 'cached 30 s old with its limit reset 10 s ago: read again');
  assert.equal(r.u, r.reading, 'and the fresh reading is the answer');
  r = await run(cached(30_000, { label: 'x', resetsAt: now + 10 * 60_000 }));
  assert.equal(r.reads, 0, 'cached 30 s old with the limit resetting in 10 min: still the cached one');
  r = await run(cached(10_000, { label: 'x', resetsAt: now - 60_000 }));
  assert.equal(r.reads, 0, 'taken after its reset time: it already knows the account has room');
  r = await run(cached(180_000));
  assert.equal(r.reads, 1, 'cached 3 min old, no limit: older than the default 2 min, so read again');
  assert.equal(r.u, r.reading);
  r = await run(cached(180_000), 300_000);
  assert.equal(r.reads, 0, 'a longer fresh window keeps a 3 min old reading');
});

signedOutTest('backFirst names the account whose limit lifts first, passing over one signed out or turning the model away', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const now = Date.now();
    const readings = new Map<string | undefined, unknown>();
    const limitedUntil = (resetsAt: number | null) => ({ agent: 'claude', ok: true, fetchedAt: now, windows: [], limited: { label: 'x', resetsAt } });
    readings.set(undefined, limitedUntil(now + 5 * 24 * HOUR));
    readings.set(a.id, limitedUntil(now + 3 * HOUR));
    readings.set(b.id, limitedUntil(now + 2 * 24 * HOUR));
    let refuses = (_id: string | undefined, _family: string) => false;
    const m: any = {
      db,
      lastUsageOf: (_agent: string, id: string | undefined) => readings.get(id),
      refusesModel: (_agent: string, id: string | undefined, family: string) => refuses(id, family),
    };
    m.refusedSubscription = proto.refusedSubscription.bind(m);
    const backFirst = (family: string | null) => proto.backFirst.call(m, 'claude', family);
    assert.deepEqual(backFirst(null), { id: a.id }, 'the added Work account lifts in 3 h, first of the three');
    markSignedOut('claude', a.id);
    assert.deepEqual(backFirst(null), { id: b.id }, 'Work signed out: Personal (2 days) lifts first of the rest');
    markSignedIn('claude', a.id);
    refuses = (id, family) => family === 'fable' && id === a.id;
    assert.deepEqual(backFirst('fable'), { id: b.id }, 'Work turns Fable away: Personal for a Fable session');
    assert.deepEqual(backFirst(null), { id: a.id }, 'and with no model known, Work still counts');
    refuses = () => false;
    for (const id of [undefined, a.id, b.id]) readings.set(id, limitedUntil(null));
    assert.equal(backFirst(null), null, 'no account says when its limit lifts: null');
    assert.equal(backFirst('fable'), null);
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

// ---- moves by themselves: one at a time, where they landed, and the account kept for them ----------

const OTHER = 'claude:00000000-0000-0000-0000-000000000003';
/** An account's usage with one window at `used` percent, resetting at `resetsAt` (what keptFor and liftsAt read). */
const usageAt = (used: number, resetsAt = Date.now() + HOUR) => ({ agent: 'claude', ok: true, fetchedAt: Date.now(), windows: [{ id: 'session', label: 's', usedPercent: used, resetsAt }], limited: null });
/** A usage reading of an account at its limit (100 %) until `resetsAt`. */
const atLimit = (resetsAt: number) => ({ agent: 'claude', ok: true, fetchedAt: Date.now(), windows: [{ id: 'weekly_all', label: 'Weekly', usedPercent: 100, resetsAt }], limited: null });

test('inTurn: two moves of the same agent started together run one after the other, the second once the first has arrived', async () => {
  const t = manager();
  const order: string[] = [];
  let arrive!: () => void;
  const arrived = new Promise<void>((resolve) => (arrive = resolve));
  const first = t.m.inTurn('claude', async () => (order.push('first'), { value: 1, arrived }));
  const second = t.m.inTurn('claude', async () => (order.push('second'), { value: 2 }));
  await sleep(20);
  assert.deepEqual(order, ['first'], 'the second does not start while the first has not arrived');
  arrive();
  assert.deepEqual(await Promise.all([first, second]), [1, 2]);
  assert.deepEqual(order, ['first', 'second']);
});

test('inTurn: a move that gives no arrival lets the next start at once', async () => {
  const t = manager();
  const order: string[] = [];
  const first = t.m.inTurn('claude', async () => (order.push('first'), { value: 1 }));
  const second = t.m.inTurn('claude', async () => (order.push('second'), { value: 2 }));
  assert.deepEqual(await Promise.all([first, second]), [1, 2]);
  assert.deepEqual(order, ['first', 'second']);
});

test('inTurn: a move that throws lets the next start too', async () => {
  const t = manager();
  const order: string[] = [];
  const first = t.m.inTurn('claude', async () => (order.push('first'), Promise.reject(new Error('no account'))));
  const second = t.m.inTurn('claude', async () => (order.push('second'), { value: 2 }));
  await assert.rejects(first, /no account/);
  assert.equal(await second, 2);
  assert.deepEqual(order, ['first', 'second']);
});

test('inTurn: the moves of two agents do not wait for each other', async () => {
  const t = manager();
  const order: string[] = [];
  // Claude's first move never arrives, so only its own turn would hold the next Claude move.
  const held = t.m.inTurn('claude', async () => ({ value: 1, arrived: new Promise<void>(() => {}) }));
  const other = t.m.inTurn('codex', async () => (order.push('codex'), { value: 2 }));
  assert.equal(await other, 2);
  assert.equal(await held, 1);
  assert.deepEqual(order, ['codex']);
});

test('landed records the landing on the account, and its arrival ends when its done() is called', async () => {
  const t = manager();
  const arrival = t.m.landed('claude', { id: 'b', used: 20 }, KEY);
  const landing = t.m.landings.get('claude:b');
  assert.equal(landing.from, 20, 'how used Personal was when the first session came');
  assert.ok(landing.keys.has(KEY));
  const me = t.m.arriving.get(KEY);
  assert.ok(me, 'the arrival is waited for');
  let arrived = false;
  void arrival.then(() => (arrived = true));
  await sleep(5);
  assert.equal(arrived, false, 'not before its done()');
  me.done();
  await arrival;
  assert.equal(t.m.arriving.has(KEY), false);
});

test('keptFor keeps an account for the sessions moved onto it lately, while they work there, from half the room it had', () => {
  const t = manager();
  t.setFrom('b');
  t.adapter.state.status = 'working';
  void t.m.landed('claude', { id: 'b', used: 0 }, KEY);
  const kept = (used: number) => t.m.keptFor('claude', 'b', usageAt(used), null);
  assert.equal(kept(40), null, 'the line is half the room it had: under it, the account takes more');
  assert.equal(kept(50), 1, 'at the line, the one session there keeps it');
  assert.equal(t.m.keptFor('claude', 'b', undefined, null), null, 'a usage not read keeps nothing');
  t.m.arriving.get(KEY)?.done();
});

test('keptFor measures the line from the room the first session found: from 20 used, the account is kept from 60', () => {
  const t = manager();
  t.setFrom('c');
  t.adapter.state.status = 'working';
  void t.m.landed('claude', { id: 'c', used: 20 }, KEY);
  const kept = (used: number) => t.m.keptFor('claude', 'c', usageAt(used), null);
  assert.equal(kept(55), null);
  assert.equal(kept(60), 1);
  t.m.arriving.get(KEY)?.done();
});

test('keptFor lets an account go once no session moved there works there and its last landing is over 3 minutes old', () => {
  const t = manager();
  t.setFrom('b');
  t.adapter.state.status = 'working';
  void t.m.landed('claude', { id: 'b', used: 0 }, KEY);
  const kept = () => t.m.keptFor('claude', 'b', usageAt(50), null);
  assert.equal(kept(), 1);
  t.adapter.state.status = 'idle';
  t.m.landings.get('claude:b').last = Date.now() - 2 * 60_000;
  assert.equal(kept(), 1, 'idle, but the last landing came 2 minutes ago');
  t.m.landings.get('claude:b').last = Date.now() - 4 * 60_000;
  assert.equal(kept(), null, 'over 3 minutes: forgotten');
  assert.equal(t.m.landings.has('claude:b'), false);
  t.m.arriving.get(KEY)?.done();
});

signedOutTest('freeAccount moving by itself passes over an account kept for the sessions moved there lately; a message does not', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const t = manager();
    t.setFrom(a.id);
    t.adapter.state.status = 'working';
    void t.m.landed('claude', { id: a.id, used: 0 }, KEY);
    const reads = new Map<string | undefined, unknown>([
      [undefined, usageAt(100)],
      [a.id, usageAt(50)],
      [b.id, usageAt(70)],
    ]);
    t.m.usageOf = async (_agent: string, id: string | undefined) => reads.get(id);
    t.m.freeAccount = proto.freeAccount.bind(t.m);
    const free = (byItself: boolean) => t.m.freeAccount('claude', undefined, null, false, byItself) as Promise<{ id: string | undefined } | null>;
    assert.equal((await free(false))?.id, a.id, 'a message takes the least used, Work at 50 %');
    assert.equal((await free(true))?.id, b.id, 'a session moving by itself passes over Work, kept for the sessions moved there');
    t.m.arriving.get(KEY)?.done();
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('limitLiftsAt leaves out another account kept for the sessions moved there lately, and counts the session\'s own account even when kept', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const now = Date.now();
    const later = now + 9 * HOUR;
    const sooner = now + 3 * HOUR;
    const t = manager();
    const reads = new Map<string | undefined, unknown>();
    t.m.lastUsageOf = (_agent: string, id: string | undefined) => reads.get(id);
    t.m.familyOf = () => null;
    const lifts = () => t.m.limitLiftsAt(KEY) as number | null | undefined;
    // The session is on the main account, at its limit until later. Work has room, but is kept for a session moved there
    // lately (OTHER); Personal is at its limit until sooner.
    t.m.accountOf = (key: string) => (key === KEY ? undefined : a.id);
    reads.set(undefined, atLimit(later));
    reads.set(a.id, usageAt(50));
    reads.set(b.id, atLimit(sooner));
    t.m.landings.set(`claude:${a.id}`, { from: 0, keys: new Set([OTHER]), last: Date.now() });
    assert.equal(lifts(), sooner, 'Work is kept: left out, so the earliest reset of the others is waited for');
    t.m.landings.delete(`claude:${a.id}`);
    assert.equal(lifts(), null, 'not kept, Work has room now: null');
    // The session is on Work, and Work is kept for it (it works there, moved there lately): Work\'s own reset still counts,
    // and Personal, signed out, does not.
    t.m.accountOf = () => a.id;
    t.adapter.state.status = 'working';
    reads.set(undefined, undefined);
    reads.set(a.id, atLimit(later));
    markSignedOut('claude', b.id);
    t.m.landings.set(`claude:${a.id}`, { from: 0, keys: new Set([KEY]), last: Date.now() });
    assert.equal(lifts(), later, 'its own account counts even when kept');
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

// ---- continueAfterLimit: what a session the app continues by itself does ------------------------

test('continueAfterLimit sends the message when the session\'s own account has room, and moves nothing', async () => {
  const t = manager({ usage: { ok: true, limited: null, windows: [] } });
  assert.equal(await t.continueAfterLimit(KEY), 'send');
  assert.equal(t.calls.carryOver.length, 0);
});

test('continueAfterLimit waits when its own account is used up and no account can take it', async () => {
  const t = manager({ usage: okLimited, free: null });
  assert.equal(await t.continueAfterLimit(KEY), 'wait');
  assert.equal(t.calls.carryOver.length, 0, 'nothing moves');
});

test('continueAfterLimit sends the message when its own reading is not known, even with no account to take it', async () => {
  const t = manager({ usage: { ok: false, limited: null, windows: [] }, free: null });
  assert.equal(await t.continueAfterLimit(KEY), 'send');
  assert.equal(t.calls.carryOver.length, 0);
});

test('continueAfterLimit moves the session by itself, answers send, and lands it on the account it moved to', async () => {
  const t = manager({ usage: okLimited });
  assert.equal(await t.continueAfterLimit(KEY), 'send');
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'limit']]);
  const landing = t.m.landings.get('claude:b');
  assert.ok(landing?.keys.has(KEY), 'Account b takes it as a landing');
  t.m.arriving.get(KEY)?.done();
});

test('continueAfterLimit answers goal when a goal it carried over continues the session', async () => {
  const t = manager({ usage: okLimited });
  t.m.carryOver = async () => true;
  assert.equal(await t.continueAfterLimit(KEY), 'goal');
  t.m.arriving.get(KEY)?.done();
});

// ---- limitKept: the account a waiting session does not move to, kept for the sessions moved there -

signedOutTest('a stopped session waiting for a limit can be summarized without recursing, using its stored model', () => {
  const key = 'claude:00000000-0000-0000-0000-000000000041';
  const b = addAccount(db, 'claude', 'Personal');
  const undo = kvTemp('auto_switch', '1');
  db.prepare('insert into app_sessions (key, agent, model, title) values (?, ?, ?, ?)').run(key, 'claude', 'sonnet', 'Waiting');
  try {
    const t = manager();
    t.m.lives.clear();
    Object.assign(t.m, {
      row: proto.row.bind(t.m),
      summary: proto.summary.bind(t.m),
      rowToSummary: proto.rowToSummary.bind(t.m),
      withDependencyStates: proto.withDependencyStates.bind(t.m),
      liveState: proto.liveState.bind(t.m),
      externalState: proto.externalState.bind(t.m),
      programCount: proto.programCount.bind(t.m),
      gates: new Map(),
      timelines: new Map(),
      queueOf: () => ({}),
      resumeLookup: () => 123,
      accountOf: (k: string) => k === key ? undefined : b.id,
      accountName: proto.accountName.bind(t.m),
      controlFor: () => ({ refuses: () => false }),
      lastUsageOf: (_agent: string, id: string | undefined) => id === b.id
        ? claudeUsageOf([['weekly_all', 50], ['weekly_fable', 100, 'fable']], fableOnly())
        : usageAt(100),
    });
    t.m.landings.set(`claude:${b.id}`, { from: 0, keys: new Set([OTHER]), last: Date.now() });
    const s = t.m.summary(key);
    assert.equal(s.live, null);
    assert.equal(s.resumeAt, 123);
    assert.equal(s.model, 'sonnet');
    assert.deepEqual(s.limitKept, { name: 'Personal', sessions: 1 });
    // A stored model held by that account's full window, or an unknown model, cannot use its remaining room.
    for (const model of ['fable', null]) {
      db.prepare('update app_sessions set model = ? where key = ?').run(model, key);
      assert.equal(t.m.summary(key).limitKept, undefined);
    }
    // A running session (including one on API credit) knows its model before the stored row does.
    t.m.lives.set(key, { adapter: { state: { model: 'sonnet', status: 'idle' }, lastActivity: 0 }, apiCredit: true });
    assert.equal(t.m.summary(key).apiCredit, true);
    assert.deepEqual(t.m.summary(key).limitKept, { name: 'Personal', sessions: 1 });
  } finally {
    db.prepare('delete from app_sessions where key = ?').run(key);
    removeAccount(db, b.id, true);
    undo();
  }
});

signedOutTest('limitKept names another account with room that is kept for the sessions moved there lately', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const t = manager();
    t.m.accountName = proto.accountName.bind(t.m);
    t.m.familyOf = () => null;
    t.m.accountOf = (key: string) => (key === KEY ? a.id : b.id);
    t.adapter.state.status = 'working';
    const reads = new Map<string | undefined, unknown>([
      [undefined, usageAt(100)],
      [a.id, usageAt(60)],
      [b.id, usageAt(50)],
    ]);
    t.m.lastUsageOf = (_agent: string, id: string | undefined) => reads.get(id);
    t.m.landings.set(`claude:${b.id}`, { from: 0, keys: new Set([OTHER]), last: Date.now() });
    assert.deepEqual(t.m.limitKept(KEY), { name: 'Personal', sessions: 1 });

    reads.set(b.id, usageAt(100));
    assert.equal(t.m.limitKept(KEY), undefined, 'Personal used up: nothing to name');

    reads.set(b.id, usageAt(50));
    t.m.landings.clear();
    t.m.landings.set(`claude:${a.id}`, { from: 0, keys: new Set([KEY]), last: Date.now() });
    assert.equal(t.m.limitKept(KEY), undefined, 'the only kept account is the session\'s own');
    t.m.arriving.get(KEY)?.done();
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

// ---- accounts are equal: which one takes a session (freeAccount, accountToStart) ------------------------------

/** A usage reading of an account that is not signed in, as its program's control gives it. */
const signedOutReading = (agent = 'claude') => ({ agent, ok: false, signedOut: true, error: 'Not signed in', fetchedAt: Date.now(), windows: [] as unknown[], limited: null });
/** A reading of a plan used `used` percent (its windows say it), at a limit when 100 or more. */
const planReading = (used: number, plan?: string) => ({ ...claudeUsageOf([['weekly_all', used]]), ...(plan ? { account: { plan } } : {}) });
/** A reading of an account whose usage has no limits at all (an API billed by use). */
const noWindows = () => ({ agent: 'claude', ok: true, fetchedAt: Date.now(), windows: [] as unknown[], limited: null });

/** freeAccount (and what it asks) on a stand-in that has its real busyOn: `lives` are the sessions at work. */
function freeManager(reads: Map<string | undefined, any>, lives: [string, string | undefined, string][] = []) {
  const asked: (string | undefined)[] = [];
  const m: any = {
    db,
    lives: new Map(lives.map(([key, account, status]) => [key, { account, adapter: { state: { status } } }])),
    startingAs: new Map<string, number>(),
    usageOf: async (_agent: string, id: string | undefined) => (asked.push(id), reads.get(id)),
    controlFor: () => ({ refuses: () => false }),
  };
  m.busyOn = proto.busyOn.bind(m);
  m.refusesModel = proto.refusesModel.bind(m);
  m.refusedSubscription = proto.refusedSubscription.bind(m);
  m.acpAccountAgentOf = () => null;
  const free = (except: string | undefined | null, family: string | null = null) => proto.freeAccount.call(m, 'claude', except, family) as Promise<{ id: string | undefined; used: number } | null>;
  return { m, asked, free };
}

signedOutTest('freeAccount with no account to leave (null) may pick the program\'s own', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const t = freeManager(new Map<string | undefined, any>([[undefined, planReading(10)], [a.id, planReading(50)]]));
    const first = await t.free(null);
    assert.ok(first && first.id === undefined, 'the own account is the least used');
    assert.deepEqual((await t.free(undefined))?.id, a.id, 'with the own one to leave, the added one');
    t.m.usageOf = async (_agent: string, id: string | undefined) => (id === undefined ? planReading(90) : planReading(20));
    assert.equal((await t.free(null))?.id, a.id);
  } finally {
    removeAccount(db, a.id, true);
  }
});

signedOutTest('freeAccount never picks an account whose usage says it is signed out, though it would be the least used', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    // 1. The reading itself (what read as 0 % used before: no windows at all).
    const reads = new Map<string | undefined, any>([[undefined, signedOutReading()], [a.id, planReading(60)], [b.id, planReading(80)]]);
    const t = freeManager(reads);
    assert.equal((await t.free(null))?.id, a.id, 'a signed-out reading is not 0 % used');
    reads.set(a.id, signedOutReading());
    reads.set(b.id, signedOutReading());
    assert.equal(await t.free(null), null, 'with every one signed out there is none');
    // 2. Marked signed out by its program saying so, though its last reading was fine and low.
    reads.set(undefined, planReading(1));
    reads.set(a.id, planReading(2));
    reads.set(b.id, planReading(70));
    noteSignIn('claude', undefined, false);
    noteSignIn('claude', a.id, false);
    assert.equal((await t.free(null))?.id, b.id, 'two marked: the third takes it');
    noteSignIn('claude', a.id, true);
    assert.equal((await t.free(null))?.id, a.id, 'signed in again, it is the least used');
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('freeAccount: an account with a plan, then a free plan, then one with no plan limits, whatever is used', async () => {
  const a = addAccount(db, 'claude', 'Free');
  const b = addAccount(db, 'claude', 'Api');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(90, 'Claude Pro')], [a.id, planReading(5, 'Free')], [b.id, noWindows()]]);
    const t = freeManager(reads);
    assert.equal((await t.free(null))?.id, undefined, 'a paid plan at 90 % before a free one at 5 % and an API with none');
    reads.set(undefined, planReading(100, 'Claude Pro'));
    assert.equal((await t.free(null))?.id, a.id, 'a paid plan at its limit is passed over: the free plan');
    reads.set(a.id, planReading(100, 'Free'));
    assert.equal((await t.free(null))?.id, b.id, 'then the one with no limits to reach');
    reads.set(a.id, planReading(30, 'Claude Free'));
    reads.set(undefined, planReading(60, 'Claude Max'));
    assert.equal((await t.free(null))?.id, undefined, 'a plan that only has "free" in its name too');
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('freeAccount: equal use goes to the account with fewer sessions at work, each counting 3 points', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(20)], [a.id, planReading(20)]]);
    const S = (n: number) => `claude:00000000-0000-0000-0000-00000000010${n}`;
    // Equal use, none at work: the first listed (the program's own).
    let t = freeManager(reads);
    assert.equal((await t.free(null))?.id, undefined);
    // One session at work on the own account: the other takes it.
    t = freeManager(reads, [[S(1), undefined, 'working']]);
    assert.equal((await t.free(null))?.id, a.id);
    // Idle sessions and sessions of another agent count for nothing; starting and waiting ones do.
    t = freeManager(reads, [[S(1), undefined, 'idle'], ['codex:x', undefined, 'working']]);
    assert.equal((await t.free(null))?.id, undefined);
    t = freeManager(reads, [[S(1), undefined, 'starting']]);
    assert.equal((await t.free(null))?.id, a.id, 'a session starting counts');
    t = freeManager(reads, [[S(1), undefined, 'waiting']]);
    assert.equal((await t.free(null))?.id, a.id, 'a session waiting counts');
    // Three points a session: 20 + 3 = 23 is more than 22, not more than 24.
    reads.set(a.id, planReading(22));
    t = freeManager(reads, [[S(1), undefined, 'working']]);
    assert.equal((await t.free(null))?.id, a.id, '20 + 3 points against 22');
    reads.set(a.id, planReading(24));
    assert.equal((await t.free(null))?.id, undefined, '20 + 3 points against 24');
    t = freeManager(reads, [[S(1), undefined, 'working'], [S(2), undefined, 'working']]);
    assert.equal((await t.free(null))?.id, a.id, '20 + 6 points against 24');
    // Sessions just started for an account (startsAs) count as well.
    reads.set(a.id, planReading(20));
    t = freeManager(reads);
    t.m.startingAs.set('claude:', 1);
    assert.equal((await t.free(null))?.id, a.id);
    // What it reports as used is the account's own, without the points.
    assert.equal((await t.free(null))?.used, 20);
  } finally {
    removeAccount(db, a.id, true);
  }
});

signedOutTest('freeAccount reads the accounts side by side, not one after the other', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const t = freeManager(new Map());
    // Each reading waits for the other two to have begun: one after the other, they never would.
    let begun = 0;
    let all!: () => void;
    const allBegun = new Promise<void>((resolve) => (all = resolve));
    t.m.usageOf = async (_agent: string, id: string | undefined) => {
      if (++begun === 3) all();
      await allBegun;
      return planReading(id === undefined ? 50 : id === a.id ? 30 : 40);
    };
    const timeout = new Promise<'one at a time'>((resolve) => setTimeout(() => resolve('one at a time'), 1500).unref());
    const r = await Promise.race([proto.freeAccount.call(t.m, 'claude', null), timeout]);
    assert.notEqual(r, 'one at a time', 'the readings were asked one after the other');
    assert.equal((r as any).id, a.id);
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

/** accountToStart on a stand-in with its real helpers: `reads` are what each account's usage says (and its last reading). */
function startManager(reads: Map<string | undefined, any>, agent: 'claude' | 'grok' = 'claude', refuses: (id: string | undefined, family: string) => boolean = () => false) {
  const asked: (string | undefined)[] = [];
  /** [account, how old a reading may be] of every read asked for. */
  const ages: [string | undefined, number | undefined][] = [];
  const m: any = {
    db,
    lives: new Map(),
    startingAs: new Map<string, number>(),
    lastUsageOf: (_agent: string, id: string | undefined) => reads.get(id) ?? null,
    usageOf: async (_agent: string, id: string | undefined, fresh?: number) => (asked.push(id), ages.push([id, fresh]), reads.get(id)),
    controlFor: (_agent: string, id: string | undefined) => ({ refuses: (family: string) => refuses(id, family) }),
    acpAccountAgentOf: () => null,
  };
  for (const n of ['refusesModel', 'refusedSubscription', 'freeAccount', 'backFirst', 'firstSignedIn', 'startsAs', 'busyOn', 'usageSoon']) m[n] = proto[n].bind(m);
  const start = (picked?: string, family: string | null = null) => proto.accountToStart.call(m, agent, picked, family) as Promise<string | undefined>;
  return { m, asked, ages, start };
}

signedOutTest('accountToStart: nothing picked is the least used signed-in account, whichever it is', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(60)], [a.id, planReading(40)], [b.id, planReading(20)]]);
    const t = startManager(reads);
    assert.equal(await t.start(), b.id);
    reads.set(b.id, signedOutReading());
    assert.equal(await t.start(), a.id, 'the least used one that is signed in');
    reads.set(a.id, planReading(100));
    assert.equal(await t.start(), undefined, 'the own account when the others are at a limit or signed out');
    reads.set(undefined, planReading(5));
    reads.set(b.id, planReading(30));
    reads.set(a.id, planReading(35));
    assert.equal(await t.start(), undefined, 'the program\'s own is one account among them, the least used here');
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('accountToStart: the account picked is kept while it can take the session', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(70)], [a.id, planReading(10)]]);
    const t = startManager(reads);
    assert.equal(await t.start(OWN_ACCOUNT), undefined, '"own" is the program\'s own, kept though the other is less used');
    assert.deepEqual(t.asked, [undefined], 'only its usage was read');
    assert.equal(await t.start(a.id), a.id);
    // Not known how it stands (the reading failed): it is the one picked.
    reads.delete(a.id);
    assert.equal(await t.start(a.id), a.id);
    reads.delete(undefined);
    assert.equal(await t.start(OWN_ACCOUNT), undefined);
  } finally {
    removeAccount(db, a.id, true);
  }
});

signedOutTest('accountToStart: a picked account at a limit, signed out, or whose plan refuses the model gives way to another', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(30)], [a.id, planReading(100)], [b.id, planReading(10)]]);
    const t = startManager(reads, 'claude', (id, family) => family === 'fable' && id === b.id);
    assert.equal(await t.start(a.id), b.id, 'at its limit: the least used of the others');
    assert.equal(await t.start(OWN_ACCOUNT), undefined, 'the own account is fine');
    // A limit of another model alone does not hold a Sonnet session back.
    reads.set(a.id, claudeUsageOf([['weekly_all', 40], ['weekly_fable', 100, 'fable']], fableOnly()));
    assert.equal(await t.start(a.id, 'sonnet'), a.id);
    assert.equal(await t.start(a.id, 'fable'), undefined, 'but holds a Fable session: the others, b turns Fable away');
    // Signed out (its program said so).
    reads.set(a.id, planReading(5));
    noteSignIn('claude', a.id, false);
    assert.equal(await t.start(a.id), b.id, 'signed out: another');
    noteSignIn('claude', a.id, true);
    // Its plan turned the model away.
    assert.equal(await t.start(b.id, 'fable'), a.id, 'b refuses Fable: the least used that does not');
    assert.equal(await t.start(b.id, 'sonnet'), b.id);
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('accountToStart: the account chosen is read again, at most a minute old, and gives way when that says signed out or used up', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    // What the accounts said some minutes ago (what the start asks for first), and what a reading now says.
    const old = new Map<string | undefined, any>([[undefined, planReading(60)], [a.id, planReading(10)], [b.id, planReading(30)]]);
    const now = new Map<string | undefined, any>([[undefined, planReading(60)], [a.id, planReading(10)], [b.id, planReading(30)]]);
    const t = startManager(old);
    t.m.usageOf = async (agent: string, id: string | undefined, fresh?: number) => {
      t.ages.push([id, fresh]);
      // A reading made now is the last one from then on (the control keeps it).
      if ((fresh ?? 0) <= 60_000) old.set(id, now.get(id));
      const u = old.get(id);
      if (u) noteSignIn(agent as 'claude', id, !u.signedOut);
      return u;
    };
    assert.equal(await t.start(), a.id, 'least used');
    assert.ok(t.ages.some(([id, fresh]) => id === a.id && fresh === 60_000), 'the one chosen was asked for a reading no more than a minute old');
    assert.ok(t.ages.some(([id, fresh]) => id === b.id && fresh === 10 * 60_000), 'the others as old as ten minutes');
    // It was signed out since: the next least used.
    now.set(a.id, signedOutReading());
    assert.equal(await t.start(), b.id, 'a reading now says signed out');
    // (Signed in again, and read so: a signed-out account is read again when its reading is old.)
    now.set(a.id, planReading(10));
    old.set(a.id, planReading(10));
    noteSignIn('claude', a.id, true);
    // Used up since (a session of its own just used the last of it): the next.
    now.set(a.id, planReading(100));
    assert.equal(await t.start(), b.id);
    // The account picked is read again too, and kept while it still takes the session.
    now.set(a.id, planReading(40));
    old.set(a.id, planReading(40));
    t.ages.length = 0;
    assert.equal(await t.start(a.id), a.id);
    assert.deepEqual(t.ages, [[a.id, 60_000]]);
    now.set(a.id, signedOutReading());
    assert.equal(await t.start(a.id), b.id, 'signed out since it was last read: another');
    // Every one found signed out or used up only when read again: none taken, so the one back first, else not signed out.
    now.set(a.id, signedOutReading());
    now.set(b.id, signedOutReading());
    now.set(undefined, signedOutReading());
    assert.equal(await t.start(), undefined, 'all signed out: the account the agent ran as last, here none: the own');
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('accountToStart: a picked account whose usage reads signed out (Grok Build says no more) gives way to another', async () => {
  const a = addAccount(db, 'grok', 'Work');
  try {
    const reads = new Map<string | undefined, any>([[undefined, grokUsage(false, 10)], [a.id, signedOutReading('grok')]]);
    const t = startManager(reads, 'grok');
    // Only its reading says it: Grok Build's control gives no sign-in event to noteSignIn.
    assert.equal(isSignedOut('grok', a.id), false);
    assert.equal(await t.start(a.id), undefined, 'a signed-out reading is no account to start on');
    assert.equal(await t.start(), undefined, 'and on Automatic it is passed over');
  } finally {
    removeAccount(db, a.id, true);
  }
});

signedOutTest('accountToStart: when none has usage left, the account whose limit lifts first; when all are signed out, the one the agent ran as last', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const limited = (hours: number) => ({ agent: 'claude', ok: true, fetchedAt: Date.now(), windows: [{ id: 'w', label: 'Weekly', usedPercent: 100, resetsAt: Date.now() + hours * HOUR }], limited: { label: 'Weekly', resetsAt: Date.now() + hours * HOUR } });
    const reads = new Map<string | undefined, any>([[undefined, limited(50)], [a.id, limited(9)], [b.id, limited(3)]]);
    const t = startManager(reads);
    assert.equal(await t.start(), b.id, 'back first');
    assert.equal(await t.start(a.id), b.id, 'the account picked is at its limit too: the one back first, not the picked');
    // None says when: the picked one stays; with none picked, the first not signed out.
    for (const id of [undefined, a.id, b.id]) reads.set(id, { ...limited(1), windows: [], limited: { label: 'Weekly', resetsAt: null } });
    assert.equal(await t.start(a.id), a.id);
    assert.equal(await t.start(), undefined);
    // All signed out: with none picked the one its sessions ran as last; the one picked if it is not.
    for (const id of [undefined, a.id, b.id]) reads.set(id, signedOutReading());
    db.prepare('delete from app_sessions where key like ?').run('claude:lastacct%');
    const put = (key: string, account: string | null, at: number) => db.prepare('insert into app_sessions (key, agent, account, created_at, updated_at) values (?, ?, ?, ?, ?)').run(key, 'claude', account, at, at);
    put('claude:lastacct-1', a.id, 1000);
    put('claude:lastacct-2', b.id, 2000);
    const was = db.prepare("select key, updated_at from app_sessions where agent = 'claude' and key not like 'claude:lastacct%' and updated_at >= 2000").all() as { key: string }[];
    assert.deepEqual(was, [], 'no other session of the scratch data is newer');
    assert.equal(await t.start(), b.id, 'the account the last session ran as');
    put('claude:lastacct-3', null, 3000);
    assert.equal(await t.start(), undefined, 'the own account, if that was the last');
    put('claude:lastacct-4', 'gone-account', 4000);
    assert.equal(await t.start(), undefined, 'an account that is gone is not one to sign in to: the own');
    db.prepare('delete from app_sessions where key like ?').run('claude:lastacct%');
  } finally {
    db.prepare('delete from app_sessions where key like ?').run('claude:lastacct%');
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('accountToStart: one account only reads nothing; one removed is refused', async () => {
  const reads = new Map<string | undefined, any>([[undefined, planReading(10)]]);
  const t = startManager(reads);
  // No account was added for Codex: one account, so its usage is not read at all.
  const one = (picked?: string) => proto.accountToStart.call(t.m, 'codex', picked, null) as Promise<string | undefined>;
  assert.equal(await one(), undefined);
  assert.equal(await one(OWN_ACCOUNT), undefined);
  assert.deepEqual(t.asked, []);
  assert.equal(t.m.startingAs.size, 0, 'and no start is noted');
  const a = addAccount(db, 'claude', 'Work');
  try {
    assert.equal(await t.start(a.id), a.id);
    // The account of another program is not one of this one's.
    await assert.rejects(proto.accountToStart.call(t.m, 'codex', a.id, null), (e: unknown) => e instanceof HttpError && e.status === 400);
  } finally {
    removeAccount(db, a.id, true);
  }
  await assert.rejects(t.start(a.id), (e: unknown) => e instanceof HttpError && e.status === 404 && /removed/.test(e.message));
  await assert.rejects(one('never-was'), (e: unknown) => e instanceof HttpError && e.status === 404);
});

signedOutTest('accountToStart with Switch accounts off: the one picked even at its limit, else the first signed in (the own first)', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  const undo = kvTemp('auto_switch', '0');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(90)], [a.id, planReading(100)], [b.id, planReading(0)]]);
    const t = startManager(reads);
    assert.equal(await t.start(a.id), a.id, 'at its limit, and kept');
    assert.equal(await t.start(OWN_ACCOUNT), undefined);
    assert.deepEqual(t.asked, [], 'nothing is read for one picked');
    assert.equal(await t.start(), undefined, 'none picked: the own account first, whatever it has used');
    reads.set(undefined, signedOutReading());
    assert.equal(await t.start(), a.id, 'the first one that is signed in');
    assert.ok(t.asked.length >= 3, 'every account was read, to know');
    reads.set(a.id, signedOutReading());
    noteSignIn('claude', undefined, false);
    assert.equal(await t.start(), b.id);
    assert.equal(t.m.startingAs.size, 0, 'no usage-based pick is noted');
  } finally {
    undo();
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('accountToStart: a reading that never answers does not hold the start longer than the wait', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const realTimeout = globalThis.setTimeout;
  // The wait is six seconds: shortened here (a timer of other lengths is left as it is).
  globalThis.setTimeout = ((fn: () => void, ms?: number, ...rest: unknown[]) => realTimeout(fn, ms === 6000 ? 40 : ms, ...rest)) as typeof setTimeout;
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(30)]]);
    const t = startManager(reads);
    t.m.usageOf = async (_agent: string, id: string | undefined) => (id === a.id ? new Promise(() => {}) : reads.get(id));
    const began = Date.now();
    assert.equal(await t.start(a.id), a.id, 'picked: no reading, it stays');
    assert.equal(await t.start(), undefined, 'automatic: the one that answered, as the other has nothing known');
    assert.ok(Date.now() - began < 2000, `took ${Date.now() - began} ms`);
    // The last reading counts when there is one.
    reads.set(a.id, planReading(100));
    assert.equal(await t.start(a.id), undefined, 'the reading from before says it is at its limit');
  } finally {
    globalThis.setTimeout = realTimeout;
    removeAccount(db, a.id, true);
  }
});

signedOutTest('accountToStart: two starts one after the other on Automatic with equally used accounts go to different accounts', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(20)], [a.id, planReading(20)]]);
    const t = startManager(reads);
    const first = await t.start();
    const second = await t.start();
    assert.notEqual(first, second);
    assert.deepEqual([first, second], [undefined, a.id]);
    assert.equal(t.m.startingAs.get('claude:'), 1);
    assert.equal(t.m.startingAs.get(`claude:${a.id}`), 1);
    // A third: back to the first, whichever has fewer.
    assert.equal(await t.start(), undefined, 'one each, so the first listed');
  } finally {
    removeAccount(db, a.id, true);
  }
});

signedOutTest('accountToStart: two starts at the same moment on Automatic go to different accounts', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(20)], [a.id, planReading(20)]]);
    const t = startManager(reads);
    const [first, second] = await Promise.all([t.start(), t.start()]);
    assert.notEqual(first, second, 'both went to the same account');
  } finally {
    removeAccount(db, a.id, true);
  }
});

// ---- switchBeforeSend and a session's account being signed out ----------------------------------------------------

signedOutTest('switchBeforeSend with two accounts and no reading yet reads the session\'s account first, and moves it when that says signed out', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const t = manager({ free: { id: 'b' } });
    t.setFrom(a.id);
    const reads = new Map<string | undefined, any>([[a.id, signedOutReading()]]);
    const asked: unknown[][] = [];
    t.m.lastUsageOf = (_agent: string, id: string | undefined) => reads.get(id) ?? null;
    // Its program tells the sign-in as it is read (the control's 'signin').
    t.m.usageOf = async (agent: string, id: string | undefined, fresh?: number) => {
      asked.push([id, fresh]);
      const u = reads.get(id);
      if (u) noteSignIn(agent as 'claude', id, !u.signedOut);
      return u;
    };
    t.m.switchBeforeSend = proto.switchBeforeSend.bind(t.m);
    t.m.leaveSignedOut = proto.leaveSignedOut.bind(t.m);
    t.m.beforeResume = async () => assert.fail('a sign-out is not a limit');
    t.m.lastUsageOf = (_agent: string, id: string | undefined) => (asked.length ? reads.get(id) ?? null : null);
    assert.equal(isSignedOut('claude', a.id), false, 'nothing known of it yet');
    await t.m.switchBeforeSend(KEY);
    assert.equal(asked.length, 1, 'its account was read');
    assert.equal(asked[0][0], a.id);
    assert.deepEqual(t.calls.carryOver, [[KEY, a.id, 'b', 'signedout']]);
    assert.equal(t.m.moveNotes.get(KEY), `Account ${a.id} is signed out, so this session now runs on Account b.`);
    // Signed in, the reading moves nothing.
    resetSignIn();
    const fine = manager({ free: { id: 'b' } });
    fine.setFrom(a.id);
    fine.m.lastUsageOf = () => null;
    fine.m.usageOf = async (agent: string, id: string | undefined) => (noteSignIn(agent as 'claude', id, true), planReading(10));
    fine.m.switchBeforeSend = proto.switchBeforeSend.bind(fine.m);
    fine.m.leaveSignedOut = proto.leaveSignedOut.bind(fine.m);
    await fine.m.switchBeforeSend(KEY);
    assert.equal(fine.calls.carryOver.length, 0);
  } finally {
    removeAccount(db, a.id, true);
  }
});

signedOutTest('switchBeforeSend reads an account marked signed out again, as it may have been signed in since; with one account it reads nothing', async () => {
  const a = addAccount(db, 'claude', 'Work');
  try {
    const t = manager({ free: { id: 'b' } });
    t.setFrom(a.id);
    markSignedOut('claude', a.id);
    const asked: unknown[][] = [];
    t.m.lastUsageOf = () => null;
    t.m.usageOf = async (agent: string, id: string | undefined, fresh?: number) => (asked.push([id, fresh]), markSignedIn(agent as 'claude', id), planReading(10));
    t.m.switchBeforeSend = proto.switchBeforeSend.bind(t.m);
    t.m.leaveSignedOut = proto.leaveSignedOut.bind(t.m);
    await t.m.switchBeforeSend(KEY);
    assert.deepEqual(asked, [[a.id, 15_000]], 'read again at most 15 seconds old');
    assert.equal(t.calls.carryOver.length, 0, 'it was signed in: nothing moves');
  } finally {
    removeAccount(db, a.id, true);
  }
  // With one account only (the program's own) there is no other to move to: nothing is read.
  resetSignIn();
  const one = manager({ free: { id: 'b' } });
  one.m.switchBeforeSend = proto.switchBeforeSend.bind(one.m);
  one.m.leaveSignedOut = proto.leaveSignedOut.bind(one.m);
  one.setFrom(undefined);
  await one.m.switchBeforeSend(KEY);
  assert.deepEqual(one.calls.usageOf, [], 'no reading');
  assert.equal(one.calls.carryOver.length, 0);
});

signedOutTest('beforeResume and continueAfterLimit of a session whose account is signed out carry it over for that reason, and say so', async () => {
  const reading = signedOutReading();
  const t = manager({ usage: reading, free: { id: 'b' } });
  assert.equal(await t.beforeResume(KEY), false);
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'signedout']]);
  const note = t.takeMoveNote(KEY, 'carry on');
  assert.equal(note, 'Account a is signed out, so this session now runs on Account b, which has usage left.');
  assert.ok(!/usage limit/.test(note));
  // By itself (the app continues it after a limit): the same.
  const u = manager({ usage: reading, free: { id: 'b' } });
  assert.equal(await u.continueAfterLimit(KEY), 'send');
  assert.deepEqual(u.calls.carryOver, [[KEY, 'a', 'b', 'signedout']]);
  assert.match(u.takeMoveNote(KEY, 'carry on'), /is signed out, so this session now runs on Account b/);
  // Marked signed out by its program, with no reading (it failed): no reading counts as used up, and the mark says why.
  markSignedOut('claude', 'a');
  const v = manager({ usage: undefined, free: { id: 'b' } });
  await v.beforeResume(KEY);
  assert.deepEqual(v.calls.carryOver, [[KEY, 'a', 'b', 'signedout']]);
  // A limit is a limit: its note says so.
  resetSignIn();
  const w = manager({ usage: okLimited, free: { id: 'b' } });
  await w.beforeResume(KEY);
  assert.deepEqual(w.calls.carryOver, [[KEY, 'a', 'b', 'limit']]);
  assert.match(w.takeMoveNote(KEY, 'carry on'), /reached its usage limit/);
});

// ---- accountsInOrder, accountName, heardSignIn, pickedAccount, modelsOf --------------------------------------------

signedOutTest('accountsInOrder: signed in with usage, then at a limit, then signed out, each in the order added', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  const c = addAccount(db, 'claude', 'Spare');
  try {
    const future = Date.now() + HOUR;
    const reads = new Map<string | undefined, any>([
      [undefined, { ...planReading(10), limited: null }],
      [a.id, { ...planReading(100), limited: { label: 'Weekly', resetsAt: future } }],
      [b.id, planReading(20)],
      [c.id, planReading(30)],
    ]);
    const m: any = { db, lastUsageOf: (_agent: string, id: string | undefined) => reads.get(id) ?? null };
    m.refusedSubscription = proto.refusedSubscription.bind(m);
    const order = () => proto.accountsInOrder.call(m, 'claude') as (string | undefined)[];
    assert.deepEqual(order(), [undefined, b.id, c.id, a.id], 'the one at a limit after those with usage left');
    noteSignIn('claude', undefined, false);
    assert.deepEqual(order(), [b.id, c.id, a.id, undefined], 'the own account, signed out, last');
    markSignedOut('claude', b.id);
    assert.deepEqual(order(), [c.id, a.id, undefined, b.id], 'signed out ones keep the order they were added in');
    // A limit whose time has passed, or that has no time, as the usage says.
    reads.set(a.id, { ...planReading(100), limited: { label: 'Weekly', resetsAt: Date.now() - 1000 } });
    assert.deepEqual(order(), [a.id, c.id, undefined, b.id], 'a limit that has lifted is none');
    reads.set(a.id, { ...planReading(100), limited: { label: 'Weekly', resetsAt: null } });
    assert.deepEqual(order(), [c.id, a.id, undefined, b.id], 'a limit with no time still holds');
    reads.set(c.id, { ...planReading(100), limited: { label: 'Weekly', resetsAt: future } });
    assert.deepEqual(order(), [a.id, c.id, undefined, b.id], 'both at a limit: the order added');
    // Switch accounts off: only the first, whatever it is.
    const undo = kvTemp('auto_switch', '0');
    try {
      assert.deepEqual(order(), [a.id], 'the first of that order (the own account is signed out here)');
      noteSignIn('claude', undefined, true);
      assert.deepEqual(order(), [undefined], 'the own account, when it is signed in');
    } finally {
      undo();
    }
    assert.equal(proto.accountsInOrder.call({ ...m, lastUsageOf: () => null }, 'codex').length, 1, 'a program with no account added: its own');
  } finally {
    for (const x of [a, b, c]) removeAccount(db, x.id, true);
  }
});

signedOutTest('accountName: an added one by its name, the own by its email, else the email kept, else the program\'s own account', () => {
  const a = addAccount(db, 'claude', 'Work');
  const undo = kvTemp('own_email:claude', undefined);
  try {
    let last: unknown = null;
    const m: any = { db, controlFor: (agent: string) => ({ lastUsage: agent === 'claude' ? last : null }) };
    const name = (agent: 'claude' | 'codex', account?: string) => proto.accountName.call(m, agent, account) as string;
    assert.equal(name('claude', a.id), 'Work');
    assert.equal(name('claude', 'removed'), 'another account');
    assert.equal(name('claude'), "Claude Code's own account");
    assert.equal(name('codex'), "Codex's own account");
    last = { account: { email: 'me@example.com' } };
    assert.equal(name('claude'), 'me@example.com');
    last = signedOutReading();
    kvSet(db, 'own_email:claude', 'kept@example.com');
    assert.equal(name('claude'), 'kept@example.com', 'with no email in the reading, the one kept');
    last = { account: { email: 'now@example.com' } };
    assert.equal(name('claude'), 'now@example.com', 'the reading\'s is newer');
    assert.equal(name('codex'), "Codex's own account", 'the email kept is Claude Code\'s');
  } finally {
    undo();
    removeAccount(db, a.id, true);
  }
});

signedOutTest('heardSignIn tells whether an account is signed in, and keeps the email of the own account only', () => {
  const a = addAccount(db, 'claude', 'Work');
  const undoC = kvTemp('own_email:claude', undefined);
  const undoX = kvTemp('own_email:codex', undefined);
  try {
    const m: any = { db };
    const heard = (agent: 'claude' | 'codex', account: string | undefined, ok: boolean, email?: string) => proto.heardSignIn.call(m, agent, account, ok, email);
    heard('claude', undefined, true, 'me@example.com');
    assert.equal(kvGet(db, 'own_email:claude'), 'me@example.com');
    heard('claude', a.id, true, 'work@example.com');
    assert.equal(kvGet(db, 'own_email:claude'), 'me@example.com', 'an added account\'s email is not the own account\'s');
    assert.equal(kvGet(db, `own_email:${a.id}`), undefined);
    heard('claude', undefined, false);
    assert.equal(kvGet(db, 'own_email:claude'), 'me@example.com', 'signed out: the email stays, to name the account by');
    assert.equal(isSignedOut('claude', undefined), true);
    heard('claude', undefined, true);
    assert.equal(kvGet(db, 'own_email:claude'), 'me@example.com', 'signed in with no email in the answer: not forgotten');
    assert.equal(isSignedOut('claude', undefined), false);
    heard('claude', undefined, true, 'other@example.com');
    assert.equal(kvGet(db, 'own_email:claude'), 'other@example.com', 'another sign-in, another email');
    heard('codex', undefined, true, 'x@example.com');
    assert.equal(kvGet(db, 'own_email:codex'), 'x@example.com');
    assert.equal(kvGet(db, 'own_email:claude'), 'other@example.com');
    heard('claude', a.id, false);
    assert.equal(isSignedOut('claude', a.id), true);
    assert.equal(isSignedOut('claude', undefined), false);
  } finally {
    undoC();
    undoX();
    removeAccount(db, a.id, true);
  }
});

signedOutTest('pickedAccount: what a session was picked ("own" or an account of its program); nothing for Automatic or an account that is gone', () => {
  const a = addAccount(db, 'claude', 'Work');
  const x = addAccount(db, 'codex', 'Codex work');
  const K = 'claude:00000000-0000-0000-0000-0000000000a1';
  const C = 'codex:00000000-0000-0000-0000-0000000000a2';
  try {
    const m: any = { db, acpAccountAgentOf: () => null };
    m.accountAgentOf = proto.accountAgentOf.bind(m);
    const picked = (key: string) => proto.pickedAccount.call(m, key) as string | undefined;
    assert.equal(picked(K), undefined, 'none: Automatic');
    setSessionExtra(db, K, { account: OWN_ACCOUNT });
    assert.equal(picked(K), OWN_ACCOUNT);
    setSessionExtra(db, K, { account: a.id });
    assert.equal(picked(K), a.id);
    setSessionExtra(db, K, { account: x.id });
    assert.equal(picked(K), undefined, 'an account of another program is not one of its');
    setSessionExtra(db, C, { account: x.id });
    assert.equal(picked(C), x.id);
    setSessionExtra(db, C, { account: OWN_ACCOUNT });
    assert.equal(picked(C), OWN_ACCOUNT);
    setSessionExtra(db, K, { account: a.id });
    removeAccount(db, a.id, true);
    assert.equal(picked(K), undefined, 'removed');
    setSessionExtra(db, K, { account: '' });
    assert.equal(picked(K), undefined);
    setSessionExtra(db, K, { account: 17 });
    assert.equal(picked(K), undefined, 'not an id');
  } finally {
    for (const key of [K, C]) db.prepare('delete from app_sessions where key = ?').run(key);
    for (const y of [a, x]) if (accountById(db, y.id)) removeAccount(db, y.id, true);
  }
});

signedOutTest('modelsOf: the models of the signed-in accounts together, in order, once each; a signed-out own account\'s short list only when none is signed in', async () => {
  const a = addAccount(db, 'claude', 'Work');
  const b = addAccount(db, 'claude', 'Personal');
  try {
    const opt = (value: string) => ({ value, label: value.toUpperCase() }) as any;
    const lists = new Map<string | undefined, any[] | Error>([
      [undefined, [opt('sonnet-5'), opt('opus-5')]],
      [a.id, [opt('opus-5'), opt('fable-5')]],
      [b.id, [opt('haiku-5')]],
    ]);
    const asked: (string | undefined)[] = [];
    const m: any = {
      db,
      controlFor: (_agent: string, id: string | undefined) => ({
        models: async () => {
          asked.push(id);
          const l = lists.get(id)!;
          if (l instanceof Error) throw l;
          return l;
        },
      }),
    };
    const models = async () => ((await proto.modelsOf.call(m, 'claude')) as { value: string }[]).map((x) => x.value);
    assert.deepEqual(await models(), ['sonnet-5', 'opus-5', 'fable-5', 'haiku-5'], 'in order, without opus twice');
    // One signed out is not asked, and what it offers is left out.
    asked.length = 0;
    markSignedOut('claude', a.id);
    assert.deepEqual(await models(), ['sonnet-5', 'opus-5', 'haiku-5']);
    assert.ok(!asked.includes(a.id));
    markSignedIn('claude', a.id);
    // An account that fails to list leaves the others' models.
    lists.set(b.id, new Error('it did not start'));
    assert.deepEqual(await models(), ['sonnet-5', 'opus-5', 'fable-5']);
    lists.set(b.id, [opt('haiku-5')]);
    // The own account signed out lists a few without versions: left out while another is signed in...
    lists.set(undefined, [opt('sonnet'), opt('opus')]);
    noteSignIn('claude', undefined, false);
    asked.length = 0;
    assert.deepEqual(await models(), ['opus-5', 'fable-5', 'haiku-5']);
    assert.ok(asked.includes(undefined), 'it is still asked, as it may be signed in by now');
    // ...and told by asking: its own answer says it is signed out.
    noteSignIn('claude', undefined, true);
    (m as any).controlFor = (_agent: string, id: string | undefined) => ({
      models: async () => (id === undefined ? (noteSignIn('claude', undefined, false), [opt('sonnet'), opt('opus')]) : lists.get(id)),
    });
    assert.deepEqual(await models(), ['opus-5', 'fable-5', 'haiku-5'], 'asking may have told that it is signed out');
    // ...used when none is signed in.
    markSignedOut('claude', a.id);
    markSignedOut('claude', b.id);
    assert.deepEqual(await models(), ['sonnet', 'opus']);
    // None answers at all.
    lists.set(undefined, []);
    (m as any).controlFor = () => ({ models: async () => [] });
    assert.deepEqual(await models(), []);
  } finally {
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

// ---- Grok Build's and Antigravity CLI's accounts, signed out or to be verified -----------------------

const ACP_KEY = 'acp:00000000-0000-0000-0000-000000000003';

/** A manager whose ACP session (of Grok Build or Antigravity CLI) is the one in `lives`, with the real handling of its account. */
function accountManager(agent: 'grok' | 'antigravity') {
  const t = manager();
  t.m.lives.set(ACP_KEY, { adapter: { ...t.adapter, agent: 'acp' } });
  t.m.acpAccountAgentOf = (key: string) => (key === ACP_KEY ? agent : null);
  t.m.accountAgentOf = proto.accountAgentOf.bind(t.m);
  t.m.accountOf = () => undefined;
  t.m.stopAndWait = async () => {};
  const delivered: unknown[][] = [];
  t.m.deliverOrQueue = async (...a: unknown[]) => void delivered.push(a);
  return {
    ...t,
    delivered,
    signedOut: () => proto.acpSignedOut.call(t.m, ACP_KEY, agent, 'Authentication required'),
    askToVerify: () => proto.askToVerify.call(t.m, ACP_KEY) as Promise<void>,
    goOn: (keys: string[], how: 'signin' | 'verified' = 'signin', byPerson = true) => proto.continueAfterSignIn.call(t.m, agent, undefined, keys, how, byPerson) as Promise<void>,
  };
}

test('Antigravity limit times keep the running model group when another group is full', () => {
  const t = accountManager('antigravity');
  const at = Date.now() + HOUR;
  t.m.lastUsageOf = () => ({
    ok: true,
    windows: [{ model: 'gemini', usedPercent: 50 }, { model: '3p', usedPercent: 100, resetsAt: at }],
    limited: { model: '3p', resetsAt: at },
  });
  (t.adapter.state as any).model = 'gemini-4-neon';
  assert.equal(t.m.limitLiftsAt(ACP_KEY), null, 'the Gemini group still has room');
  (t.adapter.state as any).model = 'claude-sonnet-5-5';
  assert.equal(t.m.limitLiftsAt(ACP_KEY), at, 'the other models wait for their own group');
});

/** Antigravity CLI's control with a made-up reading in place of the program's (which is never started here). */
function reading(u: Record<string, unknown>, meanwhile?: () => void) {
  const ctl = antigravityControl(db);
  let reads = 0;
  ctl.readUsage = async () => (reads++, meanwhile?.(), { agent: 'antigravity', ok: true, fetchedAt: Date.now(), windows: [], ...u }) as any;
  return () => reads;
}

test('an ACP session signed out mid-turn asks you to sign in, for this session; not one you stopped', () => {
  for (const agent of ['grok', 'antigravity'] as const) {
    resetSignIn();
    const t = accountManager(agent);
    t.signedOut();
    assert.deepEqual(
      signInNeeds().map((n) => [n.agent, n.sessions, n.background]),
      [[agent, [ACP_KEY], false]],
    );
    assert.ok(t.m.signedOutEnds.has(ACP_KEY), 'the turn is no failure of the work');
    resetSignIn();
    const u = accountManager(agent);
    u.m.userStopped.add(ACP_KEY);
    u.signedOut();
    assert.deepEqual(signInNeeds(), []);
    if (agent === 'grok') assert.equal(isSignedOut('grok', undefined), true, 'passed over all the same');
  }
  resetSignIn();
});

test('signed in or verified, an ACP session starts afresh and is told to continue, as your own doing', async () => {
  const t = accountManager('antigravity');
  await t.goOn([ACP_KEY]);
  await t.goOn([ACP_KEY], 'verified');
  assert.deepEqual(t.delivered, [
    [ACP_KEY, 'Signed in again. Continue where you left off.', { person: true }],
    [ACP_KEY, 'Account verified. Continue where you left off.', { person: true }],
  ]);
});

test('Antigravity CLI continues by itself only when you fixed the account; else its session says so and sends nothing', async () => {
  const file = acpTranscriptPath(ACP_KEY.slice(4));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const notes = () => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []).map((e) => [e.t, e.text]);
  const verify = () => needVerify({ agent: 'antigravity', session: ACP_KEY, url: 'https://accounts.google.com/x' });
  const signOut = (agent: 'antigravity' | 'grok') => needSignIn({ agent, session: ACP_KEY });
  const run = async (agent: 'antigravity' | 'grok', fix: () => void) => {
    resetSignIn();
    fs.rmSync(file, { force: true });
    const t = accountManager(agent);
    const stopped: string[] = [];
    // As the real one: the program is gone afterwards.
    t.m.stopAndWait = async (key: string) => void (stopped.push(key), t.m.lives.delete(key));
    t.m.noteInSession = proto.noteInSession.bind(t.m);
    // The constructor's own wiring.
    const offs = [
      onSignedIn((a, account, keys, byPerson) => void proto.continueAfterSignIn.call(t.m, a, account, keys, 'signin', byPerson)),
      onVerified((a, account, keys, byPerson) => void proto.continueAfterSignIn.call(t.m, a, account, keys, 'verified', byPerson)),
    ];
    try {
      fix();
      await sleep(30);
    } finally {
      for (const off of offs) off();
    }
    assert.deepEqual(stopped, [ACP_KEY], 'the next message starts it afresh');
    return { sent: t.delivered, notes: notes() };
  };
  const waits = { sent: [], notes: [['note', 'Antigravity CLI works again. Send a message to continue.']] };
  const goes = (text: string, person = true) => ({ sent: [[ACP_KEY, text, { person }]], notes: [] });
  const VERIFIED = 'Account verified. Continue where you left off.';
  const SIGNED_IN = 'Signed in again. Continue where you left off.';

  // Check again on the prompt; a reading from anywhere else.
  assert.deepEqual(await run('antigravity', () => (verify(), markVerified('antigravity', undefined, { byPerson: true }))), goes(VERIFIED));
  assert.deepEqual(await run('antigravity', () => (verify(), markVerified('antigravity', undefined))), waits);
  // A sign-in you finished; one Hydor only noticed.
  assert.deepEqual(await run('antigravity', () => (signOut('antigravity'), markSignedIn('antigravity', undefined, { byPerson: true }))), goes(SIGNED_IN));
  assert.deepEqual(await run('antigravity', () => (signOut('antigravity'), markSignedIn('antigravity', undefined))), waits);
  assert.deepEqual(await run('antigravity', () => (signOut('antigravity'), noteSignIn('antigravity', undefined, false), noteSignIn('antigravity', undefined, true))), waits);
  // Grok Build continues either way.
  assert.deepEqual(await run('grok', () => (signOut('grok'), noteSignIn('grok', undefined, false), noteSignIn('grok', undefined, true))), goes(SIGNED_IN, false));
  assert.deepEqual(await run('grok', () => (signOut('grok'), markSignedIn('grok', undefined, { byPerson: true }))), goes(SIGNED_IN));
  fs.rmSync(file, { force: true });
  resetSignIn();
});

test('Google’s account check turning a turn away asks you to verify, with the link of one reading', async () => {
  resetSignIn();
  const link = 'https://accounts.google.com/signin/continue?x=1';
  const t = accountManager('antigravity');
  const reads = reading({ verifyUrl: link });
  await t.askToVerify();
  assert.deepEqual(
    signInNeeds().map((n) => [n.agent, n.verify, n.sessions]),
    [['antigravity', link, [ACP_KEY]]],
  );
  // With the prompt up, another turn turned away reads nothing more.
  await t.askToVerify();
  assert.equal(reads(), 1);
  resetSignIn();
  // A reading with no link gives Google's own page about it.
  reading({});
  await t.askToVerify();
  assert.equal(signInNeeds()[0].verify, 'https://support.google.com/accounts?p=al_alert');
  resetSignIn();
  // Signed out altogether: the sign-in is asked for.
  reading({ ok: false, signedOut: true });
  await t.askToVerify();
  assert.deepEqual([signInNeeds()[0].verify, signInNeeds()[0].sessions], [undefined, [ACP_KEY]]);
  resetSignIn();
  // Stopped or sent on while it was read: nothing is asked.
  reading({ verifyUrl: link }, () => t.m.userStopped.add(ACP_KEY));
  await t.askToVerify();
  assert.deepEqual(signInNeeds(), []);
  t.m.userStopped.clear();
  reading({ verifyUrl: link }, () => t.m.verifyHits.delete(ACP_KEY));
  await t.askToVerify();
  assert.deepEqual(signInNeeds(), []);
});

// ---- a refused Claude subscription: passed over, and a refused session always continues ------------------------------------
// Claude Code turned the account's subscription away (its usage reads as room: no windows, no limit). The account is kept in the
// database (claude_refused) and passed over wherever an account is picked; a session with no other account to go to waits for one.

/** The reading of an account whose subscription is refused: ok, no windows, no limit (read after `at`, so it counts as the first one). */
const refusedReading = (fetchedAt = Date.now()) => ({ agent: 'claude', ok: true, fetchedAt, windows: [] as unknown[], limited: null });
const refusedAgo = (ms = 1000) => Date.now() - ms;

/** A session whose subscription was just refused, with no account to move to; `onLimited` and the credit and limit time are stood in for. */
function refusedWithNowhere(opts: { lifts?: number | null | undefined; credit?: boolean } = {}) {
  const t = manager({ free: null });
  const scheduled: [string, number][] = [];
  t.m.limitLiftsAt = () => opts.lifts;
  t.m.creditKey = async () => (opts.credit ? 'sk-test' : null);
  t.m.onLimited = (key: string, at: number) => scheduled.push([key, at]);
  t.m.resumeLookup = (key: string) => scheduled.find((s) => s[0] === key)?.[1];
  return { ...t, scheduled };
}

/** Nothing moved, nothing sent, nobody told: the session only waits. */
function onlyWaits(t: ReturnType<typeof refusedWithNowhere>) {
  assert.deepEqual(t.calls.carryOver, []);
  assert.deepEqual(t.calls.sent, []);
  assert.deepEqual(t.calls.delivered, []);
  assert.deepEqual(t.calls.toasts, []);
  assert.equal(t.adapter.limitStopped, true, 'it counts as stopped by its account');
}

signedOutTest('a refused subscription with no other account waits for the first limit that lifts, a minute after it, and says when', async () => {
  const undo = kvTemp('auto_resume', '1');
  try {
    const T = Date.now() + 3 * HOUR;
    const t = refusedWithNowhere({ lifts: T });
    assert.deepEqual(await subscriptionRefusedTurn(t), { goes: 'resume', at: T + 60_000, subscriptionRefused: true });
    assert.deepEqual(t.scheduled, [[KEY, T + 60_000]], 'scheduled once, at the time it says');
    onlyWaits(t);
    assert.deepEqual(t.calls.usageOf, [['claude', 'a', 0]], 'its usage was read, to learn how it looks while refused');
    assert.equal(subscriptionRefused(db, 'a', null), true, 'the refusal is in the database');
    assert.deepEqual(JSON.parse(kvGet(db, 'claude_refused')!).a.at > 0, true);
    assert.equal(t.m.switching.has(KEY), false);
  } finally {
    undo();
  }
});

signedOutTest('a refused subscription waits at least five seconds when the limit lifted already, or no account is at one', async () => {
  const undo = kvTemp('auto_resume', '1');
  try {
    for (const lifts of [Date.now() - 2 * HOUR, null]) {
      const t = refusedWithNowhere({ lifts });
      const before = Date.now();
      const after = await subscriptionRefusedTurn(t) as { goes: string; at: number; subscriptionRefused: boolean };
      const now = Date.now();
      assert.equal(after.goes, 'resume');
      assert.equal(after.subscriptionRefused, true);
      assert.equal(t.scheduled.length, 1, `one resume for ${lifts}`);
      assert.equal(after.at, t.scheduled[0][1]);
      assert.ok(after.at >= before + 5_000 && after.at <= now + 5_000, `${lifts}: about now + 5 s (${after.at - before} ms)`);
      onlyWaits(t);
    }
  } finally {
    undo();
  }
});

signedOutTest('a refused subscription waits a minute after a limit that lifts within the minute', async () => {
  const undo = kvTemp('auto_resume', '1');
  try {
    const T = Date.now() + 1000;
    const t = refusedWithNowhere({ lifts: T });
    assert.deepEqual(await subscriptionRefusedTurn(t), { goes: 'resume', at: T + 60_000, subscriptionRefused: true });
    assert.deepEqual(t.scheduled, [[KEY, T + 60_000]]);
  } finally {
    undo();
  }
});

signedOutTest('a refused subscription looks again in an hour when no account says when it has room', async () => {
  const undo = kvTemp('auto_resume', '1');
  try {
    assert.equal(REFUSED_LOOK_MS, 60 * 60_000);
    const t = refusedWithNowhere({ lifts: undefined });
    const before = Date.now();
    const after = await subscriptionRefusedTurn(t) as { goes: string; at: number; subscriptionRefused: boolean };
    const now = Date.now();
    assert.equal(after.goes, 'resume');
    assert.equal(after.subscriptionRefused, true);
    assert.ok(after.at >= before + REFUSED_LOOK_MS && after.at <= now + REFUSED_LOOK_MS, `about now + 60 min (${after.at - before} ms)`);
    assert.deepEqual(t.scheduled, [[KEY, after.at]]);
    onlyWaits(t);
  } finally {
    undo();
  }
});

signedOutTest('a refused subscription says nothing carries on when no resume could be scheduled', async () => {
  const undo = kvTemp('auto_resume', '1');
  try {
    const t = refusedWithNowhere({ lifts: undefined });
    t.m.resumeLookup = () => undefined;
    assert.equal(await subscriptionRefusedTurn(t), null);
    assert.equal(t.scheduled.length, 1);
  } finally {
    undo();
  }
});

signedOutTest('a refused subscription with API credit to use goes on with it in five seconds, also with Resume after usage limits off', async () => {
  for (const resume of ['1', '0', undefined]) {
    const undo = kvTemp('auto_resume', resume);
    try {
      const t = refusedWithNowhere({ lifts: Date.now() + 5 * HOUR, credit: true });
      const before = Date.now();
      assert.deepEqual(await subscriptionRefusedTurn(t), { goes: 'credit', subscriptionRefused: true });
      assert.equal(t.scheduled.length, 1, `auto_resume ${resume}`);
      assert.ok(t.scheduled[0][1] >= before + 5_000 && t.scheduled[0][1] <= Date.now() + 5_000, 'about now + 5 s, not the limit\'s time');
      onlyWaits(t);
    } finally {
      undo();
    }
  }
});

signedOutTest('a refused subscription with no credit and Resume after usage limits off schedules nothing', async () => {
  for (const resume of ['0', undefined]) {
    const undo = kvTemp('auto_resume', resume);
    try {
      const t = refusedWithNowhere({ lifts: Date.now() + HOUR });
      assert.equal(await subscriptionRefusedTurn(t), null);
      assert.deepEqual(t.scheduled, []);
      assert.notEqual(t.adapter.limitStopped, true);
      assert.equal(subscriptionRefused(db, 'a', null), true, 'still refused');
    } finally {
      undo();
    }
  }
});

signedOutTest('a refused subscription waits for nothing when the session stopped while the account check ran', async () => {
  const undo = kvTemp('auto_resume', '1');
  try {
    // 1. Stopped while freeAccount looks.
    let t = refusedWithNowhere({ lifts: Date.now() + HOUR });
    let proceed!: () => void;
    const eligible = new Promise<null>((resolve) => (proceed = () => resolve(null)));
    let checked!: () => void;
    const checking = new Promise<void>((resolve) => (checked = resolve));
    t.m.freeAccount = () => (checked(), eligible);
    let after = subscriptionRefusedTurn(t);
    await checking;
    t.m.userStopped.add(KEY);
    proceed();
    assert.equal(await after, null);
    assert.deepEqual(t.scheduled, [], 'onLimited was never called');
    assert.notEqual(t.adapter.limitStopped, true);
    // 2. Stopped while the API credit is looked for.
    t = refusedWithNowhere({ lifts: Date.now() + HOUR });
    let release!: (k: string) => void;
    const key = new Promise<string>((resolve) => (release = resolve));
    let asked!: () => void;
    const asking = new Promise<void>((resolve) => (asked = resolve));
    t.m.creditKey = () => (asked(), key);
    after = subscriptionRefusedTurn(t);
    await asking;
    t.m.userStopped.add(KEY);
    release('sk-test');
    assert.equal(await after, null);
    assert.deepEqual(t.scheduled, []);
    assert.notEqual(t.adapter.limitStopped, true);
    // 3. A session that runs elsewhere (outside the app).
    t = refusedWithNowhere({ lifts: Date.now() + HOUR });
    t.m.external = { get: () => ({}) };
    assert.equal(await subscriptionRefusedTurn(t), null);
    assert.deepEqual(t.scheduled, []);
    // 4. No way to schedule (the scheduler is not there).
    t = refusedWithNowhere({ lifts: Date.now() + HOUR });
    t.m.onLimited = undefined;
    assert.equal(await subscriptionRefusedTurn(t), null);
    assert.notEqual(t.adapter.limitStopped, true);
  } finally {
    undo();
  }
});

signedOutTest('freeAccount passes over a refused account that reads as room, an hour after the refusal too, and picks it again once it shows a window', async () => {
  const a = addAccount(db, 'claude', 'Refused');
  const b = addAccount(db, 'claude', 'Other');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(70)], [a.id, planReading(5)], [b.id, planReading(40)]]);
    const t = freeManager(reads);
    assert.equal((await t.free(null))?.id, a.id, 'not refused: the least used');
    // Refused a minute ago, and its reading (the first after) shows room.
    noteRefused(db, a.id, refusedAgo());
    assert.equal((await t.free(null))?.id, b.id, 'refused: passed over though it is the least used');
    // The old rule forgot it after 15 minutes: an hour on it is still refused.
    noteRefused(db, a.id, refusedAgo(HOUR));
    assert.equal((await t.free(null))?.id, b.id, 'an hour after the refusal');
    assert.equal((await t.free(undefined))?.id, b.id);
    // Its usage, read while refused, had no windows: it is back once a later reading shows one.
    noteRefused(db, a.id, refusedAgo());
    reads.set(a.id, refusedReading());
    assert.equal((await t.free(null))?.id, b.id, 'no windows while refused');
    assert.equal(subscriptionRefused(db, a.id, null), true);
    reads.set(a.id, { ...planReading(5), fetchedAt: Date.now() + 1 });
    assert.equal((await t.free(null))?.id, a.id, 'a window after: the plan is back');
    assert.equal(JSON.parse(kvGet(db, 'claude_refused') ?? '{}')[a.id], undefined, 'its record is gone');
    // A refused account with no windows ever (no usage reading shows any) is tried again after a day.
    // (The others are used up, so it is the only candidate: with no plan limits it ranks after the rest.)
    reads.set(undefined, planReading(100));
    reads.set(b.id, planReading(100));
    reads.set(a.id, refusedReading());
    noteRefused(db, a.id, refusedAgo(23 * HOUR));
    assert.equal(await t.free(null), null, 'still refused at 23 h with no windows');
    noteRefused(db, a.id, refusedAgo(25 * HOUR));
    assert.equal((await t.free(null))?.id, a.id, 'a day on, tried again');
  } finally {
    clearRefused(db, a.id);
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('switchBeforeSend moves a session whose own account was refused before the message, and says so with the message', async () => {
  const a = addAccount(db, 'claude', 'Refused');
  const undo = kvTemp('auto_switch', '1');
  try {
    const t = manager({ free: { id: 'b' }, usage: refusedReading() });
    t.setFrom(a.id);
    t.adapter.tasks.set('t1', agentTask('Research'));
    t.m.lastUsageOf = () => refusedReading();
    t.m.switchBeforeSend = proto.switchBeforeSend.bind(t.m);
    t.m.beforeResume = proto.beforeResume.bind(t.m);
    t.m.leaveSignedOut = async () => assert.fail('a refusal is not a sign-out');
    // Not refused: a reading of room moves nothing.
    await t.m.switchBeforeSend(KEY);
    assert.deepEqual(t.calls.carryOver, [], 'nothing known of a refusal: it goes on');
    // Refused: it moves first.
    noteRefused(db, a.id, refusedAgo());
    await t.m.switchBeforeSend(KEY);
    assert.deepEqual(t.calls.carryOver, [[KEY, a.id, 'b', 'subscription']]);
    assert.equal(
      t.takeMoveNote(KEY, 'carry on'),
      `Claude Code could not use Account ${a.id}'s subscription, so this session now runs on Account b, which has usage left.${subagentsLine(['Research'], 'with it')}`,
    );
    assert.match(subagentsLine(['Research'], 'with it'), /^ Your subagent "Research" stopped with it and can go on now: /);
    assert.equal(t.m.switching.has(KEY), false);
    t.m.arriving.get(KEY)?.done();
  } finally {
    undo();
    clearRefused(db, a.id);
    removeAccount(db, a.id, true);
  }
});

signedOutTest('continueAfterLimit of a session on a refused subscription moves it, or waits when no account can take it', async () => {
  noteRefused(db, 'a', refusedAgo());
  const t = manager({ usage: refusedReading(), free: { id: 'b' } });
  assert.equal(await t.continueAfterLimit(KEY), 'send');
  assert.deepEqual(t.calls.carryOver, [[KEY, 'a', 'b', 'subscription']]);
  assert.match(t.takeMoveNote(KEY, 'carry on'), /^Claude Code could not use Account a's subscription, so this session now runs on Account b, which has usage left\./);
  t.m.arriving.get(KEY)?.done();
  // None can take it, its reading says ok: wait (its message would only be turned away).
  const none = manager({ usage: refusedReading(), free: null });
  assert.equal(await none.continueAfterLimit(KEY), 'wait');
  assert.deepEqual(none.calls.carryOver, []);
  assert.equal(none.takeMoveNote(KEY, 'carry on'), '');
  // Yours goes (beforeResume): it is the person's own message.
  assert.equal(await none.beforeResume(KEY), false);
  // Not refused, with room: it goes as it is.
  clearRefused(db, 'a');
  const fine = manager({ usage: refusedReading(), free: null });
  assert.equal(await fine.continueAfterLimit(KEY), 'send');
});

signedOutTest('limitLiftsAt does not count the room a refused account reads', async () => {
  const a = addAccount(db, 'claude', 'Refused');
  try {
    const T = Date.now() + 4 * HOUR;
    const t = manager();
    t.m.accountOf = () => undefined;
    t.m.familyOf = () => null;
    const reads = new Map<string | undefined, unknown>([[undefined, atLimit(T)], [a.id, usageAt(10)]]);
    t.m.lastUsageOf = (_agent: string, id: string | undefined) => reads.get(id);
    const lifts = () => t.m.limitLiftsAt(KEY) as number | null | undefined;
    assert.equal(lifts(), null, 'where the other account has room, the session can go on now');
    noteRefused(db, a.id, refusedAgo());
    assert.equal(lifts(), T, 'the refused account\'s room is none: the own limit\'s end');
    // The own account refused too, with no limit anywhere: nothing says when.
    reads.set(undefined, refusedReading());
    noteRefused(db, undefined, refusedAgo());
    assert.equal(lifts(), undefined);
    // And the refused one has no windows and others have: it is no room either.
    clearRefused(db, undefined);
    assert.equal(lifts(), null, 'the own account has room');
  } finally {
    clearRefused(db, a.id);
    clearRefused(db, undefined);
    removeAccount(db, a.id, true);
  }
});

signedOutTest('accountToStart never picks a refused account on Automatic, and a picked one gives way to one with room', async () => {
  const a = addAccount(db, 'claude', 'Refused');
  const b = addAccount(db, 'claude', 'Other');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(60)], [a.id, planReading(5)], [b.id, planReading(40)]]);
    const t = startManager(reads);
    assert.equal(await t.start(), a.id, 'not refused: the least used');
    noteRefused(db, a.id, refusedAgo());
    assert.equal(await t.start(), b.id, 'refused: not picked though it is the least used');
    assert.equal(await t.start(a.id), b.id, 'picked, refused: it gives way to the least used with room');
    assert.equal(await t.start(b.id), b.id, 'another picked one is kept');
    // Refused an hour ago: still passed over.
    noteRefused(db, a.id, refusedAgo(HOUR));
    assert.equal(await t.start(a.id), b.id);
    assert.equal(await t.start(), b.id);
    // Its first reading after the refusal had no windows, a later one has: it is picked again.
    noteRefused(db, a.id, refusedAgo());
    reads.set(a.id, refusedReading());
    assert.equal(await t.start(a.id), b.id);
    reads.set(a.id, { ...planReading(5), fetchedAt: Date.now() + 1 });
    assert.equal(await t.start(a.id), a.id, 'the plan is back');
  } finally {
    clearRefused(db, a.id);
    for (const x of [a, b]) removeAccount(db, x.id, true);
  }
});

signedOutTest('accountToStart uses a refused account only when no other is signed in or at a limit', async () => {
  const a = addAccount(db, 'claude', 'Refused');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(100)], [a.id, planReading(5)]]);
    const t = startManager(reads);
    noteRefused(db, a.id, refusedAgo());
    // The own account is at its limit and the other refused: nobody has room; the one whose limit lifts first, else one signed in, not the refused one.
    assert.equal(await t.start(), undefined, 'not the refused one while the other is signed in');
    // With Switch accounts off nothing is picked by use: the first signed in that is not refused.
    const undo = kvTemp('auto_switch', '0');
    try {
      noteRefused(db, undefined, refusedAgo());
      clearRefused(db, a.id);
      assert.equal(await t.start(), a.id, 'the own account is refused: the next signed in');
      noteRefused(db, a.id, refusedAgo());
      assert.equal(await t.start(), undefined, 'all refused: the first one signed in');
    } finally {
      undo();
    }
  } finally {
    clearRefused(db, a.id);
    clearRefused(db, undefined);
    removeAccount(db, a.id, true);
  }
});

signedOutTest('accountsInOrder puts a refused account after those with usage and at a limit, with the signed-out ones', async () => {
  const a = addAccount(db, 'claude', 'Refused');
  const b = addAccount(db, 'claude', 'Personal');
  const c = addAccount(db, 'claude', 'Spare');
  try {
    const reads = new Map<string | undefined, any>([[undefined, planReading(10)], [a.id, planReading(1)], [b.id, planReading(20)], [c.id, planReading(30)]]);
    const m: any = { db, lastUsageOf: (_agent: string, id: string | undefined) => reads.get(id) ?? null };
    m.refusedSubscription = proto.refusedSubscription.bind(m);
    const order = () => proto.accountsInOrder.call(m, 'claude') as (string | undefined)[];
    assert.deepEqual(order(), [undefined, a.id, b.id, c.id]);
    noteRefused(db, a.id, refusedAgo());
    assert.deepEqual(order(), [undefined, b.id, c.id, a.id], 'refused: last, though the least used');
    markSignedOut('claude', b.id);
    assert.deepEqual(order(), [undefined, c.id, a.id, b.id], 'with the signed-out one, in the order added');
    reads.set(c.id, { ...planReading(100), limited: { label: 'Weekly', resetsAt: Date.now() + HOUR } });
    assert.deepEqual(order(), [undefined, c.id, a.id, b.id], 'one at a limit comes before them');
    clearRefused(db, a.id);
    assert.deepEqual(order(), [undefined, a.id, c.id, b.id], 'not refused any more');
    // Only claude accounts are refused ones: another program's account of that id is not.
    noteRefused(db, a.id, refusedAgo());
    assert.deepEqual((proto.accountsInOrder.call({ ...m, lastUsageOf: () => null }, 'codex') as unknown[]).length, 1);
  } finally {
    clearRefused(db, a.id);
    for (const x of [a, b, c]) removeAccount(db, x.id, true);
  }
});

test('liftsAt keeps a full window reset time even when u.limited has resetsAt null', () => {
  const T = Date.now() + 2 * HOUR;
  const u = { ok: true, limited: { label: 'Usage limit', resetsAt: null }, windows: [{ id: 'session', label: '5h', usedPercent: 100, resetsAt: T }] };
  assert.equal((SessionManager as any).liftsAt(u, null), T);
});

test('watchStatus keeps limitHits across waiting -> working and handles busy -> off exit after a limit hit', () => {
  const t = manager();
  recording(t);
  t.watchStatus([summary('waiting')]);
  t.m.limitHits.add(KEY);
  // Transition waiting -> working must NOT swallow limitHits before the turn ends.
  t.watchStatus([summary('working')]);
  assert.equal(t.m.limitHits.has(KEY), true, 'limitHits preserved while turn still runs');
  assert.equal(t.calls.switchAtLimit.length, 0);
  // Process exits right after the limit hit (working -> off): still triggers afterTurn/switchAtLimit.
  t.watchStatus([{ key: KEY, agent: 'claude', cwd: tmp, title: 'A session', account: 'a', live: null }]);
  assert.equal(t.m.limitHits.has(KEY), false);
  assert.equal(t.calls.switchAtLimit.length, 1);
});

test('deliverOrQueue queues subagent news while waiting on a limit or switch instead of cancelling the resume', async () => {
  const t = manager();
  const enqueued: string[] = [];
  t.m.enqueue = (_key: string, text: string) => enqueued.push(text);
  t.m.deliverOrQueue = proto.deliverOrQueue.bind(t.m);
  // Waiting on a scheduled resume: subagent news is queued, not sent.
  t.m.resumeLookup = () => Date.now() + HOUR;
  await t.m.deliverOrQueue(KEY, '[The Hydor subagent "A" reached a usage limit.]', { news: true });
  assert.deepEqual(enqueued, ['[The Hydor subagent "A" reached a usage limit.]']);
  assert.equal(t.calls.sent.length, 0);
  // The resume itself and a person's own message still send.
  await t.m.deliverOrQueue(KEY, 'Continue where you left off.', { resume: true });
  await t.m.deliverOrQueue(KEY, 'User follow-up', { person: true });
  assert.equal(t.calls.sent.length, 2);
  // Also queued while switching accounts.
  t.m.resumeLookup = undefined;
  t.m.switching.add(KEY);
  await t.m.deliverOrQueue(KEY, 'More news', { news: true });
  assert.equal(enqueued.length, 2);
  assert.equal(t.calls.sent.length, 2);
});

test('dispatchQueued does not send queued messages while waiting on a limit or switch', () => {
  const t = manager();
  let took = 0;
  t.m.held = new Set();
  t.m.gates = new Map();
  t.m.takeNext = () => (took++, null);
  t.m.dispatchQueued = proto.dispatchQueued.bind(t.m);
  t.m.resumeLookup = () => Date.now() + HOUR;
  t.m.dispatchQueued(KEY);
  assert.equal(took, 0, 'does not dispatch while resumeAt is set');
  t.m.resumeLookup = undefined;
  t.m.switching.add(KEY);
  t.m.dispatchQueued(KEY);
  assert.equal(took, 0, 'does not dispatch while switching');
});

test('continueAfterLimit stops an apiCredit process before returning send once the plan has room again', async () => {
  const t = manager({ usage: { ok: true, limited: null, windows: [] } });
  let stopped = 0;
  t.m.lives.set(KEY, { adapter: t.adapter, apiCredit: true });
  t.m.stopAndWait = async () => {
    stopped++;
  };
  assert.equal(await t.continueAfterLimit(KEY), 'send');
  assert.equal(stopped, 1, 'stopped the API-credit process so the resumed turn runs on the plan');
});

test('continueAfterLimit with Switch accounts off still waits when its own account is at its limit', async () => {
  const undo = kvTemp('auto_switch', '0');
  try {
    const t = manager({ usage: okLimited, free: { id: 'b' } });
    assert.equal(await t.continueAfterLimit(KEY), 'wait');
    assert.equal(t.calls.carryOver.length, 0, 'does not switch accounts when auto_switch is off');
  } finally {
    undo();
  }
});

test('refusedHere also reports true when the current account refuses the session model', () => {
  const t = manager();
  t.m.refusedHere = proto.refusedHere.bind(t.m);
  t.m.familyOf = () => 'fable';
  t.m.controlFor = () => ({ lastUsage: { ok: true, windows: [], limited: null }, refuses: (f: string) => f === 'fable' });
  assert.equal(t.m.refusedHere(KEY), true);
});

for (const [name, fn] of tests) {
  try {
    // No refused subscription left over from another test (they are kept in the database).
    kvSet(db, 'claude_refused', '{}');
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}\n`, e);
    process.exitCode = 1;
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${passed}/${tests.length} passed`);
// watchStatus leaves timers (the capabilities hear of the ended turns a moment later): end here.
process.exit(process.exitCode ?? 0);
