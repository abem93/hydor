import { memo } from 'react';
import { Search } from 'lucide-react';
import { Wordmark } from '../../components/Logo';
import { tr } from '../../i18n/runtime';
import { MOD } from '../../lib/format';
import { go } from '../../lib/nav';
import { openPalette } from '../palette/CommandPalette';
import './WorkspaceBar.css';

export const WorkspaceBar = memo(function WorkspaceBar() {
  return (
    <nav className="workspace-bar" aria-label="Workspace" data-i18n="nav">
      <button type="button" aria-label="New session" className="workspace-brand" onClick={() => go('/')}>
        <Wordmark height={17} tide />
      </button>
      <button
        type="button"
        className="workspace-search"
        data-tip="search"
        aria-label="Search Hydor"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        title={`${tr('Search Hydor')} (${MOD}K)`}
        onClick={openPalette}
      >
        <Search size={19} aria-hidden />
      </button>
    </nav>
  );
});
