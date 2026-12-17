// The program and roster filters count each other's results. They share one list on a computer and a phone.
import { useMemo, type ReactNode } from 'react';
import { BellRing, Bot, CalendarClock, CalendarDays, ChevronRight, Clock3, Globe, LayoutGrid, MessageSquare, Package, Pause, Shuffle, User } from 'lucide-react';
import { DEFAULT_ASSISTANT, type AgentActivity, type Assistant } from '@shared/assistants';
import { scheduleText } from '@shared/automations';
import type { SpaceView } from '@shared/spaces';
import { tierLabel } from '@shared/tiers';
import type { SessionSummary } from '@shared/types';
import { AgentIcon } from '../../components/AgentIcon';
import { cx } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { tr } from '../../i18n/runtime';
import { money, untilText } from '../../lib/format';
import { go } from '../../lib/nav';
import { useApp, useSessions } from '../../lib/store';
import { programName, programOf, type Program } from '../sessions/programs';
import { SpaceMark } from '../spaces/parts';
import { nextRunOf, statusOf } from './agentsState';
import { AssistantIcon } from './icons';
import { assistantTranslate } from './language';

type ProgramKey = Program | 'any';
type Filter = { key: string; label: string; icon: ReactNode; count: number; authored?: boolean };
type Row = { a: Assistant; activity?: AgentActivity; program: ProgramKey; sessions: SessionSummary[] };

export function rosterAddress(place: string, program: string, find = '', path = '/agents', schedules = false) {
  const q = new URLSearchParams();
  if (place !== 'all') q.set('place', place);
  if (program !== 'all') q.set('program', program);
  if (find) q.set('q', find);
  if (schedules) q.set('section', 'schedules');
  return q.size ? path + '?' + q : path;
}

export function useRoster(agents: Assistant[], activity: Record<string, AgentActivity> | null, spaces: SpaceView[] | null, query: URLSearchParams) {
  const defs = useApp((s) => s.boot?.acpAgents);
  const byKey = useSessions((s) => s.byKey);
  // Match Recent sessions and "Show them in the sidebar", including their exclusions.
  const sessions = useMemo(() => {
    const grouped = new Map<string, SessionSummary[]>();
    for (const session of Object.values(byKey)) {
      const id = session.extra?.assistant;
      if (typeof id !== 'string' || session.archived || session.subagentOf) continue;
      if (!grouped.has(id)) grouped.set(id, []);
      grouped.get(id)!.push(session);
    }
    for (const group of grouped.values()) group.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
    return grouped;
  }, [byKey]);
  // An agent may suggest a program, or leave that choice to the start page. In the latter case show
  // its latest session's program, explicitly labelled as history, without setting a preference.
  const programs = new Map<ProgramKey, string>([['all', 'All programs'], ['claude', 'Claude Code'], ['codex', 'Codex']]);
  for (const d of defs ?? []) programs.set(`acp:${d.id}`, d.name);
  const rows = agents.map((a): Row => {
    const list = sessions.get(a.id) ?? [];
    const program = a.agent ? programOf({ agent: a.agent, acpAgent: a.acpAgent }) : list.length ? programOf(list[0]) : 'any';
    if (program !== 'any' && !programs.has(program)) programs.set(program, programName(program, defs, a.agent ? undefined : list[0]?.acpName));
    return { a, activity: activity?.[a.id], program, sessions: list };
  });
  if (rows.some((r) => r.program === 'any')) programs.set('any', 'Any program');
  const find = query.get('q') ?? '';
  const words = find.trim().toLowerCase();
  const matches = rows.filter(({ a }) => !words || [a.name, a.description || a.instructions.slice(0, 160)].some((s) =>
    s.toLowerCase().includes(words) || (a.builtin && tr(s).toLowerCase().includes(words))));
  const program = Array.from(programs.keys()).find((k) => k === query.get('program')) ?? 'all';
  const inProgram = (r: Row) => program === 'all' || r.program === program;
  const base = matches.filter(inProgram);

  function option(key: string, label: string, icon: ReactNode, test: (r: Row) => boolean, authored = false) {
    return { key, label, icon, count: base.filter(test).length, authored, test };
  }
  const places = [
    option('all', 'All agents', <Bot size={16} />, () => true),
    option('mine', 'Your agents', <User size={16} />, (r) => !r.a.builtin),
    option('builtin', 'Built in', <Package size={16} />, (r) => !!r.a.builtin),
    option('scheduled', 'On a schedule', <CalendarClock size={16} />, (r) => !!r.activity?.schedules.some((s) => s.enabled)),
    option('request', 'When asked', <MessageSquare size={16} />, (r) => r.activity?.schedules.length === 0),
    option('paused', 'Paused', <Pause size={16} />, (r) => !!r.activity?.schedules.length && !r.activity.schedules.some((s) => s.enabled)),
  ];
  if (rows.some((r) => r.activity?.waiting) || query.get('place') === 'needs')
    places.push(option('needs', 'Needs you', <BellRing size={16} />, (r) => !!r.activity?.waiting));
  const projects = (spaces ?? []).filter((s) => agents.some((a) => a.projects?.includes(s.id)));
  const scope = projects.map((s) => option('project:' + s.id, s.name, <SpaceMark s={s} size={16} />, (r) => !!r.a.projects?.includes(s.id), true));
  if (projects.length || query.get('place') === 'everywhere')
    scope.unshift(option('everywhere', 'Everywhere', <Globe size={16} />, (r) => !r.a.builtin && !r.a.projects?.length));
  const place = [...places, ...scope].find((p) => p.key === query.get('place')) ?? places[0];
  const inPlace = matches.filter(place.test);
  const choices: Filter[] = Array.from(programs, ([key, label]) => ({
    key, label, authored: key !== 'all' && key !== 'any',
    icon: key === 'all' ? <LayoutGrid size={16} /> : <ProgramIcon program={key} name={label} />,
    count: key === 'all' ? inPlace.length : inPlace.filter((r) => r.program === key).length,
  }));
  const shown = inPlace.filter(inProgram).sort((x, y) => Number(!!x.a.builtin) - Number(!!y.a.builtin));
  return { places, scope, choices, place, program, programs, shown, sessions, find };
}

type Roster = ReturnType<typeof useRoster>;

function ProgramIcon({ program, name }: { program: ProgramKey; name: string }) {
  return program === 'any' ? <Shuffle size={15} className="shrink-0 text-fg-3" /> :
    <AgentIcon agent={program === 'claude' || program === 'codex' ? program : 'acp'} name={name} size={16} />;
}

export function AgentFilters({ roster, close, column }: { roster: Roster; close: () => void; column?: boolean }) {
  const { place, program, places, scope, choices } = roster;
  const pick = (url: string) => {
    close();
    go(url);
  };
  const buttons = (options: Filter[], byProgram = false) => options.map(({ key, label, icon, count, authored }) => {
    const selected = key === (byProgram ? program : place.key);
    return (
      <button key={key} type="button" data-nav-row={column} aria-pressed={selected}
        onClick={() => pick(byProgram ? rosterAddress(place.key, key, roster.find) : rosterAddress(key, program, roster.find))}
        className={column ? 'flex items-center text-left' : cx('flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-[13.5px] max-md:min-h-11',
          selected ? 'bg-accent-soft font-semibold text-accent' : 'text-fg-2 hover:bg-bg-2 hover:text-fg')}>
        <span aria-hidden data-nav-icon={column} className={column ? 'flex items-center justify-center' : 'flex w-5 shrink-0 justify-center'}>{icon}</span>
        <span translate={authored ? 'no' : undefined} title={label} className="min-w-0 flex-1 truncate">{label}</span>
        <span data-nav-count={column} className={column ? undefined : cx('tnum text-[12px]', !selected && 'text-fg-3')}>{count}</span>
      </button>
    );
  });
  const heading = column ? 'mt-4 mb-1 px-2.5 wrap-anywhere' : 'mx-2.5 mt-3.5 border-t border-line pt-3 pb-1 text-[13px] font-semibold text-fg-2';
  return (
    <nav aria-label="Places in Agents" className={column ? '[&>button+button]:mt-0.5' : 'space-y-0.5'}>
      {buttons(places)}
      <h2 data-nav-group={column} className={heading}>Programs</h2>
      {buttons(choices, true)}
      {scope.length > 0 && <>
        <h2 data-nav-group={column} className={heading}>Where they work</h2>
        {buttons(scope)}
      </>}
      <div className={column ? 'h-4' : 'mx-2.5 my-3 border-t border-line'} />
      <button type="button" data-nav-row={column} onClick={() => pick('/agents/schedules')} className={column ? 'flex items-center text-left wrap-anywhere' : 'flex h-9 w-full items-center gap-3 rounded-lg px-3 text-[13.5px] text-fg-2 hover:bg-bg-2 hover:text-fg'}>
        <CalendarDays data-nav-icon={column} size={16} />Schedules
      </button>
    </nav>
  );
}

export function AgentStatus({ a, activity }: { a: Assistant; activity?: AgentActivity }) {
  if (!activity) return <span className="text-fg-3">—</span>;
  const s = statusOf(a, activity);
  const color = { work: 'text-info', need: 'text-warn', stop: 'text-err', idle: 'text-fg-3' };
  return (
    <span className={cx('inline-flex items-center gap-1.5 text-[12.5px] font-medium', color[s.tone])}>
      <span className={cx('size-[7px] shrink-0 rounded-full bg-current', s.tone === 'idle' && 'opacity-65')} />
      {s.label}
    </span>
  );
}

export function AgentScope({ a, spaces }: { a: Assistant; spaces: SpaceView[] | null }) {
  const names = a.projects?.map((id) => spaces?.find((s) => s.id === id)?.name ?? tr('A project')).join(', ');
  return <span translate={names ? 'no' : undefined} title={names} className="block truncate text-[12px] text-fg-3">{names || 'Everywhere'}</span>;
}

function Schedule({ activity }: { activity?: AgentActivity }) {
  if (!activity) return <span>—</span>;
  const running = activity.schedules.filter((s) => s.enabled);
  const next = nextRunOf(activity);
  const Icon = running.length ? CalendarClock : activity.schedules.length ? Pause : Clock3;
  const text = !activity.schedules.length ? 'When asked' : !running.length ? 'Paused' :
    running.length > 1 ? `${running.length} schedules` : scheduleText(running[0].schedule, undefined, LOCALE);
  return (
    <>
      <Icon size={15} className="shrink-0 text-fg-3 @max-[380px]:hidden" />
      <span className="min-w-0">
        <span className="block [overflow-wrap:anywhere]">{text}</span>
        {next && <span className="block text-[12px] text-fg-3">{`Next ${untilText(next)}`}</span>}
      </span>
    </>
  );
}

const columns = 'grid items-center gap-x-3 px-3 @[660px]:grid-cols-[minmax(0,1.38fr)_minmax(0,1fr)_minmax(0,1.18fr)_minmax(0,.83fr)_18px] @[660px]:px-4';

export function AgentList({ roster, spaces, open }: { roster: Roster; spaces: SpaceView[] | null; open: (id: string, schedules?: boolean) => void }) {
  return (
    <div className="overflow-hidden rounded-[13px] border border-line bg-sidebar">
      <div className={cx(columns, 'border-b border-line bg-bg py-2.5 text-[12px] font-medium text-fg-3 @max-[660px]:hidden')}>
        <span>Agent / project</span><span>Runs on</span><span>Schedule</span><span>Status</span>
      </div>
      <ul className="divide-y divide-line">
        {roster.shown.map(({ a, activity, sessions, program }) => {
          const name = roster.programs.get(program)!;
          const inbox = activity?.inbox;
          return (
            <li key={a.id} className={cx(columns, 'group relative min-h-[72px] gap-y-2 py-3 hover:bg-bg-2 @max-[660px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]')}>
              <button type="button" onClick={() => open(a.id)} aria-describedby={`program-${a.id} status-${a.id}`}
                className="flex min-w-0 items-center gap-2.5 text-left after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-accent focus-visible:after:ring-inset">
                <AssistantIcon icon={a.icon} size={19} />
                <span className="min-w-0">
                  <span id={`agent-${a.id}`} translate={assistantTranslate(a)} title={a.description || a.instructions.slice(0, 160)} className="relative line-clamp-2 text-[14px] leading-snug font-semibold tracking-tight [overflow-wrap:anywhere]">{a.name}</span>
                  {a.builtin ? (
                    <span className="block truncate text-[12px] text-fg-3">
                      <span>Built in</span>{a.id === DEFAULT_ASSISTANT && <span> · the default</span>}
                    </span>
                  ) : <AgentScope a={a} spaces={spaces} />}
                </span>
              </button>
              <span id={`program-${a.id}`} className="pointer-events-none min-w-0">
                <span className="flex items-center gap-1.5 text-[13px] font-medium">
                  <span aria-hidden><ProgramIcon program={program} name={name} /></span>
                  <span translate={program === 'any' ? undefined : 'no'} className="truncate">{name}</span>
                </span>
                <span className="block pl-[22px] text-[12px] text-fg-3 [overflow-wrap:anywhere]">
                  {!a.agent && sessions.length > 0 && <><span>Last session</span> · </>}
                  {a.tier || !a.model ? tierLabel(a.tier) : <span translate="no">{a.model}</span>}
                </span>
              </span>
              <button type="button" title="Schedules" aria-describedby={`agent-${a.id}`} onClick={() => open(a.id, true)}
                className="relative flex min-h-10 min-w-0 items-center gap-1.5 rounded-md text-left text-[12.5px] text-fg-2 hover:text-accent @max-[660px]:justify-end @max-[660px]:text-right">
                <Schedule activity={activity} />
              </button>
              <span id={`status-${a.id}`} className="pointer-events-none flex min-w-0 flex-col items-start text-[12px] leading-[1.35] [overflow-wrap:anywhere] text-fg-3 @max-[660px]:col-start-2 @max-[660px]:row-start-1 @max-[660px]:items-end @max-[660px]:text-right">
                <AgentStatus a={a} activity={activity} />
                <span>{sessions.length === 1 ? '1 session' : `${sessions.length} sessions`}</span>
                {activity && activity.monthUsd > 0 && (
                  <span>{money(activity.monthUsd)} this month{a.budgetUsd ? ` of ${money(a.budgetUsd)}` : ''}</span>
                )}
                {inbox && !!(inbox.queued || inbox.sent) && <span className="text-accent">{inbox.queued ? `${inbox.queued} in its inbox` : 'answering a message'}</span>}
              </span>
              <ChevronRight aria-hidden size={16} className="pointer-events-none text-fg-3 group-hover:text-accent @max-[660px]:hidden" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
