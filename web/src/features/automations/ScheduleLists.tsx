import { Fragment, type ReactNode } from 'react';
import {
  Activity, AppWindow, CalendarClock, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, CircleAlert, Clock3,
  Eye, Inbox, LayoutDashboard, MessageSquare, MinusCircle, Pause, Plus, Repeat, Webhook,
} from 'lucide-react';
import { OUTCOME_LABEL, TRIGGER_LABEL, type RunStatus } from '@shared/automations';
import { addDate, mondayOf, type ScheduleWeek } from '@shared/schedules';
import { AgentIcon } from '../../components/AgentIcon';
import { cx, IconButton, Switch } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { tr } from '../../i18n/runtime';
import { duration } from '../../lib/format';
import { go } from '../../lib/nav';
import { useApp } from '../../lib/store';
import { AssistantIcon } from '../assistants/icons';
import { isMenuKey, type ContextMenuAt } from '../pages/common/menus';
import { fmtDate, menuKeyAt } from './ScheduleCalendar';
import { failedStart, isTrigger, type Range, type Schedule, type ScheduleActions, type ScheduleRow } from './scheduleRows';
import { localTime } from './parts';

export const ranges = { all: 'All schedules', attention: 'Needs attention', triggers: 'Event triggers', paused: 'Paused' };
export type Outcome = RunStatus | 'all';

export function Status({ status }: { status: RunStatus | 'paused' | 'active' | 'upcoming' }) {
  const Icon = {
    running: Activity, done: CheckCircle2, silent: MinusCircle, blocked: Inbox, partial: Inbox,
    error: CircleAlert, failed: CircleAlert, paused: Pause, upcoming: Clock3, active: CheckCircle2,
  }[status];
  const label = status === 'paused' ? 'Paused' : status === 'active' ? 'Active' : status === 'upcoming' ? 'Upcoming' : OUTCOME_LABEL[status];
  return <span className="scBadge" data-state={status}><Icon size={14} />{label}</span>;
}

function scheduleStatus(it: Schedule) {
  if (!it.enabled) return 'paused';
  if (failedStart(it) || it.task.check?.ok === false) return 'error';
  const status = it.last?.status;
  return status && status !== 'done' && status !== 'silent' ? status : 'active';
}

export function Avatar({ item: it }: { item: Schedule }) {
  const Icon = it.board ? LayoutDashboard : it.app ? AppWindow : it.task.kind === 'message' ? MessageSquare : it.kind === 'watch' ? Eye : it.kind === 'webhook' ? Webhook : CalendarClock;
  const tones = ['text-accent', 'text-info', 'text-ok', 'text-claude', 'text-codex', 'text-warn'];
  const id = it.agent?.id ?? it.source;
  const hue = [...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length;
  return <span className={cx('scAvatar', tones[hue])}>{it.agent ? <AssistantIcon icon={it.agent.icon ?? 'bot'} plain size={18} /> : <Icon size={18} />}</span>;
}

export function Owner({ item: it }: { item: Schedule }) {
  const name = it.agent?.name ?? it.app?.name ?? it.board?.name;
  if (name) return <span translate="no">{name}</span>;
  return it.task.kind === 'message' ? 'Scheduled messages' : it.app ? 'App' : 'Scheduled tasks';
}

export function Program({ item: it }: { item: Schedule }) {
  const { agent, acpAgent } = it.task;
  const acp = useApp((s) => s.boot?.acpAgents?.find((a) => a.id === acpAgent)?.name);
  if (it.board || it.app || it.task.kind === 'message') return null;
  const name = agent === 'claude' ? 'Claude Code' : agent === 'codex' ? 'Codex' : acp ?? acpAgent ?? 'ACP';
  return <span className="inline-flex items-center gap-1 text-[11.5px] text-fg-3" translate="no"><AgentIcon agent={agent} name={name} size={13} />{name}</span>;
}

function relative(date: string, today: string) {
  return date === today ? 'Today' : date === addDate(today, 1) ? 'Tomorrow' : date === addDate(today, -1) ? 'Yesterday' : null;
}

function DateStrip({ day, onDay }: { day: string; onDay: (date: string) => void }) {
  return (
    <div className="scStrip">
      {Array.from({ length: 7 }, (_, i) => {
        const d = addDate(mondayOf(day), i);
        return (
          <button key={d} type="button" onClick={() => onDay(d)} aria-label={fmtDate(d, { dateStyle: 'full' })} aria-pressed={d === day}>
            <small>{fmtDate(d, { weekday: 'short' })}</small><b>{fmtDate(d, { day: 'numeric' })}</b>
          </button>
        );
      })}
    </div>
  );
}

export function ScheduleLists({ view, data, rows, selected, groups, range, outcome, actions, triggers, onRange, onOutcome, onSelect, onMenu, onDay, onCalendar, onNew, empty }: {
  view: 'agenda' | 'agents' | 'history';
  data: ScheduleWeek;
  rows: ScheduleRow[];
  selected?: string;
  groups: Map<string, Schedule[]>;
  range: Range;
  outcome: Outcome;
  actions: ScheduleActions;
  triggers: number;
  onRange: (range: Range) => void;
  onOutcome: (outcome: Outcome) => void;
  onSelect: (key: string) => void;
  onMenu: (at: ContextMenuAt, id: string) => void;
  onDay: (date: string) => void;
  onCalendar: () => void;
  onNew: (agent: string) => void;
  empty: ReactNode;
}) {
  const { today, tz, start: day, now } = data;
  const clock = new Intl.DateTimeFormat(LOCALE, { timeZone: tz, hour: 'numeric', minute: '2-digit' });
  const pick = (key: string, it: Schedule) => ({
    'aria-pressed': selected === key,
    onClick: () => onSelect(key),
    onContextMenu: (e: React.MouseEvent) => {
      e.preventDefault();
      onMenu({ x: e.clientX, y: e.clientY }, it.id);
    },
    onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (isMenuKey(e)) {
        e.preventDefault();
        onMenu(menuKeyAt(e.currentTarget), it.id);
      }
    },
  });
  if (view === 'agents') return (
    <>
      <div className="scDateBar">
        <h2>{ranges[range]} <small>{rows.length}</small></h2>
        {range !== 'all' && <button type="button" className="scLink" onClick={() => onRange('all')}>Show all</button>}
      </div>
      {!rows.length && empty}
      {[...groups].map(([key, list]) => {
        const first = list[0];
        const projects = [...new Set(list.flatMap((it) => it.projects.map((s) => s.name)))];
        return (
          <section key={key} className="scAgentBlock">
            <div className="scAgentHead">
              <Avatar item={first} />
              {first.agent || first.app || first.board ? (
                <button type="button" className="min-w-0 text-left hover:underline" onClick={() => go(first.edit)}><b><Owner item={first} /></b></button>
              ) : <b><Owner item={first} /></b>}
              {first.agent && list.every((it) => it.task.agent === first.task.agent && it.task.acpAgent === first.task.acpAgent) && <Program item={first} />}
              <small translate="no" className="min-w-0 truncate" title={projects.join(', ')}>{projects.join(', ')}</small>
              {first.agent && <IconButton size="sm" label={tr(`New schedule for ${first.agent.name}`)} onClick={() => onNew(first.agent!.id)}><Plus size={16} /></IconButton>}
            </div>
            {list.map((it) => (
              <div key={it.id} className="scRule" data-picked={selected === it.id}>
                <button type="button" className="scRuleName" {...pick(it.id, it)}>
                  <span className="scLabel">
                    <strong translate="no">{it.name}</strong>
                    <small>{it.when}</small>
                    {(it.last || it.enabled && !!it.nextAt && !isTrigger(it)) && (
                      <small>
                        {it.enabled && !!it.nextAt && !isTrigger(it) && <span>Next run · {localTime(it.nextAt, tz)}</span>}
                        {it.last && <span>{it.enabled && !!it.nextAt && !isTrigger(it) && ' · '}Last run · {localTime(it.last.at, tz)}</span>}
                      </small>
                    )}
                  </span>
                  <Status status={scheduleStatus(it)} />
                </button>
                <Switch className="mr-3" disabled={actions.busy(it)} on={it.enabled} onChange={() => actions.toggle(it)} label={it.enabled ? tr(`Pause ${it.name}`) : tr(`Resume ${it.name}`)} />
              </div>
            ))}
          </section>
        );
      })}
    </>
  );

  if (view === 'history') {
    // Group by server day even when the browser's own clock is in another time zone.
    const date = new Intl.DateTimeFormat('sv-SE', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' });
    return (
      <>
        <div className="scDateBar">
          <h2>Run history</h2>
          <select aria-label="Run status" value={outcome} onChange={(e) => onOutcome(e.target.value as Outcome)}>
            <option value="all">All outcomes</option>
            {Object.entries(OUTCOME_LABEL).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        {!rows.length && empty}
        {rows.map(({ item, run, key, at }, i) => {
          const d = date.format(at);
          const r = run!;
          return (
            <Fragment key={key}>
              {(!i || date.format(rows[i - 1].at) !== d) && (
                <div className="scSection">{relative(d, today) ?? fmtDate(d, { weekday: 'long' })}<span>{fmtDate(d, { dateStyle: 'medium' })}</span></div>
              )}
              <button type="button" className="scRun" {...pick(key, item)}>
                <span className="scClock">{clock.format(at)}</span>
                <span className="scLabel">
                  <strong translate="no">{item.name}</strong>
                  <small>
                    <Owner item={item} /> · {r.dry ? 'Test without sending' : TRIGGER_LABEL[r.trigger]}
                    {r.endedAt && <> · {duration(r.endedAt - r.startedAt)}</>}
                  </small>
                </span>
                <Status status={r.status} />
              </button>
            </Fragment>
          );
        })}
        {!!rows.length && <p className="mt-4 text-xs text-fg-3">Up to 50 recent runs per schedule.</p>}
      </>
    );
  }

  const rel = relative(day, today);
  const timed = rows.filter((r) => !r.band);
  const upcoming = timed.find((r) => !r.run);
  const live = day === today && <div className="scNow"><b>{clock.format(now)}</b><i /><span>Now</span></div>;
  return (
    <>
      <div className="scDateBar">
        <div>
          <h2>{rel ?? fmtDate(day, { weekday: 'long' })}</h2>
          <span>{fmtDate(day, { weekday: rel ? 'short' : undefined, month: 'short', day: 'numeric', year: day.slice(0, 4) !== today.slice(0, 4) ? 'numeric' : undefined })}</span>
        </div>
        <div>
          <IconButton size="sm" label="Open calendar" onClick={onCalendar}><CalendarDays size={16} /></IconButton>
          <IconButton size="sm" label="Previous day" onClick={() => onDay(addDate(day, -1))}><ChevronLeft size={16} /></IconButton>
          <button className="scToday" type="button" onClick={() => onDay(today)}>Today</button>
          <IconButton size="sm" label="Next day" onClick={() => onDay(addDate(day, 1))}><ChevronRight size={16} /></IconButton>
        </div>
      </div>
      <DateStrip day={day} onDay={onDay} />
      {!rows.length && empty}
      {!!timed.length && (
        <div className="scTimeline">
          {timed.map(({ key, at, item, run }) => (
            <Fragment key={key}>
              {key === upcoming?.key && live}
              <button type="button" className={cx('scEvent', !run && 'future')} data-state={run?.status} {...pick(key, item)}>
                <time dateTime={new Date(at!).toISOString()}>{clock.format(at)}</time>
                <span className="scPoint" />
                <span className="scEventBody">
                  <Avatar item={item} />
                  <span className="scLabel">
                    <strong translate="no">{item.name}</strong>
                    <small><Owner item={item} /> · {item.when}{run && run.trigger !== 'schedule' && <> · {TRIGGER_LABEL[run.trigger]}</>}</small>
                  </span>
                  {day === today && key === upcoming?.key ? <span className="scNext">Up next</span> : <Status status={run?.status ?? 'upcoming'} />}
                </span>
              </button>
            </Fragment>
          ))}
          {!upcoming && live}
        </div>
      )}
      {rows.filter((r) => r.band).map(({ item, key, band }) => (
        <button key={key} className="scRun" type="button" {...pick(key, item)}>
          <Repeat size={16} />
          <span className="scLabel">
            <strong translate="no">{item.name}</strong>
            <small>{item.when} · {band!.runs} ran · {band!.planned} to come</small>
          </span>
          <Status status={scheduleStatus(item)} />
        </button>
      ))}
      {data.capped && <p className="text-xs text-fg-3">Some runs to come are left out here: there are too many to draw.</p>}
      {triggers > 0 && (
        <button type="button" className="scTriggers" onClick={() => onRange('triggers')}>
          <Activity size={16} />{triggers === 1 ? '1 event trigger' : `${triggers} event triggers`}<span>View <ChevronRight size={15} /></span>
        </button>
      )}
    </>
  );
}
