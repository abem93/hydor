// Download everything, the server's part: the jobs and their files in the app's database, and what goes when. The desktop
// app transfers (desktop/grab.cjs, with the system's own downloads); this decides: at most three transfers at once and
// two for one host, a host left alone for as long as its Retry-After says, a job paused when its files turn out to be
// over 5 GB or the disk has no room, and nothing saved twice: one file for each address, one for each content (the
// SHA-256 of what arrived), and what an earlier job saved into the same folder is skipped. Jobs outlive a restart as
// paused ones. Finished ones go with the browsing history; the files stay where they were saved.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { extOf, GRAB_BIG, grabLive, isProgram, NO_FILTERS, cleanFilters, type GrabFilters, type GrabJob, type GrabPause, type GrabState } from '../../shared/grabs.ts';
import { HttpError } from '../auth.ts';
import type { DB } from '../db.ts';
import type { GrabNews, GrabResume, ToDesktop } from '../desktop.ts';
import { addDownload } from './downloads.ts';

/** Transfers at once, in all and for one host. */
export const AT_ONCE = 3;
export const PER_HOST = 2;
/** The sites whose filters are remembered. */
export const MOST_SITES = 500;
/** How many times a file is tried again after it failed, and how long each waits. */
const RETRY_MS = [3_000, 15_000, 60_000];
/** How many times a site may say "wait" for one file before it is given up. */
const MOST_WAITS = 8;
/** Room a folder's disk must have beyond what a file still needs. */
const SPARE = 50 * 1024 ** 2;

export type GrabOrder = Omit<Extract<ToDesktop, { type: 'grab' }>, 'type'>;

/** What asking about a failed file says (desktop/grab.cjs probe). */
export interface GrabAnswer {
  status: number;
  retryAfter?: number;
}

/** What transfers files: the desktop app, or a stand-in in tests. */
export interface GrabEngine {
  /** The engine removes cancelled parts only after its writer has closed. */
  discardsParts?: boolean;
  order(m: GrabOrder): void;
  ask(url: string, page: string): Promise<GrabAnswer>;
  listen(fn: (e: GrabNews) => void): () => void;
}

export interface GrabberOptions {
  now?: () => number;
  /** Something of a job changed. */
  changed?: () => void;
  retryMs?: number[];
  /** Bytes free where a folder is; null when it cannot be told. */
  free?: (dir: string) => number | null;
  /** The size a job may reach without asking. */
  big?: number;
}

/** A file of a new job. */
export interface GrabSpec {
  url: string;
  name: string;
  size?: number;
  program: boolean;
}

interface JobRow {
  id: number;
  created: number;
  page_url: string;
  page_title: string;
  site: string;
  space: string | null;
  dir: string;
  state: GrabState;
  paused: GrabPause;
  big: number;
  listed: number;
}

type ItemState = 'waiting' | 'running' | 'paused' | 'done' | 'there' | 'copy' | 'failed' | 'stopped';

interface ItemRow {
  grab: number;
  n: number;
  url: string;
  host: string;
  name: string;
  program: number;
  size: number | null;
  state: ItemState;
  received: number;
  sha256: string;
  path: string;
  key: string;
  part: string;
  resume: string;
  tries: number;
  waits: number;
  retry_at: number;
  restarted: number;
  error: string;
}

const ready = new WeakSet<DB>();
export function grabTables(db: DB) {
  if (ready.has(db)) return;
  db.exec(`create table if not exists browser_grabs (
    id integer primary key autoincrement,
    created integer not null,
    page_url text not null,
    page_title text not null default '',
    site text not null default '',
    space text,
    dir text not null,
    state text not null,
    paused text not null default '',
    big integer not null default 0,
    listed integer not null default 0
  )`);
  db.exec(`create table if not exists browser_grab_items (
    grab integer not null,
    n integer not null,
    url text not null,
    host text not null default '',
    name text not null,
    program integer not null default 0,
    size integer,
    state text not null,
    received integer not null default 0,
    sha256 text not null default '',
    path text not null default '',
    key text not null default '',
    part text not null default '',
    resume text not null default '',
    tries integer not null default 0,
    waits integer not null default 0,
    retry_at integer not null default 0,
    restarted integer not null default 0,
    error text not null default '',
    primary key (grab, n)
  )`);
  db.exec('create index if not exists browser_grab_items_state on browser_grab_items(state)');
  db.exec('create index if not exists browser_grab_items_url on browser_grab_items(url)');
  db.exec('create index if not exists browser_grab_items_sha on browser_grab_items(sha256)');
  db.exec('create table if not exists browser_grab_filters (site text primary key, filters text not null, at integer not null)');
  ready.add(db);
}

// ---- the filters remembered for each site ---------------------------------------------------------------------------

export function grabFilters(db: DB, site: string): GrabFilters {
  grabTables(db);
  const r = db.prepare('select filters from browser_grab_filters where site = ?').get(site) as { filters: string } | undefined;
  if (!r) return { ...NO_FILTERS };
  try {
    return cleanFilters(JSON.parse(r.filters));
  } catch {
    return { ...NO_FILTERS };
  }
}

/** Remembers a site's filters; the sites used longest ago go once there are more than 500. */
export function keepGrabFilters(db: DB, site: string, filters: unknown, now = Date.now()): GrabFilters {
  grabTables(db);
  const f = cleanFilters(filters);
  db.transaction(() => {
    db.prepare('insert into browser_grab_filters (site, filters, at) values (?, ?, ?) on conflict(site) do update set filters = excluded.filters, at = excluded.at').run(site, JSON.stringify(f), now);
    db.prepare('delete from browser_grab_filters where site not in (select site from browser_grab_filters order by at desc, rowid desc limit ?)').run(MOST_SITES);
  })();
  return f;
}

/** With the browsing history: the finished jobs made since that time (or all), and the filters kept since then, go. The files stay. */
export function clearGrabs(db: DB, since?: number): number {
  grabTables(db);
  const from = since ?? 0;
  return db.transaction(() => {
    db.prepare(`delete from browser_grab_items where grab in (select id from browser_grabs where state in ('done', 'stopped') and created >= ?)`).run(from);
    const n = db.prepare(`delete from browser_grabs where state in ('done', 'stopped') and created >= ?`).run(from).changes;
    db.prepare('delete from browser_grab_filters where at >= ?').run(from);
    return n;
  })();
}

// ---- files ----------------------------------------------------------------------------------------------------------

const RESERVED = /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i;

/** A name for a file: no folders, none of the characters some system refuses, not hidden, at most 150 characters with its ending kept. */
export function safeName(name: string): string {
  let n = String(name ?? '')
    .replace(/[\u0000-\u001f\u007f/\\:*?"<>|‪-‮⁦-⁩]/g, '_')
    .replace(/^[\s.]+/, '')
    .replace(/[\s.]+$/, '');
  if (n.length > 150) {
    const ext = extOf(n);
    n = ext ? `${n.slice(0, 149 - ext.length).replace(/[\s.]+$/, '')}.${ext}` : n.slice(0, 150);
  }
  if (RESERVED.test(n)) n = `_${n}`;
  return n || 'file';
}

export function sha256Of(file: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const h = crypto.createHash('sha256');
    fs.createReadStream(file)
      .on('data', (d) => h.update(d))
      .on('error', reject)
      .on('end', () => resolve(h.digest('hex')));
  });
}

/** Moves a finished part to its name in the folder, or "name 2.ext"…: never over a file that is there. */
function moveFree(part: string, dir: string, name: string): string {
  const ext = extOf(name);
  const stem = ext ? name.slice(0, -ext.length - 1) : name;
  const end = name.slice(stem.length);
  for (let i = 1; i < 100_000; i++) {
    const to = path.join(dir, i === 1 ? name : `${stem} ${i}${end}`);
    try {
      // A link is made only where nothing is, in one step.
      fs.linkSync(part, to);
      fs.rmSync(part, { force: true });
      return to;
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'EEXIST') continue;
      // A disk without hard links.
      if (fs.existsSync(to)) continue;
      fs.renameSync(part, to);
      return to;
    }
  }
  throw new Error('There is no free name for the file');
}

const removePart = (part: string) => {
  if (!part) return;
  for (const f of [part, `${part}.keep`]) {
    try {
      fs.rmSync(f, { force: true });
    } catch {}
  }
};

const freeBytes = (dir: string): number | null => {
  try {
    const s = fs.statfsSync(dir);
    return s.bavail * s.bsize;
  } catch {
    return null;
  }
};

const isDir = (d: string) => !!fs.statSync(d, { throwIfNoEntry: false })?.isDirectory();
const hostOf = (u: string) => {
  try {
    return new URL(u).host.toLowerCase();
  } catch {
    return '';
  }
};

const GB = (n: number) => `${(n / 1024 ** 3).toFixed(1)} GB`;
export const bigError = (total: number) => new HttpError(409, `These files are ${GB(total)} in all, over 5 GB: say so again to download them`, { big: total });

// ---- the jobs ---------------------------------------------------------------------------------------------------------

export class Grabber {
  private holds = new Map<string, number>();
  private timer: NodeJS.Timeout | null = null;
  private chain: Promise<unknown> = Promise.resolve();
  private off: () => void;
  private stopped = false;
  private readonly now: () => number;
  private readonly retry: number[];
  private readonly big: number;

  constructor(
    private db: DB,
    private engine: GrabEngine,
    private o: GrabberOptions = {},
  ) {
    grabTables(db);
    this.now = o.now ?? Date.now;
    this.retry = o.retryMs ?? RETRY_MS;
    this.big = o.big ?? GRAB_BIG;
    this.off = engine.listen((e) => this.news(e));
    this.recover();
  }

  /** After a restart: what was under way is paused, and the app stops anything it still transfers. */
  private recover() {
    this.db.prepare(`update browser_grab_items set state = 'paused' where state = 'running'`).run();
    this.db.prepare(`update browser_grabs set state = 'paused', paused = 'app' where state = 'running'`).run();
    this.engine.order({ op: 'reset' });
  }

  close() {
    this.stopped = true;
    if (this.timer) clearTimeout(this.timer);
    this.off();
  }

  /** Waits for the files that arrived to be looked at (tests). */
  idle(): Promise<unknown> {
    return this.chain;
  }

  private changed() {
    this.o.changed?.();
  }

  private job(id: number): JobRow {
    const r = this.db.prepare('select * from browser_grabs where id = ?').get(id) as JobRow | undefined;
    if (!r) throw new HttpError(404, 'No such download job');
    return r;
  }

  private items(id: number): ItemRow[] {
    return this.db.prepare('select * from browser_grab_items where grab = ? order by n').all(id) as ItemRow[];
  }

  private item(grab: number, n: number): ItemRow | undefined {
    return this.db.prepare('select * from browser_grab_items where grab = ? and n = ?').get(grab, n) as ItemRow | undefined;
  }

  private set(it: Pick<ItemRow, 'grab' | 'n'>, patch: Partial<ItemRow>) {
    const keys = Object.keys(patch) as (keyof ItemRow)[];
    if (!keys.length) return;
    this.db.prepare(`update browser_grab_items set ${keys.map((k) => `${k} = ?`).join(', ')} where grab = ? and n = ?`).run(...keys.map((k) => patch[k]), it.grab, it.n);
  }

  private setJob(id: number, state: GrabState, paused: GrabPause = '') {
    this.db.prepare('update browser_grabs set state = ?, paused = ? where id = ?').run(state, paused, id);
  }

  view(r: JobRow): GrabJob {
    const items = this.items(r.id);
    const of = (...s: ItemState[]) => items.filter((i) => s.includes(i.state));
    const saved = of('done');
    const wanted = items.filter((i) => i.state !== 'there');
    const failed = of('failed');
    return {
      id: r.id,
      created: r.created,
      state: r.state,
      paused: r.paused,
      page: { url: r.page_url, title: r.page_title, host: r.site },
      dir: r.dir,
      space: r.space,
      files: items.length,
      saved: saved.length,
      failed: failed.length,
      there: of('there').length,
      copies: of('copy').length,
      restarted: items.filter((i) => i.restarted).length,
      bytes: wanted.reduce((n, i) => n + (i.state === 'done' || i.state === 'copy' ? (i.size ?? i.received) : i.received), 0),
      total: wanted.reduce((n, i) => n + (i.size ?? 0), 0),
      ...(saved[0]?.path || of('there')[0]?.path ? { first: saved[0]?.path ?? of('there')[0].path } : {}),
      ...(failed.length ? { error: failed[failed.length - 1].error } : {}),
    };
  }

  list(): GrabJob[] {
    return (this.db.prepare('select * from browser_grabs order by created desc, id desc limit 100').all() as JobRow[]).map((r) => this.view(r));
  }

  get(id: number): GrabJob {
    return this.view(this.job(id));
  }

  /** The bytes a job's files are in all, as far as known: what it still takes and has saved. */
  private total(id: number): number {
    return (this.db.prepare(`select coalesce(sum(max(coalesce(size, 0), received)), 0) as n from browser_grab_items where grab = ? and state not in ('there', 'copy', 'failed')`).get(id) as { n: number }).n;
  }

  /** The file an earlier job saved from this address (or with this content) into the folder, still there. */
  private earlier(dir: string, by: 'url' | 'sha256', value: string, not = 0): string | undefined {
    const rows = this.db
      .prepare(`select i.path from browser_grab_items i join browser_grabs g on g.id = i.grab where i.${by} = ? and i.state = 'done' and g.dir = ? and g.id != ? order by g.id desc`)
      .all(value, dir, not) as { path: string }[];
    return rows.find((r) => r.path && fs.statSync(r.path, { throwIfNoEntry: false })?.isFile())?.path;
  }

  create(o: { page: { url: string; title: string; host: string }; space: string | null; dir: string; files: GrabSpec[]; big?: boolean }): GrabJob {
    if (!o.files.length) throw new HttpError(400, 'Pick at least one file');
    if (!isDir(o.dir)) throw new HttpError(400, 'That folder is not there');
    // One file for each address.
    const files = [...new Map(o.files.map((f) => [f.url.replace(/#.*$/s, ''), f])).entries()].map(([url, f]) => ({ ...f, url }));
    const there = new Map(files.map((f) => [f.url, this.earlier(o.dir, 'url', f.url)]));
    const total = files.reduce((n, f) => n + (there.get(f.url) ? 0 : (f.size ?? 0)), 0);
    if (total > this.big && !o.big) throw bigError(total);
    const room = (this.o.free ?? freeBytes)(o.dir);
    if (room !== null && total > room) throw new HttpError(409, `There is not enough room for ${GB(total)} in that folder`);
    const id = this.db.transaction((): number => {
      const r = this.db
        .prepare('insert into browser_grabs (created, page_url, page_title, site, space, dir, state, big) values (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(this.now(), o.page.url, o.page.title.slice(0, 300), o.page.host, o.space, o.dir, 'running', o.big ? 1 : 0);
      const id = Number(r.lastInsertRowid);
      const add = this.db.prepare('insert into browser_grab_items (grab, n, url, host, name, program, size, state, path) values (?, ?, ?, ?, ?, ?, ?, ?, ?)');
      files.forEach((f, n) => {
        const old = there.get(f.url);
        add.run(id, n, f.url, hostOf(f.url), safeName(f.name), f.program ? 1 : 0, f.size ?? null, old ? 'there' : 'waiting', old ?? '');
      });
      return id;
    })();
    this.pump();
    this.changed();
    return this.get(id);
  }

  pause(id: number, why: GrabPause = 'you') {
    const job = this.job(id);
    if (job.state !== 'running') return;
    this.setJob(id, 'paused', why);
    for (const it of this.items(id)) {
      if (it.state !== 'running') continue;
      this.engine.order({ op: 'pause', key: it.key });
      this.set(it, { state: 'paused' });
    }
    this.pump();
    this.changed();
  }

  /** Goes on with a paused job; `big`: you said yes to a total over 5 GB. */
  resume(id: number, big = false) {
    const job = this.job(id);
    if (job.state !== 'paused') return;
    if (big) this.db.prepare('update browser_grabs set big = 1 where id = ?').run(id);
    else if (!job.big && this.total(id) > this.big) throw bigError(this.total(id));
    this.setJob(id, 'running');
    this.db.prepare(`update browser_grab_items set state = 'waiting', retry_at = 0 where grab = ? and state = 'paused'`).run(id);
    this.pump();
    this.changed();
  }

  stop(id: number) {
    const job = this.job(id);
    if (!grabLive(job)) return;
    for (const it of this.items(id)) {
      if (!['waiting', 'running', 'paused'].includes(it.state)) continue;
      this.discard(it);
      this.set(it, { state: 'stopped', key: '', part: '', resume: '' });
    }
    this.setJob(id, 'stopped');
    this.row(id);
    this.pump();
    this.changed();
  }

  /** Takes a job out of the list, stopping it first. The files saved stay. */
  remove(id: number) {
    this.stop(id);
    this.job(id);
    this.db.transaction(() => {
      this.db.prepare('delete from browser_grab_items where grab = ?').run(id);
      this.db.prepare('delete from browser_grabs where id = ?').run(id);
    })();
    this.changed();
  }

  /** A transfer let go: the app cancels it, and its part goes. */
  private discard(it: ItemRow) {
    if (it.key) {
      this.engine.order({ op: 'cancel', key: it.key, file: it.part });
      if (this.engine.discardsParts) return;
    }
    removePart(it.part);
  }

  /** The job's one row in the list of downloads (the search box finds it), made when it ends. */
  private row(id: number) {
    const job = this.job(id);
    if (job.listed) return;
    const v = this.view(job);
    this.db.prepare('update browser_grabs set listed = 1 where id = ?').run(id);
    const count = v.saved || v.files;
    addDownload(this.db, { name: `${count} ${count === 1 ? 'file' : 'files'} from ${job.site}`, path: v.first ?? '', url: job.page_url, failed: !v.first });
  }

  /** Starts what may start, and ends the jobs with nothing left. */
  pump() {
    if (this.stopped) return;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    const now = this.now();
    let wake = Infinity;
    const busy = new Map<string, number>();
    let running = 0;
    for (const r of this.db.prepare(`select host from browser_grab_items where state = 'running'`).all() as { host: string }[]) {
      running++;
      busy.set(r.host, (busy.get(r.host) ?? 0) + 1);
    }
    const waiting = this.db
      .prepare(`select i.* from browser_grab_items i join browser_grabs g on g.id = i.grab where i.state = 'waiting' and g.state = 'running' order by i.grab, (i.key = ''), i.n`)
      .all() as ItemRow[];
    const paused = new Set<number>();
    for (const it of waiting) {
      if (running >= AT_ONCE) break;
      if (paused.has(it.grab) || (busy.get(it.host) ?? 0) >= PER_HOST) continue;
      const until = Math.max(it.retry_at, this.holds.get(it.host) ?? 0);
      if (until > now) {
        wake = Math.min(wake, until);
        continue;
      }
      const why = this.start(it);
      if (why) {
        paused.add(it.grab);
        this.pause(it.grab, why);
        return;
      }
      running++;
      busy.set(it.host, (busy.get(it.host) ?? 0) + 1);
    }
    // A paused job whose last files arrived meanwhile is done too.
    for (const { id } of this.db
      .prepare(`select id from browser_grabs g where state in ('running', 'paused') and not exists (select 1 from browser_grab_items i where i.grab = g.id and i.state in ('waiting', 'running', 'paused'))`)
      .all() as { id: number }[]) {
      this.setJob(id, 'done');
      this.row(id);
      this.changed();
    }
    if (wake !== Infinity) {
      this.timer = setTimeout(() => this.pump(), Math.min(Math.max(wake - this.now(), 20), 2 ** 30));
      this.timer.unref?.();
    }
  }

  /** Starts (or takes up again) one file; why its job must pause instead, or ''. */
  private start(it: ItemRow): GrabPause {
    const job = this.job(it.grab);
    if (!isDir(job.dir)) return 'folder';
    const room = (this.o.free ?? freeBytes)(job.dir);
    if (room !== null && room < Math.max(0, (it.size ?? 0) - it.received) + SPARE) return 'disk';
    if (it.key) {
      let resume: GrabResume | undefined;
      try {
        resume = it.resume ? (JSON.parse(it.resume) as GrabResume) : undefined;
      } catch {}
      this.set(it, { state: 'running', retry_at: 0 });
      this.engine.order({ op: 'resume', key: it.key, url: it.url, file: it.part, resume, had: it.received > 0 });
      return '';
    }
    const tag = crypto.randomBytes(5).toString('hex');
    const key = `${it.grab}:${it.n}:${tag}`;
    const part = path.join(job.dir, `.hydor-${it.grab}-${it.n}-${tag}.part`);
    this.set(it, { state: 'running', retry_at: 0, key, part, resume: '', received: 0 });
    this.engine.order({ op: 'start', key, url: it.url, file: part });
    return '';
  }

  private news(e: GrabNews) {
    if (this.stopped) return;
    const [grab, n] = String(e.key).split(':').map(Number);
    const it = Number.isInteger(grab) && Number.isInteger(n) ? this.item(grab, n) : undefined;
    // News of a transfer that was let go.
    if (!it || it.key !== e.key || !['running', 'paused', 'waiting'].includes(it.state)) return;
    const patch: Partial<ItemRow> = {};
    if (typeof e.received === 'number' && e.received >= 0) {
      // Fewer bytes than before: it started over.
      if (e.restarted && !it.restarted) patch.restarted = 1;
      patch.received = e.received;
    } else if (e.restarted && !it.restarted) patch.restarted = 1;
    // The real size takes the guess's place.
    if (typeof e.total === 'number' && e.total > 0) patch.size = e.total;
    if (e.etag !== undefined && e.lastModified !== undefined) patch.resume = e.etag && e.lastModified && e.urlChain?.length ? JSON.stringify({ etag: e.etag, lastModified: e.lastModified, urlChain: e.urlChain, startTime: e.startTime, total: e.total ?? 0 } satisfies GrabResume) : '';
    this.set(it, patch);
    const now = { ...it, ...patch };
    if (e.state === 'done') {
      // Looked at one at a time, so two copies of one content cannot both be kept.
      this.set(it, { state: 'running' });
      this.chain = this.chain.then(() => this.arrived(it.grab, it.n, e)).catch((err) => this.fail(it.grab, it.n, `It could not be saved: ${(err as Error).message}`));
      return;
    }
    if (it.state !== 'running') return;
    if (e.state === 'progress') {
      const job = this.job(it.grab);
      if (!job.big && this.total(it.grab) > this.big) return this.pause(it.grab, 'big');
      const room = (this.o.free ?? freeBytes)(job.dir);
      if (room !== null && room < Math.max(0, (now.size ?? 0) - now.received) + SPARE) return this.pause(it.grab, 'disk');
      this.changed();
      return;
    }
    if (e.state === 'interrupted' || e.state === 'failed') void this.trouble(now, e);
  }

  /** A file that stopped short: told to wait, refused for good, or tried again (from where it was, when it can). */
  private async trouble(it: ItemRow, e: GrabNews) {
    // Not looked at twice while the site is asked.
    const same = () => {
      const now = this.item(it.grab, it.n);
      return now && now.key === it.key && now.state === 'running' && !this.stopped ? now : undefined;
    };
    const again = (more: Partial<ItemRow>, ms: number, afresh: boolean) => {
      const now = same();
      if (!now) return;
      if (afresh) this.discard(now);
      this.set(now, { state: 'waiting', retry_at: this.now() + ms, ...(afresh ? { key: '', part: '', resume: '', received: 0 } : {}), ...more });
      this.pump();
      this.changed();
    };
    if (it.received === 0) {
      // Nothing arrived, and the system's downloads do not say why: the site is asked once.
      const a = await this.engine.ask(it.url, this.job(it.grab).page_url).catch((): GrabAnswer => ({ status: 0 }));
      const now = same();
      if (!now) return;
      if (a.retryAfter !== undefined || a.status === 429 || a.status === 503) {
        const ms = a.retryAfter ?? this.retry[Math.min(now.waits, this.retry.length - 1)];
        this.holds.set(now.host, Math.max(this.holds.get(now.host) ?? 0, this.now() + ms));
        if (now.waits >= MOST_WAITS) return this.fail(now.grab, now.n, 'The site kept saying to wait.');
        return again({ waits: now.waits + 1 }, ms, true);
      }
      if (a.status >= 400 && a.status < 500 && a.status !== 408 && a.status !== 416) return this.fail(now.grab, now.n, `The site refused it (${a.status}).`);
      if (now.tries >= this.retry.length) return this.fail(now.grab, now.n, e.error || 'The download failed. Some sites give a file only to their own page.');
      return again({ tries: now.tries + 1 }, this.retry[now.tries], true);
    }
    const now = same();
    if (!now) return;
    if (now.tries >= this.retry.length) return this.fail(now.grab, now.n, e.error || 'The download broke off.');
    again({ tries: now.tries + 1 }, this.retry[now.tries], false);
  }

  private fail(grab: number, n: number, error: string) {
    const it = this.item(grab, n);
    if (!it || this.stopped || !['running', 'paused', 'waiting'].includes(it.state)) return;
    this.discard(it);
    this.set(it, { state: 'failed', key: '', part: '', resume: '', error });
    this.pump();
    this.changed();
  }

  /** A file arrived whole: its content looked at, a copy deleted, the rest given its name. */
  private async arrived(grab: number, n: number, e: GrabNews) {
    const before = this.item(grab, n);
    if (!before || before.key !== e.key || before.state !== 'running') return;
    const stat = fs.statSync(before.part, { throwIfNoEntry: false });
    if (!stat?.isFile() || (e.total && e.total > 0 && stat.size < e.total)) {
      await this.trouble({ ...before, received: stat?.size ?? 0 }, { key: e.key, state: 'failed', error: 'The file did not arrive whole.' });
      return;
    }
    const sha = await sha256Of(before.part);
    const it = this.item(grab, n);
    // Stopped or taken away while it was read.
    if (!it || it.key !== e.key || !['running', 'paused'].includes(it.state) || this.stopped) return;
    const job = this.job(grab);
    const done = (state: ItemState, more: Partial<ItemRow>) => {
      removePart(it.part);
      this.set(it, { state, sha256: sha, size: stat.size, received: stat.size, key: '', part: '', resume: '', error: '', ...more });
      this.pump();
      this.changed();
    };
    if (this.db.prepare(`select 1 from browser_grab_items where grab = ? and sha256 = ? and state = 'done'`).get(grab, sha)) return done('copy', {});
    const old = this.earlier(job.dir, 'sha256', sha, grab);
    if (old) return done('there', { path: old });
    // The listed name, or the system's when the listed one has no ending.
    const given = e.name ? safeName(e.name) : '';
    const name = !extOf(it.name) && extOf(given) ? given : it.name;
    // A site that sends a program where something else was listed (and ticked) does not get it saved.
    if (!it.program && (isProgram(extOf(name)) || isProgram(extOf(given)))) return this.fail(grab, n, `The site sent a program (${given || name}), which was not saved.`);
    const to = moveFree(it.part, job.dir, name);
    done('done', { path: to });
  }
}
