// The Files, Git, Terminal and Preview topic's section pictures (docs/guide/19-files-git.md).
// Taken from the demo's shop-api repository (a change not committed, a commit not pushed), plus what only these pictures
// show, added once in `extras`: a new file, branches and a tag, a branch only the remote has, a stash in the blog's
// repository, a data file, a notebook.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const DAY = 86_400_000;

/** git as the demo's own commits are made (Alex Rivera, no system config). */
const git = (cwd, args, home, o = {}) =>
  execFileSync('git', args, {
    cwd,
    input: o.input,
    stdio: ['pipe', 'pipe', 'pipe'],
    env: {
      PATH: process.env.PATH,
      HOME: home,
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_AUTHOR_NAME: 'Alex Rivera',
      GIT_AUTHOR_EMAIL: 'alex@example.com',
      GIT_COMMITTER_NAME: 'Alex Rivera',
      GIT_COMMITTER_EMAIL: 'alex@example.com',
      ...(o.date ? { GIT_AUTHOR_DATE: new Date(o.date).toISOString(), GIT_COMMITTER_DATE: new Date(o.date).toISOString() } : {}),
      ...(o.env ?? {}),
    },
  })
    .toString()
    .trim();

const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};

/** A commit on top of `parent` that adds one file, made without touching the working folder or the branch checked out. */
function commitFile(repo, home, parent, file, text, message, date) {
  const idx = path.join(path.dirname(repo), `.index-${Date.now()}`);
  const env = { GIT_INDEX_FILE: idx };
  try {
    git(repo, ['read-tree', parent], home, { env });
    const blob = git(repo, ['hash-object', '-w', '--stdin'], home, { input: text });
    git(repo, ['update-index', '--add', '--cacheinfo', `100644,${blob},${file}`], home, { env });
    const tree = git(repo, ['write-tree'], home, { env });
    return git(repo, ['commit-tree', tree, '-p', parent, '-m', message], home, { date });
  } finally {
    fs.rmSync(idx, { force: true });
  }
}

const ORDERS = (() => {
  const regions = ['Lisbon', 'Porto', 'Madrid', 'Paris', 'Berlin'];
  const skus = ['mug', 'pen', 'notebook', 'lamp', 'tote bag', 'poster'];
  const rows = [];
  for (let i = 0; i < 240; i++) {
    const qty = 1 + ((i * 7) % 4);
    const price = [1250, 333, 890, 4200, 1600, 2100][i % 6];
    rows.push(JSON.stringify({ order: 1040 + i, placed: new Date(Date.UTC(2026, 10, 1 + (i % 28), 8 + (i % 11), (i * 13) % 60)).toISOString(), region: regions[(i * 3) % 5], sku: skus[i % 6], qty, price_cents: price, discount: i % 4 === 0 ? 0.1 : 0, member: i % 3 === 0, notes: i % 17 === 0 ? { gift: true, message: 'Happy birthday!' } : null }));
  }
  return rows.join('\n') + '\n';
})();

const NOTEBOOK = {
  nbformat: 4,
  nbformat_minor: 5,
  metadata: { kernelspec: { name: 'python3', display_name: 'Python 3', language: 'python' }, language_info: { name: 'python' } },
  cells: [
    { cell_type: 'markdown', id: 'a1', metadata: {}, source: ['# Orders by region\n', '\n', 'November orders from the shop, grouped by region, with what discounts cost.'] },
    { cell_type: 'code', id: 'a2', metadata: {}, execution_count: 1, source: ["import pandas as pd\n", "\n", "orders = pd.read_json('../../Documents/orders.jsonl', lines=True)\n", "orders['total'] = orders.qty * orders.price_cents / 100\n", "orders.shape"], outputs: [{ output_type: 'execute_result', execution_count: 1, metadata: {}, data: { 'text/plain': ['(240, 10)'] } }] },
    {
      cell_type: 'code',
      id: 'a3',
      metadata: {},
      execution_count: 2,
      source: ["by_region = orders.groupby('region').total.agg(['count', 'sum']).sort_values('sum', ascending=False)\n", 'by_region'],
      outputs: [{ output_type: 'execute_result', execution_count: 2, metadata: {}, data: { 'text/plain': ['        count      sum\n', 'region              \n', 'Lisbon     48  2410.30\n', 'Madrid     48  2287.50\n', 'Porto      48  2190.90\n', 'Paris      48  2104.70\n', 'Berlin     48  1998.20'] } }],
    },
    { cell_type: 'markdown', id: 'a4', metadata: {}, source: ['Lisbon leads by about 5% over Madrid. Next: how much the member discount takes off each region.'] },
    { cell_type: 'code', id: 'a5', metadata: {}, execution_count: 3, source: ["discounted = orders[orders.discount > 0]\n", "print(f'{len(discounted)} orders had a discount, {discounted.total.sum() * 0.1:.2f} EUR given away')"], outputs: [{ output_type: 'stream', name: 'stdout', text: ['60 orders had a discount, 497.46 EUR given away\n'] }] },
  ],
};


// ---- what the System pages would show of this computer: made-up, never the real one's ----

const GB = 2 ** 30;
const noise = (i) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
/** A smooth swell between lo and hi with some jitter on it (the same every time). */
const wave = (i, period, lo, hi, phase = 0) => {
  const v = (Math.sin((i + phase) / period) + 1) / 2 + (noise(i + phase * 7) - 0.5) * 0.16;
  return lo + Math.max(0, Math.min(1, v)) * (hi - lo);
};

/** `n` samples two seconds apart, the last now. */
function fakeSamples(n, now) {
  return Array.from({ length: n }, (_, i) => {
    const cpu = Math.round(wave(i, 11, 8, 46) + wave(i, 3.3, 0, 12));
    return {
      t: now - (n - 1 - i) * 2000,
      cpu,
      cores: Array.from({ length: 16 }, (_, c) => Math.round(Math.max(1, Math.min(99, cpu + wave(i + c * 5, 4 + (c % 5), -22, 30))))),
      load: [2.4, 2.1, 1.7],
      mem: { total: 32 * GB, used: Math.round(wave(i, 40, 12.8, 14.1) * GB), available: Math.round(wave(i, 40, 17.6, 16.4) * GB), cached: 9.5 * GB, buffers: 0.6 * GB },
      swap: { total: 8 * GB, used: 0.3 * GB },
      gpus: [],
      net: { rx: Math.round(wave(i, 19, 20e3, 520e3) + wave(i, 5.3, 0, 380e3, 3)), tx: Math.round(wave(i, 23, 8e3, 140e3) + wave(i, 6.1, 0, 100e3, 9)), ifaces: { eth0: { rx: Math.round(wave(i, 19, 20e3, 520e3) + wave(i, 5.3, 0, 380e3, 3)), tx: Math.round(wave(i, 23, 8e3, 140e3) + wave(i, 6.1, 0, 100e3, 9)) } } },
      disk: { read: Math.round(wave(i, 29, 0.2e6, 8e6) + wave(i, 4.7, 0, 6e6, 5)), write: Math.round(wave(i, 17, 0.1e6, 5e6) + wave(i, 6.3, 0, 4e6, 1)) },
      temps: [
        { label: 'CPU package', value: Math.round(wave(i, 12, 46, 63)) },
        { label: 'NVMe SSD', value: 41 },
      ],
    };
  });
}

const proc = (pid, name, cmd, cpu, rssMb) => ({ pid, name, cmd, user: 'alex', cpu, rss: rssMb * 2 ** 20 });
const FAKE_INFO = () => ({
  hostname: 'alex-workstation',
  os: 'Ubuntu 24.04 LTS',
  kernel: '6.8.0-52-generic',
  uptime: 6 * 86_400 + 4 * 3600 + 1260,
  cpuModel: 'AMD Ryzen 7 7840U',
  cores: 16,
  mounts: [
    { mount: '/', device: '/dev/nvme0n1p2', fstype: 'ext4', size: 1000 * GB, used: 412 * GB, avail: 588 * GB },
    { mount: '/data', device: '/dev/sda1', fstype: 'ext4', size: 2000 * GB, used: 1380 * GB, avail: 620 * GB },
  ],
  processes: {
    byCpu: [proc(4120, 'node', 'node dist/server/index.js', 18.4, 612), proc(5240, 'vite', 'node node_modules/.bin/vite --port 8842', 9.1, 284), proc(6011, 'ffmpeg', 'ffmpeg -i tram.mp4 -vf scale=1280:-2 out.mp4', 7.6, 168), proc(3302, 'python3', 'python3 train.py --epochs 3', 5.2, 1840), proc(2210, 'firefox', 'firefox', 3.9, 1210), proc(1190, 'Xorg', '/usr/lib/xorg/Xorg', 1.8, 190)],
    byMem: [proc(3302, 'python3', 'python3 train.py --epochs 3', 5.2, 1840), proc(2210, 'firefox', 'firefox', 3.9, 1210), proc(4120, 'node', 'node dist/server/index.js', 18.4, 612), proc(5240, 'vite', 'node node_modules/.bin/vite --port 8842', 9.1, 284), proc(1190, 'Xorg', '/usr/lib/xorg/Xorg', 1.8, 190), proc(6011, 'ffmpeg', 'ffmpeg -i tram.mp4 -vf scale=1280:-2 out.mp4', 7.6, 168)],
    gpu: [],
  },
});

/** The web page a dev server of the demo serves (Preview shows it live): a small shop. */
const SHOP_PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>Shop</title><meta name="viewport" content="width=device-width, initial-scale=1"><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#0f1115;color:#e8eaf0}
header{display:flex;align-items:center;justify-content:space-between;padding:18px 28px;border-bottom:1px solid #232733}
header b{font-size:20px}nav{display:flex;gap:22px;color:#9aa3b5;font-size:14px}
.hero{padding:44px 28px 26px}.hero h1{margin:0 0 8px;font-size:34px}.hero p{margin:0;color:#9aa3b5}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:16px;padding:12px 28px 40px}
.card{background:#171a22;border:1px solid #232733;border-radius:14px;padding:14px}
.pic{height:120px;border-radius:10px;margin-bottom:12px}.card h3{margin:0 0 4px;font-size:15px}.card span{color:#9aa3b5;font-size:13px}
.card button{margin-top:12px;width:100%;padding:8px;border:0;border-radius:8px;background:#6c8cff;color:#0b0d12;font-weight:600}
</style></head><body><header><b>Shop</b><nav><span>Kitchen</span><span>Desk</span><span>Bags</span><span>Cart (2)</span></nav></header>
<div class="hero"><h1>Things for a good workshop</h1><p>Mugs, lamps and bags, shipped within two days.</p></div>
<div class="grid">
<div class="card"><div class="pic" style="background:linear-gradient(135deg,#f3c26b,#d9783c)"></div><h3>Stoneware mug</h3><span>12.50 EUR</span><button>Add to cart</button></div>
<div class="card"><div class="pic" style="background:linear-gradient(135deg,#7fd1c0,#2f8f86)"></div><h3>Desk lamp</h3><span>42.00 EUR</span><button>Add to cart</button></div>
<div class="card"><div class="pic" style="background:linear-gradient(135deg,#b69cf2,#6a4cc4)"></div><h3>Canvas tote bag</h3><span>16.00 EUR</span><button>Add to cart</button></div>
<div class="card"><div class="pic" style="background:linear-gradient(135deg,#f08aa0,#c24a6a)"></div><h3>Notebook set</h3><span>8.90 EUR</span><button>Add to cart</button></div>
</div></body></html>`;

let devServer = null;
/** A small web server for Preview to show (port 8842), until the run ends. */
function startDevServer() {
  if (devServer) return;
  devServer = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(SHOP_PAGE);
  });
  devServer.listen(8842, '127.0.0.1');
  devServer.unref();
}

let made = null;

/** What the pictures show beyond the demo, made once for both themes. */
function extras(ctx) {
  if (made) return made;
  const home = ctx.home;
  const shop = path.join(home, 'code/shop-api');
  const blog = path.join(home, 'code/blog');
  const now = Date.now();
  // A new file, not in git yet (U beside it).
  write(path.join(shop, 'src/checkout/discounts.ts'), "export const MEMBER_DISCOUNT = 0.1;\n\nexport function discountFor(member: boolean): number {\n  return member ? MEMBER_DISCOUNT : 0;\n}\n");
  // A branch with a commit of its own (the history forks), one whose work is in main already, a tag, and a branch only the remote has.
  const main = git(shop, ['rev-parse', 'main'], home);
  const behind = git(shop, ['rev-parse', 'main~2'], home);
  const draft = commitFile(shop, home, git(shop, ['rev-parse', 'main~1'], home), 'src/checkout/discount-codes.ts', "export const CODES: Record<string, number> = { WELCOME: 0.05, SPRING: 0.15 };\n", 'Discount codes: first draft', now - 20 * 3_600_000);
  git(shop, ['branch', '-f', 'discount-codes', draft], home);
  git(shop, ['branch', '-f', 'fix-rounding', behind], home);
  git(shop, ['tag', '-f', '-a', 'v1.3.0', behind, '-m', 'Version 1.3.0'], home, { date: now - 2 * DAY });
  git(shop, ['push', '-q', 'origin', `${draft}:refs/heads/ci-cache`], home);
  git(shop, ['fetch', '-q'], home);
  void main;
  // A stash in the blog's repository.
  write(path.join(blog, 'posts/2026-10-12-oak-table.md'), '# An oak table in a weekend\n\nDay one: the legs, and how to cut the joints.\n');
  if (!git(blog, ['stash', 'list'], home)) git(blog, ['stash', 'push', '-q', '-m', 'Draft of the table post'], home);
  // A data file and a notebook.
  write(path.join(home, 'Documents/orders.jsonl'), ORDERS);
  write(path.join(home, 'code/analysis/orders-by-region.ipynb'), JSON.stringify(NOTEBOOK, null, 1) + '\n');
  made = { shop, blog };
  return made;
}

export default ({ sleep, main, around, last, button, anyButton, chip, bottomOf }) => {
  const shot = (id, url, o = {}) => ({
    id,
    height: o.height ?? 800,
    async setup(ctx) {
      extras(ctx);
      return {};
    },
    async take(p, ctx) {
      const { shop } = extras(ctx);
      await ctx.go(typeof url === 'function' ? url(ctx, shop) : url, { settle: o.settle ?? 2500 });
      if (o.prepare) await o.prepare(p, ctx);
      await p.park();
      await sleep(o.wait ?? 500);
      return p.shot(ctx.file, { clip: await o.clip(p, ctx) });
    },
  });
  const at = (sub) => (ctx) => `${ctx.home}/${sub}`;
  const filesAt = (sub) => (ctx) => `/files?dir=${encodeURIComponent(`${ctx.home}/${sub}`)}`;
  const fileAt = (sub) => (ctx) => `/file?path=${encodeURIComponent(`${ctx.home}/${sub}`)}`;
  const gitAt = (tab, extra = '') => (ctx, shop) => `/git?path=${encodeURIComponent(shop)}${tab ? `&tab=${tab}` : ''}${extra}`;
  const cropTo = async (p, height, width) => {
    const m = await main(p);
    return { ...m, height: Math.min(height, m.height), width: Math.min(width ?? m.width, m.width) };
  };
  void at;
  const shopOf = (ctx) => `${ctx.home}/code/shop-api`;
  const blogOf = (ctx) => `${ctx.home}/code/blog`;
  /** Beside the places on the Files page: the folder, the file, the search. */
  const right = async (p, height) => {
    const tabs = await p.box('.files-tabs');
    return { x: tabs.x, y: tabs.y, width: tabs.width, height: Math.min(height ?? p.size.height, p.size.height - tabs.y) };
  };
  /** The System pages as they would show a made-up computer, and what Preview shows (a small web server of the demo). */
  const fakeSystem = async (p, ctx) => {
    startDevServer();
    await p.route(/\/api\/system(\?|$)/, async (req) => (req.method === 'GET' ? { json: { info: FAKE_INFO(), history: fakeSamples(300, Date.now()) } } : null));
    // Match before the demo's catch-all /sessions/:key route.
    p.routes.unshift({ test: /\/api\/sessions\/resources(\?|$)/, handler: async () => ({
      json: {
        measured: true, support: { ok: true }, limits: {},
        sessions: [
          { key: ctx.sessions.pretrain.key, agent: 'claude', title: 'Pretraining for long queries', cpu: 46.2, memory: 1.8 * GB, procs: 7 },
          { key: ctx.sessions.checkout.key, agent: 'claude', title: 'Fix the checkout tests', cpu: 12.3, memory: 690 * 2 ** 20, procs: 3 },
        ],
      },
    }) });
    await p.route(/\/api\/terminals(\?|$)/, async () => ({
      json: { terminals: [
        { id: 'shop', name: 'Shop API', cwd: ctx.sessions.checkout.cwd, command: 'bash', createdAt: Date.now() - 16 * 60_000, attached: 0 },
        { id: 'training', name: 'Model evaluation', cwd: ctx.sessions.pretrain.cwd, command: 'bash', createdAt: Date.now() - 83 * 60_000, attached: 0 },
      ] },
    }));
    await p.route(/\/api\/preview(\?|$)/, async (req) =>
      req.method === 'GET'
        ? {
            json: {
              port: 8831,
              origin: null,
              servers: [
                { port: 8842, program: 'node', command: 'vite --port 8842', cwd: '/home/alex/code/shop-web', web: true, title: 'Shop', project: 'shop-web', framework: 'Vite' },
                { port: 3000, program: 'node', command: 'tsx watch src/server.ts', cwd: '/home/alex/code/shop-api', web: true, title: 'Shop API docs', project: 'shop-api', framework: 'Node' },
                { port: 5432, program: 'postgres', command: 'postgres -D /var/lib/postgresql/data', web: false },
                { port: 6379, program: 'redis-server', command: 'redis-server *:6379', web: false },
              ],
            },
          }
        : null,
    );
    // The page's live system news would be this computer's: left out, so the made-up history is all it shows.
    await p.initScript(`(() => {
      const d = Object.getOwnPropertyDescriptor(WebSocket.prototype, 'onmessage');
      Object.defineProperty(WebSocket.prototype, 'onmessage', { configurable: true, get() { return d.get.call(this); },
        set(fn) { if (!fn) return d.set.call(this, fn); d.set.call(this, (ev) => { try { if (JSON.parse(ev.data).t === 'system') return; } catch {} return fn.call(this, ev); }); } });
    })();`);
  };
  const systemShot = (id, url, o = {}) => ({
    id,
    height: o.height ?? 800,
    async setup(ctx) {
      extras(ctx);
      return {};
    },
    async take(p, ctx) {
      await fakeSystem(p, ctx);
      await ctx.go(url, { settle: o.settle ?? 3000 });
      if (o.prepare) await o.prepare(p, ctx);
      await p.park();
      await sleep(o.wait ?? 600);
      return p.shot(ctx.file, { clip: await o.clip(p, ctx) });
    },
  });
  return [
    shot('files-git-files', filesAt('code/shop-api'), { height: 570, clip: (p) => main(p) }),
    shot('files-git-folder', filesAt('code/shop-api'), {
      async prepare(p) {
        await p.click('button[aria-label="As a list"]', { wait: 600 });
        await p.click('button[aria-label="Open src in place"]', { wait: 700 });
        await p.click('button[aria-label="Open checkout in place"]', { wait: 900 });
      },
      clip: (p) => right(p, 400),
    }),
    shot('files-git-editor', fileAt('code/shop-api/src/checkout/total.ts'), { height: 420, settle: 3000, clip: (p) => right(p, 364) }),
    shot('files-git-table', fileAt('Documents/orders.jsonl'), { settle: 3500, clip: (p) => right(p) }),
    shot('files-git-search', (ctx) => `/search?q=discount&in=${encodeURIComponent(shopOf(ctx))}`, { settle: 3000, clip: (p) => right(p, 410) }),
    shot('files-git-notebook', fileAt('code/analysis/orders-by-region.ipynb'), { settle: 3500, clip: (p) => right(p, 500) }),
    shot('files-git-repos', gitAt(), { clip: async (p) => ({ ...(await main(p)), height: 275, width: 800 }) }),
    shot('files-git-sync', gitAt('branches'), {
      async prepare(p) {
        await p.click('button[aria-label="More"]', { wait: 700 });
      },
      clip: (p) => around(p, [button('Sync'), last('[role="menu"], [role="dialog"]')], 20),
    }),
    shot('files-git-commit', gitAt(), {
      height: 640,
      async prepare(p) {
        await p.click('input[placeholder="Summary of the change"]', { wait: 300 });
        await p.type('Round the total once, after the discount and tax');
        await sleep(300);
      },
      clip: async () => ({ x: 304, y: 164, width: 340, height: 476 }),
    }),
    shot('files-git-history', gitAt('history'), {
      height: 640,
      async prepare(p) {
        await p.click(button('This branch'), { wait: 500 });
        await p.click(button('All branches'), { wait: 900 });
        await p.click(p.byText('Discount codes: first draft'), { wait: 900 });
      },
      clip: async (p) => ({ ...(await main(p)), height: 455 }),
    }),
    shot('files-git-branches', gitAt('branches'), {
      height: 600,
      async prepare(p) {
        await p.click(button('Only on the remote'), { wait: 700 });
      },
      clip: (p) => main(p),
    }),
    shot('files-git-stash', (ctx) => `/git?path=${encodeURIComponent(blogOf(ctx))}&tab=stashes`, { height: 560, clip: (p) => main(p) }),
    shot('files-git-terminal', '/terminal', {
      height: 520,
      settle: 3500,
      async prepare(p, ctx) {
        // The shell's prompt is this computer's (user, host, folder): give it the demo's own, and show what Alex would.
        const active = '.term-tabs [role="tab"][aria-selected="true"]';
        for (const name of ['Tests', 'Shop API']) {
          if (name === 'Shop API') await p.click('.term-new', { wait: 1200 });
          await p.eval(`document.querySelector('${active}').focus()`);
          await p.key('F2', 'F2', 113);
          await sleep(300);
          await p.type(name);
          await p.key('Enter', 'Enter', 13);
          await sleep(500);
        }
        await p.click('[role="tabpanel"]:not([hidden]) .xterm', { wait: 400 });
        await p.type(`cd ${ctx.home}/code/shop-api && PS1='alex@laptop:~/code/shop-api$ ' && clear && git status -sb && git log --oneline -4`);
        await p.key('Enter', 'Enter', 13);
        await sleep(1800);
        await p.eval("document.querySelector('.term-host')?.replaceChildren('laptop')");
      },
      clip: async (p) => ({ ...(await main(p)), height: 300 }),
    }),
    systemShot('files-git-overview', '/system', { height: 950, clip: async (p) => ({ ...(await main(p)), height: 790 }) }),
    systemShot('files-git-preview', '/preview?port=8842', { height: 700, settle: 5000, clip: (p) => main(p) }),
    systemShot('files-git-monitor', '/system/monitor', { height: 1500, clip: async (p) => ({ ...(await main(p)), height: 922 }) }),
  ];
};
