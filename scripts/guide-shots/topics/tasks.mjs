// The Scheduled tasks topic's pictures (docs/guide/12-tasks.md): the list's rows and a task's menu, the week in Schedules, the
// new-task form, a watcher's form, a webhook task's form, the examples, a task's history and the move dialog. The demo's
// scheduled tasks depend on the time of day (demo.mjs leaves out those due within three hours), so these shots make the tasks
// they show themselves, at times well away from now, once for both themes; their runs are written into the database.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const HOUR = 3_600_000;
const MIN = 60_000;
let made = null;

/** The hour now in the demo's time zone (as demo.mjs reads it). */
const hourNow = () => Number(new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: 'America/New_York' }).format(Date.now()));
/** The first of these times of day that is at least three hours from now. */
const awayTime = (...times) => times.find((t) => (Number(t.split(':')[0]) - hourNow() + 24) % 24 >= 3 && (hourNow() - Number(t.split(':')[0]) + 24) % 24 >= 1) ?? times[times.length - 1];

export default ({ sleep, main, bottomOf, around, last, button, anyButton, cardWith, cardWithAny, withDb }) => {
  const dialog = last('[role="dialog"]');

  /** The tasks these pictures show, and a week of runs for them. */
  const tasks = async (ctx) => {
    if (made) return made;
    const have = (await ctx.api('GET', '/api/tasks')).tasks ?? [];
    const home = ctx.home;
    const cwd = path.join(home, 'Hydor/Tasks');
    const shop = path.join(home, 'code/shop-api');
    fs.mkdirSync(path.join(cwd, 'Invoices'), { recursive: true });
    const add = async (name, body) => {
      const old = have.find((t) => t.name === name);
      if (old) return old;
      const r = await ctx.api('POST', '/api/tasks', { name, agent: 'claude', model: 'sonnet', cwd, ...body });
      return r.task ?? r;
    };
    const brief = await add('Morning brief', { prompt: 'The weather in Portland, my calendar for today and the news I follow, in five lines.', schedule: { kind: 'daily', time: awayTime('07:30', '06:00', '08:30', '05:30'), days: [1, 2, 3, 4, 5] }, extra: { assistant: 'general' } });
    const invoices = await add('New invoices', { prompt: 'Name each new invoice by its date and supplier, file it in Invoices/2026 and add a row to the expenses sheet.', schedule: { kind: 'watch', minutes: 15, watch: { kind: 'folder', path: path.join(cwd, 'Invoices'), pattern: '*.pdf' } } });
    const review = await add('Review new pull requests', {
      prompt: 'Review this pull request: {{body.pull_request.html_url}}. Say what it changes, what could break and what to fix first. Do not push or merge.',
      cwd: shop,
      mode: 'default',
      schedule: { kind: 'webhook', secret: 'demo-signing-secret', concurrency: { key: '{{body.pull_request.number}}', policy: 'coalesce-latest' }, filter: { path: 'body.action', value: 'opened' }, perDay: 20 },
    });
    const report = await add('Weekly shop report', { prompt: 'Sales, refunds and the slowest pages of the shop last week, with what changed since the week before.', cwd: shop, schedule: { kind: 'daily', time: awayTime('08:00', '10:30', '16:00'), days: [1] } });
    const ids = Object.fromEntries([brief, invoices, review, report].map((t) => [t.name, t.id]));
    // Runs: the last days of the week, as the app keeps them (outcome, what started them, cost, the session).
    await withDb(ctx, ({ db }) => {
      const now = Date.now();
      // A wall-clock time in the demo's zone, d days back.
      const ny = (t) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t).map((x) => [x.type, Number(x.value)]));
      const wall = ny(new Date(now));
      const offset = Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute) - Math.floor(now / MIN) * MIN;
      const day = (d, h, m) => Date.UTC(wall.year, wall.month - 1, wall.day - d, h, m) - offset;
      const put = db.prepare('insert into task_runs (id, task_id, trigger, started_at, ended_at, status, summary, cost_usd, key, dry) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
      const run = (name, at, trigger, status, summary, cost, key) => {
        if (!ids[name]) return;
        const secs = (3 + (at % 7)) * 6 * 1000;
        if (at + secs < now) put.run(crypto.randomBytes(8).toString('hex'), ids[name], trigger, at, at + secs, status, summary, cost, key ?? null, null);
      };
      const briefKey = ctx.sessions.brief?.key;
      for (const [d, status, summary, cost] of [
        [1, 'done', 'Cloudy, 8 °C, rain after 4 pm. Two meetings: design review at 10, dentist at 3.', 0.04],
        [2, 'done', 'Sunny, 11 °C. Standup at 9:30 and a call with Maria at 2.', 0.04],
        [3, 'done', 'Fog until noon, then clear. Nothing on your calendar until 1.', 0.03],
        [4, 'error', 'The weather service did not answer: tried three times.', 0.01],
        [5, 'done', 'Rain all day, 6 °C. Your train to Boston leaves at 8:12.', 0.04],
      ]) {
        const [h, m] = (brief.schedule?.time ?? '07:30').split(':').map(Number);
        run('Morning brief', day(d, h, m), 'schedule', status, summary, cost, d === 1 ? briefKey : null);
      }
      run('New invoices', day(0, 3, 14), 'watcher', 'done', 'Filed invoice-0412.pdf from Fjord Printing (€214.00) and added it to the expenses sheet.', 0.06);
      run('New invoices', day(1, 15, 41), 'watcher', 'done', 'Filed 2 invoices: Norden Hosting and Lark Stationery.', 0.09);
      run('New invoices', day(2, 11, 2), 'watcher', 'partial', 'Filed one; the second PDF is a scan the agent could not read.', 0.07);
      run('Review new pull requests', day(0, 9, 12), 'webhook', 'done', 'PR 482: the discount change skips orders with a gift note. Two fixes suggested, nothing pushed.', 0.21);
      run('Review new pull requests', day(1, 16, 5), 'webhook', 'done', 'PR 479: a small rename, safe to merge once the tests pass.', 0.11);
      run('Review new pull requests', day(3, 10, 30), 'webhook', 'blocked', 'Cannot read the PR: the repository needs a GitHub sign-in.', 0.02);
      run('Weekly shop report', day(1, 8, 0), 'schedule', 'done', 'Sales up 6% to €18,420, 14 refunds, slowest page: the checkout at 2.1 s.', 0.18);
    });
    return (made = ids);
  };

  /** The Settings page with its task rows loaded, and the first row's card. */
  const open = async (p, ctx, query = '') => {
    await tasks(ctx);
    await ctx.go(`/settings?s=tasks${query}`, { settle: 2200 });
    await p.park();
    await sleep(500);
  };
  const titleOf = (text) => `js:[...document.querySelectorAll('main *')].find((e) => e.textContent.trim() === ${JSON.stringify(text)} && ![...e.children].some((c) => c.textContent.trim() === ${JSON.stringify(text)}))`;
  /** The demo's folders live in a scratch folder: the pictures show them under ~. */
  const hideHome = (p) =>
    p.eval(`(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = n.nodeValue.replace(/\\/dev\\/shm\\/guide-shots-demo-[A-Za-z0-9]+\\/home/g, '~'); })()`);
  /** The part of the form from its When label down to the end of the box of options under it. */
  const whenPart = async (p, boxText) => {
    const label = `js:[...document.querySelectorAll('[role="dialog"] div')].find((e) => e.textContent.trim() === 'When')`;
    const box = `js:[...document.querySelectorAll('[role="dialog"] .rounded-xl, [role="dialog"] .rounded-2xl')].filter((e) => e.textContent.includes(${JSON.stringify(boxText)})).pop()`;
    const dlg = await p.box(dialog);
    const c = await around(p, [label, box], 14);
    return { x: dlg.x, y: c.y, width: dlg.width, height: c.height };
  };
  const row = (name) => `js:(() => { const el = [...document.querySelectorAll('main *')].find((e) => e.textContent.trim() === ${JSON.stringify(name)} && ![...e.children].some((c) => c.textContent.trim() === ${JSON.stringify(name)})); let n = el; while (n && n.parentElement && !n.querySelector('[aria-label="Task menu"]')) n = n.parentElement; return n; })()`;

  /** A button of the open form by its words. */
  const js_in_dialog = (text) => `js:[...document.querySelectorAll('[role="dialog"] button')].find((b) => b.textContent.trim() === ${JSON.stringify(text)})`;
  const menuOf = (name) => `js:(${row(name).slice(3)}).querySelector('[aria-label="Task menu"]')`;
  const historyOf = (name) => `js:(() => { let n = (${row(name).slice(3)}); while (n && !n.querySelector('button[aria-expanded]')) n = n.parentElement; return n?.querySelector('button[aria-expanded]'); })()`;
  return [
    {
      id: 'tasks-row',
      height: 1000,
      async take(p, ctx) {
        await open(p, ctx);
        await hideHome(p);
        await p.click(menuOf('Morning brief'), { wait: 600 });
        const card = cardWithAny(['Review new pull requests'], '.rounded-xl');
        return p.shot(ctx.file, { clip: await around(p, [titleOf('Your tasks'), card], 12) });
      },
    },
    {
      id: 'tasks-week',
      height: 860,
      async take(p, ctx) {
        await tasks(ctx);
        await ctx.go('/agents/schedules', { settle: 2500 });
        await hideHome(p);
        await p.eval("document.querySelector('[data-schedule-calendar]')?.scrollIntoView({ block: 'start' })");
        await p.park();
        await sleep(600);
        return p.shot(ctx.file, { clip: await main(p) });
      },
    },
    {
      id: 'tasks-form',
      height: 1500,
      async take(p, ctx) {
        await open(p, ctx);
        await p.click(button('New task'), { wait: 900 });
        await p.click('input[placeholder^="Name, e.g."]', { wait: 200 });
        await p.type('Weekly reading digest');
        await p.click('textarea', { wait: 200 });
        await p.type('Sum up the papers I saved this week in five lines, each with why it matters for my thesis.');
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 0) });
      },
    },
    {
      id: 'tasks-watch',
      height: 1500,
      async take(p, ctx) {
        await open(p, ctx);
        await p.click(button('New task'), { wait: 900 });
        await p.click(js_in_dialog('Watch'), { wait: 700 });
        await p.click(js_in_dialog('Page'), { wait: 700 });
        await p.click('[role="dialog"] input[placeholder="https://example.com/product"]', { wait: 200 });
        await p.type('https://velora.bike/ridge-e5');
        await p.click(js_in_dialog('Near a text'), { wait: 500 });
        await p.click('[role="dialog"] input[placeholder="Price"]', { wait: 200 });
        await p.type('Price');
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await whenPart(p, 'Check every') });
      },
    },
    {
      id: 'tasks-webhook',
      height: 1500,
      async take(p, ctx) {
        const ids = await tasks(ctx);
        await open(p, ctx, `&task=${ids['Review new pull requests']}`);
        await sleep(600);
        return p.shot(ctx.file, { clip: await whenPart(p, 'Signing secret') });
      },
    },
    {
      id: 'tasks-examples',
      height: 1300,
      async take(p, ctx) {
        await open(p, ctx);
        await p.eval(`(${button('Show all examples').slice(3)})?.scrollIntoView({ block: 'center' })`);
        await sleep(300);
        await p.click(button('Show all examples'), { wait: 600 });
        await p.eval(`(${titleOf('Start from an example').slice(3)})?.scrollIntoView({ block: 'start' })`);
        await sleep(500);
        await p.park();
        return p.shot(ctx.file, { clip: await around(p, [titleOf('Start from an example'), anyButton('Disk space alert')], 4) });
      },
    },
    {
      id: 'tasks-history',
      height: 1100,
      async take(p, ctx) {
        await open(p, ctx);
        await p.click(historyOf('Morning brief'), { wait: 1200 });
        await hideHome(p);
        await p.park();
        await sleep(400);
        const notes = titleOf('Notes its runs keep');
        const top = await p.box(titleOf('Morning brief'));
        const end = await p.box(notes);
        const card = await p.box(cardWithAny(['Morning brief'], '.rounded-xl'));
        return p.shot(ctx.file, { clip: { x: card.x, y: Math.max(0, top.y - 24), width: card.width, height: end.y + end.height + 34 - Math.max(0, top.y - 24) } });
      },
    },
  ];
};
