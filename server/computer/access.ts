// Who may use the computer, and when. Settings → Capabilities → Computer use turns it on (off at first) and, on a Mac,
// shows macOS's two permissions; each session asks the user once, on a card in its conversation (Allow for this
// session, or Not now); Stop (Esc, the menu bar or tray, ⌘⇧Esc on a Mac, Settings, the session's line) ends what an
// agent is doing and takes every session's allowance back until the user allows it again on the card. One session at
// a time moves the mouse, one action at a time. While an agent acts, a glow lines the screen's edges, the desktop
// app's menu bar or tray says so, and so do the pages.
import crypto from 'node:crypto';
import {
  AGENT_TAG,
  COMPUTER_ALLOW,
  COMPUTER_DENY,
  COMPUTER_WORDS,
  PRESS_ESC,
  type ComputerActive,
  type ComputerEvent,
  type ComputerPermissions,
  type ComputerState,
  type ComputerSystem,
  type ScreenAccess,
} from '../../shared/computer.ts';
import type { ApprovalRequest } from '../../shared/types.ts';
import { kvGet, kvSet, type DB } from '../db.ts';
import { askDesktop, desktop, tellDesktop } from '../desktop.ts';
import type { Deps, RunCtx } from '../features/types.ts';
import { appWords } from '../language/index.ts';
import { linuxMachine } from './linux.ts';
import { macMachine } from './mac.ts';
import type { Machine } from './machine.ts';
import type { Op } from './plan.ts';
import { windowsMachine } from './windows.ts';

const KEY = 'computer.settings';
/** After this long without an action, an agent is no longer using the computer (and another session may). */
export const IDLE_MS = 30_000;
/** How long the card waits for the user. */
const WAIT_MS = 15 * 60_000;
const SCREEN: ScreenAccess[] = ['granted', 'denied', 'not-determined', 'restricted', 'unknown'];

let deps: Deps | null = null;
export const setComputerDeps = (d: Deps) => (deps = d);

const MACHINES: Record<ComputerSystem, Machine> = { mac: macMachine, windows: windowsMachine, linux: linuxMachine };

/** Where the server runs, what keeps computer use from working there, and what macOS allows; the tests put stand-ins here. */
export const hooks = {
  /** The desktop app the server runs in (computer use works in any of them), or null. */
  system: (): ComputerSystem | null => desktop?.platform ?? null,
  machine: (): Machine => MACHINES[hooks.system() ?? 'mac'],
  /** What keeps it from working here now (Linux: Wayland, a library missing), or null. */
  problem: (): Promise<string | null> => hooks.machine().problem?.() ?? Promise.resolve(null),
  permissions: async (): Promise<ComputerPermissions | null> => {
    const r = await askDesktop<{ accessibility?: unknown; screen?: unknown }>({ what: 'permissions' }, 4000);
    return { accessibility: r.accessibility === true, screen: SCREEN.includes(r.screen as ScreenAccess) ? (r.screen as ScreenAccess) : 'unknown' };
  },
};

export function computerSettings(db: DB): { enabled: boolean } {
  try {
    return { enabled: JSON.parse(kvGet(db, KEY) ?? '{}').enabled === true };
  } catch {
    return { enabled: false };
  }
}

export function setComputerSettings(db: DB, patch: { enabled?: unknown }) {
  const next = { ...computerSettings(db) };
  if (patch.enabled !== undefined) next.enabled = !!patch.enabled;
  kvSet(db, KEY, JSON.stringify(next));
  // Turned off: whatever an agent is doing ends, and the sessions allowed ask again next time.
  if (!next.enabled) stopAll();
}

let perms: { at: number; p: ComputerPermissions | null } | null = null;
/** What macOS lets the app do now (asked of the Mac app, for a few seconds at a time); null when it does not say. */
export async function permissions(fresh = false): Promise<ComputerPermissions | null> {
  if (hooks.system() !== 'mac') return null;
  if (!fresh && perms && Date.now() - perms.at < 3000) return perms.p;
  let p: ComputerPermissions | null = null;
  try {
    p = await hooks.permissions();
  } catch {}
  perms = { at: Date.now(), p };
  return p;
}

// ---- sessions allowed, stopped, and the one at work --------------------------------------------------------------

const allowed = new Set<string>();
/** Sessions the user stopped: their card says so when they ask again. */
const stopped = new Set<string>();
const asking = new Map<string, Promise<string | null>>();
const approvalControllers = new Map<string, AbortController>();
let approvalEpoch = 0;
let active: (ComputerActive & { at: number }) | null = null;
let idleTimer: NodeJS.Timeout | null = null;
/** Actions under way, by session: Stop aborts them. */
const running = new Map<string, Set<AbortController>>();

export const activeView = (): ComputerActive | null => (active ? { key: active.key, title: active.title, since: active.since } : null);

/** The system's own words for the user (your Mac, your PC, your computer). */
export const wordsHere = () => COMPUTER_WORDS[hooks.system() ?? 'mac'];

function announce() {
  const tr = deps ? appWords(deps.db) : (s: string) => s;
  if (active) tellDesktop({ type: 'computer', active: true, title: active.title, using: tr(wordsHere().using), esc: tr(PRESS_ESC), agent: tr(AGENT_TAG), glow: hooks.machine().glow?.() ?? true });
  else if (!inputOwner) tellDesktop({ type: 'computer', active: false });
  deps?.broadcast({ t: 'feature', id: 'computer', data: { type: 'active', active: activeView() } satisfies ComputerEvent });
}

/** An agent acts: the glow, the menu bar or tray, and the pages say so, until it has done nothing for a while. */
export function markActive(key: string, title: string) {
  const now = Date.now();
  const changed = !active || active.key !== key;
  active = { key, title, since: changed ? now : active!.since, at: now };
  if (idleTimer) clearTimeout(idleTimer);
  armIdle();
  if (changed) announce();
}

function armIdle() {
  idleTimer = setTimeout(() => {
    if (active && running.get(active.key)?.size) armIdle();
    else clearActive();
  }, IDLE_MS);
  idleTimer.unref?.();
}

export function clearActive(key?: string) {
  if (!active || (key && active.key !== key)) return;
  queueInputRelease(active.key);
  active = null;
  if (idleTimer) clearTimeout(idleTimer);
  idleTimer = null;
  announce();
}

/** Another session acting right now, if one is. */
function busyElsewhere(key: string) {
  return active && active.key !== key && (running.get(active.key)?.size || Date.now() - active.at < IDLE_MS) ? active : null;
}

/** A signal for one action of a session: aborted by Stop, or when the agent gives up on the call. */
export function actionSignal(key: string, outer?: AbortSignal): { signal: AbortSignal; done: () => void } {
  const c = new AbortController();
  if (!allowed.has(key) || stopped.has(key)) c.abort();
  let set = running.get(key);
  if (!set) running.set(key, (set = new Set()));
  set.add(c);
  const signal = outer ? AbortSignal.any([outer, c.signal]) : c.signal;
  return {
    signal,
    done: () => {
      set.delete(c);
      if (!set.size && running.get(key) === set) running.delete(key);
    },
  };
}

/** Stop: what agents do on the computer ends, and no session may go on until the user allows it again. Returns how many were stopped. */
export function stopAll(): number {
  approvalEpoch++;
  const keys = new Set([...allowed, ...asking.keys(), ...approvalControllers.keys(), ...running.keys(), ...(inputOwner ? [inputOwner.key] : []), ...(active ? [active.key] : [])]);
  for (const k of keys) stopped.add(k);
  allowed.clear();
  for (const controller of approvalControllers.values()) controller.abort();
  approvalControllers.clear();
  for (const set of running.values()) for (const c of set) c.abort();
  running.clear();
  clearActive();
  queueInputRelease();
  return keys.size;
}

/** Whether the user stopped this session (its last action was cut short, or it is to ask again). */
export const wasStopped = (key: string) => stopped.has(key);

/** A session that ended or went away. */
export function forgetSession(key: string) {
  approvalControllers.get(key)?.abort();
  approvalControllers.delete(key);
  allowed.delete(key);
  for (const controller of running.get(key) ?? []) controller.abort();
  running.delete(key);
  queueInputRelease(key);
  stopped.delete(key);
  clearActive(key);
}

export const allowedCount = () => allowed.size;

/** For tests: forget every session. */
export function resetAccess() {
  approvalEpoch++;
  for (const controller of approvalControllers.values()) controller.abort();
  approvalControllers.clear();
  allowed.clear();
  stopped.clear();
  asking.clear();
  running.clear();
  inputOwner = null;
  releasing = null;
  inputRelease = Promise.resolve();
  active = null;
  perms = null;
}

// ---- may this session use it now? -------------------------------------------------------------------------------

const STOPPED_REQUEST = 'Computer use was stopped during this request. Do not proceed; ask again only if the user requests it.';

export const OFF = 'Computer use is off. The user turns it on in Settings → Capabilities → Computer use (in the Hydor desktop app).';

/** This computer, as agents are told of it. */
export const THIS: Record<ComputerSystem, string> = { mac: 'this Mac', windows: 'this PC', linux: 'this computer' };
export const thisHere = () => THIS[hooks.system() ?? 'mac'];

/**
 * Null when the session's agent may go on (to see the screen, and to act on it); else what to tell it. The first time
 * in a session, the user is asked on a card.
 */
export async function mayUse(ctx: RunCtx, need: { see: boolean; act: boolean }): Promise<string | null> {
  const system = hooks.system();
  if (!system) return 'Computer use works only in the Hydor desktop app (Mac, Windows or Linux).';
  if (!computerSettings(ctx.deps.db).enabled) return OFF;
  const epoch = approvalEpoch;
  if (system === 'mac') {
    const p = await permissions();
    if (!p) return 'The Mac app did not say what macOS allows Hydor to do. Ask the user to check Settings → Capabilities → Computer use.';
    const missing = [need.act && !p.accessibility ? 'Accessibility (to use the mouse and keyboard)' : '', need.see && p.screen !== 'granted' ? 'Screen Recording (to see the screen)' : ''].filter(Boolean);
    if (missing.length)
      return `macOS does not allow Hydor ${missing.join(' or ')} yet. Ask the user to allow it: Settings → Capabilities → Computer use has the buttons (then macOS's System Settings → Privacy & Security). If Hydor already shows as on there, that switch is from an earlier version of the app: the button clears it, and they turn Hydor on again. Then try again.`;
  }
  const problem = await hooks.problem();
  if (epoch !== approvalEpoch) return STOPPED_REQUEST;
  if (!computerSettings(ctx.deps.db).enabled) return OFF;
  if (ctx.signal?.aborted) return 'The computer-use request was canceled.';
  if (problem) return `Computer use cannot work on ${thisHere()} now: ${problem} Tell the user.`;
  const other = busyElsewhere(ctx.key);
  if (other) return `Another session (“${other.title}”) is using ${thisHere()} right now. Do other work, or try again in a minute.`;
  if (allowed.has(ctx.key)) return null;
  let pending = asking.get(ctx.key);
  if (!pending) {
    pending = askUser(ctx).finally(() => { if (asking.get(ctx.key) === pending) asking.delete(ctx.key); });
    asking.set(ctx.key, pending);
  }
  return pending;
}

/** The card: let the agent use the computer for the rest of the session, or not now. */
async function askUser(ctx: RunCtx): Promise<string | null> {
  const adapter = ctx.deps.sessions.adapterByRun(ctx.runId);
  if (!adapter) return 'Nobody can allow it now (the session is not running in the app). Ask the user in your reply.';
  const tr = appWords(ctx.deps.db);
  const card: ApprovalRequest = {
    id: `computer-${crypto.randomBytes(6).toString('hex')}`,
    kind: 'other',
    title: tr(stopped.has(ctx.key) ? wordsHere().again : wordsHere().title),
    detail: tr(wordsHere().detail),
    prose: true,
    options: [
      { id: 'accept', label: COMPUTER_ALLOW, style: 'primary' },
      { id: 'deny', label: COMPUTER_DENY },
    ],
    createdAt: Date.now(),
  };
  const limit = AbortSignal.timeout(WAIT_MS);
  const controller = new AbortController();
  const epoch = approvalEpoch;
  approvalControllers.set(ctx.key, controller);
  const signal = AbortSignal.any([limit, controller.signal, ...(ctx.signal ? [ctx.signal] : [])]);
  let withdraw!: () => void;
  let answer: Awaited<ReturnType<typeof adapter.ask>> | undefined;
  try {
    answer = await new Promise<Awaited<ReturnType<typeof adapter.ask>>>((resolve, reject) => {
      withdraw = () => resolve(null);
      signal.addEventListener('abort', withdraw, { once: true });
      if (signal.aborted) return withdraw();
      // A late answer is handled but cannot revive the withdrawn request.
      Promise.resolve().then(() => signal.aborted ? null : adapter.ask(card, { signal })).then(resolve, reject);
    });
  } finally {
    signal.removeEventListener('abort', withdraw);
    if (approvalControllers.get(ctx.key) === controller) approvalControllers.delete(ctx.key);
  }
  if (epoch !== approvalEpoch || (controller.signal.aborted && stopped.has(ctx.key)))
    return STOPPED_REQUEST;
  if (signal.aborted) answer = null;
  if (!answer) return limit.aborted ? `The user did not answer the card in time; it was withdrawn. Ask them in your reply whether you may use ${thisHere()}.` : 'The card was withdrawn before the user answered.';
  if (answer.decision !== 'accept') return `The user said no${answer.message?.trim() ? `: “${answer.message.trim()}”` : '.'} Do not use the computer tools again in this session unless they ask you to.`;
  allowed.add(ctx.key);
  stopped.delete(ctx.key);
  return null;
}

/** Settings → Capabilities → Computer use, as the page shows it. */
export async function computerState(db: DB, fresh = false): Promise<ComputerState> {
  const system = hooks.system();
  return {
    available: !!system,
    system,
    ...(system ? { problem: await hooks.problem().catch((e: Error) => e.message) } : {}),
    enabled: computerSettings(db).enabled,
    ...(system === 'mac' ? { permissions: await permissions(fresh) } : {}),
    active: activeView(),
    allowed: allowed.size,
  };
}

/** One action at a time on the computer, whichever session asks. */
let chain: Promise<unknown> = Promise.resolve();
export function exclusive<T>(fn: () => Promise<T>): Promise<T> {
  const r = chain.then(fn, fn);
  chain = r.catch(() => {});
  return r;
}


/** Input may stay held between calls, but never pass to another session or approval. */
export interface InputLease { key: string; epoch: number; held: boolean; needsRelease: boolean; release: () => Promise<unknown> }
let inputOwner: InputLease | null = null;
let inputRelease: Promise<void> = Promise.resolve();
let releasing: InputLease | null = null;

/** Called only inside exclusive(), immediately before entering the input driver. */
export async function beginInput(key: string, release: () => Promise<unknown>): Promise<InputLease> {
  const before = inputOwner;
  if (before && (before.key !== key || before.epoch !== approvalEpoch || before.needsRelease)) await releaseInput(before);
  const lease = { key, epoch: approvalEpoch, held: inputOwner?.held ?? false, needsRelease: false, release };
  inputOwner = lease;
  return lease;
}

/** A successful driver batch cannot leave ordinary clicks/keys owned indefinitely. */
export function finishInput(lease: InputLease, ops: Op[]) {
  if (inputOwner !== lease) return;
  for (const op of ops) {
    if (op.op === 'down') lease.held = true;
    if (op.op === 'up' || op.op === 'release') lease.held = false;
  }
  if (!lease.held) inputOwner = null;
}

/** Called under exclusive(); stale cleanup must never release a newer owner's input. */
export async function releaseInput(lease: InputLease) {
  if (inputOwner !== lease) return;
  lease.needsRelease = true;
  await lease.release();
  if (inputOwner === lease) { inputOwner = null; inputRelease = Promise.resolve(); if (!active) announce(); }
}

function queueInputRelease(key?: string) {
  const owner = inputOwner;
  if (!owner || (key && owner.key !== key) || releasing === owner) return;
  releasing = owner;
  inputRelease = exclusive(() => releaseInput(owner)).finally(() => { if (releasing === owner) releasing = null; });
  // Fire-and-forget paths still retain the rejection for the stop acknowledgment.
  void inputRelease.catch(() => {});
}

/** Stop replies only after held input is released; failures cannot acknowledge success. */
export const waitForInputRelease = () => inputRelease;
