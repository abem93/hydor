// The chart, its totals and every selection use the same filtered rows. Never infer a price from a model name.
import type { StatsBucket, StatsResponse, StatsUsageRow } from '@shared/types';

export type UsageRange = '24h' | '7d' | '30d';
export type Group = 'agent' | 'model' | 'project';
export type Metric = 'cost' | 'tokens' | 'output' | 'prompts';

export interface Amounts {
  cost: number;
  hasRate: boolean;
  unpriced: number;
  tokens: number;
  input: number;
  cached: number;
  output: number;
  prompts: number;
}
export type GroupId = string | null;
export interface Summary {
  total: Amounts;
  groups: Map<GroupId, Amounts>;
}
export interface Bucket extends Summary {
  key: string;
  start: number;
}

const empty = (): Amounts => ({ cost: 0, hasRate: false, unpriced: 0, tokens: 0, input: 0, cached: 0, output: 0, prompts: 0 });
const summary = (): Summary => ({ total: empty(), groups: new Map() });

function add(t: Amounts, r: StatsUsageRow) {
  const n = r.tokensIn + r.tokensCached + r.tokensOut;
  if (r.cost === null) t.unpriced += n;
  else {
    t.hasRate = true;
    t.cost += r.cost;
  }
  t.tokens += n;
  t.input += r.tokensIn;
  t.cached += r.tokensCached;
  t.output += r.tokensOut;
  t.prompts += r.prompts;
}

function include(s: Summary, id: GroupId, r: StatsUsageRow) {
  let group = s.groups.get(id);
  if (!group) s.groups.set(id, (group = empty()));
  add(group, r);
  add(s.total, r);
}

// A program can report a prompt with neither a model nor token counts. It did work, but has no estimate.
export const noPrice = (t: Amounts) => t.tokens ? t.unpriced === t.tokens : !!t.prompts && !t.hasRate;

export function share(t: Amounts, total: Amounts, metric: Metric): number | null {
  if (!total[metric] || (metric === 'cost' && noPrice(t))) return null;
  return t[metric] / total[metric];
}

export function usageSeries(data: { buckets: Pick<StatsBucket, 'key' | 'start'>[]; usage: NonNullable<StatsResponse['usage']> }, range: UsageRange, group: Group) {
  const { currentHour, rows } = data.usage;
  // Daily starts are UTC stand-ins for civil dates. Hours are actual instants, including both occurrences
  // of the repeated hour when daylight saving ends. Anchor even an empty series to the server's snapshot.
  const hourly = range === '24h';
  const buckets: Bucket[] = hourly
    ? Array.from({ length: 24 }, (_, i) => {
        const start = currentHour - (23 - i) * 3_600_000;
        return { key: String(start), start, ...summary() };
      })
    : data.buckets.slice(range === '7d' ? -7 : -30).map(({ key, start }) => ({ key, start, ...summary() }));
  const byKey = new Map(buckets.map((b) => [b.key, b]));
  const window = summary();
  const models = new Set<string>();
  for (const r of rows) {
    const bucket = byKey.get(hourly ? String(r.hour) : r.day);
    if (!bucket) continue;
    include(bucket, r[group], r);
    include(window, r[group], r);
    models.add(r.model);
  }
  return { buckets, window, models };
}

// A remote machine on an earlier release has daily totals and whole-window groups only. Keep those
// useful without fabricating stacks or hours. A day picked on such a machine is a separate period query.
export function dailySummary(data: StatsResponse, group: Group) {
  type Values = Pick<StatsUsageRow, 'tokensIn' | 'tokensCached' | 'tokensOut'> & { prompts?: number; cost?: number | null };
  const tokens = (t: Values) => t.tokensIn + t.tokensCached + t.tokensOut;
  const unpriced = (models: Values[]) => models.reduce((n, m) => n + (m.cost == null ? tokens(m) : 0), 0);
  const missing = unpriced(data.byModel);
  const amount = (t: Values, unknown = t.cost == null && missing ? tokens(t) : 0): Amounts => ({
    cost: t.cost ?? 0, hasRate: t.cost != null, unpriced: unknown, tokens: tokens(t), input: t.tokensIn, cached: t.tokensCached, output: t.tokensOut, prompts: t.prompts ?? 0,
  });
  const window = summary();
  window.total = amount(data.totals, missing);
  if (group === 'agent') for (const a of data.agents) window.groups.set(a.id, amount(a));
  if (group === 'model') for (const m of data.byModel) window.groups.set(m.model, amount(m));
  if (group === 'project') for (const p of data.byProject ?? []) window.groups.set(p.id, amount(p, unpriced(p.models)));
  const buckets: Bucket[] = data.buckets.map((b) => ({ key: b.key, start: b.start, total: amount(b), groups: new Map() }));
  return { buckets, window, models: new Set(data.byModel.map((m) => m.model)) };
}
