// Script tests for your saved sign-ins (logins.ts): sealed in their table, each value bound to its row and column; what
// the bar asks once a sign-in goes through (save, update, the same, never for this site, the setting off, a page that is
// not https); a sign-in on this computer kept by its host and port; Agents may use it (the two vault keys made with the switch, changed with the password, deleted with the switch
// or the sign-in, for the site's host only, and nothing at all while it is off, as browser_act's typeSecret checks them);
// the routes (no password in any answer, an import only by the token the app was given, the breach check with a stand-in
// server, the vault's state and Try again); a locked vault (usernames hidden, not an error); and that agents are refused
// every route of it.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/browser/logins-test.ts
//   DATA_DIR=/tmp/hydor-test-logins node dist/dev/logins-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import crypto from 'node:crypto';
import Fastify from 'fastify';
import { domainAllowed, secretName } from '../../shared/connections.ts';
import type { ImportCounts, LoginView, PasswordsList } from '../../shared/passwords.ts';
import { config } from '../config.ts';
import { resetVaultKeyForTests, startVaultKey } from '../connections/vault-key.ts';
import { readSecret, sealedFile, setLock, unseal, vaultTables } from '../connections/vault.ts';
import { openDb } from '../db.ts';
import { askAsDesktop } from '../desktop.ts';
import type { Deps } from '../features/types.ts';
import { ruleFor } from '../guide/api.ts';
import { setBrowsingPrefs } from './browsing.ts';
import { checkSignin, fillable, listLogins, loginTables, originOf, passwordRoutes, readLogin, saveLogin, updateLogin, deleteLogin, addNever, removeNever, agentBase } from './logins.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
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

fs.rmSync(config.dataDir, { recursive: true, force: true });
fs.mkdirSync(config.dataDir, { recursive: true });
const db = openDb(path.join(config.dataDir, 'logins.db'));
vaultTables(db);
loginTables(db);
await startVaultKey(db, null);

await check('a sign-in is sealed in its table, each value bound to its row and its column', () => {
  const a = saveLogin(db, { url: 'https://shop.example/login', username: 'name@mail.com', password: 'correct horse battery', note: 'the shop' });
  const b = saveLogin(db, { url: 'https://other.example', username: 'me', password: 'another-secret-pw' });
  const raw = db.prepare('select * from browser_logins where id = ?').get(a.id) as Record<string, string>;
  for (const col of ['username', 'password', 'note']) assert.match(raw[col], /^v1\.[0-9a-f]{8}\./, `${col} is sealed`);
  assert.ok(!JSON.stringify(raw).includes('correct horse') && !JSON.stringify(raw).includes('name@mail.com'));
  assert.equal(raw.host, 'shop.example');
  assert.equal(raw.origin, 'https://shop.example');
  assert.equal(readLogin(db, a.id).password, 'correct horse battery');
  // Moved to another row, or to another column of its own row, a value does not open.
  const rawB = db.prepare('select * from browser_logins where id = ?').get(b.id) as Record<string, string>;
  assert.throws(() => unseal(rawB.password, `login:${a.id}:password`));
  assert.throws(() => unseal(raw.password, `login:${a.id}:username`));
  assert.equal(unseal(raw.password, `login:${a.id}:password`), 'correct horse battery');
  deleteLogin(db, b.id);
});

await check('what the bar asks: save, update, the same, never for this site, the setting off, and only https or this computer', () => {
  assert.deepEqual(checkSignin(db, { url: 'https://new.example/a', username: 'x', password: 'p1' }), { kind: 'save', host: 'new.example' });
  const same = checkSignin(db, { url: 'https://shop.example/account', username: 'name@mail.com', password: 'correct horse battery' });
  assert.equal(same.kind, 'same');
  const upd = checkSignin(db, { url: 'https://shop.example/', username: 'name@mail.com', password: 'a new one' });
  assert.equal(upd.kind, 'update');
  assert.ok(upd.id);
  assert.equal(checkSignin(db, { url: 'http://plain.example/', username: 'x', password: 'p' }).kind, 'off', 'not over plain http');
  assert.equal(checkSignin(db, { url: 'http://localhost:3000/login', username: 'x', password: 'p' }).kind, 'save', 'this computer is fine');
  addNever(db, 'new.example');
  assert.equal(checkSignin(db, { url: 'https://new.example/', username: 'x', password: 'p' }).kind, 'never');
  removeNever(db, 'new.example');
  assert.equal(checkSignin(db, { url: 'https://new.example/', username: 'x', password: 'p' }).kind, 'save');
  setBrowsingPrefs(db, { passwordsSave: false });
  assert.equal(checkSignin(db, { url: 'https://new.example/', username: 'x', password: 'p' }).kind, 'off');
  setBrowsingPrefs(db, { passwordsSave: true });
  // Saving the same site and username again replaces its password, and Update keeps one sign-in.
  saveLogin(db, { url: 'https://shop.example/', username: 'name@mail.com', password: 'a new one' });
  assert.equal(listLogins(db, 'shop.example').length, 1);
  assert.equal(readLogin(db, upd.id!).password, 'a new one');
  assert.equal(fillable('https://a.example'), true);
  assert.equal(fillable('http://127.0.0.1:8817'), true);
  assert.equal(fillable('http://a.example'), false);
  assert.deepEqual(originOf('Shop.Example:8443/x'), { origin: 'https://shop.example:8443', host: 'shop.example:8443' });
  assert.equal(originOf('android://abc@com.app/'), null);
});

await check('a sign-in on this computer belongs to its host and port: two local apps never share one; https on its own port is its host', () => {
  assert.deepEqual(originOf('http://localhost:3000/login'), { origin: 'http://localhost:3000', host: 'localhost:3000' });
  assert.deepEqual(originOf('http://127.0.0.1:8080/'), { origin: 'http://127.0.0.1:8080', host: '127.0.0.1:8080' });
  assert.deepEqual(originOf('http://[::1]:5173/'), { origin: 'http://[::1]:5173', host: '[::1]:5173' });
  assert.equal(originOf('http://localhost/')!.host, 'localhost', 'http on port 80 is the host alone');
  assert.equal(originOf('https://shop.example:443/a')!.host, 'shop.example', 'https on 443: nothing changes');
  const a = saveLogin(db, { url: 'http://localhost:3000/login', username: 'dev', password: 'three-thousand' });
  assert.equal(a.host, 'localhost:3000');
  // The same username on another port: a new sign-in to save, not the first one's (not "the same", not "update").
  assert.deepEqual(checkSignin(db, { url: 'http://localhost:4000/login', username: 'dev', password: 'three-thousand' }), { kind: 'save', host: 'localhost:4000' });
  assert.equal(checkSignin(db, { url: 'http://localhost:3000/', username: 'dev', password: 'three-thousand' }).kind, 'same');
  const b = saveLogin(db, { url: 'http://localhost:4000/login', username: 'dev', password: 'four-thousand' });
  assert.notEqual(a.id, b.id);
  assert.deepEqual(listLogins(db, 'localhost:3000').map((l) => l.id), [a.id]);
  assert.deepEqual(listLogins(db, 'localhost:4000').map((l) => l.id), [b.id]);
  assert.equal(listLogins(db, 'localhost').length, 0, 'nothing for the host without its port');
  assert.equal(readLogin(db, a.id).password, 'three-thousand');
  // Never for this site is for that port only.
  addNever(db, 'localhost:4000');
  assert.equal(checkSignin(db, { url: 'http://localhost:4000/', username: 'new', password: 'p' }).kind, 'never');
  assert.equal(checkSignin(db, { url: 'http://localhost:3000/', username: 'new', password: 'p' }).kind, 'save');
  removeNever(db, 'localhost:4000');
  deleteLogin(db, a.id);
  deleteLogin(db, b.id);
});

await check('Agents may use it: two keys for its host only, changed with the password, gone with the switch or the sign-in; nothing while off', () => {
  const l = listLogins(db, 'shop.example')[0];
  assert.equal(l.agent, false);
  assert.equal(readSecret(db, 'LOGIN_SHOP_EXAMPLE_PASSWORD'), null, 'no key while the switch is off');
  const on = updateLogin(db, l.id, { agent: true });
  assert.deepEqual(on.agentNames, { username: 'LOGIN_SHOP_EXAMPLE_USERNAME', password: 'LOGIN_SHOP_EXAMPLE_PASSWORD' });
  const pw = readSecret(db, 'LOGIN_SHOP_EXAMPLE_PASSWORD')!;
  assert.equal(pw.value, 'a new one');
  assert.deepEqual(pw.view.domains, ['shop.example']);
  assert.equal(pw.view.note, 'From your browser');
  assert.equal(readSecret(db, 'LOGIN_SHOP_EXAMPLE_USERNAME')!.value, 'name@mail.com');
  // browser_act's typeSecret: the key by name, then its hosts; https only (fillable above).
  const typed = (pageHost: string) => {
    const k = readSecret(db, secretName('LOGIN_SHOP_EXAMPLE_PASSWORD'));
    return !!k && domainAllowed(pageHost, k.view.domains);
  };
  assert.equal(typed('shop.example'), true);
  assert.equal(typed('evil.example'), false);
  assert.equal(typed('shop.example.evil.com'), false);
  // A new password changes the key.
  saveLogin(db, { id: l.id, password: 'changed again' });
  assert.equal(readSecret(db, 'LOGIN_SHOP_EXAMPLE_PASSWORD')!.value, 'changed again');
  // A second sign-in of the site gets names of its own.
  const two = saveLogin(db, { url: 'https://www.shop.example', username: 'second', password: 'second-pw' });
  assert.equal(agentBase(db, 'www.shop.example', two.id), 'LOGIN_SHOP_EXAMPLE_2');
  updateLogin(db, two.id, { agent: true });
  assert.equal(readSecret(db, 'LOGIN_SHOP_EXAMPLE_2_PASSWORD')!.value, 'second-pw');
  // Off: both keys go; typing is refused (no key of that name).
  updateLogin(db, l.id, { agent: false });
  assert.equal(readSecret(db, 'LOGIN_SHOP_EXAMPLE_PASSWORD'), null);
  assert.equal(readSecret(db, 'LOGIN_SHOP_EXAMPLE_USERNAME'), null);
  assert.equal(typed('shop.example'), false);
  // Deleting the sign-in takes its keys too.
  deleteLogin(db, two.id);
  assert.equal(readSecret(db, 'LOGIN_SHOP_EXAMPLE_2_PASSWORD'), null);
});

// ---- the routes ---------------------------------------------------------------------------------------------------------

const pwned = http.createServer((req, res) => {
  // The range for SHA-1("changed again") and padding lines with a count of 0.
  const prefix = String(req.url).split('/').pop();
  seen.push({ prefix: prefix!, padding: String(req.headers['add-padding']) });
  const sha = crypto.createHash('sha1').update('changed again').digest('hex').toUpperCase();
  const lines = ['0018A45C4D1DEF81644B54AB7F969B88D65:1', `${sha.slice(5)}:0`.replace(/:0$/, ':37'), 'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF:0'];
  // A password whose suffix is listed with 0 is padding, not a breach.
  const pad = crypto.createHash('sha1').update('only padding').digest('hex').toUpperCase();
  if (prefix === pad.slice(0, 5)) lines.push(`${pad.slice(5)}:0`);
  res.end(lines.join('\r\n'));
});
const seen: { prefix: string; padding: string }[] = [];
await new Promise<void>((r) => pwned.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${(pwned.address() as AddressInfo).port}/range/`;

const app = Fastify();
const told: unknown[] = [];
passwordRoutes({ app, db, broadcast: (m: unknown) => told.push(m), toSubscribers: () => {}, sessions: { summary: () => null }, publicBase: () => 'http://localhost' } as unknown as Deps, { breachBase: base });
await app.ready();
const call = async <T>(method: 'GET' | 'POST' | 'PATCH' | 'DELETE', url: string, payload?: unknown): Promise<{ status: number; body: T; raw: string }> => {
  const r = await app.inject({ method, url, ...(payload !== undefined ? { payload: payload as object } : {}) });
  return { status: r.statusCode, body: r.json() as T, raw: r.body };
};

await check('the list, notes and the switch over the routes: never a password in any answer', async () => {
  saveLogin(db, { url: 'https://only.example', username: 'pad', password: 'only padding' });
  const r = await call<PasswordsList>('GET', '/api/browser/browsing/passwords');
  assert.equal(r.status, 200);
  assert.ok(r.body.logins.length >= 2);
  for (const pw of ['changed again', 'only padding', 'a new one', 'correct horse battery']) assert.ok(!r.raw.includes(pw), `no password in the list (${pw})`);
  assert.equal(r.body.vault.mode, 'file');
  const shop = r.body.logins.find((l) => l.host === 'shop.example')!;
  assert.equal(shop.username, 'name@mail.com');
  const one = await call<PasswordsList>('GET', '/api/browser/browsing/passwords?host=shop.example');
  assert.deepEqual(
    one.body.logins.map((l) => l.host),
    ['shop.example'],
  );
  const noted = await call<{ login: LoginView }>('PATCH', `/api/browser/browsing/passwords/${shop.id}`, { note: 'my shop', agent: true });
  assert.equal(noted.body.login.note, 'my shop');
  assert.equal(noted.body.login.agent, true);
  assert.ok(!noted.raw.includes('changed again'));
  assert.equal((await call('PATCH', `/api/browser/browsing/passwords/${shop.id}`, { agent: 'yes' })).status, 400);
  assert.ok(told.some((m) => (m as { id?: string }).id === 'passwords'), 'pages hear that the list changed');
  const nev = await call<{ never: { host: string }[] }>('POST', '/api/browser/browsing/passwords/never', { host: 'Ads.Example' });
  assert.deepEqual(
    nev.body.never.map((n) => n.host),
    ['ads.example'],
  );
  assert.deepEqual((await call<{ never: unknown[] }>('DELETE', '/api/browser/browsing/passwords/never/ads.example')).body.never, []);
});

await check('Check for breaches: five characters of each SHA-1 go out with Add-Padding; padding lines with 0 are not breaches', async () => {
  const r = await call<{ results: { id: string; count: number }[] }>('POST', '/api/browser/browsing/passwords/breaches', {});
  assert.equal(r.status, 200);
  assert.ok(seen.length >= 2 && seen.every((s) => /^[0-9A-F]{5}$/.test(s.prefix) && s.padding === 'true'), JSON.stringify(seen));
  const list = listLogins(db);
  const shop = list.find((l) => l.host === 'shop.example')!;
  const pad = list.find((l) => l.host === 'only.example')!;
  assert.equal(r.body.results.find((x) => x.id === shop.id)!.count, 37);
  assert.equal(r.body.results.find((x) => x.id === pad.id)!.count, 0);
  assert.equal(shop.breached, 37);
  assert.ok(shop.checkedAt);
  assert.ok(!r.raw.includes('changed again'));
  // A new password forgets the check.
  saveLogin(db, { id: shop.id, password: 'changed again!' });
  assert.equal(listLogins(db, 'shop.example')[0].breached, undefined);
});

await check('the desktop app’s channel: check, save, fill and never; an import only by the token it was given', async () => {
  const k = await askAsDesktop('pw-check', { url: 'https://chan.example/x', username: 'u', password: 'pw-from-the-bar' });
  assert.equal(k.kind, 'save');
  const saved = (await askAsDesktop('pw-save', { url: 'https://chan.example/x', username: 'u', password: 'pw-from-the-bar' })) as { login: LoginView };
  const got = await askAsDesktop('pw-get', { id: saved.login.id, use: true });
  assert.equal(got.password, 'pw-from-the-bar');
  assert.equal(got.host, 'chan.example');
  assert.ok(listLogins(db, 'chan.example')[0].usedAt);
  await askAsDesktop('pw-never', { host: 'nag.example' });
  assert.equal(checkSignin(db, { url: 'https://nag.example', username: 'a', password: 'b' }).kind, 'never');
  // An import names its file only by the app's token.
  const file = path.join(config.dataDir, 'export.csv');
  fs.writeFileSync(file, 'name,url,username,password,note\nA,https://a.example/login,alice,pw-a,\nB,https://chan.example/,u,other,\n');
  assert.equal((await call('POST', '/api/browser/browsing/passwords/import', { token: 'made-up', dry: true })).status, 404);
  const { token } = (await askAsDesktop('pw-import-file', { path: file })) as { token: string };
  await assert.rejects(Promise.resolve().then(() => askAsDesktop('pw-import-file', { path: 'relative.csv' })), /Not a file/);
  const dry = await call<ImportCounts>('POST', '/api/browser/browsing/passwords/import', { token, dry: true });
  assert.deepEqual(dry.body, { format: 'chrome', added: 1, same: 1, skipped: 0, otp: 0, total: 2, dry: true });
  assert.equal(listLogins(db, 'a.example').length, 0, 'counted only');
  const done = await call<ImportCounts>('POST', '/api/browser/browsing/passwords/import', { token });
  assert.equal(done.body.added, 1);
  assert.ok(!done.raw.includes('pw-a'));
  assert.equal(readLogin(db, listLogins(db, 'a.example')[0].id).password, 'pw-a');
});

await check('the vault’s state and Try again over the routes; a locked vault lists sign-ins without their usernames', async () => {
  const st = await call<{ mode: string }>('GET', '/api/browser/browsing/passwords/vault');
  assert.equal(st.body.mode, 'file');
  assert.equal((await call<{ mode: string }>('POST', '/api/browser/browsing/passwords/vault/retry')).body.mode, 'file');
  assert.equal((await call<{ offerDismissed?: boolean }>('POST', '/api/browser/browsing/passwords/vault/offer', { action: 'dismiss' })).body.offerDismissed, true);
  // A vault the app sealed whose store refused its key (only the file's presence counts here).
  fs.writeFileSync(sealedFile(), JSON.stringify({ v: 1, store: 'keychain', ids: ['00000000'], blob: 'x', at: Date.now() }));
  setLock({ cause: 'refused', store: 'keychain', detail: 'the keychain was reset' });
  try {
    const r = await call<PasswordsList>('GET', '/api/browser/browsing/passwords');
    assert.equal(r.status, 200);
    assert.ok(r.body.logins.length && r.body.logins.every((l) => l.username === null));
    assert.equal(r.body.vault.mode, 'locked');
    assert.match(r.body.vault.message!, /macOS Keychain did not give Hydor its key \(the keychain was reset\)/);
    const fill = await Promise.resolve()
      .then(() => askAsDesktop('pw-get', { id: r.body.logins[0].id }))
      .catch((e: Error & { status?: number }) => e);
    assert.equal((fill as { status?: number }).status, 423);
  } finally {
    fs.rmSync(sealedFile(), { force: true });
    setLock(null);
  }
});

await check('a chosen CSV is a frozen private snapshot when its original file later changes', async () => {
  const file = path.join(config.dataDir, 'generated-snapshot.csv');
  fs.writeFileSync(file, 'url,username,password\nhttps://snapshot.generated.example,generated-user,generated-snapshot-password\n');
  const { token } = await askAsDesktop('pw-import-file', { path: file }) as { token: string };
  fs.writeFileSync(file, 'url,username,password\nhttps://changed.generated.example,other-user,other-generated-password\n');
  const result = await call<ImportCounts>('POST', '/api/browser/browsing/passwords/import', { token, dry: false });
  assert.equal(result.status, 200);
  assert.equal(listLogins(db, 'snapshot.generated.example').length, 1, 'import uses the file selected originally');
  assert.equal(listLogins(db, 'changed.generated.example').length, 0, 'changing the original cannot substitute credentials');
});

await check('native CSV snapshot tokens expose only counts and require apply before cleanup', async () => {
  const text = 'url,username,password\nhttps://private-import.generated.example,generated,generated-private-import-password\n';
  const { token, name } = await askAsDesktop('pw-import-text', { text, name: 'generated-private.csv' }) as { token: string; name: string };
  assert.match(token, /^[A-Za-z0-9_-]{16}$/); assert.equal(name, 'generated-private.csv');
  assert.deepEqual(await askAsDesktop('pw-import-state', { token }), { available: true, applied: false });
  const preview = await call<ImportCounts>('POST', '/api/browser/browsing/passwords/import', { token, dry: true });
  assert.equal(preview.body.added, 1); assert(!preview.raw.includes('generated-private-import-password'));
  assert.deepEqual(await askAsDesktop('pw-import-state', { token }), { available: true, applied: false });
  const applied = await call<ImportCounts>('POST', '/api/browser/browsing/passwords/import', { token, dry: false });
  assert.equal(applied.body.added, 1); assert(!applied.raw.includes('generated-private-import-password'));
  assert.deepEqual(await askAsDesktop('pw-import-state', { token }), { available: true, applied: true });
  assert.equal(readLogin(db, listLogins(db, 'private-import.generated.example')[0].id).password, 'generated-private-import-password');
  await askAsDesktop('pw-import-forget', { token });
  assert.deepEqual(await askAsDesktop('pw-import-state', { token }), { available: false, applied: false });
  assert.equal((await call('POST', '/api/browser/browsing/passwords/import', { token, dry: true })).status, 404);
});
await check('snapshot names, sizes, capacity and expiry are bounded without reading paths over HTTP', async () => {
  for (const name of ['', '../generated.csv', 'generated/other.csv', 'generated\\other.csv', 'generated\n.csv'])
    await assert.rejects(askAsDesktop('pw-import-text', { text: 'generated CSV', name }), /file name/);
  await assert.rejects(askAsDesktop('pw-import-text', { text: 'x'.repeat(20 * 1024 * 1024 + 1), name: 'generated.csv' }), /20 MB/);
  const tokens: string[] = [];
  try {
    for (let i = 0; i < 9; i++) {
      try { const got = await askAsDesktop('pw-import-text', { text: 'generated CSV', name: 'generated.csv' }); tokens.push(String(got.token)); }
      catch (error) { assert.equal((error as { status?: number }).status, 409); break; }
    }
    assert(tokens.length > 0 && tokens.length <= 8);
    await assert.rejects(askAsDesktop('pw-import-text', { text: 'generated CSV', name: 'generated.csv' }), /Too many/);
  } finally { for (const token of tokens) await askAsDesktop('pw-import-forget', { token }); }
  const large: string[] = [];
  try {
    for (let i = 0; i < 2; i++) { const got = await askAsDesktop('pw-import-text', { text: 'x'.repeat(16 * 1024 * 1024), name: 'generated-large.csv' }); large.push(String(got.token)); }
    await assert.rejects(askAsDesktop('pw-import-text', { text: 'y'.repeat(16 * 1024 * 1024), name: 'generated-large.csv' }), /Too many/);
  } finally { for (const token of large) await askAsDesktop('pw-import-forget', { token }); }
  const { token } = await askAsDesktop('pw-import-text', { text: 'generated CSV', name: 'generated.csv' });
  const before = Date.now; const now = before();
  try { Date.now = () => now + 15 * 60_000 + 1; assert.equal((await call('POST', '/api/browser/browsing/passwords/import', { token, dry: true })).status, 404); }
  finally { Date.now = before; await askAsDesktop('pw-import-forget', { token }); }
});

await check('agents are refused every route of it', () => {
  for (const [m, p] of [
    ['GET', '/api/browser/browsing/passwords'],
    ['PATCH', '/api/browser/browsing/passwords/lg_1'],
    ['POST', '/api/browser/browsing/passwords/breaches'],
    ['POST', '/api/browser/browsing/passwords/import'],
    ['GET', '/api/browser/browsing/passwords/vault'],
    ['POST', '/api/browser/browsing/passwords/vault/retry'],
  ])
    assert.equal(ruleFor(m, p).level, 'refuse', `${m} ${p}`);
});

await app.close();
pwned.close();
resetVaultKeyForTests();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
