// Quick ask: the small floating window (the app's /quick page) that the system-wide shortcut opens over whatever is in
// front, and what it brings along from this computer: the clipboard (its text or picture), a screenshot of a screen or a
// window picked from a list, and the files selected in the Finder or File Explorer (on Linux, those copied in the file
// manager: no file manager there says what is selected). The page does the rest: it starts the session, or asks the
// helper model, through the server as every page does; this file only does what a page cannot.
//
// The shortcut and its plain functions are in quick.cjs. The settings page (an own page of the app) reads the shortcut's
// state and sets it here; the keeping of it for the next start is quick.json in the app's data folder, so the shortcut
// works at login with no page loaded. Only the quick window's own page may ask for what it brings along.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const q = require('./quick.cjs');

/**
 * @param {object} o
 * @param {any} o.app
 * @param {any} o.BrowserWindow
 * @param {any} o.globalShortcut
 * @param {any} o.screen
 * @param {any} o.clipboard
 * @param {any} o.desktopCapturer
 * @param {any} o.dialog
 * @param {any} o.ipcMain
 * @param {any} o.Notification
 * @param {any} o.systemPreferences
 * @param {any} o.nativeTheme
 * @param {Function} o.execFile node:child_process's
 * @param {string} o.platform process.platform
 * @param {Record<string, string | undefined>} o.env
 * @param {string} o.dataDir where quick.json is kept
 * @param {string} o.preload the window's preload script
 * @param {string} o.userAgentSuffix what the app adds to its user agent ("HydorLinux/0.1.0"), so the page knows it is in the app
 * @param {() => string | null} o.serverUrl
 * @param {() => Promise<boolean>} o.signIn signs the app's windows in (the cookie they share)
 * @param {(e: any) => boolean} o.fromOwnPage whether a message came from one of the app's own pages (this computer's)
 * @param {(at: string) => void} o.openApp opens the main window at a page of the app
 * @param {(note: any) => void} [o.keep] holds a notification until it is clicked or closed
 * @param {(...what: any[]) => void} o.log
 */
function createQuickWindow(o) {
  const { app, BrowserWindow, globalShortcut, screen, clipboard, desktopCapturer, dialog, ipcMain, Notification, systemPreferences, nativeTheme } = o;
  const MAC = o.platform === 'darwin';
  const WIN = o.platform === 'win32';
  const FILE = path.join(o.dataDir, 'quick.json');

  const read = () => {
    try {
      return JSON.parse(fs.readFileSync(FILE, 'utf8')) || {};
    } catch {
      return {};
    }
  };
  const write = (patch) => {
    try {
      fs.writeFileSync(FILE, JSON.stringify({ ...read(), ...patch }));
    } catch {}
  };

  const shortcut = q.createShortcut({ globalShortcut, platform: o.platform, env: o.env, onFire: () => void open() });

  /** The shortcut's state for a page: what it is, whether it is on, why not, and a free one to offer, with its words as this system writes it. */
  function state() {
    const s = shortcut.state();
    return { ...s, platform: MAC ? 'mac' : WIN ? 'windows' : 'linux', shown: s.accelerator ? q.display(s.accelerator, o.platform) : '', suggestShown: s.suggest ? q.display(s.suggest, o.platform) : '', defaultShown: q.display(q.DEFAULT_SHORTCUT, o.platform) };
  }

  /** At the app's start: the shortcut kept last, said once when it cannot be had. */
  function start() {
    const kept = read();
    const s = shortcut.set(kept.shortcut);
    o.log('quick ask shortcut', s.setting, s.on ? 'on' : `off (${s.why || 'off'})`);
    if (!s.on && s.why && kept.told !== `${s.accelerator}:${s.why}`) {
      write({ told: `${s.accelerator}:${s.why}` });
      tell(
        s.why === 'wayland' ? 'Quick ask needs another shortcut' : 'Quick ask’s shortcut is taken',
        s.why === 'wayland'
          ? `The system did not give Hydor ${q.display(s.accelerator, o.platform)} on Wayland. Open Settings → General → Quick ask for what can be done.`
          : `${q.display(s.accelerator, o.platform)} is used by another app. Pick another in Settings → General → Quick ask.`,
        '/settings?s=general&find=Quick%20ask',
      );
    }
    return s;
  }

  function tell(title, body, at) {
    if (!Notification.isSupported()) return;
    const note = new Notification({ title, body });
    if (o.keep) o.keep(note);
    note.on('click', () => o.openApp(at));
    note.show();
  }

  // ---- the window -------------------------------------------------------------------------------------------------

  let win = null;
  let loading = null;
  /** What the page is shown when it opens, and what it may ask for until it closes. */
  let shown = null;
  let snapshot = { text: '', image: null };
  /** While a screenshot is taken or a file is chosen, the window stays when it loses the keys. */
  let holding = 0;
  let height = 190;
  const WIDTH = 680;

  const workArea = () => screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).workArea;

  function make() {
    if (win && !win.isDestroyed()) return win;
    const w = new BrowserWindow({
      width: WIDTH,
      height,
      show: false,
      frame: false,
      resizable: false,
      movable: true,
      minimizable: false,
      maximizable: false,
      fullscreenable: false,
      alwaysOnTop: true,
      skipTaskbar: true,
      title: 'Hydor Quick Ask',
      backgroundColor: nativeTheme.shouldUseDarkColors ? '#000000' : '#f6f5f1',
      ...(MAC ? { type: 'panel', hasShadow: true } : {}),
      webPreferences: { contextIsolation: true, sandbox: true, spellcheck: true, backgroundThrottling: false, preload: o.preload },
    });
    win = w;
    w.webContents.setUserAgent(`${w.webContents.getUserAgent()} ${o.userAgentSuffix}`);
    if (MAC) w.setVisibleOnAllWorkspaces(true);
    w.setAlwaysOnTop(true, 'floating');
    // The window stays mounted and runs in the background. Drop microphone input on every hide.
    w.on('hide', () => {
      if (!w.webContents.isDestroyed()) w.webContents.send('hydor:quick-hidden');
    });
    w.on('blur', () => {
      // Another app took the keys (a click elsewhere): the window goes, unless it is waiting for a picture or a file.
      setTimeout(() => {
        if (!w.isDestroyed() && w.isVisible() && !w.isFocused() && !holding && !w.webContents.isDevToolsOpened()) hide();
      }, 120);
    });
    w.on('closed', () => {
      if (win === w) win = null;
      shown = null;
    });
    // Links in an answer go to the default browser, never into this small window.
    w.webContents.setWindowOpenHandler(({ url }) => {
      if (/^(https?|mailto):/.test(url)) void require('electron').shell.openExternal(url);
      return { action: 'deny' };
    });
    w.webContents.on('will-navigate', (e) => e.preventDefault());
    // The server was away when it loaded (as while it starts again): gone, so the next time it opens loads the page afresh.
    w.webContents.on('did-fail-load', (_e, code, _what, _url, mainFrame) => {
      if (mainFrame && code !== -3 && !w.isDestroyed()) w.destroy();
    });
    return w;
  }

  /** The page is loaded (signed in first); false when the server is not up. */
  async function load() {
    const base = o.serverUrl();
    if (!base) return false;
    const w = make();
    if (w.webContents.getURL().startsWith(base)) return true;
    loading ??= (async () => {
      await Promise.resolve(o.signIn()).catch(() => false);
      await w.loadURL(`${base}/quick`);
      return true;
    })()
      .catch((e) => {
        o.log('quick ask page did not load', String((e && e.message) || e));
        if (!w.isDestroyed()) w.destroy();
        return false;
      })
      .finally(() => (loading = null));
    return loading;
  }

  function place() {
    if (!win || win.isDestroyed()) return;
    const p = q.placement(workArea(), { width: WIDTH, height });
    win.setBounds({ x: p.x, y: p.y, width: p.width, height: p.height });
  }

  /** The clipboard now: its text and picture, kept for the page to ask for when its chip is turned on. */
  function readClipboard() {
    let text = '';
    let png = null;
    try {
      text = clipboard.readText() || '';
      const img = clipboard.readImage();
      if (img && !img.isEmpty()) png = img.toPNG();
    } catch {}
    snapshot = { text, image: png };
    const brief = q.clipboardBrief(text, !!png);
    return { ...brief, text: brief.text.slice(0, 400) };
  }

  async function open() {
    if (!o.serverUrl()) return openAppFallback();
    // The shortcut again, with the window up: it goes (as it does with Esc).
    if (win && !win.isDestroyed() && win.isVisible() && win.isFocused()) return hide();
    const clip = readClipboard();
    if (!(await load())) return openAppFallback();
    shown = { clipboard: clip, platform: MAC ? 'mac' : WIN ? 'windows' : 'linux', shortcut: state().shown, at: Date.now() };
    place();
    if (MAC) app.focus({ steal: true });
    win.show();
    win.focus();
    win.webContents.send('hydor:quick-show', shown);
  }

  /** The server is not up: the app's window, which says what is going on. */
  function openAppFallback() {
    o.openApp();
  }

  function hide() {
    if (win && !win.isDestroyed() && win.isVisible()) win.hide();
  }

  /** Brings the window back as it was (the page kept its text): a session that did not start, a picture taken. */
  function again() {
    if (!win || win.isDestroyed()) return;
    place();
    win.show();
    win.focus();
  }

  // ---- what comes along -------------------------------------------------------------------------------------------

  /** Holds the window open while `fn` runs (a dialog, a screenshot). */
  async function holdFor(fn) {
    holding++;
    try {
      return await fn();
    } finally {
      holding--;
    }
  }

  function run(file, args, timeout) {
    return new Promise((resolve) => {
      o.execFile(file, args, { timeout, windowsHide: true, maxBuffer: 4 << 20, encoding: 'utf8' }, (err, out, errOut) => resolve({ err, out: String(out || ''), errOut: String(errOut || '') }));
    });
  }

  /** The files selected in the Finder or File Explorer; on Linux the files copied in the file manager. */
  async function selectedFiles() {
    const named = (paths, how) => {
      const list = paths.slice(0, q.MAX_FILES).map((p) => {
        let dir = false;
        try {
          dir = fs.statSync(p).isDirectory();
        } catch {}
        return { path: p, name: path.basename(p) || p, dir };
      });
      return { files: list.filter((f) => fs.existsSync(f.path)), how, more: Math.max(0, paths.length - q.MAX_FILES) };
    };
    if (MAC) {
      const script = ['tell application "Finder"', 'set sel to selection as alias list', 'set out to ""', 'repeat with f in sel', 'set out to out & POSIX path of f & linefeed', 'end repeat', 'return out', 'end tell'];
      const r = await run('osascript', script.flatMap((l) => ['-e', l]), 5000);
      if (r.err) return { files: [], how: 'finder', error: /-1743|not allowed|Not authorized/i.test(r.errOut) ? 'permission' : 'failed' };
      return named(q.pathsFromLines(r.out, o.platform).map((p) => p.replace(/\/$/, '') || '/'), 'finder');
    }
    if (WIN) {
      const ps = '[Console]::OutputEncoding=[Text.Encoding]::UTF8;$sh=New-Object -ComObject Shell.Application;foreach($w in $sh.Windows()){try{foreach($i in $w.Document.SelectedItems()){$i.Path}}catch{}}';
      const r = await run('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', ps], 8000);
      if (r.err) return { files: [], how: 'explorer', error: 'failed' };
      return named(q.pathsFromLines(r.out, o.platform), 'explorer');
    }
    let list = [];
    try {
      for (const format of ['x-special/gnome-copied-files', 'text/uri-list']) {
        const buf = clipboard.readBuffer(format);
        if (buf && buf.length) list = list.concat(q.pathsFromUris(buf.toString('utf8'), o.platform));
      }
    } catch {}
    return named([...new Set(list)], 'copied');
  }

  async function choose() {
    if (!win || win.isDestroyed()) return { files: [] };
    const r = await holdFor(() => dialog.showOpenDialog(win, { properties: ['openFile', 'multiSelections'] }));
    again();
    if (r.canceled) return { files: [] };
    return { files: r.filePaths.slice(0, q.MAX_FILES).map((p) => ({ path: p, name: path.basename(p), dir: false })) };
  }

  /** The screens and windows, to pick from. */
  async function screens() {
    if (MAC) {
      const status = systemPreferences.getMediaAccessStatus('screen');
      if (status === 'denied' || status === 'restricted') return { error: 'permission', choices: [] };
    }
    try {
      const sources = await desktopCapturer.getSources({ types: ['screen', 'window'], thumbnailSize: { width: 320, height: 200 }, fetchWindowIcons: false });
      const own = win && !win.isDestroyed() ? win.getMediaSourceId() : '';
      return { choices: q.screenshotChoices(sources, own) };
    } catch (e) {
      return { error: 'failed', message: String((e && e.message) || e), choices: [] };
    }
  }

  /** A picture of the screen or window picked: the quick window steps aside for it. */
  async function capture(id) {
    if (typeof id !== 'string' || !/^(screen|window):/.test(id)) return { error: 'failed' };
    return holdFor(async () => {
      try {
        if (MAC) {
          const status = systemPreferences.getMediaAccessStatus('screen');
          if (status === 'denied' || status === 'restricted') return { error: 'permission' };
        }
        const displays = screen.getAllDisplays();
        const size = displays.reduce((m, d) => ({ width: Math.max(m.width, Math.round(d.size.width * d.scaleFactor)), height: Math.max(m.height, Math.round(d.size.height * d.scaleFactor)) }), { width: 1280, height: 800 });
        win.hide();
        // A moment for the window to be gone from the screen.
        await new Promise((r) => setTimeout(r, MAC ? 250 : 200));
        const sources = await desktopCapturer.getSources({ types: [id.startsWith('screen:') ? 'screen' : 'window'], thumbnailSize: { width: Math.min(size.width, 3840), height: Math.min(size.height, 2400) }, fetchWindowIcons: false });
        const pick = sources.find((s) => s.id === id);
        if (!pick || pick.thumbnail.isEmpty()) return { error: 'gone' };
        let img = pick.thumbnail;
        const { width, height: h } = img.getSize();
        // Models read at most about 2000 pixels across: larger only costs time.
        const longest = Math.max(width, h);
        if (longest > 2000) img = img.resize({ width: Math.round((width * 2000) / longest), height: Math.round((h * 2000) / longest), quality: 'best' });
        const png = img.toPNG();
        return { data: png.toString('base64'), name: `Screenshot of ${pick.name || 'the screen'}.png`.replace(/[\\/:*?"<>|]/g, ' '), width: img.getSize().width, height: img.getSize().height };
      } catch (e) {
        return { error: 'failed', message: String((e && e.message) || e) };
      } finally {
        again();
      }
    });
  }

  // ---- what the pages ask -------------------------------------------------------------------------------------------

  const fromWindow = (e) => !!win && !win.isDestroyed() && e.sender === win.webContents && o.fromOwnPage(e);
  const handle = (channel, fn, who = fromWindow) => ipcMain.handle(channel, (e, ...a) => (who(e) ? fn(...a) : null));

  function registerIpc() {
    // The quick window's page.
    handle('hydor:quick-ready', () => (win && win.isVisible() ? shown : null));
    handle('hydor:quick-clipboard', () => ({ text: snapshot.text, image: snapshot.image ? snapshot.image.toString('base64') : null }));
    handle('hydor:quick-files', () => selectedFiles());
    handle('hydor:quick-choose-file', () => choose());
    handle('hydor:quick-screens', () => screens());
    handle('hydor:quick-capture', (id) => capture(id));
    handle('hydor:quick-resize', (h) => {
      const next = q.heightFor(h, workArea());
      if (next === height || !win || win.isDestroyed()) return false;
      height = next;
      const b = win.getBounds();
      // It grows downwards from where it opened.
      win.setBounds({ x: b.x, y: b.y, width: WIDTH, height });
      return true;
    });
    handle('hydor:quick-hide', () => (hide(), true));
    handle('hydor:quick-again', () => (again(), true));
    handle('hydor:quick-open-session', (at) => {
      if (typeof at !== 'string' || !/^\/s\/[^/?#]+$/.test(at)) return false;
      hide();
      o.openApp(at);
      return true;
    });
    // A session that did not start while the window was away: the window comes back, and the system says so too.
    handle('hydor:quick-failed', (why) => {
      again();
      tell('Hydor did not start your question', String(why || 'The session did not start.').slice(0, 200), undefined);
      return true;
    });
    // The settings page and the window's own page (own pages of this computer).
    const own = (e) => o.fromOwnPage(e);
    ipcMain.handle('hydor:quick-state', (e) => (own(e) ? state() : null));
    ipcMain.handle('hydor:quick-set', (e, value) => {
      if (!own(e)) return null;
      const s = shortcut.set(typeof value === 'string' ? value : undefined);
      write({ shortcut: s.setting });
      // A shortcut taken is told in Settings as it is set: nothing to say in a notification.
      if (s.on || s.why) write({ told: `${s.accelerator}:${s.why || ''}` });
      return state();
    });
    ipcMain.handle('hydor:quick-open', (e) => (own(e) ? (void open(), true) : null));
  }

  return { registerIpc, start, open, hide, state, dispose: () => (shortcut.stop(), win && !win.isDestroyed() && win.destroy()) };
}

module.exports = { createQuickWindow };
