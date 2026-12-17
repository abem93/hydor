// Where you are and where you can go on the Files page. The steps of the folder's path (Home › code › shop),
// each one a click away and a place to drop rows on; the last opens a field to go to any folder. And the
// places: the files opened lately, home, folders you pinned, your spaces' folders, the folders sessions worked
// in lately, and the trash. Each folder among them takes rows (and files from the computer) dropped on it.
import { useEffect, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Clock, Folder, FolderOpen, House, Pencil, Pin, Search, Trash2, X } from 'lucide-react';
import { FolderFinder, useRecentFolders } from '../../components/FolderPicker';
import { cx, IconButton, MenuItem, Popover } from '../../components/ui';
import { basename, dirname, inside, isWinPath, joinPath, pathParts, sepOf, tildify } from '../../lib/format';
import { go } from '../../lib/nav';
import { toast, toastError, useApp, useUI } from '../../lib/store';
import { api } from '../../lib/api';
import { resolveAddress } from './folderNavigation';
import { SpaceMark } from '../spaces/parts';
import { useSpaces } from '../spaces/state';
import { dropInto, takesDrop } from './actions';
import { useFolderLead } from './ItemMenu';
import { setPinned, usePinned } from './prefs';

export type Place = 'folder' | 'recent' | 'trash' | 'search';

/** Drag-over and drop for a folder that takes rows and files: `on` while something is over it. */
function useDropOn(dir: string | null, after?: () => void) {
  const [on, setOn] = useState(false);
  if (!dir) return { on: false, props: {} };
  return {
    on,
    props: {
      onDragOver: (e: DragEvent) => takesDrop(e) && !on && setOn(true),
      onDragLeave: (e: DragEvent) => !e.currentTarget.contains(e.relatedTarget as Node) && setOn(false),
      onDrop: (e: DragEvent) => {
        setOn(false);
        void dropInto(e, dir, after);
      },
    },
  };
}

/** One step of the path, a button to go there that takes drops. */
/** `bare`: its icon alone (home's house), its name as its title. `fit`: it gives way (to a file's name beside it) instead of keeping its width. */
export function Step({
  dir,
  label,
  icon,
  onDir,
  after,
  last,
  bare,
  fit,
  appLabel,
}: {
  dir: string;
  label: string;
  icon?: ReactNode;
  onDir: (d: string) => void;
  after?: () => void;
  last?: boolean;
  bare?: boolean;
  fit?: boolean;
  appLabel?: boolean;
}) {
  const drop = useDropOn(last ? null : dir, after);
  return (
    <button
      type="button"
      onClick={() => onDir(dir)}
      title={bare ? label : dir}
      aria-label={bare ? label : undefined}
      {...drop.props}
      className={cx(
        'flex h-7 min-w-0 items-center gap-1.5 rounded-md px-1.5 text-[13px] transition-colors hover:bg-bg-2 max-sm:h-8',
        fit ? 'max-w-[12rem] shrink' : 'max-w-[14rem] shrink-0',
        last ? 'font-medium text-fg' : 'text-fg-3 hover:text-fg',
        drop.on && 'bg-accent/15 text-fg ring-1 ring-accent/50',
      )}
    >
      {icon}
      {!bare && (
        // Application labels may translate; filesystem names retain their original spelling.
        <span translate={appLabel ? undefined : "no"} className="truncate">
          {label}
        </span>
      )}
    </button>
  );
}

/**
 * Home › code › shop, from `base` (a space's folder, by its name) or else from home (or the top folder,
 * for folders outside home). Long paths fold their middle into a step that lists them. The last step
 * opens a field to go to any folder.
 */
export function Crumbs({
  dir,
  onDir,
  base,
  editable,
  after,
  className,
}: {
  dir: string;
  onDir: (d: string) => void;
  base?: { path: string; label: string; icon?: ReactNode };
  editable?: boolean;
  after?: () => void;
  className?: string;
}) {
  const home = useApp((s) => s.boot?.home) ?? '';
  const [find, setFind] = useState(false);
  const [editing, setEditing] = useState(false);
  const [address, setAddress] = useState(dir);
  const input = useRef<HTMLInputElement>(null);
  const edit = () => { setAddress(dir); setEditing(true); };
  const submit = async () => {
    const field = input.current;
    if (!field || !address.trim()) return;
    const p = resolveAddress(address, dir, home);
    try {
      const st = await api<{ exists: boolean; dir?: boolean }>(`/api/fs/stat?path=${encodeURIComponent(p)}`);
      if (field !== input.current || field.value !== address) return;
      if (!st.exists || !st.dir) {
        field.focus();
        return toast('This folder can’t be opened', 'error');
      }
      setEditing(false);
      onDir(p);
    } catch (e) {
      if (field === input.current) toastError(e);
    }
  };
  const [fold, setFold] = useState(false);
  const crumbs = useRef<HTMLElement>(null);
  useEffect(() => {
    if (editable && !editing && crumbs.current) crumbs.current.scrollLeft = crumbs.current.scrollWidth;
  }, [editable, editing, dir]);
  const findRef = useRef<HTMLButtonElement>(null);
  const foldRef = useRef<HTMLButtonElement>(null);
  const lead = useFolderLead((p) => (setFind(false), onDir(p)), dir);
  // The computer: / , or on Windows the folder's drive (C:\).
  const root = isWinPath(dir) ? `${dir.slice(0, 2)}\\` : '/';
  const top =
    base && inside(dir, base.path)
      ? base
      : home && inside(dir, home)
        ? { path: home, label: 'Home folder', icon: <House size={14} /> }
        : { path: root, label: 'Computer', icon: <Folder size={14} /> };
  const rest = dir === top.path ? [] : pathParts(dir).slice(pathParts(top.path).length);
  // Home shows as its house alone, once the path goes on from it.
  const steps = [
    { dir: top.path, label: top.label, icon: top.icon, appLabel: top !== base, bare: top.path === home && rest.length > 0 },
    ...rest.map((n, i) => ({ dir: joinPath(top.path, rest.slice(0, i + 1).join(sepOf(dir))), label: n, icon: undefined as ReactNode, appLabel: false, bare: false })),
  ];
  // Five or more: the first, a fold with those between, and the last two.
  const folded = steps.length > 4 ? steps.slice(1, -2) : [];
  const shown = folded.length ? [steps[0], null, ...steps.slice(-2)] : steps;
  if (editing) return (
    <form className="flex min-w-0 flex-1 items-center gap-1" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
      <input ref={input} autoFocus onFocus={(e) => e.target.select()} aria-label="Folder path" value={address}
        onChange={(e) => setAddress(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setEditing(false)}
        spellCheck={false} autoCapitalize="none" autoComplete="off"
        className="h-[30px] min-w-0 flex-1 rounded-lg border border-line-2 bg-bg px-2 text-[13px] outline-none focus:border-accent focus:ring-2 focus:ring-accent/15" />
      <IconButton type="submit" label="Go to path" size="sm" disabled={!address.trim()}><ArrowRight size={15} /></IconButton>
      <IconButton type="button" label="Cancel" size="sm" onClick={() => setEditing(false)}><X size={14} /></IconButton>
    </form>
  );
  const sep = <ChevronRight size={13} className="shrink-0 text-fg-3/60" />;
  return (
    <nav ref={crumbs} aria-label="Where this folder is" className={cx('flex min-w-0 items-center gap-0.5', className)}>
      {shown.map((s, i) => {
        const last = i === shown.length - 1;
        return (
          <span key={s ? s.dir : '…'} className={cx('flex items-center gap-0.5', last && !editable ? 'min-w-0' : 'shrink-0')}>
            {i > 0 && sep}
            {!s ? (
              <button
                ref={foldRef}
                type="button"
                onClick={() => setFold((o) => !o)}
                aria-label="The folders between"
                className="flex h-7 shrink-0 items-center rounded-md px-1.5 text-[13px] text-fg-3 hover:bg-bg-2 hover:text-fg"
              >
                …
              </button>
            ) : last && base ? (
              // In a space's own files, the steps stay inside the space.
              <Step dir={s.dir} label={s.label} appLabel={s.appLabel} icon={s.icon} onDir={() => {}} last />
            ) : last ? (
              <span className="flex min-w-0 items-center">
                <Step dir={s.dir} label={s.label} appLabel={s.appLabel} icon={s.icon} onDir={() => editable ? edit() : setFind(true)} last />
                {editable && <IconButton data-edit-path label="Edit path" size="sm" onClick={edit}><Pencil size={13} /></IconButton>}
                <button
                  ref={findRef}
                  type="button"
                  onClick={() => setFind((o) => !o)}
                  aria-label="Go to another folder"
                  title="Go to another folder"
                  className="flex h-7 w-5 shrink-0 items-center justify-center rounded-md text-fg-3 hover:bg-bg-2 hover:text-fg"
                >
                  <ChevronDown size={13} />
                </button>
              </span>
            ) : (
              <Step dir={s.dir} label={s.label} appLabel={s.appLabel} icon={s.icon} onDir={onDir} after={after} bare={s.bare} />
            )}
          </span>
        );
      })}
      <Popover anchor={foldRef} open={fold} onClose={() => setFold(false)} width={260} title="The folders between">
        {folded.map((s) => (
          <MenuItem key={s.dir} icon={<Folder size={14} />} onClick={() => (setFold(false), onDir(s.dir))}>
            <span translate="no">{s.label}</span>
          </MenuItem>
        ))}
      </Popover>
      <Popover anchor={findRef} open={find} onClose={() => setFind(false)} width={340} title="Go to a folder">
        <FolderFinder value={dir} onPick={(p) => (setFind(false), onDir(p))} lead={lead} autoFocus anchor={findRef} />
      </Popover>
    </nav>
  );
}

interface PlaceTree {
  dir: string | null;
  onDir: (dir: string) => void;
  onNewTab: (dir: string) => void;
  depth: number;
}

function PlaceRow({
  docked,
  icon,
  label,
  title,
  active,
  onClick,
  drop,
  after,
  onUnpin,
  tree,
  appLabel,
}: {
  docked: boolean;
  icon: ReactNode;
  label: string;
  title?: string;
  active?: boolean;
  onClick: () => void;
  drop?: string;
  after?: () => void;
  onUnpin?: () => void;
  tree?: PlaceTree;
  appLabel?: boolean;
}) {
  const d = useDropOn(drop ?? null, after);
  const [expanded, setExpanded] = useState(false);
  const [children, setChildren] = useState<string[] | null>(null);
  const [limit, setLimit] = useState(100);
  const hidden = useUI((s) => s.showHidden);
  useEffect(() => {
    if (!expanded || !drop) return;
    setLimit(100);
    const ctrl = new AbortController();
    setChildren(null);
    api<{ entries: { path: string }[] }>(`/api/fs/list?path=${encodeURIComponent(drop)}&dirs=1${hidden ? '&hidden=1' : ''}`, { signal: ctrl.signal }).then(
      (r) => { if (!ctrl.signal.aborted) setChildren(r.entries.map((entry) => entry.path)); },
      (e) => { if (!ctrl.signal.aborted) { setExpanded(false); toastError(e); } },
    );
    return () => ctrl.abort();
  }, [expanded, drop, hidden]);
  return (
    <>
      <div
        data-nav-row={docked || undefined}
        data-nav-active={(docked && active) || undefined}
        className={cx(
          'group flex items-center transition-colors',
          !docked && ['rounded-lg', active ? 'bg-bg-3 text-fg' : 'text-fg-2 hover:bg-bg-2 hover:text-fg'],
          d.on && 'bg-accent/15 ring-1 ring-accent/50',
        )}
        {...d.props}
      >
        {tree && drop && tree.depth < 8 ? (
          <button type="button" aria-label={expanded ? `Collapse ${label}` : `Expand ${label}`} aria-expanded={expanded}
            className={cx('flex size-6 shrink-0 items-center justify-center rounded-md text-fg-3 hover:bg-bg-3 hover:text-fg', docked && '-mx-1')}
            onClick={() => setExpanded(!expanded)}>
            <ChevronRight size={12} className={cx('motion-safe:transition-transform', expanded && 'rotate-90')} />
          </button>
        ) : tree && (!docked || drop) && <span className={docked ? 'w-4 shrink-0' : 'w-6 shrink-0'} />}
        <button
          type="button"
          onClick={(e) => tree && drop && (e.metaKey || e.ctrlKey) ? tree.onNewTab(drop) : onClick()}
          onAuxClick={(e) => e.button === 1 && drop && tree?.onNewTab(drop)}
          title={title}
          aria-current={active ? 'page' : undefined}
          className={cx(
            'flex min-w-0 flex-1 items-center gap-2.5 text-left',
            docked
              ? '-my-1.5 min-h-9 first:-ml-2.5 first:pl-2.5 last:-mr-2.5 last:pr-2.5'
              : ['h-8 max-md:h-11 max-md:text-[15px]', tree ? 'pr-1 text-[13px] font-[465]' : 'px-2.5 text-[13.5px]'],
          )}
        >
          <span data-nav-icon={docked || undefined} className={cx('flex items-center justify-center', !docked && 'w-4 shrink-0', onUnpin ? 'text-warn' : tree ? drop ? 'text-busy' : 'text-accent' : 'text-fg-3')}>{icon}</span>
          {/* App labels are translatable; user-provided folder names stay untouched. */}
          <span translate={appLabel ? undefined : "no"} className="min-w-0 truncate">
            {label}
          </span>
        </button>
        {onUnpin && (
          <button
            type="button"
            onClick={onUnpin}
            aria-label={`Unpin ${label}`}
            title="Unpin from Places"
            className={cx('flex size-6 shrink-0 items-center justify-center rounded-md text-fg-3 opacity-0 group-hover:opacity-100 hover:bg-bg-3 hover:text-fg focus-visible:opacity-100 max-md:hidden', docked ? '-mx-1' : 'mr-1')}
          >
            <X size={13} />
          </button>
        )}
      </div>
      {tree && expanded && (
        <div className={cx('ml-3 border-l border-line pl-px @max-[240px]/places:ml-1', docked && 'space-y-0.5')}>
          {children?.length ? children.slice(0, limit).map((p) => (
            <PlaceRow key={p} docked={docked} icon={<Folder size={15} />} label={basename(p)} title={p} active={tree.dir === p}
              tree={{ ...tree, depth: tree.depth + 1 }} drop={p} onClick={() => tree.onDir(p)} after={after} />
          )) : <div className="px-3 py-1 text-[12px] text-fg-3">{children ? 'Empty' : 'Loading…'}</div>}
          {children && children.length > limit && <button className="h-8 px-3 text-[12px] text-accent hover:underline" onClick={() => setLimit(limit + 100)}>Show more</button>}
        </div>
      )}
    </>
  );
}

const Label = ({ children, docked }: { children: ReactNode; docked: boolean }) => (
  <div data-nav-group={docked || undefined} className={cx('px-2.5', docked ? 'pt-3.5 pb-0.5 first:pt-0' : 'pt-3 pb-1 text-[11.5px] font-medium text-fg-3')}>
    {children}
  </div>
);

/**
 * The places, as a column beside the folder (or a sheet on a phone). `place` and `dir` say which is open.
 * `onFind`: Go to a folder, found by name or typed as a path (from the row, its anchor).
 */
export function Places({
  docked,
  place,
  dir,
  onDir,
  onPlace,
  onNewTab,
  onFind,
  after,
}: {
  docked: boolean;
  place: Place;
  dir: string;
  onDir: (d: string) => void;
  onPlace: (p: 'recent' | 'trash') => void;
  onFind?: (el: HTMLElement) => void;
  onNewTab?: (dir: string) => void;
  after?: () => void;
}) {
  const findRef = useRef<HTMLDivElement>(null);
  const boot = useApp((s) => s.boot);
  const home = boot?.home ?? '';
  const spaces = useSpaces();
  const pins = usePinned() ?? [];
  const recent = useRecentFolders(true) ?? [];
  const here = (p: string) => place === 'folder' && dir === p;
  const listed = new Set([home, ...pins, ...(spaces ?? []).map((s) => s.folder)]);
  const others = boot?.defaultCwd && !listed.has(boot.defaultCwd) ? [boot.defaultCwd] : [];
  for (const p of others) listed.add(p);
  const tree = onNewTab ? { onNewTab, onDir, dir: place === 'folder' ? dir : null, depth: 0 } : undefined;
  const lately = recent.filter((p) => !listed.has(p)).slice(0, 4);
  return (
    <div data-nav-list={docked || undefined} className={cx(!docked && 'px-2 pb-2', tree ? 'flex min-h-0 flex-1 flex-col' : 'pt-2')}>
      <div className={cx(tree && 'min-h-0 flex-1 overflow-y-auto', docked && 'space-y-0.5')}>
        {tree && <Label docked={docked}>Places</Label>}
        {onFind && (
          <div ref={findRef}>
            <PlaceRow docked={docked} icon={<Search size={15} />} label="Go to a folder" appLabel onClick={() => findRef.current && onFind(findRef.current)} />
          </div>
        )}
        <PlaceRow docked={docked} tree={tree} icon={<Clock size={15} />} label="Recent files" appLabel active={place === 'recent'} onClick={() => onPlace('recent')} />
        <PlaceRow docked={docked} tree={tree} icon={<House size={15} />} label="Home folder" appLabel title={home} active={here(home)} onClick={() => onDir(home)} drop={home} after={after} />
        {others.map((p) => (
          <PlaceRow docked={docked} tree={tree} key={p} icon={<FolderOpen size={15} />} label={basename(p)} title={tildify(p, home)} active={here(p)} onClick={() => onDir(p)} drop={p} after={after} />
        ))}
        {pins.length > 0 && (
          <>
            <Label docked={docked}>Pinned</Label>
            {pins.map((p) => (
              <PlaceRow
                key={p}
                docked={docked}
                tree={tree}
                icon={<Pin size={14} />}
                label={basename(p) || p}
                title={tildify(p, home)}
                active={here(p)}
                onClick={() => onDir(p)}
                drop={p}
                after={after}
                onUnpin={() => void setPinned(p, false)}
              />
            ))}
          </>
        )}
        {!!spaces?.length && (
          <>
            <Label docked={docked}>
              {tree ? <button type="button" className="flex h-6 items-center gap-1 hover:text-fg" title="All projects" onClick={() => go('/projects')}>
                Projects <ArrowUpRight size={12} />
              </button> : 'Projects'}
            </Label>
            {spaces.slice(0, 8).map((s) => (
              <PlaceRow
                key={s.id}
                docked={docked}
                tree={tree}
                icon={<SpaceMark s={s} size={15} />}
                label={s.name}
                title={tildify(s.folder, home)}
                active={here(s.folder)}
                onClick={() => onDir(s.folder)}
                drop={s.folder}
                after={after}
              />
            ))}
            {spaces.length > 8 && <PlaceRow docked={docked} icon={<span className="text-[13px]">…</span>} label="All projects" appLabel onClick={() => go('/projects')} />}
          </>
        )}
        {lately.length > 0 && (
          <>
            <Label docked={docked}>Sessions worked in</Label>
            {lately.map((p) => (
              <PlaceRow docked={docked} tree={tree} key={p} icon={<Folder size={14} />} label={basename(p) || p} title={tildify(p, home)} active={here(p)} onClick={() => onDir(p)} drop={p} after={after} />
            ))}
          </>
        )}
      </div>
      <div className={tree ? 'mt-1' : 'mt-3 border-t border-line pt-2'}>
        <PlaceRow docked={docked} icon={<Trash2 size={15} />} label="Trash" appLabel active={place === 'trash'} onClick={() => onPlace('trash')} />
      </div>
    </div>
  );
}

/** The folder above, unless this is the top one. */
export const upOf = (dir: string) => (dirname(dir) === dir ? null : dirname(dir));
