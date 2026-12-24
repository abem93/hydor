// Your saved sign-ins (Passwords on the Browser page): the site, the username and the password, sealed with the vault's key
// (server/connections/vault.ts) in their own table, browser_logins, beside the vault's. They are not keys of the vault: a
// person may keep hundreds, and the vault's names show to agents. Each column is sealed bound to its row and its column,
// so a value moved to another row or column does not open.
//
// No route returns a password. The list, notes, the switches, import counts and the breach check are routes under
// /api/browser/browsing/passwords (refused to agents with the rest of your own browsing, server/guide/api.ts). Values go
// only over the desktop app's private channel (answerDesktop): the bar's Save, filling, Show and Copy in the panel, a CSV
// file the app picked. Agents may use a sign-in only when its switch is on: two keys of the vault then,
// LOGIN_<SITE>_USERNAME and LOGIN_<SITE>_PASSWORD, for its host only; off deletes them, a new password changes them.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { FastifyRequest } from 'fastify';
import { LOGIN_LIMITS, siteOf, type ImportCounts, type LoginView, type PasswordsList } from '../../shared/passwords.ts';
import { HttpError } from '../auth.ts';
import { dismissRecoveryOffer, retryVaultKey, vaultKeyState } from '../connections/vault-key.ts';
import { addSealed, deleteSecret, saveSecret, seal, secretView, unseal, VaultLocked } from '../connections/vault.ts';
import type { DB } from '../db.ts';
import { answerDesktop } from '../desktop.ts';
import type { Deps } from '../features/types.ts';
import { browsingPrefs } from './browsing.ts';
import { readLoginsCsv } from './logins-import.ts';
import { breachCounts } from './pwned.ts';
import {fillable} from './password-url.ts';
export {fillable};
import {PendingPasswords} from './password-pending.ts';
import {onPasswordEvent} from './password-events.ts';

const aad = (col: 'username' | 'password' | 'note') => (id: string) => `login:${id}:${col}`;
// Known to the vault from the start, so a new key seals these again with the rest.
addSealed({ table: 'browser_logins', id: 'id', col: 'username', aad: aad('username') });
addSealed({ table: 'browser_logins', id: 'id', col: 'password', aad: aad('password') });
addSealed({ table: 'browser_logins', id: 'id', col: 'note', aad: aad('note') });

export function loginTables(db: DB) {
  db.exec(`create table if not exists browser_logins (
    id text primary key, host text not null, origin text not null, username text not null, password text not null, note text,
    agent integer not null default 0, agent_name text, breached integer, checked_at integer,
    created_at integer not null, updated_at integer not null, used_at integer
  );
  create index if not exists browser_logins_host on browser_logins (host);
  create table if not exists browser_login_never (host text primary key, at integer not null);`);
}

interface Row {
  id: string;
  host: string;
  origin: string;
  username: string;
  password: string;
  note: string | null;
  agent: number;
  agent_name: string | null;
  breached: number | null;
  checked_at: number | null;
  created_at: number;
  updated_at: number;
  used_at: number | null;
}


/** Where a sign-in belongs: https://host[:port], or http on this computer, and its site (host and port); null for anything else (a file, an app's address). */
export function originOf(raw: string): { origin: string; host: string } | null {
  let s = String(raw ?? '').trim();
  if (!s) return null;
  // An address without its scheme (example.com/login, example.com:8443), as some exports write them.
  if (!/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(s)) s = `https://${s}`;
  let u: URL;
  try {
    u = new URL(s);
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  // The site with its port (siteOf): two apps on this computer on different ports never share a sign-in.
  const host = siteOf(u.href);
  if (!host) return null;
  return { origin: `${u.protocol}//${u.host.toLowerCase()}`, host };
}


const open = (r: Row, col: 'username' | 'password' | 'note') => (r[col] == null ? '' : unseal(r[col] as string, aad(col)(r.id)));

function view(db: DB, r: Row, locked = false): LoginView {
  let username: string | null = null;
  let note = '';
  if (!locked) {
    username = open(r, 'username');
    note = open(r, 'note');
  }
  const base = r.agent_name ?? null;
  return {
    id: r.id,
    host: r.host,
    origin: r.origin,
    username,
    note,
    agent: !!r.agent,
    ...(r.agent && base ? { agentNames: { ...(secretView(db, `${base}_USERNAME`) ? { username: `${base}_USERNAME` } : {}), password: `${base}_PASSWORD` } } : {}),
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    ...(r.used_at ? { usedAt: r.used_at } : {}),
    ...(r.breached != null ? { breached: r.breached } : {}),
    ...(r.checked_at ? { checkedAt: r.checked_at } : {}),
  };
}

const rowOf = (db: DB, id: string) => db.prepare('select * from browser_logins where id = ?').get(id) as Row | undefined;
const rowsFor = (db: DB, host: string) => db.prepare('select * from browser_logins where host = ? order by used_at desc, updated_at desc').all(host) as Row[];

/** Your sign-ins, the latest used first; for one site with `host`. Usernames are null while the vault is locked. */
export function listLogins(db: DB, host?: string): LoginView[] {
  const rows = (host ? rowsFor(db, host.toLowerCase()) : (db.prepare('select * from browser_logins order by host, updated_at desc').all() as Row[])) as Row[];
  let locked = false;
  return rows.map((r) => {
    if (locked) return view(db, r, true);
    try {
      return view(db, r);
    } catch (e) {
      if (!(e instanceof VaultLocked)) throw e;
      locked = true;
      return view(db, r, true);
    }
  });
}

/** Check a saved site's origin before opening its encrypted values for a fill. */
export function loginOrigin(db: DB, id: string): string {
  const row = rowOf(db, id);
  if (!row) throw new HttpError(404, 'That sign-in is not saved');
  return row.origin;
}

/** One sign-in with its password, for the server's own use: filling, Show and Copy over the app's channel, the breach check. */
export function readLogin(db: DB, id: string): { view: LoginView; username: string; password: string } {
  const r = rowOf(db, id);
  if (!r) throw new HttpError(404, 'That sign-in is not saved');
  return { view: view(db, r), username: open(r, 'username'), password: open(r, 'password') };
}

/** The saved sign-in for this site and username, if there is one. */
function findLogin(db: DB, host: string, username: string): Row | undefined {
  return rowsFor(db, host).find((r) => open(r, 'username') === username);
}

const clean = (v: unknown, max: number, what: string) => {
  const s = String(v ?? '');
  if (s.length > max) throw new HttpError(400, `The ${what} is too long (${max} characters at most)`);
  return s;
};

export interface LoginInput {
  id?: string;
  /** The page's address or origin (https://shop.example/login). */
  url?: string;
  username?: string;
  password?: string;
  note?: string;
}

/**
 * Saves a sign-in: a new one, or the one of this id, or (with no id) the one already saved for the same site and username,
 * whose password it replaces. A new password resets its breach check and changes the agents' keys when they may use it.
 */
export function saveLogin(db: DB, i: LoginInput): LoginView {
  const old = i.id ? rowOf(db, i.id) : undefined;
  if (i.id && !old) throw new HttpError(404, 'That sign-in is not saved');
  const where = i.url !== undefined ? originOf(i.url) : old ? { origin: old.origin, host: old.host } : null;
  if (!where) throw new HttpError(400, 'Give the site’s address (https://…)');
  const username = i.username !== undefined ? clean(i.username, LOGIN_LIMITS.username, 'username').trim() : old ? open(old, 'username') : '';
  const password = i.password !== undefined ? clean(i.password, LOGIN_LIMITS.password, 'password') : undefined;
  const note = i.note !== undefined ? clean(i.note, LOGIN_LIMITS.note, 'note').trim() : undefined;
  const same = old ?? findLogin(db, where.host, username);
  if (!same && !password) throw new HttpError(400, 'Enter the password');
  if (password !== undefined && !password) throw new HttpError(400, 'The password is empty');
  // Another saved sign-in for this site with this username: one of them is enough.
  if (old && (where.host !== old.host || username !== open(old, 'username'))) {
    const twin = findLogin(db, where.host, username);
    if (twin && twin.id !== old.id) throw new HttpError(409, `${username || 'That sign-in'} is saved for ${where.host} already`);
  }
  const now = Date.now();
  const id = same?.id ?? `lg_${crypto.randomBytes(9).toString('base64url')}`;
  const newPassword = password !== undefined && (!same || open(same, 'password') !== password);
  db.prepare(
    `insert into browser_logins (id, host, origin, username, password, note, agent, created_at, updated_at) values (?, ?, ?, ?, ?, ?, 0, ?, ?)
     on conflict(id) do update set host = excluded.host, origin = excluded.origin, username = excluded.username, password = excluded.password,
       note = excluded.note, updated_at = excluded.updated_at`,
  ).run(
    id,
    where.host,
    where.origin,
    seal(username, aad('username')(id)),
    password !== undefined ? seal(password, aad('password')(id)) : same!.password,
    note !== undefined ? (note ? seal(note, aad('note')(id)) : null) : (same?.note ?? null),
    same?.created_at ?? now,
    newPassword || !same || i.username !== undefined || note !== undefined ? now : same.updated_at,
  );
  if (newPassword) db.prepare('update browser_logins set breached = null, checked_at = null where id = ?').run(id);
  const r = rowOf(db, id)!;
  if (r.agent) syncAgentKeys(db, r);
  return view(db, r);
}

export function deleteLogin(db: DB, id: string) {
  const r = rowOf(db, id);
  if (!r) return;
  dropAgentKeys(db, r);
  db.prepare('delete from browser_logins where id = ?').run(id);
}

export const touchLogin = (db: DB, id: string) => db.prepare('update browser_logins set used_at = ? where id = ?').run(Date.now(), id);

// ---- agents may use it: two keys of the vault, for the site only ----------------------------------------------------

/** The keys' common name: LOGIN_<SITE> (LOGIN_SHOP_EXAMPLE), with a number when another sign-in of the site has it. */
export function agentBase(db: DB, host: string, id: string): string {
  const site = host
    .replace(/^www\./, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
  const base = `LOGIN_${site || 'SITE'}`;
  const taken = new Set((db.prepare('select agent_name from browser_logins where agent_name is not null and id != ?').all(id) as { agent_name: string }[]).map((r) => r.agent_name));
  for (let n = 1; ; n++) {
    const name = n === 1 ? base : `${base}_${n}`;
    // Not one a person saved themselves (only keys this made carry its note).
    const own = (k: string) => {
      const v = secretView(db, k);
      return !v || v.note === FROM_BROWSER;
    };
    if (!taken.has(name) && own(`${name}_USERNAME`) && own(`${name}_PASSWORD`)) return name;
  }
}
const FROM_BROWSER = 'From your browser';

function syncAgentKeys(db: DB, r: Row) {
  const base = r.agent_name ?? agentBase(db, r.host, r.id);
  if (!r.agent_name) db.prepare('update browser_logins set agent_name = ? where id = ?').run(base, r.id);
  const username = open(r, 'username');
  if (username) saveSecret(db, { name: `${base}_USERNAME`, value: username, domains: [r.host], note: FROM_BROWSER });
  else deleteSecret(db, `${base}_USERNAME`);
  saveSecret(db, { name: `${base}_PASSWORD`, value: open(r, 'password'), domains: [r.host], note: FROM_BROWSER });
}

function dropAgentKeys(db: DB, r: Row) {
  if (!r.agent_name) return;
  for (const part of ['USERNAME', 'PASSWORD']) {
    const name = `${r.agent_name}_${part}`;
    if (secretView(db, name)?.note === FROM_BROWSER) deleteSecret(db, name);
  }
}

/** Agents may use it (on: the two keys made; off: deleted), its username or its note changed. */
export function updateLogin(db: DB, id: string, p: { agent?: unknown; username?: unknown; note?: unknown }): LoginView {
  const r = rowOf(db, id);
  if (!r) throw new HttpError(404, 'That sign-in is not saved');
  if (p.username !== undefined || p.note !== undefined) saveLogin(db, { id, ...(p.username !== undefined ? { username: String(p.username) } : {}), ...(p.note !== undefined ? { note: String(p.note) } : {}) });
  if (p.agent !== undefined) {
    if (typeof p.agent !== 'boolean') throw new HttpError(400, 'agent should be true or false');
    const now = rowOf(db, id)!;
    if (p.agent) {
      db.prepare('update browser_logins set agent = 1 where id = ?').run(id);
      syncAgentKeys(db, rowOf(db, id)!);
    } else {
      dropAgentKeys(db, now);
      db.prepare('update browser_logins set agent = 0, agent_name = null where id = ?').run(id);
    }
  }
  return view(db, rowOf(db, id)!);
}

// ---- never for this site ----------------------------------------------------------------------------------------------

export const neverList = (db: DB) => db.prepare('select host, at from browser_login_never order by host').all() as { host: string; at: number }[];
export function addNever(db: DB, host: string) {
  const h = String(host ?? '').toLowerCase().trim();
  if (!h || h.length > 253) throw new HttpError(400, 'Which site?');
  db.prepare('insert into browser_login_never (host, at) values (?, ?) on conflict(host) do nothing').run(h, Date.now());
}
export const removeNever = (db: DB, host: string) => db.prepare('delete from browser_login_never where host = ?').run(String(host ?? '').toLowerCase());

/**
 * What the bar should ask once a sign-in went through: `save` (new), `update` (the saved password differs), or nothing
 * (`same`, `never` for this site, `off`: Offer to save passwords is off).
 */
export function checkSignin(db: DB, i: { url: string; username: string; password: string }): { kind: 'save' | 'update' | 'same' | 'never' | 'off'; id?: string; host?: string } {
  const where = originOf(i.url);
  if (!where || !fillable(where.origin) || !i.password) return { kind: 'off' };
  if (!browsingPrefs(db).passwordsSave) return { kind: 'off', host: where.host };
  if (db.prepare('select 1 from browser_login_never where host = ?').get(where.host)) return { kind: 'never', host: where.host };
  const r = findLogin(db, where.host, String(i.username ?? '').trim());
  if (!r) return { kind: 'save', host: where.host };
  return { kind: open(r, 'password') === i.password ? 'same' : 'update', id: r.id, host: where.host };
}

// ---- import -------------------------------------------------------------------------------------------------------------

const IMPORT_BYTES = 20 * 1024 * 1024;
const IMPORT_TOTAL = 40 * 1024 * 1024;
const IMPORT_TTL = 15 * 60_000;
type PickedImport = { text: string; at: number; bytes: number; applied: boolean; timer: ReturnType<typeof setTimeout> };
/** Private snapshots: HTTP only accepts their tokens and returns counts, never paths or password text. */
const picked = new Map<string, PickedImport>();
function forgetImport(token: string) {
  const p = picked.get(token);
  if (p) clearTimeout(p.timer);
  picked.delete(token);
}
function pickedImport(token: string): PickedImport | undefined {
  const p = picked.get(token);
  if (p && Date.now() - p.at > IMPORT_TTL) { forgetImport(token); return; }
  return p;
}
function registerImport(text: unknown, name: unknown): { token: string; name: string } {
  if (typeof text !== 'string' || Buffer.byteLength(text) > IMPORT_BYTES) throw new HttpError(400, 'That is not a passwords file (20 MB at most)');
  if (typeof name !== 'string' || !name || name.length > 255 || name === '.' || name === '..' || /[\\/\x00-\x1f\x7f]/.test(name)) throw new HttpError(400, 'Choose a passwords file with a regular file name');
  for (const token of picked.keys()) pickedImport(token);
  const bytes = Buffer.byteLength(text);
  if (picked.size >= 8 || [...picked.values()].reduce((n, p) => n + p.bytes, 0) + bytes > IMPORT_TOTAL) throw new HttpError(409, 'Too many password imports are waiting: finish one or choose the file again later');
  const token = crypto.randomBytes(12).toString('base64url');
  const timer = setTimeout(() => forgetImport(token), IMPORT_TTL); timer.unref();
  picked.set(token, { text, at: Date.now(), bytes, applied: false, timer });
  return { token, name };
}
function selectedCsv(file: string): string {
  if (!path.isAbsolute(file)) throw new HttpError(400, 'Not a file on this computer');
  let descriptor: number | undefined;
  try {
    descriptor = fs.openSync(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0));
    const before = fs.fstatSync(descriptor);
    if (!before.isFile() || before.size > IMPORT_BYTES) throw new Error('Not a regular file');
    const chunks: Buffer[] = []; let bytes = 0;
    for (;;) {
      const buffer = Buffer.alloc(Math.min(65536, IMPORT_BYTES + 1 - bytes));
      const n = fs.readSync(descriptor, buffer, 0, buffer.length, null);
      if (!n) break;
      bytes += n;
      if (bytes > IMPORT_BYTES) throw new Error('File is too large');
      chunks.push(buffer.subarray(0, n));
    }
    const after = fs.fstatSync(descriptor);
    if (before.size !== bytes || before.size !== after.size || before.mtimeMs !== after.mtimeMs || before.ino !== after.ino || before.dev !== after.dev) throw new Error('File changed');
    return Buffer.concat(chunks).toString('utf8');
  } catch { throw new HttpError(400, 'Choose a regular passwords file that is not changing (20 MB at most)'); }
  finally { if (descriptor !== undefined) fs.closeSync(descriptor); }
}

export function importLogins(db: DB, text: string, dry: boolean): ImportCounts {
  const got = readLoginsCsv(text);
  let added = 0;
  let same = 0;
  let skipped = got.skipped;
  const seen = new Set<string>();
  for (const row of got.rows) {
    const where = originOf(row.url);
    if (!where) {
      skipped++;
      continue;
    }
    const k = `${where.host}\n${row.username}`;
    if (seen.has(k) || findLogin(db, where.host, row.username)) {
      same++;
      continue;
    }
    seen.add(k);
    if (!dry) saveLogin(db, { url: where.origin, username: row.username, password: row.password, ...(row.note ? { note: row.note.slice(0, LOGIN_LIMITS.note) } : {}) });
    added++;
  }
  return { format: got.format, added, same, skipped, otp: got.otp, total: got.rows.length + got.skipped, dry };
}

// ---- the routes and the app's channel -----------------------------------------------------------------------------------

const P = (req: FastifyRequest) => req.params as Record<string, string>;
const B = (req: FastifyRequest) => (req.body ?? {}) as Record<string, unknown>;

export function passwordRoutes(d: Deps, o: { breachBase?: string } = {}) {
  const { app, db } = d;
  loginTables(db);
  const changed = () => d.broadcast({ t: 'feature', id: 'passwords', data: { type: 'changed' } });
  const pending=new PendingPasswords({enabled:()=>browsingPrefs(db).passwordsSave,check:fields=>checkSignin(db,fields),save:fields=>{const login=saveLogin(db,fields);changed();return login;},never:host=>{addNever(db,host);changed();}});
  const stopPending=onPasswordEvent((tab,event)=>pending.receive(tab,event));
  const expirePending=setInterval(()=>pending.prune(),15000);expirePending.unref();
  app.addHook('onClose',async()=>{clearInterval(expirePending);stopPending();pending.close();});
  answerDesktop('pw-pending-state',()=>pending.state());
  answerDesktop('pw-pending-show',m=>pending.show(m.id));
  answerDesktop('pw-pending-save',m=>pending.save(m.id,m.username,m.password));
  answerDesktop('pw-pending-never',m=>pending.never(m.id));
  answerDesktop('pw-pending-dismiss',m=>pending.dismiss(m.id));


  const list = (host?: string): PasswordsList => ({ logins: listLogins(db, host), never: neverList(db), vault: vaultKeyState() });

  app.get('/api/browser/browsing/passwords', async (req) => list(String((req.query as Record<string, unknown>).host ?? '') || undefined));
  app.patch('/api/browser/browsing/passwords/:id', async (req) => {
    const v = updateLogin(db, P(req).id, B(req));
    changed();
    return { login: v };
  });
  app.delete('/api/browser/browsing/passwords/:id', async (req) => {
    deleteLogin(db, P(req).id);
    changed();
    return { ok: true };
  });
  app.post('/api/browser/browsing/passwords/never', async (req) => {
    addNever(db, String(B(req).host ?? ''));
    changed();
    return { never: neverList(db) };
  });
  app.delete('/api/browser/browsing/passwords/never/:host', async (req) => {
    removeNever(db, decodeURIComponent(P(req).host));
    changed();
    return { never: neverList(db) };
  });
  /** The breach check, on a press: five characters of each password's SHA-1 go out, the counts come back. */
  app.post('/api/browser/browsing/passwords/breaches', async (req) => {
    const ids = Array.isArray(B(req).ids) ? (B(req).ids as unknown[]).map(String) : listLogins(db).map((l) => l.id);
    const items = ids.map((id) => ({ id, password: readLogin(db, id).password }));
    const counts = await breachCounts(items, { base: o.breachBase }).catch((e: Error) => {
      throw new HttpError(502, e.name === 'TimeoutError' ? 'The breach check did not answer in time' : e.message);
    });
    const at = Date.now();
    for (const c of counts) db.prepare('update browser_logins set breached = ?, checked_at = ? where id = ?').run(c.count, at, c.id);
    changed();
    return { results: counts, checkedAt: at };
  });
  /** A CSV file the desktop app picked (by its token): what it holds (`dry`), or imported. */
  app.post('/api/browser/browsing/passwords/import', async (req) => {
    const token = String(B(req).token ?? '');
    const p = pickedImport(token);
    if (!p) throw new HttpError(404, 'Choose the file again (Import…)');
    const dry = B(req).dry === true;
    const counts = importLogins(db, p.text, dry);
    if (!dry) { p.applied = true; changed(); }
    return counts;
  });

  // The vault's key, as the footer and the settings show it; Try again; the offer of a recovery key put away.
  app.get('/api/browser/browsing/passwords/vault', async () => vaultKeyState());
  app.post('/api/browser/browsing/passwords/vault/retry', async () => {
    const s = await retryVaultKey();
    changed();
    return s;
  });
  app.post('/api/browser/browsing/passwords/vault/offer', async (req) => {
    if (B(req).action !== 'dismiss') throw new HttpError(400, 'action should be "dismiss"');
    dismissRecoveryOffer();
    return vaultKeyState();
  });

  // What only the desktop app asks, over its own channel (a password's value goes nowhere else).
  answerDesktop('pw-passkeys', async () => ({ ...(await import('./password-actions.ts')).personalPasskeys() }));
  answerDesktop('pw-form-tab', async (m) => ({ ...(await import('./password-actions.ts')).personalTabFields(m.target) }));
  answerDesktop('pw-form-suggest',async m=>(await import('./password-actions.ts')).suggestPersonalPassword(m.target));
  answerDesktop('pw-form-fill', async (m) => (await import('./password-actions.ts')).fillPersonalLogin(db, m.target, m.id));
  answerDesktop('pw-check', (m) => checkSignin(db, { url: String(m.url ?? ''), username: String(m.username ?? ''), password: String(m.password ?? '') }));
  answerDesktop('pw-save', (m) => {
    const v = saveLogin(db, {
      ...(m.id ? { id: String(m.id) } : {}),
      ...(m.url !== undefined ? { url: String(m.url) } : {}),
      ...(m.username !== undefined ? { username: String(m.username) } : {}),
      ...(m.password !== undefined ? { password: String(m.password) } : {}),
      ...(m.note !== undefined ? { note: String(m.note) } : {}),
    });
    changed();
    return { login: v };
  });
  answerDesktop('pw-never', (m) => {
    addNever(db, String(m.host ?? ''));
    changed();
    return {};
  });
  answerDesktop('pw-get', (m) => {
    const l = readLogin(db, String(m.id ?? ''));
    if (m.use === true) touchLogin(db, l.view.id);
    return { id: l.view.id, origin: l.view.origin, host: l.view.host, username: l.username, password: l.password };
  });
  app.addHook('onClose', async () => { for (const token of picked.keys()) forgetImport(token); });
  answerDesktop('pw-import-text', (m) => registerImport(m.text, m.name));
  answerDesktop('pw-import-state', (m) => { const p = pickedImport(String(m.token ?? '')); return { available: !!p, applied: p?.applied === true }; });
  answerDesktop('pw-import-forget', (m) => { forgetImport(String(m.token ?? '')); return { ok: true }; });
  answerDesktop('pw-import-file', (m) => {
    const file = String(m.path ?? '');
    return registerImport(selectedCsv(file), path.basename(file));
  });
}
