// The Getting started topic's pictures (docs/guide/01-start.md): the rail, the sidebar and its list, the filter and the
// selection bar, the start page and While you were away, the search box, Help and the phone's drawer. Ids are start-<part>.

export default ({ sleep, around, main, bottomOf, button, anyButton, last, chip, popup, startMenu }) => {
  const rail = 'nav[data-rail]';
  const side = 'aside[data-tour="sidebar"]';
  const railTile = (label) => `js:[...document.querySelectorAll('nav[data-rail] button')].find((b) => (b.getAttribute('aria-label') ?? '').startsWith(${JSON.stringify(label)}))`;
  const rows = `js:[...document.querySelectorAll('aside[data-tour="sidebar"] [data-tour="sessions"] [data-session-row], aside[data-tour="sidebar"] [data-tour="sessions"] [role="button"]')]`;

  return [
    // Step 4 of the first session: the Folder menu, with the projects and folders to pick and New task folder.
    startMenu('start-folder', 'task folder', { alone: true }),
    {
      // The rail with a tile's tooltip, beside the top of the sidebar.
      id: 'start-rail',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/', { settle: 1800 });
        await p.hover(railTile('Jobs'));
        await sleep(900);
        const r = await p.box(rail);
        return p.shot(ctx.file, { clip: { x: r.x, y: r.y, width: r.width + 170, height: r.height } });
      },
    },
    {
      // The sidebar: New session, the groups of the list and the status dots.
      id: 'start-sidebar',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2000 });
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await around(p, [rail, side], 0) });
      },
    },
    {
      // The filter button's menu open over the list.
      id: 'start-filter',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2000 });
        await p.click(button('Filter and group sessions').replace("b.textContent.trim().startsWith", "(b.getAttribute('aria-label') ?? '').startsWith"), { wait: 800 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [rail, side, last('[role="dialog"], [role="menu"]')], 0) });
      },
    },
    {
      // Groups opened: a folder of yours and a project, with their sessions along a line under the heading.
      id: 'start-list',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2000 });
        const head = (name) => `js:[...document.querySelectorAll('aside[data-tour="sidebar"] *')].find((e) => !e.children.length && e.textContent.trim() === ${JSON.stringify(name)})`;
        await p.click(head('Reports'), { wait: 700 });
        await p.click(`js:(${head('Shop website').slice(3)}).closest('[class*="group/head"]').querySelector('svg')`, { wait: 700 });
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await around(p, [side], 0) });
      },
    },
    {
      // Several sessions picked with Ctrl+click: the bar with the actions takes the place of New session.
      id: 'start-select',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2000 });
        const title = (t) => `js:[...document.querySelectorAll('aside[data-tour="sidebar"] *')].find((e) => !e.children.length && e.textContent.trim().startsWith(${JSON.stringify(t)}))`;
        for (const t of ['Pictures for the Lisbon trip blog', 'Compare e-bikes for a hilly']) {
          await p.waitFor(`!!(${title(t).slice(3)})`, { what: t });
          const b = await p.box(title(t));
          const x = b.x + b.width / 2;
          const y = b.y + b.height / 2;
          await p.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
          await p.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1, modifiers: 2 });
          await p.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1, modifiers: 2 });
          await sleep(500);
        }
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await around(p, [side], 0) });
      },
    },
    {
      // The start page as it opens: the message box, its choices, While you were away, the starter ideas and Today.
      id: 'start-page',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2200 });
        await p.park();
        await sleep(600);
        const m = await main(p, await bottomOf(p, `js:[...document.querySelectorAll('main *')].find((e) => !e.children.length && e.textContent.trim().startsWith('Today'))`, 40));
        return p.shot(ctx.file, { clip: m });
      },
    },
    {
      // While you were away, opened.
      id: 'start-away',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2200 });
        await p.click(`js:[...document.querySelectorAll('main button')].find((b) => /needs you|failed|done/.test(b.textContent))`, { wait: 900 });
        await p.park();
        await sleep(1500);
        return p.shot(ctx.file, { clip: await main(p, await bottomOf(p, `js:[...document.querySelectorAll('main *')].find((e) => !e.children.length && e.textContent.trim().startsWith('Try one'))`, -45)) });
      },
    },
    {
      // The search box with a word typed: groups of results and the preview of the one picked.
      id: 'start-search',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/', { settle: 1800 });
        await p.key('k', 'KeyK', 75, 2);
        await sleep(800);
        await p.type('tram');
        await sleep(1500);
        await p.key('ArrowDown', 'ArrowDown', 40);
        await p.key('ArrowDown', 'ArrowDown', 40);
        await sleep(1200);
        await p.park();
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
      },
    },
    {
      // Its Search in list.
      id: 'start-search-in',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/', { settle: 1800 });
        await p.key('k', 'KeyK', 75, 2);
        await sleep(800);
        await p.click(chip('[role="dialog"]', 'Everywhere'), { wait: 800 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
      },
    },
    {
      // Help's first page: the box for a question and the cards of the topics.
      id: 'start-help',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/guide', { settle: 2200 });
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await around(p, ['nav[data-rail]', 'main'], 0) });
      },
    },
    {
      // On a phone: the sidebar as a drawer, the tools in a grid at its foot.
      id: 'start-phone',
      phone: true,
      width: 390,
      height: 844,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2200 });
        await p.click('[aria-label="Menu"]', { wait: 1000 });
        return p.shot(ctx.file, { maxWidth: 780 });
      },
    },
  ];
};
