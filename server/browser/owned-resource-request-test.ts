import assert from 'node:assert/strict';
import {resourceRequester, type ResourceTarget, type ResourceOptions} from './owned-resource-request.ts';
function fixture(o: {headCloseFails?: boolean; chunks?: object[]; redirect?: string; redirectRepeat?: boolean; hold?: boolean} = {}) {
  const events = new Map<string, (p: any) => void>();
  const closedListeners = new Set<() => void>();
  const commands: {method: string; params: any}[] = [];
  let opened = 0, closed = 0, reads = 0, next = 0, destination = 'https://files.example/a.pdf';
  let rejectNavigation: (error: Error) => void = () => {};
  const emit = (p: object) => queueMicrotask(() => events.get('Fetch.requestPaused')?.({resourceType: 'Document', requestId: 'request', request: {url: destination}, ...p}));
  const target: ResourceTarget = {
    onClose(fn) {closedListeners.add(fn); return () => {closedListeners.delete(fn);};},
    on(method, fn) {events.set(method, fn); return () => {events.delete(method);};},
    async send(method, params: any = {}) {
      commands.push({method, params});
      if (method === 'Page.navigate') {
        destination = params.url;
        if (!o.hold) emit({});
        return new Promise((_resolve, reject) => {rejectNavigation = reject;});
      }
      if (method === 'Fetch.continueRequest') emit({responseStatusCode: o.redirect && (o.redirectRepeat || next++ === 0) ? 302 : 200, responseHeaders: [{name: 'Content-Type', value: 'application/pdf'}, {name: 'Set-Cookie', value: 'generated-only=not-returned'}]});
      if (method === 'Fetch.continueResponse') {destination = o.redirect!; emit({});}
      if (method === 'Fetch.takeResponseBodyAsStream') return {stream: 'generated-stream'};
      if (method === 'IO.read') return o.chunks?.[reads++] ?? {data: Buffer.from([0, 255, 17]).toString('base64'), base64Encoded: true, eof: true};
      return {};
    },
    async close() {closed++; rejectNavigation(new Error('Target closed')); if (o.headCloseFails) throw new Error('Generated lease release failure');},
  };
  return {request: resourceRequester(async () => {opened++; return target;}, () => {}), target, commands, emit, opened: () => opened, closed: () => closed, reads: () => reads, lost: () => {for (const fn of closedListeners) fn();}, navigationFailure: () => rejectNavigation(new Error('Navigation command expired'))};
}
const deadline = <T>(p: Promise<T>): Promise<T> => {
  let timer: ReturnType<typeof setTimeout>;
  const limit = new Promise<never>((_, reject) => {timer = setTimeout(() => reject(new Error('Generated adapter deadline')), 1500);});
  return Promise.race([p, limit]).finally(() => clearTimeout(timer));
};
for (const raw of ['file:///tmp/generated', 'data:text/plain,generated', 'https://name:password@example.com/file', 'http://[invalid']) {
  const f = fixture(); await assert.rejects(f.request(raw)); assert.equal(f.opened(), 0, 'Invalid destinations do not allocate a browser target');
}
const invalidOptions: ResourceOptions[] = [{method: 'POST'}, {headers: {Cookie: 'generated-only'}}, {headers: {Authorization: 'generated-only'}}, {headers: {Range: 'bytes=0-1\r\nInjected: true'}}];
for (const options of invalidOptions) {
  const f = fixture(); await assert.rejects(f.request('https://files.example/a.pdf', options)); assert.equal(f.opened(), 0);
}
{
  const f = fixture(), stop = new AbortController(); stop.abort(); await assert.rejects(f.request('https://files.example/a.pdf', {signal: stop.signal}), {name: 'AbortError'}); assert.equal(f.opened(), 0);
}
{
  const f = fixture(), request = resourceRequester(async () => f.target, () => {throw new Error('Generated initial refusal');});
  await assert.rejects(request('https://files.example/a.pdf'), /initial refusal/); assert.equal(f.commands.length, 0);
}
{
  const f = fixture(); let checks = 0;
  const request = resourceRequester(async () => f.target, () => {if (++checks === 2) throw new Error('Generated revoked permission');});
  await assert.rejects(deadline(request('https://files.example/a.pdf')), /revoked permission/); assert(!f.commands.some(x => x.method === 'Fetch.continueRequest')); assert.equal(f.closed(), 1);
}
{
  const f = fixture(), response = await f.request('https://files.example/a.pdf', {headers: {Range: 'bytes=0-65535', Referer: 'https://page.example/files'}});
  assert.equal(response.headers.get('set-cookie'), null); assert.equal(response.headers.get('content-type'), 'application/pdf'); assert.equal(f.reads(), 0, 'No prefetch before the consumer reads');
  assert.deepEqual(f.commands.find(x => x.method === 'Network.setExtraHTTPHeaders')?.params.headers, {Range: 'bytes=0-65535'});
  const nav = f.commands.find(x => x.method === 'Page.navigate')!; assert.equal(nav.params.referrerPolicy, 'strictOriginWhenCrossOrigin');
  f.navigationFailure(); await Promise.resolve(); assert.deepEqual(Buffer.from(await response.arrayBuffer()), Buffer.from([0, 255, 17])); assert.equal(f.closed(), 1);
}
{
  const f = fixture(), response = await f.request('https://files.example/a.pdf', {method: 'HEAD'}); assert.equal(response.body, null); assert.equal(f.closed(), 1); assert.equal(f.reads(), 0); assert.equal(f.commands.find(x => x.method === 'Fetch.continueRequest')?.params.method, 'HEAD');
}
{
  const f = fixture({headCloseFails: true}); await assert.rejects(deadline(f.request('https://files.example/a.pdf', {method: 'HEAD'})), /lease release failure/);
}
{
  const f = fixture(), stop = new AbortController(), response = await f.request('https://files.example/a.pdf', {signal: stop.signal}); stop.abort(); await assert.rejects(response.arrayBuffer(), {name: 'AbortError'}); await new Promise(r => setTimeout(r, 0)); assert.equal(f.closed(), 1);
}
{
  const f = fixture(), response = await f.request('https://files.example/a.pdf'); await response.body!.cancel(); assert.equal(f.closed(), 1); assert.equal(f.reads(), 0);
}
{
  const f = fixture({chunks: [{data: 'x'.repeat(65537), eof: true}]}); const response = await f.request('https://files.example/a.pdf'); await assert.rejects(response.arrayBuffer(), /Invalid download stream/); assert.equal(f.closed(), 1);
}
{
  const f = fixture({chunks: Array.from({length: 9}, () => ({data: '', eof: false}))}); const response = await f.request('https://files.example/a.pdf'); await assert.rejects(deadline(response.arrayBuffer()), /Invalid download stream/); assert.equal(f.closed(), 1);
}
{
  const f = fixture({redirect: 'file:///tmp/forbidden'}); await assert.rejects(deadline(f.request('https://files.example/a.pdf')), /web address/); assert.equal(f.closed(), 1);
}
{
  const f = fixture({redirect: 'https://files.example/again', redirectRepeat: true}); await assert.rejects(deadline(f.request('https://files.example/a.pdf')), /redirected too many/); assert.equal(f.closed(), 1);
}
{
  const f = fixture({hold: true}), request = f.request('https://files.example/a.pdf');
  while (!f.commands.some(x => x.method === 'Page.navigate')) await new Promise(r => setTimeout(r, 0));
  f.lost(); await assert.rejects(deadline(request), /browser has closed/); assert.equal(f.closed(), 1);
}
{
  const f = fixture(), response = await f.request('https://files.example/a.pdf'); f.lost(); await assert.rejects(response.arrayBuffer(), /browser has closed/);
}
{
  const f = fixture(); f.target.onClose = fn => {fn(); return () => {};};
  await assert.rejects(deadline(f.request('https://files.example/a.pdf')), /browser has closed/); assert.equal(f.commands.length, 0); assert.equal(f.closed(), 1);
}
console.log('PASS owned resource transport: read-only commands, cookie/header isolation, authorization, redirects, no prefetch, abort/cancel, bounded empty/oversize chunks and lease cleanup.');
