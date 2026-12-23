// The Look, language and updates topic's pictures (docs/guide/21-app.md): the themes, the theme editor, the language menu, motion and
// text size, the Sessions group of Settings → General, the updates row, the release notes, the tour, the password and the accounts of
// other people (made up through the API and removed again). Ids are app-<part>; the topic's own first picture is `app`.

export default ({ sleep, main, bottomOf, around, last, button, anyButton, popup }) => {
  /** A Settings group (its title in the heading) as a js: target. */
  const group = (title) =>
    `js:[...document.querySelectorAll('main section')].find((s) => s.querySelector(':scope > header h3')?.textContent.trim().startsWith(${JSON.stringify(title)}))`;
  /** The row of a group with this label. */
  const rowOf = (label) =>
    `js:(() => { const el = [...document.querySelectorAll('main *')].find((e) => !e.children.length && e.textContent.trim() === ${JSON.stringify(label)}); let r = el; while (r && !(r.parentElement && r.parentElement.querySelectorAll(':scope > *').length >= 3)) r = r.parentElement; return r; })()`;

  return [
    {
      // A theme's ⋯ menu: Make a copy to edit, Copy to share.
      id: 'app-theme-menu',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.hover(`js:document.querySelector('[aria-label^="More for"]').closest('[class*="group"]') ?? document.querySelector('[aria-label^="More for"]')`);
        await sleep(300);
        await p.click(`js:document.querySelector('[aria-label^="More for"]')`, { wait: 700 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [group('Appearance'), popup], 6) });
      },
    },
    {
      // The theme editor, opened with a copy of the theme showing and its accent changed to a green: the app takes the colours as they are set.
      id: 'app-editor',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.click(button('New theme'), { wait: 1200 });
        await p.eval(`(() => {
          const set = (label, v) => { const i = document.querySelector('input[aria-label="' + label + ', hex"]'); if (!i) return; const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; s.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); i.blur(); };
          if (${ctx.theme === 'light'}) { set('Page', '#eef7f2'); set('Sidebar', '#e0efe7'); set('Cards', '#f8fcfa'); set('Accent', '#178a60'); }
          else { set('Page', '#04130e'); set('Sidebar', '#0a1f17'); set('Cards', '#0d2a1f'); set('Accent', '#2fbf8a'); }
          const a = document.querySelector('input[aria-label="Accent, hex"]'); a?.scrollIntoView({ block: 'center' });
        })()`);
        await sleep(600);
        await p.park();
        await sleep(300);
        return p.shot(ctx.file);
      },
    },
    {
      // The language menu, open with the eight languages.
      id: 'app-language',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.click(`js:(${rowOf('Language').slice(3)})?.querySelector('button')`, { wait: 800 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [rowOf('Language'), last('[role="listbox"], [role="menu"], [role="dialog"]')], 16) });
      },
    },
    {
      // Motion and Text size: the two rows of the Appearance group under Language.
      id: 'app-motion',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [rowOf('Language'), rowOf('Motion'), rowOf('Text size')], 14) });
      },
    },
    {
      // The Sessions group: Sending while an agent works, resuming after limits, title rules, deleting inactive sessions, limits.
      id: 'app-sessions',
      height: 1700,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [group('Sessions')], 12) });
      },
    },
    {
      // Startup and updates: starting with the computer, updating by itself, and the version row.
      id: 'app-updates',
      height: 2300,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [group('Startup and updates')], 12) });
      },
    },
    {
      // The release notes: every version newest first, the one you run marked.
      id: 'app-releases',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.eval(`(${anyButton('Release notes').slice(3)})?.scrollIntoView({ block: 'center' })`);
        await sleep(300);
        await p.click(anyButton('Release notes'), { wait: 1800 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 10) });
      },
    },
    {
      // The Help group: the welcome tour, the tips and the first tasks.
      id: 'app-help',
      height: 2300,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [group('Help')], 12) });
      },
    },
    {
      // The welcome screen after the water has settled.
      id: 'app-tour',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=general', { settle: 2000 });
        await p.eval(`(${button('Take the tour').slice(3)})?.scrollIntoView({ block: 'center' })`);
        await sleep(300);
        await p.click(button('Take the tour'), { wait: 2000 });
        await p.waitFor(`!!document.querySelector('.tour-page[data-step="welcome"] .tour-water canvas')`);
        await p.park();
        await sleep(600);
        return p.shot(ctx.file);
      },
    },
    {
      // Settings → App → Password.
      id: 'app-password',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=security', { settle: 2000 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, ['js:document.querySelector("main h1, main h2")', last('main section')], 20) });
      },
    },
    {
      // Settings → App → Users with two made-up accounts (removed again), and their rows' menus' room.
      id: 'app-users',
      height: 900,
      async take(p, ctx) {
        const made = [];
        for (const u of [
          { username: 'maria', displayName: 'Maria Lopez', password: 'a demo password 1', role: 'member' },
          { username: 'nikos', displayName: 'Nikos Papas', password: 'a demo password 2', role: 'viewer' },
        ]) {
          const r = await ctx.api('POST', '/api/users', u).catch(() => null);
          if (r?.user?.id) made.push(r.user.id);
        }
        try {
          await ctx.go('/settings?s=users', { settle: 2500 });
          await p.park();
          await sleep(400);
          const shot = await p.shot(ctx.file, { clip: await around(p, ['js:document.querySelector("main h1, main h2")', last('main section')], 20) });
          return shot;
        } finally {
          for (const id of made) await ctx.api('DELETE', `/api/users/${id}`).catch(() => {});
        }
      },
    },
    {
      // The Add user dialog: username, display name, password, role and what they may do.
      id: 'app-add-user',
      height: 1000,
      async take(p, ctx) {
        await ctx.go('/settings?s=users', { settle: 2000 });
        await p.click(button('Add user'), { wait: 1000 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 10) });
      },
    },
  ];
};
