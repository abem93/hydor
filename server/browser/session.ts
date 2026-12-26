import {ownedFilterControls,type OwnedFilterControls} from './owned-filter-controls.ts';
import {Request} from '@ghostery/adblocker';
import {OwnedAdblockEngine, type OwnedAdblockOptions} from './owned-adblock-engine.ts';
import {OwnedFilterLifecycle} from './owned-filter-lifecycle.ts';
import {OwnedAdblockNetwork} from './owned-adblock-network.ts';
import {OwnedFilterStats} from './owned-filter-stats.ts';
import {OwnedFilterEffects, type FilterEffectPlan} from './owned-filter-effects.ts';
import {createFilterPartition, type FilterPartition} from './owned-filter-partition.ts';
import {OwnedFilterHelpers} from './owned-filter-helpers.ts';
import {bundledFilterHelper} from './owned-filter-resource.ts';
import type {OwnedFilterDocuments} from './owned-filter-documents.ts';
import {OwnedRequestDispatcher} from './owned-request-dispatcher.ts';
import type {FilterPause} from './owned-adblock-network.ts';
import {OwnedResourceTargets} from './owned-resource-targets.ts';
import {resourceRequester, type ResourceOptions} from './owned-resource-request.ts';
import {prepareStreamInput} from './stream-input-ready.ts';
// The browsers: one Chromium per profile (a fresh one shared by sessions, each in a browser context of
// its own, or a named profile that keeps logins), and each session's browser in it: its tabs, who
// drives (the agent, or the user who took over), what waits for the user, and its live view, with
// the agent's pointer in it.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { TabGroups } from './groups.ts';
import { BROWSING_KEY, BROWSING_PROFILE, DESKTOP_CHROME, type BrowserAsk, type BrowserDialog, type BrowserInput, type BrowserNote, type BrowserPermissionAsk, type BrowserView, type ChromeInfo, type ClosedTab } from '../../shared/browser.ts';
import type { AgentPointer, PointerAct, Way } from '../../shared/pointer.ts';
import { HttpError } from '../auth.ts';
import { config } from '../config.ts';
import {nativeVaultHost} from '../desktop.ts';
import type { Deps } from '../features/types.ts';
import { addNote, notesOf, updateNote } from '../notes.ts';
import { Cdp, CdpSession } from './cdp.ts';
import type { SleepFacts } from './sleep.ts';
import { BROWSER_DIR, launchChrome, pickChrome, plainUserAgent } from './chrome.ts';
import { launchOwnedBrowser, ownedBrowserProfile } from './owned-engine.ts';
import { launchDesktop, onDesktopFront, onDesktopInput, sendExtensions } from './desktopEngine.ts';
import { addDownload } from './downloads.ts';
import { extensionsFor, onExtensionsChange,ownedExtensionReviews,setOwnedExtensionHost } from './extensions.ts';
import {OwnedExtensionRuntime} from './owned-extension-runtime.ts';
import {OwnedExtensionActions,type ExtensionActionTab} from './owned-extension-actions.ts';
import {OwnedExtensionBadges} from './owned-extension-badges.ts';
import { hostPort, isPrivate, refusal, type Policy } from './guard.ts';
import { BrowserProxy, contextProxy } from './proxy.ts';
import { allow, hostOf } from './confirm.ts';
import { browserSettings, cleanSites, profileDir, profiles, sessionOptions, setSessionOptions } from './settings.ts';
import { shownUrl } from './outline.ts';
import { sleep, Tab, type ElRef, type TabOwner } from './tab.ts';
import { captureJpeg } from './jpeg.ts';
import { personalPasswordPreload } from './password-preload.ts';
import { TabStreams } from './tab-streams.ts';
import { OwnedTabLifecycle } from './owned-tab-lifecycle.ts';
import { OwnedPageZoom } from './owned-page-zoom.ts';
import { browsingPrefs } from './browsing.ts';

const DESKTOP = { w: 1280, h: 800 };
/** Your own browsing's last closed tabs, newest first, to open again (kept while the server runs, across the browser's restarts). */
export const MAX_CLOSED_TABS = 25;
const closedTabs: ClosedTab[] = [];
/** The closed tabs as the view shows them. */
export const closedTabList = (): ClosedTab[] => [...closedTabs];
/** Takes one closed tab off the list to open it again (the newest by default); undefined when there is none at that place. */
export function takeClosedTab(index = 0): ClosedTab | undefined {
  return Number.isInteger(index) && index >= 0 && index < closedTabs.length ? closedTabs.splice(index, 1)[0] : undefined;
}

/** How long the live pointer takes to glide while someone watches. */
export const GLIDE_MS = 90;
/** The session's browser a tab belongs to. */
const ownerOf = (t: Tab) => t.owner as SessionBrowser;
/** A browser nobody used or watched for this long closes. */
const IDLE_MS = 15 * 60_000;
/** ...unless it waits for the user, then this long. */
const ASK_IDLE_MS = 2 * 3600_000;
/** A browser whose agent ended its turn and has not used it since: the agent is done with it, and it closes this long after. */
const AFTER_TURN_MS = 5 * 60_000;
const STAGING = path.join(BROWSER_DIR, 'downloads');
const PIDS = path.join(BROWSER_DIR, 'pids.json');

export function newEphemeralProfile(): string {
  const root = path.join(BROWSER_DIR, 'run');
  fs.mkdirSync(root, {recursive: true, mode: 0o700});
  return fs.mkdtempSync(path.join(root, `fresh-${process.pid}-`));
}

let deps: Deps | null = null;
export const setBrowserDeps = (d: Deps) => (deps = d);
const d = () => {
  if (!deps) throw new Error('The app is still starting');
  return deps;
};

// ---- Chromium processes ------------------------------------------------------------------------------

/** What a browser's process is to the rest: a Chromium the server started, or the desktop app's own (desktopEngine.ts). */
interface Proc {
  pid?: number;
  kill(signal?: NodeJS.Signals | number): boolean;
  on(event: 'exit', fn: (...args: unknown[]) => void): unknown;
}

/** The extensions a profile's browser loads: all you turned on in your own browsing; in a profile, those you let agents use. */
function extensionsOf(profile: string): { id: string; path: string }[] {
  if (!profile) return [];
  try {
    return extensionsFor(d().db, profile === BROWSING_PROFILE ? 'browsing' : 'agents');
  } catch {
    return [];
  }
}

export class Chromium {
  private resourceTargets?: OwnedResourceTargets;
  private filterHelpers?: OwnedFilterHelpers;
  private filterEffectEngine?: OwnedAdblockEngine;
  private filterLifecycle?: OwnedFilterLifecycle;
  private filterNetwork?: OwnedAdblockNetwork;
  private retiringFilterTabs = new WeakSet<Tab>();
  private filterStats?: OwnedFilterStats;
  private filterStopped: Promise<void> = Promise.resolve();
  private filterStopping = false;
  private filterStarting = false;
  private filterControls?:OwnedFilterControls;
  private filterEffectTabs = new Map<Tab, OwnedFilterEffects>();
  private filterEffectPolicy?: {source: OwnedAdblockEngine; engine: object | null; signature: string};
  private filterEffectRefresh: Promise<void> = Promise.resolve();
  private filterClosing = false;
  private normalFilterPartition = createFilterPartition();
  private filterPartitions = new Map<string, FilterPartition>();
  private filterTabContexts = new WeakMap<Tab, string | undefined>();
  private filterPartition(context?: string): FilterPartition {
    if (context === undefined) return this.normalFilterPartition;
    let value = this.filterPartitions.get(context);
    if (!value) {value = createFilterPartition();this.filterPartitions.set(context, value);}
    return value;
  }
  private requests = new OwnedRequestDispatcher({
    resourceOwns: session => this.resourceTargets?.ownsSession(session) ?? false,
    approval: (pause, session) => this.requestApproval(pause, session),
    send: (method, params, session) => this.cdp.send(method, params, session),
    fatal: () => this.gone(),
  });
  private profileRemoved: Promise<void> = Promise.resolve();
  private closing?:Promise<void>;
  private gracefulClose=false;
  private extensionRuntime?:OwnedExtensionRuntime;
  private extensionScope?:'browsing'|'agents';
  private extensionActions?:OwnedExtensionActions;
  private extensionBadges?:OwnedExtensionBadges;
  private ownsExtensionTab(tab:ExtensionActionTab):boolean{
    const actual=this.tabs.get(tab.targetId);if(actual!==tab)return false;
    const owner=ownerOf(actual);return this.ownedZoom&&!this.closed&&!owner.closed&&owner.key===BROWSING_KEY&&owner.driver==='user'&&owner.active===actual&&owner.chromium===this;
  }
  async ownedExtensionBadge(id:string){
    const b=browserOf(BROWSING_KEY),tab=b?.active,runtimeId=this.extensionRuntime?.runtimeId(id);
    if(!this.extensionBadges||!b||!tab||!runtimeId)throw new HttpError(409,'Review this extension before reading its status');
    await b.settleSelection();
    return {extension:id,...await this.extensionBadges.read(runtimeId,tab)};
  }

  async ownedExtensionAction(id:string):Promise<void>{
    const b=browserOf(BROWSING_KEY),tab=b?.active,runtimeId=this.extensionRuntime?.runtimeId(id);
    if(!this.extensionActions||!tab||!runtimeId)throw new HttpError(409,'Review this extension before using it');
    await this.extensionActions.trigger(runtimeId,tab);
  }
  async syncOwnedExtensions():Promise<boolean>{
    if(!this.extensionRuntime||this.closed)return false;
    if(this.extensionScope==='browsing'&&[...browsers.values()].some(b=>b.chromium===this&&!b.closed&&(b.key!==BROWSING_KEY||b.driver!=='user')&&b.tabs.length))return false;
    await this.extensionRuntime.sync();return true;
  }
  async revokeOwnedExtension(id:string){await this.extensionRuntime?.revoke(id);}
  ownedExtensionId(id:string){return this.extensionRuntime?.runtimeId(id);}
  async requestResource(url: string, authorize: (url: string) => void | Promise<void>, options: ResourceOptions = {}): Promise<Response> {
    const check = () => {if (!this.resourceTargets || !this.ownedZoom || this.closed) throw new HttpError(409, 'Downloads need the owned browser');};
    check();
    return resourceRequester(() => this.resourceTargets!.open(), async destination => {check(); await authorize(destination); check();})(url, options);
  }
  /** Internal filter capability, selected from this host's live tab rather than a client-supplied context. */
  async filterDocuments(tab: Tab): Promise<OwnedFilterDocuments> {
    const owner = tab && ownerOf(tab), context = this.filterTabContexts.get(tab);
    if (!owner || !this.filterTabContexts.has(tab)) throw new HttpError(409, 'The browser filter helper is unavailable');
    const generation = owner.takeovers;
    const current = () => this.ownedZoom && !this.closed && !tab.closed && this.tabs.get(tab.liveId) === tab && this.filterTabContexts.get(tab) === context && ownerOf(tab) === owner && !owner.closed && owner.chromium === this && owner.takeovers === generation;
    if (!this.filterHelpers || !current()) throw new HttpError(409, 'The browser filter helper is unavailable');
    if (tab.incognito && (!context || owner.privateCtx !== context || this.contexts.get(context) !== owner)) throw new HttpError(409, 'The private browser filter context changed');
    const documents = await this.filterHelpers.open(context);
    if (!current() || (tab.incognito && owner.privateCtx !== context)) throw new HttpError(409, 'The browser filter context changed');
    return documents;
  }
  /** Starts the owned personal browser filter lifecycle with backend-owned storage and preferences. */
  async startOwnedFilters(options: OwnedAdblockOptions): Promise<boolean> {
    if (!this.ownedZoom || !this.filterHelpers || !deps || this.closed || this.filterClosing || this.filterStarting || this.filterLifecycle) throw new HttpError(409, 'The owned browser filter lifecycle is unavailable');
    this.filterStarting=true;
    try{
      const db=deps.db;this.filterControls=ownedFilterControls(db,()=>browsingPrefs(db));
      const pending=this.filterControls.attach(this,options);
      this.filterLifecycle = new OwnedFilterLifecycle(options, () => browsingPrefs(db), source => this.closed || this.filterClosing ? Promise.resolve() : this.configureOwnedEffects(source));
      this.filterNetwork = new OwnedAdblockNetwork(this.filterLifecycle.source);
      this.filterStats = new OwnedFilterStats({file:path.join(options.dir,'stats.json'),log:options.log,now:options.now});
      this.requests.setFilter(this.filterNetwork);
      if(pending)await pending.catch(()=>false);
      if(this.closed||this.filterClosing)throw new HttpError(409,'The owned browser closed before filter startup');
      return await this.filterLifecycle.refresh();
    }finally{this.filterStarting=false;}
  }
  async updateOwnedFilterLists(){const ready=await this.refreshOwnedFilters(true);return ready&&this.filterLifecycle?.source.confirmedUpdate()===true;}
  resetOwnedFilterStats(){if(this.closed||!this.filterStats)return false;this.filterStats.reset();return true;}
  ownedFilterStatus() {return this.filterLifecycle?.source.status();}
  ownedFilterSummary() {return this.filterStats?.summary(this.ownedFilterStatus());}
  ownedFilterPage(tab: Tab) {if(this.closed||this.tabs.get(tab.liveId)!==tab)throw new HttpError(409,'The browser tab changed');return this.filterStats?.page(tab);}
  async refreshOwnedFilters(force = false): Promise<boolean> {
    if (this.closed || this.filterClosing) return false;
    if (this.filterLifecycle) return this.filterLifecycle.refresh(force);
    await this.refreshOwnedEffects();return false;
  }
  /** Internal engine injection; normal settings/list lifecycle owns the engine, never a page or route. */
  async configureOwnedEffects(source: OwnedAdblockEngine): Promise<void> {
    if (!this.ownedZoom || !this.filterHelpers || this.closed || this.filterClosing || !(source instanceof OwnedAdblockEngine) || this.filterLifecycle && this.filterLifecycle.source !== source) throw new HttpError(409, 'The owned browser is unavailable');
    this.filterEffectEngine = source;
    await this.refreshOwnedEffects();
  }
  /** Revoke changed policy immediately, then settle cleanup and restore eligible awake documents. */
  refreshOwnedEffects(): Promise<void> {
    const source = this.filterEffectEngine;
    if (!source || !deps || this.closed || this.filterClosing) return Promise.resolve();
    const prefs = browsingPrefs(deps.db), engine = source.engine;
    this.filterNetwork?.configure(prefs.allowAds);
    const signature = JSON.stringify([prefs.adblock, prefs.cookieBanners, prefs.adLists, prefs.allowAds]);
    const old = this.filterEffectPolicy;
    if (old?.source === source && old.engine === engine && old.signature === signature) return this.filterEffectRefresh;
    this.filterEffectPolicy = {source, engine, signature};
    for (const effects of this.filterEffectTabs.values()) effects.invalidate();
    const refreshing = Promise.all([...this.filterEffectTabs].map(async ([tab, effects]) => {
      await effects.enable();if (!tab.asleep) await effects.restore();
    })).then(() => {}, error => {this.gone();throw error;});
    this.filterEffectRefresh = refreshing;return refreshing;
  }
  async settleOwnedEffects(tab: Tab): Promise<void> {await this.filterEffectTabs.get(tab)?.settle();}
  private effectPlan(tab: Tab, frame: string): FilterEffectPlan | undefined {
    const source = this.filterEffectEngine, registry = tab.filterFrames;
    if (!source || !registry || !deps || this.closed || this.filterClosing || tab.closed || this.tabs.get(tab.liveId) !== tab) return;
    const page = registry.page(frame, 'Script'), info = registry.cosmeticFrame(frame), prefs = browsingPrefs(deps.db);
    if (!page.allowed || !info || !prefs.adblock) return;
    const host = new URL(page.url).hostname.toLowerCase().replace(/\.$/, '');if (prefs.allowAds.some(site => host === site || host.endsWith('.' + site))) return;
    const engine = source.engine;if (!engine) return;
    const request = Request.fromRawDetails({url: info.url, type: 'main_frame'});
    const ancestors = info.ancestors.map(url => {const parent = Request.fromRawDetails({url, type: 'main_frame'});return {hostname: parent.hostname, domain: parent.domain};});
    const result = source.cosmetics({url: info.url, hostname: request.hostname, domain: request.domain, ancestors, getBaseRules: true, getInjectionRules: true, getRulesFromHostname: true, getRulesFromDOM: false});
    if (!result?.active) return;
    const signature = (value: typeof prefs) => JSON.stringify([value.adblock, value.cookieBanners, value.adLists, value.allowAds]), captured = signature(prefs);
    const current=()=>!this.closed&&this.filterEffectEngine===source&&source.engine===engine&&!!deps&&signature(browsingPrefs(deps.db))===captured;
    return {scripts:result.scripts,styles:result.styles,current,runtime:{extended:result.extended,observe:!!engine.config.enableMutationObserver,features:values=>{
      if(!current())return null;
      return source.cosmetics({url:info.url,hostname:request.hostname,domain:request.domain,ancestors,...values,getBaseRules:false,getInjectionRules:false,getRulesFromHostname:false,getRulesFromDOM:true});
    }}};
  }
  readonly pageZoom=new OwnedPageZoom();
  get ownedZoom() {return !this.native&&this.profile===BROWSING_PROFILE&&process.env.HYDOR_DESKTOP_FLAVOR==='tauri'&&process.env.HYDOR_OWNED_BROWSER==='streamed'&&process.connected===true;}
  readonly cdp: Cdp;
  ua = '';
  closed = false;
  /** Pages by target id, frames (any process) by frame id, and attached sessions, to their tab. */
  tabs = new Map<string, Tab>();
  frames = new Map<string, Tab>();
  sessions = new Map<string, Tab>();
  /** A fresh profile's contexts belong to one session each. */
  contexts = new Map<string, SessionBrowser>();
  private creating: SessionBrowser | null = null;
  /** Tabs being put to sleep (their page's target goes, the tab stays), and the tabs asleep, by their id. */
  private sleeping = new Set<Tab>();
  private asleepTabs = new Map<string, Tab>();
  private ownedTabs = new OwnedTabLifecycle(t => !this.closed && this.tabs.get(t.liveId) === t && ownerOf(t).key === BROWSING_KEY && !ownerOf(t).closed);
  private get ownedPersonal() { return !this.native && this.profile === BROWSING_PROFILE && process.env.HYDOR_DESKTOP_FLAVOR === 'tauri'; }
  private lock: Promise<unknown> = Promise.resolve();
  private compositor: { ctx: string; s: CdpSession } | null = null;
  private compositorCtx: string | null = null;
  /** `priv`: it began in a private tab (it is saved, and never put in the list of downloads). */
  private downloads = new Map<string, { owner: SessionBrowser; name: string; url: string; priv: boolean; tab: Tab }>();

  private constructor(
    readonly profile: string,
    readonly chrome: ChromeInfo,
    readonly dir: string,
    readonly proc: Proc,
    cdp: Cdp,
    private proxy: BrowserProxy,
    /** The desktop app's connection to its own browser (desktopEngine.ts), when this is that one. */
    readonly conn: string | null = null,
    private readonly stopped: Promise<void> = Promise.resolve(),
    readonly headless: boolean = false,
  ) {
    this.cdp = cdp;
    if (this.ownedZoom) this.resourceTargets = new OwnedResourceTargets(cdp, error => this.gone(error));
    cdp.onClose(() => this.gone());
    proc.on('exit', () => this.gone());
  }

  static async start(profile: string, chrome: ChromeInfo, headless: boolean, filterOptions?: OwnedAdblockOptions): Promise<Chromium> {
    // The desktop app's own browser keeps its profiles itself (in its own folder): no folder here.
    const own = chrome.path === DESKTOP_CHROME;
    const personal = profile === BROWSING_PROFILE && process.env.HYDOR_DESKTOP_FLAVOR === 'tauri';
    if (!filterOptions && personal && !own && !chrome.shell && deps && process.connected === true && process.env.HYDOR_OWNED_BROWSER === 'streamed') filterOptions = {dir: path.join(config.dataDir, 'browser/adblock')};
    if (filterOptions && (!personal || own || chrome.shell || !deps || process.connected !== true || process.env.HYDOR_OWNED_BROWSER !== 'streamed')) throw new HttpError(409, 'Filter startup requires the owned browsing host');
    const managedTask = !!profile&&profile!==BROWSING_PROFILE&&!!deps&&process.env.HYDOR_DESKTOP_FLAVOR==='tauri'&&(process.env.HYDOR_OWNED_BROWSER==='streamed'||nativeVaultHost)&&process.connected===true;
    const reviewedTask = managedTask&&!chrome.shell;
    if(managedTask&&own)throw new Error('Tauri task profiles require an owned Chromium executable');
    if(managedTask&&chrome.shell&&(await ownedExtensionReviews(deps!.db).eligible('agents')).length)throw new Error('Reviewed task extensions require a full Chromium browser');
    if (personal && own) throw new Error('Tauri personal browsing requires an owned Chromium executable');
    const dir = own ? '' : personal ? ownedBrowserProfile('personal') : profile ? profileDir(profile) : newEphemeralProfile();
    // Everything outside a session's own context goes through the process's proxy: a named profile's
    // sessions (they share its context), and the pages the app opens for itself.
    let self: Chromium | null = null;
    const proxy = await BrowserProxy.start({
      appPort: config.port,
      policy: () => (self ? self.sharedPolicy() : globalPolicy()),
      refused: (target, why) => self?.sharedRefused(target, why),
    });
    if (own) {
      let launched: Awaited<ReturnType<typeof launchDesktop>>;
      try {
        // Your own browsing connects directly (no proxy: it slowed every page); agents' tabs in it keep their guard (guardTab).
        launched = await launchDesktop({ profile, proxy: profile === BROWSING_PROFILE ? 0 : proxy.port, extensions: extensionsOf(profile) });
      } catch (e) {
        proxy.close();
        throw e;
      }
      const c = (self = new Chromium(profile, chrome, dir, launched.proc, launched.cdp, proxy, launched.conn));
      try {
        await c.init();
      } catch (e) {
        c.gone();
        throw e;
      }
      return c;
    }
    let launched: Awaited<ReturnType<typeof launchChrome>>;
    try {
      const extensions = extensionsOf(profile).map((x) => x.path);
      launched = personal
        ? await launchOwnedBrowser(chrome, { profile: 'personal', headless, proxy: proxy.port, extensions,extensionDebugging:!!deps&&process.connected===true })
        : reviewedTask ? await launchChrome(chrome,{purpose:'reviewed-task',userDataDir:dir,headless,proxy:proxy.port,pipe:true,extensionDebugging:true})
        : await launchChrome(chrome, { userDataDir: dir, headless, proxy: proxy.port, extensions });
    } catch (e) {
      proxy.close();
      throw e;
    }
    const { proc, wsUrl } = launched;
    const stopped = proc.exitCode !== null || proc.signalCode !== null ? Promise.resolve() : new Promise<void>((resolve) => proc.once('exit', () => resolve()));
    rememberPid(proc.pid, true);
    let cdp: Cdp;
    try {
      cdp = launched.cdp ?? await Cdp.connect(wsUrl);
    } catch (e) {
      proc.kill('SIGKILL');
      await stopped;
      rememberPid(proc.pid, false);
      proxy.close();
      throw e;
    }
    const c = (self = new Chromium(profile, chrome, dir, proc, cdp, proxy, null, stopped, headless));
    try {
      await c.init();
      if (filterOptions && !c.ownedZoom) throw new Error('Filter startup requires the owned browsing host');
      if((personal||reviewedTask)&&deps&&process.connected===true){
        c.extensionScope=reviewedTask?'agents':'browsing';
        const filterResource=c.ownedZoom?bundledFilterHelper():undefined;
        c.extensionRuntime=new OwnedExtensionRuntime(c.cdp,ownedExtensionReviews(deps.db),()=>c.close(true),c.extensionScope,filterResource);
        if(personal){
          c.extensionActions=new OwnedExtensionActions(c.cdp,tab=>c.ownsExtensionTab(tab),id=>c.extensionRuntime?.approved(id)===true);
          c.extensionBadges=new OwnedExtensionBadges(c.cdp,()=>{if(!c.resourceTargets)throw new HttpError(409,'The owned browser is unavailable');return c.resourceTargets.open();},tab=>c.ownsExtensionTab(tab),id=>c.extensionRuntime?.approved(id)===true);
        }
        await c.syncOwnedExtensions();
        if(filterResource){
          c.filterHelpers=new OwnedFilterHelpers(c.resourceTargets!,filterResource,{
            current:()=>!c.closed,partition:id=>c.filterPartition(id),workers:c.cdp,
            disposeContext:async id=>{c.contexts.delete(id);c.filterPartitions.delete(id);await c.cdp.send('Target.disposeBrowserContext',{browserContextId:id},undefined,5000);},
            fatal:error=>c.gone(error),
          });
          await c.filterHelpers.open();
          if (filterOptions) void c.startOwnedFilters(filterOptions).catch(error => {c.recordIsolatedStop(error);void c.close(true).catch(() => {});});
        }
      }
    } catch (e) {
      c.gone();
      proc.kill('SIGKILL');
      await stopped;
      throw e;
    }
    return c;
  }

  /** Runs on the desktop app's own browser (its pages can show in the app's window). */
  get native(): boolean {
    return this.conn !== null;
  }

  /** The sessions in the process's shared context: a named profile's. */
  private shared(): SessionBrowser[] {
    return [...browsers.values()].filter((b) => b.chromium === this && !b.closed && !b.context);
  }

  /** The shared context's rules: the app's settings, and the addresses any of its sessions allowed (each page's requests are still held to its own session's). */
  sharedPolicy(): Policy {
    // Your own browsing goes where you go, this machine and its network too (never to Hydor itself: the proxy refuses
    // that whatever the rules); a tab you hand an agent is held to its session's rules page by page (handOver).
    if (this.profile === BROWSING_PROFILE) return { blockPrivate: false, allow: [], block: [], local: [] };
    const g = globalPolicy();
    return { ...g, local: [...new Set(this.shared().flatMap((b) => b.policy().local))] };
  }

  sharedRefused(target: string, why: string) {
    const [only, ...more] = this.shared();
    if (only && !more.length) only.refused(target, why);
  }

  private async init() {
    const v = await this.cdp.send('Browser.getVersion');
    this.ua = plainUserAgent(String(v.userAgent ?? ''));
    fs.mkdirSync(STAGING, { recursive: true, mode: 0o700 });
    this.cdp.on('Target.attachedToTarget', (p, sid) => void this.attached(p, sid).catch((e) => console.error(`[browser] attach: ${(e as Error).message}`)));
    this.cdp.on('Target.detachedFromTarget', (p) => this.detached(p.sessionId, p.targetId));
    this.cdp.on('Target.targetInfoChanged', (p) => {
      const t = this.tabs.get(p.targetInfo.targetId);
      if (!t) return;
      t.title = p.targetInfo.title ?? t.title;
      if (p.targetInfo.url) t.url = p.targetInfo.url;
      void t.refreshTitle();
      t.owner.changed();
    });
    this.cdp.on('Target.targetDestroyed', (p) => {
      this.resourceTargets?.destroyed(p.targetId);
      const t = this.tabs.get(p.targetId);
      if (t) this.dropTab(t);
    });
    this.cdp.on('Page.frameAttached', (p, sid) => {
      const t = sid ? this.sessions.get(sid) : undefined;
      if (t) this.frames.set(p.frameId, t);
    });
    // The guard's pauses: the whole browser's, and a single tab's (a tab of your own browsing handed to an agent).
    this.cdp.on('Fetch.requestPaused', (p, sid) => void this.paused(p, sid));
    this.cdp.on('Browser.downloadWillBegin', (p) => this.downloadBegins(p), '');
    this.cdp.on('Browser.downloadProgress', (p) => this.downloadProgress(p), '');
    await this.cdp.send('Target.setDiscoverTargets', { discover: true });
    await this.cdp.send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: true, flatten: true });
    // Every request of every page, frame and worker passes through the guard; your own browsing's do not (a tab you hand
    // an agent does, from then on: guardTab).
    if (this.profile !== BROWSING_PROFILE) await this.cdp.send('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });
    await this.cdp.send('Browser.setDownloadBehavior', { behavior: 'allowAndName', downloadPath: STAGING, eventsEnabled: true });
  }

  /** Runs one tab creation at a time, so a new page in a shared profile is known to be its creator's. */
  private serial<T>(fn: () => Promise<T>): Promise<T> {
    const p = this.lock.then(fn, fn);
    this.lock = p.catch(() => {});
    return p;
  }

  /** A browser context of its own for a session, with its own proxy (a named profile's sessions share its default one). */
  async context(owner: SessionBrowser): Promise<string | undefined> {
    if (this.profile) return undefined;
    owner.proxy = await BrowserProxy.start({ appPort: config.port, policy: () => owner.policy(), refused: (target, why) => owner.refused(target, why) });
    const { browserContextId } = await this.cdp.send('Target.createBrowserContext', { disposeOnDetach: false, ...contextProxy(owner.proxy.port) });
    this.contexts.set(browserContextId, owner);
    await this.cdp.send('Browser.setDownloadBehavior', { behavior: 'allowAndName', downloadPath: STAGING, eventsEnabled: true, browserContextId });
    return browserContextId;
  }

  /**
   * The private browser context of your own browsing, made when the first private tab opens: the desktop app keeps it in
   * memory (`hydorPrivate`), apart from your sign-ins, and forgets everything in it when it is disposed. Its tabs are your
   * browsing's own (the context is registered with it).
   */
  privateContext(owner: SessionBrowser): Promise<string> {
    return this.serial(async () => {
      if (this.closed || owner.closed) throw new Error('The private browser has closed');
      if (owner.privateCtx) return owner.privateCtx;
      let browserContextId: string;
      try {
        const result = await this.cdp.send('Target.createBrowserContext', {disposeOnDetach: false, ...(this.native ? {hydorPrivate: true} : {})});
        browserContextId = result.browserContextId;
        if (typeof browserContextId !== 'string' || !browserContextId || this.contexts.has(browserContextId)) throw new Error('Invalid private browser context identity');
      } catch (error) {if (this.filterHelpers) await this.close(true);throw error;}
      this.contexts.set(browserContextId, owner);owner.privateCtx = browserContextId;
      try {
        if (this.closed || owner.closed) throw new Error('The private browser has closed');
        await this.cdp.send('Browser.setDownloadBehavior', {behavior: 'allowAndName', downloadPath: STAGING, eventsEnabled: true, browserContextId});
        if (this.closed || owner.closed) throw new Error('The private browser has closed');
        this.filterHelpers?.registerContext(browserContextId, () => !this.closed && this.contexts.get(browserContextId) === owner);
        return browserContextId;
      } catch (error) {
        if (owner.privateCtx === browserContextId) owner.privateCtx = undefined;
        await this.disposeContext(browserContextId);throw error;
      }
    });
  }

  async disposeContext(ctx: string) {
    if(this.filterNetwork)await this.retireFilterTabs([...this.tabs.values()].filter(tab=>this.filterTabContexts.get(tab)===ctx));
    const helpers = this.filterHelpers;
    try {
      if (helpers?.hasContext(ctx)) await helpers.disposeContext(ctx);
      else {this.contexts.delete(ctx);this.filterPartitions.delete(ctx);if (!this.closed) await this.cdp.send('Target.disposeBrowserContext', {browserContextId: ctx}, undefined, 5000);}
    } catch {
      // Unconfirmed owned-private disposal is contained by terminating its browser before returning.
      if (helpers) await this.close(true);
    }
  }

  newTab(owner: SessionBrowser, ctx: string | undefined): Promise<Tab> {
    return this.serial(async () => {
      this.creating = owner;
      try {
        // No window size here: a tab in an existing window cannot have one (each tab's page size is set on it). In the
        // desktop app's browser for your own browsing, an agent's tab is told apart (hydorAgent): it is drawn off screen,
        // so it works whether or not the window shows it; your own tabs are pages the window shows.
        const agentTab = this.native && this.profile === BROWSING_PROFILE && owner.key !== BROWSING_KEY;
        const { targetId } = await this.cdp.send('Target.createTarget', { url: 'about:blank', ...(ctx ? { browserContextId: ctx } : {}), ...(agentTab ? { hydorAgent: true } : {}) });
        for (let i = 0; i < 100 && !this.tabs.has(targetId); i++) await sleep(50);
        const t = this.tabs.get(targetId);
        if (!t) throw new Error('The new tab did not open');
        if (t.hasPasswordForms || t.hasFilterFrames || t.guarded) await t.ready;
        return t;
      } finally {
        this.creating = null;
      }
    });
  }

  private async attached(p: any, parent?: string) {
    if (parent) {
      // A frame in another process inside one of our tabs: its requests and downloads are that tab's.
      const t = this.sessions.get(parent);
      if (t) {
        this.sessions.set(p.sessionId, t);
        this.frames.set(p.targetInfo.targetId, t);
      }
      return;
    }
    const info = p.targetInfo;
    const s = new CdpSession(this.cdp, p.sessionId);
    if (this.resourceTargets && (await this.resourceTargets.attached(info.targetId, s) || this.closed)) return;
    if (info.type !== 'page') {
      await s.send('Runtime.runIfWaitingForDebugger').catch(() => {});
      return;
    }
    if (this.compositorCtx && info.browserContextId === this.compositorCtx) {
      this.compositor = { ctx: this.compositorCtx, s };
      await s.send('Runtime.runIfWaitingForDebugger').catch(() => {});
      return;
    }
    // A tab waking up from sleep is the tab it was: set up again, and not a new one (the app and the server know it by the id it had).
    const sleeper = typeof info.hydorSlot === 'string' ? this.asleepTabs.get(info.hydorSlot) : undefined;
    if (sleeper) {
      this.asleepTabs.delete(sleeper.targetId);
      this.tabs.set(info.targetId, sleeper);
      this.frames.set(info.targetId, sleeper);
      this.sessions.set(p.sessionId, sleeper);
      const owner = ownerOf(sleeper);
      const init = sleeper.wake(s, info.targetId, owner.viewportFor(), this.native && owner.key === BROWSING_KEY).catch(error => {
        if (sleeper.hasPasswordForms || sleeper.hasFilterFrames || sleeper.guarded) throw error;
        console.error(`[browser] tab wake: ${(error as Error).message}`);
      });
      sleeper.ready = init;
      try {
        if (sleeper.hasPasswordForms || sleeper.hasFilterFrames || sleeper.guarded) await init;
        await s.send('Runtime.runIfWaitingForDebugger');
        await init;
      } catch (error) {
        await this.cdp.send('Target.closeTarget', { targetId: info.targetId }).catch(() => {});
        this.dropTab(sleeper);
        throw error;
      }
      owner.changed();
      return;
    }
    const opener = info.openerId ? this.tabs.get(info.openerId) : undefined;
    const contextOwner = this.contexts.get(info.browserContextId);
    if (this.filterHelpers?.hasContext(info.browserContextId) && (!contextOwner || contextOwner.closed || contextOwner.privateCtx !== info.browserContextId)) {
      const result = await this.cdp.send('Target.closeTarget', {targetId: info.targetId}, undefined, 5000).catch(() => null);
      if (!result || result.success === false) await this.disposeContext(info.browserContextId);return;
    }
    // A tab nobody asked for in your own browsing (an extension opened it) is yours.
    const owner = this.contexts.get(info.browserContextId) ?? (opener ? ownerOf(opener) : undefined) ?? this.creating ?? (this.profile === BROWSING_PROFILE ? browserOf(BROWSING_KEY) : undefined);
    if (!owner || owner.closed) {
      await s.send('Runtime.runIfWaitingForDebugger').catch(() => {});
      return;
    }
    const tab = new Tab(owner, info.targetId, s, this.ua);
    this.tabs.set(info.targetId, tab);
    this.frames.set(info.targetId, tab);
    this.sessions.set(p.sessionId, tab);
    owner.pendingTabs++;
    const priv = !!owner.privateCtx && info.browserContextId === owner.privateCtx;
    if (priv) {tab.incognito = true;owner.privateOpening++;}
    const filterContext = priv ? info.browserContextId as string : undefined;this.filterTabContexts.set(tab, filterContext);
    const filterPartition = this.filterPartition(filterContext);
    const setup = (async () => {
      try {
        let effects: OwnedFilterEffects | undefined;
        if (this.filterHelpers) {
          effects = new OwnedFilterEffects({frames: () => tab.filterFrames, enabled: () => !!this.filterEffectEngine && !this.closed,
            plan: frame => this.effectPlan(tab, frame), documents: () => this.filterDocuments(tab), fatal: error => this.gone(error)});
          this.filterEffectTabs.set(tab, effects);
        }
        if (this.ownedPersonal && !this.chrome.shell) tab.configureFilterFrames(() => {
          const actual = ownerOf(tab);
          return !this.closed && !tab.closed && this.tabs.get(tab.liveId) === tab && !actual.closed && actual.chromium === this && (!priv || (actual.privateCtx === filterContext && this.contexts.get(filterContext!) === actual))
            ? {partition: filterPartition, owner: actual, generation: actual.takeovers, driver: actual.driver, private: tab.incognito} : undefined;
        }, () => this.gone(), effects ? async (session, main) => {
          const old = this.sessions.get(session.id);if(old && old!==tab)throw new Error('The browser frame session changed');this.sessions.set(session.id,tab);
          const offEffects=await effects!.prepare(session,main);let offNetwork:(()=>void)|undefined;
          try {offNetwork=await this.filterNetwork?.attach(session,(frame,type,url)=>tab.filterFrames!.page(frame,type,url),block=>this.filterStats?.record(tab,block));}
          catch(error){offEffects?.();if(this.sessions.get(session.id)===tab)this.sessions.delete(session.id);throw error;}
          return ()=>{offNetwork?.();offEffects?.();if(this.sessions.get(session.id)===tab)this.sessions.delete(session.id);};
        } : undefined, effects ? {settle: () => effects!.settle(), restore: () => effects!.restore()} : undefined);
        if (!this.native && this.profile === BROWSING_PROFILE && process.env.HYDOR_DESKTOP_FLAVOR === 'tauri' && owner.key === BROWSING_KEY && !priv) {
          try {tab.configurePasswords(personalPasswordPreload(), () => !owner.closed && owner.driver === 'user' && tab.owner === owner);}
          catch {throw new Error('The personal browser password resource is unavailable');}
        }
        const free = this.native && owner.key === BROWSING_KEY;
        if (this.profile === BROWSING_PROFILE && owner.key !== BROWSING_KEY) await this.guardTab(tab);
        const init = tab.init(owner.viewportFor(), free).catch(error => {
          if (tab.hasPasswordForms || tab.hasFilterFrames || tab.guarded) throw error;
          console.error(`[browser] tab setup: ${(error as Error).message}`);
        });
        if (tab.hasPasswordForms || tab.hasFilterFrames || tab.guarded) await init;
        await s.send('Runtime.runIfWaitingForDebugger');
        await init;
      } catch (error) {
        await this.closeTab(tab).catch(() => {});throw error;
      } finally {
        owner.pendingTabs--;if (priv) owner.privateOpening--;
      }
      if (!tab.closed) {if (owner.closed) await this.closeTab(tab);else owner.adopt(tab, opener);}
    })();
    tab.ready = setup;
    await setup;
  }

  private detached(sessionId: string, targetId?: string) {
    this.resourceTargets?.detached(sessionId, targetId);
    const t = this.sessions.get(sessionId);
    t?.filterFrames?.detach(sessionId);
    this.cdp.dropSession(sessionId);
    this.sessions.delete(sessionId);
    if (t && targetId === t.liveId) this.dropTab(t);
  }

  private dropTab(t: Tab) {
    this.filterEffectTabs.get(t)?.shutdown();this.filterEffectTabs.delete(t);
    this.filterStats?.forget(t);
    this.ownedTabs.forget(t);
    if (this.tabs.get(t.liveId) !== t) return;
    this.tabs.delete(t.liveId);
    this.filterTabContexts.delete(t);
    this.pageZoom.forget(t);
    if(t.incognito&&![...this.tabs.values()].some(tab=>tab.incognito))this.pageZoom.clearPrivate();
    for (const [f, x] of this.frames) if (x === t) this.frames.delete(f);
    for (const [s, x] of this.sessions) if (x === t) this.sessions.delete(s);
    // A tab being put to sleep goes out of the browser but stays one of yours (its history is kept by the desktop app).
    if (this.sleeping.has(t)) {
      this.sleeping.delete(t);
      this.asleepTabs.set(t.targetId, t);
      t.fallAsleep();
      return;
    }
    t.close();
    // A failed new tab never joined the sidebar: it must not start last-tab replacement.
    const owner = ownerOf(t);
    if (owner.tabs.includes(t)) owner.tabGone(t);
  }

  private async retireFilterTabs(tabs: Tab[]) {
    if(!this.filterNetwork)return;
    const selected=new Set(tabs);for(const tab of selected){this.retiringFilterTabs.add(tab);tab.suspendFilterFrames();}
    try {await Promise.all([this.filterNetwork.retire([...this.sessions].filter(([,tab])=>selected.has(tab)).map(([id])=>id)),...tabs.map(tab=>this.filterEffectTabs.get(tab)?.settle())]);}
    catch(error){await this.close(true);throw error;}
  }

  async closeTab(t: Tab) {
    if(this.filterNetwork)await this.retireFilterTabs([t]);
    if (t.asleep && !this.ownedPersonal) {
      // No page to close: the desktop app forgets the history it kept.
      this.asleepTabs.delete(t.targetId);
      await this.cdp.send('Hydor.forgetSleeper', { slot: t.targetId }).catch(() => {});
      t.close();
      ownerOf(t).tabGone(t);
      return;
    }
    await this.cdp.send('Target.closeTarget', { targetId: t.liveId }).catch(() => {});
    this.dropTab(t);
  }

  /**
   * Puts a tab of your own browsing to sleep: the desktop app closes its page and keeps its history in memory. `saved` is what a
   * tab that was never loaded has instead (an address, a title and an icon from the saved tabs).
   */
  async sleepTab(t: Tab, saved?: { entries: { url: string; title: string }[]; index?: number }) {
    if (this.ownedPersonal) return this.ownedTabs.sleep(t, saved);
    if (t.asleep || t.closed || this.tabs.get(t.liveId) !== t) return;
    this.sleeping.add(t);
    try {
      await this.cdp.send('Hydor.sleepTarget', { targetId: t.liveId, ...(saved ? { entries: saved.entries, index: saved.index } : {}) });
    } catch (e) {
      this.sleeping.delete(t);
      throw e;
    }
    // The desktop app's news of the closed page comes before its answer; if it did not, the tab is put to sleep here.
    if (this.sleeping.has(t)) this.dropTab(t);
  }

  /** Opens a sleeping tab's page again (the same tab, its history back). Several asks wait for the one wake. */
  wakeTab(owner: SessionBrowser, t: Tab): Promise<void> {
    if (this.ownedPersonal) return this.ownedTabs.wake(t);
    if (!t.asleep) return t.waking ?? Promise.resolve();
    if (t.waking) return t.waking;
    const p = this.serial(async () => {
      this.creating = owner;
      try {
        await this.cdp.send('Target.createTarget', { url: 'about:blank', hydorWake: t.targetId });
        for (let i = 0; i < 150 && t.asleep && !t.closed; i++) await sleep(50);
        if (t.closed) throw new Error('The tab closed while opening');
        if (t.asleep) throw new Error('The tab did not wake up');
      } finally {
        this.creating = null;
      }
    });
    t.waking = p.finally(() => {
      t.waking = null;
    });
    t.waking.catch(() => {});
    return t.waking;
  }

  /** The guard: each request goes on, or fails before it leaves (answered where it was paused: the browser, or a tab). */
  private paused(p: FilterPause, sid?: string) {return this.requests.dispatch(p, sid);}

  private requestApproval(p: FilterPause, sid?: string) {
    const lookup = () => (p.frameId ? this.frames.get(p.frameId) : undefined) ?? (sid ? this.sessions.get(sid) : undefined);
    const tab = lookup(), owner = tab ? ownerOf(tab) : undefined;
    const read = () => {
      if(!tab)return globalPolicy();const actual=ownerOf(tab);
      return this.filterNetwork?.has(sid)&&this.profile===BROWSING_PROFILE&&actual.key===BROWSING_KEY&&actual.driver==='user'&&!tab.guarded?this.sharedPolicy():actual.policy();
    };
    const raw = read(), policy = {...raw, allow: [...raw.allow], block: [...raw.block], local: [...raw.local]};
    const stamp = JSON.stringify(policy), generation = owner?.takeovers, driver = owner?.driver;
    const sameContext = (finishing = false) => {
      const retiring=!!tab&&finishing&&this.retiringFilterTabs.has(tab);
      if (this.closed || lookup() !== tab) return false;
      if (tab && (!owner || tab.closed || this.tabs.get(tab.liveId) !== tab || ownerOf(tab) !== owner || owner.closed&&!retiring || owner.chromium !== this || owner.takeovers !== generation || owner.driver !== driver)) return false;
      if (tab?.incognito) {const context=this.filterTabContexts.get(tab);if(!context||this.contexts.get(context)!==owner||!retiring&&owner!.privateCtx!==context)return false;}
      return JSON.stringify(read()) === stamp;
    };
    return {
      current: () => !(tab&&this.retiringFilterTabs.has(tab))&&sameContext(),
      finishing: () => sameContext(true),
      check: () => refusal(p.request.url, p.resourceType, policy, config.port),
      blocked: (why: string) => {if (tab) noteBlocked(tab, p.request.url, why);},
    };
  }

  /** From now on every request of this tab (of your own browsing) passes the guard, held to its owner's rules. */
  async guardTab(t: Tab) {
    if (this.profile !== BROWSING_PROFILE) return;
    t.guarded = true;
    const patterns = (id: string) => ({patterns: this.filterNetwork?.has(id) ? [{urlPattern:'*',requestStage:'Request'},{urlPattern:'*',requestStage:'Response'}] : [{urlPattern:'*',requestStage:'Request'}]});
    await t.s.send('Fetch.enable', patterns(t.s.id));
    // Frames in processes of their own (other sites' iframes) have their own sessions.
    for (const f of t.frames.values()) await f.send('Fetch.enable', patterns(f.id)).catch(() => {});
  }


  /** What the desktop app knows of each of your own tabs, for sleep.ts's rule (the tabs by their `liveId`). */
  async tabFacts(): Promise<SleepFacts[]> {
    const r = await this.cdp.send('Hydor.tabFacts', {}, undefined, 5000);
    return Array.isArray(r?.tabs) ? r.tabs : [];
  }

  /** The tab with this target id, in this browser. */
  tabOf(targetId: string): Tab | undefined {
    return this.tabs.get(targetId);
  }

  private downloadBegins(p: any) {
    const tab = this.frames.get(p.frameId);
    if (!tab) return;
    const name = safeName(String(p.suggestedFilename || 'download'));
    this.downloads.set(p.guid, { owner: ownerOf(tab), name, url: String(p.url ?? ''), priv: tab.incognito, tab });
    tab.downloading++;
    ownerOf(tab).downloadStarted(name);
  }

  private downloadProgress(p: any) {
    const dl = this.downloads.get(p.guid);
    if (!dl || p.state === 'inProgress') return;
    this.downloads.delete(p.guid);
    dl.tab.downloading = Math.max(0, dl.tab.downloading - 1);
    const from = path.join(STAGING, p.guid);
    if (p.state !== 'completed') {
      fs.rmSync(from, { force: true });
      return dl.owner.downloadEnded(dl.name, null, dl.url, dl.priv);
    }
    try {
      const dir = dl.owner.downloadDir();
      fs.mkdirSync(dir, { recursive: true });
      const to = freeName(dir, dl.name);
      try {
        fs.renameSync(from, to);
      } catch {
        fs.copyFileSync(from, to);
        fs.rmSync(from, { force: true });
      }
      dl.owner.downloadEnded(path.basename(to), to, dl.url, dl.priv);
    } catch (e) {
      console.error(`[browser] download: ${(e as Error).message}`);
      dl.owner.downloadEnded(dl.name, null, dl.url, dl.priv);
    }
  }

  /** Draws numbered boxes over a screenshot, in a page of its own (the agent's page stays untouched). */
  async label(jpeg: string, w: number, h: number, boxes: { id: number; x: number; y: number; w: number; h: number }[]): Promise<string> {
    return this.serial(async () => {
      if (!this.compositor) {
        const { browserContextId } = await this.cdp.send('Target.createBrowserContext', { disposeOnDetach: false });
        this.compositorCtx = browserContextId;
        await this.cdp.send('Target.createTarget', { url: 'about:blank', browserContextId });
        const made = async () => {
          for (let i = 0; i < 100 && !this.compositor; i++) await sleep(30);
          return this.compositor as { ctx: string; s: CdpSession } | null;
        };
        const c = await made();
        if (!c) throw new Error('Could not draw the labels');
        await c.s.send('Page.enable');
      }
      const s = (this.compositor as unknown as { s: CdpSession }).s;
      await s.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      const colors = ['#e11d48', '#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#4d7c0f'];
      const marks = boxes
        .map((b, i) => {
          const c = colors[i % colors.length];
          const ly = b.y >= 15 ? b.y - 15 : b.y;
          return `<div style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;outline:2px solid ${c};outline-offset:-1px"></div><span style="left:${Math.max(0, b.x)}px;top:${Math.max(0, ly)}px;background:${c}">${b.id}</span>`;
        })
        .join('');
      const html = `<!doctype html><html><head><style>html,body{margin:0;overflow:hidden}div,span{position:absolute;box-sizing:border-box}span{color:#fff;font:bold 11px/15px Arial,sans-serif;padding:0 3px;border-radius:3px;white-space:nowrap}</style></head><body><img id="i" src="data:image/jpeg;base64,${jpeg}" style="display:block;width:${w}px;height:${h}px">${marks}</body></html>`;
      const tree = await s.send('Page.getFrameTree');
      await s.send('Page.setDocumentContent', { frameId: tree.frameTree.frame.id, html });
      await s.send('Runtime.evaluate', { expression: 'document.getElementById("i").decode().then(() => 1)', awaitPromise: true });
      return captureJpeg(s, {}, 75);
    });
  }

  async close(force=false) {
    if(this.closed&&!force&&!this.closing){
      await this.stopped;
      await this.profileRemoved;
      await this.filterStopped;
      return;
    }
    if(force){
      this.gracefulClose=false;
      this.gone();
      try{this.proc.kill('SIGKILL');}catch{}
    }
    if(!this.closing)this.closing=(async()=>{
      if(!this.closed){
        this.filterClosing = true;
        this.stopOwnedFilters();
        try {await Promise.all([...this.filterEffectTabs.values()].map(effects => effects.settle()));} catch {this.gone();}
        if (!this.closed) {
          for (const effects of this.filterEffectTabs.values()) effects.shutdown();
          this.filterHelpers?.shutdown();
          this.gracefulClose=true;
          try{await this.cdp.send('Browser.close',{},undefined,5000);}catch{}
        }
      }
      let timer:ReturnType<typeof setTimeout>|undefined;
      try{
        if(this.native)await sleep(300);
        else await Promise.race([this.stopped,new Promise<void>(resolve=>{timer=setTimeout(resolve,5000);})]);
      }finally{if(timer)clearTimeout(timer);}
      try{this.proc.kill('SIGKILL');}catch{}
      this.gone();
      await this.stopped;
      await this.profileRemoved;
      await this.filterStopped;
    })();
    await this.closing;
  }

  private stopOwnedFilters() {
    if (!this.filterLifecycle || this.filterStopping) return;
    this.filterControls?.release(this);
    this.filterStopping = true;this.filterStopped = this.filterLifecycle.close();
    void this.filterStopped.catch(error => console.error('[browser] filter shutdown:', error instanceof Error ? error.message : 'failed'));
  }

  private recordIsolatedStop(reason?: unknown) {
    if (process.env.HYDOR_ISOLATED !== '1') return;
    try {
      const dir=fs.realpathSync(config.dataDir),stat=fs.statSync(dir);
      if (!/^\/(?:private\/)?tmp\//.test(dir) || (stat.mode&0o077)!==0 || process.getuid&&stat.uid!==process.getuid()) return;
      const error=reason instanceof Error?reason:undefined;
      fs.writeFileSync(path.join(dir,'browser-stop-diagnostic.json'),JSON.stringify({at:Date.now(),profile:this.profile,reason:error?.message.slice(0,512),reasonStack:error?.stack?.slice(0,4096),detail:['owned-filter-runtime-ack','owned-filter-style-operation'].includes((error?.cause as {kind?:string}|undefined)?.kind??'')?error?.cause:undefined,caller:new Error('Isolated browser stop').stack?.slice(0,4096)}),{flag:'wx',mode:0o600});
    } catch {}
  }
  gone(reason?: unknown) {
    if (this.closed) return;
    this.recordIsolatedStop(reason);
    this.closed = true;
    this.requests.close();
    this.filterNetwork?.clear();this.filterStats?.close();
    if (this.filterLifecycle) this.stopOwnedFilters();
    for (const effects of this.filterEffectTabs.values()) effects.shutdown();this.filterEffectTabs.clear();
    this.filterHelpers?.shutdown();
    this.filterPartitions?.clear();
    this.resourceTargets?.shutdown();
    this.cdp.close();
    if(!this.gracefulClose){
      try{this.proc.kill('SIGKILL');}catch{}
      rememberPid(this.proc.pid,false);
    }else void this.stopped.then(()=>rememberPid(this.proc.pid,false));
    this.proxy.close();
    for (const t of [...this.tabs.values()]) this.dropTab(t);
    if (processes.get(this.profile) === this) processes.delete(this.profile);
    if (!this.profile && this.dir) {
      this.profileRemoved = this.stopped.then(() => fs.promises.rm(this.dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100}))
        .catch(error => {console.error(`[browser] temporary profile cleanup: ${(error as NodeJS.ErrnoException).code ?? 'failed'}`);});
    }
    for (const b of [...browsers.values()]) if (b.chromium === this) void b.close('The browser stopped');
  }
}

/** A request or connection that was refused, for the agent's next look at the page. */
function noteBlocked(tab: Tab, url: string, why: string) {
  tab.blocked.push({ url: url.slice(0, 200), why });
  if (tab.blocked.length > 20) tab.blocked.shift();
}

/** Process ids of the browsers this server started, to end any a crash left behind. */
function rememberPid(pid: number | undefined, on: boolean) {
  if (!pid) return;
  let list: number[] = [];
  try {
    list = JSON.parse(fs.readFileSync(PIDS, 'utf8'));
  } catch {}
  list = on ? [...new Set([...list, pid])] : list.filter((x) => x !== pid);
  try {
    fs.mkdirSync(BROWSER_DIR, { recursive: true, mode: 0o700 });
    fs.writeFileSync(PIDS, JSON.stringify(list));
  } catch {}
}

/** Ends browsers an earlier run of the server left running (checked by their command line). */
export function reapStale() {
  let list: number[] = [];
  try {
    list = JSON.parse(fs.readFileSync(PIDS, 'utf8'));
  } catch {
    return;
  }
  for (const pid of list) {
    try {
      const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8');
      if (cmd.includes(BROWSER_DIR)) process.kill(pid, 'SIGKILL');
    } catch {}
  }
  // (Windows may still hold a file of a browser that has not quite ended: it goes next time.)
  try {
    fs.rmSync(PIDS, { force: true });
    fs.rmSync(path.join(BROWSER_DIR, 'run'), { recursive: true, force: true });
  } catch {}
}

const safeName = (n: string) => n.replace(/[/\\\0:*?"<>|]/g, '_').replace(/^\.+/, '_').slice(0, 150) || 'download';

function freeName(dir: string, name: string): string {
  const ext = path.extname(name);
  const base = name.slice(0, name.length - ext.length);
  for (let i = 0; ; i++) {
    const p = path.join(dir, i ? `${base} (${i})${ext}` : name);
    if (!fs.existsSync(p)) return p;
  }
}

const processes = new Map<string, Chromium>();
const starting = new Map<string, Promise<Chromium>>();

async function processFor(profile: string): Promise<Chromium> {
  const have = processes.get(profile);
  if (have && !have.closed) return have;
  let p = starting.get(profile);
  if (!p) {
    const s = browserSettings(d().db);
    const chrome = pickChrome(s.chrome);
    if (!chrome) throw new Error('No Chromium is installed: Settings → Browser can download one');
    p = Chromium.start(profile, chrome, s.headless || !!chrome.shell).finally(() => starting.delete(profile));
    starting.set(profile, p);
  }
  const c = await p;
  processes.set(profile, c);
  return c;
}

function globalPolicy(): Policy {
  const s = browserSettings(d().db);
  return { blockPrivate: s.blockPrivate, allow: s.allow, block: s.block, local: [] };
}

// ---- each session's browser ----------------------------------------------------------------------

/** A browser of the user's own outside any session: logging a profile in from Settings… */
export const profileKey = (id: string) => `browser-profile:${id}`;
/** …or a dev server's page streaming to Preview, where the browser can't reach the preview port (server/preview.ts). */
export const previewKey = (port: number) => `preview:${port}`;
/** None of these has an agent to tell, cards in a conversation, or a session's options; nor has your own browsing. */
export const outsideSessions = (key: string) => key === BROWSING_KEY || key.startsWith('browser-profile:') || key.startsWith('preview:');

/** Where your own browsing saves what it downloads: your Downloads folder (your home folder when there is none). */
export function downloadsFolder(): string {
  const d = path.join(os.homedir(), 'Downloads');
  try {
    if (fs.statSync(d).isDirectory()) return d;
  } catch {}
  return os.homedir();
}
/** A preview's page reaches its own dev server, by each name of this machine, and nothing else here. */
const previewLocal = (key: string): string[] => {
  const port = key.startsWith('preview:') ? Number(key.slice('preview:'.length)) : 0;
  return Number.isInteger(port) && port > 0 ? ['localhost', '127.0.0.1', '::1'].map((h) => `${h}:${port}`) : [];
};

const browsers = new Map<string, SessionBrowser>();
/** Element numbers go on counting for the life of the server, so a number never means two things. */
const counters = new Map<string, number>();

export class SessionBrowser implements TabOwner {
  tabs: Tab[] = [];
  /** The groups of its tabs (your own browsing's: the tab column shows them). */
  groups = new TabGroups();
  active: Tab | null = null;
  private selection:Promise<void>=Promise.resolve();
  private selectionVersion=0;
  driver: 'agent' | 'user' = 'agent';
  /** A handoff invalidates any pending batch even when control returns between two actions. */
  takeovers = 0;
  asks: BrowserAsk[] = [];
  /** What the user allowed pressing on signed-in sites (confirm.ts): the button's words and site, until when. */
  allowed = new Map<string, number>();
  busy: string | undefined;
  downloads: BrowserView['downloads'] = [];
  refs = new Map<number, ElRef>();
  closed = false;
  lastUse = Date.now();
  /** When its session's agent last ended a turn (0: not since it opened). */
  turnEndedAt = 0;
  /** Someone watches the live view until then. */
  watchUntil = 0;
  /** Where the agent's pointer rests, as fractions of the page (null until it first points). */
  pointer: { x: number; y: number } | null = null;
  private pointerTab: string | undefined;
  private streams = new TabStreams(() => this.closed ? [] : this.tabs, () => this.closed ? null : this.active, (frame, scoped) => d().toSubscribers(this.key, { t: 'feature', id: 'browser', key: this.key, data: { type: scoped ? 'tab-frame' : 'frame', ...frame } }));
  /** The agent was turned away while the user drove: it hears when they hand back. */
  turnedAway = false;
  /** A dialog the agent's action opened: it hears how the user answered. */
  agentDialog: string | null = null;
  /** Tabs being set up (a link opening a new tab). */
  pendingTabs = 0;
  opening() {
    return this.pendingTabs;
  }
  /** Downloads under way and just finished, for the agent's next answer. */
  pendingDownloads = 0;
  finishedDownloads: { name: string; path: string | null }[] = [];
  private emitTimer: NodeJS.Timeout | null = null;
  context: string | undefined;
  /** Your own browsing's private browser context, while a private tab is open (made when the first opens, disposed when the last closes). */
  privateCtx: string | undefined;
  /** Private tabs being opened (a new one, a pop-up a private tab opened): the private context stays until they are in. */
  privateOpening = 0;
  /** The proxy its own context's connections go through. */
  proxy: BrowserProxy | null = null;

  constructor(
    readonly key: string,
    public cwd: string,
    readonly chromium: Chromium,
    readonly profile: string,
  ) {}

  zoomFactor(tab:Tab) {
    return this.key===BROWSING_KEY&&this.chromium.ownedZoom?this.chromium.pageZoom.factor(tab,browsingPrefs(d().db).zoom):1;
  }

  get ownBrowser() {
    return outsideSessions(this.key);
  }

  /** Where its downloads go: the session's folder's downloads (your Downloads folder, for your own browsing). */
  downloadDir(): string {
    return this.key === BROWSING_KEY ? this.cwd : path.join(this.cwd, 'downloads');
  }

  /** Where the tabs it was given came from (Do this here): the site it is kept to. */
  handedFrom: string | undefined;
  /** A site asks for a permission in your own browsing: yours to answer (browsing.ts keeps the queue). */
  permission: BrowserPermissionAsk | null = null;

  /** The size Preview shows its page at: new tabs open at it too. */
  fit: { w: number; h: number; mobile: boolean; scale: number } | null = null;

  viewportFor(): { w: number; h: number; mobile?: boolean; scale?: number } {
    if (this.fit) return this.fit;
    return this.active ? (this.chromium.ownedZoom&&this.key===BROWSING_KEY?{...this.active.paneViewport}:{w:this.active.viewport.w,h:this.active.viewport.h}) : DESKTOP;
  }

  policy(): Policy {
    const s = browserSettings(d().db);
    const o = this.ownBrowser ? {} : sessionOptions(d().db, this.key);
    return { blockPrivate: s.blockPrivate, allow: [...s.allow, ...(o.allow ?? [])], block: [...s.block, ...(o.block ?? [])], local: [...(o.local ?? []), ...previewLocal(this.key)] };
  }

  /** Its proxy refused a connection (a WebSocket, or a name that now leads inward): noted on the tab in front. */
  refused(target: string, why: string) {
    const t = this.active ?? this.tabs[this.tabs.length - 1];
    if (t) noteBlocked(t, target, why);
  }

  // ---- TabOwner ----
  newId(tab: Tab, session: string, backendNodeId: number): number {
    const n = (counters.get(this.key) ?? 0) + 1;
    counters.set(this.key, n);
    this.refs.set(n, { tab, session, backendNodeId });
    return n;
  }
  forget(_tab: Tab, ids: Iterable<number>) {
    for (const id of ids) this.refs.delete(id);
  }
  changed() {
    if (this.emitTimer) return;
    this.emitTimer = setTimeout(() => {
      this.emitTimer = null;
      emitView(this.key);
    }, 120);
  }
  dialog(tab: Tab, dl: BrowserDialog | null) {
    if (dl && tab === this.active && this.driver === 'agent' && !this.ownBrowser) {
      this.agentDialog = dl.message;
      notifyUser(this.key, `The page asks: ${dl.message.slice(0, 120) || 'a question'}`);
    }
    this.changed();
  }

  adopt(tab: Tab, opener?: Tab) {
    this.tabs.push(tab);
    // A tab the page opened (a link to a new tab) is where the agent goes on.
    if (!this.active || (opener && opener === this.active)) this.setActive(tab);
    this.changed();
  }

  tabGone(tab: Tab) {
    // A tab of yours that closed on a page (not the browser closing) can be opened again.
    // A private tab is not kept anywhere.
    if (this.key === BROWSING_KEY && !this.closed && !tab.incognito && /^(https?|file):\/\//i.test(tab.url) && tab.url.length <= 4000) {
      closedTabs.unshift({ url: tab.url, title: tab.title, at: Date.now() });
      closedTabs.length = Math.min(closedTabs.length, MAX_CLOSED_TABS);
    }
    this.tabs = this.tabs.filter((t) => t !== tab);
    this.groups.forget(tab.targetId);
    void this.streams.refresh().catch(() => {});
    for (const [id, r] of this.refs) if (r.tab === tab) this.refs.delete(id);
    if (this.active === tab) void this.select(this.tabs[this.tabs.length - 1] ?? null).catch(e=>console.error(`[browser] selecting a tab: ${(e as Error).message}`));
    // The last private tab closing ends private browsing: the desktop app forgets the context's cookies, site data and cache.
    if (tab.incognito) this.endPrivate();
    // Your own browsing is never left without a tab (it is not closed by closing the last one, as an agent's is). Private
    // tabs count as tabs: when the last normal one closes while private ones are open, no new one opens.
    if (!this.tabs.length && !this.closed && this.key === BROWSING_KEY) {
      if (!this.chromium.closed) void this.newTab().catch(() => {});
    } else if (!this.tabs.length && !this.closed) void this.close('Its last tab closed');
    this.changed();
  }

  /** Disposes the private context when no private tab is open or on its way, so the next private tab starts afresh. */
  private endPrivate() {
    const ctx = this.privateCtx;
    if (!ctx || this.privateOpening > 0 || this.tabs.some((t) => t.incognito)) return;
    this.privateCtx = undefined;
    if (!this.chromium.closed) void this.chromium.disposeContext(ctx);
  }

  setActive(tab: Tab | null) {
    this.selectionVersion++;
    const was = this.active;
    this.active = tab;
    if (was && was !== tab) void this.streams.refresh().catch(() => {});
    if (tab && this.watched) void this.startCast().catch(() => {});
    // A tab you go to that is asleep opens again.
    if (tab?.asleep && !tab.closed) this.wake(tab).catch((e) => console.error(`[browser] waking a tab: ${(e as Error).message}`));
  }

  /** User tab selection also updates Chromium's real active tab; status reads never activate one. */
  async select(tab:Tab|null):Promise<void>{
    if(tab&&(!this.tabs.includes(tab)||tab.owner!==this))throw new HttpError(404,'That browser tab is not open');
    this.setActive(tab);
    if(!tab||this.key!==BROWSING_KEY||!this.chromium.ownedZoom)return;
    const version=this.selectionVersion,target=tab.targetId;
    const run=async()=>{
      if(this.closed||this.driver!=='user'||this.active!==tab||this.selectionVersion!==version||tab.closed||tab.asleep||tab.owner!==this||tab.targetId!==target)return;
      await this.chromium.cdp.send('Target.activateTarget',{targetId:target},undefined,2000);
    };
    const next=this.selection.then(run,run);this.selection=next;void next.catch(()=>{});await next;
  }
  settleSelection():Promise<void>{return this.selection;}

  /** Opens a sleeping tab's page again (the same tab, with its history). */
  async wake(t: Tab): Promise<void> {
    await this.chromium.wakeTab(this, t);
    await this.streams.refresh(t);
  }

  /** Puts one of your own tabs to sleep (sleep.ts decides which). */
  async sleep(t: Tab, saved?: { entries: { url: string; title: string }[]; index?: number }): Promise<void> {
    await this.chromium.sleepTab(t, saved);
    await this.streams.refresh();
  }

  downloadStarted(name: string) {
    this.pendingDownloads++;
    this.downloads = [{ name, path: '', done: false, at: Date.now() }, ...this.downloads.filter((x) => x.name !== name || x.done)].slice(0, 8);
    this.changed();
  }

  downloadEnded(name: string, file: string | null, url = '', priv = false) {
    // What your own browsing downloads is kept in a list, for the search box (downloads.ts); an agent's browser keeps none,
    // and a private tab's download is saved but not listed (the view's short list of recent downloads shows it).
    if (this.key === BROWSING_KEY && !priv) {
      try {
        addDownload(d().db, { name, path: file, url, failed: !file });
      } catch (e) {
        console.error(`[browser] download list: ${(e as Error).message}`);
      }
    }
    this.pendingDownloads = Math.max(0, this.pendingDownloads - 1);
    this.finishedDownloads.push({ name, path: file });
    const i = this.downloads.findIndex((x) => !x.done);
    const entry = { name, path: file ?? '', done: true, failed: !file, at: Date.now() };
    if (i >= 0) this.downloads[i] = entry;
    else this.downloads.unshift(entry);
    this.changed();
  }

  view(): BrowserView {
    const prof = this.profile ? profiles(d().db).find((p) => p.id === this.profile) : undefined;
    const groups = this.key === BROWSING_KEY ? this.groups.list(this.tabs.map((t) => t.targetId)) : [];
    return {
      key: this.key,
      open: !this.closed,
      profile: this.profile || undefined,
      profileName: prof?.name,
      tabs: this.tabs.map((t) => ({
        id: t.targetId,
        title: t.title,
        url: t.url,
        active: t === this.active,
        ...(this.chromium.ownedZoom&&this.key===BROWSING_KEY?{zoom:t.pageZoom}:{}),
        loading: t.navigating || undefined,
        ...(t.asleep ? { asleep: true } : {}),
        ...(t.loadedAt ? { loadedAt: t.loadedAt } : {}),
        ...(this.driver === 'user' && t.fileChoice ? {fileChoice:t.fileChoice} : {}),
        ...(t.favicon ? { favicon: t.favicon } : {}),
        ...(t.canGoBack ? { canGoBack: true } : {}),
        ...(t.canGoForward ? { canGoForward: true } : {}),
        ...(groups.length && this.groups.groupOf(t.targetId) ? { group: this.groups.groupOf(t.targetId) } : {}),
        ...(t.incognito ? { private: true } : {}),
        ...(t.lang ? { lang: t.lang } : {}),
        ...(t.translation ? { translation: t.translation } : {}),
        ...(t.readerable ? { readerable: true } : {}),
        ...(t.readerOn ? { reader: true } : {}),
        ...(t.reading ? { reading: { ...t.reading } } : {}),
        ...(t.terms ? { terms: { ...t.terms } } : {}),
        ...(t.paper ? { paper: { ...t.paper } } : {}),
        ...(t.form ? { form: { ...t.form } } : {}),
        ...(t.seen ? { seen: { ...t.seen } } : {}),
      })),
      driver: this.driver,
      busy: this.busy,
      asks: this.asks,
      dialog: this.active?.dialog ?? this.tabs.find((t) => t.dialog)?.dialog ?? undefined,
      viewport: { w: this.active?.viewport.w ?? DESKTOP.w, h: this.active?.viewport.h ?? DESKTOP.h, mobile: this.active?.viewport.mobile || undefined },
      downloads: this.downloads,
      ...(this.pointer ? { pointer: this.pointer, pointerTab: this.pointerTab } : {}),
      engine: this.chromium.native ? 'desktop' : 'chrome',
      ...(this.handedFrom ? { handedFrom: this.handedFrom } : {}),
      ...(this.permission ? { permission: this.permission } : {}),
      ...(this.key === BROWSING_KEY && closedTabs.length ? { closed: closedTabList() } : {}),
      ...(groups.length ? { groups } : {}),
    };
  }

  /** A tab to work in: the active one, or a new one. */
  async tab(): Promise<Tab> {
    if (this.active && !this.active.closed) return this.active;
    return this.newTab();
  }

  /** A new tab; `private`: in the private context (your own browsing only), made on the first one. */
  async newTab(o: { private?: boolean } = {}): Promise<Tab> {
    let t: Tab;
    if (o.private) {
      if (this.key !== BROWSING_KEY) throw new Error('Only your own browsing has private tabs');
      this.privateOpening++;
      try {
        try {
          t = await this.chromium.newTab(this, await this.chromium.privateContext(this));
          for (let i = 0; i < 100 && !this.tabs.includes(t) && !t.closed && !this.closed; i++) await sleep(20);
        } finally {
          this.privateOpening--;
        }
      } catch (e) {
        this.endPrivate();
        throw e;
      }
    } else {
      t = await this.chromium.newTab(this, this.context);
      // The tab is in the list once it is set up (adopt): callers may count on it being there.
      for (let i = 0; i < 100 && !this.tabs.includes(t) && !t.closed && !this.closed; i++) await sleep(20);
    }
    this.setActive(t);
    return t;
  }

  async closeTab(t: Tab) {
    await this.chromium.closeTab(t);
  }

  // ---- the live view ----

  /** Each visible pane leases a stream; omitted target keeps the legacy active-tab behavior. */
  async watch(w: number, h: number, viewer = '', target?: string) {
    this.watchUntil = Date.now() + 45_000;
    await this.streams.watch(w, h, viewer, target);
  }
  async unwatch(viewer = '', target?: string) { await this.streams.unwatch(viewer, target); }
  private refresh: NodeJS.Timeout | null = null;
  get watched(): boolean { return this.streams.watched; }

  /**
   * The agent's pointer, for the live view: it goes to a place on the page (CSS pixels; a key is pressed where it
   * rests) and acts there. While someone watches, it glides from where it was without delaying the action.
   * Returns what was shown, in fractions.
   */
  async pointAt(t: Tab, p: { x?: number; y?: number; act: PointerAct; box?: { x: number; y: number; w: number; h: number }; dir?: Way; keys?: string }): Promise<AgentPointer> {
    const from = this.pointer ?? { x: 0.5, y: 0.5 };
    const f = p.x === undefined || p.y === undefined ? null : await t.frameSize();
    const frac = (v: number, of: number) => Math.round(Math.min(1, Math.max(0, v / Math.max(1, of))) * 10_000) / 10_000;
    const x = f ? frac(p.x!, f.w) : from.x;
    const y = f ? frac(p.y!, f.h) : from.y;
    const far = Math.hypot(x - from.x, y - from.y) > 0.004;
    const shown: AgentPointer = { x, y, act: p.act };
    if (far && this.watched) shown.glide = GLIDE_MS;
    if (p.box && f) shown.box = { x: frac(p.box.x, f.w), y: frac(p.box.y, f.h), w: frac(p.box.w, f.w), h: frac(p.box.h, f.h) };
    if (p.dir) shown.dir = p.dir;
    if (p.keys) shown.keys = p.keys.slice(0, 60);
    this.pointer = { x, y };
    this.pointerTab = t.targetId;
    d().toSubscribers(this.key, { t: 'feature', id: 'browser', key: this.key, data: { type: 'pointer', tab: t.targetId, pointer: shown } });
    this.changed();
    return shown;
  }

  private freshFrame(t: Tab) { this.streams.fresh(t); }
  private async startCast() { await this.streams.refresh(this.active ?? undefined); }

  /** Preview's page, laid out at the size it shows it (a computer's, a tablet's or a phone's), the user driving. */
  async layOut(fit: { w: number; h: number; mobile: boolean; scale: number }, target?: string) {
    this.lastUse = Date.now();
    if (target !== undefined && this.driver !== 'user') throw new HttpError(409, 'Take over the browser first');
    const t = target === undefined ? await this.tab() : this.tabs.find(t => t.targetId === target && !t.closed && !t.asleep);
    if (!t) throw new HttpError(404, 'That browser tab is not open');
    this.driver = 'user';
    if (target === undefined) this.fit = fit;
    const v = t.paneViewport;
    if (v.w !== fit.w || v.h !== fit.h || v.mobile !== fit.mobile || v.scale !== fit.scale) {
      await t.setViewport(fit.w, fit.h, fit.mobile, fit.scale);
      if (this.watched) await this.streams.refresh(t);
    }
    this.changed();
  }

  /** The user takes the wheel (or hands it back). On a phone the page is laid out for its screen meanwhile. */
  async takeOver(on: boolean, fit?: { w: number; h: number; scale: number }) {
    this.lastUse = Date.now();
    if (on) {
      this.takeovers++;
      this.driver = 'user';
      const t = await this.tab();
      if (t.free) {
        // The app's window sizes the page.
      } else if (fit && fit.w > 200 && fit.h > 200) await t.setViewport(Math.round(fit.w), Math.round(fit.h), true, Math.min(3, Math.max(1, fit.scale)));
      else if (t.viewport.mobile) await t.setViewport(DESKTOP.w, DESKTOP.h, false, 1);
      if (this.watched) await this.startCast();
    } else {
      this.driver = 'agent';
      for (const t of this.tabs) if (t.viewport.mobile) await t.setViewport(DESKTOP.w, DESKTOP.h, false, 1).catch(() => {});
      if (this.watched) await this.startCast();
      if (this.turnedAway && !this.asks.some((a) => a.kind !== 'local')) {
        this.turnedAway = false;
        await tellAgent(this.key, `I handed the browser back to you. ${await pageLine(this)}`);
      }
    }
    this.changed();
  }

  async input(events: BrowserInput[], target?: string) {
    if (this.driver !== 'user') throw Object.assign(new Error('Take over the browser first'), { status: 409 });
    const t = target === undefined ? this.active : this.tabs.find(tab => tab.targetId === target && !tab.closed && !tab.asleep);
    if (!t) { if (target !== undefined) throw new HttpError(404, 'That browser tab is not open'); return; }
    this.lastUse = Date.now();
    const owns = () => !this.closed && this.driver === 'user' && !t.closed && !t.asleep && !t.dialog && this.tabs.includes(t);
    const current = this.chromium.native ? owns : await prepareStreamInput(t, owns);
    if (!current) return;
    // Input is in the page's CSS pixels, across the whole frame: its scrollbars too (measured without them, a click
    // landed up to their width to the left), and a zoomed-out page (a phone layout without a viewport tag) shows more.
    const { w, h } = await t.frameSize();
    const k = w / Math.max(1, t.viewport.w);
    let typed = false;
    for (const e of events.slice(0, 200)) {
      if (!current()) break;
      try {
        if (e.t === 'mouse') {
          const type = e.type === 'down' ? 'mousePressed' : e.type === 'up' ? 'mouseReleased' : 'mouseMoved';
          await t.s.send('Input.dispatchMouseEvent', { type, x: clamp01(e.x) * w, y: clamp01(e.y) * h, button: e.type === 'move' ? (e.button ? e.button : 'none') : (e.button ?? 'left'), buttons: e.type === 'move' && e.button ? 1 : 0, clickCount: e.type === 'move' ? 0 : (e.clicks ?? 1), modifiers: e.mods ?? 0 }, 5000);
        } else if (e.t === 'wheel') {
          await t.s.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: clamp01(e.x) * w, y: clamp01(e.y) * h, deltaX: e.dx * k, deltaY: e.dy * k }, 5000);
        } else if (e.t === 'key') {
          const text = e.type === 'down' && e.text && !((e.mods ?? 0) & 6) ? e.text : undefined;
          await t.s.send('Input.dispatchKeyEvent', { type: e.type === 'down' ? (text ? 'keyDown' : 'rawKeyDown') : 'keyUp', key: e.key, code: e.code ?? '', windowsVirtualKeyCode: e.keyCode ?? 0, nativeVirtualKeyCode: e.keyCode ?? 0, modifiers: e.mods ?? 0, ...(text ? { text, unmodifiedText: text } : {}) }, 5000);
          if (e.type === 'down') typed = true;
        } else if (e.t === 'text') {
          await t.s.send('Input.insertText', { text: String(e.text).slice(0, 5000) }, 5000);
          typed = true;
        }
      } catch {}
    }
    // What the user types stays theirs: the field is noted so its value is never shown to the agent.
    if (typed) await t.markTyped();
    // Chrome may leave a zoomed or scrolled page's last frame blurry: a sharp one follows once input pauses.
    if (this.refresh) clearTimeout(this.refresh);
    this.refresh = setTimeout(() => this.freshFrame(t), 900);
  }

  // ---- waiting for the user ----

  /** Adds something for the user to do: a card in the conversation, the live view, a notification. */
  async ask(kind: BrowserAsk['kind'], text: string): Promise<BrowserAsk> {
    const t = this.active;
    const a: BrowserAsk = { id: crypto.randomBytes(5).toString('hex'), kind, text: text.slice(0, 500), url: t?.url, title: t?.title, at: Date.now() };
    this.asks.push(a);
    this.changed();
    if (!this.ownBrowser) {
      const anchor = await lastItem(this.key);
      addNote(d().db, { key: this.key, kind: 'browser', anchor, data: { ask: a, status: 'waiting' } satisfies BrowserNote });
      notifyUser(this.key, kind === 'local' ? `Asks to open ${a.text}` : kind === 'payment' ? `Stopped before paying: ${a.text}` : kind === 'confirm' ? `Asks to press “${a.text}”${siteOf(a.url) ? ` on ${siteOf(a.url)}` : ''}` : `Needs you in the browser: ${a.text}`);
    }
    return a;
  }

  /** The user finished (or skipped) what was asked; the agent hears how it went. */
  async answer(id: string, outcome: 'done' | 'skipped') {
    const a = this.asks.find((x) => x.id === id);
    if (!a) return;
    this.asks = this.asks.filter((x) => x !== a);
    if (!this.asks.some((x) => x.kind !== 'local')) {
      this.driver = 'agent';
      for (const t of this.tabs) if (t.viewport.mobile) await t.setViewport(DESKTOP.w, DESKTOP.h, false, 1).catch(() => {});
    }
    this.changed();
    for (const n of notesOf(d().db, this.key, 'browser')) {
      const data = n.data as BrowserNote;
      if (data?.ask?.id === id) updateNote(d().db, n.id, { ...data, status: outcome, endedAt: Date.now() } satisfies BrowserNote);
    }
    const page = await pageLine(this);
    let msg: string;
    if (a.kind === 'local') {
      msg = outcome === 'done' ? `I allowed ${a.text} in the browser for this session. Open it again with browser_open.` : `I did not allow ${a.text} in the browser.`;
    } else if (a.kind === 'payment') {
      msg = outcome === 'done' ? `I took care of “${a.text}” in the browser myself. ${page}` : `I did not go ahead with “${a.text}”. ${page}`;
    } else if (a.kind === 'confirm') {
      const on = hostOf(a.url);
      if (outcome === 'done') allow(this.allowed, a.url, a.text);
      msg =
        outcome === 'done'
          ? `I allow you to press “${a.text}”${on ? ` on ${on}` : ''}. Press it now: my OK holds for 2 minutes and for one press. ${page}`
          : `I do not allow “${a.text}”${on ? ` on ${on}` : ''}. Do not press it, nor anything else that does the same. ${page}`;
    } else msg = outcome === 'done' ? `Done in the browser (${a.text}). ${page}` : `I could not do that in the browser (${a.text}). ${page}`;
    this.turnedAway = false;
    await tellAgent(this.key, msg);
  }

  async answerDialog(accept: boolean, text?: string) {
    const t = this.tabs.find((x) => x.dialog);
    if (!t || !t.dialog) return;
    const dl = t.dialog;
    await t.answerDialog(accept, text);
    this.lastUse = Date.now();
    if (this.agentDialog !== null && !this.ownBrowser) {
      this.agentDialog = null;
      await sleep(400);
      await tellAgent(this.key, `The page asked “${dl.message.slice(0, 200)}” and I answered ${dl.type === 'alert' ? 'OK' : accept ? (dl.type === 'prompt' ? 'with my reply' : 'OK') : 'Cancel'}. ${await pageLine(this)}`);
    }
  }

  async close(why = 'closed') {
    if (this.closed) return;
    this.closed = true;
    await this.streams.close();
    if (this.refresh) clearTimeout(this.refresh);
    browsers.delete(this.key);
    if (this.emitTimer) clearTimeout(this.emitTimer);
    for (const t of [...this.tabs]) {
      if (t.casting) await t.stopCast();
      if (this.profile && !this.chromium.closed) await this.chromium.closeTab(t).catch(() => {});
    }
    if (this.context && !this.chromium.closed) await this.chromium.disposeContext(this.context);
    if (this.privateCtx && !this.chromium.closed) await this.chromium.disposeContext(this.privateCtx);
    this.privateCtx = undefined;
    this.proxy?.close();
    this.proxy = null;
    this.tabs = [];
    this.active = null;
    // Waiting cards end with the browser.
    for (const a of this.asks)
      for (const n of this.ownBrowser ? [] : notesOf(d().db, this.key, 'browser')) {
        const data = n.data as BrowserNote;
        if (data?.ask?.id === a.id && data.status === 'waiting') updateNote(d().db, n.id, { ...data, status: 'skipped', endedAt: Date.now() } satisfies BrowserNote);
      }
    this.asks = [];
    emitView(this.key);
    console.log(`[browser] ${this.key}: ${why}`);
    // A process nobody uses any more ends a little later.
    const c = this.chromium;
    setTimeout(() => {
      if (![...browsers.values()].some((b) => b.chromium === c)) void c.close();
    }, 60_000).unref();
  }
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, Number(v) || 0));

// ---- the registry -----------------------------------------------------------------------------------

export const browserOf = (key: string) => {
  const b = browsers.get(key);
  return b && !b.closed ? b : undefined;
};
export const openBrowsers = () => [...browsers.values()].filter((b) => !b.closed);

const starting_ = new Map<string, Promise<SessionBrowser>>();

/**
 * The session's browser, started when it has none (in the profile its settings name). `empty`: no blank tab of its own
 * (a tab is about to be given to it). Two calls at once for one key share one start.
 */
export function ensureBrowser(key: string, cwd: string, profile?: string, o: { empty?: boolean } = {}): Promise<SessionBrowser> {
  const going = starting_.get(key);
  if (going) return going.then(() => ensureBrowser(key, cwd, profile, o));
  const p = startBrowser(key, cwd, profile, o).finally(() => starting_.delete(key));
  starting_.set(key, p);
  return p;
}

async function startBrowser(key: string, cwd: string, profile: string | undefined, o: { empty?: boolean }): Promise<SessionBrowser> {
  const have = browserOf(key);
  if (have) {
    if (key !== BROWSING_KEY) have.cwd = cwd;
    if (!have.tabs.length && !o.empty) await have.newTab();
    return have;
  }
  // Your own browsing has its own profile; agents' sessions can have it only as a caller hands it over here (a tab of
  // yours an agent was given), never through their options, which take only the profiles listed in Settings.
  const asked = profile ?? (key === BROWSING_KEY ? BROWSING_PROFILE : key.startsWith('browser-profile:') ? key.slice('browser-profile:'.length) : sessionOptions(d().db, key).profile) ?? '';
  // A session's settings can be written through the API (an agent can change its own), so your browsing's profile counts
  // only when the caller names it itself: your own browser, or a page you handed an agent (handOver). Asked any other
  // way, the session gets a fresh browser.
  const yours = asked === BROWSING_PROFILE && (key === BROWSING_KEY || profile === BROWSING_PROFILE);
  const prof = asked === BROWSING_PROFILE && !yours ? '' : asked;
  const known = !prof || yours || profiles(d().db).some((p) => p.id === prof);
  const c = await processFor(known ? prof : '');
  const b = new SessionBrowser(key, key === BROWSING_KEY ? downloadsFolder() : cwd, c, known ? prof : '');
  // You drive your own browsing; nobody else does.
  if (key === BROWSING_KEY) b.driver = 'user';
  browsers.set(key, b);
  try {
    b.context = await c.context(b);
    if (!o.empty) await b.newTab();
  } catch (e) {
    await b.close('could not start');
    throw e;
  }
  return b;
}

/** The site a page is on, as the allowed-sites lists name it ("example.com"); null for a page that is on no website. */
export function siteOfUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol)) return null;
    return cleanSites([u.hostname])[0] ?? null;
  } catch {
    return null;
  }
}

/**
 * Do this here: a session is given a page of your own browsing. It gets a browser of its own on the same Chromium
 * (profile 'browsing': signed in as you are, no blank tab) and a tab of its own in it, which opens your tab's address;
 * your tab stays in your strip, untouched. Every request of the agent's tab passes the guard, and the session is kept
 * to the page's site (and to its address when that is on this machine). The session must exist (its options are stored
 * with it).
 */
export async function handOver(tabId: string, key: string, cwd: string): Promise<{ browser: SessionBrowser; tab: Tab; site: string; title: string; url: string }> {
  const from = browserOf(BROWSING_KEY);
  const mine = from?.tabs.find((t) => t.targetId === tabId);
  if (!from || !mine || mine.closed) throw new HttpError(404, 'That tab is not open any more');
  if (mine.incognito) throw new HttpError(409, 'A private tab can’t be given to an agent: its sign-ins are kept apart from the browser agents use');
  const url = mine.url;
  const site = siteOfUrl(url);
  if (!site) throw new HttpError(409, 'Open a page on a website in that tab first: an agent can be given only a tab that shows one');
  const u = new URL(url);
  const local = (await isPrivate(u)) ? [hostPort(u)] : [];
  setSessionOptions(d().db, key, { allow: [site], ...(local.length ? { local } : {}) });
  const b = await ensureBrowser(key, cwd, BROWSING_PROFILE, { empty: true });
  if (b.chromium !== from.chromium) throw new HttpError(409, 'The session already has a browser of its own');
  b.handedFrom = site;
  b.driver = 'agent';
  try {
    // Opened by the session's browser, so it is the agent's tab; the guard is on before it loads anything.
    const t = await b.newTab();
    await b.chromium.guardTab(t);
    const err = await t.navigate(url);
    if (err) throw new HttpError(502, `Could not open the page for the session: ${err}`);
    await t.waitLoad(5000);
    return { browser: b, tab: t, site, title: mine.title, url };
  } catch (e) {
    await b.close('the page could not be opened');
    throw e;
  }
}

/**
 * You take the page back: the agent's tab closes, its address opens as a new tab of your own browsing (in front), and
 * the agent is told. (The id is the agent's tab.)
 */
export async function takeBack(tabId: string): Promise<SessionBrowser> {
  const home = browserOf(BROWSING_KEY);
  if (!home) throw new HttpError(404, 'Your browser is not open');
  const b = openBrowsers().find((x) => x.handedFrom && x.tabs.some((t) => t.targetId === tabId));
  const t = b?.tabs.find((x) => x.targetId === tabId);
  if (!b || !t) throw new HttpError(404, 'An agent does not have that tab');
  const url = t.url;
  const mine = await home.newTab();
  if (/^https?:/i.test(url)) await mine.navigate(url).catch(() => null);
  await home.select(mine);
  home.changed();
  await tellAgent(b.key, 'I took the page back: it is mine again in my own browser, and your tab is closed.');
  // Its last tab closing closes its browser.
  await b.closeTab(t);
  return home;
}

export async function closeBrowser(key: string, why?: string) {
  await browserOf(key)?.close(why);
}

export async function closeAll() {
  for (const b of openBrowsers()) await b.close('the server stops');
  for (const c of [...processes.values()]) await c.close();
}

const viewListeners = new Set<(key: string, view: BrowserView) => void>();
/** Hears every change of a browser's view (browsing.ts keeps your open tabs from it). Returns how to stop. */
export function onBrowserView(fn: (key: string, view: BrowserView) => void): () => void {
  viewListeners.add(fn);
  return () => viewListeners.delete(fn);
}

export function emitView(key: string) {
  const b = browsers.get(key);
  const view: BrowserView = b && !b.closed ? b.view() : { key, open: false, tabs: [], driver: 'agent', asks: [], viewport: DESKTOP, downloads: [] };
  d().toSubscribers(key, { t: 'feature', id: 'browser', key, data: { type: 'state', view } });
  for (const fn of viewListeners) {
    try {
      fn(key, view);
    } catch (e) {
      console.error(`[browser] view listener: ${(e as Error).message}`);
    }
  }
}

export function viewOf(key: string): BrowserView {
  const b = browserOf(key);
  return b ? b.view() : { key, open: false, tabs: [], driver: 'agent', asks: [], viewport: DESKTOP, downloads: [] };
}

/** A session's agent ended its turn: its browser, if it has one, closes soon unless it is used, watched or waits for the user. */
export function turnEndedFor(key: string, at = Date.now()) {
  const b = browserOf(key);
  if (b) b.turnEndedAt = at;
}

/**
 * Closes browsers nobody has used or watched for a while (longer while one waits for the user), and soon after its
 * agent's turn ended without using it since: the agent has finished with it.
 */
export function sweepIdle(now = Date.now()) {
  for (const b of openBrowsers()) {
    // Your own browsing stays open while the app runs, as a browser's window does.
    if (b.key === BROWSING_KEY) continue;
    // A preview has nothing to wait for: it closes like any browser nobody looks at.
    const waits = !b.key.startsWith('preview:') && (b.asks.length > 0 || b.driver === 'user');
    const done = !waits && b.turnEndedAt > 0 && b.turnEndedAt >= b.lastUse;
    const limit = waits ? ASK_IDLE_MS : done ? AFTER_TURN_MS : IDLE_MS;
    const since = done ? Math.max(b.turnEndedAt, b.watchUntil) : Math.max(b.lastUse, b.watchUntil);
    if (now - since > limit) void b.close(done ? 'the agent was done with it' : 'idle');
  }
}

// ---- telling the agent and the user ----------------------------------------------------------------

/** A message to the session's agent: now when it is free, else after the running turn. */
async function tellAgent(key: string, text: string) {
  if (outsideSessions(key)) return;
  try {
    await d().sessions.deliverOrQueue(key, text);
  } catch (e) {
    console.error(`[browser] message to ${key}: ${(e as Error).message}`);
  }
}

/** A notification (and a push to the phone) that the session needs the user. */
function notifyUser(key: string, body: string) {
  const s = d().sessions.summary(key);
  if (!s) return;
  d().sessions.emit('notify', { key, kind: 'waiting', title: s.title, body: body.slice(0, 160), agent: s.agent, at: Date.now() });
}

/** The timeline's last item, so a card shows with the turn it belongs to. */
async function lastItem(key: string): Promise<string | undefined> {
  try {
    const tl = await d().sessions.timeline(key);
    return tl.parser.items.at(-1)?.id;
  } catch {
    return undefined;
  }
}

/** Where the browser is now, in a line: for messages to the agent. */
export async function pageLine(b: SessionBrowser): Promise<string> {
  const t = b.active;
  if (!t) return 'The browser has no page open.';
  await t.waitLoad(3000);
  return `The browser now shows “${t.title || 'a page'}” at ${shownUrl(t.url)}. Read it with browser_read.`;
}

/** The server is exiting: no browser outlives it. */
export function killAll() {
  for (const c of [...processes.values()]) {
    try {c.gone();} catch {}
    try {c.proc.kill('SIGKILL');} catch {}
  }
}

// ---- the desktop app's own browser ----------------------------------------------------------------------------------

/** The browser running on the desktop app's connection `conn`. */
const byConn = (conn: string) => [...processes.values()].find((c) => c.conn === conn && !c.closed);

/** You clicked or typed in a page the app's window shows: you drive that tab's browser now, and the agent waits. */
onDesktopInput((conn, target, typed) => {
  const t = byConn(conn)?.tabOf(target);
  if (!t) return;
  const b = ownerOf(t);
  // What you type stays yours, as when you drive through the live view: the field is noted so the agent never sees it.
  if (typed) void t.markTyped();
  if (b.closed || b.driver === 'user' || b.ownBrowser) return;
  if (b.active !== t) b.setActive(t);
  void b.takeOver(true).catch(() => {});
});

/**
 * An extension asked for one of your own tabs to come to the front (a tab it opened, or tabs.update with active): your
 * own browsing shows it. A tab the extension just opened may still be on its way into the list, so it is looked for a
 * little while.
 */
onDesktopFront((conn, target) => {
  void (async () => {
    for (let i = 0; i < 50; i++) {
      const t = byConn(conn)?.tabOf(target);
      const b = t ? ownerOf(t) : undefined;
      if (t && b && b.tabs.includes(t)) {
        if (b.key !== BROWSING_KEY || b.closed || t.closed) return;
        if (b.active !== t) {
          b.setActive(t);
          b.changed();
        }
        return;
      }
      await sleep(100);
    }
  })();
});

/** A site's name for people: the address's host without "www.". */
function siteOf(url: string | undefined): string {
  try {
    return url ? new URL(url).hostname.replace(/^www\./, '') : '';
  } catch {
    return '';
  }
}

/** Extensions added, removed, turned on or off: the app's browsers that load them load the new set at once. */
onExtensionsChange(() => {
  for (const c of processes.values()) if (c.native && c.profile && !c.closed) sendExtensions(c.profile, extensionsOf(c.profile));
});

// A failing browser must not prevent the remaining profiles from withdrawing access.
async function runOwnedExtensionEngines<T>(run:(engine:Chromium)=>Promise<T>):Promise<T[]>{
  const personal=browserOf(BROWSING_KEY)?.chromium;
  const engines=[...new Set([...processes.values(),...(personal?[personal]:[])])].filter(engine=>!engine.closed);
  const results=await Promise.allSettled(engines.map(async engine=>run(engine)));
  const failure=results.find(result=>result.status==='rejected');
  if(failure?.status==='rejected')throw failure.reason;
  return results.flatMap(result=>result.status==='fulfilled'?[result.value]:[]);
}

setOwnedExtensionHost({
  sync:async()=>(await runOwnedExtensionEngines(engine=>engine.syncOwnedExtensions())).some(Boolean),
  runtimeId:id=>browserOf(BROWSING_KEY)?.chromium.ownedExtensionId(id),
  agentsActive:id=>[...processes.values()].some(engine=>!engine.closed&&!!engine.profile&&engine.profile!==BROWSING_PROFILE&&!!engine.ownedExtensionId(id)),
  revoke:async id=>{await runOwnedExtensionEngines(engine=>engine.revokeOwnedExtension(id));},
  badge:async id=>{const b=browserOf(BROWSING_KEY);if(!b)throw new HttpError(409,'Open your Browser before reading extension status');return b.chromium.ownedExtensionBadge(id);},
  action:async id=>{const b=browserOf(BROWSING_KEY);if(!b)throw new HttpError(409,'Open your Browser before using an extension');await b.chromium.ownedExtensionAction(id);},
});
