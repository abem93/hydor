// What the desktop app's window gives its page beyond what a browser does, and nothing more: the path on this computer
// of a file dropped on the page (Electron's webUtils.getPathForFile), so that a file dragged in from
// Finder, Explorer or a file manager can move into its place instead of being uploaded as a copy (web/src/features/pages/uploads.ts);
// and the notices the app shows as the system's own notifications (main.cjs): those the system did not show, for the
// page to show inside the app, the page a click on one opens, whether the system shows them, a test one, and the
// system's settings where you allow them (web/src/lib/notify.ts); and `reveal`, a file or folder shown in the system's file
// manager (desktop/reveal.cjs, web/src/lib/reveal.ts); `onOpenLink`, the pages other apps ask Hydor to open once it is
// the default browser, and `defaultBrowser` (state, make) for the Default browser row and offer (desktop/links.cjs);
// `passwords` and `vault` (desktop/passwords.cjs): the only way a saved password's value reaches a page, this computer's own,
// on a press (Show, Copy, filling a tab, Save from the bar, Add or edit), and the vault key's switch and recovery key;
// `signIn`, the app signing its window in again when the page finds itself signed out (main.cjs signIn: the window never
// asks for the app's password, which is only for browsers).
// Only the app's own pages, from the server on this computer (its loopback address), get it: a page of another machine
// the window shows (the Machines feature, /m/<id>/…, which this server forwards) is told apart by the page itself, and
// uploads as a browser does. The page runs isolated from this script (contextIsolation, sandbox): it sees these functions.
//
// `browser` (desktop/browser.cjs): the app's own browser. Your own tabs are real pages the window shows where the page asks
// (show, hide, focus); an agent's tab is drawn off screen, and its frames come here (watch), and your clicks and keys go
// back to it as real input (input, edit). popup and onBadge are the extensions' toolbar, onKey the shortcuts a page you
// use would otherwise keep to itself, showFile the system's file manager. What people expect of a browser for your own tabs:
// find (with its match count), zoom, print, mute, openExternal (the default browser), onTabState (a tab's sound, zoom,
// blocked ads and full screen as they change), onCommand (what the right-click menu asks of the app: ask an agent about
// the selection, bookmark the page), and onMenu and menuPick (the page draws that menu itself, in the app's own look).
'use strict';
const { contextBridge, ipcRenderer, webUtils } = require('electron');

const own = /^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\]):\d+$/.test(location.origin);

/** Listens to a channel for one caller; the function it returns removes exactly that listener. */
function listen(channel, fn) {
  const h = (_e, v) => fn(v);
  ipcRenderer.on(channel, h);
  return () => void ipcRenderer.removeListener(channel, h);
}

/** Who draws your tabs' right-click menus in this page: one message listener for all, and the main process hears of the first and the last. */
const menuListeners = new Set();
if (own) {
  ipcRenderer.on('hydor:browser-menu', (_e, m) => {
    for (const fn of [...menuListeners]) {
      try {
        fn(m);
      } catch {}
    }
  });
}

/** Who watches which agent's tab in this page: one message listener for all, and the main process hears of the first and the last. */
const watchers = new Map();
if (own) {
  ipcRenderer.on('hydor:browser-frame', (_e, f) => {
    const set = watchers.get(f && f.target);
    if (!set) return;
    // A copy the page owns (the bytes arrive as a view of a larger buffer).
    const jpeg = f.jpeg.buffer.slice(f.jpeg.byteOffset, f.jpeg.byteOffset + f.jpeg.byteLength);
    for (const w of [...set]) {
      try {
        w.onFrame({ jpeg, w: f.w, h: f.h });
      } catch {}
    }
    ipcRenderer.send('hydor:browser-frame-ack', f.target);
  });
  ipcRenderer.on('hydor:browser-cursor', (_e, c) => {
    for (const w of [...(watchers.get(c && c.target) || [])]) {
      try {
        if (w.onCursor) w.onCursor(String(c.cursor));
      } catch {}
    }
  });
}
const rectOf = (r) => ({ x: Number(r && r.x) || 0, y: Number(r && r.y) || 0, w: Number(r && r.w) || 0, h: Number(r && r.h) || 0 });

if (own) {
  contextBridge.exposeInMainWorld('hydorDesktop', {
    signIn: () => ipcRenderer.invoke('hydor:sign-in'),
    /** Choose a local folder through the operating system's dialog. */
    chooseFolder: (current) => ipcRenderer.invoke('hydor:choose-folder', String(current || '')),
    /** Shows a file or folder of this computer, selected in the system's file manager (Finder, File Explorer, the desktop's); whether it could (false: not there, or not a place on this computer). */
    reveal: (path) => ipcRenderer.invoke('hydor:reveal', String(path)),
    /** A dropped file's path on this computer, or '' (a file made in the page, or one the system gave no path for). */
    pathOf: (file) => {
      try {
        return webUtils.getPathForFile(file) || '';
      } catch {
        return '';
      }
    },
    /**
     * The app shows each notice (a session finished, failed or needs you) as the system's own notification: `show` gets
     * those the system did not show, to show inside the app, and `open` the page of the app a click on one opens.
     */
    onNotices: (show, open) => {
      ipcRenderer.on('hydor:notice', (_e, n) => show(n));
      ipcRenderer.on('hydor:open', (_e, at) => open(String(at)));
    },
    /** Whether the system shows them: { shows: null (none yet), true or false, error: what it said when it did not }. */
    notices: () => ipcRenderer.invoke('hydor:notices'),
    /** A notification to try them: { ok, error } once the system showed it or said why not. */
    testNotice: (title, body) => ipcRenderer.invoke('hydor:notice-test', { title: String(title), body: String(body) }),
    /** Opens the system's settings where you allow the app's notifications (a Mac's, Windows'): whether it could. */
    noticeSettings: () => ipcRenderer.invoke('hydor:notice-settings'),
    /** Opens the system's settings where you give the app Full Disk Access (a Mac's): whether it could. Safari's bookmarks and history need it. */
    fullDiskAccess: () => ipcRenderer.invoke('hydor:files-settings'),
    /**
     * Pages other apps asked Hydor to open (a link in a mail, `open https://…`, an .html file): `fn(address)` for each, an
     * http(s) address or a file:// one, to open in a new tab of the Browser page. Links that came before the page listened
     * (the app was starting) arrive when it does. The function it returns stops them.
     */
    onOpenLink: (fn) => {
      const off = listen('hydor:open-link', (url) => fn(String(url)));
      ipcRenderer.send('hydor:links-ready');
      return off;
    },
    /**
     * Quick ask (desktop/quick.cjs, quick-window.cjs). For Settings → General → Quick ask: `state` (the shortcut's state: { setting,
     * accelerator, on, why ('taken', 'wayland', 'error'), suggest, shown, suggestShown, defaultShown, platform, wayland }), `set` (an
     * accelerator, 'off', or '' for the default: the state after) and `open` (to try it). For the quick window's own page (/quick),
     * and nowhere else: `ready` (what it was opened with), `onShow`, the clipboard as it was when it opened, the files selected in the
     * file manager (`files`, or one chosen: `chooseFile`), the screens and windows to take a picture of (`screens`, `capture`), its
     * height (`resize`), `hide`, `again` (it comes back with what was written, as when a session did not start), `failed` (the same,
     * with a notification saying why) and `openSession` (the app's window at that session, `/s/<key>`).
     */
    quick: {
      state: () => ipcRenderer.invoke('hydor:quick-state'),
      set: (value) => ipcRenderer.invoke('hydor:quick-set', String(value)),
      open: () => ipcRenderer.invoke('hydor:quick-open'),
      ready: () => ipcRenderer.invoke('hydor:quick-ready'),
      onShow: (fn) => listen('hydor:quick-show', fn),
      onHide: (fn) => listen('hydor:quick-hidden', fn),
      clipboard: () => ipcRenderer.invoke('hydor:quick-clipboard'),
      files: () => ipcRenderer.invoke('hydor:quick-files'),
      chooseFile: () => ipcRenderer.invoke('hydor:quick-choose-file'),
      screens: () => ipcRenderer.invoke('hydor:quick-screens'),
      capture: (id) => ipcRenderer.invoke('hydor:quick-capture', String(id)),
      resize: (height) => ipcRenderer.invoke('hydor:quick-resize', Number(height) || 0),
      hide: () => ipcRenderer.invoke('hydor:quick-hide'),
      again: () => ipcRenderer.invoke('hydor:quick-again'),
      failed: (why) => ipcRenderer.invoke('hydor:quick-failed', String(why || '')),
      openSession: (at) => ipcRenderer.invoke('hydor:quick-open-session', String(at)),
    },
    defaultBrowser: {
      /** Whether Hydor is the default browser: { state: 'yes' | 'no' | 'unknown', can: whether Make default can do anything here, how: what it does ('dialog': the system asks you, 'settings': the system's page opens, 'now') }; null away from this computer's pages. */
      state: () => ipcRenderer.invoke('hydor:default-browser'),
      /** Asks the system to make Hydor the default browser: { ok, how, state, error? }; Windows opens its Default apps page (nothing can choose for you there). */
      make: () => ipcRenderer.invoke('hydor:default-browser-make'),
    },
    passwords: {
      /** A tab's sign-in fields for its key chip: { target, host, password, signup }; null when it is not one of your own tabs. */
      tab: (target) => ipcRenderer.invoke('hydor:passwords-tab', String(target)),
      /** A tab's sign-in fields as they change. */
      onTab: (fn) => listen('hydor:pw-tab', fn),
      /** The bar's questions waiting ({ id, target, host, username, kind: 'save' | 'update' }), and as they come and go. */
      pending: () => ipcRenderer.invoke('hydor:passwords-pending'),
      onPending: (fn) => listen('hydor:pw-pending', fn),
      onPendingGone: (fn) => listen('hydor:pw-pending-gone', fn),
      /** A waiting question's password, on Show. */
      pendingShow: (id) => ipcRenderer.invoke('hydor:passwords-pendingShow', String(id)),
      /** Save (with the username or password as you changed them), Never for this site, Not now. */
      pendingSave: (id, username, password) => ipcRenderer.invoke('hydor:passwords-pendingSave', { id: String(id), ...(typeof username === 'string' ? { username } : {}), ...(typeof password === 'string' ? { password } : {}) }),
      pendingNever: (id) => ipcRenderer.invoke('hydor:passwords-pendingNever', String(id)),
      pendingDismiss: (id) => ipcRenderer.invoke('hydor:passwords-pendingDismiss', String(id)),
      /** Fills a saved sign-in into one of your tabs (its frames of that site only; nothing is submitted): { filled }. */
      fill: (target, id) => ipcRenderer.invoke('hydor:passwords-fill', { target: String(target), id: String(id) }),
      /** A strong password in the tab's new-password field (and its "again" field): { filled }. */
      suggest: (target) => ipcRenderer.invoke('hydor:passwords-suggest', String(target)),
      /** A saved password, on Show. */
      reveal: (id) => ipcRenderer.invoke('hydor:passwords-reveal', String(id)),
      /** Copies a saved password (or its username) to the clipboard, cleared 30 seconds later. */
      copy: (id, what) => ipcRenderer.invoke('hydor:passwords-copy', { id: String(id), what: what === 'username' ? 'username' : 'password' }),
      /** Adds a sign-in or changes one (by id): { login }. */
      save: (fields) => ipcRenderer.invoke('hydor:passwords-save', fields && typeof fields === 'object' ? { ...fields } : {}),
      /** Import…: the system's file picker; { token, name } for the import routes, or null. */
      importPick: () => ipcRenderer.invoke('hydor:passwords-importPick'),
      /** Moves the imported file to the trash. */
      importTrash: (token) => ipcRenderer.invoke('hydor:passwords-importTrash', String(token)),
      /** What passkeys can do here: { platform, securityKeys, platformAuth, synced }. */
      passkeys: () => ipcRenderer.invoke('hydor:passwords-passkeys'),
    },
    vault: {
      /** Where the vault's key is (the state the Passwords panel's footer shows). */
      state: () => ipcRenderer.invoke('hydor:passwords-vaultState'),
      /** Keep the vault's key in the system's key store (on), or in vault.key (off). */
      setSwitch: (on) => ipcRenderer.invoke('hydor:passwords-vaultSwitch', !!on),
      /** Start with a new key (a locked vault whose key is lost): what was sealed with the old one cannot be read. */
      newKey: () => ipcRenderer.invoke('hydor:passwords-vaultNewKey'),
      /** Saves a recovery key to a file you choose: { path }, or null. */
      saveRecoveryKey: () => ipcRenderer.invoke('hydor:passwords-vaultRecoverySave'),
      /** Opens a locked vault with a recovery key (the text, or a file you choose when none is given). */
      useRecoveryKey: (text) => ipcRenderer.invoke('hydor:passwords-vaultRecover', typeof text === 'string' ? text : ''),
    },
    browser: {
      /** Your own tab's page over this place of the window (CSS pixels of this page); false when it is not one of the app's own tabs. */
      show: (target, rect) => ipcRenderer.invoke('hydor:browser-show', { target: String(target), rect: rectOf(rect) }),
      /** Takes a page away (all of them without a target). */
      hide: (target) => ipcRenderer.invoke('hydor:browser-hide', target ? String(target) : null),
      /** A picture of one of your tabs as it is now (a JPEG data URL, the size of its place) for where it is taken away for a moment; null when it is not shown. */
      still: (target) => ipcRenderer.invoke('hydor:browser-still', String(target)),
      focus: (target) => ipcRenderer.invoke('hydor:browser-focus', String(target)),
      /** Takes the keys back for this page from your tab's page (a shortcut it passed on, such as ⌘L, types here): whether it could. */
      focusApp: () => ipcRenderer.invoke('hydor:browser-focus-app'),
      /** One of your tabs' pages took the keys ({ target }), which to this page looks the same as the window going behind another. */
      onPageFocus: (fn) => listen('hydor:browser-page-focus', fn),
      /**
       * An agent's tab as frames: onFrame({ jpeg: ArrayBuffer, w, h }) about 30 a second, one at once (w, h the page's size in
       * CSS pixels), onCursor(css cursor). Resolves to a function that stops them, or null when it is not an agent's tab here.
       */
      watch: async (target, onFrame, onCursor) => {
        target = String(target);
        const ok = await ipcRenderer.invoke('hydor:browser-watch', { target, on: true });
        if (!ok) return null;
        const w = { onFrame, onCursor };
        let set = watchers.get(target);
        if (!set) watchers.set(target, (set = new Set()));
        set.add(w);
        // The listener is up: the first frame and the cursor may come.
        ipcRenderer.send('hydor:browser-frame-ack', target);
        return () => {
          if (!set.delete(w) || set.size) return;
          watchers.delete(target);
          void ipcRenderer.invoke('hydor:browser-watch', { target, on: false }).catch(() => {});
        };
      },
      /** Your clicks, wheel, keys and text (shared/browser.ts BrowserInput) as real input; the server hears that you drive that tab. */
      input: (target, events) => ipcRenderer.invoke('hydor:browser-input', { target: String(target), events }),
      edit: (target, op) => ipcRenderer.invoke('hydor:browser-edit', { target: String(target), op: String(op) }),
      /** An extension's toolbar popup, opened under this place. */
      popup: (extensionId, rect) => ipcRenderer.invoke('hydor:browser-popup', { extension: String(extensionId), rect: rectOf(rect) }),
      /** An extension's badge or title changed. */
      onBadge: (fn) => listen('hydor:browser-badge', fn),
      /**
       * The shortcuts your own tabs keep from their pages: Ctrl or ⌘ with T, W, L, R, F, P, D, H, J and 1 to 9, Ctrl+Tab and
       * Ctrl+Shift+Tab, Ctrl or ⌘+Shift+T, Ctrl or ⌘+Shift+N and Shift+Delete, F5, Alt with the arrows (⌘ with [ and ] on a Mac). Zoom is the app's own.
       */
      onKey: (fn) => listen('hydor:browser-key', fn),
      /** Find in one of your tabs ({ forward, findNext, matchCase }): { matches, active }; empty text stops it; null when it is not one of your tabs here. */
      find: (target, text, opts) => ipcRenderer.invoke('hydor:browser-find', { target: String(target), text: String(text || ''), opts: opts && typeof opts === 'object' ? { forward: opts.forward !== false, findNext: !!opts.findNext, matchCase: !!opts.matchCase } : {} }),
      /** Zoom ('in', 'out', 'reset', in Chrome's steps from 25 to 500 %): the factor after, 1 being 100 %. */
      zoom: (target, op) => ipcRenderer.invoke('hydor:browser-zoom', { target: String(target), op: String(op) }),
      /** The system's print dialog for the page. */
      print: (target) => ipcRenderer.invoke('hydor:browser-print', String(target)),
      /** Mutes or unmutes a tab. */
      mute: (target, muted) => ipcRenderer.invoke('hydor:browser-mute', { target: String(target), muted: !!muted }),
      /** An http or https address in the computer's default browser; whether it could. */
      openExternal: (url) => ipcRenderer.invoke('hydor:browser-open-external', String(url)),
      /** A tab's news as it changes ({ target, audible?, muted?, zoom?, blocked?, fullscreen? }); everything of a tab comes when it is shown. */
      onTabState: (fn) => listen('hydor:browser-tab-state', fn),
      /** What the right-click menu asks of the app: { cmd: 'ask', text, url } (ask an agent about the selection), { cmd: 'bookmark', url, title }, { cmd: 'later', url, title } (read later), { cmd: 'save-image' | 'ask-image', path, name, url, title } (a picture read into a file of this computer: keep it in a project, or ask about it), { cmd: 'image-tool', tool: 'text' | 'translate' | 'cutout' | 'upscale', path, name, url, title } (a picture read into a file of this computer for the image tools: copy its text, translate it, remove its background, make it larger; never from a private tab), { cmd: 'picture-failed', message }, { cmd: 'highlight', target, url, title } (mark the selection in that tab), { cmd: 'unhighlight', id, url }, { cmd: 'open-private', url } (open that link in a private tab), { cmd: 'translate', target } (translate that tab's page, or show its original), { cmd: 'translate-text', text, url } (translate the selected words), { cmd: 'check-product', target, url } (the honest shopping check of that tab's product page; never from a private tab), { cmd: 'fill-form', target, x, y } (fill the form clicked on from your things; x, y in the page's own pixels). */
      onCommand: (fn) => listen('hydor:browser-command', fn),
      /**
       * The right-click menu of one of your tabs, for this page to draw in the app's own look: { target, menu, x, y (the
       * point, in this page's pixels), items: [{ id, label, enabled, checked?, args? } or { type: 'separator' }], still (a picture of
       * the tab as it is, for its place while the menu lies over it) }. While anything listens, the system's menu does not show.
       */
      onMenu: (fn) => {
        menuListeners.add(fn);
        if (menuListeners.size === 1) ipcRenderer.send('hydor:browser-menus', true);
        return () => {
          if (!menuListeners.delete(fn) || menuListeners.size) return;
          ipcRenderer.send('hydor:browser-menus', false);
        };
      },
      /** What was picked in that menu (an item's id; null: it closed with nothing picked); whether it was done. */
      menuPick: (target, menu, item) => ipcRenderer.invoke('hydor:browser-menu-pick', { target: String(target), menu: Number(menu), item: item === null || item === undefined ? null : String(item) }),
      /** A PNG of what one of your tabs shows (`whole`: of the whole page, as tall as 16384 pixels at most), saved in Downloads and put on the clipboard: { path, name, copied }; null when it could not be made. */
      capture: (target, whole) => ipcRenderer.invoke('hydor:browser-capture', { target: String(target), whole: !!whole }),
      /** The page as a PDF saved in Downloads: { path, name }; null when it could not be made. */
      savePdf: (target) => ipcRenderer.invoke('hydor:browser-pdf', { target: String(target) }),
      /** Deletes the tab's site's cookies and stored data (the tab's own session: a private tab's too) and loads the tab again: { cleared, site }; null when it is not a web page of one of your tabs. */
      clearSite: (target) => ipcRenderer.invoke('hydor:browser-clear-site', { target: String(target) }),
      /** What the ad blocker blocked on a tab's page since it loaded (shared/browser.ts AdblockPage); null when it is not one of your tabs, or there is no blocker. */
      adblockPage: (target) => ipcRenderer.invoke('hydor:browser-adblock-page', { target: String(target) }),
      /** The ad blocker's statistics, kept on this computer (shared/browser.ts AdblockStats); null without a blocker. */
      adblockStats: () => ipcRenderer.invoke('hydor:browser-adblock-stats'),
      /** Starts the statistics again from nothing: whether it was done. */
      adblockReset: () => ipcRenderer.invoke('hydor:browser-adblock-reset'),
      /** Fetches the filter lists now and makes the blocker again (it can take a while): false when that failed. */
      adblockUpdate: () => ipcRenderer.invoke('hydor:browser-adblock-update'),
      /** Shows what a search page's lists hid, dimmed in place, or hides it again (the chip in the address bar): whether it was done. */
      serpReveal: (target, on) => ipcRenderer.invoke('hydor:browser-serp-reveal', { target: String(target), on: !!on }),
      /** Change this site…: the map of your own tab's page (its structure, never its text), as it is without the tweak `without`; null when there is none (an agent's tab, a private one, not a web page). */
      pageMap: (target, options) => ipcRenderer.invoke('hydor:browser-tweak-map', { target: String(target), options: options && options.without ? { without: String(options.without) } : {} }),
      /** Tries a draft's rules (shared/tweaks.ts, compiled) on that tab only, in place of an earlier trial: { counts, shares, refused } (a rule that hides more than 60% of the page is taken out), or null. */
      tweakTrial: (target, rules, options) => ipcRenderer.invoke('hydor:browser-tweak-trial', { target: String(target), rules, options: options && options.without ? { without: String(options.without) } : {} }),
      /** Takes the trial out of the tab. */
      tweakUndo: (target) => ipcRenderer.invoke('hydor:browser-tweak-undo', { target: String(target) }),
      /** Pick what to hide, on that tab: the page is dimmed and the part under the pointer ringed; { selector, what, chain } of what is picked, or null. `words`: { hint }, the line shown over the page. */
      tweakPick: (target, words) => ipcRenderer.invoke('hydor:browser-tweak-pick', { target: String(target), words: { hint: String((words && words.hint) || '') } }),
      /** A key for the picker typed in this page: 'ArrowUp', 'ArrowDown', 'Enter', 'Escape'. */
      tweakPickKey: (target, key) => ipcRenderer.invoke('hydor:browser-tweak-pick-key', { target: String(target), key: String(key) }),
      /** Ends the picking, with nothing picked. */
      tweakPickStop: (target) => ipcRenderer.invoke('hydor:browser-tweak-pick-stop', { target: String(target) }),
      /** Mark up: a picture (PNG data URL) of one of your tabs as it shows now, with its place's size, address, title and scroll: { picture, w, h, url, title, scrollY }, or null. */
      markupBegin: (target) => ipcRenderer.invoke('hydor:browser-markup-begin', { target: String(target) }),
      /** Mark up: the part of that tab's page at a point of its place, `level` parts wider than the one under it: { selector, tag, text, html, rect }, or null. */
      markupPick: (target, x, y, level) => ipcRenderer.invoke('hydor:browser-markup-pick', { target: String(target), x: Number(x) || 0, y: Number(y) || 0, level: Number(level) || 0 }),
      /** Shows a downloaded file in the system's file manager (a file in your home folder). */
      showFile: (path) => ipcRenderer.invoke('hydor:browser-show-file', String(path)),
    },
  });
}
