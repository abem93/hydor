// The same grouped topics in the desktop column and in a picker whenever the column is hidden.
import { useEffect, useRef } from 'react';
import type { GuideTopic } from '@shared/guide';
import { ChevronDown, Keyboard, ListFilter } from 'lucide-react';
import { cx } from '../../components/ui';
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
        title={t ? lookOf(t.id).blurb ?? t.summary : 'Help home'}
        aria-current={active ? 'page' : undefined}
        onClick={t ? () => onOpen(t.id) : onHome}
        className={cx(
          'flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] leading-snug [overflow-wrap:anywhere] transition-colors',
          active ? 'bg-accent-soft font-medium text-fg ring-1 ring-accent/15 ring-inset' : 'text-fg-2 hover:bg-bg-2 hover:text-fg',
        )}
      >
        <Icon size={16} className={cx('shrink-0', active ? 'text-accent' : 'text-fg-3')} />
        {t ? <span translate="no" className="min-w-0">{t.title}</span> : 'Keyboard shortcuts'}
      </button>
    );
  };
  return (
    <nav ref={nav} aria-label="Topics in Help" className="divide-y divide-line">
      {groupsOf(topics).map((g, index) => (
        <section key={g.id} className="space-y-0.5 py-4 first:pt-2">
          <h2 className="px-2.5 pb-1.5 text-[13px] font-semibold text-fg-2">{g.title}</h2>
          {index === 0 && row()}
          {g.topics.map(row)}
        </section>
      ))}
    </nav>
  );
}
