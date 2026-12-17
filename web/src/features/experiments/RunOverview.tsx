import { useDeferredValue, useMemo, useState } from 'react';
import { ArrowUpRight, Boxes, ChevronDown, FolderOpen, List, Search, X } from 'lucide-react';
import type { RunRecord } from '@shared/experiments';
import { useSpaces } from '../spaces/state';
import { runKey } from './analysis';
import { useSeries } from './api';
import { OverviewRun } from './OverviewRun';
import { overviewRuns, runScope, type Scope } from './overviewRuns';
import { lastOf, type Entry } from './Sidebar';
import { standingsOf } from './runList';
import './RunOverview.css';

const labels = { all: 'All runs', running: 'Running', issue: 'Needs you', queued: 'Queued', done: 'Finished' };
const scopes = Object.keys(labels) as Scope[];
const sectionSize = 12;

type PlaceOf = (r: RunRecord) => { name: string };
export function useRunOverview(runs: RunRecord[] | null, entries: Entry[], placeOf: PlaceOf) {
  const spaces = useSpaces();
  const names = useMemo(() => new Map(spaces?.map((s) => [s.id, s.name])), [spaces]);
  const titles = useMemo(() => new Map(entries.map((e) => [e.group, e.group ? e.title : ''])), [entries]);
  const [project, select] = useState('');
  const [scope, setScope] = useState<Scope>('all');
  const [query, setQuery] = useState('');
  const [byProject, setByProject] = useState(false);
  const stand = useMemo(() => {
    const hidden = new Set(entries.filter((e) => e.archivedAt).map((e) => e.group));
    return standingsOf((runs ?? []).filter((r) => !hidden.has(r.group ?? '')).sort((a, b) => lastOf(b) - lastOf(a)));
  }, [runs, entries]);
  const result = useMemo(() => overviewRuns(stand.rows, names, titles, placeOf, project, query, scope), [stand, names, titles, placeOf, project, query, scope]);
  const choose = (id: string) => {
    select(id);
    setScope('all');
    setQuery('');
  };
  const projects = result.projects;
  // A live refresh can remove the last run in the selected project. Keep its name and a way back.
  const choices = project && !projects.some((p) => p.id === project)
    ? [...projects, { id: project, name: names.get(project) ?? project, running: 0, total: 0 }]
    : projects;
  return { ...result, names, titles, stand, scope, setScope, query, setQuery, byProject, setByProject,
    nav: { projects: choices, value: project, onChange: choose } };
}
export type Overview = ReturnType<typeof useRunOverview>;

export function GroupSwitch({ view }: { view: Overview }) {
  return (
    <div className="xpo-switch" role="group" aria-label="Group by">
      <button type="button" data-group="status" title="By status" aria-pressed={!view.byProject} onClick={() => view.setByProject(false)}><List size={15} /><span className="@max-[540px]/nav-actions:sr-only">By status</span></button>
      <button type="button" data-group="project" title="By project" aria-pressed={view.byProject} onClick={() => view.setByProject(true)}><Boxes size={15} /><span className="@max-[540px]/nav-actions:sr-only">By project</span></button>
    </div>
  );
}

export function RunFilters({ view }: { view: Overview }) {
  const { scope, setScope, counts, query, setQuery } = view;
  return (
    <div className="xpo-tools">
      <div className="xpo-scopes" role="group" aria-label="Run status">
        {scopes.map((key) => (
          <button type="button" key={key} data-scope={key} aria-pressed={scope === key} onClick={() => setScope(key)}>
            <span>{labels[key]}</span><b className="tnum">{counts[key]}</b>
          </button>
        ))}
      </div>
      <select className="xpo-select" aria-label="Run status" value={scope} onChange={(e) => setScope(e.target.value as Scope)}>
        {scopes.map((key) => <option key={key} value={key}>{labels[key]} · {counts[key]}</option>)}
      </select>
      <label className="xpo-search">
        <Search size={15} />
        <input type="search" aria-label="Find a run" placeholder="Find a run" value={query} onChange={(e) => setQuery(e.target.value)} spellCheck={false} />
        {query && <button type="button" aria-label="Clear search" onClick={(e) => {
          setQuery('');
          e.currentTarget.parentElement?.querySelector('input')?.focus();
        }}><X size={15} /></button>}
      </label>
    </div>
  );
}

type ListProps = {
  view: Overview;
  placeOf: PlaceOf;
  picked: Set<string>;
  onOpenRun: (run: RunRecord) => void;
  onOpenExperiment: (group: string) => void;
  onPick: (run: RunRecord) => void;
  onStar: (run: RunRecord) => void;
};

function groupBy(rows: RunRecord[], getKey: (r: RunRecord) => string) {
  const groups = new Map<string, RunRecord[]>();
  for (const r of rows) {
    const key = getKey(r);
    const list = groups.get(key);
    if (list) list.push(r);
    else groups.set(key, [r]);
  }
  return groups;
}

// Keep the curve cache across filter changes. A remote run needs a separate request.
export function RunGroups(props: ListProps) {
  const { rows, query, scope, byProject, nav } = props.view;
  const visible = useDeferredValue(rows);
  const curves = useSeries(useMemo(() => visible.filter((r) => r.metrics?.last && (r.status === 'running' || r.status === 'done')).slice(0, 24), [visible]));
  return <Sections key={JSON.stringify([query, scope, byProject, nav.value])} {...props} curves={curves} />;
}

function Sections({ view, placeOf, picked, onOpenRun, onOpenExperiment, onPick, onStar, curves }: ListProps & { curves: ReturnType<typeof useSeries> }) {
  const { rows, titles, byProject, names } = view;
  const [closed, setClosed] = useState<Set<string>>(new Set());
  const [limits, setLimits] = useState<Record<string, number>>({});
  const groups = groupBy(rows, byProject ? (r) => r.project || '*' : runScope);

  if (!rows.length) return (
    <div className="xpo-empty">
      <Search size={20} />
      <p>No matching runs</p>
      <button type="button" onClick={() => view.nav.onChange('')}>Clear filters</button>
    </div>
  );

  function block(key: string, label: string, list: RunRecord[], group?: string) {
    const open = !closed.has(key);
    const limit = limits[key] ?? sectionSize;
    const working = byProject && list.filter((r) => runScope(r) === 'running').length;
    const issue = byProject && list.some((r) => runScope(r) === 'issue');
    return (
      <section key={key} className="xpo-block" data-scope={byProject ? undefined : key}>
        <div className="xpo-heading">
          <button type="button" aria-expanded={open} onClick={() => {
            const next = new Set(closed);
            if (open) next.add(key);
            else next.delete(key);
            setClosed(next);
          }}>
            <ChevronDown size={15} />
            {!byProject && <i />}
            <strong translate={group ? 'no' : undefined}>{label}</strong>
            <span className="xpo-count tnum">{list.length}</span>
            {!!working && <span className="xpo-working">{`${working} running`}</span>}
            {issue && <span className="xpo-issue">Needs you</span>}
          </button>
          {group !== undefined && <button type="button" className="xpo-open" onClick={() => onOpenExperiment(group)}>Open <ArrowUpRight size={14} /></button>}
        </div>
        {open && list.slice(0, limit).map((r) => {
          const id = runKey(r);
          return <OverviewRun key={id} run={r} projectName={r.project ? names.get(r.project) ?? r.project : 'No project'}
            experiment={r.group ? titles.get(r.group) ?? r.group : ''} byProject={byProject} series={curves[id]}
            place={placeOf(r).name} selected={picked.has(id)} onPick={() => onPick(r)} onOpen={() => onOpenRun(r)}
            onStar={() => onStar(r)} onExperiment={() => onOpenExperiment(r.group ?? '')} />;
        })}
        {open && list.length > sectionSize && (
          <button type="button" className="xpo-more" onClick={() => setLimits({ ...limits, [key]: limit < list.length ? limit + 30 : sectionSize })}>
            {limit < list.length ? 'Show more' : 'Show fewer'}
          </button>
        )}
      </section>
    );
  }

  if (!byProject) return <>{Array.from(groups, ([key, list]) => block(key, key === 'running' ? 'Running now' : labels[key as Scope], list))}</>;
  return (
    <>
      {view.projects.map(({ id, name }) => {
        const list = groups.get(id);
        if (!list) return null;
        const experiments = groupBy(list, (r) => r.group ?? '');
        return (
          <section key={id} data-overview-project={id} className="xpo-project">
            <h2><FolderOpen size={17} /><strong translate={id === '*' ? undefined : 'no'}>{name}</strong><span className="tnum">{list.length}</span></h2>
            {Array.from(experiments, ([group, runs]) => block(JSON.stringify([id, group]), group ? titles.get(group) ?? group : 'Runs without an experiment', runs, group))}
          </section>
        );
      })}
    </>
  );
}
