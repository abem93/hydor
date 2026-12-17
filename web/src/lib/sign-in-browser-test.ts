import assert from 'node:assert/strict';
import { signInBrowser, FLOW_KEY } from './sign-in-browser';

function page(native?: (url: string) => Promise<boolean>, blocked = false) {
  const target = { location: { href: 'about:blank' }, closed: false, close() { this.closed = true; } };
  const popupCalls: unknown[][] = [], saved = new Map<string, string>();
  const location = { href: '/apps/connected' };
  Object.assign(globalThis, {
    window: { hydorDesktop: native ? { openExternal: native } : undefined, open: (...args: unknown[]) => { popupCalls.push(args); return blocked ? null : target; } },
    location,
    sessionStorage: { setItem: (key: string, value: string) => saved.set(key, value) },
  });
  return { target, popupCalls, saved, location };
}

const opened: string[] = [];
let fixture = page(async url => { opened.push(url); return true; });
const native = signInBrowser(false);
assert.equal(native.returnToApp, true);
assert.equal(native.popup, null);
assert.equal(await native.open('https://provider.invalid/authorize', 'generated-flow'), true);
assert.deepEqual(opened, ['https://provider.invalid/authorize']);
assert.equal(fixture.popupCalls.length, 0);
assert.equal(fixture.location.href, '/apps/connected');
assert.equal(fixture.saved.size, 0);
native.close();
fixture = page(async () => false);
await assert.rejects(signInBrowser(false).open('file:///tmp/not-allowed', 'fixture'), /Could not open/);
assert.equal(fixture.location.href, '/apps/connected');
assert.equal(fixture.popupCalls.length, 0, 'native refusal must not navigate the privileged window');
fixture = page(async () => { throw Error('native unavailable'); });
await assert.rejects(signInBrowser(false).open('https://provider.invalid', 'fixture'), /native unavailable/);
assert.equal(fixture.location.href, '/apps/connected');

fixture = page();
const desktop = signInBrowser(false);
assert.equal(desktop.returnToApp, false);
assert.equal(fixture.popupCalls.length, 1, 'ordinary web/Electron opens the popup during the click');
assert.equal(await desktop.open('https://provider.invalid', 'fixture'), true);
assert.equal(fixture.target.location.href, 'https://provider.invalid');
desktop.close(); assert.equal(fixture.target.closed, true);
for (const mobile of [true, false]) {
  fixture = page(undefined, true);
  const browser = signInBrowser(mobile);
  assert.equal(await browser.open('https://provider.invalid', 'remembered-flow'), false);
  assert.equal(fixture.saved.get(FLOW_KEY), 'remembered-flow');
  assert.equal(fixture.location.href, 'https://provider.invalid');
  assert.equal(fixture.popupCalls.length, mobile ? 0 : 1);
}
console.log('PASS sign-in browser: native polling/refusal isolation and unchanged web popup/mobile/blocked-popup return flows');
