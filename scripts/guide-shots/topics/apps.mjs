// The Apps topic's pictures (docs/guide/10-apps.md): one for each part of the Apps page, an app's page, a run, the builder
// and the web apps. The demo's two apps of Alex's are the apps of the pictures; the Trip planner's run and the App
// builder's sketch (demo.mjs) are added by the shots that show them.
import { showcaseSessions, tripRun } from '../demo.mjs';

export default ({ sleep, main, bottomOf, around, last, button, anyButton, session, withDb, settingsShot, sessionPart }) => {
  // What the pictures add to the demo once, for both themes.
  let trip = null;
  let showcase = null;
  const addTrip = async (ctx) => {
    if (!trip) {
      const { template } = await ctx.api('GET', '/api/apps/tpl:trip-planner');
      trip = await withDb(ctx, (c) => tripRun(c.db, ctx.sessions, template));
    }
    return trip;
  };
  const addShowcase = async (ctx) => (showcase ??= await withDb(ctx, (c) => showcaseSessions(c)));
  // The web app of the Apps page and of its own page, made once (the Apps page lists it among yours).
  const addWebApp = async (ctx) => {
    let app = (await ctx.api('GET', '/api/webapps')).apps.find((a) => a.name === 'Bike shop bookings');
    app ??= (await ctx.api('POST', '/api/webapps/scratch', { name: 'Bike shop bookings' })).app;
    return app;
  };
  const ownApp = async (ctx, name) => (await ctx.api('GET', '/api/apps')).apps.find((a) => a.name === name).id;
  const tab = (name) => `js:[...document.querySelectorAll('button')].find((b) => b.textContent.trim().startsWith(${JSON.stringify(name)}))`;
  const scrollTo = (p, target) => p.eval(`(${target.slice(3)})?.scrollIntoView({ block: 'center' })`);
  // A text alone in its element, and one starting with these words.
  const leaf = (text) => `js:[...document.querySelectorAll('body *')].filter((e) => !e.children.length && e.textContent.trim() === ${JSON.stringify(text)}).pop()`;
  const leafStarts = (text) => `js:[...document.querySelectorAll('body *')].filter((e) => !e.children.length && e.textContent.trim().startsWith(${JSON.stringify(text)})).pop()`;

  /** Where an element of the app's view (in its sandboxed frame) is on the page, in CSS pixels. */
  const inView = async (p, find) => {
    const frame = await p.box(`js:document.querySelector('iframe')`);
    if (!frame) throw new Error('no view frame');
    const { frameTree } = await p.send('Page.getFrameTree');
    const all = [];
    const walk = (t) => (all.push(t.frame), (t.childFrames ?? []).forEach(walk));
    walk(frameTree);
    for (const f of all.slice(1)) {
      try {
        const { executionContextId } = await p.send('Page.createIsolatedWorld', { frameId: f.id, worldName: 'shots' });
        const r = await p.send('Runtime.evaluate', { contextId: executionContextId, returnByValue: true, expression: `(() => { const el = ${find}; if (!el) return null; const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }; })()` });
        const b = r.result?.value;
        if (b) return { x: frame.x + b.x, y: frame.y + b.y, width: b.width, height: b.height };
      } catch {}
    }
    throw new Error('not found in the view');
  };
  const clickAt = async (p, b) => {
    const x = b.x + b.width / 2;
    const y = b.y + b.height / 2;
    await p.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await p.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await p.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  };

  return [
    {
      // The Apps page: the column of places, the find box, what was used lately and your own apps.
      id: 'apps-places',
      height: 1000,
      setup: async (ctx) => (await addTrip(ctx), await addWebApp(ctx), {}),
      async take(p, ctx) {
        await ctx.go('/apps', { settle: 1800 });
        await p.park();
        const connected = `js:[...document.querySelectorAll('button, a')].find((b) => b.textContent.trim().startsWith('Connected apps'))`;
        return p.shot(ctx.file, { clip: await main(p, await bottomOf(p, connected, 24)) });
      },
    },
    {
      // A ready-made app's page: its form, what you get, where it can run, how it works.
      id: 'apps-form',
      height: 1240,
      async take(p, ctx) {
        await ctx.go('/apps/t/trip-planner', { settle: 1800 });
        await p.park();
        const run = button('Run');
        return p.shot(ctx.file, { clip: await main(p, await bottomOf(p, run, 70)) });
      },
    },
    {
      // The line under the form with its pickers open.
      id: 'apps-pickers',
      height: 1300,
      async take(p, ctx) {
        await ctx.go('/apps/t/trip-planner', { settle: 1800 });
        await p.click(button('Change'), { wait: 700 });
        await p.park();
        await sleep(400);
        const options = tab('More options');
        return p.shot(ctx.file, { clip: await around(p, [options, button('Run')], 16) });
      },
    },
    // An agent ran the Trip planner for you in a session: its card under the reply.
    sessionPart('apps-agent-card', 'lisbon', {
      height: 1000,
      setup: async (ctx) => (await addTrip(ctx), {}),
      async clip(p) {
        const top = await p.box(leafStarts('Here is your plan'));
        const frame = await p.box(`js:document.querySelector('iframe')`);
        const m = await main(p);
        return { x: m.x, y: Math.max(0, top.y - 12), width: m.width, height: frame.y + 215 - Math.max(0, top.y - 12) };
      },
    }),
    // Settings → Apps: About you, and which program runs the ready-made apps.
    {
      id: 'apps-about-you',
      height: 1100,
      async take(p, ctx) {
        await ctx.go('/settings?s=apps', { settle: 1500 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [leaf('About you'), leafStarts('None yet.')], 28) });
      },
    },
    {
      // A finished run: where it came from, its status card and its result in the app's view.
      id: 'apps-run',
      height: 1000,
      setup: async (ctx) => (await addTrip(ctx), {}),
      async take(p, ctx) {
        await ctx.go(`/apps/runs/${trip}`, { settle: 3000 });
        await p.park();
        await sleep(800);
        return p.shot(ctx.file, { clip: await main(p, 640) });
      },
    },
    {
      // The view's other pages: a click on Day by day in a finished run.
      id: 'apps-view',
      height: 900,
      setup: async (ctx) => (await addTrip(ctx), {}),
      async take(p, ctx) {
        await ctx.go(`/apps/runs/${trip}`, { settle: 3000 });
        await p.waitFor(`!!document.querySelector('iframe')`, { what: 'the view' });
        await sleep(1500);
        await clickAt(p, await inView(p, `[...document.querySelectorAll('button, a, [role=tab]')].find((e) => e.textContent.trim() === 'Day by day')`));
        await sleep(1800);
        await p.park();
        return p.shot(ctx.file, { clip: await main(p, 820) });
      },
    },
    {
      // The box at the foot of a run's page, for asking for a change.
      id: 'apps-followup',
      height: 900,
      setup: async (ctx) => (await addTrip(ctx), {}),
      async take(p, ctx) {
        await ctx.go(`/apps/runs/${trip}`, { settle: 3000 });
        await p.waitFor(`!!document.querySelector('textarea')`, { what: 'the box' });
        await p.click('textarea');
        await p.type('Swap days 2 and 3, and make the last day lighter');
        await p.park();
        await sleep(500);
        const box = await p.box('textarea');
        const m = await main(p);
        return p.shot(ctx.file, { clip: { x: m.x, y: Math.max(0, box.y - 330), width: m.width, height: Math.min(p.size.height, box.y + box.height + 40) - Math.max(0, box.y - 330) } });
      },
    },
    {
      // New app → Choose what to make: the large box and the ideas to start from.
      id: 'apps-make',
      height: 760,
      async take(p, ctx) {
        await ctx.go('/apps/make', { settle: 1800 });
        await p.park();
        const m = await main(p, await bottomOf(p, leaf('An app with agents at work'), 34));
        return p.shot(ctx.file, { clip: m });
      },
    },
    // The App builder's sketch of a new app, in its conversation.
    sessionPart('apps-sketch', (ctx) => `/s/${encodeURIComponent(showcase.builder.key)}`, {
      height: 1100,
      setup: async (ctx) => (await addShowcase(ctx), {}),
      prepare: async (p) => {
        await p.waitFor(`[...document.querySelectorAll('body *')].some((e) => !e.children.length && e.textContent.includes('A sketch'))`, { what: 'the sketch' });
        await p.eval(`[...document.querySelectorAll('body *')].filter((e) => !e.children.length && e.textContent.includes('A sketch')).shift().scrollIntoView({ block: 'start' })`);
        await p.eval(`(() => { const e = [...document.querySelectorAll('body *')].filter((x) => !x.children.length && x.textContent.includes('A sketch')).shift(); let n = e; while (n && !(n.scrollHeight > n.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(n).overflowY))) n = n.parentElement; if (n) n.scrollTop -= 62; })()`);
        await sleep(600);
      },
      clip: (p) => main(p),
    }),
    {
      // The builder on a saved app: its tabs, and the form with its preview.
      id: 'apps-builder',
      height: 700,
      async take(p, ctx) {
        const id = await ownApp(ctx, 'Product price check');
        await ctx.go(`/apps/${id}/edit`, { settle: 1800 });
        await p.click(tab('Form'), { wait: 700 });
        await p.park();
        return p.shot(ctx.file, { clip: await main(p, 660) });
      },
    },
    {
      // An app's steps as a graph (a ready-made app opened with Make it mine).
      id: 'apps-graph',
      height: 1100,
      async take(p, ctx) {
        await ctx.go('/apps/new?template=weather-outlook', { settle: 3500 });
        await p.park();
        await sleep(600);
        return p.shot(ctx.file, { clip: await main(p) });
      },
    },
    {
      // The design tab: the view with a made-up answer (a ready-made app opened with Make it mine).
      id: 'apps-design',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/apps/new?template=trip-planner', { settle: 3000 });
        await p.click(tab('Design'), { wait: 2500 });
        await p.park();
        await sleep(800);
        return p.shot(ctx.file, { clip: await main(p) });
      },
    },
    {
      // Your app's API & sharing tab: keys, other agents, the public page.
      id: 'apps-sharing',
      height: 1300,
      async take(p, ctx) {
        const id = await ownApp(ctx, 'Product price check');
        await ctx.go(`/apps/${id}?tab=share`, { settle: 1800 });
        await p.park();
        return p.shot(ctx.file, { clip: await main(p, 1290) });
      },
    },
  ];
};
