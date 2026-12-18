// Split view in the Browser page's page area: two of your tabs side by side with a divider, or your tab beside an agent's
// browser you watch. Each pane has a header row (its tab's icon and title, and a thin accent line along its top while it
// is the side you used last: the address bar, find, zoom and the keys follow that side), and a × between them that closes
// split view. The pages are the same native views as ever (PageView, one for each side); an agent's tab is its pictures in
// a box (AgentBody). A native view covers whatever is laid over its box, so the divider is a strip between the boxes, and
// while it is dragged (or a tab is dragged to an edge) a layer on the body takes the pointer: the pages are taken away
// for a picture of themselves, as for any menu (PageView's floating-layer logic), and come back when it is let go.
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Columns2, Moon, X } from 'lucide-react';
import type { BrowserTab, BrowserView } from '@shared/browser';
import { AgentIcon } from '../../components/AgentIcon';
import { cx, useIsMobile } from '../../components/ui';
import { AgentBody } from './AgentTabs';
import { useAgent } from './AgentView';
import { activeTab, desktopBrowser, KEY, streamedBrowserHere, switchTab, tabName, wakeTab } from './browsing';
import { PageView } from './PageView';
import { SleepingPage } from './SleepingPage';
import { clampRatio, closeSplit, DIVIDER, dragRatio, keyRatio, MIN_PANE, openSplit, setRatio, setSplit, splitAfterActive, splitAfterTabs, splitRoom, useSplit, type Split } from './split';
import { Favicon } from './TabStrip';
import { SplitFocus } from './split-focus';
import { toastError } from '../../lib/store';

/** What a tab dragged from the tab column carries (TabColumn.tsx): the tab's id. */
export const DRAG_TAB = 'application/x-hydor-tab';

/** The height of a pane's header row. */
const HEADER = 28;

/**
 * Keeps split view true to the tabs: closed when either tab is gone, when you go to a tab that is in neither pane, when the room
 * runs out (the window or the column beside the page narrowed) or on a phone-sized window; the side you click into becomes the
 * active tab (the desktop app tells which page took the keys); and the page area's width is measured for the tab menu.
 */
export function useSplitSync(view: BrowserView | undefined, area: RefObject<HTMLElement | null>, shared: RefObject<HTMLElement | null>) {
  const mobile = useIsMobile();
  const split = useSplit((s) => s.split);
  const active = activeTab(view)?.id;
  const ids = view?.tabs.map((t) => t.id).join('|') ?? '';
  useEffect(() => {
    const el = area.current;
    const both = shared.current;
    if (!el || !both) return;
    const measure = () => useSplit.setState({ areaWidth: Math.floor(el.clientWidth), room: Math.floor(both.clientWidth) });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(both);
    measure();
    return () => ro.disconnect();
  }, [area, shared, view?.open, !!split]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!split) return;
    const open = new Set(ids ? ids.split('|') : []);
    let next = splitAfterTabs(split, open);
    next = splitAfterActive(next, active);
    if (next && (mobile || !splitRoom(useSplit.getState().room, window.innerWidth).ok)) next = null;
    // The same pages with another side in use: the sheet over them stays as it was.
    if (next !== split) next ? useSplit.setState({ split: next }) : closeSplit();
  }, [split, ids, active, mobile]);
  const room = useSplit((s) => s.room);
  useEffect(() => {
    if (split && room > 0 && !splitRoom(room, window.innerWidth).ok) closeSplit();
  }, [split, room]);
  // A page took the keys (you clicked into it): that side is the one you are using.
  useEffect(() => {
    if (!split) return;
    return desktopBrowser()?.onPageFocus?.((p) => {
      const s = useSplit.getState().split;
      if (!s) return;
      const side = s.left === p.target ? 'left' : 'tab' in s.right && s.right.tab === p.target ? 'right' : null;
      if (side && activeTab(view)?.id !== p.target) void switchTab(p.target);
    });
  }, [split, view]);
  // The drop zones go when the drag ends, wherever it ended.
  useEffect(() => {
    const end = () => useSplit.setState({ dragging: false });
    window.addEventListener('dragend', end);
    window.addEventListener('drop', end);
    return () => {
      window.removeEventListener('dragend', end);
      window.removeEventListener('drop', end);
    };
  }, []);
}

/** Opens split view with your tab in front on the left and `other` on the right (a sleeping one wakes). False when there is no room. */
export function openSplitWith(view: BrowserView | undefined, other: string): boolean {
  const mine = activeTab(view);
  const then = view?.tabs.find((t) => t.id === other);
  if (!mine || !then || mine.id === then.id) return false;
  const { room } = useSplit.getState();
  if (!splitRoom(room, window.innerWidth).ok) return false;
  const s = openSplit(mine.id, then.id);
  if (!s) return false;
  setSplit(s);
  if (then.asleep) void wakeTab(then.id);
  return true;
}

/** One pane's header: the tab (or the agent) it holds. A press makes it the side you use. */
function Header({ tab, agent, on, onPress }: { tab?: BrowserTab; agent?: string; on: boolean; onPress: () => void }) {
  return (
    <div
      onClick={onPress}
      className={cx('flex min-w-0 items-center gap-2 border-t-2 px-2.5 text-[12.5px] select-none', on ? 'border-accent text-fg' : 'border-transparent text-fg-3')}
      style={{ height: HEADER }}
    >
      {tab ? <TabHead tab={tab} /> : agent ? <AgentHead k={agent} /> : null}
    </div>
  );
}
function TabHead({ tab }: { tab: BrowserTab }) {
  return (
    <>
      <Favicon tab={tab} size={14} />
      <span translate="no" className="min-w-0 flex-1 truncate">
        {tabName(tab)}
      </span>
      {tab.asleep && <Moon size={12} aria-label="Asleep" className="shrink-0" />}
    </>
  );
}
function AgentHead({ k }: { k: string }) {
  const { session, title } = useAgent(k);
  return (
    <>
      {session && <AgentIcon agent={session.agent} name={session.acpName} size={14} />}
      <span translate="no" className="min-w-0 flex-1 truncate">
        {title}
      </span>
    </>
  );
}

/** The strip between the pages: drag it, or take it with the arrow keys; a double click puts it back to the middle. */
function Divider({ split, width }: { split: Split; width: number }) {
  const [drag, setDrag] = useState(false);
  const start = useRef({ x: 0, ratio: 0.5 });
  const down = (e: ReactPointerEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    start.current = { x: e.clientX, ratio: split.ratio };
    setDrag(true);
  };
  useEffect(() => {
    if (!drag) return;
    const move = (e: PointerEvent) => setRatio(dragRatio(start.current.ratio, e.clientX - start.current.x, width));
    const up = () => setDrag(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [drag, width]);
  const key = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') (e.preventDefault(), setRatio(keyRatio(split.ratio, e.key === 'ArrowLeft' ? -1 : 1, width)));
    else if (e.key === 'Home' || e.key === 'Enter') (e.preventDefault(), setRatio(0.5));
  };
  return (
    <>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize the pages"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split.ratio * 100)}
        tabIndex={0}
        title="Drag to resize; double-click to put it back in the middle"
        onPointerDown={down}
        onDoubleClick={() => setRatio(0.5)}
        onKeyDown={key}
        className={cx('shrink-0 cursor-col-resize bg-line transition-colors hover:bg-accent/60 focus-visible:bg-accent', drag && 'bg-accent')}
        style={{ width: DIVIDER }}
      />
      {/* While it is dragged, a layer takes the pointer: the pages (native views) would swallow it, so they are taken away for pictures. */}
      {drag && createPortal(<div className="fixed inset-0 z-[60] cursor-col-resize" />, document.body)}
    </>
  );
}

/** The two panes in the page area. */
export function SplitPages({ view, split, area }: { view: BrowserView; split: Split; area: RefObject<HTMLElement | null> }) {
  const latest=useRef({view,split});latest.current={view,split};
  const focus=useRef<SplitFocus|null>(null);
  useEffect(()=>()=>{focus.current?.dispose();focus.current=null;},[]);
  const choose=(tab:BrowserTab)=>{
    if(!streamedBrowserHere()){if(!tab.active)void switchTab(tab.id);return;}
    if(!focus.current)focus.current=new SplitFocus(
      ()=>activeTab(latest.current.view)?.id,
      id=>{const {view,split}=latest.current;return (split.left===id||('tab' in split.right&&split.right.tab===id))&&view.tabs.some(t=>t.id===id);},
      async id=>{const updated=await switchTab(id);if(updated&&typeof updated==='object')latest.current={...latest.current,view:updated};},
      toastError,
    );
    focus.current.focus(tab.id);
  };
  const areaWidth = useSplit((s) => s.areaWidth);
  const left = view.tabs.find((t) => t.id === split.left);
  const rightTab = 'tab' in split.right ? view.tabs.find((t) => t.id === ('tab' in split.right ? split.right.tab : '')) : undefined;
  const agent = 'agent' in split.right ? split.right.agent : undefined;
  if (!left || (!rightTab && !agent)) return null;
  const driving = view.driver === 'user';
  const pane = (t: BrowserTab) => (t.asleep ? <SleepingPage tab={t} /> : <PageView k={KEY} view={view} driving={driving} plain fit="fill" tab={t.id} className="h-full w-full" />);
  // The left pane's share of the width, less the divider.
  const basis = `calc((100% - ${DIVIDER}px) * ${split.ratio})`;
  return (
    <div className="absolute inset-0 flex flex-col" data-split>
      <div className="relative flex shrink-0 border-b border-line bg-bg-1" style={{ height: HEADER }}>
        <div className="min-w-0" style={{ flex: `0 0 ${basis}`, minWidth: MIN_PANE }}>
          <Header tab={left} on={split.side === 'left'} onPress={() => choose(left)} />
        </div>
        <div className="shrink-0" style={{ width: DIVIDER }} />
        <div className="min-w-0 flex-1" style={{ minWidth: MIN_PANE }}>
          <Header tab={rightTab} agent={agent} on={split.side === 'right'} onPress={() => rightTab && choose(rightTab)} />
        </div>
        {/* Always shown, not on hover: at the top of the divider. */}
        <button
          aria-label="Close split view"
          title="Close split view"
          onClick={closeSplit}
          className="absolute top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-line bg-bg-2 text-fg-2 hover:bg-bg-3 hover:text-fg"
          style={{ left: `calc(${basis} + ${DIVIDER / 2}px - 10px)` }}
        >
          <X size={12} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1">
        <div className="relative min-w-0" style={{ flex: `0 0 ${basis}`, minWidth: MIN_PANE }} onFocusCapture={()=>choose(left)}>
          {pane(left)}
        </div>
        <Divider split={split} width={areaWidth || (area.current?.clientWidth ?? 0)} />
        <div className="relative flex min-w-0 flex-1 flex-col" style={{ minWidth: MIN_PANE }} onFocusCapture={()=>rightTab&&choose(rightTab)}>
          {rightTab ? pane(rightTab) : agent ? <AgentBody k={agent} onBack={closeSplit} /> : null}
        </div>
      </div>
    </div>
  );
}

/** While a tab is dragged from the tab column: two zones over the page area's edges; dropped on one, that tab opens beside yours. */
export function SplitDropZones({ view, area }: { view: BrowserView | undefined; area: RefObject<HTMLElement | null> }) {
  const dragging = useSplit((s) => s.dragging);
  const open = useSplit((s) => !!s.split);
  const room = useSplit((s) => s.room);
  const [over, setOver] = useState<'left' | 'right' | null>(null);
  const el = area.current;
  if (!dragging || open || !el || !splitRoom(room, window.innerWidth).ok) return null;
  const r = el.getBoundingClientRect();
  const zone = (side: 'left' | 'right') => (
    <div
      key={side}
      onDragOver={(e) => e.dataTransfer.types.includes(DRAG_TAB) && (e.preventDefault(), setOver(side))}
      onDragLeave={() => setOver((o) => (o === side ? null : o))}
      onDrop={(e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData(DRAG_TAB);
        setOver(null);
        useSplit.setState({ dragging: false });
        const mine = activeTab(view);
        if (!id || !mine || id === mine.id) return;
        // The one dropped goes where it was dropped; yours stays on the other side.
        if (side === 'right') openSplitWith(view, id);
        else if (openSplitWith(view, id)) setSplit({ ...openSplit(id, mine.id)!, side: 'right' });
      }}
      className={cx('absolute top-0 bottom-0 flex items-center justify-center rounded-lg border-2 border-dashed text-[13px] font-medium transition-colors', over === side ? 'border-accent bg-accent/20 text-accent' : 'border-line-2 bg-bg-1/80 text-fg-2')}
      style={{ [side]: 8, width: Math.max(0, r.width / 2 - 12) }}
    >
      <span className="flex items-center gap-2 rounded-md bg-bg-1 px-3 py-1.5">
        <Columns2 size={15} />
        {side === 'left' ? 'Split view: on the left' : 'Split view: on the right'}
      </span>
    </div>
  );
  return createPortal(
    <div className="fixed z-[60]" style={{ left: r.left, top: r.top, width: r.width, height: r.height }}>
      {zone('left')}
      {zone('right')}
    </div>,
    document.body,
  );
}
