// Real metadata state, async reads and event subscriptions; unrelated HTTP/UI and the socket transport are isolated.
import assert from 'node:assert/strict';
import path from 'node:path';
import {createRequire} from 'node:module';
import {build} from 'esbuild';
import {BROWSING_KEY} from '../../../../shared/browser.ts';
const require = createRequire(import.meta.url);
const root = process.cwd();
const socketStub = `const handlers=new Set();export const __passkeySocketTest={active:0,keys:[],status(up){for(const fn of handlers)fn(up);},get handlers(){return handlers.size;}};export const live={sub(key){__passkeySocketTest.keys.push(key);__passkeySocketTest.active++;return()=>{__passkeySocketTest.active--;};},onStatus(fn){handlers.add(fn);return()=>{handlers.delete(fn);};}};`;

async function stateFor(machine: string | null) {
  const result = await build({stdin: {contents: "export {loadPasskeys, usePasswords, listenPasskeys} from './web/src/features/browser/passwordsState.ts'; export {emitFeatureEvent} from './web/src/lib/featureEvents.ts'; export {__passkeySocketTest} from './web/src/lib/ws.ts';", resolveDir: root, loader: 'ts'}, bundle: true, write: false, format: 'cjs', platform: 'node', target: 'node22', packages: 'external', plugins: [{name: 'isolate-unrelated-ui', setup(b) {
    b.onResolve({filter: /\/lib\/(store|machine|api|ws)(?:\.ts)?$/}, args => ({path: args.path.split('/').at(-1)!.replace(/\.ts$/, ''), namespace: 'passkey-state-test'}));
    b.onResolve({filter: /^@shared\//}, args => ({path: path.join(root, 'shared', args.path.slice(8) + '.ts')}));
    b.onLoad({filter: /.*/, namespace: 'passkey-state-test'}, args => ({contents: args.path === 'ws' ? socketStub : args.path === 'machine' ? 'export const machineId=' + JSON.stringify(machine) + ';' : args.path === 'store' ? "export const toast=()=>{throw Error('Unexpected unrelated toast');};" : "export const api=async()=>{throw Error('Unexpected HTTP request');};export const del=api,post=api,patch=api;export const enc=encodeURIComponent;", loader: 'js'}));
  }}]});
  const module = {exports: {} as any};
  new Function('require', 'module', 'exports', result.outputFiles[0].text)(require, module, module.exports);
  return module.exports;
}
const pending: {resolve(value: unknown): void; reject(error: Error): void}[] = [];
const previous = Object.getOwnPropertyDescriptor(globalThis, 'window');
Object.defineProperty(globalThis, 'window', {configurable: true, value: {hydorDesktop: {passwords: {passkeys: () => new Promise((resolve, reject) => pending.push({resolve, reject}))}}}});
const unavailable = {platform: 'mac', securityKeys: false, platformAuth: 'none', synced: false, browserWindow: false};
const available = {...unavailable, securityKeys: true, browserWindow: true};
const flush = () => new Promise<void>(resolve => setImmediate(resolve));
try {
  const {loadPasskeys, usePasswords, listenPasskeys, emitFeatureEvent, __passkeySocketTest: socket} = await stateFor(null);
  const stop = listenPasskeys();assert.equal(pending.length, 1);assert.deepEqual(socket.keys, [BROWSING_KEY]);assert.equal(socket.active, 1);
  const event = (key: string, data: unknown) => emitFeatureEvent('browser', {key, data});
  event(BROWSING_KEY, {type: 'frame', data: 'generated'});event('session:other', {type: 'state', view: {open: true, driver: 'user'}});assert.equal(pending.length, 1, 'Frames and other sessions never reread native metadata');
  event(BROWSING_KEY, {type: 'state', view: {open: true, driver: 'user'}});assert.equal(pending.length, 2);
  pending[1].resolve(unavailable);await flush();assert.deepEqual(usePasswords.getState().passkeys, unavailable);
  pending[0].resolve(available);await flush();assert.deepEqual(usePasswords.getState().passkeys, unavailable, 'An older mode cannot overwrite the current report');
  await loadPasskeys();assert.equal(pending.length, 2, 'Ordinary reads reuse the current cached report');
  event(BROWSING_KEY, {type: 'state', view: {open: true, driver: 'user', title: 'changed'}});assert.equal(pending.length, 2);
  event(BROWSING_KEY, {type: 'state', view: {open: true, driver: 'agent'}});assert.equal(pending.length, 3);assert.equal(usePasswords.getState().passkeys, null);pending[2].resolve(unavailable);await flush();
  event(BROWSING_KEY, {type: 'state', view: {open: false, driver: 'agent'}});assert.equal(pending.length, 4);pending[3].resolve(unavailable);await flush();
  event(BROWSING_KEY, {type: 'state', view: {open: true, driver: 'user'}});assert.equal(pending.length, 5);
  socket.status(false);assert.equal(usePasswords.getState().passkeys, null);pending[4].resolve(available);await flush();assert.equal(usePasswords.getState().passkeys, null, 'Disconnect invalidates in-flight mode replies');
  socket.status(true);assert.equal(pending.length, 6);pending[5].resolve(unavailable);await flush();assert.deepEqual(usePasswords.getState().passkeys, unavailable, 'Reconnect refreshes even without a browser-state event');
  stop();assert.equal(socket.active, 0);assert.equal(socket.handlers, 0);event(BROWSING_KEY, {type: 'state', view: {open: true, driver: 'user'}});socket.status(true);assert.equal(pending.length, 6, 'Unmounted subscriptions stop reading');
  const old = loadPasskeys(true), latest = loadPasskeys(true);pending[7].reject(Error('Generated unavailable native channel'));await latest;pending[6].resolve(available);await old;assert.equal(usePasswords.getState().passkeys, null, 'Failed latest reads do not restore an old capability');
  const foreign = await stateFor('generated-remote');const count = pending.length;const off = foreign.listenPasskeys();await foreign.loadPasskeys(true);foreign.emitFeatureEvent('browser', {key: BROWSING_KEY, data: {type: 'state', view: {open: true, driver: 'user'}}});off();assert.equal(pending.length, count, 'Forwarded pages cannot ask this computer for capabilities');assert.equal(foreign.__passkeySocketTest.active, 0);assert.equal(foreign.__passkeySocketTest.handlers, 0);
} finally {if (previous) Object.defineProperty(globalThis, 'window', previous); else Reflect.deleteProperty(globalThis, 'window');}
console.log('PASS passkey metadata state: stale reply and latest failure fences, ownership/open refresh, cached reads, frame filtering, reference-counted socket subscription, disconnect/reconnect, unsubscribe and forwarded-page refusal.');
