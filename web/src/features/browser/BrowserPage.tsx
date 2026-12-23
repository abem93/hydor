// The Browser page (/browser): a browser of your own, part of the desktop app. A bar across the top (the tabs' controls on
// the left over their column; back, forward, reload and the box, which searches, opens, asks and tells an agent what to
// do; Save to a project, Ask, extensions and the menu on the right), under it three columns: your tabs (with the sites
// you pinned and the agents at work), the page, and, when something is in it, a right column: Ask about the page, an
// agent's conversation while you watch its browser, or history, downloads, bookmarks, read later, extensions, site permissions and
// settings. Everything lasting sits beside the page, never over it (the page is the desktop app's own native view). The
// pages are the pages themselves (PageView draws them natively). Elsewhere the page says it is part of the desktop app
// and starts nothing; the agents' browsers keep their live picture in sessions.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearch } from 'wouter';
import type { BrowserTab, BrowserView } from '@shared/browser';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkPlus,
  BookOpenText,
  Camera,
  Clock,
  Download,
  Ellipsis,
  FileDown,
  Globe,
  Highlighter,
  History,
  Home,
  Import,
  Keyboard,
  KeyRound,
  Languages,
  MessageSquare,
  Minus,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRight,
  Plus,
  Printer,
  Puzzle,
  RotateCw,
  Search,
  Scan,
  Settings,
  ShieldQuestion,
  Star,
  VenetianMask,
  WifiOff,
  X,
  ZoomIn,
  BellRing,
  BotMessageSquare,
  PenLine,
} from 'lucide-react';
import { tr } from '../../i18n/runtime';
import { enc, patch, post } from '../../lib/api';
import { LOCALE } from '../../i18n/locale';
import { machineId } from '../../lib/machine';
import { basename, MOD } from '../../lib/format';
import { go } from '../../lib/nav';
import { canReveal, revealLabel } from '../../lib/reveal';
import { toastError, useApp, useToasts, useUI } from '../../lib/store';
import { Button, cx, Empty, IconButton, Kbd, MenuBack, MenuItem, MenuSep, Popover, Sheet, Throbber, useIsMobile, useMediaQuery } from '../../components/ui';
import { live as socket } from '../../lib/ws';
import { useAskRun } from '../guide/ask';
import { NavButton } from '../layout/PageHeader';
import { WorkspaceSearch } from '../layout/WorkspaceBar';
import { useNavWidth } from '../layout/SideColumn';
import { AgentBody, AgentDialog, useAgentsRefresh } from './AgentTabs';
import { AgentBar, AgentBox, AgentConversation } from './AgentView';
import { TabsAskPanel } from './TabsAsk';
import { clearPick, useTabPick } from './tabPick';
import { askAboutTab, BrowserAskPanel, doOnTab, forgetAsk, pickForAsk, type AskMode } from './BrowserAsk';
import { AiChatsPanel, listenAiChats, showChat } from './AiChats';
import { GivePanel, loadAiSites, openGive, useAiSites, useGiveUI } from './AiSites';
import { PaperModePanel, usePaperUI } from './Paper';
import { FormsPanel, pressForms, useFormsUI } from './Forms';
import { SeenPanel, useSeenUI } from './Seen';
import { pressCheck, ShopCheckPanel, useCheckUI } from './ShopCheck';
import { ClaimsPanel, pressClaims, showClaim, useClaimsUI } from './Claims';
import { pressQuiz, QuizPanel, useQuizUI } from './Quiz';
import { TweakPanel } from './TweakPanel';
import { BrowserMarkup, canMarkUp } from './BrowserMarkup';
import { useTweakUI } from './tweaks';
import { toggleBookmark } from './BookmarkBar';
import { BookmarksPanel } from './Bookmarks';
import { keepPicture } from './pictures';
import { serpSiteCommand } from './SearchResults';
import { folderStill, SaveButton, useSavePlace } from './SaveButton';
import {
  activeTab,
  addBookmark,
  addLater,
  addFromStore,
  answerPermission,
  closeTab,
  deleteHighlight,
  highlightSelection,
  isNative,
  isWebPage,
  KEY,
  listenTabs,
  loadAgentBrowsers,
  loadBookmarks,
  loadExtensions,
  loadLater,
  loadPrefs,
  navigate,
  newTab,
  openBrowsing,
  savePageAsPdf,
  canPrintTab,
  printTab,
  savePrefs,
  screenshotTab,
  setReader,
  ownBrowserHere,
  streamedBrowserHere,
  permissionWords,
  reopenClosed,
  storePage,
  switchTab,
  usePageHighlights,
  useBookmarks,
  useExtensions,
  useLater,
  desktopBrowser,
  goTo,
  showDownload,
  usePrefs,
  useTabState,
  zoomPercent,
  zoomOwnedTab,
} from './browsing';
import { AdBlockStatsPanel, useAdBlockUI } from './AdBlock';
import { BrowserSettingsPanel } from './BrowserSettings';
import { ExtensionButtons, ExtensionsPanel } from './Extensions';
import { FindBar } from './FindBar';
import { HighlightsPanel } from './Highlights';
import { HistoryPanel } from './History';
import { LaterPanel } from './Later';
import { WatchesPage, WatchesPanel } from './Watches';
import { endForm, loadWatches, startWatch, useWatches } from './watchesState';
import { GrabJobs, GrabPanel } from './Grabs';
import { closeList, listFilesOf, loadJobs, useGrabs } from './grabsState';
import { Omnibox } from './Omnibox';
import { KeyRow } from './Dock';
import type { LiveViewApi } from './LiveView';
import { ImportPanel, loadBrowsers } from './ImportBrowsers';
import { Panel } from './Panel';
import { ShortcutsPanel } from './Shortcuts';
import { PermissionsPanel } from './Permissions';
import { PageView } from './PageView';
import { SleepingPage } from './SleepingPage';
import { SplitDropZones, SplitPages, useSplitSync } from './SplitView';
import { closeSplit, columnPlace, SPLIT_MIN, useSplit } from './split';
import { discardJob, ImageToolsPanel, type ImageJob } from './ImageTools';
import { COLUMN_MIN, RightColumn } from './RightColumn';
import { isRewritten, openTranslatePopover, openTranslateText, showPageOriginal, togglePageTranslation, TranslatePopover, TranslateTextDialog, useTranslateUI } from './Translate';
import { openChip } from './PageChips';
import { TabColumn } from './TabColumn';
import { tourOpen, useTourOpen } from '../tour/Tour';
import { DESKTOP_APP } from '../tour/setup';
import { shouldOfferDefault } from '@shared/default-offer';
import { BarQueue } from './BarQueue';
import { offersRecovery, PasswordBar, PasswordsPanel, RecoveryBar } from './Passwords';
import { loadTabFields, passwordsHere, usePasswords, usePasswordsLive } from './passwordsState';
import { DefaultBrowserBar, neverAskDefault } from './DefaultBrowserBar';
import { noteDefaultOffer, useDefaultBrowserState } from './defaultBrowser';
import { TabMenu } from './TabStrip';
import { hostOf, listenBrowser, loadBrowser, useBrowser } from './store';

type PanelId = 'seen' | 'adblock' | 'import' | 'bookmarks' | 'later' | 'watches' | 'extensions' | 'downloads' | 'grab' | 'permissions' | 'history' | 'highlights' | 'passwords' | 'settings' | 'shortcuts' | 'paper' | 'check' | 'claims' | 'tweak' | 'give' | 'chats' | 'forms' | 'quiz';
const isPanel = (v: unknown): v is PanelId =>
  v === 'seen' || v === 'adblock' || v === 'import' || v === 'bookmarks' || v === 'later' || v === 'watches' || v === 'extensions' || v === 'downloads' || v === 'grab' || v === 'permissions' || v === 'history' || v === 'highlights' || v === 'passwords' || v === 'settings' || v === 'shortcuts' || v === 'paper' || v === 'check' || v === 'claims' || v === 'tweak' || v === 'give' || v === 'chats' || v === 'forms' || v === 'quiz';
/** The watch a note led to, from the address (?watch=), which is then used up. */
function takeMarked(p: URLSearchParams) {
  const id = p.get('watch');
  if (id) useWatches.setState({ marked: id, draft: null, editing: null });
  p.delete('watch');
}

/** A site asks for something (camera, location…): Don’t allow or Allow, in a row above the page. */
function PermissionBar({ view }: { view: BrowserView }) {
  const p = view.permission;
  const [busy, setBusy] = useState(false);
  if (!p) return null;
  const answer = async (allow: boolean) => {
    setBusy(true);
    await answerPermission(p.id, allow);
    setBusy(false);
  };
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-warn/8 px-3 py-2">
      <ShieldQuestion size={16} className="shrink-0 text-warn" />
      <div className="min-w-[min(100%,220px)] flex-1 text-[13.5px] leading-snug">
        <span translate="no" className="font-medium">
          {hostOf(p.origin) || p.origin}
        </span>{' '}
        wants {permissionWords(p)}
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <Button size="sm" variant="ghost" disabled={busy} onClick={() => void answer(false)}>
          Don’t allow
        </Button>
        <Button size="sm" variant="primary" disabled={busy} onClick={() => void answer(true)}>
          Allow
        </Button>
      </div>
    </div>
  );
}

/** Once, the page offers to bring in the other browsers' bookmarks and history: Import… opens the panel for it. */
function ImportBar({ names, onNo, onImport }: { names: string[]; onNo: () => void; onImport: () => void }) {
  const list = new Intl.ListFormat(LOCALE, { type: 'conjunction' }).format(names);
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-bg-1 px-3 py-2">
      <Import size={16} className="shrink-0 text-fg-2" />
      {/* One sentence, translated whole (the names may go elsewhere in another language). */}
      <div className="min-w-[min(100%,220px)] flex-1 text-[13.5px] leading-snug">{`Bring in your bookmarks and history from ${list}?`}</div>
      <div className="ml-auto flex items-center gap-1.5">
        <Button size="sm" variant="ghost" onClick={onNo}>
          No thanks
        </Button>
        <Button size="sm" variant="primary" onClick={onImport}>
          Import…
        </Button>
      </div>
    </div>
  );
}

/** Files the browser saved lately, after the jobs of Download everything. */
function DownloadsPanel({ tab, onClose, onGrab }: { tab: BrowserTab | undefined; onClose: () => void; onGrab: (tab: string) => void }) {
  const downloads = useBrowser((s) => s.views[KEY]?.downloads) ?? [];
  const jobs = useGrabs((s) => s.jobs);
  useEffect(() => void loadJobs(), []);
  return (
    <Panel title="Downloads" onClose={onClose}>
      {/* Never in a private tab, which downloads nothing in one go. */}
      {tab && !tab.private && isWebPage(tab.url) && (
        <button type="button" onClick={() => onGrab(tab.id)} className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left text-[13.5px] hover:bg-bg-2">
          <Download size={16} className="shrink-0 text-accent" />
          <span>Download from this page…</span>
        </button>
      )}
      <GrabJobs jobs={jobs} />
      {!downloads.length && !jobs.length && <div className="px-4 py-3 text-[12.5px] leading-relaxed text-fg-3">Nothing downloaded yet. Files you save from a page go to your Downloads folder.</div>}
      {downloads.map((d) => (
        <button key={`${d.path}${d.at}`} disabled={!d.done || d.failed} title={d.done && !d.failed && canReveal() ? revealLabel() : undefined} onClick={() => showDownload(d.path)} className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left enabled:hover:bg-bg-2">
          <FileDown size={16} className="shrink-0 text-fg-3" />
          <span className="min-w-0 flex-1">
            <span translate="no" className="block truncate text-[13.5px]">
              {d.name}
            </span>
            <span className={cx('block text-[12px]', d.failed ? 'text-err' : 'text-fg-3')}>{d.failed ? 'Failed' : d.done ? 'Done' : 'Downloading…'}</span>
            <span translate="no" className="block truncate text-[11.5px] text-fg-3">
              {d.path}
            </span>
          </span>
        </button>
      ))}
    </Panel>
  );
}

/**
 * The page has no header, so the toolbar holds the way back to a hidden sidebar (the drawer's on a phone-sized window);
 * the screens without a toolbar (starting, failed to start, not in this app) keep it in their top left corner instead.
 */
function SidebarCorner() {
  return (
    <div className="absolute inset-x-2 top-[var(--safe-top)] flex h-[46px] items-center">
      <NavButton />
      <span className="flex-1" />
      <WorkspaceSearch />
    </div>
  );
}

/** Where your own browser is not (a web page, another machine's pages): it is part of the desktop app, and nothing here starts it. */
function NotHere() {
  return (
    <div className="relative flex h-full items-center justify-center p-6">
      <SidebarCorner />
      <Empty icon={<Globe size={20} />} title="Your own browser is part of the desktop app">
        Browse the web with tabs, bookmarks, extensions and history in Hydor’s desktop app. The agents’ browsers still work everywhere: you can watch them in their sessions.
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Button size="sm" variant="primary" onClick={() => go('/guide/web#your-own-browser')}>
            Read how it works
          </Button>
          <Button size="sm" variant="secondary" icon={<BellRing size={14} />} onClick={() => go('/browser?panel=watches')}>
            Watches
          </Button>
        </div>
      </Empty>
    </div>
  );
}

/** Where your own browser is not, your watches still are: a note on your phone opens them here. */
function Elsewhere() {
  const search = useSearch();
  const [watches, setWatches] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(search);
    if (p.get('panel') !== 'watches') return;
    setWatches(true);
    p.delete('panel');
    takeMarked(p);
    go(`/browser${p.size ? `?${p}` : ''}`, true);
  }, [search]);
  return watches ? <WatchesPage /> : <NotHere />;
}

export function BrowserPage() {
  return ownBrowserHere() ? <OwnBrowser /> : <Elsewhere />;
}

/** The heading follows the tab column as it resizes. When folded, keep New tab within reach. */
function BarLead({ open, onNew }: { open: boolean; onNew: () => void }) {
  const { width } = useNavWidth();
  const connected = useApp((s) => s.connected);
  return (
    <div data-nav-head={open || undefined} className={cx('border-r border-line', !open && 'flex h-[46px] shrink-0 items-center gap-1 border-b px-2')} style={open ? { width } : undefined}>
      <h1 data-nav-title={open || undefined} className={open ? 'flex-1' : 'sr-only'}>Browser</h1>
      {open && !connected && (
        <span title="Reconnecting…" className="px-1 text-warn">
          <WifiOff size={15} />
        </span>
      )}
      {!open && (
        <IconButton label={`New tab (${MOD}T)`} onClick={onNew}>
          <Plus size={17} />
        </IconButton>
      )}
      <IconButton label={open ? `Hide tabs (${MOD}B)` : `Show tabs (${MOD}B)`} onClick={() => useUI.getState().set({ sideOpen: !open })}>
        {open ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}
      </IconButton>
    </div>
  );
}

function OwnBrowser() {
  const mobile = useIsMobile();
  const search = useSearch();
  const view = useBrowser((s) => s.views[KEY]);
  const nodes = useBookmarks((s) => s.nodes);
  const sideOpen = useUI((s) => s.sideOpen);
  const run = useAskRun();
  const [error, setError] = useState<string | null>(null);
  // What the right column shows, besides an agent's conversation: a panel, or Ask about the page.
  const [panel, setPanel] = useState<PanelId | null>(() => {
    const p = new URLSearchParams(search).get('panel');
    return isPanel(p) ? p : null;
  });
  const [askOpen, setAskOpen] = useState(false);
  // Mark up: the layer over your own tab's page (BrowserMarkup.tsx).
  const [marking, setMarking] = useState(false);
  // The picture an image tool of the right-click menu works on (ImageTools.tsx).
  const [imageJob, setImageJob] = useState<ImageJob | null>(null);
  // An agent's browser shown in the page's place, with its conversation in the right column.
  const [watching, setWatching] = useState<string | null>(null);
  const [find, setFind] = useState(false);
  const [findTarget,setFindTarget]=useState<string|undefined>();
  const [findTick, setFindTick] = useState(0);
  const [menu, setMenu] = useState(false);
  // A submenu of the menu, shown in its place (null: the main list): Screenshot or PDF.
  const [menuSub, setMenuSub] = useState<'capture' | null>(null);
  const [saving, setSaving] = useState(false);
  // The history's "Clear browsing data…" opens the settings at that section.
  const [clearAt, setClearAt] = useState(false);
  // "Translation settings" in the translate popover opens the settings at its Translation group (a count, so each press scrolls).
  const [translationAt, setTranslationAt] = useState(0);
  // The shield's "Settings" opens the settings at its Ads group, its "Statistics" the ad blocker's panel (counts, so each press does it).
  const [adsAt, setAdsAt] = useState(0);
  const adSettingsAsked = useAdBlockUI((s) => s.settings);
  const adStatsAsked = useAdBlockUI((s) => s.stats);
  const translateAt = useTranslateUI((s) => s.at);
  const settingsAsked = useTranslateUI((s) => s.settings);
  const menuRef = useRef<HTMLButtonElement>(null);
  const address = useRef<HTMLInputElement>(null);
  const live = useRef<LiveViewApi>(null);
  const area = useRef<HTMLDivElement>(null);
  /** The page area and the column beside it: the width split view shares with it. */
  const shared = useRef<HTMLDivElement>(null);
  useAgentsRefresh();

  // Starts your browser (with the tabs it had), opening an address from the page's own (?url=) in a new tab.
  const params = new URLSearchParams(search);
  const urlParam = params.get('url');
  const privateParam = params.get('private') === '1';
  const panelParam = params.get('panel');
  useEffect(() => {
    listenBrowser();
    void loadBookmarks();
    void loadExtensions();
    void loadPrefs();
    void loadBrowser(KEY);
  }, []);
  // Your browser's news (its tabs, pages, pictures) comes to the pages that listen for it.
  useEffect(() => socket.sub(KEY), []);
  useEffect(() => {
    let live = true;
    setError(null);
    // ?private=1 opens a new private tab (at ?url= when given); the parameters go once it is done.
    openBrowsing(privateParam ? undefined : (urlParam ?? undefined)).then(
      async () => {
        if (!urlParam && !privateParam) return;
        if (privateParam) await newTab(urlParam ?? undefined, { private: true });
        const p = new URLSearchParams(window.location.search);
        p.delete('url');
        p.delete('private');
        go(`/browser${p.size ? `?${p}` : ''}`, true);
      },
      (e) => live && setError(e instanceof Error ? e.message : String(e)),
    );
    return () => {
      live = false;
    };
  }, [urlParam, privateParam]);
  useEffect(() => {
    if (!isPanel(panelParam)) return;
    setAskOpen(false);
    setPanel(panelParam);
    // The address's ?panel= is used up: the same one asked again (from the search box, say) opens it again.
    const p = new URLSearchParams(window.location.search);
    // AI chats: the one asked for (?chat=), else the list.
    if (panelParam === 'chats') showChat(Number(new URLSearchParams(search).get('chat')) || null);
    p.delete('panel');
    p.delete('chat');
    takeMarked(p);
    go(`/browser${p.size ? `?${p}` : ''}`, true);
  }, [panelParam]);

  // Closed under you (its last tab, or you closed it elsewhere): started again, a few times at most.
  const restarts = useRef(0);
  useEffect(() => {
    if (view?.open) restarts.current = 0;
    else if (view && !error && restarts.current < 3) {
      restarts.current++;
      openBrowsing().catch((e) => setError(e instanceof Error ? e.message : String(e)));
    }
  }, [view?.open, error]); // eslint-disable-line react-hooks/exhaustive-deps

  const tab = activeTab(view);
  useEffect(()=>setFindTarget(undefined),[tab?.id]);
  // Split view: two pages in the page area, or your page beside an agent's (watched with its conversation in the column beside).
  const split = useSplit((s) => s.split);
  const besideAgent = split && 'agent' in split.right ? split.right.agent : null;
  useSplitSync(view, area, shared);
  // While split view is on and two pages and the column don't fit side by side, the column opens over the pages.
  const splitSpace = useSplit((s) => s.room);
  const talk = useSplit((s) => s.talk);
  // Use the actual room beside the resizable tabs, including in a narrow desktop window.
  const narrow = useMediaQuery('(max-width: 419px)');
  const pinned = useExtensions((s) => s.state?.extensions.filter((e) => e.enabled && e.action && e.pinned).length ?? 0);
  const store = tab ? storePage(tab.url) : null;
  const compact = mobile || splitSpace < 880 + pinned * 36 || !!store;
  const short = mobile || splitSpace < 660;
  const sheet = !mobile && splitSpace > 0 && splitSpace < COLUMN_MIN + 320;
  const overSplit = !mobile && !watching && !!split && columnPlace(splitSpace, COLUMN_MIN) === 'sheet';
  const [agentTalk, setAgentTalk] = useState(false);
  // The tab's zoom as the desktop app reports it (100 % until it says otherwise), for the menu's Zoom row.
  const nativeZoom = useTabState((s) => (tab ? s.byTab[tab.id]?.zoom : undefined));
  const zoom=streamedBrowserHere()?tab?.zoom:nativeZoom;
  // Zooms the tab in, out or back to 100 %, and keeps the factor the app answers with.
  const zoomTab = (op: 'in' | 'out' | 'reset') => {
    if (!tab) return;
    if(streamedBrowserHere()){void zoomOwnedTab(tab.id,op);return;}
    void desktopBrowser()?.zoom(tab.id, op).then((z) => useTabState.setState((s) => ({ byTab: { ...s.byTab, [tab.id]: { ...s.byTab[tab.id], zoom: z } } })));
  };
  const canZoom = !!tab && (!!desktopBrowser()?.zoom||streamedBrowserHere());
  // The home page (Browser settings), for the Home button.
  const home = usePrefs((s) => s.prefs?.home);
  const native = isNative(view);
  const marked = useMemo(() => (tab?.url ? nodes.filter((n) => n.url === tab.url) : []), [nodes, tab?.url]);
  const canHand = !!tab && /^https?:/i.test(tab.url);
  const canAsk = !!tab && isWebPage(tab.url);
  const prefsNow = usePrefs((s) => s.prefs);
  const priv = !!tab?.private;
  // Another tab, or none: what was marked is not there.
  useEffect(() => setMarking(false), [tab?.id]);
  // Saved passwords (desktop app, this computer): the list, each tab's sign-in fields and the bar's questions, while the page is open.
  usePasswordsLive(passwordsHere());
  const pwPending = usePasswords((s) => (tab && !priv ? s.pending.find((p) => p.target === tab.id) : undefined));
  const pwVault = usePasswords((s) => s.vault);
  useEffect(() => {
    if (tab && !priv) void loadTabFields(tab.id);
  }, [tab?.id, priv]);
  // Asking about a page is for tabs agents can get: not a private one (its column closes), nor is Download everything or Change this site.
  useEffect(() => {
    if (priv) (setAskOpen(false), setImageJob((prev) => (discardJob(prev), null)), setPanel((p) => (p === 'grab' || p === 'tweak' ? null : p)));
  }, [priv]);
  // The sheet's list goes with it: nothing more is asked of its files.
  useEffect(() => {
    if (panel !== 'grab') closeList();
  }, [panel]);
  const rewritten = isRewritten(tab);
  const canReader = !!tab && canHand && !!(tab.readerable || tab.reader);
  const capture = !!desktopBrowser()?.capture || streamedBrowserHere();
  const savePdf = !!desktopBrowser()?.savePdf || streamedBrowserHere();
  // How many highlights this page has (the Highlights item of the menu says it).
  const pageMarks = usePageHighlights(tab?.url);
  // How many pages wait on your Read later list (its item in the menu says it; the tab column loads the list, or the menu when it opens).
  const laterWaiting = useLater((s) => s.items.filter((n) => n.readAt === undefined).length);
  const watchCount = useWatches((s) => s.active);
  useEffect(() => {
    if (menu && !useLater.getState().loaded) void loadLater();
    if (menu) void loadWatches();
  }, [menu]);

  // Without a native page, the picture is laid out for the room it has here (as the page does when a phone drives).
  const latest = useRef({ native, open: !!view?.open, watching });
  latest.current = { native, open: !!view?.open, watching };
  const sent = useRef('');
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    let t = 0;
    const send = () => {
      const l = latest.current;
      if (l.native || streamedBrowserHere() || !l.open || l.watching) return;
      const w = Math.floor(el.clientWidth);
      const h = Math.floor(el.clientHeight);
      const scale = Math.min(2, window.devicePixelRatio || 1);
      const id = `${w}x${h}@${scale}`;
      if (w < 120 || h < 120 || id === sent.current) return;
      sent.current = id;
      void post(`/api/browser/sessions/${enc(KEY)}/fit`, { w, h, scale }).catch(() => (sent.current = ''));
    };
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(send, 300);
    });
    ro.observe(el);
    t = window.setTimeout(send, 300);
    return () => {
      window.clearTimeout(t);
      ro.disconnect();
    };
  }, [view?.open, native, watching, error]);

  // The offer to bring in the other browsers' bookmarks and history, made once on a computer's desktop app: the names it holds, decided
  // when it first shows (and kept for this visit until it is answered).
  const prefs = usePrefs((s) => s.prefs);
  const [offer, setOffer] = useState<string[] | null>(null);
  const tourIsOpen = useTourOpen();
  const offerable = DESKTOP_APP && !machineId && !!prefs && !prefs.importOffered && !watching && !tourOpen();
  const offerAsked = useRef(false);
  useEffect(() => {
    if (!offerable || offerAsked.current) return;
    offerAsked.current = true;
    void loadBrowsers().then((rows) => {
      if (!rows.length || latest.current.watching || tourOpen()) return;
      setOffer([...new Set(rows.map((r) => r.browser))]);
      void savePrefs({ importOffered: true });
    });
  }, [offerable]);

  // The offer to make Hydor the default browser: the page was used today (one day's use is noted once its first web page is
  // there), and once the rule says so (three days within thirty, another browser the system's default; shared/default-offer.ts)
  // it is held for this visit until answered, and waits its turn in the queue of bars (bars.ts).
  const dflt = useDefaultBrowserState();
  const [askDefault, setAskDefault] = useState(false);
  const usedNoted = useRef(false);
  const defaultShown = useRef(false);
  const onWebPage = isWebPage(tab?.url);
  useEffect(() => {
    if (!DESKTOP_APP || machineId || usedNoted.current || !onWebPage) return;
    usedNoted.current = true;
    void noteDefaultOffer('use').then(() => loadPrefs());
  }, [onWebPage]);
  useEffect(() => {
    if (askDefault || !DESKTOP_APP || machineId || !prefs || !dflt?.can || !usedNoted.current) return;
    if (shouldOfferDefault(prefs, dflt.state, Date.now())) setAskDefault(true);
  }, [prefs, dflt, askDefault]);
  // It was made the default (in the system's own settings, or with Make default): nothing more to ask.
  useEffect(() => {
    if (dflt?.state === 'yes') setAskDefault(false);
  }, [dflt?.state]);

  const openPanel = (p: PanelId | null) => {
    setAskOpen(false);
    if (p) useTabPick.setState({ open: false });
    if (p) setImageJob((prev) => (discardJob(prev), null));
    setPanel(p);
  };
  const togglePanel = (p: PanelId) => (setClearAt(false), setTranslationAt(0), setAdsAt(0), openPanel(panel === p ? null : p));
  // The translate popover's "Translation settings".
  const askedBefore = useRef(settingsAsked);
  useEffect(() => {
    if (!settingsAsked || settingsAsked === askedBefore.current) return;
    askedBefore.current = settingsAsked;
    setClearAt(false);
    setAdsAt(0);
    setTranslationAt(settingsAsked);
    openPanel('settings');
  }, [settingsAsked]); // eslint-disable-line react-hooks/exhaustive-deps
  const adSettingsBefore = useRef(adSettingsAsked);
  useEffect(() => {
    if (!adSettingsAsked || adSettingsAsked === adSettingsBefore.current) return;
    adSettingsBefore.current = adSettingsAsked;
    setClearAt(false);
    setTranslationAt(0);
    setAdsAt(adSettingsAsked);
    openPanel('settings');
  }, [adSettingsAsked]); // eslint-disable-line react-hooks/exhaustive-deps
  const adStatsBefore = useRef(adStatsAsked);
  useEffect(() => {
    if (!adStatsAsked || adStatsAsked === adStatsBefore.current) return;
    adStatsBefore.current = adStatsAsked;
    openPanel('adblock');
  }, [adStatsAsked]); // eslint-disable-line react-hooks/exhaustive-deps
  // The padlock's Change this site… (and Change the words, Write it again) opens its column.
  const tweakPress = useTweakUI((s) => s.at);
  const tweakBefore = useRef(tweakPress);
  useEffect(() => {
    if (tweakPress === tweakBefore.current) return;
    tweakBefore.current = tweakPress;
    setClearAt(false);
    openPanel('tweak');
  }, [tweakPress]); // eslint-disable-line react-hooks/exhaustive-deps
  // The address bar's Paper chip opens the Paper panel, and closes it when pressed again on the same page.
  const paperPress = usePaperUI((s) => s.at);
  const paperPage = usePaperUI((s) => s.page);
  const paperBefore = useRef({ at: paperPress, page: paperPage });
  useEffect(() => {
    const was = paperBefore.current;
    if (paperPress === was.at) return;
    paperBefore.current = { at: paperPress, page: paperPage };
    setClearAt(false);
    openPanel(panel === 'paper' && was.page === paperPage ? null : 'paper');
  }, [paperPress]); // eslint-disable-line react-hooks/exhaustive-deps
  // Check claims (the page's right-click menu, reader view's Aa panel) and Show this check on an underline open its column.
  const claimsPress = useClaimsUI((s) => s.at);
  const claimsBefore = useRef(claimsPress);
  useEffect(() => {
    if (claimsPress === claimsBefore.current) return;
    claimsBefore.current = claimsPress;
    setClearAt(false);
    setImageJob((prev) => (discardJob(prev), null));
    openPanel('claims');
  }, [claimsPress]); // eslint-disable-line react-hooks/exhaustive-deps
  // Fill this form (the address bar's chip, or the right-click menu) opens its column beside the page.
  const formsPress = useFormsUI((s) => s.at);
  const formsBefore = useRef(formsPress);
  useEffect(() => {
    if (formsPress === formsBefore.current) return;
    formsBefore.current = formsPress;
    setClearAt(false);
    setImageJob((prev) => (discardJob(prev), null));
    setAskOpen(false);
    useTabPick.setState({ open: false });
    openPanel('forms');
  }, [formsPress]); // eslint-disable-line react-hooks/exhaustive-deps
  // You've seen this before (the address bar's chip) opens its column beside the page.
  const seenPress = useSeenUI((s) => s.at);
  const seenBefore = useRef(seenPress);
  useEffect(() => {
    if (seenPress === seenBefore.current) return;
    seenBefore.current = seenPress;
    setClearAt(false);
    setImageJob((prev) => (discardJob(prev), null));
    setAskOpen(false);
    useTabPick.setState({ open: false });
    openPanel('seen');
  }, [seenPress]); // eslint-disable-line react-hooks/exhaustive-deps
  // The AI chats are in the menu once a site keeps its chats, or some are kept.
  const hasChats = useAiSites((s) => !!s.status && (s.status.chats > 0 || s.status.sites.some((x) => x.keep)));
  useEffect(() => {
    listenAiChats();
    void loadAiSites();
  }, []);
  // Add what Hydor knows opens its column (the chip closes it again; the right-click item only opens it).
  const givePress = useGiveUI((s) => s.at);
  const giveBefore = useRef(givePress);
  useEffect(() => {
    if (givePress === giveBefore.current) return;
    giveBefore.current = givePress;
    setClearAt(false);
    openPanel(panel === 'give' && useGiveUI.getState().toggle ? null : 'give');
  }, [givePress]); // eslint-disable-line react-hooks/exhaustive-deps
  // Check this product (the price chip's popover, the page's right-click menu) opens its column.
  const checkPress = useCheckUI((s) => s.at);
  const checkBefore = useRef(checkPress);
  useEffect(() => {
    if (checkPress === checkBefore.current) return;
    checkBefore.current = checkPress;
    setClearAt(false);
    setImageJob((prev) => (discardJob(prev), null));
    openPanel('check');
  }, [checkPress]); // eslint-disable-line react-hooks/exhaustive-deps
  // Quiz me on this page (the right-click menu, the reader's Aa panel) and Make cards (highlights) open the Quiz column.
  const quizPress = useQuizUI((s) => s.at);
  const quizBefore = useRef(quizPress);
  useEffect(() => {
    if (quizPress === quizBefore.current) return;
    quizBefore.current = quizPress;
    setClearAt(false);
    setImageJob((prev) => (discardJob(prev), null));
    openPanel('quiz');
  }, [quizPress]); // eslint-disable-line react-hooks/exhaustive-deps
  // Ask about several tabs takes the column beside the page from a panel or the question about one page.
  const tabsAsk = useTabPick((s) => s.open);
  useEffect(() => {
    if (!tabsAsk) return;
    setPanel(null);
    setImageJob((prev) => (discardJob(prev), null));
    setAskOpen(false);
  }, [tabsAsk]);
  // Split view just opened and the column that was there does not fit beside it: it closes rather than cover the two pages.
  const hadSplit = useRef(!!split);
  useEffect(() => {
    const opened = !!split && !hadSplit.current;
    hadSplit.current = !!split;
    if (!opened || mobile || columnPlace(useSplit.getState().room, COLUMN_MIN) !== 'sheet') return;
    openPanel(null);
    setImageJob((prev) => (discardJob(prev), null));
    setAskOpen(false);
    clearPick();
  }, [!!split]); // eslint-disable-line react-hooks/exhaustive-deps
  const openAsk = () => {
    if (tab?.private) return;
    useTabPick.setState({ open: false });
    setPanel(null);
    setImageJob((prev) => (discardJob(prev), null));
    setAskOpen(true);
  };
  // Ask about this paper: the Ask box, with the paper to go with the question as a file. Nothing is sent until you ask.
  const askPaper = (t: BrowserTab, title: string) => {
    forgetAsk(t.id);
    pickForAsk(t.id, { text: '', url: t.url, paper: { title } });
    openAsk();
  };
  const leave = () => {
    setAgentTalk(false);
    setWatching(null);
  };
  const watch = (key: string) => {
    setWatching(key);
    setFindTarget(undefined);
    setAgentTalk(false);
    setFind(false);
  };
  // An agent has the tab now: its browser shows in the page's place.
  const started = (key: string) => {
    watch(key);
    for (const ms of [600, 2000, 5000]) window.setTimeout(() => void loadAgentBrowsers(), ms);
  };
  // Ask about the page (or, with Do picked in Ask, have it done there): its column opens with the request already on its way.
  const askAbout = (q: string, mode: AskMode) => {
    if (!tab || tab.private) return;
    openAsk();
    if (mode === 'do') void doOnTab(tab, q).then((key) => key && started(key));
    else void askAboutTab(tab, q, run);
  };
  const star = () => tab && void toggleBookmark(tab.url, tab.title, marked);
  const where = useSavePlace();
  // The project Save uses, for the page's right-click menu (its listener is set up once).
  const whereRef = useRef(where);
  whereRef.current = where;
  const save = async () => {
    if (!tab || saving) return;
    setSaving(true);
    try {
      const { place, name } = where;
      const dir = await folderStill(where);
      const r = await post<{ id?: string; page?: { id: string } }>(`/api/browser/browsing/tabs/${enc(tab.id)}/save-page`, { space: place.space });
      const id = r.page?.id ?? r.id;
      // The page is saved at the top of the project's folder: its file then moves into the folder picked. Should that fail, it is saved all the same.
      let into: string | null = null;
      if (dir && id) {
        try {
          await patch(`/api/pages/${enc(id)}`, { space: place.space, dir });
          into = basename(dir);
        } catch (e) {
          toastError(e);
        }
      }
      useToasts.getState().push('ok', into ? tr(`Saved to ${into}`) : name ? tr(`Saved to ${name}’s files`) : tr('Saved. Pick a project beside Save to keep copies in its files.'), id ? { label: 'Open', run: () => go(`/pages/${id}`) } : undefined);
    } catch (e) {
      toastError(e);
    } finally {
      setSaving(false);
    }
  };

  // Keys: while the app's own page has the focus here, and, in the desktop app, the ones a native page passes on to it
  // (a native page takes keys itself, so it tells the app which shortcuts it saw).
  const st = useRef({ view, find, watching, star: () => {}, leave: () => {}, openPanel: (_p: PanelId) => {} });
  st.current = { view, find, watching, star, leave, openPanel };
  useEffect(() => {
    // Returns whether the key was a shortcut of this page.
    const run = (k: { key: string; mod: boolean; alt: boolean; shift: boolean; ctrl: boolean; meta: boolean }, typing: boolean, fromPage: boolean, paneTarget?:string): boolean => {
      const s = st.current;
      if (s.watching) {
        // Esc leaves an agent's browser (not while a dialog is open: it closes that).
        if (k.key === 'Escape' && !typing && !fromPage && !document.querySelector('[aria-modal]')) return (s.leave(), true);
        return false;
      }
      const key = k.key.toLowerCase();
      const active = activeTab(s.view);
      // A native page that was typed in has the keys: this page takes them back for the address bar or the find bar
      // (window.focus() cannot take them from another page in the window; an older app has nothing else).
      const own = () => {
        if (!fromPage) return;
        const d = desktopBrowser();
        if (d?.focusApp) void d.focusApp();
        else window.focus();
      };
      if (k.mod && !k.alt && !k.shift && key === 't') {
        own();
        void newTab().then(() => address.current?.focus());
      } else if (k.mod && !k.alt && k.shift && key === 'n') {
        // A new private tab, as in other browsers.
        own();
        void newTab(undefined, { private: true }).then(() => address.current?.focus());
      } else if (k.mod && !k.alt && !k.shift && key === 'w' && active) {
        void closeTab(active.id);
      } else if (k.mod && !k.alt && !k.shift && key === 'l') {
        own();
        address.current?.focus();
        address.current?.select();
      } else if ((k.mod && !k.alt && !k.shift && key === 'r') || (k.key === 'F5' && fromPage)) {
        void navigate('reload');
      } else if(streamedBrowserHere()&&active&&k.mod&&!k.alt&&['=','+','-','_','0'].includes(key)){
        void zoomOwnedTab(paneTarget??active.id,key==='0'?'reset':key==='-'||key==='_'?'out':'in');
      } else if (k.mod && !k.alt && !k.shift && key === 'f') {
        own();
        setFindTarget(paneTarget);
        setFind(true);
        setFindTick((n) => n + 1);
      } else if (k.ctrl && !k.alt && !k.meta && k.key === 'Tab' && s.view?.tabs.length) {
        // The next tab, or the one before (Shift), round the column.
        const tabs = s.view.tabs;
        const at = tabs.findIndex((t) => t.active);
        void switchTab(tabs[(Math.max(0, at) + (k.shift ? -1 : 1) + tabs.length) % tabs.length].id);
      } else if (k.mod && !k.alt && !k.shift && /^[1-9]$/.test(k.key) && s.view?.tabs.length) {
        // 1 to 8: that tab; 9: the last, as in other browsers.
        const tabs = s.view.tabs;
        const t = k.key === '9' ? tabs[tabs.length - 1] : tabs[Number(k.key) - 1];
        if (t) void switchTab(t.id);
      } else if (k.mod && !k.alt && !k.shift && key === 'd') {
        s.star();
      } else if (k.mod && !k.alt && !k.shift && key === 'h') {
        s.openPanel('history');
      } else if (k.mod && !k.alt && !k.shift && key === 'j') {
        s.openPanel('downloads');
      } else if (fromPage && k.mod && !k.alt && !k.shift && key === 'b') {
        // Typed in a native page (the app's own page does not see it): the shell's own Ctrl+B, for the tab column.
        useUI.getState().set({ sideOpen: !useUI.getState().sideOpen });
      } else if (k.mod && !k.alt && k.shift && key === 't') {
        void reopenClosed();
      } else if (k.mod && !k.alt && !k.shift && key === 'p' && active && canPrintTab()) {
        void printTab(paneTarget??active.id);
      } else if (k.mod && !k.alt && k.shift && (key === 'delete' || key === 'backspace')) {
        setClearAt(true);
        s.openPanel('settings');
      } else if (k.alt && !k.ctrl && !k.meta && !typing && (k.key === 'ArrowLeft' || k.key === 'ArrowRight')) {
        void navigate(k.key === 'ArrowLeft' ? 'back' : 'forward');
      } else if (fromPage && k.meta && !k.alt && !k.ctrl && (k.key === '[' || k.key === ']')) {
        void navigate(k.key === '[' ? 'back' : 'forward');
      } else if (k.key === 'Escape' && s.find && !typing) setFind(false);
      else return false;
      return true;
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      const pane=t?.closest<HTMLElement>('[data-browser-live]');
      if(pane&&pane.dataset.browserKey!==KEY)return;
      const paneTarget=pane?.dataset.browserTab;
      if(paneTarget&&!st.current.view?.tabs.some(tab=>tab.id===paneTarget))return;
      // F5 and ⌘[ ⌘] stay the app's own page's here: they are shortcuts only when a native page passed them on.
      if (run({ key: e.key, mod: (e.ctrlKey || e.metaKey) && !e.altKey, alt: e.altKey, shift: e.shiftKey, ctrl: e.ctrlKey, meta: e.metaKey }, typing, false, paneTarget)) { e.preventDefault(); e.stopPropagation(); }
    };
    // A streamed page keeps ordinary editing keys; app shortcuts must run before its input relay stops bubbling.
    const fromLive = (e: KeyboardEvent) => { if (e.target instanceof Element && e.target.closest('[data-browser-live]')) onKey(e); };
    window.addEventListener('keydown', fromLive, true);
    document.addEventListener('keydown', onKey);
    const off = desktopBrowser()?.onKey((k) => void run({ key: k.key, mod: (k.ctrl || k.meta) && !k.alt, alt: k.alt, shift: k.shift, ctrl: k.ctrl, meta: k.meta }, false, true));
    return () => {
      window.removeEventListener('keydown', fromLive, true);
      document.removeEventListener('keydown', onKey);
      off?.();
    };
  }, []);

  // What a page's right-click menu asks: Ask an agent about the selection or a picture (Ask opens beside the page with it), Bookmark this page, Read later, and Save image (to the project Save uses).
  useEffect(
    () =>
      listenTabs((c) => {
        if (c.cmd === 'ask') {
          const t = c.target ? useBrowser.getState().views[KEY]?.tabs.find(tab=>tab.id===c.target) : activeTab(st.current.view);
          // Agents never get private tabs.
          if (!t || t.private) return;
          pickForAsk(t.id, { text: c.text, url: c.url });
          setPanel(null);
          setImageJob((prev) => (discardJob(prev), null));
          setAskOpen(true);
        } else if (c.cmd === 'ai-give') {
          const t = activeTab(st.current.view);
          if (t && !t.private && t.id === c.target) openGive(t.id);
        } else if (c.cmd === 'bookmark') {
          if (!useBookmarks.getState().nodes.some((n) => n.url === c.url)) void addBookmark({ title: c.title || c.url, url: c.url, parent: 'bar' });
        } else if (c.cmd === 'later') {
          void addLater(c.url, c.title || c.url);
        } else if (c.cmd === 'watch') {
          const t = activeTab(st.current.view);
          // A private tab is never watched (the desktop app has no such items there either).
          if (!t || t.private) return;
          startWatch(c);
          setImageJob((prev) => (discardJob(prev), null));
          setAskOpen(false);
          setPanel('watches');
        } else if (c.cmd === 'check-product') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          // Nothing of a private tab is read or sent (the desktop app has no such item there either).
          if (t && !t.private) pressCheck(t.id);
        } else if (c.cmd === 'check-claims') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          // Nothing of a private tab is read or sent (the desktop app has no such item there either).
          if (t && !t.private) void pressClaims(t.id);
        } else if (c.cmd === 'show-claim') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          if (t && !t.private) showClaim(t.id, c.id);
        } else if (c.cmd === 'grab') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          // A private tab downloads nothing in one go (the desktop app has no such item there either).
          if (!t || t.private) return;
          void listFilesOf(t.id);
          setImageJob((prev) => (discardJob(prev), null));
          setAskOpen(false);
          useTabPick.setState({ open: false });
          setPanel('grab');
        } else if (c.cmd === 'fill-form') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          // Nothing of a private tab is read (the desktop app has no such item there either).
          if (!t || t.private) return;
          pressForms(t.id, { x: c.x, y: c.y });
        } else if (c.cmd === 'save-image') {
          void keepPicture(c, whereRef.current);
        } else if (c.cmd === 'ask-image') {
          const t = activeTab(st.current.view);
          if (!t || t.private) return;
          pickForAsk(t.id, { text: '', url: c.url, image: { path: c.path, name: c.name } });
          setPanel(null);
          setImageJob((prev) => (discardJob(prev), null));
          setAskOpen(true);
        } else if (c.cmd === 'image-tool') {
          const t = activeTab(st.current.view);
          // Nothing of a private tab is read or sent anywhere (the desktop app has no such items there either).
          if (!t || t.private) return;
          setImageJob((prev) => (discardJob(prev), { n: (prev?.n ?? 0) + 1, tool: c.tool, path: c.path, name: c.name, url: c.url, hints: [t.lang, LOCALE].filter((h): h is string => !!h) }));
          setPanel(null);
          setAskOpen(false);
          useTabPick.setState({ open: false });
        } else if (c.cmd === 'picture-failed') {
          toastError(new Error(c.message));
        } else if (c.cmd === 'highlight') {
          void highlightSelection(c.target);
        } else if (c.cmd === 'unhighlight') {
          void deleteHighlight(c.id);
        } else if (c.cmd === 'open-private') {
          void newTab(c.url, { private: true });
        } else if (c.cmd === 'translate') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          if (t) togglePageTranslation(t);
        } else if (c.cmd === 'show-original') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          if (t) showPageOriginal(t);
        } else if (c.cmd === 'simplify') {
          // The levels, under the address bar (the desktop menu has no submenus).
          openChip('simplify');
        } else if (c.cmd === 'quiz') {
          const t = st.current.view?.tabs.find((x) => x.id === c.target);
          // Nothing of a private tab is read or sent (the desktop app has no such item there either).
          if (t && !t.private) pressQuiz(t);
        } else if (c.cmd === 'translate-text') {
          openTranslateText(c.text, c.url);
        } else if (c.cmd === 'serp-site') {
          void serpSiteCommand(c.site, c.mode);
        }
      }),
    [],
  );

  const [adding, setAdding] = useState(false);
  const closeFind = () => {
    setFind(false);
  };

  if (error) {
    return (
      <div className="relative flex h-full items-center justify-center">
        <SidebarCorner />
        <Empty icon={<Globe size={20} />} title="The browser did not start">
          {error}
          <div className="mt-4 flex justify-center gap-2">
            <Button size="sm" variant="primary" onClick={() => (setError(null), openBrowsing().catch((e) => setError(e instanceof Error ? e.message : String(e))))}>
              Try again
            </Button>
            <Button size="sm" onClick={() => go('/settings?s=browser')}>
              Browser settings
            </Button>
          </div>
        </Empty>
      </div>
    );
  }
  if (!view?.open) {
    return (
      <div className="relative flex h-full items-center justify-center">
        <SidebarCorner />
        <Throbber size={30} />
      </div>
    );
  }

  const menuItems = (
    <>
      {short && (
        <>
          {narrow && (
            <MenuItem icon={<ArrowLeft size={14} />} disabled={tab?.canGoBack === false} onClick={() => (setMenu(false), void navigate('back'))}>
              Back
            </MenuItem>
          )}
          <MenuItem icon={<ArrowRight size={14} />} disabled={tab?.canGoForward === false} onClick={() => (setMenu(false), void navigate('forward'))}>
            Forward
          </MenuItem>
          <MenuItem icon={tab?.loading ? <X size={14} /> : <RotateCw size={14} />} onClick={() => (setMenu(false), void navigate(tab?.loading ? 'stop' : 'reload'))}>
            {tab?.loading ? 'Stop' : 'Reload'}
          </MenuItem>
          <MenuItem icon={<Home size={14} />} disabled={!home} onClick={() => (setMenu(false), home && void goTo(home, { tab: tab?.id }))}>
            Home
          </MenuItem>
          <MenuItem icon={<Star size={14} />} disabled={!tab || !isWebPage(tab.url)} onClick={() => (setMenu(false), star())}>
            {marked.length ? 'Remove the bookmark' : 'Bookmark this page'}
          </MenuItem>
          <MenuItem icon={<BookmarkPlus size={14} />} disabled={!canAsk} onClick={() => (setMenu(false), void save())}>
            Save
          </MenuItem>
          <MenuItem icon={<MessageSquare size={14} />} disabled={!canAsk || priv} onClick={() => (setMenu(false), openAsk())}>
            Ask
          </MenuItem>
          {store && (
            <MenuItem icon={<Puzzle size={14} />} onClick={() => (setMenu(false), void addFromStore(store))}>
              Add to Hydor
            </MenuItem>
          )}
          <MenuSep />
        </>
      )}
      <MenuItem icon={<VenetianMask size={14} />} hint={mobile ? undefined : <Kbd>{MOD === '⌘' ? '⇧⌘N' : 'Ctrl+Shift+N'}</Kbd>} onClick={() => (setMenu(false), void newTab(undefined, { private: true }).then(() => address.current?.focus()))}>
        New private tab
      </MenuItem>
      <MenuSep />
      <MenuItem
        icon={<Search size={14} />}
        hint={mobile ? undefined : <Kbd>{MOD}F</Kbd>}
        onClick={() => {
          setMenu(false);
          setFindTarget(undefined);
          setFind(true);
          setFindTick((n) => n + 1);
        }}
      >
        Find in page
      </MenuItem>
      <MenuItem icon={<Languages size={14} />} disabled={!tab || !canHand} onClick={() => (setMenu(false), tab && (rewritten ? showPageOriginal(tab) : openTranslatePopover(tab, prefsNow)))}>
        {rewritten ? 'Show original' : 'Translate page…'}
      </MenuItem>
      <MenuItem icon={<BookOpenText size={14} />} checked={!!tab?.reader} disabled={!canReader} onClick={() => (setMenu(false), tab && void setReader(tab.id, !tab.reader))}>
        Reader view
      </MenuItem>
      <MenuItem icon={<Moon size={14} />} checked={!!prefsNow?.darkPages} disabled={!prefsNow} onClick={() => (setMenu(false), void savePrefs({ darkPages: !prefsNow?.darkPages }))}>
        Dark pages
      </MenuItem>
      {/* The menu stays open while you zoom, so you can press + or − again. */}
      <div role="group" aria-label="Zoom" className="flex h-8.5 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13.5px] text-fg">
        <ZoomIn size={14} />
        <span>Zoom</span>
        <span className="flex-1" />
        <IconButton size="sm" label={`Zoom out (${MOD}−)`} disabled={!canZoom} onClick={() => zoomTab('out')}>
          <Minus size={14} />
        </IconButton>
        <button
          title={`Reset zoom (${MOD}0)`}
          aria-label="Reset zoom"
          disabled={!canZoom}
          onClick={() => zoomTab('reset')}
          className="tnum flex h-7 min-w-12 items-center justify-center rounded-lg px-1.5 text-[12.5px] text-fg-2 transition-colors hover:bg-bg-2 hover:text-fg disabled:pointer-events-none disabled:opacity-40"
        >
          {zoom ? zoomPercent(zoom) : 100}%
        </button>
        <IconButton size="sm" label={`Zoom in (${MOD}+)`} disabled={!canZoom} onClick={() => zoomTab('in')}>
          <Plus size={14} />
        </IconButton>
      </div>
      <MenuSep />
      <MenuItem icon={<Printer size={14} />} disabled={!tab || !canHand || !canPrintTab()} hint={mobile ? undefined : <Kbd>{MOD}P</Kbd>} onClick={() => (setMenu(false), tab && void printTab(tab.id))}>
        Print…
      </MenuItem>
      <MenuItem icon={<Camera size={14} />} submenu disabled={!tab || !canAsk || (!capture && !savePdf)} onClick={() => setMenuSub('capture')}>
        Screenshot or PDF
      </MenuItem>
      <MenuSep />
      {/* Your lists, each a panel in the column beside the page. */}
      <MenuItem icon={<History size={14} />} checked={panel === 'history'} hint={mobile ? undefined : <Kbd>{MOD}H</Kbd>} onClick={() => (setMenu(false), togglePanel('history'))}>
        History
      </MenuItem>
      <MenuItem icon={<Download size={14} />} checked={panel === 'downloads'} hint={view.downloads.length ? String(view.downloads.length) : mobile ? undefined : <Kbd>{MOD}J</Kbd>} onClick={() => (setMenu(false), togglePanel('downloads'))}>
        Downloads
      </MenuItem>
      <MenuItem icon={<Bookmark size={14} />} checked={panel === 'bookmarks'} onClick={() => (setMenu(false), togglePanel('bookmarks'))}>
        Bookmarks
      </MenuItem>
      {/* The list itself: its panel's Add this page (and a page's right-click menu) set the page you are on aside. */}
      <MenuItem icon={<Clock size={14} />} checked={panel === 'later'} hint={laterWaiting ? String(laterWaiting) : undefined} onClick={() => (setMenu(false), togglePanel('later'))}>
        Read later
      </MenuItem>
      <MenuItem icon={<Highlighter size={14} />} checked={panel === 'highlights'} hint={pageMarks?.length ? String(pageMarks.length) : undefined} onClick={() => (setMenu(false), togglePanel('highlights'))}>
        Highlights
      </MenuItem>
      <MenuItem icon={<BellRing size={14} />} checked={panel === 'watches'} hint={watchCount ? String(watchCount) : undefined} onClick={() => (setMenu(false), endForm(), togglePanel('watches'))}>
        Watches
      </MenuItem>
      {/* Once a site keeps its chats, or some are kept (an export brought in). */}
      {hasChats && (
        <MenuItem icon={<BotMessageSquare size={14} />} checked={panel === 'chats'} onClick={() => (setMenu(false), showChat(null), togglePanel('chats'))}>
          AI chats
        </MenuItem>
      )}
      <MenuSep />
      {/* The browser itself. Import bookmarks and history is in the Bookmarks and History panels (and at /browser?panel=import). */}
      {passwordsHere() && (
        <MenuItem icon={<KeyRound size={14} />} checked={panel === 'passwords'} onClick={() => (setMenu(false), togglePanel('passwords'))}>
          Passwords
        </MenuItem>
      )}
      <MenuItem icon={<Puzzle size={14} />} checked={panel === 'extensions'} onClick={() => (setMenu(false), togglePanel('extensions'))}>
        Extensions
      </MenuItem>
      <MenuItem icon={<ShieldQuestion size={14} />} checked={panel === 'permissions'} onClick={() => (setMenu(false), togglePanel('permissions'))}>
        Site permissions
      </MenuItem>
      <MenuItem icon={<Settings size={14} />} checked={panel === 'settings'} onClick={() => (setMenu(false), togglePanel('settings'))}>
        Settings
      </MenuItem>
      <MenuItem icon={<Keyboard size={14} />} checked={panel === 'shortcuts'} onClick={() => (setMenu(false), togglePanel('shortcuts'))}>
        Keyboard shortcuts
      </MenuItem>
    </>
  );
  // Screenshot or PDF: the page kept as a file, in the menu's place.
  const captureItems = (
    <>
      <MenuBack onClick={() => setMenuSub(null)}>Screenshot or PDF</MenuBack>
      <MenuItem icon={<Camera size={14} />} disabled={!tab || !canAsk || !capture} onClick={() => (setMenu(false), tab && void screenshotTab(tab.id, false))}>
        Screenshot of what you see
      </MenuItem>
      <MenuItem icon={<Scan size={14} />} disabled={!tab || !canAsk || !capture} onClick={() => (setMenu(false), tab && void screenshotTab(tab.id, true))}>
        Screenshot of the whole page
      </MenuItem>
      <MenuItem icon={<FileDown size={14} />} disabled={!tab || !canAsk || !savePdf} onClick={() => (setMenu(false), tab && void savePageAsPdf(tab.id))}>
        Save as PDF…
      </MenuItem>
    </>
  );

  const menuButton = (
    <IconButton ref={menuRef} label="Menu" active={menu} onClick={() => (setMenuSub(null), setMenu((m) => !m))}>
      <span className="relative flex">
        <Ellipsis size={18} />
        {/* A page with highlights of yours: a small yellow mark; the menu's Highlights says how many. */}
        {!!pageMarks?.length && <span aria-hidden className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-warn" />}
      </span>
    </IconButton>
  );

  // The right column: an agent's conversation, a panel, or Ask about this page.
  let right: ReactNode = null;
  if (watching && ((!mobile && !sheet) || agentTalk))
    right = <AgentConversation k={watching} inSheet={mobile || sheet} onBack={mobile || sheet ? () => setAgentTalk(false) : leave} />;
  else if (!watching && !panel && imageJob && !priv) {
    right = <ImageToolsPanel key={imageJob.n} job={imageJob} onClose={() => (discardJob(imageJob), setImageJob(null))} />;
  } else if (!watching && panel) {
    const close = () => openPanel(null);
    right =
      panel === 'adblock' ? (
        <AdBlockStatsPanel onClose={close} />
      ) : panel === 'import' ? (
        <ImportPanel onClose={close} />
      ) : panel === 'bookmarks' ? (
        <BookmarksPanel onClose={close} />
      ) : panel === 'later' ? (
        <LaterPanel tab={tab} onClose={close} />
      ) : panel === 'watches' ? (
        <WatchesPanel tab={tab} onClose={close} />
      ) : panel === 'extensions' ? (
        <ExtensionsPanel onClose={close} />
      ) : panel === 'downloads' ? (
        <DownloadsPanel tab={tab} onClose={close} onGrab={(id) => (void listFilesOf(id), openPanel('grab'))} />
      ) : panel === 'grab' ? (
        <GrabPanel tab={tab} onClose={close} onStarted={() => openPanel('downloads')} />
      ) : panel === 'permissions' ? (
        <PermissionsPanel onClose={close} />
      ) : panel === 'highlights' ? (
        <HighlightsPanel tab={tab} onClose={close} />
      ) : panel === 'history' ? (
        <HistoryPanel tab={tab?.id} onClose={close} onClear={() => (setClearAt(true), openPanel('settings'))} />
      ) : panel === 'shortcuts' ? (
        <ShortcutsPanel onClose={close} />
      ) : panel === 'give' ? (
        <GivePanel tab={tab} onClose={close} />
      ) : panel === 'chats' ? (
        <AiChatsPanel onClose={close} />
      ) : panel === 'passwords' ? (
        <PasswordsPanel onClose={close} />
      ) : panel === 'paper' ? (
        <PaperModePanel tab={tab} onAsk={askPaper} onClose={close} />
      ) : panel === 'forms' ? (
        <FormsPanel tab={tab} onClose={close} />
      ) : panel === 'seen' ? (
        <SeenPanel tab={tab} onClose={close} />
      ) : panel === 'check' ? (
        <ShopCheckPanel tab={tab} onClose={close} />
      ) : panel === 'claims' ? (
        <ClaimsPanel tab={tab} onClose={close} />
      ) : panel === 'quiz' ? (
        <QuizPanel tab={tab} onClose={close} />
      ) : panel === 'tweak' ? (
        <TweakPanel tab={tab} onClose={close} />
      ) : (
        <BrowserSettingsPanel focusClear={clearAt} focusTranslation={translationAt} focusAds={adsAt} onClose={close} />
      );
  } else if (!watching && tabsAsk) right = <TabsAskPanel view={view} />;
  else if (!watching && !askOpen && besideAgent && !mobile && (!overSplit || talk))
    // Beside the pages the conversation comes with split view, and its Back leaves it; over them it is opened from the bar.
    right = <AgentConversation k={besideAgent} inSheet={overSplit} onBack={overSplit ? () => useSplit.setState({ talk: false }) : closeSplit} />;
  else if (!watching && askOpen && tab && !priv) right = <BrowserAskPanel tab={tab} onClose={() => setAskOpen(false)} onStarted={started} onWatch={watch} />;
  // On a phone every one of them is a sheet over the page (the panels bring their own).
  const rightIsPanel = !watching && (!!panel || (!!imageJob && !priv));
  const closeRight = () => {
    if (watching) setAgentTalk(false);
    else if (panel) openPanel(null);
    else if (imageJob && !priv) setImageJob((prev) => (discardJob(prev), null));
    else if (tabsAsk) clearPick();
    else if (askOpen) setAskOpen(false);
    else useSplit.setState({ talk: false });
  };

  const showingAsk = askOpen && !panel && !priv;
  const saveButton = <SaveButton where={where} disabled={!canAsk} saving={saving} onSave={() => void save()} />;
  const pageTools = (
    <>
      {canMarkUp() && (
        <IconButton label="Mark up" active={marking} disabled={!canAsk || priv || !!tab?.asleep || !!split} onClick={() => setMarking((m) => !m)}>
          <PenLine size={16} />
        </IconButton>
      )}
      <ExtensionButtons onManage={() => (setClearAt(false), setTranslationAt(0), openPanel('extensions'))} />
      {store && !short && (
        <Button
          size="sm"
          variant="primary"
          icon={<Puzzle size={14} />}
          disabled={adding}
          onClick={async () => {
            setAdding(true);
            await addFromStore(store);
            setAdding(false);
          }}
        >
          Add to Hydor
        </Button>
      )}
    </>
  );
  const agent = watching ?? besideAgent;
  return (
    <div data-i18n="browser" className="flex h-full min-h-0 min-w-0 flex-col bg-bg">
      <div className="flex shrink-0 bg-sidebar">
        {!mobile && <BarLead open={sideOpen} onNew={() => (leave(), void newTab())} />}
        <div className={cx('relative flex min-h-[46px] min-w-0 flex-1 flex-wrap items-center border-b border-line py-1', short ? 'gap-0.5 px-1' : 'gap-1 px-2')}>
          {mobile && <NavButton />}
          {watching ? (
            <AgentBox k={watching} onBack={leave} />
          ) : (
            <>
              {mobile && <TabMenu view={view} onWatch={watch} />}
              {!narrow && (
                <IconButton label="Back" disabled={tab?.canGoBack === false} onClick={() => void navigate('back')}>
                  <ArrowLeft size={17} />
                </IconButton>
              )}
              {!short && (
                <>
                  <IconButton label="Forward" disabled={tab?.canGoForward === false} onClick={() => void navigate('forward')}>
                    <ArrowRight size={17} />
                  </IconButton>
                  <IconButton label={tab?.loading ? 'Stop' : 'Reload'} onClick={() => void navigate(tab?.loading ? 'stop' : 'reload')}>
                    {tab?.loading ? <X size={17} /> : <RotateCw size={16} />}
                  </IconButton>
                  <IconButton label="Home" disabled={!home} onClick={() => home && void goTo(home, { tab: tab?.id })}>
                    <Home size={16} />
                  </IconButton>
                </>
              )}
              <Omnibox
                inputRef={address}
                tab={tab}
                starred={marked.length > 0}
                canStar={canAsk}
                onStar={star}
                compact={compact}
                extraTools={compact && <>{short && saveButton}{pageTools}</>}
                onAskPage={askAbout}
              />
              {!short && saveButton}
              <Button
                size="sm"
                variant={compact ? 'ghost' : 'secondary'}
                icon={<PanelRight size={16} />}
                aria-label="Ask"
                aria-pressed={showingAsk}
                disabled={!tab || priv}
                title={priv ? 'Agents don’t get private tabs' : 'Ask'}
                onClick={() => showingAsk ? setAskOpen(false) : openAsk()}
                className={cx(compact && 'w-8.5 !px-0', showingAsk && '!bg-accent-soft !text-accent')}
              >
                {!compact && 'Ask'}
              </Button>
              {!compact && pageTools}
              {menuButton}
            </>
          )}
          {watching && !compact && <AgentBar k={watching} />}
          <WorkspaceSearch />
        </div>
      </div>
      {agent && (compact || !watching) && (
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-line bg-sidebar px-2 py-1.5">
          <AgentBar k={agent} />
          {(watching ? mobile || sheet : overSplit) && (
            <IconButton label="Show the agent’s conversation" active={watching ? agentTalk : talk} onClick={() => watching ? setAgentTalk(true) : (openPanel(null), useSplit.setState({ talk: true }))}>
              <MessageSquare size={16} />
            </IconButton>
          )}
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        {!mobile && sideOpen && <TabColumn view={view} watching={watching} onWatch={watch} onLeave={leave} />}
        <div ref={shared} className="flex min-w-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">
            <BarQueue
              paused={!!watching || tourIsOpen}
              bars={[
                { id: 'permission', node: view.permission ? <PermissionBar view={view} /> : null },
                { id: 'password', node: pwPending ? <PasswordBar key={pwPending.id} p={pwPending} /> : null },
                { id: 'recovery', node: offersRecovery(pwVault) ? <RecoveryBar v={pwVault!} /> : null },
                {
                  id: 'default-browser',
                  node:
                    askDefault && dflt?.state !== 'yes' ? (
                      <DefaultBrowserBar
                        onNo={() => setAskDefault(false)}
                        onNever={() => (setAskDefault(false), neverAskDefault())}
                      />
                    ) : null,
                },
                { id: 'import', node: offer ? <ImportBar names={offer} onNo={() => setOffer(null)} onImport={() => (setOffer(null), openPanel('import'))} /> : null },
              ]}
              onShow={(id) => {
                // Showing the offer is one of its three asks (counted once a visit, however often it waits behind another bar).
                if (id !== 'default-browser' || defaultShown.current) return;
                defaultShown.current = true;
                void noteDefaultOffer('shown').then(() => loadPrefs());
              }}
            />
            {find && !watching && <FindBar onClose={closeFind} focusTick={findTick} tab={findTarget??tab?.id} native={native} />}
            {watching ? (
              <AgentBody k={watching} onBack={leave} />
            ) : (
              <>
                <div ref={area} className="relative min-h-0 flex-1 bg-bg-1">
                  {split ? (
                    <SplitPages view={view} split={split} area={area} />
                  ) : (
                    <div className="absolute inset-0">
                      {tab?.asleep ? <SleepingPage tab={tab} /> : <PageView ref={live} k={KEY} view={view} driving={view.driver === 'user'} plain fit="fill" className="h-full w-full" />}
                    </div>
                  )}
                  <SplitDropZones view={view} area={area} />
                  {marking && tab && !priv && !split && !watching && (
                    <BrowserMarkup
                      key={tab.id}
                      tab={tab}
                      area={area.current}
                      onClose={() => setMarking(false)}
                      onSent={() => {
                        setMarking(false);
                        setPanel(null);
                        setAskOpen(true);
                      }}
                    />
                  )}
                  <AgentDialog k={KEY} view={view} />
                </div>
                {mobile && !native && <KeyRow live={live} />}
              </>
            )}
          </div>
          {mobile ? (
            right &&
            (rightIsPanel ? (
              right
            ) : (
              <Sheet open onClose={closeRight} label={watching ? 'Agent' : 'Ask'} width={400}>
                {right}
              </Sheet>
            ))
          ) : (
            // Slides open and shut (Motion: Full), as wide as you drag it; the page beside it follows. Where two pages and the
            // column do not fit side by side, it opens over them instead.
            <>
              <RightColumn pageMin={split && !watching ? SPLIT_MIN : undefined}>{overSplit || sheet ? null : right}</RightColumn>
              {(overSplit || sheet) && right && (
                <Sheet open onClose={closeRight} label={watching ? 'Agent' : 'Ask'} width={400}>
                  {right}
                </Sheet>
              )}
            </>
          )}
        </div>
      </div>

      <Popover anchor={menuRef} open={menu} onClose={() => setMenu(false)} align="end" width={290}>
        <div key={menuSub ?? 'main'}>{menuSub === 'capture' ? captureItems : menuItems}</div>
      </Popover>
      {tab && <TranslatePopover anchor={menuRef} open={translateAt === 'menu'} onClose={() => useTranslateUI.setState({ at: null })} tab={tab} />}
      <TranslateTextDialog />
    </div>
  );
}
