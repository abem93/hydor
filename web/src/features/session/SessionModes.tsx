import { Activity, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Inbox, PanelsTopLeft, SquarePen, X } from 'lucide-react';
import { useHistoryState } from 'wouter/use-browser-location';
import { AgentIcon } from '../../components/AgentIcon';
import { IconButton, Segmented } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { machineKey } from '../../lib/machine';
import { go, openSession } from '../../lib/nav';
import { useCurrentUser, useSessions } from '../../lib/store';
import { NavButton } from '../layout/PageHeader';
import { StatusDot } from '../sessions/SessionList';
import { sessionStatus } from '../workspace/handoffs';
import { ReviewPane } from './ReviewPane';
import './SessionModes.css';

type Mode = 'focus' | 'review';
const MAX_TABS = 12;

// Review replaces the normal sidebar with its own project list. Store the mode on this history
// entry so Back and Reload restore it while a new session link always opens its conversation.
export function useSessionLayout() {
  const user = useCurrentUser();
  const storage = machineKey(`wa.sessionMode.${user?.id ?? ''}`);
  const entry = useHistoryState<{ sessionReview?: string } | null>();
  return { storage, review: entry?.sessionReview === storage };
}

// Keep just the keys, separate from the file tabs so opening a conversation never displaces an editor.
function tabKeys(storage: string, current: string): string[] {
  try {
    const keys: unknown = JSON.parse(localStorage.getItem(storage) ?? '[]');
    if (Array.isArray(keys)) {
      const tabs = [...new Set(keys.filter((k): k is string => typeof k === 'string'))].slice(-MAX_TABS);
      return tabs.includes(current) ? tabs : [...tabs, current].slice(-MAX_TABS);
    }
  } catch {}
  return [current];
}

function SessionTabs({ storage, current, onEmpty }: { storage: string; current: string; onEmpty: () => void }) {
  const [keys, setKeys] = useState(() => tabKeys(storage, current));
  const byKey = useSessions((s) => s.byKey);
  // Only show summaries this account already has. Never fetch a session on the strength of a saved key.
  const tabs = keys.map((key) => byKey[key]).filter((s) => s?.key && (!s.archived || s.key === current));
  const known = byKey[current]?.key === current;
  const track = useRef<HTMLElement>(null);
  const save = (next: string[]) => {
    try {
      localStorage.setItem(storage, JSON.stringify(next));
    } catch {}
  };
  useLayoutEffect(() => {
    if (known) save(keys);
  }, [known, keys, storage]);

  useLayoutEffect(() => {
    const strip = track.current;
    const active = strip?.querySelector<HTMLElement>('[aria-current]')?.parentElement;
    if (!strip || !active) return;
    const reveal = () => active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    reveal();
    const resize = new ResizeObserver(reveal);
    resize.observe(strip);
    resize.observe(active);
    return () => resize.disconnect();
  }, [current, known, tabs.length]);

  function close(index: number) {
    const key = tabs[index].key;
    const rest = keys.filter((k) => k !== key);
    if (key !== current) return setKeys(rest);
    save(rest);
    const next = tabs[index + 1] ?? tabs[index - 1];
    if (next) openSession(next.key);
    else onEmpty();
  }

  return (
    <nav ref={track} aria-label="Open sessions" className="session-tabs"
      onWheel={(e) => {
        if (!e.deltaX && !e.ctrlKey && !e.shiftKey) e.currentTarget.scrollLeft += e.deltaY;
      }}
    >
      {tabs.map((s, index) => (
        <div className="session-tab" key={s.key} onAuxClick={(e) => e.button === 1 && close(index)}>
          <button type="button" aria-current={s.key === current ? 'page' : undefined} title={s.title} translate="no"
            onClick={() => s.key !== current && openSession(s.key)}>
            <AgentIcon agent={s.agent} name={s.acpName} size={14} />
            <span className="truncate">{s.title}</span>
            <StatusDot s={s} className="size-1.5" />
          </button>
          <IconButton type="button" size="sm" label="Close tab" aria-label={`${tr('Close tab')} · ${s.title}`} onClick={() => close(index)}>
            <X size={13} />
          </IconButton>
        </div>
      ))}
    </nav>
  );
}

export function SessionModes({ sessionKey, children }: { sessionKey: string; children: ReactNode }) {
  const user = useCurrentUser();
  const { storage, review } = useSessionLayout();
  const selection = useRef(sessionKey);
  const needs = useSessions((state) => {
    let n = 0;
    for (const key of state.order) {
      const s = state.byKey[key];
      if (!s.archived && !s.subagentOf && sessionStatus(s) === 'needs') n++;
    }
    return n;
  });

  function choose(mode: Mode) {
    if (mode === 'focus' && selection.current !== sessionKey) return openSession(selection.current);
    history.replaceState({ ...history.state, sessionReview: mode === 'review' ? storage : undefined }, '');
  }

  return (
    <div className="session-modes flex h-full min-h-0 flex-col">
      <div className="session-mode-bar">
        <Segmented<Mode>
          size="sm"
          label="Session view"
          value={review ? 'review' : 'focus'}
          onChange={choose}
          options={[
            { value: 'focus', icon: <PanelsTopLeft size={14} />, label: 'Focus' },
            {
              value: 'review',
              icon: <Inbox size={14} />,
              label: <><span>Review</span>{needs > 0 && <span className="session-mode-count tnum" title={tr('Needs you')}>{needs}</span>}</>,
            },
          ]}
        />
        {review ? (
          <>
            <NavButton />
            {(!user || user.role === 'admin' || user.capabilities.canUseAgents) && (
              <IconButton className="review-new ml-auto" label="New session" onClick={() => go('/')}><SquarePen size={17} /></IconButton>
            )}
          </>
        ) : <SessionTabs key={storage} storage={`${storage}.tabs`} current={sessionKey} onEmpty={() => choose('review')} />}
      </div>
      {/* Activity keeps the draft and scroll position but disconnects the conversation's window shortcuts. */}
      <Activity mode={review ? 'hidden' : 'visible'}>
        <div className="session-mode-body min-h-0 flex-1">{children}</div>
      </Activity>
      {review && (
        <div className="session-mode-body min-h-0 flex-1">
          <ReviewPane sessionKey={sessionKey} onSelect={(key) => { selection.current = key; }} onFocus={() => choose('focus')} />
        </div>
      )}
    </div>
  );
}
