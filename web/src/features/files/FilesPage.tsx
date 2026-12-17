// The Files page. Desktop folder tabs have separate histories. Editors still share the app's file tabs.
// On a phone the places open as a sheet and a file fills the page.
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type MutableRefObject, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useSearch } from 'wouter';
import { ChevronDown, ChevronLeft, ChevronRight, Clock, FileText, Folder, NotebookText, PanelLeft, PanelRight, Plus, Search, Sheet, Sigma, Table2, Trash2, X } from 'lucide-react';
import { editorKindOf } from '@shared/documents';
import { tableFormatOf } from '@shared/tables';
import { api } from '../../lib/api';
import { basename } from '../../lib/format';
import { filePath, go, showInFiles } from '../../lib/nav';
import { useApp, useUI } from '../../lib/store';
import { FolderFinder } from '../../components/FolderPicker';
import { cx, Throbber, IconButton, MenuBack, Popover, SheetsOnPhone, useIsMobile, useMediaQuery } from '../../components/ui';
import { PageHeader } from '../layout/PageHeader';
import { NavPane, useNavWidth } from '../layout/SideColumn';
import { WorkspaceSearch } from '../layout/WorkspaceBar';
import { rememberFilesPlace } from './place';
import { dropInto, folderUrl, goFolder, takesDrop } from './actions';
import { newTab, step, visit, type FolderTab } from './folderNavigation';
import './workspace.css';
import { SlideColumn } from '../../components/SlideColumn';
import { FileAskButton, FileAskPanel, FileAskPill, useFileAsk } from './FileAsk';
import { FileEditor } from './FileEditor';
import { FileInEditor } from './FileInEditor';
import { FolderView } from './FolderView';
import { useFolderLead } from './ItemMenu';
import { Places, type Place } from './Places';
import { noteOpened } from './prefs';
import { closeFileTab, useFiles } from './unsaved';
import { UnsavedDialog } from './UnsavedDialog';
import { searchFromUrl, searchUrl, SearchView } from './SearchView';
import { RecentView, TrashView } from './TrashView';

const NotebookView = lazy(() => import('../notebook/NotebookView'));
// The table view brings its own code: loaded when a data file is first opened.
const TableView = lazy(() => import('./table/TableView').then((m) => ({ default: m.TableView })));

/** A CSV or TSV up to this size opens in the spreadsheet editor, as before; a bigger one opens as a table. */
const EDITOR_BYTES = 1024 * 1024;

/** The size of a file (undefined while it is asked for). */
function useFileBytes(path: string, ask: boolean): number | undefined {
  const [got, setGot] = useState<{ path: string; size: number } | null>(null);
  useEffect(() => {
    if (!ask) return;
    let alive = true;
    api<{ exists: boolean; size?: number }>(`/api/fs/stat?path=${encodeURIComponent(path)}`).then(
      (st) => alive && setGot({ path, size: st.size ?? 0 }),
      () => alive && setGot({ path, size: 0 }),
    );
    return () => {
      alive = false;
    };
  }, [path, ask]);
  return got?.path === path ? got.size : undefined;
}

/** The editors files open in, by kind: what the button back to one says, and its icon. */
const IN_EDITOR = {
  doc: { label: 'Open in the document editor', icon: <FileText size={14} /> },
  sheet: { label: 'Open in the spreadsheet editor', icon: <Sheet size={14} /> },
  tex: { label: 'Open in the LaTeX editor', icon: <Sigma size={14} /> },
};
const ASK_PANEL_WIDTH = 400;

/**
 * A file: notebooks open as notebooks (with their JSON a click away); Word, Excel and LaTeX files in the editor of
 * their kind (their text or preview a click away); data files (Parquet, Arrow, JSON Lines, CSV, TSV) as tables, a CSV or
 * TSV of up to a megabyte in the spreadsheet editor first (each a click from the other, and from its text); everything
 * else in the text editor, or as a preview or a picture.
 * `embedded`: in a dialog over another page (FilePeek), showing documents as they look first. A file opened at a line
 * (a search's match) shows as text, at that line.
 */
export function FileView({ path, line, embedded, narrow, onDirty, contentWidth }: {
  path: string;
  line?: number;
  embedded?: boolean;
  narrow?: boolean;
  onDirty?: (dirty: boolean) => void;
  contentWidth?: number;
}) {
  const saveFirst = useRef<(() => Promise<boolean>) | null>(null);
  // Leave at least 320px for the editor between Places and the Ask panel.
  const wide = useMediaQuery('(min-width: 1100px)') && (contentWidth == null || contentWidth >= ASK_PANEL_WIDTH + 320);
  const ask = useFileAsk();
  if (embedded) return <FileBody path={path} line={line} embedded narrow={narrow} onDirty={onDirty} />;
  // Ask an agent about the file: beside it on a wide screen, over it otherwise (folding away to watch it change).
  const panel = ask.open && <FileAskPanel path={path} beforeSend={() => saveFirst.current?.() ?? Promise.resolve(true)} className={wide ? 'w-[400px] shrink-0 border-l border-line' : undefined} />;
  const compact = contentWidth != null && contentWidth - (wide && ask.open ? ASK_PANEL_WIDTH : 0) < 640;
  return (
    <div className="flex h-full min-h-0">
      <div className="min-w-0 flex-1">
        <FileBody path={path} line={line} narrow={compact} onDirty={onDirty} saveFirst={saveFirst} />
      </div>
      {wide && (
        <SlideColumn open={!!panel} width={ASK_PANEL_WIDTH}>
          {panel || null}
        </SlideColumn>
      )}
      {!wide && !ask.folded && panel && createPortal(<div className="fixed inset-0 z-50 flex flex-col bg-bg pt-[var(--safe-top)] pb-[var(--safe-bottom)]">{panel}</div>, document.body)}
      {!wide && ask.open && ask.folded && <FileAskPill path={path} />}
    </div>
  );
}

/** The Files page passes `saveFirst` for the Ask button. Use `narrow` where Places or a conversation leaves little room. */
function FileBody({
  path,
  line,
  embedded,
  narrow,
  onDirty,
  saveFirst,
}: {
  path: string;
  line?: number;
  embedded?: boolean;
  narrow?: boolean;
  onDirty?: (dirty: boolean) => void;
  saveFirst?: MutableRefObject<(() => Promise<boolean>) | null>;
}) {
  const notebook = path.endsWith('.ipynb');
  const askButton = saveFirst && <FileAskButton />;
  const [source, setSource] = useState(false);
  const kind = editorKindOf(path);
  const [asText, setAsText] = useState(() => !!line);
  // A data file: shown as a table, in the spreadsheet editor (a small CSV or TSV), or as its text.
  const table = tableFormatOf(path);
  const delimited = table === 'csv' || table === 'tsv';
  const [chosen, setChosen] = useState<'table' | 'editor' | null>(null);
  const bytes = useFileBytes(path, delimited && !asText && !chosen);
  const way = !table || asText ? null : (chosen ?? (delimited ? (bytes === undefined ? 'wait' : bytes <= EDITOR_BYTES ? 'editor' : 'table') : 'table'));
  if (way === 'wait')
    return (
      <div className="flex h-full items-center justify-center text-fg-3">
        <Throbber size={34} />
      </div>
    );
  if (way === 'table') {
    return (
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center text-fg-3">
            <Throbber size={34} />
          </div>
        }
      >
        <TableView
          path={path}
          embedded={embedded}
          narrow={narrow}
          fileMenu={!embedded}
          onEditor={delimited && (bytes === undefined || bytes <= 60 * EDITOR_BYTES) ? () => setChosen('editor') : undefined}
          onText={table === 'parquet' || table === 'arrow' ? undefined : () => setAsText(true)}
        />
      </Suspense>
    );
  }
  if (kind && !asText) return <FileInEditor path={path} embedded={embedded} narrow={narrow} onDirty={onDirty} fileMenu={!embedded} onText={() => setAsText(true)} onTable={delimited ? () => setChosen('table') : undefined} actions={askButton} saveFirst={saveFirst} />;
  if (notebook && !source) {
    return (
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center text-fg-3">
            <Throbber size={34} />
          </div>
        }
      >
        <NotebookView path={path} onSource={() => setSource(true)} embedded={embedded} onDirty={onDirty} fileActions={askButton} saveFirst={saveFirst} />
      </Suspense>
    );
  }
  return (
    <FileEditor
      path={path}
      line={line}
      embedded={embedded}
      narrow={narrow}
      preview={embedded}
      onDirty={onDirty}
      fileMenu={!embedded}
      saveFirst={saveFirst}
      actions={
        <>
          {notebook ? (
            <IconButton label="Open as a notebook" size="sm" onClick={() => setSource(false)}>
              <NotebookText size={14} />
            </IconButton>
          ) : (
            kind && (
              <IconButton label={IN_EDITOR[kind].label} size="sm" onClick={() => (setAsText(false), setChosen(delimited ? 'editor' : null))}>
                {IN_EDITOR[kind].icon}
              </IconButton>
            )
          )}
          {table && (
            <IconButton label="Open as a table" size="sm" onClick={() => (setAsText(false), setChosen('table'))}>
              <Table2 size={14} />
            </IconButton>
          )}
          {askButton}
        </>
      }
    />
  );
}

// Folder tabs live for this app window, like the last place the Files tool remembers.
// Their history is local to each tab. The address bar continues to name the place on screen.
let saved: { tabs: FolderTab[]; active: number } | undefined;
let lastId = 0;
function useFolderTabs(url: string | null, root: string) {
  const [state, setState] = useState(() => saved ?? { tabs: [newTab(0, url ?? folderUrl(root))], active: 0 });
  const { tabs, active } = state;
  const tab = tabs[active];
  const replaceTab = (next: FolderTab) => ({ tabs: tabs.map((x) => x === tab ? next : x), active });
  if (url && tab.here.url !== url) setState(replaceTab(visit(tab, url)));
  useLayoutEffect(() => { saved = state; }, [state]);
  function show(next: typeof state) {
    setState(next);
    const to = next.tabs[next.active].here.url;
    if (to !== url) go(to, true);
  }
  const turn = (way: 'past' | 'future') => show(replaceTab(step(tab, way)));
  const add = (dir?: string) => show({ tabs: [...tabs, newTab(++lastId, dir ? folderUrl(dir) : tab.here.url)], active: tabs.length });
  const close = (index: number) => {
    if (tabs.length === 1) return;
    const rest = tabs.filter((_, i) => i !== index);
    const next = { tabs: rest, active: index < active ? active - 1 : Math.min(active, rest.length - 1) };
    if (url && index === active) show(next);
    else setState(next);
  };
  return { tabs, tab, turn, add, close, choose: (index: number) => show({ tabs, active: index }) };
}

function tabTitle(url: string, home: string) {
  const q = new URLSearchParams(url.split('?')[1]);
  if (url.startsWith('/search?')) return { icon: <Search size={15} />, label: 'Search' };
  if (q.get('place') === 'recent') return { icon: <Clock size={15} />, label: 'Recent files' };
  if (q.get('place') === 'trash') return { icon: <Trash2 size={15} />, label: 'Trash' };
  const dir = q.get('dir') || home;
  return { icon: <Folder size={15} />, label: dir === home ? 'Home folder' : basename(dir) || dir, dir };
}

/** Editors keep their own tabs and the existing unsaved-changes guard. */
function FileTabs({ current, folders, home, before, after }: {
  current: string | null;
  folders: ReturnType<typeof useFolderTabs>;
  home: string;
  before?: ReactNode;
  after?: ReactNode;
}) {
  const files = useUI((s) => s.tabs).filter((t) => t.kind === 'file');
  const dirty = useFiles((s) => s.dirty);
  const track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    track.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [current, folders.tab.id, files.length]);
  const closeIt = async (id: string, active: boolean) => {
    if (!(await closeFileTab(id)) || !active) return;
    const rest = useUI.getState().tabs.filter((x) => x.kind === 'file');
    go(rest.length ? filePath(rest[rest.length - 1].ref) : folders.tab.here.url);
  };
  const closeButton = (label: string, close: () => void) => (
    <IconButton label={label} size="sm" onClick={close} className="files-close"><X size={13} /></IconButton>
  );
  return (
    <div className="files-tabs flex h-[42px] shrink-0 items-center gap-1.5 border-b border-line px-2.5">
      {before}
      <div ref={track} className="-mb-px flex min-w-0 items-end gap-1 self-end overflow-x-auto [scrollbar-width:none]">
        {folders.tabs.map((t, i) => {
          const { label, dir, icon } = tabTitle(t.here.url, home);
          const active = !current && t === folders.tab;
          return (
            <div key={t.id} className="files-tab" onAuxClick={(e) => e.button === 1 && folders.close(i)}
              onDragOver={(e) => dir && takesDrop(e)} onDrop={(e) => dir && void dropInto(e, dir)}>
              <button type="button" onClick={() => folders.choose(i)} title={dir ?? label} aria-current={active || undefined}>
                {icon}
                <span translate={dir && dir !== home ? 'no' : undefined} className="truncate">{label}</span>
              </button>
              {folders.tabs.length > 1 && closeButton('Close tab', () => folders.close(i))}
            </div>
          );
        })}
        {files.map((t) => {
          const active = t.ref === current;
          const close = () => void closeIt(t.id, active);
          return (
            <div key={t.id} className="files-tab" onAuxClick={(e) => e.button === 1 && close()}>
              <button type="button" onClick={() => go(filePath(t.ref))} title={t.ref} aria-current={active || undefined}>
                <FileText size={14} />
                <span translate="no" className="truncate">{basename(t.ref)}</span>
                {dirty[t.ref] && <span className="size-2 shrink-0 rounded-full bg-accent" title="Unsaved changes" />}
              </button>
              {closeButton('Close file', close)}
            </div>
          );
        })}
      </div>
      <IconButton label="New folder tab" size="sm" onClick={() => folders.add()}><Plus size={16} /></IconButton>
      <span className="flex-1" />
      {after}
      <WorkspaceSearch />
    </div>
  );
}

export function FilesPage({ path, line, search }: { path: string | null; line?: number; search?: boolean }) {
  const mobile = useIsMobile();
  const boot = useApp((s) => s.boot);
  const home = boot?.home ?? '/';
  const root = useUI((s) => s.explorerRoot) ?? boot?.defaultCwd ?? home;
  const qs = useSearch();
  const params = new URLSearchParams(qs);
  const placeParam = params.get('place');
  const place: Place = search ? 'search' : placeParam === 'trash' ? 'trash' : placeParam === 'recent' ? 'recent' : 'folder';
  const dir = (params.get('dir') || root).replace(/(.)\/+$/, '$1');
  const query = searchFromUrl(params, root);
  // The places (a sheet on a phone), and Go to a folder: in the sheet's place on a phone, by its row elsewhere.
  const [places, setPlaces] = useState<false | 'places' | 'find'>(false);
  const titleRef = useRef<HTMLButtonElement>(null);
  const findAt = useRef<HTMLElement | null>(null);
  const [finding, setFinding] = useState(false);
  const lead = useFolderLead((p) => (setFinding(false), onDir(p)), dir);
  // Too narrow for the places' column beside the folder (a small window, the sidebar open): they fold into the title.
  const pageRef = useRef<HTMLDivElement>(null);
  const [pageWidth, setPageWidth] = useState(0);
  useLayoutEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    setPageWidth(el.getBoundingClientRect().width);
    const ro = new ResizeObserver(([e]) => setPageWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [mobile]);
  const [collapsed, setCollapsed] = useState(false);
  const [inspector, setInspector] = useState(true);
  const [overlay, setOverlay] = useState(false);
  const { width: navWidth } = useNavWidth();
  const fold = !mobile && pageWidth > 0 && pageWidth < 680;
  const side = !fold && !collapsed;
  const contentWidth = pageWidth - (side ? navWidth : 0);
  // Keep the inspector over the folder when its toolbar already needs two rows.
  const small = pageWidth < 980 || contentWidth <= 680;
  const url = path ? null : search ? searchUrl(query) : place === 'folder' ? folderUrl(dir, params.get('sel') ?? undefined) : `/files?place=${place}`;
  const folders = useFolderTabs(url, root);
  const { tab } = folders;
  useEffect(() => setOverlay(false), [url, small, tab.id]);
  useEffect(() => {
    if (fold) setFinding(false);
    else if (!mobile) setPlaces(false);
  }, [fold, mobile]);

  // The folder shown is the one the rest of the app means by "the folder open in Files".
  useEffect(() => {
    if (!path && place === 'folder' && dir !== useUI.getState().explorerRoot) useUI.getState().set({ explorerRoot: dir });
  }, [dir, place, path]);
  useEffect(() => {
    if (!path) {
      rememberFilesPlace(tab.here.url);
    }
  }, [path, tab.here.url]);

  // A file opened joins the recent ones; a folder given as a file opens as the folder.
  useEffect(() => {
    if (!path) return;
    let alive = true;
    api<{ exists: boolean; dir?: boolean }>(`/api/fs/stat?path=${encodeURIComponent(path)}`).then(
      (st) => {
        if (!alive) return;
        if (st.dir) {
          useUI.getState().closeTab(`f:${path}`);
          goFolder(path, undefined, true);
        } else if (st.exists) noteOpened(path);
      },
      () => {},
    );
    return () => {
      alive = false;
    };
  }, [path]);

  function onDir(d: string) {
    setPlaces(false);
    goFolder(d);
  }
  const onPlace = (p: 'recent' | 'trash') => (setPlaces(false), go(`/files?place=${p}`));
  const finder = <FolderFinder value={place === 'folder' ? dir : null} onPick={(p) => (setFinding(false), onDir(p))} lead={lead} autoFocus anchor={mobile || fold ? titleRef : findAt} />;
  const onFile = (p: string, l?: number) => showInFiles(p, l);
  const here = tabTitle(tab.here.url, home);
  const arrows = (
    <div className="flex shrink-0 items-center gap-0.5">
      <IconButton label="Back" size="sm" disabled={!tab.past.length} onClick={() => folders.turn('past')}><ChevronLeft size={17} /></IconButton>
      <IconButton label="Forward" size="sm" disabled={!tab.future.length} onClick={() => folders.turn('future')}><ChevronRight size={17} /></IconButton>
    </div>
  );
  const main =
    place === 'search' ? (
      <SearchView query={query} onFile={onFile} />
    ) : place === 'trash' ? (
      <TrashView />
    ) : place === 'recent' ? (
      <RecentView onFile={(p) => onFile(p)} />
    ) : (
      <FolderView
        key={mobile ? 'mobile' : `${tab.id}-${tab.here.url}`}
        dir={dir}
        onDir={onDir}
        select={params.get('sel')}
        onFile={onFile}
        onSearch={(q) => go(searchUrl({ q, in: dir }))}
        workspace={mobile ? undefined : {
          visit: tab.here,
          history: arrows,
          turn: folders.turn,
          newTab: folders.add,
          preview: small ? (overlay ? 'overlay' : false) : inspector,
          hidePreview: () => setOverlay(false),
        }}
      />
    );
  const placesList = (
    <Places
      place={place}
      dir={dir}
      onDir={onDir}
      onPlace={onPlace}
      onNewTab={mobile ? undefined : (d) => (setPlaces(false), folders.add(d))}
      onFind={(el) => {
        if (mobile || fold) return setPlaces('find');
        findAt.current = el;
        setFinding((o) => !o);
      }}
    />
  );

  // The places as a menu from the title: on a phone (a sheet), and in a window too narrow for their column.
  const title = (
    <button
      ref={titleRef}
      type="button"
      onClick={() => setPlaces((o) => (o ? false : 'places'))}
      className="-ml-1 flex max-w-[58vw] min-w-0 items-center gap-1 rounded-lg px-1 text-left hover:bg-bg-2 active:bg-bg-2"
      aria-label="Places"
    >
      <span translate={here.dir && here.dir !== home ? 'no' : undefined} className="truncate">
        {here.label}
      </span>
      <ChevronDown size={15} className="shrink-0 text-fg-3" />
    </button>
  );
  const placesMenu = (
    <Popover anchor={titleRef} open={!!places} onClose={() => setPlaces(false)} width={places === 'find' ? 340 : 260} title={places === 'find' ? 'Go to a folder' : 'Places'}>
      {places === 'find' ? (
        <>
          <MenuBack onClick={() => setPlaces('places')}>Places</MenuBack>
          {finder}
        </>
      ) : (
        placesList
      )}
    </Popover>
  );

  if (mobile) {
    if (path)
      return (
        <>
          <UnsavedDialog />
          <FileView key={path} path={path} line={line} />
        </>
      );
    return (
      <SheetsOnPhone.Provider value>
        <UnsavedDialog />
        <div className="flex h-full min-h-0 flex-col">
          <PageHeader title="Files" tip="files" actions={title} />
          <div className="min-h-0 flex-1">{main}</div>
          {placesMenu}
        </div>
      </SheetsOnPhone.Provider>
    );
  }

  return (
    <div ref={pageRef} className="files-workspace flex h-full min-h-0"
      style={{ '--files-preview-width': `${Math.max(266, Math.min(pageWidth * .24, 312))}px` } as React.CSSProperties}>
      <UnsavedDialog />
      {side && (
        <NavPane>
          <nav aria-label="Places" className="files-side @container/places flex h-full min-h-0 w-full flex-col border-r border-line">
            <div className="flex h-[46px] shrink-0 items-center justify-between pt-1 pr-3 pl-5">
              <h1 data-tip="files" className="text-[18px] font-semibold tracking-[-0.04em]">Files</h1>
              <IconButton label="Hide sidebar" size="sm" onClick={() => setCollapsed(true)}><PanelLeft size={16} /></IconButton>
            </div>
            {placesList}
            <Popover anchor={findAt} open={finding} onClose={() => setFinding(false)} width={340}>
              {finder}
            </Popover>
          </nav>
        </NavPane>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <FileTabs
          current={path}
          folders={folders}
          home={home}
          before={!side && (
            <IconButton ref={titleRef} label={fold ? 'Places' : 'Show sidebar'} size="sm"
              onClick={() => fold ? setPlaces(places ? false : 'places') : setCollapsed(false)}>
              <PanelLeft size={16} />
            </IconButton>
          )}
          after={!path && (place === 'folder' ? (
            <IconButton label="Toggle inspector" size="sm" aria-pressed={small ? overlay : inspector}
              className={(small ? overlay : inspector) ? 'files-lit' : undefined}
              onClick={() => small ? setOverlay(!overlay) : setInspector(!inspector)}>
              <PanelRight size={16} />
            </IconButton>
          ) : arrows)}
        />
        <div className="min-h-0 flex-1">{path ? <FileView key={path} path={path} line={line} contentWidth={contentWidth} /> : main}</div>
      </div>
      {fold && placesMenu}
    </div>
  );
}
