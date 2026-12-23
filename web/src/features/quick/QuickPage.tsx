// The quick window (/quick): the small floating window the desktop app opens over whatever is in front when its shortcut is
// pressed (desktop/quick-window.cjs). A message box, the agent and the project (as last used), and chips for what can come
// along: the clipboard's text or picture, a screenshot of a screen or window picked from a list, the files selected in the
// Finder or File Explorer. Enter starts a session in the background and the window closes (a notification says when it is
// done, and opens the session when clicked); Alt+Enter asks the helper model for a quick answer in the window, which can
// then be opened as a session; Esc closes it. The logic is in logic.ts.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowUp, Camera, ChevronDown, ClipboardPaste, Copy, FileText, Folder, Mic, Sparkles, X } from 'lucide-react';
import { agentToOpen, parseAgentKey, programUsable } from '@shared/programs';
import type { Agent } from '@shared/types';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { modelLabel, useCatalog } from '../../components/AgentPickers';
import { Markdown } from '../../components/Markdown';
import { Button, cx, Throbber } from '../../components/ui';
import { post } from '../../lib/api';
import { agentKey, startSettings } from '../../lib/start';
import { useApp } from '../../lib/store';
import { rememberedAccount } from '../accounts/accounts';
import { useSpaces } from '../spaces/state';
import { useDictation } from '../voice/dictation';
import { LivePanel, PROBLEMS } from '../voice/MicButton';
import { dictationMode, useServerVoice, useVoicePrefs } from '../voice/prefs';
import { quickBridge, type QuickOpened, type QuickScreen } from './bridge';
import { askBody, firstLine, hasBrought, keyAction, noBrought, notReady, READ_MAX, sessionFromAnswer, startBody, startId, unreadable, type Brought, type StartPick } from './logic';

const LAST = 'hydor.quick.v1';
/** What the window kept of the last start: the agent ('claude', 'codex', 'acp:<id>') and the project. */
const readLast = (): { agent?: string; space?: string | null } => {
  try {
    return JSON.parse(localStorage.getItem(LAST) ?? '{}') ?? {};
  } catch {
    return {};
  }
};

type Answer = { state: 'loading' } | { state: 'done'; text: string; model: string } | { state: 'error'; message: string };

/** The agent and project as last used (here, else on the start page). */
function useLastPicks() {
  const boot = useApp((s) => s.boot);
  const [pick, setPick] = useState(() => {
    const last = readLast();
    const s = startSettings();
    return { agent: last.agent ?? s.agent ?? '', space: last.space !== undefined ? last.space : (s.space ?? null) };
  });
  const resolved = useMemo(() => {
    const parsed = agentToOpen(pick.agent, boot?.acpAgents, boot?.programs);
    return parsed;
  }, [pick.agent, boot?.acpAgents, boot?.programs]);
  return { pick, setPick, agent: resolved.agent as Agent, acp: resolved.acp };
}

/** A small control in the window: a native menu (its list can reach past the window's edge), shown as a pill. */
function Pill({ icon, children, label }: { icon: ReactNode; children: ReactNode; label: string }) {
  return (
    <label className="relative inline-flex h-8 max-w-[44%] min-w-0 items-center gap-1.5 rounded-lg bg-bg-2 pr-6 pl-2.5 text-[12.5px] font-medium text-fg ring-1 ring-line transition-colors focus-within:ring-accent hover:bg-bg-3">
      <span className="shrink-0 text-fg-2">{icon}</span>
      <span className="sr-only">{label}</span>
      {children}
      <ChevronDown size={12} className="pointer-events-none absolute right-2 text-fg-3" />
    </label>
  );
}

const selectCls = 'min-w-0 flex-1 cursor-pointer appearance-none truncate bg-transparent py-1 pr-1 outline-none [&>option]:bg-bg-1 [&>option]:text-fg';

export function QuickPage() {
  const bridge = quickBridge();
  const boot = useApp((s) => s.boot);
  const spaces = useSpaces();
  const { pick, setPick, agent, acp } = useLastPicks();
  const [text, setText] = useState('');
  const [opened, setOpened] = useState<QuickOpened | null>(null);
  const [brought, setBrought] = useState<Brought>(noBrought);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState('');
  const [shots, setShots] = useState<{ choices: QuickScreen[]; error?: string } | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const answered = useRef({ text: '', answer: '' });
  const mode = dictationMode(useServerVoice(), useVoicePrefs((p) => p.use));
  const dictation = useDictation((words) => {
    setText((s) => s && !/\s$/.test(s) ? `${s} ${words}` : s + words);
    setError('');
    requestAnimationFrame(() => box.current?.focus());
  });
  const dictating = dictation.phase !== 'idle';
  const cancelDictation = dictation.cancel;

  const cat = useCatalog(agent, acp ?? undefined);
  const programs = boot?.programs;
  const setUp = agent === 'acp' ? true : programUsable(programs, agent);
  const acpName = agent === 'acp' ? boot?.acpAgents.find((a) => a.id === acp)?.name : undefined;
  const space = spaces?.find((s) => s.id === pick.space) ?? null;

  /** The model and account the agent runs with, as the start page last had them for it. */
  const run = useMemo(() => {
    const r = startSettings().runs?.[agentKey(agent, acp)] ?? {};
    const p = cat?.prefs ?? {};
    // As the start page does: Codex's default must be named, or it takes a model a ChatGPT sign-in may not allow.
    const model = (r.model !== undefined ? r.model : p.model) ?? (agent === 'codex' ? (cat?.models.find((x) => x.isDefault)?.value ?? null) : null);
    const account = (r.account !== undefined ? r.account : p.account) ?? '';
    return { model, account: rememberedAccount(boot?.accounts, agent, account) ?? '' };
  }, [agent, acp, cat, boot?.accounts]);

  const start: StartPick = { agent, acp, model: run.model, account: run.account, cwd: space?.folder ?? boot?.defaultCwd ?? '', space: space?.id ?? null };

  /** The window opens (or opens again): empty, the box in focus, what the clipboard holds said. */
  const reset = useCallback((o: QuickOpened | null) => {
    cancelDictation();
    setOpened(o);
    setText('');
    setBrought(noBrought());
    setAnswer(null);
    setError('');
    setShots(null);
    setNote('');
    setBusy(false);
    answered.current = { text: '', answer: '' };
    requestAnimationFrame(() => box.current?.focus());
  }, [cancelDictation]);
  useEffect(() => {
    if (!bridge) return;
    void bridge.ready().then((o) => o && reset(o));
    return bridge.onShow(reset);
  }, [bridge, reset]);
  useEffect(() => bridge?.onHide?.(cancelDictation), [bridge, cancelDictation]);

  // The window is as tall as what it shows.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || !bridge) return;
    const tell = () => void bridge.resize(el.scrollHeight + 2);
    const ro = new ResizeObserver(tell);
    ro.observe(el);
    tell();
    return () => ro.disconnect();
  }, [bridge]);
  useLayoutEffect(() => {
    const t = box.current;
    if (!t) return;
    t.style.height = 'auto';
    t.style.height = `${Math.min(t.scrollHeight, 160)}px`;
  }, [text]);

  const remember = () => {
    try {
      localStorage.setItem(LAST, JSON.stringify({ agent: agentKey(agent, acp), space: pick.space }));
    } catch {}
  };

  const close = () => {
    cancelDictation();
    void bridge?.hide();
  };

  const begin = async () => {
    if (dictating) return;
    const why = notReady(text, setUp, agentName(agent, acpName));
    if (why) return setError(why);
    if (busy) return;
    setBusy(true);
    setError('');
    remember();
    const body = startBody(text, start, brought, startId());
    const asked = text;
    // The window goes at once: the session starts in the background.
    void bridge?.hide();
    try {
      await post<{ key: string }>('/api/sessions', body);
      reset(null);
    } catch (e) {
      // It comes back with what was written, and the system says why too.
      const message = e instanceof Error ? e.message : String(e);
      setError(message);
      setBusy(false);
      void bridge?.failed(`“${firstLine(asked)}”: ${message}`);
    }
  };

  const ask = async () => {
    if (dictating) return;
    if (!text.trim()) return setError('Write something first');
    if (answer?.state === 'loading') return;
    const bad = unreadable(brought.files);
    if (bad.length) return setError(`A quick answer cannot read ${bad.map((f) => f.name).join(', ')}: press Enter to start a session with an agent that can`);
    setError('');
    setAnswer({ state: 'loading' });
    try {
      const texts: Record<string, string> = {};
      for (const f of brought.files) {
        const r = await fetch(`/api/fs/raw?path=${encodeURIComponent(f.path)}`);
        if (!r.ok) throw new Error(`${f.name} could not be read`);
        texts[f.path] = (await r.text()).slice(0, READ_MAX);
      }
      const r = await post<{ answer: string; model: string }>('/api/quick/ask', askBody(text, brought, texts));
      answered.current = { text, answer: r.answer };
      setAnswer({ state: 'done', text: r.answer, model: r.model });
    } catch (e) {
      setAnswer({ state: 'error', message: e instanceof Error ? e.message : String(e) });
    }
  };

  /** The quick answer carried on in a session, opened in front. */
  const openAsSession = async () => {
    if (answer?.state !== 'done' || busy || dictating) return;
    setBusy(true);
    try {
      remember();
      const r = await post<{ key: string }>('/api/sessions', sessionFromAnswer(answered.current.text, answered.current.answer, start, brought, startId()));
      await bridge?.openSession(`/s/${r.key}`);
      reset(null);
    } catch (e) {
      setBusy(false);
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  // ---- what comes along --------------------------------------------------------------------------------------------

  const clip = opened?.clipboard;
  const toggleClipboard = async () => {
    if (brought.clipboard.useText || brought.clipboard.useImage) return setBrought((b) => ({ ...b, clipboard: { ...b.clipboard, useText: false, useImage: false } }));
    const c = await bridge?.clipboard();
    if (!c) return;
    setBrought((b) => ({ ...b, clipboard: { text: c.text, image: c.image, useText: !!c.text.trim(), useImage: !!c.image } }));
  };
  const clipOn = brought.clipboard.useText || brought.clipboard.useImage;

  const openShots = async () => {
    if (shots) return setShots(null);
    setNote('');
    try {
      const r = await bridge?.screens();
      setShots(r ?? { choices: [], error: 'failed' });
    } catch {
      setShots({ choices: [], error: 'failed' });
    }
  };
  const takeShot = async (s: QuickScreen) => {
    setShots(null);
    try {
      const r = await bridge?.capture(s.id);
      if (r?.data) setBrought((b) => ({ ...b, shot: { data: r.data!, name: r.name ?? 'Screenshot.png' } }));
      else setNote(r?.error === 'permission' ? 'Hydor may not take pictures of the screen yet: allow it in the system settings (Screen Recording).' : r?.error === 'gone' ? 'That window is gone.' : 'The picture could not be taken.');
    } catch {
      setNote('The picture could not be taken.');
    }
  };

  const addFiles = async () => {
    setNote('');
    const r = await bridge?.files();
    const found = r?.files ?? [];
    if (found.length) return setBrought((b) => ({ ...b, files: [...b.files, ...found.filter((f) => !b.files.some((x) => x.path === f.path))].slice(0, 10) }));
    if (r?.error === 'permission') return setNote('Hydor may not ask the Finder what is selected yet: allow it in the system settings (Automation).');
    setNote(r?.how === 'copied' ? 'Copy a file in your file manager (Ctrl+C), then press this again, or choose one.' : r?.how === 'explorer' ? 'Nothing is selected in File Explorer. Choose a file instead.' : 'Nothing is selected in the Finder. Choose a file instead.');
    const c = await bridge?.chooseFile();
    if (c?.files.length) {
      setNote('');
      setBrought((b) => ({ ...b, files: [...b.files, ...c.files.filter((f) => !b.files.some((x) => x.path === f.path))].slice(0, 10) }));
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const a = keyAction({ key: e.key, shiftKey: e.shiftKey, altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, isComposing: e.nativeEvent.isComposing, keyCode: e.keyCode });
    if (!a) return;
    e.preventDefault();
    if (a === 'close') close();
    else if (a === 'start') void begin();
    else void ask();
  };
  // Esc closes from anywhere in the window, not only from the box.
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && !e.isComposing && close();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const mac = opened?.platform === 'mac';
  const alt = mac ? '⌥' : 'Alt';
  const agentOptions = useMemo(() => {
    const list: { key: string; name: string; ok: boolean }[] = [
      { key: 'claude', name: 'Claude Code', ok: programUsable(programs, 'claude') },
      { key: 'codex', name: 'Codex', ok: programUsable(programs, 'codex') },
      ...(boot?.acpAgents ?? []).map((a) => ({ key: `acp:${a.id}`, name: a.name, ok: true })),
    ];
    return list;
  }, [boot?.acpAgents, programs]);

  if (!bridge) return <div className="p-4 text-[13px] text-fg-3">Quick ask opens from the Hydor desktop app’s shortcut.</div>;
  const thinking = answer?.state === 'loading';
  return (
    <div ref={root} className="flex max-h-screen min-h-0 flex-col overflow-y-auto border border-line-strong bg-bg-1 text-fg">
      {/* A strip to drag the window by, and what the keys do. */}
      <div className="flex h-7 shrink-0 items-center gap-2 px-3 text-[11.5px] text-fg-3 select-none" style={{ WebkitAppRegion: 'drag' } as React.CSSProperties} onMouseDown={(e) => { if (e.button === 0) void bridge?.drag?.(); }}>
        <span className="font-medium text-fg-2">Quick ask</span>
        <span className="min-w-0 flex-1 truncate text-right">
          Enter starts a session · {alt}+Enter gives a quick answer · Esc closes
        </span>
      </div>
      <div className="px-3 pb-1">
        <textarea
          ref={box}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKey}
          rows={2}
          autoFocus
          placeholder="Ask or tell an agent what to do…"
          aria-label="Your message"
          className="block max-h-40 w-full resize-none bg-transparent text-[15px] leading-snug text-fg outline-none placeholder:text-fg-3"
        />
      </div>

      {answer && (
        <div className="mx-3 mb-2 max-h-[260px] overflow-y-auto rounded-xl border border-line bg-bg-0 px-3 py-2.5">
          {answer.state === 'loading' && (
            <div className="flex items-center gap-2 text-[13px] text-fg-3">
              <Throbber size={14} /> Asking the helper model…
            </div>
          )}
          {answer.state === 'error' && <div className="text-[13px] leading-snug text-err">{answer.message}</div>}
          {answer.state === 'done' && (
            <>
              <div className="text-[13.5px] leading-relaxed">
                <Markdown text={answer.text} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Button size="sm" variant="primary" disabled={busy || dictating} icon={<ArrowUp size={13} />} onClick={() => void openAsSession()}>
                  Open as a session
                </Button>
                <Button size="sm" variant="ghost" icon={<Copy size={13} />} onClick={() => void navigator.clipboard.writeText(answer.text)}>
                  Copy
                </Button>
                <span className="ml-auto text-[11.5px] text-fg-3" translate="no">
                  {answer.model}
                </span>
              </div>
            </>
          )}
        </div>
      )}

      {dictating && <LivePanel d={dictation} inline />}
      {dictation.problem && <div role="alert" className="mx-3 mb-2 text-[13px] text-err">{PROBLEMS[dictation.problem].title}</div>}
      {/* What comes along. */}
      <div className="flex flex-wrap items-center gap-1.5 px-3 pb-2">
        {bridge.onHide && (mode || dictating) && (
          <Chip on={dictating} disabled={busy || thinking || dictation.phase === 'transcribing'} icon={<Mic size={13} />}
            onClick={() => dictating ? dictation.stop() : mode && dictation.start(mode)}>
            {dictating ? 'Stop dictating' : 'Dictate'}
          </Chip>
        )}
        {clip && (clip.text.trim() || clip.image) && (
          <Chip on={clipOn} icon={<ClipboardPaste size={13} />} onClick={() => void toggleClipboard()} title={clip.text.trim() ? clip.text.slice(0, 200) : undefined}>
            Clipboard
            <span className="max-w-[140px] truncate text-fg-3" translate="no">
              {clip.text.trim() ? (clip.cut ? 'long text' : firstLine(clip.text, 24)) : 'picture'}
              {clip.text.trim() && clip.image ? ' + picture' : ''}
            </span>
          </Chip>
        )}
        <Chip on={!!shots} disabled={dictating} icon={<Camera size={13} />} onClick={() => void openShots()}>
          Screenshot
        </Chip>
        <Chip on={false} disabled={dictating} icon={<FileText size={13} />} onClick={() => void addFiles()}>
          Selected file
        </Chip>
        {brought.shot && <Held label={brought.shot.name} icon={<Camera size={12} />} onRemove={() => setBrought((b) => ({ ...b, shot: null }))} />}
        {brought.files.map((f) => (
          <Held key={f.path} label={f.name} icon={f.dir ? <Folder size={12} /> : <FileText size={12} />} onRemove={() => setBrought((b) => ({ ...b, files: b.files.filter((x) => x.path !== f.path) }))} />
        ))}
      </div>

      {shots && (
        <div className="mx-3 mb-2 rounded-xl border border-line bg-bg-0 p-2">
          {shots.error ? (
            <div className="px-1 py-1 text-[12.5px] leading-snug text-warn">
              {shots.error === 'permission' ? 'Hydor may not take pictures of the screen yet: allow it in the system settings (Screen Recording), then try again.' : 'The system gave no list of screens and windows to pick from.'}
            </div>
          ) : (
            <>
              <div className="mb-1.5 px-1 text-[12px] text-fg-3">Which screen or window?</div>
              <div className="grid max-h-[210px] grid-cols-3 gap-2 overflow-y-auto">
                {shots.choices.map((s) => (
                  <button key={s.id} type="button" disabled={dictating} onClick={() => void takeShot(s)} className="group min-w-0 rounded-lg p-1 text-left transition-colors hover:bg-bg-2 focus-visible:bg-bg-2 focus-visible:outline-none disabled:opacity-50">
                    <img src={s.thumb} alt="" className="aspect-video w-full rounded-md border border-line bg-bg-2 object-cover object-top" />
                    <div className="mt-1 truncate text-[11.5px] text-fg-2" translate="no">
                      {s.name}
                    </div>
                  </button>
                ))}
                {!shots.choices.length && <div className="col-span-3 px-1 py-1 text-[12.5px] text-fg-3">No screen or window to pick from.</div>}
              </div>
            </>
          )}
        </div>
      )}

      {(note || error) && <div className={cx('mx-3 mb-2 text-[12.5px] leading-snug', error ? 'text-err' : 'text-warn')}>{error || note}</div>}

      <div className="flex items-center gap-2 border-t border-line px-3 py-2">
        <Pill icon={<AgentIcon agent={agent} name={acpName} size={14} />} label="Which agent">
          <select
            className={selectCls}
            value={agentKey(agent, acp)}
            onChange={(e) => {
              setPick((p) => ({ ...p, agent: e.target.value }));
              setError('');
            }}
          >
            {agentOptions.map((o) => (
              <option key={o.key} value={o.key}>
                {o.name}
                {o.ok ? '' : ' (not set up)'}
              </option>
            ))}
            {!agentOptions.some((o) => o.key === agentKey(agent, acp)) && parseAgentKey(agentKey(agent, acp)) && <option value={agentKey(agent, acp)}>{agentName(agent, acpName)}</option>}
          </select>
        </Pill>
        <Pill icon={<Folder size={14} />} label="Which project">
          <select className={selectCls} value={space?.id ?? ''} onChange={(e) => setPick((p) => ({ ...p, space: e.target.value || null }))}>
            <option value="">No project</option>
            {(spaces ?? []).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Pill>
        <span className="min-w-0 flex-1 truncate text-right text-[11.5px] text-fg-3" translate="no">
          {modelLabel(cat, run.model)}
        </span>
        <Button size="sm" variant="secondary" disabled={thinking || dictating || !text.trim()} icon={<Sparkles size={13} />} onClick={() => void ask()} title={`${alt}+Enter`}>
          Ask
        </Button>
        <Button size="sm" variant="primary" disabled={busy || dictating || !text.trim()} onClick={() => void begin()} title="Enter">
          Start
        </Button>
      </div>
      {hasBrought(brought) && <span className="sr-only">Something comes along</span>}
    </div>
  );
}

/** A chip for what can come along: pressed when it is on. */
function Chip({ on, icon, onClick, children, title, disabled }: { on: boolean; icon: ReactNode; onClick: () => void; children: ReactNode; title?: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={on}
      disabled={disabled}
      className={cx(
        'inline-flex h-7 max-w-full items-center gap-1.5 rounded-full px-2.5 text-[12.5px] ring-1 transition-colors focus-visible:outline-none focus-visible:ring-accent disabled:opacity-50',
        on ? 'bg-accent/15 text-fg ring-accent' : 'bg-bg-2 text-fg-2 ring-line hover:bg-bg-3 hover:text-fg',
      )}
    >
      <span className="shrink-0">{icon}</span>
      {children}
    </button>
  );
}

/** What came along, with a way to leave it out. */
function Held({ label, icon, onRemove }: { label: string; icon: ReactNode; onRemove: () => void }) {
  return (
    <span className="inline-flex h-7 max-w-[220px] items-center gap-1.5 rounded-full bg-bg-2 pr-1 pl-2.5 text-[12.5px] text-fg ring-1 ring-line">
      <span className="shrink-0 text-fg-2">{icon}</span>
      <span className="min-w-0 truncate" translate="no">
        {label}
      </span>
      <button type="button" onClick={onRemove} aria-label="Leave it out" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-fg-3 hover:bg-bg-3 hover:text-fg">
        <X size={12} />
      </button>
    </span>
  );
}
