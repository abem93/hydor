// The Apps library: the column and the narrow-screen picker share places and deep links.
// Favorites are the existing ordered pins. Recent apps and their latest runs update live.
// Cards open the app's form or page. A file dropped on the library opens its install preview.
import { useEffect, useId, useMemo, useRef, useState, type ComponentProps, type DragEvent, type KeyboardEvent, type ReactNode } from 'react';
import { useSearch } from 'wouter';
import { AppWindow, ArrowRight, ArrowUpDown, ArrowUpRight, ChevronDown, ChevronRight, Download, FilePlus2, FileUp, Globe, History, KeyRound, LayoutDashboard, LayoutGrid, ListFilter, MessagesSquare, MoreHorizontal, Pin, Plug, Plus, Puzzle, Search, Sparkles, TextCursorInput, User, X, type LucideIcon } from 'lucide-react';
import type { AppDef, AppRun } from '@shared/apps';
import type { WebApp } from '@shared/webapps';
import { APP_COLORS, inputsLine, isActive, madeForSessions, RECENT_APPS, USED_SOURCES } from '@shared/apps';
import { pagesFor } from '@shared/app-ui';
import { tr } from '../../i18n/runtime';
import { LOCALE } from '../../i18n/locale';
import { api } from '../../lib/api';
import { timeAgo } from '../../lib/format';
import { go } from '../../lib/nav';
import { toastError, useUI } from '../../lib/store';
import { Button, cx, Empty, IconButton, MenuItem, Popover, Throbber, useMediaQuery } from '../../components/ui';
import { ColumnScroll } from '../layout/ColumnScroll';
import { PageHeader } from '../layout/PageHeader';
import { PlaceRow } from '../layout/PlaceRow';
import { SideColumn } from '../layout/SideColumn';
import { ConnectedApps, type ConnTab } from '../connections/ConnectedApps';
import { useConn } from '../connections/store';
import { InstallReadyDialog } from './About';
import { appPath, runPath, useRunEvents, type Gallery, type ReadyApp } from './api';
import { AppIcon } from './AppIcon';
import { findWords, fitOf } from './find';
import { kindIcon } from './kinds';
import { DownloadDialog, InstallFromFile, type InstallHandle } from './Install';
import { MovePinItems, PinButton, PinMenuItem, PinnedRow } from './Pinned';
import { gotPins, usePins } from './pins';
import { isNew, RecentlyUsed, starters } from './Recent';
import { statusBadge } from './status';
import { useStartBuilder } from './startBuilder';
import { AddWebApp } from '../webapps/AddWebApp';
import { webAppPath, useWebApps } from '../webapps/api';
import { WebAppCard, ownWords } from '../webapps/Card';

export { statusBadge };

/** A keyboard user should reach the actions straight away, even with dozens of cards between the trigger and the portal. */
function LibraryMenu({ children, ...props }: ComponentProps<typeof Popover>) {
  const body = useRef<HTMLDivElement>(null);
  const { open, anchor } = props;
  useEffect(() => {
    const trigger = anchor.current;
    if (!open || !trigger?.matches(':focus-visible')) return;
    body.current?.querySelector('button')?.focus({ preventScroll: true });
    return () => {
      if (document.activeElement === document.body) trigger.focus({ preventScroll: true });
    };
  }, [open, anchor]);
  return <Popover {...props}><div ref={body}>{children}</div></Popover>;
}

/** New app: describe it, start from scratch, or install one from a file; one menu. */
function NewAppMenu({ onAddWeb, onChoose, onInstall }: { onInstall: () => void; onAddWeb?: () => void; onChoose?: () => void }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button ref={btn} size="sm" variant="primary" icon={<Plus size={15} />} title="New app" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="@max-[235px]/nav-head:sr-only">New app</span>
        <ChevronDown size={14} className="-mr-1 opacity-70" />
      </Button>
      <LibraryMenu anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={290}>
        {onChoose && (
          <MenuItem icon={<LayoutGrid size={15} />} onClick={() => (setOpen(false), onChoose())}>
            Choose what to make
          </MenuItem>
        )}
        <MenuItem icon={<Sparkles size={15} />} onClick={() => (setOpen(false), go('/?assistant=app-builder'))}>
          Describe it to an agent
        </MenuItem>
        <MenuItem icon={<FilePlus2 size={15} />} onClick={() => (setOpen(false), go('/apps/new'))}>
          Start from scratch
        </MenuItem>
        {onAddWeb && (
          <MenuItem icon={<AppWindow size={15} />} onClick={() => (setOpen(false), onAddWeb())}>
            Add a web app from a folder
          </MenuItem>
        )}
        <MenuItem icon={<FileUp size={15} />} onClick={() => (setOpen(false), onInstall())}>
          Install from a file
        </MenuItem>
      </LibraryMenu>
    </>
  );
}

/** An app's card's More: open it, pin it to the top of the page (or unpin it), or download it as a file to keep or to install elsewhere. */
function CardMenu({ a, movable, nameId }: { a: CardApp; movable?: boolean; nameId: string }) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const fields = a.fields.map((f) => f.label).join(' · ');
  // A ready-made app downloads by its id ("tpl:<id>"), as a file named after it.
  const asFile = ('installed' in a ? { ...a, id: `tpl:${a.id}`, slug: a.id } : a) as AppDef;
  return (
    <>
      <IconButton ref={btn} label="More" aria-describedby={nameId} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="absolute right-1.5 bottom-2">
        <MoreHorizontal size={16} />
      </IconButton>
      <LibraryMenu anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={248}>
        <div className="mb-1 border-b border-line px-2.5 py-2 text-[12.5px] text-fg-2">
          <div className="mb-1 flex items-center gap-1.5 font-medium text-fg-3">
            <TextCursorInput size={14} aria-hidden />
            What it asks for
          </div>
          <span translate={fields && !('installed' in a) ? 'no' : undefined} className="[overflow-wrap:anywhere]">{fields || 'Ready to run'}</span>
        </div>
        <MenuItem icon={<ArrowRight size={15} />} onClick={() => (setOpen(false), go(appPath(asFile.id)))}>
          Open
        </MenuItem>
        {(!('installed' in a) || a.installed) && <PinMenuItem id={asFile.id} onDone={() => setOpen(false)} />}
        {movable && <MovePinItems id={asFile.id} onDone={() => setOpen(false)} />}
        <MenuItem icon={<Download size={15} />} onClick={() => (setOpen(false), setSaving(true))}>
          Download as a file
        </MenuItem>
      </LibraryMenu>
      <DownloadDialog app={asFile} open={saving} onClose={() => setSaving(false)} />
    </>
  );
}

// ---- an app's card -------------------------------------------------------------------------------------------

/** A small mark of what an app is like, its words on hover. */
function Mark({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <span role="img" title={title} aria-label={title} className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-fg-3">
      {icon}
    </span>
  );
}

type CardApp = (AppDef & { lastRunAt?: number; needsKey?: true; needsPlugin?: string[] }) | ReadyApp;

/** "Needs the Media tools plugin", on the card of an app whose plugin is not on. */
function NeedsPlugin({ titles }: { titles: string[] }) {
  return (
    <span className="flex w-full min-w-0 items-center gap-1.5 text-[12.5px] text-warn">
      <Puzzle size={13} className="shrink-0" aria-hidden />
      <span className="truncate">{titles.length === 1 ? `Needs the ${titles[0]} plugin` : `Needs the plugins ${titles.join(', ')}`}</span>
    </span>
  );
}

/** The main button opens the app. Pin and More are independent targets, also on touch screens. */
function AppCard({ a, first, movable }: { a: CardApp; first?: boolean; movable?: boolean }) {
  const nameId = useId();
  const actionId = useId();
  const descriptionId = useId();
  const t = 'installed' in a ? a : null;
  const id = t ? `tpl:${t.id}` : a.id;
  const installed = !t || t.installed;
  const view = pagesFor(a.ui, 'run').length > 0 || pagesFor(a.ui, 'app').length > 0;
  const chats = installed && madeForSessions(a) && a.agents !== false;
  const mine = t ? undefined : 'no';
  return (
    <article
      aria-labelledby={nameId}
      className={cx(
        '@container/tile relative h-full min-w-0 rounded-[13px] border bg-sidebar transition-colors hover:border-line-2 hover:bg-panel',
        first ? 'border-accent/60 ring-1 ring-accent/30' : 'border-line',
      )}
    >
      <button
        type="button"
        aria-labelledby={`${actionId} ${nameId}`}
        aria-describedby={descriptionId}
        onClick={() => go(appPath(id))}
        className="flex h-full min-h-[148px] w-full flex-col items-start gap-2.5 rounded-[inherit] px-3.5 pt-3.5 pb-2.5 text-left focus-visible:outline-2 focus-visible:outline-accent sm:px-4 sm:pt-4 @max-[235px]/tile:px-3"
      >
        <span className={cx('flex w-full min-w-0 items-center gap-2.5 @max-[235px]/tile:gap-2', installed && 'pr-8 @max-[235px]/tile:pr-7')}>
          <AppIcon icon={a.icon} color={a.color} size={36} />
          <span id={nameId} translate={mine} title={a.name} className="line-clamp-2 min-w-0 text-[15px] leading-[1.3] text-balance font-semibold tracking-tight [overflow-wrap:anywhere] @max-[235px]/tile:text-[14px]">
            {a.name}
          </span>
        </span>
        <span id={descriptionId} translate={a.description ? mine : undefined} title={a.description} className="line-clamp-2 w-full text-[13px] leading-[1.45] text-fg-2 [overflow-wrap:anywhere]">
          {a.description || 'No description'}
        </span>
        {a.needsPlugin && <NeedsPlugin titles={a.needsPlugin} />}
        <span className="mt-auto flex min-h-7 w-full min-w-0 items-center gap-0.5 pr-7 text-[12px] text-fg-3">
          <span className="mr-1.5 min-w-0 truncate">
            {!installed ? 'Not installed' : a.block ? 'Building block' : a.lastRunAt ? tr(`Ran ${timeAgo(a.lastRunAt)} ago`) : <span translate={a.category ? mine : undefined}>{a.category || 'Other'}</span>}
          </span>
          {view && <Mark icon={<LayoutDashboard size={14} />} title="Its answer opens in a view of its own: maps, charts, tables" />}
          {chats && <Mark icon={<MessagesSquare size={14} />} title="Ask for what it does in any session, and the agent runs it there" />}
          {a.needsKey && <Mark icon={<KeyRound size={14} />} title="Needs a key" />}
          {'public' in a && a.public.on && <Mark icon={<Globe size={14} />} title="Public" />}
          <span id={actionId} className="ml-auto inline-flex shrink-0 items-center gap-1 pl-1.5 text-[13px] font-medium text-accent">
            {installed ? 'Use' : 'Open'}
            <ArrowUpRight size={15} aria-hidden />
          </span>
        </span>
      </button>
      {installed && <div className="absolute top-3.5 right-2.5 sm:top-4.5"><PinButton id={id} nameId={nameId} /></div>}
      <CardMenu a={a} movable={movable} nameId={nameId} />
    </article>
  );
}

const GRID = 'grid grid-cols-1 gap-2.5 sm:gap-3.5 @xl:grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4';

/** Your own app, made here: it opens the builder (which also takes a description or a file). After your apps, a card
 *  with an app card's face (a plus on an accent tile, the name, a line); with none yet, one row across the page. */
function NewTile({ row, to = '/apps/new' }: { row?: boolean; to?: string }) {
  return (
    <button
      type="button"
      onClick={() => go(to)}
      data-tip="make-app"
      className={cx(
        'group flex w-full gap-3 rounded-[13px] border border-line text-left transition-colors hover:border-line-2 hover:bg-bg-1',
        row ? 'items-center px-4 py-3 sm:gap-4 sm:px-5 sm:py-4' : 'items-center p-4 sm:items-start',
      )}
    >
      <span aria-hidden className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px] bg-accent/15 text-accent ring-1 ring-accent/20 ring-inset">
        <Plus size={21} strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold tracking-tight">Make an app</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-pretty text-fg-3">{to === '/apps/make' ? tr('Pick a kind of web app, or make a small tool') : 'Describe it to an agent, start from scratch, or install a file'}</span>
      </span>
      {row && <ChevronRight size={16} className="shrink-0 text-fg-3 transition-colors group-hover:text-accent" />}
    </button>
  );
}

/** A part of the page: its title, a quiet line beside it, and what it holds. */
function Part({ title, sub, children, action }: { title: ReactNode; sub?: ReactNode; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="scroll-mt-16">
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
        {sub && <span className="text-[13px] text-fg-3">{sub}</span>}
        {action && <span className="ml-auto">{action}</span>}
      </div>
      {children}
    </section>
  );
}

/** A ready-made app you uninstalled: a band of its colour, what it does, what you get (the pages of its view), and Install. */
function ReadyMade({ t, onInstall }: { t: ReadyApp; onInstall: () => void }) {
  const c = APP_COLORS[t.color] ?? APP_COLORS.blue;
  const pages = pagesFor(t.ui, 'run').filter((p) => p.tab !== false);
  return (
    <button type="button" onClick={onInstall} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-panel text-left transition-colors hover:border-line-2">
      <div className="relative h-[72px] w-full" style={{ background: `linear-gradient(120deg, color-mix(in oklab, ${c} 24%, transparent), color-mix(in oklab, ${c} 6%, transparent))` }}>
        <span className="absolute top-3 right-4 text-[11.5px] font-medium tracking-wide uppercase" style={{ color: c }}>
          {t.category}
        </span>
        <span className="absolute -bottom-6 left-5 rounded-[15px] bg-panel p-[3px]">
          <AppIcon icon={t.icon} color={t.color} size={46} />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-8 pb-4">
        <div className="text-[16px] font-semibold tracking-tight">{t.name}</div>
        <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-fg-2">{t.description}</p>
        {t.needsPlugin && <NeedsPlugin titles={t.needsPlugin} />}
        {pages.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {pages.map((p) => (
              <span key={p.id} className="rounded-full bg-bg-2 px-2.5 py-0.5 text-[12px] text-fg-2">
                {p.title}
              </span>
            ))}
          </div>
        )}
        <span className="mt-auto flex items-center gap-1 pt-4 text-[13px] font-medium text-fg-3 transition-colors group-hover:text-accent">
          <Plus size={14} /> Install
        </span>
      </div>
    </button>
  );
}

/** A run to pick up again: its app, what it was asked, how it stands. */
function RecentRun({ r, a }: { r: AppRun; a?: { icon: string; color: string; fields?: AppDef['fields'] } }) {
  return (
    <button type="button" onClick={() => go(runPath(r.id))} className="flex w-full items-center gap-3 border-b border-line px-4 py-2.5 text-left last:border-0 hover:bg-bg-1">
      <AppIcon icon={a?.icon ?? 'sparkles'} color={a?.color ?? 'slate'} size={28} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-medium" translate={r.app.startsWith('tpl:') ? undefined : 'no'}>
          {r.appName}
        </span>
        <span className="block truncate text-[12.5px] text-fg-3" translate="no">
          {(a?.fields ? inputsLine(a.fields, r.inputs, 90, r.project) : Object.values(r.inputs).filter(Boolean).join(' · ')) || '—'}
        </span>
      </span>
      {statusBadge(r)}
      <span className={cx('tnum hidden w-14 shrink-0 text-right text-[12px] text-fg-3 sm:block', isActive(r.status) && 'invisible')}>{timeAgo(r.endedAt ?? r.createdAt)}</span>
      <ChevronRight size={15} className="shrink-0 text-fg-3" />
    </button>
  );
}

// ---- your own apps, in the order you pick --------------------------------------------------------------------

type Sort = 'used' | 'az' | 'new';
const SORTS: { value: Sort; label: string }[] = [
  { value: 'used', label: 'Most used' },
  { value: 'az', label: 'A to Z' },
  { value: 'new', label: 'Newest' },
];
const SORT_KEY = 'wa.apps.sort';
/** From this many of your own apps, the order they show in is yours to pick. */
const SORT_FROM = 4;

type OwnApp = Gallery['apps'][number];

function sorted(list: OwnApp[], sort: Sort): OwnApp[] {
  if (sort === 'az') return [...list].sort((a, b) => a.name.localeCompare(b.name, LOCALE, { sensitivity: 'base' }));
  if (sort === 'new') return [...list].sort((a, b) => b.createdAt - a.createdAt);
  // Most used: how often each ran, then when it last ran, then the latest changed.
  return [...list].sort((a, b) => (b.uses ?? 0) - (a.uses ?? 0) || (b.lastRunAt ?? 0) - (a.lastRunAt ?? 0) || b.updatedAt - a.updatedAt);
}

/** The order your own apps show in: one quiet button and its menu. */
function SortMenu({ value, onChange }: { value: Sort; onChange: (s: Sort) => void }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={btn} type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)} title="Sort your apps" className="inline-flex h-7 items-center gap-1.5 rounded-lg px-2 text-[12.5px] font-medium text-fg-3 transition-colors hover:bg-bg-2 hover:text-fg">
        <ArrowUpDown size={13} />
        {SORTS.find((s) => s.value === value)!.label}
      </button>
      <LibraryMenu anchor={btn} open={open} onClose={() => setOpen(false)} align="end" width={180}>
        {SORTS.map((s) => (
          <MenuItem key={s.value} checked={s.value === value} onClick={() => (setOpen(false), onChange(s.value))}>
            {s.label}
          </MenuItem>
        ))}
      </LibraryMenu>
    </>
  );
}

// ---- the places in the column --------------------------------------------------------------------------------------

/** Where the page is: the whole gallery, one part of it, one kind of app (`kind:Research`), or Connected apps. */
type Place = 'all' | 'pinned' | 'recent' | 'own' | 'web' | 'connected' | `kind:${string}`;

const kindOfPlace = (p: Place) => (p.startsWith('kind:') ? p.slice(5) : null);

/** The address that keeps a place (so a link opens it): /apps, /apps?place=pinned, /apps?kind=Research, /apps/connected. */
function addressOf(p: Place): string {
  if (p === 'all') return '/apps';
  if (p === 'connected') return '/apps/connected';
  const kind = kindOfPlace(p);
  return kind !== null ? `/apps?kind=${encodeURIComponent(kind)}` : `/apps?place=${p}`;
}

type Destination = { place: Place; label: string; icon: LucideIcon; count?: number; mine?: boolean };
type Group = { title: string; rows: Destination[] };

/** The library and categories scroll, with Connected apps always in reach. */
function Places({ place, onPlace, groups, wide }: { place: Place; onPlace: (p: Place) => void; groups: Group[]; wide: boolean }) {
  if (!wide) return (
    <label className="relative flex h-10 min-w-0 max-w-[44%] only:max-w-full items-center gap-1.5 rounded-[10px] border border-line bg-sidebar px-2.5 focus-within:border-accent">
      <ListFilter size={15} aria-hidden className="shrink-0 text-fg-3" />
      <select value={place} onChange={(e) => onPlace(e.target.value as Place)} aria-label="Places in Apps" className="h-full min-w-0 truncate bg-transparent text-[13px] font-medium outline-none">
        {groups.map(({ title, rows }) => (
          <optgroup key={title} label={tr(title)}>
            {rows.map((r) => (
              <option key={r.place} value={r.place} translate="no">
                {r.mine ? r.label : tr(r.label)}{r.count && r.place !== place ? ` (${r.count})` : ''}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
  const section = ({ title, rows }: Group) => (
    <section key={title} className="space-y-0.5 [&>button]:h-8">
      {title !== 'Library' && <h2 className="mb-2 px-2.5 text-[13px] font-semibold tracking-tight text-fg-2">{title}</h2>}
      {rows.map(({ place: p, label, icon: Icon, count, mine }) => (
        <PlaceRow key={p} on={place === p} icon={<Icon size={16} className={place === p ? 'text-accent' : 'text-fg-3'} />} label={label} mine={mine} count={count} onClick={() => onPlace(p)} />
      ))}
    </section>
  );
  return (
    <nav aria-label="Places in Apps" className="flex min-h-0 flex-1 flex-col">
      <ColumnScroll className="space-y-4 px-3 pt-2 pb-4 [&>section+section]:border-t [&>section+section]:border-line [&>section+section]:pt-4">
        {groups.slice(0, -1).map(section)}
      </ColumnScroll>
      <div className="mx-3 border-t border-line py-3">{section(groups[groups.length - 1])}</div>
    </nav>
  );
}

/** The Web apps place: their cards; or one calm sentence and the way to add one; or why there are none to show. */
function WebPlace({ web, apps, onAdd }: { web: ReturnType<typeof useWebApps>; apps: WebApp[]; onAdd: () => void }) {
  // Adding one from a folder, and why they are off, are for those who asked for technical details.
  const technical = useUI((s) => s.technicalDetails);
  if (web.off)
    return (
      <div className="rounded-2xl border border-dashed border-line-2 px-5 py-2">
        <Empty icon={<AppWindow size={20} />} title="Web apps are turned off on this computer">
          <span className="block">{technical ? 'Set APPS_PORT to a port number, or take it out, and restart Hydor to turn them on.' : 'Whoever looks after this Hydor can turn them on.'}</span>
        </Empty>
      </div>
    );
  if (web.error)
    return (
      <p translate="no" role="alert" className="rounded-2xl border border-err/35 bg-err/5 px-4 py-3 text-[13.5px] text-fg-2">
        {web.error}
      </p>
    );
  if (!web.list)
    return (
      <div className="flex justify-center py-16 text-fg-3">
        <Throbber size={24} />
      </div>
    );
  if (!apps.length)
    return (
      <div className="rounded-2xl border border-dashed border-line-2 px-5 py-2">
        <Empty icon={<AppWindow size={20} />} title="No web apps yet">
          <span className="mt-1 inline-flex">
            {technical ? (
              <Button size="sm" variant="secondary" icon={<Plus size={14} />} onClick={onAdd}>
                Add a web app from a folder
              </Button>
            ) : (
              <Button size="sm" variant="primary" icon={<Plus size={14} />} onClick={() => go('/apps/make')}>
                Make one
              </Button>
            )}
          </span>
        </Empty>
      </div>
    );
  return (
    <div className={GRID}>
      {apps.map((w) => (
        <WebAppCard key={w.id} a={w} />
      ))}
    </div>
  );
}

// ---- the page ----------------------------------------------------------------------------------------------------

/** Where the guide says what apps are. */
const GUIDE = '/guide/apps#what-an-app-is';

export function GalleryPage({ tab = 'agent' }: { tab?: 'agent' | 'connected' }) {
  const sideOpen = useUI((s) => s.sideOpen);
  const technical = useUI((x) => x.technicalDetails);
  const [g, setG] = useState<Gallery | null>(null);
  const [failed, setFailed] = useState(false);
  const scroll = useRef<HTMLDivElement>(null);
  const [find, setFind] = useState('');
  const startBuilder = useStartBuilder();
  // Narrow windows use a picker for the same places as the column.
  const wide = useMediaQuery('(min-width: 1024px)');
  const [blocksOpen, setBlocksOpen] = useState(false);
  const [runsOpen, setRunsOpen] = useState(false);
  const [adding, setAdding] = useState<ReadyApp | null>(null);
  const web = useWebApps();
  const [addingWeb, setAddingWeb] = useState(false);
  const [sort, setSortState] = useState<Sort>(() => {
    try {
      const s = localStorage.getItem(SORT_KEY);
      return s === 'az' || s === 'new' ? s : 'used';
    } catch {
      return 'used';
    }
  });
  const setSort = (s: Sort) => {
    setSortState(s);
    try {
      localStorage.setItem(SORT_KEY, s);
    } catch {}
  };
  const load = () => {
    setFailed(false);
    api<Gallery>('/api/apps').then((x) => {
      setG(x);
      if (x.pins) gotPins(x.pins);
    }, (e) => {
      setFailed(true);
      toastError(e);
    });
  };
  useEffect(load, [tab]);
  const pins = usePins((s) => s.ids);
  // The connected services, for the navigation count and Connected apps.
  const connections = useConn((s) => s.connections);
  useEffect(() => {
    void useConn.getState().loadCatalog();
    void useConn.getState().load();
  }, []);
  const search = new URLSearchParams(useSearch());
  const connTab = search.get('tab');
  const asked = search.get('place');
  const kind = search.get('kind') ?? (asked?.startsWith('kind:') ? asked.slice(5) : null);
  const place: Place = tab === 'connected' ? 'connected' : kind && kind !== 'All' ? `kind:${kind}` : asked === 'web' || asked === 'pinned' || asked === 'recent' || asked === 'own' ? asked : 'all';
  const cat = kindOfPlace(place);
  const toPlace = (p: Place) => {
    setFind('');
    go(addressOf(p), true);
  };
  useEffect(() => { scroll.current?.scrollTo(0, 0); }, [place, find]);
  // An app file dropped anywhere on the page: the card that installs it.
  const installer = useRef<InstallHandle>(null);
  const [dropping, setDropping] = useState(false);
  const files = (e: DragEvent) => [...(e.dataTransfer?.types ?? [])].includes('Files');
  const drop = {
    onDragOver: (e: DragEvent) => {
      if (!files(e)) return;
      e.preventDefault();
      setDropping(true);
    },
    onDragLeave: (e: DragEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropping(false);
    },
    onDrop: (e: DragEvent) => {
      if (!files(e)) return;
      e.preventDefault();
      setDropping(false);
      const f = e.dataTransfer.files[0];
      if (f) installer.current?.open(f);
    },
  };
  // A run changing shows in the latest runs and the apps used lately; a new one from a form, a page or a chat joins them.
  useRunEvents((run) =>
    setG((x) => {
      if (!x) return x;
      const recent = x.recent.some((r) => r.id === run.id) ? x.recent.map((r) => (r.id === run.id ? run : r)) : run.source === 'web' || run.source === 'test' ? [run, ...x.recent].slice(0, 6) : x.recent;
      let used = x.used ?? [];
      const here = x.apps.some((a) => a.id === run.app) || x.templates.some((t) => `tpl:${t.id}` === run.app && t.installed);
      if (here && USED_SOURCES.includes(run.source) && !run.parent && !run.flow) {
        const was = used.find((u) => u.app === run.app);
        if (was?.run.id === run.id) used = used.map((u) => (u.app === run.app ? { app: u.app, run } : u));
        else if (!was || was.run.createdAt <= run.createdAt) used = [{ app: run.app, run }, ...used.filter((u) => u.app !== run.app)].slice(0, RECENT_APPS);
      }
      return { ...x, recent, used };
    }),
  );
  // Ready-made apps come installed: those you uninstalled wait below, to install again.
  const ready = useMemo(() => (g?.templates ?? []).filter((t) => !t.block && t.installed), [g]);
  const removed = useMemo(() => (g?.templates ?? []).filter((t) => !t.block && !t.installed), [g]);
  const blocks = useMemo(() => (g?.templates ?? []).filter((t) => t.block), [g]);
  const own = useMemo(() => (g?.apps ?? []).filter((a) => !a.block), [g]);
  const ownBlocks = useMemo(() => (g?.apps ?? []).filter((a) => a.block), [g]);
  // Web apps sit with your own apps (a small mark tells them apart) and have a place of their own.
  const webApps = web.list?.apps ?? [];
  const webInOwn = cat === null ? webApps : [];
  const faces = useMemo(() => Object.fromEntries([...(g?.apps ?? []).map((a) => [a.id, a] as const), ...(g?.templates ?? []).map((t) => [`tpl:${t.id}`, t] as const)]), [g]);
  const used = g?.used ?? [];
  const runs = g?.recent ?? [];
  const pinned = (pins ?? []).filter((id) => faces[id]);
  const allCount = ready.length + own.length + webApps.length;

  // Keep template categories in their shipped order, then any names chosen by the user.
  const kinds = new Map<string, Destination>();
  for (const a of [...ready, ...own]) {
    const label = a.category ?? 'Other';
    const row = kinds.get(label);
    if (row) row.count = (row.count ?? 0) + 1;
    else kinds.set(label, { place: `kind:${label}`, label, icon: kindIcon(label), mine: !('installed' in a) && !!a.category, count: 1 });
  }
  if (cat && !kinds.has(cat)) kinds.set(cat, { place, label: cat, icon: LayoutGrid, mine: true });
  const groups: Group[] = [
    {
      title: 'Library',
      rows: [
        { place: 'all', label: 'All apps', icon: LayoutGrid, count: allCount },
        { place: 'pinned', label: 'Favorites', icon: Pin, count: pinned.length },
        { place: 'recent', label: 'Recent', icon: History, count: used.length || runs.length },
        { place: 'own', label: 'Your own apps', icon: User, count: own.length + webApps.length },
        { place: 'web', label: 'Web apps', icon: AppWindow, count: webApps.length },
      ],
    },
    { title: 'Categories', rows: [...kinds.values()] },
    { title: 'Connections', rows: [{ place: 'connected', label: 'Connected apps', icon: Plug, count: connections?.length }] },
  ];
  const ofKind = (a: { category?: string }) => cat === null || (a.category ?? 'Other') === cat;
  const words = useMemo(() => findWords(find), [find]);
  const finding = words.length > 0;
  // Scope a search to the current place. All apps still finds uninstalled apps and building blocks.
  const found = useMemo(() => {
    if (!finding) return [];
    const all: { key: string; a: CardApp; weight: number; web?: WebApp }[] = [
      ...own.map((a) => ({ key: a.id, a, weight: 1.15 })),
      ...webApps.map((w) => ({ key: `web:${w.id}`, a: { name: w.name, category: 'Web apps', description: ownWords(w) } as CardApp, weight: 1.15, web: w })),
      ...ready.map((t) => ({ key: `tpl:${t.id}`, a: t, weight: 1 })),
      ...ownBlocks.map((a) => ({ key: a.id, a, weight: 0.8 })),
      ...blocks.map((t) => ({ key: `tpl:${t.id}`, a: t, weight: 0.8 })),
      ...removed.map((t) => ({ key: `tpl:${t.id}`, a: t, weight: 0.7 })),
    ];
    return all
      .filter(({ key, a, web }) => {
        if (place === 'pinned') return pins?.includes(key);
        if (place === 'recent') return used.some((u) => u.app === key) || (!used.length && runs.some((r) => r.app === key));
        if (place === 'web') return !!web;
        if (place === 'own') return !('installed' in a) && !a.block;
        return place === 'all' || (!web && !a.block && (!('installed' in a) || a.installed) && ofKind(a));
      })
      .map((x) => ({ ...x, fit: fitOf(words, { name: [x.a.name, tr(x.a.name)], kind: [x.a.category ?? '', tr(x.a.category ?? '')], about: [x.a.description ?? '', tr(x.a.description ?? '')] }) * x.weight }))
      .filter((x) => x.fit > 0)
      .sort((a, b) => b.fit - a.fit || a.a.name.localeCompare(b.a.name));
  }, [finding, words, own, webApps, ready, ownBlocks, blocks, removed, place, pins, used, runs]);
  // A favorite has its full card at the top already. Keep it in its category and in search.
  const whole = place === 'all';
  const ownShown = sorted(own.filter((a) => ofKind(a) && !(whole && pinned.includes(a.id))), sort);
  const available = ready.filter((t) => ofKind(t) && !(whole && pinned.includes(`tpl:${t.id}`)));
  const start = whole && isNew(used, runs) ? starters(available) : [];
  const readyShown = available.filter((t) => !start.includes(t));
  const byKind = new Map<string, ReadyApp[]>();
  for (const t of readyShown) {
    const key = t.category ?? 'Other';
    byKind.set(key, [...(byKind.get(key) ?? []), t]);
  }
  // Enter opens the best fit; Escape empties the box.
  const keys = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' && found[0]) go(found[0].web ? webAppPath(found[0].web.id) : appPath(found[0].key));
    if (e.key === 'Escape' && find) (e.preventDefault(), setFind(''));
  };

  // Keep the file input and its preview mounted after the menu closes.
  const newApp = (
    <InstallFromFile trigger={(pick) => (
      <NewAppMenu onInstall={pick} onAddWeb={web.off || !technical ? undefined : () => setAddingWeb(true)} onChoose={web.off ? undefined : () => go('/apps/make')} />
    )} />
  );
  const places = <Places place={place} onPlace={toPlace} groups={groups} wide={wide} />;
  const searchBox = (
    <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-line-2 bg-sidebar px-2.5 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15 lg:h-8.5 lg:w-[clamp(168px,35cqw,300px)]">
      <Search size={15} aria-hidden className="shrink-0 text-fg-3" />
      <input
        type="search"
        aria-label="Search apps"
        placeholder="Search apps"
        value={find}
        onChange={(e) => setFind(e.target.value)}
        onKeyDown={keys}
        enterKeyHint="go"
        className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-fg-3 sm:text-[13px] [&::-webkit-search-cancel-button]:hidden"
      />
      {find && (
        <button type="button" onClick={() => setFind('')} className="grid size-7 shrink-0 place-items-center rounded-md text-fg-3 hover:bg-bg-2 hover:text-fg" aria-label="Clear search">
          <X size={15} />
        </button>
      )}
    </div>
  );
  const tip = tab === 'connected' ? 'connections' : 'apps';
  const frame = (main: ReactNode) => (
    <div className="flex h-full min-h-0">
      {wide && <SideColumn label="Library" tip={tip} actions={newApp}>{places}</SideColumn>}
      <div className="@container flex min-h-0 min-w-0 flex-1 flex-col">
        <PageHeader
          title={wide && cat ? <span translate={kinds.get(cat)?.mine ? 'no' : undefined}>{cat}</span> : wide && tab === 'connected' ? 'Connected apps' : 'Apps'}
          tip={wide && sideOpen ? undefined : tip}
          actions={wide ? <>{tab === 'agent' && searchBox}{!sideOpen && newApp}</> : newApp}
        />
        {!wide && <div className="flex items-center gap-2 px-3 pt-3 sm:px-5">
          {places}
          {tab === 'agent' && searchBox}
        </div>}
        {main}
      </div>
      {adding && <InstallReadyDialog t={adding} open onClose={() => setAdding(null)} />}
      <InstallFromFile ref={installer} trigger={() => null} />
      <AddWebApp open={addingWeb} onClose={() => setAddingWeb(false)} onAdded={(a) => go(webAppPath(a.id))} />
    </div>
  );
  if (tab === 'connected')
    return frame(
      <div className="min-h-0 flex-1 overflow-y-auto">
        <ConnectedApps underTitle={wide} tab={connTab === 'market' || connTab === 'keys' || connTab === 'connected' ? (connTab as ConnTab) : null} onTab={(t) => go(`/apps/connected?tab=${t}`, true)} />
      </div>,
    );

  const nothing = !!g && (finding ? !found.length : whole ? !allCount : cat !== null && !ownShown.length && !readyShown.length);
  const latest = used.length > 0 && runs.length > 0 && (
    <button type="button" onClick={() => setRunsOpen((o) => !o)} aria-expanded={runsOpen} className="inline-flex min-h-7 items-center gap-1 text-[12.5px] font-medium text-fg-3 hover:text-fg">
      Latest runs
      <ChevronDown size={14} className={cx('transition-transform', runsOpen && 'rotate-180')} />
    </button>
  );
  const recentBody = (
    <>
      {used.length > 0 && <RecentlyUsed used={used} faces={faces} />}
      {(runsOpen || !used.length) && (
        <div className={cx('overflow-hidden rounded-2xl border border-line bg-panel', used.length > 0 && 'mt-3')}>
          {runs.map((r) => (
            <RecentRun key={r.id} r={r} a={faces[r.app]} />
          ))}
        </div>
      )}
    </>
  );
  const countOwn = ownShown.length + webInOwn.length;
  const showAll = <Button size="sm" onClick={() => toPlace('all')}>Show all</Button>;
  return frame(
    <div ref={scroll} className="relative min-h-0 flex-1 overflow-y-auto" {...drop}>
      {dropping && (
        <div className="pointer-events-none absolute inset-3 z-30 grid place-items-center rounded-3xl border-2 border-dashed border-accent bg-accent/8 backdrop-blur-[1px]">
          <div className="text-center">
            <FileUp size={28} className="mx-auto text-accent" />
            <div className="mt-2 text-[15px] font-semibold">Drop an app file to install it</div>
            <div className="text-[13px] text-fg-3">A .hydor-app or .json: you see what it does before anything is installed</div>
          </div>
        </div>
      )}
      {!g ? (
        <div className="flex justify-center py-20 text-fg-3">
          {failed ? <Button onClick={load}>Try again</Button> : <Throbber size={28} />}
        </div>
      ) : (
        <div className="@container mx-auto max-w-[1280px] space-y-6 px-3.5 pt-4 pb-10 sm:px-6 sm:pt-5">
          {finding ? (
            <Part title="Search results" sub={<span role="status">{found.length}</span>}>
              <div className={GRID}>
                {found.map((x, i) => (x.web ? <WebAppCard key={x.key} a={x.web} first={i === 0} /> : <AppCard key={x.key} a={x.a} first={i === 0} />))}
              </div>
            </Part>
          ) : (
            <>
              {place === 'web' && (
                <Part title="Web apps" sub={String(webApps.length)} action={!web.off && webApps.length > 0 && technical && (
                  <Button size="sm" variant="ghost" icon={<Plus size={14} />} onClick={() => setAddingWeb(true)}>Add a web app</Button>
                )}>
                  <WebPlace web={web} apps={webApps} onAdd={() => setAddingWeb(true)} />
                </Part>
              )}
              {(place === 'pinned' || (whole && pinned.length > 0)) && (
                <Part title="Favorites" sub={String(pinned.length)} action={pinned.length > 1 && <span className="text-[12.5px] text-fg-3">Drag to change the order</span>}>
                  {pinned.length ? (
                    <PinnedRow ids={pinned} className={GRID}>
                      {(id) => <AppCard a={faces[id]} movable />}
                    </PinnedRow>
                  ) : (
                    <Empty icon={<Pin size={20} />} title="Pin an app to add it here">{showAll}</Empty>
                  )}
                </Part>
              )}
              {(place === 'recent' || (whole && (used.length > 0 || runs.length > 0))) && (
                <Part title={used.length || !runs.length ? 'Recent' : 'Latest runs'} sub={String(used.length || runs.length)} action={latest}>
                  {used.length || runs.length ? recentBody : <Empty icon={<History size={20} />} title="Apps you run show up here">{showAll}</Empty>}
                </Part>
              )}
              {start.length > 0 && (
                <Part title="Start with" action={
                  <button type="button" onClick={() => go(GUIDE)} className="min-h-7 text-[13px] font-medium text-accent hover:underline">
                    Learn more
                  </button>
                }>
                  <div className={start.length === 4 ? 'grid gap-2.5 sm:gap-3.5 @xl:grid-cols-2 @4xl:grid-cols-4' : GRID}>
                    {start.map((t) => <AppCard key={t.id} a={t} />)}
                  </div>
                </Part>
              )}
              {(whole || place === 'own' || (cat && countOwn > 0)) && (
                <Part title="Your own apps" sub={countOwn ? String(countOwn) : undefined} action={own.length >= SORT_FROM ? <SortMenu value={sort} onChange={setSort} /> : undefined}>
                  <div className={countOwn ? GRID : undefined}>
                    {ownShown.map((a) => <AppCard key={a.id} a={a} />)}
                    {webInOwn.map((w) => <WebAppCard key={`web:${w.id}`} a={w} />)}
                    {!cat && <NewTile row={!countOwn} to={web.off ? undefined : '/apps/make'} />}
                  </div>
                </Part>
              )}
              {(whole || cat) && readyShown.length > 0 && (
                <Part title="Ready-made apps" sub={String(readyShown.length)}>
                  <div className="space-y-5">
                    {[...byKind].map(([kind, list]) => (
                      <div key={kind}>
                        {whole && <h3 className="mb-2.5 text-[13px] font-medium text-fg-3">{kind}</h3>}
                        <div className={GRID}>
                          {list.map((t) => <AppCard key={t.id} a={t} />)}
                        </div>
                      </div>
                    ))}
                  </div>
                </Part>
              )}
            </>
          )}

          {nothing && !whole && <Empty icon={<Search size={20} />} title="No results">{showAll}</Empty>}
          {nothing && whole && (
            <div className="rounded-2xl border border-dashed border-line-2 px-5 py-2">
              <Empty icon={<LayoutGrid size={20} />} title={own.length + ready.length ? 'No app does that yet' : 'Your apps will be here'}>
                <span className="block">{own.length + ready.length ? 'Describe it, and an agent makes a small app for it: a form, the steps, and a view of the answer.' : 'Describe one, or use More → Save as an app in a session’s menu.'}</span>
                <span className="mt-3 inline-flex">
                  <Button size="sm" variant="secondary" icon={<Sparkles size={14} />} onClick={() => (finding ? startBuilder(`${tr('Make me an app: ')}${find.trim()}`) : go('/?assistant=app-builder'))}>
                    Describe it to an agent
                  </Button>
                </span>
              </Empty>
            </div>
          )}

          {removed.length > 0 && !finding && whole && (
            <Part title="Ready-made apps to install" sub="The ones you uninstalled: install one again to have it back">
              <div className={GRID}>
                {removed.map((t) => (
                  <ReadyMade key={t.id} t={t} onInstall={() => setAdding(t)} />
                ))}
              </div>
            </Part>
          )}

          {(blocks.length > 0 || ownBlocks.length > 0) && !finding && whole && (
            <section className="rounded-2xl border border-line">
              <button type="button" onClick={() => setBlocksOpen((o) => !o)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left" aria-expanded={blocksOpen}>
                <Puzzle size={17} className="shrink-0 text-fg-3" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-medium">Building blocks</span>
                  <span className="block text-[12.5px] text-fg-3">Small apps made to be steps of your own: sum up a page, translate, answer from the web…</span>
                </span>
                <span className="text-[12.5px] text-fg-3">{blocks.length + ownBlocks.length}</span>
                <ChevronRight size={16} className={cx('shrink-0 text-fg-3 transition-transform', blocksOpen && 'rotate-90')} />
              </button>
              {blocksOpen && (
                <div className="grid gap-2 border-t border-line p-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[...ownBlocks.map((a) => ({ key: a.id, path: appPath(a.id), icon: a.icon, color: a.color, name: a.name, description: a.description, own: true })), ...blocks.map((t) => ({ key: t.id, path: appPath(`tpl:${t.id}`), icon: t.icon, color: t.color, name: t.name, description: t.description, own: false }))].map((b) => (
                    <button key={b.key} type="button" onClick={() => go(b.path)} className="flex items-start gap-3 rounded-xl p-2.5 text-left hover:bg-bg-1">
                      <AppIcon icon={b.icon} color={b.color} size={32} />
                      <span className="min-w-0">
                        <span className="block truncate text-[13.5px] font-medium" translate={b.own ? 'no' : undefined}>
                          {b.name}
                        </span>
                        <span className="line-clamp-2 text-[12.5px] leading-snug text-fg-3" translate={b.own ? 'no' : undefined}>
                          {b.description}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>,
  );
}
