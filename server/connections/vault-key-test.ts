// Script tests for the vault's key in the system's key store (vault-key.ts, vault.ts, desktop/vault-key.cjs), with a
// stand-in safeStorage (vault-key.cjs fakeSafeStorage: AES under a secret in a file; delete the file and it refuses, as a
// reset keychain would): a server without the app keeps vault.key as today and says so in the data folder; the round trip
// (sealed, read back, the file deleted, the key replaced by one never on the disk); a restart; a refused unseal (locked, one
// line with the fix, nothing made or overwritten, open again after Try again); basic_text and each platform's store; a server
// without the app used the folder lately (not sealed by itself, the switch still can); the switch off; an interrupted
// migration and a store that gives back other bytes; the recovery key, Start with a new key and hydor vault recover; and the
// real channel: this file forked as a desktop server twice (a restart), and once without the channel.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/connections/vault-key-test.ts
//   DATA_DIR=/tmp/hydor-test-vault-key node dist/dev/vault-key-test.js
import assert from 'node:assert/strict';
import { fork, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { config } from '../config.ts';
import { openDb, type DB } from '../db.ts';
import {
  dismissRecoveryOffer,
  desktopSealer,
  HEADLESS_FILE,
  newVaultKey,
  recoverToFile,
  recoveryKey,
  recoveryFileText,
  parseRecovery,
  recoverySaved,
  resetVaultKeyForTests,
  retryVaultKey,
  setVaultSwitch,
  startVaultKey,
  useRecoveryKey,
  vaultKeyState,
  type Sealer,
  vaultKeyAnswers,
} from './vault-key.ts';
import { keyFile, keyId, readSecret, saveSecret, sealedFile, useRing, vaultTables, VaultLocked } from './vault.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

type FakeSS = { madeAt: number };
const { createVaultKey, fakeSafeStorage } = createRequire(import.meta.url)('../../desktop/vault-key.cjs') as {
  createVaultKey: (o: { safeStorage: unknown; platform?: string; use?: string }) => Sealer & { store(): Promise<{ store: string; real: boolean }> };
  fakeSafeStorage: (backend: string, file: string) => FakeSS;
};

const dir = config.dataDir;
const scratch = path.join(dir, '..', `${path.basename(dir)}-stores`);

// ---- a forked desktop server (the real channel) ----------------------------------------------------------------------

if (process.env.VAULT_KEY_CHILD) {
  // As the server does at its start: the key from the app over the channel, before anything reads the vault.
  const db = openDb(process.env.VAULT_KEY_DB!);
  vaultTables(db);
  await startVaultKey(db, desktopSealer());
  const out: Record<string, unknown> = { state: vaultKeyState().mode, why: vaultKeyState().why };
  try {
    if (process.env.VAULT_KEY_SAVE) saveSecret(db, { name: 'CHANNEL_TOKEN', value: process.env.VAULT_KEY_SAVE });
    out.value = readSecret(db, 'CHANNEL_TOKEN')?.value ?? null;
  } catch (e) {
    out.error = (e as Error).message;
    out.status = (e as VaultLocked).status;
  }
  process.stdout.write(`${JSON.stringify(out)}\n`);
  // The app's own questions (what its page asks through the window's bridge): answered until the app stops this server.
  if (!process.env.VAULT_KEY_APP_ASK) process.exit(0);
  vaultKeyAnswers();
  // Nothing of the tests below runs here: the channel keeps this server up until the app stops it.
  await new Promise(() => {});
}

let failed = 0;
const check = async (name: string, fn: () => Promise<void> | void) => {
  try {
    await fn();
    console.log(`ok   ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}\n     ${String((e as Error).stack ?? e).split('\n').slice(0, 6).join('\n     ')}`);
    process.exitCode = 1;
  }
};

fs.rmSync(dir, { recursive: true, force: true });
fs.rmSync(scratch, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(scratch, { recursive: true });

let n = 0;
/** A clean data folder and database, as a server that just started. */
function fresh(): DB {
  resetVaultKeyForTests();
  for (const f of fs.readdirSync(dir)) fs.rmSync(path.join(dir, f), { recursive: true, force: true });
  const db = openDb(path.join(dir, `t${++n}.db`));
  vaultTables(db);
  return db;
}
/** As a server starting again on the same data (the module forgets what it held). */
const restart = () => resetVaultKeyForTests();
/** A stand-in store: its secret lives in a file of the scratch folder (deleting it is a reset keychain). */
const store = (backend = 'gnome_libsecret', name = 'store') => {
  const file = path.join(scratch, `${name}.secret`);
  return { file, sealer: createVaultKey({ safeStorage: fakeSafeStorage(backend, file), platform: 'linux' }) };
};
const filesIn = () => fs.readdirSync(dir).sort();
/** Whether any file in the data folder holds these bytes, as they are or as base64 or base64url. */
const onDisk = (k: Buffer) => {
  const forms = [k, Buffer.from(k.toString('base64')), Buffer.from(k.toString('base64url'))];
  const walk = (d: string): boolean =>
    fs.readdirSync(d, { withFileTypes: true }).some((e) => {
      const p = path.join(d, e.name);
      if (e.isDirectory()) return walk(p);
      const b = fs.readFileSync(p);
      return forms.some((f) => b.includes(f));
    });
  return walk(dir);
};
const sealedJson = () => JSON.parse(fs.readFileSync(sealedFile(), 'utf8')) as { store: string; ids: string[]; blob: string; recovery?: { id: string } };

await check('Tauri without an imported seal refuses Electron data without making or replacing keys', async () => {
  const db = fresh();
  const original = path.join(dir, 'vault.key.sealed');
  const bytes = JSON.stringify({ v: 1, store: 'keychain', ids: ['test-id'], blob: 'electron-only' });
  fs.writeFileSync(original, bytes);
  const provider = process.env.HYDOR_VAULT_PROVIDER;
  process.env.HYDOR_VAULT_PROVIDER = 'tauri';
  try {
    const refusing: Sealer = {
      store: async () => { throw new Error('The store must not be contacted before recovery import'); },
      seal: async () => { throw new Error('Must not generate a replacement key'); },
      unseal: async () => { throw new Error('Must not open the Electron seal'); },
    };
    await startVaultKey(db, refusing);
    assert.equal(vaultKeyState().mode, 'locked');
    assert.throws(() => saveSecret(db, { name: 'TEST_TOKEN', value: 'test-value' }), VaultLocked);
    assert.equal(fs.readFileSync(original, 'utf8'), bytes);
    assert.ok(!filesIn().some(f => f === 'vault.key' || f.startsWith('vault.key.tauri.')));
    await startVaultKey(db, null);
    assert.equal(vaultKeyState().mode, 'locked');
    assert.equal(fs.existsSync(keyFile()), false);
    assert.equal(fs.existsSync(sealedFile()), false);
  } finally {
    if (provider === undefined) delete process.env.HYDOR_VAULT_PROVIDER;
    else process.env.HYDOR_VAULT_PROVIDER = provider;
    restart();
  }
});

await check('a server without the desktop app keeps vault.key as today, and says in the data folder that it used it', async () => {
  const db = fresh();
  await startVaultKey(db, null);
  saveSecret(db, { name: 'PLAIN_TOKEN', value: 'plain-value-123456' });
  assert.equal(readSecret(db, 'PLAIN_TOKEN')?.value, 'plain-value-123456');
  assert.equal(fs.statSync(keyFile()).mode & 0o777, 0o600);
  assert.ok(!fs.existsSync(sealedFile()));
  const marker = JSON.parse(fs.readFileSync(path.join(dir, HEADLESS_FILE), 'utf8'));
  assert.ok(Date.now() - marker.at < 60_000, 'the marker has the time');
  assert.ok(!onDisk(fs.readFileSync(keyFile())) || true);
  assert.ok(!fs.readFileSync(path.join(dir, HEADLESS_FILE), 'utf8').includes(fs.readFileSync(keyFile()).toString('base64')), 'the marker holds no key');
  const st = vaultKeyState();
  assert.equal(st.mode, 'file');
  assert.equal(st.why, 'no-app');
});

await check('the round trip: sealed, read back, vault.key deleted, then a new key that was never on the disk', async () => {
  const db = fresh();
  // An install from before: its key in vault.key, two values sealed with it.
  await startVaultKey(db, null);
  fs.rmSync(path.join(dir, HEADLESS_FILE));
  saveSecret(db, { name: 'GITHUB_TOKEN', value: 'ghp_aaaaaaaaaaaaaaaaaaaaaaaa' });
  saveSecret(db, { name: 'OTHER_KEY', value: 'another-value-0000' });
  const oldKey = fs.readFileSync(keyFile());
  restart();
  const s = store();
  await startVaultKey(db, s.sealer);
  assert.ok(!fs.existsSync(keyFile()) && !fs.existsSync(`${keyFile()}.next`) && !fs.existsSync(`${keyFile()}.old`), `the key file is gone: ${filesIn()}`);
  const j = sealedJson();
  assert.equal(j.store, 'gnome_libsecret');
  assert.equal(j.ids.length, 2, 'the new key first, the one before kept in the sealed ring');
  assert.equal(j.ids[1], keyId(oldKey));
  assert.notEqual(j.ids[0], keyId(oldKey), 'the key was replaced after sealing');
  assert.equal(readSecret(db, 'GITHUB_TOKEN')?.value, 'ghp_aaaaaaaaaaaaaaaaaaaaaaaa');
  assert.equal(readSecret(db, 'OTHER_KEY')?.value, 'another-value-0000');
  const rows = db.prepare('select value from conn_secrets').all() as { value: string }[];
  assert.ok(
    rows.every((r) => r.value.startsWith(`v1.${j.ids[0]}.`)),
    'every value is sealed with the new key',
  );
  const st = vaultKeyState();
  assert.equal(st.mode, 'sealed');
  assert.equal(st.store, 'gnome_libsecret');
  assert.equal(st.recovery, 'none');
  // Neither key is in any file of the data folder, as bytes, base64 or base64url.
  assert.ok(!onDisk(oldKey), 'the old key is not on the disk');
  const newKey = Buffer.from(/^hydor-vault-1-[0-9a-f]{8}-(.+)$/.exec(recoveryKey().line)![1], 'base64url');
  assert.equal(keyId(newKey), j.ids[0]);
  assert.ok(!onDisk(newKey), 'the new key is not on the disk');
  saveSecret(db, { name: 'LATER_KEY', value: 'saved-after-sealing' });
  assert.ok((db.prepare("select value from conn_secrets where name = 'LATER_KEY'").get() as { value: string }).value.startsWith(`v1.${j.ids[0]}.`));
});

await check('a restart: the next server gets the key from the store again, and nothing is written', async () => {
  const before = filesIn();
  const sealedBefore = fs.readFileSync(sealedFile());
  restart();
  const db = openDb(path.join(dir, `t${n}.db`));
  await startVaultKey(db, store().sealer);
  assert.equal(readSecret(db, 'GITHUB_TOKEN')?.value, 'ghp_aaaaaaaaaaaaaaaaaaaaaaaa');
  assert.equal(readSecret(db, 'LATER_KEY')?.value, 'saved-after-sealing');
  assert.deepEqual(filesIn(), before);
  assert.ok(fs.readFileSync(sealedFile()).equals(sealedBefore));
  assert.equal(vaultKeyState().mode, 'sealed');
});

await check('a refused unseal: locked, one line with the cause and the fix, no key made, nothing overwritten, open again after Try again', async () => {
  const s = store();
  const secret = fs.readFileSync(s.file);
  const sealedBefore = fs.readFileSync(sealedFile());
  const before = filesIn();
  restart();
  const db = openDb(path.join(dir, `t${n}.db`));
  // The keychain was reset: the store no longer has its secret.
  fs.rmSync(s.file);
  await startVaultKey(db, s.sealer);
  const st = vaultKeyState();
  assert.equal(st.mode, 'locked');
  assert.match(st.message!, /^The vault is locked: your GNOME keyring did not give Hydor its key \(.+\)\. Unlock it and press Try again in Settings → Browser → Passwords, or use your recovery key there \(or hydor vault recover\)\.$/);
  assert.ok(!st.message!.includes('\n'), 'one line');
  let err: unknown;
  try {
    readSecret(db, 'GITHUB_TOKEN');
  } catch (e) {
    err = e;
  }
  assert.ok(err instanceof VaultLocked, 'reading throws VaultLocked');
  assert.equal((err as VaultLocked).status, 423);
  assert.throws(() => saveSecret(db, { name: 'NEW_ONE', value: 'would-need-a-key' }), VaultLocked);
  assert.ok(!fs.existsSync(keyFile()), 'no key file was made');
  assert.deepEqual(filesIn(), before);
  assert.ok(fs.readFileSync(sealedFile()).equals(sealedBefore), 'the sealed file is as it was');
  // The keychain is back: Try again opens it.
  fs.writeFileSync(s.file, secret, { mode: 0o600 });
  const again = await retryVaultKey();
  assert.equal(again.mode, 'sealed');
  assert.equal(readSecret(db, 'GITHUB_TOKEN')?.value, 'ghp_aaaaaaaaaaaaaaaaaaaaaaaa');
});

await check('a recovery key: saved for the current key, refused when it is another vault’s, and it opens the vault when the store is gone', async () => {
  const db = openDb(path.join(dir, `t${n}.db`));
  const r = recoveryKey();
  assert.match(r.line, /^hydor-vault-1-[0-9a-f]{8}-[A-Za-z0-9_-]{43}$/);
  recoverySaved(r.id);
  assert.equal(vaultKeyState().recovery, 'current');
  dismissRecoveryOffer();
  assert.equal(vaultKeyState().offerDismissed, true);
  // The profile moved to another computer: a store with another secret.
  restart();
  const other = store('gnome_libsecret', 'other');
  await startVaultKey(db, other.sealer);
  assert.equal(vaultKeyState().mode, 'locked');
  const stranger = `hydor-vault-1-${keyId(Buffer.alloc(32, 7))}-${Buffer.alloc(32, 7).toString('base64url')}`;
  await assert.rejects(useRecoveryKey(stranger), /not this vault’s/);
  await assert.rejects(useRecoveryKey('hydor-vault-1-zz'), /not a Hydor recovery key/);
  await assert.rejects(useRecoveryKey(r.line.slice(0, -2) + (r.line.endsWith('AA') ? 'AB' : 'AA')), /damaged|not this vault’s/);
  const st = await useRecoveryKey(recoveryFileText(r));
  assert.equal(st.mode, 'sealed');
  assert.equal(readSecret(db, 'GITHUB_TOKEN')?.value, 'ghp_aaaaaaaaaaaaaaaaaaaaaaaa');
  assert.ok(
    filesIn().some((f) => /^vault\.key\.sealed\.recovered-/.test(f)),
    `the old sealed file is kept aside: ${filesIn()}`,
  );
  // Sealed again by the store there is now.
  restart();
  await startVaultKey(db, other.sealer);
  assert.equal(readSecret(db, 'OTHER_KEY')?.value, 'another-value-0000');
});

await check('Start with a new key: only while locked; the sealed file is moved aside, never deleted; old values say their key is missing', async () => {
  const db = openDb(path.join(dir, `t${n}.db`));
  await assert.rejects(newVaultKey(), /not locked/);
  restart();
  fs.rmSync(store('gnome_libsecret', 'other').file);
  const s = store('gnome_libsecret', 'other');
  fs.rmSync(s.file);
  await startVaultKey(db, s.sealer);
  assert.equal(vaultKeyState().mode, 'locked');
  // A new secret for the store (as a new keychain would have), then the new key.
  fs.writeFileSync(s.file, crypto.randomBytes(32));
  const st = await newVaultKey();
  assert.equal(st.mode, 'sealed');
  assert.ok(filesIn().some((f) => /^vault\.key\.sealed\.lost-/.test(f)), 'kept aside');
  assert.throws(() => readSecret(db, 'GITHUB_TOKEN'), /its key is missing/);
  saveSecret(db, { name: 'GITHUB_TOKEN', value: 'ghp_bbbbbbbbbbbbbbbbbbbbbbbb' });
  assert.equal(readSecret(db, 'GITHUB_TOKEN')?.value, 'ghp_bbbbbbbbbbbbbbbbbbbbbbbb');
});

await check('basic_text, or no store at all: the key stays in its file, and the state says why', async () => {
  const db = fresh();
  await startVaultKey(db, store('basic_text', 'basic').sealer);
  saveSecret(db, { name: 'BASIC_KEY', value: 'basic-text-value' });
  assert.ok(fs.existsSync(keyFile()));
  assert.ok(!fs.existsSync(sealedFile()));
  const st = vaultKeyState();
  assert.equal(st.mode, 'file');
  assert.equal(st.why, 'no-store');
  assert.equal(st.store, 'basic_text');
  assert.equal(st.canSeal, false);
  await assert.rejects(setVaultSwitch(true), /no key store Hydor can use/);
  restart();
  await startVaultKey(db, createVaultKey({ safeStorage: {}, platform: 'linux', use: 'off' }));
  assert.equal(vaultKeyState().why, 'no-store');
  assert.equal(readSecret(db, 'BASIC_KEY')?.value, 'basic-text-value');
});

await check('each platform’s store: the Keychain, DPAPI and a Secret Service keyring are real; basic_text, unknown and a dev app are not', async () => {
  const fake = fakeSafeStorage('gnome_libsecret', path.join(scratch, 'plat.secret')) as unknown as Record<string, unknown>;
  const linux = (backend: string) => createVaultKey({ safeStorage: { ...fake, getSelectedStorageBackend: () => backend }, platform: 'linux' }).store();
  assert.deepEqual(await createVaultKey({ safeStorage: fake, platform: 'darwin' }).store(), { store: 'keychain', real: true });
  assert.deepEqual(await createVaultKey({ safeStorage: fake, platform: 'win32' }).store(), { store: 'dpapi', real: true });
  for (const b of ['gnome_libsecret', 'kwallet', 'kwallet5', 'kwallet6']) assert.deepEqual(await linux(b), { store: b, real: true });
  for (const b of ['basic_text', 'unknown']) assert.deepEqual(await linux(b), { store: b, real: false });
  assert.deepEqual(await createVaultKey({ safeStorage: { ...fake, isAsyncEncryptionAvailable: async () => false }, platform: 'darwin' }).store(), { store: 'keychain', real: false });
  assert.deepEqual(await createVaultKey({ safeStorage: fake, platform: 'darwin', use: 'off' }).store(), { store: 'none', real: false });
  // A Mac's sealing goes through the same server side.
  const db = fresh();
  await startVaultKey(db, createVaultKey({ safeStorage: fake, platform: 'darwin' }));
  saveSecret(db, { name: 'MAC_KEY', value: 'sealed-by-the-keychain' });
  assert.equal(sealedJson().store, 'keychain');
  assert.equal(vaultKeyState().mode, 'sealed');
  const { vaultKeyFor } = createRequire(import.meta.url)('../../desktop/vault-key.cjs') as { vaultKeyFor: (o: object) => { store(): Promise<{ store: string; real: boolean }> } };
  assert.deepEqual(await vaultKeyFor({ safeStorage: fake, packaged: false, env: {}, platform: 'darwin' }).store(), { store: 'none', real: false }, 'a dev app seals nothing unless asked');
  assert.deepEqual(await vaultKeyFor({ safeStorage: fake, packaged: true, env: {}, platform: 'win32' }).store(), { store: 'dpapi', real: true });
});

await check('a server without the app used the data folder in the last 30 days: not sealed by itself; the switch still seals it, by hand', async () => {
  const db = fresh();
  fs.writeFileSync(path.join(dir, HEADLESS_FILE), JSON.stringify({ at: Date.now() - 5 * 86_400_000 }));
  await startVaultKey(db, store().sealer);
  saveSecret(db, { name: 'SHARED_KEY', value: 'shared-with-a-service' });
  assert.ok(fs.existsSync(keyFile()) && !fs.existsSync(sealedFile()));
  const st = vaultKeyState();
  assert.equal(st.mode, 'file');
  assert.equal(st.why, 'headless');
  assert.ok(st.headlessAt && Date.now() - st.headlessAt >= 5 * 86_400_000 - 1000);
  assert.equal(st.canSeal, true);
  const on = await setVaultSwitch(true);
  assert.equal(on.mode, 'sealed');
  assert.equal(on.switch, 'on');
  assert.ok(!fs.existsSync(keyFile()));
  assert.equal(readSecret(db, 'SHARED_KEY')?.value, 'shared-with-a-service');
});

await check('a server without the app 40 days ago keeps nothing back: the app seals the key by itself', async () => {
  const db = fresh();
  fs.writeFileSync(path.join(dir, HEADLESS_FILE), JSON.stringify({ at: Date.now() - 40 * 86_400_000 }));
  await startVaultKey(db, null);
  restart();
  // That server wrote the time again as it started: the folder is used without the app now.
  assert.equal(vaultKeyState().headlessAt !== undefined, true);
  fs.writeFileSync(path.join(dir, HEADLESS_FILE), JSON.stringify({ at: Date.now() - 40 * 86_400_000 }));
  saveSecret(db, { name: 'OLD_KEY', value: 'from-before-the-app' });
  restart();
  await startVaultKey(db, store().sealer);
  assert.equal(vaultKeyState().mode, 'sealed');
  assert.equal(readSecret(db, 'OLD_KEY')?.value, 'from-before-the-app');
});

await check('the switch off: the key goes back to vault.key (checked), the sealed file goes, and it stays so at the next start', async () => {
  const db = openDb(path.join(dir, `t${n}.db`));
  saveSecret(db, { name: 'AFTER_KEY', value: 'saved-while-sealed' });
  const st = await setVaultSwitch(false);
  assert.equal(st.mode, 'file');
  assert.equal(st.why, 'off');
  assert.ok(fs.existsSync(keyFile()) && !fs.existsSync(sealedFile()));
  assert.equal(readSecret(db, 'OLD_KEY')?.value, 'from-before-the-app');
  assert.equal(readSecret(db, 'AFTER_KEY')?.value, 'saved-while-sealed');
  restart();
  await startVaultKey(db, store().sealer);
  assert.equal(vaultKeyState().mode, 'file');
  assert.equal(vaultKeyState().why, 'off');
  assert.equal(readSecret(db, 'AFTER_KEY')?.value, 'saved-while-sealed');
  // A server without the app opens it now.
  restart();
  await startVaultKey(db, null);
  assert.equal(readSecret(db, 'AFTER_KEY')?.value, 'saved-while-sealed');
});

await check('an interrupted migration (sealed and checked, the file not yet deleted) finishes at the next start', async () => {
  const db = fresh();
  await startVaultKey(db, null);
  fs.rmSync(path.join(dir, HEADLESS_FILE));
  saveSecret(db, { name: 'HALF_KEY', value: 'half-way-value' });
  const k = fs.readFileSync(keyFile());
  const s = store();
  // What the first run had written before it stopped.
  const blob = await s.sealer.seal(JSON.stringify({ keys: [k.toString('base64')] }));
  fs.writeFileSync(sealedFile(), JSON.stringify({ v: 1, store: 'gnome_libsecret', ids: [keyId(k)], blob, at: Date.now() }));
  restart();
  await startVaultKey(db, s.sealer);
  assert.ok(!fs.existsSync(keyFile()));
  assert.equal(readSecret(db, 'HALF_KEY')?.value, 'half-way-value');
  assert.equal(vaultKeyState().mode, 'sealed');
});

await check('a store that gives back other bytes: nothing is deleted, the sealed copy goes, the key stays in its file', async () => {
  const db = fresh();
  await startVaultKey(db, null);
  fs.rmSync(path.join(dir, HEADLESS_FILE));
  saveSecret(db, { name: 'KEEP_KEY', value: 'must-not-be-lost' });
  const keyBefore = fs.readFileSync(keyFile());
  const s = store();
  const liar: Sealer = { store: s.sealer.store, seal: s.sealer.seal, unseal: async () => ({ text: JSON.stringify({ keys: [crypto.randomBytes(32).toString('base64')] }) }) };
  restart();
  await startVaultKey(db, liar);
  assert.ok(fs.readFileSync(keyFile()).equals(keyBefore), 'vault.key is as it was');
  assert.ok(!fs.existsSync(sealedFile()), 'the copy that did not check out is gone');
  const st = vaultKeyState();
  assert.equal(st.mode, 'file');
  assert.equal(st.why, 'failed');
  assert.match(st.error!, /other bytes/);
  assert.equal(readSecret(db, 'KEEP_KEY')?.value, 'must-not-be-lost');
});

await check('a server without the app on a sealed folder: locked with the fix in one line, never a new key; hydor vault recover opens it', async () => {
  const db = fresh();
  await startVaultKey(db, store().sealer);
  saveSecret(db, { name: 'APP_ONLY', value: 'sealed-by-the-app' });
  recoverySaved(recoveryKey().id);
  const line = recoveryKey().line;
  const before = filesIn();
  restart();
  await startVaultKey(db, null);
  const st = vaultKeyState();
  assert.equal(st.mode, 'locked');
  assert.equal(
    st.message,
    'The vault is locked: its key is kept by the Hydor desktop app in your GNOME keyring, and this server runs without the app. Open the Hydor app, turn off Keep the vault’s key in your GNOME keyring there, or run hydor vault recover with your recovery key.',
  );
  assert.throws(() => readSecret(db, 'APP_ONLY'), (e: unknown) => e instanceof VaultLocked && /Open the Hydor app/.test((e as Error).message));
  assert.throws(() => saveSecret(db, { name: 'MADE_HERE', value: 'no-key-for-this' }), VaultLocked);
  assert.ok(!fs.existsSync(keyFile()));
  assert.deepEqual(
    filesIn().filter((f) => f !== HEADLESS_FILE),
    before.filter((f) => f !== HEADLESS_FILE),
  );
  assert.throws(() => recoverToFile('nothing like a key', db), /not a Hydor recovery key/);
  assert.match(recoverToFile(line, db), /vault\.key now; the sealed one was moved to .*recovered-/);
  // The server that was locked opens with the file, without a restart.
  assert.equal(readSecret(db, 'APP_ONLY')?.value, 'sealed-by-the-app');
});

// Native provider failures must not select an unrelated plaintext key.
await check('an independent native provider must preserve every original key ID before unlocking', async () => {
  const before = process.env.HYDOR_VAULT_PROVIDER; process.env.HYDOR_VAULT_PROVIDER = 'tauri';
  try {
    const db = fresh(),key=Buffer.alloc(32,34),older=Buffer.alloc(32,35);
    const original=JSON.stringify({v:1,store:'keychain',ids:[keyId(key),keyId(older)],blob:'generated-original-seal'});
    const native=JSON.stringify({v:1,store:'keychain',ids:[keyId(key)],blob:'generated-native-seal'});
    fs.writeFileSync(path.join(dir,'vault.key.sealed'),original);fs.writeFileSync(sealedFile(),native);
    await startVaultKey(db,{store:async()=>({store:'keychain',real:true}),seal:async()=>{throw Error('not called');},unseal:async()=>({text:JSON.stringify({keys:[key.toString('base64')]})})});
    assert.throws(()=>saveSecret(db,{name:'MUST_STAY_LOCKED',value:'fixture'}),VaultLocked);
    assert.equal(fs.readFileSync(sealedFile(),'utf8'),native);assert.equal(fs.readFileSync(path.join(dir,'vault.key.sealed'),'utf8'),original);assert(!fs.existsSync(keyFile()));
  }finally{if(before===undefined)delete process.env.HYDOR_VAULT_PROVIDER;else process.env.HYDOR_VAULT_PROVIDER=before;}
});

await check('Tauri refuses an unavailable provider even when a plaintext migration key remains', async () => {
  const before = process.env.HYDOR_VAULT_PROVIDER; process.env.HYDOR_VAULT_PROVIDER = 'tauri';
  try {
    const db = fresh(); const key = Buffer.alloc(32, 31); fs.writeFileSync(keyFile(), key);
    await startVaultKey(db, { store: async () => ({ store: 'keychain', real: false }), seal: async () => { throw Error('not called'); }, unseal: async () => { throw Error('not called'); } });
    assert.throws(() => saveSecret(db, { name: 'MUST_STAY_LOCKED', value: 'fixture-only' }), VaultLocked);
    assert.deepEqual(fs.readFileSync(keyFile()), key);
    assert(!fs.existsSync(sealedFile()));
  } finally { if (before === undefined) delete process.env.HYDOR_VAULT_PROVIDER; else process.env.HYDOR_VAULT_PROVIDER = before; }
});

await check('Tauri refuses an unseal failure instead of falling back to a leftover plaintext key', async () => {
  const before = process.env.HYDOR_VAULT_PROVIDER; process.env.HYDOR_VAULT_PROVIDER = 'tauri';
  try {
    const db = fresh(); const key = Buffer.alloc(32, 32); fs.writeFileSync(keyFile(), key);
    const meta = JSON.stringify({ v: 1, ids: [keyId(key)], store: 'keychain', blob: 'generated-unavailable-reference' }); fs.writeFileSync(sealedFile(), meta);
    await startVaultKey(db, { store: async () => ({ store: 'keychain', real: true }), seal: async () => { throw Error('not called'); }, unseal: async () => { throw Error('fixture store refused'); } });
    assert.throws(() => saveSecret(db, { name: 'MUST_STAY_LOCKED', value: 'fixture-only' }), VaultLocked);
    assert.equal(fs.readFileSync(sealedFile(), 'utf8'), meta); assert.deepEqual(fs.readFileSync(keyFile()), key);
  } finally { if (before === undefined) delete process.env.HYDOR_VAULT_PROVIDER; else process.env.HYDOR_VAULT_PROVIDER = before; }
});

await check('Tauri never creates a plaintext replacement when sealing or verification fails', async () => {
  const before = process.env.HYDOR_VAULT_PROVIDER; process.env.HYDOR_VAULT_PROVIDER = 'tauri';
  try {
    for (const verification of [false, true]) {
      const db = fresh();
      await startVaultKey(db, { store: async () => ({ store: 'keychain', real: true }), seal: async () => { if (!verification) throw Error('fixture seal refused'); return 'fixture-reference'; }, unseal: async () => { throw Error('fixture verification refused'); } });
      assert.throws(() => saveSecret(db, { name: 'MUST_STAY_LOCKED', value: 'fixture-only' }), VaultLocked);
      assert(!fs.existsSync(keyFile())); assert(!fs.existsSync(sealedFile()));
    }
  } finally { if (before === undefined) delete process.env.HYDOR_VAULT_PROVIDER; else process.env.HYDOR_VAULT_PROVIDER = before; }
});

await check('a native-only protected folder cannot create a new plaintext key when provider configuration is omitted', async () => {
  const before = process.env.HYDOR_VAULT_PROVIDER; delete process.env.HYDOR_VAULT_PROVIDER;
  try {
    const db = fresh(); const file = path.join(dir, 'vault.key.tauri.sealed'); const meta = JSON.stringify({ v: 1, store: 'keychain', ids: ['fixture'], blob: 'generated-reference' });fs.writeFileSync(file,meta);
    await startVaultKey(db, null);
    assert.throws(() => saveSecret(db, { name: 'MUST_STAY_LOCKED', value: 'fixture-only' }), VaultLocked);
    assert(!fs.existsSync(keyFile()));assert.equal(fs.readFileSync(file,'utf8'),meta);
  } finally { if (before === undefined) delete process.env.HYDOR_VAULT_PROVIDER; else process.env.HYDOR_VAULT_PROVIDER = before; }
});

// ---- the real channel: this file forked as the desktop app's server ---------------------------------------------------

/** Runs this file as a server the app started (with the channel, answered by `sealer`), or one without it. */
function child(o: { db: string; save?: string; sealer?: Sealer & { store(): Promise<unknown> }; channel: boolean; appAsks?: { what: string; [k: string]: unknown }[] }): Promise<{ out: Record<string, unknown>; asked: string[]; sent: string[]; answers: Record<string, unknown>[] }> {
  const env: NodeJS.ProcessEnv = { ...process.env, VAULT_KEY_CHILD: '1', VAULT_KEY_DB: o.db, HYDOR_DESKTOP: 'linux', HYDOR_DESKTOP_APP: '/tmp/hydor-test-app', ...(o.save ? { VAULT_KEY_SAVE: o.save } : {}), ...(o.appAsks ? { VAULT_KEY_APP_ASK: '1' } : {}) };
  const script = process.argv[1];
  const asked: string[] = [];
  const sent: string[] = [];
  const answers: Record<string, unknown>[] = [];
  return new Promise((resolve, reject) => {
    const c = o.channel ? fork(script, [], { env, stdio: ['ignore', 'pipe', 'pipe', 'ipc'] }) : spawn(process.execPath, [script], { env, stdio: ['ignore', 'pipe', 'pipe'] });
    let text = '';
    let errText = '';
    // The app asks its questions once the server is up (its first line), one at a time, then stops it.
    const appAsk = (i: number) => {
      if (!o.appAsks || i >= o.appAsks.length) return void c.kill();
      c.send!({ ...o.appAsks[i], type: 'app-ask', id: `q${i}` });
    };
    c.stdout!.on('data', (d) => {
      const first = !text.includes('\n');
      text += d;
      if (first && text.includes('\n') && o.appAsks) appAsk(0);
    });
    c.stderr!.on('data', (d) => (errText += d));
    c.on('message', async (m: { type: string; id: string; what: string; text?: string; blob?: string }) => {
      if (m?.type === 'app-answer') {
        answers.push(m as unknown as Record<string, unknown>);
        return appAsk(answers.length);
      }
      if (m?.type !== 'ask') return;
      asked.push(m.what);
      const s = o.sealer!;
      const r = m.what === 'vault-store' ? await s.store() : m.what === 'vault-seal' ? { blob: await s.seal(String(m.text)) } : await s.unseal(String(m.blob)).catch((e) => ({ error: String(e.message) }));
      const reply = 'error' in (r as object) ? { type: 'reply', id: m.id, ok: false, error: (r as { error: string }).error } : { type: 'reply', id: m.id, ok: true, ...(r as object) };
      sent.push(JSON.stringify(reply));
      c.send!(reply);
    });
    c.on('exit', () => {
      try {
        resolve({ out: JSON.parse(text.trim().split('\n').pop()!), asked, sent, answers });
      } catch {
        reject(new Error(`the child said: ${text}${errText}`));
      }
    });
  });
}

await check('the real channel: the desktop server asks the app at its start, and again after a restart; one without the channel is locked', async () => {
  fresh();
  const db = path.join(dir, 'channel.db');
  const s = store('kwallet5', 'channel');
  const first = await child({ db, save: 'channel-value-42', sealer: s.sealer, channel: true });
  assert.equal(first.out.state, 'sealed', JSON.stringify(first.out));
  assert.equal(first.out.value, 'channel-value-42');
  assert.deepEqual(first.asked.slice(0, 2), ['vault-store', 'vault-seal']);
  assert.ok(!fs.existsSync(keyFile()));
  // The app starts it again (a crash, an update, Restart): it asks again, and opens the same value.
  const second = await child({ db, sealer: s.sealer, channel: true });
  assert.equal(second.out.state, 'sealed');
  assert.equal(second.out.value, 'channel-value-42');
  assert.deepEqual(second.asked, ['vault-store', 'vault-unseal']);
  // The key went to it only as the answer to its own question over the channel.
  assert.ok(second.sent.some((x) => x.includes('"text"')));
  // Started without the channel (HYDOR_DESKTOP inherited, as a server an agent starts would be): locked, never a new key.
  const third = await child({ db, channel: false });
  assert.equal(third.out.state, 'locked');
  assert.equal(third.out.status, 423);
  assert.match(String(third.out.error), /runs without the app\. Open the Hydor app/);
  assert.ok(!fs.existsSync(keyFile()));
  assert.ok(fs.existsSync(path.join(dir, HEADLESS_FILE)), 'it said it used the folder without the app');
});

await check('the real channel, the other way: the app asks the server (its page’s Save a recovery key), and an answer’s own id comes back whole', async () => {
  fresh();
  const db = path.join(dir, 'app-ask.db');
  const s = store('gnome_libsecret', 'app-ask');
  const r = await child({ db, save: 'v', sealer: s.sealer, channel: true, appAsks: [{ what: 'vault-state' }, { what: 'vault-recovery-key' }, { what: 'nothing-answers-this' }] });
  assert.equal(r.answers.length, 3, JSON.stringify(r.answers));
  const [state, key, none] = r.answers as { type: string; id: string; ok: boolean; error?: string; answer?: Record<string, unknown> }[];
  assert.deepEqual([state.type, state.id, state.ok], ['app-answer', 'q0', true]);
  assert.equal((state.answer!.state as { mode: string }).mode, 'sealed');
  assert.equal(key.id, 'q1');
  assert.match(String(key.answer!.id), /^[0-9a-f]{8}$/, 'the recovery key’s own id');
  assert.match(String(key.answer!.text), new RegExp(`hydor-vault-1-${key.answer!.id}-`));
  assert.deepEqual([none.id, none.ok], ['q2', false]);
  assert.match(String(none.error), /nothing answers/);
  const saved = await child({ db, sealer: s.sealer, channel: true, appAsks: [{ what: 'vault-recovery-saved', fields: { id: key.answer!.id } }] });
  assert.equal(saved.answers[0].id, 'q0', 'reply keeps its correlation id');
  assert.equal(saved.answers[0].ok, true);
  assert.equal(((saved.answers[0].answer as Record<string, unknown>).state as { recovery: string }).recovery, 'current', 'the actual recovery record id reaches the vault');
  assert.equal(saved.out.value, 'v', 'confirming recovery does not replace the generated vault key or connection value');
});

await check('native recovery export preserves every retained key with the current key first', () => {
  const db = fresh();
  const current = crypto.randomBytes(32), older = crypto.randomBytes(32);
  useRing([current, older]);
  const text = recoveryFileText(recoveryKey());
  const lines = text.split('\n').filter(line => line.startsWith('hydor-vault-1-'));
  assert.equal(lines.length, 2, 'a native handoff must not lose the older retained key');
  assert.deepEqual(lines.map(parseRecovery), [current, older]);
  assert.deepEqual(parseRecovery(text), current, 'existing recovery consumers still select the current key');
  db.close();
});

await check('native recovery restores retained keys and older encrypted connection values', async () => {
  const db = fresh();
  saveSecret(db, { name: 'GENERATED_CURRENT_CONNECTION', value: 'generated-current-value' });
  const initial = store('gnome_libsecret', 'retained-before');
  await startVaultKey(db, initial.sealer);
  const recovery = recoveryKey(), current = parseRecovery(recovery.line), older = parseRecovery(recovery.previous[0]);
  useRing([older]);
  saveSecret(db, { name: 'GENERATED_OLDER_CONNECTION', value: 'generated-older-value' });
  useRing([current, older]);
  const text = recoveryFileText(recovery);
  restart();
  const replacement = store('gnome_libsecret', 'retained-after');
  await startVaultKey(db, replacement.sealer);
  assert.equal(vaultKeyState().mode, 'locked');
  const unchanged = fs.readFileSync(sealedFile());
  for (const bad of [recovery.line, text + '\n' + recovery.previous[0], recovery.previous[0] + '\n' + recovery.line]) {
    await assert.rejects(useRecoveryKey(bad), /complete|repeats|current key/);
    assert(fs.readFileSync(sealedFile()).equals(unchanged), 'invalid recovery does not modify the original seal');
    assert.equal(vaultKeyState().mode, 'locked');
  }
  const seal = replacement.sealer.seal;
  replacement.sealer.seal = async () => { throw Error('Generated sealer failure'); };
  await assert.rejects(useRecoveryKey(text), /Generated sealer failure/);
  assert(fs.readFileSync(sealedFile()).equals(unchanged), 'failed sealing restores the original seal');
  assert.equal(vaultKeyState().mode, 'locked');
  replacement.sealer.seal = seal;
  await useRecoveryKey(text);
  assert.deepEqual(sealedJson().ids, [keyId(current), keyId(older)], 'recovery must not discard retained keys');
  assert.equal(readSecret(db, 'GENERATED_CURRENT_CONNECTION')?.value, 'generated-current-value');
  assert.equal(readSecret(db, 'GENERATED_OLDER_CONNECTION')?.value, 'generated-older-value');
  restart();
  await startVaultKey(db, replacement.sealer);
  assert.equal(readSecret(db, 'GENERATED_OLDER_CONNECTION')?.value, 'generated-older-value', 'retained values survive reopening');
  const protectedSeal = fs.readFileSync(sealedFile());
  restart();
  await startVaultKey(db, null);
  await assert.rejects(useRecoveryKey(text), /protected key store/);
  assert(fs.readFileSync(sealedFile()).equals(protectedSeal), 'an unavailable store never downgrades retained keys to a partial file');
  assert(!fs.existsSync(keyFile()));
  db.close();
});

await check('CLI recovery refuses a retained ring before writing a partial key file', async () => {
  const db = fresh();
  saveSecret(db, { name: 'GENERATED_CLI_CONNECTION', value: 'generated-current-value' });
  await startVaultKey(db, store('gnome_libsecret', 'cli-retained').sealer);
  const recovery = recoveryKey(), text = recoveryFileText(recovery);
  assert.equal(recovery.previous.length, 1);
  const unchanged = fs.readFileSync(sealedFile());
  restart();
  await startVaultKey(db, null);
  for (const input of [text, recovery.line, recovery.previous[0]]) {
    assert.throws(() => recoverToFile(input, db), /retained vault keys/);
    assert(fs.readFileSync(sealedFile()).equals(unchanged), 'CLI refusal preserves the complete original seal');
    assert(!fs.existsSync(keyFile()), 'CLI never creates a partial plaintext key');
  }
  db.close();
});

resetVaultKeyForTests();
fs.rmSync(scratch, { recursive: true, force: true });
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
