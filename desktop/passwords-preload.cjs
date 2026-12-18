// Passwords' part inside each frame of your own tabs (desktop/passwords.cjs registers it as a frame preload of your browsing
// profile's session only: a private tab's session never has it). It runs in the preload's own world, apart from the page's
// scripts: the page cannot read what it holds, call it, or see its listeners.
//
//   1. It asks the app whether this frame is one of your own tabs (an agent's tab shares the session: the app says off,
//      and nothing more runs). Then it looks for password fields when the page has loaded, and again a little after the
//      page changes, and tells the app whether there are any and whether one is for a new password (a sign-up form),
//      with that field's length and pattern rules: the app's key chip and its strong password come from that.
//   2. A sign-in going through: a form's submit, Enter in a field, or a click on a button, while a password field has a
//      value. The username is the field before the password (or the one the page marks autocomplete="username"); on a
//      sign-up or change-password form the password is the new one. That goes to the app, which keeps it in memory, and
//      asks the bar only when the next page has no password field (the sign-in worked) or, on a page that does not
//      navigate, when the password field is gone 2.5 seconds later.
//   3. Filling, when you pick a sign-in from the key chip: the app sends the username and password to the frames of that
//      site only, and this sets them with the field's own value setter and fires input and change, as typing does. It
//      never submits the form and never presses a button: the page's own button sends it.
// A username typed on a page that asks for the password next (two-step sign-ins) is sent too, without a password, so the
// app can name the sign-in on the next page.
'use strict';
(function () {
  const { ipcRenderer } = require('electron');
  if (!/^https?:$/i.test(location.protocol)) return;

  const GONE_MS = 2500;
  const SCAN_MS = 400;
  /** A new document's id, so the app tells a page it saw from the next one. */
  const doc = Math.random().toString(36).slice(2) + Date.now().toString(36);
  let on = false;

  const visible = (el) => {
    if (!el || !el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) !== 0;
  };
  const passwordFields = () => [...document.querySelectorAll('input[type=password]')].filter((el) => !el.disabled && visible(el));
  const auto = (el) => String(el.getAttribute('autocomplete') || '').toLowerCase();
  const isNew = (el) => /\bnew-password\b/.test(auto(el));
  const isCurrent = (el) => /\bcurrent-password\b/.test(auto(el));
  const textLike = (el) => el instanceof HTMLInputElement && /^(text|email|tel|)$/i.test(el.type) && !el.disabled && !el.readOnly;
  /** Where a password field's fields are: its form, or the page when it has none. */
  const scopeOf = (pw) => pw.form || document;

  /** The username for a password field: marked autocomplete="username" (even hidden), else the visible text field before it. */
  function usernameFor(pw) {
    const scope = scopeOf(pw);
    const marked = [...scope.querySelectorAll('input')].find((el) => /\b(username|email)\b/.test(auto(el)) && el.type !== 'password' && el.value);
    if (marked) return marked;
    let best = null;
    for (const el of scope.querySelectorAll('input')) {
      if (el === pw) break;
      if (textLike(el) && visible(el) && el.value) best = el;
    }
    return best;
  }

  /** The new-password fields of a scope: marked so, or a sign-up's two (password and again), or a change form's last two. */
  function newFields(scope) {
    const all = [...scope.querySelectorAll('input[type=password]')].filter((el) => !el.disabled && visible(el));
    const marked = all.filter(isNew);
    if (marked.length) return marked;
    if (all.some(isCurrent)) return all.filter((el) => !isCurrent(el));
    if (all.length === 3) return all.slice(1);
    if (all.length === 2) return all;
    return [];
  }

  /** What a page's sign-in form holds now: { username, password, signup } or null when no password was typed. */
  function readForm(near) {
    const fields = near ? [...scopeOf(near).querySelectorAll('input[type=password]')].filter((el) => !el.disabled) : passwordFields();
    const filled = fields.filter((el) => el.value);
    if (!filled.length) return null;
    const scope = scopeOf(filled[0]);
    const fresh = newFields(scope).filter((el) => el.value);
    const pw = fresh.length ? fresh[0] : filled.find((el) => !isNew(el)) || filled[0];
    const user = usernameFor(filled[0]);
    return { username: user ? String(user.value).trim() : '', password: String(pw.value), signup: fresh.length > 0 };
  }

  // ---- what the page has, for the key chip ----------------------------------------------------------------------------

  let lastFields = '';
  function report() {
    if (!on) return;
    const all = passwordFields();
    const scope = all[0] ? scopeOf(all[0]) : null;
    const fresh = scope ? newFields(scope) : [];
    const rules = fresh[0] ? { minlength: fresh[0].minLength > 0 ? fresh[0].minLength : 0, maxlength: fresh[0].maxLength > 0 ? fresh[0].maxLength : 0, pattern: String(fresh[0].getAttribute('pattern') || '') } : null;
    const m = { doc, password: all.length > 0, signup: fresh.length > 0, ...(rules ? { rules } : {}) };
    const key = JSON.stringify(m);
    if (key === lastFields) return;
    lastFields = key;
    ipcRenderer.send('hydor:pw-fields', m);
  }
  let scanTimer = null;
  const scanSoon = () => {
    if (scanTimer) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;
      report();
    }, SCAN_MS);
  };

  // ---- a sign-in going through ----------------------------------------------------------------------------------------

  let lastSent = '';
  let lastAt = 0;
  let goneTimer = null;
  function signedIn(near) {
    if (!on) return;
    const f = readForm(near);
    if (!f) {
      // The first step of a two-step sign-in: its username, for the next page.
      const scope = near && near.closest ? near.closest('form') || document : document;
      const marked = [...scope.querySelectorAll('input')].find((el) => (/\b(username|email)\b/.test(auto(el)) || (el.type === 'email' && visible(el))) && el.value);
      if (marked) ipcRenderer.send('hydor:pw-username', { doc, username: String(marked.value).trim() });
      return;
    }
    const key = `${f.username}\n${f.password}`;
    if (key === lastSent && Date.now() - lastAt < 1500) return;
    lastSent = key;
    lastAt = Date.now();
    ipcRenderer.send('hydor:pw-submit', { doc, url: location.href, ...f });
    clearTimeout(goneTimer);
    goneTimer = setTimeout(() => {
      // A page that signs in without loading another one: the password field has gone.
      if (!passwordFields().length) ipcRenderer.send('hydor:pw-gone', { doc });
    }, GONE_MS);
  }

  const buttonOf = (el) => (el && el.closest ? el.closest('button, input[type=submit], input[type=button], input[type=image], [role=button]') : null);
  document.addEventListener('submit', (e) => signedIn(e.target && e.target.querySelector ? e.target.querySelector('input[type=password]') || e.target : null), true);
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Enter' || e.isComposing || !(e.target instanceof HTMLInputElement)) return;
      signedIn(e.target.type === 'password' ? e.target : e.target.form ? e.target.form.querySelector('input[type=password]') || e.target : e.target);
    },
    true,
  );
  document.addEventListener(
    'click',
    (e) => {
      const b = buttonOf(e.target);
      if (!b) return;
      const form = b.form || (b.closest && b.closest('form'));
      // A button of a form with a password field, or any button while a password field on the page has a value (fetch sign-ins).
      if (form && form.querySelector('input[type=password]')) return signedIn(form.querySelector('input[type=password]'));
      if (passwordFields().some((el) => el.value)) signedIn(null);
      else if (form) signedIn(b);
    },
    true,
  );

  // ---- filling --------------------------------------------------------------------------------------------------------

  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  function put(el, value) {
    if (!el) return;
    el.focus();
    setter.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  ipcRenderer.on('hydor:pw-fill', (_e, m) => {
    // The site with its port (location.host), as the app named it: a sign-in of another port on this computer is not this page's.
    if (!on || !m || m.host !== String(location.host).toLowerCase().replace(/\.(?=:\d+$|$)/, '')) return;
    const all = passwordFields();
    if (!all.length) return;
    if (m.signup) {
      // A strong password: in the new-password field and its "again" field.
      const fresh = newFields(scopeOf(all[0]));
      for (const el of fresh.length ? fresh : all.slice(0, 1)) put(el, String(m.password));
      return true;
    }
    const pw = all.find((el) => !isNew(el)) || all[0];
    if (typeof m.username === 'string' && m.username) {
      const scope = scopeOf(pw);
      const marked = [...scope.querySelectorAll('input')].find((el) => /\b(username|email)\b/.test(auto(el)) && el.type !== 'password' && visible(el));
      let before = null;
      if (!marked)
        for (const el of scope.querySelectorAll('input')) {
          if (el === pw) break;
          if (textLike(el) && visible(el)) before = el;
        }
      put(marked || before, m.username);
    }
    put(pw, String(m.password));
    return true;
  });

  // ---- start ----------------------------------------------------------------------------------------------------------

  ipcRenderer
    .invoke('hydor:pw-hello', { doc })
    .then((r) => {
      if (!r || r.off) return;
      on = true;
      const start = () => {
        report();
        new MutationObserver(scanSoon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['type', 'style', 'class', 'hidden'] });
        new ResizeObserver(scanSoon).observe(document.documentElement);
        window.addEventListener('resize', scanSoon);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
      else start();
    })
    .catch(() => {});
})();
