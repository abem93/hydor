// The Agents page (/agents): your agents, each in a few sentences (what it does, where and when it works, what it
// thinks with, whom it asks, what it may spend) with how it is doing; New agent opens a window (AgentEditor.tsx) that
// drafts one from what you say it should do, then lets you set it up; an agent's own page (/agents/<id>) changes it
// in place, lists its schedules, examples and recent sessions, opens All settings (every setting, in the same window),
// and in its menu its Versions and Download as a file; Install installs one from a file.
import { useEffect, useRef, useState } from 'react';
import { useLocation, useSearch } from 'wouter';
import { CalendarClock, CalendarDays, ChevronDown, Copy, Download, FileDown, FileUp, History, ListFilter, MessageSquarePlus, MoreHorizontal, Plus, Search, Settings2, Sparkles, Trash2, X } from 'lucide-react';
import { agentFileName } from '@shared/agent-files';
import { hasOutput, type AgentActivity, type Assistant, type AssistantsState } from '@shared/assistants';
import type { ScheduledTask, TaskDraft } from '@shared/automations';
import type { SessionSummary } from '@shared/types';
import { api, del, enc, post, put } from '../../lib/api';
import { money, timeAgo, untilText } from '../../lib/format';
import { go, openSession } from '../../lib/nav';
import { toastError, useApp, useUI } from '../../lib/store';
import { AgentIcon } from '../../components/AgentIcon';
import { Badge, Button, cx, Dialog, IconButton, MenuItem, Popover, Switch, Throbber, useConfirm, useMediaQuery } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { ColumnScroll } from '../layout/ColumnScroll';
import { PageHeader } from '../layout/PageHeader';
import { SideColumn } from '../layout/SideColumn';
import { SchedulesView } from '../automations/SchedulesView';
import { TaskEditor } from '../settings/TasksSettings';
import { useSpaces } from '../spaces/state';
import { AgentChoice, AgentDialog } from './AgentEditor';
import { AgentFilters, AgentList, AgentScope, AgentStatus, rosterAddress, useRoster } from './AgentList';
import { ImportDialog } from './AssistantsSettings';
import { loadActivity, scheduleDraft, useAgentActivity } from './agentsState';
import { AssistantIcon } from './icons';
import { assistantTranslate } from './language';
import { AgentSentences } from './Sentences';
import { InboxPanel, ResultsPanel } from './AgentPanels';
import { ExamplesPanel } from './AgentExamples';
import { VersionsDialog } from './AgentVersions';
import { InstallAgentDialog } from './InstallAgent';
import { useAssistants, useAssistantsState } from './state';

const saved = (r: AssistantsState) => useAssistants.getState().set(r);

// ---- one agent ----------------------------------------------------------------------------------------------

function AgentDetail({ id, onEdit, mine, act, schedules }: {
  id: string;
  onEdit: (a: Partial<Assistant>) => void;
  mine: SessionSummary[];
  act?: AgentActivity;
  schedules: boolean;
}) {
  const st = useAssistantsState();
  const boot = useApp((s) => s.boot);
  const spaces = useSpaces();
  const schedulePanel = useRef<HTMLElement>(null);
  const [confirm, confirmNode] = useConfirm();
  const [task, setTask] = useState<{ task: ScheduledTask | null; draft?: TaskDraft } | null>(null);
  const [menu, setMenu] = useState(false);
  const [versions, setVersions] = useState(false);
  const more = useRef<HTMLButtonElement>(null);
  const a = st?.assistants.find((x) => x.id === id);
  useEffect(() => {
    if (schedules && a) {
      schedulePanel.current?.focus({ preventScroll: true });
      schedulePanel.current?.scrollIntoView({ block: 'start' });
    }
  }, [schedules, a?.id]);
  const recent = mine.slice(0, 8);
  if (!st) return <Throbber className="mx-auto my-10 text-fg-3" />;
  if (!a)
    return (
      <div className="py-12 text-center text-[13.5px] text-fg-3">
        There is no such agent.{' '}
        <button type="button" className="text-accent hover:underline" onClick={() => go('/agents')}>
          See your agents
        </button>
      </div>
    );
  const change = (p: Partial<Assistant>) => put<AssistantsState>(`/api/assistants/${enc(a.id)}`, { ...a, ...p }).then(saved, toastError);
  const remove = async () => {
    if (
      !(await confirm({
        title: `Delete ${a.name}?`,
        body: 'Sessions started as it keep going without its instructions. Its schedules are deleted with it.',
        confirm: 'Delete',
        danger: true,
      }))
    )
      return;
    await del<AssistantsState>(`/api/assistants/${enc(a.id)}`).then(saved, toastError);
    go('/agents');
  };
  const folder = () => {
    const only = a.projects?.length === 1 ? spaces?.find((s) => s.id === a.projects![0]) : undefined;
    return only?.folder ?? (boot?.defaultCwd || boot?.home || st.taskRoot);
  };
  const editTask = (tid: string) =>
    api<{ tasks: ScheduledTask[] }>('/api/tasks')
      .then((r) => {
        const t = r.tasks.find((x) => x.id === tid);
        if (t) setTask({ task: t });
      })
      .catch(toastError);
  const removeTask = async (s: { id: string; name: string }) => {
    if (!(await confirm({ title: `Delete ${s.name}?`, body: 'It stops running, and its history goes. Sessions it started stay.', confirm: 'Delete', danger: true }))) return;
    await del(`/api/tasks/${enc(s.id)}`).then(loadActivity, toastError);
  };
  const spent = act?.monthUsd ?? 0;
  // Download as a file: a .hydor-agent, with nothing of yours in it.
  const download = () => {
    setMenu(false);
    const link = document.createElement('a');
    link.href = `/api/assistants/${enc(a.id)}/export`;
    link.download = agentFileName(a);
    document.body.append(link);
    link.click();
    link.remove();
  };
  return (
    <div className="space-y-4 [overflow-wrap:anywhere]">
      <section className="rounded-[13px] border border-line bg-sidebar p-3 @lg:p-5">
        <div className="flex items-center gap-3">
          <AssistantIcon icon={a.icon} size={23} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2">
              <h2 translate={assistantTranslate(a)} className="min-w-0 text-[18px] font-semibold tracking-tight">{a.name}</h2>
              {a.builtin && <Badge>Built in</Badge>}
              {a.source && <Badge tone="claude">Imported</Badge>}
            </div>
            <AgentScope a={a} spaces={spaces} />
          </div>
          <AgentStatus a={a} activity={act} />
        </div>
        {a.builtin && <div className="mt-3 text-[12.5px] text-fg-3">Built-in agents stay as they are: duplicate one to make it your own.</div>}
        <div className="mt-3 max-w-[80ch] [&>p]:text-[14px] [&>p]:leading-[1.85] [&_button]:max-w-full">
          <AgentSentences
            a={a}
            editable={!a.builtin}
            onChange={change}
            all={st.assistants}
            spaces={spaces}
            when={{
              draft: false,
              schedules: act?.schedules ?? [],
              onAdd: () => setTask({ task: null, draft: scheduleDraft(a, { kind: 'daily', time: '09:00', days: [1, 2, 3, 4, 5] }, '', folder()) }),
              onEdit: editTask,
            }}
          />
        </div>
        {a.instructions && (
          <details className="mt-2 text-[13px] text-fg-2">
            <summary className="w-fit cursor-pointer py-1 text-accent">Instructions</summary>
            <div translate="no" className="max-h-56 max-w-[80ch] overflow-y-auto py-2 leading-relaxed whitespace-pre-wrap">{a.instructions}</div>
          </details>
        )}
        <div className="mt-3 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-2 text-[13px]">
          <span className="text-fg-3">Runs on</span>
          {a.builtin ? <span>Any program</span> : <AgentChoice d={a} set={change} />}
          {a.model && !a.tier && <span translate="no" className="min-w-0 text-fg-3">{a.model}</span>}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
          <Button size="sm" variant="primary" icon={<MessageSquarePlus size={14} />} onClick={() => go(`/?assistant=${enc(a.id)}${a.projects?.length === 1 ? `&space=${enc(a.projects[0])}` : ''}`)}>
            Start a session
          </Button>
          <Button size="sm" variant="ghost" icon={<Copy size={14} />} onClick={() => onEdit({ ...a, id: undefined, builtin: undefined, source: undefined, name: `${a.name} (copy)` })}>
            Duplicate
          </Button>
          {!a.builtin && (
            <Button size="sm" variant="ghost" icon={<Trash2 size={14} />} onClick={remove}>
              Delete
            </Button>
          )}
          <IconButton ref={more} label="More" size="sm" active={menu} onClick={() => setMenu((o) => !o)}>
            <MoreHorizontal size={15} />
          </IconButton>
          <Popover anchor={more} open={menu} onClose={() => setMenu(false)} align="end" width={230}>
            {!a.builtin && (
              <MenuItem icon={<History size={15} />} onClick={() => (setMenu(false), setVersions(true))}>
                Versions
              </MenuItem>
            )}
            <MenuItem icon={<Download size={15} />} onClick={download} hint={a.builtin ? 'To install as your own' : undefined}>
              Download as a file
            </MenuItem>
          </Popover>
        </div>
      </section>

      {a.standing && <InboxPanel a={a} />}
      <div className="grid gap-4 @[720px]:grid-cols-2">
        <section ref={schedulePanel} tabIndex={-1} aria-label="Schedules" className="min-w-0 scroll-mt-3 rounded-[13px] border border-line bg-sidebar p-4">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h3 className="flex-1 text-[14px] font-semibold">Schedules</h3>
            <Button
              size="sm"
              variant="ghost"
              icon={<Plus size={14} />}
              onClick={() => setTask({ task: null, draft: scheduleDraft(a, { kind: 'daily', time: '09:00', days: [1, 2, 3, 4, 5] }, '', folder()) })}
            >
              Add a schedule
            </Button>
          </div>
          {!act ? (
            <Throbber className="text-fg-3" />
          ) : !act.schedules.length ? (
            <div className="text-[13px] text-fg-3">
              It works when you or another agent asks. A schedule has it start by itself: at a time, every so often, when a page changes, or when another service calls.
            </div>
          ) : (
            <div className="-my-1 divide-y divide-line">
              {act.schedules.map((s) => (
                <div key={s.id} className="flex items-center gap-2 py-2">
                  <button type="button" onClick={() => editTask(s.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                    <CalendarClock size={15} className="shrink-0 text-fg-3" />
                    <span className="min-w-0 flex-1">
                      <span translate="no" className="block truncate text-[13.5px]">
                        {s.name}
                      </span>
                      <span className="block truncate text-[12px] text-fg-3">
                        {s.enabled ? (s.nextAt ? `Next ${untilText(s.nextAt)}` : 'On') : 'Paused'}
                        {s.lastStatus && s.lastStatus !== 'ok' ? ` · ${s.lastStatus}` : ''}
                      </span>
                    </span>
                  </button>
                  <Switch on={s.enabled} label={s.enabled ? 'Pause' : 'Turn on'} onChange={(on) => post(`/api/automations/tasks/${enc(s.id)}/enabled`, { on }).then(loadActivity, toastError)} />
                  <IconButton label="Delete" size="sm" onClick={() => removeTask(s)}>
                    <Trash2 size={14} />
                  </IconButton>
                </div>
              ))}
            </div>
          )}
        </section>
        <section className="min-w-0 rounded-[13px] border border-line bg-sidebar p-4">
          <h3 className="mb-2 text-[14px] font-semibold">This month</h3>
          <div className="text-[13px] text-fg-2">
            {act ? (
              <>
                {act.monthSessions === 1 ? '1 session' : `${act.monthSessions} sessions`} · {money(spent)}
                {a.budgetUsd ? ` of ${money(a.budgetUsd)}` : ''}
              </>
            ) : (
              <Throbber className="text-fg-3" />
            )}
          </div>
          {!!a.budgetUsd && (
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-3">
              <div className={cx('h-full rounded-full', spent >= a.budgetUsd ? 'bg-err' : 'bg-accent')} style={{ width: `${Math.min(100, (spent / a.budgetUsd) * 100)}%` }} />
            </div>
          )}
          <div className="mt-4 mb-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="flex-auto text-[14px] font-semibold">Recent sessions</h3>
            {/* Every session it started, in the sidebar: the list filtered to this agent (the start page shows it beside its column). */}
            {mine.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  useUI.getState().set({ assistantFilter: a.id, agentFilter: 'all', spaceFilter: null, sideOpen: true, ...(window.matchMedia('(max-width: 767px)').matches ? { drawerOpen: true } : {}) });
                  go('/');
                }}
                className="text-[12.5px] text-accent hover:underline"
              >
                {mine.length > recent.length ? `Show all ${mine.length} in the sidebar` : 'Show them in the sidebar'}
              </button>
            )}
          </div>
          {!recent.length ? (
            <div className="text-[13px] text-fg-3">None yet.</div>
          ) : (
            <div className="-mx-1">
              {recent.map((s) => (
                <button key={s.key} type="button" onClick={() => openSession(s.key)} className="flex min-h-9 w-full items-center gap-2 rounded-lg px-1 py-1 text-left hover:bg-bg-2">
                  <AgentIcon agent={s.agent} name={s.acpName} size={15} />
                  <span translate="no" className="min-w-0 flex-1 truncate text-[13px]">
                    {s.title || tr('Untitled')}
                  </span>
                  <span className="shrink-0 text-[12px] text-fg-3">{timeAgo(s.createdAt)}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
      {hasOutput(a) && <ResultsPanel a={a} />}
      {!a.builtin && <ExamplesPanel a={a} />}
      <TaskEditor open={!!task} task={task?.task ?? null} initial={task?.draft} title={task?.task ? undefined : `A schedule for ${a.name}`} onClose={() => setTask(null)} onSaved={loadActivity} />
      {!a.builtin && <VersionsDialog a={a} all={st.assistants} open={versions} onClose={() => setVersions(false)} />}
      {confirmNode}
    </div>
  );
}

// ---- the page --------------------------------------------------------------------------------------------------

/** The roster's New menu also opens Import and Install. */
function NewAgentMenu({ onImport, onInstall }: { onImport: () => void; onInstall: () => void }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button ref={btn} data-tip="assistants" size="sm" variant="primary" icon={<Plus size={15} />} title="New agent" className="@max-[235px]/nav-head:w-8 @max-[235px]/nav-head:px-0" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="@max-[235px]/nav-head:sr-only">New</span>
        <ChevronDown size={14} className="-mr-1 opacity-70 @max-[235px]/nav-head:hidden" />
      </Button>
      <Popover anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={270}>
        <MenuItem icon={<Sparkles size={15} />} onClick={() => (setOpen(false), go('/agents?new=1'))}>
          New agent
        </MenuItem>
        <MenuItem icon={<FileDown size={15} />} onClick={() => (setOpen(false), onInstall())}>
          Install an agent from a file
        </MenuItem>
        <MenuItem icon={<FileUp size={15} />} onClick={() => (setOpen(false), onImport())}>
          Import Claude Code agent files
        </MenuItem>
      </Popover>
    </>
  );
}

export function AgentsPage() {
  const [path] = useLocation();
  return path === '/agents/schedules' ? <SchedulesView /> : <AgentRoster path={path} />;
}

function AgentRoster({ path }: { path: string }) {
  const search = useSearch();
  const st = useAssistantsState();
  const spaces = useSpaces();
  const act = useAgentActivity();
  const wide = useMediaQuery('(min-width: 1024px)');
  const [edit, setEdit] = useState<Partial<Assistant> | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const sideOpen = useUI((s) => s.sideOpen);
  const sidebar = wide && sideOpen;
  useEffect(() => {
    if (sidebar) setFiltersOpen(false);
  }, [sidebar]);
  const [importing, setImporting] = useState(false);
  const [installing, setInstalling] = useState(false);
  const id = path.startsWith('/agents/') ? decodeURIComponent(path.slice('/agents/'.length)) : null;
  const q = new URLSearchParams(search);
  const making = q.get('new') === '1';
  // The search box's Install an agent from a file.
  useEffect(() => {
    if (q.get('install') === '1') {
      setInstalling(true);
      go('/agents', true);
    }
  }, [search]);
  const forProject = q.get('project') ?? undefined;
  const roster = useRoster(st?.assistants ?? [], act, spaces, q);
  const { place, program, shown, find } = roster;
  const back = rosterAddress(place.key, program, find);
  const setFind = (text: string) => go(rosterAddress(place.key, program, text), true);
  const active = st?.assistants.find((a) => a.id === id);
  const filtered = place.key !== 'all' || program !== 'all' || !!find.trim();
  const clear = () => go('/agents');
  const open = (key: string, schedules = false) => go(rosterAddress(place.key, program, find, `/agents/${enc(key)}`, schedules));
  const closeFilters = () => setFiltersOpen(false);
  const actions = (
    <NewAgentMenu onImport={() => setImporting(true)} onInstall={() => setInstalling(true)} />
  );
  const findBox = (
    <div className="flex h-8.5 min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-line bg-bg-1 px-2.5 focus-within:border-accent @[500px]:w-[230px] @[500px]:flex-none">
      <Search size={14} className="shrink-0 text-fg-3" />
      <input
        value={find}
        onChange={(e) => setFind(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && setFind('')}
        placeholder="Find an agent"
        aria-label="Find an agent"
        className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-fg-3 max-md:text-[16px]"
      />
      {find && (
        <IconButton size="sm" label="Clear" onClick={() => setFind('')}>
          <X size={13} />
        </IconButton>
      )}
    </div>
  );
  const summary = (
    <div aria-live="polite" className="flex min-w-0 flex-1 items-center gap-2 text-[14px] font-medium">
      <span className="min-w-0 truncate">
        <span translate={place.authored ? 'no' : undefined}>{place.label}</span>
        {program !== 'all' && <> · <span translate={program === 'any' ? undefined : 'no'}>{roster.programs.get(program)}</span></>}
      </span>
      <span className="tnum text-[13px] text-fg-3">{shown.length}</span>
      {filtered && <button type="button" onClick={clear} aria-label="Clear filters" title="Clear filters" className="flex min-h-8 shrink-0 items-center gap-1 rounded-md px-1.5 text-[12.5px] text-accent hover:bg-bg-2">
        <X size={14} /><span className="@max-[650px]:hidden">Clear filters</span>
      </button>}
    </div>
  );
  const first = !id && (!filtered || (place.key === 'mine' && program === 'all' && !find.trim())) && !st?.assistants.some((a) => !a.builtin);
  return (
    <div data-i18n="agents" className="flex h-full min-h-0">
      {wide && (
        <SideColumn label="Roster" actions={actions}>
          <ColumnScroll data-nav-list>
            <AgentFilters column roster={roster} close={closeFilters} />
          </ColumnScroll>
        </SideColumn>
      )}
      <div className="@container flex min-h-0 min-w-0 flex-1 flex-col">
        <PageHeader
          title={id ? 'Agent details' : 'Agents'}
          className="[&>div:first-child]:min-h-[46px]"
          back={id ? { label: 'All agents', onClick: () => go(back) } : undefined}
          actions={id ? active && !active.builtin && (
            <Button size="sm" variant="secondary" icon={<Settings2 size={14} />} title="All settings" aria-label="All settings" onClick={() => setEdit(active)}>
              <span className="@max-[380px]:sr-only">All settings</span>
            </Button>
          ) : !wide ? (
            <>
              <IconButton label="Import Claude Code agent files" onClick={() => setImporting(true)}><FileUp size={16} /></IconButton>
              <IconButton label="Install an agent from a file" onClick={() => setInstalling(true)}><FileDown size={16} /></IconButton>
              <Button size="sm" variant="primary" icon={<Plus size={15} />} title="New agent" aria-label="New agent" onClick={() => go('/agents?new=1')}>
                <span className="@max-[370px]:sr-only">New agent</span>
              </Button>
            </>
          ) : !sideOpen ? actions : null}
        />
        {!id && (
          <div className="mx-auto flex w-full max-w-[1260px] flex-wrap items-center gap-x-2 gap-y-1 px-3 pt-3 pb-2.5 @[500px]:px-5 @[660px]:py-3.5">
            {!sidebar && (
              <IconButton label="Filter" aria-haspopup="dialog" aria-expanded={filtersOpen} active={filtered} onClick={() => setFiltersOpen(true)}>
                <ListFilter size={17} />
              </IconButton>
            )}
            <div className="min-w-0 flex-1 @max-[500px]:order-last @max-[500px]:basis-full">{summary}</div>
            {findBox}
            {!sidebar && <IconButton label="Schedules" onClick={() => go('/agents/schedules')}><CalendarDays size={17} /></IconButton>}
          </div>
        )}
        <div key={id || rosterAddress(place.key, program)} className="min-h-0 flex-1 overflow-y-auto">
          <div className={cx('mx-auto max-w-[1260px] px-3 pb-10 @[500px]:px-5', id && 'pt-4')}>
            {id ? (
              <AgentDetail id={id} onEdit={setEdit} mine={roster.sessions.get(id) ?? []} act={act?.[id]} schedules={q.get('section') === 'schedules'} />
            ) : !st ? (
              <div className="flex justify-center py-10 text-fg-3"><Throbber size={28} /></div>
            ) : (
              <>
                {first && (
                  <section className="mb-4 rounded-xl border border-dashed border-line-2 p-4">
                    <h2 className="text-[15px] font-semibold">Make your first agent</h2>
                    <div className="mt-1 max-w-[520px] text-[13.5px] text-fg-3">
                      Say what it should do, and Hydor drafts it: its instructions, what it may use, the model tier it thinks with, and when it works by itself.
                    </div>
                    <Button className="mt-3" variant="primary" icon={<Plus size={14} />} onClick={() => go('/agents?new=1')}>New agent</Button>
                  </section>
                )}
                {shown.length ? <AgentList roster={roster} spaces={spaces} open={open} /> : !first && (
                  <div className="space-y-2 py-10 text-center text-[13.5px] text-fg-3">
                    <div>No matches</div>
                    <Button size="sm" onClick={clear}>Clear filters</Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        <Dialog open={filtersOpen && !sidebar} title="Filter" label="Filter" onClose={closeFilters} part="agents" width={380}>
          <AgentFilters roster={roster} close={closeFilters} />
        </Dialog>
        <AgentDialog open={making} project={forProject} onClose={() => go(back, true)} onSaved={(a) => go(`/agents/${enc(a.id)}`)} />
        <AgentDialog open={!!edit} value={edit} onClose={() => setEdit(null)} onSaved={(a) => (loadActivity(), a.id !== id && go(`/agents/${enc(a.id)}`))} />
        <ImportDialog open={importing} onClose={() => setImporting(false)} />
        <InstallAgentDialog open={installing} onClose={() => setInstalling(false)} />
      </div>
    </div>
  );
}
