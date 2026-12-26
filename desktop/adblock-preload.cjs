// The ad blocker's part inside every frame of your own tabs (the main frame and iframes, whatever their site). adblock.cjs
// registers it as a frame preload of the browsing sessions, and the frame asks the app (main process) what to do with it:
//
//   1. At once, before the page's own scripts: `sendSync` for this frame's scriptlets and style sheet. Asking synchronously is
//      the point. Ghostery's own preload asks with an async `invoke` and the app runs the answer after the page has started, so
//      a scriptlet that must run first (one that defuses an anti-adblock check, or strips a video's ads from the player's
//      data) came too late, and an ad's bait element was read by the page before it was hidden.
//   2. `webFrame.executeJavaScript` runs each scriptlet in the page's own world, synchronously, before the page's first inline
//      script. The page's Content-Security-Policy and Trusted Types do not apply to it (measured: a nonce policy with
//      `strict-dynamic` and `require-trusted-types-for 'script'`, in the main frame and in a cross-site iframe). Each runs
//      in a try of its own, so one that fails does not stop the others.
//   3. `webFrame.insertCSS(…, { cssOrigin: 'user' })` puts in the style sheet (what hides ads), at document start.
//   4. When the page has loaded, the classes, ids and links on it are sent to the app, which answers with the style sheet of the
//      generic rules those can match (the app has them as an index; sending them all to every frame would be megabytes).
//      A MutationObserver then does the same for what is added later, a little after it happens and not on every change.
//   5. The procedural filters (`:has-text()`, `:upward()`, `:xpath()`, `:matches-css()`, `:remove()` …) cannot be a style sheet:
//      this evaluates them in the page's DOM with Ghostery's evaluator (adblock.cjs puts it in front of this file, as
//      `__adblockSelectors`: a sandboxed preload can only require 'electron'), after the page has loaded and again, debounced,
//      when the page changes. An element that matches gets the attribute its rule's style sheet hides, or is removed.
//
// The app answers `{ off: true }` for a frame of a site you allowed ads on, or of a session that does not block.
'use strict';
(function () {
  const { ipcRenderer, webFrame } = require('electron');
  // Only web pages, and the blank frames a page makes for itself (the app takes their address from their parent).
  if (!/^(https?:|about:)/i.test(location.href)) return;
  // eslint-disable-next-line no-undef
  const selectors = typeof __adblockSelectors !== 'undefined' ? __adblockSelectors : null;

  let first;
  try {
    first = ipcRenderer.sendSync('hydor:adblock-frame');
  } catch {
    return;
  }
  if (!first || first.off) return;

  const run = (code) => {
    try {
      const p = webFrame.executeJavaScript(code);
      if (p && p.catch) p.catch(() => {});
    } catch {}
  };
  const css = (text) => {
    if (!text) return;
    try {
      webFrame.insertCSS(text, { cssOrigin: 'user' });
    } catch {}
  };
  for (const code of first.scripts || []) run(code);
  css(first.styles);

  // The shared DOM runtime also serves the owned browser host.
  if (typeof __adblockFrameRuntime === 'function') __adblockFrameRuntime({first, selectors, insertCSS: css, features: msg => ipcRenderer.invoke('hydor:adblock-features', msg)});
})();
