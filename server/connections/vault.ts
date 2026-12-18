// The vault: keys the person saved (Apps → Connected apps → Keys, or a card an agent asked with), the apps' sign-ins and
// the Browser's saved passwords, encrypted at rest with AES-256-GCM. Each sealed value names the key that sealed it, so
// the key can be replaced and everything sealed again. Values only leave for the server's own use (a request, an app's
// sign-in); pages get masked hints, agents get names. Whatever the app's tools return has known values masked.
//
// Where the key is (vault-key.ts decides, at start):
//   - in a file, vault.key, beside the database (mode 0600): a server started without the desktop app, and the desktop app
//     where the computer has no key store it can use (basic_text on Linux), where it is turned off, or where a server
//     without the app used the data folder lately;
//   - in the system's key store (the macOS Keychain, Windows' DPAPI, a Secret Service keyring on Linux): vault.key.sealed
//     holds the keys sealed by the desktop app (Electron's safeStorage), which unseals them for the server over its private
//     channel at each start. The key then lives only in the server's memory: `useRing`;
//   - nowhere yet: the vault is locked (VaultLocked, 423) until the app gives the key back. It never makes a key then,
//     never overwrites one and never loses a value: it says why and what to do, in one line.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { cleanDomains, SECRET_NAME, type SecretField, type SecretRequestView, type SecretView } from '../../shared/connections.ts';
import { storeName, type VaultStore } from '../../shared/passwords.ts';
import { HttpError } from '../auth.ts';
import { config } from '../config.ts';
import type { DB } from '../db.ts';

// ---- sealing ------------------------------------------------------------------------------------

interface Key {
  id: string;
  key: Buffer;
}
let ring: Key[] | null = null;

export type { VaultStore };

/** How the key store is named in what people read (the page names it the same way). */
export { storeName };

/**
 * Why the vault cannot open: the desktop app has not answered yet (`opening`), the server runs without the app whose key
 * store holds the key (`no-app`), or the store would not give it back (`refused`: a reset keychain, a moved profile).
 */
export interface VaultLock {
  cause: 'opening' | 'no-app' | 'refused';
  store?: VaultStore;
  detail?: string;
}
let lock: VaultLock | null = null;

/** What a locked vault says, in one line: the cause and the fix. */
export function lockedLine(l: VaultLock): string {
  const s = storeName(l.store);
  if (l.cause === 'opening') return `The vault is still opening: ${s} has not given Hydor its key yet (answer its prompt if one shows).`;
  if (l.cause === 'no-app')
    return `The vault is locked: its key is kept by the Hydor desktop app in ${s}, and this server runs without the app. Open the Hydor app, turn off Keep the vault’s key in ${s} there, or run hydor vault recover with your recovery key.`;
  return `The vault is locked: ${s} did not give Hydor its key${l.detail ? ` (${l.detail})` : ''}. Unlock it and press Try again in Settings → Browser → Passwords, or use your recovery key there (or hydor vault recover).`;
}

/** The vault cannot open now (423): its message says why and what to do. */
export class VaultLocked extends HttpError {
  constructor(public lock: VaultLock) {
    super(423, lockedLine(lock), { vault: 'locked', cause: lock.cause });
  }
}

/** An error's words, with a locked vault's own line as it is. */
export const vaultError = (e: unknown): string => (e instanceof VaultLocked ? e.message : (e as Error)?.message ?? String(e));

export const keyFile = () => path.join(config.dataDir, 'vault.key');
/** The keys sealed by the system's key store (vault-key.ts). */
export const sealedFile = () => path.join(config.dataDir, process.env.HYDOR_VAULT_PROVIDER === 'tauri' ? 'vault.key.tauri.sealed' : 'vault.key.sealed');
/** A standalone server must explicitly select the provider before opening a native-only vault. */
export const nativeProviderMissing = () => process.env.HYDOR_VAULT_PROVIDER !== 'tauri'
  && fs.existsSync(path.join(config.dataDir, 'vault.key.tauri.sealed')) && !fs.existsSync(path.join(config.dataDir, 'vault.key.sealed'));
export const nativeProviderLock = (): VaultLock => ({ cause: 'refused', store: 'keychain', detail: 'This vault uses the Tauri Keychain provider. Start it through its verified native backend host; an unverified independent process cannot unlock it.' });
/** Tauri must import its own seal before opening data protected by Electron. */
export const tauriNeedsRecovery = () => process.env.HYDOR_VAULT_PROVIDER === 'tauri'
  && fs.existsSync(path.join(config.dataDir, 'vault.key.sealed')) && !fs.existsSync(sealedFile());
export const tauriRecoveryLock = (): VaultLock => ({ cause: 'refused', store: 'keychain', detail: 'Import your saved recovery key in the Tauri app before switching servers' });
export const keyId = (k: Buffer) => crypto.createHash('sha256').update(k).digest('hex').slice(0, 8);

/** The key files there are (vault.key, then one an unfinished rotation brings in or retires), read and never made. */
export function readPlainKeys(): Buffer[] {
  const file = keyFile();
  const out: Buffer[] = [];
  for (const f of [file, `${file}.next`, `${file}.old`]) {
    try {
      const b = fs.readFileSync(f);
      if (b.length === 32 && !out.some((k) => k.equals(b))) out.push(b);
    } catch {}
  }
  return out;
}

/** The store a sealed file names, for what a locked vault says. */
function sealedStore(): VaultStore | undefined {
  try {
    return JSON.parse(fs.readFileSync(sealedFile(), 'utf8')).store;
  } catch {
    return undefined;
  }
}

/** The keys: the current one first, then one being brought in or retired (a rotation), or kept from before (sealed). */
function keys(): Key[] {
  if (ring) return ring;
  if (nativeProviderMissing()) throw new VaultLocked(nativeProviderLock());
  if (tauriNeedsRecovery()) throw new VaultLocked(tauriRecoveryLock());
  const file = keyFile();
  const sealed = fs.existsSync(sealedFile());
  // A key file put back by hand (hydor vault recover moves the sealed one aside) opens a vault the app had sealed.
  if (process.env.HYDOR_VAULT_PROVIDER !== 'tauri' && lock && lock.cause !== 'opening' && !sealed && fs.existsSync(file)) lock = null;
  // While the app opens the vault, a key file that is still there (it is sealed now, and deleted once that is checked) is
  // the key; with none, nothing may make one meanwhile.
  if (lock && (lock.cause !== 'opening' || sealed || !fs.existsSync(file))) throw new VaultLocked(lock);
  // A rotation stopped between its two renames: the new key becomes the current one.
  if (!fs.existsSync(file) && fs.existsSync(`${file}.next`)) fs.renameSync(`${file}.next`, file);
  const out: Key[] = readPlainKeys().map((b) => ({ id: keyId(b), key: b }));
  if (!fs.existsSync(file)) {
    // Sealed by the desktop app, which this server cannot ask: locked, and never a new key over what it sealed.
    if (sealed) throw new VaultLocked({ cause: 'no-app', store: sealedStore() });
    const k = crypto.randomBytes(32);
    fs.mkdirSync(config.dataDir, { recursive: true, mode: 0o700 });
    // Never over a key that is there: what it sealed would be lost.
    fs.writeFileSync(file, k, { mode: 0o600, flag: 'wx' });
    out.unshift({ id: keyId(k), key: k });
  }
  try {
    fs.chmodSync(file, 0o600);
  } catch {}
  return (ring = out);
}

/** The keys the system's key store gave back (current first), kept in memory only; null goes back to the key file. */
export function useRing(list: Buffer[] | null) {
  ring = list ? list.map((b) => ({ id: keyId(b), key: b })) : null;
  if (list) lock = null;
  invalidateMask();
}

/** Locks the vault (or opens it again: null), as vault-key.ts finds it. */
export function setLock(l: VaultLock | null) {
  lock = l;
  if (l) ring = null;
  invalidateMask();
}

/** The lock now: as set, or the one a sealed file without the app makes. */
export function vaultLock(): VaultLock | null {
  if (ring) return null;
  if (tauriNeedsRecovery()) return tauriRecoveryLock();
  const sealed = fs.existsSync(sealedFile());
  const plain = fs.existsSync(keyFile());
  if (lock && lock.cause !== 'opening' && !sealed && plain) return null;
  if (lock && (lock.cause !== 'opening' || sealed || !plain)) return lock;
  return sealed && !plain ? { cause: 'no-app', store: sealedStore() } : null;
}

/** The keys in use now (current first): for vault-key.ts to seal them, and a recovery key. */
export const currentKeys = (): Buffer[] => keys().map((k) => k.key);

/** Encrypts `plain`, bound to `aad` (what it belongs to, so a value moved to another row will not open). */
export function seal(plain: string, aad: string): string {
  return sealWith(keys()[0], plain, aad);
}

function sealWith(k: Key, plain: string, aad: string): string {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', k.key, iv);
  c.setAAD(Buffer.from(aad));
  const ct = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
  return ['v1', k.id, iv.toString('base64url'), c.getAuthTag().toString('base64url'), ct.toString('base64url')].join('.');
}

export function unseal(sealed: string, aad: string): string {
  const [v, kid, iv, tag, ct] = String(sealed ?? '').split('.');
  const k = keys().find((x) => x.id === kid);
  if (v !== 'v1' || !k || !iv || !tag || ct === undefined) throw new Error('The vault cannot open this value (its key is missing)');
  const d = crypto.createDecipheriv('aes-256-gcm', k.key, Buffer.from(iv, 'base64url'));
  d.setAAD(Buffer.from(aad));
  d.setAuthTag(Buffer.from(tag, 'base64url'));
  return Buffer.concat([d.update(Buffer.from(ct, 'base64url')), d.final()]).toString('utf8');
}

export const SCM_ACCOUNTS_KEY = 'scm_accounts.sealed';

/** Every sealed column, with what its values are bound to. */
const SEALED: { table: string; id: string; col: string; aad: (id: string) => string; onlyId?: string }[] = [
  { table: 'conn_secrets', id: 'name', col: 'value', aad: (n) => `secret:${n}` },
  { table: 'conn_apps', id: 'id', col: 'cred', aad: (n) => `app:${n}` },
  { table: 'conn_clients', id: 'k', col: 'client', aad: (n) => `client:${n}` },
  { table: 'conn_app_keys', id: 'k', col: 'value', aad: (n) => `appkey:${n}` },
  { table: 'conn_mcp', id: 'url', col: 'cred', aad: (n) => `mcp:${n}` },
  { table: 'kv', id: 'k', col: 'v', aad: (n) => `kv:${n}`, onlyId: SCM_ACCOUNTS_KEY },
];

/** A sealed column of another store's (the saved signatures', the Browser's passwords), sealed again with the rest when the key is replaced. */
export function addSealed(s: (typeof SEALED)[number]) {
  if (!SEALED.some((x) => x.table === s.table && x.col === s.col && x.onlyId === s.onlyId)) SEALED.push(s);
}

/** Whether any sealed value in this database was sealed with the key of this id (a recovery key is checked so). */
export function keyInUse(db: DB, id: string): boolean {
  for (const s of SEALED) {
    if (!db.prepare("select 1 from sqlite_master where type = 'table' and name = ?").get(s.table)) continue;
    if (db.prepare(`select 1 from ${s.table} where ${s.col} like ?${s.onlyId === undefined ? '' : ` and ${s.id} = ?`} limit 1`).get(`v1.${id}.%`, ...(s.onlyId === undefined ? [] : [s.onlyId]))) return true;
  }
  return false;
}

/** Everything sealed again with `fresh`, in one transaction (the keys that sealed it must be in the ring). */
export function resealAll(db: DB, fresh: Buffer): number {
  const next: Key = { id: keyId(fresh), key: fresh };
  let n = 0;
  db.transaction(() => {
    for (const s of SEALED) {
      // A store another database has (a test's) is not in this one.
      if (!db.prepare("select 1 from sqlite_master where type = 'table' and name = ?").get(s.table)) continue;
      const rows = db.prepare(`select ${s.id} as id, ${s.col} as v from ${s.table} where ${s.col} is not null${s.onlyId === undefined ? '' : ` and ${s.id} = ?`}`).all(...(s.onlyId === undefined ? [] : [s.onlyId])) as { id: string; v: string }[];
      for (const r of rows) {
        db.prepare(`update ${s.table} set ${s.col} = ? where ${s.id} = ?`).run(sealWith(next, unseal(r.v, s.aad(r.id)), s.aad(r.id)), r.id);
        n++;
      }
    }
  })();
  return n;
}

/**
 * A new vault key in the key file: everything is sealed again with it, then the old key file goes. A key sealed by the
 * system's key store is replaced by vault-key.ts instead (rotateSealed). A rotation that stopped before its renames left
 * its new key in vault.key.next, which values may already be sealed with: that one is used, never a second new one over it.
 */
export function rotateVaultKey(db: DB): { sealed: number; keyId: string } {
  if (fs.existsSync(sealedFile())) throw new HttpError(409, 'The vault’s key is in the system’s key store: the desktop app replaces it');
  keys();
  const file = keyFile();
  let fresh: Buffer | null = null;
  try {
    const b = fs.readFileSync(`${file}.next`);
    if (b.length === 32) fresh = b;
  } catch {}
  if (!fresh) {
    fresh = crypto.randomBytes(32);
    fs.writeFileSync(`${file}.next`, fresh, { mode: 0o600 });
  }
  ring = null;
  const n = resealAll(db, fresh);
  fs.renameSync(file, `${file}.old`);
  fs.renameSync(`${file}.next`, file);
  fs.rmSync(`${file}.old`, { force: true });
  ring = null;
  invalidateMask();
  return { sealed: n, keyId: keyId(fresh) };
}

// ---- tables -------------------------------------------------------------------------------------

export function vaultTables(db: DB) {
  db.exec(`create table if not exists conn_secrets (
    name text primary key, value text not null, hint text not null, domains text not null default '[]', note text not null default '',
    header text, prefix text, query text, created_at integer not null, updated_at integer not null, used_at integer,
    commands integer not null default 0
  );
  create table if not exists conn_requests (
    id text primary key, key text not null, name text not null, why text not null, domains text not null default '[]',
    state text not null, created_at integer not null, done_at integer, fields text, commands integer not null default 0,
    items text, answers text, scope text, title text
  );
  create index if not exists conn_requests_key on conn_requests (key, name, created_at);
  create table if not exists conn_app_keys (
    k text primary key, app text not null, env text not null, name text not null, value text not null,
    made integer not null default 0, created_at integer not null, updated_at integer not null
  );
  create index if not exists conn_app_keys_app on conn_app_keys (app, env);`);
  // Vaults from before sign-ins and commands.
  const has = (t: string, col: string) => (db.prepare(`pragma table_info(${t})`).all() as { name: string }[]).some((c) => c.name === col);
  if (!has('conn_secrets', 'commands')) db.exec('alter table conn_secrets add column commands integer not null default 0');
  if (!has('conn_requests', 'fields')) db.exec('alter table conn_requests add column fields text');
  if (!has('conn_requests', 'commands')) db.exec('alter table conn_requests add column commands integer not null default 0');
  // A card with tabs (cards.ts): what it asks and what became of each item, never a value.
  for (const col of ['items', 'answers', 'scope', 'title']) if (!has('conn_requests', col)) db.exec(`alter table conn_requests add column ${col} text`);
}

/** What a page may see of a value: its first characters when long enough to say what kind it is, and its last four. */
export function maskHint(v: string): string {
  const s = String(v ?? '');
  if (s.length >= 24) return `${s.slice(0, 3)}…${s.slice(-4)}`;
  if (s.length >= 12) return `…${s.slice(-4)}`;
  return '••••';
}

// ---- keys the person saved ------------------------------------------------------------------------

interface SecretRow {
  name: string;
  value: string;
  hint: string;
  domains: string;
  note: string;
  header: string | null;
  prefix: string | null;
  query: string | null;
  created_at: number;
  updated_at: number;
  used_at: number | null;
  commands: number;
}

const parseList = (s: string | null | undefined): string[] => {
  try {
    const v = JSON.parse(s ?? '[]');
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
};

const view = (r: SecretRow): SecretView => ({
  name: r.name,
  hint: r.hint,
  domains: parseList(r.domains),
  ...(r.commands ? { commands: true } : {}),
  note: r.note,
  ...(r.header ? { header: r.header } : {}),
  ...(r.prefix ? { prefix: r.prefix } : {}),
  ...(r.query ? { query: r.query } : {}),
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  ...(r.used_at ? { usedAt: r.used_at } : {}),
});

export function listSecrets(db: DB): SecretView[] {
  return (db.prepare('select * from conn_secrets order by name').all() as SecretRow[]).map(view);
}

export function secretView(db: DB, name: string): SecretView | null {
  const r = db.prepare('select * from conn_secrets where name = ?').get(name) as SecretRow | undefined;
  return r ? view(r) : null;
}

/**
 * The user's key for a service the app asks itself, from Keys where it may go to that service's host (its domains say
 * so), else from the server's environment; none when there is neither.
 */
export function serviceKey(db: DB, name: string, host: string): string | undefined {
  try {
    const s = readSecret(db, name);
    if (s && s.view.domains.some((d) => host === d || host.endsWith(`.${d}`))) {
      touchSecret(db, name);
      return s.value;
    }
  } catch {}
  return process.env[name] || undefined;
}

/** A key and its value, for the server's own use only (http_request). */
export function readSecret(db: DB, name: string): { view: SecretView; value: string } | null {
  const r = db.prepare('select * from conn_secrets where name = ?').get(name) as SecretRow | undefined;
  return r ? { view: view(r), value: unseal(r.value, `secret:${r.name}`) } : null;
}

export interface SecretInput {
  name: string;
  /** A new value (to add, or to rotate); left out to keep the current one. */
  value?: string;
  domains?: unknown;
  /** Whether commands on this computer may have it; left out to keep what it was (off for a new key). */
  commands?: boolean;
  note?: string;
  header?: string | null;
  prefix?: string | null;
  query?: string | null;
}

const HEADER = /^[A-Za-z0-9-]{1,64}$/;

/** Adds a key, or changes one (a value given rotates it). */
export function saveSecret(db: DB, s: SecretInput): SecretView {
  const name = String(s.name ?? '');
  if (!SECRET_NAME.test(name)) throw new HttpError(400, 'Name it with capitals, digits and underscores, like GITHUB_TOKEN');
  const old = db.prepare('select * from conn_secrets where name = ?').get(name) as SecretRow | undefined;
  const value = s.value === undefined ? undefined : String(s.value).trim();
  if (!old && !value) throw new HttpError(400, 'Enter the value');
  if (value !== undefined && !value) throw new HttpError(400, 'The value is empty');
  if (value && value.length > 16_000) throw new HttpError(400, 'That is too long for a key');
  if (value && /[\r\n]/.test(value) && !/^-----BEGIN /.test(value)) throw new HttpError(400, 'A key is one line');
  const header = s.header === undefined ? old?.header ?? null : s.header ? String(s.header).trim() : null;
  if (header && !HEADER.test(header)) throw new HttpError(400, 'A header name has letters, digits and dashes');
  const query = s.query === undefined ? old?.query ?? null : s.query ? String(s.query).trim() : null;
  if (query && !/^[A-Za-z0-9_.-]{1,64}$/.test(query)) throw new HttpError(400, 'A query parameter name has letters, digits, dots, dashes and underscores');
  const prefix = s.prefix === undefined ? old?.prefix ?? null : s.prefix ? String(s.prefix).replace(/[\r\n]/g, '').slice(0, 40) : null;
  const domains = s.domains === undefined ? parseList(old?.domains) : cleanDomains(s.domains);
  const commands = s.commands === undefined ? !!old?.commands : !!s.commands;
  const note = s.note === undefined ? old?.note ?? '' : String(s.note).replace(/\s+/g, ' ').trim().slice(0, 300);
  const now = Date.now();
  db.prepare(
    `insert into conn_secrets (name, value, hint, domains, note, header, prefix, query, created_at, updated_at, commands) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     on conflict(name) do update set value = excluded.value, hint = excluded.hint, domains = excluded.domains, note = excluded.note,
       header = excluded.header, prefix = excluded.prefix, query = excluded.query, updated_at = excluded.updated_at, commands = excluded.commands`,
  ).run(
    name,
    value ? seal(value, `secret:${name}`) : old!.value,
    value ? maskHint(value) : old!.hint,
    JSON.stringify(domains),
    note,
    header,
    prefix,
    query,
    old?.created_at ?? now,
    value || !old ? now : old.updated_at,
    commands ? 1 : 0,
  );
  invalidateMask();
  return secretView(db, name)!;
}

export function deleteSecret(db: DB, name: string) {
  db.prepare('delete from conn_secrets where name = ?').run(name);
  invalidateMask();
}

export const touchSecret = (db: DB, name: string) => db.prepare('update conn_secrets set used_at = ? where name = ?').run(Date.now(), name);

// ---- a web app's own keys -------------------------------------------------------------------------------
// One value per app and per place it runs (inside this Hydor, a server's environment): the same name may have a test
// value in one place and a live one in another, and another app has its own. Agents never use them by name; the app is
// given them when it runs (server/webapps/app-keys.ts). Sealed and masked as every other value here.

export interface AppKeyRow {
  app: string;
  env: string;
  name: string;
  /** Made by Hydor for the app (a signing secret): never asked for. */
  made: boolean;
  createdAt: number;
  updatedAt: number;
}

const appKeyId = (app: string, env: string, name: string) => `${app}/${env}/${name}`;
interface AppKeyDbRow {
  app: string;
  env: string;
  name: string;
  value: string;
  made: number;
  created_at: number;
  updated_at: number;
}
const appKeyView = (r: AppKeyDbRow): AppKeyRow => ({ app: r.app, env: r.env, name: r.name, made: !!r.made, createdAt: r.created_at, updatedAt: r.updated_at });

export function appKey(db: DB, app: string, env: string, name: string): AppKeyRow | null {
  const r = db.prepare('select * from conn_app_keys where k = ?').get(appKeyId(app, env, name)) as AppKeyDbRow | undefined;
  return r ? appKeyView(r) : null;
}

/** For the server's own use only: the value an app is given in one place. */
export function readAppKey(db: DB, app: string, env: string, name: string): string | null {
  const r = db.prepare('select * from conn_app_keys where k = ?').get(appKeyId(app, env, name)) as AppKeyDbRow | undefined;
  return r ? unseal(r.value, `appkey:${appKeyId(app, env, name)}`) : null;
}

/** An app's keys (all places), or every app's. */
export function listAppKeys(db: DB, app?: string): AppKeyRow[] {
  const rows = (app === undefined ? db.prepare('select * from conn_app_keys order by app, env, name').all() : db.prepare('select * from conn_app_keys where app = ? order by env, name').all(app)) as AppKeyDbRow[];
  return rows.map(appKeyView);
}

export function saveAppKey(db: DB, app: string, env: string, name: string, raw: string, o: { made?: boolean } = {}) {
  if (!SECRET_NAME.test(name)) throw new HttpError(400, 'Name it with capitals, digits and underscores, like GITHUB_TOKEN');
  const value = String(raw ?? '').trim();
  if (!value) throw new HttpError(400, 'Enter the value');
  if (value.length > 16_000) throw new HttpError(400, 'That is too long for a key');
  if (/[\r\n]/.test(value) && !/^-----BEGIN /.test(value)) throw new HttpError(400, 'A key is one line');
  const k = appKeyId(app, env, name);
  const now = Date.now();
  db.prepare(
    `insert into conn_app_keys (k, app, env, name, value, made, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?, ?)
     on conflict(k) do update set value = excluded.value, made = excluded.made, updated_at = excluded.updated_at`,
  ).run(k, app, env, name, seal(value, `appkey:${k}`), o.made ? 1 : 0, now, now);
  invalidateMask();
}

export function deleteAppKey(db: DB, app: string, env: string, name: string) {
  db.prepare('delete from conn_app_keys where k = ?').run(appKeyId(app, env, name));
  invalidateMask();
}

/** Every key of an app, gone with it. */
export function deleteAppKeys(db: DB, app: string): number {
  const n = db.prepare('delete from conn_app_keys where app = ?').run(app).changes;
  invalidateMask();
  return n;
}

// ---- an agent asking for a key ------------------------------------------------------------------------

interface RequestRow {
  id: string;
  key: string;
  name: string;
  why: string;
  domains: string;
  state: SecretRequestView['state'];
  created_at: number;
  done_at: number | null;
  fields: string | null;
  commands: number;
  items: string | null;
}

const parseFields = (s: string | null): SecretField[] => {
  try {
    const v = JSON.parse(s ?? 'null');
    return Array.isArray(v) ? v.filter((f) => f && typeof f.key === 'string' && SECRET_NAME.test(f.key)) : [];
  } catch {
    return [];
  }
};

function requestView(db: DB, r: RequestRow): SecretRequestView {
  const s = secretView(db, r.name);
  const fields = parseFields(r.fields);
  const have: Record<string, string> = {};
  let commandsOn = !!s?.commands;
  for (const f of fields.filter((x) => x.secret)) {
    const k = secretView(db, f.key);
    if (k) have[f.key] = k.hint;
    if (k?.commands) commandsOn = true;
  }
  return {
    id: r.id,
    key: r.key,
    name: r.name,
    why: r.why,
    domains: parseList(r.domains),
    ...(fields.length ? { fields, have } : {}),
    ...(r.commands ? { commands: true } : {}),
    ...(commandsOn ? { commandsOn: true } : {}),
    state: r.state,
    createdAt: r.created_at,
    ...(r.done_at ? { doneAt: r.done_at } : {}),
    exists: !!s,
    ...(s ? { hint: s.hint } : {}),
    ...(r.items ? { card: true } : {}),
  };
}

export function addRequest(db: DB, r: { key: string; name: string; why: string; domains: string[]; fields?: SecretField[]; commands?: boolean; items?: string; answers?: string; scope?: string; title?: string }): SecretRequestView {
  const id = `sr_${crypto.randomBytes(9).toString('base64url')}`;
  db.prepare('insert into conn_requests (id, key, name, why, domains, state, created_at, fields, commands, items, answers, scope, title) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
    id,
    r.key,
    r.name,
    r.why,
    JSON.stringify(r.domains),
    'pending',
    Date.now(),
    r.fields?.length ? JSON.stringify(r.fields) : null,
    r.commands ? 1 : 0,
    r.items ?? null,
    r.answers ?? null,
    r.scope ?? null,
    r.title ?? null,
  );
  return requestView(db, db.prepare('select * from conn_requests where id = ?').get(id) as RequestRow);
}

export function getRequest(db: DB, id: string): SecretRequestView | null {
  const r = db.prepare('select * from conn_requests where id = ?').get(id) as RequestRow | undefined;
  return r ? requestView(db, r) : null;
}

/** The latest request for `name` in a session (a card finds its own this way). */
export function latestRequest(db: DB, key: string, name: string): SecretRequestView | null {
  const r = db.prepare('select * from conn_requests where key = ? and name = ? order by created_at desc, rowid desc limit 1').get(key, name) as RequestRow | undefined;
  return r ? requestView(db, r) : null;
}

/** Every request still waiting for the user, newest first (the inbox). */
export function pendingRequests(db: DB): SecretRequestView[] {
  return (db.prepare("select * from conn_requests where state = 'pending' order by created_at desc limit 100").all() as RequestRow[]).map((r) => requestView(db, r));
}

/** The hosts the person kept on the card, for the card to show once it is saved. */
export const setRequestDomains = (db: DB, id: string, domains: string[]) => db.prepare('update conn_requests set domains = ? where id = ?').run(JSON.stringify(domains), id);

/** Marks every open request for `name` in the session as answered. */
export function settleRequests(db: DB, key: string, name: string, state: 'saved' | 'dismissed') {
  db.prepare("update conn_requests set state = ?, done_at = ? where key = ? and name = ? and (state = 'pending' or ? = 'saved')").run(state, Date.now(), key, name, state);
}

// ---- masking ------------------------------------------------------------------------------------------

let mask: { find: string; put: string }[] | null = null;
let maskDb: DB | null = null;

export function invalidateMask() {
  mask = null;
}

/** Strings in a sealed app sign-in worth masking: tokens and keys, not dates or names. */
function credStrings(v: unknown, out: string[], depth = 0) {
  if (depth > 4 || v == null) return;
  if (typeof v === 'string') {
    if (v.length >= 8) out.push(v);
  } else if (typeof v === 'object') for (const [k, x] of Object.entries(v as Record<string, unknown>)) if (!/^(token_type|scope|issuer|token_endpoint|revocation_endpoint|resource|auth_method|client_id|expires_at)$/.test(k)) credStrings(x, out, depth + 1);
}

function maskList(): { find: string; put: string }[] {
  if (mask) return mask;
  const db = maskDb;
  const out: { find: string; put: string }[] = [];
  if (!db) return (mask = out);
  const add = (value: string, put: string) => {
    if (value.length < 6) return;
    // As it is, and as it shows in an address (both encodings), in JSON and in base64.
    const forms = new Set([value, encodeURIComponent(value), new URLSearchParams({ v: value }).toString().slice(2), JSON.stringify(value).slice(1, -1)]);
    if (value.length >= 8) forms.add(Buffer.from(value).toString('base64').replace(/=+$/, ''));
    for (const f of forms) out.push({ find: f, put });
  };
  for (const r of db.prepare('select name, value from conn_secrets').all() as { name: string; value: string }[]) {
    try {
      add(unseal(r.value, `secret:${r.name}`), `[secret ${r.name}]`);
    } catch {}
  }
  let own: { k: string; name: string; value: string }[] = [];
  try {
    own = db.prepare('select k, name, value from conn_app_keys').all() as { k: string; name: string; value: string }[];
  } catch {}
  for (const r of own) {
    try {
      add(unseal(r.value, `appkey:${r.k}`), `[secret ${r.name}]`);
    } catch {}
  }
  let apps: { id: string; cred: string }[] = [];
  try {
    apps = db.prepare('select id, cred from conn_apps where cred is not null').all() as { id: string; cred: string }[];
  } catch {}
  for (const a of apps) {
    try {
      const found: string[] = [];
      credStrings(JSON.parse(unseal(a.cred, `app:${a.id}`)), found);
      for (const v of found) add(v, `[${a.id} sign-in]`);
    } catch {}
  }
  let servers: { url: string; name: string; cred: string }[] = [];
  try {
    servers = db.prepare('select url, name, cred from conn_mcp').all() as { url: string; name: string; cred: string }[];
  } catch {}
  for (const s of servers) {
    try {
      const found: string[] = [];
      credStrings(JSON.parse(unseal(s.cred, `mcp:${s.url}`)), found);
      for (const v of found) add(v, `[${s.name} sign-in]`);
    } catch {}
  }
  for (const key of ['scm_accounts', SCM_ACCOUNTS_KEY]) {
    try {
      const row = db.prepare('select v from kv where k = ?').get(key) as { v: string } | undefined;
      if (!row) continue;
      const accounts = JSON.parse(key === SCM_ACCOUNTS_KEY ? unseal(row.v, `kv:${key}`) : row.v);
      if (Array.isArray(accounts)) for (const account of accounts) if (typeof account?.token === 'string') add(account.token, '[source control token]');
    } catch {}
  }
  // Longest first, so a value inside another is not half masked.
  out.sort((x, y) => y.find.length - x.find.length);
  return (mask = out);
}

/** Where the masking reads the values from. */
export function useMaskDb(db: DB) {
  maskDb = db;
  mask = null;
}

/** `text` with every known secret value replaced by its name. */
export function redact(text: string): string {
  if (!text) return text;
  let t = text;
  for (const m of maskList()) if (t.includes(m.find)) t = t.split(m.find).join(m.put);
  return t;
}

/**
 * `text` with the values a call just used masked by name, shorter ones too (from 4 characters, where
 * redact starts at 6), as they are and as an address, JSON or base64 would carry them.
 */
export function maskUsed(text: string, used: { name: string; value: string }[]): string {
  if (!text) return text;
  const list: { find: string; put: string }[] = [];
  for (const u of used) {
    if (u.value.length < 4) continue;
    const forms = new Set([u.value, encodeURIComponent(u.value), new URLSearchParams({ v: u.value }).toString().slice(2), JSON.stringify(u.value).slice(1, -1)]);
    if (u.value.length >= 8) forms.add(Buffer.from(u.value).toString('base64').replace(/=+$/, ''));
    for (const f of forms) list.push({ find: f, put: `[secret ${u.name}]` });
  }
  list.sort((x, y) => y.find.length - x.find.length);
  let t = text;
  for (const m of list) if (t.includes(m.find)) t = t.split(m.find).join(m.put);
  return t;
}
