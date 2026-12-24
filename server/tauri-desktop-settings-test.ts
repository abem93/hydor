// Native bridge contract only; no OS settings, real profiles or native processes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const origin = 'http://127.0.0.1:41415';
const source = fs.readFileSync('tauri-client/src-tauri/src/desktop-bridge.js', 'utf8')
  .replace('__OWNED_ORIGIN__', origin)
  .replace('__OWNED_PAGES__', fs.readFileSync('tauri-client/native/owned-pages.json', 'utf8').trim());
function page(pathname: string, ownOrigin = origin, frame = false) {
  const calls: { name: string; args: unknown }[] = [];
  const location = { origin: ownOrigin, pathname };
  const window: { top: unknown; addEventListener(): void; __TAURI_INTERNALS__: { invoke(name: string, args: unknown): Promise<boolean> }; hydorDesktop?: { fullDiskAccess(): Promise<boolean> } } = {
    top: null, addEventListener() {},
    __TAURI_INTERNALS__: { invoke(name, args) { calls.push({ name, args }); return Promise.resolve(true); } },
  };
  window.top = frame ? {} : window;
  vm.runInNewContext(source, { window, location, setInterval, clearInterval });
  return { window, location, calls };
}
for (const route of ['/', '/settings', '/s/claude%3Afixture', '/file']) {
  const fixture = page(route);
  assert.equal(typeof fixture.window.hydorDesktop?.fullDiskAccess, 'function', 'Existing macOS settings action is available in Tauri');
  assert.equal(await fixture.window.hydorDesktop!.fullDiskAccess(), true);
  assert.equal(JSON.stringify(fixture.calls), JSON.stringify([{ name: 'full_disk_access', args: {} }]), 'No URL or settings target comes from the page');
  for (const denied of ['/m/remote/settings', '/p/shared', '/api/files/raw', '/settings/raw']) {
    fixture.location.pathname = denied;
    await assert.rejects(fixture.window.hydorDesktop!.fullDiskAccess(), /another machine or shared context/);
    assert.equal(fixture.calls.length, 1, 'An SPA context change revokes the action');
  }
  fixture.location.pathname = route;
  fixture.location.origin = 'https://elsewhere.invalid';
  await assert.rejects(fixture.window.hydorDesktop!.fullDiskAccess(), /another machine or shared context/);
  assert.equal(fixture.calls.length, 1);
}
for (const fixture of [page('/m/remote/settings'), page('/settings', 'https://elsewhere.invalid'), page('/settings', origin, true)]) {
  assert.equal(fixture.window.hydorDesktop, undefined, 'No native bridge is installed in a forwarded, foreign or embedded page');
  assert.equal(fixture.calls.length, 0);
}
console.log('PASS native settings bridge: fixed action and current top-level owned-page scope, without OS calls.');
