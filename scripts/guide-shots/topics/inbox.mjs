// The Inbox topic's pictures (docs/guide/15-inbox.md): an approval and a question answered in the inbox, a call held in the
// Outbox, the rows that open where they wait, the suggestion cards, a session's Notifications menu, and the settings
// for notifications and for suggestions. Ids: inbox-<part>.
// The Outbox's call and the suggestions are made up here and given to the page in place of the server's (a route put
// first wins), so nothing is added to the demo itself.

export default ({ sleep, around, main, last, button, anyButton, sessionMenuButton, sessionPart, popup }) => {
  const HOUR = 3_600_000;
  const MIN = 60_000;

  /** The inbox as the run gives it, with a call held in the Outbox put first. */
  const withOutbox = (p, ctx) => {
    const was = p.routes.find((r) => r.test.test('http://demo/api/inbox'));
    p.routes.unshift({
      test: /\/api\/inbox(\?|$)/,
      handler: async (req) => {
        const real = req.method === 'GET' ? (await was?.handler(req))?.json : null;
        if (!real) return null;
        const call = {
          id: 'demo-held-1',
          status: 'held',
          key: ctx.sessions.lisbon.key,
          session: '4 days in Lisbon in May',
          agent: 'claude',
          app: 'gmail',
          appName: 'Gmail',
          tool: 'send_email',
          description: 'Send an email from your Gmail account.',
          input: {
            to: 'reservations@casadoalto.example',
            subject: 'Booking for two, 12 to 15 May',
            body: 'Hello,\n\nCould you hold a double room with a view for 12 to 15 May? We would arrive in the afternoon of the 12th.\n\nThank you,\nAlex',
          },
          schema: { properties: { to: { type: 'string' }, cc: { type: 'string' }, subject: { type: 'string' }, body: { type: 'string' } }, required: ['to', 'subject', 'body'] },
          shape: 'email',
          at: Date.now() - 4 * MIN,
        };
        const item = { id: 'outbox:demo-held-1', kind: 'outbox', title: 'Gmail · send_email', key: call.key, session: call.session, agent: 'claude', at: call.at, path: `/s/${encodeURIComponent(call.key)}`, outbox: call };
        return { json: { items: [item, ...real.items] } };
      },
    });
  };

  /** What GET /api/suggestions says: suggestions on, four cards (one of each kind), and how each kind did. */
  const suggestions = (ctx, o = {}) => {
    const now = Date.now();
    const at = (ms) => now - ms;
    return {
      settings: { on: true, connected: false, continuous: false, time: '08:00', kinds: ['pickup', 'heads-up', 'related', 'reminder'], model: 'helper', capUsd: 0.25 },
      items: [
        { id: 's1', kind: 'pickup', title: 'Finish the checkout tests', evidence: [{ text: 'The last test to fix is the voucher on an empty basket.', at: at(3 * HOUR), path: `/s/${encodeURIComponent(ctx.sessions.checkout.key)}` }], questions: [{ text: 'Which browsers should I test?', options: ['All supported browsers', 'Chrome only'] }], why: 'Your session “Fix the checkout tests” stopped with one test failing, and nothing has changed since yesterday.', prompt: 'Carry on with the failing checkout test.', cwd: ctx.sessions.checkout.cwd, path: `/s/${encodeURIComponent(ctx.sessions.checkout.key)}`, status: 'new', at: at(2 * HOUR) },
        { id: 's2', kind: 'heads-up', title: 'The reranker run finished', why: 'The run “Fine-tune the reranker” ended an hour ago, with dev nDCG@10 at 0.5412 against 0.5188 before.', path: '/experiments', status: 'new', at: at(2 * HOUR + 5 * MIN) },
        { id: 's3', kind: 'related', title: 'A new paper on query rewriting for product search', why: 'It reports gains on short queries like the ones in your shop’s search logs.', link: 'https://example.com/papers/query-rewriting', prompt: 'Read this paper and say what it would change for our search.', status: 'new', at: at(2 * HOUR + 8 * MIN) },
        { id: 's4', kind: 'reminder', title: 'Send the thesis outline to Maria', why: 'You said on Monday you would send it before Friday.', prompt: 'Draft a short email to Maria with the thesis outline attached.', status: 'new', at: at(2 * HOUR + 10 * MIN) },
      ],
      stats: [
        { kind: 'pickup', shown: 14, acted: 9, dismissed: 1, rate: 9 / 14 },
        { kind: 'heads-up', shown: 11, acted: 6, dismissed: 2, rate: 6 / 11 },
        { kind: 'related', shown: 8, acted: 2, dismissed: 4, rate: 2 / 8 },
        { kind: 'reminder', shown: 5, acted: 4, dismissed: 0, rate: 4 / 5 },
      ],
      last: { id: 'pass1', at: at(2 * HOUR), trigger: 'morning', made: 4, costUsd: 0.04, asked: true },
      offer: false,
      running: false,
      costNote: 'A pass uses the helper model: about $0.04 with the one set in Settings → Models.',
      ...o,
    };
  };
  const withSuggestions = async (p, ctx) => {
    await p.route(/\/api\/suggestions(\?|$)/, async (req) => (req.method === 'GET' ? { json: suggestions(ctx) } : null));
  };

  /** The card of Settings rows that holds a row labelled `text`: the first ancestor taller than two rows. */
  const cardOf = (text) =>
    `js:(() => { let e = [...document.querySelectorAll('main *')].find((x) => !x.children.length && x.textContent.trim() === ${JSON.stringify(text)}); while (e && e.getBoundingClientRect().height < 150) e = e.parentElement; return e; })()`;

  // Only the selected request is open in the inspector.
  const request = (text) => `js:[...document.querySelectorAll('main section > button[aria-pressed]')].find((e) => e.textContent.includes(${JSON.stringify(text)}))`;
  const inspector = "js:[...document.querySelectorAll('main .inbox-inspector')].find((el) => el.getBoundingClientRect().height > 0)";

  return [
    {
      // An approval and a question, as the same cards the sessions show, answered here.
      id: 'inbox-answer',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/inbox', { settle: 1800 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [request('Run a command'), request('Where would you like to stay?'), inspector], 14) });
      },
    },
    {
      // A call held in the Outbox: an email to change, then Send or Drop.
      id: 'inbox-outbox',
      height: 900,
      async take(p, ctx) {
        withOutbox(p, ctx);
        await ctx.go('/inbox', { settle: 1800 });
        await p.park();
        await sleep(400);
        await p.click(request('Gmail'), { wait: 450 });
        await p.park();
        return p.shot(ctx.file, { clip: await around(p, [inspector], 12) });
      },
    },
    {
      // What is answered where it waits: a browser that needs you, a skill to review.
      id: 'inbox-rest',
      height: 800,
      async take(p, ctx) {
        await ctx.go('/inbox', { settle: 1800 });
        await p.click(request('Sign in to velora.bike'), { wait: 450 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [request('Sign in to velora.bike'), request('A new skill to review'), inspector], 6) });
      },
    },
    {
      // Suggestions with a task selected, its source and an optional question.
      id: 'inbox-suggestions',
      height: 1700,
      async take(p, ctx) {
        await withSuggestions(p, ctx);
        await ctx.go('/inbox', { settle: 2000 });
        await p.click(anyButton('Suggestions'), { wait: 350 });
        await p.click('[data-tip="suggestions"] button[aria-pressed]', { wait: 300 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, ['[data-tip="suggestions"]'], 12) });
      },
    },
    // A session's menu: Notifications and its three choices.
    sessionPart('inbox-mute', 'checkout', {
      height: 900,
      async prepare(p) {
        await p.click(sessionMenuButton, { wait: 700 });
        await p.click(anyButton('Notifications'), { wait: 800 });
        await p.park();
      },
      clip: (p) => around(p, [popup], 8),
    }),
    {
      // Settings → App → Notifications: the two switches for this device.
      id: 'inbox-notifications',
      height: 700,
      async take(p, ctx) {
        // The headless browser has notifications blocked: show the switch as it is before you turn it on.
        await p.initScript(`Object.defineProperty(Notification, 'permission', { get: () => 'default' });`);
        await ctx.go('/settings?s=notifications', { settle: 1800 });
        await p.park();
        await sleep(400);
        const title = `js:[...document.querySelectorAll('main h1, main h2')].find((x) => x.textContent.trim() === 'Notifications')`;
        const sound = cardOf('Sound');
        return p.shot(ctx.file, { clip: await around(p, [title, sound], 16) });
      },
    },
    {
      // Settings → Capabilities → Inbox: the suggestions' switch, time, model, cap, kinds and what you acted on.
      id: 'inbox-settings',
      height: 1500,
      async take(p, ctx) {
        await withSuggestions(p, ctx);
        await ctx.go('/settings?s=inbox', { settle: 2000 });
        await p.park();
        await sleep(400);
        const title = `js:[...document.querySelectorAll('main h1, main h2')].find((x) => x.textContent.trim() === 'Inbox')`;
        const lastCard = cardOf('Reminder');
        return p.shot(ctx.file, { clip: await around(p, [title, lastCard], 16) });
      },
    },
  ];
};
