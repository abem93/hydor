import { useEffect, useState } from 'react';
import { Activity, ArrowLeft, Boxes, CalendarDays, ChevronLeft, ChevronRight, Clock3, Folder, Inbox, List, Pause } from 'lucide-react';
import { addDate, type ScheduleWeek } from '@shared/schedules';
import { spaceColor, type SpaceView } from '@shared/spaces';
import { cx, IconButton } from '../../components/ui';
import { api } from '../../lib/api';
import { NavPane } from '../layout/SideColumn';
import { fmtDate, monthRange, shiftMonth, tallies } from './ScheduleCalendar';
import { ranges } from './ScheduleLists';
import { inRange, matchesSource, type Range, type Schedule, type Source, type View } from './scheduleRows';

export const sources = { all: 'All types', task: 'Tasks', agent: 'Agents', app: 'Apps', board: 'Boards', watch: 'Watchers', webhook: 'Webhooks' };
const icons = { all: List, attention: Inbox, paused: Pause, triggers: Activity };

function MiniCalendar({ day, today, onDay, pool, revision }: {
  day: string;
  today: string;
  onDay: (date: string) => void;
  pool: Schedule[];
  revision: number;
}) {
  const [month, setMonth] = useState(day.slice(0, 7));
  const [data, setData] = useState<ScheduleWeek>();
  const { start, days } = monthRange(month);
  useEffect(() => {
    const controller = new AbortController();
    api<ScheduleWeek>(`/api/automations/week?start=${start}&days=${days}`, { signal: controller.signal })
      .then((res) => { if (!controller.signal.aborted) setData(res); }, () => {});
    return () => controller.abort();
  }, [start, days, revision]);
  const shown = new Set(pool.map((it) => it.id));
  const counts = data?.start === start ? tallies(data, (id) => shown.has(id)) : [];
  return (
    <div className="scCal">
      <div className="scLine">
        <strong>{fmtDate(month + '-01', { month: 'long', year: 'numeric' })}</strong>
        <div>
          <IconButton size="sm" label="Previous month" onClick={() => setMonth(shiftMonth(month, -1))}><ChevronLeft size={16} /></IconButton>
          <IconButton size="sm" label="Next month" onClick={() => setMonth(shiftMonth(month, 1))}><ChevronRight size={16} /></IconButton>
        </div>
      </div>
      <div className="scDates">
        {Array.from({ length: 7 }, (_, i) => <span key={i}>{fmtDate(addDate(start, i), { weekday: 'narrow' })}</span>)}
        {Array.from({ length: days }, (_, i) => {
          const date = addDate(start, i);
          const t = counts[i];
          const count = t && t.runs + t.planned + t.often;
          const issue = t && (t.by.failed || t.by.error || t.by.blocked || t.by.partial);
          const label = fmtDate(date, { dateStyle: 'full' });
          return (
            <button
              key={date} type="button" aria-pressed={day === date} aria-current={date === today ? 'date' : undefined}
              aria-label={label} title={label} onClick={() => onDay(date)}
              className={cx('scDay', !date.startsWith(month) && 'outside', date === today && 'today')}
            >
              {fmtDate(date, { day: 'numeric' })}
              {!!count && <i className={issue ? 'bg-warn' : 'bg-fg-3'} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ScheduleSidebar({ desktop, day, today, tz, pool, items, projects, project, source, range, view, revision, onDay, onRange, onProject, onSource, onCalendar, onBack }: {
  desktop: boolean;
  day: string;
  today: string;
  tz: string;
  pool: Schedule[];
  items: Schedule[];
  projects: SpaceView[];
  project?: string;
  source: Source;
  range: Range;
  view: View;
  revision: number;
  onDay: (date: string) => void;
  onRange: (range: Range) => void;
  onProject: (id?: string) => void;
  onSource: (source: Source) => void;
  onCalendar: () => void;
  onBack: () => void;
}) {
  const column = desktop || undefined;
  const heading = desktop ? 'mb-0.5 px-2.5' : 'scSection';
  const filters = (
    <aside data-nav-list={column} className={cx('scSide', desktop && 'h-full min-h-0 w-full')} aria-label="Calendar and filters">
      <button type="button" className="scBackRow scLink" onClick={onBack}><ArrowLeft size={16} />Back</button>
      <MiniCalendar key={day} day={day} today={today} onDay={onDay} pool={pool} revision={revision} />
      <div className="scGroup">
        <h3 data-nav-group={column} className={heading}>Manage</h3>
        {(Object.keys(ranges) as Range[]).map((id) => {
          const Icon = icons[id];
          return (
            <button type="button" data-nav-row={column} className="scSideLink" key={id} onClick={() => onRange(id)} aria-pressed={view === 'agents' && range === id}>
              <Icon data-nav-icon={column} size={16} className={id === 'attention' ? 'text-warn' : 'text-fg-3'} />
              <span>{ranges[id]}</span><small data-nav-count={column}>{pool.filter((it) => inRange(it, id)).length}</small>
            </button>
          );
        })}
        <button type="button" data-nav-row={column} className="scSideLink" aria-pressed={view === 'calendar'} onClick={onCalendar}>
          <CalendarDays data-nav-icon={column} size={16} className="text-fg-3" />Calendar
        </button>
        <select className="mt-1 w-full rounded-lg border border-line bg-bg p-2 text-[12.5px] text-fg-2" value={source} aria-label="Schedule type" onChange={(e) => onSource(e.target.value as Source)}>
          {(Object.keys(sources) as Source[]).filter((s) => s === 'all' || s === source || items.some((it) => matchesSource(it, s))).map((s) => <option key={s} value={s}>{sources[s]}</option>)}
        </select>
      </div>
      <div className="scGroup">
        <h3 data-nav-group={column} className={heading}>Projects</h3>
        <button type="button" data-nav-row={column} className="scSideLink" onClick={() => onProject()} aria-pressed={!project}>
          <Boxes data-nav-icon={column} size={16} className="text-fg-3" />All projects<small data-nav-count={column}>{items.length}</small>
        </button>
        {projects.map((s) => {
          const count = items.filter((it) => it.projects.includes(s)).length;
          if (!count && project !== s.id) return null;
          return (
            <button key={s.id} type="button" data-nav-row={column} className="scSideLink" aria-pressed={project === s.id} onClick={() => onProject(s.id)}>
              <Folder data-nav-icon={column} size={16} style={{ color: spaceColor(s) }} /><span className="truncate" title={s.name} translate="no">{s.name}</span><small data-nav-count={column}>{count}</small>
            </button>
          );
        })}
      </div>
      <div className="scFoot"><Clock3 size={14} /><span translate="no">{tz}</span></div>
    </aside>
  );
  return desktop ? <NavPane className="@container">{filters}</NavPane> : filters;
}
