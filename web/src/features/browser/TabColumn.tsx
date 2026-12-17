// The column left of the page on a computer: the sites you pinned (the items of the bookmarks bar), the agents' browsers
// at work, and your tabs, one row each. Ctrl+B folds it away. An agent's row shows its browser in the page's place
// (the page column and the right column take it over); a click on one of your tabs leaves it again.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Bookmark, Bot, Check, ChevronDown, ChevronRight, Clock, Columns2, Copy, CopyPlus, Ellipsis, Folder, FolderMinus, Folders, Link, Moon, Palette, Pencil, Plus, RotateCcw, RotateCw, Sparkles, Sun, Ungroup, VenetianMask, X, XCircle } from 'lucide-react';
import { GROUP_COLORS, inTabOrder, type BrowserGroup, type BrowserView, type GroupColor, type LaterItem } from '@shared/browser';
import { Throbber } from '../../components/ui';
import { ContextMenu, isMenuKey, type ContextMenuAt, type MenuEntry } from '../pages/common/menus';
import { toast, useSessions } from '../../lib/store';
import { AgentIcon } from '../../components/AgentIcon';
import { MOD } from '../../lib/format';
import { tr } from '../../i18n/runtime';
import { FadeText } from '../../components/FadeText';
import { cx } from '../../components/ui';
import { PinnedTiles } from './BookmarkBar';
import { statusOf, titleOf } from './AgentTabs';
import { closePrivateTabs, closeTab, closeTabs, duplicateTab, editGroup, groupTabs, groupWithAi, isWebPage, laterShown, loadLater, markLater, moveToGroup, newTab, newTabIn, reloadTab, removeGroup, removeLater, sleepTab, switchTab, tabName, wakeTab, useAgentBrowsers, useBookmarks, useGrouping, useLater, type AgentBrowser } from './browsing';
import { toggleBookmark } from './BookmarkBar';
import { Favicon, SiteIcon, Speaker } from './TabStrip';
import { closeSplit, openAgentSplit, setSplit, sideOf, splitRoom, useSplit } from './split';
import { DRAG_TAB, openSplitWith } from './SplitView';
import { askAboutPicked, clearPick, noPick, pickAll, pickClick, pickPrune, useTabPick } from './tabPick';
import { useRowPhases } from '../../lib/flip';
import { ColumnScroll } from '../layout/ColumnScroll';
import { ColumnResizer, useNavWidth } from '../layout/SideColumn';

/** A link in Markdown: [title](url), with the brackets of the title escaped and the parts of the address that would end the link written as %-codes. */
function markdownLink(title: string, url: string): string {
  const text = title.replace(/[[\]]/g, (c) => `\\${c}`);
  const href = url.replace(/[()\s]/g, (c) => (c === '(' ? '%28' : c === ')' ? '%29' : '%20'));
  return `[${text}](${href})`;
}

/** A section's label with a chevron that folds it, and buttons at its end (`actions`: they show when you point at the label). */
function Label({ children, open, onToggle, hint, actions, icon, tone }: { children: string; open: boolean; onToggle: () => void; hint?: string; actions?: ReactNode; icon?: ReactNode; tone?: string }) {
  return (
    <div className="group flex h-7 items-center pr-1.5">
      <button data-nav-group={!tone || undefined} onClick={onToggle} aria-expanded={open} className={cx('flex h-7 min-w-0 flex-1 items-center gap-2 pl-5 text-left text-[12px] font-medium', tone ?? 'text-fg-2 hover:text-fg')}>
        {icon}
        <span className="truncate">{children}</span>
        {hint && <span data-nav-count>{hint}</span>}
        <span className="flex-1" />
      </button>
      {actions}
      <button onClick={onToggle} tabIndex={-1} aria-hidden className="flex h-7 w-6 items-center justify-center text-fg-3 hover:text-fg-2">
        {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
      </button>
    </div>
  );
}

/** One agent's browser: its icon with a dot (working, or waiting for you), its session's title and what it is doing. */
function AgentRow({ b, selected, onOpen, onMenu }: { b: AgentBrowser; selected: boolean; onOpen: () => void; onMenu: (at: ContextMenuAt) => void }) {
  const s = useSessions((x) => x.byKey[b.key]);
  const st = statusOf(b);
  const waits = !!st.warn;
  const busy = !!b.busy;
  return (
    <button
      onClick={onOpen}
      onContextMenu={(e) => (e.preventDefault(), onMenu({ x: e.clientX, y: e.clientY }))}
      onKeyDown={(e) => {
        if (isMenuKey(e)) {
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          onMenu({ x: r.left + 24, y: r.bottom, keyed: true });
        }
      }}
      title={titleOf(b, s?.title)}
      aria-pressed={selected}
      className={cx('group relative flex h-12 w-full items-center gap-2.5 rounded-lg px-2 text-left transition-colors', selected ? 'bg-bg-2' : 'hover:bg-bg-2/60')}>
      {selected && <span className={cx('absolute top-2 bottom-2 left-0 w-0.5 rounded-full', waits ? 'bg-warn' : 'bg-accent')} />}
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
        {s ? <AgentIcon agent={s.agent} name={s.acpName} size={17} spinning={busy && !waits} /> : <Bot size={17} />}
      </span>
      <span className="min-w-0 flex-1">
        <FadeText text={titleOf(b, s?.title)} className="text-[13px] leading-snug font-medium" />
        <span translate={!waits && typeof b.busy === 'string' ? 'no' : undefined} className={cx('block truncate text-[12px] leading-snug', waits ? 'text-warn' : 'text-fg-3')}>{st.text}</span>
      </span>
      {(waits || busy) && <span className={cx('size-2 shrink-0 rounded-full', waits ? 'bg-warn' : 'bg-busy')} />}
    </button>
  );
}

/** The colours of a group: its mark, and the line down its tabs (written out so the stylesheet has them). */
const TONE: Record<GroupColor, { dot: string; icon: string; line: string; label: string }> = {
  grey: { dot: 'bg-fg-3', icon: 'text-fg-3', line: 'border-fg-3', label: 'Grey' },
  blue: { dot: 'bg-info', icon: 'text-info', line: 'border-info', label: 'Blue' },
  green: { dot: 'bg-ok', icon: 'text-ok', line: 'border-ok', label: 'Green' },
  amber: { dot: 'bg-warn', icon: 'text-warn', line: 'border-warn', label: 'Amber' },
  orange: { dot: 'bg-claude', icon: 'text-claude', line: 'border-claude', label: 'Orange' },
  red: { dot: 'bg-err', icon: 'text-err', line: 'border-err', label: 'Red' },
  purple: { dot: 'bg-codex', icon: 'text-codex', line: 'border-codex', label: 'Purple' },
};

type Tab = BrowserView['tabs'][number];

/** What a menu is open on: one of your tabs, or a group's header. */
type MenuFor = { at: ContextMenuAt; tab: string } | { at: ContextMenuAt; group: string } | { at: ContextMenuAt; agent: string };

/** What a tab or a group's header being dragged carries: the tab's id. */
const DRAG = DRAG_TAB;

/** One of your tabs; `ghost`: it was just closed, and closes up while it goes (it can be neither used nor reached). */
function TabRow({ t, on, watching, onLeave, onMenu, onPick, ghost }: { t: Tab; on: boolean; watching: string | null; onLeave: () => void; onMenu: (at: ContextMenuAt) => void; onPick: (id: string, mode: 'one' | 'range') => void; ghost?: boolean }) {
  // One of the two tabs in split view: a two-pane mark (a glyph, not only a colour).
  const paned = useSplit((s) => sideOf(s.split, t.id) !== null);
  // Picked to ask one question about several tabs (Ctrl/⌘-click, Shift-click for a range): a check mark and a ring.
  const picked = useTabPick((s) => s.ids.includes(t.id));
  return (
    <div
      role="tab"
      data-nav-row={!t.private || undefined}
      data-nav-active={on || undefined}
      aria-selected={on}
      aria-hidden={ghost || undefined}
      tabIndex={ghost ? -1 : 0}
      title={t.asleep ? tr('Asleep: ') + (t.title || t.url) : t.title || t.url}
      draggable={!ghost && !t.private}
      onDragStart={(e) => (e.dataTransfer.setData(DRAG, t.id), (e.dataTransfer.effectAllowed = 'move'), useSplit.setState({ dragging: true }))}
      onDragEnd={() => useSplit.setState({ dragging: false })}
      onClick={(e) => {
        // With Ctrl/⌘ or Shift the row is picked, not opened (a private tab ignores it: agents never get its pages).
        if (e.metaKey || e.ctrlKey || e.shiftKey) return onPick(t.id, e.shiftKey ? 'range' : 'one');
        if (useTabPick.getState().ids.length) clearPick();
        watching && onLeave();
        !t.active && void switchTab(t.id);
      }}
      onKeyDown={(e) => {
        if (e.currentTarget !== e.target) return;
        if (e.key === 'Enter' || e.key === ' ') (e.preventDefault(), watching && onLeave(), void switchTab(t.id));
        else if (isMenuKey(e)) {
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          onMenu({ x: r.left + 24, y: r.bottom, keyed: true });
        }
      }}
      onContextMenu={(e) => (e.preventDefault(), onMenu({ x: e.clientX, y: e.clientY }))}
      // A middle click closes it, as in other browsers.
      onMouseDown={(e) => e.button === 1 && e.preventDefault()}
      onAuxClick={(e) => e.button === 1 && (e.preventDefault(), void closeTab(t.id))}
      className={cx(
        'group press flex h-9 cursor-default items-center transition-colors select-none',
        ghost && 'pointer-events-none',
        picked && 'ring-1 ring-accent/50 ring-inset',
        t.private && 'gap-2.5 rounded-lg px-2.5 text-[13.5px]',
        t.private && (on ? 'bg-codex/12 font-medium text-fg' : 'bg-codex/5 text-fg-2 hover:bg-codex/10 hover:text-fg'),
      )}
    >
      <span className={cx('flex shrink-0', t.asleep && 'opacity-50')}>
        <Favicon tab={t} size={16} />
      </span>
      <FadeText text={tabName(t)} className={cx('flex-1', t.asleep && 'opacity-60')} />
      {/* Dimmed, and marked with a moon as well (not by colour alone). */}
      {t.asleep && <Moon size={12} aria-label="Asleep" className="shrink-0 text-fg-3" />}
      {paned && <Columns2 size={13} aria-label="In split view" className="shrink-0 text-accent" />}
      {picked && <Check size={13} aria-label="Picked for a question" className="shrink-0 text-accent" />}
      <Speaker tab={t} />
      <button
        aria-label="More about this tab"
        title="More about this tab"
        tabIndex={ghost ? -1 : undefined}
        onClick={(e) => {
          e.stopPropagation();
          const r = e.currentTarget.getBoundingClientRect();
          onMenu({ x: r.left, y: r.bottom + 2 });
        }}
        className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-3 group-hover:flex group-focus-within:flex hover:bg-bg-3 hover:text-fg"
      >
        <Ellipsis size={14} />
      </button>
      <button
        aria-label="Close tab"
        title="Close tab"
        tabIndex={ghost ? -1 : undefined}
        onClick={(e) => (e.stopPropagation(), void closeTab(t.id))}
        className={cx('flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-3 hover:bg-bg-3 hover:text-fg', !on && 'opacity-50 group-hover:opacity-100 group-focus-within:opacity-100')}
      >
        <X size={14} />
      </button>
    </div>
  );
}

/** A group's header: its colour, name and how many tabs it has; a click folds it, a double click renames it, and it has a menu of its own. */
function GroupHeader({ g, count, over, renaming, onRename, onNew, onMenu }: { g: BrowserGroup; count: number; over: boolean; renaming: boolean; onRename: (done: boolean) => void; onNew: () => void; onMenu: (at: ContextMenuAt) => void }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (renaming) input.current?.select();
  }, [renaming]);
  const toggle = () => void editGroup(g.id, { folded: !g.folded });
  return (
    <div
      onKeyDown={(e) => {
        if (renaming) return;
        if (e.key === 'F2') (e.preventDefault(), onRename(false));
        else if (isMenuKey(e)) {
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          onMenu({ x: r.left + 24, y: r.bottom, keyed: true });
        }
      }}
      onContextMenu={(e) => (e.preventDefault(), onMenu({ x: e.clientX, y: e.clientY }))}
      className={cx('group mt-1 flex h-8 cursor-default items-center gap-1.5 rounded-lg pr-1 pl-1.5 text-[13px] transition-colors select-none', over ? 'bg-accent-soft' : 'hover:bg-bg-2/60')}
    >
      {renaming ? (
        <input
          ref={input}
          autoFocus
          defaultValue={g.name}
          maxLength={40}
          aria-label="Group name"
          placeholder="Name the group"
          onClick={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === 'Enter') (e.currentTarget.blur(), onRename(true));
            else if (e.key === 'Escape') onRename(true);
          }}
          onBlur={(e) => {
            const v = e.currentTarget.value.trim();
            if (v !== g.name) void editGroup(g.id, { name: v });
            onRename(true);
          }}
          className="h-6 min-w-0 flex-1 rounded-md border border-line bg-bg px-1.5 text-[13px] text-fg outline-none focus:border-accent"
        />
      ) : (
        <button
          aria-expanded={!g.folded}
          onClick={toggle}
          onDoubleClick={() => onRename(false)}
          className="flex h-full min-w-0 flex-1 items-center gap-1.5 rounded-lg text-left"
        >
          <ChevronRight size={13} className={cx('shrink-0 text-fg-3 transition-transform', !g.folded && 'rotate-90')} />
          <Folder size={15} className={cx('shrink-0 fill-current/15', TONE[g.color].icon)} aria-hidden />
          <span translate={g.name ? 'no' : undefined} title={g.name} className={cx('min-w-0 flex-1 truncate font-medium', !g.name && 'text-fg-3')}>
            {g.name || 'Unnamed group'}
          </span>
          <span data-nav-count className="shrink-0">{count}</span>
        </button>
      )}
      {!renaming && (
        <button
          aria-label="New tab in group"
          title="New tab in group"
          onClick={onNew}
          className="grid size-6 shrink-0 place-items-center rounded-md text-fg-2 hover:bg-bg-3 hover:text-fg"
        >
          <Plus size={15} />
        </button>
      )}
      {!renaming && (
        <button
          aria-label="More about this group"
          title="More about this group"
          onClick={(e) => {
            e.stopPropagation();
            const r = e.currentTarget.getBoundingClientRect();
            onMenu({ x: r.left, y: r.bottom + 2 });
          }}
          className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-3 group-hover:flex group-focus-within:flex hover:bg-bg-3 hover:text-fg"
        >
          <Ellipsis size={14} />
        </button>
      )}
    </div>
  );
}

const dot = (c: GroupColor) => <span className={cx('h-2.5 w-2.5 rounded-full', TONE[c].dot)} />;
const groupLabel = (g: BrowserGroup) => g.name || 'Unnamed group';

/** One page set aside to read later: a click opens it in a new tab; on hover, Mark as read (or as unread) and Remove. */
function LaterRow({ n, onOpen }: { n: LaterItem; onOpen: () => void }) {
  const read = n.readAt !== undefined;
  const act = 'flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-3 opacity-0 group-hover:opacity-100 hover:bg-bg-3 hover:text-fg focus-visible:opacity-100';
  return (
    <div
      role="button"
      tabIndex={0}
      title={n.title || n.url}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget && (e.preventDefault(), onOpen())}
      className={cx('group press flex h-[34px] cursor-default items-center gap-2.5 rounded-lg pr-1 pl-2.5 text-[13px] transition-colors select-none hover:bg-bg-2/60 hover:text-fg', read ? 'text-fg-3' : 'text-fg-2')}
    >
      <span className={cx('flex shrink-0', read && 'opacity-60')}>
        <SiteIcon url={n.url} size={16} />
      </span>
      <FadeText text={n.title || n.url} className="flex-1" />
      <button aria-label={read ? 'Mark as unread' : 'Mark as read'} title={read ? 'Mark as unread' : 'Mark as read'} onClick={(e) => (e.stopPropagation(), void markLater(n.id, !read))} className={act}>
        {read ? <RotateCcw size={12} /> : <Check size={13} />}
      </button>
      <button aria-label="Remove" title="Remove" onClick={(e) => (e.stopPropagation(), void removeLater(n.id))} className={act}>
        <X size={13} />
      </button>
    </div>
  );
}

/** Your Read later list, a quiet section: folded while nothing waits (open it to see what you have read, with Show read). */
function ReadLater({ onOpen }: { onOpen: (url: string) => void }) {
  const { items, loaded, showRead } = useLater();
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => void loadLater(), []);
  const waiting = items.filter((n) => n.readAt === undefined).length;
  const read = items.length - waiting;
  const shown = laterShown(items, showRead);
  // Folded by itself while nothing waits, unless you opened it.
  const isOpen = open ?? waiting > 0;
  if (!loaded) return null;
  return (
    <div className="mt-3 border-t border-line pt-2">
      <Label icon={<Clock size={14} />} open={isOpen} onToggle={() => setOpen(!isOpen)} hint={waiting ? String(waiting) : undefined}>
        Read later
      </Label>
      {isOpen && (
        <div className="px-1.5">
          {shown.map((n) => (
            <LaterRow key={n.id} n={n} onOpen={() => onOpen(n.url)} />
          ))}
          {!shown.length && <div className="px-2.5 py-1.5 text-[12.5px] text-fg-3">Nothing waiting to be read.</div>}
          {read > 0 && (
            <button onClick={() => useLater.setState({ showRead: !showRead })} className="flex h-7 w-full items-center rounded-lg pl-2.5 text-left text-[12px] text-fg-3 transition-colors hover:bg-bg-2/60 hover:text-fg-2">
              {showRead ? 'Hide read' : 'Show read'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function TabColumn({ view, watching, onWatch, onLeave }: { view: BrowserView; watching: string | null; onWatch: (key: string) => void; onLeave: () => void }) {
  // As wide as every other column, and resized the same way.
  const { width } = useNavWidth();
  const browsers = useAgentBrowsers((s) => s.browsers);
  const marks = useBookmarks((s) => s.nodes);
  const grouping = useGrouping((s) => s.busy);
  const [agentsOpen, setAgentsOpen] = useState(true);
  const [tabsOpen, setTabsOpen] = useState(true);
  const [menu, setMenu] = useState<MenuFor | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [overLoose, setOverLoose] = useState(false);
  const [overGroup, setOverGroup] = useState<string | null>(null);
  const [privateOpen, setPrivateOpen] = useState(true);
  const groups = view.groups ?? [];
  const split = useSplit((s) => s.split);
  const splitSpace = useSplit((s) => s.room);
  // The private tabs come first, in a section of their own (they are in no group); then each group with its tabs, then the tabs in no group: the order they are shown in.
  const privateTabs = view.tabs.filter((t) => t.private);
  const ordered = [...privateTabs, ...inTabOrder(view.tabs.filter((t) => !t.private), groups).flatMap((x) => x.tabs)];
  // A new tab opens its row and a closed one closes up, the rest following.
  const allRows = useRowPhases(ordered);
  const privateRows = allRows.filter((r) => r.row.private);
  const rows = allRows.filter((r) => !r.row.private);
  const groupOf = (id: string | undefined) => groups.find((g) => g.id === id);
  // Asking about several tabs: the ones picked, in the order of the column; Esc lets go of them, and tabs that close leave the pick.
  const picked = useTabPick((s) => s.ids);
  const pick = (id: string, mode: 'one' | 'range') => pickClick(id, ordered, mode, view.tabs.find((x) => x.active)?.id);
  useEffect(() => {
    const s = useTabPick.getState();
    const p = pickPrune(s, ordered);
    if (p === s) return;
    useTabPick.setState(p.ids.length || s.asking ? { ids: p.ids, anchor: p.anchor, full: p.full } : { ...noPick, open: false });
  }, [view.tabs]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = useTabPick.getState();
      // Esc lets go of the picked tabs (and of the question being written about them); a conversation already asked stays.
      if (e.key !== 'Escape' || !s.ids.length) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      clearPick();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // The rows in the order shown, as runs: a header and its tabs, or tabs in no group.
  const runs: { group: BrowserGroup | null; rows: typeof rows }[] = [];
  for (const r of rows) {
    const g = groupOf(r.row.group) ?? null;
    const last = runs[runs.length - 1];
    if (last && last.group?.id === g?.id) last.rows.push(r);
    else runs.push({ group: g, rows: [r] });
  }

  // Split view needs room (two pages of at least 360 px); the menu says so when there is none.
  const room = splitRoom(splitSpace, window.innerWidth);
  const mineNow = view.tabs.find((x) => x.active);
  const menuItems = (): MenuEntry[] => {
    if (!menu) return [];
    if ('agent' in menu) {
      const key = menu.agent;
      return [
        { label: 'Watch', icon: <Sparkles size={14} />, run: () => onWatch(key) },
        {
          label: room.ok ? 'Watch beside this page' : 'Watch beside this page (needs more room)',
          icon: <Columns2 size={14} />,
          disabled: !room.ok || !mineNow,
          // Your page on the left, the agent's tab at the right with its conversation in the column beside.
          run: () => {
            if (!mineNow) return;
            watching && onLeave();
            setSplit(openAgentSplit(mineNow.id, key));
          },
        },
      ];
    }
    if ('group' in menu) {
      const g = groupOf(menu.group);
      if (!g) return [];
      return [
        { label: 'Rename', icon: <Pencil size={14} />, run: () => setRenaming(g.id) },
        {
          label: 'Colour',
          icon: <Palette size={14} />,
          items: GROUP_COLORS.map((c) => ({ label: TONE[c].label, icon: dot(c), checked: g.color === c, run: () => void editGroup(g.id, { color: c }) })),
        },
        { label: 'New tab in group', icon: <Plus size={14} />, run: () => (watching && onLeave(), void newTabIn(g.id)) },
        // One question about the group's pages (the first eight that are not private).
        {
          label: 'Ask about this group',
          icon: <Sparkles size={14} />,
          disabled: !pickAll(ordered.filter((x) => x.group === g.id).map((x) => x.id), ordered).ids.length,
          run: () => askAboutPicked(pickAll(ordered.filter((x) => x.group === g.id).map((x) => x.id), ordered)),
        },
        '-',
        { label: 'Ungroup', icon: <Ungroup size={14} />, run: () => void removeGroup(g.id) },
        { label: 'Close group', icon: <XCircle size={14} />, danger: true, run: () => void removeGroup(g.id, true) },
      ];
    }
    const t = view.tabs.find((x) => x.id === menu.tab);
    if (!t) return [];
    const at = ordered.findIndex((x) => x.id === t.id);
    const below = ordered.slice(at + 1).map((x) => x.id);
    const others = ordered.filter((x) => x.id !== t.id).map((x) => x.id);
    const marked = marks.filter((n) => n.url === t.url);
    const mine = groupOf(t.group);
    return [
      { label: 'Close tab', icon: <X size={14} />, run: () => void closeTab(t.id) },
      { label: 'Close other tabs', icon: <XCircle size={14} />, disabled: !others.length, run: () => void closeTabs(others) },
      { label: 'Close tabs below', icon: <XCircle size={14} />, disabled: !below.length, run: () => void closeTabs(below) },
      '-',
      { label: 'Duplicate', icon: <CopyPlus size={14} />, run: () => void duplicateTab(t.id) },
      { label: 'Reload', icon: <RotateCw size={14} />, run: () => void reloadTab(t.id) },
      // Asleep: its page is closed to save memory. The server says why a tab can't sleep (it is in front, it plays sound…).
      t.asleep
        ? { label: 'Wake up', icon: <Sun size={14} />, run: () => void wakeTab(t.id) }
        : { label: 'Put to sleep', icon: <Moon size={14} />, disabled: t.private || t.active || !!sideOf(split, t.id) || !/^https?:/i.test(t.url), run: () => void sleepTab(t.id) },
      { label: 'Copy address', icon: <Copy size={14} />, disabled: !t.url || t.url === 'about:blank', run: () => void navigator.clipboard?.writeText(t.url).then(() => toast('Copied the address', 'ok'), () => {}) },
      { label: 'Copy as Markdown link', icon: <Link size={14} />, disabled: !t.url || t.url === 'about:blank', run: () => void navigator.clipboard?.writeText(markdownLink(t.title || t.url, t.url)).then(() => toast('Copied a Markdown link', 'ok'), () => {}) },
      { label: marked.length ? 'Remove the bookmark' : 'Bookmark', icon: <Bookmark size={14} />, disabled: !isWebPage(t.url), run: () => void toggleBookmark(t.url, t.title, marked) },
      '-',
      // Two tabs side by side. On the tab you are on, the others to pick from; on another tab, that tab goes beside yours.
      sideOf(split, t.id)
        ? { label: 'Close split view', icon: <Columns2 size={14} />, run: closeSplit }
        : t.active
          ? {
              label: room.ok ? 'Open in split view' : 'Open in split view (needs more room)',
              icon: <Columns2 size={14} />,
              disabled: !room.ok || !others.length,
              items: others.slice(0, 30).map((id) => {
                const o = view.tabs.find((x) => x.id === id)!;
                return { label: tabName(o), asIs: true, icon: <Favicon tab={o} size={14} />, run: () => void openSplitWith(view, id) };
              }),
            }
          : { label: room.ok ? 'Open in split view' : 'Open in split view (needs more room)', icon: <Columns2 size={14} />, disabled: !room.ok || !mineNow, run: () => void openSplitWith(view, t.id) },
      // Several tabs picked: one question about them all. A private tab says why it cannot be one of them.
      t.private
        ? picked.length > 0 && { label: 'Agents never get a private tab’s pages', icon: <Sparkles size={14} />, disabled: true, run: () => {} }
        : picked.length > 1 && { label: 'Ask about these tabs', icon: <Sparkles size={14} />, run: () => askAboutPicked(useTabPick.getState()) },
      !t.private && '-',
      !t.private && {
        label: 'Add to group',
        icon: <Folders size={14} />,
        items: [
          ...groups.map((g) => ({ label: groupLabel(g), icon: dot(g.color), checked: t.group === g.id, run: () => void moveToGroup([t.id], g.id) })),
          groups.length ? '-' : null,
          {
            label: 'New group…',
            icon: <Plus size={14} />,
            run: () =>
              void groupTabs([t.id]).then((id) => {
                if (id) setRenaming(id);
              }),
          },
        ],
      },
      !t.private && mine && { label: 'Remove from group', icon: <FolderMinus size={14} />, run: () => void moveToGroup([t.id], null) },
    ];
  };

  return (
    <nav data-nav-surface aria-label="Browser tabs" className="relative flex h-full shrink-0 flex-col border-r border-line bg-sidebar" style={{ width }}>
      <button
        title={`New tab (${MOD}T)`}
        onClick={() => (watching && onLeave(), setTabsOpen(true), void newTab())}
        className="press mx-2.5 mt-2 mb-1 flex h-9 shrink-0 items-center gap-2.5 rounded-lg border border-line bg-bg-2 px-2.5 text-left text-[13.5px] font-medium hover:bg-bg-3"
      >
        <Plus size={16} />
        New tab
      </button>
      <ColumnScroll className="flex flex-col pb-3">
        <PinnedTiles />
        {browsers.length > 0 && (
          <div className="mt-2">
            <Label hint={String(browsers.length)} open={agentsOpen} onToggle={() => setAgentsOpen((o) => !o)}>
              Agents at work
            </Label>
            {agentsOpen && (
              <div className="space-y-0.5 px-1.5">
                {browsers.map((b) => (
                  <AgentRow key={b.key} b={b} selected={watching === b.key} onOpen={() => onWatch(b.key)} onMenu={(at) => setMenu({ at, agent: b.key })} />
                ))}
              </div>
            )}
          </div>
        )}
        {privateTabs.length > 0 && (
          <div className="mt-2">
            <Label
              open={privateOpen}
              onToggle={() => setPrivateOpen((o) => !o)}
              icon={<VenetianMask size={13} className="shrink-0" />}
              tone="text-codex hover:opacity-80"
              hint={String(privateTabs.length)}
              actions={
                <button
                  aria-label="Close private tabs"
                  title="Close private tabs"
                  onClick={() => (watching && onLeave(), void closePrivateTabs())}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-codex opacity-0 group-hover:opacity-100 hover:bg-codex/10 focus-visible:opacity-100"
                >
                  <X size={13} />
                </button>
              }
            >
              Private
            </Label>
            {privateOpen && (
              <div role="tablist" className="px-1.5">
                {privateRows.map(({ row: t, phase }) => (
                  <div role="presentation" key={phase === 'close' ? `gone:${t.id}` : t.id} className={cx('row-fold', phase && `row-${phase}`)}>
                    <TabRow t={t} on={t.active && !watching} watching={watching} onLeave={onLeave} onMenu={(at) => setMenu({ at, tab: t.id })} onPick={pick} ghost={phase === 'close'} />
                  </div>
                ))}
                <button onClick={() => (watching && onLeave(), void newTab(undefined, { private: true }))} className="flex h-[34px] w-full items-center gap-2.5 rounded-lg pl-2.5 text-left text-[13px] text-codex/80 transition-colors hover:bg-codex/10 hover:text-codex">
                  <Plus size={16} />
                  New private tab
                </button>
              </div>
            )}
          </div>
        )}
        <div className="mt-2">
          <Label
            open={tabsOpen}
            hint={String(rows.length)}
            onToggle={() => setTabsOpen((o) => !o)}
            actions={
              <button
                aria-label="Group my tabs with AI"
                title="Group my tabs with AI: the tabs’ titles and addresses go to the helper model"
                disabled={grouping}
                onClick={() => void groupWithAi()}
                className="flex size-6 items-center justify-center rounded-md text-fg-3 hover:bg-bg-2 hover:text-fg disabled:hover:bg-transparent"
              >
                {grouping ? <Throbber size={13} /> : <Sparkles size={13} />}
              </button>
            }
          >
            Tabs
          </Label>
          {tabsOpen && (
            <div
              role="tablist"
              className={cx('space-y-0.5 px-2.5', overLoose && 'rounded-lg bg-accent-soft/40')}
              // Dropped between the tabs in no group (not on a group): out of its group.
              onDragOver={(e) => e.dataTransfer.types.includes(DRAG) && (e.preventDefault(), setOverLoose(true))}
              onDragLeave={(e) => e.currentTarget === e.target && setOverLoose(false)}
              onDrop={(e) => {
                setOverLoose(false);
                const id = e.dataTransfer.getData(DRAG);
                if (id && view.tabs.find((x) => x.id === id)?.group) (e.preventDefault(), void moveToGroup([id], null));
              }}
            >
              {runs.map((run, i) => {
                const g = run.group;
                const body = run.rows.map(({ row: t, phase }) => {
                  // A folded group hides its tabs (the one in front stays, so you can see where you are).
                  const hidden = g?.folded && !(t.active && !watching) && phase !== 'close';
                  if (hidden) return null;
                  return (
                    <div role="presentation" key={phase === 'close' ? `gone:${t.id}` : t.id} className={cx('row-fold', phase && `row-${phase}`)}>
                      <TabRow t={t} on={t.active && !watching} watching={watching} onLeave={onLeave} onMenu={(at) => setMenu({ at, tab: t.id })} onPick={pick} ghost={phase === 'close'} />
                    </div>
                  );
                });
                if (!g) return <div key={i}>{body}</div>;
                return (
                  <div
                    key={g.id}
                    // A tab dropped on a group (its header or its tabs) joins it.
                    onDragOver={(e) => e.dataTransfer.types.includes(DRAG) && (e.preventDefault(), e.stopPropagation(), setOverGroup(g.id))}
                    onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setOverGroup(null)}
                    onDrop={(e) => {
                      setOverGroup(null);
                      const id = e.dataTransfer.getData(DRAG);
                      if (id) (e.preventDefault(), e.stopPropagation(), void moveToGroup([id], g.id));
                    }}
                  >
                    <GroupHeader
                      g={g}
                      count={view.tabs.filter((t) => t.group === g.id).length}
                      over={overGroup === g.id}
                      renaming={renaming === g.id}
                      onNew={() => (watching && onLeave(), void newTabIn(g.id))}
                      onRename={(done) => setRenaming(done ? null : g.id)}
                      onMenu={(at) => setMenu({ at, group: g.id })}
                    />
                    {body.some(Boolean) && <div className={cx('mb-1 ml-3.5 border-l-2 pl-1', TONE[g.color].line)}>{body}</div>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <ReadLater onOpen={(url) => (watching && onLeave(), void newTab(url))} />
      </ColumnScroll>
      <ContextMenu at={menu?.at ?? null} items={menuItems()} onClose={() => setMenu(null)} title={menu && 'group' in menu ? 'Group' : menu && 'agent' in menu ? 'Agent' : 'Tab'} />
      <ColumnResizer inside />
    </nav>
  );
}
