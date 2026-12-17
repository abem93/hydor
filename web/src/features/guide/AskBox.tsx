// The field stays in the toolbar. Results use the reading area so they fit even beside the answer panel.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { CornerDownLeft, Search, Sparkles, X } from 'lucide-react';
import type { GuideTopic } from '@shared/guide';
import { cx, IconButton } from '../../components/ui';
import { toastError } from '../../lib/store';
import { askAgent, useAskRun } from './ask';
import { searchGuide } from './search';
import { lookOf } from './topics';

export function useGuideSearch(topics: GuideTopic[] | null, topic: string | undefined, onOpen: (t: string, s?: string) => void) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const run = useAskRun();
  const input = useRef<HTMLInputElement>(null);
  const text = q.trim();
  const found = useMemo(() => (topics && text ? searchGuide(topics, text) : []), [topics, text]);
  const change = (value: string) => {
    setQ(value);
    setSel(0);
  };
  const clear = () => change('');
  const suggest = (question: string) => {
    change(question);
    input.current?.focus();
  };
  useEffect(() => {
    if (text) document.getElementById('guide-result-' + sel)?.scrollIntoView({ block: 'nearest' });
  }, [sel, text]);
  useEffect(() => {
    // Links from the palette and the answer panel can also open a section in the current topic.
    const reset = () => setQ('');
    window.addEventListener('hydor:hash', reset);
    window.addEventListener('hashchange', reset);
    return () => {
      window.removeEventListener('hydor:hash', reset);
      window.removeEventListener('hashchange', reset);
    };
  }, []);

  const ask = () => {
    if (!text) return;
    askAgent(text, run, topic).catch(toastError);
    clear();
    input.current?.blur();
  };
  const pick = (i: number) => {
    const f = found[i - 1];
    if (i === 0) return ask();
    if (f) {
      clear();
      input.current?.blur();
      onOpen(f.topic.id, f.id);
    }
  };
  const key = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (text && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      setSel((s) => Math.max(0, Math.min(found.length, s + (e.key === 'ArrowDown' ? 1 : -1))));
    } else if (text && e.key === 'Enter') {
      e.preventDefault();
      pick(sel);
    } else if (e.key === 'Escape') {
      if (q) clear();
      else input.current?.blur();
    }
  };

  const field = (
    <div data-tip={topic ? undefined : 'ask'} className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-line-2 bg-sidebar pr-1 pl-2.5 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15 md:h-8.5">
      <Search size={15} className="shrink-0 text-fg-3" />
      <input
        ref={input}
        role="combobox"
        aria-expanded={!!text}
        aria-controls={text ? 'guide-results' : undefined}
        aria-activedescendant={text ? 'guide-result-' + sel : undefined}
        aria-autocomplete="list"
        aria-label="Search the guide"
        placeholder="Search the guide"
        value={q}
        onChange={(e) => change(e.target.value)}
        onKeyDown={key}
        enterKeyHint="send"
        className="min-w-0 flex-1 bg-transparent text-[16px] text-ellipsis outline-none placeholder:text-fg-3 max-[390px]:placeholder:text-[13px] md:text-[13.5px]"
      />
      {q && (
        <IconButton label="Clear" size="sm" onClick={() => suggest('')}>
          <X size={14} />
        </IconButton>
      )}
    </div>
  );

  const row = (i: number) => ({
    id: 'guide-result-' + i,
    role: 'option',
    'aria-selected': sel === i,
    onClick: () => pick(i),
    className: cx('flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors', sel === i ? 'bg-accent-soft' : 'hover:bg-bg-2'),
  });
  const results = text && (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="@container mx-auto max-w-[820px] px-3 py-4 sm:px-6">
        <div role="listbox" id="guide-results" aria-label="Search results">
          <button {...row(0)}>
            <Sparkles size={17} className="shrink-0 text-accent" />
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-medium">Ask an agent</span>
              <span translate="no" className="block truncate text-[13px] text-fg-2">“{text}”</span>
            </span>
            {sel === 0 && <span className="hidden shrink-0 items-center gap-1 text-[12px] text-fg-2 md:flex"><CornerDownLeft size={13} /> Enter</span>}
          </button>
          {found.length > 0 && <div role="presentation" className="px-3 pt-4 pb-2 text-[13px] font-semibold text-fg-2">In the guide</div>}
          {found.map((f, i) => {
            const Icon = lookOf(f.topic.id).icon;
            return (
              <button key={f.topic.id + '#' + f.id} {...row(i + 1)}>
                <Icon size={17} className="shrink-0 text-accent" />
                <span translate="no" className="min-w-0 flex-1">
                  <span className="block text-[12px] text-fg-3">{f.topic.title}</span>
                  <span className="block text-[14px] font-medium">{f.title}</span>
                  <span className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-fg-2">{f.snippet}</span>
                </span>
              </button>
            );
          })}
        </div>
        {!found.length && <p role="status" className="px-3 py-4 text-[13px] text-fg-3">Nothing in the guide uses those words. An agent can still answer: press Enter.</p>}
      </div>
    </div>
  );
  return { field, results, clear, suggest, ask };
}
