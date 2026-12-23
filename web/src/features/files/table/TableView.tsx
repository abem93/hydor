// A data file (Parquet, Arrow/Feather, JSON Lines, CSV, TSV) as a table, in the file viewer. The server reads the file a
// page of rows at a time and only the columns shown, so a file of a gigabyte opens at once: click a header to sort,
// Filter or the search box to narrow the rows (the server reads the file through for it, and the bar says how far it
// has got), Columns for each column's type, empty and different values, and a small histogram. A value that is a list
// or a record shows folded to a line; a click on a cell opens it in full, as a tree of folds. Ask about this data starts
// a session with the file attached. Changes to the file on disk (an agent writing it) come in as they are made.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Columns3,
  Copy,
  Download,
  Ellipsis,
  EyeOff,
  FileCode2,
  FolderOpen,
  ListFilter,
  MessageSquarePlus,
  PanelRight,
  Search,
  Sheet,
  SquareTerminal,
  TriangleAlert,
  X,
} from 'lucide-react';
import { createPortal } from 'react-dom';
import { tableFormatOf, type TableColumn, type TableFilter, type TableSort } from '@shared/tables';
import { basename, dirname } from '../../../lib/format';
import { mu } from '../../../lib/machine';
import { startSessionWith } from '../../../lib/startFiles';
import { canReveal, reveal, revealLabel } from '../../../lib/reveal';
import { useCanUseAgents } from '../../../lib/store';
import { Button, cx, Empty, IconButton, MenuItem, MenuLabel, MenuSep, Popover, Throbber, useIsMobile, useMediaQuery } from '../../../components/ui';
import { openTerminalAt } from '../../terminal/TerminalPanel';
import { copyPaths, goFolder, itemOf, startSession } from '../actions';
import { PathCrumbs } from '../PathCrumbs';
import { useSpaceMenu } from '../SpaceMenu';
import { CellDetail, CellText } from './Cells';
import { useTableInfo, useTableRows, type Query } from './data';
import { FilterChips, FilterEditor } from './Filters';
import { askPrompt, count, bytes, FORMAT_NAME, TYPE_NAME } from './format';
import { ColumnRow, TypeIcon } from './Stats';

const SIZES = [50, 100, 250];
const SIZE_KEY = 'wa.table.size';
const WIDE = 40; // columns shown at first when the table has more than this many

const startSize = (): number => {
  try {
    const n = Number(localStorage.getItem(SIZE_KEY));
    return SIZES.includes(n) ? n : 100;
  } catch {
    return 100;
  }
};

const defaultWidth = (c: TableColumn) => (c.type === 'nested' ? 260 : c.type === 'text' || c.type === 'mixed' ? 200 : c.type === 'datetime' ? 190 : c.type === 'boolean' ? 100 : c.type === 'date' ? 130 : 140);

/** What it says of the file: how many rows and columns, how it is stored, how big. */
function Summary({ info }: { info: NonNullable<ReturnType<typeof useTableInfo>['info']> }) {
  const rows = info.exact ? count(info.rows) : `about ${count(info.rows)}`;
  return (
    <span className="min-w-0 text-[12.5px] text-fg-3">
      <span translate="no">{FORMAT_NAME[info.format]}</span>
      {info.detail ? `, ${info.detail}` : ''} · {rows} {info.rows === 1 && info.exact ? 'row' : 'rows'} · {count(info.columns.length)} {info.columns.length === 1 ? 'column' : 'columns'} · {bytes(info.size)}
      {!info.exact && ' · counting…'}
    </span>
  );
}

export function TableView({
  path,
  embedded,
  narrow,
  fileMenu,
  onEditor,
  onText,
}: {
  path: string;
  embedded?: boolean;
  narrow?: boolean;
  fileMenu?: boolean;
  /** The spreadsheet editor, for a CSV or TSV (the file's other way to open). */
  onEditor?: () => void;
  /** The file as text, to edit (JSON Lines, CSV, TSV). */
  onText?: () => void;
}) {
  const mobile = useIsMobile();
  const wide = useMediaQuery('(min-width: 1000px)') && (embedded || !narrow);
  const canAgents = useCanUseAgents();
  const format = tableFormatOf(path);
  const { info, error: infoError, version } = useTableInfo(path);

  const [sort, setSort] = useState<TableSort | null>(null);
  const [chips, setChips] = useState<TableFilter[]>([]);
  const [search, setSearch] = useState('');
  const [found, setFound] = useState(''); // what the search box has asked for (after a pause)
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(startSize);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [widths, setWidths] = useState<Record<string, number>>({});
  const [panel, setPanel] = useState(false);
  const [open, setOpen] = useState<string | null>(null); // the column opened in the panel
  const [menu, setMenu] = useState(false);
  const [filtering, setFiltering] = useState<{ column?: string } | null>(null);
  const [colMenu, setColMenu] = useState<string | null>(null);
  const [chooser, setChooser] = useState(false);
  const [detail, setDetail] = useState<{ r: number; c: number } | null>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const filterRef = useRef<HTMLButtonElement>(null);
  const colsRef = useRef<HTMLButtonElement>(null);
  const colAnchor = useRef<HTMLElement | null>(null);
  const cellAnchor = useRef<HTMLElement | null>(null);
  const space = useSpaceMenu(
    () => [itemOf(path, false)],
    () => setMenu(false),
  );

  const columns = info?.columns ?? [];
  // Many columns: the first ones show; the rest are one click away in Columns.
  const started = useRef(false);
  useEffect(() => {
    if (!info || started.current) return;
    started.current = true;
    if (info.columns.length > WIDE) setHidden(new Set(info.columns.slice(WIDE).map((c) => c.name)));
  }, [info]);

  // The search box asks after a pause in typing.
  useEffect(() => {
    const t = setTimeout(() => setFound(search.trim()), 350);
    return () => clearTimeout(t);
  }, [search]);

  const filters = useMemo<TableFilter[]>(() => [...(found ? [{ col: '*', op: 'contains' as const, value: found }] : []), ...chips], [found, chips]);
  const shownIdx = useMemo(() => columns.map((_, i) => i).filter((i) => !hidden.has(columns[i].name)), [columns, hidden]);
  const q = useMemo<Query>(() => ({ sort, filters, cols: shownIdx, page, size }), [sort, filters, shownIdx, page, size]);
  const { rows, error: rowsError, loading, retry } = useTableRows(path, info, q, version);

  // A new sort or filter starts at the first page.
  const key = JSON.stringify([sort, filters, size]);
  const lastKey = useRef(key);
  useEffect(() => {
    if (lastKey.current !== key) {
      lastKey.current = key;
      setPage(0);
    }
  }, [key]);
  // A cell open in its window stays with the page it is on.
  useEffect(() => setDetail(null), [key, page]);

  const total = rows?.total ?? info?.rows ?? 0;
  const narrowed = filters.length > 0 || !!sort;
  const pages = Math.max(1, Math.ceil(total / size));
  const first = rows && rows.rows.length ? page * size + 1 : 0;
  const to = rows ? page * size + rows.rows.length : 0;

  const typeOf = (name: string) => columns.find((c) => c.name === name)?.type ?? 'text';
  const cycleSort = (name: string, dir?: 'asc' | 'desc' | null) => {
    setSort((s) => {
      if (dir === null) return null;
      if (dir) return { col: name, dir };
      if (s?.col !== name) return { col: name, dir: 'asc' };
      return s.dir === 'asc' ? { col: name, dir: 'desc' } : null;
    });
  };
  const addFilter = (f: TableFilter) => setChips((c) => [...c, f]);

  const download = () => (location.href = `${mu(`/api/fs/raw?path=${encodeURIComponent(path)}`)}&download=1`);
  const ask = () => {
    if (!info) return;
    const prompt = askPrompt(path, info, filters);
    startSessionWith([{ path, size: info.size }], `/?prompt=${encodeURIComponent(prompt)}`);
  };
  const pick = (f: () => void) => () => {
    setMenu(false);
    f();
  };

  // ---- the top line --------------------------------------------------------------------------------------------
  const lead = mobile ? (
    <>
      {!embedded && (
        <IconButton label="Back" onClick={() => history.back()}>
          <ArrowLeft size={18} />
        </IconButton>
      )}
      <div className="ml-1 min-w-0 flex-1" title={path}>
        {!embedded && (
          <span translate="no" className="block truncate text-[15px] font-semibold tracking-tight">
            {basename(path)}
          </span>
        )}
        <PathCrumbs compact path={path} />
      </div>
    </>
  ) : (
    <PathCrumbs compact={narrow} path={path} className="flex-1 pl-1" />
  );
  const tail = (
    <>
      {canAgents && info && (
        <Button data-tip="data" size="sm" variant="subtle" icon={<MessageSquarePlus size={14} />} onClick={ask} title="Start a session with this file attached">
          <span className={mobile ? 'max-sm:hidden' : undefined}>Ask about this data</span>
        </Button>
      )}
      {!mobile && (
        <IconButton label="Download" onClick={download}>
          <Download size={16} />
        </IconButton>
      )}
      <IconButton ref={moreRef} label="More" active={menu} onClick={() => (space.reset(), setMenu((m) => !m))}>
        <Ellipsis size={16} />
      </IconButton>
      <Popover anchor={moreRef} open={menu} onClose={() => setMenu(false)} align="end" width={260}>
        {space.sub || (
          <>
            {onEditor && (
              <MenuItem icon={<Sheet size={14} />} onClick={pick(onEditor)}>
                Edit as a spreadsheet
              </MenuItem>
            )}
            {onText && (
              <MenuItem icon={<FileCode2 size={14} />} onClick={pick(onText)}>
                Edit as text
              </MenuItem>
            )}
            {mobile && (
              <MenuItem icon={<Download size={14} />} onClick={pick(download)}>
                Download
              </MenuItem>
            )}
            {!embedded && (
              <MenuItem icon={<SquareTerminal size={14} />} onClick={pick(() => openTerminalAt(dirname(path)))}>
                Terminal in this folder
              </MenuItem>
            )}
            {fileMenu && (
              <>
                <MenuSep />
                {canAgents && (
                  <MenuItem icon={<MessageSquarePlus size={14} />} onClick={pick(() => startSession([itemOf(path, false, info?.size)]))}>
                    Start a session with it
                  </MenuItem>
                )}
                {space.entry}
                <MenuItem icon={<FolderOpen size={14} />} onClick={pick(() => goFolder(dirname(path), path))}>
                  Show in its folder
                </MenuItem>
                {canReveal() && (
                  <MenuItem icon={<FolderOpen size={14} />} onClick={pick(() => reveal(path))}>
                    {revealLabel()}
                  </MenuItem>
                )}
                <MenuItem icon={<Copy size={14} />} onClick={pick(() => copyPaths([itemOf(path)]))}>
                  Copy path
                </MenuItem>
              </>
            )}
          </>
        )}
      </Popover>
    </>
  );

  const frame = (body: ReactNode) => (
    <div className={cx('flex h-full min-h-0 flex-col', mobile && !embedded && 'pt-[var(--safe-top)]')}>
      <div className="flex min-h-[44px] shrink-0 items-center gap-1 border-b border-line px-2 py-1">
        {lead}
        {tail}
      </div>
      {body}
      {space.dialog}
    </div>
  );

  if (infoError && !info) {
    return frame(
      <div className="flex min-h-0 flex-1 items-center justify-center p-6">
        <Empty icon={<TriangleAlert size={22} />} title="This file could not be shown as a table">
          <span translate="no">{infoError}</span>
          <div className="mt-3 flex justify-center gap-2">
            {onText && (
              <Button size="sm" variant="secondary" icon={<FileCode2 size={14} />} onClick={onText}>
                Show as text
              </Button>
            )}
            {!onText && (
              <Button size="sm" variant="secondary" icon={<Download size={14} />} onClick={download}>
                Download
              </Button>
            )}
          </div>
        </Empty>
      </div>,
    );
  }
  if (!info) {
    return frame(
      <div className="flex min-h-0 flex-1 items-center justify-center text-fg-3">
        <Throbber size={34} />
      </div>,
    );
  }

  const shownCols = shownIdx.map((i) => columns[i]);
  const rowCount = rows?.rows.length ?? 0;
  const progress = rows && !rows.exact && narrowed ? rows.progress : 1;
  const matchText = !narrowed
    ? undefined
    : rows?.building
      ? 'Sorting…'
      : rows
        ? `${rows.exact ? '' : '≥ '}${count(rows.total)} ${rows.total === 1 && rows.exact ? 'row' : 'rows'}${filters.length ? ' match' : ''}`
        : undefined;

  const colMenuCol = colMenu ? columns.find((c) => c.name === colMenu) : undefined;

  const panelBody = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2">
        <Columns3 size={15} className="text-fg-3" />
        <span className="flex-1 text-[13.5px] font-semibold">Columns</span>
        <span className="text-[12px] text-fg-3">{count(columns.length)}</span>
        <IconButton label="Close" size="sm" onClick={() => setPanel(false)}>
          <X size={15} />
        </IconButton>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {columns.map((c) => (
          <ColumnRow
            key={c.name}
            column={c}
            path={path}
            version={version}
            open={open === c.name}
            onToggle={() => setOpen(open === c.name ? null : c.name)}
            onFilter={() => {
              colAnchor.current = filterRef.current;
              setFiltering({ column: c.name });
            }}
          >
            <div className="flex flex-wrap gap-x-3">
              <button type="button" className="text-[12px] text-accent hover:underline" onClick={() => cycleSort(c.name, 'asc')}>
                Sort ascending
              </button>
              <button type="button" className="text-[12px] text-accent hover:underline" onClick={() => cycleSort(c.name, 'desc')}>
                Sort descending
              </button>
              <button type="button" className="text-[12px] text-accent hover:underline" onClick={() => setHidden((h) => new Set(h.has(c.name) ? [...h].filter((x) => x !== c.name) : [...h, c.name]))}>
                {hidden.has(c.name) ? 'Show in the table' : 'Hide from the table'}
              </button>
            </div>
          </ColumnRow>
        ))}
      </div>
    </div>
  );

  const detailCol = detail ? shownCols[detail.c] : undefined;
  const detailVal = detail && rows ? rows.rows[detail.r]?.[detail.c] : undefined;

  return frame(
    <>
      {info.notes.length > 0 && (
        <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line bg-bg-1 px-3 py-1.5 text-[12.5px] text-fg-3">
          {info.notes.map((n) => (
            <span key={n} translate="no">
              {n}
            </span>
          ))}
        </div>
      )}
      {/* Search, filters, columns */}
      <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1.5 px-3 py-2">
        <div className="relative min-w-[160px] flex-1 sm:max-w-[320px]">
          <Search size={14} className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-fg-3" />
          <input
            translate="no"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search all columns"
            aria-label="Search all columns"
            className="h-8 w-full rounded-[10px] border border-line-2 bg-bg-1 pr-7 pl-8 text-[13px] outline-none placeholder:text-fg-3 focus:border-accent/60"
          />
          {search && (
            <button type="button" aria-label="Clear" onClick={() => setSearch('')} className="absolute top-1/2 right-1.5 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-fg-3 hover:text-fg">
              <X size={13} />
            </button>
          )}
        </div>
        <Button ref={filterRef} size="sm" variant="subtle" icon={<ListFilter size={14} />} onClick={() => ((colAnchor.current = filterRef.current), setFiltering({}))}>
          Filter
        </Button>
        <FilterChips filters={chips} columns={columns} onRemove={(i) => setChips((c) => c.filter((_, k) => k !== i))} />
        {sort && (
          <span className="inline-flex h-7 items-center gap-1 rounded-full bg-bg-3 pr-1 pl-2.5 text-[12.5px]">
            {sort.dir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            <span translate="no" className="max-w-[160px] truncate">
              {sort.col}
            </span>
            <button type="button" aria-label="Clear the sort" title="Clear the sort" onClick={() => setSort(null)} className="flex h-5 w-5 items-center justify-center rounded-full text-fg-3 hover:bg-bg-2 hover:text-fg">
              <X size={12} />
            </button>
          </span>
        )}
        <div className="ml-auto flex items-center gap-1">
          <Button ref={colsRef} size="sm" variant="ghost" icon={<EyeOff size={14} />} onClick={() => setChooser(true)}>
            <span className="max-sm:hidden">{hidden.size ? `${count(columns.length - hidden.size)} of ${count(columns.length)} columns` : 'Shown columns'}</span>
          </Button>
          <Button size="sm" variant={panel ? 'secondary' : 'subtle'} icon={<PanelRight size={14} />} onClick={() => setPanel((p) => !p)} aria-pressed={panel}>
            Columns
          </Button>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3 px-3 pb-1.5">
        <Summary info={info} />
      </div>

      <div className="flex min-h-0 flex-1 border-t border-line">
        <div className="relative flex min-w-0 flex-1 flex-col">
          {progress < 1 && (
            <div className="absolute inset-x-0 top-0 z-20 h-0.5 bg-bg-3" title="Reading the file">
              <div className="h-full bg-accent transition-[width]" style={{ width: `${Math.max(3, progress * 100)}%` }} />
            </div>
          )}
          {rowsError && (
            <div className="flex shrink-0 items-center gap-2 border-b border-err/40 bg-err/10 px-3 py-1.5 text-[12.5px]">
              <TriangleAlert size={14} className="shrink-0 text-err" />
              <span translate="no" className="min-w-0 flex-1 truncate">
                {rowsError}
              </span>
              <Button size="sm" variant="ghost" onClick={retry}>
                Try again
              </Button>
            </div>
          )}
          {rows?.note && (
            <div className="flex shrink-0 items-center gap-2 border-b border-line bg-warn/10 px-3 py-1.5 text-[12.5px]">
              <TriangleAlert size={14} className="shrink-0 text-warn" />
              <span translate="no">{rows.note}</span>
            </div>
          )}
          <div className={cx('min-h-0 flex-1 overflow-auto transition-opacity', loading && rowCount > 0 && 'opacity-60')}>
            {rows?.building && (
              <div className="flex items-center gap-2 px-4 py-3 text-[13px] text-fg-3">
                <Throbber size={16} />
                <span>
                  Reading the file to sort it… {Math.round(rows.progress * 100)}%
                </span>
              </div>
            )}
            {!rows?.building && rows && rowCount === 0 && !loading && (
              <div className="px-4 py-8 text-center text-[13px] text-fg-3">{narrowed && !rows.exact ? 'No rows found yet…' : filters.length ? 'No rows match.' : 'There are no rows.'}</div>
            )}
            {shownCols.length > 0 && rowCount > 0 && (
              <table className="border-separate border-spacing-0 text-[12.5px]" style={{ tableLayout: 'fixed', width: 56 + shownCols.reduce((s, c) => s + (widths[c.name] ?? defaultWidth(c)), 0) }}>
                <colgroup>
                  <col style={{ width: 56 }} />
                  {shownCols.map((c) => (
                    <col key={c.name} style={{ width: widths[c.name] ?? defaultWidth(c) }} />
                  ))}
                </colgroup>
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th className="sticky left-0 z-20 border-r border-b border-line bg-bg-1 px-2 text-right text-[11px] font-normal text-fg-3">#</th>
                    {shownCols.map((c) => {
                      const on = sort?.col === c.name;
                      return (
                        <th key={c.name} className="group relative h-9 border-r border-b border-line bg-bg-1 p-0 text-left font-medium" aria-sort={on ? (sort!.dir === 'asc' ? 'ascending' : 'descending') : undefined}>
                          <div className="flex h-full items-center">
                            <button type="button" onClick={() => cycleSort(c.name)} className="flex h-full min-w-0 flex-1 items-center gap-1.5 px-2 text-left hover:bg-bg-2" title={`${c.name} · ${c.physical ?? TYPE_NAME[c.type]}`}>
                              <TypeIcon type={c.type} size={12} />
                              <span translate="no" className="min-w-0 truncate">
                                {c.name}
                              </span>
                              {on && (sort!.dir === 'asc' ? <ArrowUp size={12} className="shrink-0 text-accent" /> : <ArrowDown size={12} className="shrink-0 text-accent" />)}
                            </button>
                            <button
                              type="button"
                              aria-label="Column menu"
                              title="Column menu"
                              onClick={(e) => {
                                colAnchor.current = e.currentTarget;
                                setColMenu(c.name);
                              }}
                              className="mr-1 flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-3 hover:bg-bg-3 hover:text-fg"
                            >
                              <Ellipsis size={14} />
                            </button>
                          </div>
                          <span
                            role="separator"
                            aria-orientation="vertical"
                            className="absolute top-0 -right-1 z-10 h-full w-2 cursor-col-resize touch-none hover:bg-accent/40"
                            onPointerDown={(e) => {
                              e.preventDefault();
                              const el = e.currentTarget;
                              el.setPointerCapture(e.pointerId);
                              const x0 = e.clientX;
                              const w0 = widths[c.name] ?? defaultWidth(c);
                              const move = (m: PointerEvent) => setWidths((w) => ({ ...w, [c.name]: Math.max(60, Math.min(900, w0 + m.clientX - x0)) }));
                              const up = () => {
                                el.removeEventListener('pointermove', move);
                                el.removeEventListener('pointerup', up);
                              };
                              el.addEventListener('pointermove', move);
                              el.addEventListener('pointerup', up);
                            }}
                          />
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {rows!.rows.map((r, ri) => (
                    <tr key={ri} className="group/row hover:bg-bg-1">
                      <td className="sticky left-0 z-[5] h-[30px] border-r border-b border-line bg-bg px-2 text-right text-[11px] text-fg-3 tabular-nums group-hover/row:bg-bg-1" translate="no">
                        {count(page * size + ri + 1)}
                      </td>
                      {shownCols.map((c, ci) => (
                        <td
                          key={c.name}
                          onClick={(e) => {
                            cellAnchor.current = e.currentTarget;
                            setDetail({ r: ri, c: ci });
                          }}
                          className={cx('h-[30px] cursor-default overflow-hidden border-r border-b border-line px-2 whitespace-nowrap', detail?.r === ri && detail.c === ci && 'bg-accent/10', (c.type === 'integer' || c.type === 'number') && 'text-right')}
                        >
                          <CellText v={r[ci]} type={c.type} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {!rows && !rowsError && (
              <div className="flex h-full items-center justify-center text-fg-3">
                <Throbber size={30} />
              </div>
            )}
          </div>

          {/* Pages */}
          <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-line px-3 py-1.5 text-[12.5px]">
            <span className="text-fg-3 tabular-nums" translate="no">
              {first ? `${count(first)}–${count(to)}` : '0'} / {rows ? `${rows.exact ? '' : '≥ '}${count(total)}` : '…'}
            </span>
            {matchText && <span className="text-fg-2">{matchText}</span>}
            {progress < 1 && !rows?.building && <span className="text-fg-3">Reading the file… {Math.round(progress * 100)}%</span>}
            <div className="ml-auto flex items-center gap-1">
              <GoTo total={total} size={size} onPage={setPage} />
              <select
                aria-label="Rows to a page"
                value={size}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setSize(n);
                  try {
                    localStorage.setItem(SIZE_KEY, String(n));
                  } catch {}
                }}
                className="h-7 rounded-lg border border-line-2 bg-bg-1 px-1.5 text-[12px] outline-none"
              >
                {SIZES.map((n) => (
                  <option key={n} value={n}>
                    {n} rows
                  </option>
                ))}
              </select>
              <IconButton label="First page" size="sm" disabled={page === 0} onClick={() => setPage(0)}>
                <ChevronsLeft size={15} />
              </IconButton>
              <IconButton label="Previous page" size="sm" disabled={page === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
                <ChevronLeft size={15} />
              </IconButton>
              <IconButton label="Next page" size="sm" disabled={rowCount < size || (rows?.exact !== false && to >= total)} onClick={() => setPage((p) => p + 1)}>
                <ChevronRight size={15} />
              </IconButton>
              <IconButton label="Last page" size="sm" disabled={!rows?.exact || page >= pages - 1} onClick={() => setPage(pages - 1)}>
                <ChevronsRight size={15} />
              </IconButton>
            </div>
          </div>
        </div>
        {panel && wide && <aside className="w-[320px] shrink-0 border-l border-line bg-bg-1">{panelBody}</aside>}
      </div>
      {panel && !wide && createPortal(<div className="fixed inset-0 z-50 flex flex-col bg-bg pt-[var(--safe-top)] pb-[var(--safe-bottom)]">{panelBody}</div>, document.body)}

      <FilterEditor anchor={colAnchor} open={!!filtering} onClose={() => setFiltering(null)} columns={columns} column={filtering?.column} onAdd={addFilter} />
      <Popover anchor={colAnchor} open={!!colMenuCol} onClose={() => setColMenu(null)} width={230} title={colMenuCol?.name}>
        {colMenuCol && (
          <>
            <MenuItem icon={<ArrowUp size={14} />} checked={sort?.col === colMenuCol.name && sort.dir === 'asc'} onClick={() => (cycleSort(colMenuCol.name, 'asc'), setColMenu(null))}>
              Sort ascending
            </MenuItem>
            <MenuItem icon={<ArrowDown size={14} />} checked={sort?.col === colMenuCol.name && sort.dir === 'desc'} onClick={() => (cycleSort(colMenuCol.name, 'desc'), setColMenu(null))}>
              Sort descending
            </MenuItem>
            <MenuItem
              icon={<ListFilter size={14} />}
              onClick={() => {
                const n = colMenuCol.name;
                setColMenu(null);
                setFiltering({ column: n });
              }}
            >
              Filter this column…
            </MenuItem>
            <MenuItem
              icon={<Columns3 size={14} />}
              onClick={() => {
                setOpen(colMenuCol.name);
                setPanel(true);
                setColMenu(null);
              }}
            >
              Show its stats
            </MenuItem>
            <MenuSep />
            <MenuItem icon={<EyeOff size={14} />} disabled={shownIdx.length < 2} onClick={() => (setHidden((h) => new Set([...h, colMenuCol.name])), setColMenu(null))}>
              Hide this column
            </MenuItem>
          </>
        )}
      </Popover>
      <Popover anchor={colsRef} open={chooser} onClose={() => setChooser(false)} align="end" width={280} title="Shown columns">
        <div className="max-h-[50dvh] overflow-y-auto p-1">
          <div className="flex gap-1 px-1.5 pb-1">
            <Button size="sm" variant="ghost" onClick={() => setHidden(new Set())}>
              Show all
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setHidden(new Set(columns.slice(1).map((c) => c.name)))}>
              Only the first column
            </Button>
          </div>
          <MenuLabel>{count(columns.length)} columns</MenuLabel>
          {columns.map((c) => (
            <label key={c.name} className="flex h-8 cursor-pointer items-center gap-2 rounded-lg px-2 text-[13px] hover:bg-bg-2">
              <input
                type="checkbox"
                checked={!hidden.has(c.name)}
                onChange={() =>
                  setHidden((h) => {
                    const n = new Set(h);
                    if (n.has(c.name)) n.delete(c.name);
                    else if (n.size < columns.length - 1) n.add(c.name);
                    return n;
                  })
                }
              />
              <TypeIcon type={c.type} size={12} />
              <span translate="no" className="min-w-0 flex-1 truncate">
                {c.name}
              </span>
            </label>
          ))}
        </div>
      </Popover>
      <Popover anchor={cellAnchor} open={!!detail && !!detailCol} onClose={() => setDetail(null)} width={460} title={detailCol?.name}>
        {detailCol && (
          <CellDetail
            column={detailCol.name}
            type={detailCol.type}
            v={detailVal}
            onFilter={(equal) => {
              addFilter({ col: detailCol.name, op: equal ? 'eq' : 'ne', value: typeof detailVal === 'boolean' ? String(detailVal) : String(detailVal) });
              setDetail(null);
            }}
          />
        )}
      </Popover>
    </>,
  );
}

/** Go to a row: type its number. */
function GoTo({ total, size, onPage }: { total: number; size: number; onPage: (p: number) => void }) {
  const [v, setV] = useState('');
  const go = useCallback(() => {
    const n = Math.floor(Number(v.replace(/,/g, '')));
    if (Number.isFinite(n) && n >= 1) onPage(Math.floor((Math.min(n, Math.max(1, total)) - 1) / size));
    setV('');
  }, [v, total, size, onPage]);
  return (
    <input
      value={v}
      onChange={(e) => setV(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && go()}
      onBlur={() => v && go()}
      placeholder="Go to row"
      aria-label="Go to row"
      inputMode="numeric"
      className="h-7 w-[92px] rounded-lg border border-line-2 bg-bg-1 px-2 text-[12px] outline-none placeholder:text-fg-3 focus:border-accent/60"
    />
  );
}
