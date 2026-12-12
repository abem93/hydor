// The Phones, other machines and sharing topic's pictures (docs/guide/20-devices.md): the app on a phone, the chat apps, Use on
// your phone (with the stand-in `tailscale`, server/phone/fake-tailscale.mjs, served by the shot itself), the machines (made up:
// the demo has none, so the page is told of them), the cloud, a read-only link, the tokens of Connect other agents and the
// accounts of Source control (made up too).
const MINUTE = 60_000;

export default ({ sleep, main, bottomOf, around, last, button, anyButton, session, settingsShot, popup, sessionMenuButton, chip }) => {
  const status = (host, o = {}) => ({ state: 'online', host, version: '0.143.0', waiting: 0, working: 0, ...o });

  /** The machines the pages are told of: a GPU box over SSH, a workstation by its address, a laptop that opens this one itself. */
  const machinesAnswer = () => {
    const now = Date.now();
    return {
      self: { id: 'demo-main', host: 'workstation', version: '0.143.0', status: status('workstation', { id: 'demo-main', working: 1 }) },
      machines: [
        { id: 'gpu-box', name: 'GPU box', via: 'ssh', ssh: 'gpu-box', port: 8790, lends: false, status: status('gpu-box', { id: 'gpu-box', waiting: 2, working: 1, finished: 2, news: [{ key: 'a', title: 'Train the reranker on the new pairs', at: now - 12 * MINUTE, outcome: 'done' }, { key: 'b', title: 'Evaluate checkpoint 4', at: now - 40 * MINUTE, outcome: 'done' }] }) },
        { id: 'office', name: 'Office server', via: 'url', url: 'http://100.64.0.5:8790', port: 8790, lends: true, status: status('office', { id: 'office' }) },
        { id: 'laptop', name: 'Laptop', via: 'back', client: 'c:laptop', status: status('laptop', { id: 'laptop' }) },
      ],
      clients: [{ ref: 'c:laptop', name: 'My laptop', host: 'laptop', version: '0.143.0', takes: true, since: now - 3 * 3600_000, lends: true, askable: true, machine: 'laptop' }],
    };
  };
  const tellOfMachines = (p) => p.route(/\/api\/machines(\?|$)/, (req) => (req.method === 'GET' ? { json: machinesAnswer() } : null));

  /** A settings page's picture cut under its last card (the cards are the page's rounded boxes wider than a third of it). */
  const underCards = async (p, pad = 28) => {
    const bottom = await p.eval(`Math.max(...[...document.querySelectorAll('main [class*="rounded-"]')].map((e) => e.getBoundingClientRect()).filter((b) => b.width > 400).map((b) => b.bottom))`);
    return main(p, Math.ceil(bottom + pad));
  };

  return [
    {
      // The app on a phone with the sidebar drawer open.
      id: 'devices-phone',
      phone: true,
      width: 390,
      height: 844,
      async take(p, ctx) {
        await ctx.go('/', { settle: 2000 });
        await p.click(`js:document.querySelector('[aria-label="Menu"]')`, { wait: 900 });
        await p.park();
        return p.shot(ctx.file, { maxWidth: 780 });
      },
    },
    {
      // Chat apps: the three bots; Telegram's row opened with its steps.
      id: 'devices-chat',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=chat', { settle: 1500 });
        await p.click(anyButton('Telegram'), { wait: 900 }).catch(() => {});
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await underCards(p) });
      },
    },
    {
      // Use on your phone, served on the tailnet (the stand-in tailscale): the address, the QR code to scan.
      id: 'devices-phone-serve',
      height: 1000,
      async take(p, ctx) {
        await ctx.go('/settings?s=phone', { settle: 2500 });
        if (await p.eval(`!![...document.querySelectorAll('button')].find((b) => b.textContent.trim().startsWith('Serve it on my devices'))`)) {
          await p.click(button('Serve it on my devices'), { wait: 3500 });
        }
        await p.waitFor(`document.querySelector('main svg, main canvas, main img[alt*="QR" i]')`, { timeout: 8000 }).catch(() => {});
        await p.park();
        await sleep(500);
        return p.shot(ctx.file, { clip: await underCards(p) });
      },
    },
    {
      // Settings → Machines with made-up machines: this one, a GPU box, an office server and a laptop that opens this one itself.
      id: 'devices-machines',
      height: 1000,
      async take(p, ctx) {
        await tellOfMachines(p);
        await ctx.go('/settings?s=machines', { settle: 2500 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await underCards(p) });
      },
    },
    {
      // The machine row at the top of the sidebar, open: each machine with what finished and what waits there.
      id: 'devices-switcher',
      height: 800,
      async take(p, ctx) {
        await tellOfMachines(p);
        await ctx.go('/', { settle: 2500 });
        await p.click(`js:[...document.querySelectorAll('aside button, nav button')].find((b) => /workstation|This server/.test(b.textContent) && b.textContent.length < 80)`, { wait: 900 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="menu"], [role="dialog"], [role="listbox"]')], 12) });
      },
    },
    {
      // Settings → Capabilities → Cloud: the stand-in provider's key (HYDOR_CLOUD_FAKE=local) and the boxes.
      id: 'devices-cloud',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=cloud', { settle: 2000 });
        // The stand-in provider is for tests: the picture shows the three real ones.
        await p.eval(`(() => { const t = [...document.querySelectorAll('main *')].find((e) => !e.children.length && e.textContent.trim() === 'Test cloud'); let r = t; while (r && !(r.parentElement && r.parentElement.children.length >= 4)) r = r.parentElement; r?.remove(); })()`);
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await underCards(p) });
      },
    },
    {
      // A session's Share a read-only link dialog, with a link made.
      id: 'devices-share',
      height: 900,
      async take(p, ctx) {
        await ctx.go(session(ctx, 'checkout'), { settle: 2500 });
        await p.click(sessionMenuButton, { wait: 800 });
        await p.click(anyButton('Share a read-only link'), { wait: 1000 });
        await p.click(anyButton('A week'), { wait: 400 }).catch(() => {});
        await p.click(button('Make a link'), { wait: 1500 }).catch(() => {});
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [popup], 0) });
      },
    },
    {
      // Connect other agents: a token made, with what to copy for each kind of agent.
      id: 'devices-connect',
      height: 900,
      async take(p, ctx) {
        await ctx.go('/settings?s=connect', { settle: 1800 });
        await p.click(anyButton('New token'), { wait: 800 });
        await p.click('[role="dialog"] input', { wait: 200 });
        await p.type('Claude Code on my laptop');
        await p.eval(`(() => { const access = document.querySelector('[role="dialog"] select'); access.value = 'sessions'; access.dispatchEvent(new Event('change', { bubbles: true })); })()`);
        await p.click(button('Make token'), { wait: 1500 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [last('[role="dialog"]')], 0) });
      },
    },
    {
      // Source control: a GitHub account and a Gitea one (made up: the page is told of them).
      id: 'devices-scm',
      height: 800,
      async take(p, ctx) {
        await p.route(/\/api\/scm\/accounts(\?|$)/, (req) =>
          req.method === 'GET'
            ? { json: { gh: true, accounts: [{ id: 'gh1', provider: 'github', web: 'https://github.com', login: 'alex-rivera', useGh: true }, { id: 'gt1', provider: 'gitea', web: 'https://gitea.example.com', login: 'alex', useGh: false }] } }
            : null,
        );
        await ctx.go('/settings?s=scm', { settle: 1800 });
        await p.park();
        await sleep(300);
        return p.shot(ctx.file, { clip: await underCards(p) });
      },
    },
  ];
};
