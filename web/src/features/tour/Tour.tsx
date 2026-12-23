// The welcome and setup pages fill the window. Then the app appears one part
// at a time, with each card beside its data-tour target. Optional steps follow account and device state.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'wouter';
import { create } from 'zustand';
import { ArrowUpRight, Bell, Blocks, Check, ChevronDown, ChevronLeft, Cloud, Cpu, Globe, Import, KeyRound, Layers, Plus, Shapes, Smartphone, Sparkles, X } from 'lucide-react';
import { programUsable } from '@shared/programs';
import { acpAccountAgent } from '@shared/account-agents';
import type { AccountAgent, AccountStatus, ProgramInstall } from '@shared/types';
import { api, post } from '../../lib/api';
import { motionOn } from '../../lib/motion';
import { go, goApp } from '../../lib/nav';
import { agentKey, lastAgent, saveStart, startSettings } from '../../lib/start';
import { desktopSystem, enablePush, systemNotices, testSystemNotice, turnOnSystemNotices, whenBack } from '../../lib/notify';
import { isAdminNow, toastError, useApp, useIsAdmin, useUI } from '../../lib/store';
import { Pending, PLAN_AGENT, TourData, useTourData, type AgentDef } from './TourData';
import { AgentIcon } from '../../components/AgentIcon';
import { Button, cx, Dialog, useIsMobile } from '../../components/ui';
import { useTourWater } from './WaterMark';
import { LoginDialog } from '../settings/AccountSettings';
import { BringIn } from '../memory/BringIn';
import { shortGpu } from '../settings/ModelsSettings';
import { TourLocal, TourMedia, TourOpenRouter } from './TourModels';
import { Sea, TourProgress, type Use } from './scenes';
import { machineBase, machineId } from '../../lib/machine';
import { tourDone } from '../tips/state';
import { ownBrowserHere, savePrefs } from '../browser/browsing';
import { ImportBrowsers, loadBrowsers } from '../browser/ImportBrowsers';
import { loadDefaultBrowser, makeDefaultBrowser, useDefaultBrowser } from '../browser/defaultBrowser';
import { build, DESKTOP_APP, PHONE_STEP, setupDone, takeAfterSetup, TOUR_SETUP_STEPS } from './setup';

export { Sea, setupDone, TOUR_SETUP_STEPS, TourProgress, type Use };

/** Raise it when the tour changes enough to be worth showing again to everyone. */
export const TOUR_VERSION = 2;

const USES: Use[] = ['claude', 'codex', 'grok', 'google', 'openrouter', 'local', 'agents'];
const USES_KEY = 'wa.tour.uses';

function savedUses(): Use[] | null {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(USES_KEY) ?? 'null');
    return Array.isArray(v) ? USES.filter((u) => v.includes(u)) : null;
  } catch {
    return null;
  }
}

interface Step {
  id: string;
  /** The element lit: [data-tour="…"]. It stays hidden until its step (or comes with the part it is one of, as
   * Settings does with the tools). Steps without a target are full-screen pages. */
  target?: string;
  /** What stays in the light around the target, when that is only a part of it (the whole message box for the row
   * under it): the ring marks the target, the card keeps clear of this. */
  focus?: string;
  title: string;
  body: ReactNode;
  /** Something to do right in the step. */
  Extra?: () => ReactNode;
  /** The page the target is on. */
  route?: string;
  /** The target is in the sidebar: shown first (the drawer, on phones), and arriving with it. */
  sidebar?: boolean;
  /** Next waits for this. */
  ready?: (uses: Use[]) => boolean;
  /** Next's words, when not "Next" (a function when they change with what the person does in the step). */
  next?: string | (() => string);
}

/** What the step's Next button says. */
const nextWords = (s: Step) => (typeof s.next === 'function' ? s.next() : s.next) ?? 'Next';

interface TourState {
  open: boolean;
  /** Fading out. */
  closing: boolean;
  i: number;
  signIn: AccountAgent | null;
  /** The installer of the program being signed in to, when its status said so (Antigravity CLI): the sign-in runs it first. */
  install: ProgramInstall | null;
  accountsRev: number;
  uses: Use[];
  /** The uses came from the person (saved or picked), not from what is set up already. */
  picked: boolean;
  /** A password step preceded the welcome on this install. */
  fresh: boolean;
  /** The other assistants with a folder on this computer (Hermes, pi…): when there are any, a step offers to bring in what they know. */
  found: string[];
  /** The Bring in dialog is open over the tour. */
  bringIn: boolean;
  /** The other browsers on this computer have bookmarks or history to bring in (desktop apps only): a step offers them. */
  browsers: boolean;
  /** Another browser is this computer's default and Hydor can be chosen (desktop apps only): a step offers it. */
  defaultable: boolean;
}

const useTour = create<TourState>(() => ({ open: false, closing: false, i: 0, signIn: null, install: null, accountsRev: 0, uses: [], picked: false, fresh: false, found: [], bringIn: false, browsers: false, defaultable: false }));

/** The tour is on screen (tips wait for it). */
export const tourOpen = () => useTour.getState().open;
/** The same for a page that shows or hides something with the tour (the Browser page's bars). */
export const useTourOpen = () => useTour((s) => s.open);

let tourRun = 0;
let closeTimer = 0;
let builtTimer = 0;
/** The Browser page was told the import was offered (by the tour's page), this time. */
let offered = false;

/** Opens the tour, at its start or at one step. */
export function startTour(from?: string, fresh = false) {
  // The tour sets up the owner's app (agents, accounts, folders): an account never sees it.
  if (!isAdminNow()) return;
  window.clearTimeout(closeTimer);
  window.clearTimeout(builtTimer);
  const run = ++tourRun;
  const saved = savedUses();
  const uses = saved ?? [];
  resume = from ? null : savedResume();
  offered = false;
  const i = from ? steps(uses, [], false).findIndex((s) => s.id === from) : 0;
  useTour.setState({ open: true, closing: false, i: Math.max(0, i), signIn: null, install: null, uses, picked: !!saved, fresh, found: [], bringIn: false, browsers: false, defaultable: false });
  // Which assistants are here is looked up as the tour opens; the step comes (and the dots count it) once it is known.
  api<{ found: { name: string }[] }>('/api/memory/bring-in/found')
    .then((r) => arrives(run, { found: r.found.map((f) => f.name) }))
    .catch(() => {});
  // The same for the other browsers' bookmarks and history, in a desktop app (the one on this computer).
  if (DESKTOP_APP && !machineId) void loadBrowsers().then((rows) => arrives(run, { browsers: rows.length > 0 }));
  // And whether another browser is the default: a step offers Hydor (Skip there starts no three-week clock: the Browser page's offer is its own).
  if (DESKTOP_APP && !machineId) void loadDefaultBrowser().then((now) => arrives(run, { defaultable: !!now && now.can && now.state !== 'yes' }));
}

/** Where the tour was left to allow Hydor Full Disk Access (the app may need reopening): the step it comes back to, and when. */
const RESUME_KEY = 'wa.tour.resume';
const RESUME_FOR = 30 * 60_000;

/** The step wanted when the tour starts by itself after that, once it is in the list. */
let resume: string | null = null;

function savedResume(): string | null {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(RESUME_KEY) ?? 'null');
    if (v && typeof v === 'object' && 'step' in v && 'at' in v && typeof v.step === 'string' && typeof v.at === 'number' && Date.now() - v.at < RESUME_FOR) return v.step;
  } catch {}
  forgetResume();
  return null;
}

function forgetResume() {
  resume = null;
  try {
    localStorage.removeItem(RESUME_KEY);
  } catch {}
}

/** Sets what arrives after the tour opened (the assistants found, the browsers) so the step the person is on stays the one shown;
 * a step wanted (the one the tour was left at) is jumped to when it appears, while the person is still on the first page. */
function arrives(run: number, set: Partial<Pick<TourState, 'found' | 'browsers' | 'defaultable'>>) {
  const s = useTour.getState();
  if (run !== tourRun || !s.open || s.closing) return;
  const before = steps(s.uses, s.found, s.browsers, s.defaultable);
  const after = steps(s.uses, set.found ?? s.found, set.browsers ?? s.browsers, set.defaultable ?? s.defaultable);
  let id = before[Math.min(s.i, before.length - 1)]?.id;
  if (resume && s.i === 0 && after.some((x) => x.id === resume)) {
    id = resume;
    forgetResume();
  }
  const at = after.findIndex((x) => x.id === id);
  useTour.setState(at >= 0 ? { ...set, i: at } : set);
}

/** Closes the tour as the rest of the app arrives; finishing it readies the message box. Finishing it turns the tips
 * after it on; skipping it turns them off; closing it (✕ or Esc) leaves them as they were. */
function endTour(finished = false, skipped = false) {
  const s = useTour.getState();
  if (!s.open || s.closing) return;
  useTour.setState({ closing: true, signIn: null, install: null, bringIn: false });
  forgetResume();
  window.clearTimeout(closeTimer);
  closeTimer = window.setTimeout(() => {
    useTour.setState({ open: false, closing: false });
    if (useUI.getState().drawerOpen) useUI.getState().set({ drawerOpen: false });
  }, 380);
  // Once the rest has arrived the app is itself again, and the message box shows it is ready.
  window.clearTimeout(builtTimer);
  builtTimer = window.setTimeout(() => {
    build(null);
    if (finished) invite();
  }, 700);
  const boot = useApp.getState().boot;
  if (boot && boot.tourSeen < TOUR_VERSION) useApp.getState().set({ boot: { ...boot, tourSeen: TOUR_VERSION } });
  if (isAdminNow()) post('/api/tour', { version: TOUR_VERSION }).catch(() => {});
  tourDone(TOUR_VERSION, finished ? true : skipped ? false : undefined);
}

/** After the tour: the message box glows once, ready for the first task. */
function invite() {
  const box = document.querySelector<HTMLElement>('[data-tour="composer"]');
  if (!box) return;
  box.classList.remove('tour-invite');
  void box.offsetWidth;
  box.classList.add('tour-invite');
  setTimeout(() => box.classList.remove('tour-invite'), 1500);
  if (!window.matchMedia('(pointer: coarse)').matches) box.querySelector('textarea')?.focus({ preventScroll: true });
}

/** The start page's agent, when the one it has is not among those chosen. */
function pickAgent(uses: Use[]) {
  const cur = startSettings().agent ?? '';
  const own = useApp.getState().boot?.acpAgents.filter((a) => !a.builtin && !acpAccountAgent(a)) ?? [];
  const fits = (v: string) =>
    v === 'claude'
      ? uses.includes('claude')
      : v === 'codex'
        ? uses.includes('codex')
        : v === 'acp:grok'
          ? uses.includes('grok')
          : v === 'acp:antigravity'
            ? uses.includes('google')
            : v === 'acp:console'
              ? uses.includes('openrouter') || uses.includes('local')
              : v.startsWith('acp:') && uses.includes('agents');
  if (cur && fits(cur)) return;
  // A program ticked but not signed in is passed over for the next ticked one.
  const programs = useApp.getState().boot?.programs;
  const ticked = ['claude', 'codex', 'acp:grok', 'acp:antigravity', 'acp:console', ...own.map((a) => `acp:${a.id}`)].filter(fits);
  const next = ticked.find((v) => programUsable(programs, v)) ?? ticked[0];
  const now = lastAgent();
  if (!next || next === (cur || agentKey(now.agent, now.acp))) return;
  // Kept for the start page, which may open after this; an open one takes it at once.
  saveStart({ agent: next });
  window.dispatchEvent(new CustomEvent('wa:agent', { detail: next }));
}

/** Puts words in the message box, as a link to the start page does, and leaves them for you to send or change. */
export function tryWords(text: string) {
  go(`/?prompt=${encodeURIComponent(text)}`);
  setTimeout(() => {
    if (!window.matchMedia('(pointer: coarse)').matches) document.querySelector<HTMLTextAreaElement>('[data-tour="composer"] textarea')?.focus({ preventScroll: true });
  }, 120);
}

// ---- things to do inside steps ----------------------------------------------------------

/** A plan as the CLIs name it ("max", "free"), as people read it. */
const planName = (p?: string) => (p ? p[0].toUpperCase() + p.slice(1) : '');

const Connected = ({ label = 'Connected' }: { label?: string }) => (
  <span className="flex shrink-0 items-center gap-1.5 text-[12.5px] text-fg-2">
    <Check size={14} className="text-ok" /> {label}
  </span>
);

const TILES: { id: Use; title: string; sub: string; icon: ReactNode }[] = [
  { id: 'claude', title: 'Claude', sub: 'Pro or Max', icon: <AgentIcon agent="claude" size={21} /> },
  { id: 'codex', title: 'ChatGPT', sub: 'Codex · Plus or Pro', icon: <AgentIcon agent="codex" size={21} /> },
  { id: 'google', title: 'Google AI (Gemini)', sub: 'Plus, Pro or Ultra', icon: <AgentIcon agent="antigravity" size={21} /> },
  { id: 'grok', title: 'Grok', sub: 'SuperGrok or X', icon: <AgentIcon agent="grok" size={21} /> },
  { id: 'openrouter', title: 'Pay as you go', sub: 'OpenRouter', icon: <Cloud size={20} /> },
  { id: 'local', title: 'Free, on this computer', sub: 'Local models', icon: <Cpu size={20} /> },
  { id: 'agents', title: 'Other agents', sub: 'Gemini CLI, OpenCode, Goose', icon: <Blocks size={20} /> },
];

/** The choice the tour adapts to; what is set up already starts ticked. */
function UsesPicker() {
  const uses = useTour((s) => s.uses);
  const {
    signedIn: acc,
    models: { data: models },
  } = useTourData();
  useEffect(() => {
    // Discovery can finish in either order. Never overwrite a choice already made.
    if (useTour.getState().picked) return;
    const have: Record<Use, boolean> = {
      claude: !!acc?.claude?.loggedIn,
      codex: !!acc?.codex?.loggedIn,
      grok: !!acc?.grok?.loggedIn,
      google: !!acc?.antigravity?.loggedIn,
      openrouter: !!models?.openrouter.keyHint,
      local: !!models?.local.length,
      agents: !!useApp.getState().boot?.acpAgents.some((x) => !x.builtin && !acpAccountAgent(x)),
    };
    const found = USES.filter((u) => have[u]);
    if (found.length && found.join() !== useTour.getState().uses.join()) useTour.setState({ uses: found });
  }, [acc, models]);
  const toggle = (u: Use) => useTour.setState((s) => ({ uses: USES.filter((x) => (x === u ? !s.uses.includes(u) : s.uses.includes(x))), picked: true }));
  const status = (u: Use): string | null => {
    const plan = PLAN_AGENT[u];
    if (plan) {
      const s = acc?.[plan];
      return s?.loggedIn ? `Signed in${s.plan ? ` · ${planName(s.plan)}` : ''}` : null;
    }
    if (!models) return null;
    const pinned = models.openrouter.pinned.length;
    if (u === 'openrouter') return !models.openrouter.keyHint ? null : pinned === 1 ? 'Connected · 1 model' : pinned ? `Connected · ${pinned} models` : 'Connected';
    if (u === 'local') {
      if (models.local.length) return `${models.local.length} model${models.local.length > 1 ? 's' : ''} here already`;
      const g = models.machine.gpus[0];
      return models.machine.apple ? `Private AI on your ${models.machine.apple.chip.replace(/^Apple\s+/, '')}` : g ? `Private AI on your ${shortGpu(g.name)}` : null;
    }
    return null;
  };
  // A saved or newly discovered choice should never be hidden behind More options.
  const [more, setMore] = useState(false);
  const row = (t: (typeof TILES)[number]) => {
    const on = uses.includes(t.id);
    const hint = status(t.id);
    return (
      <button key={t.id} type="button" aria-pressed={on} onClick={() => toggle(t.id)} className="tour-provider">
        <span className="tour-tile-icon">{t.icon}</span>
        <span className="tour-provider-info">
          <span>{t.title}</span>
          <span className={hint ? 'text-ok' : 'text-fg-3'}>{hint ?? t.sub}</span>
        </span>
        <span className="tour-check" aria-hidden>{on && <Check size={13} strokeWidth={3} />}</span>
      </button>
    );
  };
  const extra = TILES.filter((t) => !PLAN_AGENT[t.id]);
  const hidden = extra.filter((t) => !uses.includes(t.id));
  return (
    <div className="tour-providers">
      {TILES.filter((t) => PLAN_AGENT[t.id]).map(row)}
      {hidden.length > 0 && (
        <button type="button" className="tour-more" aria-expanded={more} onClick={() => setMore(!more)}>
          More options <ChevronDown size={16} />
        </button>
      )}
      {extra.filter((t) => more || uses.includes(t.id)).map(row)}
    </div>
  );
}

function AccountsSetup() {
  const uses = useTour((s) => s.uses);
  const { accounts, signedIn: acc, clients } = useTourData();
  const missing = clients.data?.clients.filter((c) => c.source === 'missing').map((c) => c.id) ?? [];
  if (accounts.error) return <Pending read={accounts} label="Checking…" />;
  const plans = TILES.filter((t) => PLAN_AGENT[t.id] && uses.includes(t.id));
  const hint = (a: AccountAgent, s: AccountStatus, plan: string) => {
    if (s.install || missing.includes(a) || (a === 'grok' && /not installed/i.test(s.error ?? ''))) return 'Signing in installs it first: it takes a minute';
    if (!s.error) return plan;
    return (
      <details>
        <summary>
          {plan} <ChevronDown size={13} aria-hidden />
        </summary>
        <span translate="no">{s.error}</span>
      </details>
    );
  };
  return (
    <div className="tour-list tour-accounts">
      {plans.map((t) => {
        const a = PLAN_AGENT[t.id]!;
        const s: AccountStatus | undefined = acc ? (acc[a] ?? { agent: a, loggedIn: false }) : undefined;
        return (
          <div key={a} className="tour-row">
            <span className="tour-tile-icon">
              <AgentIcon agent={a} size={19} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-medium text-fg">{t.title}</div>
              <div className="tour-caption">
                {!s ? (
                  <span role="status" className="tour-checking">
                    <span className="sr-only">Checking…</span>
                  </span>
                ) : s.loggedIn ? (
                  `${s.email ?? 'Signed in'}${s.plan ? ` · ${planName(s.plan)}` : ''}`
                ) : (
                  hint(a, s, t.sub)
                )}
              </div>
            </div>
            {!s ? (
              <span className="tour-wait-button" aria-hidden />
            ) : s.loggedIn ? (
              <Connected />
            ) : (
              <Button size="sm" variant="primary" className="tour-action" onClick={() => useTour.setState({ signIn: a, install: s.install ?? null })}>
                Sign in
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

function AgentsSetup() {
  const { agents } = useTourData();
  const { data } = agents;
  if (!data) return <Pending read={agents} label="Checking…" rows={5} />;
  const add = (d: AgentDef) => post('/api/acp-agents', { id: d.id, name: d.name, command: d.command, args: d.args, env: d.env }).catch(toastError);
  // The app installs the ones published on npm by itself.
  const installs = (d: AgentDef) => !!d.hint?.startsWith('npm install');
  // Grok Build and Antigravity CLI have tiles of their own.
  const rows = [...data.agents.filter((a) => !a.builtin && !acpAccountAgent(a)).map((a) => ({ a, added: true })), ...data.presets.filter((a) => !acpAccountAgent(a)).map((a) => ({ a, added: false }))];
  return (
    <div className="tour-list tour-agents">
      {rows.map(({ a, added }) => (
        <div key={a.id} className="tour-row">
          <AgentIcon agent="acp" name={a.name} size={19} />
          <div className="min-w-0 flex-1">
            <div translate="no" className="wrap-anywhere text-[14px] font-medium text-fg">
              {a.name}
            </div>
            {a.installed ? (
              <div className="tour-caption">{added ? 'Ready: sign in to it once in its own program' : 'On this computer'}</div>
            ) : installs(a) ? (
              added && <div className="tour-caption">Installing…</div>
            ) : (
              a.hint && (
                <details className="tour-caption">
                  <summary>
                    <span>Installation required</span> <ChevronDown size={13} aria-hidden />
                  </summary>
                  <span translate="no">{a.hint}</span>
                </details>
              )
            )}
          </div>
          {added ? (
            <Connected label="Added" />
          ) : (
            <Button size="sm" variant="secondary" className="tour-action" icon={<Plus size={13} />} onClick={() => add(a)}>
              Add
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}

function NotifySetup() {
  const { push: st, setPush: setSt } = useTourData();
  const [busy, setBusy] = useState(false);
  if (st === null) return null;
  if (st === 'on' || st === 'app')
    return (
      <div className="flex items-center gap-1.5 text-[13px] text-fg-2">
        <Check size={14} className="text-ok" /> Notifications are on for this device
      </div>
    );
  if (st === 'unsupported' || st === 'denied')
    return (
      <div className="text-[12.5px] text-balance text-fg-3">
        {st === 'denied' ? 'Notifications are blocked for this site; allow them in the browser’s settings first.' : 'This browser can’t show notifications here. On an iPhone, add the app to your Home Screen first.'}
      </div>
    );
  return (
    <Button
      size="sm"
      variant="secondary"
      icon={<Bell size={14} />}
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          setSt(await enablePush());
        } catch (e) {
          toastError(e);
        } finally {
          setBusy(false);
        }
      }}
    >
      Turn on notifications
    </Button>
  );
}

/**
 * In a desktop app, its notifications are the system's, which the system has to allow: a test one shows when it does;
 * when it does not, the system's settings open where you allow them, and coming back tries again.
 */
function SystemNotifySetup() {
  const { push } = useTourData();
  const [state, setSt] = useState<'ask' | 'busy' | 'on' | 'settings' | 'off'>('ask');
  const st = state === 'ask' && push === 'on' ? 'on' : state;
  useEffect(() => {
    if (st !== 'settings') return;
    return whenBack(() => void testSystemNotice().then((r) => r?.ok && setSt('on')));
  }, [st]);
  const turnOn = async () => {
    setSt('busy');
    setSt(await turnOnSystemNotices());
  };
  if (st === 'on')
    return (
      <div className="flex items-center gap-1.5 text-[13px] text-fg-2">
        <Check size={14} className="text-ok" /> Notifications are on for this device
      </div>
    );
  if (st === 'off') return <div className="text-[12.5px] text-balance text-fg-3">Your desktop isn’t showing Hydor’s notifications, so they show inside the app.</div>;
  if (st === 'settings')
    return (
      <div className="space-y-2">
        <div className="text-[12.5px] text-balance text-fg-3">
          {desktopSystem === 'windows' ? 'In Settings, turn on notifications for Hydor, then come back here.' : 'In System Settings, turn on Allow notifications for Hydor, then come back here.'}
        </div>
        <Button size="sm" variant="secondary" icon={<Bell size={14} />} onClick={turnOn}>
          Check again
        </Button>
      </div>
    );
  return (
    <Button size="sm" variant="secondary" icon={<Bell size={14} />} disabled={st === 'busy'} onClick={turnOn}>
      Turn on notifications
    </Button>
  );
}

/** The desktop apps' offer to set the app up on a phone: Set it up ends the tour there; Not now (the step's Next) goes on. */
function PhoneSetup() {
  return (
    <Button
      size="sm"
      variant="secondary"
      icon={<Smartphone size={14} />}
      onClick={() => {
        endTour(true);
        go('/settings?s=phone');
      }}
    >
      Set it up
    </Button>
  );
}

/** The assistants found, and the button that opens Bring in over the tour (the dialog lists what would come first). */
function BringInStep() {
  const found = useTour((s) => s.found);
  return (
    <div className="grid gap-3">
      <div>
        <Button variant="secondary" className="tour-action" icon={<Import size={15} />} onClick={() => useTour.setState({ bringIn: true })}>
          Bring in what they know
        </Button>
      </div>
      {found.length > 0 && (
        <div className="tour-found">
          <p>You can also bring in memory and skills from these agents.</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {found.map((n) => (
              <span key={n} className="rounded-full border border-line bg-bg-1 px-3 py-1 text-[13px] text-fg-2" translate="no">
                {n}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Bookmarks and history of the other browsers here. */
function BrowsersStep() {
  // Allowing Hydor Full Disk Access may need the app reopened: the tour comes back to this page then.
  const left = () => {
    try {
      localStorage.setItem(RESUME_KEY, JSON.stringify({ step: 'browsers', at: Date.now() }));
    } catch {}
  };
  return <ImportBrowsers onSettings={left} />;
}

/** Make default, and what it did: the system asks, or its settings open, or it is done. */
function DefaultBrowserStep() {
  const now = useDefaultBrowser((s) => s.now);
  const [busy, setBusy] = useState(false);
  // Back from the system's dialog or settings: its answer may have changed.
  useEffect(() => {
    const again = () => void loadDefaultBrowser();
    window.addEventListener('focus', again);
    return () => window.removeEventListener('focus', again);
  }, []);
  if (now?.state === 'yes') return <div className="text-[14px] font-medium text-ok">Hydor is your default browser</div>;
  return (
    <div className="grid gap-2">
      <div>
        <Button
          variant="secondary"
          icon={<Globe size={15} />}
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            await makeDefaultBrowser();
            setBusy(false);
          }}
        >
          Make default
        </Button>
      </div>
      {now?.how === 'settings' && <div className="text-[12.5px] text-fg-3">Windows asks you to choose Hydor in its own Settings.</div>}
    </div>
  );
}

const FIRST_TASKS = ['Plan a 3-day trip to Lisbon in May', 'Sum up a PDF I drop in', 'Make a budget spreadsheet for a small café'];
/** Requests that one of the ready-made apps answers. */
const APP_TASKS = ['Plan 4 days in Lisbon in May', 'Compare the three best e-bikes under $2,000', 'What will the weather be like in Rome this weekend?'];

function TryThese({ finish, tasks = FIRST_TASKS }: { finish?: boolean; tasks?: string[] }) {
  return (
    <div>
      <div className="mb-2 text-[12px] font-medium text-fg-3">{finish ? 'Start with one of these:' : 'Try it: put one in the box'}</div>
      <div className="tour-examples">
        {tasks.map((t) => (
          <button
            key={t}
            type="button"
            className="tour-try"
            onClick={(e) => {
              // The words as they show, in the app's language.
              tryWords(e.currentTarget.textContent?.trim() || t);
              if (finish) endTour(true);
            }}
          >
            <span>{t}</span> <ArrowUpRight aria-hidden size={15} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** What the dot by each session means, moving as it does in the list. */
function DotsLegend() {
  return (
    <div className="grid gap-1.5 text-[13px] text-fg-2">
      {(
        [
          ['bg-busy breathe', 'Working on it'],
          ['bg-warn', 'Needs you: a question, or a yes or no'],
          ['bg-ok', 'Done'],
        ] as const
      ).map(([c, t]) => (
        <span key={t} className="flex items-center gap-2.5">
          <span className={cx('h-2.5 w-2.5 shrink-0 rounded-full', c)} />
          {t}
        </span>
      ))}
    </div>
  );
}

// ---- the steps ----------------------------------------------------------------------------

function steps(uses: Use[], found: string[], browsers: boolean, defaultable = false): Step[] {
  const has = (u: Use) => uses.includes(u);
  const cli = has('claude') || has('codex');
  const plans = uses.filter((u) => PLAN_AGENT[u]);
  const list: Step[] = [];
  list.push(
    {
      id: 'welcome',
      title: 'Welcome to Hydor',
      body: 'Ask an AI agent to research a topic, organize your files, or build an app.',
      next: 'Get started',
    },
    {
      id: 'choose',
      title: 'Choose your agents',
      body: 'Select one or more. You can add others later in Settings.',
      Extra: UsesPicker,
      ready: (u) => u.length > 0,
      next: 'Continue',
    },
  );
  if (plans.length)
    list.push({
      id: 'accounts',
      title: plans.length > 1 ? 'Sign in to your plans' : { claude: 'Sign in to Claude', codex: 'Sign in to ChatGPT', grok: 'Sign in to Grok', google: 'Sign in to Google AI' }[plans[0] as 'claude' | 'codex' | 'grok' | 'google'],
      body: plans.length > 1 ? 'Sign in once to use your existing plans on all your devices.' : 'Sign in once to use your existing plan on all your devices.',
      Extra: AccountsSetup,
    });
  if (has('openrouter'))
    list.push(
      {
        id: 'openrouter',
        title: 'Pay as you go',
        body: 'Access models from different providers and pay per request with OpenRouter.',
        Extra: TourOpenRouter,
      },
      {
        id: 'media',
        title: 'Pictures, music, voices and videos',
        body: 'Choose your media models. You’ll see the price before each request.',
        Extra: TourMedia,
      },
    );
  if (has('local'))
    list.push({
      id: 'local',
      title: 'Free AI on this computer',
      body: 'Run models privately on this computer at no extra cost.',
      Extra: TourLocal,
    });
  if (has('agents'))
    list.push({
      id: 'agents',
      title: 'Other agents',
      body: 'Add the agents you use. Sign in to each in its own app.',
      Extra: AgentsSetup,
    });
  // For everyone: what ChatGPT and Claude know comes from the export they email, and what another agent's folder on
  // this computer holds (memory and skills) from the folder; the step says which it found, and Bring in opens over it.
  list.push({
    id: 'bring-in',
    title: found.length ? 'Coming from another agent?' : 'Coming from ChatGPT or Claude?',
    body: 'Review notes from a ChatGPT or Claude export and choose what to keep.',
    Extra: BringInStep,
  });
  // In a desktop app, its own browser can take in what the other browsers here know: bookmarks and history.
  if (browsers)
    list.push({
      id: 'browsers',
      title: 'Bring in your bookmarks and history?',
      body: 'Hydor has a browser of its own. Bring in what the browsers on this computer know, so your sites are a click away and the address bar suggests them. It all stays on this computer.',
      Extra: BrowsersStep,
    });
  // After it: Hydor as the default browser (desktop apps, while another browser is). Skip here asks nothing again.
  if (defaultable)
    list.push({
      id: 'default-browser',
      title: 'Make Hydor your default browser?',
      body: 'Links in your mail and other apps would open in a new tab of Hydor’s browser, where agents can help with the page. You can change it any time in Settings → Capabilities → Browser.',
      Extra: DefaultBrowserStep,
      next: () => (useDefaultBrowser.getState().now?.state === 'yes' ? 'Next' : 'Skip'),
    });
  // The tour introduces the message box before Options and its model and folder choices.
  list.push(
    {
      id: 'composer',
      target: 'composer',
      route: '/',
      title: 'Your first task',
      body: 'Write a request or choose an example. Drop files here and press Enter to send.',
      Extra: () => <TryThese />,
    },
    {
      id: 'start-bar',
      target: 'start-bar',
      focus: 'composer',
      route: '/',
      title: 'Choose who does it, and where',
      body: 'Pick a model and a folder. Open Options to change agents. Hydor remembers your choices.',
    },
    {
      id: 'pickers',
      target: 'pickers',
      focus: 'composer',
      route: '/',
      title: 'Decide how much it may do',
      body: cli ? 'Choose when the agent asks for permission and how hard it thinks in Options.' : 'Choose when the agent asks for permission in Options.',
    },
    {
      id: 'sessions',
      target: 'sessions',
      sidebar: true,
      title: 'Pick up where you left off',
      body: 'Reopen a conversation in the sidebar. The dot shows what the agent is doing.',
      Extra: DotsLegend,
    },
    {
      id: 'tools',
      target: 'tools',
      sidebar: true,
      title: 'Find your way around',
      body: (
        <>
          <span>Find your work in Projects, browse Files or check Inbox. Search looks across Hydor.</span> {ownBrowserHere() && <span>Open Browser to work on a site with an agent.</span>}
        </>
      ),
    },
    {
      id: 'apps',
      target: 'nav-apps',
      sidebar: true,
      title: 'Apps for the jobs you repeat',
      body: 'Use an app for a task you repeat, or ask an agent to build one for you.',
      Extra: () => <TryThese tasks={APP_TASKS} />,
    },
    {
      id: 'notify',
      target: 'nav-settings',
      sidebar: true,
      title: 'Hear when it’s done',
      body: 'Get notified when an agent finishes or needs you. Change this anytime in Settings.',
      Extra: systemNotices ? SystemNotifySetup : NotifySetup,
    },
  );
  // In a desktop app: the same on a phone, through Tailscale (Settings → App → Use on your phone); skipped with one click.
  if (PHONE_STEP)
    list.push({
      id: 'phone',
      target: 'nav-settings',
      sidebar: true,
      title: 'Use it on your phone too?',
      body: 'Use Tailscale to follow your agents and reply securely from your phone.',
      next: 'Not now',
      Extra: PhoneSetup,
    });
  list.push({
    id: 'done',
    title: 'You’re all set',
    body: 'You can change your choices in Settings and replay this tour from Help.',
    next: 'Finish',
    Extra: () => (
      <div className="grid gap-4">
        <TryThese finish />
        <div>
          <Button
            variant="secondary"
            icon={<Sparkles size={15} />}
            onClick={() => {
              endTour(true);
              goApp('/guide#what-hydor-can-do');
            }}
          >
            See what Hydor can do
          </Button>
        </div>
      </div>
    ),
  });
  return list;
}

// The new install's first screen counts the tour's steps without the tour (setup.ts): checked here while developing.
if (import.meta.env.DEV && steps([], [], false).length + 1 !== TOUR_SETUP_STEPS)
  console.warn(`TOUR_SETUP_STEPS is ${TOUR_SETUP_STEPS} in tour/setup.ts, but a new install's tour has ${steps([], [], false).length + 1} steps`);

// ---- the overlay ----------------------------------------------------------------------------

const PAD = 6;
const GAP = 16;
const EDGE = 16;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Where the card goes: beside the target (right of the sidebar, else below or above), else in the middle. */
function placeCard(r: DOMRect | null, w: number, h: number, mobile: boolean, sidebar?: boolean): { left: number; top: number } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!r) return { left: (vw - w) / 2, top: clamp((vh - h) / 2, EDGE, vh - EDGE - h) };
  const below = r.bottom + PAD + GAP;
  const above = r.top - PAD - GAP - h;
  const right = r.right + PAD + GAP;
  if (sidebar && right + w <= vw - EDGE) return { left: right, top: clamp(r.top + r.height / 2 - h / 2, EDGE, vh - EDGE - h) };
  const beside = r.left - PAD - GAP - w;
  if (!sidebar && beside >= EDGE && below + h > vh - EDGE && above < EDGE)
    return { left: beside, top: clamp(r.top, EDGE, vh - EDGE - h) };
  const left = mobile ? EDGE : clamp(r.left + r.width / 2 - w / 2, EDGE, vw - EDGE - w);
  if (below + h <= vh - EDGE) return { left, top: below };
  if (above >= EDGE) return { left, top: above };
  if (right + w <= vw - EDGE) return { left: right, top: clamp(r.top, EDGE, vh - EDGE - h) };
  return { left, top: vh - EDGE - h };
}

/** A target's box with room around it. */
const around = (r: DOMRect): Box => ({ x: r.left - PAD, y: r.top - PAD, w: r.width + PAD * 2, h: r.height + PAD * 2 });

/** Elements' boxes where they come to rest: whatever is moving them in (their own entrance or one around them, the
 * sidebar sliding in, the drawer opening) is taken to its end for the reading and put back as it was. So the light
 * and the card go straight to a part's place, instead of following it there. */
function settled(els: Element[]): DOMRect[] {
  const moving = document.getAnimations().flatMap((a) => {
    const fx = a.effect;
    if (a.playState !== 'running' || typeof a.currentTime !== 'number' || !(fx instanceof KeyframeEffect) || fx.pseudoElement || !els.some((el) => fx.target?.contains(el))) return [];
    const { endTime, activeDuration } = fx.getComputedTiming();
    // A hair short of the end, which looks the same: a transition taken right to it would finish.
    return typeof endTime === 'number' && Number.isFinite(endTime) && typeof activeDuration === 'number' ? [{ a, now: a.currentTime, end: endTime - activeDuration / 1000 }] : [];
  });
  for (const m of moving) m.a.currentTime = m.end;
  const boxes = els.map((el) => el.getBoundingClientRect());
  for (const m of moving) m.a.currentTime = m.now;
  return boxes;
}

/** How long a step waits for its target to show before its card goes to the middle. */
const WAIT = 800;

/** A box a step of the way to where it is going, there once close. */
function glide(cur: Box | null, goal: Box, k: number): Box {
  if (!cur) return goal;
  const b: Box = { x: cur.x + (goal.x - cur.x) * k, y: cur.y + (goal.y - cur.y) * k, w: cur.w + (goal.w - cur.w) * k, h: cur.h + (goal.h - cur.h) * k };
  return Math.abs(b.x - goal.x) + Math.abs(b.y - goal.y) + Math.abs(b.w - goal.w) + Math.abs(b.h - goal.h) < 0.5 ? goal : b;
}

/** The dimmed page with a rounded hole where the target is. */
function holePath(b: Box): string {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const x = Math.round(b.x);
  const y = Math.round(b.y);
  const w = Math.round(b.w);
  const h = Math.round(b.h);
  if (w < 2 || h < 2) return 'none';
  const r = Math.min(14, w / 2, h / 2);
  return `path(evenodd, "M0 0H${vw}V${vh}H0Z M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z")`;
}

const editable = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

/** Setup uses a single centered column. Only the content scrolls when the window is short. */
const STEP_ICONS: Partial<Record<string, typeof Cloud>> = {
  choose: Layers,
  accounts: KeyRound,
  openrouter: Cloud,
  media: Shapes,
  local: Cpu,
  agents: Blocks,
  'bring-in': Import,
  browsers: Globe,
  'default-browser': Globe,
};

function TourPage(p: {
  step: Step;
  at: number;
  total: number;
  out: boolean;
  ready: boolean;
  onBack?: () => void;
  onNext: () => void;
  onSkip: () => void;
  water: ReactNode;
}) {
  const { step, at, total, out, ready } = p;
  const Extra = step.Extra;
  const Icon = STEP_ICONS[step.id];
  const gradient = useId();
  const singlePlan = useTour((s) => s.uses.filter((u) => PLAN_AGENT[u]).length === 1);
  const intro = step.id === 'welcome' || step.id === 'choose';
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={out ? undefined : 'tour-title'}
      inert={out}
      data-step={step.id}
      className={cx('tour-page fixed inset-0', out && 'tour-page-out', Icon && 'tour-setup', step.id === 'accounts' && singlePlan && 'tour-single')}
    >
      <div className="tour-nav">
        {p.onBack && <Back onClick={p.onBack} />}
        {intro ? (
          <button type="button" className="tour-skip" onClick={p.onSkip}>
            Skip the tour
          </button>
        ) : (
          <CloseTour />
        )}
      </div>
      <div className="tour-stage">
        <div className="tour-scroll" key={step.id}>
          {Icon && (
            <Icon className="tour-symbol" strokeWidth={1.65} stroke={`url(#${gradient})`} aria-hidden>
              <defs>
                <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x2="0" y2="24">
                  <stop stopColor="var(--tour-ice)" />
                  <stop offset="1" stopColor="var(--tour-deep)" />
                </linearGradient>
              </defs>
            </Icon>
          )}
          {(step.id === 'welcome' || step.id === 'done') && p.water}
          <h2 tabIndex={-1} id={out ? undefined : 'tour-title'}>
            {step.title}
          </h2>
          <div className="tour-description">{step.body}</div>
          {Extra && (
            <div className="tour-extra">
              <Extra />
            </div>
          )}
        </div>
        <div className="tour-foot">
          <button type="button" data-tour-next className="tour-primary" onClick={p.onNext} disabled={!ready}>
            {nextWords(step)}
          </button>
          <TourProgress at={at} total={total} />
        </div>
      </div>
    </div>
  );
}

function Back({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="tour-back" aria-label="Back" onClick={onClick}>
      <ChevronLeft size={19} />
    </button>
  );
}

function CloseTour() {
  return (
    <button type="button" className="tour-close" onClick={() => endTour()} aria-label="Close the tour" title="Close the tour (Esc)">
      <X size={17} />
    </button>
  );
}

export function Tour() {
  const { open, closing, i, signIn, install, accountsRev, uses, fresh, found, browsers, defaultable, bringIn } = useTour();
  useDefaultBrowser((s) => s.now?.state);
  const water = useTourWater(open);
  // A dialog is open over the tour: the tour waits under it.
  const [skipping, setSkipping] = useState(false);
  const over = !!signIn || bringIn || skipping;
  const boot = useApp((s) => s.boot);
  const mobile = useIsMobile();
  const [loc] = useLocation();
  const list = useMemo(() => steps(uses, found, browsers, defaultable), [uses, found, browsers, defaultable]);
  const step = open ? list[Math.min(i, list.length - 1)] : undefined;
  // Its page is the offer of the import: the Browser page need not make it again.
  const offersImport = step?.id === 'browsers';
  useEffect(() => {
    if (!offersImport || offered) return;
    offered = true;
    void savePrefs({ importOffered: true });
  }, [offersImport]);
  // The step's target as last looked for: where it comes to rest, or null while it is not there.
  const [seen, setSeen] = useState<{ id: string; r: DOMRect | null } | null>(null);
  // The step whose target has been waited for long enough.
  const [waited, setWaited] = useState<string>();
  // Where the card is, and whether it glides from there: once it has come in (until then it has no place to glide
  // from, and its first one moves as it learns its size).
  const [at, setAt] = useState<{ left: number; top: number } | null>(null);
  const [glides, setGlides] = useState(false);
  const [inner, setInner] = useState<HTMLDivElement | null>(null);
  const [foot, setFoot] = useState<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ inner: 0, foot: 0 });
  const scrim = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const hole = useRef<Box | null>(null);
  const mark = useRef<Box | null>(null);
  const auto = useRef(false);
  const onPage = !step?.target;
  // A page stays a moment once the tour moves into the app (or closes), going as the app comes in.
  const [page, setPage] = useState<{ n: number; out: boolean } | null>(null);
  const pageNow = step && onPage && !closing ? i : null;
  if (pageNow !== null && (page?.n !== pageNow || page.out)) setPage({ n: pageNow, out: false });
  else if (pageNow === null && page && !page.out) setPage({ n: page.n, out: true });
  useEffect(() => {
    if (!page?.out) return;
    const t = setTimeout(() => setPage(null), 220);
    return () => clearTimeout(t);
  }, [page]);

  // The parts of the app shown so far: each step's own, and the sidebar around those in it.
  const shown = useMemo(() => [...new Set(list.slice(0, i + 1).flatMap((s) => (!s.target ? [] : s.sidebar ? ['sidebar', s.target] : [s.target])))].join(' '), [list, i]);
  useLayoutEffect(() => {
    if (open) build(closing ? `${shown} all` : shown);
  }, [open, closing, shown]);

  // The first visit (or the first after the tour changed) opens it on the home page; a new install goes on from its
  // password at once.
  const admin = useIsAdmin();
  useEffect(() => {
    if (!admin) return;
    if (auto.current || open) return;
    if (takeAfterSetup()) {
      auto.current = true;
      startTour(undefined, true);
      return;
    }
    // Another machine's pages never open it: the tour is about this app, seen on the main one.
    if (!boot || boot.tourSeen >= TOUR_VERSION || loc !== '/' || machineId || !admin) return;
    auto.current = true;
    startTour();
  }, [boot, loc, open, admin]);

  // Put the page where the step's target is.
  useEffect(() => {
    if (!step || closing) return;
    if (step.route && location.pathname !== machineBase + step.route) go(step.route);
    const ui = useUI.getState();
    if (mobile) {
      if (!!step.sidebar !== ui.drawerOpen) ui.set({ drawerOpen: !!step.sidebar });
    } else if (step.target && !ui.sideOpen) ui.set({ sideOpen: true }); // there from the first part on, so the page keeps its place
    // The message box arrives with an agent picked from those chosen.
    if (step.route === '/') pickAgent(useTour.getState().uses);
  }, [step, mobile, closing]);

  // Follow the target (it may appear late, a page or the drawer opening, and move), and glide the hole after what is
  // in the light (the target, or the whole it is part of) and the ring after the target, to where they come to rest;
  // with no target both shut in the middle, and while one is still coming they stay where they are. The pages have no
  // light: it comes in where the app's first step points.
  useEffect(() => {
    if (!open || onPage) return;
    const id = step?.id ?? '';
    const t = setTimeout(() => setWaited(id), WAIT);
    let raf = 0;
    let last = performance.now();
    const since = last;
    let scrolled = false;
    let painted = '';
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const shut: Box = { x: innerWidth / 2, y: innerHeight / 2, w: 0, h: 0 };
      let lit: Box | null = shut;
      let ringed: Box | null = shut;
      if (step?.target && !over) {
        const el = document.querySelector(`[data-tour="${step.target}"]`);
        const whole = el && step.focus ? document.querySelector(`[data-tour="${step.focus}"]`) : null;
        const [r, w] = el ? settled(whole ? [el, whole] : [el]) : [];
        if (el && r && r.width > 0 && r.height > 0) {
          const f = whole && w && w.width > 0 && w.height > 0 ? w : r;
          if (!scrolled) {
            (whole ?? el).scrollIntoView({ block: 'nearest', inline: 'nearest' });
            scrolled = true;
          }
          lit = around(f);
          ringed = around(r);
          setSeen((p) => (p?.id === id && p.r && p.r.x === f.x && p.r.y === f.y && p.r.width === f.width && p.r.height === f.height ? p : { id, r: f }));
        } else {
          setSeen((p) => (p?.id === id && !p.r ? p : { id, r: null }));
          if (now - since < WAIT) lit = ringed = null;
        }
      }
      if (!scrim.current || !ring.current) {
        hole.current = mark.current = null;
        setSeen(null);
      } else if (lit && ringed) {
        const k = motionOn() ? 1 - Math.exp(-dt / 55) : 1;
        const h = (hole.current = glide(hole.current, lit, k));
        const m = (mark.current = glide(mark.current, ringed, k));
        const key = [h.x, h.y, h.w, h.h, m.x, m.y, m.w, m.h].map((v) => v.toFixed(1)).join() + `,${innerWidth},${innerHeight}`;
        if (key !== painted) {
          painted = key;
          scrim.current.style.clipPath = holePath(h);
          const s = ring.current.style;
          s.transform = `translate(${m.x}px, ${m.y}px)`;
          s.width = `${m.w}px`;
          s.height = `${m.h}px`;
          s.opacity = m.w > 8 && m.h > 8 ? '1' : '0';
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [open, step, over, onPage]);

  // The card grows and shrinks with what it holds.
  useLayoutEffect(() => {
    if (!inner || !foot) return;
    const measure = () => setSize({ inner: inner.offsetHeight, foot: foot.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(inner);
    ro.observe(foot);
    // The viewport can change even when neither the target nor the card changes size.
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [inner, foot]);

  const ready = !step?.ready || step.ready(uses);
  const next = () => {
    if (!ready) return;
    if (step?.id === 'choose') {
      try {
        localStorage.setItem(USES_KEY, JSON.stringify(uses));
      } catch {}
      useTour.setState({ picked: true });
    }
    if (i >= list.length - 1) endTour(true);
    else useTour.setState({ i: i + 1 });
  };
  const back = () => i > 0 && useTour.setState({ i: i - 1 });

  useEffect(() => {
    if (!step || over || closing) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        const dialog = document.getElementById('tour-title')?.closest('[role="dialog"]');
        if (!dialog) return;
        const controls = Array.from(dialog.querySelectorAll<HTMLElement>('button:enabled, input:enabled, select:enabled, textarea:enabled, a[href], summary, [tabindex="0"]')).filter((el) => el.getClientRects().length);
        const first = controls[0];
        const last = controls.at(-1);
        if (!dialog.contains(e.target as Node) || (e.shiftKey ? e.target === first : e.target === last)) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
        return;
      }
      if (editable(e.target)) return;
      if (e.key === 'Enter' && e.target === document.getElementById('tour-title')) {
        e.preventDefault();
        next();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        endTour();
      } else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') back();
    };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  });

  // Announce a new step even when Continue is disabled. Enter still advances from the title.
  const cardIn = !!at;
  useEffect(() => {
    if (step && !over && !closing) document.getElementById('tour-title')?.focus({ preventScroll: true });
  }, [step?.id, over, cardIn]);

  if (!step) return null;

  // The step's target, where it comes to rest, once found.
  const target = seen?.id === step.id ? seen.r : null;
  // One still coming: the card stays where it is (out of sight once it is known to be missing) until it is found, or
  // a moment has gone by and it goes to the middle. It first comes in once it has a place.
  const coming = !!step.target && !target && waited !== step.id;
  const missing = coming && seen?.id === step.id;
  // Use the empty side of a short window when there isn't room below the message box.
  const composer = step.focus === 'composer' || step.target === 'composer';
  const width = mobile ? window.innerWidth - EDGE * 2 : 372;
  const space = target && composer ? target.left : target && mobile && step.sidebar ? window.innerWidth - target.right : 0;
  const beside = Math.floor(space - PAD - GAP - EDGE);
  const w = window.innerHeight <= 540 && beside >= 210 ? Math.min(width, beside) : width;
  const maxH = window.innerHeight - EDGE * 2;
  const want = size.inner + size.foot + 2;
  const h = size.inner ? Math.min(want, maxH) : 0;
  const place = onPage ? null : coming ? at : placeCard(target, w, h || 280, mobile, step.sidebar);
  if (place?.left !== at?.left || place?.top !== at?.top) setAt(place);
  if (!place && glides) setGlides(false);
  const Extra = step.Extra;
  // Count the password screen on a fresh web install.
  const total = list.length + (fresh ? 1 : 0);
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
  return (
    <TourData key={tourRun} uses={uses} accountsRev={accountsRev} step={step.id}>
      {createPortal(
        // Under a sign-in's dialog while it is open.
        <div inert={over} className={cx('fixed inset-0', over ? 'z-[45]' : 'z-[55]', closing && 'pointer-events-none')} onPointerDown={(e) => e.target === e.currentTarget && e.preventDefault()}>
          {!onPage && (
            <>
              <div ref={scrim} className={cx('scrim tour-scrim pointer-events-none fixed inset-0', closing && 'opacity-0')} />
              {/* Out of sight until the light first lands. */}
              <div ref={ring} className={cx('tour-ring pointer-events-none fixed top-0 left-0 rounded-[14px] opacity-0', closing && 'invisible')} />
              {place && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="tour-title"
                  className={cx('tour-card tour-hint fixed flex flex-col overflow-hidden border border-line-2', closing && 'tour-card-out', missing && 'pointer-events-none opacity-0')}
                  onAnimationEnd={(e) => e.target === e.currentTarget && setGlides(true)}
                  style={{
                    left: place.left,
                    top: place.top,
                    width: w,
                    height: h || undefined,
                    transition: `${glides ? `left 160ms ${ease}, top 160ms ${ease}, ` : ''}width 160ms ${ease}, height 160ms ${ease}, opacity 200ms ease`,
                  }}
                >
                  <CloseTour />
                  <div key={step.id} className="min-h-0 flex-1" style={{ overflowY: want > maxH ? 'auto' : 'hidden' }}>
                    <div ref={setInner} className="tour-hint-content px-6 pt-6 pb-4">
                      <h2 tabIndex={-1} id="tour-title" className="pr-6 text-[22px] leading-tight font-semibold tracking-tight text-fg">
                        {step.title}
                      </h2>
                      <div className="tour-hint-body mt-2.5 text-[15px] leading-normal text-pretty text-fg-2">{step.body}</div>
                      {Extra && (
                        <div className={cx('tour-hint-extra mt-4', step.id === 'notify' && 'tour-notify')}>
                          <Extra />
                        </div>
                      )}
                    </div>
                  </div>
                  <div ref={setFoot} className="tour-hint-foot">
                    <Back onClick={back} />
                    <TourProgress at={i + (fresh ? 1 : 0)} total={total} />
                    <button data-tour-next type="button" className="tour-primary" onClick={next} disabled={!ready}>
                      {nextWords(step)}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
          {page && (
            <TourPage
              step={list[page.n]}
              at={page.n + (fresh ? 1 : 0)}
              total={total}
              out={page.out}
              ready={page.out || ready}
              onBack={page.n > 0 ? back : undefined}
              onNext={next}
              onSkip={() => setSkipping(true)}
              water={water}
            />
          )}
        </div>,
        document.body,
      )}
      <Dialog
        open={skipping}
        onClose={() => setSkipping(false)}
        title="Skip the tour?"
        width={400}
        footer={
          <div className="flex w-full flex-wrap justify-end gap-2">
            <Button
              variant="ghost"
              onClick={() => {
                setSkipping(false);
                endTour(false, true);
              }}
            >
              Skip the tour
            </Button>
            <Button autoFocus variant="primary" onClick={() => setSkipping(false)}>
              Keep going
            </Button>
          </div>
        }
      >
        Skipping also turns off tips. You can turn them back on in Settings.
      </Dialog>
      {bringIn && <BringIn open onClose={() => useTour.setState({ bringIn: false })} />}
      {signIn && (
        <LoginDialog
          agent={signIn}
          install={install ?? undefined}
          open
          onClose={() => useTour.setState({ signIn: null, install: null })}
          onDone={() => useTour.setState((s) => ({ accountsRev: s.accountsRev + 1 }))}
        />
      )}
    </TourData>
  );
}
