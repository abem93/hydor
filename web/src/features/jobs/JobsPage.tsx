// Search and filter background work by status, project and kind. The timeline plots running and queued jobs.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Activity, Boxes, ChartGantt, ChevronDown, ChevronRight, CircleAlert, CircleCheck, CirclePlay, Clock3, Folder, Hourglass, Layers, List, Server, Trash2 } from 'lucide-react';
import { useSearch } from 'wouter';
import type { JobEntry, JobsList } from '@shared/jobs';
import { del } from '../../lib/api';
import { go } from '../../lib/nav';
import { toastError } from '../../lib/store';
import { Button, Empty, Throbber, useMediaQuery } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { NavButton, PageHeader } from '../layout/PageHeader';
import { RAIL_WIDTH } from '../layout/Rail';
import { NavPane, useNavWidth } from '../layout/SideColumn';
import { WorkspaceSearch } from '../layout/WorkspaceBar';
import { SpaceMark } from '../spaces/parts';
import { useSpaces } from '../spaces/state';
import { useJobActions } from './actions';
import { JobListRow } from './JobRow';
import { HISTORY_LIMIT, LATEST_ENDED, loadJobs, useJobs, useJobsLive, useNow } from './store';
import { byDay, filtering, filterList, groupProjects, NO_PROJECT, projectCounts, tagChips, type JobFilter, type ProjectJobGroup } from './tags';
import { Timeline } from './Timeline';
import { jobsHref, Toolbar } from './Toolbar';
import { jobCounts, jobsForScope, type Scope } from './scope';
import { waitsFor } from './words';
import './JobsPage.css';

type View = 'status' | 'project' | 'timeline';
const VIEW_KEY = 'hydor.jobs.view';
const HISTORY_PAGE = 25;
const dayName = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' });

function savedView(): View {
  try {
    const view = localStorage.getItem(VIEW_KEY);
    return view === 'timeline' || view === 'project' ? view : 'status';
  } catch {
    return 'status';
  }
}

const scopes = [
  ['active', 'Active', Activity],
  ['running', 'Running', CirclePlay, 'var(--busy)'],
  ['queued', 'Queued', Clock3, 'var(--warn)'],
  ['servers', 'Servers', Server, 'var(--viz-4)'],
  ['finished', 'Finished', CircleCheck, 'var(--ok)'],
  ['failed', 'Failed', CircleAlert, 'var(--err)'],
  ['all', 'All jobs', Layers],
] as const;

const views = [
  ['status', 'By status', List],
  ['project', 'By project', Boxes],
  ['timeline', 'Timeline', ChartGantt],
] as const;

function ScopeList({ scope, onChange, list, capped, wide }: {
  wide: boolean;
  scope: Scope;
  onChange: (scope: Scope) => void;
  list: JobsList;
  capped: boolean;
}) {
  const counts = jobCounts(list);
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('[aria-pressed=true]');
    if (el && ref.current && ref.current.scrollWidth > ref.current.clientWidth) {
      el.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    }
  }, [scope]);
  return (
    <div ref={ref} className={wide ? 'jobs-scopes grid grid-cols-1 gap-0.5' : 'jobs-scopes'} role="group" aria-label="Job status">
      {scopes.map(([key, label, Icon, color]) => (
        <button key={key} type="button" data-job-scope={key} data-nav-row={wide || undefined} aria-pressed={scope === key} onClick={() => onChange(key)} className="flex items-center text-left">
          <Icon data-nav-icon={wide || undefined} size={16} style={{ color }} aria-hidden />
          <span className={wide ? 'min-w-0 truncate' : undefined} title={wide ? label : undefined}>{label}</span>
          <span data-nav-count={wide || undefined} className={wide ? 'ml-auto shrink-0' : 'jobs-count tnum'} data-alert={key === 'failed' && counts.failed > 0}>
            {counts[key]}{capped && (key === 'finished' || key === 'failed' || key === 'all') ? '+' : ''}
          </span>
        </button>
      ))}
    </div>
  );
}

function ProjectLinks({ list, project }: { list: JobsList; project?: string }) {
  const spaces = useSpaces();
  const { projects, none } = projectCounts(list);
  const all = jobCounts(list).all;
  if (!projects.length && !project) return null;
  if (project && project !== NO_PROJECT && !projects.some((p) => p.id === project)) {
    projects.push({ id: project, name: spaces?.find((s) => s.id === project)?.name ?? '…', atWork: 0, total: 0 });
  }
  return (
    <div className="jobs-projects mt-4 grid grid-cols-1 gap-0.5" role="group" aria-label="Projects">
      <h2 data-nav-group className="mb-0.5 px-2.5">Projects</h2>
      <button type="button" data-nav-row aria-pressed={!project} onClick={() => go(jobsHref({}))} className="flex items-center text-left">
        <Boxes data-nav-icon size={16} aria-hidden /><span>All projects</span><span data-nav-count className="ml-auto shrink-0">{all}</span>
      </button>
      {projects.map((p) => (
        <button key={p.id} type="button" data-nav-row data-job-project={p.id} aria-pressed={project === p.id} onClick={() => go(jobsHref({ project: p.id }))} className="flex items-center text-left">
          <SpaceMark s={spaces?.find((s) => s.id === p.id) ?? { name: p.name, color: '' }} size={16} />
          <span translate="no" title={p.name} className="truncate">{p.name}</span>
          <span data-nav-count className="ml-auto shrink-0">{p.total}</span>
        </button>
      ))}
      {(none.total > 0 || project === NO_PROJECT) && (
        <button type="button" data-nav-row aria-pressed={project === NO_PROJECT} onClick={() => go(jobsHref({ project: NO_PROJECT }))} className="flex items-center text-left">
          <Folder data-nav-icon size={16} aria-hidden /><span>No project</span><span data-nav-count className="ml-auto shrink-0">{none.total}</span>
        </button>
      )}
    </div>
  );
}

function JobSection({ label, count, children, actions }: { label: string; count: number; children: ReactNode; actions?: ReactNode }) {
  const [open, setOpen] = useState(true);
  if (!count) return null;
  return (
    <section className="jobs-section">
      <div className="jobs-group-head">
        <h2>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            <ChevronRight size={15} aria-hidden /><span>{label}</span><span className="jobs-count tnum">{count}</span>
          </button>
        </h2>
        {actions}
      </div>
      {open && children}
    </section>
  );
}

function Rows({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-line rounded-xl border border-line bg-panel">{children}</div>;
}

function History({ jobs, now, row }: { jobs: JobEntry[]; now: number; row: (job: JobEntry) => ReactNode }) {
  const [limit, setLimit] = useState(HISTORY_PAGE);
  return (
    <div className="jobs-history space-y-3 p-3">
      {byDay(jobs.slice(0, limit), now).map(({ day, label, jobs }) => (
        <div key={day}>
          <h3 className="mb-1.5 px-0.5 text-[12px] font-medium text-fg-3">
            {label === 'today' ? <span>Today</span> : label === 'yesterday' ? <span>Yesterday</span> : <span translate="no">{dayName.format(day)}</span>}
          </h3>
          <Rows>{jobs.map(row)}</Rows>
        </div>
      ))}
      {jobs.length > limit && (
        <div className="flex justify-center">
          <Button size="sm" variant="secondary" icon={<ChevronDown size={14} />} onClick={() => setLimit(limit + HISTORY_PAGE)}>
            Show more jobs
          </Button>
        </div>
      )}
    </div>
  );
}

function ProjectGroup({ group, now, row }: { group: ProjectJobGroup; now: number; row: (job: JobEntry) => ReactNode }) {
  const [open, setOpen] = useState(true);
  const { project, running, queued, servers, ended } = group;
  const active = running.length + queued.length + servers.length;
  const spaces = useSpaces();
  const space = spaces?.find((s) => s.id === project?.id);
  const Chevron = open ? ChevronDown : ChevronRight;

  return (
    <section className="rounded-xl border border-line bg-panel">
      <h2>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-12 w-full flex-wrap items-center gap-x-3 gap-y-0.5 rounded-xl px-3 py-2 text-left outline-none hover:bg-bg-2 focus-visible:ring-2 focus-visible:ring-accent">
          <span className="flex min-w-0 flex-[1_1_10rem] items-center gap-2">
            <Chevron size={15} aria-hidden className="shrink-0 text-fg-3" />
            {project && <SpaceMark s={space ?? { name: project.name, color: '' }} size={15} />}
            {project ? <span translate="no" className="min-w-0 truncate text-[14px] font-semibold text-fg">{project.name}</span> : <span className="text-[14px] font-semibold text-fg">No project</span>}
          </span>
          <span className="tnum flex min-w-0 flex-wrap items-baseline gap-x-2 text-[12px] leading-5 font-normal text-fg-3">
            {running.length > 0 && <span>{`${running.length} running`}</span>}
            {running.length > 0 && queued.length > 0 && <span aria-hidden>·</span>}
            {queued.length > 0 && <span>{`${queued.length} queued`}</span>}
            {!!servers.length && <span><span>Servers</span> {servers.length}</span>}
            {ended.length > 0 && <span>{active > 0 && <span>Finished </span>}{ended.length}</span>}
          </span>
        </button>
      </h2>
      {open && (
        <>
          {active > 0 && <div className="divide-y divide-line border-t border-line">{running.map(row)}{queued.map(row)}{servers.map(row)}</div>}
          {ended.length > 0 && <div className="border-t border-line"><History jobs={ended} now={now} row={row} /></div>}
        </>
      )}
    </section>
  );
}

export function JobsPage() {
  const [view, setView] = useState(savedView);
  const [pickedScope, setScope] = useState<Scope | null>(null);
  const [query, setQuery] = useState('');
  const scope = pickedScope ?? (query.trim() ? 'all' : 'active');
  const timeline = view === 'timeline';
  const wide = useMediaQuery('(min-width: 960px)');
  const { width } = useNavWidth();
  // Leave room for both the list and the inspector, otherwise open details in the sheet.
  const inline = useMediaQuery(`(min-width: ${Math.max(1100, RAIL_WIDTH + width + 760)}px)`);
  const params = new URLSearchParams(useSearch());
  const tag = params.get('tag') || undefined;
  const linkedJob = params.get('job');
  const untagged = !tag && params.get('untagged') === '1';
  const project = params.get('project') || undefined;
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [view, scope, query, tag, untagged, project]);
  const spaces = useSpaces();
  const members = project && project !== NO_PROJECT ? spaces?.find((s) => s.id === project)?.members : undefined;
  const projects = useMemo<JobFilter['projects']>(() => (!project ? undefined : project === NO_PROJECT ? NO_PROJECT : [project, ...(members ?? [])]), [project, members]);
  const filter = { tag, untagged, projects, query };
  const narrowed = filtering(filter);
  const failedOnly = scope === 'failed';
  const showHistory = scope === 'finished' || scope === 'all' || failedOnly;
  const expandedRequested = timeline || narrowed || showHistory || !!linkedJob;
  useJobsLive(expandedRequested);
  const { list, error, expanded } = useJobs();
  const now = useNow();

  const shown = useMemo(() => (list ? filterList(list, { tag, untagged, projects, query }) : null), [list, tag, untagged, projects, query]);
  const tags = useMemo(() => (list ? tagChips(projects ? filterList(list, { projects }) : list) : null), [list, projects]);
  const byProject = useMemo(() => (list ? projectCounts(list) : null), [list]);
  const { actions, byId, overlays, confirm, selectedId, dismiss } = useJobActions(list, now, { inline });
  const projectList = useMemo(() => list ? jobsForScope(filterList(list, { query }), scope) : null, [list, query, scope]);
  // Keep the output open as a job finishes, but leave the previous selection behind on a new search.
  useLayoutEffect(dismiss, [dismiss, scope, query, project, tag, untagged]);
  const openedLink = useRef<string | null>(null);
  useEffect(() => {
    if (!linkedJob) openedLink.current = null;
    if (!linkedJob || openedLink.current === linkedJob || !byId.has(linkedJob)) return;
    openedLink.current = linkedJob;
    actions.onShow(linkedJob);
  }, [linkedJob, byId, actions]);
  const scoped = useMemo(() => shown ? jobsForScope(shown, scope) : null, [shown, scope]);
  const groups = useMemo(() => view === 'project' && scoped ? groupProjects(scoped) : [], [scoped, view]);
  const chart = timeline && !!(scoped?.running.length || scoped?.queued.length);
  const history = !!scoped?.ended.length;
  const waitingForHistory = showHistory && !expanded && !error;
  const capped = !!list && list.ended.length >= (expanded ? HISTORY_LIMIT : LATEST_ENDED);

  const pickView = (next: View) => {
    setView(next);
    try {
      localStorage.setItem(VIEW_KEY, next);
    } catch {}
  };

  const clearFilters = () => {
    setQuery('');
    if (project || tag || untagged) go('/jobs');
  };

  const clearHistory = async () => {
    const ok = await confirm({
      title: 'Clear the finished jobs?',
      body: 'All finished jobs leave this list. Their sessions and runs of Experiments stay.',
      confirm: 'Clear',
      danger: true,
    });
    if (!ok) return;
    await del('/api/jobs/ended').then(() => {
      if (list?.ended.some((job) => job.id === selectedId)) dismiss();
    }, toastError);
    await loadJobs();
  };

  const row = (job: JobEntry) => (
    <JobListRow key={job.id} job={job} now={now} waits={waitsFor(job, byId)}
      projectShown={view === 'project' || (!!project && !members?.length)} selected={selectedId === job.id} actions={actions} />
  );

  const viewsBar = (
    <div className="jobs-views" role="group" aria-label="View">
      {views.map(([id, label, Icon]) => (
        <button key={id} type="button" data-job-view={id} aria-pressed={id === view} onClick={() => pickView(id)}>
          <Icon size={15} aria-hidden /><span>{label}</span>
        </button>
      ))}
    </div>
  );

  if (!list || !shown || !tags || !scoped || !byProject || !projectList) {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <PageHeader title="Jobs" tip="jobs" />
        {error ? (
          <Empty icon={<Hourglass size={20} />} title="The jobs could not be read">
            <p>{error}</p>
            <Button className="mt-4" variant="secondary" onClick={() => void loadJobs()}>Try again</Button>
          </Empty>
        ) : <div className="flex justify-center py-14"><Throbber size={28} /></div>}
      </div>
    );
  }
  const scopesNav = <ScopeList scope={scope} onChange={setScope} list={shown} capped={capped} wide={wide} />;
  const clear = history && scope !== 'all' && (
    <Button size="sm" variant="ghost" icon={<Trash2 size={13} />} onClick={() => void clearHistory()} className="text-fg-3">Clear history</Button>
  );
  return (
    <div data-i18n="jobs" className="jobs-workspace" data-wide={wide}>
      {wide && (
        <NavPane>
          <aside className="jobs-sidebar flex h-full min-h-0 w-full flex-col border-r border-line">
            <div data-nav-head>
              <h1 data-tip="jobs" data-nav-title className="flex-1">Jobs</h1>
            </div>
            <div data-nav-list className="min-h-0 flex-1 overflow-y-auto [overflow-wrap:anywhere]">
              {scopesNav}
              <ProjectLinks list={projectList} project={project} />
            </div>
          </aside>
        </NavPane>
      )}
      <div className="jobs-center">
        {!wide && (
          <header className="jobs-top">
            <div className="flex items-center gap-1">
              <NavButton />
              <h1 data-tip="jobs" className="text-[16px] font-semibold tracking-tight">Jobs</h1>
            </div>
            {viewsBar}
            <WorkspaceSearch />
          </header>
        )}
        <div className="jobs-tools">
          {wide && viewsBar}
          <Toolbar tags={tags} projects={byProject} tag={tag} untagged={untagged} project={project} query={query} onQuery={setQuery} showProjects={!wide} />
          {wide && <WorkspaceSearch />}
          {!wide && scopesNav}
        </div>
        <div ref={scroller} className="jobs-scroll">
          <div className="jobs-list" key={JSON.stringify([query, project, tag, untagged, scope, view])}>
            {error && <p role="status" className="text-[12.5px] text-warn">This list could not be read again. It shows what was there before.</p>}
            {view === 'project' ? (
              <>
                {clear && <div className="flex justify-end">{clear}</div>}
                {groups.map((group) => <ProjectGroup key={group.project?.id ?? NO_PROJECT} group={group} now={now} row={row} />)}
              </>
            ) : (
              <>
                {chart ? <Timeline list={{ ...scoped, ended: shown.ended }} now={now} onOpen={actions.onDetails} /> : (
                  <>
                    <JobSection label="Running" count={scoped.running.length}><Rows>{scoped.running.map(row)}</Rows></JobSection>
                    <JobSection label="Queued" count={scoped.queued.length}><Rows>{scoped.queued.map(row)}</Rows></JobSection>
                  </>
                )}
                <JobSection label="Servers" count={scoped.servers.length}><Rows>{scoped.servers.map(row)}</Rows></JobSection>
                <JobSection label={failedOnly ? 'Failed' : 'Finished'} count={scoped.ended.length} actions={clear}>
                  <History jobs={scoped.ended} now={now} row={row} />
                </JobSection>
              </>
            )}
            {history && expanded && capped && <p className="text-[12px] text-fg-3">History shows the 500 most recent finished jobs.</p>}
            {waitingForHistory && <div role="status" className="flex items-center gap-2 text-[13px] text-fg-3"><Throbber size={16} /> <span>Loading finished jobs…</span></div>}
            {!jobCounts(scoped).all && !waitingForHistory && (
              <Empty icon={<Hourglass size={20} />} title={narrowed || scope === 'running' || scope === 'queued' || scope === 'servers' ? 'No jobs match.' : failedOnly ? 'No failed jobs.' : scope === 'finished' || scope === 'all' ? 'No finished jobs.' : 'No active jobs.'}>
                {narrowed ? (
                  <>
                    {showHistory && expanded && capped && <p>History shows the 500 most recent finished jobs.</p>}
                    <Button size="sm" variant="secondary" onClick={clearFilters}>Clear filters</Button>
                  </>
                ) : scope === 'active' ? <p>Background work from your sessions appears here as it starts.</p> : null}
              </Empty>
            )}
          </div>
        </div>
      </div>
      {overlays}
    </div>
  );
}
