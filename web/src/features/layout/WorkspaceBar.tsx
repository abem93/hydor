import { Search } from 'lucide-react';
import { useIsMobile } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { MOD } from '../../lib/format';
import { useIsAdmin } from '../../lib/store';
import { openPalette } from '../palette/CommandPalette';

/** The desktop search action shares the page's toolbar. The phone drawer and scoped rail have their own entry. */
export function WorkspaceSearch() {
  const mobile = useIsMobile();
  const admin = useIsAdmin();
  if (mobile || !admin) return null;
  return (
    <button
      type="button"
      className="workspace-search grid size-[34px] shrink-0 place-items-center rounded-lg text-fg-2 transition-colors hover:bg-bg-2 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
      data-tip="search"
      data-i18n="nav"
      aria-label="Search Hydor"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+k Meta+k"
      title={`${tr('Search Hydor')} (${MOD}K)`}
      onClick={openPalette}
    >
      <Search size={18} aria-hidden />
    </button>
  );
}
