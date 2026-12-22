// A compact research question over the runs, findings, shared charts and hyperparameters.
// Findings and lineage have their own space so any number can be read without pushing runs off screen.
// Attempts that failed and were started again fold under the run that took their place, and archived runs are left out,
// until the Filter menu asks for them.
import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Archive, ArchiveRestore, ArrowLeft, CheckSquare, List, ListFilter, MoreHorizontal, Pencil, Plus, Search, SlidersHorizontal, Sparkles, Table2, Waypoints, X } from 'lucide-react';
import type { ExperimentGroup, RunRecord } from '@shared/experiments';
import { betterOf, LINEAGE_MAX } from '@shared/experiments';
import { tr } from '../../i18n/runtime';
import { post, put } from '../../lib/api';
import { ago } from '../../lib/format';
import { toast, toastError } from '../../lib/store';
import { Button, cx, Dialog, IconButton, inputCls, MenuItem, MenuLabel, MenuSep, Popover, Tabs, Throbber } from '../../components/ui';
import { isActive, useSeries, type ExperimentTab } from './api';
import { ExperimentFindings, useFindings } from './Findings';
import { markMany, markRun } from './marksApi';
import { useExperimentMarks } from './marksStore';
import { bringBack, chartedRuns, earlierWords, runBucket, runStatusCounts, standingsOf, starredFirst, tableRows } from './runList';
import { differingParams, keyMetricOf, MAX_SHOWN, queueOrder, RUN_COLORS, runKey, valueOf } from './analysis';
import { ChartsPanel, type PanelRun } from './ChartsPanel';
import { Params } from './Params';
import { ColumnsMenu, defaultColumns, RunsTable, type RunsColumns, type RunsSort } from './RunsTable';

// ---- kept on this device -------------------------------------------------------------------------------------------

const colsKey = (g: string) => `hydor.experiments.cols.${g}`;
const shownKey = (g: string) => `hydor.experiments.shown.${g}`;

function readJson<T>(key: string, ok: (v: unknown) => v is T): T | null {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? 'null');
    return ok(v) ? v : null;
  } catch {
    return null;
  }
}
function writeJson(key: string, v: unknown) {
  try {
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}

const isStrings = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');
const isColumns = (v: unknown): v is RunsColumns => !!v && typeof v === 'object' && isStrings((v as RunsColumns).metrics) && isStrings((v as RunsColumns).params);

/** A run's sort of the table, kept for each experiment while the page is open. */
const SORTS = new Map<string, RunsSort>();

// ---- the runs on the charts --------------------------------------------------------------------------------------

interface Shown {
  keys: string[];
  /** Index into RUN_COLORS, by run key. */
  slots: Record<string, number>;
}
const isShown = (v: unknown): v is Shown => !!v && typeof v === 'object' && isStrings((v as Shown).keys) && !!(v as Shown).slots && typeof (v as Shown).slots === 'object';

/** Slots for the keys: one that has a valid slot keeps it, the others take the lowest free one. */
function fillSlots(keys: string[], prev: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  const used = new Set<number>();
  for (const k of keys) {
    const s = prev[k];
    if (Number.isInteger(s) && s >= 0 && s < MAX_SHOWN && !used.has(s)) {
      out[k] = s;
      used.add(s);
    }
  }
  for (const k of keys) {
    if (k in out) continue;
    let s = 0;
    while (used.has(s)) s++;
    out[k] = s;
    used.add(s);
  }
  return out;
}

/** At first: the starred runs, then the first in the queue's order that have curves (else any), 8 in all. */
function defaultKeys(runs: RunRecord[]): string[] {
  const curves = runs.filter((r) => (r.metrics?.repeated?.length ?? 0) > 0);
  const pick = starredFirst([...new Set([...runs.filter((r) => r.starredAt), ...(curves.length ? curves : runs)])]);
  return pick.slice(0, MAX_SHOWN).map(runKey);
}

/** Which runs show on the charts and which colour each has; kept for the experiment on this device. */
function useShown(group: string, runs: RunRecord[]) {
  const [stored, setStored] = useState<Shown | null>(() => readJson(shownKey(group), isShown));
  const auto = useRef<Record<string, number>>({});
  // With nothing stored the first runs show; which ones is worked out once the runs are there, and kept (so it does not shift as runs come and go) until you pick others.
  const first = useRef<{ stars: string; keys: string[] } | null>(null);
  const state = useMemo<Shown>(() => {
    const live = new Set(runs.map(runKey));
    if (stored) {
      const keys = stored.keys.filter((k) => live.has(k)).slice(0, MAX_SHOWN);
      return { keys, slots: fillSlots(keys, stored.slots) };
    }
    // A star given or taken away picks them anew: the starred ones show first.
    const stars = runs.filter((r) => r.starredAt).map(runKey).sort().join();
    if (runs.length && (!first.current || first.current.stars !== stars || !first.current.keys.some((k) => live.has(k)))) first.current = { stars, keys: defaultKeys(runs) };
    const keys = (first.current?.keys ?? []).filter((k) => live.has(k));
    const slots = fillSlots(keys, auto.current);
    auto.current = slots;
    return { keys, slots };
  }, [stored, runs]);
  const set = (keys: string[]) => {
    const next = { keys, slots: fillSlots(keys, state.slots) };
    setStored(next);
    writeJson(shownKey(group), next);
  };
  const shownSet = useMemo(() => new Set(state.keys), [state]);
  return {
    keys: state.keys,
    has: (r: RunRecord) => shownSet.has(runKey(r)),
    colorOf: (r: RunRecord) => (shownSet.has(runKey(r)) ? RUN_COLORS[state.slots[runKey(r)]] : undefined),
    toggle: (r: RunRecord) => {
      const k = runKey(r);
      if (shownSet.has(k)) set(state.keys.filter((x) => x !== k));
      else if (state.keys.length >= MAX_SHOWN) toast(`Up to ${MAX_SHOWN} runs show at once: hide one first`);
      else set([...state.keys, k]);
    },
    setRuns: (rs: RunRecord[]) => set(rs.slice(0, MAX_SHOWN).map(runKey)),
  };
}

// ---- built on other experiments --------------------------------------------------------------------------------------

/** What an experiment is built on, what it changes, what it showed, and what is built on it: each only when there is one. */
function LineageLines({ group, info, groups, onOpen }: { group: string; info?: ExperimentGroup; groups: Map<string, ExperimentGroup>; onOpen: (group: string) => void }) {
  const kids = useMemo(() => [...groups.values()].filter((g) => g.parent === group && !g.archivedAt), [groups, group]);
  const parent = info?.parent ? groups.get(info.parent) : undefined;
  if (!info?.parent && !info?.changes && !info?.learned && !kids.length) return null;
  const link = 'inline max-w-full text-left text-accent hover:underline';
  return (
    <div className="min-w-0 space-y-4 text-[13.5px] leading-relaxed text-fg-2 [overflow-wrap:anywhere] [&_p>span:first-child]:mb-0.5 [&_p>span:first-child]:block [&_p>span:first-child]:text-[12px] [&_p>span:first-child]:font-medium">
      {info?.parent && (
        <p>
          <span className="text-fg-3">Built on</span>{' '}
          {parent ? (
            <button type="button" onClick={() => onOpen(parent.name)} translate="no" className={link}>
              {parent.title || parent.name}
            </button>
          ) : (
            <span translate="no" className="font-mono">
              {info.parent}
            </span>
          )}
        </p>
      )}
      {info?.changes && (
        <p>
          <span className="text-fg-3">Changes:</span> <span translate="no">{info.changes}</span>
        </p>
      )}
      {info?.learned && (
        <p>
          <span className="text-fg-3">Learned:</span> <span translate="no">{info.learned}</span>
        </p>
      )}
      {kids.length > 0 && (
        <p>
          <span className="text-fg-3">Built on this:</span>{' '}
          {kids.map((k, i) => (
            <Fragment key={k.name}>
              {i > 0 && <span className="text-fg-3">, </span>}
              <button type="button" onClick={() => onOpen(k.name)} translate="no" className={link}>
                {k.title || k.name}
              </button>
            </Fragment>
          ))}
        </p>
      )}
    </div>
  );
}

// ---- the edit window -----------------------------------------------------------------------------------------------

/** Title, description, category, the experiment it is built on, what it changes and what it showed, to change (PUT /api/experiments/groups). */
function EditInfo({ group, info, groups, categories, open, onClose }: { group: string; info?: ExperimentGroup; groups: Map<string, ExperimentGroup>; categories: string[]; open: boolean; onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [parent, setParent] = useState('');
  const [changes, setChanges] = useState('');
  const [learned, setLearned] = useState('');
  const [busy, setBusy] = useState(false);
  const changed =
    title.trim() !== (info?.title ?? '') || description.trim() !== (info?.description ?? '') || category.trim() !== (info?.category ?? '') || parent !== (info?.parent ?? '') || changes.trim() !== (info?.changes ?? '') || learned.trim() !== (info?.learned ?? '');
  const list = useId();
  useEffect(() => {
    if (!open) return;
    setTitle(info?.title ?? '');
    setDescription(info?.description ?? '');
    setCategory(info?.category ?? '');
    setParent(info?.parent ?? '');
    setChanges(info?.changes ?? '');
    setLearned(info?.learned ?? '');
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  // The experiments it may be built on: every other one (the one it is now, though it is gone from the list).
  const parents = useMemo(() => {
    const out = [...groups.values()].filter((g) => g.name !== group && !g.archivedAt).map((g) => ({ name: g.name, label: g.title || g.name }));
    if (info?.parent && !out.some((o) => o.name === info.parent)) out.push({ name: info.parent, label: groups.get(info.parent)?.title || info.parent });
    return out.sort((a, b) => a.label.localeCompare(b.label));
  }, [groups, group, info?.parent]);
  const save = async () => {
    setBusy(true);
    try {
      await put('/api/experiments/groups', { name: group, title: title.trim(), description: description.trim(), category: category.trim(), parent, changes: changes.trim(), learned: learned.trim() });
      onClose();
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Edit the title and description"
      width={520}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" disabled={busy || !changed} onClick={save}>
            Save
          </Button>
        </>
      }
    >
      <div className="space-y-3 text-[13px]">
        <label className="block">
          <span className="mb-1 block text-[12px] text-fg-3">Title</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder={group} className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1 block text-[12px] text-fg-3">Description</span>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} rows={3} className={cx(inputCls, 'h-auto resize-y py-2 leading-snug')} />
        </label>
        <label className="block">
          <span className="mb-1 block text-[12px] text-fg-3">Category</span>
          <input value={category} onChange={(e) => setCategory(e.target.value)} maxLength={40} list={list} className={inputCls} />
          <datalist id={list}>
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </label>
        <label className="block">
          <span className="mb-1 block text-[12px] text-fg-3">Parent experiment</span>
          <select value={parent} onChange={(e) => setParent(e.target.value)} translate="no" className={cx(inputCls, 'pr-8')}>
            <option value="">None</option>
            {parents.map((o) => (
              <option key={o.name} value={o.name}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        {parent && (
          <label className="block">
            <span className="mb-1 block text-[12px] text-fg-3">Changes</span>
            <input value={changes} onChange={(e) => setChanges(e.target.value)} maxLength={LINEAGE_MAX.changes} placeholder={tr('The one thing it changes from its parent')} className={inputCls} />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-[12px] text-fg-3">Learned</span>
          <textarea value={learned} onChange={(e) => setLearned(e.target.value)} maxLength={LINEAGE_MAX.learned} rows={3} placeholder={tr('What its runs showed, with the numbers')} className={cx(inputCls, 'h-auto resize-y py-2 leading-snug')} />
        </label>
      </div>
    </Dialog>
  );
}

// ---- the Runs tab --------------------------------------------------------------------------------------------------

const statuses = [
  { id: 'all', label: 'All runs', tone: 'text-fg' },
  { id: 'running', label: 'Running', tone: 'text-accent' },
  { id: 'waiting', label: 'Waiting', tone: 'text-warn' },
  { id: 'failed', label: 'Failed or lost', tone: 'text-err' },
  { id: 'done', label: 'Done', tone: 'text-ok' },
  { id: 'stopped', label: 'Stopped', tone: 'text-fg-2' },
] as const;
type Status = (typeof statuses)[number]['id'] | 'going';

function RunsTab({ group, runs, earlierToo, onEarlierToo, placeOf, picked, onPick, onPickMany, onOpenRun, colorOf, onTable }: {
  onTable?: () => void;
  group: string;
  /** All of its runs, archived and earlier attempts too. */
  runs: RunRecord[];
  /** Earlier attempts show as rows of their own (the charts and Hyperparameters take them too). */
  earlierToo: boolean;
  onEarlierToo: (on: boolean) => void;
  placeOf: (r: RunRecord) => { id: string; name: string };
  picked: Set<string>;
  onPick: (r: RunRecord) => void;
  onPickMany: (rs: RunRecord[], on: boolean) => void;
  onOpenRun: (r: RunRecord) => void;
  colorOf: (r: RunRecord) => string | undefined;
}) {
  const [find, setFind] = useState('');
  const [status, setStatus] = useState<Status>('all');
  const [where, setWhere] = useState('all');
  const [starred, setStarred] = useState(false);
  const [archived, setArchived] = useState(false);
  const [menu, setMenu] = useState(false);
  const [sort, setSort] = useState<RunsSort>(() => SORTS.get(group) ?? null);
  const [custom, setCustom] = useState<RunsColumns | null>(() => readJson(colsKey(group), isColumns));
  const [list, setList] = useState(() => readJson('hydor.experiments.list', (v): v is boolean => typeof v === 'boolean') ?? true);
  const filterRef = useRef<HTMLButtonElement>(null);

  const ordered = useMemo(() => starredFirst(queueOrder(runs)), [runs]);
  const stand = useMemo(() => standingsOf(ordered), [ordered]);
  const places = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of runs) {
      const p = placeOf(r);
      if (!m.has(p.id)) m.set(p.id, p.name);
    }
    return [...m.entries()];
  }, [runs, placeOf]);
  const columns = useMemo(() => custom ?? defaultColumns(stand.rows.length ? stand.rows : runs), [custom, stand, runs]);
  const filtered = !!find.trim() || status !== 'all' || where !== 'all' || starred || earlierToo || archived;
  // Filter once before choosing a status. Counts always describe the rows a click would reveal,
  // including a search match in a folded attempt and the different archive/earlier-attempt pools.
  const table = useMemo(() => {
    const words = find.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return tableRows(ordered, stand, { starred, earlierToo, archived }, (r) => where === 'all' || placeOf(r).id === where, words);
  }, [ordered, stand, find, where, starred, earlierToo, archived, placeOf]);
  const counts = runStatusCounts(table.rows);
  const visible = status === 'all' ? table.rows : table.rows.filter((r) => status === 'going' ? isActive(r) : runBucket(r) === status);

  const changeColumns = (c: RunsColumns | null) => {
    setCustom(c);
    writeJson(colsKey(group), c);
  };
  const changeSort = (s: RunsSort) => {
    setSort(s);
    SORTS.set(group, s);
  };
  const none = !stand.rows.length && stand.archived.length && !archived ? 'Every run is archived: Filter → Archived shows them.' : archived && !stand.archived.length ? 'No run is archived.' : undefined;

  return (
    <div className="px-3 py-4 sm:px-5">
      <div role="group" aria-label="Run status" className="mb-3 flex flex-wrap gap-1.5">
        {statuses.map(({ id, label, tone }) => {
          if (id !== 'all' && !counts[id] && id !== status) return null;
          const active = status === id;
          return (
            <button key={id} type="button" aria-pressed={active} onClick={() => setStatus(active ? 'all' : id)}
              className={cx('flex min-h-10 flex-auto items-center justify-between gap-2 rounded-lg border px-2 sm:px-3 text-[13px] font-medium transition-colors',
                active ? 'border-accent bg-accent-soft text-fg' : 'border-line bg-panel text-fg-2 hover:bg-bg-2')}>
              <span>{label}</span>
              <span className={cx('tnum text-[16px] font-semibold', tone)}>{counts[id]}</span>
            </button>
          );
        })}
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="View" className="flex shrink-0 rounded-lg bg-bg-1 p-1 text-[13px]">
          {[{ label: 'List', Icon: List, value: true }, { label: 'Table', Icon: Table2, value: false }].map(({ label, Icon, value }) => (
            <button type="button" key={label} aria-pressed={list === value} className={cx('flex min-h-8 items-center gap-1.5 rounded-md px-2.5',
              list === value ? 'bg-bg-2 font-medium text-fg' : 'text-fg-3 hover:text-fg')}
              onClick={() => {
                setList(value);
                writeJson('hydor.experiments.list', value);
                if (sort && (sort.by.startsWith('p:') || sort.by.startsWith('m:'))) changeSort(null);
              }}>
              <Icon size={14} />{label}
            </button>
          ))}
        </div>
        <div className="relative min-w-32 flex-1 sm:max-w-60">
          <Search size={14} className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-fg-3" />
          <input value={find} onChange={(e) => setFind(e.target.value)} type="search" aria-label="Find a run" placeholder="Find a run" className={cx(inputCls, 'pl-8 text-[16px] sm:text-[13px]')} />
        </div>
        <Button ref={filterRef} size="sm" variant="ghost" icon={<ListFilter size={14} />} onClick={() => setMenu((o) => !o)}>
          Filter
        </Button>
        <Popover anchor={filterRef} open={menu} onClose={() => setMenu(false)} width={240} title="Filter" sheet>
          <MenuLabel>Status</MenuLabel>
          <MenuItem checked={status === 'going'} onClick={() => setStatus('going')}>Running and waiting</MenuItem>
          {statuses.map((s) => (
            <MenuItem key={s.id} checked={status === s.id} onClick={() => setStatus(s.id)}>
              {s.id === 'all' ? 'Every run' : s.label}
            </MenuItem>
          ))}
          {places.length > 1 && (
            <>
              <MenuSep />
              <MenuLabel>Where</MenuLabel>
              <MenuItem checked={where === 'all'} onClick={() => setWhere('all')}>
                Everywhere
              </MenuItem>
              {places.map(([id, name]) => (
                <MenuItem key={id} checked={where === id} onClick={() => setWhere(id)}>
                  <span translate={id === 'local' ? undefined : 'no'}>{name}</span>
                </MenuItem>
              ))}
            </>
          )}
          <MenuSep />
          <MenuLabel>Show</MenuLabel>
          <MenuItem checked={starred} onClick={() => setStarred((x) => !x)}>
            Starred
          </MenuItem>
          {(stand.folded.length > 0 || earlierToo) && (
            <MenuItem checked={earlierToo} hint={String(stand.folded.length)} onClick={() => onEarlierToo(!earlierToo)}>
              Earlier attempts too
            </MenuItem>
          )}
          {(stand.archived.length > 0 || archived) && (
            <MenuItem checked={archived} hint={String(stand.archived.length)} onClick={() => setArchived((x) => !x)}>
              Archived
            </MenuItem>
          )}
        </Popover>
        {!list && <ColumnsMenu runs={runs} columns={columns} onChange={changeColumns} onReset={() => changeColumns(null)} />}
        {stand.folded.length > 0 && !archived && (
          <button type="button" aria-pressed={earlierToo} onClick={() => onEarlierToo(!earlierToo)}
            className={cx('min-h-8 rounded-lg px-2 text-[12px] hover:bg-bg-1', earlierToo ? 'bg-accent-soft text-accent' : 'text-fg-3')}>
            {earlierWords(stand.folded.length)}
          </button>
        )}
        {onTable && (
          <Button size="sm" variant="secondary" className="ml-auto max-sm:hidden" icon={<Table2 size={14} />} onClick={onTable}>
            Make a table
          </Button>
        )}
      </div>
      {filtered && (
        <div className="mb-2 flex flex-wrap items-center gap-2 text-[12px] text-fg-2">
          {status === 'going' && <span>Running and waiting</span>}
          {where !== 'all' && <span translate={where === 'local' ? undefined : 'no'}>{places.find(([id]) => id === where)?.[1] ?? where}</span>}
          {starred && <span>Starred</span>}
          {earlierToo && <span>Earlier attempts too</span>}
          {archived && <span>Archived</span>}
          <button
            type="button"
            onClick={() => {
              setFind('');
              setStatus('all');
              setWhere('all');
              setStarred(false);
              setArchived(false);
              onEarlierToo(false);
            }}
            aria-label="Clear filters" className="flex min-h-7 items-center gap-1 rounded-lg bg-accent-soft px-2 text-[12.5px] text-accent"
          >
            <X size={13} /> {`${visible.length} shown`}
          </button>
        </div>
      )}
      <RunsTable
        list={list}
        runs={visible}
        earlier={table.earlier}
        unfolded={table.open}
        columns={columns}
        where={places.length > 1 ? (r) => placeOf(r).name : undefined}
        colorOf={colorOf}
        picked={picked}
        onPick={onPick}
        onPickAll={onPickMany}
        onOpen={onOpenRun}
        sort={sort}
        onSort={changeSort}
        onStar={(r) => void markRun(r, { starred: !r.starredAt }).catch(toastError)}
        onBringBack={archived ? (r) => void markMany(bringBack(runs, [r]), { archived: false }).catch(toastError) : undefined}
        empty={none}
      />
    </div>
  );
}

// ---- the Charts tab ------------------------------------------------------------------------------------------------

function ChartsTab({ runs, ordered, picked, shown, wide }: { runs: RunRecord[]; ordered: RunRecord[]; picked: Set<string>; shown: ReturnType<typeof useShown>; wide: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState(false);
  const shownRuns = useMemo(() => ordered.filter(shown.has), [ordered, shown.keys]); // eslint-disable-line react-hooks/exhaustive-deps
  const series = useSeries(shownRuns);
  const keyMetric = useMemo(() => keyMetricOf(runs), [runs]);
  const panelRuns: PanelRun[] = shownRuns.map((r) => ({
    key: runKey(r),
    label: r.name ?? r.id,
    color: shown.colorOf(r) ?? RUN_COLORS[0],
    series: series[runKey(r)],
    better: r.better,
    last: r.metrics?.last,
    best: r.metrics?.best,
  }));
  const pickedRuns = ordered.filter((r) => picked.has(runKey(r)));
  const act = (fn: () => void) => () => {
    setMenu(false);
    fn();
  };
  const best = () => {
    const m = keyMetric;
    if (!m) return;
    const way = betterOf(m, runs.find((r) => r.better?.[m])?.better);
    const has = runs.filter((r) => valueOf(r, m) !== undefined).sort((a, b) => (way === 'min' ? valueOf(a, m)! - valueOf(b, m)! : valueOf(b, m)! - valueOf(a, m)!));
    shown.setRuns(has);
  };

  const heading = (
    <div className="mb-1.5 flex items-center gap-2">
      <h3 className="text-[12.5px] font-semibold">On the charts</h3>
      <span className="tnum text-[12px] text-fg-3">{`${shownRuns.length} of ${runs.length}`}</span>
      <span className="flex-1" />
      <IconButton ref={ref} label="Which runs show" size="sm" onClick={() => setMenu((o) => !o)}>
        <MoreHorizontal size={15} />
      </IconButton>
      <Popover anchor={ref} open={menu} onClose={() => setMenu(false)} align="end" width={230} title="Which runs show" sheet>
        <MenuItem onClick={act(() => shown.setRuns([...runs].sort((a, b) => b.createdAt - a.createdAt)))}>{`Show the latest ${MAX_SHOWN}`}</MenuItem>
        {keyMetric && <MenuItem onClick={act(best)}>{`Show the best ${MAX_SHOWN}`}</MenuItem>}
        {pickedRuns.length > 0 && <MenuItem onClick={act(() => shown.setRuns(pickedRuns))}>Show the picked runs</MenuItem>}
        <MenuItem onClick={act(() => shown.setRuns([]))}>Hide them all</MenuItem>
      </Popover>
    </div>
  );

  const swatch = (r: RunRecord) => {
    const c = shown.colorOf(r);
    return <span className={cx('h-3.5 w-3.5 shrink-0 rounded-full border-2', !c && 'border-line-2')} style={c ? { background: c, borderColor: c } : undefined} />;
  };
  const dot = (r: RunRecord) => <span className={cx('h-1.5 w-1.5 shrink-0 rounded-full', r.status === 'running' || r.status === 'starting' ? 'bg-accent' : r.status === 'done' ? 'bg-ok' : r.status === 'failed' || r.status === 'lost' ? 'bg-err' : r.status === 'waiting' || r.status === 'queued' ? 'bg-warn' : 'bg-fg-3')} />;

  const list = wide ? (
    <div className="max-h-[calc(100dvh-220px)] overflow-y-auto">
      {ordered.map((r) => (
        <button key={runKey(r)} type="button" onClick={() => shown.toggle(r)} aria-pressed={shown.has(r)} className="flex min-h-8 w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-bg-1">
          <span className="mt-px flex">{swatch(r)}</span>
          {/* Two lines: runs of one experiment often share the start of their names. */}
          <span translate="no" title={r.name ?? r.id} className={cx('line-clamp-2 min-w-0 flex-1 text-[12px] leading-snug break-words', shown.has(r) ? 'text-fg' : 'text-fg-2')}>
            {r.name ?? r.id}
          </span>
          <span className="mt-1.5 flex">{dot(r)}</span>
        </button>
      ))}
    </div>
  ) : (
    <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-2">
      {ordered.map((r) => (
        <button key={runKey(r)} type="button" onClick={() => shown.toggle(r)} aria-pressed={shown.has(r)} className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 text-[12px] hover:bg-bg-1">
          {swatch(r)}
          <span translate="no" className={cx('max-w-[160px] truncate', shown.has(r) ? 'text-fg' : 'text-fg-2')}>
            {r.name ?? r.id}
          </span>
          {dot(r)}
        </button>
      ))}
    </div>
  );

  const panel = (
    <ChartsPanel
      runs={panelRuns}
      empty={shownRuns.length ? 'None of these runs has metrics over steps yet.' : 'Pick runs to show on the charts.'}
    />
  );

  return wide ? (
    <div className="flex items-start gap-4 px-5 py-3">
      <div className="sticky top-2 w-[220px] shrink-0">
        {heading}
        {list}
      </div>
      <div className="min-w-0 flex-1">{panel}</div>
    </div>
  ) : (
    <div className="px-5 py-3">
      {heading}
      {list}
      <div className="mt-2">{panel}</div>
    </div>
  );
}

// ---- the experiment --------------------------------------------------------------------------------------------------

export function ExperimentView(props: {
  /** The experiment (its group); '' for the runs without one. */
  group: string;
  /** All of its runs. */
  runs: RunRecord[];
  /** The runs are still being read: the header shows, and a small loading mark in place of the tab's body. */
  loading?: boolean;
  /** Its title, description and category, when it has them. */
  info?: ExperimentGroup;
  /** Every category in use, for the edit window's suggestions. */
  categories: string[];
  /** Every experiment, by group: the one it is built on and those built on it. */
  groups: Map<string, ExperimentGroup>;
  onOpenExperiment: (group: string) => void;
  tab: ExperimentTab;
  onTab: (t: ExperimentTab) => void;
  /** Where a run runs, as the page names it ({ id: 'local', name: 'This computer' }…). */
  placeOf: (r: RunRecord) => { id: string; name: string };
  picked: Set<string>;
  onPick: (r: RunRecord) => void;
  onPickMany: (rs: RunRecord[], on: boolean) => void;
  onOpenRun: (r: RunRecord) => void;
  /** New run, or New sweep, in this experiment. */
  onNewRun: (sweep: boolean) => void;
  /** Make a table of its finished runs. */
  onTable: () => void;
  onCompare: (rs: RunRecord[]) => void;
  /** Wide enough for columns side by side (1024px and up). */
  wide: boolean;
  /** On a phone: back to the overview. */
  onBack?: () => void;
}) {
  // Everything about one experiment starts afresh for the next.
  return <Experiment key={props.group} {...props} />;
}

function Experiment(props: Parameters<typeof ExperimentView>[0]) {
  const { group, runs, loading, info, categories, groups, onOpenExperiment, tab, onTab, placeOf, picked, onPick, onPickMany, onOpenRun, onNewRun, onTable, onCompare, wide, onBack } = props;
  const [earlierToo, setEarlierToo] = useState(false);
  const stand = useMemo(() => standingsOf(runs), [runs]);
  // What the charts, Hyperparameters and the menu are of: no archived runs, and no earlier attempts unless asked for.
  const base = useMemo(() => chartedRuns(runs, stand, earlierToo), [runs, stand, earlierToo]);
  const ordered = useMemo(() => starredFirst(queueOrder(base)), [base]);
  const shown = useShown(group, ordered);
  // Archived, and no run made since: a new run brings it back.
  const archivedAt = info?.archivedAt && !runs.some((r) => !r.machine && r.createdAt > info.archivedAt!) ? info.archivedAt : undefined;
  const going = runs.some(isActive);
  const archive = async (on: boolean) => {
    try {
      await put('/api/experiments/groups', { name: group, archived: on });
      useExperimentMarks.getState().changed();
      toast(on ? 'Archived: “Archived” at the bottom of the list brings it back' : 'Brought back');
    } catch (e) {
      toastError(e);
    }
  };
  const menuRef = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState(false);
  const [edit, setEdit] = useState(false);
  const [writing, setWriting] = useState(false);

  const hasParams = base.length >= 2 && differingParams(base).length > 0;
  const at: ExperimentTab = tab === 'params' && !hasParams ? 'runs' : tab;

  const findings = useFindings(group);
  const lastAt = runs.reduce((t, r) => Math.max(t, r.createdAt, r.startedAt ?? 0, r.endedAt ?? 0), 0);

  const title = group === '' ? 'Runs without an experiment' : info?.title || group;
  const description = info?.description ?? '';

  // "More" for a description longer than two lines.
  const descRef = useRef<HTMLParagraphElement>(null);
  const [long, setLong] = useState(false);
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    const el = descRef.current;
    if (!el) return;
    const check = () => {
      if (!open) setLong(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [description, open]);

  const act = (fn: () => void) => () => {
    setMenu(false);
    fn();
  };
  const write = async () => {
    setWriting(true);
    try {
      await post('/api/experiments/groups/describe', { name: group });
      toast('Written');
    } catch (e) {
      toastError(e);
    } finally {
      setWriting(false);
    }
  };
  const canTable = !!group && base.some((r) => r.status === 'done' && !r.machine);

  return (
    <div className="mx-auto min-w-0 max-w-[1440px] pb-6">
      <div className="px-3 pt-4 sm:px-5 sm:pt-5">
        <div className="flex items-start gap-2">
          {onBack && (
            <IconButton label="Back" onClick={onBack} className="-ml-2 shrink-0">
              <ArrowLeft size={17} />
            </IconButton>
          )}
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex min-w-0 items-center gap-2 text-[12px] text-fg-3">
              {info?.category && <span translate="no" className="truncate font-medium text-accent">{info.category}</span>}
              {group && group !== title && <span translate="no" title={group} className="truncate font-mono">{group}</span>}
              {!!lastAt && !loading && <span className="ml-auto shrink-0 max-sm:hidden">{`last run ${ago(lastAt)}`}</span>}
            </div>
            <h2 translate={group === '' ? undefined : 'no'} className="text-[19px] leading-snug font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-[22px]">
              {title}
            </h2>
          </div>
          <IconButton ref={menuRef} label="This experiment" onClick={() => setMenu((o) => !o)}>
            <MoreHorizontal size={17} />
          </IconButton>
          <Popover anchor={menuRef} open={menu} onClose={() => setMenu(false)} align="end" width={270} title="This experiment" sheet>
            {group !== '' && (
              <>
                <MenuItem icon={<Pencil size={14} />} onClick={act(() => setEdit(true))}>
                  Edit the title and description
                </MenuItem>
                <MenuItem icon={<Sparkles size={14} />} disabled={writing} onClick={act(write)}>
                  Write them again
                </MenuItem>
                <MenuSep />
                <MenuItem icon={<Plus size={14} />} onClick={act(() => onNewRun(false))}>
                  New run in this experiment
                </MenuItem>
                <MenuItem icon={<Waypoints size={14} />} onClick={act(() => onNewRun(true))}>
                  New sweep in this experiment
                </MenuItem>
                <MenuSep />
                <MenuItem icon={<Table2 size={14} />} disabled={!canTable} onClick={act(onTable)}>
                  Make a table
                </MenuItem>
              </>
            )}
            <MenuItem icon={<SlidersHorizontal size={14} />} disabled={base.length < 2} onClick={act(() => onCompare([...base].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6)))}>
              Compare the latest 6
            </MenuItem>
            <MenuItem icon={<CheckSquare size={14} />} disabled={!base.length} onClick={act(() => onPickMany(base, true))}>
              Pick them all
            </MenuItem>
            {group !== '' && (
              <>
                <MenuSep />
                {archivedAt ? (
                  <MenuItem icon={<ArchiveRestore size={14} />} onClick={act(() => void archive(false))}>
                    Bring back
                  </MenuItem>
                ) : (
                  <MenuItem icon={<Archive size={14} />} disabled={going} hint={going ? 'Stop its runs first' : undefined} onClick={act(() => void archive(true))}>
                    Archive this experiment
                  </MenuItem>
                )}
              </>
            )}
          </Popover>
        </div>
        {description && (
          <div className="mt-1.5">
            <p ref={descRef} translate="no" className={cx('max-w-[90ch] text-[13.5px] leading-relaxed whitespace-pre-line text-fg-2 [overflow-wrap:anywhere]', !open && 'line-clamp-2')}>
              {description}
            </p>
            {(long || open) && (
              <button type="button" onClick={() => setOpen((o) => !o)} className="mt-0.5 text-[12px] text-accent hover:underline">
                {open ? 'Less' : 'More'}
              </button>
            )}
          </div>
        )}
        {archivedAt && (
          <p className={cx('mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-fg-2', onBack && 'pl-8')}>
            <span>This experiment is archived: it is out of the list.</span>
            <Button size="sm" variant="secondary" icon={<ArchiveRestore size={13} />} onClick={() => void archive(false)}>
              Bring back
            </Button>
          </p>
        )}
      </div>

      <div className="mt-3 border-b border-line px-2 sm:px-4">
        <Tabs
          dense
          fold
          value={at}
          onChange={onTab}
          options={[
            { value: 'runs', label: 'Runs', count: stand.rows.length },
            ...(group ? [{ value: 'findings' as const, label: 'Findings', count: findings.data?.findings.length }] : []),
            { value: 'charts', label: 'Charts' },
            ...(hasParams ? [{ value: 'params' as const, label: 'Hyperparameters' }] : []),
          ]}
        />
      </div>

      {loading && (
        <div className="flex justify-center py-16 text-fg-3">
          <Throbber />
        </div>
      )}
      {!loading && at === 'findings' && (
        <div className="grid items-start gap-6 px-4 py-5 sm:px-5 xl:grid-cols-[minmax(0,1fr)_minmax(260px,32%)]">
          <ExperimentFindings group={group} runs={runs} result={findings} />
          <LineageLines group={group} info={info} groups={groups} onOpen={onOpenExperiment} />
        </div>
      )}
      {!loading && at === 'runs' && <RunsTab onTable={canTable ? onTable : undefined} group={group} runs={runs} earlierToo={earlierToo} onEarlierToo={setEarlierToo} placeOf={placeOf} picked={picked} onPick={onPick} onPickMany={onPickMany} onOpenRun={onOpenRun} colorOf={shown.colorOf} />}
      {!loading && at === 'charts' && <ChartsTab runs={base} ordered={ordered} picked={picked} shown={shown} wide={wide} />}
      {!loading && at === 'params' && <Params runs={base} onOpenRun={onOpenRun} onTable={onTable} canTable={canTable} onCompare={onCompare} />}

      <EditInfo group={group} info={info} groups={groups} categories={categories} open={edit} onClose={() => setEdit(false)} />
    </div>
  );
}
