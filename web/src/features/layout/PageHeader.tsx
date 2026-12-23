import type { ReactNode } from 'react';
import type { TipId } from '@shared/tips';
import { ArrowLeft, Menu, PanelLeftOpen } from 'lucide-react';
import { MOD } from '../../lib/format';
import { useUI } from '../../lib/store';
import { cx, IconButton, useIsMobile } from '../../components/ui';
import { useLocation } from 'wouter';
import { WorkspaceSearch } from './WorkspaceBar';
import { columnOf } from './column';
import { useNavWidth } from './SideColumn';

/** Opens the navigation: the drawer on phones; on a computer the hidden column of the page (the sessions', the Library's, Settings'), and nothing on a page that has none. */
export function NavButton() {
  const mobile = useIsMobile();
  const sideOpen = useUI((s) => s.sideOpen);
  const [loc] = useLocation();
  if (!mobile && (sideOpen || !columnOf(loc))) return null;
  return mobile ? (
    <IconButton label="Menu" onClick={() => useUI.getState().set({ drawerOpen: true })}>
      <Menu size={19} />
    </IconButton>
  ) : (
    <IconButton label={`Show sidebar (${MOD}B)`} onClick={() => useUI.getState().set({ sideOpen: true })}>
      <PanelLeftOpen size={18} />
    </IconButton>
  );
}

/** The way back from a page that opened from another (an app's editor, a section of Settings on a phone): its arrow. */
export function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <IconButton label={label} onClick={onClick}>
      <ArrowLeft size={18} />
    </IconButton>
  );
}

/** A toolbar spanning both panes aligns its title with the navigation below. */
function NavigationTitle({ children }: { children: ReactNode }) {
  const { width } = useNavWidth();
  return (
    <div data-nav-head className="border-r border-line" style={{ width }}>
      <h1 data-nav-title className="flex-1">{children}</h1>
    </div>
  );
}

/**
 * The top bar of a page: title, optional subtitle and actions, optional tabs underneath. `tip`: the tip that says
 * what the page is for, the first time it opens (features/tips), pointing at its title. `back`: an arrow before
 * the title, to the page it came from (beside the title, not in it, so nothing cuts it off).
 */
export function PageHeader({
  title,
  navigation,
  sub,
  actions,
  children,
  className,
  tip,
  back,
}: {
  title: ReactNode;
  navigation?: boolean;
  sub?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  tip?: TipId;
  back?: { label: string; onClick: () => void };
}) {
  return (
    <header className={cx('shrink-0 border-line bg-bg pt-[var(--safe-top)]', navigation ? 'flex' : 'border-b', className)}>
      {navigation && <NavigationTitle>{title}</NavigationTitle>}
      <div className={cx('flex items-center gap-2 md:py-1 md:pr-3', navigation
        ? '@container/nav-actions min-h-[46px] min-w-0 flex-1 justify-end border-b border-line pl-2'
        : 'min-h-14 px-3 sm:px-5 md:min-h-[46px]')}>
        <NavButton />
        {back && <BackButton label={back.label} onClick={back.onClick} />}
        {!navigation && (
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[16px] font-semibold tracking-tight">
              {tip ? (
                <span data-tip={tip} className="inline-block max-w-full truncate align-top">
                  {title}
                </span>
              ) : (
                title
              )}
            </h1>
            {sub && <div className="truncate text-[12.5px] text-fg-3">{sub}</div>}
          </div>
        )}
        {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
        <WorkspaceSearch />
      </div>
      {children && <div className="-mb-px px-2 sm:px-4">{children}</div>}
    </header>
  );
}
