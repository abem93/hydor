// Checks for `hydor accounts` against a fake connection (test-kit.ts): list shows each program's own sign-in and the added
// accounts and which one new sessions use; add makes an account and signs it in; sign-in follows the page's flow (a link, then a
// pasted code or address for Claude Code and Codex's browser sign-in, or a one-time code noticed on the event socket for Codex's
// device sign-in; Antigravity CLI's: a link, then the code Google's page shows, pasted back) and cancels it when it is given up; sign-out and remove ask first; use sets what new sessions start with (or automatic: whichever account has the most usage left).
// Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/tui/areas/accounts-test.ts && DATA_DIR=/tmp/hydor-test-accounts node dist/dev/accounts-test.js
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import type { Conn, Events } from '../client.ts';
import { atWidths, fakeConn, run } from './test-kit.ts';
import { UsageError } from './kit.ts';
import { wait } from './accounts.ts';

const DATA = process.env.DATA_DIR ?? '';
if (!DATA.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
process.env.CUDA_VISIBLE_DEVICES = '';
wait.ms = 5;

let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

const accountsAnswer = {
  claude: { agent: 'claude', loggedIn: true, email: 'me@work.example', plan: 'Max', method: 'claudeai' },
  codex: { agent: 'codex', loggedIn: false, error: 'Not signed in' },
  extra: [
    { id: 'acc1', agent: 'claude', name: 'Personal', status: { agent: 'claude', loggedIn: true, email: 'me@home.example' } },
    { id: 'acc2', agent: 'codex', name: 'Personal', status: { agent: 'codex', loggedIn: false } },
  ],
  apiKeys: { own: true, acc1: false, 'codex:own': true, acc2: false },
};
// Claude Code picks Personal; Codex has no pick (Automatic: each new session starts on an account with usage left).
const routes = { 'GET /api/accounts': accountsAnswer, 'GET /api/bootstrap': { start: { runs: { claude: { account: 'acc1' }, codex: { account: '' } } } } };

/** An event socket that the test feeds (`push`) with what the server would send. */
function withEvents(conn: Conn) {
  const ev = new EventEmitter() as EventEmitter & { ready: () => Promise<boolean> };
  ev.ready = async () => true;
  conn.events = () => ev as unknown as Events;
  return { push: (flow: object) => ev.emit('event', { t: 'login', flow }) };
}

test('list shows the sign-ins and which one new sessions start with', async () => {
  const { conn } = fakeConn(routes);
  const t = await run(conn, ['accounts']);
  assert.match(t.out, /·\s+Claude Code\s+its own sign-in\s+Claude Code\s+me@work\.example · Max · claudeai\s+API key saved/);
  assert.match(t.out, /·\s+Codex\s+its own sign-in\s+Codex\s+Not signed in/, 'Automatic: nothing marked');
  assert.match(t.out, /●\s+Personal\s+acc1\s+Claude Code\s+me@home\.example/);
  assert.match(t.out, /·\s+Personal\s+acc2\s+Codex\s+not signed in/);
  assert.match(t.out, /● picked for new sessions\. Where none is, each starts on an account with usage left \(hydor accounts use <account> picks one, hydor accounts use automatic lets Hydor pick again\)\./);
  assert.deepEqual((await run(conn, ['accounts', 'list', '--json'])).json, [accountsAnswer]);
});

test('list with nothing picked: no account is marked, each program starts on one with usage left', async () => {
  const { conn } = fakeConn({ ...routes, 'GET /api/bootstrap': { start: { runs: { claude: { account: '' }, codex: { account: '' } } } } });
  const t = await run(conn, ['accounts']);
  assert.doesNotMatch(t.out, /^●  /m, 'no row is marked (the footer’s ● is text)');
  assert.match(t.out, /·\s+Claude Code\s+its own sign-in\s+Claude Code/);
  assert.match(t.out, /·\s+Personal\s+acc1\s+Claude Code/);
});

const usage = {
  claude: { agent: 'claude', ok: true, fetchedAt: 1, account: { email: 'me@work.example', plan: 'Max' }, windows: [{ id: 'five', label: '5-hour', usedPercent: 40, resetsAt: Date.now() + 3_600_000 }, { id: 'week', label: 'Week', usedPercent: 92 }] },
  codex: { agent: 'codex', ok: false, fetchedAt: 1, error: 'Not signed in', windows: [] },
  accounts: { acc1: { agent: 'claude', ok: true, fetchedAt: 1, windows: [{ id: 'five', label: '5-hour', usedPercent: 10 }], limited: { label: 'Week', resetsAt: Date.now() + 86_400_000 * 2 } } },
};

test('show: the program, who is signed in, whether new sessions use it, usage, the API key (never its value), the switches at a limit', async () => {
  const { conn, calls } = fakeConn({ ...routes, 'GET /api/usage': usage, 'GET /api/app-settings': { autoResume: true, autoSwitch: true, apiCredit: false } });
  const t = await run(conn, ['accounts', 'show', 'claude']);
  assert.deepEqual(calls.map((c) => c.path).sort(), ['/api/accounts', '/api/app-settings', '/api/bootstrap', '/api/usage']);
  assert.match(t.out, /^Claude Code$/m);
  assert.match(t.out, /^Program +Claude Code$/m);
  assert.match(t.out, /^Sign-in +the program’s own$/m);
  assert.match(t.out, /^State +signed in$/m);
  assert.match(t.out, /^Who +me@work\.example$/m);
  assert.match(t.out, /^Plan +Max$/m);
  assert.match(t.out, /^Signed in with +claudeai$/m);
  assert.match(t.out, /^New sessions +do not start with it \(hydor accounts use claude\)$/m);
  assert.match(t.out, /^API key +saved \(API credit/m);
  assert.match(t.out, /^At a limit +carries on with another account/m);
  assert.match(t.out, /^API credit +off$/m);
  assert.match(t.out, /^Usage$/m);
  assert.match(t.out, /^ +5-hour +████████░░░░░░░░░░░░ 40% +resets in /m);
  assert.match(t.out, /^ +Week +.* 92%/m);
  assert.doesNotMatch(t.out, /sk-ant/);
  // An added account: its own usage (at a limit), the one new sessions start with, no API key.
  const a = await run(conn, ['accounts', 'show', 'claude:personal']);
  assert.match(a.out, /^Personal · Claude Code$/m);
  assert.match(a.out, /^Sign-in +an account you added$/m);
  assert.match(a.out, /^New sessions +● start with it$/m);
  assert.match(a.out, /^API key +none$/m);
  assert.match(a.out, /At its limit \(Week\), lifts in 2 days/);
  // Codex has an API key; the usage that cannot be read says so. Nothing picked for it: Automatic.
  const c = await run(conn, ['accounts', 'info', 'codex']);
  assert.match(c.out, /^New sessions +start on an account with usage left, this one or another \(hydor accounts use codex picks this one\)$/m);
  assert.match(c.out, /^State +Not signed in$/m);
  assert.match(c.out, /^API key +saved \(API credit/m);
  assert.match(c.out, /^API credit +off$/m);
  assert.match((await run(conn, ['accounts', 'show', 'acc2'])).out, /^API key +none$/m);
  assert.match(c.out, /Not signed in/);
  // By id, by email, picked on a terminal; --json has it all.
  assert.match((await run(conn, ['accounts', 'show', 'acc1'])).out, /^Personal · Claude Code$/m);
  assert.match((await run(conn, ['accounts', 'show', 'me@work.example'])).out, /^Claude Code$/m);
  const picked = await run(conn, ['accounts', 'show'], { interactive: true, pick: 'acc2' });
  assert.deepEqual(picked.picked, ['Which account?']);
  await assert.rejects(run(conn, ['accounts', 'show']), (e) => e instanceof UsageError && /Say which account: hydor accounts show <account>/.test((e as Error).message));
  const j = (await run(conn, ['accounts', 'show', 'claude', '--json'])).json[0] as any;
  assert.equal(j.apiKey, true);
  assert.equal(j.usage.windows.length, 2);
  assert.equal(j.autoSwitch, true);
  assert.equal(j.newSessions, false);
  assert.equal(j.own, true);
});

test('show: the three texts of New sessions: picked here, another one picked, nothing picked', async () => {
  const { conn } = fakeConn({ ...routes });
  assert.match((await run(conn, ['accounts', 'show', 'acc1'])).out, /^New sessions +● start with it$/m);
  assert.match((await run(conn, ['accounts', 'show', 'claude'])).out, /^New sessions +do not start with it \(hydor accounts use claude\)$/m);
  // Codex has its own sign-in picked, so the added Codex account is not the one: do not start with it.
  const other = fakeConn({ ...routes, 'GET /api/bootstrap': { start: { runs: { claude: { account: 'acc1' }, codex: { account: 'own' } } } } }).conn;
  assert.match((await run(other, ['accounts', 'show', 'acc2'])).out, /^New sessions +do not start with it \(hydor accounts use Personal\)$/m);
  assert.match((await run(other, ['accounts', 'show', 'codex'])).out, /^New sessions +● start with it$/m);
  // Nothing picked for the program: each starts on one with usage left, this one or another.
  const none = fakeConn({ ...routes, 'GET /api/bootstrap': { start: { runs: {} } } }).conn;
  assert.match((await run(none, ['accounts', 'show', 'acc2'])).out, /^New sessions +start on an account with usage left, this one or another \(hydor accounts use Personal picks this one\)$/m);
  assert.match((await run(none, ['accounts', 'show', 'codex'])).out, /^New sessions +start on an account with usage left, this one or another \(hydor accounts use codex picks this one\)$/m);
});

test('show: with the usage and the settings out of reach it still says what it knows', async () => {
  const { conn } = fakeConn({ ...routes });
  const t = await run(conn, ['accounts', 'show', 'claude']);
  assert.match(t.out, /^Who +me@work\.example$/m);
  assert.match(t.out, /^No usage to show\.$/m);
  assert.doesNotMatch(t.out, /^At a limit/m);
});

test('add makes the account, and with --no-sign-in stops there', async () => {
  const { conn, calls } = fakeConn({ ...routes, 'POST /api/agent-accounts': (b: any) => ({ id: 'acc3', ...b }) });
  const t = await run(conn, ['accounts', 'add', 'codex', 'Lab', 'box', '--no-sign-in']);
  assert.deepEqual(calls.at(-1), { method: 'POST', path: '/api/agent-accounts', body: { agent: 'codex', name: 'Lab box' } });
  assert.match(t.out, /Added “Lab box” \(acc3\) for Codex\.\nIt is not signed in yet: hydor accounts sign-in acc3/);
  await assert.rejects(run(conn, ['accounts', 'add', 'gemini', 'x']), (e) => e instanceof UsageError && /claude, codex, grok or antigravity/.test((e as Error).message));
  await assert.rejects(run(conn, ['accounts', 'add', 'claude']), (e) => e instanceof UsageError && /Say the name/.test((e as Error).message));
});

test('sign-in for Claude Code: the link, then the code pasted back', async () => {
  const { conn, calls } = fakeConn({
    ...routes,
    'POST /api/accounts/claude/login': { id: 'fl1', agent: 'claude', method: 'claudeai', state: 'starting' },
    'POST /api/accounts/claude/login/fl1': { id: 'fl1', agent: 'claude', method: 'claudeai', state: 'done' },
  });
  const ev = withEvents(conn);
  const p = run(conn, ['accounts', 'sign-in', 'claude', '-y'], { interactive: true, typed: ['CODE-123'] });
  setTimeout(() => ev.push({ id: 'fl1', agent: 'claude', method: 'claudeai', state: 'waiting', url: 'https://claude.example/auth', needsInput: 'code' }), 10);
  const t = await p;
  assert.match(t.out, /1\. Open this link and sign in:\n\s+https:\/\/claude\.example\/auth/);
  assert.deepEqual(t.typed, [{ question: 'Paste the code your browser shows: ', hidden: false }]);
  assert.deepEqual(
    calls.filter((c) => c.method === 'POST').map((c) => [c.path, c.body]),
    [
      ['/api/accounts/claude/login', { method: 'claudeai' }],
      ['/api/accounts/claude/login/fl1', { code: 'CODE-123' }],
    ],
  );
  assert.match(t.out, /Claude Code is signed in\./);
  assert.ok(!calls.some((c) => c.method === 'DELETE'), 'a finished sign-in is not cancelled');
});

test('sign-in for an added Codex account, device code: noticed on the event socket', async () => {
  const { conn, calls } = fakeConn({
    ...routes,
    'POST /api/accounts/codex/login?account=acc2': { id: 'fl2', agent: 'codex', method: 'device', state: 'waiting', url: 'https://openai.example/device', code: 'ABCD-EFGH' },
  });
  const ev = withEvents(conn);
  setTimeout(() => ev.push({ id: 'fl2', agent: 'codex', method: 'device', state: 'done' }), 15);
  const t = await run(conn, ['accounts', 'sign-in', 'codex:personal']);
  assert.match(t.out, /sign in to “Personal”:\n\s+https:\/\/openai\.example\/device/);
  assert.match(t.out, /2\. Enter this code there: ABCD-EFGH/);
  assert.match(t.out, /Personal is signed in\./);
  assert.deepEqual(calls.find((c) => c.method === 'POST')!.body, { method: 'device' });
});

test('Grok Build: listed once the API sends it; its sign-in shows the link and the code, with nothing to paste; use keeps its picks under acp:grok', async () => {
  const grok = { agent: 'grok', loggedIn: true, email: 'me@x.example', detail: 'SuperGrok (me@x.example)' };
  const withGrok = {
    ...accountsAnswer,
    grok,
    extra: [...accountsAnswer.extra, { id: 'acc4', agent: 'grok', name: 'Work', status: { agent: 'grok', loggedIn: false } }],
  };
  const { conn, calls } = fakeConn({
    'GET /api/accounts': withGrok,
    'GET /api/bootstrap': { start: { runs: { 'acp:grok': { account: 'acc4' } } } },
    'POST /api/accounts/grok/login?account=acc4': { id: 'fl4', agent: 'grok', method: 'device', state: 'waiting', url: 'https://accounts.x.ai/oauth2/device?user_code=S6NR-VBPF', code: 'S6NR-VBPF' },
    'PUT /api/start': { ok: true },
  });
  const t = await run(conn, ['accounts']);
  assert.match(t.out, /·\s+Grok Build\s+its own sign-in\s+Grok Build\s+me@x\.example/);
  assert.match(t.out, /●\s+Work\s+acc4\s+Grok Build\s+not signed in/);
  // Without it in the answer, no Grok Build row.
  assert.doesNotMatch((await run(fakeConn(routes).conn, ['accounts'])).out, /Grok Build/);
  assert.match((await run(conn, ['accounts', 'show', 'grok'])).out, /^API key +not used by Grok Build$/m);
  const ev = withEvents(conn);
  setTimeout(() => ev.push({ id: 'fl4', agent: 'grok', method: 'device', state: 'done' }), 15);
  const s = await run(conn, ['accounts', 'sign-in', 'grok:work']);
  assert.match(s.out, /sign in to “Work”:\n\s+https:\/\/accounts\.x\.ai\/oauth2\/device\?user_code=S6NR-VBPF/);
  assert.match(s.out, /2\. Enter this code there: S6NR-VBPF/);
  assert.equal(s.typed.length, 0, 'nothing is asked for');
  await run(conn, ['accounts', 'use', 'grok:work', '-y']);
  assert.deepEqual(calls.filter((c) => c.method === 'PUT').at(-1)!.body, { runs: { 'acp:grok': { account: 'acc4' } } });
});

test('Antigravity CLI: listed once the API sends it, one sign-in only (add is refused), usage of its own, a sign-in with Google’s link and the code pasted back', async () => {
  const withAgy = { ...accountsAnswer, antigravity: { agent: 'antigravity', loggedIn: true, email: 'me@gmail.example', plan: 'Google AI Pro', method: 'Google' } };
  const agyUsage = {
    ...usage,
    antigravity: { agent: 'antigravity', ok: true, fetchedAt: 1, windows: [], account: { email: 'me@gmail.example', plan: 'Google AI Pro' }, note: 'Antigravity CLI shows how much of your plan is left with /usage in its own terminal.', limited: { label: 'Weekly limit', resetsAt: Date.now() + 86_400_000 * 2 } },
  };
  const link = 'https://accounts.google.com/o/oauth2/auth?client_id=x&state=y';
  const { conn, calls } = fakeConn({
    'GET /api/accounts': withAgy,
    'GET /api/bootstrap': { start: { runs: { 'acp:antigravity': { account: '' } } } },
    'GET /api/usage': agyUsage,
    'GET /api/app-settings': { autoResume: true, autoSwitch: true, apiCredit: false },
    'POST /api/accounts/antigravity/login': { id: 'fl5', agent: 'antigravity', method: 'google', state: 'waiting', url: link, needsInput: 'code' },
    'POST /api/accounts/antigravity/login/fl5': { id: 'fl5', agent: 'antigravity', method: 'google', state: 'verifying' },
    'POST /api/accounts/antigravity/logout': { ok: true },
    'PUT /api/start': { ok: true },
  });
  const t = await run(conn, ['accounts']);
  assert.match(t.out, /●\s+Antigravity CLI\s+its own sign-in\s+Antigravity CLI\s+me@gmail\.example · Google AI Pro · Google/);
  // Without it in the answer, no Antigravity CLI row.
  assert.doesNotMatch((await run(fakeConn(routes).conn, ['accounts'])).out, /Antigravity/);
  // Every spelling of the program; no accounts are added for it, and nothing is made before it says so.
  for (const word of ['antigravity', 'Antigravity-CLI', 'agy', 'antigravity cli']) {
    await assert.rejects(
      run(conn, ['accounts', 'add', word, 'Work']),
      (e) => e instanceof UsageError && (e as Error).message === 'Antigravity CLI has its own sign-in only: Google does not support switching between accounts',
      word,
    );
  }
  assert.ok(!calls.some((c) => c.path === '/api/agent-accounts'), 'no account was made');
  // Its own usage, the note, and that it does not move on to another account at a limit.
  const s = await run(conn, ['accounts', 'show', 'antigravity']);
  assert.match(s.out, /^Antigravity CLI$/m);
  assert.match(s.out, /^Who +me@gmail\.example$/m);
  assert.match(s.out, /^Plan +Google AI Pro$/m);
  assert.match(s.out, /^New sessions +● start with it$/m);
  assert.match(s.out, /^At a limit +stays on its own sign-in and continues by itself after the reset$/m);
  assert.match(s.out, /^API key +not used by Antigravity CLI$/m);
  assert.match(s.out, /At its limit \(Weekly limit\), lifts in 2 days/);
  assert.match(s.out, /\/usage in its own terminal/);
  assert.equal(((await run(conn, ['accounts', 'show', 'antigravity', '--json'])).json[0] as any).usage.account.plan, 'Google AI Pro');
  // Signing in: Google's link, then the code (or the address) Google's page shows, pasted back here.
  const ev = withEvents(conn);
  setTimeout(() => ev.push({ id: 'fl5', agent: 'antigravity', method: 'google', state: 'done' }), 15);
  const si = await run(conn, ['accounts', 'sign-in', 'antigravity', '-y'], { interactive: true, typed: ['4/0AbCd-code'] });
  assert.match(si.out, /1\. Open this link and sign in:\n\s+https:\/\/accounts\.google\.com\/o\/oauth2\/auth\?client_id=x&state=y/);
  assert.deepEqual(si.typed, [{ question: 'Paste the code Google’s page shows (or the whole address of the page): ', hidden: false }]);
  assert.deepEqual(
    calls.filter((c) => c.method === 'POST').map((c) => [c.path, c.body]),
    [
      ['/api/accounts/antigravity/login', { method: 'device' }],
      ['/api/accounts/antigravity/login/fl5', { code: '4/0AbCd-code' }],
    ],
  );
  assert.match(si.out, /Antigravity CLI is signed in\./);
  assert.ok(!calls.some((c) => c.method === 'DELETE'), 'a finished sign-in is not cancelled');
  // Its picks are kept under acp:antigravity; signing out is the program's own.
  await run(conn, ['accounts', 'use', 'antigravity', '-y']);
  assert.deepEqual(calls.filter((c) => c.method === 'PUT').at(-1)!.body, { runs: { 'acp:antigravity': { account: 'own' } } });
  assert.equal((await run(conn, ['accounts', 'sign-out', 'antigravity', '-y'])).out, 'Signed out of Antigravity CLI.\n');
  await assert.rejects(run(conn, ['accounts', 'remove', 'antigravity', '-y']), (e) => e instanceof UsageError && /own sign-in cannot be removed/.test((e as Error).message));
});

test('Grok Build and Antigravity CLI are listed before they are linked: not linked yet, signing in works, and installs a missing agy first', async () => {
  const notLinked = (agent: string, more: object = {}) => ({ agent, loggedIn: false, notSetUp: true, ...more });
  const install = { command: 'curl -fsSL https://antigravity.google/cli/install.sh | bash', url: 'https://antigravity.google/docs/getting-started?tab=cli' };
  const four = { ...accountsAnswer, grok: notLinked('grok'), antigravity: notLinked('antigravity') };
  const link = 'https://accounts.x.ai/oauth2/device?user_code=S6NR-VBPF';
  const { conn, calls } = fakeConn({
    'GET /api/accounts': four,
    'GET /api/bootstrap': { start: { runs: {} } },
    'POST /api/accounts/grok/login': { id: 'fl6', agent: 'grok', method: 'device', state: 'waiting', url: link, code: 'S6NR-VBPF' },
  });
  const t = await run(conn, ['accounts']);
  assert.match(t.out, /[●·]\s+Grok Build\s+its own sign-in\s+Grok Build\s+not linked yet/);
  assert.match(t.out, /[●·]\s+Antigravity CLI\s+its own sign-in\s+Antigravity CLI\s+not linked yet/);
  assert.ok(!t.out.split('\n').some((l) => /Grok Build|Antigravity CLI/.test(l) && /not signed in/i.test(l)), 'not “not signed in”');
  assert.match((await run(conn, ['accounts', 'show', 'grok'])).out, /^State +not linked yet$/m);
  // Grok Build's sign-in works for it as it does for a linked one (the server sets it up when it ends).
  const ev = withEvents(conn);
  setTimeout(() => ev.push({ id: 'fl6', agent: 'grok', method: 'device', state: 'done' }), 15);
  const si = await run(conn, ['accounts', 'sign-in', 'grok']);
  assert.match(si.out, /Open this link and sign in:\n\s+https:\/\/accounts\.x\.ai\/oauth2\/device/);
  assert.match(si.out, /Grok Build is signed in\./);
  assert.deepEqual(calls.filter((c) => c.method === 'POST').map((c) => c.path), ['/api/accounts/grok/login']);
  // `add` takes grok as it always did; Antigravity CLI never gets accounts of its own.
  assert.ok(!calls.some((c) => c.path === '/api/agent-accounts'));
  // Antigravity CLI is not installed: the sign-in installs it first and says so, then goes on as any other. The same for one
  // that is set up but whose program went missing.
  const google = 'https://accounts.google.com/o/oauth2/auth?client_id=x&state=y';
  for (const status of [notLinked('antigravity', { install }), { agent: 'antigravity', loggedIn: false, error: 'Antigravity CLI is not installed', install }]) {
    const missing = fakeConn({
      'GET /api/accounts': { ...four, antigravity: status },
      'GET /api/bootstrap': { start: { runs: {} } },
      'POST /api/accounts/antigravity/login': { id: 'fl7', agent: 'antigravity', method: 'google', state: 'starting', installing: true },
      'POST /api/accounts/antigravity/login/fl7': { id: 'fl7', agent: 'antigravity', method: 'google', state: 'verifying' },
    });
    const evs = withEvents(missing.conn);
    setTimeout(() => evs.push({ id: 'fl7', agent: 'antigravity', method: 'google', state: 'waiting', url: google, needsInput: 'code' }), 15);
    setTimeout(() => evs.push({ id: 'fl7', agent: 'antigravity', method: 'google', state: 'done' }), 60);
    const done = await run(missing.conn, ['accounts', 'sign-in', 'antigravity'], { interactive: true, typed: ['4/0AbCd-code'] });
    assert.match(done.out, /^Installing Antigravity CLI first, with Google’s installer: this takes a minute or two\.\n[^]*1\. Open this link and sign in:\n\s+https:\/\/accounts\.google\.com\/o\/oauth2\/auth/);
    assert.doesNotMatch(done.out, /Grok Build/);
    assert.match(done.out, /Antigravity CLI is signed in\./);
  }
  // Its installer does not finish: why, and the command to run by hand.
  const failing = fakeConn({
    'GET /api/accounts': { ...four, antigravity: notLinked('antigravity', { install }) },
    'GET /api/bootstrap': { start: { runs: {} } },
    'POST /api/accounts/antigravity/login': { id: 'fl8', agent: 'antigravity', method: 'google', state: 'starting', installing: true },
  });
  const evf = withEvents(failing.conn);
  setTimeout(() => evf.push({ id: 'fl8', agent: 'antigravity', method: 'google', state: 'failed', installing: true, error: 'Google’s installer did not finish: no network' }), 15);
  await assert.rejects(
    run(failing.conn, ['accounts', 'sign-in', 'antigravity']),
    (e) =>
      e instanceof UsageError &&
      (e as Error).message ===
        `Signing in failed: Google’s installer did not finish: no network\nYou can also run the installer yourself, on the computer Hydor runs on, and then sign in again:\n  ${install.command}`,
  );
});

test('sign-in with Codex’s browser method asks for the address; failing or backing out cancels the flow', async () => {
  const mk = (post: object) => {
    const f = fakeConn({
      ...routes,
      'POST /api/accounts/codex/login': { id: 'fl3', agent: 'codex', method: 'browser', state: 'waiting', url: 'https://openai.example/b', needsInput: 'url' },
      'POST /api/accounts/codex/login/fl3': post,
      'DELETE /api/accounts/codex/login/fl3': { ok: true },
    });
    withEvents(f.conn);
    return f;
  };
  const ok = mk({ id: 'fl3', agent: 'codex', method: 'browser', state: 'done' });
  const t = await run(ok.conn, ['accounts', 'sign-in', 'codex', '--method', 'browser'], { interactive: true, typed: ['http://localhost:1455/cb?code=x'] });
  assert.deepEqual(ok.calls.find((c) => c.path.endsWith('/fl3'))!.body, { url: 'http://localhost:1455/cb?code=x' });
  assert.equal(t.typed[0].question, 'Paste the address your browser ended on (it starts with http://localhost): ');
  const bad = mk({ id: 'fl3', agent: 'codex', method: 'browser', state: 'failed', error: 'That code is wrong' });
  await assert.rejects(
    run(bad.conn, ['accounts', 'sign-in', 'codex'], { interactive: true, typed: ['x'] }),
    (e) => e instanceof UsageError && /Signing in failed: That code is wrong/.test((e as Error).message),
  );
  const back = mk({});
  await assert.rejects(run(back.conn, ['accounts', 'sign-in', 'codex'], { interactive: true, typed: [] }), /./);
  assert.ok(
    back.calls.some((c) => c.method === 'DELETE' && c.path === '/api/accounts/codex/login/fl3'),
    'it is cancelled there',
  );
  const piped = mk({});
  await assert.rejects(run(piped.conn, ['accounts', 'sign-in', 'codex']), (e) => e instanceof UsageError && /no terminal/.test((e as Error).message));
  assert.ok(piped.calls.some((c) => c.method === 'DELETE'));
});

test('sign-out and remove ask first; the program’s own sign-in is not removed', async () => {
  const { conn, calls } = fakeConn({
    ...routes,
    'POST /api/accounts/claude/logout?account=acc1': { ok: true },
    'DELETE /api/agent-accounts/acc1': { ok: true },
    'DELETE /api/agent-accounts/acc1?wipe=1': { ok: true },
    'DELETE /api/agent-accounts/acc2': { ok: true },
  });
  await assert.rejects(run(conn, ['accounts', 'sign-out', 'claude:personal']), (e) => e instanceof UsageError && /add -y/.test((e as Error).message));
  const no = await run(conn, ['accounts', 'sign-out', 'claude:personal'], { interactive: true, confirm: false });
  assert.deepEqual(no.asked, ['Sign out of Claude Code (Personal)?']);
  assert.ok(!calls.some((c) => c.method === 'POST'));
  assert.equal((await run(conn, ['accounts', 'logout', 'claude:personal', '-y'])).out, 'Signed out of Personal.\n');
  assert.equal(calls.filter((c) => c.method === 'POST').length, 1);
  await assert.rejects(run(conn, ['accounts', 'remove', 'claude', '-y']), (e) => e instanceof UsageError && /own sign-in cannot be removed/.test((e as Error).message));
  const r = await run(conn, ['accounts', 'remove', 'claude:personal', '--wipe'], { interactive: true, confirm: true });
  assert.match(r.asked[0], /Its sign-in and its sessions’ history are deleted for good/);
  assert.equal((await run(conn, ['accounts', 'rm', 'codex:personal', '-y'])).out, 'Removed “Personal”.\n');
  assert.deepEqual(calls.at(-1), { method: 'DELETE', path: '/api/agent-accounts/acc2' }, 'acc2 was not the one new sessions used');
  await run(conn, ['accounts', 'rm', 'claude:personal', '-y']);
  assert.deepEqual(
    calls.slice(-2).map((c) => [c.method, c.path]),
    [
      ['DELETE', '/api/agent-accounts/acc1'],
      ['PUT', '/api/start'],
    ],
    'it was the one new sessions used: back to Automatic',
  );
  assert.deepEqual(calls.at(-1)!.body, { runs: { claude: { account: '' } } });
  await assert.rejects(run(conn, ['accounts', 'remove', 'personal', '-y']), (e) => e instanceof UsageError && /fits 2 accounts/.test((e as Error).message));
});

test('use sets the account new sessions start with: the own sign-in is sent as own; automatic (or auto) with a program, or for all listed', async () => {
  const { conn, calls } = fakeConn({ ...routes, 'PUT /api/start': { ok: true } });
  assert.equal((await run(conn, ['accounts', 'use', 'claude'])).out, 'New Claude Code sessions start with its own sign-in.\n');
  assert.deepEqual(calls.at(-1), { method: 'PUT', path: '/api/start', body: { runs: { claude: { account: 'own' } } } });
  assert.equal((await run(conn, ['accounts', 'use', 'automatic'])).out, 'New sessions start on whichever account has the most usage left.\n');
  assert.deepEqual(calls.at(-1)!.body, { runs: { claude: { account: '' }, codex: { account: '' } } });
  assert.equal((await run(conn, ['accounts', 'use', 'auto', 'codex'])).out, 'New Codex sessions start on whichever account has the most usage left.\n');
  assert.deepEqual(calls.at(-1)!.body, { runs: { codex: { account: '' } } });
  assert.equal((await run(conn, ['accounts', 'use', 'automatic', 'Claude-Code'])).out, 'New Claude Code sessions start on whichever account has the most usage left.\n');
  assert.deepEqual(calls.at(-1)!.body, { runs: { claude: { account: '' } } });
  await assert.rejects(run(conn, ['accounts', 'use', 'claude', 'codex']), (e) => e instanceof UsageError && /Only automatic takes a program after it/.test((e as Error).message));
  await assert.rejects(run(conn, ['accounts', 'use', 'automatic', 'gemini']), (e) => e instanceof UsageError && /claude, codex, grok or antigravity/.test((e as Error).message));
  assert.equal((await run(conn, ['accounts', 'switch', 'claude:personal'])).out, 'New Claude Code sessions start with “Personal”.\n');
  assert.deepEqual(calls.at(-1)?.body, { runs: { claude: { account: 'acc1' } } });
  const out = await run(conn, ['accounts', 'use', 'codex:personal'], { interactive: true, confirm: false });
  assert.deepEqual(out.asked, ['“Personal” is not signed in. Use it anyway?']);
  await assert.rejects(run(conn, ['accounts', 'use']), (e) => e instanceof UsageError && /Say which account/.test((e as Error).message));
  const picked = await run(conn, ['accounts', 'use'], { interactive: true, pick: 'acc1' });
  assert.deepEqual(picked.picked, ['Which account?']);
});

test('list on a narrow terminal: the API key note goes whole, then the id', async () => {
  const w = await atWidths(fakeConn(routes).conn, ['accounts']);
  for (const [n, lines] of Object.entries(w)) assert.ok(lines.slice(0, -1).every((l) => [...l].length <= Number(n) - 1), `${n} columns`);
  assert.match(w[100][1], /API key saved$/);
  assert.match(w[100][0], /^ +ACCOUNT +ID +PROGRAM +STATE$/);
  assert.match(w[60][0], /^ +ACCOUNT +PROGRAM +STATE$/, 'the API key note and the id went whole, not the sign-in cut to a stub');
  assert.match(w[60][1], /me@work\.example · Max · claud…$/);
  assert.match(w[40][0], /^ +ACCOUNT +PROGRAM +STATE$/);
});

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
process.exit(process.exitCode ?? 0);
