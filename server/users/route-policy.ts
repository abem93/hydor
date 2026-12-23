// Default-deny API policy for non-admin accounts, by the route Fastify matched (method + pattern, e.g. `GET /api/pages/:id`).
// Admins and the owner skip it. A route that is not in ROUTE_POLICY, or that no route matched, is refused: a new route is
// closed to non-admins until someone adds it here with the check that fits it. Checks that need the body (a path in a POST)
// stay in the handlers, which keep their own checks as defense in depth.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { BROWSING_KEY } from '../../shared/browser.ts';
import { hasLevel, type AuthStateUser, type PermissionLevel, type UserCapabilities } from '../../shared/users.ts';
import { HttpError } from '../auth.ts';
import type { DB } from '../db.ts';
import { resolvePath } from '../files.ts';
import { isAdmin, pagePermission, pathPermission, projectPermission, sessionPermission } from './rbac.ts';
import { userWorkspaceDir } from './store.ts';

export interface PolicyCtx {
  db: DB;
  user: AuthStateUser;
  params: Record<string, string>;
  query: Record<string, unknown>;
}

export type RouteCheck = (c: PolicyCtx) => boolean;

/** The main socket's channel for the system monitor. */
export const SYSTEM_CHANNEL = '@system';

const always: RouteCheck = () => true;
const capability =
  (cap: keyof UserCapabilities): RouteCheck =>
  (c) =>
    !!c.user.capabilities?.[cap];
/** Not a viewer: the account may make things (the handlers still check what it makes them in). */
const notViewer: RouteCheck = (c) => c.user.role !== 'viewer';

const page =
  (level: PermissionLevel, param = 'id'): RouteCheck =>
  (c) =>
    hasLevel(pagePermission(c.db, c.user, String(c.params[param] ?? '')), level);
const session =
  (level: PermissionLevel, param = 'key'): RouteCheck =>
  (c) =>
    hasLevel(sessionPermission(c.db, c.user, String(c.params[param] ?? '')), level);
const project =
  (level: PermissionLevel, param = 'id'): RouteCheck =>
  (c) =>
    hasLevel(projectPermission(c.db, c.user, String(c.params[param] ?? '')), level);

/** Every value of the query fields (a name given once or many times) is a path the account has `level` on. */
const pathQuery =
  (level: PermissionLevel, ...names: string[]): RouteCheck =>
  (c) => {
    for (const n of names) {
      const v = c.query[n];
      const list = (Array.isArray(v) ? v : [v]).filter((x) => x !== undefined);
      if (!list.length) return false;
      for (const p of list) if (typeof p !== 'string' || !hasPathLevel(c.db, c.user, p, level)) return false;
    }
    return true;
  };

const all =
  (...checks: RouteCheck[]): RouteCheck =>
  (c) =>
    checks.every((k) => k(c));

/** Whether `user` has `level` on a path as the files routes read it (relative paths and `~` as the app resolves them). */
export function hasPathLevel(db: DB, user: AuthStateUser, p: string | undefined, level: PermissionLevel): boolean {
  if (isAdmin(user)) return true;
  if (typeof p !== 'string' || !p.trim()) return false;
  let abs: string;
  try {
    abs = resolvePath(p);
  } catch {
    return false;
  }
  return hasLevel(pathPermission(db, user, abs), level);
}

/** For handlers: 403 unless the signed-in account has `level` on the path (admins always do). */
export function requirePathLevel(db: DB, user: AuthStateUser, p: string | undefined, level: PermissionLevel): void {
  if (!hasPathLevel(db, user, p, level)) throw new HttpError(403, 'You do not have permission for this path');
}

// A note per group: what the non-admin web app calls (Shell's ScopedRail, project, library, files and session pages).
export const ROUTE_POLICY: Record<string, RouteCheck> = {
  // Signing in and out, who you are, and the trimmed start-up data.
  'GET /api/health': always,
  'GET /api/auth/state': always,
  'POST /api/auth/login': always,
  'POST /api/auth/logout': always,
  'POST /api/auth/captcha': always,
  'GET /api/bootstrap': always,
  'GET /api/users/me': always,
  'POST /api/users/me/password': always,
  // Static help.
  'GET /api/guide': always,
  'GET /api/guide/images/:name': always,

  // Projects: the list is filtered by grants; folders are confined in the handlers (workspace or a folder the account may edit).
  'GET /api/projects': always,
  'POST /api/projects': capability('canCreateProjects'),
  'GET /api/projects/:id/game': project('view'),
  'POST /api/projects/:id/game': project('edit'),
  'GET /api/projects/:id': project('view'),
  'PATCH /api/projects/:id': project('manage'),
  'DELETE /api/projects/:id': project('manage'),

  // Library pages: each reads or writes one page at the level it needs.
  'GET /api/pages': always,
  'POST /api/pages': notViewer,
  'GET /api/pages/kept': (c) => typeof c.query.key === 'string' && hasLevel(sessionPermission(c.db, c.user, c.query.key), 'view'),
  'GET /api/pages/drafts': (c) => (typeof c.query.page === 'string' ? hasLevel(pagePermission(c.db, c.user, c.query.page), 'view') : typeof c.query.key === 'string' && hasLevel(sessionPermission(c.db, c.user, c.query.key), 'view')),
  'GET /api/pages/:id': page('view'),
  'PATCH /api/pages/:id': page('edit'),
  'DELETE /api/pages/:id': page('manage'),
  'POST /api/pages/:id/versions': page('edit'),
  'GET /api/pages/:id/versions/:v': page('view'),
  'POST /api/pages/:id/versions/:v/restore': page('edit'),
  'PUT /api/pages/:id/versions/:v/name': page('edit'),
  'GET /api/pages/:id/notebook': page('view'),
  'POST /api/pages/:id/notebook': page('edit'),
  'GET /api/pages/:id/comments': page('view'),
  'POST /api/pages/:id/comments': page('comment'),
  'GET /api/pages/:id/thumb': page('view'),
  'GET /api/pages/:id/export': page('view'),
  'GET /api/pages/:id/data': page('view'),
  'POST /api/pages/:id/storage': page('edit'),
  'DELETE /api/pages/:id/data': page('manage'),
  'POST /api/pages/assets': notViewer,
  'GET /api/pages/assets/:sha': always,
  'GET /api/pages/videos/:sha': always,
  'GET /api/pages/picture': always,
  'GET /api/pages/fonts.css': always,
  'GET /api/pages/fonts/*': always,
  'POST /api/pages/sheet-file': notViewer,
  // A file opened as a page: the path is the one the files routes check.
  'GET /api/pages/file': pathQuery('view', 'path'),
  'GET /api/pages/file/comments': pathQuery('view', 'path'),
  'PUT /api/pages/file': notViewer,
  'POST /api/pages/file-edit': notViewer,
  // Typesetting a document (the compile key is a hash of what was typeset).
  'GET /api/pages/tex/setup': always,
  'POST /api/pages/tex/compile': always,
  'GET /api/pages/tex/:key/pdf': always,
  'GET /api/pages/tex/:key/sync': always,
  'GET /api/pages/tex/:key/place': always,
  'GET /api/pages/tex/:key/words': always,
  'GET /api/pages/tex/:key/:page': always,

  // Files: every route here checks its path (the table for queries, the handler for bodies).
  'GET /api/fs/list': pathQuery('view', 'path'),
  'GET /api/fs/read': pathQuery('view', 'path'),
  'GET /api/fs/stat': pathQuery('view', 'path'),
  'GET /api/fs/raw': pathQuery('view', 'path'),
  'GET /api/fs/thumb': pathQuery('view', 'path'),
  'GET /api/table/info': pathQuery('view', 'path'),
  'GET /api/table/rows': pathQuery('view', 'path'),
  'GET /api/table/stats': pathQuery('view', 'path'),
  'GET /api/fs/zip': pathQuery('view', 'path'),
  'GET /api/fs/find': pathQuery('view', 'root'),
  'GET /api/fs/search': pathQuery('view', 'root'),
  'GET /api/fs/made': pathQuery('view', 'dir'),
  'PUT /api/fs/write': always,
  'POST /api/fs/mkdir': always,
  'POST /api/fs/rename': always,
  'POST /api/fs/delete': always,
  'POST /api/fs/copy': always,
  'POST /api/fs/exists': always,
  'POST /api/fs/view-link': always,
  'PUT /api/fs/upload': pathQuery('edit', 'path'),
  'DELETE /api/fs/upload': pathQuery('edit', 'path'),
  'GET /api/pdf/info': pathQuery('view', 'path'),
  'GET /api/pdf/page': pathQuery('view', 'path'),
  'GET /api/pdf-notes': pathQuery('view', 'path'),
  'GET /api/pdf-notes/text': pathQuery('view', 'path'),
  'GET /api/pdf-notes/page': pathQuery('view', 'path'),
  'GET /api/pdf-notes/area': pathQuery('view', 'path'),

  // Sessions: the list is filtered; each session route has the level it needs (a session the owner or an admin made is capped at view in sessionPermission).
  'GET /api/sessions': always,
  'POST /api/sessions': capability('canUseAgents'),
  'POST /api/uploads': capability('canUseAgents'),
  'GET /api/catalog/:agent': all(capability('canUseAgents'), (c) => c.params.agent === 'acp'),
  'GET /api/sessions/start/:id': capability('canUseAgents'),
  'GET /api/sessions/:key': session('view'),
  'GET /api/sessions/:key/subagents': session('view'),
  'GET /api/sessions/:key/last-reply': session('view'),
  'GET /api/sessions/:key/timeline': session('view'),
  'GET /api/sessions/:key/replay': session('view'),
  'GET /api/sessions/:key/find': session('view'),
  'GET /api/sessions/:key/image': session('view'),
  'GET /api/sessions/:key/items/:id': session('view'),
  'GET /api/sessions/:key/changes': session('view'),
  'GET /api/sessions/:key/breakdown': session('view'),
  'GET /api/sessions/:key/commands': session('view'),
  'GET /api/sessions/:key/notes': session('view'),
  'GET /api/sessions/:key/peer-messages': session('view'),
  'GET /api/sessions/:key/plan': session('view'),
  'GET /api/sessions/:key/plan/versions': session('view'),
  'GET /api/sessions/:key/plan/versions/:version': session('view'),
  'POST /api/sessions/:key/plan/steps': session('edit'),
  'POST /api/sessions/:key/plan/steps/:id': session('edit'),
  'DELETE /api/sessions/:key/plan/steps/:id': session('edit'),
  'POST /api/sessions/:key/plan/steps/:id/move': session('edit'),
  'POST /api/sessions/:key/plan/notes': session('edit'),
  'POST /api/sessions/:key/plan/restore': session('edit'),
  'DELETE /api/sessions/:key/plan': session('edit'),
  'GET /api/sessions/:key/export': session('view'),
  'GET /api/sessions/:key/queue/:id/attachment': session('view'),
  'POST /api/sessions/:key/seen': session('view'),
  'POST /api/sessions/:key/message': session('edit'),
  'POST /api/sessions/:key/queue': session('edit'),
  'POST /api/sessions/:key/queue/resume': session('edit'),
  'POST /api/sessions/:key/queue/order': session('edit'),
  'POST /api/sessions/:key/queue/:id/send': session('edit'),
  'POST /api/sessions/:key/queue/:id/edit': session('edit'),
  'POST /api/sessions/:key/queue/:id/delete': session('edit'),
  'POST /api/sessions/:key/start': session('edit'),
  'POST /api/sessions/:key/stop': session('edit'),
  'POST /api/sessions/:key/interrupt': session('edit'),
  'POST /api/sessions/:key/alert/dismiss': session('edit'),
  'POST /api/sessions/:key/approvals/:id': session('edit'),
  'POST /api/sessions/:key/resume-at': session('edit'),
  'DELETE /api/sessions/:key/resume-at': session('edit'),
  'POST /api/sessions/:key/rename': session('manage'),
  'POST /api/sessions/:key/flags': session('manage'),
  'POST /api/sessions/:key/config': session('manage'),
  'POST /api/sessions/:key/rewind': session('manage'),
  'POST /api/sessions/:key/takeover': session('manage'),
  'DELETE /api/sessions/:key': session('manage'),

  // Sockets: the handlers filter by what each account may see (/ws), and authorize each room (/ws/collab).
  'GET /ws': always,
  'GET /ws/collab': always,
};

/**
 * Whether a non-admin account may call the route that matched (`pattern`: Fastify's route url, undefined when none matched).
 * Admins and the owner always may.
 */
export function evaluateRoutePolicy(db: DB, user: AuthStateUser, method: string, pattern: string | undefined, params: unknown, query: unknown): 'allow' | 'deny' {
  if (isAdmin(user)) return 'allow';
  if (!pattern) return 'deny';
  // A HEAD request is its GET route's.
  const m = method.toUpperCase() === 'HEAD' ? 'GET' : method.toUpperCase();
  const check = ROUTE_POLICY[`${m} ${pattern}`];
  if (!check) return 'deny';
  try {
    return check({ db, user, params: (params ?? {}) as Record<string, string>, query: (query ?? {}) as Record<string, unknown> }) ? 'allow' : 'deny';
  } catch {
    return 'deny';
  }
}

// ---- the main socket ------------------------------------------------------------------------------------------

/** The keys the main socket follows that belong to the host: kernels, dev-server previews, the owner's browsing and profiles, the system monitor. */
const HOST_KEY = /^(kernel|preview|browser-profile):/;

/**
 * Whether `user` may follow `key` on the main socket: an admin anything; a non-admin its sessions (any level) and the
 * pages it may read, never a kernel, a preview, a browser or the system.
 */
export function mayFollowSocketKey(db: DB, user: AuthStateUser, key: string): boolean {
  if (isAdmin(user)) return true;
  if (HOST_KEY.test(key) || key === BROWSING_KEY || key === SYSTEM_CHANNEL) return false;
  if (key.startsWith('page:')) return hasLevel(pagePermission(db, user, key.slice('page:'.length)), 'view');
  return sessionPermission(db, user, key) !== null;
}

// ---- project folders ------------------------------------------------------------------------------------------

const homeOf = (p: string) => p.replace(/^~(?=[\\/]|$)/, os.homedir());

/** A folder name made from a project's name, as the project folders the app makes by itself. */
const slugOf = (name: string) => name.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'project';

/** A new folder for a project inside the account's own workspace. */
export function workspaceProjectFolder(userId: string, name: string): string {
  const root = path.join(userWorkspaceDir(userId), 'Projects');
  for (let i = 1; ; i++) {
    const p = path.join(root, i === 1 ? slugOf(name) : `${slugOf(name)}-${i}`);
    if (!fs.existsSync(p)) {
      fs.mkdirSync(p, { recursive: true, mode: 0o700 });
      return p;
    }
  }
}

/**
 * A non-admin's project folders (`folder` when it is given, and `folders`, and the projects a group brings together) must be
 * in its workspace or in a folder it may edit: a project is a grant on its folders, so any other folder would open it to
 * everything under it. Returns the body with those folders as their real paths (a symlink is not followed later, when it
 * may point elsewhere); throws 403 otherwise. Admins' bodies come back as they are.
 */
export function confineProjectBody(db: DB, user: AuthStateUser, body: Record<string, unknown>): Record<string, unknown> {
  if (isAdmin(user)) return body;
  // A group may bring together only projects the account can see.
  if (Array.isArray(body.members)) for (const m of body.members) if (!hasLevel(projectPermission(db, user, String(m)), 'view')) throw new HttpError(403, 'Permission denied');
  const real = (f: unknown): string => {
    const raw = String(f ?? '').trim();
    if (!raw) return '';
    const abs = path.resolve(homeOf(raw));
    if (!hasLevel(pathPermission(db, user, abs), 'edit')) throw new HttpError(403, 'A project folder must be inside your workspace or a folder you can edit');
    try {
      return fs.realpathSync(abs);
    } catch {
      return abs;
    }
  };
  const out = { ...body };
  if (body.folder !== undefined && body.folder !== null) out.folder = real(body.folder);
  if (body.folders !== undefined) {
    if (!Array.isArray(body.folders)) throw new HttpError(400, 'folders: a list of folders');
    out.folders = body.folders.map(real).filter(Boolean);
  }
  return out;
}

/** Whether a folder already belongs to a project the account does not manage (compared by real path). */
export function folderTaken(db: DB, user: AuthStateUser, folder: string, all: { id: string; folder: string }[]): boolean {
  const real = (p: string) => {
    try {
      return fs.realpathSync(p);
    } catch {
      return path.resolve(p);
    }
  };
  const want = real(folder);
  return all.some((x) => real(x.folder) === want && !hasLevel(projectPermission(db, user, x.id), 'manage'));
}
