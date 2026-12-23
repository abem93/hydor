// /agents/schedules has its own navigation. The calendar knows when things happen,
// /api/tasks supplies the definitions for the inspector and the in-place editor.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowLeft, Bot, Calendar, CalendarClock, Copy, History, LayoutDashboard, MonitorUp, PanelLeft, Pause, Pencil, Play, Plus, Search, Trash2, X,
} from 'lucide-react';
import { scheduleText, type ScheduledTask, type TaskDraft, type TaskSchedule } from '@shared/automations';
import { mondayOf, type ScheduleItem } from '@shared/schedules';
import { Button, cx, IconButton, Throbber, useConfirm, useIsMobile, useMediaQuery } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { tr } from '../../i18n/runtime';
import { del, enc, post } from '../../lib/api';
import { go, openSession } from '../../lib/nav';
import { toast, toastError, useApp, useUI } from '../../lib/store';
import { loadActivity, scheduleDraft } from '../assistants/agentsState';
import { useAssistantsState } from '../assistants/state';
import { BackButton, NavButton } from '../layout/PageHeader';
import { useNavWidth } from '../layout/SideColumn';
import { WorkspaceSearch } from '../layout/WorkspaceBar';
import { ContextMenu, type ContextMenuAt, type MenuEntry } from '../pages/common/menus';
import { draftOf, TaskEditor } from '../settings/TasksSettings';
import { useSpaces } from '../spaces/state';
import { openMoveDialog } from './MoveHost';
import { useMoveTargets } from './moveTargets';
import { defaultMode, lastAgent } from './Templates';
import { monthRange, ScheduleCalendar } from './ScheduleCalendar';
import { ScheduleInspector } from './ScheduleInspector';
import { ScheduleLists, type Outcome } from './ScheduleLists';
import { ScheduleSidebar, sources } from './ScheduleSidebar';
import {
  agendaRows, canCopy, groupSchedules, historyRows, inRange, isTrigger, matchesSource, scheduleProjects, selectedRow,
  type Range, type Schedule, type ScheduleActions, type Source, type View,
} from './scheduleRows';
import { useScheduleRuns, useSchedules } from './useSchedules';
import './schedules.css';

type CalendarMode = 'week' | 'month' | 'day';
type Editor = { task: ScheduledTask | null; initial?: TaskDraft; title?: string };
const views = [
  { id: 'agenda', label: 'Agenda', icon: Calendar },
  { id: 'agents', label: 'By agent', icon: Bot },
  { id: 'history', label: 'History', icon: History },
] as const;

function queryFor(mode: CalendarMode, date: string | null) {
  if (mode === 'month' && date) {
    const { start, days } = monthRange(date.slice(0, 7));
    return `start=${start}&days=${days}`;
  }
  if (mode === 'week') return date ? `start=${mondayOf(date)}&days=7` : 'days=7';
  return date ? `start=${date}&days=1` : 'days=1';
}

function menuOf(it: Schedule, actions: ScheduleActions): MenuEntry[] {
  const busy = actions.busy(it);
  return [
    { label: 'Edit', icon: <Pencil size={14} />, run: () => actions.edit(it) },
    canCopy(it) && { label: 'Duplicate', icon: <Copy size={14} />, run: () => actions.duplicate(it) },
    !it.board && { label: it.task.kind === 'message' ? 'Send now' : 'Run now', disabled: busy || it.last?.status === 'running', icon: <Play size={14} />, run: () => actions.run(it) },
    { label: it.enabled ? 'Pause' : 'Resume', disabled: busy, icon: it.enabled ? <Pause size={14} /> : <Play size={14} />, run: () => actions.toggle(it) },
    actions.move && !it.board && !it.posts && { label: 'Move to another machine…', icon: <MonitorUp size={14} />, run: () => actions.move!(it) },
    '-',
    it.board
      ? { label: 'Stop it on its board', icon: <LayoutDashboard size={14} />, run: () => go(it.edit) }
      : { label: 'Delete…', icon: <Trash2 size={14} />, disabled: busy, danger: true, run: () => actions.remove(it) },
  ];
}

export function SchedulesView() {
  const agents = useAssistantsState();
  const spaces = useSpaces();
  const boot = useApp((s) => s.boot);
  const mobile = useIsMobile();
  const wide = useMediaQuery('(min-width: 1150px)');
  const sideOpen = useUI((s) => s.sideOpen);
  const sidebar = wide && sideOpen;
  const { width } = useNavWidth();
  // The list and details share one column when the space beside the filters is narrow.
  const compact = useMediaQuery(`(max-width: ${839 + (sidebar ? width : 0)}px)`);
  const [view, setView] = useState<View>('agents');
  const [date, setDate] = useState<string | null>(null);
  const [mode, setMode] = useState<CalendarMode>('week');
  const [range, setRange] = useState<Range>('all');
  const [source, setSource] = useState<Source>('all');
  const [outcome, setOutcome] = useState<Outcome>('all');
  const [projectId, setProjectId] = useState<string>();
  const [search, setSearch] = useState('');
  const [searching, setSearching] = useState(false);
  const [selection, setSelection] = useState<string | null>(null);
  const [editor, setEditor] = useState<(Editor & { key: number }) | null>(null);
  const editorKey = useRef(0);
  const [detail, setDetail] = useState(false);
  const [nav, setNav] = useState(false);
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [menu, setMenu] = useState<{ at: ContextMenuAt; id: string } | null>(null);
  const [confirm, confirmNode] = useConfirm();
  const main = useRef<HTMLElement>(null);
  const panel = useRef<HTMLElement>(null);
  const find = useRef<HTMLInputElement>(null);
  const back = useRef<HTMLElement | null>(null);
  const pending = useRef<string | null>(null);
  const others = useMoveTargets().length > 0;
  const calendarMode = mobile ? 'day' : mode;
  const { result, ready, refresh, revision, error } = useSchedules(queryFor(view === 'calendar' || view === 'agents' ? calendarMode : 'day', date));
  const data = result?.data;
  const project = spaces?.find((s) => s.id === projectId);
  const day = date ?? data?.today;
  const items = useMemo(() => {
    const list: Schedule[] = [];
    if (!result) return list;
    const tasks = new Map(result.tasks.map((t) => [t.id, t]));
    for (const it of result.data.items) {
      const task = tasks.get(it.id);
      if (!task) continue;
      const scope = agents?.assistants.find((a) => a.id === it.agent?.id)?.projects;
      list.push({ ...it, task, when: scheduleText(task.schedule, result.data.tz, LOCALE), projects: scheduleProjects(task, spaces ?? [], scope) });
    }
    return list;
  }, [result, agents, spaces]);
  const pool = useMemo(() => {
    const q = search.trim().toLocaleLowerCase(LOCALE);
    return items.filter((it) => matchesSource(it, source) && (!project || it.projects.includes(project)) &&
      (!q || [it.name, it.when, tr(it.when), it.agent?.name, it.app?.name, it.board?.name, it.task.prompt, ...it.projects.map((s) => s.name)]
        .some((s) => s?.toLocaleLowerCase(LOCALE).includes(q))));
  }, [items, project, search, source]);
  const filtered = useMemo(() => pool.filter((it) => inRange(it, range)), [pool, range]);
  const byId = useMemo(() => new Map(filtered.map((it) => [it.id, it])), [filtered]);
  const shown = useCallback((id: string) => byId.has(id), [byId]);
  const groups = useMemo(() => groupSchedules(filtered), [filtered]);
  const history = useScheduleRuns(view === 'history' ? filtered.filter((it) => it.last).map((it) => it.id).sort() : [], revision);
  const rows = useMemo(() => {
    if (!ready || !data || view === 'calendar') return [];
    if (view === 'agenda') return agendaRows(data, byId);
    if (view === 'history') return historyRows(history.runs ?? [], byId, outcome);
    return [...groups.values()].flat().map((item) => ({ item, key: item.id }));
  }, [ready, data, view, byId, history.runs, outcome, groups]);
  const selected = selectedRow(rows, selection, view === 'agenda');
  const recent = useScheduleRuns(view !== 'history' && selected?.item.last && !editor ? [selected.item.id] : [], revision);
  const loading = !ready || view === 'history' && !history.runs;
  const showDetail = !!editor || (detail && !!selected);
  const menuItem = menu && byId.get(menu.id);

  useEffect(() => {
    if (!ready || loading) return;
    if (pending.current && byId.has(pending.current)) {
      setSelection(pending.current);
      pending.current = null;
      setDetail(true);
      return;
    }
    if (selection && selection !== selected?.key) {
      setSelection(null);
      setDetail(false);
    }
    if (editor?.task && !items.some((it) => it.id === editor.task!.id)) setEditor(null);
  }, [ready, loading, byId, selection, selected?.key, editor, items]);
  useEffect(() => {
    if (panel.current) panel.current.scrollTop = 0;
    if (detail && !editor) panel.current?.focus({ preventScroll: true });
  }, [selected?.key, editor, detail]);
  useEffect(() => {
    if (main.current) main.current.scrollTop = 0;
  }, [view, date, range, search, projectId, source, outcome]);
  useEffect(() => {
    if (searching) find.current?.focus();
  }, [searching]);
  useEffect(() => {
    if (sidebar) setNav(false);
  }, [sidebar]);

  const reset = () => {
    pending.current = null;
    setSelection(null);
    setDetail(false);
    setEditor(null);
    setNav(false);
    setMenu(null);
  };
  const changeView = (next: View, filter: Range = 'all') => {
    reset();
    setRange(filter);
    setView(next);
  };
  const showDay = (d: string) => {
    changeView('agenda');
    setDate(d === data?.today ? null : d);
  };
  const showCalendar = () => {
    changeView('calendar');
    setMode('week');
  };
  const showSchedule = (id: string) => {
    changeView('agents');
    setSelection(id);
    setDetail(true);
    requestAnimationFrame(() => main.current?.querySelector('.scRuleName[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' }));
  };
  const close = () => {
    if (nav) setNav(false);
    else if (editor) setEditor(null);
    else setDetail(false);
    requestAnimationFrame(() => {
      const el = back.current;
      if (el?.isConnected && el.offsetWidth) el.focus();
      else main.current?.querySelector<HTMLElement>('button[aria-pressed=true]')?.focus();
    });
  };
  const start = (next: Editor) => {
    back.current = document.activeElement as HTMLElement;
    setNav(false);
    // Two drafts may share a name, including duplicates owned by different agents.
    setEditor({ ...next, key: ++editorKey.current });
  };
  const create = (id?: string) => {
    const agent = agents?.assistants.find((a) => a.id === id);
    const space = project ?? (agent?.projects?.length === 1 ? spaces?.find((s) => s.id === agent.projects![0]) : undefined);
    const cwd = space?.folder ?? (boot?.defaultCwd || boot?.home || agents?.taskRoot || '/');
    const schedule: TaskSchedule = view === 'agenda' && day && data && day > data.today
      ? { kind: 'once', at: new Date(day + 'T09:00').getTime() }
      : { kind: 'daily', time: '09:00', days: [1, 2, 3, 4, 5] };
    const w = lastAgent();
    const initial: TaskDraft = agent ? scheduleDraft(agent, schedule, '', cwd) : {
      name: '', prompt: '', schedule, cwd, agent: w.agent, acpAgent: w.acp ?? undefined,
      mode: w.agent === 'claude' ? 'default' : w.agent === 'codex' ? 'auto' : defaultMode(w.agent, w.acp),
    };
    if (space) initial.extra = { ...initial.extra, space: space.id };
    start({ task: null, initial });
  };
  const mutate = async (it: ScheduleItem, action: () => Promise<unknown>) => {
    if (busy.has(it.id)) return;
    setBusy((ids) => new Set(ids).add(it.id));
    try {
      await action();
    } catch (e) {
      toastError(e);
    } finally {
      setBusy((ids) => {
        const next = new Set(ids);
        next.delete(it.id);
        return next;
      });
      refresh();
    }
  };
  const actions: ScheduleActions = {
    busy: (it) => busy.has(it.id),
    edit: (it) => {
      const task = byId.get(it.id)?.task;
      if (!task) return;
      if (task.kind === 'message' && task.target) return openSession(task.target);
      if (it.board || it.app?.daily) return go(it.edit);
      start({ task });
    },
    duplicate: (it) => {
      const item = byId.get(it.id);
      if (item && canCopy(item)) start({ task: null, initial: { ...draftOf(item.task), name: tr(`${item.name} (copy)`) }, title: 'Duplicate schedule' });
    },
    ...(others ? { move: openMoveDialog } : {}),
    toggle: (it) => void mutate(it, () => post(`/api/automations/tasks/${enc(it.id)}/enabled`, { on: !it.enabled })),
    run: (it) => void mutate(it, async () => {
      const task = byId.get(it.id)?.task;
      if (!task || it.board) return;
      if (task.kind === 'message' && task.target) {
        await post(`/api/sessions/${enc(task.target)}/scheduled/${enc(task.id)}/send`);
        toast('Sent', 'ok');
      } else {
        const r = await post<{ key?: string }>(`/api/tasks/${enc(it.id)}/run`);
        toast(`Started ${it.name}`, 'ok');
        if (r.key) openSession(r.key);
      }
    }),
    remove: async (it) => {
      if (it.board) return;
      const message = byId.get(it.id)?.task.kind === 'message';
      if (!(await confirm({
        title: message ? 'Cancel this message?' : 'Delete this schedule?',
        body: <><b translate="no">{it.name}</b><p className="mt-2">{message ? 'It is not sent.' : 'It stops running, and its history goes. Sessions it started stay.'}</p></>,
        confirm: message ? 'Cancel it' : 'Delete schedule', danger: true,
      }))) return;
      await mutate(it, () => del(`/api/tasks/${enc(it.id)}`));
    },
  };
  const retry = <div role="alert" className="flex items-center justify-center gap-2 p-4 text-fg-3">Could not load schedules.<Button size="sm" onClick={refresh}>Try again</Button></div>;
  if (!data || !day) return error ? retry : <Throbber className="mx-auto my-10 text-fg-3" size={24} />;
  const clearFilters = () => {
    reset();
    setSource('all');
    setSearch('');
    setProjectId(undefined);
    setRange('all');
    setOutcome('all');
  };
  const empty = (
    <div className="scEmpty">
      <CalendarClock size={28} />
      <h3>{!items.length ? 'Nothing runs by itself yet' : search ? 'No matching schedules' : view === 'agenda' ? 'No runs on this day' : view === 'history' ? 'No runs found' : 'No schedules here'}</h3>
      {search || project || range !== 'all' || source !== 'all' || outcome !== 'all' && view === 'history' ? (
        <button type="button" className="scLink" onClick={clearFilters}>Clear filters</button>
      ) : !items.length ? (
        <>
          <button type="button" className="scLink" onClick={() => create()}>New schedule</button>
          <button type="button" className="scLink" onClick={() => go('/agents?new=1')}>New agent</button>
        </>
      ) : <button type="button" className="scLink" onClick={() => changeView('agents')}>All schedules</button>}
    </div>
  );
  return (
    <div
      data-i18n="schedules"
      style={sidebar ? { '--sc-left': `${width}px` } as CSSProperties : undefined}
      className={cx('scPage', sidebar && 'scWide', compact && 'scCompact', nav && 'scPhoneNav', showDetail && 'scPhoneDetail', searching && 'scSearching', view === 'calendar' && !editor && 'scFullCalendar')}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || e.defaultPrevented || e.nativeEvent.isComposing || !e.currentTarget.contains(e.target as Node)) return;
        if (nav || editor || compact && detail) close();
        else if (searching) setSearching(false);
      }}
    >
      <header className="scHead">
        <div data-nav-head={sidebar || undefined} className="scName">
          {mobile && <NavButton />}
          <BackButton label="All agents" onClick={() => go('/agents')} />
          <h1 data-nav-title={sidebar || undefined} className={sidebar ? 'flex-1' : undefined}>Schedules</h1>
          {!sidebar && <IconButton size="sm" label="Calendar and filters" aria-expanded={nav} onClick={(e) => {
            back.current = e.currentTarget;
            if (wide) useUI.getState().set({ sideOpen: true });
            else setNav(!nav);
          }}><PanelLeft size={16} /></IconButton>}
        </div>
        <div className="scViews" role="group" aria-label="Schedule views">
          {views.map(({ id, icon: Icon, label }) => (
            <button type="button" key={id} aria-pressed={view === id} onClick={() => changeView(id)}>
              <Icon size={16} />{label}
            </button>
          ))}
        </div>
        <label className="scFind">
          <Search size={15} />
          <input ref={find} type="search" value={search} placeholder="Find a schedule" aria-label="Find a schedule"
            onChange={(e) => { reset(); setSearch(e.target.value); }}
            onKeyDown={(e) => { if (e.key === 'Escape') setSearch(''); }} />
        </label>
        <IconButton className="scCompactSearch" label="Find a schedule" aria-expanded={searching} onClick={() => setSearching(!searching)}><Search size={16} /></IconButton>
        <Button variant="primary" className="scNew" icon={<Plus size={16} />} onClick={() => create()}>New schedule</Button>
        <WorkspaceSearch />
      </header>
      <div className="scWork">
        {(sidebar || nav) && (
          <ScheduleSidebar desktop={sidebar} day={day} today={data.today} tz={data.tz} pool={pool} items={items} projects={spaces ?? []} project={project?.id}
            source={source} range={range} view={view} revision={revision} onDay={showDay} onRange={(r) => changeView('agents', r)}
            onProject={(id) => { reset(); setProjectId(id); }} onSource={(s) => { reset(); setSource(s); }} onCalendar={showCalendar} onBack={close} />
        )}
        <section ref={main} className="scMain">
          <div className="scContent">
            {(project || source !== 'all' || search && !searching) && (
              <div className="flex flex-wrap gap-2">
                {project && <button type="button" className="scChip" onClick={() => { reset(); setProjectId(undefined); }}><span translate="no" className="truncate">{project.name}</span><X size={14} /></button>}
                {source !== 'all' && <button type="button" className="scChip" onClick={() => { reset(); setSource('all'); }}>{sources[source]} <X size={14} /></button>}
                {search && !searching && <button type="button" className="scChip scSearchChip" onClick={() => { reset(); setSearch(''); }}><span translate="no" className="truncate">{search}</span><X size={14} /></button>}
              </div>
            )}
            {(error || history.incomplete || recent.incomplete) && retry}
            {loading ? (!error && <Throbber className="mx-auto my-10 text-fg-3" />) : view === 'calendar' ? (
              <ScheduleCalendar data={data} day={day} mode={calendarMode} shown={shown} actions={actions}
                onMenu={(at, id) => setMenu({ at, id })} onChange={(d, m) => { setDate(d); setMode(m); }} />
            ) : (
              <section data-schedule-task-list={view === 'agents' ? '' : undefined}>
              <ScheduleLists view={view} rows={rows} groups={groups} selected={editor ? undefined : selected?.key} data={data} outcome={outcome}
                actions={actions} range={range} triggers={pool.filter(isTrigger).length} empty={empty}
                onSelect={(key) => {
                  back.current = document.activeElement as HTMLElement;
                  setEditor(null);
                  setSelection(key);
                  setDetail(true);
                }}
                onRange={(r) => changeView('agents', r)} onOutcome={(o) => { reset(); setOutcome(o); }}
                onMenu={(at, id) => setMenu({ at, id })} onDay={showDay} onCalendar={showCalendar} onNew={create} />
              </section>
            )}
            {view === 'agents' && (
              <section data-schedule-calendar aria-label="Calendar">
                <ScheduleCalendar data={data} day={day} mode={calendarMode} shown={shown} actions={actions}
                  onMenu={(at, id) => setMenu({ at, id })} onChange={(d, m) => { setDate(d); setMode(m); }} />
              </section>
            )}
            {!sidebar && <div className="scFoot"><span translate="no">{data.tz}</span></div>}
          </div>
        </section>
        {(view !== 'calendar' || editor) && (
          <section ref={panel} className={cx('scPanel', editor && 'scEditing')} tabIndex={-1} aria-label="Schedule details">
            <div className="scReturn"><button type="button" className="scLink" onClick={close}><ArrowLeft size={16} />Schedules</button></div>
            {editor ? (
              <TaskEditor
                key={editor.key} inline open task={editor.task} initial={editor.initial} title={editor.title}
                onClose={close}
                onSubmit={editor.task ? undefined : async (draft) => {
                  const { task } = await post<{ task: ScheduledTask }>('/api/tasks', draft);
                  clearFilters();
                  setView('agents');
                  pending.current = task.id;
                }}
                onSaved={() => { refresh(); loadActivity(); }}
              />
            ) : selected ? (
              <ScheduleInspector key={selected.key} row={selected} tz={data.tz} actions={actions} refresh={refresh}
                runs={view === 'history' ? history.runs?.filter((r) => r.taskId === selected.item.id) ?? null : recent.runs}
                viewSchedule={() => showSchedule(selected.item.id)} />
            ) : !loading && (
              <div className="scEmpty"><CalendarClock size={28} /><h3>Schedule details</h3><p>Select a schedule to see when it runs and what it does.</p></div>
            )}
          </section>
        )}
      </div>
      <ContextMenu at={menuItem ? menu?.at ?? null : null} items={menuItem ? menuOf(menuItem, actions) : []} onClose={() => setMenu(null)} title="Schedule" />
      {confirmNode}
    </div>
  );
}
