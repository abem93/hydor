import { useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { create } from 'zustand';
import { ChevronDown, Plus, Sparkles, Terminal, X } from 'lucide-react';
import { api, del, post } from '../../lib/api';
import { basename, tildify } from '../../lib/format';
import { LOCALE } from '../../i18n/locale';
import { tr, trWith } from '../../i18n/runtime';
import { go } from '../../lib/nav';
import { toastError, useApp, useUI } from '../../lib/store';
import { SystemHeader } from '../system/SystemHeader';
import { cx, Throbber, IconButton, useConfirm } from '../../components/ui';
import { Suggester, type SuggestView } from './suggest';
import { brokenLinkProvider, screenOf, selectedLink } from './links';
import { TermSuggest } from './TermSuggest';
import { machineBase, machineKey } from '../../lib/machine';
import { selectedTerminal, tabDestination } from './tabs';
import './terminal.css';

const desktop = () => window.matchMedia('(min-width: 768px)').matches;

export interface TerminalInfo {
  id: string;
  name: string;
  cwd: string;
  command: string;
  createdAt: number;
  attached: number;
}

export const useTerms = create<{ list: TerminalInfo[]; active: string | null; loaded: boolean }>(() => ({
  list: [],
  active: localStorage.getItem(machineKey('wa.term.active')),
  loaded: false,
}));

useTerms.subscribe((s) => {
  if (s.active) localStorage.setItem(machineKey('wa.term.active'), s.active);
});

// A poll started before a new shell arrived must not remove it and detach its view.
let revision = 0;
export async function loadTerms() {
  const request = ++revision;
  try {
    const { terminals } = await api<{ terminals: TerminalInfo[] }>('/api/terminals');
    if (request !== revision) return;
    useTerms.setState((s) => ({ list: terminals, active: selectedTerminal(s.list, terminals, s.active), loaded: true }));
    return terminals;
  } catch {}
}

function addTerminal(t: TerminalInfo) {
  revision++;
  useTerms.setState((s) => ({ list: [...s.list.filter((x) => x.id !== t.id), t], active: t.id, loaded: true }));
}

/** A new shell in `cwd`; without one, in the home folder (the server's default folder), whatever folder the Files page shows. */
export async function newTerminal(cwd?: string) {
  const t = await post<TerminalInfo>('/api/terminals', { cwd });
  addTerminal(t);
  return t;
}

/**
 * Shows a terminal the server just started (a login command, say): the panel on desktop, the page on phones. What runs in
 * it is to be read and answered (a sign-in's long link and its question take some twenty rows), so the panel is at least
 * this tall until it is dragged or hidden.
 */
export function showTerminal(t: TerminalInfo) {
  addTerminal(t);
  if (desktop()) useUI.getState().set({ panelOpen: true, panelGrown: Math.min(560, window.innerHeight - 200) });
  else go('/terminal');
}

/** Opens a fresh shell in `cwd`: the bottom panel on desktop, the terminal page on phones. */
export async function openTerminalAt(cwd: string) {
  try {
    await newTerminal(cwd);
    if (desktop()) useUI.getState().set({ panelOpen: true });
    else go('/terminal');
  } catch (e) {
    toastError(e);
  }
}

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// The ANSI colours programs print in, one set per base; the rest comes from the theme.
const ANSI_DARK = {
  black: '#1b1e24',
  red: '#f47067',
  green: '#57ab5a',
  yellow: '#c69026',
  blue: '#539bf5',
  magenta: '#b083f0',
  cyan: '#39c5cf',
  white: '#adbac7',
  brightBlack: '#636e7b',
  brightRed: '#ff938a',
  brightGreen: '#6bc46d',
  brightYellow: '#daaa3f',
  brightBlue: '#6cb6ff',
  brightMagenta: '#dcbdfb',
  brightCyan: '#56d4dd',
  brightWhite: '#cdd9e5',
};
const ANSI_LIGHT = {
  black: '#24292f',
  red: '#cf222e',
  green: '#116329',
  yellow: '#4d2d00',
  blue: '#0969da',
  magenta: '#8250df',
  cyan: '#1b7c83',
  white: '#6e7781',
  brightBlack: '#57606a',
  brightRed: '#a40e26',
  brightGreen: '#1a7f37',
  brightYellow: '#633c01',
  brightBlue: '#218bff',
  brightMagenta: '#a475f9',
  brightCyan: '#3192aa',
  brightWhite: '#8c959f',
};

function xtermTheme() {
  const dark = document.documentElement.classList.contains('dark');
  const bg = cssVar('--term-bg') || (dark ? '#0e0d0c' : '#faf9f6');
  const fg = cssVar('--term-fg') || (dark ? '#ddd7cc' : '#2b2721');
  const accent = cssVar('--accent');
  return {
    ...(dark ? ANSI_DARK : ANSI_LIGHT),
    background: bg,
    foreground: fg,
    cursor: fg,
    cursorAccent: bg,
    selectionBackground: /^#[0-9a-f]{6}$/i.test(accent) ? accent + (dark ? '52' : '3d') : dark ? 'rgba(110,168,254,0.30)' : 'rgba(37,99,235,0.22)',
  };
}

interface Mods {
  ctrl: boolean;
  alt: boolean;
  onUse?: () => void;
}

interface TermApi {
  send: (s: string) => void;
  focus: () => void;
  /** Sticky modifiers applied to the next key typed on the keyboard. */
  setMods: (m: Mods) => void;
  /** Shows or hides the suggestions list. */
  suggest: () => void;
  /** A key-bar key the suggestions use (→ takes the grey text; arrows, Tab, Esc in the list); true when used. */
  suggestKey: (seq: string) => boolean;
}

const TERM_FONT = { family: "'JetBrains Mono Variable', ui-monospace, Menlo, monospace", size: 13 };

function applyMods(d: string, m: Mods): string {
  let s = d;
  if (m.ctrl && s.length === 1 && /[a-z@\[\\\]^_]/i.test(s)) s = String.fromCharCode(s.toUpperCase().charCodeAt(0) & 0x1f);
  if (m.alt) s = '\x1b' + s;
  return s;
}

export function TerminalView({ id, active = true, activeApi: providedApi, extraKeys = !desktop() }: { id: string; active?: boolean; activeApi?: RefObject<TermApi | null>; extraKeys?: boolean }) {
  const ownApi = useRef<TermApi | null>(null);
  const activeApi = providedApi ?? ownApi;
  // Attach only on first selection. Keeping xterm and its socket together preserves the
  // scroll position, draft, suggestions and output that arrives while another tab is open.
  const [control, setControl] = useState<TermApi | null>(null);
  const started = active || !!control;
  useLayoutEffect(() => {
    if (!active) return;
    activeApi.current = control;
    // Arrow navigation and inline renaming keep focus in the tab strip.
    if (desktop() && !document.activeElement?.closest('.term-tabs')) control?.focus();
    return () => { activeApi.current = null; };
  }, [active, control, activeApi]);
  const box = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const mods = useRef<Mods>({ ctrl: false, alt: false });
  const sug = useRef<Suggester | null>(null);
  const [state, setState] = useState<'connecting' | 'open' | 'closed'>('connecting');
  const [view, setView] = useState<SuggestView>({ ghost: null, menu: null });
  const [fontSize] = useState(() => (desktop() ? 13 : 12));
  useEffect(() => {
    if (!started) return;
    let disposed = false;
    let ws: WebSocket | null = null;
    let term: import('@xterm/xterm').Terminal | null = null;
    let ro: ResizeObserver | null = null;
    const onTheme = () => {
      if (term) term.options.theme = xtermTheme();
    };
    const el = host.current;
    // A link a program broke over several rows is copied whole, without the margins between them.
    const onCopy = (e: ClipboardEvent) => {
      const at = term?.getSelectionPosition();
      const link = term && at && selectedLink(screenOf(term), term.getSelection(), at.start.y);
      if (!link || !e.clipboardData) return;
      e.clipboardData.setData('text/plain', link);
      e.preventDefault();
      e.stopPropagation();
    };
    el?.addEventListener('copy', onCopy, true);
    let retry: number | null = null;
    (async () => {
      const [{ Terminal }, { FitAddon }, { WebLinksAddon }, { Unicode11Addon }] = await Promise.all([
        import('@xterm/xterm'),
        import('@xterm/addon-fit'),
        import('@xterm/addon-web-links'),
        import('@xterm/addon-unicode11'),
        import('@xterm/xterm/css/xterm.css'),
      ]);
      if (disposed || !host.current) return;
      term = new Terminal({
        fontFamily: TERM_FONT.family,
        fontSize,
        lineHeight: 1.15,
        cursorBlink: true,
        scrollback: 20000,
        allowProposedApi: true,
        scrollOnEraseInDisplay: true,
        macOptionIsMeta: true,
        theme: xtermTheme(),
      });
      const fit = new FitAddon();
      term.loadAddon(fit);
      const openLink = (uri: string) => void window.open(uri, '_blank', 'noopener');
      term.registerLinkProvider(brokenLinkProvider(term, openLink));
      term.loadAddon(new WebLinksAddon((_e, uri) => openLink(uri)));
      term.loadAddon(new Unicode11Addon());
      term.unicode.activeVersion = '11';
      term.open(host.current);
      try {
        fit.fit();
      } catch {}
      const t = term;
      const sendIn = (d: string) => ws?.readyState === WebSocket.OPEN && ws.send(JSON.stringify({ t: 'in', d }));
      const sg = new Suggester(t, id, box.current!, sendIn, setView);
      sug.current = sg;
      const connect = () => {
        setState('connecting');
        const url = `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}${machineBase}/ws/term/${id}?cols=${t.cols}&rows=${t.rows}`;
        const sock = new WebSocket(url);
        ws = sock;
        let first = true;
        sock.onopen = () => setState('open');
        sock.onmessage = (m) => {
          if (first) {
            first = false;
            t.reset();
            sg.restart();
          }
          t.write(typeof m.data === 'string' ? m.data : '');
        };
        sock.onclose = (ev) => {
          setState('closed');
          if (disposed) return;
          // Reattach unless the shell itself ended.
          if (ev.reason !== 'detached') retry = window.setTimeout(connect, 1500);
          else loadTerms();
        };
      };
      connect();
      t.onData((d) => {
        const m = mods.current;
        let out = d;
        // tmux asks xterm to report focus changes. Tapping a modifier or switching
        // tabs can send one before the next key, which must keep its modifier.
        if ((m.ctrl || m.alt) && d !== '\x1b[I' && d !== '\x1b[O') {
          out = applyMods(d, m);
          m.onUse?.();
          mods.current = { ctrl: false, alt: false };
        }
        sg.input(out);
        sendIn(out);
      });
      t.onResize(({ cols, rows }) => ws?.readyState === WebSocket.OPEN && ws.send(JSON.stringify({ t: 'resize', cols, rows })));
      ro = new ResizeObserver(() => {
        // An inactive tab has no layout. Never resize the live shell to 2×1 on hide.
        if (!el?.clientWidth || !el.clientHeight) return;
        try {
          fit.fit();
        } catch {}
      });
      ro.observe(host.current);
      window.addEventListener('wa:theme', onTheme);
      setControl({
        send: (d) => {
          sg.input(d);
          sendIn(d);
        },
        focus: () => t.focus(),
        setMods: (m) => {
          mods.current = m;
        },
        suggest: () => {
          sg.toggle();
          t.focus();
        },
        suggestKey: (seq) => sg.key(seq),
      });
    })();
    return () => {
      disposed = true;
      if (retry) clearTimeout(retry);
      ro?.disconnect();
      window.removeEventListener('wa:theme', onTheme);
      el?.removeEventListener('copy', onCopy, true);
      sug.current?.dispose();
      sug.current = null;
      ws?.close();
      term?.dispose();
    };
  }, [id, started, fontSize]);
  if (!started) return null;
  return (
    <>
      <div ref={box} className="relative min-h-0 w-full flex-1 bg-[var(--term-bg)]">
        <div ref={host} translate="no" className="xterm-host absolute inset-0" />
        <TermSuggest view={view} font={{ family: TERM_FONT.family, size: fontSize }} onPick={(i) => sug.current?.pick(i)} />
        {state === 'connecting' && (
          <div className="pointer-events-none absolute top-2 right-3 text-fg-3">
            <Throbber />
          </div>
        )}
      </div>
      {extraKeys && <ExtraKeys api={control} />}
    </>
  );
}

const KEYS: { label: string; seq: string }[] = [
  { label: 'Esc', seq: '\x1b' },
  { label: 'Tab', seq: '\t' },
  { label: '↑', seq: '\x1b[A' },
  { label: '↓', seq: '\x1b[B' },
  { label: '←', seq: '\x1b[D' },
  { label: '→', seq: '\x1b[C' },
  { label: '|', seq: '|' },
  { label: '/', seq: '/' },
  { label: '-', seq: '-' },
  { label: '~', seq: '~' },
  { label: 'Home', seq: '\x1b[H' },
  { label: 'End', seq: '\x1b[F' },
];

/** Keys phone keyboards lack. Ctrl/Alt stick until the next key, typed here or on the keyboard. */
function ExtraKeys({ api: term }: { api: TermApi | null }) {
  const [ctrl, setCtrl] = useState(false);
  const [alt, setAlt] = useState(false);
  const arm = (c: boolean, a: boolean) => {
    setCtrl(c);
    setAlt(a);
    term?.setMods({
      ctrl: c,
      alt: a,
      onUse: () => {
        setCtrl(false);
        setAlt(false);
      },
    });
    term?.focus();
  };
  const send = (seq: string) => {
    if (!term) return;
    if (!ctrl && !alt && term.suggestKey(seq)) return;
    term.send(applyMods(seq, { ctrl, alt }));
    arm(false, false);
  };
  return (
    <div className="flex shrink-0 gap-1 overflow-x-auto border-t border-line bg-bg-1 px-1.5 py-1.5 pb-[max(6px,var(--safe-bottom))] [&::-webkit-scrollbar]:hidden">
      <button onClick={() => arm(!ctrl, alt)} className={cx('h-8 shrink-0 rounded-md px-2.5 font-mono text-[12px]', ctrl ? 'bg-accent text-accent-fg' : 'bg-bg-3 text-fg')}>
        Ctrl
      </button>
      <button onClick={() => arm(ctrl, !alt)} className={cx('h-8 shrink-0 rounded-md px-2.5 font-mono text-[12px]', alt ? 'bg-accent text-accent-fg' : 'bg-bg-3 text-fg')}>
        Alt
      </button>
      <button onClick={() => term?.suggest()} aria-label="Suggestions" className="flex h-8 shrink-0 items-center rounded-md bg-bg-3 px-2.5 text-accent">
        <Sparkles size={14} />
      </button>
      {['c', 'd', 'z', 'l', 'r'].map((k) => (
        <button key={k} onClick={() => term?.send(String.fromCharCode(k.charCodeAt(0) & 0x1f))} className="h-8 shrink-0 rounded-md bg-bg-3 px-2 font-mono text-[12px] text-fg-2">
          ^{k.toUpperCase()}
        </button>
      ))}
      {KEYS.map((k) => (
        <button key={k.label} onClick={() => send(k.seq)} className="h-8 min-w-8 shrink-0 rounded-md bg-bg-3 px-2 font-mono text-[12px] text-fg">
          {k.label}
        </button>
      ))}
    </div>
  );
}

const runningProgram = (t: TerminalInfo) => t.command && !/^(bash|zsh|sh|fish)$/.test(t.command);

function revealTab(strip: HTMLElement) {
  const selected = strip.querySelector<HTMLElement>('[aria-selected="true"]')?.parentElement;
  if (!selected) return;
  const box = strip.getBoundingClientRect();
  const tab = selected.getBoundingClientRect();
  if (tab.left < box.left) strip.scrollLeft += tab.left - box.left;
  else if (tab.right > box.right) strip.scrollLeft += tab.right - box.right;
}

export function TerminalPanel({ page }: { page?: boolean }) {
  const { list, active, loaded } = useTerms();
  const home = useApp((s) => s.boot?.home);
  const host = useApp((s) => s.boot?.host);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [confirm, confirmNode] = useConfirm();
  const termApi = useRef<TermApi | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const add = useRef<HTMLButtonElement>(null);
  const prefix = useId();
  const tabId = (id: string) => `${prefix}-tab-${id}`;
  const panelId = (id: string) => `${prefix}-panel-${id}`;
  const focusTab = (id: string | null) => (id ? document.getElementById(tabId(id)) : add.current)?.focus({ preventScroll: true });
  const touch = window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    let disposed = false;
    loadTerms().then((terms) => {
      if (!disposed && terms?.length === 0) newTerminal().catch(toastError);
    });
    const t = setInterval(loadTerms, 6000);
    return () => {
      disposed = true;
      clearInterval(t);
    };
  }, []);

  useLayoutEffect(() => {
    const el = strip.current!;
    const resize = new ResizeObserver(() => revealTab(el));
    resize.observe(el);
    const wheel = (e: WheelEvent) => {
      if (e.deltaX || e.ctrlKey || e.shiftKey) return;
      const before = el.scrollLeft;
      el.scrollLeft += e.deltaY * (e.deltaMode ? 16 : 1);
      if (el.scrollLeft !== before) e.preventDefault();
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      resize.disconnect();
      el.removeEventListener('wheel', wheel);
    };
  }, []);

  // Reveal only on a change, not on each poll while someone scrolls to another tab.
  const names = list.map((t) => t.name || basename(tildify(t.cwd, home)) || '~');
  const counts = new Map<string, number>();
  const labels = list.map((t, i) => {
    const name = names[i];
    const number = (counts.get(name) ?? 0) + 1;
    counts.set(name, number);
    const suffix = number > 1 ? ' · ' + number.toLocaleString(LOCALE) : '';
    return name + suffix + (runningProgram(t) ? ' · ' + t.command : '');
  });
  const titles = labels.join('\n');
  useLayoutEffect(() => {
    revealTab(strip.current!);
  }, [active, renaming, titles]);

  const close = async (index: number, keyboard: boolean) => {
    const { id } = list[index];
    try {
      // A foreground program may have started since the last six-second poll.
      const { terminals } = await api<{ terminals: TerminalInfo[] }>('/api/terminals');
      const t = terminals.find((term) => term.id === id);
      if (t && runningProgram(t)) {
        const ok = await confirm({
          title: trWith('Close {0}?', t.name || labels[index]),
          body: <span translate="no">{trWith('{0} is still running in it. Closing ends the shell and everything it runs.', t.command)}</span>,
          confirm: 'Close',
          danger: true,
        });
        if (!ok) {
          if (keyboard) focusTab(id);
          return;
        }
      }
      if (t) await del(`/api/terminals/${id}`);
      // Detaching also triggers a refresh. Resolve selection before restoring keyboard
      // focus even if a previous list request is in flight.
      revision++;
      useTerms.setState((s) => {
        const list = s.list.filter((term) => term.id !== id);
        return { list, active: selectedTerminal(s.list, list, s.active) };
      });
      const selected = useTerms.getState().active;
      if (keyboard || !selected) focusTab(selected);
      else if (desktop()) termApi.current?.focus();
    } catch (e) {
      toastError(e);
    }
  };

  return (
    <div className="term-panel flex h-full min-h-0 min-w-0 flex-col bg-bg-1">
      <div className="term-bar">
        <div ref={strip} className="term-tabs" role="tablist" aria-label="Terminals">
          {list.map((t, i) => {
            const selected = active === t.id;
            const editing = renaming === t.id;
            const closeLabel = tr('Close terminal') + ' · ' + labels[i];
            return (
              <div key={t.id} className="term-tab" role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={tabId(t.id)}
                  aria-controls={panelId(t.id)}
                  aria-selected={selected}
                  aria-keyshortcuts="F2 Delete"
                  tabIndex={selected ? 0 : -1}
                  hidden={editing}
                  translate="no"
                  title={`${names[i]} · ${t.cwd} · ${t.command}\n${tr('Double-click to rename')} (F2)`}
                  onClick={(e) => {
                    // Mouse selection and Enter go straight to the shell. On a phone
                    // leave the keyboard closed until a tap in the terminal.
                    e.currentTarget.blur();
                    if (!selected) useTerms.setState({ active: t.id });
                    else if (!e.detail || desktop()) termApi.current?.focus();
                  }}
                  onDoubleClick={() => setRenaming(t.id)}
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
                    const index = tabDestination(e.key, i, list.length);
                    if (index !== undefined) {
                      const id = list[index].id;
                      useTerms.setState({ active: id });
                      focusTab(id);
                    } else if (e.key === 'F2') setRenaming(t.id);
                    else if (e.key === 'Delete') {
                      if (!e.repeat) void close(i, true);
                    } else return;
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  <Terminal size={16} aria-hidden />
                  <span className="truncate">{labels[i]}</span>
                </button>
                {editing && (
                  <input
                    autoFocus
                    className="term-name"
                    aria-label="Terminal name"
                    maxLength={60}
                    spellCheck={false}
                    defaultValue={names[i]}
                    onFocus={(e) => e.currentTarget.select()}
                    onBlur={(e) => {
                      setRenaming(null);
                      if (e.currentTarget.value === names[i]) return;
                      const name = e.currentTarget.value.trim();
                      if (name !== names[i]) post(`/api/terminals/${t.id}/rename`, { name }).then(loadTerms).catch(toastError);
                    }}
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing || (e.key !== 'Enter' && e.key !== 'Escape')) return;
                      e.preventDefault();
                      e.stopPropagation();
                      if (e.key === 'Escape') e.currentTarget.value = names[i];
                      e.currentTarget.blur();
                      requestAnimationFrame(() => focusTab(t.id));
                    }}
                  />
                )}
                <button
                  type="button"
                  className="term-close"
                  translate="no"
                  aria-label={closeLabel}
                  title={closeLabel}
                  tabIndex={selected ? 0 : -1}
                  onClick={(e) => void close(i, e.detail === 0)}
                >
                  <X size={14} aria-hidden />
                </button>
              </div>
            );
          })}
        </div>
        <IconButton ref={add} label="New terminal" className="term-new" onClick={() => newTerminal().catch(toastError)}>
          <Plus size={18} />
        </IconButton>
        <span className="flex-1" />
        {host && <span className="term-host truncate" translate="no" title={host}>{host}</span>}
        <IconButton label="Suggestions (Ctrl+Space)" disabled={!active} onClick={() => termApi.current?.suggest()}>
          <Sparkles size={15} />
        </IconButton>
        {!page && (
          <IconButton label="Hide panel" onClick={() => useUI.getState().set({ panelOpen: false })}>
            <ChevronDown size={16} />
          </IconButton>
        )}
      </div>
      {!loaded ? (
        <div className="flex flex-1 items-center justify-center text-fg-3">
          <Throbber size={34} />
        </div>
      ) : list.length ? (
        list.map((t) => (
          <div key={t.id} id={panelId(t.id)} role="tabpanel" aria-labelledby={tabId(t.id)} hidden={active !== t.id} className="flex min-h-0 flex-1 flex-col">
            <TerminalView id={t.id} active={active === t.id} activeApi={termApi} extraKeys={!!page && touch} />
          </div>
        ))
      ) : (
        <div className="flex flex-1 items-center justify-center text-[13px] text-fg-3">No terminal open</div>
      )}
      {confirmNode}
    </div>
  );
}

export function TerminalPage() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <SystemHeader tab="terminal" />
      <div className="min-h-0 flex-1">
        <TerminalPanel page />
      </div>
    </div>
  );
}
