// Script tests for Download everything: the filters, the list of a page's files (the scan script in a real Chromium when
// there is one), asking about files (against a server that counts what it gives), the pictures' sizes from their first
// bytes, the jobs (at most three transfers and two a host, nothing saved twice, Retry-After, 5 GB, restarts) and the
// routes. The desktop app's code (desktop/grab.cjs) runs here against a stand-in for Electron's session that does what
// Electron's does (measured on 45.2.1): a cancelled download's part is deleted, and an interrupted one is taken up again
// with Range and If-Range. desktop/scripts/grab-check.cjs checks the same on the real app.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/browser/grab-test.ts
//   DATA_DIR=/tmp/hydor-test-grab node dist/dev/grab-test.js
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import { chosen, cleanFilters, filterGrab, GRAB_BIG, GRAB_EXTS, NO_FILTERS, parseSize, sizeText, ticked, type GrabFile, type GrabFilters, type GrabJob, type GrabProbe, type GrabScan } from '../../shared/grabs.ts';
import type { ServerEvent } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import { openDb } from '../db.ts';
import type { GrabNews } from '../desktop.ts';
import type { Deps } from '../features/types.ts';
import { ruleFor } from '../guide/api.ts';
import { createSpace } from '../spaces/index.ts';
import { Cdp } from './cdp.ts';
import { findChromes, launchChrome } from './chrome.ts';
import { clearDownloads, listDownloads } from './downloads.ts';
import { grabRoutes, listFiles, probed, type GrabRouteEnv, type RawScan } from './grab-routes.ts';
import { AT_ONCE, clearGrabs, Grabber, grabFilters, keepGrabFilters, MOST_SITES, PER_HOST, safeName, type GrabberOptions, type GrabEngine, type GrabSpec } from './grabs.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const require_ = createRequire(import.meta.url);
type Request = (url: string, options: { method?: string; headers?: Record<string, string>; signal?: AbortSignal; cache?: string }) => Promise<Response>;
interface Probe {
  id: number;
  status: number;
  size?: number;
  type?: string;
  disposition?: string;
  width?: number;
  height?: number;
  retryAfter?: number;
}
const desk = require_('../../desktop/grab.cjs') as {
  createProber(o?: object): { probe(request: Request, items: { id: number; url: string; picture: boolean }[], page: string): Promise<Probe[]>; recheck(request: Request, url: string, page: string): Promise<Probe> };
  createGrabDownloads(o: object): { claim(item: object, wc: unknown): boolean; message(m: object): void; transfers: Map<string, unknown> };
  pictureSize(b: Buffer): { width: number; height: number } | null;
  preview(request: Request, url: string, page: string): Promise<{ type: string; data: string } | null>;
  refererFor(page: string, url: string): string;
  dispositionName(v: string): string;
  retryAfterMs(v: string, now?: number): number | null;
  PROBE_BYTES: number;
};
const inPage = require_('../../desktop/grab-page.cjs') as { scanSource(most?: number): string; FILE_EXTS: string[] };

let passed = 0;
let failed = 0;
const check = async (name: string, fn: () => Promise<void> | void) => {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}\n     ${(e as Error).stack?.split('\n').slice(0, 10).join('\n     ')}`);
    process.exitCode = 1;
  }
};
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function until<T>(fn: () => T | false | undefined | null, ms = 10_000, what = 'the thing waited for'): Promise<T> {
  const end = Date.now() + ms;
  for (;;) {
    const v = fn();
    if (v) return v;
    if (Date.now() > end) throw new Error(`never: ${what}`);
    await wait(15);
  }
}
const dir = process.env.DATA_DIR!;
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
const sha = (b: Buffer) => crypto.createHash('sha256').update(b).digest('hex');
const bytes = (n: number, seed = 1) => {
  const b = Buffer.alloc(n);
  for (let i = 0; i < n; i++) b[i] = (i * 31 + seed * 17 + (i >> 8)) & 255;
  return b;
};
let folders = 0;
const folder = () => {
  const d = path.join(dir, `to-${++folders}`);
  fs.mkdirSync(d, { recursive: true });
  return d;
};
const filesIn = (d: string) => fs.readdirSync(d).sort();

/** A headless Chromium with a profile of its own, both gone at `end`. */
async function scratchChrome(chrome: ReturnType<typeof findChromes>[number]) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-grab-chrome-'));
  const { proc, wsUrl } = await launchChrome(chrome, { userDataDir: profile, headless: true });
  const cdp = await Cdp.connect(wsUrl);
  return {
    cdp,
    end: async () => {
      // Let Chromium finish its profile writes before removing the test directory.
      const gone = new Promise<void>((resolve) => {
        if (proc.exitCode !== null || proc.signalCode !== null) resolve();
        else proc.once('exit', () => resolve());
      });
      await cdp.send('Browser.close', {}, undefined, 1500).catch(() => {});
      cdp.close();
      const force = setTimeout(() => proc.kill('SIGKILL'), 2500);
      await Promise.race([gone, wait(5000)]);
      clearTimeout(force);
      await fs.promises.rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    },
  };
}

// ---- a site that counts what it gives ----------------------------------------------------------------------------------

interface Served {
  body: Buffer | string;
  type?: string;
  /** No ETag or Last-Modified: its downloads cannot be resumed. */
  noTag?: boolean;
  headRefused?: boolean;
  noHeadLength?: boolean;
  ignoreRange?: boolean;
  /** Answer 429 with this Retry-After (seconds) this many times first. */
  busy?: { seconds: number; times: number };
  status?: number;
  disposition?: string;
  /** Sent in pieces this big, this far apart. */
  piece?: number;
  every?: number;
}

async function site() {
  const served = new Map<string, Served>();
  const log: { method: string; path: string; host: string; at: number; range?: string; referer?: string; ifRange?: string; status: number }[] = [];
  const sent = new Map<string, number>();
  const active = new Map<string, number>();
  let all = 0;
  const peak = { all: 0, host: 0 };
  const server = http.createServer((req, res) => {
    const u = new URL(req.url!, 'http://x');
    const host = String(req.headers.host);
    const f = served.get(u.pathname);
    const note = (status: number) => log.push({ method: req.method!, path: u.pathname, host, at: Date.now(), range: req.headers.range, referer: req.headers.referer, ifRange: req.headers['if-range'] as string, status });
    if (!f) {
      note(404);
      res.writeHead(404);
      return res.end('no');
    }
    if (f.busy && f.busy.times > 0) {
      f.busy.times--;
      note(429);
      res.writeHead(429, { 'retry-after': String(f.busy.seconds) });
      return res.end('wait');
    }
    if (f.status) {
      note(f.status);
      res.writeHead(f.status);
      return res.end('no');
    }
    if (f.headRefused && req.method === 'HEAD') {
      note(405);
      res.writeHead(405);
      return res.end();
    }
    const body = Buffer.isBuffer(f.body) ? f.body : Buffer.from(f.body);
    const headers: Record<string, string | number> = { 'content-type': f.type ?? 'application/octet-stream' };
    if (!f.noTag) Object.assign(headers, { etag: '"v1"', 'last-modified': 'Wed, 01 Jan 2025 00:00:00 GMT' });
    if (f.disposition) headers['content-disposition'] = f.disposition;
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
    let from = 0;
    let to = body.length - 1;
    let status = 200;
    // A server without validators here does not resume, but answers a probe's ranges.
    const resumable = !req.headers['if-range'] || (!f.noTag && req.headers['if-range'] === '"v1"');
    if (range && !f.ignoreRange && resumable) {
      from = Number(range[1]);
      if (range[2]) to = Math.min(to, Number(range[2]));
      status = 206;
      headers['content-range'] = `bytes ${from}-${to}/${body.length}`;
    }
    const part = body.subarray(from, to + 1);
    if (!(f.noHeadLength && req.method === 'HEAD')) headers['content-length'] = part.length;
    note(status);
    res.writeHead(status, headers);
    if (req.method === 'HEAD') return res.end();
    const download = req.headers['x-fake-download'] === '1';
    if (download) {
      all++;
      active.set(host, (active.get(host) ?? 0) + 1);
      peak.all = Math.max(peak.all, all);
      peak.host = Math.max(peak.host, active.get(host)!);
    }
    const piece = f.piece ?? 16 * 1024;
    let at = 0;
    let over = false;
    const end = () => {
      if (over) return;
      over = true;
      if (download) {
        all--;
        active.set(host, active.get(host)! - 1);
      }
    };
    res.on('close', end);
    const next = () => {
      if (res.destroyed) return;
      if (at >= part.length) {
        end();
        return res.end();
      }
      const chunk = part.subarray(at, at + piece);
      at += chunk.length;
      sent.set(u.pathname, (sent.get(u.pathname) ?? 0) + chunk.length);
      if (res.write(chunk)) f.every ? setTimeout(next, f.every) : setImmediate(next);
      else res.once('drain', next);
    };
    next();
  });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const port = (server.address() as { port: number }).port;
  return {
    served,
    log,
    sent,
    peak,
    base: `http://127.0.0.1:${port}`,
    /** The same site under a second host. */
    other: `http://localhost:${port}`,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
  };
}
type Site = Awaited<ReturnType<typeof site>>;

// ---- a stand-in for Electron's session downloads ----------------------------------------------------------------------------

class Item extends EventEmitter {
  state: 'progressing' | 'interrupted' | 'completed' | 'cancelled' = 'progressing';
  paused = false;
  received = 0;
  total = 0;
  etag = '';
  modified = '';
  file = '';
  name = '';
  private req: http.ClientRequest | null = null;
  private res: http.IncomingMessage | null = null;
  gone = false;
  constructor(
    readonly chain: string[],
    private readonly session: Session,
  ) {
    super();
  }
  getURL = () => this.chain[this.chain.length - 1];
  getURLChain = () => this.chain;
  setSavePath = (f: string) => void (this.file = f);
  getSavePath = () => this.file;
  getFilename = () => this.name || decodeURIComponent(path.basename(new URL(this.getURL()).pathname)) || 'download';
  getReceivedBytes = () => this.received;
  getTotalBytes = () => this.total;
  getETag = () => this.etag;
  getLastModifiedTime = () => this.modified;
  getStartTime = () => 1;
  getState = () => this.state;
  isPaused = () => this.paused;
  canResume = () => this.state === 'interrupted' && !!this.etag;
  pause() {
    this.paused = true;
    this.res?.pause();
  }
  resume() {
    if (this.paused) {
      this.paused = false;
      this.res?.resume();
    }
    if (this.state === 'interrupted') {
      this.state = 'progressing';
      this.go(this.etag ? this.received : 0);
    }
  }
  cancel() {
    if (this.state === 'completed' || this.state === 'cancelled') return;
    this.stop();
    this.state = 'cancelled';
    if (this.file) fs.rmSync(this.file, { force: true });
    setImmediate(() => this.emit('done', {}, 'cancelled'));
  }
  stop() {
    this.req?.removeAllListeners('error');
    this.req?.on('error', () => {});
    this.res?.removeAllListeners();
    this.res?.on('error', () => {});
    this.req?.destroy();
    this.req = this.res = null;
  }
  go(from: number, announce = false) {
    const headers: Record<string, string> = { 'x-fake-download': '1' };
    if (from > 0) Object.assign(headers, { range: `bytes=${from}-`, 'if-range': this.etag });
    const req = http.get(this.getURL(), { headers, agent: false }, (res) => {
      this.res = res;
      const ok = res.statusCode === 200 || res.statusCode === 206;
      this.etag = String(res.headers.etag ?? '');
      this.modified = String(res.headers['last-modified'] ?? '');
      const d = /filename="([^"]+)"/.exec(String(res.headers['content-disposition'] ?? ''));
      if (d) this.name = d[1];
      this.total = res.statusCode === 206 ? Number(/\/(\d+)$/.exec(String(res.headers['content-range']))![1]) : ok ? Number(res.headers['content-length'] ?? 0) : 0;
      if (announce) this.session.emit('will-download', {}, this, null);
      if (this.state === 'cancelled') return;
      if (!ok) {
        res.resume();
        this.state = 'interrupted';
        this.etag = '';
        return void this.emit('done', {}, 'interrupted');
      }
      // A 200 to a resume: from the start again.
      if (res.statusCode === 200) {
        this.received = 0;
        fs.writeFileSync(this.file, '');
      } else this.received = from;
      this.emit('updated', {}, 'progressing');
      res.on('data', (chunk: Buffer) => {
        fs.appendFileSync(this.file, chunk);
        this.received += chunk.length;
        this.emit('updated', {}, 'progressing');
      });
      res.on('end', () => {
        if (this.received >= this.total) {
          this.state = 'completed';
          this.emit('done', {}, 'completed');
        } else this.broke();
      });
      res.on('error', () => this.broke());
      res.on('aborted', () => this.broke());
      if (this.paused) res.pause();
    });
    req.on('error', () => {
      if (announce && !this.res) {
        this.session.emit('will-download', {}, this, null);
        this.state = 'interrupted';
        return void this.emit('done', {}, 'interrupted');
      }
      this.broke();
    });
    this.req = req;
  }
  private broke() {
    if (this.state !== 'progressing') return;
    this.stop();
    this.state = 'interrupted';
    if (this.etag) this.emit('updated', {}, 'interrupted');
    else this.emit('done', {}, 'interrupted');
  }
}

class Session extends EventEmitter {
  items: Item[] = [];
  started: string[] = [];
  downloadURL(url: string) {
    this.started.push(url);
    const item = new Item([url], this);
    this.items.push(item);
    item.go(0, true);
  }
  createInterruptedDownload(o: { path: string; urlChain: string[]; offset: number; length: number; eTag: string; lastModified: string }) {
    assert.equal(fs.statSync(o.path).size, o.offset, 'the offset is what is on disk');
    const item = new Item(o.urlChain, this);
    Object.assign(item, { file: o.path, received: o.offset, total: o.length, etag: o.eTag, modified: o.lastModified, state: 'interrupted' });
    this.items.push(item);
    this.emit('will-download', {}, item, null);
  }
  /** The app killed: nothing is told and nothing tidied. */
  kill() {
    for (const i of this.items) {
      i.removeAllListeners();
      i.stop();
    }
  }
  /** The app quitting: Chromium cancels what is under way, and deletes its part. */
  quit() {
    for (const i of this.items) if (i.state === 'progressing') i.cancel();
  }
}

const nodeRequest: Request = (url, o) => fetch(url, { method: o.method, headers: o.headers, signal: o.signal });

/** A desktop app of our own: the real desktop/grab.cjs over the stand-in session, its messages a tick late as over the channel. */
function desktop() {
  const session = new Session();
  let hear: ((e: GrabNews) => void) | null = null;
  let alive = true;
  const grabs = desk.createGrabDownloads({
    session: async () => session,
    send: (m: GrabNews) => setImmediate(() => alive && hear?.(m)),
    claimMs: 3000,
  });
  session.on('will-download', (_e, item, wc) => void grabs.claim(item as object, wc));
  const prober = desk.createProber();
  const orders: { op: string; key?: string; url?: string; file?: string }[] = [];
  const engine: GrabEngine = {
    order: (m) => {
      orders.push(m);
      setImmediate(() => alive && grabs.message({ type: 'grab', ...m }));
    },
    ask: (url, page) => prober.recheck(nodeRequest, url, page),
    listen: (fn) => {
      hear = fn;
      return () => (hear = null);
    },
  };
  return {
    session,
    grabs,
    engine,
    orders,
    prober,
    kill() {
      alive = false;
      session.kill();
    },
    quit() {
      session.quit();
      alive = false;
    },
  };
}

const PAGE = { url: 'http://127.0.0.1/page', title: 'Files', host: 'files.example' };
const spec = (url: string, more: Partial<GrabSpec> = {}): GrabSpec => ({ url, name: path.basename(new URL(url).pathname), program: false, ...more });
const FAST: GrabberOptions = { retryMs: [30, 60, 120] };

// ---- the filters -------------------------------------------------------------------------------------------------------

const file = (id: number, name: string, more: Partial<GrabFile> = {}): GrabFile => ({ ...listFiles([{ url: `https://files.example/${name}`, from: 'link' }]).files[0], id, ...more });

async function filters() {
  const files = [
    file(0, 'report.pdf', { size: 2_000_000 }),
    file(1, 'photo.jpg', { size: 300_000, width: 1600, height: 900 }),
    file(2, 'icon.png', { size: 900, width: 16, height: 16 }),
    file(3, 'clip.mp4', { size: 90_000_000 }),
    file(4, 'song.mp3'),
    file(5, 'data.json', { size: 10 }),
    file(6, 'setup.exe', { size: 5_000_000 }),
    { ...file(7, 'banner.webp', { size: 40_000 }), host: 'cdn.other.net' },
    file(8, 'backup.zip', { size: 12_000_000 }),
    file(9, 'notes.docx', { size: 40_000 }),
    file(10, 'lazy.gif'),
  ];
  const run = (f: Partial<GrabFilters>) => {
    const r = filterGrab(files, { ...NO_FILTERS, ...f }, 'www.files.example');
    return { ids: r.files.map((x) => x.id), unknown: r.unknown };
  };
  await check('filters: nothing set, everything; types switched off one by one, other files by their ending', () => {
    assert.equal(run({}).ids.length, files.length);
    assert.equal(run({}).unknown, 0);
    assert.deepEqual(run({ off: ['pdf', 'picture', 'video', 'audio', 'archive', 'document'] }).ids, [5, 6], 'the rest by ending');
    assert.deepEqual(run({ off: ['.json', '.exe'] }).ids, [0, 1, 2, 3, 4, 7, 8, 9, 10]);
    assert.deepEqual(run({ off: ['picture'] }).ids, [0, 3, 4, 5, 6, 8, 9]);
  });
  await check('filters: minimum and maximum size, with the files of unknown size dropped and counted, or kept with Include unknown sizes', () => {
    assert.deepEqual(run({ minSize: 1_000_000 }), { ids: [0, 3, 6, 8], unknown: 2 });
    assert.deepEqual(run({ minSize: 1_000_000, unknown: true }), { ids: [0, 3, 4, 6, 8, 10], unknown: 2 });
    assert.deepEqual(run({ maxSize: 1000 }), { ids: [2, 5], unknown: 2 });
    assert.deepEqual(run({ minSize: 900, maxSize: 40_000 }).ids, [2, 7, 9]);
  });
  await check('filters: picture width and height apply to pictures alone; a picture of unknown size in pixels is counted', () => {
    // 7 (a picture without pixels) and 10 are unknown; non-pictures pass.
    assert.deepEqual(run({ minWidth: 800 }), { ids: [0, 1, 3, 4, 5, 6, 8, 9], unknown: 2 });
    assert.deepEqual(run({ maxWidth: 100 }).ids, [0, 2, 3, 4, 5, 6, 8, 9]);
    assert.deepEqual(run({ minHeight: 500, unknown: true }), { ids: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10], unknown: 2 });
    assert.deepEqual(run({ maxHeight: 20 }).ids.includes(1), false);
  });
  await check('filters: a file outside a known bound is not counted as unknown', () => {
    // 7 has a size under the minimum and no pixels: it is out, not "unknown".
    assert.deepEqual(run({ minSize: 100_000, minWidth: 10, off: ['audio', 'picture'] }).unknown, 0);
    assert.deepEqual(filterGrab([files[7]], { ...NO_FILTERS, minSize: 100_000, minWidth: 10 }, 'files.example'), { files: [], unknown: 0 });
  });
  await check('filters: words in the name (all of them), and This site only', () => {
    assert.deepEqual(run({ words: 'PHOTO' }).ids, [1]);
    assert.deepEqual(run({ words: 'o p' }).ids, [0, 1, 2, 4, 6, 7, 8].filter((i) => /o/i.test(files[i].name) && /p/i.test(files[i].name)));
    assert.deepEqual(run({ siteOnly: true }).ids.includes(7), false);
    assert.equal(run({ siteOnly: true }).ids.length, files.length - 1);
  });
  await check('program files start unticked, and the chosen total says how many sizes are not known', () => {
    const yours = new Map<number, boolean>();
    assert.equal(ticked(files[6], yours), false);
    assert.equal(ticked(files[0], yours), true);
    const c = chosen(files, yours);
    assert.equal(c.files.length, files.length - 1);
    assert.equal(c.unknown, 2);
    yours.set(6, true).set(0, false);
    assert.deepEqual(chosen(files.slice(0, 1).concat(files[6]), yours), { files: [files[6]], bytes: 5_000_000, unknown: 0 });
  });
  await check('a size as typed: units, a bare number of megabytes, a comma; and back again', () => {
    assert.deepEqual(['500 KB', '2.5mb', '1 GB', '800 B', '3', '0,5', '.25 MiB', '2k'].map(parseSize), [512_000, 2_621_440, 1_073_741_824, 800, 3_145_728, 524_288, 262_144, 2048]);
    assert.deepEqual(['', 'big', '-1', '1.2.3', '5 XB'].map(parseSize), [null, null, null, null, null]);
    for (const n of [0, 800, 1024, 512_000, 2_621_440, 1_234_567, 5 * 1024 ** 3]) assert.equal(parseSize(sizeText(n)), n, sizeText(n));
    assert.equal(sizeText(2_621_440), '2.5 MB');
  });
  await check('filters as sent are checked', () => {
    assert.deepEqual(cleanFilters({ off: ['pdf', '.csv', 7, 'x y', 'pdf'], minSize: 10.7, maxSize: -1, minWidth: 'a', words: 3, siteOnly: 'yes', unknown: true }), { off: ['pdf', '.csv'], words: '', siteOnly: false, unknown: true, minSize: 10 });
    assert.deepEqual(cleanFilters(null), NO_FILTERS);
  });
}

// ---- the scan's list ---------------------------------------------------------------------------------------------------

async function listing() {
  await check('the desktop app’s file endings are the shared ones', () => {
    assert.deepEqual([...inPage.FILE_EXTS].sort(), Object.values(GRAB_EXTS).flat().sort());
    assert.equal(new Set(inPage.FILE_EXTS).size, inPage.FILE_EXTS.length);
  });
  await check('a scan’s finds become files: named, by kind, programs marked, one for each address, websites only', () => {
    const { files, more } = listFiles([
      { url: 'https://a.example/docs/My%20report.pdf#page=3', from: 'link' },
      { url: 'https://a.example/docs/My%20report.pdf', from: 'link' },
      { url: 'https://a.example/photo.php?id=3', from: 'img', w: 640, h: 480 },
      { url: 'https://a.example/get?id=9', from: 'link', download: true },
      { url: 'https://a.example/x/tool.EXE', from: 'link' },
      { url: 'https://a.example/f/123', from: 'link', name: 'Annual report.xlsx' },
      { url: 'https://a.example/v.mp4', from: 'video' },
      { url: 'data:image/png;base64,AAAA', from: 'img' },
      { url: 'javascript:alert(1)', from: 'link' },
      { url: 'https://a.example/slides.pptx', from: 'link', name: 'Talk' },
    ]);
    assert.equal(more, false);
    assert.deepEqual(files.map((f) => [f.name, f.ext, f.kind, f.program]), [
      ['My report.pdf', 'pdf', 'pdf', false],
      ['photo.php', '', 'picture', false],
      ['get', '', 'other', false],
      ['tool.EXE', 'exe', 'other', true],
      ['Annual report.xlsx', 'xlsx', 'document', false],
      ['v.mp4', 'mp4', 'video', false],
      ['Talk.pptx', 'pptx', 'document', false],
    ]);
    assert.deepEqual([files[1].width, files[1].height], [640, 480]);
    assert.deepEqual(files.map((f) => f.id), [0, 1, 2, 3, 4, 5, 6]);
    assert.equal(listFiles(Array.from({ length: 12 }, (_, i) => ({ url: `https://a.example/${i}.pdf`, from: 'link' as const })), 10).more, true);
  });
  await check('names are safe for any system', () => {
    assert.equal(safeName('../../etc/passwd'), '_.._etc_passwd');
    assert.equal(safeName('.hidden'), 'hidden');
    assert.equal(safeName('a<b>:"c"|?*.pdf'), 'a_b___c____.pdf');
    assert.equal(safeName('CON.txt'), '_CON.txt');
    assert.equal(safeName('x‮fdp.exe'), 'x_fdp.exe');
    assert.equal(safeName('   '), 'file');
    assert.ok(safeName(`${'é'.repeat(400)}.pdf`).endsWith('.pdf'));
    assert.ok(safeName('a'.repeat(400)).length <= 150);
  });
  await check('what a probe says refines a file: the site’s name, an ending from the type, a program by its type', () => {
    const [f] = listFiles([{ url: 'https://a.example/get?id=9', from: 'link', download: true }]).files;
    assert.deepEqual(probed(f, { id: 0, status: 200, size: 10, type: 'application/pdf' }), { ...f, size: 10, name: 'get.pdf', ext: 'pdf', kind: 'pdf', program: false });
    assert.equal(probed(f, { id: 0, status: 200, disposition: 'installer.msi' }).program, true);
    assert.equal(probed(file(1, 'manual.pdf'), { id: 0, status: 200, type: 'application/x-msdownload' }).program, true);
    assert.deepEqual(probed(f, { id: 0, status: 404, size: 9 }), f, 'a refusal changes nothing');
  });
}

// ---- asking about files --------------------------------------------------------------------------------------------------

/** Counts what a probe reads, whatever the server pushes. */
function counted(request: Request = nodeRequest) {
  const read = new Map<string, number>();
  const wrapped: Request = async (url, o) => {
    const r = await request(url, o);
    if (!r.body) return r;
    const reader = r.body.getReader();
    const body = new ReadableStream({
      async pull(c) {
        const { done, value } = await reader.read();
        if (done) return c.close();
        // What the probe takes of a chunk is bounded by it; the server's side is measured too.
        read.set(url, (read.get(url) ?? 0) + value.length);
        c.enqueue(value);
      },
      cancel: () => reader.cancel(),
    }, { highWaterMark: 0 });
    return new Response(body, { status: r.status, headers: r.headers });
  };
  return { request: wrapped, read };
}

/** Headers made by hand, as the formats have them. */
const png = (w: number, h: number) => {
  const b = Buffer.alloc(33);
  b.write('\x89PNG\r\n\x1a\n', 0, 'latin1');
  b.writeUInt32BE(13, 8);
  b.write('IHDR', 12);
  b.writeUInt32BE(w, 16);
  b.writeUInt32BE(h, 20);
  return b;
};
const gif = (w: number, h: number) => {
  const b = Buffer.alloc(13);
  b.write('GIF89a', 0);
  b.writeUInt16LE(w, 6);
  b.writeUInt16LE(h, 8);
  return b;
};
const jpeg = (w: number, h: number, before = 30_000, marker = 0xc0) => {
  const app = Buffer.alloc(before + 4);
  app.writeUInt16BE(0xffe1, 0);
  app.writeUInt16BE(before + 2, 2);
  const sof = Buffer.alloc(11);
  sof.writeUInt16BE(0xff00 | marker, 0);
  sof.writeUInt16BE(9, 2);
  sof[4] = 8;
  sof.writeUInt16BE(h, 5);
  sof.writeUInt16BE(w, 7);
  return Buffer.concat([Buffer.from([0xff, 0xd8]), app, sof]);
};
const webpX = (w: number, h: number) => {
  const b = Buffer.alloc(40);
  b.write('RIFF', 0);
  b.write('WEBP', 8);
  b.write('VP8X', 12);
  b.writeUInt32LE(10, 16);
  b.writeUIntLE(w - 1, 24, 3);
  b.writeUIntLE(h - 1, 27, 3);
  return b;
};
const webpL = (w: number, h: number) => {
  const b = Buffer.alloc(40);
  b.write('RIFF', 0);
  b.write('WEBP', 8);
  b.write('VP8L', 12);
  b[20] = 0x2f;
  b.writeUInt32LE(((w - 1) | ((h - 1) << 14)) >>> 0, 21);
  return b;
};
const padded = (head: Buffer, n: number) => Buffer.concat([head, bytes(n)]);

async function probing(s: Site) {
  await check('pictures: PNG, GIF, JPEG (plain and progressive, after a long first segment) and WebP (VP8X, VP8L) give their size from their header', () => {
    assert.deepEqual(desk.pictureSize(png(1234, 567)), { width: 1234, height: 567 });
    assert.deepEqual(desk.pictureSize(gif(320, 200)), { width: 320, height: 200 });
    assert.deepEqual(desk.pictureSize(jpeg(4000, 3000)), { width: 4000, height: 3000 });
    assert.deepEqual(desk.pictureSize(jpeg(10, 20, 0, 0xc2)), { width: 10, height: 20 });
    assert.deepEqual(desk.pictureSize(webpX(5000, 2000)), { width: 5000, height: 2000 });
    assert.deepEqual(desk.pictureSize(webpL(800, 600)), { width: 800, height: 600 });
    assert.equal(desk.pictureSize(Buffer.from('<svg/>')), null);
    assert.equal(desk.pictureSize(jpeg(1, 1, 30_000).subarray(0, 1000)), null, 'not there yet');
  });
  const big = 3 * 1024 * 1024;
  s.served.set('/a.pdf', { body: bytes(big), type: 'application/pdf' });
  s.served.set('/nohead.zip', { body: bytes(big), headRefused: true });
  s.served.set('/nolength.zip', { body: bytes(big), noHeadLength: true });
  s.served.set('/stubborn.bin', { body: bytes(big), headRefused: true, ignoreRange: true, piece: 4096, every: 3 });
  s.served.set('/silent.bin', { body: bytes(big), noHeadLength: true, ignoreRange: true, piece: 4096, every: 3 });
  s.served.set('/p.png', { body: padded(png(640, 480), big), type: 'image/png' });
  s.served.set('/j.jpg', { body: padded(jpeg(1920, 1080), big), type: 'image/jpeg' });
  s.served.set('/g.gif', { body: padded(gif(11, 12), big), type: 'image/gif' });
  s.served.set('/w.webp', { body: padded(webpX(3000, 1000), big), type: 'image/webp' });
  s.served.set('/deaf.png', { body: padded(png(7, 9), big), type: 'image/png', ignoreRange: true, piece: 4096, every: 3 });
  s.served.set('/named', { body: 'x'.repeat(10), type: 'application/pdf', disposition: "attachment; filename*=UTF-8''%CE%91%CE%B8%CE%AE%CE%BD%CE%B1.pdf" });
  s.served.set('/gone.pdf', { body: '', status: 404 });

  const prober = desk.createProber();
  const c = counted();
  const ask = async (p: string, picture = false) => (await prober.probe(c.request, [{ id: 7, url: s.base + p, picture }], `${s.base}/page?q=1#x`))[0];

  await check('a probe asks HEAD, with the page as referrer, and takes nothing of the file', async () => {
    const r = await ask('/a.pdf');
    assert.deepEqual([r.id, r.status, r.size, r.type], [7, 200, big, 'application/pdf']);
    const got = s.log.filter((l) => l.path === '/a.pdf');
    assert.deepEqual(got.map((l) => l.method), ['HEAD']);
    assert.equal(got[0].referer, `${s.base}/page?q=1`);
    assert.equal(s.sent.get('/a.pdf'), undefined);
  });
  await check('a server that refuses HEAD, or gives no length, is sized through Content-Range, a byte taken', async () => {
    for (const p of ['/nohead.zip', '/nolength.zip']) {
      const r = await ask(p);
      assert.equal(r.size, big, p);
      assert.deepEqual(s.log.filter((l) => l.path === p).map((l) => [l.method, l.range]), [['HEAD', undefined], ['GET', 'bytes=0-0']]);
      assert.ok((s.sent.get(p) ?? 0) <= 1, `${p}: ${s.sent.get(p)} bytes sent`);
    }
  });
  await check('a server that ignores the range is hung up on at once; with no length the size stays unknown', async () => {
    const r = await ask('/stubborn.bin');
    assert.equal(r.size, big, 'its length said so');
    const q = await ask('/silent.bin');
    assert.equal(q.size, big);
    await wait(100);
    for (const p of ['/stubborn.bin', '/silent.bin']) {
      assert.equal(c.read.get(s.base + p) ?? 0, 0, `${p}: nothing read`);
      assert.ok((s.sent.get(p) ?? 0) <= desk.PROBE_BYTES, `${p}: ${s.sent.get(p)} bytes sent before the hang-up`);
    }
  });
  await check('pictures give their size in pixels from the first 64 KB, and no probe takes more of a file than that', async () => {
    const want: Record<string, [number, number]> = { '/p.png': [640, 480], '/j.jpg': [1920, 1080], '/g.gif': [11, 12], '/w.webp': [3000, 1000], '/deaf.png': [7, 9] };
    for (const [p, [w, h]] of Object.entries(want)) {
      const r = await ask(p, true);
      assert.deepEqual([r.width, r.height], [w, h], p);
      assert.equal(r.size, big + (s.served.get(p)!.body as Buffer).length - big, p);
    }
    await wait(150);
    for (const p of Object.keys(want)) {
      const ranged = s.log.filter((l) => l.path === p);
      assert.deepEqual(ranged.map((l) => [l.method, l.range]), [['GET', 'bytes=0-65535']], p);
      assert.ok((c.read.get(s.base + p) ?? 0) <= desk.PROBE_BYTES + 4096, `${p}: read ${c.read.get(s.base + p)}`);
      assert.ok((s.sent.get(p) ?? 0) <= desk.PROBE_BYTES + 16 * 4096, `${p}: sent ${s.sent.get(p)} (a server ignoring the range is stopped soon after)`);
      if (p !== '/deaf.png') assert.equal(s.sent.get(p), desk.PROBE_BYTES, p);
    }
  });
  await check('real image files from Chromium’s encoders are read too', async () => {
    const chrome = findChromes().find((x) => x.source !== 'desktop');
    if (!chrome) return console.log('     (no Chromium: headers made by hand only)');
    const { cdp, end } = await scratchChrome(chrome);
    try {
      const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
      for (const type of ['image/png', 'image/jpeg', 'image/webp']) {
        const r = await cdp.send('Runtime.evaluate', { expression: `(() => { const c = document.createElement('canvas'); c.width = 357; c.height = 211; const x = c.getContext('2d'); for (let i = 0; i < 400; i++) { x.fillStyle = 'hsl(' + i * 7 + ' 80% 50%)'; x.fillRect((i * 37) % 340, (i * 53) % 200, 20, 20); } return c.toDataURL('${type}', 0.8); })()`, returnByValue: true }, sessionId);
        const data = String(r.result.value);
        assert.ok(data.startsWith(`data:${type}`), type);
        assert.deepEqual(desk.pictureSize(Buffer.from(data.split(',')[1], 'base64').subarray(0, desk.PROBE_BYTES)), { width: 357, height: 211 }, type);
      }
    } finally {
      await end();
    }
  });
  await check('a name from Content-Disposition, a refusal, an unreachable server', async () => {
    assert.equal((await ask('/named')).disposition, 'Αθήνα.pdf');
    assert.equal(desk.dispositionName('attachment; filename="a \\"b\\".pdf"'), 'a "b".pdf');
    assert.equal((await ask('/gone.pdf')).status, 404);
    assert.equal((await prober.probe(nodeRequest, [{ id: 1, url: 'http://127.0.0.1:1/x', picture: false }], ''))[0].status, 0);
  });
  await check('the referrer: the page to its own origin, its origin elsewhere, nothing from https to http', () => {
    assert.equal(desk.refererFor('https://a.example/p?x=1#y', 'https://a.example/f.pdf'), 'https://a.example/p?x=1');
    assert.equal(desk.refererFor('https://a.example/secret/p', 'https://cdn.example/f.pdf'), 'https://a.example/');
    assert.equal(desk.refererFor('https://a.example/p', 'http://a.example/f.pdf'), '');
  });
  await check('probes: at most six at once and four for one host', async () => {
    const now = new Map<string, number>();
    let all = 0;
    const peak = { all: 0, host: 0 };
    const slow: Request = async (url) => {
      const h = new URL(url).host;
      now.set(h, (now.get(h) ?? 0) + 1);
      peak.all = Math.max(peak.all, ++all);
      peak.host = Math.max(peak.host, now.get(h)!);
      await wait(15);
      all--;
      now.set(h, now.get(h)! - 1);
      return new Response(null, { status: 200, headers: { 'content-length': '5' } });
    };
    const items = Array.from({ length: 60 }, (_, id) => ({ id, url: `https://h${id % 3 ? 0 : 1}.example/${id}`, picture: false }));
    const out = await desk.createProber().probe(slow, items, 'https://h0.example/');
    assert.deepEqual(out.map((r) => r.size), Array(60).fill(5));
    assert.deepEqual(peak, { all: 6, host: 4 });
  });
  await check('probes honour Retry-After: a short one is waited out, a long one leaves the host alone', async () => {
    assert.equal(desk.retryAfterMs('7'), 7000);
    assert.equal(desk.retryAfterMs('Thu, 01 Jan 2026 00:00:10 GMT', Date.parse('Thu, 01 Jan 2026 00:00:00 GMT')), 10_000);
    const asked: string[] = [];
    const waited: number[] = [];
    let t = 1000;
    let refuse = 1;
    const p = desk.createProber({ now: () => t, wait: async (ms: number) => void (waited.push(ms), (t += ms)) });
    const req: Request = async (url) => {
      asked.push(url);
      if (url.includes('long')) return new Response(null, { status: 429, headers: { 'retry-after': '600' } });
      if (refuse-- > 0) return new Response(null, { status: 503, headers: { 'retry-after': '2' } });
      return new Response(null, { status: 200, headers: { 'content-length': '3' } });
    };
    const [a] = await p.probe(req, [{ id: 0, url: 'https://s.example/a', picture: false }], '');
    assert.equal(a.size, 3);
    assert.deepEqual(waited, [2000]);
    const [b] = await p.probe(req, [{ id: 1, url: 'https://s.example/long', picture: false }], '');
    assert.equal(b.status, 429);
    const before = asked.length;
    const [c2] = await p.probe(req, [{ id: 2, url: 'https://s.example/c', picture: false }], '');
    assert.equal(c2.status, 429);
    assert.equal(asked.length, before, 'not asked while it said to wait');
    // For a failed download the wait is told at once, not waited out, so the job holds the whole host.
    refuse = 1;
    waited.length = 0;
    const d2 = await p.recheck(req, 'https://t.example/d', '');
    assert.deepEqual([d2.status, d2.retryAfter, waited], [503, 2000, []]);
    const asks = asked.length;
    assert.equal((await p.recheck(req, 'https://t.example/e', '')).retryAfter, 2000);
    assert.equal(asked.length, asks);
  });
  await check('a preview is a raster picture alone, never an SVG', async () => {
    s.served.set('/small.png', { body: png(3, 3), type: 'image/png' });
    s.served.set('/x.svg', { body: '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>', type: 'image/svg+xml' });
    assert.equal((await desk.preview(nodeRequest, `${s.base}/small.png`, ''))?.type, 'image/png');
    assert.equal(await desk.preview(nodeRequest, `${s.base}/x.svg`, ''), null);
  });
}

// ---- jobs ---------------------------------------------------------------------------------------------------------------

function setup(name: string, options: GrabberOptions = FAST) {
  const db = openDb(path.join(dir, `${name}.db`));
  const d = desktop();
  const g = new Grabber(db, d.engine, options);
  return { db, d, g };
}
const doneJob = (g: Grabber, id: number, ms = 20_000) => until(() => g.get(id).state === 'done' && g.get(id), ms, `job ${id} done: ${JSON.stringify(g.get(id))}`);

async function jobs(s: Site) {
  await check('a job: every file saved under its name, one row in the list of downloads', async () => {
    const { db, d, g } = setup('simple');
    const to = folder();
    const body = [bytes(50_000, 1), bytes(60_000, 2), bytes(70_000, 3)];
    body.forEach((b, i) => s.served.set(`/s/${i}.pdf`, { body: b }));
    fs.writeFileSync(path.join(to, '0.pdf'), 'yours already');
    const j = g.create({ page: PAGE, space: null, dir: to, files: body.map((_, i) => spec(`${s.base}/s/${i}.pdf`)) });
    const end = await doneJob(g, j.id);
    assert.deepEqual([end.saved, end.failed, end.there, end.copies, end.bytes], [3, 0, 0, 0, 180_000]);
    assert.deepEqual(filesIn(to), ['0 2.pdf', '0.pdf', '1.pdf', '2.pdf'], 'nothing of yours written over, no parts left');
    assert.equal(sha(fs.readFileSync(path.join(to, '0 2.pdf'))), sha(body[0]));
    assert.equal(end.first, path.join(to, '0 2.pdf'));
    const rows = listDownloads(db);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].name, '3 files from files.example');
    assert.equal(rows[0].url, PAGE.url);
    assert.equal(rows[0].failed, false);
    g.close();
    d.kill();
  });
  await check('never more than three transfers at once, or two for one host', async () => {
    const { d, g } = setup('limits');
    s.peak.all = s.peak.host = 0;
    for (let i = 0; i < 12; i++) s.served.set(`/l/${i}.zip`, { body: bytes(40_000, i + 10), piece: 8000, every: 4 });
    const files = Array.from({ length: 12 }, (_, i) => spec(`${i < 8 ? s.base : s.other}/l/${i}.zip`));
    const a = g.create({ page: PAGE, space: null, dir: folder(), files: files.slice(0, 7) });
    const b = g.create({ page: PAGE, space: null, dir: folder(), files: files.slice(7) });
    await doneJob(g, a.id);
    await doneJob(g, b.id);
    assert.equal(s.peak.all, AT_ONCE);
    assert.equal(s.peak.host, PER_HOST);
    g.close();
    d.kill();
  });
  await check('never twice: one file at two addresses is saved once; what an earlier job saved into the folder is skipped, and counted', async () => {
    const { d, g } = setup('twice');
    const to = folder();
    const same = bytes(30_000, 42);
    s.served.set('/t/a.pdf', { body: same });
    s.served.set('/t/b.pdf', { body: same });
    s.served.set('/t/c.pdf', { body: bytes(30_000, 43) });
    const one = await doneJob(g, g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/t/a.pdf`), spec(`${s.base}/t/a.pdf#two`), spec(`${s.base}/t/b.pdf`)] }).id);
    assert.deepEqual([one.files, one.saved, one.copies], [2, 1, 1]);
    assert.deepEqual(filesIn(to).length, 1);
    const started = d.session.started.length;
    const two = await doneJob(g, g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/t/${one.first!.endsWith('a.pdf') ? 'a' : 'b'}.pdf`), spec(`${s.base}/t/c.pdf`)] }).id);
    assert.deepEqual([two.saved, two.there], [1, 1]);
    assert.equal(d.session.started.length, started + 1, 'the one skipped was not asked for');
    // The same content under a new address is found once it arrived.
    s.served.set('/t/d.pdf', { body: same });
    const three = await doneJob(g, g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/t/d.pdf`)] }).id);
    assert.deepEqual([three.saved, three.there], [0, 1]);
    assert.equal(filesIn(to).length, 2);
    // Into another folder, or once the file was deleted, it downloads again.
    const other = await doneJob(g, g.create({ page: PAGE, space: null, dir: folder(), files: [spec(`${s.base}/t/c.pdf`)] }).id);
    assert.equal(other.saved, 1);
    fs.rmSync(two.first!);
    const again = await doneJob(g, g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/t/c.pdf`)] }).id);
    assert.deepEqual([again.saved, again.there], [1, 0]);
    g.close();
    d.kill();
  });

  const big = bytes(600_000, 5);
  const slow = (noTag?: boolean): Served => ({ body: big, noTag, piece: 10_000, every: 40 });
  /** Starts a job of one slow file and waits until half of it has arrived. */
  const half = async (name: string, p: string, noTag?: boolean) => {
    s.served.set(p, slow(noTag));
    const x = setup(name);
    const to = folder();
    const j = x.g.create({ page: PAGE, space: null, dir: to, files: [spec(s.base + p)] });
    await until(() => x.g.get(j.id).bytes > big.length / 4 && (noTag || (x.db.prepare('select resume from browser_grab_items').get() as { resume: string }).resume), 8000, 'a good part of it');
    return { ...x, to, j };
  };
  const after = async (x: Awaited<ReturnType<typeof half>>) => {
    const d = desktop();
    const g = new Grabber(x.db, d.engine, FAST);
    const paused = g.get(x.j.id);
    assert.deepEqual([paused.state, paused.paused], ['paused', 'app'], 'jobs survive a restart as paused');
    await wait(30);
    assert.equal(d.session.started.length, 0, 'nothing goes before you press Resume');
    g.resume(x.j.id);
    const end = await doneJob(g, x.j.id);
    assert.deepEqual(filesIn(x.to), [path.basename(end.first!)], 'no part left');
    assert.equal(sha(fs.readFileSync(end.first!)), sha(big), 'the right SHA-256');
    assert.equal(end.saved, 1);
    g.close();
    d.kill();
    return end;
  };
  await check('a job killed half way resumes to a file with the right SHA-256', async () => {
    const x = await half('killed', '/r/killed.iso');
    x.g.close();
    x.d.kill();
    const before = s.log.length;
    const end = await after(x);
    assert.equal(end.restarted, 0);
    const resumed = s.log.slice(before).find((l) => l.path === '/r/killed.iso')!;
    assert.ok(/^bytes=[1-9]\d+-$/.test(resumed.range!), `asked for the rest: ${resumed.range}`);
    assert.equal(resumed.ifRange, '"v1"');
  });
  await check('and so does one whose app quit (Chromium deletes what it cancels: the part is kept under a second name)', async () => {
    const x = await half('quit', '/r/quit.iso');
    x.d.quit();
    x.g.close();
    await wait(30);
    const left = filesIn(x.to);
    assert.ok(left.length === 1 && left[0].endsWith('.part.keep'), `kept: ${left}`);
    const end = await after(x);
    assert.equal(end.restarted, 0);
  });
  await check('a server restarted under the app stops what the app still transfers, keeping it', async () => {
    const x = await half('server', '/r/server.iso');
    x.g.close();
    const g = new Grabber(x.db, x.d.engine, FAST);
    await wait(60);
    assert.equal(x.d.grabs.transfers.size, 0);
    assert.ok(filesIn(x.to).some((f) => f.endsWith('.keep')));
    g.resume(x.j.id);
    const end = await doneJob(g, x.j.id);
    assert.equal(sha(fs.readFileSync(end.first!)), sha(big));
    g.close();
    x.d.kill();
  });
  await check('with no ETag it starts over instead, still to the right SHA-256, and the job says so', async () => {
    const x = await half('noetag', '/r/noetag.iso', true);
    x.g.close();
    x.d.kill();
    const before = s.log.length;
    const end = await after(x);
    assert.equal(end.restarted, 1);
    assert.equal(s.log.slice(before).find((l) => l.path === '/r/noetag.iso')!.range, undefined);
  });
  await check('pause and resume: nothing more arrives while paused; Stop takes the parts away', async () => {
    const x = await half('pause', '/r/pause.iso');
    x.g.pause(x.j.id);
    await wait(80);
    const at = x.g.get(x.j.id).bytes;
    const size = fs.statSync(x.d.session.items[0].file).size;
    await wait(80);
    assert.equal(fs.statSync(x.d.session.items[0].file).size, size);
    assert.ok(at > 0 && x.g.get(x.j.id).state === 'paused');
    x.g.resume(x.j.id);
    const end = await doneJob(x.g, x.j.id);
    assert.equal(sha(fs.readFileSync(end.first!)), sha(big));
    assert.equal(x.d.session.items.length, 1, 'the same transfer went on');
    s.served.set('/r/stop.iso', slow());
    const to = folder();
    const j = x.g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/r/stop.iso`)] });
    await until(() => x.g.get(j.id).bytes > 50_000);
    x.g.stop(j.id);
    await wait(60);
    assert.deepEqual(filesIn(to), []);
    assert.equal(x.g.get(j.id).state, 'stopped');
    assert.equal(listDownloads(x.db).length, 2, 'one row for each job');
    x.g.close();
    x.d.kill();
  });
  await check('a connection that breaks is taken up again where it was', async () => {
    const x = await half('broke', '/r/broke.iso');
    (x.d.session.items[0] as unknown as { res: http.IncomingMessage }).res.destroy();
    const end = await doneJob(x.g, x.j.id);
    assert.equal(sha(fs.readFileSync(end.first!)), sha(big));
    assert.equal(end.restarted, 0);
    x.g.close();
    x.d.kill();
  });
  await check('a site that says wait is left alone for its Retry-After, then asked again', async () => {
    const { d, g } = setup('busy');
    s.served.set('/w/a.pdf', { body: bytes(1000, 61), busy: { seconds: 1, times: 2 } });
    s.served.set('/w/b.pdf', { body: bytes(1000, 62) });
    s.served.set('/w/c.pdf', { body: bytes(1000, 63) });
    const before = s.log.length;
    // One host, one file first: the others of that host wait with it.
    const j = g.create({ page: PAGE, space: null, dir: folder(), files: [spec(`${s.base}/w/a.pdf`)] });
    await until(() => s.log.slice(before).filter((l) => l.status === 429).length === 2, 5000, 'refused twice');
    await wait(20);
    const k = g.create({ page: PAGE, space: null, dir: folder(), files: [spec(`${s.base}/w/b.pdf`), spec(`${s.other}/w/c.pdf`)] });
    await doneJob(g, j.id);
    await doneJob(g, k.id);
    const hits = s.log.slice(before);
    const refused = hits.filter((l) => l.status === 429);
    const next = hits.find((l) => l.path === '/w/a.pdf' && l.status === 200)!;
    assert.ok(next.at - refused[1].at >= 950, `waited ${next.at - refused[1].at} ms`);
    assert.ok(hits.find((l) => l.path === '/w/b.pdf')!.at - refused[1].at >= 950, 'its host’s other files waited too');
    assert.ok(hits.find((l) => l.path === '/w/c.pdf')!.at - refused[1].at < 900, 'another host did not');
    assert.equal(g.get(j.id).saved, 1);
    g.close();
    d.kill();
  });
  await check('a refusal fails the file for good, and a job ends with what it got', async () => {
    const { db, d, g } = setup('refused');
    s.served.set('/f/ok.pdf', { body: bytes(500, 70) });
    s.served.set('/f/no.pdf', { body: '', status: 403 });
    const end = await doneJob(g, g.create({ page: PAGE, space: null, dir: folder(), files: [spec(`${s.base}/f/no.pdf`), spec(`${s.base}/f/ok.pdf`)] }).id);
    assert.deepEqual([end.saved, end.failed, end.error], [1, 1, 'The site refused it (403).']);
    assert.equal(d.session.started.filter((u) => u.endsWith('/f/no.pdf')).length, 1);
    const none = await doneJob(g, g.create({ page: PAGE, space: null, dir: folder(), files: [spec(`${s.base}/f/no.pdf`)] }).id);
    assert.equal(none.saved, 0);
    assert.equal(listDownloads(db)[0].failed, true);
    g.close();
    d.kill();
  });
  await check('a program sent where a document was listed is not saved; one you ticked is', async () => {
    const { d, g } = setup('program');
    const to = folder();
    s.served.set('/x/manual.pdf', { body: bytes(500, 80), disposition: 'attachment; filename="setup.exe"' });
    s.served.set('/x/tool.exe', { body: bytes(500, 81) });
    const end = await doneJob(g, g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/x/manual.pdf`), spec(`${s.base}/x/tool.exe`, { program: true })] }).id);
    assert.deepEqual([end.saved, end.failed], [1, 1]);
    assert.deepEqual(filesIn(to), ['tool.exe']);
    assert.match(end.error!, /program \(setup\.exe\)/);
    g.close();
    d.kill();
  });
  await check('over 5 GB asks first, before a job and when the real sizes say so; a folder without room is refused', async () => {
    assert.equal(GRAB_BIG, 5 * 1024 ** 3);
    const { d, g } = setup('bigjob', { ...FAST, big: 100_000, free: () => 1e12 });
    s.served.set('/b/a.bin', { body: bytes(300_000, 90), piece: 5000, every: 3 });
    const files = [spec(`${s.base}/b/a.bin`, { size: 200_000 })];
    const to = folder();
    assert.throws(() => g.create({ page: PAGE, space: null, dir: to, files }), (e: HttpError) => e.status === 409 && e.extra?.big === 200_000);
    const yes = g.create({ page: PAGE, space: null, dir: to, files, big: true });
    await doneJob(g, yes.id);
    // Unknown sizes: the real one arrives with the download, and the job pauses.
    const to2 = folder();
    const j = g.create({ page: PAGE, space: null, dir: to2, files: [spec(`${s.base}/b/a.bin`)] });
    await until(() => g.get(j.id).paused === 'big', 5000, 'paused for its size');
    assert.equal(g.get(j.id).total, 300_000);
    assert.throws(() => g.resume(j.id), (e: HttpError) => e.status === 409);
    g.resume(j.id, true);
    await doneJob(g, j.id);
    g.close();
    d.kill();
    const small = setup('noroom', { ...FAST, free: () => 1000 });
    assert.throws(() => small.g.create({ page: PAGE, space: null, dir: folder(), files }), /not enough room/);
    const full = small.g.create({ page: PAGE, space: null, dir: folder(), files: [spec(`${s.base}/b/a.bin`)] });
    assert.deepEqual([full.state, full.paused], ['paused', 'disk']);
    small.g.close();
    small.d.kill();
  });
  await check('finished jobs go with the history (their files stay); paused ones stay', async () => {
    const { db, d, g } = setup('clear');
    s.served.set('/c/a.pdf', { body: bytes(500, 95) });
    s.served.set('/c/b.iso', slow());
    const to = folder();
    const a = await doneJob(g, g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/c/a.pdf`)] }).id);
    const b = g.create({ page: PAGE, space: null, dir: to, files: [spec(`${s.base}/c/b.iso`)] });
    g.pause(b.id);
    assert.equal(clearGrabs(db, Date.now() + 1000), 0, 'since a later time: nothing');
    assert.equal(clearGrabs(db), 1);
    clearDownloads(db);
    assert.deepEqual(g.list().map((j) => j.id), [b.id]);
    assert.ok(fs.existsSync(a.first!));
    g.remove(b.id);
    assert.deepEqual(g.list(), []);
    assert.deepEqual(filesIn(to), ['a.pdf']);
    g.close();
    d.kill();
  });
  await check('filters are remembered for a site and not another, for 500 sites', () => {
    const db = openDb(path.join(dir, 'filters.db'));
    const mine: GrabFilters = { off: ['video'], minSize: 1000, maxWidth: 4000, words: 'chapter', siteOnly: true, unknown: true };
    keepGrabFilters(db, 'a.example', mine, 1);
    assert.deepEqual(grabFilters(db, 'a.example'), mine);
    assert.deepEqual(grabFilters(db, 'b.example'), NO_FILTERS);
    for (let i = 0; i < MOST_SITES; i++) keepGrabFilters(db, `s${i}.example`, NO_FILTERS, 10 + i);
    assert.equal((db.prepare('select count(*) as n from browser_grab_filters').get() as { n: number }).n, MOST_SITES);
    assert.deepEqual(grabFilters(db, 'a.example'), NO_FILTERS, 'the one used longest ago went');
    keepGrabFilters(db, 'a.example', mine, 10_000);
    clearGrabs(db, 5000);
    assert.deepEqual(grabFilters(db, 'a.example'), NO_FILTERS, 'cleared with the history');
    assert.equal((db.prepare('select count(*) as n from browser_grab_filters').get() as { n: number }).n, MOST_SITES - 1);
  });
}

// ---- the routes ----------------------------------------------------------------------------------------------------------

async function routes(s: Site) {
  const db = openDb(path.join(dir, 'routes.db'));
  const d = desktop();
  const events: ServerEvent[] = [];
  const downloads = folder();
  const found: RawScan['found'] = Array.from({ length: 500 }, (_, i) => ({ url: `${s.base}/many/${i}.pdf`, from: 'link' as const }));
  for (let i = 0; i < 500; i++) s.served.set(`/many/${i}.pdf`, { body: bytes(100 + i, i) });
  const tabs: Record<string, { private: boolean; url: string; title: string }> = {
    t1: { private: false, url: `${s.base}/page`, title: 'Many files' },
    p1: { private: true, url: `${s.base}/page`, title: 'Many files' },
    blank: { private: false, url: 'about:blank', title: '' },
  };
  const scanned: string[] = [];
  let desktopThere = true;
  const env: GrabRouteEnv = {
    desktop: () => {
      if (!desktopThere) throw new HttpError(409, 'Your own browser is in the desktop app');
    },
    tab: (id) => tabs[id],
    scan: async (id) => {
      scanned.push(id);
      return { url: tabs[id].url, title: tabs[id].title, found };
    },
    probe: (_id, items, page) => d.prober.probe(nodeRequest, items, page),
    preview: (_id, url, page) => desk.preview(nodeRequest, url, page),
    engine: d.engine,
    downloads: () => downloads,
    options: FAST,
  };
  const app = Fastify();
  app.setErrorHandler((e: Error & { extra?: object }, _req, reply) => reply.status(e instanceof HttpError ? e.status : 500).send({ error: e.message, ...e.extra }));
  const g = grabRoutes({ app, db, broadcast: (e: ServerEvent) => void events.push(e) } as unknown as Deps, env);
  const call = async <T = any>(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', url: string, body?: object): Promise<{ status: number; body: T }> => {
    const r = await app.inject({ method, url: `/api/browser/browsing/${url}`, ...(body ? { payload: body } : {}) });
    return { status: r.statusCode, body: (String(r.headers['content-type']).includes('json') ? r.json() : r.rawPayload) as T };
  };
  const ALL: ['GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', string, object?][] = [
    ['POST', 'grabs/scan', {}],
    ['POST', 'grabs/probe', { scan: 'x', ids: [0] }],
    ['GET', 'grabs/preview?scan=x&id=0'],
    ['GET', 'grabs/filters?site=a.example'],
    ['PUT', 'grabs/filters?site=a.example', { filters: {} }],
    ['GET', 'grabs'],
    ['POST', 'grabs', { scan: 'x', ids: [0] }],
    ['PATCH', 'grabs/1', { action: 'pause' }],
    ['DELETE', 'grabs/1'],
  ];
  await check('agents are refused every route', () => {
    for (const [m, u] of ALL) assert.equal(ruleFor(m, `/api/browser/browsing/${u.split('?')[0]}`).level, 'refuse', `${m} ${u}`);
  });
  await check('a private tab has no route: every one answers 409 when it names one, and nothing was asked of the page', async () => {
    for (const [m, u, body] of ALL) {
      const q = `${u}${u.includes('?') ? '&' : '?'}tab=p1`;
      assert.equal((await call(m, q, body)).status, 409, `${m} ${q}`);
      if (body) assert.equal((await call(m, u, { ...body, tab: 'p1' })).status, 409, `${m} ${u} with the tab in the body`);
    }
    assert.deepEqual(scanned, []);
    assert.equal(d.session.started.length, 0);
  });
  await check('outside the desktop app they answer 409', async () => {
    desktopThere = false;
    assert.equal((await call('GET', 'grabs')).status, 409);
    desktopThere = true;
  });
  let scan: GrabScan;
  await check('a page with 500 links lists at once, with sizes arriving after', async () => {
    const before = s.log.length;
    const t = Date.now();
    const r = await call<GrabScan>('POST', 'grabs/scan', { tab: 't1' });
    assert.equal(r.status, 200);
    assert.ok(Date.now() - t < 3000, `${Date.now() - t} ms`);
    scan = r.body;
    assert.equal(scan.files.length, 500);
    assert.deepEqual(scan.page.host, '127.0.0.1');
    assert.ok(scan.files.every((f) => f.size === undefined));
    assert.equal(s.log.length, before, 'nothing asked yet');
    const p = await call<{ results: GrabProbe[] }>('POST', 'grabs/probe', { tab: 't1', scan: scan.scan, ids: [0, 1, 499] });
    assert.deepEqual(p.body.results.map((x) => [x.id, x.size]), [[0, 100], [1, 101], [499, 599]]);
    assert.equal((await call('POST', 'grabs/probe', { tab: 't1', scan: scan.scan, ids: Array.from({ length: 25 }, (_, i) => i) })).status, 400);
    assert.equal((await call('POST', 'grabs/probe', { tab: 'blank', scan: scan.scan, ids: [0] })).status, 404, 'a scan is its tab’s');
    assert.equal((await call('POST', 'grabs/probe', { tab: 't1', scan: scan.scan, ids: [500] })).status, 400);
    assert.equal((await call('POST', 'grabs/scan', { tab: 'blank' })).status, 409);
    assert.equal((await call('POST', 'grabs/scan', { tab: 'nope' })).status, 404);
  });
  await check('filters return with a scan of the same site and not of another', async () => {
    assert.deepEqual(scan.filters, NO_FILTERS);
    const mine = { ...NO_FILTERS, minSize: 200, unknown: true, off: ['video'] };
    assert.deepEqual((await call('PUT', 'grabs/filters?site=127.0.0.1&tab=t1', { filters: mine })).body.filters, mine);
    assert.deepEqual((await call<GrabScan>('POST', 'grabs/scan', { tab: 't1' })).body.filters, mine);
    tabs.t2 = { private: false, url: `${s.other}/page`, title: 'Elsewhere' };
    assert.deepEqual((await call<GrabScan>('POST', 'grabs/scan', { tab: 't2' })).body.filters, NO_FILTERS);
    assert.deepEqual((await call('GET', 'grabs/filters?site=www.127.0.0.1')).body.filters, mine);
    assert.equal((await call('GET', 'grabs/filters?site=')).status, 400);
  });
  await check('a job goes to the Downloads folder, or to a project’s folder or one inside it, and nowhere else', async () => {
    const r = await call<{ job: GrabJob }>('POST', 'grabs', { tab: 't1', scan: scan.scan, ids: [0, 1] });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.job.dir, downloads);
    await doneJob(g, r.body.job.id);
    assert.deepEqual(filesIn(downloads), ['0.pdf', '1.pdf']);
    const root = folder();
    const space = createSpace(db, { name: 'Lab', folder: root });
    fs.mkdirSync(path.join(root, 'papers'));
    const top = await call<{ job: GrabJob }>('POST', 'grabs', { tab: 't1', scan: scan.scan, ids: [2], space: space.id });
    assert.equal(top.body.job.dir, root, JSON.stringify(top.body));
    const inside = await call<{ job: GrabJob }>('POST', 'grabs', { tab: 't1', scan: scan.scan, ids: [3], space: space.id, dir: path.join(root, 'papers') });
    assert.equal(inside.body.job.dir, path.join(root, 'papers'));
    for (const bad of [{ space: space.id, dir: dir }, { space: space.id, dir: path.join(root, '..') }, { dir: root }, { space: 'nope' }]) assert.equal((await call('POST', 'grabs', { tab: 't1', scan: scan.scan, ids: [4], ...bad })).status, 400, JSON.stringify(bad));
    fs.symlinkSync(dir, path.join(root, 'out'));
    assert.equal((await call('POST', 'grabs', { tab: 't1', scan: scan.scan, ids: [4], space: space.id, dir: path.join(root, 'out') })).status, 400, 'not through a link out of the project');
    await doneJob(g, top.body.job.id);
    await doneJob(g, inside.body.job.id);
    assert.deepEqual(filesIn(path.join(root, 'papers')), ['3.pdf']);
    fs.mkdirSync(path.join(dir, 'away'));
    const elsewhere = createSpace(db, { name: 'Away', folder: path.join(dir, 'away') });
    fs.rmSync(path.join(dir, 'away'), { recursive: true, force: true });
    const no = await call('POST', 'grabs', { tab: 't1', scan: scan.scan, ids: [4], space: elsewhere.id });
    assert.equal(no.status, 400, 'a project whose folder is not here');
  });
  await check('jobs are listed, paused, resumed, stopped and removed; the pages are told', async () => {
    s.served.set('/many/9.pdf', { body: bytes(400_000, 9), piece: 4000, every: 5 });
    const j = (await call<{ job: GrabJob }>('POST', 'grabs', { tab: 't1', scan: scan.scan, ids: [9] })).body.job;
    assert.equal((await call('PATCH', `grabs/${j.id}`, { action: 'pause' })).body.job.state, 'paused');
    assert.equal((await call('PATCH', `grabs/${j.id}`, { action: 'resume' })).body.job.state, 'running');
    assert.equal((await call('PATCH', `grabs/${j.id}`, { action: 'stop' })).body.job.state, 'stopped');
    assert.equal((await call('PATCH', `grabs/${j.id}`, { action: 'dance' })).status, 400);
    assert.equal((await call('PATCH', 'grabs/999', { action: 'pause' })).status, 404);
    const list = (await call<{ jobs: GrabJob[] }>('GET', 'grabs')).body.jobs;
    assert.equal(list[0].id, j.id);
    assert.deepEqual((await call('DELETE', `grabs/${j.id}`)).body, { removed: true });
    assert.equal((await call<{ jobs: GrabJob[] }>('GET', 'grabs')).body.jobs.some((x) => x.id === j.id), false);
    await until(() => events.some((e) => e.t === 'feature' && e.id === 'grabs'));
  });
  await check('a preview is given for a listed picture alone, with nothing in it able to run', async () => {
    s.served.set('/pic.png', { body: png(2, 2), type: 'image/png' });
    found.push({ url: `${s.base}/pic.png`, from: 'img' });
    const q = (await call<GrabScan>('POST', 'grabs/scan', { tab: 't1' })).body;
    const r = await app.inject({ method: 'GET', url: `/api/browser/browsing/grabs/preview?tab=t1&scan=${q.scan}&id=500` });
    assert.equal(r.statusCode, 200);
    assert.equal(r.headers['content-type'], 'image/png');
    assert.equal(r.headers['x-content-type-options'], 'nosniff');
    assert.match(String(r.headers['content-security-policy']), /default-src 'none'/);
    assert.equal((await call('GET', `grabs/preview?tab=t1&scan=${q.scan}&id=0`)).status, 404, 'not a picture');
  });
  await app.close();
  d.kill();
}

// ---- the scan in a real page ----------------------------------------------------------------------------------------------

async function pageScan() {
  const chrome = findChromes().find((c) => c.source !== 'desktop');
  if (!chrome) {
    console.log('skip the scan in a real Chromium: none found');
    return;
  }
  const png1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAADCAIAAAA2iEnWAAAAEUlEQVR4nGP4z8AARAwQCgAf7gP9Ydn6kQAAAABJRU5ErkJggg==', 'base64');
  const links = Array.from({ length: 500 }, (_, i) => `<li><a href="/files/${i}.pdf#p">Paper ${i}</a></li>`).join('');
  const html = `<!doctype html><title>Files here</title><head><meta property="og:image" content="/og.jpg"></head><body>
<ul>${links}</ul>
<a href="/files/0.pdf">again</a> <a href="/about">a page</a> <a href="/page.html">another</a> <a href="https://example.com">a site</a>
<a href="/get?id=5" download="Table.csv">table</a> <a href="/dl/7" download>seven</a> <a href="mailto:a@b.example">mail</a>
<img id="plain" src="/real.png">
<img src="/small.jpg" srcset="/small.jpg 400w, /big,1.jpg 1600w, /mid.jpg 800w" sizes="40px" width="40">
<picture><source srcset="/hero.avif 1x, /hero2x.avif 2x" type="image/avif"><img src="/hero.jpg"></picture>
<img data-src="/lazy.png" data-srcset="/lazy1.png 100w, /lazy2.png 900w">
<video src="/v.mp4"></video><video><source src="/w.webm"></video><audio src="/a.mp3"></audio>
<embed src="/doc.pdf" type="application/pdf"><object data="/other-doc" type="application/pdf"></object>
<img src="data:image/png;base64,AAAA"><canvas></canvas><div style="background:url(/bg.png)">x</div>
<iframe srcdoc="<a href='/inframe.zip'>zip</a>"></iframe>
</body>`;
  const server = http.createServer((req, res) => {
    if (req.url === '/') return void res.writeHead(200, { 'content-type': 'text/html' }).end(html);
    if (req.url === '/real.png') return void res.writeHead(200, { 'content-type': 'image/png' }).end(png1);
    res.writeHead(404).end();
  });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  const { cdp, end } = await scratchChrome(chrome);
  try {
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Page.navigate', { url: `${base}/` }, sessionId);
    await wait(1500);
    const world = (await cdp.send('Page.createIsolatedWorld', { frameId: targetId, worldName: 'naget' }, sessionId)).executionContextId;
    const run = async (most?: number): Promise<RawScan> => {
      const r = await cdp.send('Runtime.evaluate', { expression: inPage.scanSource(most), contextId: world, returnByValue: true }, sessionId);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value as RawScan;
    };
    await check('the scan in a page: 500 links in under 3 s; pictures, lazy ones, srcsets, videos, embedded PDFs and same-origin frames; not pages, data: or backgrounds', async () => {
      const t = Date.now();
      const r = await run();
      const ms = Date.now() - t;
      assert.ok(ms < 3000, `${ms} ms`);
      assert.equal(r.title, 'Files here');
      const paths = r.found.map((f) => f.url.replace(base, ''));
      assert.equal(paths.filter((p) => /^\/files\/\d+\.pdf$/.test(p)).length, 500, 'one for each, fragments dropped');
      const rest = paths.filter((p) => !p.startsWith('/files/')).sort();
      // The picture element: what it shows (a source of it) and the largest of its set.
      assert.deepEqual(rest, ['/a.mp3', '/big,1.jpg', '/dl/7', '/doc.pdf', '/get?id=5', '/hero.avif', '/hero2x.avif', '/inframe.zip', '/lazy.png', '/lazy2.png', '/og.jpg', '/other-doc', '/real.png', '/small.jpg', '/v.mp4', '/w.webm'].sort());
      const real = r.found.find((f) => f.url.endsWith('/real.png'))!;
      assert.deepEqual([real.w, real.h], [2, 3], 'the natural size of a loaded picture');
      assert.equal(r.found.find((f) => f.url.endsWith('/small.jpg'))!.w, undefined, 'not with a srcset');
      const { files } = listFiles(r.found);
      assert.equal(files.find((f) => f.url.endsWith('id=5'))!.name, 'Table.csv');
    });
    await check('the right-click menu’s count stops at two', async () => {
      assert.equal((await run(2)).found.length, 2);
    });
  } finally {
    await end();
    server.close();
  }
}

async function main() {
  await filters();
  await listing();
  const s = await site();
  await probing(s);
  await jobs(s);
  await routes(s);
  await pageScan();
  s.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
void main();
