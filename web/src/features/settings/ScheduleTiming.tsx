// The schedules page's time controls. The presets all map to the scheduler's ordinary time + days.
import { useEffect, useId, useState, type ReactNode } from 'react';
import { ChevronDown, Clock3 } from 'lucide-react';
import type { TaskSchedule } from '@shared/automations';
import { cx, inputCls } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { api, ApiError } from '../../lib/api';
import { browserZone } from '../automations/parts';
import { blankWatch } from '../automations/WatchForm';

export function toLocalInput(ts: number) {
  if (!Number.isFinite(ts)) return '';
  return new Date(ts - new Date(ts).getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

type Preview = { next: number[]; tz: string };
type Result = { key: string; times?: Preview; error?: string };

/** Never show dates for the previous choice, even while a slower request for it is in flight. */
export function useSchedulePreview(sch: TaskSchedule, inline: boolean) {
  const key = JSON.stringify(sch);
  const [result, setResult] = useState<Result>();
  // A form left open can outlive its next run, including a one-time run.
  const [revision, refresh] = useState(0);
  const next = result?.key === key ? result?.times?.next[0] : undefined;
  useEffect(() => {
    if (!inline || !next || sch.kind === 'watch') return;
    const delay = next - Date.now();
    if (delay > 2_147_483_647) return;
    const timer = window.setTimeout(() => refresh((n) => n + 1), Math.max(0, delay));
    return () => window.clearTimeout(timer);
  }, [inline, next, sch.kind]);
  // A watch can be checked for valid settings here without actually looking at the source.
  const check = sch.kind !== 'webhook' && (inline || sch.kind !== 'watch') && !timingError(sch);
  useEffect(() => {
    if (!check) return;
    const controller = new AbortController();
    const h = window.setTimeout(() => {
      api<Preview>('/api/automations/next', { body: { schedule: sch }, signal: controller.signal }).then(
        (times) => setResult({ key, times }),
        (e) => {
          if (!controller.signal.aborted) setResult({ key, error: e instanceof ApiError && e.status === 400 ? e.message : undefined });
        },
      );
    }, 250);
    return () => {
      window.clearTimeout(h);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [check, key, revision]);
  return check && result?.key === key ? result : undefined;
}

export function timingError(sch: TaskSchedule, result?: Result) {
  if (sch.kind === 'daily' && !sch.time) return 'Enter a time.';
  if (sch.kind === 'once' && !(sch.at > Date.now())) return 'Choose a future date and time.';
  if (sch.kind === 'cron' && !sch.expr.trim()) return 'Enter a cron expression.';
  if (sch.kind === 'every' && sch.minutes < 5) return 'Choose an interval of at least 5 minutes.';
  if (result?.error) return result.error;
  if (result?.times && !result.times.next.length) return 'This schedule has no upcoming runs.';
}

type Frequency = TaskSchedule['kind'] | 'weekdays' | 'weekly' | 'custom';
const weekdays = [1, 2, 3, 4, 5];
const days = [...weekdays, 6, 0].map((day) => {
  const date = new Date(2024, 0, 7 + day); // 7 January was a Sunday.
  return { day, short: date.toLocaleDateString(LOCALE, { weekday: 'short' }).slice(0, 2), name: date.toLocaleDateString(LOCALE, { weekday: 'long' }) };
});

function frequency(sch: TaskSchedule): Frequency {
  if (sch.kind !== 'daily') return sch.kind;
  if (!sch.days?.length || sch.days.length === 7) return 'daily';
  if (sch.days.length === 1) return 'weekly';
  return [...sch.days].sort().join() === weekdays.join() ? 'weekdays' : 'custom';
}

function scheduleFor(kind: Frequency, sch: TaskSchedule): TaskSchedule {
  const time = sch.kind === 'daily' && sch.time ? sch.time : '09:00';
  switch (kind) {
    case 'daily': return { kind, time };
    case 'weekdays': return { kind: 'daily', time, days: weekdays };
    case 'weekly': return { kind: 'daily', time, days: [1] };
    case 'custom': return { kind: 'daily', time, days: (sch.kind === 'daily' && sch.days) || weekdays };
    case 'once': return { kind, at: Math.floor(Date.now() / 60_000 + 60) * 60_000 };
    case 'every': return { kind, minutes: 60 };
    case 'watch': return { kind, minutes: 15, watch: blankWatch('feed') };
    case 'webhook': return { kind };
    case 'cron': {
      const [hour, minute] = time.split(':');
      const days = sch.kind === 'daily' && sch.days?.length ? sch.days.join(',') : '*';
      return { kind, expr: `${Number(minute)} ${Number(hour)} * * ${days}` };
    }
  }
}

const label = 'block min-w-0 text-[12.5px] font-medium text-fg-2 max-md:text-[14px]';
const field = cx(inputCls, 'mt-1.5 block min-w-0 px-2.5 text-[13px] font-normal text-fg tabular-nums aria-invalid:border-err');

export function ScheduleTiming({ sch, onChange, result, paused, children }: {
  sch: TaskSchedule;
  onChange: (schedule: TaskSchedule) => void;
  result?: Result;
  paused: boolean;
  children: ReactNode;
}) {
  const info = useId();
  const error = timingError(sch, result);
  const attrs = { 'aria-describedby': info, 'aria-invalid': !!error };
  const times = result?.times;
  const zone = sch.kind === 'once' ? browserZone() : times?.tz;
  const format = (t: number) => new Date(t).toLocaleString(LOCALE, {
    timeZone: zone, day: 'numeric', month: 'short', weekday: 'short', hour: '2-digit', minute: '2-digit',
    year: new Date(t).getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
  });
  // Keep the day buttons available while selecting a custom week, even if it passes through Mon–Fri.
  const [custom, setCustom] = useState(false);
  const chosen = sch.kind === 'daily' && custom ? 'custom' : frequency(sch);
  const [hours, setHours] = useState(sch.kind !== 'every' || sch.minutes % 60 === 0);
  return (
    <div className="space-y-3 border-t border-line pt-3.5">
      <div className="flex flex-wrap gap-2.5">
        <label className={cx(label, 'flex-1 basis-32')}>
          When to run
          <select value={chosen} className={field} onChange={(e) => {
            const kind = e.target.value as Frequency;
            setCustom(kind === 'custom');
            setHours(true);
            onChange(scheduleFor(kind, sch));
          }}>
            <option value="daily">Daily</option>
            <option value="weekdays">Weekdays</option>
            <option value="weekly">Weekly</option>
            <option value="custom">Custom days</option>
            <option value="once">Once</option>
            <option value="every">Repeating</option>
            <option value="cron">Cron expression</option>
            <option value="watch">Watch</option>
            <option value="webhook">Webhook</option>
          </select>
        </label>
        {sch.kind === 'daily' && (
          <label className={cx(label, 'grow basis-[8.5rem]')}>
            Time
            <input type="time" className={field} required {...attrs} value={sch.time} onChange={(e) => onChange({ ...sch, time: e.target.value })} />
          </label>
        )}
        {sch.kind === 'once' && (
          <label className={cx(label, 'grow basis-52')}>
            Local date and time
            <input type="datetime-local" required {...attrs} className={field} value={toLocalInput(sch.at)} onChange={(e) => onChange({ kind: 'once', at: new Date(e.target.value).getTime() })} />
          </label>
        )}
      </div>
      {sch.kind === 'daily' && (chosen === 'weekly' || chosen === 'custom') && (
        <fieldset className="min-w-0">
          <legend className={label}>{chosen === 'weekly' ? 'Day of the week' : 'Days of the week'}</legend>
          <div className="mt-1.5 grid grid-cols-7 gap-1">
            {days.map(({ day, short, name }) => {
              const current = sch.days ?? [];
              const on = current.includes(day);
              return (
                <label key={day} className="relative cursor-pointer" title={name} translate="no">
                  <input
                    className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    type={chosen === 'weekly' ? 'radio' : 'checkbox'}
                    name={info + '-day'}
                    aria-label={name}
                    checked={on}
                    onChange={() => {
                      const next = chosen === 'weekly' ? [day] : on ? current.filter((x) => x !== day) : [...current, day];
                      if (next.length) {
                        setCustom(chosen === 'custom');
                        onChange({ ...sch, days: next });
                      }
                    }}
                  />
                  <span className="grid min-h-9 place-items-center rounded-lg border border-line-2 bg-bg-1 text-[13px] font-medium text-fg-2 peer-checked:border-accent peer-checked:bg-accent-soft peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-accent peer-hover:bg-bg-2 max-md:min-h-11">
                    {short}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
      {sch.kind === 'every' && (
        <div className="flex flex-wrap items-end gap-2.5">
          <label className={cx(label, 'grow basis-24')}>
            Every
            <input type="number" required {...attrs} className={field} min={hours ? 1 : 5} value={sch.minutes ? sch.minutes / (hours ? 60 : 1) : ''}
              onChange={(e) => onChange({ ...sch, minutes: Math.round(Number(e.target.value)) * (hours ? 60 : 1) })} />
          </label>
          <select aria-label="Interval unit" className={cx(field, 'flex-1 basis-32')} value={hours ? 'hour' : 'min'}
            onChange={(e) => {
              const h = e.target.value === 'hour';
              setHours(h);
              if (h) onChange({ ...sch, minutes: Math.max(1, Math.round(sch.minutes / 60)) * 60 });
            }}>
            <option value="min">minutes</option>
            <option value="hour">hours</option>
          </select>
        </div>
      )}
      {sch.kind === 'cron' && (
        <label className={label}>
          Cron expression
          <input className={cx(field, 'font-mono')} required {...attrs} spellCheck={false} placeholder="*/15 9-17 * * 1-5" value={sch.expr} onChange={(e) => onChange({ ...sch, expr: e.target.value })} />
          <span className="mt-1.5 block text-[12px] font-normal text-fg-3">Five fields: minute, hour, day of the month, month, weekday (0 or 7 is Sunday), in your time zone.</span>
        </label>
      )}
      {children}
      {sch.kind !== 'webhook' && (
        <div id={info} role="status" aria-atomic="true">
          {error ? <p className="rounded-[10px] bg-err/10 px-3 py-2 text-[13px] text-err">{error}</p> : sch.kind !== 'watch' && (
            <div className="flex gap-2.5 rounded-[10px] bg-accent-soft px-3 py-2.5 text-[13px]">
              <Clock3 size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <div className="min-w-0 grow">
                <div className="mb-0.5 flex flex-wrap justify-between gap-x-2 text-[12px] text-fg-2">
                  <span className="font-semibold text-accent">{paused ? 'Next run if enabled' : 'Next run'}</span>
                  <span translate="no">{zone}</span>
                </div>
                {times?.next.length ? times.next.length === 1 ? (
                  <span translate="no" className="font-medium">{format(times.next[0])}</span>
                ) : (
                  <details className="group">
                    <summary className="flex min-h-6 cursor-pointer list-none items-center justify-between gap-1 font-medium" title="Upcoming runs">
                      <span translate="no">{format(times.next[0])}</span>
                      <ChevronDown size={14} className="shrink-0 text-fg-2 group-open:rotate-180" aria-hidden />
                    </summary>
                    {times.next.slice(1).map((t) => <div key={t} className="mt-1 text-fg-2" translate="no">{format(t)}</div>)}
                  </details>
                ) : result ? 'Preview unavailable' : '…'}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
