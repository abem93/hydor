// The same grouped topics in the desktop column and in a picker whenever the column is hidden.
import { useEffect, useRef } from 'react';
import type { GuideTopic } from '@shared/guide';
import { ChevronDown, Keyboard, ListFilter } from 'lucide-react';
import { tr } from '../../i18n/runtime';
import { GROUPS, lookOf, ordered } from './topics';

interface Places {
  topics: GuideTopic[] | null;
  current: string | null;
  onHome: () => void;
  onOpen: (t: string) => void;
}

function groupsOf(topics: GuideTopic[] | null) {
  const list = ordered(topics ?? []);
  return GROUPS.map((g) => ({ ...g, topics: list.filter((t) => lookOf(t.id).group === g.id) })).filter((g) => g.topics.length);
}

export function TopicPicker({ topics, current, onHome, onOpen }: Places) {
  return (
    <label className="relative flex h-10 max-w-[40%] min-w-0 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-sidebar px-2.5 text-[13px] font-medium text-fg-2 hover:bg-bg-2 focus-within:ring-2 focus-within:ring-accent md:h-8.5">
      <ListFilter size={15} className="hidden shrink-0 min-[390px]:block" />
      <span className="truncate">Topics</span>
      <ChevronDown size={13} className="shrink-0 text-fg-3" />
      <select
        aria-label="All topics"
        value={current ?? ''}
        onChange={(e) => (e.target.value ? onOpen(e.target.value) : onHome())}
        className="absolute inset-0 h-full w-full cursor-pointer text-[16px] opacity-0"
      >
        <option value="">Keyboard shortcuts</option>
        {groupsOf(topics).map((g) => (
          <optgroup key={g.id} label={tr(g.title)}>
            {g.topics.map((t) => (
              <option key={t.id} value={t.id} translate="no">{t.title}</option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

export function HelpPlaces({ topics, current, onHome, onOpen }: Places) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    nav.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [current, !!topics]); // eslint-disable-line react-hooks/exhaustive-deps
  const row = (t?: GuideTopic) => {
    const Icon = t ? lookOf(t.id).icon : Keyboard;
    const active = (t?.id ?? null) === current;
    return (
      <button
        key={t?.id ?? 'home'}
        data-nav-row
        title={t ? lookOf(t.id).blurb ?? t.summary : 'Help home'}
        aria-current={active ? 'page' : undefined}
        onClick={t ? () => onOpen(t.id) : onHome}
        className="flex items-center text-left wrap-anywhere"
      >
        <Icon data-nav-icon />
        {t ? <span translate="no" className="min-w-0">{t.title}</span> : 'Keyboard shortcuts'}
      </button>
    );
  };
  return (
    <nav ref={nav} aria-label="Topics in Help" className="space-y-4">
      {groupsOf(topics).map((g, index) => (
        <section key={g.id}>
          <h2 data-nav-group className="mb-1 px-2.5 wrap-anywhere">{g.title}</h2>
          <div className="space-y-0.5">
            {index === 0 && row()}
            {g.topics.map(row)}
          </div>
        </section>
      ))}
    </nav>
  );
}
