// The Agents, accounts and models topic's pictures (docs/guide/16-agents-models.md): the Runs on menu, the groups of
// Settings → Accounts, More agents, Check agents and Models, and the Account row of the start page. Ids: agents-models-<part>.
// Settings → Models is faked from the page's side only (run.mjs), so what Custom's tiers read on the server (agent.json) is
// written here, and the catalog of Custom (GET /api/catalog/acp?acp=console) answered for the page.
import fs from 'node:fs';
import path from 'node:path';

export default ({ sleep, main, bottomOf, around, last, button, anyButton, cardWith, chip, startMenu, settingsShot }) => {
  /** A group of a Settings page by its title: the section around its heading. */
  const group = (title) => `js:[...document.querySelectorAll('section')].find((s) => s.querySelector(':scope > header h3')?.textContent.trim().startsWith(${JSON.stringify(title)}))`;

  /** A Settings page cut to one group (the card around `title`), with a little room. */
  const part = (id, section, title, o = {}) => ({
    id,
    height: o.height ?? 1000,
    async take(p, ctx) {
      await fakeAccounts(p, ctx);
      if (o.setup) await o.setup(ctx, p);
      await ctx.go(`/settings?s=${section}${o.find ? `&find=${encodeURIComponent(o.find)}` : ''}`, { settle: 2000 });
      if (o.prepare) await o.prepare(p, ctx);
      // A group further down the page is scrolled up to the top first.
      if (!o.whole) await p.eval(`(${group((o.titles ?? [title])[0]).slice(3)})?.scrollIntoView({ block: 'start' })`);
      await sleep(400);
      await p.park();
      await sleep(o.wait ?? 600);
      if (o.whole) return p.shot(ctx.file, { clip: await main(p, o.whole) });
      const targets = (o.titles ?? [title]).map((t) => group(t));
      return p.shot(ctx.file, { clip: await around(p, targets, o.pad ?? 10) });
    },
  });

  /**
   * What the demo lacks for these pictures, answered to the page: Codex signed in (its stand-in has no app server), the
   * added account's own email and plan, and the usage of both Claude Code accounts. Put first in the page's routes, so
   * it comes before run.mjs's answer for /api/usage.
   */
  const fakeAccounts = async (p, ctx) => {
    const first = (test, handler) => p.routes.unshift({ test, handler });
    await p.route(/\/api\/never-matches$/, () => null); // turns request interception on before the routes below are put first
    first(/\/api\/bootstrap(\?|$)/, async (req) => {
      if (req.method !== 'GET') return null;
      const real = await ctx.api('GET', '/api/bootstrap');
      return { json: { ...real, programs: { ...real.programs, claude: true, codex: true } } };
    });
    first(/\/api\/accounts(\?|$)/, async (req) => {
      if (req.method !== 'GET') return null;
      const real = await ctx.api('GET', '/api/accounts');
      const codex = { ...real.codex, loggedIn: true, email: 'alex@example.com', plan: 'plus', method: 'chatgpt.com', error: undefined };
      const extra = (real.extra ?? []).map((a) => (a.agent === 'claude' ? { ...a, status: { ...a.status, email: 'alex@work.example', plan: 'team' } } : a));
      return { json: { ...real, codex, extra } };
    });
    first(/\/api\/usage(\?|$)/, async (req) => {
      if (req.method !== 'GET') return null;
      const now = Date.now();
      const win = (id, label, used, resetsIn, windowMinutes) => ({ id, label, usedPercent: used, resetsAt: now + resetsIn, windowMinutes });
      const HOUR = 3_600_000;
      const work = ((await ctx.api('GET', '/api/bootstrap')).accounts ?? []).find((a) => a.name === 'Work');
      const own = (id, email, plan, windows) => ({ agent: 'claude', ok: true, fetchedAt: now, account: { email, plan }, windows });
      const real = await ctx.api('GET', '/api/usage').catch(() => ({}));
      return {
        json: {
          ...real,
          claude: own('own', 'alex@example.com', 'Claude Max', [win('session', 'Current session', 22, 3 * HOUR, 300), win('weekly', 'Weekly · all models', 49, 3 * 24 * HOUR, 10080)]),
          codex: { agent: 'codex', ok: true, fetchedAt: now, account: { email: 'alex@example.com', plan: 'plus' }, windows: [win('primary', '5-hour', 12, 2 * HOUR, 300), win('secondary', 'Weekly', 34, 4 * 24 * HOUR, 10080)] },
          accounts: work ? { [work.id]: own(work.id, 'alex@work.example', 'Claude Team', [win('session', 'Current session', 100, 2 * HOUR, 300), win('weekly', 'Weekly · all models', 100, 2 * 24 * HOUR, 10080)]) } : {},
        },
      };
    });
  };

  /** A second Claude Code account named Work, so the picture of the accounts has two. */
  const addWork = async (ctx) => {
    const have = (await ctx.api('GET', '/api/bootstrap')).accounts ?? [];
    if (!have.some((a) => a.name === 'Work')) await ctx.api('POST', '/api/agent-accounts', { agent: 'claude', name: 'Work' });
  };

  return [
    {
      id: 'agents-models-runs-on',
      height: 1000,
      async take(p, ctx) {
        await fakeAccounts(p, ctx);
        await ctx.go('/', { settle: 1800 });
        await p.click(chip('[data-tour="composer"]', 'Options'), { wait: 700 });
        await p.click(chip('[role="dialog"]', 'Runs on'), { wait: 800 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
      },
    },
    {
      // The start page's Account row (Options), with the program's own account and a second one that is used up.
      id: 'agents-models-account-pick',
      height: 1000,
      async take(p, ctx) {
        await fakeAccounts(p, ctx);
        await addWork(ctx);
        await ctx.go('/', { settle: 1800 });
        await p.click(chip('[data-tour="composer"]', 'Options'), { wait: 800 });
        await p.click(anyButton('Account'), { wait: 900 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
      },
    },
    part('agents-models-programs', 'accounts', 'Agent programs', { find: 'Agent programs', height: 1700 }),
    part('agents-models-accounts', 'accounts', 'Accounts', { setup: addWork }),
    part('agents-models-limit', 'accounts', 'At a usage limit', { setup: addWork }),
    part('agents-models-more-agents', 'agents', 'Your agents', { titles: ['Your agents', 'Agents that speak ACP'] }),
    part('agents-models-checks', 'agentchecks', 'Check your agents', { height: 1100, titles: ['Check your agents', 'Every week'] }),
    part('agents-models-tiers', 'models', 'Tiers', { find: 'Tiers', titles: ['Tiers', 'Tiers in sessions'], height: 1100 }),
    part('agents-models-helper', 'models', 'Helper model', { find: 'Helper model' }),
    part('agents-models-huggingface', 'models', 'Add a model from Hugging Face', { find: 'Add a model from Hugging Face', height: 1100 }),
    part('agents-models-openrouter', 'models', 'Your OpenRouter key', { find: 'OpenRouter', titles: ['OpenRouter', 'Your OpenRouter models', 'Add OpenRouter models'], height: 2400 }),
    part('agents-models-endpoints', 'models', 'Runtimes and endpoints', { find: 'Runtimes and endpoints', height: 1000 }),
  ];
};
