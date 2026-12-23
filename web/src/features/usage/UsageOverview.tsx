import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, X } from 'lucide-react';
import type { ModelUsage, StatsResponse } from '@shared/types';
import { Segmented, Throbber } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { tr } from '../../i18n/runtime';
import { api } from '../../lib/api';
import { usd } from '../../lib/format';
import { go } from '../../lib/nav';
import { NavButton } from '../layout/PageHeader';
import { WorkspaceSearch } from '../layout/WorkspaceBar';
import { ModelPricesDialog } from '../stats/ModelPrices';
import { dailySummary, noPrice, share, usageSeries, type Amounts, type Bucket, type Group, type GroupId, type Metric, type UsageRange } from './usageSeries';

const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const metrics: Metric[] = ['cost', 'tokens', 'output', 'prompts'];
const titles = { cost: 'API cost (est.)', tokens: 'Total tokens', output: 'Output tokens', prompts: 'Prompts' };
const columns = { cost: 'API cost', tokens: 'Tokens', output: 'Output', prompts: 'Prompts' };
const groups = { agent: 'Program', model: 'Model', project: 'Project' };
const whole = new Intl.NumberFormat(LOCALE);
const compact = new Intl.NumberFormat(LOCALE, { notation: 'compact', maximumFractionDigits: 2 });
const rate = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 8 });
const percent = new Intl.NumberFormat(LOCALE, { style: 'percent' });
const day = new Intl.DateTimeFormat(LOCALE, { month: 'short', day: 'numeric', timeZone: 'UTC' });
const time = new Intl.DateTimeFormat(LOCALE, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: TZ });
const instant = new Intl.DateTimeFormat(LOCALE, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short', timeZone: TZ });
const label = (b: Bucket, hourly: boolean) => (hourly ? instant : day).format(b.start);

function display(t: Amounts, metric: Metric, short = false) {
  if (metric !== 'cost') return (short && t[metric] >= 10000 ? compact : whole).format(t[metric]);
  if (noPrice(t)) return '—';
  return usd(t.cost) + (t.unpriced ? '*' : '');
}

function useStats(query: string | null, revision: number) {
  const [result, setResult] = useState<{ query: string; data?: StatsResponse; failed?: boolean }>();
  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    api<StatsResponse>(`/api/stats?granularity=day&tz=${encodeURIComponent(TZ)}&${query}`, { signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) setResult({ query, data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ query, failed: true });
      });
    return () => controller.abort();
  }, [query, revision]);
  return result?.query === query ? result : undefined;
}

function Rates({ models, total, edit }: { models: ModelUsage[]; total: Amounts; edit: () => void }) {
  return (
    <details className="usage-rates">
      <summary>
        <span>Estimate in USD at API prices. Your bill may differ. Subscription fees excluded.</span>
        <span>Model rates <ChevronDown size={14} /></span>
      </summary>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[13px] font-medium text-fg">USD per million tokens</h3>
        <button className="py-1 text-accent hover:underline" onClick={edit}>Model prices</button>
      </div>
      {!!models.length && (
        <table>
          <thead><tr><th>Model</th><th>Input</th><th>Cached</th><th>Output</th></tr></thead>
          <tbody>
            {models.map(({ model, price }) => (
              <tr key={model}>
                <th scope="row">
                  <span translate="no">{model === '(unknown)' ? tr('Unknown model') : model}</span>
                  {price?.source === 'custom' && <span className="ml-1 text-fg-3">Custom</span>}
                </th>
                <td>{price ? rate.format(price.input) : '—'}</td>
                <td>{price ? rate.format(price.cacheRead ?? price.input) : '—'}</td>
                <td>{price ? rate.format(price.output) : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="mt-3 text-fg-2">This period includes {whole.format(total.input)} regular input, {whole.format(total.cached)} cached input and {whole.format(total.output)} output tokens.</p>
      <p className="mt-1">Hydor uses the latest model recorded for each session. Your prices override the public rates. Cached input uses the input rate when no separate rate is set.</p>
    </details>
  );
}

function Plot({ buckets, colors, metric, hourly, selected, pick }: {
  buckets: Bucket[];
  colors: Map<GroupId, string>;
  metric: Metric;
  hourly: boolean;
  selected?: Bucket;
  pick: (key: string | null) => void;
}) {
  const [focus, setFocus] = useState(0);
  const peak = Math.max(0, ...buckets.map((b) => b.total[metric]));
  const unit = 10 ** Math.floor(Math.log10((peak || 4) / 4));
  const step = Math.max(metric === 'cost' ? 0 : 1, unit * Math.ceil((peak || 4) / (4 * unit)));
  const axis = new Intl.NumberFormat(LOCALE, {
    ...(metric === 'cost' ? { style: 'currency', currency: 'USD' } : {}),
    maximumFractionDigits: Math.max(metric === 'cost' && step < 1 ? 2 : 0, Math.min(10, -Math.floor(Math.log10(step)))),
    notation: step >= 1000 ? 'compact' : 'standard',
  });
  const count = buckets.length;
  return (
    <div className="usage-plot" role="group" aria-label={hourly ? 'Usage by hour' : 'Usage by day'}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="usage-gridline" style={{ bottom: `${i * 25}%` }} aria-hidden>
          <span>{peak ? axis.format(step * i) : ''}</span>
        </div>
      ))}
      <div className="usage-bars" data-selected={!!selected}>
        {buckets.map((b, index) => {
          const title = [label(b, hourly), tr(titles[metric]), noPrice(b.total) && metric === 'cost' ? tr('No known price') : display(b.total, metric)].join(' · ');
          return (
            <button
              key={b.key}
              translate="no"
              aria-label={title}
              title={title}
              aria-pressed={selected === b}
              tabIndex={index === Math.min(focus, count - 1) ? 0 : -1}
              onFocus={() => setFocus(index)}
              onClick={() => pick(selected === b ? null : b.key)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') return pick(null);
                const next = e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : e.key === 'ArrowLeft' ? index - 1 : e.key === 'ArrowRight' ? index + 1 : null;
                if (next == null) return;
                e.preventDefault();
                const target = e.currentTarget.parentElement?.children[(next + count) % count] as HTMLButtonElement;
                target?.focus();
              }}
            >
              <span className="usage-stack" aria-hidden>
                {b.groups.size ? Array.from(colors, ([id, color]) => {
                  const value = b.groups.get(id)?.[metric];
                  return value ? <span key={JSON.stringify(id)} style={{ background: color, height: `${25 * value / step}%` }} /> : null;
                }) : <span style={{ background: 'var(--accent)', height: `${25 * b.total[metric] / step}%` }} />}
              </span>
            </button>
          );
        })}
      </div>
      {!peak && <div className="usage-blank">{metric === 'cost' && buckets.some((b) => noPrice(b.total)) ? 'No known price' : 'No usage for this metric'}</div>}
      <div className="usage-ticks" data-dense={count > 7} aria-hidden>
        {Array.from({ length: 7 }, (_, i) => {
          const index = Math.round(i * (count - 1) / 6);
          return <span key={i} style={{ left: `${100 * (index + .5) / count}%` }}>{(hourly ? time : day).format(buckets[index].start)}</span>;
        })}
      </div>
    </div>
  );
}

export function UsageOverview({ revision, children }: { revision: number; children: ReactNode }) {
  const limits = useRef<HTMLElement>(null);
  const [range, setRange] = useState<UsageRange>('7d');
  const [metric, setMetric] = useState<Metric>('cost');
  const [group, setGroup] = useState<Group>('agent');
  const [key, pick] = useState<string | null>(null);
  const [pricing, setPricing] = useState(false);
  const [reload, setReload] = useState(0);
  const retry = () => setReload((r) => r + 1);
  const panel = useRef<HTMLDivElement>(null);
  const month = useStats('count=30', revision + reload);
  const legacyWeek = !!month?.data && !month.data.usage && range === '7d';
  const week = useStats(legacyWeek ? 'count=7' : null, revision + reload);
  const result = legacyWeek ? week : month;
  const data = result?.data;
  const series = useMemo(() => {
    if (!data) return null;
    return data.usage ? usageSeries({ buckets: data.buckets, usage: data.usage }, range, group) : dailySummary(data, group);
  }, [data, range, group]);
  const hourly = range === '24h';
  const selected = series?.buckets.find((b) => b.key === key);
  const period = useStats(selected && !data?.usage ? `count=1&period=${selected.key}` : null, revision + reload);
  const breakdown = !selected ? series?.window : data?.usage ? selected : period?.data ? dailySummary(period.data, group).window : null;
  const total = series?.window.total;
  const models = data?.byModel.filter((m) => series?.models.has(m.model)) ?? [];
  const names = new Map<GroupId, string>();
  if (group === 'agent') for (const a of data?.agents ?? []) names.set(a.id, a.id === 'acp:?' ? tr('Other agents') : a.name);
  if (group === 'model') for (const m of models) names.set(m.model, m.model === '(unknown)' ? tr('Unknown model') : m.model);
  if (group === 'project') for (const p of data?.byProject ?? []) names.set(p.id, p.name ?? tr('No project'));
  const colors = new Map<GroupId, string>();
  for (const id of names.keys()) {
    if (!series?.window.groups.has(id)) continue;
    colors.set(id, group === 'agent' && (id === 'claude' || id === 'codex') ? `var(--${id})` : `var(--viz-${1 + colors.size % 8})`);
  }
  // Keep cost and the active metric together in the two value columns that fit on phones.
  const values: Metric[] = ['cost', ...metrics.filter((m) => m !== 'cost').sort((a, b) => Number(b === metric) - Number(a === metric))];
  const failed = (
    <div role="alert" className="flex items-center justify-center gap-3 p-6 text-fg-2">
      Usage is unavailable
      <button className="text-accent hover:underline" onClick={retry}>Try again</button>
    </div>
  );
  const loading = <div role="status" aria-label="Loading" className="grid min-h-32 place-items-center text-fg-3"><Throbber /></div>;
  return (
    <div className="usage-main">
      <div className="usage-content">
        <header className="usage-heading">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <NavButton />
            <h1 data-tip="usage">Usage</h1>
            <button className="usage-link" onClick={() => {
              limits.current?.focus({ preventScroll: true });
              limits.current?.scrollIntoView({ block: 'start' });
            }}>Plan limits</button>
            <button className="usage-link" onClick={() => go('/stats', true)}>Activity</button>
            <button className="usage-link" onClick={() => go('/arena', true)}>Arena</button>
          </div>
          <div className="flex items-center gap-2">
            <Segmented<UsageRange>
              label="Time range"
              value={range}
              onChange={(r) => { pick(null); setRange(r); }}
              options={[
                { value: '24h', label: '24 hours', disabled: !data?.usage, title: data && !data.usage ? 'Update Hydor on this computer for hourly usage' : undefined },
                { value: '7d', label: '7 days' },
                { value: '30d', label: '30 days' },
              ]}
            />
            <WorkspaceSearch />
          </div>
        </header>
        {!data || !series || !total ? (result?.failed ? failed : loading) : (
          <>
            <ModelPricesDialog open={pricing} models={data.byModel} onClose={() => setPricing(false)} onSaved={retry} />
            <div ref={panel} className="usage-panel usage-chart rounded-2xl">
              <div className="usage-metrics">
                {metrics.map((m) => (
                  <button key={m} aria-pressed={m === metric} title={display(total, m)} onClick={() => setMetric(m)}>
                    <span>{titles[m]}</span>
                    <strong translate="no">{display(total, m, true)}</strong>
                  </button>
                ))}
              </div>
              <Plot buckets={series.buckets} colors={colors} metric={metric} hourly={hourly} selected={selected} pick={pick} />
              {total.unpriced > 0 && (
                <p className="mb-2 text-[12px] text-warn">
                  {!noPrice(total) ? '* ' : ''}Estimates exclude {whole.format(total.unpriced)} tokens with no known price.
                </p>
              )}
              <Rates total={total} models={models} edit={() => setPricing(true)} />
            </div>
            <div className="usage-break-title">
              <h2 aria-live="polite">
                Breakdown
                {selected && <span translate="no">{display(selected.total, 'cost')}</span>}
              </h2>
              {selected && (
                <button
                  className="usage-pick"
                  aria-label="Clear time selection"
                  onClick={() => {
                    pick(null);
                    panel.current?.querySelector<HTMLButtonElement>('.usage-bars [aria-pressed="true"]')?.focus();
                  }}
                >
                  <span translate="no">{label(selected, hourly)}</span>
                  <X size={14} />
                </button>
              )}
              <Segmented<Group>
                label="Group usage"
                value={group}
                onChange={setGroup}
                options={[
                  { value: 'agent', label: 'Program' },
                  { value: 'model', label: 'Model' },
                  { value: 'project', label: 'Project' },
                ]}
              />
            </div>
            <div className="usage-panel usage-breakdown rounded-2xl">
              {!breakdown ? (period?.failed ? failed : loading) : !breakdown.groups.size ? (
                <p className="p-6 text-center text-fg-3">No activity in this period</p>
              ) : (
                <table aria-label="Breakdown">
                  <thead>
                    <tr>
                      <th>{groups[group]}</th>
                      <th>Share of total</th>
                      {values.map((m) => <th key={m} data-active={metric === m}>{columns[m]}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from(colors, ([id, color]) => {
                      const amount = breakdown.groups.get(id);
                      if (!amount) return null;
                      const fraction = share(amount, breakdown.total, metric);
                      return (
                        <tr key={JSON.stringify(id)}>
                          <th scope="row">
                            <span className="usage-name" translate="no">
                              <span style={{ background: color }} />
                              {names.get(id)}
                            </span>
                          </th>
                          <td>
                            <div className="usage-share">
                              {fraction != null && <span aria-hidden><span style={{ background: color, width: `${100 * fraction}%` }} /></span>}
                              {fraction == null ? '—' : percent.format(fraction)}
                            </div>
                          </td>
                          {values.map((m) => (
                            <td key={m} data-active={metric === m} translate="no" title={display(amount, m)}>
                              {display(amount, m)}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
        <section ref={limits} tabIndex={-1} className="usage-plans" aria-labelledby="usage-limits">
          {children}
        </section>
      </div>
    </div>
  );
}
