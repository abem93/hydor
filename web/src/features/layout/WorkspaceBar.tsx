import { memo, useLayoutEffect, useRef } from 'react';
import { Bot, CalendarClock, Folder, MessagesSquare, Moon, Search, Sun, Workflow } from 'lucide-react';
import { useLocation } from 'wouter';
import { Wordmark } from '../../components/Logo';
import { tr } from '../../i18n/runtime';
import { sessionStatus } from '../workspace/handoffs';
import { MOD } from '../../lib/format';
import { go } from '../../lib/nav';
import { useSessions, useUI } from '../../lib/store';
import { activeBase, switchTheme } from '../../lib/theme';
import { filesPlace } from '../files/place';
import { openPalette } from '../palette/CommandPalette';
import { columnOf } from './column';
import { openLastSession } from './Rail';
import './WorkspaceBar.css';

const sections = [
  { title: 'Sessions', path: '/', icon: MessagesSquare },
  { title: 'Team', path: '/team', icon: Bot },
  { title: 'Plans', path: '/plans', icon: Workflow },
  { title: 'Files', path: '/files', icon: Folder },
];

function toggleTheme() {
  useUI.getState().set({ theme: activeBase() === 'dark' ? 'light' : 'dark' });
  switchTheme();
}

// A child keeps its parent active. Count the conversation only once.
function WorkingCount() {
  const count = useSessions((s) => {
    const now = Date.now();
    let n = 0;
    for (const key of s.order) {
      const item = s.byKey[key];
      if (item && !item.subagentOf && !item.archived && !(item.snoozedUntil && item.snoozedUntil > now) && sessionStatus(item) === 'working') n++;
    }
    return n;
  });
  if (!count) return null;
  return (
    <button className="workspace-running" type="button" onClick={() => go('/team')} title="Team">
      <span aria-hidden="true"><i /><i /><i /><i /></span>
      <span>{count} working</span>
    </button>
  );
}

export const WorkspaceBar = memo(function WorkspaceBar() {
  const [loc] = useLocation();
  const current = columnOf(loc) === 'sessions' ? '/' : loc === '/file' || loc === '/search' ? '/files' : loc;
  const tabs = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = tabs.current!;
    const place = () => {
      const tab = root.querySelector<HTMLElement>('[aria-current]');
      root.style.setProperty('--tab-x', (tab?.offsetLeft ?? 0) + 'px');
      root.style.setProperty('--tab-width', (tab?.offsetWidth ?? 0) + 'px');
    };
    place();
    const resize = new ResizeObserver(place);
    for (const child of root.querySelectorAll('button')) resize.observe(child);
    return () => resize.disconnect();
  }, [current]);
  return (
    <nav className="workspace-bar" aria-label="Workspace" data-i18n="nav">
      <button type="button" aria-label="New session" className="workspace-brand" onClick={() => go('/')}>
        <Wordmark height={17} tide />
      </button>
      <div ref={tabs} className="workspace-tabs">
        {sections.map(({ path, title, icon: Icon }) => (
          <button key={path} type="button" aria-current={current === path ? 'page' : undefined}
            title={tr(title)} onClick={() => {
              if (path === '/') {
                useUI.getState().set({ sideOpen: true });
                if (current !== '/') openLastSession();
              } else if (current !== path) go(path === '/files' ? filesPlace() : path);
            }}>
            <Icon size={16} /><span>{tr(title)}</span>
          </button>
        ))}
      </div>
      <div className="workspace-search">
        <button type="button" onClick={openPalette} data-tip="search" aria-label="Search Hydor" aria-keyshortcuts="Control+k Meta+k">
          <Search size={16} /><span>Search Hydor</span><kbd translate="no">{MOD}K</kbd>
        </button>
      </div>
      <WorkingCount />
      <button type="button" className="workspace-schedules" onClick={() => go('/agents/schedules')} title="Schedules"
        aria-label="Schedules" aria-current={loc === '/agents/schedules' ? 'page' : undefined}>
        <CalendarClock size={17} /><span>Schedules</span>
      </button>
      <button type="button" aria-label="Switch between light and dark" title="Switch between light and dark" onClick={toggleTheme}>
        <Sun size={17} className="hidden dark:block" /><Moon size={17} className="dark:hidden" />
      </button>
    </nav>
  );
});
