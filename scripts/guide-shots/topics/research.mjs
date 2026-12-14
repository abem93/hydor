// The Deep research, second opinions and several agents topic's pictures (docs/guide/08-research.md): a deep research's bar
// and researchers, the Hydor subagents' card, a swarm's board, the second opinion's card, the arena's menu and
// compare page, and the spending cap's dialog. Their ids are research-<part>.
//
// What they show is added once, to the demo: the subagents' lead (guideSubagents, shared with the Sessions topic's picture:
// it is found by its title when it is there already), a swarm on a double charge (websiteSwarm), a second opinion on the
// Invoices session, a match of three models and a cap on the Checkout session.
import { Transcript, guideSubagents, guideSubagentsLive, websiteSwarm } from '../demo.mjs';
import path from 'node:path';

const MIN = 60_000;

export default ({ sleep, main, around, bottomOf, button, anyButton, last, chip, session, startMenu, withDb, sessionPart, working, sessionMenuButton, popup }) => {
  const once = new Map();
  const doOnce = (key, work) => {
    if (!once.has(key)) once.set(key, work());
    return once.get(key);
  };
  const enc = encodeURIComponent;
  const text = (t) => `js:[...document.querySelectorAll('body *')].filter((e) => e.textContent.trim().startsWith(${JSON.stringify(t)}) && ![...e.children].some((c) => c.textContent.trim().startsWith(${JSON.stringify(t)}))).pop()`;
  const card = (t) => `js:(${text(t).slice(3)})?.closest('.rounded-xl, .rounded-2xl')`;

  /** The lead of three Hydor subagents (found when the Sessions topic made it already), its subagents and what the pages are told is running. */
  const lead = (ctx) =>
    doOnce('lead', async () => {
      const list = await ctx.api('GET', '/api/sessions?limit=300');
      const lead = (list.sessions ?? list).find((s) => s.title === 'Why are the product pages slow?');
      if (!lead) return withDb(ctx, guideSubagents);
      const kids = await withDb(ctx, ({ db }) => db.prepare("select data from session_notes where key = ? and kind = 'child' order by at").all(lead.key)
        .map(({ data }) => {
          const { child, title } = JSON.parse(data);
          return { key: child, title };
        }));
      return { key: lead.key, live: guideSubagentsLive(lead.key, kids) };
    });

  /** A swarm on a double charge, with its board (made for the website's picture of one). */
  const swarm = (ctx) => doOnce('swarm', () => withDb(ctx, websiteSwarm));

  /** A second opinion on the Invoices session, as if Codex had answered it. */
  const opinion = (ctx) =>
    doOnce('opinion', async () => {
      const key = ctx.sessions.invoices.key;
      const items = (await ctx.api('GET', `/api/sessions/${enc(key)}/timeline`)).items;
      const anchor = items.filter((i) => i.kind === 'turn').pop()?.id ?? items.pop().id;
      const prompt = items.find((i) => i.kind === 'user');
      await withDb(ctx, ({ db }) => {
        const data = {
          status: 'done',
          reviewer: 'codex',
          reviewerLabel: 'Codex',
          turn: prompt?.id ?? '',
          request: 'Show the total on invoices with two decimals and the currency symbol.',
          startedAt: Date.now() - 70_000,
          endedAt: Date.now() - 20_000,
          files: 2,
          verdict: 'issues',
          summary: 'The total prints with two decimals and the currency symbol, as asked. Two things are left: a total of zero loses its symbol, and the tests only cover euros.',
          findings: [
            { severity: 'important', title: 'A total of zero prints without the currency symbol', detail: 'formatTotal returns an empty string for 0, so an invoice with nothing to pay shows no amount. Return the formatted zero instead.', file: 'src/invoices/format.ts', line: 14 },
            { severity: 'minor', title: 'Only euros are tested', detail: 'Add a case for dollars and for a currency with no decimals, such as yen.', file: 'src/invoices/format.test.ts', line: 8 },
            { severity: 'minor', title: 'The rounding helper is not used here', detail: 'roundMoney already exists and would make the intent clearer.', file: 'src/invoices/format.ts', line: 9 },
          ],
        };
        db.prepare("insert into session_notes (id, key, kind, at, anchor, data) values (?, ?, 'opinion', ?, ?, ?)").run('demoopinion1', key, Date.now() - 70_000, anchor, JSON.stringify(data));
      });
    });

  /** A match of three models on one prompt, each a session with its own reply. Returns the match's id. */
  const match = (ctx) =>
    doOnce('match', async () => {
      const cwd = ctx.sessions.checkout.cwd;
      const projects = path.join(ctx.home, '.claude/projects');
      const prompt = 'Write the two-sentence description for the Velora Ridge E5 on our shop page. Mention the range and the price.';
      const replies = [
        ['opus', 'Opus 5.5', 'The Velora Ridge E5 is a mid-drive e-bike for hilly commutes, with a real-world range of 90 km and a 500 Wh battery that charges in four hours. At $1,799 it is the lightest bike in its class, and it comes ready for racks and fenders.'],
        ['sonnet', 'Sonnet 5.5', 'Climb the steepest streets without thinking about it: the Velora Ridge E5 pairs a quiet mid-drive motor with a battery that lasts up to 90 km. $1,799, with free assembly.'],
        ['haiku', 'Haiku 5.5', 'The Velora Ridge E5 is an electric bike with a range of 90 km. It costs $1,799.'],
      ];
      const id = `ar${Math.random().toString(16).slice(2, 12)}`;
      const ts = replies.map(([model, , reply], i) => {
        const t = new Transcript({ cwd, at: Date.now() - (6 - i) * MIN, branch: 'main' });
        t.user(prompt);
        t.wait(20_000).say([reply], { out: 90 });
        t.title('Velora Ridge E5 description').save(projects);
        return { t, model };
      });
      await withDb(ctx, async ({ db }) => {
        const row = db.prepare(
          `insert into app_sessions (key, agent, created_by_app, extra, created_at, updated_at) values (?, 'claude', 1, ?, ?, ?)
           on conflict(key) do update set created_by_app = 1, extra = excluded.extra`,
        );
        ts.forEach(({ t }, i) => row.run(t.key, JSON.stringify({ arena: id }), Date.now() - (6 - i) * MIN, Date.now() - MIN));
        db.exec('create table if not exists arena_matches (id text primary key, prompt text not null, created_at integer not null, entries text not null, winner text, decided_at integer)');
      });
      // The app reads its sessions' transcripts a moment after they are written.
      for (let i = 0; i < 60; i++) {
        const r = await ctx.api('GET', '/api/sessions?limit=300');
        const have = new Set((r.sessions ?? r).map((s) => s.key));
        if (ts.every(({ t }) => have.has(t.key))) break;
        await sleep(500);
      }
      await withDb(ctx, async ({ db }) => {
        const entries = ts.map(({ t, model }) => ({ agent: 'claude', model, key: t.key }));
        db.prepare('insert into arena_matches (id, prompt, created_at, entries) values (?, ?, ?, ?)').run(id, prompt, Date.now() - 6 * MIN, JSON.stringify(entries));
      });
      return id;
    });

  return [
    // A deep research under way: its bar and the researchers' card in the lead's conversation.
    {
      id: 'research-bar',
      height: 620,
      async setup(ctx) {
        const l = await lead(ctx);
        return l.live;
      },
      async take(p, ctx) {
        const l = await lead(ctx);
        await ctx.api('PATCH', `/api/sessions/${enc(l.key)}/extra`, { research: { breadth: 4, depth: 2, queries: 60, format: 'page' } });
        await withDb(ctx, ({ db }) => {
          const set = db.prepare('insert into kv (k, v) values (?, ?) on conflict(k) do update set v = excluded.v');
          set.run(`research.used.${l.key}`, '12');
          set.run(`research.rounds.${l.key}`, '1');
        });
        try {
          await ctx.go(`/s/${enc(l.key)}`, { settle: 2500 });
          await p.waitFor(`document.body.innerText.includes('Deep research')`, { what: 'the bar', timeout: 8000 }).catch(() => {});
          await p.park();
          await sleep(600);
          const bar = await p.box('[data-tip="research"]');
          const top = await p.box(card('3 researchers'));
          const y = Math.max(0, Math.min(top?.y ?? bar.y - 220, bar.y - 40) - 14);
          const m = await main(p);
          return await p.shot(ctx.file, { clip: { ...m, y, height: bar.y + bar.height + 6 - y } });
        } finally {
          await ctx.api('PATCH', `/api/sessions/${enc(l.key)}/extra`, { research: null });
        }
      },
    },
    // Hydor subagents: their card in the lead's conversation.
    {
      id: 'research-subagents',
      height: 800,
      async setup(ctx) {
        return (await lead(ctx)).live;
      },
      async take(p, ctx) {
        const l = await lead(ctx);
        await ctx.go(`/s/${enc(l.key)}`, { settle: 2500 });
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await around(p, [card('3 Hydor subagents')], 14) });
      },
    },
    // A swarm: the lead's bar and the board over it (members, and their posts).
    {
      id: 'research-swarm',
      height: 900,
      async setup(ctx) {
        return (await swarm(ctx)).live;
      },
      async take(p, ctx) {
        const s = await swarm(ctx);
        await ctx.go(`/s/${enc(s.key)}`, { settle: 2500 });
        await p.click(`js:[...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Board').pop()`, { wait: 1500 });
        await p.waitFor(`document.body.innerText.includes('20 of 20 orders')`, { what: 'the posts' });
        await p.park();
        await sleep(600);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
      },
    },
    // Its card under the turn, opened.
    {
      id: 'research-opinion',
      height: 1000,
      async setup(ctx) {
        await opinion(ctx);
        return {};
      },
      async take(p, ctx) {
        await opinion(ctx);
        await ctx.go(session(ctx, 'invoices'), { settle: 2500 });
        await p.park();
        await sleep(600);
        return p.shot(ctx.file, { clip: await around(p, [card('Second opinion')], 14) });
      },
    },
    // The start page's Arena choice.
    startMenu('research-arena-start', 'Options', {
      text: 'Write the two-sentence description for the Velora Ridge E5 on our shop page.',
      alone: true,
      before: (ctx) => ctx.api('PUT', '/api/tips', { explained: ['arena'] }),
      then: async (p) => {
        await p.click(chip('[role="dialog"]', 'Arena'), { wait: 700 });
        await p.click(chip('[role="dialog"]', 'Compare models'), { wait: 900 });
      },
    }),
    // The compare page: one column for each model's answer.
    {
      id: 'research-arena',
      height: 800,
      async setup(ctx) {
        await match(ctx);
        return {};
      },
      async take(p, ctx) {
        const id = await match(ctx);
        await ctx.go(`/arena/${id}`, { settle: 3000 });
        await p.park();
        await sleep(600);
        return p.shot(ctx.file, { clip: await main(p, await bottomOf(p, last('main .grid > *'), 24)) });
      },
    },
    // The cap's window, on a session with a $5 cap.
    sessionPart('research-cap', 'checkout', {
      height: 900,
      setup: (ctx) => ({ [ctx.sessions.checkout.key]: working(ctx.sessions.checkout.since) }),
      prepare: async (p, ctx) => {
        await ctx.api('PUT', `/api/budget/${enc(ctx.sessions.checkout.key)}`, { capUsd: 5 });
        await ctx.go(session(ctx, 'checkout'), { settle: 2000 });
        await p.click(sessionMenuButton, { wait: 800 });
        await p.click(anyButton('Session settings'), { wait: 800 });
        await p.click(anyButton('Spending cap'), { wait: 1000 });
      },
      clip: (p) => around(p, [last('[role="dialog"]')], 0),
    }),
  ];
};
