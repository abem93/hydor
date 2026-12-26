import {OwnedFilterFrames, type FilterFrameAuthority, type FilterSessionPreparation} from './owned-filter-frames.ts';
import {captureContextFrame,resolveContextFrame} from './context-frame.ts';
import {TabFileChoices} from './tab-file-choices.ts';
import {randomUUID} from 'node:crypto';
import {captureMediaLease} from './page-media-lease.ts';
import {captureFieldLease} from './page-field-lease.ts';
import {contextScript,type ContextCapture} from './page-context.ts';
import {watchDocumentTitle} from './title-watch.ts';
import {HttpError} from '../auth.ts';
import {clearOwnedSite} from './owned-site-data.ts';
import {beginOwnedMarkup} from './owned-markup.ts';
// One tab of a session's browser: its page target over CDP, what it is loading, its dialogs, and what
// the agent does in it (one action at a time): read it as an outline, look at it, click, type, scroll.
import type { BrowserDialog, TabTranslation } from '../../shared/browser.ts';
import type { TabForm } from '../../shared/page-forms.ts';
import type { TabSeen } from '../../shared/seen.ts';
import type { TabPaper, TabReading, TabTerms } from '../../shared/reading.ts';
import { CdpError, CdpSession } from './cdp.ts';
import { captureJpeg, jpegWidth } from './jpeg.ts';
import { keyEvents, parseKey } from './keys.ts';
import { buildOutline, SNAPSHOT_STYLES, type AxInfo, type El, type FrameSnap, type Outline } from './outline.ts';
import type { ReaderRaw } from '../pages/reader.ts';
import { readerScript } from './reader-script.ts';
import { PasswordForms } from './password-forms.ts';
import { passwordEvent } from './password-events.ts';
import { capturePageExport, type PageExportKind } from './owned-page-export.ts';
import { zoomViewport } from './owned-page-zoom.ts';

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** A page address's origin ('' when it has none: about:blank, a file). */
export const originOf = (url: string): string => {
  try {
    const u = new URL(url);
    return /^https?:$/.test(u.protocol) ? u.origin : '';
  } catch {
    return '';
  }
};

/** What a tab needs from the browser of its session. */
export interface TabOwner {
  /** A new element number, never used before in this session. */
  newId(tab: Tab, session: string, backendNodeId: number): number;
  forget(tab: Tab, ids: Iterable<number>): void;
  changed(): void;
  /** Only the supervised personal browser supplies site zoom. */
  zoomFactor?(tab:Tab):number;
  dialog(tab: Tab, d: BrowserDialog | null): void;
  /** Tabs the page is opening that are not set up yet. */
  opening(): number;
}

export interface ElRef {
  tab: Tab;
  session: string;
  backendNodeId: number;
}

export interface Snapshot {
  outline: Outline;
  url: string;
  title: string;
  vw: number;
  vh: number;
  pageH: number;
  scrollY: number;
}

/** The point to click on an element, or why it cannot be clicked. */
type Point = { x: number; y: number } | { error: string };

/** In a page: whether a field holds text that was typed and not sent (a field's value differs from the page's own, a file was picked, a box was ticked, or an editable region has text). */
const TYPED_TEXT = `(() => { try {
  for (const el of document.querySelectorAll('input, textarea')) {
    const t = (el.type || '').toLowerCase();
    if (t === 'hidden' || t === 'submit' || t === 'button' || t === 'reset' || t === 'image') continue;
    if (t === 'file') { if (el.files && el.files.length) return true; continue; }
    if (t === 'checkbox' || t === 'radio') { if (el.checked !== el.defaultChecked) return true; continue; }
    if (el.value !== el.defaultValue) return true;
  }
  for (const el of document.querySelectorAll('[contenteditable]')) {
    if (el.contentEditable === 'false') continue;
    if ((el.textContent || '').trim()) return true;
  }
  return false;
} catch (e) { return true; } })()`;

/** The code that reads a page's visible text (Tab.readable), also run by the offline test of Remember what pages say (scripts/browser-read-eval/). */
export const readableScript = (max: number): string => `(() => {
      const out = []; let line = ''; let size = 0;
      const skip = new Set(['SCRIPT','STYLE','NOSCRIPT','TEMPLATE','SVG','CANVAS','OBJECT','HEAD','SELECT']);
      const flush = () => { const t = line.replace(/\\s+/g, ' ').trim(); if (t) { out.push(t); size += t.length; } line = ''; };
      const here = location.origin;
      const walk = (n, depth) => {
        if (size > ${max} || depth > 200) return;
        if (n.nodeType === 3) { line += n.nodeValue; return; }
        if (n.nodeType !== 1 && n.nodeType !== 11) return;
        const el = n;
        if (n.nodeType === 1) {
          if (skip.has(el.tagName)) return;
          if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return;
          var block = /^(block|flex|grid|list-item|table|table-row|flow-root|table-caption)$/.test(cs.display) || /^(H[1-6]|P|LI|TR|BR|PRE|BLOCKQUOTE)$/.test(el.tagName);
          if (block) flush();
          const h = /^H([1-6])$/.exec(el.tagName); if (h) line += '#'.repeat(+h[1]) + ' ';
          if (el.tagName === 'LI') line += '- ';
          if (el.tagName === 'IMG' && el.alt) line += ' [image: ' + el.alt + '] ';
          if (el.tagName === 'IFRAME') { try { if (el.contentDocument && el.contentDocument.body) walk(el.contentDocument.body, depth + 1); } catch (e) {} }
        }
        const kids = el.shadowRoot ? el.shadowRoot.childNodes : el.childNodes;
        for (const c of kids) walk(c, depth + 1);
        if (n.nodeType === 1) {
          if (el.tagName === 'A' && el.href && /^https?:/.test(el.href)) {
            const u = el.href.startsWith(here) ? el.href.slice(here.length) || '/' : el.href;
            if (u.length < 200 && !line.includes(u)) line += ' (' + u + ')';
          }
          if (el.tagName === 'TD' || el.tagName === 'TH') line += ' | ';
          if (block) flush();
        }
      };
      if (document.body) walk(document.body, 0);
      flush();
      return out.join('\\n').slice(0, ${max});
    })()`;

export class Tab {
  url = 'about:blank';
  title = '';
  loaderId = '';
  /** A main-frame navigation is under way. */
  navigating = false;
  loadedAt = 0;
  dialog: BrowserDialog | null = null;
  crashed = false;
  closed = false;
  /** Frames in other processes (cross-site iframes), by target id. */
  frames = new Map<string, CdpSession>();
  /** This page's element numbers, by `${session}:${backendNodeId}`. */
  private ids = new Map<string, number>();
  /** The numbers in the last outline of this page (to mark what is new), null before the first one. */
  prev: Set<number> | null = null;
  /** Elements the user typed into while driving: their values never reach the agent. */
  userTyped = new Set<string>();
  userRichTyped = new Set<string>();
  /** Fields the agent filled with a key from the vault, by `${session}:${backendNodeId}`: the key's name. */
  vaultTyped = new Map<string, string>();
  /** Requests refused since the agent last looked. */
  blocked: { url: string; why: string }[] = [];
  fileChooser: { backendNodeId: number; multiple: boolean; session?: string } | null = null;
  private choices = new TabFileChoices({
    enabled: () => !this.free,
    live: () => !this.closed && !this.asleep && !this.s.cdp.closed,
    document: () => JSON.stringify([this.s.id,this.loaderId]),
    has: session => session === this.s || [...this.frames.values()].includes(session),
    frame: id => this.frames.get(id),
    source: () => this.fileChooser,
    start: (session,backendNodeId,multiple) => (this.fileChooser = {backendNodeId,multiple,...(session === this.s ? {} : {session:session.id})}),
    clear: source => { if (this.fileChooser === source) this.fileChooser = null; },
    changed: () => this.owner.changed(),
  });
  get fileChoice() { return this.choices.info; }
  captureFileChoice(request: unknown) { return this.choices.capture(request); }
  dismissFileChoice(request: unknown) { this.choices.dismiss(request); }
  viewport = { w: 1280, h: 800, mobile: false, scale: 1 };
  private pane = {...this.viewport};
  pageZoom = 1;
  get paneViewport() {return this.free?this.viewport:this.pane;}
  /**
   * Your own browsing on the desktop app's engine: the page has no fixed size (the app's window gives it one, as in any
   * browser), so `viewport` is read from the page's layout rather than set.
   */
  free = false;
  /** The page's icon (an address, or a data: URL), and whether its history goes back or forward: for the tab strip. */
  favicon: string | undefined;
  canGoBack = false;
  canGoForward = false;
  /** Every request of this tab passes the guard (a tab of your own browsing handed to an agent). */
  guarded = false;
  /** A private tab of your own browsing: it is in the private browser context (session.ts), and nothing of it is kept. */
  incognito = false;
  /**
   * Your own browsing: the language its page is in as found when it loaded (translate.ts), the page's translation, whether
   * reader view can show its article and whether it shows it (reader-view.ts). A new document starts without them.
   */
  lang: string | undefined;
  translation: TabTranslation | undefined;
  readerable = false;
  readerOn = false;
  /** Its reading job and progress (reading/job.ts): one at a time, ended when the page navigates. */
  reading: TabReading | undefined;
  /** Explain hard words, on in its reader view (reading/terms.ts). */
  terms: TabTerms | undefined;
  /** Its page is a paper (reading/paper.ts): the address bar's Paper chip. */
  paper: TabPaper | undefined;
  /** Its page has a long form (forms-offer.ts): the address bar's Fill this form chip. */
  form: TabForm | undefined;
  /** Its page is close to something of yours (seen/watch.ts): the address bar's You've seen this before chip. */
  seen: TabSeen | undefined;
  private navTimer: NodeJS.Timeout | null = null;
  private inflight = new Map<string, number>();
  /** Requests that send something (an upload, a form posted from a script) and have not ended, by id: when each began. */
  private sending = new Map<string, number>();
  private quietSince = Date.now();
  private queue: Promise<unknown> = Promise.resolve();
  private world: number | null = null;
  private dialogWaiters = new Set<() => void>();
  private loadWaiters = new Set<() => void>();
  private offs: (() => void)[] = [];
  private screencast: ((frame: { data: string; w: number; h: number }) => void) | null = null;
  private castOpts: { maxWidth: number; maxHeight: number } | null = null;
  private lastFrameAt = 0;
  /** Pictures of the page and changes of its size, one at a time (inTurn). */
  private viewTurn: Promise<unknown> = Promise.resolve();
  /** Pictures being taken smaller than the page, while the live view streams (and a moment after each): see frame(). */
  private shrinking = 0;
  /** How wide the stream's frames are when no such picture is being taken. */
  private castWidth = 0;

  /**
   * Your own browsing: the tab is asleep (sleep.ts): its page is closed in the desktop app, which keeps its history in memory,
   * and the tab keeps its address, title and icon until it wakes (its page is then opened again, wake()). `sleepAt` is when it
   * went to sleep. The tab's `targetId` is the id the app, the groups and every route know it by, and it does not change when
   * the tab sleeps and wakes; `liveId` is its page's target in the browser's own protocol, which does.
   */
  asleep = false;
  sleepAt = 0;
  /** Downloads this tab started that are not finished (a tab with one never sleeps). */
  downloading = 0;
  /** Set while a wake is under way (so that a second ask for it waits for the same one). */
  waking: Promise<void> | null = null;
  /** The page's target now (see `asleep`): the same as `targetId` until the tab has slept. */
  liveId: string;

  constructor(
    public owner: TabOwner,
    readonly targetId: string,
    public s: CdpSession,
    private userAgent: string,
  ) {
    this.liveId = targetId;
  }

  /** Owned browsing metadata includes private and handed-over tabs, separate from password access. */
  private filterConfig?: {authority: () => FilterFrameAuthority | undefined; fatal: (error: Error) => void; prepare?: FilterSessionPreparation; settle?: () => Promise<void>; restore?: () => Promise<void>};
  private filterFrameRegistry?: OwnedFilterFrames;
  private filtersSuspended = false;
  get filterFrames() {return this.filterFrameRegistry;}
  get hasFilterFrames() {return !!this.filterConfig;}
  configureFilterFrames(authority: () => FilterFrameAuthority | undefined, fatal: (error: Error) => void, prepare?: FilterSessionPreparation, lifecycle?: {settle(): Promise<void>; restore(): Promise<void>}) {
    if (this.offs.length || this.closed || this.filterConfig) throw new Error('Frame metadata requires a new owned tab');
    this.filterConfig = {authority, fatal, prepare, settle: lifecycle?.settle, restore: lifecycle?.restore};
  }
  async settleFilterEffects() {await this.filterConfig?.settle?.();}
  async restoreFilterEffects() {await this.filterConfig?.restore?.();}
  invalidateFilterFrames() {this.filterFrameRegistry?.invalidate();}
  suspendFilterFrames() {this.filtersSuspended = true;this.invalidateFilterFrames();}
  resumeFilterFrames() {this.filtersSuspended = false;this.invalidateFilterFrames();}
  /** The owned personal browser supplies this before init; agent and private tabs never receive it. */
  private passwordConfig: { preload: string; allowed: () => boolean } | undefined;
  private passwordDrivers = new Map<string, PasswordForms>();
  private passwordEpoch = 0;
  ready: Promise<void> = Promise.resolve();

  configurePasswords(preload: string, allowed: () => boolean) {
    if (this.offs.length || this.closed || this.incognito) throw new Error('Password forms require a new personal tab');
    this.passwordConfig = { preload, allowed };
  }
  get hasPasswordForms() { return !!this.passwordConfig; }
  passwordForm() {
    if (this.closed || this.asleep || this.incognito || !this.passwordConfig?.allowed()) return { password: false, signup: false };
    const forms = [...this.passwordDrivers.values()].map(driver => driver.form());
    return { password: forms.some(form => form.password), signup: forms.some(form => form.signup) };
  }
  passwordDocument(){return JSON.stringify([this.loaderId,[...this.passwordDrivers].map(([id,driver])=>[id,driver.version])]);}
  passwordRules(){return [...this.passwordDrivers.values()].map(driver=>driver.rules()).find(Boolean)??{};}
  async fillPassword(login: { url: string; username: string; password: string }, signup = false) {
    if (this.closed || this.asleep || this.incognito || !this.passwordConfig?.allowed()) return 0;
    const fills = [...this.passwordDrivers.values()].map(driver => driver.prepareFill(login, signup));
    let filled = 0;
    for (const fill of fills) filled += await fill();
    return filled;
  }
  private async attachPasswords(session: CdpSession, epoch: number) {
    const config = this.passwordConfig;
    if (!config || this.incognito) return;
    const allowed = () => !this.closed && !this.incognito && epoch === this.passwordEpoch && config.allowed();
    const driver = await PasswordForms.attach(session, config.preload, allowed, () => this.url, () => this.owner.changed(), event => passwordEvent(this,{...event,main:session===this.s}));
    if (!allowed()) { await driver.dispose(); return; }
    this.passwordDrivers.set(session.id, driver);
  }
  private clearPasswords() {
    this.passwordEpoch++;
    for (const driver of this.passwordDrivers.values()) void driver.dispose();
    this.passwordDrivers.clear();
  }

  private listenFrames(session: CdpSession, epoch: number) {
    this.offs.push(this.choices.listen(session));
    this.offs.push(session.on('Target.attachedToTarget', p => {
      const child = new CdpSession(session.cdp, p.sessionId);
      const setup = async () => {
        if (this.closed || epoch !== this.passwordEpoch) return false;
        if (p.targetInfo.type === 'iframe') {
          this.frames.set(p.targetInfo.targetId, child);
          if (this.guarded) await child.send('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });
          this.listenFrames(child, epoch);
          if (this.filterFrameRegistry) await this.filterFrameRegistry.attach(child, false);
          await child.send('Page.enable');
          if (!this.free) await child.send('Page.setInterceptFileChooserDialog', {enabled:true}).catch(()=>{});
          if (this.passwordConfig) await this.attachPasswords(child, epoch);
          await child.send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: this.guarded || !!this.passwordConfig || !!this.filterFrameRegistry, flatten: true });
        }
        return !this.closed && epoch === this.passwordEpoch;
      };
      void setup().then(async ready => {
        if (!ready) throw new Error('The browser frame changed; open its menu again');
        await child.send('Runtime.runIfWaitingForDebugger');
      }).catch(async () => {
        if (this.frames.get(p.targetInfo.targetId) === child) this.frames.delete(p.targetInfo.targetId);
        this.filterFrameRegistry?.detach(p.sessionId);
        const driver = this.passwordDrivers.get(p.sessionId);
        if (driver) { this.passwordDrivers.delete(p.sessionId); await driver.dispose().catch(() => {}); }
        await session.cdp.send('Target.closeTarget', { targetId: p.targetInfo.targetId }).catch(() => {});
        session.cdp.dropSession(p.sessionId);
      });
    }), session.on('Target.detachedFromTarget', p => {
      this.filterFrameRegistry?.detach(p.sessionId);
      for (const [id, child] of this.frames) if (child.id === p.sessionId) this.frames.delete(id);
      const driver = this.passwordDrivers.get(p.sessionId);
      if (driver) { this.passwordDrivers.delete(p.sessionId); void driver.dispose(); }
      session.cdp.dropSession(p.sessionId);
    }));
  }

  /** Sets the tab up before its page runs (it waits for this, attached on start). */
  async init(viewport: { w: number; h: number; mobile?: boolean; scale?: number }, free = false) {
    this.free = free;
    if (this.filterConfig) {
      this.filterFrameRegistry?.close();
      const config = this.filterConfig;
      this.filterFrameRegistry = new OwnedFilterFrames(() => !this.closed && !this.filtersSuspended ? config.authority() : undefined, config.fatal, config.prepare);
      await this.filterFrameRegistry.attach(this.s, true);
    }
    const on = (m: string, fn: (p: any) => void) => this.offs.push(this.s.on(m, fn));
    on('Page.frameStartedLoading', (p) => {
      if (p.frameId === this.liveId) {
        this.navigating = true;
        this.owner.changed();
      }
    });
    on('Page.frameStoppedLoading', (p) => {
      if (p.frameId === this.liveId) this.loaded();
    });
    on('Page.loadEventFired', () => this.loaded());
    on('Page.frameNavigated', (p) => {
      if (p.frame.parentId) return;
      const before = this.url;
      this.url = p.frame.url + (p.frame.urlFragment ?? '');
      if (p.frame.loaderId !== this.loaderId) this.newDocument(p.frame.loaderId);
      // Another site has another icon: the old one goes at once, the new one comes when the page has loaded.
      if (originOf(before) !== originOf(this.url)) this.favicon = undefined;
      this.owner.changed();
      this.refreshNav();
      void this.refreshZoom().catch(()=>{});
    });
    on('Page.navigatedWithinDocument', (p) => {
      if (p.frameId !== this.liveId) return;
      this.url = p.url;
      this.owner.changed();
      this.refreshNav();
    });
    on('Page.javascriptDialogOpening', (p) => {
      this.dialog = { type: p.type, message: String(p.message ?? '').slice(0, 2000), defaultPrompt: p.defaultPrompt, url: p.url };
      for (const w of this.dialogWaiters) w();
      this.owner.dialog(this, this.dialog);
    });
    on('Page.javascriptDialogClosed', () => {
      this.dialog = null;
      this.owner.dialog(this, null);
    });
    on('Network.requestWillBeSent', (p) => {
      if (p.type === 'WebSocket' || p.type === 'EventSource') return;
      this.inflight.set(p.requestId, Date.now());
      // (A ping is a page's own counting, which it sends and forgets.)
      if (p.type !== 'Ping' && /^(POST|PUT|PATCH)$/.test(p.request?.method ?? '')) this.sending.set(p.requestId, Date.now());
    });
    const done = (p: any) => {
      this.sending.delete(p.requestId);
      if (this.inflight.delete(p.requestId) && !this.busyRequests()) this.quietSince = Date.now();
    };
    on('Network.loadingFinished', done);
    on('Network.loadingFailed', done);
    on('Page.screencastFrame', (p) => this.frame(p));
    on('Inspector.targetCrashed', () => {
      this.crashed = true;
      this.owner.changed();
    });
    const passwordEpoch = this.passwordEpoch;
    this.listenFrames(this.s, passwordEpoch);
    await Promise.all([
      this.s.send('Page.enable'),
      // A page of your own in the desktop app (free) is yours alone: no network events for the server to follow (every
      // request of a busy page went through the app's channel), the system's own file picker, and no frames to attach.
      free ? Promise.resolve() : this.s.send('Network.enable', { maxTotalBufferSize: 1_000_000, maxResourceBufferSize: 200_000 }),
      this.s.send('Page.setLifecycleEventsEnabled', { enabled: true }),
      free ? Promise.resolve() : this.s.send('Page.setInterceptFileChooserDialog', { enabled: true }).catch(() => {}),
      this.s.send('Emulation.setUserAgentOverride', { userAgent: this.userAgent }),
      // A guarded tab's frames in other processes wait until their guard is on (the handler above resumes them).
      free ? Promise.resolve() : this.s.send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: this.guarded || !!this.passwordConfig || !!this.filterFrameRegistry, flatten: true }),
      free ? Promise.resolve() : this.setViewport(viewport.w, viewport.h, viewport.mobile ?? false, viewport.scale ?? 1),
    ]);
    await this.attachPasswords(this.s, passwordEpoch);
    if(process.env.HYDOR_DESKTOP_FLAVOR==='tauri'&&!free)this.offs.push(await watchDocumentTitle(this.s,()=>this.refreshTitle()));
  }

  /**
   * The tab's page was closed to save memory (the desktop app keeps its history): everything that belonged to that page is
   * let go, and the address, title and icon stay. The tab is not closed.
   */
  fallAsleep() {
    if (this.closed || this.asleep) return;
    this.asleep = true;
    this.suspendFilterFrames();this.filterFrameRegistry?.close();
    this.choices.reset();
    this.clearPasswords();
    this.sleepAt = Date.now();
    if (this.navTimer) clearTimeout(this.navTimer);
    this.navTimer = null;
    for (const f of this.offs) f();
    this.offs = [];
    for (const w of this.loadWaiters) w();
    this.loadWaiters.clear();
    this.s.cdp.dropSession(this.s.id);
    for (const f of this.frames.values()) this.s.cdp.dropSession(f.id);
    this.frames.clear();
    this.inflight.clear();
    this.sending.clear();
    this.navigating = false;
    this.loadedAt = 0;
    this.dialog = null;
    this.crashed = false;
    this.world = null;
    this.owner.forget(this, this.ids.values());
    this.ids.clear();
    this.prev = null;
    this.userTyped.clear();
    this.userRichTyped.clear();
    this.vaultTyped.clear();
    this.fileChooser = null;
    this.translation = undefined;
    this.readerable = false;
    this.readerOn = false;
    this.reading = undefined;
    this.terms = undefined;
    this.paper = undefined;
    this.form = undefined;
    this.seen = undefined;
    this.canGoBack = false;
    this.canGoForward = false;
    this.owner.changed();
  }

  /** The tab's page is open again, in a new target (its history restored by the desktop app): set up as a new tab is. */
  async wake(s: CdpSession, liveId: string, viewport: { w: number; h: number; mobile?: boolean; scale?: number }, free: boolean) {
    this.s = s;
    this.liveId = liveId;
    this.resumeFilterFrames();
    this.quietSince = Date.now();
    await this.init(viewport, free);
    // Awake once it is set up (what waits for the wake goes on then).
    this.asleep = false;
    this.sleepAt = 0;
    // The page began to load while this was being set up (its history is put back as the tab opens): where it is now. What it
    // still does, the events say; what came before they were listened for is read here.
    const r = await this.s.send('Runtime.evaluate', { expression: 'document.readyState', returnByValue: true }, 3000).catch(() => null);
    if (r?.result?.value === 'complete') this.loaded();
    else {
      this.navigating = true;
      this.owner.changed();
    }
    this.refreshNav();
  }

  /**
   * Why this tab's page must not be closed, from what only the page can say (`null`: nothing in it needs it open): a question it
   * has asked (a dialog), a `beforeunload` listener, or text typed in a field that has not been sent. Read over the protocol, no
   * network, no model.
   */
  async sleepBlocker(): Promise<string | null> {
    if (this.dialog) return 'It has a question open';
    // An upload on its way. (One that has not ended in ten minutes is a connection the page holds open, or an end never told.)
    const since = Date.now() - 10 * 60_000;
    if ([...this.sending.values()].some((at) => at > since)) return 'It is sending something';
    try {
      const w = await this.s.send('Runtime.evaluate', { expression: 'window', objectGroup: 'sleep-check' }, 3000);
      const id = w.result?.objectId;
      if (id) {
        const l = await this.s.send('DOMDebugger.getEventListeners', { objectId: id }, 3000);
        if ((l.listeners ?? []).some((x: { type?: string }) => x.type === 'beforeunload')) return 'It asks before it closes';
      }
      await this.s.send('Runtime.releaseObjectGroup', { objectGroup: 'sleep-check' }).catch(() => {});
      const r = await this.s.send('Runtime.evaluate', { expression: TYPED_TEXT, returnByValue: true }, 3000);
      if (r.result?.value === true) return 'Something was typed in it that has not been sent';
    } catch {
      // A page that cannot be asked is not put to sleep.
      return 'It could not be checked';
    }
    return null;
  }

  /** Where the tab belongs from now on (a tab handed to an agent, or taken back): its element numbers were the old owner's. */
  reown(owner: TabOwner) {
    this.invalidateFilterFrames();
    this.owner.forget(this, this.ids.values());
    this.ids.clear();
    this.prev = null;
    this.fileChooser = null;
    this.owner = owner;
    void this.restoreFilterEffects().catch(error => this.filterConfig?.fatal(error));
    owner.changed();
  }

  /** Reads back and forward (the page's history) and its icon, a little after a navigation (several come together). */
  refreshNav() {
    if (this.navTimer || this.closed) return;
    this.navTimer = setTimeout(() => {
      this.navTimer = null;
      void this.readNav();
    }, 150);
    this.navTimer.unref?.();
  }

  private async readNav() {
    if (this.closed) return;
    let changed = false;
    try {
      const h = await this.s.send('Page.getNavigationHistory', {}, 5000);
      const back = h.currentIndex > 0;
      const forward = h.currentIndex < h.entries.length - 1;
      if (back !== this.canGoBack || forward !== this.canGoForward) changed = true;
      this.canGoBack = back;
      this.canGoForward = forward;
    } catch {}
    if (!this.navigating && /^(https?|file):/.test(this.url)) {
      try {
        const r = await this.s.send(
          'Runtime.evaluate',
          { expression: `(() => { const l = document.querySelector('link[rel~="icon"]'); return l && l.href ? l.href : ''; })()`, returnByValue: true },
          5000,
        );
        let icon = typeof r.result?.value === 'string' ? r.result.value : '';
        if (!icon && /^https?:/.test(this.url)) icon = `${originOf(this.url)}/favicon.ico`;
        if (icon.length > 2000) icon = '';
        if ((icon || undefined) !== this.favicon) {
          this.favicon = icon || undefined;
          changed = true;
        }
      } catch {}
    }
    if (this.free) {
      try {
        const m = await this.s.send('Page.getLayoutMetrics', {}, 5000);
        const v = m.cssVisualViewport ?? m.visualViewport;
        if (v?.clientWidth && (Math.round(v.clientWidth) !== this.viewport.w || Math.round(v.clientHeight) !== this.viewport.h)) {
          this.viewport = { ...this.viewport, w: Math.round(v.clientWidth), h: Math.round(v.clientHeight) };
          changed = true;
        }
      } catch {}
    }
    if (changed) this.owner.changed();
  }

  private async applyViewport(base:{w:number;h:number;mobile:boolean;scale:number}) {
    if(this.closed)throw new Error('The browser tab is closed');
    const factor=this.owner.zoomFactor?.(this)??1,v=zoomViewport(base,factor);
    await this.s.send('Emulation.setDeviceMetricsOverride',{width:v.w,height:v.h,deviceScaleFactor:v.scale,mobile:v.mobile,screenWidth:base.w,screenHeight:base.h});
    this.pane=base;this.viewport=v;this.pageZoom=factor;
    await this.s.send('Emulation.setTouchEmulationEnabled',{enabled:v.mobile,maxTouchPoints:v.mobile?5:0}).catch(()=>{});
  }

  async setViewport(w: number, h: number, mobile: boolean, scale: number) {
    await this.inTurn(()=>this.applyViewport({w,h,mobile,scale}));
  }

  /** Read the latest pane inside the metrics turn so a queued zoom cannot undo a newer resize. */
  async refreshZoom() {
    if(this.free||this.closed||this.asleep||(this.owner.zoomFactor?.(this)??1)===this.pageZoom)return;
    await this.inTurn(async()=>{
      if(this.free||this.closed||this.asleep)return;
      if((this.owner.zoomFactor?.(this)??1)===this.pageZoom)return;
      await this.applyViewport(this.pane);
      if(!this.closed)this.owner.changed();
    });
  }

  /** Runs one action at a time in this tab. */
  run<T>(fn: () => Promise<T>): Promise<T> {
    const p = this.queue.then(fn, fn);
    this.queue = p.catch(() => {});
    return p;
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    this.suspendFilterFrames();this.filterFrameRegistry?.close();
    this.choices.reset();
    passwordEvent(this,{kind:'closed'});
    this.clearPasswords();
    if (this.navTimer) clearTimeout(this.navTimer);
    for (const f of this.offs) f();
    this.offs = [];
    for (const w of this.loadWaiters) w();
    this.s.cdp.dropSession(this.s.id);
  }

  private newDocument(loaderId: string) {
    this.choices.reset();
    this.loaderId = loaderId;
    this.world = null;
    this.owner.forget(this, this.ids.values());
    this.ids.clear();
    this.prev = null;
    this.userTyped.clear();
    this.userRichTyped.clear();
    this.vaultTyped.clear();
    this.fileChooser = null;
    this.lang = undefined;
    this.translation = undefined;
    this.readerable = false;
    this.readerOn = false;
    this.reading = undefined;
    this.terms = undefined;
  }

  private loaded() {
    if (!this.navigating && this.loadedAt) return;
    this.navigating = false;
    this.loadedAt = Date.now();
    for (const w of this.loadWaiters) w();
    this.owner.changed();
    this.refreshNav();
    void this.refreshTitle();
  }

  /** Target metadata can lag the document (and briefly name its URL). Never apply a prior document's reply. */
  async refreshTitle() {
    if(this.closed||this.asleep)return;
    const session=this.s,loader=this.loaderId,url=this.url;
    try {
      const r=await session.send('Runtime.evaluate',{expression:'document.title',returnByValue:true});
      if(!this.closed&&!this.asleep&&this.s===session&&this.loaderId===loader&&this.url===url&&typeof r.result?.value==='string'&&r.result.value) {
        this.title=r.result.value.slice(0,300);this.owner.changed();
      }
    } catch {}
  }

  private busyRequests(): number {
    const now = Date.now();
    let n = 0;
    // Long-lived requests (polling, streams) do not count as the page still loading.
    for (const at of this.inflight.values()) if (now - at < 5000) n++;
    return n;
  }

  /** Resolves when the page has loaded (or after `ms`). */
  waitLoad(ms: number): Promise<void> {
    if (!this.navigating) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => {
        clearTimeout(t);
        this.loadWaiters.delete(done);
        resolve();
      };
      const t = setTimeout(done, ms);
      this.loadWaiters.add(done);
    });
  }

  /** Waits for what an action set off: a page loading, requests in flight, a dialog. */
  async settle(maxMs = 4000) {
    const t0 = Date.now();
    await sleep(150);
    while (Date.now() - t0 < maxMs && !this.dialog && !this.closed) {
      if (this.owner.opening()) {
        await sleep(100);
        continue;
      }
      if (this.navigating) await this.waitLoad(Math.max(1000, maxMs + 8000 - (Date.now() - t0)));
      if (!this.busyRequests() && Date.now() - this.quietSince >= 300) break;
      await sleep(100);
    }
  }

  /** Between ordinary fields, allow a paint and input handlers to run. A pending
   * request (including form validation), popup or navigation gets the full wait. */
  async lightReady() {
    await sleep(60);
    if (this.dialog || this.closed) return;
    if (this.navigating || this.owner.opening() || this.busyRequests() || Date.now() - this.quietSince < 300) await this.settle();
  }

  /** Resolves with true when a dialog opens before `p` settles (the page then waits for the user). */
  private async raceDialog<T>(p: Promise<T>): Promise<{ dialog: true } | { value: T }> {
    if (this.dialog) return { dialog: true };
    let off = () => {};
    const opened = new Promise<{ dialog: true }>((resolve) => {
      const w = () => resolve({ dialog: true });
      this.dialogWaiters.add(w);
      off = () => this.dialogWaiters.delete(w);
    });
    try {
      return await Promise.race([p.then((value) => ({ value })), opened]);
    } finally {
      off();
    }
  }

  // ---- reading -------------------------------------------------------------------------------------

  private async metrics() {
    const m = await this.s.send('Page.getLayoutMetrics');
    const v = m.cssLayoutViewport ?? m.layoutViewport;
    const c = m.cssContentSize ?? m.contentSize;
    return { vw: v.clientWidth, vh: v.clientHeight, scrollX: v.pageX, scrollY: v.pageY, pageW: c.width, pageH: c.height };
  }

  private async axOf(s: CdpSession, frameId?: string): Promise<Map<number, AxInfo>> {
    const out = new Map<number, AxInfo>();
    try {
      const r = await s.send('Accessibility.getFullAXTree', frameId ? { frameId } : {}, 15_000);
      for (const n of r.nodes ?? []) {
        if (n.backendDOMNodeId === undefined || n.ignored) continue;
        const props: Record<string, unknown> = {};
        for (const p of n.properties ?? []) props[p.name] = p.value?.value;
        out.set(n.backendDOMNodeId, { role: String(n.role?.value ?? ''), name: String(n.name?.value ?? ''), props });
      }
    } catch {}
    return out;
  }

  private async frameSnap(s: CdpSession, sessionKey: string, owner?: FrameSnap['owner']): Promise<FrameSnap | null> {
    try {
      const snap = await s.send('DOMSnapshot.captureSnapshot', { computedStyles: SNAPSHOT_STYLES, includeDOMRects: false }, 20_000);
      const ax = await this.axOf(s);
      // Frames of the same process have accessibility trees of their own.
      for (const d of snap.documents.slice(1)) {
        const fid = snap.strings[d.frameId];
        if (fid) for (const [k, v] of await this.axOf(s, fid)) ax.set(k, v);
      }
      return { session: sessionKey, snap, ax, owner };
    } catch {
      return null;
    }
  }

  /** The page as an outline (and its numbered elements). */
  async snapshot(budget: number): Promise<Snapshot> {
    const [m, main] = await Promise.all([this.metrics(), this.frameSnap(this.s, '')]);
    if (!main) throw new CdpError('Could not read the page');
    const frames: FrameSnap[] = [main];
    // Cross-site frames: read each with where its <iframe> sits in the frame that holds it.
    for (const [frameId, fs] of this.frames) {
      const parent = await this.ownerOf(frameId);
      if (!parent) continue;
      const f = await this.frameSnap(fs, fs.id, parent);
      if (f) frames.push(f);
    }
    const seen = new Set<number>();
    const outline = buildOutline({
      frames,
      ...m,
      idFor: (session, backendNodeId) => {
        const k = `${session}:${backendNodeId}`;
        let id = this.ids.get(k);
        if (id === undefined) {
          id = this.owner.newId(this, session, backendNodeId);
          this.ids.set(k, id);
        }
        seen.add(id);
        return id;
      },
      prev: this.prev,
      userTyped: this.userTyped,
      userRichTyped: this.userRichTyped,
      vaultTyped: this.vaultTyped,
      budget,
      url: this.url,
    });
    this.prev = seen;
    const title = main.snap.strings[main.snap.documents[0]?.title] ?? '';
    if (title) this.title = title.slice(0, 300);
    return { outline, url: this.url, title: this.title, vw: m.vw, vh: m.vh, pageH: m.pageH, scrollY: m.scrollY };
  }

  /** The <iframe> holding a cross-site frame: the session it is in ('' for the tab) and its node. */
  private async ownerOf(frameId: string): Promise<{ session: string; backendNodeId: number } | null> {
    try {
      const r = await this.s.send('DOM.getFrameOwner', { frameId });
      return { session: '', backendNodeId: r.backendNodeId };
    } catch {}
    for (const [, fs] of this.frames) {
      try {
        const r = await fs.send('DOM.getFrameOwner', { frameId });
        return { session: fs.id, backendNodeId: r.backendNodeId };
      } catch {}
    }
    return null;
  }

  /**
   * Pictures of the page and changes of its size, one at a time. Chromium takes a picture smaller than the page by
   * making the view that small for it, then gives the view back the size it found: a second picture taken meanwhile
   * found the first one's small size and gave that back, and the live view's frames stayed that small from then on
   * (the page itself laid out as before), however large the view asked for. A change of size made meanwhile would be
   * undone the same way.
   */
  private inTurn<T>(fn: () => Promise<T>): Promise<T> {
    const p = this.viewTurn.then(fn, fn);
    this.viewTurn = p.catch(() => {});
    return p;
  }

  /** A screenshot of what is on screen (JPEG, base64), at most `width` × `height` pixels when given. */
  screenshot(o: { quality?: number; width?: number; height?: number; format?: 'jpeg' | 'png' } = {}): Promise<string> {
    return this.inTurn(async () => {
      let clip: { x: number; y: number; width: number; height: number; scale: number } | undefined;
      if (o.width) {
        // Clip coordinates are the document's: the visible part is where the page is scrolled to.
        const m = await this.s.send('Page.getLayoutMetrics');
        const v = m.cssVisualViewport ?? m.visualViewport;
        const dsf = this.viewport.scale || 1;
        const scale = Math.min(1, o.width / (v.clientWidth * dsf), o.height ? o.height / (v.clientHeight * dsf) : 1);
        clip = { x: v.pageX, y: v.pageY, width: v.clientWidth, height: v.clientHeight, scale };
      }
      // While the view is made smaller for the picture, the stream sends a frame that small (frame() leaves it out).
      const shrunk = !!clip && clip.scale < 1 && !!this.screencast;
      if (shrunk) this.shrinking++;
      try {
        // A JPEG made the way every decoder reads it (jpeg.ts): the full Chromium's own reach models garbled.
        if (o.format !== 'png') return await captureJpeg(this.s, { ...(clip ? { clip } : {}), captureBeyondViewport: false }, o.quality ?? 70, 20_000);
        const r = await this.s.send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip } : {}), captureBeyondViewport: false }, 20_000);
        return r.data as string;
      } finally {
        // Its frame can come a moment after the picture.
        if (shrunk) setTimeout(() => this.shrinking--, 300);
      }
    });
  }

  /** Serial with screenshots and pane resizing; refuses a replaced document before returning bytes. */
  exportPage(kind:PageExportKind,owns:()=>void):Promise<Buffer> {
    const session=this.s,loader=this.loaderId,url=this.url,owner=this.owner;
    const guard=()=>{
      owns();
      if(this.closed||this.asleep||this.navigating||this.s!==session||this.loaderId!==loader||this.url!==url||this.owner!==owner)throw new Error('The tab changed during the page export');
    };
    return this.inTurn(()=>capturePageExport(session,kind,this.viewport.scale,guard));
  }

  /** Annotation capture and point reads share the pane's capture/resize queue. */
  markupSession(owns:()=>void) {
    const session=this.s,loader=this.loaderId,url=this.url,owner=this.owner;
    const guard=()=>{owns();if(this.closed||this.asleep||this.navigating||this.s!==session||this.loaderId!==loader||this.url!==url||this.owner!==owner)throw new HttpError(409,'The tab changed; start Mark up again');};
    return this.inTurn(async()=>{
      const markup=await beginOwnedMarkup(this,guard);
      return {...markup,pick:(x:unknown,y:unknown,level:unknown)=>this.inTurn(()=>markup.pick(x,y,level))};
    });
  }

  /** Serialize deletion with pane operations and refuse any change of authority or document. */
  clearSiteData(owns:()=>void):Promise<{cleared:true;site:string}> {
    const session=this.s,loader=this.loaderId,url=this.url,owner=this.owner;
    const guard=()=>{
      owns();
      if(this.closed||this.asleep||this.navigating||this.s!==session||this.loaderId!==loader||this.url!==url||this.owner!==owner)throw new HttpError(409,'The tab changed while deleting site data');
    };
    return this.inTurn(()=>clearOwnedSite(session,url,guard));
  }

  /** Capture a point in the pane, serial with resize/capture; never reuse it after navigation or scrolling. */
  pageContext(x:unknown,y:unknown,owns:()=>void,keyboard:unknown=false):Promise<ContextCapture>{
    contextScript(x,y,keyboard);const session=this.s,loader=this.loaderId,url=this.url,owner=this.owner,zoom=this.pageZoom;
    const check=()=>{owns();if(this.closed||this.asleep||this.navigating||this.s!==session||this.loaderId!==loader||this.url!==url||this.owner!==owner||this.pageZoom!==zoom)throw new HttpError(409,'The browser page changed; open its menu again');};
    return this.inTurn(async()=>{
      check();const rootPosition=await this.evaluate<number[]>('[scrollX,scrollY,innerWidth,innerHeight]');
      const frame=await captureContextFrame(session,this.liveId,this.frames,x as number,y as number,keyboard as boolean,check);
      const frameGuard=()=>{check();if(frame.session!==session&&![...this.frames.values()].includes(frame.session))throw new HttpError(409,'The browser frame changed; open its menu again');};
      const reply=await frame.session.send('Runtime.evaluate',{contextId:frame.world,returnByValue:true,expression:contextScript(frame.x,frame.y,keyboard)},5000);frameGuard();
      if(reply.exceptionDetails)throw new HttpError(409,'The browser frame changed; open its menu again');
      const result=reply.result?.value as Omit<import('../../shared/browser-context.ts').BrowserPageContext,'media'>&{position:number[];field:boolean;media:boolean};
      if(!result||result.url!==frame.url||!Array.isArray(result.position)||result.position.length!==4||!result.position.every(Number.isFinite)||!['url','title','link','image','selection'].every(key=>typeof result[key as keyof typeof result]==='string'))throw new HttpError(409,'The browser page changed; open its menu again');
      const {position,field:editable,media:hasMedia,...fields}=result;let field:Awaited<ReturnType<typeof captureFieldLease>>|undefined,media:Awaited<ReturnType<typeof captureMediaLease>>|undefined;
      try{if(editable)field=await captureFieldLease(frame.session,frame.frame,frameGuard,(id,rich)=>{const key=`${frame.session===session?'':frame.session.id}:${id}`;this.userTyped.add(key);if(rich)this.userRichTyped.add(key);});if(hasMedia)media=await captureMediaLease(frame.session,frame.world,frame.x,frame.y,keyboard as boolean,frameGuard);check();}catch(error){await field?.dispose();await media?.dispose();throw error;}
      const context={...fields,...(media?{media:media.metadata}:{}),back:this.canGoBack,forward:this.canGoForward,...(field?{editing:{copy:field.metadata.copy===true,writable:field.metadata.writable===true}}:{})};
      const mediaLease=media;
      return {context,field,media:mediaLease?{...mediaLease,run:(action:unknown)=>this.inTurn(async()=>{check();await frame.valid();frameGuard();return mediaLease.run(action);})}:undefined,dispose:async()=>{await field?.dispose();await media?.dispose();},valid:()=>this.inTurn(async()=>{check();const current=await this.evaluate<number[]>('[scrollX,scrollY,innerWidth,innerHeight]');check();if(JSON.stringify(current)!==JSON.stringify(rootPosition))throw new HttpError(409,'The browser page moved; open its menu again');await frame.valid();frameGuard();})};
    });
  }

  /** In an isolated world, so the page's own scripts cannot see or change what this does. */
  async evaluate<T>(expression: string): Promise<T> {
    if (this.world === null) {
      const w = await this.s.send('Page.createIsolatedWorld', { frameId: this.liveId, worldName: 'naget', grantUniveralAccess: false });
      this.world = w.executionContextId as number;
    }
    try {
      const r = await this.s.send('Runtime.evaluate', { expression, contextId: this.world, returnByValue: true, awaitPromise: true, timeout: 15_000 }, 20_000);
      if (r.exceptionDetails) throw new CdpError(r.exceptionDetails.exception?.description?.split('\n')[0] ?? 'The page script failed');
      return r.result?.value as T;
    } catch (e) {
      // The page moved on: a new world for the new document next time.
      if (/context|Cannot find/i.test((e as Error).message)) this.world = null;
      throw e;
    }
  }

  /** In the page's own world, for what must change what the page's own scripts can do (forms-fill.ts holds back submitting). */
  async evaluateMain<T>(expression: string): Promise<T> {
    const r = await this.s.send('Runtime.evaluate', { expression, returnByValue: true, timeout: 5000 }, 10_000);
    if (r.exceptionDetails) throw new CdpError(r.exceptionDetails.exception?.description?.split('\n')[0] ?? 'The page script failed');
    return r.result?.value as T;
  }

  /** The page's article as Mozilla's Readability finds it (its HTML, title, byline…), or null when it finds none. */
  reader(): Promise<ReaderRaw | null> {
    return this.evaluate<ReaderRaw | null>(readerScript());
  }

  /**
   * The bytes at an address, read as this page would read them, with its cookies, so a file behind your sign-in is there
   * (Chromium's Network.loadNetworkResource, which CORS does not apply to: say only addresses you mean it to read). Null
   * when the site does not give it; throws over `max` bytes.
   */
  async fetchBytes(url: string, max: number): Promise<Buffer | null> {
    if (!/^https?:/i.test(url)) return null;
    const r = await this.s.send('Network.loadNetworkResource', { frameId: this.liveId, url, options: { disableCache: false, includeCredentials: true } }, 120_000);
    const res = r?.resource;
    const stream = res?.stream as string | undefined;
    if (!stream) return null;
    const parts: Buffer[] = [];
    let size = 0;
    try {
      if (!res.success || (res.httpStatusCode && res.httpStatusCode >= 400)) return null;
      const end = Date.now() + 180_000;
      for (;;) {
        const c = await this.s.send('IO.read', { handle: stream, size: 1 << 20 }, 60_000);
        const b = Buffer.from(c.data ?? '', c.base64Encoded ? 'base64' : 'utf8');
        size += b.length;
        if (size > max) throw new Error('The file is too large');
        parts.push(b);
        if (c.eof) break;
        if (Date.now() > end) throw new Error('The file took too long to load');
      }
    } finally {
      void this.s.send('IO.close', { handle: stream }).catch(() => {});
    }
    return Buffer.concat(parts);
  }

  /** The page's readable text: headings, paragraphs, lists, tables, and where links go. */
  readable(max = 200_000): Promise<string> {
    return this.evaluate<string>(readableScript(max));
  }

  // ---- acting ----------------------------------------------------------------------------------------

  private sessionOf(ref: ElRef): CdpSession | null {
    if (!ref.session) return this.s;
    for (const [, fs] of this.frames) if (fs.id === ref.session) return fs;
    return null;
  }

  /** Where a cross-site frame's (0,0) is in the tab's viewport. */
  private async frameOffset(session: string): Promise<{ x: number; y: number }> {
    if (!session) return { x: 0, y: 0 };
    for (const [frameId, fs] of this.frames) {
      if (fs.id !== session) continue;
      const own = await this.ownerOf(frameId);
      if (!own) break;
      const holder = own.session ? this.sessionOf({ tab: this, session: own.session, backendNodeId: 0 }) : this.s;
      const q = await holder!.send('DOM.getContentQuads', { backendNodeId: own.backendNodeId });
      const up = await this.frameOffset(own.session);
      const quad = q.quads?.[0];
      if (quad) return { x: up.x + quad[0], y: up.y + quad[1] };
    }
    return { x: 0, y: 0 };
  }

  /** Where an element shows in the viewport (its first box on screen, cut to the viewport), in CSS pixels; scrolled into view first when asked. */
  async rectOf(ref: ElRef, scroll = false): Promise<{ x: number; y: number; w: number; h: number } | { error: string }> {
    const s = this.sessionOf(ref);
    if (!s) return { error: 'its frame has gone' };
    if (scroll) {
      try {
        await s.send('DOM.scrollIntoViewIfNeeded', { backendNodeId: ref.backendNodeId });
      } catch (e) {
        return { error: /not.*(found|visible)|No node/i.test((e as Error).message) ? 'it is no longer on the page' : (e as Error).message };
      }
      await sleep(60);
    }
    let quads: number[][];
    try {
      quads = (await s.send('DOM.getContentQuads', { backendNodeId: ref.backendNodeId })).quads ?? [];
    } catch {
      return { error: 'it is not visible' };
    }
    const off = await this.frameOffset(ref.session);
    const { vw, vh } = await this.metrics();
    for (const q of quads) {
      const xs = [q[0], q[2], q[4], q[6]].map((v) => v + off.x);
      const ys = [q[1], q[3], q[5], q[7]].map((v) => v + off.y);
      const x0 = Math.max(0, Math.min(...xs));
      const x1 = Math.min(vw, Math.max(...xs));
      const y0 = Math.max(0, Math.min(...ys));
      const y1 = Math.min(vh, Math.max(...ys));
      if (x1 - x0 < 1 || y1 - y0 < 1) continue;
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
    return { error: 'it is not visible (zero size or off screen)' };
  }

  /** Scrolls an element into view (unless it was just now) and finds the point to click it, checking nothing covers it. */
  async point(ref: ElRef, scroll = true): Promise<Point> {
    const r = await this.rectOf(ref, scroll);
    if ('error' in r) return r;
    const p = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    // Something else on top (a cookie banner, a dialog) would take the click.
    if (!ref.session) {
      const cover = await this.coveredBy(ref.backendNodeId, p);
      if (cover) return { error: `it is covered by ${cover}` };
    }
    return p;
  }

  /**
   * The CSS pixels the live view's frames span: the whole viewport, its scrollbars too (a page zoomed out to fit a
   * phone's screen shows more of them). Fractions of the frame times these are where input lands, and the other way.
   */
  async frameSize(): Promise<{ w: number; h: number }> {
    try {
      const m = await this.s.send('Page.getLayoutMetrics', {}, 5000);
      const v = m.cssVisualViewport ?? m.visualViewport;
      const k = v?.scale > 0 ? v.scale : 1;
      if (this.free && v?.clientWidth) {
        this.viewport = { ...this.viewport, w: Math.round(v.clientWidth), h: Math.round(v.clientHeight) };
        return { w: v.clientWidth, h: v.clientHeight };
      }
      return { w: Math.max(v?.clientWidth || 0, this.viewport.w / k), h: Math.max(v?.clientHeight || 0, this.viewport.h / k) };
    } catch {
      return { w: this.viewport.w, h: this.viewport.h };
    }
  }

  /** What covers an element at a point, described; null when the element (or its own content) is there. */
  private async coveredBy(backendNodeId: number, p: { x: number; y: number }): Promise<string | null> {
    try {
      const hit = await this.s.send('DOM.getNodeForLocation', { x: Math.round(p.x), y: Math.round(p.y), includeUserAgentShadowDOM: false, ignorePointerEventsNone: true });
      if (!hit.backendNodeId || hit.backendNodeId === backendNodeId) return null;
      const [a, b] = await Promise.all([this.s.send('DOM.resolveNode', { backendNodeId }), this.s.send('DOM.resolveNode', { backendNodeId: hit.backendNodeId })]);
      const r = await this.s.send('Runtime.callFunctionOn', {
        objectId: a.object.objectId,
        functionDeclaration: `function (hit) {
          if (this === hit || this.contains(hit) || hit.contains(this)) return null;
          if (this.labels) for (const l of this.labels) if (l === hit || l.contains(hit)) return null;
          const root = this.getRootNode(); if (root && root.host && (root.host === hit || root.host.contains(hit))) return null;
          let el = hit.nodeType === 1 ? hit : hit.parentElement;
          for (let i = 0; el && i < 6; i++, el = el.parentElement) {
            const role = el.getAttribute('role'); const label = el.getAttribute('aria-label');
            if (role === 'dialog' || el.tagName === 'DIALOG' || /cookie|consent|modal|popup|overlay|banner/i.test(el.id + ' ' + el.className)) return (label ? 'a dialog “' + label + '”' : 'a dialog or banner') + ' (' + (el.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 80) + ')';
          }
          const t = (hit.nodeType === 1 ? hit : hit.parentElement);
          return t ? '<' + t.tagName.toLowerCase() + '> “' + (t.innerText || t.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').trim().slice(0, 60) + '”' : 'another element';
        }`,
        arguments: [{ objectId: b.object.objectId }],
        returnByValue: true,
      });
      return r.result?.value ?? null;
    } catch {
      return null;
    }
  }

  async mouse(type: 'mouseMoved' | 'mousePressed' | 'mouseReleased', x: number, y: number, o: { button?: string; clicks?: number; mods?: number } = {}) {
    await this.s.send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? (o.button ?? 'none') : (o.button ?? 'left'), buttons: type === 'mousePressed' ? 1 : 0, clickCount: o.clicks ?? (type === 'mouseMoved' ? 0 : 1), modifiers: o.mods ?? 0 });
  }

  /** A real click (moved, pressed, released); `dialog` when the page opened one meanwhile. */
  async click(p: { x: number; y: number }, clicks = 1): Promise<'ok' | 'dialog'> {
    const r = await this.raceDialog(
      (async () => {
        await this.mouse('mouseMoved', p.x, p.y);
        for (let c = 1; c <= clicks; c++) {
          await this.mouse('mousePressed', p.x, p.y, { clicks: c });
          await this.mouse('mouseReleased', p.x, p.y, { clicks: c });
        }
      })(),
    );
    return 'dialog' in r ? 'dialog' : 'ok';
  }

  async key(spec: string): Promise<'ok' | 'dialog' | 'unknown'> {
    const k = parseKey(spec);
    if (!k) return 'unknown';
    const r = await this.raceDialog(
      (async () => {
        for (const e of keyEvents(k.def, k.mods)) await this.s.send('Input.dispatchKeyEvent', e);
      })(),
    );
    return 'dialog' in r ? 'dialog' : 'ok';
  }

  /** Calls a function on an element (in its own frame), returning its value. */
  async onElement<T>(ref: ElRef, fn: string, args: unknown[] = []): Promise<T> {
    const s = this.sessionOf(ref);
    if (!s) throw new CdpError('its frame has gone');
    const o = await s.send('DOM.resolveNode', { backendNodeId: ref.backendNodeId });
    const r = await s.send('Runtime.callFunctionOn', { objectId: o.object.objectId, functionDeclaration: fn, arguments: args.map((value) => ({ value })), returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new CdpError(r.exceptionDetails.exception?.description?.split('\n')[0] ?? 'failed');
    return r.result?.value as T;
  }

  /** Focuses a field and selects what it holds, so typing replaces it. */
  async focusField(ref: ElRef): Promise<{ kind: string; value: string } | { error: string }> {
    try {
      return await this.onElement(ref, `function () {
        const el = this;
        el.scrollIntoView({ block: 'center', inline: 'nearest' });
        el.focus();
        const tag = el.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') {
          if (el.disabled) return { error: 'it is disabled' };
          if (el.readOnly) return { error: 'it is read-only' };
          try { el.select(); } catch (e) {}
          return { kind: tag === 'INPUT' ? (el.type || 'text') : 'textarea', value: el.value };
        }
        if (el.isContentEditable) {
          const r = document.createRange(); r.selectNodeContents(el);
          const s = getSelection(); s.removeAllRanges(); s.addRange(r);
          return { kind: 'editable', value: el.innerText };
        }
        const inner = el.querySelector('input:not([type=hidden]),textarea,[contenteditable=""],[contenteditable=true]');
        if (inner) { inner.focus(); try { inner.select(); } catch (e) {} return { kind: 'inner', value: inner.value ?? inner.innerText }; }
        return { error: 'it is not a field you can type into' };
      }`);
    } catch (e) {
      return { error: (e as Error).message };
    }
  }

  async insertText(text: string): Promise<'ok' | 'dialog'> {
    const r = await this.raceDialog(this.s.send('Input.insertText', { text }));
    return 'dialog' in r ? 'dialog' : 'ok';
  }

  /** Sets a field the keyboard cannot fill well (a date, a colour, a range) and tells the page. */
  setValue(ref: ElRef, value: string): Promise<string> {
    return this.onElement<string>(
      ref,
      `function (v) {
        const proto = Object.getPrototypeOf(this);
        const set = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
        if (set) set.call(this, v); else this.value = v;
        this.dispatchEvent(new Event('input', { bubbles: true }));
        this.dispatchEvent(new Event('change', { bubbles: true }));
        return String(this.value);
      }`,
      [value],
    );
  }

  /** Picks an option of a <select> by its text or value. */
  select(ref: ElRef, option: string): Promise<{ ok: true; label: string } | { ok: false; options: string[]; notSelect?: boolean }> {
    return this.onElement(
      ref,
      `function (want) {
        if (this.tagName !== 'SELECT') return { ok: false, notSelect: true, options: [] };
        const opts = [...this.options];
        const norm = (s) => String(s).replace(/\\s+/g, ' ').trim().toLowerCase();
        const w = norm(want);
        const o = opts.find((x) => norm(x.label || x.text) === w) || opts.find((x) => norm(x.value) === w) || opts.find((x) => norm(x.label || x.text).includes(w));
        if (!o) return { ok: false, options: opts.map((x) => (x.label || x.text).trim()).slice(0, 40) };
        this.focus();
        this.value = o.value;
        o.selected = true;
        this.dispatchEvent(new Event('input', { bubbles: true }));
        this.dispatchEvent(new Event('change', { bubbles: true }));
        return { ok: true, label: (o.label || o.text).trim() };
      }`,
      [option],
    );
  }

  /** Scrolls the page (or the scrolling box under a point) by a wheel turn. */
  async wheel(x: number, y: number, dx: number, dy: number) {
    await this.s.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: dx, deltaY: dy, modifiers: 0 });
  }

  async scrollY(): Promise<number> {
    return (await this.metrics()).scrollY;
  }

  async back(): Promise<boolean> {
    const h = await this.s.send('Page.getNavigationHistory');
    if (h.currentIndex <= 0) return false;
    await this.s.send('Page.navigateToHistoryEntry', { entryId: h.entries[h.currentIndex - 1].id });
    this.navigating = true;
    return true;
  }

  async forward(): Promise<boolean> {
    const h = await this.s.send('Page.getNavigationHistory');
    if (h.currentIndex >= h.entries.length - 1) return false;
    await this.s.send('Page.navigateToHistoryEntry', { entryId: h.entries[h.currentIndex + 1].id });
    this.navigating = true;
    return true;
  }

  async navigate(url: string): Promise<string | null> {
    this.navigating = true;
    const r = await this.s.send('Page.navigate', { url, transitionType: 'typed' }, 30_000);
    if (r.errorText) {
      this.navigating = false;
      return r.errorText as string;
    }
    if (!r.loaderId) this.navigating = false;
    return null;
  }

  /** Stops a page that is still loading. */
  async stop() {
    await this.s.send('Page.stopLoading', {}).catch(() => {});
    this.navigating = false;
    this.owner.changed();
  }

  async reload() {
    this.navigating = true;
    await this.s.send('Page.reload', {});
  }

  async answerDialog(accept: boolean, text?: string) {
    await this.s.send('Page.handleJavaScriptDialog', { accept, ...(text !== undefined ? { promptText: text } : {}) });
  }

  async setFiles(ref: ElRef, files: string[]) {
    const s = this.sessionOf(ref);
    if (!s) throw new CdpError('its frame has gone');
    await s.send('DOM.setFileInputFiles', { files, backendNodeId: ref.backendNodeId });
  }

  /**
   * A field just filled with a key from the vault: the one aimed at, and the one that took the text (inside a
   * wrapper or a shadow root). The outline hides their values, and the page shows dots, for screenshots.
   */
  async markVault(ref: ElRef, name: string) {
    this.vaultTyped.set(`${ref.session}:${ref.backendNodeId}`, name);
    const s = this.sessionOf(ref);
    if (!s) return;
    try {
      const o = await s.send('DOM.resolveNode', { backendNodeId: ref.backendNodeId });
      const r = await s.send('Runtime.callFunctionOn', {
        objectId: o.object.objectId,
        functionDeclaration: 'function () { let a = this.ownerDocument.activeElement; for (let i = 0; i < 4 && a && a.shadowRoot && a.shadowRoot.activeElement; i++) a = a.shadowRoot.activeElement; return a; }',
        returnByValue: false,
      });
      if (!r.result?.objectId) return;
      const n = await s.send('DOM.describeNode', { objectId: r.result.objectId });
      if (n.node?.backendNodeId) this.vaultTyped.set(`${ref.session}:${n.node.backendNodeId}`, name);
      await s.send('Runtime.callFunctionOn', {
        objectId: r.result.objectId,
        functionDeclaration: "function () { if (this.type !== 'password' && this.style) this.style.setProperty('-webkit-text-security', 'disc', 'important'); }",
      });
    } catch {}
  }

  /** What the user is typing into now, so its value never reaches the agent. */
  async markTyped() {
    const root=this.s,loader=this.loaderId,group='hydor-user-field-'+randomUUID();let session=root;
    try {
      const route=await resolveContextFrame(root,this.liveId,this.frames,.5,.5,true,()=>{if(this.closed||this.s!==root||this.loaderId!==loader)throw new HttpError(409,'The browser page changed; open its menu again');});session=route.session;const world={executionContextId:route.world};
      const result=await session.send('Runtime.evaluate',{contextId:world.executionContextId,objectGroup:group,returnByValue:false,expression:`(()=>{
        let e=document.activeElement;
        for(let i=0;e&&i<32;i++){const next=e.shadowRoot?.activeElement||e.contentDocument?.activeElement;if(!next||next===e)break;e=next;}
        if(e?.isContentEditable)while(e.parentElement?.isContentEditable)e=e.parentElement;
        return e;
      })()`},5000);
      const object=result.result?.objectId;if(result.exceptionDetails||!object)return;
      const [node,rich]=await Promise.all([
        session.send('DOM.describeNode',{objectId:object},5000),
        session.send('Runtime.callFunctionOn',{objectId:object,functionDeclaration:'function(){return this.isContentEditable===true;}',returnByValue:true},5000),
      ]);
      if(this.closed||this.s!==root||this.loaderId!==loader||(session!==root&&![...this.frames.values()].includes(session))||!Number.isInteger(node.node?.backendNodeId))return;
      const id=`${session===root?'':session.id}:${node.node.backendNodeId}`;this.userTyped.add(id);
      if(rich.result?.value===true)this.userRichTyped.add(id);
    } catch {} finally {
      await session.send('Runtime.releaseObjectGroup',{objectGroup:group},2000).catch(()=>{});
    }
  }

  // ---- the live view -------------------------------------------------------------------------------

  /**
   * The page's frames, at most `maxWidth` × `maxHeight`, to `onFrame`. A stream that is running stops first: started
   * again, Chromium keeps a running screencast's size, so a view opened larger (the folded panel's small picture
   * opened up, full screen) went on getting the small picture's frames, stretched and blurred.
   */
  async startCast(onFrame: (f: { data: string; w: number; h: number }) => void, o: { maxWidth: number; maxHeight: number }) {
    if (this.screencast) await this.s.send('Page.stopScreencast').catch(() => {});
    this.screencast = onFrame;
    this.castOpts = o;
    this.castWidth = 0;
    await this.s.send('Page.startScreencast', { format: 'jpeg', quality: 55, maxWidth: Math.round(o.maxWidth), maxHeight: Math.round(o.maxHeight), everyNthFrame: 1 });
  }

  async stopCast() {
    if (!this.screencast) return;
    this.screencast = null;
    this.castOpts = null;
    await this.s.send('Page.stopScreencast').catch(() => {});
  }

  get casting() {
    return !!this.screencast;
  }

  private frame(p: any) {
    const ack = () => this.s.send('Page.screencastFrameAck', { sessionId: p.sessionId }).catch(() => {});
    if (!this.screencast) return void ack();
    // A frame from a smaller picture being taken (a step's, say): the live view would show it stretched and blurred
    // until the page next changes.
    const width = jpegWidth(p.data);
    if (this.shrinking && width && width < this.castWidth) return void ack();
    if (!this.shrinking && width) this.castWidth = width;
    const m = p.metadata ?? {};
    this.screencast({ data: p.data, w: m.deviceWidth ?? this.viewport.w, h: m.deviceHeight ?? this.viewport.h });
    // At most about eight frames a second: the next one is asked for a little later.
    const wait = Math.max(0, 120 - (Date.now() - this.lastFrameAt));
    this.lastFrameAt = Date.now() + wait;
    setTimeout(ack, wait);
  }
}

export type { El };
