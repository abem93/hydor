import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {Chromium, newEphemeralProfile} from './session.ts';
if (!process.env.DATA_DIR?.startsWith('/tmp/')) throw new Error('Run with an isolated DATA_DIR=/tmp/...');
const allocated: string[] = [];
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-profile-cleanup-'));
const fixture = (profile: string) => {
  const dir = fs.mkdtempSync(path.join(root, profile ? 'named-' : 'fresh-')); fs.writeFileSync(path.join(dir, 'generated'), 'fixture');
  let release!: () => void, dispatcherClosed = false, effectsClosed = 0;
  const stopped = new Promise<void>(resolve => {release = resolve;});
  const browser = Object.assign(Object.create(Chromium.prototype), {closed: false, profile, dir, stopped, profileRemoved: Promise.resolve(), requests: {close() {dispatcherClosed = true;}}, cdp: {close() {}}, proc: {kill() {}}, proxy: {close() {}}, filterEffectTabs: new Map([[{}, {shutdown() {effectsClosed++;}}]]), tabs: new Map(), dropTab() {}}) as Chromium;
  return {browser, dir, release, dispatcherClosed: () => dispatcherClosed, effectsClosed: () => effectsClosed};
};
try {
  const first = newEphemeralProfile(), second = newEphemeralProfile(); allocated.push(first, second);
  assert.notEqual(first, second, 'A restarted browser never reuses a directory awaiting removal');
  fs.writeFileSync(path.join(second, 'new-browser'), 'generated');
  await fs.promises.rm(first, {recursive: true, force: true});
  assert(fs.existsSync(path.join(second, 'new-browser')), 'Old-profile cleanup cannot delete the replacement profile');
  const f = fixture(''), original = fs.rmSync;
  try {
    fs.rmSync = ((name: fs.PathLike, options: fs.RmDirOptions) => {
      if (String(name) === f.dir) throw Object.assign(new Error('Generated Chromium child is still writing'), {code: 'ENOTEMPTY'});
      return original(name, options);
    }) as typeof fs.rmSync;
    assert.doesNotThrow(() => Chromium.prototype.gone.call(f.browser), 'Disconnect callbacks must not throw a profile-removal race');
  } finally {fs.rmSync = original;}
  assert(f.dispatcherClosed(), 'Disconnect closes pending request dispatch before profile cleanup');
  assert.equal(f.effectsClosed(), 1, 'Disconnect shuts down pending document-effect coordinators');
  assert.equal((f.browser as any).filterEffectTabs.size, 0, 'Disconnected effect coordinators are released');
  assert(fs.existsSync(f.dir), 'The process must stop before its temporary profile is removed');
  let ended = false; const closing = Chromium.prototype.close.call(f.browser).then(() => {ended = true;});
  await new Promise(r => setTimeout(r, 0)); assert(!ended); f.release(); await closing;
  assert(!fs.existsSync(f.dir), 'Explicit close waits for asynchronous profile removal');
  const named = fixture('browsing'); Chromium.prototype.gone.call(named.browser); named.release(); await Chromium.prototype.close.call(named.browser);
  assert(fs.existsSync(named.dir), 'A named profile and its saved connections are never removed');
  const bad = fixture(''), remove = fs.promises.rm; let options: fs.RmOptions | undefined;
  try {
    fs.promises.rm = async (name, o) => {if (String(name) === bad.dir) {options = o; throw Object.assign(new Error('Generated final cleanup refusal'), {code: 'ENOTEMPTY'});} return remove(name, o);};
    Chromium.prototype.gone.call(bad.browser); bad.release(); await assert.doesNotReject(Chromium.prototype.close.call(bad.browser));
    assert(options?.recursive && options.force); assert(options.maxRetries && options.maxRetries <= 20, 'Native bounded removal retries are enabled'); assert(options.retryDelay && options.retryDelay <= 500);
    assert(fs.existsSync(bad.dir), 'A final removal failure leaves the private scratch directory for later cleanup');
  } finally {fs.promises.rm = remove;}
} finally {fs.rmSync(root, {recursive: true, force: true}); for (const dir of allocated) fs.rmSync(dir, {recursive: true, force: true});}
console.log('PASS browser profile cleanup: no synchronous disconnect crash, process exit before deletion, awaited bounded cleanup, final-error containment and named-profile preservation.');
