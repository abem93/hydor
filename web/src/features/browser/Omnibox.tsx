// The box in the bar: search, open, ask, or tell an agent what to do. What you type is completed in place, and a list
// under it offers your open tabs, bookmarks and history, what you typed as an address, the search engine's suggestions
// and, last, asking about the page you are on (or having an agent do it there, when Do is picked in Ask) and asking an agent.
// Enter opens the one marked (or what you typed), Tab or → takes the completion, Shift+Delete forgets a page of your
// history. At rest it shows the address as its site and the rest. What you typed stays while the window is behind another;
// a click into the page ends it, as in any browser. A padlock opens what the page's site may do; a chip
// shows a zoom other than the default; a shield shows the ads blocked on the page and opens the ad blocker's popover; a star
// bookmarks the page.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Bot, ChevronDown, Clock, FileText, Globe, Info, Lock, LockOpen, MessageSquare, PanelTop, Search, SlidersHorizontal, Sparkles, Star, WandSparkles, X } from 'lucide-react';
import { matchShortcut, type BrowserTab, type Suggestion } from '@shared/browser';
import { MOD } from '../../lib/format';
import { tr } from '../../i18n/runtime';
import { cx, Kbd } from '../../components/ui';
import { ago } from '../../lib/format';
import { askAgent, desktopBrowser, ENGINE_NAMES, forgetAddress, goTo, isWebPage, shownAddress, suggest, switchTab, useTabState, usePrefs, zoomPercent } from './browsing';
import { AdBlockButton } from './AdBlock';
import { canDoOn, useAskMode, type AskMode } from './BrowserAsk';
import { fitRows } from './omniboxFit';
import { PageChips, useChipUI } from './PageChips';
import { PrivateChip } from './Private';
import { ReaderButtons } from './Reader';
import { connectionOf, SiteInfo } from './SiteInfo';
import { TranslateButton, useTranslateUI } from './Translate';

/** One row of the list. */
interface Row {
  id: string;
  kind: Suggestion['kind'] | 'ask' | 'askpage' | 'shortcut';
  /** Its main words, and the address under them. */
  title: string;
  url?: string;
  /** For a tab: which one. For a search, a shortcut or asking: the words. */
  tab?: string;
  text?: string;
  /** Found by what it is about, not by the words typed: nothing in it is marked. */
  meaning?: boolean;
  /** For a page you read (Remember what pages say): the line of it that matched, and when you read it. */
  passage?: string;
  readAt?: number;
}

const ROW = 34;
/** A page you read has a second line, the passage that matched. */
const PAGE_ROW = 52;
const stripScheme = (x: string) => x.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^www\./i, '');
const escapeRe = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Text with the typed words in bold. */
function Marked({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${words.map(escapeRe).join('|')})`, 'ig'));
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <b key={i} className="font-semibold text-fg">
            {p}
          </b>
        ) : (
          p
        ),
      )}
    </>
  );
}

const ICONS: Record<Row['kind'], typeof Globe> = { tab: PanelTop, bookmark: Star, history: Clock, page: FileText, url: Globe, search: Search, ask: Sparkles, askpage: Sparkles, shortcut: Search };

/** An address as its site and the rest of it (what the box shows at rest); an address that is not a web one is all one. */
function splitAddress(url: string): { site: string; rest: string } {
  try {
    const u = new URL(url);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return { site: shownAddress(url), rest: '' };
    const rest = `${u.pathname === '/' ? '' : u.pathname}${u.search}${u.hash}`;
    return { site: u.host.replace(/^www\./, ''), rest };
  } catch {
    return { site: shownAddress(url), rest: '' };
  }
}

/** A single request can override what the address bar normally does. Go keeps all completions and shortcuts. */
type Action = 'go' | 'search' | AskMode;
const actions = {
  go: { label: 'Go', icon: Globe, hint: 'Search, open, ask, or tell an agent what to do' },
  search: { label: 'Search', icon: Search, hint: 'Search the web' },
  ask: { label: 'Ask', icon: MessageSquare, hint: 'Your question about this page' },
  do: { label: 'Delegate', icon: Bot, hint: 'What the agent should do on this page' },
};

export function Omnibox({
  inputRef,
  tab,
  starred,
  canStar,
  onStar,
  compact,
  extraTools,
  onAskPage,
}: {
  inputRef: React.RefObject<HTMLInputElement | null>;
  tab?: BrowserTab;
  starred: boolean;
  canStar: boolean;
  onStar: () => void;
  compact: boolean;
  extraTools?: React.ReactNode;
  onAskPage: (question: string, mode: AskMode) => void;
}) {
  const url = tab?.url ?? '';
  const [action, setAction] = useState<Action>('go');
  const [more, setMore] = useState(false);
  const chip = useChipUI((s) => s.open);
  const translating = useTranslateUI((s) => s.at === 'bar');
  const showTools = !compact || more || !!chip || translating;
  const picker = useRef<HTMLSelectElement>(null);
  const submit = useRef<HTMLButtonElement>(null);
  const mode = useAskMode((s) => s.mode);
  const canAsk = !tab?.private && isWebPage(url);
  const canDo = !tab?.private && canDoOn(url);
  const offerPage = mode === 'do' ? canDo : canAsk;
  const request = action === 'ask' || action === 'do';
  const ActionIcon = actions[action].icon;
  const list = useId();
  const [typed, setTyped] = useState('');
  const [completion, setCompletion] = useState('');
  const [editing, setEditing] = useState(false);
  // You changed the text (not only clicked into the bar): the list has something to offer.
  const [dirty, setDirty] = useState(false);
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<{ q: string; items: Suggestion[]; inline?: string } | null>(null);
  // The row the keys marked (-1: none), and the one the mouse is over (it only lights up; the text stays what you typed).
  const [sel, setSel] = useState(-1);
  const [hover, setHover] = useState(-1);
  const [info, setInfo] = useState(false);
  const noInline = useRef(false);
  // The window went behind another while you were in the box: it is still the page's focused element and keeps what you
  // typed, and goes on from there when the window comes back (the focus it gets then is not a new start).
  const held = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const lock = useRef<HTMLButtonElement>(null);
  const [at, setAt] = useState<{ left: number; top: number; width: number; room: number } | null>(null);
  const prefs = usePrefs((s) => s.prefs);
  const zoom = useTabState((s) => (tab ? s.byTab[tab.id]?.zoom : undefined));
  const percent = zoom ? zoomPercent(zoom) : 100;
  const usual = zoomPercent(prefs?.zoom ?? 1);
  const q = typed.trim();

  // The list, for what is typed: what you typed first (as a search, unless it is an address), then what was found.
  const rows = useMemo<Row[]>(() => {
    if (!q || request) return [];
    const found = result?.q === q ? result.items : [];
    const out: Row[] = [];
    const lower = q.toLowerCase();
    if (action === 'search') {
      out.push({ id: 'typed', kind: 'search', title: q, text: q });
      found.forEach((i, n) => {
        if (i.kind === 'search' && i.text.toLowerCase() !== lower) out.push({ id: `s${n}`, kind: 'search', title: i.text, text: i.text });
      });
      return out.slice(0, Math.max(1, Math.floor(((at?.room ?? 440) - 12) / ROW)));
    }
    // A site's shortcut and words ("yt lofi") come first: searching that site.
    const hit = matchShortcut(prefs?.shortcuts ?? [], q);
    if (hit) out.push({ id: 'shortcut', kind: 'shortcut', title: hit.words, url: hit.url, text: hit.shortcut.name });
    if (!found.some((i) => i.kind === 'url') && !found.some((i) => i.kind === 'search' && i.text.toLowerCase() === lower)) out.push({ id: 'typed', kind: 'search', title: q, text: q });
    found.forEach((i, n) => {
      if (i.kind === 'search') out.push({ id: `s${n}`, kind: 'search', title: i.text, text: i.text });
      else if (i.kind === 'tab') out.push({ id: `t${i.tab}`, kind: 'tab', title: i.title || i.url, url: i.url, tab: i.tab });
      else if (i.kind === 'page') out.push({ id: `r${n}`, kind: 'page', title: i.title || i.url, url: i.url, passage: i.passage, readAt: i.readAt });
      else out.push({ id: `${i.kind[0]}${n}`, kind: i.kind, title: i.title || i.url, url: i.url, ...('meaning' in i && i.meaning ? { meaning: true } : {}) });
    });
    // As many as fit on the screen without scrolling, some of your pages and some of the engine's among them; asking an agent stays last.
    const fit = Math.max(2, Math.floor(((at?.room ?? 440) - 12) / ROW));
    const tail: Row[] = [];
    if (offerPage) tail.push({ id: 'askpage', kind: 'askpage', title: q, text: q });
    tail.push({ id: 'ask', kind: 'ask', title: q, text: q });
    // A page you read takes a row and a half.
    const taller = Math.ceil(out.filter((r) => r.kind === 'page').length / 2);
    return [...fitRows(out, Math.max(1, fit - tail.length - taller)), ...tail];
  }, [q, result, prefs?.shortcuts, at?.room, action, request, offerPage]);
  const words = useMemo(() => q.split(/\s+/).filter((w) => w.length > 0), [q]);
  const fill = (r: Row) => (r.kind === 'ask' || r.kind === 'askpage' || r.kind === 'search' ? (r.text ?? '') : r.kind === 'shortcut' ? q : shownAddress(r.url));
  const row = sel >= 0 ? rows[sel] : undefined;
  const value = !editing ? shownAddress(url) : row ? fill(row) : typed + completion;

  // Asks for suggestions a moment after typing stops; an answer to words no longer typed is dropped.
  useEffect(() => {
    // Questions and agent instructions never go to the search suggestions service.
    if (!dirty || !q || request) return setResult(null);
    const ctl = new AbortController();
    const t = window.setTimeout(() => {
      suggest(q, ctl.signal).then(
        (r) => {
          if (ctl.signal.aborted) return;
          setResult({ q, items: r.items, inline: r.inline });
          // Completes in place when the caret is at the end and you are not deleting.
          const el = inputRef.current;
          if (action !== 'go' || noInline.current || !r.inline || !el || document.activeElement !== el || el.selectionStart !== typed.length || el.selectionEnd !== typed.length) return;
          const a = stripScheme(typed);
          const b = stripScheme(r.inline);
          if (a && b.length > a.length && b.toLowerCase().startsWith(a.toLowerCase())) setCompletion(b.slice(a.length));
        },
        () => {},
      );
    }, 80);
    return () => {
      window.clearTimeout(t);
      ctl.abort();
    };
  }, [typed, dirty, action]); // eslint-disable-line react-hooks/exhaustive-deps

  // The completed part shows selected after the caret.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (completion && el && document.activeElement === el && sel < 0) el.setSelectionRange(typed.length, typed.length + completion.length);
  }, [completion, typed, sel, inputRef]);

  // Where the list goes: under the bar, as wide, with the room below it.
  useLayoutEffect(() => {
    if (!open) return setAt(null);
    const place = () => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const width = Math.min(window.innerWidth - 16, Math.max(r.width, 350));
      setAt({ left: Math.min(r.left, window.innerWidth - width - 8), top: r.bottom + 4, width, room: window.innerHeight - r.bottom - 16 });
    };
    place();
    const sizes = new ResizeObserver(place);
    if (box.current) sizes.observe(box.current);
    window.addEventListener('resize', place);
    return () => {
      sizes.disconnect();
      window.removeEventListener('resize', place);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setSel(-1);
    setHover(-1);
  };
  const finish = () => {
    close();
    held.current = false;
    setAction('go');
    setEditing(false);
    setDirty(false);
    setCompletion('');
    inputRef.current?.blur();
  };
  // A request belongs only to the page it was typed for.
  useLayoutEffect(() => {
    if (action !== 'go') finish();
    setMore(false);
  }, [tab?.id, url]); // eslint-disable-line react-hooks/exhaustive-deps
  // In the desktop app, your tab's page took the keys (you clicked into it): the box lets go, as in any browser. This page
  // hears it from the app, since to it that looks the same as the window going behind another.
  useEffect(() => desktopBrowser()?.onPageFocus?.(() => document.activeElement === inputRef.current && finish()), []); // eslint-disable-line react-hooks/exhaustive-deps
  // The page takes the keyboard after an address is opened, as in any browser.
  const toPage = (id?: string) => id && void desktopBrowser()?.focus(id);
  const choose = (r: Row | undefined, inNew: boolean) => {
    const text = (typed + completion).trim();
    finish();
    if (action === 'ask' || action === 'do') {
      if (q && (action === 'do' ? canDo : canAsk)) onAskPage(q, action);
      return;
    }
    if (r?.kind === 'tab' && r.tab && !inNew) return void switchTab(r.tab).then(() => toPage(r.tab));
    if (r?.kind === 'ask') return void askAgent(r.text ?? text);
    if (r?.kind === 'askpage') return onAskPage(r.text ?? text, mode);
    const target = r ? (r.kind === 'search' ? r.text : r.url) : text;
    if (!target) return;
    // A search row (what you typed, or the engine's suggestion) whose words start with a shortcut is searched with your engine, not taken for the shortcut.
    const plain = action === 'search' || (r?.kind === 'search' && !!matchShortcut(prefs?.shortcuts ?? [], target));
    void goTo(target, { ...(inNew ? { newTab: true, ...(tab?.private ? { private: true } : {}) } : { tab: tab?.id }), ...(plain ? { plain: true } : {}) }).then(() => !inNew && toPage(tab?.id));
  };
  const take = () => {
    setTyped(typed + completion);
    setCompletion('');
    noInline.current = true;
  };

  const shown = splitAddress(url);
  // At rest (not being typed in) an address shows as its site and the rest; the input is still there to click into.
  const atRest = !editing && !!url && url !== 'about:blank';
  const kind = connectionOf(url);
  const secure = kind === 'secure';

  // On small windows the same controls expand in flow above the native view.
  const tools = (
    <div className={cx('min-w-0 items-center', compact ? 'order-last w-full flex-wrap gap-1 px-1 pt-1' : 'max-w-[48%]', showTools ? 'flex' : 'hidden')}>
      {percent !== usual && tab && (
        <button
          aria-label={`Back to ${usual} %`}
          title={`Back to ${usual} %`}
          onClick={() => void desktopBrowser()?.zoom(tab.id, 'reset').then((z) => useTabState.setState((s) => ({ byTab: { ...s.byTab, [tab.id]: { ...s.byTab[tab.id], zoom: z } } })))}
          className="tnum mx-0.5 flex h-6 shrink-0 items-center rounded-full bg-bg-3 px-2 text-[11.5px] text-fg-2 hover:text-fg"
        >
          {percent}%
        </button>
      )}
      {tab && <AdBlockButton tab={tab} />}
      {tab && <TranslateButton tab={tab} />}
      {tab && <ReaderButtons tab={tab} />}
      {tab && <PageChips tab={tab} lock={lock} compact={compact} editing={editing} />}
      <button
        aria-label={starred ? 'Remove the bookmark' : 'Bookmark this page'}
        title={starred ? 'Remove the bookmark' : 'Bookmark this page'}
        disabled={!canStar}
        onClick={onStar}
        className="mr-1 ml-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-fg-3 hover:bg-bg-3 hover:text-fg disabled:pointer-events-none disabled:opacity-40"
      >
        <Star size={15} className={cx(starred && 'fill-warn text-warn')} />
      </button>
      {extraTools}
    </div>
  );

  return (
    <>
      <div ref={box} data-tip="own-browser" className={cx('flex h-9 min-w-0 flex-1 items-center rounded-[10px] border border-line-2 bg-bg transition-shadow focus-within:border-accent/70 focus-within:ring-2 focus-within:ring-accent/10', editing && 'max-[500px]:absolute max-[500px]:inset-x-1 max-[500px]:z-10')}>
        {tab?.private && <PrivateChip compact={compact} />}
        <label className={cx('relative flex h-6 shrink-0 items-center gap-1.5 border-r border-line text-[12px] font-medium hover:text-accent', compact ? 'px-1.5' : 'px-2.5', action === 'go' ? 'text-fg-2' : 'text-accent')}>
          <ActionIcon size={14} />
          {!compact && <span>{actions[action].label}</span>}
          <ChevronDown size={12} className="max-[420px]:hidden" />
          <select
            ref={picker}
            aria-label="Address bar action"
            title={actions[action].label}
            value={action}
            onChange={(e) => {
              const next = e.target.value as Action;
              const draft = dirty ? typed : '';
              inputRef.current?.focus();
              setAction(next);
              setTyped(draft);
              setDirty(!!draft);
              setCompletion('');
              close();
            }}
            onBlur={(e) => { if (e.relatedTarget !== inputRef.current) finish(); }}
            className="absolute inset-0 h-full w-full cursor-pointer bg-bg text-fg opacity-0"
          >
            <option value="go">Go</option>
            <option value="search">Search</option>
            <option value="ask" disabled={!canAsk}>Ask</option>
            <option value="do" disabled={!canDo}>Delegate</option>
          </select>
        </label>
        {!request && url && url !== 'about:blank' && (
          <button
            ref={lock}
            aria-label="Site information"
            title={secure ? 'The connection is secure' : kind === 'insecure' ? 'Not secure' : 'Site information'}
            disabled={kind === 'other'}
            onClick={() => setInfo((i) => !i)}
            className={cx('ml-0.5 flex h-7 shrink-0 items-center gap-1 rounded-lg text-[12px] hover:bg-bg-3 disabled:pointer-events-none', compact ? 'w-6 justify-center' : 'px-1.5', info && 'bg-bg-3')}
          >
            {secure ? <Lock size={14} className="text-fg-2" /> : kind === 'insecure' ? <LockOpen size={14} className="text-warn" /> : <Info size={14} className="text-fg-3" />}
            {kind === 'insecure' && !editing && !compact && <span className="text-warn">Not secure</span>}
          </button>
        )}
        <div className="relative h-full min-w-0 flex-1">
          <input
            ref={inputRef}
            value={value}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            role="combobox"
            aria-expanded={open && rows.length > 0}
            aria-controls={open && rows.length ? list : undefined}
            aria-activedescendant={open && row ? `${list}-${sel}` : undefined}
            aria-autocomplete="both"
            onFocus={(e) => {
              // The keys came back with the window: the box goes on as you left it.
              if (held.current) return void (held.current = false);
              if (editing) return;
              setEditing(true);
              setTyped(shownAddress(url));
              setCompletion('');
              setDirty(false);
              e.target.select();
            }}
            onBlur={(e) => {
              if (e.relatedTarget && (e.relatedTarget === picker.current || e.relatedTarget === submit.current)) return;
              close();
              // Still the page's focused element: the page itself lost the keys, to another window or to your tab's page (which
              // the app says, above). The box keeps what you typed for when they come back, as in any browser; an older desktop
              // app does not say when your tab took them, so there the box lets go at once.
              if (document.activeElement === e.currentTarget) {
                const d = desktopBrowser();
                if (!d || d.onPageFocus) return void (held.current = true);
                e.currentTarget.blur();
              }
              held.current = false;
              setAction('go');
              setEditing(false);
              setDirty(false);
              setCompletion('');
            }}
            onChange={(e) => {
              const t = e.target.value;
              // Deleting keeps the completion off until you type something else.
              noInline.current = /^delete/.test((e.nativeEvent as InputEvent).inputType ?? '');
              setTyped(t);
              setCompletion('');
              setSel(-1);
              setDirty(true);
              setOpen(!request);
            }}
            onKeyDown={(e) => {
              const el = e.currentTarget;
              if (e.nativeEvent.isComposing) return;
              if (action !== 'go' && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
                // Ctrl+L explicitly returns to navigation, even while a task is being written.
                close();
                setAction('go');
                setDirty(false);
                setTyped(shownAddress(url));
                requestAnimationFrame(() => document.activeElement === el && el.select());
              } else if (e.key === 'Enter') {
                e.preventDefault();
                choose(row, e.altKey || e.ctrlKey || e.metaKey);
              } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (!rows.length) return;
                e.preventDefault();
                setOpen(true);
                setCompletion('');
                setHover(-1);
                setSel((s) => (e.key === 'ArrowDown' ? (s + 1 >= rows.length ? -1 : s + 1) : s - 1 < -1 ? rows.length - 1 : s - 1));
              } else if ((e.key === 'Tab' && !e.shiftKey && completion) || (e.key === 'ArrowRight' && completion && el.selectionStart === typed.length)) {
                e.preventDefault();
                take();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                if (open && (rows.length || completion)) {
                  close();
                  setCompletion('');
                } else finish();
              } else if (e.key === 'Delete' && e.shiftKey && row?.kind === 'history' && row.url) {
                e.preventDefault();
                const gone = row.url;
                void forgetAddress(gone).then(() => setResult((r) => r && { ...r, items: r.items.filter((i) => !(i.kind === 'history' && i.url === gone)) }));
                setSel(-1);
              } else if (e.key === 'Backspace' || e.key === 'Delete') noInline.current = true;
            }}
            placeholder={tr(actions[action].hint)}
            aria-label={tr('Address')}
            translate="no"
            // At rest its text is hidden under the site and the rest, which are shorter: a selection left in it must not show.
            className={cx('h-full w-full min-w-0 bg-transparent px-1.5 text-[14px] outline-none placeholder:text-fg-3 max-md:text-[16px]', atRest && 'text-transparent selection:bg-transparent')}
          />
          {atRest && (
            <div translate="no" aria-hidden className="pointer-events-none absolute inset-0 flex items-center overflow-hidden px-1.5 text-[13.5px] whitespace-nowrap">
              <span className="max-w-full shrink-0 truncate text-fg">{shown.site}</span>
              <span className="min-w-0 truncate text-fg-3">{shown.rest}</span>
            </div>
          )}
        </div>
        {editing && dirty && (
          <button
            ref={submit}
            type="button"
            aria-label={actions[action].label}
            title={actions[action].label}
            disabled={!q}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => choose(row, false)}
            onBlur={(e) => { if (e.relatedTarget !== inputRef.current) finish(); }}
            className="mr-1 grid size-7 shrink-0 place-items-center rounded-lg text-accent hover:bg-accent-soft disabled:opacity-40"
          >
            <ArrowRight size={16} />
          </button>
        )}
        {editing && (
          <button
            type="button"
            aria-label="Close"
            title="Close"
            onMouseDown={(e) => e.preventDefault()}
            onClick={finish}
            className="mr-1 hidden size-7 shrink-0 place-items-center rounded-lg text-fg-2 hover:bg-bg-2 max-[500px]:grid"
          >
            <X size={15} />
          </button>
        )}
        {compact && !editing && (
          <button
            aria-label="More actions"
            title="More actions"
            aria-expanded={showTools}
            onClick={() => setMore((v) => !v)}
            className={cx('mr-0.5 grid size-7 shrink-0 place-items-center rounded-lg hover:bg-bg-2', showTools ? 'bg-accent-soft text-accent' : 'text-fg-2')}
          >
            <SlidersHorizontal size={15} />
          </button>
        )}
        {!editing && !compact && <Kbd>{MOD}L</Kbd>}
        {!compact && tools}
        {tab && /^https?:/i.test(url) && <SiteInfo anchor={lock} open={info} onClose={() => setInfo(false)} tab={tab} compact={compact} />}
        {open && at && rows.length > 0 &&
          createPortal(
            <>
              {/* Over the page too: the app's native page is taken away while this is open, and a click on it closes the list. */}
              <div className="fixed inset-x-0 bottom-0 z-40" style={{ top: at.top }} onPointerDown={finish} aria-hidden />
              <div
                id={list}
                role="listbox"
                // The bar keeps the focus: a click on a row must not blur it before the row takes it.
                onMouseDown={(e) => e.preventDefault()}
                style={{ left: at.left, top: at.top, width: at.width }}
                className="fixed z-50 overflow-hidden rounded-xl border border-line bg-elevated p-1 shadow-lg"
              >
                {rows.map((r, i) => (
                  <RowView id={`${list}-${i}`} key={r.id} r={r} active={hover >= 0 ? i === hover : i === sel} words={words} engine={ENGINE_NAMES[prefs?.engine ?? 'google']} onHover={() => setHover(i)} onPick={(e) => choose(r, e.ctrlKey || e.metaKey || e.altKey)} />
                ))}
              </div>
            </>,
            document.body,
          )}
      </div>
      {compact && tools}
    </>
  );
}

function RowView({ id, r, active, words, engine, onHover, onPick }: { id: string; r: Row; active: boolean; words: string[]; engine: string; onHover: () => void; onPick: (e: React.MouseEvent) => void }) {
  // The page's row does what Ask does, as picked there: ask about the page, or have an agent do it there.
  const doing = useAskMode((s) => s.mode) === 'do';
  const Icon = r.kind === 'askpage' && doing ? WandSparkles : ICONS[r.kind];
  return (
    <div id={id} role="option" aria-selected={active} onMouseMove={onHover} onClick={onPick} style={{ height: r.kind === 'page' ? PAGE_ROW : ROW }} className={cx('flex cursor-default items-center gap-2.5 rounded-lg px-2.5 text-[13.5px]', active ? 'bg-bg-3' : '')}>
      <Icon size={15} className={cx('shrink-0', r.kind === 'ask' || r.kind === 'askpage' || r.kind === 'shortcut' ? 'text-accent' : 'text-fg-3')} />
      {r.kind === 'ask' ? (
        <span className="min-w-0 flex-1 truncate">
          Ask an agent: <span translate="no">“{r.title}”</span>
        </span>
      ) : r.kind === 'askpage' ? (
        doing ? (
          <span className="min-w-0 flex-1 truncate">
            Do it on this page: <span translate="no">“{r.title}”</span>
          </span>
        ) : (
          <span className="min-w-0 flex-1 truncate">
            Ask about this page: <span translate="no">“{r.title}”</span>
          </span>
        )
      ) : r.kind === 'shortcut' ? (
        // One sentence, translated whole (another language may put the site's name elsewhere).
        <span className="min-w-0 flex-1 truncate">
          {`Search ${r.text} for`} <span translate="no">“{r.title}”</span>
        </span>
      ) : r.kind === 'search' ? (
        <>
          <span translate="no" className="min-w-0 flex-1 truncate">
            <Marked text={r.title} words={words} />
          </span>
          {r.id === 'typed' && <span className="shrink-0 text-[12px] text-fg-3">Search {engine}</span>}
        </>
      ) : r.kind === 'page' ? (
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
          <div className="flex min-w-0 items-baseline gap-2.5">
            <span translate="no" className="min-w-0 shrink truncate">
              <Marked text={r.title} words={words} />
            </span>
            {r.url && r.url !== r.title && (
              <span translate="no" className="min-w-0 flex-1 truncate text-[12.5px] text-fg-3">
                <Marked text={stripScheme(r.url)} words={words} />
              </span>
            )}
          </div>
          <div className="flex min-w-0 items-baseline gap-2 text-[12px] text-fg-3">
            <span translate="no" className="min-w-0 flex-1 truncate">
              <Marked text={r.passage ?? ''} words={words} />
            </span>
            <span className="shrink-0">{`You read it ${ago(r.readAt)}`}</span>
          </div>
        </div>
      ) : (
        <>
          <span translate="no" className="min-w-0 shrink truncate">
            <Marked text={r.title} words={r.meaning ? [] : words} />
          </span>
          {r.url && r.url !== r.title && (
            <span translate="no" className="min-w-0 flex-1 truncate text-[12.5px] text-fg-3">
              <Marked text={stripScheme(r.url)} words={r.meaning ? [] : words} />
            </span>
          )}
          {r.kind === 'tab' && <span className="ml-auto shrink-0 text-[12px] text-fg-3">Switch to tab</span>}
        </>
      )}
    </div>
  );
}
