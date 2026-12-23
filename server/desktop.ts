// The desktop apps (desktop/): when the server runs inside one, the app starts it with HYDOR_DESKTOP (mac, windows or
// linux) and a message channel (Node's IPC), starts it again whenever it exits (agents carry on, as with the Linux
// service), and installs the new versions the server downloads (updates.ts). Elsewhere `desktop` is null.
//
// The channel both ways: the server tells the app what to show (a new version ready, an agent using the computer, with
// the glow around the screen and its pointer over the real one, a session's notice as the system's own notification)
// and what to do (install; keep the computer awake while agents work, server/awake.ts), asks it what only it can find out or do (macOS's permissions
// for computer use, and asking for them; hiding the glow for a moment while it looks at the screen; letting go of Esc
// while the agent itself presses it; on Linux and macOS, a picture of the screen), and hears what you chose in its menus
// (Restart to Update, Stop, Esc) and, on Windows, that it should stop (quit: Windows has no signal a program can catch
// for that).
import crypto from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import type { SerpLayout } from '../shared/serp.ts';
import type { CompiledTweak, TweakHealthReport } from '../shared/tweaks.ts';
import type { NotifyEvent } from '../shared/types.ts';
import type { Show } from './computer/plan.ts';

export type DesktopPlatform = 'mac' | 'windows' | 'linux';
/**
 * How the app was installed, which decides how it updates: a Mac app (`app`), Windows' installer (`nsis`), an
 * AppImage, the Linux .deb package; `dir` (an unpacked build) and `dev` do not update themselves.
 */
export type DesktopFormat = 'app' | 'nsis' | 'appimage' | 'deb' | 'dir' | 'dev';

export interface Desktop {
  platform: DesktopPlatform;
  format: DesktopFormat;
  /** What opens the app: its bundle (`/Applications/Hydor.app`), Hydor.exe, the AppImage, or /opt/Hydor/hydor. */
  app: string;
  /**
   * Whether the app may replace itself: a Mac app in a folder you can write to, not run from the disk image or a
   * translocated copy; an AppImage in a folder you can write to; Windows' installer for your account; the .deb with
   * your password (pkexec).
   */
  updatable: boolean;
  /** Where updates are downloaded and unpacked. */
  cache: string;
  /** What the last attempt to install a new version left to say, from the app (it rolled back, or could not swap). */
  updateError?: { from: string; to: string; error: string };
}

const PLATFORMS: DesktopPlatform[] = ['mac', 'windows', 'linux'];
const FORMATS: DesktopFormat[] = ['app', 'nsis', 'appimage', 'deb', 'dir', 'dev'];

function read(): Desktop | null {
  const platform = process.env.HYDOR_DESKTOP as DesktopPlatform;
  if (!PLATFORMS.includes(platform) || !process.env.HYDOR_DESKTOP_APP) return null;
  const given = process.env.HYDOR_DESKTOP_FORMAT as DesktopFormat;
  // A Mac app from before the others came says no format.
  const format = FORMATS.includes(given) ? given : platform === 'mac' ? 'app' : 'dir';
  let updateError: Desktop['updateError'];
  try {
    updateError = process.env.HYDOR_UPDATE_ERROR ? JSON.parse(process.env.HYDOR_UPDATE_ERROR) : undefined;
  } catch {}
  return {
    platform,
    format,
    app: process.env.HYDOR_DESKTOP_APP,
    updatable: process.env.HYDOR_DESKTOP_UPDATABLE === '1',
    cache: process.env.HYDOR_DESKTOP_CACHE || (platform === 'mac' ? path.join(os.homedir(), 'Library/Caches/Hydor') : path.join(os.tmpdir(), 'hydor-cache')),
    updateError,
  };
}

export const desktop = read();
/** Internal fork/IPC identity, never an HTTP credential or a desktop privilege. */
export const nativeVaultHost = desktop === null && process.env.HYDOR_VAULT_PROVIDER === 'tauri'
  && process.env.HYDOR_NATIVE_HOST === 'tauri' && !!process.send && !!process.connected;
const vaultQuestion = (q: { what: string }) => ['vault-store', 'vault-seal', 'vault-unseal'].includes(q.what);
/** Tauri must acknowledge native safety controls before the computer driver runs. */
export const requiresComputerControls = desktop !== null && process.env.HYDOR_DESKTOP_FLAVOR === 'tauri';

/** The desktop app has a browser of its own that the server may drive (its Chromium's version), or null. */
export const desktopChromium: string | null = desktop && process.env.HYDOR_DESKTOP_BROWSER ? process.env.HYDOR_DESKTOP_BROWSER : null;

/** The system's name, as the app's words say it. */
export const SYSTEM_NAME: Record<DesktopPlatform, string> = { mac: 'Mac', windows: 'Windows', linux: 'Linux' };

/** A notification from the system, with a button. */
export interface DesktopNotice {
  title: string;
  body: string;
  /** The button's words (Restart Now). */
  action: string;
}

/** What a part of a download needs to be taken up again after a restart: the server's ETag and Last-Modified, and where it came from. */
export interface GrabResume {
  etag: string;
  lastModified: string;
  urlChain: string[];
  startTime?: number;
  total: number;
}

/** News of one transfer of a job. */
export interface GrabNews {
  key: string;
  /** `failed`: it cannot go on by itself; `interrupted`: it stopped and may be resumed (`gone`: its transfer is no longer there). */
  state: 'progress' | 'paused' | 'done' | 'interrupted' | 'failed';
  received?: number;
  total?: number;
  /** The name the system gives the file (the site's Content-Disposition, else its address). */
  name?: string;
  etag?: string;
  lastModified?: string;
  urlChain?: string[];
  startTime?: number;
  /** The site could not give the rest, so the file started over. */
  restarted?: boolean;
  gone?: boolean;
  error?: string;
}

/** What the app is asked, and answers (askDesktop). */
export type DesktopAsk =
  | { what: 'permissions' }
  /** Confirm owned Stop keys and the visible native overlay before the driver is entered. */
  | { what: 'computer-controls' }
  | { what: 'request'; which: 'accessibility' | 'screen' }
  /** Hide the glow around the screen, and answer once it is gone (a screenshot follows; { type: 'glow' } shows it again). */
  | { what: 'glow'; show: false }
  /** Let go of Esc (the agent is about to press it), and answer once it has; { type: 'esc' } takes it back. */
  | { what: 'esc'; on: false }
  /** The main display as a JPEG at most `max` pixels on its longer side, the glow hidden meanwhile (Linux and macOS). */
  | { what: 'screenshot'; max: number; quality: number }
  /** A page loaded off screen in your own browser's profile, for a watch (Tell me when…): answers { url, status, html }. */
  | { what: 'watch-check'; url: string }
  /** A file asked about with your browsing's session, after a job's download of it failed (Download everything): answers { result } (desktop/grab.cjs). */
  | { what: 'grab-ask'; url: string; page: string }
  /**
   * A browser of the app's own for one profile ('' a fresh one, a profile's id, or 'browsing': yours), answering CDP
   * on connection `conn` (messages of type 'cdp'), every connection of its pages through the server's proxy on `proxy`,
   * with these extensions loaded (unpacked folders). Answers { product, userAgent } once it is ready.
   */
  | { what: 'browser-launch'; conn: string; profile: string; proxy: number; extensions: { id: string; path: string }[] }
  /**
   * The vault's key (server/connections/vault-key.ts): which key store the app can seal with (`{ store, real }`: real for
   * the macOS Keychain, Windows' DPAPI and a Secret Service keyring, not basic_text), sealing text with it (`{ blob }`,
   * base64), and unsealing a blob (`{ text, again }`: again when the store would seal it anew). The key goes over this
   * channel only, never in an argument, the environment or a file.
   */
  | { what: 'vault-store' }
  | { what: 'vault-seal'; text: string }
  | { what: 'vault-unseal'; blob: string };

/** Messages to the desktop app. */
export type ToDesktop =
  | { type: 'ready'; url: string }
  | { type: 'install'; app: string; from: string; to: string }
  /**
   * A new version is downloaded and waits (null: none): the menu-bar menu offers Restart to Update; with `notice`, a
   * notification from the Mac says it restarts into it in a minute (clicking it opens the app, its button installs now).
   */
  | { type: 'update'; version: string | null; notice?: DesktopNotice }
  /**
   * An agent is using the computer (computer use), or no longer: a glow lines the screen's edges (unless `glow` is
   * false: a Linux desktop without a compositor), its note says `using` and `esc`, Esc stops it (and ⌘⇧Esc on a Mac),
   * and the menu bar or tray says so, with Stop.
   */
  | { type: 'computer'; active: boolean; title?: string; using?: string; esc?: string; glow?: boolean; agent?: string }
  /**
   * The agent's pointer, drawn over the real one in the glow's windows while the driver acts: a timeline (ms from now)
   * of where it goes and what it does there (a ring and halo with the `agent` tag, a ripple on a click, the keys or
   * words beside it), in the driver's places (points on a Mac, pixels elsewhere). Hidden with the glow for screenshots.
   */
  | { type: 'pointer'; steps: Show[] }
  /** The glow back after a screenshot. */
  | { type: 'glow'; show: true }
  /** Esc stops the agent again, after it pressed Esc itself. */
  | { type: 'esc'; on: true }
  /**
   * A session finished, failed or needs you (`n`, the notice the pages hear): the app shows it as the system's own
   * notification, with this title and body in the user's language, a click on it opening `path`; one the system does
   * not show (not allowed in its settings) goes to the window's page, which shows it inside the app.
   */
  | { type: 'notice'; n: NotifyEvent; title: string; body: string; path: string }
  /**
   * Keep the computer from going to sleep by itself (on), or let it (off): sent each time the answer changes, and once
   * as the server starts (server/awake.ts). `why` is for the app's log. The app lets go when the server exits.
   */
  | { type: 'awake'; on: boolean; why: string }
  | ({ type: 'ask'; id: string } & DesktopAsk)
  /** A CDP message (JSON) for the app's browser on connection `conn` (desktop/browser.cjs). */
  | { type: 'cdp'; conn: string; data: string }
  /**
   * A download of a job (Download everything), followed with `grab-event` by its `key`: start it into `file`, resume it
   * (`resume`: what a part on disk needs to be taken up again; `had`: some of it had arrived), pause it, cancel it (its
   * part goes), or `reset`: what is under way stops, keeping what can be resumed.
   */
  | { type: 'grab'; op: 'start' | 'resume' | 'pause' | 'cancel' | 'reset'; key?: string; url?: string; file?: string; resume?: GrabResume; had?: boolean }
  /** That browser is no longer needed: its pages close. */
  | { type: 'browser-close'; conn: string }
  /** The extensions a profile's browser loads now (after one was added, removed, turned on or off). */
  | { type: 'browser-extensions'; profile: string; extensions: { id: string; path: string }[] }
  /** Your answer to a site's permission request in your own browsing (`browser-permission`): allow or block it. */
  | { type: 'browser-permission-answer'; conn: string; id: string; allow: boolean }
  /** The settings for your own browsing: the ad blocker (on or off, the sites where ads are allowed: hosts, and the filter lists to build it from: `adLists`, each with its id and urls), dark pages, autoplay, the default page zoom and spell checking. Sent at each change and once when that browser starts. */
  | { type: 'browser-prefs'; adblock: boolean; allowAds: string[]; cookieBanners: boolean; adLists: { id: string; urls: string[] }[]; darkPages: boolean; darkExcept: string[]; autoplay: boolean; zoom: number; spellcheck: boolean; aiGiveHosts: string[] }
  /**
   * The index of site tweaks and clean search results (desktop/tweaks.cjs): the tweaks that are on, each compiled and checked, the switches
   * (Run site tweaks; the sites whose tweaks are off) and, for search engines, their layouts with the person's two lists of sites. Sent at each
   * change and once when your browser starts.
   */
  | {
      type: 'browser-tweaks';
      on: boolean;
      offSites: string[];
      tweaks: CompiledTweak[];
      serp: { layouts: SerpLayout[]; never: string[]; first: string[]; hideAi: boolean; hideSponsored: boolean } | null;
    }
  /** Clear a profile's browsing data (Clear browsing data…): its cookies and site data, and cached files, from `since` (ms) on, or all of it. */
  | { type: 'browser-clear'; profile: string; cookies: boolean; cache: boolean; history?: boolean; since?: number }
  /** The answer to the app's question (`app-ask`). */
  | { type: 'app-answer'; id: string; ok: boolean; error?: string; answer?: Record<string, unknown> };

/**
 * Messages from the app: Restart to Update (its menu, the notification), Stop (its menu, Esc, ⌘⇧Esc), quit (Windows),
 * answers; and from its browser: CDP's answers and events on a connection, that a connection's browser is gone, and
 * that you used an agent's page the window shows (a click, or keys: `typed`, so what you typed stays hidden from the
 * agent): you drive that tab from then on.
 */
export type FromDesktop =
  | { type: 'update-now' }
  | { type: 'computer-stop' }
  | { type: 'quit' }
  | { type: 'reply'; id: string; ok: boolean; error?: string; [k: string]: unknown }
  | { type: 'cdp'; conn: string; data: string }
  | { type: 'browser-gone'; conn: string; why?: string }
  /** News of a job's download (desktop/grab.cjs). */
  | ({ type: 'grab-event' } & GrabNews)
  | { type: 'browser-input'; conn: string; target: string; typed?: boolean }
  /** An extension opened a tab of your own browsing or asked to switch to one: it becomes the tab you see. */
  | { type: 'browser-front'; conn: string; target: string }
  /** What your tabs counted for site tweaks and search layouts: numbers only, from tabs that are not private (server/browser/tweaks-health.ts). */
  | { type: 'browser-tweak-health'; reports: TweakHealthReport[] }
  /** A page of your own browsing asks for a permission (camera, microphone, location…): the app waits for `browser-permission-answer`. */
  | { type: 'browser-permission'; conn: string; target: string; id: string; permission: string; origin: string; media?: string[] }
  /**
   * The app asks the server (answered with `app-answer`): what this computer's own page asked it through the window's
   * bridge, which carries values no route gives (a saved password to fill, show or copy; the vault's recovery key), and
   * a sign-in for its own window (`sign-in`).
   */
  | { type: 'app-ask'; id: string; what: string; fields?: Record<string, unknown>; [k: string]: unknown };

export function tellDesktop(m: ToDesktop): boolean {
  if ((!desktop && !(nativeVaultHost && (m.type === 'ready' || (m.type === 'ask' && vaultQuestion(m))))) || !process.send || !process.connected) return false;
  try {
    process.send(m);
    return true;
  } catch {
    return false;
  }
}

const waiting = new Map<string, { resolve: (v: Record<string, unknown>) => void; reject: (e: Error) => void; timer: NodeJS.Timeout }>();
const listeners = new Map<string, Set<(m: FromDesktop) => void>>();
let listening = false;

function listen() {
  if (listening || (!desktop && !nativeVaultHost)) return;
  listening = true;
  process.on('message', (raw: unknown) => {
    const m = raw as FromDesktop | null;
    if (!m || typeof m !== 'object' || typeof m.type !== 'string') return;
    if (m.type === 'reply') {
      const w = waiting.get(String(m.id));
      if (!w) return;
      waiting.delete(String(m.id));
      clearTimeout(w.timer);
      if (m.ok === false) w.reject(new Error(String(m.error ?? 'the desktop app could not do it')));
      else w.resolve(m as Record<string, unknown>);
      return;
    }
    for (const fn of listeners.get(m.type) ?? []) {
      try {
        fn(m);
      } catch (e) {
        console.error(`[desktop] ${m.type}:`, e);
      }
    }
  });
}

/** Hears one kind of message from the desktop app (nothing elsewhere). Returns how to stop. */
export function onDesktop(type: Exclude<FromDesktop['type'], 'reply'>, fn: (m: FromDesktop) => void): () => void {
  listen();
  let set = listeners.get(type);
  if (!set) listeners.set(type, (set = new Set()));
  set.add(fn);
  return () => {
    set.delete(fn);
  };
}

/** Asks the desktop app, and waits for its answer (fails outside it, or when it does not answer in time). */
export function askDesktop<T extends Record<string, unknown>>(q: DesktopAsk, timeoutMs = 8000): Promise<T> {
  if (!desktop && !(nativeVaultHost && vaultQuestion(q))) return Promise.reject(new Error('Not in the desktop app'));
  listen();
  const id = crypto.randomBytes(6).toString('hex');
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      waiting.delete(id);
      reject(new Error('the desktop app did not answer'));
    }, timeoutMs);
    timer.unref?.();
    waiting.set(id, { resolve: resolve as (v: Record<string, unknown>) => void, reject, timer });
    if (!tellDesktop({ type: 'ask', id, ...q } as ToDesktop)) {
      clearTimeout(timer);
      waiting.delete(id);
      reject(new Error('the desktop app did not answer'));
    }
  });
}

/** What answers each of the app's questions (`app-ask`), by its `what`. */
const answerers = new Map<string, (m: Record<string, unknown>) => Promise<Record<string, unknown>> | Record<string, unknown>>();
let asking = false;

/**
 * Answers one kind of question from the desktop app (nothing elsewhere): `fn` returns the answer's fields, or throws to
 * refuse (its message goes back). Only the app asks, over its own channel; no route reaches these.
 */
export function answerDesktop(what: string, fn: (m: Record<string, unknown>) => Promise<Record<string, unknown>> | Record<string, unknown>) {
  answerers.set(what, fn);
  if (asking || !desktop) return;
  asking = true;
  onDesktop('app-ask', (raw) => {
    const m = raw as Extract<FromDesktop, { type: 'app-ask' }>;
    const id = String(m.id ?? '');
    if (m.fields !== undefined && (!m.fields || typeof m.fields !== 'object' || Array.isArray(m.fields)))
      return void tellDesktop({ type: 'app-answer', id, ok: false, error: 'Invalid desktop request fields' });
    const fields = m.fields === undefined ? m : { ...m.fields, type: m.type, what: m.what };
    const f = answerers.get(String(m.what));
    // The answer's own fields go in `answer`, so one named `id` (a sign-in's, a recovery key's) keeps its value.
    if (!f) return void tellDesktop({ type: 'app-answer', id, ok: false, error: `nothing answers ${String(m.what)}` });
    Promise.resolve()
      .then(() => f(fields))
      .then(
        (r) => tellDesktop({ type: 'app-answer', id, ok: true, answer: r ?? {} }),
        (e) => tellDesktop({ type: 'app-answer', id, ok: false, error: (e as Error)?.message ?? String(e) }),
      );
  });
}

/** For the tests: asks what the app would ask, as the app would (no channel needed). */
export async function askAsDesktop(what: string, m: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
  const f = answerers.get(what);
  if (!f) throw new Error(`nothing answers ${what}`);
  return f(m);
}
