// Takes the guide's screenshots again (docs/guide/images/<topic>.webp and <topic>-light.webp): starts a demo copy
// of the app with made-up data (demo.mjs) in a folder of its own, then each shot (shots.mjs) in the dark and the
// light theme with Chromium. See README.md.
//
//   node scripts/guide-shots/run.mjs --root /tmp/guide-shots-app [--only projects,tasks] [--themes dark] [--out dir] [--keep]
//   node scripts/guide-shots/run.mjs --root /tmp/guide-shots-app --shots website/shots.mjs --out website/src/img   another list
//   node scripts/guide-shots/run.mjs --root /tmp/guide-shots-app --serve     the demo app alone, until Ctrl+C
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Browser, sleep } from './cdp.mjs';
import { awayData, CATALOG, EMAIL, evolveData, makeData, makeFiles, makeImported, makeSessions, overrides, researchData, researchWaiting, seedApi, wikiData } from './demo.mjs';
import { SHOTS as GUIDE_SHOTS } from './shots.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function args() {
  const a = process.argv.slice(2);
  const get = (k, d) => {
    const i = a.indexOf(`--${k}`);
    return i >= 0 ? a[i + 1] : d;
  };
  return {
    root: path.resolve(get('root', process.env.GUIDE_SHOTS_ROOT ?? '')),
    out: path.resolve(get('out', path.join(REPO, 'docs/guide/images'))),
    only: get('only', '')?.split(',').filter(Boolean) ?? [],
    shots: get('shots', ''),
    themes: get('themes', 'dark,light').split(',').filter(Boolean),
    port: Number(get('port', 8795)),
    keep: a.includes('--keep'),
    serve: a.includes('--serve'),
  };
}

const o = args();
// Another list of shots (the website's, website/shots.mjs) instead of the guide's. It may also add to the demo what
// only its own pictures show (prepare: the README's planned trip and deck), and ask for the desktop app's look
// (desktop: its window pictures get the Browser in the rail, which only the desktop app has).
const LIST = o.shots ? await import(pathToFileURL(path.resolve(o.shots)).href) : null;
const SHOTS = LIST ? LIST.SHOTS : GUIDE_SHOTS;
if (!fs.existsSync(path.join(o.root, 'dist/server/index.js')) || !fs.existsSync(path.join(o.root, 'dist/web/index.html')))
  throw new Error('--root: a built copy of the app (dist/server and dist/web), made in a git worktree under /tmp (see README.md)');
// A copy started by hand from a git checkout outside the temp folder sets itself up to start with the computer.
if (!o.root.startsWith(os.tmpdir() + path.sep)) throw new Error(`--root must be under ${os.tmpdir()}: the app sets up a service for copies elsewhere`);
if (o.port === 8790) throw new Error('--port: not 8790, the usual app’s');

const now = Date.now();
// Not under /tmp: the Git page leaves out repositories there (scratch copies), and the demo has one to show.
const demo = fs.mkdtempSync(path.join(process.env.GUIDE_SHOTS_DIR ?? (fs.existsSync('/dev/shm') ? '/dev/shm' : os.homedir()), 'guide-shots-demo-'));
const home = path.join(demo, 'home');
const bin = path.join(demo, 'bin');
const base = `http://127.0.0.1:${o.port}`;
let server = null;
let browser = null;

/** Stand-ins for the agents' programs: they answer what the pages ask (version, sign-in), and run nothing. */
function stubs() {
  fs.mkdirSync(bin, { recursive: true });
  const claude = `#!/bin/sh\ncase "$1" in\n  --version|-v) echo "2.1.30 (Claude Code)" ;;\n  auth) echo '{"loggedIn":true,"authMethod":"claude.ai","email":"${EMAIL}","subscriptionType":"max"}' ;;\n  *) exit 1 ;;\nesac\n`;
  const codex = '#!/bin/sh\ncase "$1" in\n  --version) echo "codex-cli 0.161.0" ;;\n  *) exit 1 ;;\nesac\n';
  fs.writeFileSync(path.join(bin, 'claude'), claude, { mode: 0o755 });
  fs.writeFileSync(path.join(bin, 'codex'), codex, { mode: 0o755 });
}

async function startServer() {
  const env = {
    PATH: `${bin}:${path.dirname(process.execPath)}:/usr/local/bin:/usr/bin:/bin`,
    HOME: home,
    HYDOR_ISOLATED: '1',
    NODE_ENV: 'development',
    TMPDIR: os.tmpdir(),
    LANG: 'en_US.UTF-8',
    TZ: 'America/New_York',
    DATA_DIR: path.join(home, '.hydor'),
    CLAUDE_CONFIG_DIR: path.join(home, '.claude'),
    CODEX_HOME: path.join(home, '.codex'),
    CLAUDE_BIN: path.join(bin, 'claude'),
    CODEX_BIN: path.join(bin, 'codex'),
    PORT: String(o.port),
    HOST: '127.0.0.1',
    HYDOR_ROOT: o.root,
    // Playwright's browsers, where the app takes pages' pictures with (its home is the demo's).
    ...(process.env.PLAYWRIGHT_BROWSERS_PATH ? { PLAYWRIGHT_BROWSERS_PATH: process.env.PLAYWRIGHT_BROWSERS_PATH } : {}),
    // A preview port of its own (the usual one may be the real app's).
    PREVIEW_PORT: process.env.PREVIEW_PORT ?? '0',
    // A stand-in `tailscale` for Settings → App → Use on your phone (server/phone/fake-tailscale.mjs), never the computer's own.
    ...(process.env.TAILSCALE_BIN ? { TAILSCALE_BIN: process.env.TAILSCALE_BIN } : {}),
    // Cloud boxes from the stand-in provider (HYDOR_CLOUD_FAKE=local: each box a Hydor of this build on this computer, no key, no cost).
    ...(process.env.HYDOR_CLOUD_FAKE ? { HYDOR_CLOUD_FAKE: process.env.HYDOR_CLOUD_FAKE } : {}),
    // Search by meaning stays off: the demo sets up no Python environment (in /dev/shm) and downloads no model.
    HYDOR_EMBED: 'off',
    // The graphics card left alone when asked (HYDOR_VIDEO_GPU=off: videos made on the processor, the card never tried).
    ...(process.env.HYDOR_VIDEO_GPU ? { HYDOR_VIDEO_GPU: process.env.HYDOR_VIDEO_GPU } : {}),
    ...(process.env.CUDA_VISIBLE_DEVICES !== undefined ? { CUDA_VISIBLE_DEVICES: process.env.CUDA_VISIBLE_DEVICES } : {}),
    // Word suggestions are off in the demo (on by default, they would start the Grayling engine and set themselves up when a message
    // box got the focus). Given a `grayling` program (GRAYLING_BIN), they are on: the engine then runs in the demo's own home
    // (GRAYLING_FAKE=1: a brain with no models, no downloads; or the models you link into the demo's cache), and no message box may
    // get the focus unless the shot wants them. Any GRAYLING_* and HYDOR_SUGGEST_* of the run's environment pass on.
    HYDOR_SUGGEST: process.env.GRAYLING_BIN ? 'on' : 'off',
    ...Object.fromEntries(Object.entries(process.env).filter(([k]) => /^(HYDOR_SUGGEST(_|$)|GRAYLING)/.test(k))),
    // Web apps: the apps' own server listens on its default port (8792, the real app's perhaps) unless APPS_PORT says another; 0 turns them off. The idle time passes on too.
    ...Object.fromEntries(Object.entries(process.env).filter(([k]) => /^(APPS_(PORT|ORIGIN|DOMAIN|IDLE_MINUTES))$/.test(k))),
  };
  const log = fs.openSync(path.join(demo, 'server.log'), 'a');
  server = spawn(process.execPath, [path.join(o.root, 'dist/server/index.js')], { cwd: home, env, stdio: ['ignore', log, log] });
  for (let i = 0; i < 100; i++) {
    await sleep(300);
    try {
      if ((await fetch(`${base}/api/health`)).ok) break;
    } catch {}
    if (server.exitCode !== null) throw new Error(`The demo app stopped: see ${path.join(demo, 'server.log')}`);
  }
  const token = fs.readFileSync(path.join(env.DATA_DIR, 'setup-token'), 'utf8').trim();
  const r = await fetch(`${base}/api/auth/setup`, { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify({ token, password: 'a demo password' }) });
  const cookie = /wa_session=([^;]+)/.exec(r.headers.get('set-cookie') ?? '')?.[1];
  if (!cookie) throw new Error(`No sign-in: ${r.status} ${await r.text()}`);
  return cookie;
}

function apiFor(cookie) {
  // `raw`: the answer's bytes as they are (a file the app made, such as an export), not JSON.
  return async (method, url, body, { raw = false } = {}) => {
    const r = await fetch(base + url, { method, headers: { cookie: `wa_session=${cookie}`, origin: base, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    if (raw) {
      if (!r.ok) throw new Error(`${method} ${url}: ${r.status}`);
      return Buffer.from(await r.arrayBuffer());
    }
    const text = await r.text();
    if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${text.slice(0, 300)}`);
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  };
}

/** Before the app's own scripts: the theme, no caret, and the socket's news for the faked sessions held back. */
/** The desktop app's bridge, as far as the page's look goes: its own browser, whose every call does nothing. With it the
 * rail shows the Browser, as in the app on a computer. */
const DESKTOP = `window.hydorDesktop = { browser: new Proxy({}, { get: (_, k) => (typeof k !== 'string' || k === 'then' ? undefined : k.startsWith('on') ? () => () => {} : async () => null) }) };`;

const pageScript = (theme, live, jobs) => `
(() => {
  try {
    const k = 'wa.ui.v1';
    const v = JSON.parse(localStorage.getItem(k) || '{}');
    if (v.theme !== ${JSON.stringify(theme)}) { v.theme = ${JSON.stringify(theme)}; localStorage.setItem(k, JSON.stringify(v)); localStorage.removeItem('wa.theme.boot'); }
  } catch {}
  document.addEventListener('DOMContentLoaded', () => {
    const s = document.createElement('style');
    s.textContent = '*{caret-color:transparent!important}';
    document.head.appendChild(s);
  });
  const LIVE = ${JSON.stringify(live)};
  const desc = Object.getOwnPropertyDescriptor(WebSocket.prototype, 'onmessage');
  Object.defineProperty(WebSocket.prototype, 'onmessage', {
    configurable: true,
    get() { return desc.get.call(this); },
    set(fn) {
      if (!fn) return desc.set.call(this, fn);
      desc.set.call(this, (ev) => {
        let e;
        try { e = JSON.parse(ev.data); } catch { return fn.call(this, ev); }
        if (e.t === 'usage' || e.t === 'models' || (e.t === 'jobs' && ${jobs})) return;
        if (e.t === 'live' && LIVE[e.key]) return;
        if (e.t === 'sessions' && e.upsert) {
          e.upsert = e.upsert.map((x) => (LIVE[x.key] ? { ...x, live: LIVE[x.key].live, ...(LIVE[x.key].goal ? { goal: LIVE[x.key].goal } : {}), ...(LIVE[x.key].summary ?? {}) } : x));
          return fn.call(this, new MessageEvent('message', { data: JSON.stringify(e) }));
        }
        return fn.call(this, ev);
      });
    },
  });
})();`;

async function main() {
  console.log(`demo app in ${demo}`);
  stubs();
  const folders = makeFiles(home, now);
  const sessions = makeSessions(home, path.join(home, '.claude/projects'), now, folders);
  const imported = makeImported(home, path.join(home, '.codex'), path.join(home, '.claude/projects'), now);
  makeData(path.join(home, '.hydor'));
  const cookie = await startServer();
  const api = apiFor(cookie);
  // Alex's sessions were started in Hydor (the app's own are, and so they show); those the API touched (a space, a
  // pin) take the time of their last message again. The imported ones stay as they came.
  const Database = createRequire(path.join(REPO, 'package.json'))('better-sqlite3');
  const db = new Database(path.join(home, '.hydor', 'hydor.db'));
  db.pragma('busy_timeout = 5000');
  const own = db.prepare(
    `insert into app_sessions (key, agent, created_by_app, created_at, updated_at) values (?, 'claude', 1, ?, ?)
     on conflict(key) do update set created_by_app = 1, created_at = excluded.created_at, updated_at = excluded.updated_at`,
  );
  for (const x of Object.values(sessions)) own.run(x.key, x.at - 60_000, x.at);
  const seeded = await seedApi(api, home, now, sessions);
  awayData(db, sessions, now);
  wikiData(db, seeded.spaces, now);
  evolveData(db, home, now, seeded.evaluationId);
  researchData(db, home, now, seeded.evaluationId);
  db.close();
  // The sessions once the app has read their transcripts.
  const keys = [...Object.values(sessions), ...Object.values(imported)].map((s) => s.key);
  for (let i = 0; i < 60; i++) {
    const list = await api('GET', '/api/sessions?limit=300');
    const have = new Set((list.sessions ?? list).map((s) => s.key));
    if (keys.every((k) => have.has(k))) break;
    await sleep(500);
  }
  const ctx = { base, home, sessions, api, out: o.out };
  if (LIST?.prepare) {
    const db = new Database(path.join(home, '.hydor', 'hydor.db'));
    db.pragma('busy_timeout = 5000');
    try {
      Object.assign(ctx, await LIST.prepare({ ...ctx, db }));
    } finally {
      db.close();
    }
  }

  if (o.serve) {
    // To look around (password "a demo password"); what route() fakes shows only in the shots.
    console.log(`serving ${base}; Ctrl+C to stop`);
    await new Promise((r) => process.on('SIGINT', r).on('SIGTERM', r));
    return;
  }
  browser = await Browser.launch();
  const shots = o.only.length ? SHOTS.filter((s) => o.only.includes(s.id)) : SHOTS;
  for (const theme of o.themes) {
    for (const shot of shots) {
      const p = await browser.page();
      await p.viewport(shot.width ?? 1280, shot.height ?? 800, shot.phone ? { scale: 3, mobile: true } : { scale: 2 });
      await p.timezone('America/New_York');
      await p.cookie('wa_session', cookie, base);
      // Made afresh for each picture, so a card has waited seconds, not the minutes the run takes.
      const fake = overrides(sessions, Date.now(), shot.goal, shot.jobs);
      // What only this shot adds to the demo (setup), and which sessions it is to show at work.
      if (shot.setup) Object.assign(fake.live, await shot.setup(ctx));
      await p.initScript(pageScript(theme, fake.live, !!fake.jobs));
      if (LIST?.desktop && !shot.phone) await p.initScript(DESKTOP);
      await route(p, api, fake, sessions);
      const file = path.join(o.out, `${shot.id}${theme === 'light' ? '-light' : ''}.webp`);
      try {
        const size = await shot.take(p, { ...ctx, theme, file, go: (u, opts) => p.goto(base + u, opts) });
        console.log(`${path.relative(REPO, file)}  ${Math.round(size / 1024)} KB`);
      } catch (e) {
        console.warn(`${shot.id} (${theme}) failed: ${e.message}`);
      }
      if (p.errors.length) console.warn(`  page errors: ${p.errors.slice(0, 3).join(' | ').slice(0, 300)}`);
      await browser.conn.send('Target.closeTarget', { targetId: p.targetId }).catch(() => {});
    }
  }
}

/** The made-up jobs as the server lists them: each with its project (its session's, the demo's project of that name),
 * and only one project's when a project's page asks for its own (`?project=`). */
async function demoJobs(api, list, project) {
  const ids = new Map((await api('GET', '/api/projects')).spaces.map((s) => [s.name, s.id]));
  const dress = (j) => {
    const p = j.session?.project;
    if (!p) return j;
    const ref = { id: ids.get(p.name) ?? p.id, name: p.name };
    return { ...j, session: { ...j.session, project: ref }, project: ref };
  };
  const keep = (jobs = []) => jobs.map(dress).filter((j) => !project || j.project?.id === project);
  return { ...list, running: keep(list.running), queued: keep(list.queued), servers: keep(list.servers), ended: keep(list.ended) };
}

/** The faked parts: sessions waiting on a card, Claude Code's models, the plans' usage, the inbox (and what waits on you
 * in While you were away), Settings → Models and the models it suggests, Experiments' GPUs, and the jobs in the
 * background of a shot that asks for them. */
async function route(p, api, fake, sessions) {
  // The Dense retriever's Research tab: the real brief, with what waits for Alex (the server's memory holds that: see researchWaiting).
  await p.route(/\/api\/projects\/[^/?]+\/research(\?|$)/, async (req) => {
    if (req.method !== 'GET') return null;
    const u = new URL(req.url);
    const real = await api('GET', u.pathname + u.search);
    const waiting = real.folder?.endsWith('/code/retriever') ? researchWaiting(sessions, real.evaluations?.[0], real.at) : [];
    return waiting.length ? { json: { ...real, waiting } } : { json: real };
  });
  await p.route(/\/api\/(sessions(\?|\/[^/?]+(\?|$))|goals\/[^/?]+|usage|inbox|away(\?|$)|catalog\/claude|models(\?|$)|models\/picks|experiments\/queue|jobs(\?|\/[^/?]+\/log|$))/, async (req) => {
    if (req.method !== 'GET') return null;
    const u = new URL(req.url);
    // The Jobs page's list (the rail counts what runs in it) and a job's output.
    if (u.pathname === '/api/jobs') return fake.jobs ? { json: { ...(await demoJobs(api, fake.jobs.list, u.searchParams.get('project'))), at: Date.now() } } : null;
    if (u.pathname.startsWith('/api/jobs/')) {
      const text = fake.jobs?.logs[decodeURIComponent(u.pathname.slice('/api/jobs/'.length, -'/log'.length))];
      return text ? { json: { text, size: text.length, updatedAt: Date.now() } } : null;
    }
    // A goal at work (the Goals picture): the session's goal, as the loop would give it.
    if (u.pathname.startsWith('/api/goals/')) return fake.goal && decodeURIComponent(u.pathname.slice('/api/goals/'.length)) === fake.goal.key ? { json: { goal: fake.goal.state } } : null;
    if (u.pathname === '/api/models') return { json: fake.models(await api('GET', u.pathname)) };
    if (u.pathname === '/api/models/picks') return { json: { picks: fake.picks } };
    if (u.pathname === '/api/catalog/claude') return { json: { ...(await api('GET', u.pathname)), models: CATALOG.claude } };
    if (u.pathname === '/api/usage') return { json: { ...fake.usage, accounts: {} } };
    if (u.pathname === '/api/inbox') return { json: { items: fake.inbox } };
    if (u.pathname === '/api/away') return { json: fake.away(await api('GET', u.pathname + u.search)) };
    if (u.pathname === '/api/experiments/queue') {
      const { gpuNote, ...q } = await api('GET', u.pathname);
      return { json: { ...q, gpus: fake.gpus } };
    }
    if (u.pathname === '/api/sessions') {
      const list = await api('GET', u.pathname + u.search);
      const patch = (x) => (fake.live[x.key] ? { ...x, live: fake.live[x.key].live, ...(fake.live[x.key].goal ? { goal: fake.live[x.key].goal } : {}), ...(fake.live[x.key].summary ?? {}) } : x);
      return { json: Array.isArray(list) ? list.map(patch) : { ...list, sessions: list.sessions.map(patch) } };
    }
    const key = decodeURIComponent(u.pathname.slice('/api/sessions/'.length));
    if (!fake.live[key]) return null;
    const r = await api('GET', u.pathname);
    return { json: { ...r, summary: r.summary && { ...r.summary, live: fake.live[key].live, ...(fake.live[key].goal ? { goal: fake.live[key].goal } : {}), ...(fake.live[key].summary ?? {}) }, live: fake.live[key].live, overlay: fake.live[key].overlay } };
  });
}

try {
  await main();
} finally {
  await browser?.close();
  if (server && server.exitCode === null) {
    server.kill('SIGTERM');
    for (let i = 0; i < 20 && server.exitCode === null; i++) await sleep(250);
    if (server.exitCode === null) server.kill('SIGKILL');
  }
  if (o.keep) console.log(`kept ${demo}`);
  else fs.rmSync(demo, { recursive: true, force: true });
}
