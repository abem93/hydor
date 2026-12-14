// Search and filter background work by status, project and kind. The timeline plots running and queued jobs.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChartGantt, ChevronDown, ChevronRight, Hourglass, List, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useSearch } from 'wouter';
import type { JobEntry, JobsList } from '@shared/jobs';
import { del } from '../../lib/api';
import { go } from '../../lib/nav';
import { toastError } from '../../lib/store';
import { Button, cx, Empty, MenuItem, MenuSep, Popover, Segmented, Throbber } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { PageHeader } from '../layout/PageHeader';
import { SpaceMark } from '../spaces/parts';
import { useSpaces } from '../spaces/state';
import { useJobActions } from './actions';
import { JobListRow } from './JobRow';
import { HISTORY_LIMIT, LATEST_ENDED, loadJobs, useJobs, useJobsLive, useNow } from './store';
import { byDay, filtering, filterList, groupProjects, NO_PROJECT, projectCounts, tagChips, type JobFilter, type ProjectJobGroup } from './tags';
import { Timeline } from './Timeline';
import { filterButton, Toolbar } from './Toolbar';
import { waitsFor } from './words';

type View = 'list' | 'timeline';
type Scope = 'all' | 'active' | 'running' | 'queued' | 'servers' | 'finished' | 'failed';
const VIEW_KEY = 'hydor.jobs.view';
const HISTORY_PAGE = 25;
const dayName = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' });

function savedView(): View {
  try {
    return localStorage.getItem(VIEW_KEY) === 'timeline' ? 'timeline' : 'list';
  } catch {
    return 'list';
  }
}

function StatusMenu({ scope, onChange, list, capped }: { scope: Scope; onChange: (scope: Scope) => void; list: JobsList; capped: boolean }) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const labelId = useId();
  const valueId = useId();
  const failed = list.ended.filter((job) => job.state === 'failed').length;
  const options: { value: Scope; label: string; count?: number }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active', count: list.running.length + list.queued.length + (list.servers?.length ?? 0) },
    { value: 'running', label: 'Running', count: list.running.length },
    { value: 'queued', label: 'Queued', count: list.queued.length },
    { value: 'servers', label: 'Servers', count: list.servers?.length ?? 0 },
    { value: 'finished', label: 'Finished' },
    { value: 'failed', label: 'Failed', count: failed },
  ];
  return (
    <>
      <button type="button" ref={anchor} aria-labelledby={`${labelId} ${valueId}`} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)} className={cx(filterButton, 'border-accent/50 bg-accent-soft text-fg')}>
        <SlidersHorizontal size={14} aria-hidden className="hidden shrink-0 text-fg-3 sm:block" />
        <span id={labelId} className="sr-only">Job status</span>
        <span id={valueId} className="min-w-0 truncate">{options.find((option) => option.value === scope)?.label}</span>
        <ChevronDown size={14} aria-hidden className="shrink-0 text-fg-3" />
      </button>
      <Popover anchor={anchor} open={open} onClose={() => setOpen(false)} width={210} title="Job status">
        <div className="px-2.5 pt-1.5 pb-1 text-[12px] font-medium text-fg-3">Job status</div>
        {options.map(({ value, label, count }) => (
          <div key={value}>
            {value === 'finished' && <MenuSep />}
            <MenuItem
              checked={scope === value}
              hint={count == null ? undefined : <span className={cx('tnum', value === 'failed' && count > 0 && 'text-err')}>{value === 'failed' && capped && count > 0 ? `${count}+` : count}</span>}
              onClick={() => {
                setOpen(false);
                onChange(value);
              }}
            >
              {label}
            </MenuItem>
          </div>
        ))}
      </Popover>
    </>
  );
}

function Rows({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-line rounded-xl border border-line bg-panel">{children}</div>;
}

function History({ jobs, now, row }: { jobs: JobEntry[]; now: number; row: (job: JobEntry) => ReactNode }) {
  const [limit, setLimit] = useState(HISTORY_PAGE);
  return (
    <div className="space-y-3 p-3">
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
  const failedOnly = !timeline && scope === 'failed';
  const showHistory = timeline || scope === 'finished' || scope === 'all' || failedOnly;
  const expandedRequested = narrowed || showHistory || !!linkedJob;
  useJobsLive(expandedRequested);
  const { list, error, expanded } = useJobs();
  const now = useNow();

  const shown = useMemo(() => (list ? filterList(list, { tag, untagged, projects, query }) : null), [list, tag, untagged, projects, query]);
  const tags = useMemo(() => (list ? tagChips(projects ? filterList(list, { projects }) : list) : null), [list, projects]);
  const byProject = useMemo(() => (list ? projectCounts(list) : null), [list]);
  const { actions, byId, overlays, confirm } = useJobActions(list, now);
  const openedLink = useRef<string | null>(null);
  useEffect(() => {
    if (!linkedJob) openedLink.current = null;
    if (!linkedJob || openedLink.current === linkedJob || !byId.has(linkedJob)) return;
    openedLink.current = linkedJob;
    actions.onShow(linkedJob);
  }, [linkedJob, byId, actions]);
  const groups = useMemo(() => {
    if (!shown) return [];
    const active = !timeline && (scope === 'active' || scope === 'all');
    return groupProjects({
      ...shown,
      running: active || (!timeline && scope === 'running') ? shown.running : [],
      queued: active || (!timeline && scope === 'queued') ? shown.queued : [],
      servers: active || (!timeline && scope === 'servers') ? shown.servers : [],
      ended: showHistory ? (failedOnly ? shown.ended.filter((job) => job.state === 'failed') : shown.ended) : [],
    });
  }, [shown, scope, timeline, showHistory, failedOnly]);
  const chart = timeline && !!(shown?.running.length || shown?.queued.length);
  const history = groups.some((group) => group.ended.length > 0);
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
    await del('/api/jobs/ended').catch(toastError);
    await loadJobs();
  };

  const row = (job: JobEntry) => (
    <JobListRow key={job.id} job={job} now={now} waits={waitsFor(job, byId)} projectShown actions={actions} />
  );

  return (
    <div data-i18n="jobs" className="flex h-full min-h-0 flex-col">
      <PageHeader
        title="Jobs"
        tip="jobs"
        actions={
          <Segmented<View>
            size="sm"
            value={view}
            onChange={pickView}
            options={[
              { value: 'list', label: 'List', icon: <List size={13} /> },
              { value: 'timeline', label: 'Timeline', icon: <ChartGantt size={13} /> },
            ]}
          />
        }
      />
      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-5xl px-3 pb-[max(24px,var(--safe-bottom))] sm:px-6">
          {list && error && <p role="status" className="pt-3 text-[12.5px] text-warn">This list could not be read again. It shows what was there before.</p>}
          {!list || !shown || !tags || !byProject ? (
            error ? (
              <Empty icon={<Hourglass size={20} />} title="The jobs could not be read">
                <p>{error}</p>
                <Button className="mt-4" variant="secondary" onClick={() => void loadJobs()}>Try again</Button>
              </Empty>
            ) : (
              <div className="flex justify-center py-14 text-fg-3"><Throbber size={28} /></div>
            )
          ) : (
            <>
              <div className="sticky top-0 z-30 space-y-2 border-b border-line bg-bg py-3">
                <Toolbar
                  tags={tags}
                  projects={byProject}
                  tag={tag}
                  untagged={untagged}
                  project={project}
                  query={query}
                  onQuery={setQuery}
                  status={!timeline && <StatusMenu scope={scope} onChange={setScope} list={shown} capped={capped} />}
                />
              </div>
              <div className="space-y-3 pt-4">
                {chart && <Timeline list={shown} now={now} onOpen={actions.onDetails} />}
                {history && (timeline || scope !== 'all') && (
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-[14px] font-semibold text-fg">{failedOnly ? 'Failed' : 'Finished'}</h2>
                    <Button size="sm" variant="ghost" icon={<Trash2 size={13} />} onClick={() => void clearHistory()} className="text-fg-3">Clear history</Button>
                  </div>
                )}
                <div key={JSON.stringify([query, project, tag, untagged, scope, view])} className="space-y-3">
                  {groups.map((group) => <ProjectGroup key={group.project?.id ?? NO_PROJECT} group={group} now={now} row={row} />)}
                </div>
                {history && expanded && capped && <p className="text-[12px] text-fg-3">History shows the 500 most recent finished jobs.</p>}
                {waitingForHistory && (
                  <div role="status" className="flex items-center gap-2 text-[13px] text-fg-3"><Throbber size={16} /> <span>Loading finished jobs…</span></div>
                )}
                {!groups.length && !chart && !waitingForHistory && (
                  <Empty icon={<Hourglass size={20} />} title={narrowed || scope === 'running' || scope === 'queued' || scope === 'servers' ? 'No jobs match.' : failedOnly ? 'No failed jobs.' : scope === 'finished' ? 'No finished jobs.' : 'No active jobs.'}>
                    {narrowed ? (
                      <>
                        {showHistory && expanded && capped && <p>History shows the 500 most recent finished jobs.</p>}
                        <Button size="sm" variant="secondary" onClick={clearFilters}>Clear filters</Button>
                      </>
                    ) : !showHistory && scope === 'active' ? <p>Background work from your sessions appears here as it starts.</p> : null}
                  </Empty>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      {overlays}
    </div>
  );
}
