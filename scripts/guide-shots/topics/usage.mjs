// The Usage topic's pictures (docs/guide/18-usage.md): the limits cards, a limit's notice on the start page and in a session,
// the limit-reset question, Activity, Model prices, a session's spending cap and the budgets. The demo's plans have two
// accounts and no resets, so each shot that needs more answers /api/usage itself (made-up numbers, nothing from a real account).
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

export default ({ sleep, main, around, button, last, session, withDb }) => {
  const win = (now, id, label, used, resetsIn, windowMinutes) => ({ id, label, usedPercent: used, resetsAt: now + resetsIn, windowMinutes });

  /** The four plans' usage, as /api/usage answers: `limited` sets Claude Code's usage used up. */
  const plans = (now, { limited = false } = {}) => {
    const claudeWindows = limited
      ? [win(now, 'session', 'Current session', 100, 1 * HOUR + 31 * MIN, 300), win(now, 'weekly', 'Weekly · all models', 68, 3 * DAY + 5 * HOUR, 10080), win(now, 'weekly-sonnet', 'Weekly · Sonnet only', 31, 3 * DAY + 5 * HOUR, 10080)]
      : [win(now, 'session', 'Current session (5 h)', 22, 3 * HOUR + 12 * MIN, 300), win(now, 'weekly', 'Weekly · all models', 41, 3 * DAY + 5 * HOUR, 10080), win(now, 'weekly-sonnet', 'Weekly · Sonnet only', 18, 3 * DAY + 5 * HOUR, 10080)];
    return {
      claude: {
        agent: 'claude',
        ok: true,
        fetchedAt: now - 2 * MIN,
        account: { email: 'alex@example.com', plan: 'Claude Max' },
        windows: claudeWindows,
        ...(limited ? { limited: { label: 'Current session (5 h)', resetsAt: now + 1 * HOUR + 31 * MIN } } : {}),
        extra: { enabled: true, monthlyLimit: 50, used: 12.4, utilization: 24.8, currency: 'USD' },
        resetCredits: {
          available: 2,
          items: [
            { id: 'grant-1', title: 'Weekly limit reset', left: 2, expiresAt: now + 6 * DAY, usableNow: true, note: 'Works once you hit a limit' },
            { id: 'grant-2', title: 'Limit reset (launch gift)', expiresAt: now + 5 * HOUR, usableNow: true },
          ],
        },
        breakdown: [
          { label: 'Claude Code', percent: 27 },
          { label: 'Claude.ai', percent: 9 },
          { label: 'Cowork', percent: 5 },
        ],
      },
      codex: {
        agent: 'codex',
        ok: true,
        fetchedAt: now - 2 * MIN,
        account: { email: 'alex@example.com', plan: 'plus' },
        windows: [win(now, 'primary', '5-hour window', 12, 2 * HOUR + 40 * MIN, 300), win(now, 'secondary', 'Weekly', 34, 4 * DAY + 2 * HOUR, 10080)],
        credits: { balance: '1250', hasCredits: true },
        daily: Array.from({ length: 30 }, (_, i) => {
          const d = new Date(now - (29 - i) * DAY);
          const weekend = d.getUTCDay() === 0 || d.getUTCDay() === 6;
          return { date: d.toISOString().slice(0, 10), tokens: Math.round((weekend ? 0.3 : 1) * (0.75 + 0.25 * Math.sin(i / 1.7)) * 2.4e6 * (0.7 + i / 60)) };
        }),
        lifetimeTokens: 182_400_000,
      },
      grok: {
        agent: 'grok',
        ok: true,
        fetchedAt: now - 3 * MIN,
        account: { email: 'alex@example.com', plan: 'SuperGrok Heavy' },
        windows: [win(now, 'weekly', 'Weekly', 27, 2 * DAY + 9 * HOUR, 10080)],
        credits: { balance: '18.50' },
        extra: { enabled: true, monthlyLimit: 50, used: 12, currency: 'USD' },
      },
      antigravity: {
        agent: 'antigravity',
        ok: true,
        fetchedAt: now - 4 * MIN,
        account: { email: 'alex@example.com', plan: 'Google AI Pro' },
        windows: [
          win(now, 'gemini-5h', '5 hours · Gemini models', 8, 4 * HOUR + 10 * MIN, 300),
          win(now, 'gemini-week', 'Weekly · Gemini models', 23, 5 * DAY, 10080),
          win(now, 'claude-5h', '5 hours · Claude and GPT models', 46, 2 * HOUR + 5 * MIN, 300),
          win(now, 'claude-week', 'Weekly · Claude and GPT models', 61, 5 * DAY, 10080),
        ],
        credits: { balance: '480' },
      },
    };
  };

  /** Answers /api/usage with these plans (a route put in front of the demo's own). */
  const fakeUsage = (p, usage, accounts = {}) =>
    p.routes.unshift({ test: /\/api\/usage(\?|$)/, handler: async (req) => (req.method === 'GET' ? { json: { ...usage, accounts } } : null) });

  const cardOf = (n) => `js:document.querySelectorAll('.usage-limits section')[${n}]`;
  const dialog = last('[role="dialog"]');
  const noticeWith = (re) => `js:[...document.querySelectorAll('[role="status"]')].find((e) => ${re}.test(e.textContent))`;

  return [
    {
      // Limits: the Claude Code and Codex cards, with the extra usage, the resets, the surfaces and the daily tokens.
      id: 'usage-limits',
      height: 1180,
      async take(p, ctx) {
        await fakeUsage(p, plans(Date.now()));
        await ctx.go('/usage', { settle: 2000 });
        await p.park();
        return p.shot(ctx.file, { clip: await around(p, [cardOf(0), cardOf(1)], 14) });
      },
    },
    {
      // The start page's notice when Claude Code's usage is used up.
      id: 'usage-limit-hit',
      height: 800,
      async take(p, ctx) {
        await fakeUsage(p, plans(Date.now(), { limited: true }));
        await ctx.go('/', { settle: 2000 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, ['[data-tour="composer"]', noticeWith('/usage limit/')], 20) });
      },
    },
    {
      // A session the limit stopped: it continues by itself a minute after the reset.
      id: 'usage-resume',
      height: 800,
      setup: async (ctx) => {
        await ctx.api('PUT', '/api/app-settings', { autoResume: true });
        const key = ctx.sessions.checkout.key;
        return { [key]: { live: undefined, overlay: { items: [], patches: {}, approvals: [] }, summary: { resumeAt: Date.now() + 1 * HOUR + 32 * MIN } } };
      },
      async take(p, ctx) {
        await fakeUsage(p, plans(Date.now(), { limited: true }));
        await ctx.go(session(ctx, 'checkout'), { settle: 2500 });
        await p.park();
        await sleep(600);
        return p.shot(ctx.file, { clip: await around(p, [noticeWith('/Continues by itself/'), 'textarea'], 24) });
      },
    },
    {
      // The question before a limit reset is used.
      id: 'usage-reset',
      height: 1180,
      async take(p, ctx) {
        await fakeUsage(p, plans(Date.now(), { limited: true }));
        await ctx.go('/usage', { settle: 2000 });
        await p.click(button('Use'), { wait: 700 }).catch(() => {});
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 10) });
      },
    },
    {
      // Activity: the period, the tiles and the charts.
      id: 'usage-activity',
      height: 1100,
      async take(p, ctx) {
        await ctx.go('/stats', { settle: 2500 });
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await main(p, 530) });
      },
    },
    {
      // Activity → By model, with the Model prices dialog open.
      id: 'usage-prices',
      height: 1100,
      async take(p, ctx) {
        await ctx.go('/stats', { settle: 2500 });
        await p.eval(`[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Model prices')?.scrollIntoView({ block: 'center' })`);
        await sleep(400);
        await p.click(button('Model prices'), { wait: 900 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 10) });
      },
    },
    {
      // A session's Spending cap dialog, with the checkpoints it asks at.
      id: 'usage-cap',
      height: 900,
      async take(p, ctx) {
        const key = ctx.sessions.checkout.key;
        await ctx.api('PUT', `/api/budget/${encodeURIComponent(key)}`, { capUsd: 5 });
        await ctx.go(session(ctx, 'checkout'), { settle: 2500 });
        await p.click(`js:[...document.querySelectorAll('[aria-label="Session menu"], [title="Session menu"]')].pop()`, { wait: 600 });
        await p.click(button('Session settings'), { wait: 600 });
        await p.click(button('Spending cap'), { wait: 900 });
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 10) });
      },
    },
    {
      // Settings → Usage → Budgets: the daily and monthly budgets.
      id: 'usage-budgets',
      height: 1100,
      async take(p, ctx) {
        await ctx.api('PUT', '/api/budget/limits', { daily: { usd: 20, action: 'stop' }, monthly: { usd: 300, action: 'cheaper' } }).catch(() => {});
        await ctx.go('/settings?s=usage', { settle: 2000 });
        await p.park();
        await sleep(400);
        const textBox = (text) => `js:[...document.querySelectorAll('main *')].find((e) => e.textContent.trim() === ${JSON.stringify(text)} && ![...e.children].some((c) => c.textContent.trim() === ${JSON.stringify(text)}))`;
        const top = await p.box(textBox('Daily budget'));
        const bottom = await p.box(textBox('At the monthly limit'));
        return p.shot(ctx.file, { clip: { x: 380, y: top.y - 14, width: 815, height: bottom.y + bottom.height - top.y + 54 } });
      },
    },
  ];
};
