// Where the vault's key is kept (vault.ts seals and unseals with it). A server without the desktop app keeps it in a file,
// vault.key, as it always did. In the desktop app the key goes into the system's key store: the macOS Keychain, Windows'
// DPAPI, or a Secret Service keyring on Linux (GNOME's or KWallet), never basic_text. The app seals it with Electron's
// safeStorage (desktop/vault-key.cjs) and hands it back to each server it starts, over their private channel only: never in
// an argument, the environment or a file. vault.key.sealed keeps what the store sealed, beside the database.
//
// At start (startVaultKey):
//   - a sealed file: the app unseals it, the key ids are checked, and the keys stay in memory. If the store refuses, the
//     vault is locked (vault.ts VaultLocked), and nothing makes, replaces or deletes a key;
//   - no sealed file, a real store, and the switch not off: the key file is sealed, read back from the disk and unsealed
//     again; only when the bytes are the same is vault.key deleted. Then the key is replaced once, by one that was never on
//     the disk, so a copy of the old file (a backup, a snapshot, the blocks of an SSD) opens nothing current;
//   - not by itself when a server without the app used this data folder in the last 30 days (server-without-app.json, which
//     every such server writes with the time): that server would be locked out. The switch can still seal it, by hand.
// A recovery key is the person's to save, on a press, where they choose (never in the data folder). With it, or with
// Start with a new key (the sealed file is moved aside, never deleted), a vault whose store is gone opens again.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { HttpError } from '../auth.ts';
import { config } from '../config.ts';
import type { VaultKeyState } from '../../shared/passwords.ts';
import { kvGet, kvSet, type DB } from '../db.ts';
import { answerDesktop, askDesktop, desktop, nativeVaultHost } from '../desktop.ts';
import { currentKeys, keyFile, keyId, keyInUse, lockedLine, nativeProviderLock, nativeProviderMissing, readPlainKeys, resealAll, sealedFile, setLock, tauriNeedsRecovery, tauriRecoveryLock, useRing, vaultLock, type VaultStore } from './vault.ts';

/** The desktop app's side: the store it can seal with, and sealing and unsealing text with it. */
export interface Sealer {
  store(): Promise<{ store: VaultStore; real: boolean }>;
  /** Base64 of what the store sealed. */
  seal(text: string): Promise<string>;
  /** `again`: the store would seal it differently now (its own key changed), so it is sealed anew. */
  unseal(blob: string): Promise<{ text: string; again?: boolean }>;
}

interface SealedFile {
  v: 1;
  store: VaultStore;
  /** The ids of the keys sealed in `blob`, current first (each sealed value names its key by this id). */
  ids: string[];
  blob: string;
  at: number;
  /** The key a recovery key was saved for, and when. */
  recovery?: { id: string; at: number };
}

/** What a server without the desktop app writes in the data folder as it starts, and each day while it runs. */
export const HEADLESS_FILE = 'server-without-app.json';
/** How long such a server keeps the app from sealing the key by itself. */
export const HEADLESS_DAYS = 30;
const SWITCH = 'vault.seal';
const OFFER = 'vault.recoveryOffer';

export type { VaultKeyState };

let sealer: Sealer | null = null;
let info: { store: VaultStore; real: boolean } | null = null;
let failed: string | undefined;
let opening: Promise<void> | null = null;
let theDb: DB | null = null;
let headlessTimer: NodeJS.Timeout | null = null;

const short = (e: unknown) =>
  String((e as Error)?.message ?? e)
    .split('\n')[0]
    .slice(0, 200);

/** Written in full or not at all: a file beside it first, flushed, then renamed over it. */
function writeAtomic(file: string, data: string | Buffer, mode = 0o600) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const tmp = `${file}.${process.pid}.tmp`;
  const fd = fs.openSync(tmp, 'w', mode);
  try {
    fs.writeSync(fd, typeof data === 'string' ? Buffer.from(data) : data);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmp, file);
  try {
    const d = fs.openSync(path.dirname(file), 'r');
    fs.fsyncSync(d);
    fs.closeSync(d);
  } catch {}
}

function readSealed(): SealedFile | null {
  try {
    const j = JSON.parse(fs.readFileSync(sealedFile(), 'utf8')) as SealedFile;
    if (j && j.v === 1 && typeof j.blob === 'string' && Array.isArray(j.ids) && j.ids.length) return j;
  } catch {}
  return null;
}

const deletePlain = () => {
  for (const f of [keyFile(), `${keyFile()}.next`, `${keyFile()}.old`]) fs.rmSync(f, { force: true });
};

const headlessFile = () => path.join(config.dataDir, HEADLESS_FILE);

/** When a server without the app last used this data folder. */
export function headlessAt(): number | undefined {
  try {
    const at = Number(JSON.parse(fs.readFileSync(headlessFile(), 'utf8')).at);
    return Number.isFinite(at) && at > 0 ? at : undefined;
  } catch {
    return undefined;
  }
}
const headlessRecent = (now = Date.now()) => {
  const at = headlessAt();
  return at !== undefined && now - at < HEADLESS_DAYS * 86_400_000;
};

/** This server runs without the desktop app: it says so in the data folder, with the time (and no key). */
function markHeadless() {
  const write = () => {
    try {
      writeAtomic(headlessFile(), `${JSON.stringify({ at: Date.now(), pid: process.pid, note: 'A Hydor server without the desktop app uses this data folder: the app does not seal the vault’s key by itself for 30 days after.' })}\n`, 0o644);
    } catch {}
  };
  write();
  headlessTimer ??= setInterval(write, 86_400_000);
  headlessTimer.unref?.();
}

/** The keys sealed in a file, opened by the store and checked against the ids the file names. */
async function unsealRing(f: SealedFile): Promise<{ keys: Buffer[]; again: boolean }> {
  const r = await sealer!.unseal(f.blob);
  let keys: Buffer[];
  try {
    keys = (JSON.parse(r.text).keys as string[]).map((k) => Buffer.from(k, 'base64'));
  } catch {
    throw new Error('it gave back something that is not the key');
  }
  if (!keys.length || keys.some((k) => k.length !== 32)) throw new Error('it gave back something that is not the key');
  if (keys.map(keyId).join(',') !== f.ids.join(',')) throw new Error('it gave back another key');
  if (process.env.HYDOR_VAULT_PROVIDER === 'tauri') {
    const original=path.join(config.dataDir,'vault.key.sealed');
    if (fs.existsSync(original)) {
      let ids: unknown;
      try {
        const stat=fs.lstatSync(original);
        if(!stat.isFile() || stat.size>65536) throw Error();
        ids=JSON.parse(fs.readFileSync(original,'utf8')).ids;
      } catch { throw new Error('The original vault metadata is invalid. Keep the original app and both seals.'); }
      if(!Array.isArray(ids) || !ids.length || ids.some(id=>typeof id!=='string'||!/^[0-9a-f]{8}$/.test(id)||!f.ids.includes(id)))
        throw new Error('The native vault does not contain every original key. Keep the original app and both seals until all keys can be preserved.');
    }
  }
  return { keys, again: !!r.again };
}

/**
 * Seals the keys, writes the file, reads it back from the disk and unseals it again: only the same bytes count. On any
 * failure the file is as it was before.
 */
async function writeSealed(keys: Buffer[], store: VaultStore, recovery?: SealedFile['recovery']) {
  const text = JSON.stringify({ keys: keys.map((k) => k.toString('base64')) });
  const blob = await sealer!.seal(text);
  const before = fs.existsSync(sealedFile()) ? fs.readFileSync(sealedFile()) : null;
  const f: SealedFile = { v: 1, store, ids: keys.map(keyId), blob, at: Date.now(), ...(recovery ? { recovery } : {}) };
  writeAtomic(sealedFile(), `${JSON.stringify(f, null, 2)}\n`);
  try {
    const back = JSON.parse(fs.readFileSync(sealedFile(), 'utf8')) as SealedFile;
    const r = await sealer!.unseal(back.blob);
    const got = (JSON.parse(r.text).keys as string[]).map((k) => Buffer.from(k, 'base64'));
    if (got.length !== keys.length || got.some((k, i) => !k.equals(keys[i]))) throw new Error('the key store gave back other bytes');
  } catch (e) {
    if (before) writeAtomic(sealedFile(), before);
    else fs.rmSync(sealedFile(), { force: true });
    throw e;
  }
}

/** A new current key, sealed from its first moment; the keys before it stay in the sealed ring, so nothing sealed with them is lost. */
async function rotateSealed() {
  const f = readSealed();
  const before = currentKeys();
  const fresh = crypto.randomBytes(32);
  await writeSealed([fresh, ...before], f?.store ?? info!.store, f?.recovery);
  useRing([fresh, ...before]);
  resealAll(theDb!, fresh);
}

/** The key file into the store: sealed, checked, then the file deleted, then the key replaced. */
async function migrate() {
  const plain = readPlainKeys();
  const fresh = !plain.length;
  const list = fresh ? [crypto.randomBytes(32)] : plain;
  // A new install has no key file: none is made while its first key is sealed.
  if (fresh) setLock({ cause: 'opening', store: info!.store });
  try {
    await writeSealed(list, info!.store);
  } catch (e) {
    failed = `It could not be sealed: ${short(e)}`;
    setLock(process.env.HYDOR_VAULT_PROVIDER === 'tauri' ? { cause: 'refused', store: info!.store, detail: failed } : null);
    return;
  }
  useRing(list);
  deletePlain();
  failed = undefined;
  if (!fresh) await rotateSealed().catch((e) => void (failed = `It is sealed, but the key was not replaced: ${short(e)}`));
}

/** Back to the key file (the switch turned off): everything sealed with the current key, written, checked, then the sealed file goes. */
async function toFile() {
  const keys = currentKeys();
  resealAll(theDb!, keys[0]);
  const file = keyFile();
  for (const [f, k] of [
    [file, keys[0]],
    [`${file}.old`, keys[1]],
  ] as const) {
    if (!k) continue;
    if (fs.existsSync(f)) {
      if (!fs.readFileSync(f).equals(k)) throw new HttpError(409, `There is another key file already (${path.basename(f)}): move it out of the data folder first`);
      continue;
    }
    writeAtomic(f, k);
  }
  if (!readPlainKeys()[0]?.equals(keys[0])) throw new HttpError(500, 'The key file did not read back the same: the key stays in the key store');
  fs.rmSync(sealedFile(), { force: true });
  useRing(null);
}

/** Opens the vault with what the store gives back, or seals the key file; locks it when the store refuses. */
async function settle() {
  const db = theDb!;
  try {
    info = await sealer!.store();
  } catch {
    info = { store: 'unknown', real: false };
  }
  if (process.env.HYDOR_VAULT_PROVIDER === 'tauri' && !info.real) {
    setLock({ cause: 'refused', store: 'keychain', detail: 'The native Keychain provider is unavailable. Keep the existing vault and try again after the helper is available.' });
    return;
  }
  const pref = kvGet(db, SWITCH);
  if (fs.existsSync(sealedFile())) {
    const f = readSealed();
    let opened: { keys: Buffer[]; again: boolean };
    try {
      if (!f) throw new Error('its file is damaged');
      opened = await unsealRing(f);
    } catch (e) {
      // A key file still there (a migration that stopped before deleting it) is the key: the sealed copy waits.
      if (process.env.HYDOR_VAULT_PROVIDER !== 'tauri' && readPlainKeys().length) {
        failed = `The sealed copy did not open: ${short(e)}`;
        setLock(null);
        return;
      }
      setLock({ cause: 'refused', store: f?.store ?? info.store, detail: short(e) });
      return;
    }
    useRing(opened.keys);
    failed = undefined;
    // A migration that stopped between checking the sealed copy and deleting the key file finishes now, with every key
    // of the file in the sealed ring first.
    const plain = readPlainKeys();
    if (plain.length) {
      const missing = plain.filter((p) => !opened.keys.some((k) => k.equals(p)));
      if (missing.length) {
        await writeSealed([...opened.keys, ...missing], f!.store, f!.recovery);
        useRing([...opened.keys, ...missing]);
      }
      deletePlain();
    } else if (opened.again) await writeSealed(opened.keys, f!.store, f!.recovery).catch(() => {});
    if (pref === 'off') await toFile().catch((e) => void (failed = short(e)));
    return;
  }
  setLock(null);
  if (!info.real || pref === 'off') return;
  if (pref !== 'on' && headlessRecent()) return;
  await migrate();
}

/**
 * At the server's start, before anything reads the vault: in the desktop app (a sealer), opens or seals the key; without
 * it, notes in the data folder that a server without the app uses it. Resolves once the vault is open, locked or in its
 * file (the caller waits a while, not for good: a prompt of the store's may wait for the person).
 */
export function startVaultKey(db: DB, s: Sealer | null): Promise<void> {
  theDb = db;
  sealer = s;
  failed = undefined;
  if (nativeProviderMissing()) {
    setLock(nativeProviderLock());
    return Promise.resolve();
  }
  if (tauriNeedsRecovery()) {
    setLock(tauriRecoveryLock());
    return Promise.resolve();
  }
  if (!s) {
    if (process.env.HYDOR_VAULT_PROVIDER === 'tauri') {
      setLock({cause:'refused',store:'keychain',detail:'Start this protected backend through its verified native host; a generic helper cannot unlock it.'});
      return Promise.resolve();
    }
    markHeadless();
    return Promise.resolve();
  }
  setLock({ cause: 'opening', store: readSealed()?.store });
  opening = settle()
    .catch((e) => {
      failed = short(e);
      if (process.env.HYDOR_VAULT_PROVIDER === 'tauri') setLock({ cause: 'refused', store: readSealed()?.store ?? 'keychain', detail: short(e) });
      else if (vaultLock()?.cause === 'opening') setLock(fs.existsSync(sealedFile()) ? { cause: 'refused', store: readSealed()?.store, detail: short(e) } : null);
    })
    .finally(() => (opening = null));
  return opening;
}

/** Asks the store again (Try again), when the vault is locked or sealing failed. */
export async function retryVaultKey(): Promise<VaultKeyState> {
  if (!sealer || !theDb) return vaultKeyState();
  if (!opening) await startVaultKey(theDb, sealer);
  else await opening;
  return vaultKeyState();
}

/** The desktop app's sealer, over its channel; null without the app (or a server it did not start). */
export function desktopSealer(): Sealer | null {
  if ((!desktop && !nativeVaultHost) || !process.send || !process.connected) return null;
  return {
    store: async () => {
      const r = await askDesktop<{ store: VaultStore; real: boolean }>({ what: 'vault-store' }, 60_000);
      return { store: r.store, real: !!r.real };
    },
    seal: async (text) => String((await askDesktop<{ blob: string }>({ what: 'vault-seal', text }, 5 * 60_000)).blob),
    unseal: async (blob) => {
      const r = await askDesktop<{ text: string; again?: boolean }>({ what: 'vault-unseal', blob }, 5 * 60_000);
      return { text: String(r.text), again: !!r.again };
    },
  };
}

/** Where the key is now, for the Passwords panel's footer, Settings → Browser → Passwords and locked errors. */
export function vaultKeyState(now = Date.now()): VaultKeyState {
  const pref = theDb ? kvGet(theDb, SWITCH) : undefined;
  const sw: VaultKeyState['switch'] = pref === 'on' || pref === 'off' ? pref : 'auto';
  const canSeal = !!sealer && !!info?.real;
  const base = { canSeal, switch: sw, ...(headlessAt() ? { headlessAt: headlessAt() } : {}), ...(theDb && kvGet(theDb, OFFER) === 'dismissed' ? { offerDismissed: true } : {}) };
  const l = vaultLock();
  if (l) return { ...base, mode: l.cause === 'opening' ? 'opening' : 'locked', store: l.store, ...(l.detail ? { error: l.detail } : {}), recovery: 'none', message: lockedLine(l) };
  const f = fs.existsSync(sealedFile()) && !fs.existsSync(keyFile()) ? readSealed() : null;
  if (f) {
    const current = f.ids[0];
    const recovery: VaultKeyState['recovery'] = !f.recovery ? 'none' : f.recovery.id === current ? 'current' : 'old';
    return { ...base, mode: 'sealed', store: f.store, recovery, ...(f.recovery ? { recoveryAt: f.recovery.at } : {}), ...(failed ? { error: failed } : {}) };
  }
  const why: VaultKeyState['why'] = !sealer ? 'no-app' : !info?.real ? 'no-store' : sw === 'off' ? 'off' : failed ? 'failed' : sw !== 'on' && headlessRecent(now) ? 'headless' : undefined;
  return { ...base, mode: 'file', ...(info ? { store: info.store } : {}), ...(why ? { why } : {}), ...(failed ? { error: failed } : {}), recovery: 'none' };
}

// ---- the recovery key and the switch --------------------------------------------------------------------------------

const RECOVERY = /hydor-vault-1-([0-9a-f]{8})-([A-Za-z0-9_-]{43})/;

/** The current key as a line to keep somewhere safe: `hydor-vault-1-<id>-<key>`. */
export function recoveryKey(): { id: string; line: string; previous: string[] } {
  const [k, ...older] = currentKeys();
  const line = (key: Buffer) => `hydor-vault-1-${keyId(key)}-${key.toString('base64url')}`;
  return { id: keyId(k), line: line(k), previous: older.map(line) };
}

/** The file a recovery key is saved as: the line, and what it is for. */
export function recoveryFileText(r: { id: string; line: string; previous?: string[] }, at = new Date()): string {
  return [
    'Hydor vault recovery key',
    '',
    r.line,
    ...(r.previous?.length ? ['', 'Retained keys for a complete native vault transfer (keep every line):', ...r.previous] : []),
    '',
    `Saved ${at.toISOString().slice(0, 10)}. It opens Hydor’s vault (your saved passwords and keys) if this computer’s key store can no`,
    'longer give Hydor its key: a reset keychain, a new computer, a data folder moved to a server. Keep it away from this computer',
    '(a USB stick, another password manager, on paper): anyone with it and a copy of Hydor’s data folder can read your passwords.',
    '',
    'To use it: in the Hydor app, Settings → Browser → Passwords → Use a recovery key…; on a server without the app, run',
    'hydor vault recover there and paste the line above.',
    '',
  ].join('\n');
}

/** The key in a recovery key's text (the line anywhere in it), checked against its own id. */
export function parseRecovery(text: string): Buffer {
  const m = RECOVERY.exec(String(text ?? ''));
  if (!m) throw new HttpError(400, 'That is not a Hydor recovery key: it is a line that starts with hydor-vault-1-');
  const key = Buffer.from(m[2], 'base64url');
  if (key.length !== 32 || keyId(key) !== m[1]) throw new HttpError(400, 'That recovery key is damaged: check that it was copied whole');
  return key;
}

/** Every key in a complete recovery file; malformed or duplicate entries never replace a vault. */
function parseRecoveryKeys(text: string): Buffer[] {
  const tokens = String(text ?? '').split(/\s+/).filter((token) => token.startsWith('hydor-vault-1-'));
  if (!tokens.length) return [parseRecovery(text)];
  if (tokens.length > 32) throw new HttpError(400, 'That recovery file contains too many keys');
  const keys: Buffer[] = [];
  for (const token of tokens) {
    const key = parseRecovery(token);
    if (!/^hydor-vault-1-[0-9a-f]{8}-[A-Za-z0-9_-]{43}$/.test(token)) throw new HttpError(400, 'That recovery key is damaged: check that it was copied whole');
    if (keys.some((before) => keyId(before) === keyId(key))) throw new HttpError(400, 'That recovery file repeats a key');
    keys.push(key);
  }
  return keys;
}

const stamp = (d = new Date()) => d.toISOString().replace(/[-:]/g, '').replace(/\..*$/, '').replace('T', '-');

/** Restores the full protected ring; a single-key file remains supported. The old seal is kept aside. */
async function putKeys(keys: Buffer[], why: 'recovered' | 'lost') {
  const protectedStore = !!sealer && !!info?.real && kvGet(theDb!, SWITCH) !== 'off';
  if (keys.length > 1 && !protectedStore) throw new HttpError(409, 'Restoring retained vault keys needs the desktop app’s protected key store; nothing was changed');
  const key = keys[0];
  const old = sealedFile();
  const aside = `${old}.${why}-${stamp()}`;
  if (fs.existsSync(old)) fs.renameSync(old, aside);
  try {
    if (protectedStore) {
      await writeSealed(keys, info!.store);
      useRing(keys);
    } else {
      if (fs.existsSync(keyFile()) && !fs.readFileSync(keyFile()).equals(key)) throw new HttpError(409, 'There is another key file already (vault.key): move it out of the data folder first');
      writeAtomic(keyFile(), key);
      useRing(null);
      setLock(null);
    }
  } catch (e) {
    if (fs.existsSync(aside) && !fs.existsSync(old)) fs.renameSync(aside, old);
    throw e;
  }
  failed = undefined;
}

/** Opens the vault with the complete matching recovery ring, preserving every retained key. */
export async function useRecoveryKey(text: string): Promise<VaultKeyState> {
  let keys = parseRecoveryKeys(text);
  const required = readSealed()?.ids;
  if (keys.some((key) => required ? !required.includes(keyId(key)) : !(theDb && keyInUse(theDb, keyId(key))))) throw new HttpError(400, 'That recovery key is not this vault’s: nothing here was sealed with it');
  if (required) {
    if (required[0] !== keyId(keys[0])) throw new HttpError(400, 'Use a complete recovery file with the current key first');
    if (required.some((id) => !keys.some((key) => keyId(key) === id))) throw new HttpError(400, 'Use a complete recovery file with every retained vault key; nothing was changed');
    keys = required.map((id) => keys.find((key) => keyId(key) === id)!);
  }
  if (!vaultLock() && keys.every((key) => currentKeys().some((current) => current.equals(key)))) return vaultKeyState();
  await putKeys(keys, 'recovered');
  return vaultKeyState();
}

/** Start with a new key, the last resort while the vault is locked: the sealed file is moved aside (never deleted), so its values open again if it ever does. */
export async function newVaultKey(): Promise<VaultKeyState> {
  const l = vaultLock();
  if (!l || l.cause === 'opening') throw new HttpError(409, 'The vault is not locked: it keeps its key');
  await putKeys([crypto.randomBytes(32)], 'lost');
  return vaultKeyState();
}

/** The switch, Keep the vault's key in the key store: on seals the key file now, off writes it back (and keeps it there). */
export async function setVaultSwitch(on: boolean): Promise<VaultKeyState> {
  if (!theDb) throw new HttpError(503, 'The vault is not open yet');
  if (opening) await opening;
  if (on) {
    if (!sealer) throw new HttpError(409, 'Only the Hydor desktop app keeps the key in the system’s key store');
    if (!info?.real) throw new HttpError(409, 'This computer has no key store Hydor can use, so the key stays in its file');
    kvSet(theDb, SWITCH, 'on');
    if (!fs.existsSync(sealedFile()) && !vaultLock()) await migrate();
    if (failed) throw new HttpError(500, failed);
  } else {
    kvSet(theDb, SWITCH, 'off');
    if (fs.existsSync(sealedFile()) && !vaultLock()) await toFile();
  }
  return vaultKeyState();
}

/** The recovery key was saved (by the app, where the person chose): the sealed file notes for which key. */
export function recoverySaved(id: string) {
  const f = readSealed();
  if (!f || !f.ids.includes(id)) return;
  writeAtomic(sealedFile(), `${JSON.stringify({ ...f, recovery: { id, at: Date.now() } }, null, 2)}\n`);
}

export function dismissRecoveryOffer() {
  if (theDb) kvSet(theDb, OFFER, 'dismissed');
}

/** `hydor vault recover`, run on the host without a server: writes vault.key from the recovery key and moves the sealed file aside. */
export function recoverToFile(text: string, db?: DB): string {
  const keys = parseRecoveryKeys(text);
  const f = readSealed();
  if (keys.length !== 1 || (f?.ids.length ?? 0) > 1) throw new HttpError(409, 'CLI recovery cannot preserve retained vault keys: restore the complete recovery file in the desktop app’s protected key store; nothing was changed');
  const key = keys[0];
  const id = keyId(key);
  if (!f?.ids.includes(id) && !(db && keyInUse(db, id))) throw new HttpError(400, 'That recovery key is not this vault’s: nothing in this data folder was sealed with it');
  if (fs.existsSync(keyFile())) {
    if (fs.readFileSync(keyFile()).equals(key)) return 'That key is in vault.key already.';
    throw new HttpError(409, `There is another key file already (${keyFile()}): move it out of the data folder first`);
  }
  writeAtomic(keyFile(), key);
  let moved = '';
  if (fs.existsSync(sealedFile())) {
    moved = `${sealedFile()}.recovered-${stamp()}`;
    fs.renameSync(sealedFile(), moved);
  }
  return `The vault’s key is in ${keyFile()} now${moved ? `; the sealed one was moved to ${moved}` : ''}. Start Hydor (or restart it) to use it.`;
}

/** What the desktop app asks about the vault's key, for this computer's own page (never a route). */
export function vaultKeyAnswers() {
  answerDesktop('vault-state', () => ({ state: vaultKeyState() }));
  answerDesktop('vault-recovery-key', () => {
    if (vaultLock()) throw new HttpError(423, vaultKeyState().message ?? 'The vault is locked');
    const r = recoveryKey();
    return { id: r.id, text: recoveryFileText(r) };
  });
  answerDesktop('vault-recovery-saved', (m) => (recoverySaved(String(m.id ?? '')), { state: vaultKeyState() }));
  answerDesktop('vault-recover', async (m) => ({ state: await useRecoveryKey(String(m.text ?? '')) }));
  answerDesktop('vault-new-key', async () => ({ state: await newVaultKey() }));
  answerDesktop('vault-switch', async (m) => ({ state: await setVaultSwitch(m.on === true) }));
}

/** For the tests: as a server that just started (no store asked, nothing remembered). */
export function resetVaultKeyForTests() {
  sealer = null;
  info = null;
  failed = undefined;
  opening = null;
  theDb = null;
  if (headlessTimer) clearInterval(headlessTimer);
  headlessTimer = null;
  useRing(null);
  setLock(null);
}
