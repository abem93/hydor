// Private host fixture only: no Chromium process, real profile, account or native permission is used.
import assert from 'node:assert/strict';
import {BROWSING_PROFILE} from '../../shared/browser.ts';
import {Chromium} from './session.ts';
import type {Cdp} from './cdp.ts';
if (!process.env.DATA_DIR?.startsWith('/tmp/')) throw new Error('Run with isolated DATA_DIR=/tmp/...');
const connected = Object.getOwnPropertyDescriptor(process, 'connected');
const before = {flavor: process.env.HYDOR_DESKTOP_FLAVOR, owned: process.env.HYDOR_OWNED_BROWSER};
Object.defineProperty(process, 'connected', {value: true, configurable: true});
process.env.HYDOR_DESKTOP_FLAVOR = 'tauri'; process.env.HYDOR_OWNED_BROWSER = 'streamed';
const make = async (profile = BROWSING_PROFILE) => {
  const events = new Map<string, Set<(value: any, session?: string) => void>>(), closers = new Set<() => void>();
  const trace: {method: string; params: any; session?: string}[] = []; let serial = 0, closed = false, hold = false;
  const emit = (method: string, value: object, session?: string) => {for (const key of [(session ?? '') + '|' + method, '*|' + method]) for (const fn of [...(events.get(key) ?? [])]) fn(value, session);};
  const cdp = {
    on(method: string, fn: (p: any, session?: string) => void, session = '*') {const key = session + '|' + method; let set = events.get(key); if (!set) events.set(key, set = new Set()); set.add(fn); return () => {set!.delete(fn);};},
    onClose(fn: () => void) {closers.add(fn);},
    close() {if (closed) return; closed = true; for (const fn of closers) fn();},
    dropSession(session: string) {for (const key of events.keys()) if (key.startsWith(session + '|')) events.delete(key);},
    async send(method: string, params: any = {}, session?: string) {
      if (closed) throw new Error('Generated browser transport closed'); trace.push({method, params, session});
      if (method === 'Browser.getVersion') return {userAgent: 'Generated Chromium'};
      if (method === 'Target.createTarget') {const targetId = 'resource-' + ++serial; queueMicrotask(() => emit('Target.attachedToTarget', {sessionId: 'lease-' + serial, targetInfo: {type: 'other', targetId}})); return {targetId};}
      if (method === 'Page.navigate' && !hold) queueMicrotask(() => emit('Fetch.requestPaused', {requestId: 'request', resourceType: 'Document', request: {url: params.url}}, session));
      if (method === 'Fetch.continueRequest') queueMicrotask(() => emit('Fetch.requestPaused', {requestId: 'request', resourceType: 'Document', request: {url: 'https://generated.example/file'}, responseStatusCode: 200, responseHeaders: [{name: 'Content-Type', value: 'text/plain'}]}, session));
      if (method === 'Fetch.takeResponseBodyAsStream') return {stream: 'generated-stream'};
      if (method === 'IO.read') return {data: 'Generated transfer', eof: true};
      if (method === 'Target.closeTarget') {const id = 'lease-' + params.targetId.split('-')[1]; queueMicrotask(() => {emit('Target.detachedFromTarget', {sessionId: id, targetId: params.targetId}); emit('Target.targetDestroyed', {targetId: params.targetId});}); return {success: true};}
      return {};
    },
  };
  const proc = {on() {}, kill() {return true;}};
  const browser = Reflect.construct(Chromium, [profile, {path: '/generated/chrome', source: 'system', label: 'Generated'}, '', proc, cdp as unknown as Cdp, {close() {}}, null, Promise.resolve()]) as Chromium;
  await (browser as unknown as {init(): Promise<void>}).init();
  return {browser, trace, hold: () => {hold = true;}};
};
try {
  const own = await make();
  const response = await own.browser.requestResource('https://generated.example/file', () => {});
  assert.equal(await response.text(), 'Generated transfer'); assert.equal(own.browser.tabs.size, 0); assert.equal(own.browser.frames.size, 0);
  assert.equal(own.trace.filter(x => x.method === 'Fetch.continueRequest').length, 1, 'The normal guard never races the owned response handler');
  assert.deepEqual(own.trace.filter(x => x.method === 'Target.createTarget').map(x => x.params), [{url: 'about:blank', background: true, hidden: true}]);
  const creates = own.trace.filter(x => x.method === 'Target.createTarget').length;
  await assert.rejects(own.browser.requestResource('https://generated.example/file', () => {throw new Error('Generated user grant refused');}), /grant refused/);
  assert.equal(own.trace.filter(x => x.method === 'Target.createTarget').length, creates);
  await assert.rejects(own.browser.requestResource('https://generated.example/file', async () => {process.env.HYDOR_OWNED_BROWSER = 'off';}), /owned browser/);
  assert.equal(own.trace.filter(x => x.method === 'Target.createTarget').length, creates); process.env.HYDOR_OWNED_BROWSER = 'streamed';
  const interrupted = await own.browser.requestResource('https://generated.example/file', () => {}); own.browser.gone(); await assert.rejects(interrupted.arrayBuffer(), /browser has closed/);
  const waiting = await make(); waiting.hold(); const pending = waiting.browser.requestResource('https://generated.example/file', () => {});
  while (!waiting.trace.some(x => x.method === 'Page.navigate')) await new Promise(r => setTimeout(r, 0));
  waiting.browser.gone(); await assert.rejects(pending, /browser has closed/);
  const ordinary = await make('generated-agent-profile'); await assert.rejects(ordinary.browser.requestResource('https://generated.example/file', () => {}), /owned browser/); assert(!ordinary.trace.some(x => x.method === 'Target.createTarget')); ordinary.browser.gone();
} finally {
  if (connected) Object.defineProperty(process, 'connected', connected); else delete (process as unknown as {connected?: boolean}).connected;
  for (const [key, value] of [['HYDOR_DESKTOP_FLAVOR', before.flavor], ['HYDOR_OWNED_BROWSER', before.owned]]) {if (value === undefined) delete process.env[key!]; else process.env[key!] = value;}
}
console.log('PASS owned resource host: hidden-other target classification, no normal-tab adoption, single fenced request dispatch, user/capability refusal before allocation, and shutdown before/after headers.');
