// Checks for cloud boxes (server/cloud/boxes.ts) with the stand-in provider: a start shows its price first and is refused
// at a price the person did not see, with no key, or with a budget used up; a box goes through its steps, joins as a
// machine, gets the folder (a git repository as a branch of its own, a plain folder as files), signs Claude Code in over
// standard input, and starts the session there; the watcher removes it when its session has been idle for the set time,
// was deleted, or its machine went, and near the end its provider gives it; its changes come back as a branch (or a
// patch); a box that fails to start is removed at once; a removal that fails is tried again; at the app's start boxes it
// was starting and boxes at the provider it no longer knows are removed; its hours count in the budgets; no key is kept in
// its record or sent in a command. Machines and the box's Hydor are stand-ins; commands run with bash in a scratch home.
// Build and run with a scratch data folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/cloud/cloud-test.ts
//   DATA_DIR=/tmp/hydor-test-cloud node dist/dev/cloud-test.js
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { boxCost, perHour, type BoxView, type CloudStartBody } from '../../shared/cloud.ts';
import type { MachineView } from '../../shared/types.ts';
import { setApiKey } from '../accounts.ts';
import { HttpError } from '../auth.ts';
import { addSpendSource, spentSince } from '../budget/period.ts';
import { deleteSecret, readSecret, saveSecret, useMaskDb, vaultTables } from '../connections/vault.ts';
import { kvGet, openDb } from '../db.ts';
import { CloudBoxes, endWords, type BoxMachines } from './boxes.ts';
import { makeBoxes } from './index.ts';
import { FAKE_KEY, FakeProvider } from './providers/fake.ts';
import { keyItems } from './providers/index.ts';
import { oneLine, tokenOf } from './setup.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
if (process.env.CUDA_VISIBLE_DEVICES) process.env.CUDA_VISIBLE_DEVICES = '';

const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-cloud-test-')));
const db = openDb(path.join(tmp, 'test.db'));
vaultTables(db);
useMaskDb(db);
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

// ---- stand-ins ------------------------------------------------------------------------------------------------------

/** The machine link: boxes join, sessions start there and are read; a session can be made idle, working or deleted. */
class StandInMachines implements BoxMachines {
  views: MachineView[] = [];
  calls: { machine: string; method: string; path: string; body?: any }[] = [];
  sessions = new Map<string, { status: string; updatedAt: number; deleted?: boolean; title: string }>();
  failAdd?: string;
  n = 0;
  constructor(private clock: () => number) {}
  list() {
    return this.views;
  }
  async addBox(b: Parameters<BoxMachines['addBox']>[0]) {
    if (this.failAdd) throw new Error(this.failAdd);
    assert.ok(b.token.startsWith('acm_'), 'the box gave an access token');
    const v: MachineView = { id: `box-${++this.n}`, name: b.name, via: b.via, ...(b.url ? { url: b.url } : {}), status: 'connected', box: { id: b.box.id, provider: b.box.provider } } as unknown as MachineView;
    this.views.push(v);
    return v;
  }
  get(id: string) {
    return {
      call: async <T,>(method: string, p: string, _t?: number, body?: unknown): Promise<T> => {
        this.calls.push({ machine: id, method, path: p, body });
        if (!this.views.some((v) => v.id === id)) throw Object.assign(new Error('That machine is not in Settings → Machines'), { status: 404 });
        if (method === 'POST' && p === '/api/sessions') {
          const key = `claude:${id}-s`;
          this.sessions.set(key, { status: 'working', updatedAt: this.clock(), title: String((body as { prompt: string }).prompt) });
          return { key } as T;
        }
        const m = /^\/api\/sessions\/(.+)$/.exec(p);
        if (method === 'GET' && m) {
          const s = this.sessions.get(decodeURIComponent(m[1]));
          if (!s || s.deleted) throw Object.assign(new Error('Session not found'), { status: 404 });
          return { summary: { title: s.title, updatedAt: s.updatedAt }, live: { status: s.status } } as T;
        }
        if (method === 'PUT' && p === '/api/models') return { ok: true } as T;
        throw Object.assign(new Error(`No route ${method} ${p}`), { status: 404 });
      },
    };
  }
  async remove(id: string) {
    this.views = this.views.filter((v) => v.id !== id);
  }
}

let now = Date.UTC(2026, 11, 8, 9, 0, 0);
const clock = () => now;
const notices: { key: string; kind: string; title: string; body: string }[] = [];
const broadcasts: unknown[] = [];
const sessionsStub = Object.assign(new EventEmitter(), {}) as any;
sessionsStub.on('notify', (n: { key: string; kind: string; title: string; body: string }) => notices.push(n));
const models = { openRouterKey: () => 'sk-or-v1-openrouter-secret-for-tests' } as any;

const TOKEN = 'acm_' + 'x'.repeat(40);
function setup(o: { fake?: ConstructorParameters<typeof FakeProvider>[0]; held?: () => string | null; dir?: string } = {}) {
  const dir = o.dir ?? fs.mkdtempSync(path.join(tmp, 'data-'));
  const fake = new FakeProvider({ dir: path.join(dir, 'fake'), address: async () => ({ url: 'http://127.0.0.1:9', token: TOKEN }), ...o.fake });
  const machines = new StandInMachines(clock);
  const boxes = makeBoxes({ db, broadcast: (e) => broadcasts.push(e), sessions: sessionsStub, models }, { machines, providers: [fake], dataDir: dir, now: clock, budgetHeld: o.held });
  return { boxes, fake, machines, dir };
}
/** Clears what one test left (boxes are kept in the shared database). */
function fresh() {
  db.prepare("delete from kv where k in ('cloud.boxes', 'cloud.settings')").run();
}

async function waitFor(what: string, fn: () => boolean, ms = 20_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (fn()) return;
    await new Promise((r) => setTimeout(r, 25));
  }
  assert.fail(`timed out waiting for ${what}`);
}

function repo(): string {
  const d = fs.mkdtempSync(path.join(tmp, 'repo-'));
  const g = (...a: string[]) => execFileSync('git', a, { cwd: d, env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', HOME: tmp } });
  g('init', '-q', '-b', 'main');
  g('config', 'user.name', 'Test Person');
  g('config', 'user.email', 'person@example.com');
  fs.writeFileSync(path.join(d, 'a.txt'), 'one\n');
  g('add', '-A');
  g('commit', '-q', '-m', 'First');
  return d;
}
const gitIn = (d: string, ...a: string[]) => execFileSync('git', a, { cwd: d, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', HOME: tmp } }).trim();

const startBody = (o: Partial<CloudStartBody> & { cwd?: string; agent?: string } = {}): CloudStartBody => ({
  provider: 'fake',
  size: o.size ?? 'small',
  seenUsdPerHour: o.seenUsdPerHour ?? 0.01,
  start: { agent: o.agent ?? 'claude', prompt: 'Fix the failing test', ...(o.cwd ? { cwd: o.cwd } : {}) },
});

async function ready(boxes: CloudBoxes, id: string): Promise<BoxView> {
  await waitFor('the box to be ready', () => ['ready', 'removed'].includes(boxes.get(id)?.state ?? ''));
  const v = boxes.view(boxes.get(id)!);
  assert.equal(v.state, 'ready', `the box is ready (${v.error ?? ''})`);
  return v;
}

saveSecret(db, { name: FAKE_KEY, value: 'fake-cloud-key-value-123', domains: [] });

// ---- prices and words -------------------------------------------------------------------------------------------------

test('a box costs by the second, or by each hour begun', () => {
  assert.equal(boxCost(0.36, 'second', 0, 30 * 60_000), 0.18);
  assert.equal(boxCost(0.36, 'hour', 0, 30 * 60_000), 0.36);
  assert.equal(boxCost(0.36, 'hour', 0, 61 * 60_000), 0.72);
  assert.equal(boxCost(0.36, 'hour', 0, 0), 0.36, 'an hour begun is an hour at Hetzner');
  assert.equal(perHour(0.0083), '$0.0083');
  assert.equal(perHour(0.59), '$0.590');
  assert.equal(perHour(2.5), '$2.50');
});

test('the setup script goes to the box as one line it decodes itself', () => {
  const line = oneLine("echo 'it''s' \"$HOME\"\nexit 3");
  assert.ok(!line.includes('\n'));
  assert.match(line, /^echo [A-Za-z0-9+/=]+ \| base64 -d \| bash -e$/);
  assert.equal(tokenOf(`Made it.\n${TOKEN}\n`), TOKEN);
  assert.throws(() => tokenOf('no token here'));
});

test('each provider’s key card asks for its keys, for no site and no command', () => {
  for (const id of ['hetzner', 'modal', 'e2b'] as const) {
    const items = keyItems(id);
    assert.ok(items.length >= 1);
    for (const it of items) {
      assert.deepEqual(it.domains, [], `${id}: no agent can send it anywhere`);
      assert.ok(!it.commands, `${id}: no command gets it`);
      assert.ok(it.url?.startsWith('https://'), `${id}: where to get it`);
      assert.ok(it.fields.every((f) => f.secret));
    }
  }
  assert.deepEqual(keyItems('modal')[0].fields.map((f) => f.key), ['MODAL_TOKEN_ID', 'MODAL_TOKEN_SECRET']);
});

// ---- starting ---------------------------------------------------------------------------------------------------------

test('the quote says the price, the folder and the sign-in before anything starts', async () => {
  fresh();
  const { boxes, fake } = setup();
  const r = repo();
  fs.writeFileSync(path.join(r, 'b.txt'), 'not committed\n');
  const q = await boxes.quote({ provider: 'fake', size: 'large', cwd: r, agent: 'claude' });
  assert.equal(q.size.id, 'large');
  assert.equal(q.size.usdPerHour, 0.12);
  assert.equal(q.idleMinutes, 30);
  assert.equal(q.folder?.git, true);
  assert.equal(q.folder?.branch, 'main');
  assert.equal(q.folder?.uncommitted, 1, 'what is not committed stays here, and the quote says so');
  assert.ok(q.signIn && 'none' in q.signIn, 'no Claude API key here: it signs in on the box');
  assert.equal(fake.running().length, 0, 'a quote starts nothing');
  assert.ok(!fake.calls.some((c) => c.op === 'create'));
});

test('a start is refused at a price the person did not see, without a key, or with a budget used up', async () => {
  fresh();
  const { boxes, fake } = setup();
  await assert.rejects(boxes.start(startBody({ size: 'large', seenUsdPerHour: 0.01 })), (e: HttpError) => e.status === 409 && /costs \$0\.120/.test(e.message));
  await assert.rejects(boxes.start({ ...startBody(), seenUsdPerHour: undefined as unknown as number }), (e: HttpError) => e.status === 409);
  await assert.rejects(boxes.start(startBody({ size: 'huge' })), (e: HttpError) => e.status === 400);
  await assert.rejects(boxes.start({ ...startBody(), start: { agent: 'claude', prompt: ' ' } }), (e: HttpError) => e.status === 400);
  const held = setup({ held: () => 'The daily budget is used up' });
  await assert.rejects(held.boxes.start(startBody()), (e: HttpError) => e.status === 409 && /budget/.test(e.message));
  const v = readSecret(db, FAKE_KEY)!.value;
  deleteSecret(db, FAKE_KEY);
  try {
    await assert.rejects(boxes.start(startBody()), (e: HttpError) => e.status === 409 && /no Test cloud key/.test(e.message));
    const views = await boxes.providerViews();
    assert.equal(views[0].hasKey, false);
    assert.deepEqual(views[0].sizes, [], 'without a key nothing is offered');
  } finally {
    saveSecret(db, { name: FAKE_KEY, value: v, domains: [] });
  }
  assert.equal(fake.running().length, 0);
  assert.equal(boxes.records().length, 0);
});

test('a repository goes to the box on a branch of its own, and its commits come back as a branch here', async () => {
  fresh();
  const { boxes, fake, machines, dir } = setup({ fake: { createMs: 30, readyMs: 30 } });
  const r = repo();
  const v0 = await boxes.start(startBody({ cwd: r }));
  assert.equal(v0.state, 'starting');
  assert.equal(v0.size.usdPerHour, 0.01);
  const v = await ready(boxes, v0.id);
  assert.ok(v.machine, 'joined as a machine');
  assert.equal(machines.views[0].box?.id, v.id);
  assert.ok(v.session, 'its session started there');
  const startCall = machines.calls.find((c) => c.method === 'POST' && c.path === '/api/sessions')!;
  assert.equal(startCall.body.prompt, 'Fix the failing test');
  const rec = boxes.get(v.id)!;
  assert.equal(startCall.body.cwd, rec.sent!.cwd, 'the session works in the copy');
  const box = fake.running()[0];
  const there = rec.sent!.dir;
  assert.ok(there.startsWith(fake.home(box.id)));
  assert.equal(gitIn(there, 'rev-parse', '--abbrev-ref', 'HEAD'), `hydor-cloud/${v.id}`);
  assert.equal(fs.readFileSync(path.join(there, 'a.txt'), 'utf8'), 'one\n');
  // The agent works on the box: a commit, and a change left uncommitted.
  fs.writeFileSync(path.join(there, 'a.txt'), 'two\n');
  gitIn(there, 'commit', '-qam', 'Second');
  fs.writeFileSync(path.join(there, 'c.txt'), 'new\n');
  // Idle for the set time: its changes come back and it goes.
  machines.sessions.get(v.session!)!.status = 'idle';
  machines.sessions.get(v.session!)!.updatedAt = now;
  now += 29 * 60_000;
  await boxes.tick();
  assert.equal(boxes.get(v.id)!.state, 'ready', 'not yet: 29 minutes');
  now += 2 * 60_000;
  await boxes.tick();
  const done = boxes.view(boxes.get(v.id)!);
  assert.equal(done.state, 'removed');
  assert.equal(done.end, 'idle');
  assert.equal(done.back?.kind, 'branch', done.back?.kind === 'none' ? done.back.why : undefined);
  if (done.back?.kind !== 'branch') return;
  assert.equal(done.back.repo, r);
  assert.equal(done.back.commits, 2, 'its commit and what it left uncommitted');
  assert.equal(gitIn(r, 'show', `${done.back.branch}:a.txt`), 'two');
  assert.equal(gitIn(r, 'show', `${done.back.branch}:c.txt`), 'new');
  assert.equal(gitIn(r, 'rev-parse', '--abbrev-ref', 'HEAD'), 'main', 'the folder here is left as it was');
  assert.equal(fs.readFileSync(path.join(r, 'a.txt'), 'utf8'), 'one\n');
  assert.equal(gitIn(r, 'log', '-1', '--format=%an', done.back.branch), 'Test Person', 'commits made with the person’s own name');
  assert.equal(fake.running().length, 0, 'the box is gone at its provider');
  assert.equal(machines.views.length, 0, 'and from the machines');
  assert.ok(!fs.existsSync(boxes.boxDir(v.id)), 'and its folder here');
  assert.ok(done.costUsd > 0);
  const n = notices.find((x) => x.key === `cloud:${v.id}`)!;
  assert.match(n.body, /idle for 30 minutes/);
  assert.match(n.body, new RegExp(done.back.branch.replace(/[/.]/g, '\\$&')));
  void dir;
});

test('a plain folder comes back as a patch to download', async () => {
  fresh();
  const { boxes } = setup();
  const d = fs.mkdtempSync(path.join(tmp, 'plain-'));
  fs.writeFileSync(path.join(d, 'notes.md'), 'hello\n');
  fs.mkdirSync(path.join(d, 'node_modules'));
  fs.writeFileSync(path.join(d, 'node_modules', 'big.js'), 'x');
  const v = await ready(boxes, (await boxes.start(startBody({ cwd: d }))).id);
  const there = boxes.get(v.id)!.sent!.dir;
  assert.ok(fs.existsSync(path.join(there, 'notes.md')));
  assert.ok(!fs.existsSync(path.join(there, 'node_modules')), 'node_modules is not sent');
  fs.writeFileSync(path.join(there, 'notes.md'), 'hello again\n');
  const back = await boxes.bringBackNow(v.id);
  assert.equal(back.back?.kind, 'patch');
  assert.equal(back.state, 'ready', 'bringing back now leaves it running');
  const patch = fs.readFileSync(boxes.patchFile(v.id), 'utf8');
  assert.match(patch, /\+hello again/);
  await boxes.removeAsked(v.id);
  await waitFor('the box to be removed', () => boxes.get(v.id)?.state === 'removed');
  assert.equal(boxes.get(v.id)!.end, 'asked');
  assert.equal(fs.readFileSync(path.join(d, 'notes.md'), 'utf8'), 'hello\n', 'nothing here changes but the patch');
});

test('Claude Code is signed in over standard input, never in a command, and no key is kept', async () => {
  fresh();
  const key = 'sk-ant-api03-test-key-for-cloud-boxes-0123456789';
  setApiKey(db, undefined, key, 'test');
  try {
    const { boxes, fake } = setup();
    const q = await boxes.quote({ provider: 'fake', size: 'small', agent: 'claude' });
    assert.deepEqual(q.signIn, { key: 'CLAUDE_API_KEY' });
    const v = await ready(boxes, (await boxes.start(startBody())).id);
    const home = fake.home(fake.running()[0].id);
    assert.equal(fs.readFileSync(path.join(home, '.claude', 'hydor-key'), 'utf8'), key);
    assert.equal(fs.statSync(path.join(home, '.claude', 'hydor-key')).mode & 0o077, 0, 'only its user reads it');
    const settings = JSON.parse(fs.readFileSync(path.join(home, '.claude', 'settings.json'), 'utf8'));
    assert.match(settings.apiKeyHelper, /^cat ".*hydor-key"$/);
    assert.ok(!fake.calls.some((c) => c.script?.includes(key)), 'never in a command');
    assert.ok(!(kvGet(db, 'cloud.boxes') ?? '').includes(key), 'never in the record');
    assert.ok(!(kvGet(db, 'cloud.boxes') ?? '').includes('fake-cloud-key-value-123'), 'nor the provider’s key');
    assert.ok(!JSON.stringify(boxes.views()).includes(key));
    assert.ok(!JSON.stringify(broadcasts).includes(key));
    await boxes.removeAsked(v.id, { discard: true });
    await waitFor('the box to be removed', () => boxes.get(v.id)?.state === 'removed');
    assert.equal(boxes.get(v.id)!.back?.kind, 'none', 'discarded: nothing comes back');
  } finally {
    setApiKey(db, undefined, null, 'test');
  }
  // Custom's OpenRouter key goes to the box's Settings → Models, through its API.
  const { boxes, machines } = setup();
  const v = await ready(boxes, (await boxes.start({ ...startBody(), start: { agent: 'acp', acpAgent: 'console', prompt: 'Hello' } })).id);
  assert.ok(machines.calls.some((c) => c.method === 'PUT' && c.path === '/api/models' && c.body.openrouterKey));
  await boxes.end(v.id, 'asked', { discard: true });
});

test('signing in from here can be turned off', async () => {
  fresh();
  setApiKey(db, undefined, 'sk-ant-api03-another-test-key-000000000000', 'test');
  try {
    const { boxes, fake } = setup();
    boxes.setSettings({ signIn: false });
    const q = await boxes.quote({ provider: 'fake', size: 'small', agent: 'claude' });
    assert.ok(q.signIn && 'none' in q.signIn);
    const v = await ready(boxes, (await boxes.start(startBody())).id);
    assert.ok(!fs.existsSync(path.join(fake.home(fake.running()[0].id), '.claude', 'hydor-key')));
    await boxes.end(v.id, 'asked', { discard: true });
  } finally {
    setApiKey(db, undefined, null, 'test');
  }
});

// ---- ending -----------------------------------------------------------------------------------------------------------

test('a deleted session, a machine taken out, or the provider’s end removes the box', async () => {
  fresh();
  const { boxes, machines, fake } = setup();
  const a = await ready(boxes, (await boxes.start(startBody())).id);
  const b = await ready(boxes, (await boxes.start(startBody())).id);
  const c = await ready(boxes, (await boxes.start(startBody())).id);
  machines.sessions.get(a.session!)!.deleted = true;
  await machines.remove(b.machine!);
  // c works on: never idle.
  now += 3 * 3600_000;
  await boxes.tick();
  assert.equal(boxes.get(a.id)!.end, 'deleted');
  assert.equal(boxes.get(b.id)!.end, 'gone');
  assert.equal(boxes.get(c.id)!.state, 'ready', 'a working session keeps its box');
  // Ten minutes before the provider would end it, it ends here, so its changes come back.
  (boxes as unknown as { patch: (id: string, p: object) => void }).patch(c.id, { endsAt: now + 9 * 60_000 });
  await boxes.tick();
  assert.equal(boxes.get(c.id)!.end, 'ended');
  assert.equal(fake.running().length, 0);
  assert.match(endWords(boxes.view(boxes.get(a.id)!)), /its session was deleted/);
});

test('a box that fails to start is removed at once, and says why', async () => {
  fresh();
  const { boxes, fake } = setup({ fake: { failPrepare: 'The install stopped: no space left' } });
  const v = await boxes.start(startBody());
  await waitFor('the failed box to be removed', () => boxes.get(v.id)?.state === 'removed');
  const r = boxes.view(boxes.get(v.id)!);
  assert.equal(r.end, 'failed');
  assert.match(r.error ?? '', /no space left/);
  assert.equal(fake.running().length, 0, 'a box that did not start costs nothing more');
  assert.ok(fake.calls.some((c) => c.op === 'remove'));
  assert.equal(notices.at(-1)!.kind, 'failed');
  // A machine that cannot join: the same.
  const j = setup();
  j.machines.failAdd = 'It did not answer';
  const w = await j.boxes.start(startBody());
  await waitFor('the box to be removed', () => j.boxes.get(w.id)?.state === 'removed');
  assert.equal(j.fake.running().length, 0);
  assert.match(j.boxes.get(w.id)!.error ?? '', /did not answer/);
});

test('a slow start can be called off, and the box goes once the provider has made it', async () => {
  fresh();
  const { boxes, fake } = setup({ fake: { createMs: 300 } });
  const v = await boxes.start(startBody());
  await boxes.removeAsked(v.id);
  assert.equal(boxes.get(v.id)!.cancel, true);
  await waitFor('the called-off box to be removed', () => boxes.get(v.id)?.state === 'removed');
  assert.equal(boxes.get(v.id)!.end, 'asked');
  assert.equal(fake.running().length, 0);
});

test('a removal the provider refuses is tried again until it works', async () => {
  fresh();
  const { boxes, fake } = setup();
  const v = await ready(boxes, (await boxes.start(startBody())).id);
  fake.o.failRemove = 'Service unavailable';
  await boxes.end(v.id, 'asked', { discard: true });
  const r = boxes.get(v.id)!;
  assert.equal(r.state, 'removing');
  assert.equal(r.retry, 1);
  assert.match(r.error ?? '', /Service unavailable/);
  assert.equal(fake.running().length, 1);
  delete fake.o.failRemove;
  await boxes.tick();
  assert.equal(boxes.get(v.id)!.state, 'removed');
  assert.equal(fake.running().length, 0);
});

test('at the app’s start, boxes it was starting and boxes it no longer knows are removed', async () => {
  fresh();
  const dir = fs.mkdtempSync(path.join(tmp, 'data-'));
  const first = setup({ dir });
  const v = await ready(first.boxes, (await first.boxes.start(startBody())).id);
  // As if the app stopped while the box was still starting (copying the folder).
  (first.boxes as unknown as { patch: (id: string, p: object) => void }).patch(v.id, { state: 'starting', step: 'send' });
  // A box at the provider with this Hydor's tag that no record knows (a lost record), and another Hydor's box.
  const owner = first.boxes.specOf(first.boxes.get(v.id)!).owner;
  const list = first.fake.boxes();
  list.push({ id: 'fk-lost', owner, box: 'zzzz', size: 'small', createdAt: now }, { id: 'fk-other', owner: 'another-hydor', box: 'yyyy', size: 'small', createdAt: now });
  fs.writeFileSync(path.join(dir, 'fake', 'boxes.json'), JSON.stringify(list));
  // "Restart": a new manager over the same records and the same provider's boxes.
  const second = setup({ dir });
  await second.boxes.reconcile();
  const left = second.fake.running().map((b) => b.id);
  assert.ok(!left.includes('fk-lost'), 'the unknown box of this Hydor is removed');
  assert.ok(left.includes('fk-other'), 'another Hydor’s box is left alone');
  assert.equal(left.length, 1, 'and the one it was starting');
  assert.equal(second.boxes.get(v.id)!.state, 'removed');
  assert.equal(second.boxes.get(v.id)!.end, 'restart');
  assert.ok(second.boxes.views().some((b) => b.end === 'unknown'), 'the person sees it was removed');
});

test('a box started just after the app started is not taken for a leftover by the clean-up at its start', async () => {
  fresh();
  const { boxes, fake, dir } = setup({ fake: { createMs: 300 } });
  const v = await boxes.start(startBody());
  // The provider already lists the box (tagged with its id) while the start has not yet heard back from it.
  const owner = boxes.specOf(boxes.get(v.id)!).owner;
  fs.mkdirSync(path.join(dir, 'fake'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'fake', 'boxes.json'), JSON.stringify([...fake.boxes(), { id: 'fk-early', owner, box: v.id, size: 'small', createdAt: now }]));
  await boxes.reconcile();
  assert.equal(boxes.get(v.id)!.state, 'starting');
  assert.ok(fake.running().some((b) => b.id === 'fk-early'), 'the box the provider is making is left alone');
  await ready(boxes, v.id);
  assert.equal(boxes.get(v.id)!.state, 'ready');
  await boxes.end(v.id, 'asked', { discard: true });
});

test('a ready box its provider no longer has is marked gone and its machine goes', async () => {
  fresh();
  const { boxes, fake, machines } = setup();
  const v = await ready(boxes, (await boxes.start(startBody())).id);
  const list = fake.boxes();
  list[0].removed = now;
  fs.writeFileSync(path.join(fake.dir, 'boxes.json'), JSON.stringify(list));
  await boxes.reconcile();
  assert.equal(boxes.get(v.id)!.state, 'removed');
  assert.equal(boxes.get(v.id)!.end, 'gone');
  assert.equal(machines.views.length, 0);
});

// ---- budgets and settings ---------------------------------------------------------------------------------------------

test('a box’s hours count in the budgets, from when it was asked for', async () => {
  fresh();
  const { boxes } = setup();
  const start = now;
  const v = await ready(boxes, (await boxes.start(startBody({ size: 'gpu', seenUsdPerHour: 0.59 }))).id);
  now += 2 * 3600_000;
  assert.ok(Math.abs(boxes.spentSince(start) - 1.18) < 0.001, `two hours at $0.59: ${boxes.spentSince(start)}`);
  assert.ok(Math.abs(boxes.spentSince(start + 3600_000) - 0.59) < 0.001, 'only what falls in the period');
  addSpendSource('cloud-test', (s) => boxes.spentSince(s));
  try {
    assert.ok(Math.abs(spentSince(db, start).usd - 1.18) < 0.001, 'the budgets’ total has it');
  } finally {
    addSpendSource('cloud-test', () => 0);
  }
  await boxes.end(v.id, 'asked', { discard: true });
  now += 3600_000;
  assert.ok(Math.abs(boxes.view(boxes.get(v.id)!).costUsd - 1.18) < 0.001, 'a removed box costs no more');
});

test('settings are checked: idle time, a euro in dollars, the location', () => {
  fresh();
  const { boxes } = setup();
  assert.equal(boxes.settings().idleMinutes, 30);
  assert.equal(boxes.setSettings({ idleMinutes: 60 }).idleMinutes, 60);
  assert.throws(() => boxes.setSettings({ idleMinutes: 2 }), (e: HttpError) => e.status === 400);
  assert.throws(() => boxes.setSettings({ eurUsd: 'lots' }), (e: HttpError) => e.status === 400);
  assert.equal(boxes.setSettings({ eurUsd: 1.08 }).eurUsd, 1.08);
  assert.throws(() => boxes.setSettings({ provider: 'nowhere' }), (e: HttpError) => e.status === 400);
  assert.equal(boxes.setSettings({ signIn: false }).signIn, false);
});

test('the start page hears when boxes change', async () => {
  broadcasts.length = 0;
  fresh();
  const { boxes } = setup();
  boxes.setSettings({ idleMinutes: 15 });
  await new Promise((r) => setTimeout(r, 250));
  assert.ok(broadcasts.some((e) => (e as { id?: string }).id === 'cloud'));
});

// ---- run ----------------------------------------------------------------------------------------------------------------

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
  } catch (e) {
    console.error(`✗ ${name}\n`, e);
    process.exitCode = 1;
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${passed}/${tests.length} cloud tests passed`);
