// Runs grouped by status or project. Keep the experiment catalog, evaluations and the sortable history within reach.
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, FlaskConical, Gauge, Plus } from 'lucide-react';
import { ProjectNav } from './ProjectNav';
import { GroupSwitch, RunFilters, RunGroups, type Overview } from './RunOverview';
import type { QueueNow, RunRecord } from '@shared/experiments';
import type { EvaluationListed } from '@shared/evaluations';
import type { Evolution } from '@shared/evolve';
import { Button, cx, Empty } from '../../components/ui';
import { AgentHoursLine } from './AgentHours';
import { bestRun, keyMetricOf, valueOf } from './analysis';
import { num } from './api';
import { LOCALE } from '../../i18n/locale';
import { nightDay } from './nightWords';
import { RunsTable, type RunsSort } from './RunsTable';
import { toastError } from '../../lib/store';
import { markRun } from './marksApi';
import { standingsOf } from './runList';
import { activeTone, agoWords, ArchivedExperiments, byCategory, type Entry, EvaluationLine, findEntries, FindBox, fullDate, GpuMeters, QueueLine, RunCount, VerdictWord } from './Sidebar';

const NO_COLUMNS = { metrics: [], params: [] };

/** An experiment: its category, title, description, and how its runs are going and did. */
function ExperimentCard({ e, onOpen }: { e: Entry & { viaRuns?: number }; onOpen: () => void }) {
  const metric = useMemo(() => keyMetricOf(e.rows), [e.rows]);
  const best = useMemo(() => (metric ? bestRun(e.rows, metric, 'best') : undefined), [e.rows, metric]);
  const bestValue = best && metric ? valueOf(best, metric, 'best') : undefined;
  const active = e.going + e.waiting > 0;
  return (
    <button type="button" onClick={onOpen} className="flex min-w-0 flex-col gap-1 rounded-xl border border-line bg-panel p-3.5 text-left transition-colors hover:bg-bg-1">
      {e.category && (
        <div translate="no" className="truncate text-[11px] font-medium tracking-wide text-fg-3 uppercase">
          {e.category}
        </div>
      )}
      <div translate="no" className="line-clamp-2 text-[14px] leading-snug font-semibold break-words text-fg">
        {e.group ? e.title : <span translate="yes">Runs without an experiment</span>}
      </div>
      {e.description && (
        <div translate="no" className="line-clamp-3 text-[12.5px] leading-snug text-fg-2">
          {e.description}
        </div>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-1.5 gap-y-0.5 pt-1.5 text-[12px] text-fg-3">
        {active && <span className={cx('h-1.5 w-1.5 shrink-0 rounded-full', activeTone(e))} />}
        <span>
          <RunCount e={e} />
        </span>
        {e.going > 0 && (
          <>
            <span>·</span>
            <span>{`${e.going} running`}</span>
          </>
        )}
        {e.waiting > 0 && (
          <>
            <span>·</span>
            <span>{`${e.waiting} waiting`}</span>
          </>
        )}
        <span>·</span>
        <span title={fullDate(e.lastAt)}>{agoWords(e.lastAt)}</span>
        {e.verdict && e.verdict !== 'open' && (
          <>
            <span>·</span>
            <VerdictWord verdict={e.verdict} />
          </>
        )}
      </div>
      {/* The best on a line of its own: after the counts it would wrap with a separator left hanging. */}
      {metric && bestValue !== undefined && (
        <div className="text-[12px] text-fg-3">
          Best{' '}
          <span translate="no" className="text-fg-2">
            {metric}
          </span>{' '}
          <span className="tnum font-medium text-fg-2">{num(bestValue)}</span>
        </div>
      )}
    </button>
  );
}

/** On a narrow screen, which has no column: the evaluations as cards. */
function Evaluations({ evaluations, scoring, evolving, onOpen }: { evaluations: EvaluationListed[]; scoring: Set<string>; evolving: Map<string, Evolution>; onOpen: (id: string) => void }) {
  if (!evaluations.length) return null;
  return (
    <section data-intro="exp-evals">
      <h2 className="mb-2 text-[13px] font-semibold text-fg">Evaluations</h2>
      <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr))]">
        {evaluations.map((ev) => (
          <button key={ev.id} type="button" onClick={() => onOpen(ev.id)} className="flex min-w-0 flex-col gap-1 rounded-xl border border-line bg-panel p-3.5 text-left transition-colors hover:bg-bg-1">
            <div translate="no" className="line-clamp-2 text-[14px] leading-snug font-semibold break-words text-fg">
              {ev.name}
            </div>
            <div translate="no" className="truncate font-mono text-[12px] text-fg-3">
              {ev.metric}
            </div>
            <EvaluationLine ev={ev} scoring={scoring.has(ev.id)} evolving={evolving.get(ev.id)} />
          </button>
        ))}
      </div>
    </section>
  );
}

export function Home({
  view,
  onRetry,
  runs,
  evaluations,
  scoring,
  evolving,
  onOpenEvaluation,
  error,
  entries,
  queue,
  q,
  onQ,
  narrow,
  picked,
  onPick,
  onPickMany,
  onOpenRun,
  onOpenExperiment,
  onNewRun,
  placeOf,
  night,
  onLeaveNight,
}: {
  view: Overview;
  onRetry: () => void;
  /** null while they load. */
  runs: RunRecord[] | null;
  error: string | null;
  entries: Entry[];
  queue: QueueNow | null;
  /** What the Find box says (the sidebar's, on a wide screen). */
  q: string;
  onQ: (q: string) => void;
  /** Under 1024px: the queue, the GPUs and the Find box show here. */
  narrow: boolean;
  picked: Set<string>;
  onPick: (r: RunRecord) => void;
  onPickMany: (rs: RunRecord[], on: boolean) => void;
  onOpenRun: (r: Pick<RunRecord, 'id' | 'machine'>) => void;
  onOpenExperiment: (group: string) => void;
  onNewRun: () => void;
  placeOf: (r: RunRecord) => { id: string; name: string };
  /** The night the address names (?night=, from the morning's notice): its runs show first, and the latest ones not. */
  night: { date: string; runs: RunRecord[] | null } | null;
  onLeaveNight: () => void;
  evaluations: EvaluationListed[];
  /** The ids of those being scored now. */
  scoring: Set<string>;
  /** The evolution working on each evaluation. */
  evolving: Map<string, Evolution>;
  onOpenEvaluation: (id: string) => void;
}) {
  const [sort, setSort] = useState<RunsSort>(null);
  const { titles: titleOf, stand, query, scope, byProject, nav } = view;
  const all = runs ?? [];
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scroller.current?.parentElement) scroller.current.parentElement.scrollTop = 0;
  }, [query, scope, byProject, nav.value]);
  const [table, setTable] = useState(false);
  const history = useMemo(() => {
    if (!table) return [];
    const matched = new Set(view.rows);
    return stand.rows.filter((r) => matched.has(r));
  }, [table, stand, view.rows]);
  const listed = useMemo(() => entries.filter((e) => !e.archivedAt), [entries]);
  const archived = useMemo(() => entries.filter((e) => e.archivedAt), [entries]);
  const found = useMemo(() => findEntries(listed, q), [listed, q]);
  const cards = useMemo(() => {
    const { blocks, none } = byCategory(found);
    return [...blocks.flatMap((b) => b.items), ...(none ? [none] : [])];
  }, [found]);

  // The night's runs but those put aside.
  const nightShown = useMemo(() => {
    const gone = new Set(archived.map((e) => e.group));
    const mine = (night?.runs ?? []).filter((r) => !gone.has(r.group ?? ''));
    const away = new Set(standingsOf(mine).archived);
    return mine.filter((r) => !away.has(r));
  }, [night?.runs, archived]);
  const places = useMemo(() => new Set(all.map((r) => placeOf(r).id)), [all, placeOf]);

  const star = (r: RunRecord) => void markRun(r, { starred: !r.starredAt }).catch(toastError);

  if (runs && !runs.length) {
    return (
      <div className="mx-auto max-w-[1200px] px-5 py-4">
        {narrow && <Top runs={runs} queue={queue} q={q} onQ={onQ} onOpenRun={onOpenRun} />}
        {narrow && <Evaluations evaluations={evaluations} scoring={scoring} evolving={evolving} onOpen={onOpenEvaluation} />}
        <Empty icon={<FlaskConical size={20} />} title="No runs yet">
          <p>Experiments runs your jobs when a GPU is free, keeps a record of each (its code, settings, log and metrics) and tells you when it is done.</p>
          <div className="mt-4 flex justify-center">
            <Button variant="primary" icon={<Plus size={15} />} onClick={onNewRun}>
              New run
            </Button>
          </div>
          <p className="mt-4">or ask any agent: “train this on a free GPU and tell me when it’s done”</p>
        </Empty>
      </div>
    );
  }

  return (
    <div ref={scroller} className="xpo">
      {error && <div role="alert" className="flex items-center gap-3 text-[13px] text-warn">
        <span>{error}</span><Button size="sm" onClick={onRetry}>Retry</Button>
      </div>}

      {night && (
        <section>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h2 className="mr-auto text-[13px] font-semibold text-fg">
              <span>The night of</span> <span>{nightDay(night.date)!.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            </h2>
            <button type="button" onClick={onLeaveNight} className="rounded-lg px-1 py-1 text-[12.5px] text-accent hover:underline">
              Show the latest runs
            </button>
          </div>
          {!night.runs ? (
            <div className="h-40 animate-pulse rounded-xl border border-line bg-bg-1" aria-hidden />
          ) : nightShown.length ? (
            <RunsTable
              onStar={star}
              runs={nightShown}
              columns={NO_COLUMNS}
              experiment={(r) => (r.group ? (titleOf.get(r.group) ?? r.group) : null)}
              summary
              where={places.size > 1 ? (r) => placeOf(r).name : undefined}
              picked={picked}
              onPick={onPick}
              onPickAll={(rs, on) => onPickMany(rs, on)}
              onOpen={onOpenRun}
              sort={sort}
              onSort={setSort}
              limit={100}
            />
          ) : (
            <p className="py-3 text-[13px] text-fg-3">No run of that night is kept.</p>
          )}
        </section>
      )}

      {runs === null ? (!error && <div role="status" aria-label="Loading…" className="h-40 rounded-xl border border-line bg-bg-1 motion-safe:animate-pulse" />) : (
        <>
          <div className="xpo-controls">
            <h1 className="xpo-title" translate={nav.value && nav.value !== '*' ? 'no' : undefined}>{nav.value ? (nav.projects.find((p) => p.id === nav.value)?.name ?? nav.value) : 'Overview'}</h1>
            {narrow && (
              <>
                <GroupSwitch view={view} />
                <div className="xpo-compact">
                  <ProjectNav {...nav} narrow />
                  <details data-intro="exp-queue">
                    <summary><Gauge size={15} />Compute<ChevronDown size={14} /></summary>
                    <div className="space-y-3">
                      <QueueLine runs={all} />
                      {queue && <GpuMeters gpus={queue.gpus} runs={all} onOpen={(id) => onOpenRun({ id })} className="sm:grid-cols-4" />}
                      <AgentHoursLine queue={queue} />
                    </div>
                  </details>
                </div>
              </>
            )}
            <RunFilters view={view} />
          </div>
          <div data-intro="exp-runs" className="xpo-results">
            <RunGroups view={view} picked={picked}
              placeOf={placeOf} onPick={onPick} onOpenRun={onOpenRun} onStar={star} onOpenExperiment={onOpenExperiment} />
          </div>
          {!night && view.rows.length > 0 && (
            <details className="xpo-extra" onToggle={(e) => setTable(e.currentTarget.open)}>
              <summary><ChevronDown size={15} />Latest runs</summary>
              {table && <RunsTable
                onStar={star}
                earlier={stand.earlier}
                runs={history}
                columns={NO_COLUMNS}
                experiment={(r) => (r.group ? (titleOf.get(r.group) ?? r.group) : null)}
                summary
                where={places.size > 1 ? (r) => placeOf(r).name : undefined}
                picked={picked}
                onPick={onPick}
                onPickAll={onPickMany}
                onOpen={onOpenRun}
                sort={sort}
                onSort={setSort}
                limit={50}
              />}
            </details>
          )}
          {narrow && <Evaluations evaluations={evaluations} scoring={scoring} evolving={evolving} onOpen={onOpenEvaluation} />}
          <details className="xpo-extra" data-intro={narrow && cards.length ? 'exp-list' : undefined}>
            <summary><ChevronDown size={15} />Experiments</summary>
            {narrow && <FindBox value={q} onChange={onQ} className="mb-3" />}
            {cards.length ? (
              <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))]">
                {cards.map((e) => (
                  <ExperimentCard key={e.group} e={e} onOpen={() => onOpenExperiment(e.group)} />
                ))}
              </div>
            ) : q.trim() ? (
              <p className="py-4 text-[13px] text-fg-3">No experiment is like that.</p>
            ) : null}
            {narrow && <ArchivedExperiments entries={archived} onOpen={onOpenExperiment} className="mt-2" />}
          </details>
        </>
      )}
    </div>
  );
}

/** On a narrow screen: the queue, the GPUs and the Find box, as the sidebar has them. */
function Top({ runs, queue, q, onQ, onOpenRun }: { runs: RunRecord[]; queue: QueueNow | null; q: string; onQ: (q: string) => void; onOpenRun: (r: Pick<RunRecord, 'id' | 'machine'>) => void }) {
  return (
    <div className="mb-5 space-y-3">
      <div data-intro="exp-queue" className="space-y-3">
        <QueueLine runs={runs} />
        {queue && queue.gpus.length > 0 && <GpuMeters gpus={queue.gpus} runs={runs} onOpen={(id) => onOpenRun({ id })} className="sm:grid-cols-4" />}
        <AgentHoursLine queue={queue} />
      </div>
      <FindBox value={q} onChange={onQ} />
    </div>
  );
}
