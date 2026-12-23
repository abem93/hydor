import assert from 'node:assert/strict';
import type { StatsUsageRow } from '@shared/types';
import { noPrice, share, usageSeries } from './usageSeries.ts';

const currentHour = Date.UTC(2026, 10, 1, 6); // New York repeats 01:00.
const day = '2026-11-01';
const row: StatsUsageRow = {
  day, hour: currentHour, agent: 'claude', model: 'a', project: null, prompts: 2,
  tokensIn: 500, tokensCached: 200, tokensOut: 100, cost: 0.125,
};
const rows: StatsUsageRow[] = [
  row,
  { ...row, hour: currentHour - 3_600_000, agent: 'codex', model: 'b', project: 'alpha', cost: null },
  { ...row, hour: currentHour - 23 * 3_600_000, day: '2026-10-31', model: 'free', project: 'alpha', cost: 0 },
  { ...row, hour: undefined, day: '2026-10-31' },
  { ...row, hour: undefined, day: '2026-10-25', model: 'older' },
];
const buckets = Array.from({ length: 30 }, (_, i) => {
  const start = Date.UTC(2026, 10, 1 - 29 + i);
  return { start, key: new Date(start).toISOString().slice(0, 10) };
});
const data = { buckets, usage: { currentHour, rows } };
const hourly = usageSeries(data, '24h', 'agent');
assert.equal(hourly.buckets.length, 24);
assert.equal(hourly.buckets[0].total.tokens, 800);
assert.equal(hourly.buckets[1].total.tokens, 0);
assert.equal(hourly.buckets[22].groups.get('codex')!.unpriced, 800);
assert.equal(hourly.buckets[23].total.cost, 0.125);
assert.deepEqual(hourly.window.total, { cost: 0.125, hasRate: true, tokens: 2400, unpriced: 800, input: 1500, cached: 600, output: 300, prompts: 6 });
assert.equal(share(hourly.window.groups.get('codex')!, hourly.window.total, 'cost'), null);
assert.equal(share(hourly.window.groups.get('codex')!, hourly.window.total, 'tokens'), 1 / 3);
const week = usageSeries(data, '7d', 'project');
assert.equal(week.buckets.length, 7);
assert.equal(week.window.groups.get(null)!.tokens, 1600);
assert.equal(week.window.groups.get('alpha')!.unpriced, 800);
assert.equal(week.window.total.cost, 0.25);
assert.equal(week.buckets[6].total.prompts, 4);
assert.equal(week.models.has('older'), false);
const month = usageSeries(data, '30d', 'model');
assert.equal(month.buckets.length, 30);
assert.equal(month.window.total.cost, 0.375);
assert.equal(noPrice(month.window.groups.get('b')!), true);
assert.equal(noPrice(month.window.groups.get('free')!), false);
assert.equal(share(month.window.groups.get('free')!, month.window.total, 'cost'), 0);
assert.equal(share(month.window.groups.get('older')!, month.window.total, 'cost'), 1 / 3);
const blank = usageSeries({ buckets, usage: { currentHour, rows: [] } }, '7d', 'agent');
assert.equal(blank.window.groups.size, 0);
assert.equal(noPrice(blank.window.total), false);
const promptOnly = { ...row, tokensIn: 0, tokensOut: 0, tokensCached: 0, cost: null };
assert.equal(noPrice(usageSeries({ buckets, usage: { currentHour, rows: [promptOnly] } }, '7d', 'agent').window.total), true);
assert.equal(noPrice(usageSeries({ buckets, usage: { currentHour, rows: [{ ...promptOnly, cost: 0 }] } }, '7d', 'agent').window.total), false);
assert.equal(share(blank.window.total, blank.window.total, 'tokens'), null);
console.log('Usage series passed');
