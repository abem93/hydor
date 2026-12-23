import { memo, useEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useSearch } from 'wouter';
import { closestCenter, DndContext, DragOverlay, MouseSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { arrayMove, rectSortingStrategy, SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Clock3, Inbox, ListFilter, LogOut, RotateCcw, SquarePen, UserRound, WifiOff, X } from 'lucide-react';
import { usualOrder, type SidebarTool } from '@shared/sidebar';
import type { Assistant } from '@shared/assistants';
import { post } from '../../lib/api';
import { AreaTouchSensor, MOUSE_DRAG, TOUCH_DRAG, touchDragArea } from '../../lib/dragTouch';
import { go } from '../../lib/nav';
import { initials } from '@shared/share';
import type { AuthStateUser } from '@shared/users';
import { useApp, useCurrentUser, useSessions, useUI } from '../../lib/store';
import { Wordmark } from '../../components/Logo';
import { cx, IconButton, MenuItem, MenuSep, Popover, SheetsOnPhone, useMediaQuery } from '../../components/ui';
import { NewSpaceDialog, SpaceMark } from '../spaces/parts';
import { openProject } from '../spaces/ProjectDialog';
import { useSpaces } from '../spaces/state';
import { useAssistantsState } from '../assistants/state';
import { AssistantIcon } from '../assistants/icons';
import { assistantTranslate } from '../assistants/language';
import { SessionList } from '../sessions/SessionList';
import { programName, programOf } from '../sessions/programs';
import { ProgramIcon } from '../sessions/ProgramIcon';
import { FilterMenu } from './FilterMenu';
import { NewFolderHost } from '../sessions/FolderDialog';
import { SelectionBar, SelectionHost } from '../sessions/SelectionBar';
import { useSelection } from '../sessions/selection';
import { openPalette } from '../palette/CommandPalette';
import { MachineSwitcher } from '../machines/MachineSwitcher';
import { ColumnScroll } from './ColumnScroll';
import { SideColumn } from './SideColumn';
import { ScheduledTasksSidebar } from './ScheduledTasksSidebar';
import { SCHEDULED_TASKS_PATH, scheduledPage } from './scheduled';
import { loadToolOrder, setToolOrder, useToolOrder } from './toolOrder';
import { useInboxCount, useTools, type Tool } from './tools';

/** The tools a non-admin account keeps: its projects, files, settings (My Account) and help. */
export function toolAllowed(id: SidebarTool, user: AuthStateUser | null): boolean {
  if (!user || user.role === 'admin') return true;
  return id === 'spaces' || id === 'files' || id === 'settings' || id === 'help' || id === 'search';
}

/** A signed-in non-admin account: initials, name and role, with quick links to My Account and Sign out. Nothing for the owner and admins. */
export function UserPill({ nav, compact }: { nav: (path: string) => void; compact?: boolean }) {
  const user = useCurrentUser();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  if (!user || user.role === 'admin') return null;
  const name = user.displayName || user.username;
  const role = user.role === 'viewer' ? 'Viewer' : 'Member';
  const signOut = async () => {
    setOpen(false);
    await post('/api/auth/logout').catch(() => {});
    location.reload();
  };
  const mark = (
    <span translate="no" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-info/15 text-[12px] font-semibold text-info">
      {initials(name)}
    </span>
  );
  if (compact)
    return (
      <>
        <button
          ref={ref}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={`${name} · ${role}: My account`}
          aria-expanded={open}
          aria-haspopup="menu"
          title={`${name} · ${role}`}
          className={cx('mx-auto mb-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] transition-colors', open ? 'bg-bg-3' : 'hover:bg-bg-2')}
        >
          {mark}
        </button>
        <Popover anchor={ref} open={open} onClose={() => setOpen(false)} align="start" prefer="above" width={220}>
          <div className="flex items-center gap-2.5 px-2.5 py-2">
            {mark}
            <div className="min-w-0 flex-1">
              <div translate="no" className="truncate text-[13px] font-medium text-fg">{name}</div>
              <div className="truncate text-[11.5px] text-fg-3">
                <span translate="no">@{user.username}</span> · {role}
              </div>
            </div>
          </div>
          <MenuSep />
          <MenuItem icon={<UserRound size={14} />} onClick={() => (setOpen(false), nav('/settings'))}>
            My account
          </MenuItem>
          <MenuItem icon={<LogOut size={14} />} onClick={() => void signOut()}>
            Sign out
          </MenuItem>
        </Popover>
      </>
    );
  return (
    <div className="mx-2 mt-2 flex shrink-0 items-center gap-1 rounded-[10px] px-1 py-1">
      <button type="button" onClick={() => nav('/settings')} title="My account" className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[8px] px-1.5 py-1 text-left hover:bg-bg-2">
        {mark}
        <span className="min-w-0 flex-1">
          <span translate="no" className="block truncate text-[13px] font-medium text-fg">{name}</span>
          <span className="block text-[11.5px] text-fg-3">{role}</span>
        </span>
      </button>
      <IconButton label="Sign out" size="sm" onClick={() => void signOut()}>
        <LogOut size={15} />
      </IconButton>
    </div>
  );
}

/** What a tool being dragged gets: its place among the others, and the handlers that pick it up. */
interface DragBits {
  ref: (el: HTMLElement | null) => void;
  style: CSSProperties;
  attrs: HTMLAttributes<HTMLButtonElement>;
  /** Picked up: its place shows faintly while its copy follows the pointer. */
  lifted: boolean;
}

/** A drop ends with a click on the tool under the pointer; that click is ignored. */
let lastDragEnd = 0;

/** A tool: icon over label, four to a row (five with nine or ten tools: two rows), so the sessions keep the room (on phones and computers alike). */
function NavItem({ t, drag, floating, onMenu, tight }: { t: Tool; drag?: DragBits; floating?: boolean; onMenu?: (e: ReactMouseEvent<HTMLElement>) => void; tight?: boolean }) {
  return (
    <button
      ref={drag?.ref}
      style={drag?.style}
      {...drag?.attrs}
      data-tour={floating ? undefined : t.tour}
      data-tip={!floating && t.id === 'search' ? 'search' : undefined}
      onClick={() => Date.now() - lastDragEnd > 300 && t.go()}
      onContextMenu={onMenu}
      className={cx(
        'group relative flex h-[54px] min-w-0 flex-col items-center justify-center gap-1 rounded-[10px] text-[11.5px] transition-colors',
        // The copy that follows the pointer while it is dragged, lifted off the page.
        floating ? 'w-full bg-bg-2 shadow-lg ring-1 ring-line-2' : t.match ? 'bg-bg-3' : 'hover:bg-bg-2 active:bg-bg-2',
        t.match ? 'font-medium text-fg' : floating ? 'text-fg' : 'text-fg-2 hover:text-fg',
        drag?.lifted && 'opacity-40',
      )}
    >
      <span className={cx('shrink-0', t.match ? 'text-fg' : 'text-fg-3')}>{t.icon}</span>
      <span className={cx('max-w-full truncate leading-[1.35]', tight ? 'px-0.5 text-[11px]' : 'px-1')}>{t.label}</span>
      {t.extra}
    </button>
  );
}

/** A tool that drags into another place among them, as sessions do in their list. */
function SortableTool({ t, onMenu, tight }: { t: Tool; onMenu: (e: ReactMouseEvent<HTMLElement>) => void; tight?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: t.id });
  return (
    <NavItem
      t={t}
      tight={tight}
      onMenu={onMenu}
      drag={{ ref: setNodeRef, style: { transform: CSS.Transform.toString(transform), transition }, attrs: { ...attributes, ...(listeners as HTMLAttributes<HTMLButtonElement>) }, lifted: isDragging }}
    />
  );
}

/** A phone's tools: every one in a grid, in the order you drag them into (on a computer they are on the rail, Rail.tsx). */
function ToolGrid({ nav, close }: { nav: (path: string) => void; close: () => void }) {
  const order = useToolOrder((s) => s.tools);
  const [dragId, setDragId] = useState<SidebarTool | null>(null);
  const sensors = useSensors(useSensor(MouseSensor, MOUSE_DRAG), useSensor(AreaTouchSensor, TOUCH_DRAG));
  const coarse = useMediaQuery('(pointer: coarse)');
  const toolMenuAt = useRef<HTMLElement | null>(null);
  const [toolMenu, setToolMenu] = useState(false);
  const user = useCurrentUser();
  const tools = useTools(nav, () => {
    close();
    openPalette();
  }).filter((t) => toolAllowed(t.id, user));
  tools.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  // Nine or ten tools: five to a row, so they make two rows (not two and a lone one). Eleven or more (Files, Git and
  // Experiments are tools of their own): four again, in three rows, as six to a row cut the longer names short
  // ("Experim…") and five would leave a lone one.
  const wide = tools.length >= 9 && tools.length <= 10;
  const dragging = dragId ? tools.find((t) => t.id === dragId) : undefined;

  const onToolDrop = ({ active, over }: DragEndEvent) => {
    lastDragEnd = Date.now();
    setDragId(null);
    if (!over || active.id === over.id) return;
    // Moved among every tool, the hidden ones too (Browser, on another machine's pages), so those keep their places.
    const from = order.indexOf(active.id as SidebarTool);
    const to = order.indexOf(over.id as SidebarTool);
    if (from >= 0 && to >= 0) setToolOrder(arrayMove(order, from, to));
  };
  // Once the order was changed, a right-click on a tool can put it back (a long press on a phone picks the tool up).
  const onToolMenu = (e: ReactMouseEvent<HTMLElement>) => {
    if (coarse || usualOrder(order)) return;
    e.preventDefault();
    toolMenuAt.current = e.currentTarget;
    setToolMenu(true);
  };

  return (
    <>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={({ active }) => {
            setDragId(active.id as SidebarTool);
            setToolMenu(false);
          }}
          onDragEnd={onToolDrop}
          onDragCancel={() => setDragId(null)}
          accessibility={{ screenReaderInstructions: { draggable: 'Drag a tool to move it. The tools keep the order you set, on every device.' } }}
        >
          {/* Only the tools in the grid: the tour brings them in by their places in it. Touches on them may pick one up (lib/dragTouch). */}
          <nav ref={touchDragArea} data-tour="tools" data-i18n="nav" className={cx('grid shrink-0 gap-1 border-t border-line px-2 pt-2 pb-[max(8px,var(--safe-bottom))]', wide ? 'grid-cols-5' : 'grid-cols-4')}>
            <SortableContext items={tools.map((t) => t.id)} strategy={rectSortingStrategy}>
              {tools.map((t) => (
                <SortableTool key={t.id} t={t} tight={wide} onMenu={onToolMenu} />
              ))}
            </SortableContext>
          </nav>
          {createPortal(<DragOverlay dropAnimation={null}>{dragging ? <NavItem t={dragging} floating tight={wide} /> : null}</DragOverlay>, document.body)}
        </DndContext>
        <Popover anchor={toolMenuAt} open={toolMenu} onClose={() => setToolMenu(false)} width={210}>
          <MenuItem
            icon={<RotateCcw size={14} />}
            onClick={() => {
              setToolMenu(false);
              setToolOrder([]);
            }}
          >
            Back to the usual order
          </MenuItem>
        </Popover>
    </>
  );
}

/** A filter that is on, under New session: what it shows, and its × to show everything again. */
function FilterChip({ icon, label, clear, translate }: { icon: ReactNode; label: string; clear: () => void; translate?: 'no' }) {
  return (
    <span className="inline-flex h-6 max-w-full min-w-0 items-center gap-1.5 rounded-full bg-accent/10 pr-0.5 pl-2 text-[12px] text-fg ring-1 ring-accent/30 ring-inset">
      <span className="flex shrink-0 items-center text-accent">{icon}</span>
      <span className="truncate" translate={translate}>
        {label}
      </span>
      <button type="button" aria-label={`Stop filtering: ${label}`} title="Show all sessions again" onClick={clear} className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-fg-3 hover:bg-accent/15 hover:text-fg">
        <X size={12} />
      </button>
    </span>
  );
}

/** The filters that are on, as chips: the list's narrowing shows, and goes with a click. Nothing while none is on. */
function FilterChips({ agent }: { agent?: Assistant }) {
  const program = useUI((s) => s.agentFilter);
  const defs = useApp((s) => s.boot?.acpAgents);
  // The name a session of an agent no longer in Settings carries.
  const seen = useSessions((s) => (program.startsWith('acp:') ? Object.values(s.byKey).find((x) => x.agent === 'acp' && programOf(x) === program)?.acpName : undefined));
  const spaceFilter = useUI((s) => s.spaceFilter);
  const space = useSpaces()?.find((sp) => sp.id === spaceFilter);
  if (!agent && program === 'all' && !space) return null;
  const set = useUI.getState().set;
  return (
    <div className="flex flex-wrap gap-1.5">
      {agent && <FilterChip icon={<AssistantIcon icon={agent.icon} size={12} plain />} label={agent.name} translate={assistantTranslate(agent)} clear={() => set({ assistantFilter: null })} />}
      {program !== 'all' && <FilterChip icon={<ProgramIcon program={program} name={programName(program, defs, seen)} size={12} />} label={programName(program, defs, seen)} translate={program.startsWith('acp:') ? 'no' : undefined} clear={() => set({ agentFilter: 'all' })} />}
      {space && <FilterChip icon={<SpaceMark s={space} size={12} />} label={space.name} translate="no" clear={() => set({ spaceFilter: null })} />}
    </div>
  );
}

/** The inbox, by the drawer's title: how many sessions wait on you, here and on the other machines, on its corner. */
function InboxButton({ active, onGo }: { active: boolean; onGo: (path: string) => void }) {
  const n = useInboxCount();
  return (
    <span data-tip={n > 0 ? 'inbox' : undefined} className="relative inline-flex">
      <IconButton label={n ? `Inbox: ${n} waiting on you` : 'Inbox: everything waiting on you'} active={active} onClick={() => onGo('/inbox')}>
        <Inbox size={17} />
      </IconButton>
      {n > 0 && <span className="tnum pointer-events-none absolute -top-0.5 -right-0.5 min-w-4 rounded-full bg-warn px-1 text-center text-[10px] leading-4 font-semibold text-bg">{n > 99 ? '99+' : n}</span>}
    </span>
  );
}

/**
 * Navigation: the sessions, with new session and their filters (search is the rail's, Ctrl+K). On a computer the sessions' column beside the rail (SideColumn;
 * its tools and the inbox are on the rail, Rail.tsx); on phones a drawer that has them all, the tools in a grid under the sessions.
 */
export const Sidebar = memo(function Sidebar({ mobile }: { mobile?: boolean }) {
  const [loc] = useLocation();
  const search = useSearch();
  const scheduled = scheduledPage(loc, search);
  const filter = useUI((s) => s.agentFilter);
  const agentFilter = useUI((s) => s.assistantFilter);
  const spaceFilter = useUI((s) => s.spaceFilter);
  const byFolder = useUI((s) => s.groupByFolder);
  const spaces = useSpaces();
  const agents = useAssistantsState()?.assistants;
  const agent = agentFilter ? agents?.find((a) => a.id === agentFilter) : undefined;
  // A space deleted while the list showed only its sessions: all of them again. The same for an agent.
  useEffect(() => {
    if (spaces && spaceFilter && !spaces.some((s) => s.id === spaceFilter)) useUI.getState().set({ spaceFilter: null });
  }, [spaces, spaceFilter]);
  useEffect(() => {
    if (agents && agentFilter && !agents.some((a) => a.id === agentFilter)) useUI.getState().set({ assistantFilter: null });
  }, [agents, agentFilter]);
  const filtered = filter !== 'all' || !!agentFilter || !!spaceFilter;
  const selecting = useSelection((s) => s.keys.length > 0);
  const connected = useApp((s) => s.connected);
  const user = useCurrentUser();
  const scoped = !!user && user.role !== 'admin';
  const canUseAgents = !scoped || !!user.capabilities.canUseAgents;
  const hasSessions = useSessions((s) => s.order.length > 0);
  const showSessions = canUseAgents || hasSessions;
  const filterRef = useRef<HTMLButtonElement>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [making, setMaking] = useState(false);
  // The rail loads the orders on a computer; the drawer has no rail.
  useEffect(() => (mobile ? loadToolOrder() : undefined), [mobile]);
  const close = () => useUI.getState().set({ drawerOpen: false });
  const nav = (path: string) => {
    go(path);
    if (mobile) close();
  };

  // What narrows the list: the column's own action, and a button of the drawer's header on phones.
  const filterButton = (
    <>
      {/* Universal search (Ctrl+K) finds sessions with the rest. This filter narrows the list itself. */}
      <IconButton ref={filterRef} label="Filter and group sessions" active={filtered} onClick={() => setFilterOpen((o) => !o)}>
        <ListFilter size={16} className={cx(filtered && 'text-accent')} />
      </IconButton>
      <SheetsOnPhone.Provider value>
        <Popover anchor={filterRef} open={filterOpen} onClose={() => setFilterOpen(false)} align="end" width={320} title="Filter sessions">
          <FilterMenu onClose={() => setFilterOpen(false)} onNewProject={() => setMaking(true)} />
        </Popover>
      </SheetsOnPhone.Provider>
      <NewSpaceDialog
        open={making}
        onClose={() => setMaking(false)}
        onMade={(sp) => {
          if (mobile) close();
          openProject(sp.id);
        }}
      />
      <NewFolderHost />
      <SelectionHost />
    </>
  );
  // Machine, New session and the sessions: under the header of the column, or of the drawer.
  const list = (
    <>
      {(!scoped || selecting || canUseAgents || filtered) && (
        <div data-tour="sidebar-search" className="space-y-2 px-3 pb-3 md:px-2.5 md:pt-2 md:pb-2">
          {!scoped && <MachineSwitcher onGo={mobile ? close : undefined} />}
          {/* While sessions are picked in the list, their actions take the place of New session and the filters. */}
          {selecting ? (
            <SelectionBar />
          ) : (
            <>
              {canUseAgents && (
                <button
                  onClick={() => nav('/')}
                  className="flex h-9 w-full items-center gap-2.5 rounded-lg bg-bg-2 px-2.5 text-[13.5px] font-medium text-fg ring-1 ring-line-2 transition-colors ring-inset hover:bg-bg-3"
                >
                  <SquarePen size={16} className="shrink-0" />
                  New session
                </button>
              )}
              {!scoped && <button type="button" data-tour="nav-scheduled" aria-current={scheduled ? 'page' : undefined} onClick={() => nav(SCHEDULED_TASKS_PATH)} className={cx("flex h-9 w-full items-center gap-2.5 rounded-[10px] px-3 text-left text-[13px] hover:bg-bg-2 hover:text-fg", scheduled ? "bg-bg-2 text-fg" : "text-fg-2")}>
                <Clock3 size={16} className="shrink-0" />
                Scheduled tasks
              </button>}
              <FilterChips agent={agent} />
            </>
          )}
        </div>
      )}

      <ColumnScroll
        data-tour="sessions"
        onClick={(e) => {
          // A tap on a button in the list itself closes the drawer, but not on one that folds or opens something there
          // (a section's heading, a menu: aria-expanded or aria-haspopup), and not in a session's menu, which opens over
          // it (React passes its clicks on here).
          const b = (e.target as HTMLElement).closest('button');
          if (mobile && b && e.currentTarget.contains(b) && !b.matches('[aria-expanded], [aria-haspopup]')) close();
        }}
      >
        {!scoped && <ScheduledTasksSidebar onGo={nav} />}
        <SessionList query="" />
      </ColumnScroll>
    </>
  );

  if (!mobile)
    return (
      <SideColumn label="Sessions" tour="sidebar" actions={filterButton}>
        {list}
      </SideColumn>
    );

  return (
    <aside data-tour="sidebar" className="flex h-full w-full flex-col bg-sidebar pt-[var(--safe-top)] select-none [-webkit-touch-callout:none] [&_input]:select-text">
      <div data-tour="sidebar-top" className="flex h-14 shrink-0 items-center gap-1 pr-2 pl-4">
        <span className="flex min-w-0 flex-1 items-center text-fg">
          <Wordmark height={16} tide />
        </span>
        {!connected && (
          <span title="Reconnecting…" className="px-1 text-warn">
            <WifiOff size={15} />
          </span>
        )}
        {!scoped && <InboxButton active={loc === '/inbox'} onGo={nav} />}
        {(!scoped || showSessions) && filterButton}
        <IconButton label="Close menu" onClick={close}>
          <X size={18} />
        </IconButton>
      </div>

      {!scoped || showSessions ? list : <div className="flex-1" />}

      <UserPill nav={nav} />
      <ToolGrid nav={nav} close={close} />
    </aside>
  );
});
