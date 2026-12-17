// The Custom topic's pictures (docs/guide/17-custom.md): the start page's Runs on menu with Custom in it, its Permissions
// menu, the card a command waits on, and Settings → Capabilities → Custom. Ids: custom-<part>.

export default ({ sleep, around, main, last, button, anyButton, chip, settingsShot, sessionPart }) => {
  const composer = '[data-tour="composer"]';
  /** The start page with Custom picked in the Runs on menu. */
  const pickCustom = async (p, ctx) => {
    await ctx.go('/', { settle: 1800 });
    await p.click(chip(composer, 'Options'), { wait: 700 });
    await p.click(chip('[role="dialog"]', 'Runs on'), { wait: 700 });
  };

  return [
    {
      // The start page's Runs on menu: Custom beside Claude Code and Codex.
      id: 'custom-agent',
      height: 900,
      async take(p, ctx) {
        await pickCustom(p, ctx);
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
      },
    },
    {
      // Options of a Custom session on the start page, with the Permissions menu open.
      id: 'custom-permissions',
      height: 1000,
      async take(p, ctx) {
        await pickCustom(p, ctx);
        // Restore the demo's program before taking other topics or the next theme.
        const { start } = await ctx.api('GET', '/api/bootstrap');
        try {
          await p.click(anyButton('Custom'), { wait: 900 });
          await p.click(anyButton('Permissions'), { wait: 800 });
          await p.park();
          await sleep(400);
          return await p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
        } finally {
          await ctx.api('PUT', '/api/start', { agent: start.agent, places: { task: start.places?.task ?? null } });
        }
      },
    },
    // The card a command waits on, as Custom words it: Allow, Always allow … and Reject.
    sessionPart('custom-approval', 'checkout', {
      setup: (ctx) => {
        const now = Date.now();
        return {
          [ctx.sessions.checkout.key]: {
            live: { status: 'waiting', startedAt: now - 60_000, turnStartedAt: now - 50_000, pendingApprovals: 1, model: 'opus', effort: 'high', mode: 'default', contextTokens: 41_200, contextWindow: 200_000 },
            overlay: {
              items: [],
              patches: {},
              approvals: [
                {
                  id: 'demo-custom-build',
                  itemId: ctx.sessions.checkout.waitingOn,
                  kind: 'command',
                  title: 'Run a command',
                  detail: 'npm run build',
                  options: [
                    { id: 'allow', label: 'Allow', style: 'primary' },
                    { id: 'always', label: 'Always allow npm run build …', style: 'default' },
                    { id: 'reject', label: 'Reject', style: 'danger' },
                  ],
                  createdAt: now - 20_000,
                },
              ],
            },
          },
        };
      },
      clip: (p) => around(p, [`js:document.querySelector('.anim-pop.rounded-xl')`], 14),
    }),
    {
      // Auto mode and the sandbox for commands: the page's two rows with its title.
      id: 'custom-settings',
      height: 700,
      async take(p, ctx) {
        await ctx.go('/settings?s=custom', { settle: 1800 });
        await p.park();
        await sleep(400);
        const rows = `js:(() => { const e = [...document.querySelectorAll('body *')].find((x) => !x.children.length && x.textContent.trim() === 'Sandbox for commands'); return e?.closest('section') ?? e?.closest('.rounded-2xl'); })()`;
        const title = `js:[...document.querySelectorAll('main h1, main h2')].find((x) => x.textContent.trim() === 'Custom')`;
        return p.shot(ctx.file, { clip: await around(p, [title, rows], 14) });
      },
    },
  ];
};
