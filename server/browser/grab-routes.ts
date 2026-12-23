// The routes of Download everything, under /api/browser/browsing/, which agents are refused: what a page of yours links
// to or shows is your own browsing, and a job downloads with your sign-ins. A private tab has none of them: every route
// answers 409 when it names one.
//   POST   /api/browser/browsing/grabs/scan      { tab } → GrabScan: the page's files, and the filters kept for its site
//   POST   /api/browser/browsing/grabs/probe     { tab, scan, ids } → { results }: sizes, types and picture sizes
//   GET    /api/browser/browsing/grabs/preview?tab=&scan=&id=   a listed picture, for its small preview
//   GET    /api/browser/browsing/grabs/filters?site=            { filters }
//   PUT    /api/browser/browsing/grabs/filters?site=            { filters } → { filters }
//   GET    /api/browser/browsing/grabs           { jobs }
//   POST   /api/browser/browsing/grabs           { tab, scan, ids, space?, dir?, big? } → { job }
//   PATCH  /api/browser/browsing/grabs/:id       { action: 'pause'|'resume'|'stop', big? } → { job }
//   DELETE /api/browser/browsing/grabs/:id       → { removed }
// A scan is kept here for an hour, and a probe, a preview or a job names its files by their numbers in it: nothing is
// asked for or downloaded that the page did not list.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { FastifyRequest } from 'fastify';
import { BROWSING_KEY } from '../../shared/browser.ts';
import { extOf, GRAB_EXTS, GRAB_MOST, GRAB_PROBE_MOST, isProgram, kindOfExt, type GrabFile, type GrabKind, type GrabProbe, type GrabScan } from '../../shared/grabs.ts';
import { HttpError } from '../auth.ts';
import {config} from '../config.ts';
import type {DB} from '../db.ts';
import { askDesktop, onDesktop, tellDesktop } from '../desktop.ts';
import type { Deps } from '../features/types.ts';
import { spaceById } from '../spaces/index.ts';
import { spaceChoice } from '../spaces/choice.ts';
import { checkProjectDir } from '../spaces/kept-files.ts';
import { requireDesktop } from './browsing.ts';
import { Grabber, grabFilters, keepGrabFilters, safeName, type GrabberOptions, type GrabEngine } from './grabs.ts';
import {ownedGrabHelpers, ownedGrabScanSource} from './owned-grab-helpers.ts';
import {OwnedGrabEngine} from './owned-grab-engine.ts';
import {prepareOwnedJobPart} from './owned-grab-parts.ts';
import {markOwnedDownload} from './owned-download-marker.ts';
import {refusal} from './guard.ts';
import type {ResourceOptions} from './owned-resource-request.ts';
import { browserOf, downloadsFolder, ensureBrowser, type SessionBrowser } from './session.ts';

/** What the scan in the page gives (desktop/grab-page.cjs). */
export interface RawScan {
  url: string;
  title: string;
  found: { url: string; from: 'link' | 'img' | 'video' | 'audio' | 'pdf'; name?: string; download?: boolean; w?: number; h?: number }[];
}

/** What a probe said of one file (desktop/grab.cjs). */
export interface RawProbe {
  id: number;
  status: number;
  size?: number;
  type?: string;
  disposition?: string;
  width?: number;
  height?: number;
  retryAfter?: number;
}

export interface GrabTab {
  private: boolean;
  url: string;
  title: string;
}

/** Your browser, as these routes need it (a stand-in in tests). */
export interface GrabRouteEnv {
  desktop(): void;
  /** One of your tabs, or undefined. */
  tab(id: string): GrabTab | undefined;
  scan(id: string): Promise<RawScan>;
  probe(id: string, items: { id: number; url: string; picture: boolean }[], page: string): Promise<RawProbe[]>;
  preview(id: string, url: string, page: string): Promise<{ type: string; data: string } | null>;
  engine: GrabEngine;
  downloads(): string;
  options?: GrabberOptions;
  directory?(dir: string): string;
  close?(): Promise<void>;
}

const desktopEngine: GrabEngine = {
  order: (m) => void tellDesktop({ type: 'grab', ...m }),
  ask: async (url, page) => (await askDesktop<{ result: RawProbe }>({ what: 'grab-ask', url, page }, 45_000)).result,
  listen: (fn) => onDesktop('grab-event', (m) => {
    if (m.type === 'grab-event') fn(m);
  }),
};

function ownTab(id: string) {
  const b = browserOf(BROWSING_KEY);
  const t = b?.tabs.find((x) => x.targetId === id && !x.closed);
  return b && t ? { b, t } : undefined;
}

/** The tab, awake and its page loaded, to ask the desktop app about. */
async function ready(id: string) {
  const o = ownTab(id);
  if (!o) throw new HttpError(404, 'No such tab');
  if (!o.b.chromium.native && !o.b.chromium.ownedZoom) throw new HttpError(409, 'Download everything works in the desktop app’s own browser');
  if (o.t.asleep) await o.b.wake(o.t);
  await o.t.waitLoad(3000);
  return o;
}

function realEnv(db: DB): GrabRouteEnv {
  const owned = process.env.HYDOR_DESKTOP_FLAVOR === 'tauri' && process.env.HYDOR_OWNED_BROWSER === 'streamed';
  const check = (b: SessionBrowser) => {
    requireDesktop();
    if (browserOf(BROWSING_KEY) !== b || b.closed || b.driver !== 'user' || !b.chromium.ownedZoom) throw new HttpError(409, 'Downloads need your normal browser under your control');
  };
  const requestFor = (b: SessionBrowser) => async (url: string, options: ResourceOptions = {}): Promise<Response> => {
    check(b);
    return b.chromium.requestResource(url, async destination => {
      check(b);
      const why = await refusal(destination, 'Document', b.policy(), config.port);
      check(b);
      if (why) throw new HttpError(403, why);
    }, options);
  };
  const request = async (url: string, options: ResourceOptions = {}) => {
    requireDesktop();
    const b = await ensureBrowser(BROWSING_KEY, downloadsFolder(), undefined, {empty: true});
    return requestFor(b)(url, options);
  };
  let prober: ReturnType<ReturnType<typeof ownedGrabHelpers>['createProber']> | undefined;
  const probes = () => prober ??= ownedGrabHelpers().createProber();
  const engine = owned ? new OwnedGrabEngine({
    request,
    prepare: order => {
      requireDesktop();
      const grant = prepareOwnedJobPart(db, order, markOwnedDownload);
      return {...grant, request: (url, options) => {
        const referer = ownedGrabHelpers().refererFor(grant.page, url);
        return request(url, {...options, headers: {...options.headers, ...(referer ? {Referer: referer} : {})}});
      }};
    },
    ask: (url, page) => probes().recheck(request, url, page),
    fatal: () => {void browserOf(BROWSING_KEY)?.close('The download engine stopped safely').catch(() => {});},
  }) : undefined;
  return {
    desktop: requireDesktop,
    tab: (id) => {
      const o = ownTab(id);
      return o ? { private: o.t.incognito, url: o.t.url, title: o.t.title } : undefined;
    },
    scan: async (id) => {
      const { b, t } = await ready(id);
      if (b.chromium.ownedZoom) {check(b); if (t.incognito) throw new HttpError(409, 'A private tab cannot download in one go'); const result = await t.evaluate<RawScan>(ownedGrabScanSource()); check(b); if (t.closed || t.incognito || !b.tabs.includes(t)) throw new HttpError(409, 'The scanned tab changed'); return result;}
      return (await b.chromium.cdp.send('Hydor.grabScan', { targetId: t.liveId }, undefined, 20_000)) as RawScan;
    },
    probe: async (id, items, page) => {
      const { b, t } = await ready(id);
      if (b.chromium.ownedZoom) {check(b); if (t.incognito) throw new HttpError(409, 'A private tab cannot download in one go'); return probes().probe(requestFor(b), items, page);}
      return ((await b.chromium.cdp.send('Hydor.grabProbe', { targetId: t.liveId, items, page }, undefined, 90_000)) as { results: RawProbe[] }).results;
    },
    preview: async (id, url, page) => {
      const { b, t } = await ready(id);
      if (b.chromium.ownedZoom) {check(b); if (t.incognito) throw new HttpError(409, 'A private tab cannot download in one go'); return ownedGrabHelpers().preview(requestFor(b), url, page);}
      return ((await b.chromium.cdp.send('Hydor.grabPreview', { targetId: t.liveId, url, page }, undefined, 30_000)) as { picture: { type: string; data: string } | null }).picture;
    },
    engine: engine ?? desktopEngine,
    downloads: downloadsFolder,
    ...(engine ? {
      directory: (dir: string) => fs.realpathSync(dir),
      close: async () => {engine.order({op: 'reset'}); await engine.settled();},
    } : {}),
  };
}

// ---- what a scan found, as files --------------------------------------------------------------------------------------

const web = (u: string): URL | null => {
  try {
    const x = new URL(u);
    if (x.protocol !== 'http:' && x.protocol !== 'https:') return null;
    x.hash = '';
    return x;
  } catch {
    return null;
  }
};

function lastName(u: URL): string {
  const last = u.pathname.slice(u.pathname.lastIndexOf('/') + 1);
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
}

const KNOWN = new Set(Object.values(GRAB_EXTS).flat());
const FROM: Record<string, GrabKind | undefined> = { img: 'picture', video: 'video', audio: 'audio', pdf: 'pdf' };

/** A file's name, ending and kind, from the name it would have and where the page had it. */
function describe(name: string, from: string): Pick<GrabFile, 'name' | 'ext' | 'kind' | 'program'> {
  const said = extOf(name);
  const shown = FROM[from];
  // "photo.php" shown as a picture is a picture with no ending of its own; a linked file's ending is what it says.
  const ext = !shown || KNOWN.has(said) ? said : '';
  const kind: GrabKind = ext && (kindOfExt(ext) !== 'other' || isProgram(ext)) ? kindOfExt(ext) : (shown ?? 'other');
  return { name: safeName(name), ext, kind, program: isProgram(ext) };
}

/** The files of a scan: websites' addresses only, one for each, named and sorted by kind. */
export function listFiles(found: RawScan['found'], most = GRAB_MOST): { files: GrabFile[]; more: boolean } {
  const files: GrabFile[] = [];
  const seen = new Set<string>();
  let more = false;
  for (const f of Array.isArray(found) ? found : []) {
    const u = typeof f?.url === 'string' ? web(f.url) : null;
    if (!u || seen.has(u.href)) continue;
    if (files.length >= most) {
      more = true;
      break;
    }
    seen.add(u.href);
    const from = String(f.from);
    const asked = typeof f.name === 'string' ? f.name.trim() : '';
    const own = lastName(u);
    let name = asked || own || u.hostname;
    // download="Annual report" keeps the address's ending.
    if (asked && !extOf(asked) && extOf(own)) name = `${asked}.${extOf(own)}`;
    const d = describe(name, from);
    const size = d.kind === 'picture' && f.w && f.h && f.w > 0 && f.h > 0 ? { width: Math.round(f.w), height: Math.round(f.h) } : {};
    files.push({ id: files.length, url: u.href, host: u.hostname.toLowerCase(), ...d, ...size });
  }
  return { files, more };
}

/** The ending a type usually has. */
const TYPE_EXT: Record<string, string> = {
  'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/webp': 'webp', 'image/avif': 'avif', 'image/svg+xml': 'svg', 'image/bmp': 'bmp', 'image/tiff': 'tiff',
  'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov', 'video/ogg': 'ogv', 'audio/mpeg': 'mp3', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg', 'audio/wav': 'wav', 'audio/x-wav': 'wav', 'audio/flac': 'flac',
  'application/zip': 'zip', 'application/gzip': 'gz', 'application/x-tar': 'tar', 'application/x-7z-compressed': '7z', 'application/vnd.rar': 'rar',
  'application/msword': 'doc', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx', 'application/vnd.ms-excel': 'xls', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.ms-powerpoint': 'ppt', 'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx', 'application/epub+zip': 'epub', 'text/csv': 'csv', 'text/plain': 'txt', 'application/json': 'json',
  'application/vnd.android.package-archive': 'apk', 'application/x-msdownload': 'exe', 'application/x-msdos-program': 'exe', 'application/vnd.microsoft.portable-executable': 'exe', 'application/x-msi': 'msi', 'application/x-apple-diskimage': 'dmg',
  'application/java-archive': 'jar', 'application/x-sh': 'sh', 'text/x-shellscript': 'sh', 'application/x-bat': 'bat', 'application/vnd.debian.binary-package': 'deb', 'application/x-rpm': 'rpm',
};

/** A file with what a probe said of it. */
export function probed(file: GrabFile, r: RawProbe): GrabFile {
  const out: GrabFile = { ...file };
  if (r.status < 200 || r.status >= 300) return out;
  if (typeof r.size === 'number' && Number.isFinite(r.size) && r.size >= 0) out.size = r.size;
  if (out.kind === 'picture' && r.width && r.height) Object.assign(out, { width: r.width, height: r.height });
  const type = String(r.type ?? '');
  const typeExt = TYPE_EXT[type] ?? '';
  // The name the site gives the file takes the place of the address's.
  if (r.disposition) {
    const d = describe(safeName(r.disposition), 'link');
    if (d.ext) Object.assign(out, d);
    else out.name = d.name;
  }
  if (!out.ext && typeExt) {
    out.ext = typeExt;
    out.name = safeName(`${out.name}.${typeExt}`);
    out.kind = kindOfExt(typeExt) !== 'other' || isProgram(typeExt) ? kindOfExt(typeExt) : out.kind;
  }
  out.program = isProgram(out.ext) || (!!typeExt && isProgram(typeExt));
  return out;
}

// ---- routes ------------------------------------------------------------------------------------------------------------

interface Kept {
  tab: string;
  page: GrabScan['page'];
  files: GrabFile[];
  at: number;
}

const SCAN_MS = 3_600_000;
const SCANS = 12;

const B = (req: FastifyRequest) => (req.body ?? {}) as Record<string, unknown>;
const Q = (req: FastifyRequest) => (req.query ?? {}) as Record<string, unknown>;

const siteOf = (v: unknown): string => {
  const s = typeof v === 'string' ? v.trim().toLowerCase().replace(/^www\./, '') : '';
  if (!/^[a-z0-9.\-_[\]:]{1,253}$/.test(s)) throw new HttpError(400, 'site: a site’s name, such as example.com');
  return s;
};

export function grabRoutes(d: Pick<Deps, 'app' | 'db' | 'broadcast'>, env: GrabRouteEnv = realEnv(d.db)): Grabber {
  const { app, db } = d;
  const scans = new Map<string, Kept>();
  let told = 0;
  let later: NodeJS.Timeout | null = null;
  /** The pages hear of a job at most twice a second. */
  const changed = () => {
    if (later) return;
    later = setTimeout(
      () => {
        later = null;
        told = Date.now();
        d.broadcast({ t: 'feature', id: 'grabs', data: {} });
      },
      Math.max(0, 500 - (Date.now() - told)),
    );
    later.unref?.();
  };
  const grabber = new Grabber(db, env.engine, { ...env.options, changed });

  /** A private tab has none of these. */
  const gate = (req: FastifyRequest) => {
    for (const id of [Q(req).tab, B(req).tab]) if (typeof id === 'string' && env.tab(id)?.private) throw new HttpError(409, 'A private tab downloads nothing in one go: open the page in a normal tab');
    env.desktop();
  };
  const tabOf = (v: unknown): { id: string; tab: GrabTab } => {
    const tab = typeof v === 'string' ? env.tab(v) : undefined;
    if (!tab) throw new HttpError(404, 'No such tab');
    return { id: v as string, tab };
  };
  const scanOf = (tab: string, v: unknown): Kept => {
    const s = typeof v === 'string' ? scans.get(v) : undefined;
    if (!s || s.tab !== tab || Date.now() - s.at > SCAN_MS) throw new HttpError(404, 'That list is gone: scan the page again');
    s.at = Date.now();
    return s;
  };
  const filesOf = (s: Kept, v: unknown, most: number): GrabFile[] => {
    if (!Array.isArray(v) || !v.length || v.length > most) throw new HttpError(400, `ids: from 1 to ${most} files of the scan`);
    return [...new Set(v)].map((id) => {
      const f = typeof id === 'number' ? s.files[id] : undefined;
      if (!f) throw new HttpError(400, 'ids: numbers of files of the scan');
      return f;
    });
  };
  const jobId = (req: FastifyRequest) => {
    const id = Number((req.params as { id: string }).id);
    if (!Number.isInteger(id)) throw new HttpError(400, 'Send the id of the job');
    return id;
  };
  const failed = (e: unknown): never => {
    if (e instanceof HttpError) throw e;
    throw new HttpError(502, `Could not read the page: ${(e as Error).message}`);
  };

  app.post('/api/browser/browsing/grabs/scan', async (req) => {
    gate(req);
    const { id, tab } = tabOf(B(req).tab);
    if (!web(tab.url)) throw new HttpError(409, 'That tab shows no web page to list files from');
    const raw = await env.scan(id).catch(failed);
    const page = web(raw.url) ?? web(tab.url)!;
    const host = page.hostname.toLowerCase().replace(/^www\./, '');
    const { files, more } = listFiles(raw.found);
    const scan = crypto.randomBytes(9).toString('hex');
    scans.set(scan, { tab: id, page: { url: page.href, title: String(raw.title || tab.title || '').slice(0, 300), host }, files, at: Date.now() });
    for (const [key, s] of scans) if (scans.size > SCANS || Date.now() - s.at > SCAN_MS) scans.delete(key);
    return { scan, page: scans.get(scan)!.page, files, more, filters: grabFilters(db, host) } satisfies GrabScan;
  });

  app.post('/api/browser/browsing/grabs/probe', async (req) => {
    gate(req);
    const { id } = tabOf(B(req).tab);
    const s = scanOf(id, B(req).scan);
    const files = filesOf(s, B(req).ids, GRAB_PROBE_MOST);
    const raw = await env.probe(id, files.map((f) => ({ id: f.id, url: f.url, picture: f.kind === 'picture' && f.width === undefined })), s.page.url).catch(failed);
    const results: GrabProbe[] = [];
    for (const r of raw) {
      const f = s.files[r.id];
      if (!f || !files.some((x) => x.id === r.id)) continue;
      const now = probed(f, r);
      s.files[r.id] = now;
      results.push({ id: now.id, size: now.size, width: now.width, height: now.height, name: now.name, ext: now.ext, kind: now.kind, program: now.program });
    }
    return { results };
  });

  app.get('/api/browser/browsing/grabs/preview', async (req, reply) => {
    gate(req);
    const { id } = tabOf(Q(req).tab);
    const s = scanOf(id, Q(req).scan);
    const [f] = filesOf(s, [Number(Q(req).id)], 1);
    const p = f.kind === 'picture' ? await env.preview(id, f.url, s.page.url).catch(() => null) : null;
    if (!p || !/^image\/(png|jpeg|gif|webp|avif|bmp|x-icon)$/.test(p.type)) throw new HttpError(404, 'No preview of that file');
    return reply
      .header('content-type', p.type)
      .header('x-content-type-options', 'nosniff')
      .header('content-security-policy', "default-src 'none'; sandbox")
      .header('cache-control', 'private, max-age=600')
      .send(Buffer.from(p.data, 'base64'));
  });

  app.get('/api/browser/browsing/grabs/filters', async (req) => {
    gate(req);
    return { filters: grabFilters(db, siteOf(Q(req).site)) };
  });
  app.put('/api/browser/browsing/grabs/filters', async (req) => {
    gate(req);
    return { filters: keepGrabFilters(db, siteOf(Q(req).site), B(req).filters) };
  });

  app.get('/api/browser/browsing/grabs', async (req) => {
    gate(req);
    return { jobs: grabber.list() };
  });

  app.post('/api/browser/browsing/grabs', async (req) => {
    gate(req);
    const { id } = tabOf(B(req).tab);
    const s = scanOf(id, B(req).scan);
    const files = filesOf(s, B(req).ids, GRAB_MOST);
    const space = spaceChoice(db, B(req).space ?? null);
    let dir = checkProjectDir(db, space, B(req).dir);
    if (space) {
      const root = spaceById(db, space)?.folder;
      // A project whose folder is not on this computer (it lives on another machine) takes nothing.
      if (!root || !fs.statSync(root, { throwIfNoEntry: false })?.isDirectory()) throw new HttpError(400, 'That project has no folder on this computer');
      dir ??= path.resolve(root);
    } else dir = env.downloads();
    dir = env.directory?.(dir) ?? dir;
    return { job: grabber.create({ page: s.page, space, dir, files: files.map((f) => ({ url: f.url, name: f.name, size: f.size, program: f.program })), big: B(req).big === true }) };
  });

  app.patch('/api/browser/browsing/grabs/:id', async (req) => {
    gate(req);
    const id = jobId(req);
    const action = B(req).action;
    grabber.get(id);
    if (action === 'pause') grabber.pause(id);
    else if (action === 'resume') grabber.resume(id, B(req).big === true);
    else if (action === 'stop') grabber.stop(id);
    else throw new HttpError(400, 'action: pause, resume or stop');
    return { job: grabber.get(id) };
  });

  app.delete('/api/browser/browsing/grabs/:id', async (req) => {
    gate(req);
    grabber.remove(jobId(req));
    return { removed: true };
  });

  app.addHook('onClose', async () => {grabber.close(); await env.close?.();});
  return grabber;
}
