import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const origin = 'http://127.0.0.1:41415';
const source = fs.readFileSync('tauri-client/src-tauri/src/quick/bridge.js', 'utf8').replace('__OWNED_ORIGIN__', origin);
function context(address = origin + '/quick', subframe = false) {
  const listeners = new Map<string, Set<(event: unknown) => void>>();
  const calls: unknown[] = [];
  const window: any = {
    addEventListener: (type: string, fn: (event: unknown) => void) => {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type)!.add(fn);
    },
    removeEventListener: (type: string, fn: (event: unknown) => void) => listeners.get(type)?.delete(fn),
    __TAURI_INTERNALS__: { invoke: (name: string, args: unknown) => { calls.push({ name, args }); return Promise.resolve(true); } },
  };
  window.top = subframe ? {} : window;
  const ctx = vm.createContext({ window, location: new URL(address), Set, Promise, Error, Object, String, Array });
  vm.runInContext(source, ctx);
  const emit = (type: string, detail?: unknown) => listeners.get(type)?.forEach(fn => fn({ detail }));
  return { window, ctx, listeners, calls, emit };
}
const own = context();
assert.ok(Object.isFrozen(own.window.hydorDesktop.quick));
const bridge = own.window.hydorDesktop.quick;
assert.equal(typeof bridge.onHide, 'function', 'Quick ask provides a native hide callback for dictation cleanup');
let hidden = 0;
const off = bridge.onHide(() => hidden++);
own.emit('__hydorQuickHide');
assert.equal(hidden, 1);
assert.equal(own.calls.length, 0, 'A hide notification grants no native action');
own.ctx.location = new URL(origin + '/m/other/quick');
own.emit('__hydorQuickHide');
assert.equal(hidden, 1, 'A retained listener is inactive on a forwarded page');
own.ctx.location = new URL(origin + '/quick');
off();
own.emit('__hydorQuickHide');
assert.equal(hidden, 1, 'Unsubscribing removes the listener');
assert.equal(own.listeners.get('__hydorQuickHide')?.size, 0);
for (const address of [origin + '/m/other/quick', origin + '/p/shared', origin + '/api/files/raw', 'https://example.invalid/quick']) {
  assert.equal(context(address).window.hydorDesktop, undefined, address);
}
assert.equal(context(origin + '/quick', true).window.hydorDesktop, undefined);
console.log('Quick hide callback, navigation boundaries and listener cleanup passed');
