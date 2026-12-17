import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { PanelLeftClose, WifiOff } from 'lucide-react';
import type { TipId } from '@shared/tips';
import { MOD } from '../../lib/format';
import { motionFull } from '../../lib/motion';
import { useApp, useCurrentUser, useUI } from '../../lib/store';
import { Wordmark } from '../../components/Logo';
import { cx, IconButton } from '../../components/ui';
import { RAIL_WIDTH } from './Rail';

/** The column's width, one for every page that has one (the sessions', the Apps page's, Settings'): kept in the settings, bounded by the window. */
export function useNavWidth() {
  const navigationWidth = useUI((s) => s.navigationWidth);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  // Keep the column bounded when the window changes size.
  useEffect(() => {
    const resize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  // The rail takes its width off the window's; the column and the page keep what is left.
  const max = Math.max(180, Math.min(560, windowWidth - RAIL_WIDTH - 320));
  const width = Math.max(180, Math.min(max, Number.isFinite(navigationWidth) ? navigationWidth : 280));
  const set = (w: number) => useUI.getState().set({ navigationWidth: Math.max(180, Math.min(max, Math.round(w))) });
  return { width, max, set };
}

/**
 * The column beside the rail on a computer, the same on every page that has a list beside it: the title, then the
 * page's own `actions` and Hide sidebar (Ctrl+B) in a row, and the page's list under it (`children`, which scrolls
 * itself). Its width is dragged, or moved with the arrow keys, and shared. Shown while the sidebar is open; the pages
 * that use it show nothing here on a phone. `label`: its name for screen readers; `tip`: the tip for the heading.
 */
export function SideColumn({ label, actions, tour, tip, children }: { label: string; actions?: ReactNode; tour?: string; tip?: TipId; children: ReactNode }) {
  const sideOpen = useUI((s) => s.sideOpen);
  const user = useCurrentUser();
  const connected = useApp((s) => s.connected);
  const { width } = useNavWidth();
  // Hiding and showing it slides it (Motion: Full): the column keeps its width inside and its box eases to it or to
  // nothing, clipping it only while it moves (so its resize handle keeps its grip, and dragging it is never eased).
  const [shown, setShown] = useState(sideOpen);
  const [wide, setWide] = useState(sideOpen);
  const [moving, setMoving] = useState(false);
  useLayoutEffect(() => {
    if (sideOpen === shown && sideOpen === wide) return;
    if (!motionFull()) {
      setShown(sideOpen);
      setWide(sideOpen);
      setMoving(false);
      return;
    }
    setMoving(true);
    let frame = 0;
    if (sideOpen) {
      setShown(true);
      frame = requestAnimationFrame(() => setWide(true));
    } else setWide(false);
    const done = window.setTimeout(() => {
      setMoving(false);
      if (!sideOpen) setShown(false);
    }, 200);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(done);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sideOpen]);
  if (!shown) return null;
  return (
    <div className={cx('relative shrink-0', moving && 'col-slide overflow-hidden')} style={{ width: wide ? width : 0 }}>
      <aside aria-label={label} data-column data-tour={tour} className="flex h-full flex-col border-r border-line bg-sidebar pt-[var(--safe-top)]" style={{ width }}>
        <div data-tour={tour ? `${tour}-top` : undefined} className="@container/nav-head flex h-[46px] shrink-0 items-center gap-1 pr-2 pl-4">
          <span data-tip={tip} className="flex min-w-0 flex-1 items-center text-fg">
            {user && user.role !== 'admin' ? <Wordmark height={16} tide /> : <span className="truncate text-[15px] font-semibold tracking-tight">{label}</span>}
          </span>
          {!connected && (
            <span title="Reconnecting…" className="px-1 text-warn">
              <WifiOff size={15} />
            </span>
          )}
          {actions}
          <IconButton label={`Hide sidebar (${MOD}B)`} onClick={() => useUI.getState().set({ sideOpen: false })}>
            <PanelLeftClose size={17} />
          </IconButton>
        </div>
        {children}
      </aside>
      <ColumnResizer />
    </div>
  );
}

/** For a page with its own sidebar header or filters. The grip stays outside its scrolling content. */
export function NavPane({ children, className }: { children: ReactNode; className?: string }) {
  const { width } = useNavWidth();
  return (
    <div data-nav-pane className={cx('relative flex min-h-0 shrink-0 flex-col', className)} style={{ width }}>
      {children}
      <ColumnResizer />
    </div>
  );
}

/**
 * The edge of a column, dragged (or moved with the arrow keys) to change the width every column shares. Put it in the
 * column, which is placed beside the rail. `inside`: within the column's edge only, where a native page beside it (the
 * Browser's) would cover the half of it outside.
 */
export function ColumnResizer({ inside }: { inside?: boolean }) {
  const { width, max, set } = useNavWidth();
  const offset = useRef(0);
  return (
    <div
      role="separator" aria-label="Resize navigation" aria-orientation="vertical" aria-valuemin={180} aria-valuemax={max} aria-valuenow={width} tabIndex={0}
      className={cx('absolute top-0 right-0 z-20 h-full cursor-col-resize touch-none hover:bg-accent/30 focus-visible:bg-accent/30 focus-visible:outline-none', inside ? 'w-1' : 'w-2 translate-x-1/2')}
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary) return;
        e.preventDefault();
        e.currentTarget.focus({ preventScroll: true });
        // Preserve the grab point, including in a pane inset from the rail.
        offset.current = e.clientX - width;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) set(e.clientX - offset.current); }}
      onPointerUp={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); }}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); set(width + (e.key === 'ArrowLeft' ? -10 : 10)); } }}
    />
  );
}
