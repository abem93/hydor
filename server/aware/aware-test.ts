// Checks for what an agent knows of the person's other sessions (aware): rank.ts's pure scoring (which sessions are told of,
// their order, the bar, the cap, the "anyPlace" rule, the briefing and the update note), index.ts's where-a-folder-is
// (checkoutOf, placeOf: a checkout, a worktree of one repository, a project, another place), what is not committed
// (uncommitted), the files sessions changed (filesChanged), what each session has heard of (newsFor, forgetHeard) and the
// warning about a file another session changed and has not committed (overlapFor). Git repositories are made in temp
// folders; the database is a temp file. The stub sessions give only summary(key).
// Build and run with a scratch data folder:
//   OUTDIR=/tmp/aware-test-build node scripts/build-server.mjs server/aware/aware-test.ts
//   DATA_DIR=/tmp/hydor-test-aware CUDA_VISIBLE_DEVICES= node /tmp/aware-test-build/aware-test.js
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDb } from '../db.ts';
import type { Deps, RunCtx } from '../features/types.ts';
import { setSessionExtra } from '../sessionExtra.ts';
import { setSessionOwner } from '../users/store.ts';
import { aware, checkoutOf, filesChanged, forgetHeard, newsFor, overlapFor, placeOf, SESSIONS_AT_WORK, uncommitted, wordMatch } from './index.ts';
import { ADVICE, briefing, rank, scoreOf, update, type Facts, type Ranked } from './rank.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const temps: string[] = [];
const tmpDir = (name: string) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `aware-test-${name}-`)));
  temps.push(d);
  return d;
};
const tmp = tmpDir('db');
const db = openDb(path.join(tmp, 'test.db'));
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

const NOW = Date.now();
const DAY = 24 * 3600_000;

/** A candidate's facts, idle and just active, in the same checkout, with nothing in common, unless `over` says. */
const facts = (over: Partial<Facts> = {}): Facts => ({
  key: 'claude:x',
  title: 'A session',
  program: 'Claude Code',
  cwd: '/work/repo',
  status: 'idle',
  updatedAt: NOW,
  place: 'checkout',
  dirty: [],
  overlap: [],
  ...over,
});

/** A Ranked entry for the briefing and the news checks. */
const ranked = (over: Partial<Facts> = {}): Ranked => ({ ...facts(over), score: 5, why: ['same checkout'] });

const git = (cwd: string, ...args: string[]) => execFileSync('git', ['-c', 'init.defaultBranch=main', ...args], { cwd, stdio: 'pipe' }).toString();
const commit = (cwd: string, msg = 'commit') => {
  git(cwd, 'add', '-A');
  git(cwd, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', msg);
};

/** A fresh repository with a committed a.txt and c.txt (so each variant starts clean). */
function repo(name: string): string {
  const d = tmpDir(name);
  git(d, 'init', '-q');
  fs.writeFileSync(path.join(d, 'a.txt'), 'a\n');
  fs.writeFileSync(path.join(d, 'c.txt'), 'c\n');
  commit(d, 'init');
  return d;
}

const insertFile = (key: string, file: string, ts: number) => {
  db.prepare("insert into chunk_text (key, kind, ts, text) values (?, 'file', ?, ?)").run(key, ts, file);
};

// ---- words ---------------------------------------------------------------------------------------------------------------

const sessionsForWords = [
  { key: 'a', title: 'Grayling: resilient model downloads', firstPrompt: 'Make the grayling model download retry on a dropped connection' },
  { key: 'b', title: 'Agent delegation design', firstPrompt: 'How should an agent hand work to another agent across sessions' },
  { key: 'c', title: 'Sidebar search fix', firstPrompt: 'The sidebar search misses sessions renamed today' },
  { key: 'd', title: 'Index refresh slice 1', firstPrompt: 'Build the source ledger for the index refresh' },
];

test('words: a request that says what a session does matches it, and not the others', () => {
  const w = wordMatch(sessionsForWords, 'fix the grayling model download retries');
  assert.ok((w.get('a') ?? 0) >= 0.5, `grayling ${w.get('a')}`);
  assert.ok((w.get('c') ?? 0) < 0.3);
});

test('words: a short request sharing only common words ("agent", "sessions") is not alike', () => {
  const w = wordMatch(sessionsForWords, 'update the memory blog post to mention agent awareness across sessions');
  assert.ok((w.get('b') ?? 0) < 0.5, `delegation ${w.get('b')}`);
});

test('words: a long text that touches every session matches none of them strongly', () => {
  const long = 'I translated the section, checked the sidebar search, the model download, the index refresh, the source ledger, the agent sessions and the grayling build; every heading lines up, the posts parse, and the phrases I was not sure of are listed with the number formats and the Greek jobs. '.repeat(3);
  for (const [k, v] of wordMatch(sessionsForWords, long)) assert.ok(v < 0.5, `${k} ${v}`);
});

// ---- rank ----------------------------------------------------------------------------------------------------------------

test('rank: an overlapping same-checkout session is told; an idle one with nothing but the checkout is not', () => {
  const overlapping = facts({ key: 'claude:clash', title: 'Clash', dirty: ['a.ts'], overlap: ['a.ts'] });
  const idle = facts({ key: 'claude:idle', title: 'Idle', updatedAt: NOW - 2 * DAY });
  const lately = facts({ key: 'claude:lately', title: 'Lately', updatedAt: NOW - 10 * 60_000 });
  assert.deepEqual(rank([idle, lately, overlapping], NOW).map((r) => r.key), ['claude:clash'], 'sharing the checkout alone stays under the bar of 4');
});

test('rank: a session working now in the same checkout is told, even with nothing else in common', () => {
  const busy = facts({ key: 'claude:busy', title: 'Busy', status: 'working' });
  assert.deepEqual(rank([busy], NOW).map((r) => r.key), ['claude:busy']);
});

test('rank: an other-place session with no meaning or words is left out', () => {
  // Working with jobs scores 3.5, above the bar: only the place rule keeps it out.
  const other = facts({ key: 'claude:far', title: 'Far', cwd: '/elsewhere', place: 'other', status: 'working', jobs: '1 job running' });
  assert.ok(scoreOf(other, NOW).score >= 3);
  assert.deepEqual(rank([other], NOW), []);
});

test('rank: an other-place session with meaning 0.7 is kept', () => {
  const alike = facts({ key: 'claude:alike', title: 'Alike', cwd: '/elsewhere', place: 'other', meaning: 0.7 });
  const out = rank([alike], NOW);
  assert.deepEqual(out.map((r) => r.key), ['claude:alike']);
});

test('rank: at most k are returned', () => {
  const list = [1, 2, 3, 4].map((i) => facts({ key: `claude:n${i}`, title: `N${i}`, dirty: ['a.ts'], overlap: ['a.ts'] }));
  assert.equal(rank(list, NOW, { k: 2 }).length, 2);
  assert.equal(rank(list, NOW).length, 4, 'the default k is 5, so all four fit');
});

test('rank: scores below min are left out', () => {
  const clash = facts({ key: 'claude:clash', dirty: ['a.ts'], overlap: ['a.ts'] }); // 8.5
  assert.ok(scoreOf(clash, NOW).score < 9);
  assert.deepEqual(rank([clash], NOW, { min: 9 }), []);
  assert.deepEqual(rank([clash], NOW, { min: 8 }).map((r) => r.key), ['claude:clash']);
});

test('rank: anyPlace keeps an other-place session with a high score', () => {
  // Idle, with an overlapping file, in another project: 4.5 for the clash and 1 for being active now.
  const far = facts({ key: 'claude:far', title: 'Far', cwd: '/elsewhere', place: 'other', dirty: ['x.ts'], overlap: ['x.ts'] });
  assert.deepEqual(rank([far], NOW), [], 'left out without anyPlace');
  assert.deepEqual(rank([far], NOW, { anyPlace: true }).map((r) => r.key), ['claude:far']);
});

// ---- scoreOf -------------------------------------------------------------------------------------------------------------

test('scoreOf: says same checkout and the overlapping file', () => {
  const { why, score } = scoreOf(facts({ dirty: ['a.ts'], overlap: ['a.ts'] }), NOW);
  assert.ok(why.includes('same checkout'), why.join(' | '));
  assert.ok(why.includes('uncommitted changes to files you changed too: a.ts'), why.join(' | '));
  assert.ok(score > 3);
});

test('scoreOf: a working session outscores an idle one with otherwise equal facts', () => {
  const idle = scoreOf(facts({ status: 'idle' }), NOW).score;
  const working = scoreOf(facts({ status: 'working' }), NOW).score;
  assert.ok(working > idle, `working ${working} should be above idle ${idle}`);
});

// ---- briefing and update -------------------------------------------------------------------------------------------------

test('briefing: empty for an empty list', () => {
  assert.equal(briefing([], 0, NOW), '');
  assert.equal(briefing([], 10, NOW), '');
});

test('briefing: says how many of how many, lists each key, and gives the advice', () => {
  const told = [ranked({ key: 'claude:one', title: 'One' }), ranked({ key: 'codex:two', title: 'Two', program: 'Codex' })];
  const text = briefing(told, 10, NOW);
  assert.ok(text.includes('the 2 that bear most on yours, of 10'), text);
  assert.ok(text.includes('claude:one') && text.includes('codex:two'), text);
  assert.ok(text.includes('message_session'), text);
  assert.ok(text.includes(ADVICE));
});

test('update: empty for an empty list', () => {
  assert.equal(update([], NOW), '');
});

// ---- checkoutOf and placeOf ----------------------------------------------------------------------------------------------

test('placeOf: two folders in one checkout are a checkout', () => {
  const r = repo('checkout');
  const s1 = path.join(r, 's1');
  const s2 = path.join(r, 's2');
  fs.mkdirSync(s1);
  fs.mkdirSync(s2);
  assert.equal(checkoutOf(s1), r);
  assert.equal(placeOf({ cwd: s1 }, { cwd: s2 }), 'checkout');
});

test('placeOf: a worktree of the same repository is repo', () => {
  const r = repo('worktree');
  const wt = path.join(tmpDir('wt-parent'), 'wt');
  git(r, 'worktree', 'add', '-q', '-b', 'aware-wt', wt);
  assert.equal(checkoutOf(wt), wt, 'a worktree is its own checkout');
  assert.equal(placeOf({ cwd: r }, { cwd: wt }), 'repo');
  assert.equal(placeOf({ cwd: wt }, { cwd: r }), 'repo');
});

test('placeOf: two unrelated non-git folders with one project id are project, with different ids other', () => {
  const a = tmpDir('plain-a');
  const b = tmpDir('plain-b');
  assert.equal(placeOf({ cwd: a, project: 'p1' }, { cwd: b, project: 'p1' }), 'project');
  assert.equal(placeOf({ cwd: a, project: 'p1' }, { cwd: b, project: 'p2' }), 'other');
});

test('checkoutOf: null for a non-git folder', () => {
  assert.equal(checkoutOf(tmpDir('plain-c')), null);
});

// ---- uncommitted ---------------------------------------------------------------------------------------------------------

test('uncommitted: a modified and a new file, not the unchanged committed one', async () => {
  const r = repo('dirty');
  fs.writeFileSync(path.join(r, 'a.txt'), 'changed\n');
  fs.writeFileSync(path.join(r, 'b.txt'), 'new\n');
  const set = await uncommitted(r);
  assert.ok(set, 'git can say');
  assert.ok(set.has(path.join(r, 'a.txt')), [...set].join(', '));
  assert.ok(set.has(path.join(r, 'b.txt')), [...set].join(', '));
  assert.ok(!set.has(path.join(r, 'c.txt')), [...set].join(', '));
});

// ---- filesChanged --------------------------------------------------------------------------------------------------------

test('filesChanged: newest first per key, without rows before `since`', () => {
  const since = NOW - DAY;
  db.prepare("insert into chunk_text (key, kind, ts, text) values ('k1', 'file', ?, '/x/old')").run(since - 10);
  insertFile('k1', '/x/new1', since + 100);
  insertFile('k1', '/x/new2', since + 200);
  insertFile('k2', '/y/one', since + 50);
  insertFile('k3', '/z/other-key', since + 50);
  const got = filesChanged(db, ['k1', 'k2'], since);
  assert.deepEqual(got.get('k1'), ['/x/new2', '/x/new1']);
  assert.deepEqual(got.get('k2'), ['/y/one']);
  assert.equal(got.has('k3'), false, 'keys not asked for are left out');
});

// ---- newsFor and forgetHeard ---------------------------------------------------------------------------------------------

test('newsFor: each session once, again only with a new clashing file; forgetHeard resets', () => {
  const me = 'claude:news-me';
  const a = ranked({ key: 'claude:news-a', title: 'A', dirty: ['a.ts'], overlap: ['a.ts'] });
  const b = ranked({ key: 'claude:news-b', title: 'B' });
  assert.deepEqual(newsFor(me, [a, b]).map((r) => r.key), ['claude:news-a', 'claude:news-b'], 'all on the first call');
  assert.deepEqual(newsFor(me, [a, b]), [], 'none on the same list again');
  const a2 = { ...a, overlap: ['a.ts', 'b.ts'], dirty: ['a.ts', 'b.ts'] };
  assert.deepEqual(newsFor(me, [a2, b]).map((r) => r.key), ['claude:news-a'], 'a new clashing file brings it back');
  assert.deepEqual(newsFor(me, [a2, b]), [], 'and only once');
  forgetHeard(me);
  assert.deepEqual(newsFor(me, [a, b]).map((r) => r.key), ['claude:news-a', 'claude:news-b'], 'all again after forgetHeard');
});

// ---- overlapFor ----------------------------------------------------------------------------------------------------------

test('overlapFor: warns about a file another session at work changed and has not committed, once', async () => {
  const r = repo('overlap');
  const file = path.join(r, 'a.txt');
  fs.writeFileSync(file, 'changed by other\n');
  const now = Date.now();
  const sessions = new Map<string, Record<string, unknown>>();
  const summary = (key: string) => (sessions.get(key) as never) ?? null;
  sessions.set('claude:me', { key: 'claude:me', agent: 'claude', title: 'Mine', cwd: r, updatedAt: now, stats: {} });
  sessions.set('claude:other', {
    key: 'claude:other',
    agent: 'claude',
    title: 'Other work on it',
    cwd: r,
    updatedAt: now,
    stats: {},
    live: { status: 'working', startedAt: 0, pendingApprovals: 0 },
  });
  const d = { db, sessions: { summary } } as unknown as Parameters<typeof overlapFor>[0];
  insertFile('claude:other', file, now);

  const first = await overlapFor(d, 'claude:me', file);
  assert.ok(first.includes('Other work on it'), first);
  assert.ok(first.includes('claude:other'), first);
  assert.ok(first.includes('a.txt'), first);
  assert.equal(await overlapFor(d, 'claude:me', file), '', 'warned once');
});

test('overlapFor: a committed, clean file gets no warning', async () => {
  const r = repo('clean');
  const file = path.join(r, 'c.txt');
  const now = Date.now();
  const sessions = new Map<string, Record<string, unknown>>();
  sessions.set('claude:me', { key: 'claude:me', agent: 'claude', title: 'Mine', cwd: r, updatedAt: now, stats: {} });
  sessions.set('claude:other', {
    key: 'claude:other',
    agent: 'claude',
    title: 'Other',
    cwd: r,
    updatedAt: now,
    stats: {},
    live: { status: 'working', startedAt: 0, pendingApprovals: 0 },
  });
  const d = { db, sessions: { summary: (key: string) => (sessions.get(key) as never) ?? null } } as unknown as Parameters<typeof overlapFor>[0];
  insertFile('claude:other', file, now);
  assert.equal(await overlapFor(d, 'claude:me', file), '');
});

// ---- awareness integration --------------------------------------------------------------------------------------------

function branchContext(cwd: string, others: { key: string; cwd: string; [field: string]: unknown }[]) {
  const key = 'claude:branch-me';
  forgetHeard(key);
  const sessions = [{ key, cwd }, ...others].map((s) => ({ agent: 'claude', title: 'Clean up diagrams', updatedAt: Date.now(), stats: {}, ...s }));
  const deps = { db, sessions: { summary: (k: string) => sessions.find((s) => s.key === k), list: () => ({ sessions }) } } as unknown as Deps;
  const ctx = { key, cwd, deps } as RunCtx;
  return {
    note: async () => (await aware.aboutMessage!('Add lunar indexing', key, deps)) ?? '',
    branches: async () => String(await SESSIONS_AT_WORK.run({ branches: true }, ctx)),
  };
}

test('a recent clean worktree below the ranking bar is briefed once, and again on a branch change or restart', async () => {
  const cwd = repo('branch');
  const wt = path.join(tmpDir('linked'), 'a checkout');
  git(cwd, 'worktree', 'add', '-q', '-b', 'design/charts', wt);
  const { note, branches } = branchContext(cwd, [{ key: 'codex:linked', cwd: wt, updatedAt: Date.now() - 10 * 60_000 }]);
  for (const text of [await note(), await branches()]) {
    for (const part of ['codex:linked', 'Clean up diagrams', 'design/charts']) assert.ok(text.includes(part), text);
  }
  assert.equal(await note(), '');
  git(wt, 'checkout', '-qb', 'other-figures');
  assert.match(await note(), /other-figures/);
  forgetHeard('claude:branch-me');
  assert.match(await note(), /other-figures/);
  git(wt, 'checkout', '-q', '--detach');
  assert.doesNotMatch(await branches(), /other-figures/);
});

test('shared checkout includes recent sessions and older active ones, respecting privacy and repository boundaries', async () => {
  const cwd = repo('filters');
  setSessionExtra(db, 'acp:hidden', { confidential: true });
  setSessionOwner(db, 'codex:private', 'another-user');
  const { branches } = branchContext(cwd, [
    { key: 'codex:old-working', cwd, updatedAt: NOW - 20 * DAY, live: { status: 'working' } },
    { key: 'codex:same-checkout', cwd },
    { key: 'codex:stale', cwd, updatedAt: NOW - 20 * DAY },
    { key: 'codex:archived', cwd, archived: true },
    { key: 'codex:other-repo', cwd: repo('elsewhere') },
    { key: 'acp:hidden', cwd },
    { key: 'codex:private', cwd },
  ]);
  const result = await branches();
  for (const visible of ['codex:old-working', 'codex:same-checkout', 'main']) assert.ok(result.includes(visible), result);
  for (const hidden of ['codex:stale', 'codex:archived', 'codex:other-repo', 'claude:branch-me', 'acp:hidden', 'codex:private']) assert.ok(!result.includes(hidden), result);
});

test('a session’s earlier branch is distinguished from the current checkout while it still exists', async () => {
  const cwd = repo('branch-reports');
  git(cwd, 'branch', 'earlier');
  const { branches } = branchContext(cwd, [{ key: 'codex:recent', cwd, gitBranch: 'earlier' }]);
  assert.match(await branches(), /checkout branch main.*last reported branch earlier/);
  git(cwd, 'branch', '-d', 'earlier');
  assert.doesNotMatch(await branches(), /earlier/);
});

test('the on-demand branch list reaches beyond the first briefing', async () => {
  const cwd = repo('branch-cap');
  const { note, branches } = branchContext(cwd, Array.from({ length: 15 }, (_, i) => ({ key: 'codex:cap-' + i, cwd, updatedAt: NOW - 60_000 })));
  assert.match(await note(), /branches: true/);
  assert.equal((await branches()).match(/codex:cap-/g)?.length, 15);
});

test('a folder without Git gets no branch briefing', async () => {
  const cwd = tmpDir('no-repo');
  const { note } = branchContext(cwd, [{ key: 'codex:plain', cwd, updatedAt: NOW - 60_000, gitBranch: 'stale-name' }]);
  assert.equal(await note(), '');
});

// ---- run ---------------------------------------------------------------------------------------------------------------

try {
  for (const [name, fn] of tests) {
    try {
      await fn();
      passed++;
    } catch (e) {
      console.error(`✗ ${name}\n`, e);
      process.exitCode = 1;
      break;
    }
  }
  if (!process.exitCode) console.log(`aware: ${passed} passed`);
} finally {
  db.close();
  for (const d of temps) fs.rmSync(d, { recursive: true, force: true });
}
