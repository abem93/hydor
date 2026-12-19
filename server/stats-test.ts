// Script tests for the activity stats (stats.ts): a week, month or year so far compared with the one before up to the
// same point, an earlier period compared with the whole period before it, the whole window without a period, the
// day's boundary in the viewer's time zone, and the period keys a page may ask for. Build and run with a scratch data folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/stats-test.ts
//   DATA_DIR=/tmp/hydor-test-stats node dist/dev/stats-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDb } from './db.ts';
import { toInfo, type Hosted } from './pullrequests.ts';
import { setPriceOverrides } from './prices.ts';
import { setSessionExtra } from './sessionExtra.ts';
import { RETIRE_SESSION } from './sessionFacts.ts';
import { allSpaces } from './spaces/index.ts';
import { computeStats, periodKey } from './stats.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-stats-test-'));
const db = openDb(path.join(tmp, 'test.db'));
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

// Wednesday 18 Nov 2026, 15:30 UTC.
const NOW = Date.UTC(2026, 10, 18, 15, 30);
const at = (y: number, mo: number, d: number, h: number) => Math.floor(Date.UTC(y, mo - 1, d, h) / 3_600_000);

db.exec('delete from sessions');
db.prepare('insert or replace into sessions (key, agent, id, path, cwd, model, updated_at) values (?, ?, ?, ?, ?, ?, ?)').run('claude:a', 'claude', 'a', '/x/a', '/home/u/p1', 'claude-opus-5-5', NOW);
db.prepare('insert or replace into sessions (key, agent, id, path, cwd, model, updated_at) values (?, ?, ?, ?, ?, ?, ?)').run('codex:b', 'codex', 'b', '/x/b', '/home/u/p2', 'gpt-5.5', NOW);

const row = (key: string, hour: number, prompts: number) => {
  const agent = key.split(':')[0];
  db.prepare('insert into activity (key, root, agent, hour, prompts, tokens_out) values (?, ?, ?, ?, ?, ?)').run(key, key, agent, hour, prompts, prompts * 100);
};

const weekRows = () => {
  row('claude:a', at(2026, 11, 16, 10), 1);
  row('claude:a', at(2026, 11, 18, 15), 2);
  row('codex:b', at(2026, 11, 10, 9), 4);
  row('codex:b', at(2026, 11, 11, 15), 8);
  row('codex:b', at(2026, 11, 11, 16), 16);
  row('codex:b', at(2026, 11, 13, 12), 32);
  row('codex:b', at(2026, 11, 2, 8), 64);
};

test('a week so far, compared with last week up to the same hour', () => {
  db.exec('delete from activity');
  weekRows();
  const s = computeStats(db, { granularity: 'week', tz: 'UTC', period: 'current', now: NOW });
  assert.equal(s.period!.key, '2026-11-16');
  assert.equal(s.period!.current, true);
  assert.equal(s.totals.prompts, 3);
  assert.equal(s.previous.prompts, 12);
  assert.equal(s.window!.prompts, 127);
  assert.equal(s.buckets[s.buckets.length - 1].prompts, 3);
  assert.equal(s.buckets.find((b) => b.key === '2026-11-09')!.prompts, 60);
  assert.deepEqual(s.byModel.map((m) => m.model), ['claude-opus-5-5']);
  assert.deepEqual(s.agents.map((a) => a.id), ['claude']);
  assert.equal(s.totals.sessions, 1);
});

test('an earlier week, compared with the whole week before', () => {
  db.exec('delete from activity');
  weekRows();
  const s = computeStats(db, { granularity: 'week', tz: 'UTC', period: '2026-11-11', now: NOW });
  assert.equal(s.period!.key, '2026-11-09');
  assert.equal(s.period!.current, false);
  assert.equal(s.period!.label, 'Nov 9');
  assert.equal(s.totals.prompts, 60);
  assert.equal(s.previous.prompts, 64);
  assert.deepEqual(s.byModel.map((m) => m.model), ['gpt-5.5']);
  assert.deepEqual(s.agents.map((a) => a.id), ['codex']);
});

test('without a period, the window as before', () => {
  db.exec('delete from activity');
  weekRows();
  const s = computeStats(db, { granularity: 'week', tz: 'UTC', now: NOW });
  assert.equal(s.totals.prompts, 127);
  assert.equal(s.previous.prompts, 0);
  assert.equal(s.period, undefined);
  assert.equal(s.window, undefined);
  assert.deepEqual(s.byModel.map((m) => m.model).sort(), ['claude-opus-5-5', 'gpt-5.5']);
});

test('a month so far, an earlier month, and January after December', () => {
  db.exec('delete from activity');
  row('claude:a', at(2026, 11, 2, 8), 1);
  row('claude:a', at(2026, 11, 18, 15), 2);
  row('claude:a', at(2026, 10, 18, 15), 4);
  row('claude:a', at(2026, 10, 18, 16), 8);
  row('claude:a', at(2026, 10, 30, 12), 16);
  row('claude:a', at(2026, 9, 5, 10), 32);
  row('claude:a', at(2025, 12, 10, 10), 64);

  const cur = computeStats(db, { granularity: 'month', tz: 'UTC', period: 'current', now: NOW });
  assert.equal(cur.period!.key, '2026-11');
  assert.equal(cur.totals.prompts, 3);
  assert.equal(cur.previous.prompts, 4);
  assert.equal(cur.window!.prompts, 127);

  const oct = computeStats(db, { granularity: 'month', tz: 'UTC', period: '2026-10', now: NOW });
  assert.equal(oct.period!.current, false);
  assert.equal(oct.period!.label, 'Oct 2026');
  assert.equal(oct.totals.prompts, 28);
  assert.equal(oct.previous.prompts, 32);

  const jan = computeStats(db, { granularity: 'month', tz: 'UTC', period: '2026-01', now: NOW });
  assert.equal(jan.totals.prompts, 0);
  assert.equal(jan.previous.prompts, 64);
});

test('a year so far, compared with last year up to the same day and hour', () => {
  db.exec('delete from activity');
  row('claude:a', at(2026, 3, 1, 10), 1);
  row('claude:a', at(2025, 11, 18, 15), 2);
  row('claude:a', at(2025, 12, 1, 10), 4);
  const s = computeStats(db, { granularity: 'year', tz: 'UTC', period: 'current', now: NOW });
  assert.equal(s.period!.key, '2026');
  assert.equal(s.totals.prompts, 1);
  assert.equal(s.previous.prompts, 2);
  assert.equal(s.window!.prompts, 7);
  assert.deepEqual(s.buckets.map((b) => b.key), ['2025', '2026']);
});

test("today follows the viewer's time zone", () => {
  db.exec('delete from activity');
  row('claude:a', at(2026, 11, 18, 15), 1);
  row('claude:a', at(2026, 11, 18, 3), 2);
  row('claude:a', at(2026, 11, 17, 14), 4);
  row('claude:a', at(2026, 11, 17, 16), 8);

  const utc = computeStats(db, { granularity: 'day', tz: 'UTC', period: 'current', now: NOW });
  assert.equal(utc.period!.key, '2026-11-18');
  assert.equal(utc.totals.prompts, 3);
  assert.equal(utc.previous.prompts, 4);

  // New York is UTC-5 on this date: 10:30 on the 18th, so the 18th starts at 05:00 UTC.
  const ny = computeStats(db, { granularity: 'day', tz: 'America/New_York', period: 'current', now: NOW });
  assert.equal(ny.period!.key, '2026-11-18');
  assert.equal(ny.totals.prompts, 1);
  assert.equal(ny.previous.prompts, 4);
});

test('period keys', () => {
  assert.equal(periodKey('day', '2026-11-18'), '2026-11-18');
  assert.equal(periodKey('week', '2026-11-18'), '2026-11-16');
  assert.equal(periodKey('week', '2026-11-22'), '2026-11-16');
  assert.equal(periodKey('week', '2026-11-23'), '2026-11-23');
  assert.equal(periodKey('week', '2026-01-01'), '2025-12-29');
  assert.equal(periodKey('month', '2026-11'), '2026-11');
  assert.equal(periodKey('year', '2026'), '2026');
  assert.equal(periodKey('month', '2026-11-18'), null);
  assert.equal(periodKey('year', '2026-11'), null);
  assert.equal(periodKey('day', '2026-02-30'), null);
  assert.equal(periodKey('month', '2026-13'), null);
  assert.equal(periodKey('day', 'yesterday'), null);
  assert.equal(periodKey('day', '2026-11'), null);
});

test('byProject: a session and its subagent in one project, unknown and no project last, models with costs', () => {
  db.exec('delete from activity; delete from app_sessions; delete from sessions; delete from spaces;');
  allSpaces(db); // creates the spaces table
  db.prepare('insert into spaces (id, data, created_at) values (?, ?, ?)').run('spa', JSON.stringify({ id: 'spa', name: 'Alpha' }), 1);
  db.prepare('insert into spaces (id, data, created_at) values (?, ?, ?)').run('spb', JSON.stringify({ id: 'spb', name: 'Beta' }), 2);
  setPriceOverrides(db, { 'claude-opus-5-5': { input: 10, output: 50, cacheRead: 1 } });
  const session = (key: string, model: string, space?: string) => {
    db.prepare('insert into sessions (key, agent, id, path, cwd, model, updated_at) values (?, ?, ?, ?, ?, ?, ?)').run(key, key.split(':')[0], key, '/x', '/home/u/p', model, NOW);
    db.prepare('insert into app_sessions (key, agent, created_at, updated_at) values (?, ?, 1, 1)').run(key, key.split(':')[0]);
    if (space) setSessionExtra(db, key, { space });
  };
  session('claude:pa', 'claude-opus-5-5', 'spa');
  // A subagent: no record of its own; its lead names the project.
  db.prepare('insert into sessions (key, agent, id, path, cwd, model, updated_at) values (?, ?, ?, ?, ?, ?, ?)').run('claude:pa-sub', 'claude', 'pa-sub', '/x', '/home/u/p', 'claude-opus-5-5', NOW);
  session('codex:pb', 'acme-unpriced-1', 'spb');
  session('claude:gone', 'claude-opus-5-5', 'spgone');
  session('claude:none', 'claude-opus-5-5');
  const act = (key: string, root: string, h: number, prompts: number, tin: number, tcached: number, tout: number) =>
    db.prepare('insert into activity (key, root, agent, hour, prompts, tokens_in, tokens_cached, tokens_out) values (?, ?, ?, ?, ?, ?, ?, ?)').run(key, root, key.split(':')[0], h, prompts, tin, tcached, tout);
  act('claude:pa', 'claude:pa', at(2026, 11, 18, 10), 2, 1_000_000, 0, 100_000); // 10 + 5
  act('claude:pa-sub', 'claude:pa', at(2026, 11, 18, 11), 1, 0, 0, 100_000); // 5
  act('codex:pb', 'codex:pb', at(2026, 11, 18, 12), 3, 500, 0, 1000); // no price
  act('claude:gone', 'claude:gone', at(2026, 11, 17, 9), 4, 2_000_000, 1_000_000, 0); // 20 + 1
  act('claude:none', 'claude:none', at(2026, 11, 17, 10), 5, 0, 0, 200_000); // 10

  const s = computeStats(db, { granularity: 'day', tz: 'UTC', now: NOW });
  assert.deepEqual(s.byProject.map((p) => p.id), ['spa', 'spb', null], 'the null entry is last even when its cost is higher');
  const [a, b, none] = s.byProject;
  assert.equal(a.name, 'Alpha');
  assert.equal(a.sessions, 1, 'a subagent counts its lead as one session');
  assert.equal(a.prompts, 3);
  assert.equal(a.tokensIn, 1_000_000);
  assert.equal(a.tokensOut, 200_000);
  assert.ok(Math.abs(a.cost! - 20) < 1e-9);
  assert.equal(a.models.length, 1);
  assert.equal(a.models[0].model, 'claude-opus-5-5');
  assert.equal(a.models[0].sessions, 1);
  assert.equal(a.models[0].prompts, 3);
  assert.ok(Math.abs(a.models[0].cost! - 20) < 1e-9);
  assert.equal(b.name, 'Beta');
  assert.equal(b.sessions, 1);
  assert.equal(b.cost ?? 0, 0);
  assert.deepEqual(b.models.map((m) => [m.model, m.cost, m.sessions]), [['acme-unpriced-1', null, 1]]);
  assert.equal(none.id, null);
  assert.equal('name' in none, false, 'the sessions in no project have no name');
  assert.equal(none.sessions, 2, 'a session of an unknown project is in no project');
  assert.equal(none.prompts, 9);
  assert.ok(Math.abs(none.cost! - 31) < 1e-9);
  assert.deepEqual(none.models.map((m) => [m.model, m.sessions, m.prompts]), [['claude-opus-5-5', 2, 9]]);
  assert.equal(s.totals.sessions, 4, 'the lead and its subagent are one session');
  assert.equal(s.project, undefined);
});

test('the project filter: one project alone, "none" for the sessions in no project, and it is echoed', () => {
  const q = { granularity: 'day' as const, tz: 'UTC', now: NOW };
  const alpha = computeStats(db, { ...q, project: ' spa ' });
  assert.equal(alpha.project, 'spa');
  assert.equal(alpha.totals.prompts, 3);
  assert.equal(alpha.totals.tokensIn, 1_000_000);
  assert.deepEqual(alpha.byModel.map((m) => [m.model, m.prompts]), [['claude-opus-5-5', 3]]);
  assert.deepEqual(alpha.byProject.map((p) => p.id), ['spa']);
  assert.equal(alpha.totals.sessions, 1);

  const none = computeStats(db, { ...q, project: 'none' });
  assert.equal(none.project, 'none');
  assert.equal(none.totals.prompts, 9);
  assert.deepEqual(none.byModel.map((m) => m.model), ['claude-opus-5-5']);
  assert.deepEqual(none.byProject.map((p) => p.id), [null]);

  const beta = computeStats(db, { ...q, project: 'spb', model: 'acme-unpriced-1' });
  assert.equal(beta.totals.prompts, 3);
  assert.equal(beta.model, 'acme-unpriced-1');
  assert.equal(computeStats(db, { ...q, project: 'spb', model: 'claude-opus-5-5' }).totals.prompts, 0, 'the filters combine');

  assert.equal(computeStats(db, { ...q, project: 'spgone' }).totals.prompts, 0, 'an unknown project has no sessions');
  assert.equal(computeStats(db, { ...q, project: '   ' }).project, undefined, 'blank means every project');
  assert.equal(computeStats(db, { ...q, project: '   ' }).totals.prompts, 15);
  setPriceOverrides(db, {});
});

test('Usage groups the filtered rows by local day, keeping the last 24 real hours, effective prices and projects', () => {
  db.exec('delete from activity');
  setPriceOverrides(db, { 'claude-opus-5-5': { input: 10, cacheRead: 1, output: 50 }, free: { input: 0, output: 0 } });
  db.prepare("insert into sessions (key, agent, id, path, model, updated_at) values ('acp:x', 'acp', 'x', '/x', 'free', ?)").run(NOW);
  db.prepare("insert into app_sessions (key, agent, acp_agent, created_at, updated_at) values ('acp:x', 'acp', 'console', 1, 1)").run();
  const hour = at(2026, 11, 18, 15);
  const add = (key: string, root: string, ago: number) =>
    db.prepare('insert into activity (key, root, agent, hour, prompts, tokens_in, tokens_cached, tokens_out) values (?, ?, ?, ?, 1, 100000, 1000000, 20000)').run(key, root, key.split(':')[0], hour - ago);
  add('claude:pa', 'claude:pa', 0);
  add('claude:pa-sub', 'claude:pa', 0);
  add('codex:pb', 'codex:pb', 23);
  add('claude:none', 'claude:none', 24);
  add('claude:none', 'claude:none', 25);
  add('acp:x', 'acp:x', 12); // 03:00 UTC, still yesterday in New York.
  add('claude:none', 'claude:none', 24 * 8);
  const q = { granularity: 'day' as const, tz: 'America/New_York', count: 7, now: NOW };
  const s = computeStats(db, q);
  const { currentHour, rows } = s.usage!;
  assert.equal(currentHour, hour * 3_600_000);
  assert.equal(rows.length, 4);
  assert.deepEqual(rows.find((r) => r.project === 'spa'), {
    day: '2026-11-18', hour: currentHour, agent: 'claude', model: 'claude-opus-5-5', project: 'spa',
    prompts: 2, tokensIn: 200000, tokensCached: 2000000, tokensOut: 40000, cost: 6,
  });
  const free = rows.find((r) => r.agent === 'acp:console')!;
  assert.equal(free.day, '2026-11-17');
  assert.equal(free.cost, 0);
  const unknown = rows.find((r) => r.project === 'spb')!;
  assert.equal(unknown.hour, currentHour - 23 * 3_600_000);
  assert.equal(unknown.cost, null);
  assert.equal(rows.find((r) => r.hour == null)!.prompts, 2);
  assert.equal(rows.reduce((sum, r) => sum + (r.cost ?? 0), 0), s.totals.cost);
  assert.deepEqual(computeStats(db, { ...q, project: 'spb', agent: 'codex' }).usage!.rows, [unknown]);
  assert.deepEqual(computeStats(db, { ...q, model: 'free' }).usage!.rows, [free]);
  assert.equal(computeStats(db, { ...q, period: 'current' }).usage, undefined);
  assert.equal(computeStats(db, { ...q, count: 1 }).usage, undefined);
  assert.equal(computeStats(db, { ...q, count: 31 }).usage, undefined);
  setPriceOverrides(db, {});
});

// ---- agent time, messages typed, pull requests ---------------------------------------------------------------------

test('agent time and typed messages: per period, per agent and project, with the period before; counted from when they are first known', () => {
  db.exec('delete from activity');
  db.prepare('delete from app_sessions').run();
  const put = (key: string, hour: number, o: { prompts?: number; typed?: number; work?: number }) => {
    const agent = key.split(':')[0];
    db.prepare('insert into activity (key, root, agent, hour, prompts, typed, work_ms) values (?, ?, ?, ?, ?, ?, ?)').run(key, key, agent, hour, o.prompts ?? 0, o.typed ?? 0, o.work ?? 0);
  };
  const min = 60_000;
  // Old history: read before agent time was kept (no work_ms).
  put('claude:a', at(2026, 10, 20, 9), { prompts: 5, typed: 0, work: 0 });
  // Last week, Mon-Wed 15:00 (compared), and Thursday (after the same point, not compared).
  put('claude:a', at(2026, 11, 9, 10), { prompts: 2, typed: 2, work: 30 * min });
  put('codex:b', at(2026, 11, 11, 14), { prompts: 1, typed: 1, work: 10 * min });
  put('claude:a', at(2026, 11, 12, 10), { prompts: 9, typed: 9, work: 600 * min });
  // This week: a person's two messages and a scheduled run's one; the scheduled run's time counts, its message does not.
  put('claude:a', at(2026, 11, 16, 10), { prompts: 3, typed: 2, work: 45 * min });
  put('codex:b', at(2026, 11, 17, 8), { prompts: 1, typed: 0, work: 15 * min });
  const s = computeStats(db, { granularity: 'week', tz: 'UTC', period: 'current', now: NOW });
  assert.equal(s.totals.workMs, 60 * min);
  assert.equal(s.totals.typed, 2);
  assert.equal(s.totals.prompts, 4);
  assert.equal(s.previous.workMs, 40 * min, 'last week up to the same point in it');
  assert.equal(s.previous.typed, 3);
  assert.equal(s.buckets[s.buckets.length - 1].workMs, 60 * min);
  assert.equal(s.buckets.find((b) => b.key === '2026-11-09')!.workMs, 640 * min);
  assert.equal(s.buckets.find((b) => b.key === '2026-11-09')!.typed, 12);
  assert.deepEqual(s.agents.map((a) => [a.id, a.workMs]), [['claude', 45 * min], ['codex', 15 * min]]);
  assert.equal(s.byAgent.claude.workMs, 45 * min);
  assert.equal(s.workFrom, at(2026, 11, 9, 10) * 3_600_000, 'from the first hour with agent time');
  assert.equal(computeStats(db, { granularity: 'week', tz: 'UTC', agent: 'codex', period: 'current', now: NOW }).workFrom, at(2026, 11, 11, 14) * 3_600_000, 'for one agent, from its own first');
  assert.equal(computeStats(db, { granularity: 'day', tz: 'UTC', now: NOW }).workFrom, at(2026, 11, 9, 10) * 3_600_000);
  db.exec('delete from activity');
  assert.equal(computeStats(db, { granularity: 'day', tz: 'UTC', now: NOW }).workFrom, undefined, 'no history, no start');
});

test('agent time by project: the project rows carry it, a subagent counts for its lead’s project', () => {
  db.exec('delete from activity');
  db.prepare('delete from app_sessions').run();
  db.prepare("insert into app_sessions (key, agent, created_at, updated_at, extra) values ('claude:a', 'claude', 1, 1, '{\"space\":\"spw\"}')").run();
  db.prepare("insert into app_sessions (key, agent, created_at, updated_at, extra) values ('claude:sub', 'claude', 1, 1, '{\"parent\":\"claude:a\"}')").run();
  db.prepare('insert or replace into spaces (id, data, created_at) values (?, ?, ?)').run('spw', JSON.stringify({ id: 'spw', name: 'Work' }), 3);
  const hour = at(2026, 11, 18, 10);
  db.prepare('insert into activity (key, root, agent, hour, prompts, typed, work_ms) values (?, ?, ?, ?, 1, 1, ?)').run('claude:a', 'claude:a', 'claude', hour, 20 * 60_000);
  db.prepare('insert into activity (key, root, agent, hour, prompts, typed, work_ms) values (?, ?, ?, ?, 1, 0, ?)').run('claude:sub', 'claude:a', 'claude', hour, 40 * 60_000);
  const s = computeStats(db, { granularity: 'day', tz: 'UTC', period: 'current', now: NOW });
  const w = s.byProject.find((p) => p.id === 'spw');
  assert.ok(w, 'the project is listed');
  assert.equal(w!.workMs, 60 * 60_000, 'a lead’s own time and its subagent’s add up');
  assert.equal(w!.typed, 1);
  assert.equal(s.totals.sessions, 1);
  db.prepare('delete from app_sessions').run();
});

test('pull requests: opened, merged and the share of the closed ones that were merged, the median time to merge, the period before; left out when none', () => {
  db.exec('delete from activity');
  db.prepare('delete from app_sessions').run();
  assert.equal(computeStats(db, { granularity: 'week', tz: 'UTC', period: 'current', now: NOW }).pullRequests, undefined, 'no pull requests, no figures');
  const D = (d: number, h = 12) => Date.UTC(2026, 10, d, h);
  const give = (key: string, pr: object, extra = '{}') => db.prepare('insert into app_sessions (key, agent, created_at, updated_at, pr, extra) values (?, ?, 1, 1, ?, ?)').run(key, key.split(':')[0], JSON.stringify(pr), extra);
  const info = (n: number, state: string, createdAt: number | undefined, end?: { mergedAt?: number; closedAt?: number }) => ({ provider: 'github', url: `https://github.com/o/r/pull/${n}`, number: n, title: `PR ${n}`, state, repo: 'o/r', createdAt, ...end });
  // This week (from Mon 16 Nov): two opened; one merged after 2 hours, one still open; one from last week merged now (10 hours).
  give('claude:a', info(1, 'merged', D(16, 8), { mergedAt: D(16, 10) }));
  give('claude:b', info(2, 'open', D(17, 9)));
  give('codex:c', info(3, 'merged', D(13, 8), { mergedAt: D(17, 18) }), '{}');
  give('claude:d', info(4, 'closed', D(10, 8), { closedAt: D(16, 9) }));
  // Last week (compared up to Wed 15:30): opened Mon 9 and merged Tue 10 after 24 hours, and PR 4 (opened Tue 10); one opened Thu 12 is after the point.
  give('claude:e', info(5, 'merged', D(9, 8), { mergedAt: D(10, 8) }));
  give('claude:f', info(6, 'open', D(12, 8)));
  // The same pull request linked from two sessions counts once; one the app has no dates for is left out.
  give('claude:g', info(1, 'merged', D(16, 8), { mergedAt: D(16, 10) }));
  give('claude:h', info(7, 'merged', undefined));
  const s = computeStats(db, { granularity: 'week', tz: 'UTC', period: 'current', now: NOW });
  assert.deepEqual(s.pullRequests!.totals, { opened: 2, merged: 2, closed: 1, mergedShare: 2 / 3, medianMergeMs: 54 * 3_600_000 });
  assert.deepEqual(s.pullRequests!.previous, { opened: 2, merged: 1, closed: 0, mergedShare: 1, medianMergeMs: 24 * 3_600_000 });
  const codex = computeStats(db, { granularity: 'week', tz: 'UTC', agent: 'codex', period: 'current', now: NOW });
  assert.deepEqual(codex.pullRequests!.totals, { opened: 0, merged: 1, closed: 0, mergedShare: 1, medianMergeMs: 106 * 3_600_000 }, 'one agent’s own');
  assert.equal(computeStats(db, { granularity: 'week', tz: 'UTC', agent: 'acp', period: 'current', now: NOW }).pullRequests, undefined);
  const none = computeStats(db, { granularity: 'week', tz: 'UTC', period: '2026-10-05', now: NOW });
  assert.deepEqual(none.pullRequests!.totals, { opened: 0, merged: 0, closed: 0, mergedShare: null, medianMergeMs: null }, 'a period with none: zeros, no share');
  db.prepare('delete from app_sessions').run();
});

test('a pull request keeps the dates its host gives: opened, merged, or closed without merging', () => {
  const h = { account: { provider: 'github' }, owner: 'o', repo: 'r' } as unknown as Hosted;
  const raw = { html_url: 'https://github.com/o/r/pull/1', number: 1, title: 'T', state: 'closed', created_at: '2026-11-16T08:00:00Z', closed_at: '2026-11-16T10:00:00Z', updated_at: '2026-11-16T10:00:00Z' };
  const merged = toInfo(h, { ...raw, merged_at: '2026-11-16T10:00:00Z' });
  assert.equal(merged.state, 'merged');
  assert.equal(merged.createdAt, Date.UTC(2026, 10, 16, 8));
  assert.equal(merged.mergedAt, Date.UTC(2026, 10, 16, 10));
  assert.equal(merged.closedAt, undefined, 'a merged one is not also closed');
  const closed = toInfo(h, raw);
  assert.equal(closed.state, 'closed');
  assert.equal(closed.closedAt, Date.UTC(2026, 10, 16, 10));
  assert.equal(closed.mergedAt, undefined);
  const open = toInfo(h, { ...raw, state: 'open', closed_at: null });
  assert.deepEqual([open.createdAt, open.mergedAt, open.closedAt], [Date.UTC(2026, 10, 16, 8), undefined, undefined]);
  assert.equal(toInfo(h, { ...raw, created_at: 'nonsense' }).createdAt, undefined, 'a date that does not parse is left out');
});

test('switched ACP transcripts retain their program in activity and Usage', () => {
  db.exec('delete from activity; delete from session_agent_parts; delete from app_sessions; delete from sessions; delete from retired');
  const session = db.prepare('insert into sessions (key, agent, id, path, model, acp_agent, updated_at) values (?, ?, ?, ?, ?, ?, ?)');
  session.run('acp:native', 'acp', 'native', '/native', 'free', 'antigravity', NOW);
  session.run('acp:missing', 'acp', 'missing', '/missing', 'free', null, NOW);
  session.run('acp:latest', 'acp', 'latest', '/latest', 'free', null, NOW);
  db.exec(`
    insert into app_sessions (key, agent, acp_agent, created_at, updated_at) values ('codex:lead', 'acp', 'console', 1, 1);
    insert into session_agent_parts (key, session_key, position) values
      ('codex:lead', 'codex:lead', 0), ('acp:native', 'codex:lead', 1), ('acp:latest', 'codex:lead', 2);
  `);
  db.prepare("insert into retired (key, model, acp_agent) values ('acp:old', 'free', 'antigravity')").run();
  const add = db.prepare('insert into activity (key, root, agent, hour, prompts, tokens_in, tokens_out) values (?, ?, ?, ?, ?, ?, ?)');
  const hour = at(2026, 11, 18, 10);
  add.run('acp:native', 'acp:native', 'acp', hour, 2, 20, 200);
  add.run('acp:latest', 'acp:latest', 'acp', hour, 1, 10, 100);
  add.run('acp:old', 'acp:old', 'acp', hour, 3, 30, 300);
  add.run('acp:missing', 'acp:missing', 'acp', hour, 7, 70, 700);

  const q = { granularity: 'day' as const, tz: 'UTC', count: 7, now: NOW };
  const s = computeStats(db, q);
  const names = (agents: { id: string; name: string }[]) => agents.map(({ id, name }) => [id, name]).sort((a, b) => a[0].localeCompare(b[0]));
  const expected = [['acp:?', 'Other agents'], ['acp:antigravity', 'Antigravity CLI'], ['acp:console', 'Custom']];
  assert.deepEqual(names(s.agents), expected);
  assert.deepEqual(names(s.windowAgents!), expected);
  const usage = s.usage!.rows.map(({ agent, prompts, tokensIn, tokensOut }) => [agent, prompts, tokensIn, tokensOut]).sort();
  const amounts = [['acp:?', 7, 70, 700], ['acp:antigravity', 5, 50, 500], ['acp:console', 1, 10, 100]] as const;
  assert.deepEqual(usage, amounts);
  for (const [agent, prompts, tokensIn, tokensOut] of amounts) {
    const filtered = computeStats(db, { ...q, agent });
    assert.deepEqual([filtered.totals.prompts, filtered.totals.tokensIn, filtered.totals.tokensOut], [prompts, tokensIn, tokensOut]);
    assert.deepEqual(filtered.usage!.rows.map((r) => r.agent), [agent]);
  }
  const retire = db.prepare(RETIRE_SESSION);
  for (const key of ['acp:native', 'acp:latest', 'acp:missing']) retire.run(key);
  db.exec('delete from sessions; delete from session_agent_parts; delete from app_sessions');
  assert.deepEqual(computeStats(db, q).usage, s.usage, 'cleaning up the conversation preserves each program’s share');
});

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (e) {
    console.error(`FAIL  ${name}\n${(e as Error).stack ?? e}`);
    process.exitCode = 1;
  }
}
console.log(`${passed}/${tests.length} passed`);
fs.rmSync(tmp, { recursive: true, force: true });
