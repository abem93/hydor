'use strict';
// Shared browser-only DOM runtime. Hosts own script injection, styles and feature transport.
function startFrameRuntime(options) {
  'use strict';
  const {first, selectors, insertCSS, features} = options;
  let active = true, began = false, observer, timer = 0, due = 0, nodes = new Set();
  const css = (text) => {if (!active || !text) return;try {insertCSS(text);} catch {}};
  // ---- procedural filters -------------------------------------------------------------------------------------------------

  /** Everything the app sent so far, by the rule's id. */
  const extended = new Map();
  const addExtended = (list) => {
    for (const f of list || []) if (f && f.ast && !extended.has(f.id)) extended.set(f.id, f);
  };
  addExtended(first.extended);

  let pass = 0;
  let passTimer = 0;
  let passDue = 0;
  /** Looks for what the procedural filters match, and hides or removes it. */
  function evaluate() {
    passTimer = 0;
    if (!active) return;
    if (!selectors || !extended.size || !document.documentElement) return;
    const t0 = performance.now();
    for (const f of extended.values()) {
      let found;
      try {
        found = selectors.querySelectorAll(document.documentElement, f.ast);
      } catch {
        // A selector this page's browser does not take is left out for good.
        extended.delete(f.id);
        continue;
      }
      for (const el of found) {
        try {
          if (f.directive) selectors.handlePseudoDirective(el, f.directive);
          else if (f.attribute && !el.hasAttribute(f.attribute)) el.setAttribute(f.attribute, '');
        } catch {}
      }
    }
    pass = performance.now() - t0;
  }
  /** Soon, once for a burst of changes; a page that is slow to look through waits longer (up to the cap), so it is not slowed more. */
  function later() {
    if (!active || !extended.size) return;
    const wait = Math.min(2000, Math.max(200, pass * 8));
    if (!passTimer) passDue = Date.now() + 1000;
    clearTimeout(passTimer);
    // Never later than a second after the first change of a burst (a page that changes all the time still gets looked at).
    passTimer = setTimeout(evaluate, Math.max(0, Math.min(wait, passDue - Date.now())));
  }

  // ---- generic rules, by what is on the page ------------------------------------------------------------------------------

  const known = { classes: new Set(), ids: new Set(), hrefs: new Set() };
  /** The classes, ids and links in these elements (and under them) that the app has not been told yet. */
  function featuresOf(roots) {
    const classes = [];
    const ids = [];
    const hrefs = [];
    const seen = new Set();
    const take = (el) => {
      if (seen.has(el)) return;
      seen.add(el);
      const id = el.getAttribute('id');
      if (id && !known.ids.has(id)) (known.ids.add(id), ids.push(id));
      for (const c of el.classList || []) if (!known.classes.has(c)) (known.classes.add(c), classes.push(c));
      const href = el.getAttribute('href');
      if (href && !known.hrefs.has(href)) (known.hrefs.add(href), hrefs.push(href));
    };
    for (const root of roots) {
      if (!root || root.nodeType !== 1) continue;
      take(root);
      if (root.querySelectorAll) for (const el of root.querySelectorAll('[id],[class],[href]')) take(el);
    }
    return { classes, ids, hrefs };
  }
  let asking = false;
  const waiting = { classes: [], ids: [], hrefs: [] };
  const kinds = ['classes', 'ids', 'hrefs'];
  const heads = {classes: 0, ids: 0, hrefs: 0};
  const batch = options.featureBatch;
  let batchKind = 0;
  if (batch && (!Number.isSafeInteger(batch.items) || batch.items < 1 || !Number.isSafeInteger(batch.characters) || batch.characters < 40 || !Number.isSafeInteger(batch.stringCharacters) || batch.stringCharacters < 1)) throw Error('Invalid page feature batch limits');
  const queued = () => kinds.some(kind => heads[kind] < waiting[kind].length);
  function compact() {
    for (const kind of kinds) {
      if (heads[kind] === waiting[kind].length) {waiting[kind].length = 0;heads[kind] = 0;}
      else if (heads[kind] >= 4096 && heads[kind] * 2 >= waiting[kind].length) {waiting[kind].splice(0, heads[kind]);heads[kind] = 0;}
    }
  }
  function takeFeatures() {
    const msg = {classes: [], ids: [], hrefs: []};
    if (!batch) {
      for (const kind of kinds) {msg[kind] = waiting[kind].slice(heads[kind]);waiting[kind].length = 0;heads[kind] = 0;}
      return msg;
    }
    const base = JSON.stringify(msg).length, turnKinds = kinds.map((_, index) => kinds[(batchKind + index) % kinds.length]);batchKind = (batchKind + 1) % kinds.length;
    let characters = base, count = 0, progressed;
    do {
      progressed = false;
      for (const kind of turnKinds) {
        if (heads[kind] >= waiting[kind].length || msg[kind].length >= batch.items) continue;
        const value = waiting[kind][heads[kind]], oversized = value.length >= batch.stringCharacters;
        const cost = oversized ? 0 : JSON.stringify(value).length + (msg[kind].length ? 1 : 0);
        // A separately rejected value must not discard valid neighboring features.
        if (oversized || cost + base > batch.characters) {
          if (!count) {heads[kind]++;msg[kind].push(value);compact();return msg;}
          continue;
        }
        if (characters + cost > batch.characters) continue;
        heads[kind]++;msg[kind].push(value);characters += cost;count++;progressed = true;
      }
    } while (progressed);
    compact();return msg;
  }
  function ask(f) {
    if (!active) return;
    for (const kind of kinds) for (const value of f[kind]) waiting[kind].push(value);
    if (asking || !queued()) return;
    asking = true;
    const msg = takeFeatures();
    Promise.resolve().then(() => active ? features(msg) : null)
      .then((r) => {
        if (active && r) {
          css(r.styles);
          addExtended(r.extended);
          if (r.extended && r.extended.length) later();
        }
      })
      .catch(() => {})
      .finally(() => {
        asking = false;
        // What came while it was asking goes in the next question.
        if (active) ask({ classes: [], ids: [], hrefs: [] });
      });
  }

  function loaded() {
    if (!active || began) return;
    began = true;
    ask(featuresOf([document.documentElement]));
    evaluate();
    if (!first.observe || typeof MutationObserver !== 'function') return;

    const flush = () => {
      timer = 0;
      const batch = [...nodes];
      nodes = new Set();
      ask(featuresOf(batch));
    };
    observer = new MutationObserver((records) => {
      if (!active) return;
      for (const r of records) {
        if (r.type === 'attributes') nodes.add(r.target);
        else for (const n of r.addedNodes) if (n.nodeType === 1) nodes.add(n);
      }
      later();
      // A burst is looked at after a quiet moment, and at the latest a second after it began.
      if (nodes.size > 512) return void (clearTimeout(timer), flush());
      if (!timer) due = Date.now() + 1000;
      clearTimeout(timer);
      timer = setTimeout(flush, Math.max(0, Math.min(25, due - Date.now())));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'id', 'href'], childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loaded, { once: true, passive: true });
  else loaded();
  return Object.freeze({stop() {
    if (!active) return;
    active = false;observer?.disconnect();clearTimeout(timer);clearTimeout(passTimer);
    document.removeEventListener('DOMContentLoaded', loaded);nodes.clear();extended.clear();
    waiting.classes.length = waiting.ids.length = waiting.hrefs.length = 0;
    heads.classes = heads.ids = heads.hrefs = 0;
    known.classes.clear();known.ids.clear();known.hrefs.clear();
  }});
}
module.exports = {startFrameRuntime};
