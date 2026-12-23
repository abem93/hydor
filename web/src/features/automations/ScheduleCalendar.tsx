// The full week and month grids, with a swipeable single day on phones. The Schedules
// page supplies the same filtered tasks, context menu and actions as the agenda.
import { useEffect, useMemo, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import { AppWindow, CalendarClock, ChevronDown, ChevronLeft, ChevronRight, Eye, LayoutDashboard, Pause, Pencil, Play, Repeat, Trash2, Webhook } from 'lucide-react';
import { OUTCOME_LABEL, TRIGGER_LABEL, type RunStatus } from '@shared/automations';
import { addDate, mondayOf, type ScheduleItem, type ScheduleWeek, type WeekBand, type WeekDay, type WeekNext, type WeekRun } from '@shared/schedules';
import { enc } from '../../lib/api';
import { money, untilText } from '../../lib/format';
import { go, openSession } from '../../lib/nav';
import { Badge, Button, cx, IconButton, Popover, Segmented } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { AssistantIcon } from '../assistants/icons';
import { isMenuKey, type ContextMenuAt } from '../pages/common/menus';
import { layLanes } from './lanes';
import { localTime, OutcomeBadge } from './parts';
import type { ScheduleActions } from './scheduleRows';

// ---- how runs look ------------------------------------------------------------------------------------------------

type Tone = 'done' | 'silent' | 'needs' | 'failed' | 'running';
const TONES: Tone[] = ['done', 'silent', 'needs', 'failed', 'running'];
const toneOf = (s: RunStatus): Tone => (s === 'done' ? 'done' : s === 'silent' ? 'silent' : s === 'partial' || s === 'blocked' ? 'needs' : s === 'running' ? 'running' : 'failed');
const TONE_LABEL: Record<Tone, string> = { done: 'Done', silent: 'Nothing new', needs: 'Needs you', failed: 'Failed', running: 'Running' };
const DOT: Record<Tone, string> = { done: 'bg-ok', silent: 'bg-fg/30', needs: 'bg-warn', failed: 'bg-err', running: 'bg-info' };
const BLOCK: Record<Tone, string> = {
  done: 'border-ok bg-ok/15',
  silent: 'border-fg/30 bg-fg/8',
  needs: 'border-warn bg-warn/15',
  failed: 'border-err bg-err/15',
  running: 'border-info bg-info/15 animate-pulse',
};
/** Counts by outcome, gathered by how they look. */
function byTone(by: Partial<Record<RunStatus, number>>): Record<Tone, number> {
  const out: Record<Tone, number> = { done: 0, silent: 0, needs: 0, failed: 0, running: 0 };
  for (const [s, n] of Object.entries(by)) out[toneOf(s as RunStatus)] += n ?? 0;
  return out;
}

/** A thin bar of how runs went, a part for each outcome. */
function ToneBar({ by, className }: { by: Partial<Record<RunStatus, number>>; className?: string }) {
  const t = byTone(by);
  const total = TONES.reduce((a, k) => a + t[k], 0);
  if (!total) return null;
  return (
    <span className={cx('flex h-1.5 overflow-hidden rounded-full bg-bg-3', className)}>
      {TONES.filter((k) => t[k]).map((k) => (
        <span key={k} className={DOT[k]} style={{ flex: t[k] }} />
      ))}
    </span>
  );
}

// ---- dates and times, in the user's time zone (the server gives each run its day and minute) -----------------------

const utc = (date: string) => {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};
export const fmtDate = (date: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(LOCALE, { ...o, timeZone: 'UTC' }).format(utc(date));
const fmtMin = (min: number) => new Intl.DateTimeFormat(LOCALE, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(2000, 0, 1, Math.floor(min / 60), min % 60));
const fmtHour = (h: number) => new Intl.DateTimeFormat(LOCALE, { hour: 'numeric', timeZone: 'UTC' }).format(Date.UTC(2000, 0, 1, h));
const daysBetween = (a: string, b: string) => Math.round((utc(b) - utc(a)) / 86_400_000);

/** The minute of the day now is in a time zone. */
function minuteIn(tz: string, at: number): number {
  try {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
        .formatToParts(at)
        .map((x) => [x.type, x.value]),
    );
    return (Number(p.hour) % 24) * 60 + Number(p.minute);
  } catch {
    return new Date(at).getHours() * 60 + new Date(at).getMinutes();
  }
}

/** A month's weeks, Monday to Sunday: its first day and how many days. */
export function monthRange(month: string): { start: string; days: number } {
  const first = `${month}-01`;
  const [y, m] = month.split('-').map(Number);
  const last = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
  const start = mondayOf(first);
  return { start, days: daysBetween(start, addDate(mondayOf(last), 6)) + 1 };
}

/** A day's runs of what the filter shows: how many, how they went, what they cost, and how many are to come (and
 * how many more of what repeats every few minutes, apart). */
interface Tally {
  runs: number;
  by: Partial<Record<RunStatus, number>>;
  cost: number;
  planned: number;
  often: number;
}

export function tallies(data: ScheduleWeek, shown: (id: string) => boolean): Tally[] {
  const out: Tally[] = data.days.map(() => ({ runs: 0, by: {}, cost: 0, planned: 0, often: 0 }));
  const count = (t: Tally, by: Partial<Record<RunStatus, number>>) => {
    for (const [k, v] of Object.entries(by)) t.by[k as RunStatus] = (t.by[k as RunStatus] ?? 0) + (v ?? 0);
  };
  for (const r of data.runs) {
    if (!shown(r.task)) continue;
    const t = out[r.day];
    t.runs++;
    count(t, { [r.status]: 1 });
    t.cost += r.costUsd ?? 0;
  }
  for (const b of data.bands) {
    if (!shown(b.task)) continue;
    const t = out[b.day];
    t.runs += b.runs;
    count(t, b.by);
    t.cost += b.costUsd;
    t.often += b.planned;
  }
  for (const x of data.next) if (shown(x.task)) out[x.day].planned++;
  return out;
}

// ---- what runs by itself -----------------------------------------------------------------------------------------

function KindIcon({ it, size = 15 }: { it: ScheduleItem; size?: number }) {
  if (it.kind === 'watch') return <Eye size={size} />;
  if (it.kind === 'webhook') return <Webhook size={size} />;
  if (it.band) return <Repeat size={size} />;
  if (it.agent) return <AssistantIcon icon={it.agent.icon ?? 'bot'} size={size - 3} plain />;
  if (it.source === 'app') return <AppWindow size={size} />;
  if (it.source === 'board') return <LayoutDashboard size={size} />;
  return <CalendarClock size={size} />;
}

/** "Agent · Paper scout", "App · Explore", "Task". */
function Source({ it }: { it: ScheduleItem }) {
  return it.agent ? (
    <span className="shrink-0 text-fg-3">
      Agent · <span translate="no">{it.agent.name}</span>
    </span>
  ) : it.app ? (
    <span className="shrink-0 text-fg-3">
      App · <span translate="no">{it.app.name ?? it.name}</span>
    </span>
  ) : it.board ? (
    <span className="shrink-0 text-fg-3">
      Board · <span translate="no">{it.board.name}</span>
    </span>
  ) : (
    <span className="shrink-0 text-fg-3">Task</span>
  );
}

/** Where a menu key pressed on a button opens its menu: just under it. */
export const menuKeyAt = (el: HTMLElement): ContextMenuAt => {
  const r = el.getBoundingClientRect();
  return { x: r.left + 12, y: r.bottom, keyed: true };
};

// ---- what a click opens -----------------------------------------------------------------------------------------

type Pick =
  | { kind: 'run'; run: WeekRun }
  | { kind: 'next'; next: WeekNext }
  | { kind: 'crowd'; entries: Entry[] }
  | { kind: 'band'; item: ScheduleItem; day: WeekDay; band?: WeekBand };

type Entry = { kind: 'run'; run: WeekRun } | { kind: 'next'; next: WeekNext };

/** A block's task, minute and a key of its own. */
const entryOf = (e: Entry) => (e.kind === 'run' ? { task: e.run.task, min: e.run.min, key: e.run.id } : { task: e.next.task, min: e.next.min, key: `n${e.next.task}${e.next.at}` });

function Detail({ pick, data, items, actions, onPick, onClose }: { pick: Pick; data: ScheduleWeek; items: Map<string, ScheduleItem>; actions: ScheduleActions; onPick: (p: Pick) => void; onClose: () => void }) {
  const open = (f: () => void) => () => (onClose(), f());
  if (pick.kind === 'crowd')
    return (
      <div className="p-1.5">
        <div className="px-1.5 pt-0.5 pb-1.5 text-[12.5px] font-medium text-fg-2">
          {pick.entries.length} at about {fmtMin(entryOf(pick.entries[0]).min)}
        </div>
        {pick.entries.map((e) => {
          const x = entryOf(e);
          return (
            <button key={x.key} type="button" onClick={() => onPick(e)} className="flex w-full items-center gap-2 rounded-lg px-1.5 py-1.5 text-left text-[13px] hover:bg-bg-2">
              <span className={cx('h-2 w-2 shrink-0 rounded-full', e.kind === 'run' ? DOT[toneOf(e.run.status)] : 'border border-dashed border-fg-3')} />
              <span className="shrink-0 text-[12px] whitespace-nowrap text-fg-3 tabular-nums">{fmtMin(x.min)}</span>
              <span translate="no" className="min-w-0 flex-1 truncate">
                {items.get(x.task)?.name}
              </span>
            </button>
          );
        })}
      </div>
    );
  const it = items.get(pick.kind === 'run' ? pick.run.task : pick.kind === 'next' ? pick.next.task : pick.item.id);
  if (!it) return null;
  const edit = (
    <>
      <Button size="sm" variant="ghost" icon={<Pencil size={13} />} onClick={open(() => actions.edit(it))}>
        Edit
      </Button>
      <Button size="sm" variant="ghost" icon={it.enabled ? <Pause size={13} /> : <Play size={13} />} onClick={open(() => actions.toggle(it))}>
        {it.enabled ? 'Pause' : 'Resume'}
      </Button>
      {it.source !== 'board' && (
        <Button size="sm" variant="ghost" className="text-err hover:text-err" icon={<Trash2 size={13} />} onClick={open(() => actions.remove(it))}>
          Delete
        </Button>
      )}
    </>
  );
  const head = (top: ReactNode) => (
    <>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-fg-3">{top}</div>
      <div className="mt-1.5 flex min-w-0 items-center gap-2">
        <span className="shrink-0 text-fg-3">
          <KindIcon it={it} size={14} />
        </span>
        <span translate="no" className="min-w-0 flex-1 text-[14px] leading-snug font-semibold break-words">
          {it.name}
        </span>
      </div>
      <div className="mt-0.5 flex min-w-0 flex-wrap gap-x-1.5 text-[12px]">
        <Source it={it} />
        <span className="text-fg-3">· {it.when}</span>
      </div>
    </>
  );
  if (pick.kind === 'run') {
    const r = pick.run;
    return (
      <div className="p-2.5">
        {head(
          <>
            <OutcomeBadge status={r.status} />
            <span>{localTime(r.at, data.tz)}</span>
            {r.mins > 0 && <span>· {r.mins} min</span>}
            {!!r.costUsd && <span>· {money(r.costUsd)}</span>}
            {r.trigger !== 'schedule' && <span>· {TRIGGER_LABEL[r.trigger]}</span>}
          </>,
        )}
        {r.summary && (
          <p translate="no" className="mt-2 line-clamp-4 text-[12.5px] leading-snug text-fg-2">
            {r.summary}
          </p>
        )}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {r.appRun ? (
            <Button size="sm" variant="secondary" onClick={open(() => go(`/apps/runs/${enc(r.appRun!)}`))}>
              Open its run
            </Button>
          ) : (
            r.key && (
              <Button size="sm" variant="secondary" onClick={open(() => openSession(r.key!))}>
                Open its session
              </Button>
            )
          )}
          {edit}
        </div>
      </div>
    );
  }
  if (pick.kind === 'next')
    return (
      <div className="p-2.5">
        {head(
          <>
            <Badge>To come</Badge>
            <span>{localTime(pick.next.at, data.tz)}</span>
            <span>· {untilText(pick.next.at)}</span>
          </>,
        )}
        <div className="mt-2.5 flex flex-wrap gap-1.5">{edit}</div>
      </div>
    );
  const b = pick.band;
  const t = byTone(b?.by ?? {});
  return (
    <div className="p-2.5">
      {head(<span>{fmtDate(pick.day.date, { weekday: 'long', day: 'numeric', month: 'long' })}</span>)}
      <div className="mt-2 space-y-1 text-[12.5px] text-fg-2">
        {b?.runs ? (
          <>
            <div>
              {b.runs === 1 ? '1 run' : `${b.runs} runs`}
              {b.costUsd > 0 ? ` · ${money(b.costUsd)}` : ''}
            </div>
            <ToneBar by={b.by} />
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[12px]">
              {TONES.filter((k) => t[k]).map((k) => (
                <span key={k} className="inline-flex items-center gap-1">
                  <span className={cx('h-[7px] w-[7px] rounded-full', DOT[k])} />
                  {TONE_LABEL[k]} {t[k]}
                </span>
              ))}
            </div>
          </>
        ) : (
          <div className="text-fg-3">{it.kind === 'watch' ? 'It looked, and found nothing new to run for.' : it.kind === 'webhook' ? 'Nothing called it.' : 'No runs.'}</div>
        )}
        {!!b?.planned && <div className="text-fg-3">{b.planned === 1 ? '1 more to come' : `${b.planned} more to come`}</div>}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {it.last?.key && !it.last.appRun && (
          <Button size="sm" variant="secondary" onClick={open(() => openSession(it.last!.key!))}>
            Open the latest
          </Button>
        )}
        {edit}
      </div>
    </div>
  );
}

// ---- the week (or a phone's day) ---------------------------------------------------------------------------------

const HOUR = 44;
const PX = HOUR / 60;
const MIN_BLOCK = 22;
const GUTTER = 46;

function Block({ entry, top, height, lane, lanes, wide, items, onPick, onMenu }: { entry: Entry; top: number; height: number; lane: number; lanes: number; wide: boolean; items: Map<string, ScheduleItem>; onPick: (p: Pick, el: HTMLElement) => void; onMenu: (at: ContextMenuAt, id: string) => void }) {
  const r = entry.kind === 'run' ? entry.run : null;
  const { task, min } = entryOf(entry);
  const it = items.get(task);
  const tone = r ? toneOf(r.status) : null;
  return (
    <button
      type="button"
      onClick={(e) => onPick(entry, e.currentTarget)}
      onContextMenu={(e) => (e.preventDefault(), onMenu({ x: e.clientX, y: e.clientY }, task))}
      onKeyDown={(e) => isMenuKey(e) && (e.preventDefault(), onMenu(menuKeyAt(e.currentTarget), task))}
      title={`${it?.name ?? ''} · ${fmtMin(min)}${r ? ` · ${OUTCOME_LABEL[r.status]}` : ''}`}
      className={cx(
        'absolute overflow-hidden rounded-md border text-left text-[11.5px] leading-tight transition-[filter] hover:brightness-110 focus-visible:z-10',
        r ? cx('border-l-[3px] text-fg', BLOCK[tone!]) : 'border-dashed border-fg/25 bg-bg/40 text-fg-3',
      )}
      style={{ top, height: Math.max(MIN_BLOCK, height) - 2, left: `calc(${(lane / lanes) * 100}% + 2px)`, width: `calc(${100 / lanes}% - 4px)` }}
    >
      <span className="flex min-w-0 items-baseline gap-1 px-1.5 pt-[3px]">
        <span translate="no" className="min-w-0 truncate font-medium">
          {it?.name}
        </span>
        {wide && lanes === 1 && <span className="shrink-0 text-[10.5px] opacity-70 tabular-nums">{fmtMin(min)}</span>}
      </span>
    </button>
  );
}

function BandRow({ it, data, bands, cols, onPick, onMenu }: { it: ScheduleItem; data: ScheduleWeek; bands: Map<string, WeekBand>; cols: string; onPick: (p: Pick, el: HTMLElement) => void; onMenu: (at: ContextMenuAt, id: string) => void }) {
  return (
    <div className="grid" style={{ gridTemplateColumns: cols }}>
      <div className="flex min-w-0 items-center gap-1.5 px-2 pt-1.5 text-[11.5px] text-fg-3" style={{ gridColumn: '1 / -1', paddingLeft: GUTTER + 6 }}>
        <KindIcon it={it} size={12} />
        <span translate="no" className={cx('max-w-[60%] shrink-0 truncate font-medium', it.enabled ? 'text-fg-2' : 'text-fg-3 line-through')}>
          {it.name}
        </span>
        <span className="min-w-0 truncate">· {it.when}</span>
      </div>
      <div />
      {data.days.map((d, i) => {
        const b = bands.get(`${it.id}\n${i}`);
        return (
          <button
            key={d.date}
            type="button"
            onClick={(e) => onPick({ kind: 'band', item: it, day: d, band: b }, e.currentTarget)}
            onContextMenu={(e) => (e.preventDefault(), onMenu({ x: e.clientX, y: e.clientY }, it.id))}
            onKeyDown={(e) => isMenuKey(e) && (e.preventDefault(), onMenu(menuKeyAt(e.currentTarget), it.id))}
            className="mx-1 my-1 flex h-5 min-w-0 items-center gap-1.5 rounded-md px-1.5 hover:bg-bg-2"
            title={b ? `${b.runs} ran${b.planned ? ` · ${b.planned} to come` : ''}` : undefined}
          >
            {b?.runs ? <ToneBar by={b.by} className="min-w-0 flex-1" /> : <span className={cx('h-0 min-w-0 flex-1 border-t', b?.planned ? 'border-dashed border-fg/30' : 'border-line')} />}
            {!!b?.runs && <span className="shrink-0 text-[11px] text-fg-2 tabular-nums">{b.runs}</span>}
            {!!b?.planned && <span className="shrink-0 text-[11px] text-fg-4 tabular-nums">+{b.planned}</span>}
          </button>
        );
      })}
    </div>
  );
}

function WeekGrid({
  data,
  items,
  shown,
  tally,
  onPick,
  onMenu,
  onSwipe,
}: {
  data: ScheduleWeek;
  items: Map<string, ScheduleItem>;
  shown: (id: string) => boolean;
  tally: Tally[];
  onPick: (p: Pick, el: HTMLElement) => void;
  onMenu: (at: ContextMenuAt, id: string) => void;
  onSwipe?: (dir: -1 | 1) => void;
}) {
  const n = data.days.length;
  const cols = `${GUTTER}px repeat(${n}, minmax(0, 1fr))`;
  const scroller = useRef<HTMLDivElement>(null);
  const scrolled = useRef(false);
  const [bandsOpen, setBandsOpen] = useState(true);
  const [, tick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => tick((x) => x + 1), 60_000);
    return () => clearInterval(t);
  }, []);
  const bandItems = data.items.filter((it) => it.band && shown(it.id));
  const bands = useMemo(() => new Map(data.bands.map((b) => [`${b.task}\n${b.day}`, b])), [data.bands]);
  // Each day's blocks, laid out in lanes.
  const columns = useMemo(
    () =>
      data.days.map((_, day) => {
        const blocks = [
          ...data.runs.filter((r) => r.day === day && shown(r.task)).map((r) => ({ item: { kind: 'run', run: r } as Entry, top: r.min * PX, bottom: r.min * PX + Math.max(MIN_BLOCK, r.mins * PX) })),
          ...data.next.filter((x) => x.day === day && shown(x.task)).map((x) => ({ item: { kind: 'next', next: x } as Entry, top: x.min * PX, bottom: x.min * PX + MIN_BLOCK })),
        ];
        return layLanes(blocks, n === 1 ? 4 : 3);
      }),
    [data, shown, n],
  );
  // Opened at the first run of the range (or at 07:00), an hour before it.
  useEffect(() => {
    if (scrolled.current || !scroller.current) return;
    const first = Math.min(7 * 60, ...data.runs.map((r) => r.min), ...data.next.map((x) => x.min));
    scroller.current.scrollTop = Math.max(0, (first - 60) * PX);
    scrolled.current = true;
  }, [data]);
  const todayAt = data.days.findIndex((d) => d.date === data.today);
  const nowMin = minuteIn(data.tz, data.now);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const touch = onSwipe
    ? {
        onTouchStart: (e: TouchEvent) => (swipe.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }),
        onTouchEnd: (e: TouchEvent) => {
          const s = swipe.current;
          swipe.current = null;
          if (!s) return;
          const dx = e.changedTouches[0].clientX - s.x;
          const dy = e.changedTouches[0].clientY - s.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx < 0 ? 1 : -1);
        },
      }
    : {};
  return (
    <div {...touch}>
      {/* The days: each with its cost (a phone's one day has them in the bar above). */}
      <div className={cx('grid border-b border-line', n === 1 && 'hidden')} style={{ gridTemplateColumns: cols }}>
        <div />
        {data.days.map((d, i) => {
          const today = d.date === data.today;
          const t = tally[i];
          const failed = byTone(t.by).failed;
          return (
            <div key={d.date} className="min-w-0 px-1.5 py-2 text-center">
              <div className="flex items-center justify-center gap-1.5">
                <span className={cx('text-[12px]', today ? 'text-accent' : 'text-fg-3')}>{fmtDate(d.date, { weekday: 'short' })}</span>
                <span className={cx('inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-[13px] font-semibold tabular-nums', today ? 'bg-accent text-white' : 'text-fg')}>
                  {fmtDate(d.date, { day: 'numeric' })}
                </span>
              </div>
              <div className="flex min-h-4 items-center justify-center gap-1.5 text-[11.5px] text-fg-3">
                {t.cost > 0 && <span title="What its runs cost">{money(t.cost)}</span>}
                {failed > 0 && <span className="text-err">{failed === 1 ? '1 failed' : `${failed} failed`}</span>}
              </div>
            </div>
          );
        })}
      </div>
      {/* What runs every few minutes, watchers and webhooks: one band a day. */}
      {bandItems.length > 0 && (
        <div className="border-b border-line pb-1">
          <button type="button" onClick={() => setBandsOpen((o) => !o)} aria-expanded={bandsOpen} className="flex w-full items-center gap-1.5 px-3 pt-1.5 text-[11.5px] text-fg-3 hover:text-fg">
            <ChevronDown size={13} className={cx('transition-transform', !bandsOpen && '-rotate-90')} />
            Every few minutes, watchers and webhooks · {bandItems.length}
          </button>
          {bandsOpen && bandItems.map((it) => <BandRow key={it.id} it={it} data={data} bands={bands} cols={cols} onPick={onPick} onMenu={onMenu} />)}
        </div>
      )}
      {/* The hours. */}
      <div ref={scroller} className={cx('relative overflow-y-auto overscroll-contain', n === 1 ? 'h-[62vh]' : 'h-[min(600px,62vh)]')}>
        <div className="relative grid" style={{ gridTemplateColumns: cols, height: 24 * HOUR }}>
          <div className="relative">
            {Array.from({ length: 23 }, (_, h) => (
              <span key={h} className="absolute right-1.5 -translate-y-1/2 text-[10.5px] text-fg-4 tabular-nums" style={{ top: (h + 1) * HOUR }}>
                {fmtHour(h + 1)}
              </span>
            ))}
          </div>
          {data.days.map((d, day) => (
            <div key={d.date} className={cx('relative border-l border-line', day === todayAt && 'bg-accent/4')}>
              {Array.from({ length: 23 }, (_, h) => (
                <span key={h} className="pointer-events-none absolute inset-x-0 border-t border-line/60" style={{ top: (h + 1) * HOUR }} />
              ))}
              {columns[day].placed.map((p) => (
                <Block key={entryOf(p.item).key} wide={n === 1} entry={p.item} top={p.top} height={p.height} lane={p.lane} lanes={p.lanes} items={items} onPick={onPick} onMenu={onMenu} />
              ))}
              {columns[day].crowds.map((c) => (
                <button
                  key={`c${c.top}`}
                  type="button"
                  onClick={(e) => onPick({ kind: 'crowd', entries: c.items }, e.currentTarget)}
                  className="absolute overflow-hidden rounded-md border border-line-2 bg-bg-2 px-1 text-center text-[11.5px] font-medium text-fg-2 hover:bg-bg-3"
                  style={{ top: c.top, height: Math.max(MIN_BLOCK, c.height) - 2, left: `calc(${(c.lane / c.lanes) * 100}% + 2px)`, width: `calc(${100 / c.lanes}% - 4px)` }}
                  title={`${c.items.length} more`}
                >
                  +{c.items.length}
                </button>
              ))}
              {day === todayAt && (
                <span className="pointer-events-none absolute inset-x-0 z-[1] h-0.5 bg-accent" style={{ top: nowMin * PX }}>
                  <span className="absolute -top-[3px] -left-[4px] h-2 w-2 rounded-full bg-accent" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- the month ---------------------------------------------------------------------------------------------------

function MonthGrid({ data, month, tally, onDay }: { data: ScheduleWeek; month: string; tally: Tally[]; onDay: (date: string) => void }) {
  return (
    <div>
      <div className="grid grid-cols-7 border-b border-line">
        {data.days.slice(0, 7).map((d) => (
          <div key={d.date} className="py-2 text-center text-[12px] text-fg-3">
            {fmtDate(d.date, { weekday: 'short' })}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {data.days.map((d, i) => {
          const today = d.date === data.today;
          const t = tally[i];
          const failed = byTone(t.by).failed;
          return (
            <button
              key={d.date}
              type="button"
              onClick={() => onDay(d.date)}
              title="Open its week"
              className={cx('flex min-h-[92px] min-w-0 flex-col gap-1 border-b border-line p-1.5 text-left hover:bg-bg-2', i % 7 && 'border-l', !d.date.startsWith(month) && 'opacity-45', today && 'bg-accent/4')}
            >
              <span className="flex items-center justify-between gap-1">
                <span className={cx('inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-[12.5px] font-semibold tabular-nums', today ? 'bg-accent text-white' : 'text-fg')}>
                  {fmtDate(d.date, { day: 'numeric' })}
                </span>
                {t.cost > 0 && <span className="truncate text-[11px] text-fg-3">{money(t.cost)}</span>}
              </span>
              <ToneBar by={t.by} />
              <span className="text-[11.5px] leading-snug text-fg-3">
                {t.runs > 0 && <span className="block truncate">{t.runs === 1 ? '1 ran' : `${t.runs} ran`}</span>}
                {failed > 0 && <span className="block truncate text-err">{failed === 1 ? '1 failed' : `${failed} failed`}</span>}
                {t.planned > 0 && <span className="block truncate text-fg-4">{t.planned} to come</span>}
                {t.often > 0 && (
                  <span className="block truncate text-fg-4" title="Runs to come of what repeats every few minutes">
                    +{t.often} repeats
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


export function shiftMonth(month: string, dir: number) {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + dir, 1)).toISOString().slice(0, 7);
}

type Mode = 'week' | 'month' | 'day';

export function ScheduleCalendar({ data, day, mode: shownMode, shown, actions, onMenu, onChange }: {
  data: ScheduleWeek;
  day: string;
  mode: Mode;
  shown: (id: string) => boolean;
  actions: ScheduleActions;
  onMenu: (at: ContextMenuAt, id: string) => void;
  onChange: (day: string, mode: Mode) => void;
}) {
  const [pick, setPick] = useState<Pick | null>(null);
  const anchor = useRef<HTMLElement | null>(null);
  const items = useMemo(() => new Map(data.items.filter((it) => shown(it.id)).map((it) => [it.id, it])), [data, shown]);
  useEffect(() => setPick(null), [data, shown]);
  const onPick = (p: Pick, el: HTMLElement) => {
    anchor.current = el;
    setPick(p);
  };
  const curMonth = day.slice(0, 7);
  const thisMonth = data.today.slice(0, 7);
  const shift = (dir: -1 | 1) => {
    const date = shownMode === 'month' ? `${shiftMonth(curMonth, dir)}-01` : addDate(day, (shownMode === 'day' ? 1 : 7) * dir);
    onChange(date, shownMode);
  };
  const toToday = () => onChange(data.today, shownMode);
  const atToday =
    shownMode === 'day' ? data.start === data.today : shownMode === 'month' ? curMonth === thisMonth : data.days.some((d) => d.date === data.today) && data.days.length === 7;
  const [prevLabel, nextLabel] = shownMode === 'day' ? ['Previous day', 'Next day'] : shownMode === 'month' ? ['Previous month', 'Next month'] : ['Previous week', 'Next week'];
  const label =
    shownMode === 'day'
      ? fmtDate(data.start, { weekday: 'long', day: 'numeric', month: 'long' })
      : shownMode === 'month'
        ? fmtDate(`${curMonth}-01`, { month: 'long', year: 'numeric' })
        : new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).formatRange(utc(data.start), utc(data.days[data.days.length - 1].date));
  // The range's totals (the month's own days only).
  const tally = tallies(data, shown);
  const total = tally
    .filter((_, i) => shownMode !== 'month' || data.days[i].date.startsWith(curMonth))
    .reduce((a, t) => ({ runs: a.runs + t.runs, failed: a.failed + byTone(t.by).failed, cost: a.cost + t.cost, planned: a.planned + t.planned }), { runs: 0, failed: 0, cost: 0, planned: 0 });

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-line bg-panel">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-1">
            <IconButton label={prevLabel} size="sm" onClick={() => shift(-1)}>
              <ChevronLeft size={16} />
            </IconButton>
            <IconButton label={nextLabel} size="sm" onClick={() => shift(1)}>
              <ChevronRight size={16} />
            </IconButton>
            <Button size="sm" variant="ghost" disabled={atToday} onClick={toToday}>
              Today
            </Button>
          </div>
          <h3 className="min-w-0 flex-1 truncate text-[14.5px] font-semibold tracking-tight">{label}</h3>
          {shownMode !== 'day' && (
            <Segmented
              size="sm"
              value={shownMode}
              onChange={(m) => onChange(day, m)}
              options={[
                { value: 'week', label: 'Week' },
                { value: 'month', label: 'Month' },
              ]}
            />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 border-b border-line px-3 py-1.5 text-[11.5px] text-fg-3 sm:px-4">
          <span className="text-fg-2">
            {total.runs === 1 ? '1 ran' : `${total.runs} ran`}
            {total.failed > 0 ? ` · ${total.failed} failed` : ''}
            {total.cost > 0 ? ` · ${money(total.cost)}` : ''}
            {total.planned > 0 ? ` · ${total.planned} to come` : ''}
          </span>
          <span className="flex-1" />
          {(['done', 'silent', 'needs', 'failed'] as Tone[]).map((k) => (
            <span key={k} className="inline-flex items-center gap-1">
              <span className={cx('h-[7px] w-[7px] rounded-full', DOT[k])} />
              {TONE_LABEL[k]}
            </span>
          ))}
          <span className="inline-flex items-center gap-1">
            <span className="h-[8px] w-[12px] rounded-[3px] border border-dashed border-fg/40" />
            To come
          </span>
          <span className="text-fg-4 max-sm:hidden">Times in {data.tz}</span>
        </div>
        {shownMode === 'month' ? (
          <MonthGrid
            data={data}
            month={curMonth}
            tally={tally}
            onDay={(date) => onChange(date, 'week')}
          />
        ) : (
          <WeekGrid data={data} items={items} shown={shown} tally={tally} onPick={onPick} onMenu={onMenu} onSwipe={shownMode === 'day' ? shift : undefined} />
        )}
        {data.capped && <div className="border-t border-line px-4 py-1.5 text-[12px] text-fg-3">Some runs to come are left out here: there are too many to draw.</div>}
      </section>

      <Popover anchor={anchor} open={!!pick} onClose={() => setPick(null)} width={pick?.kind === 'crowd' ? 280 : 320} sheet>
        {pick && <Detail pick={pick} data={data} items={items} actions={actions} onPick={(p) => setPick(p)} onClose={() => setPick(null)} />}
      </Popover>
    </>
  );
}
