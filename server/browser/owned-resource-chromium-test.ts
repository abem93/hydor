// Generated loopback files and disposable Chromium only; no cookie API or real profile is read.
import assert from 'node:assert/strict';
import http from 'node:http';
import {resourceRequester, type ResourceTarget} from './owned-resource-request.ts';
import {withPage} from './reading/page-for-tests.ts';
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
const bytes = Buffer.alloc(256 * 1024); for (let i = 0; i < bytes.length; i++) bytes[i] = i % 251;
const records: {path: string; method: string; cookie: boolean; sent: number; closed?: boolean; range?: string; ifRange?: string}[] = [];
let executed = 0, refusedDestinationRequests = 0;
const forbidden = http.createServer((_req, res) => {refusedDestinationRequests++; res.end('must not be requested');});
await new Promise<void>(r => forbidden.listen(0, '127.0.0.1', r));
const forbiddenOrigin = `http://127.0.0.1:${(forbidden.address() as {port: number}).port}`;
const server = http.createServer((req, res) => {
  const row = {path: req.url!, method: req.method!, cookie: (req.headers.cookie ?? '').includes('generated-resource=present'), sent: 0, range: req.headers.range, ifRange: req.headers['if-range'] as string | undefined}; records.push(row);
  res.on('close', () => {Object.assign(row, {closed: true});});
  if (req.url === '/executed') {executed++; return res.end('must not execute');}
  if (req.url === '/redirect') {res.writeHead(302, {location: '/range'}); return res.end();}
  if (req.url === '/refused') {res.writeHead(302, {location: forbiddenOrigin + '/blocked'}); return res.end();}
  if (req.url === '/loop') {res.writeHead(302, {location: '/loop'}); return res.end();}
  if (req.url === '/auth') {res.writeHead(401, {'WWW-Authenticate': 'Basic realm="Generated only"'}); return res.end('Generated unauthorized');}
  if (!row.cookie) {res.writeHead(403); return res.end('Generated cookie missing');}
  if (req.url === '/html') {res.setHeader('Content-Type', 'text/html'); return res.end('<script>fetch("/executed")</script><iframe src="/executed"></iframe>');}
  if (req.url === '/head') {res.writeHead(200, {'Content-Type': 'application/pdf', 'Content-Length': '10485760'}); return res.end();}
  if (req.url === '/range') {
    const start = /^bytes=(\d+)-$/.exec(req.headers.range ?? ''), offset = start ? Number(start[1]) : 0;
    res.writeHead(start ? 206 : 200, {'Content-Type': 'application/octet-stream', 'Content-Disposition': 'attachment; filename="generated.bin"', 'Content-Length': String(bytes.length - offset), ...(start ? {'Content-Range': `bytes ${offset}-${bytes.length - 1}/${bytes.length}`} : {}), ETag: '"generated-v1"', 'Last-Modified': 'Wed, 01 Jan 2025 00:00:00 GMT', 'Set-Cookie': 'response-only=not-returned; HttpOnly'});
    row.sent = bytes.length - offset; return res.end(bytes.subarray(offset));
  }
  res.writeHead(200, {'Content-Type': 'application/octet-stream', 'Content-Length': '10485760'}); res.flushHeaders();
  const timer = setInterval(() => {if (row.sent >= 10485760) {clearInterval(timer); res.end();} else {res.write(Buffer.alloc(32768, 71)); row.sent += 32768;}}, 20);
  res.on('close', () => clearInterval(timer));
});
await new Promise<void>(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${(server.address() as {port: number}).port}`;
try {
  const result = await withPage('resource-stream', {'/seed': () => ({body: '<title>Generated resource seed</title>', headers: {'Set-Cookie': 'generated-resource=present; HttpOnly; SameSite=Lax; Path=/'}})}, async page => {
    const cdp = page.session!.cdp, targets = new Set<string>(); let opened = 0, closed = 0;
    const request = resourceRequester(async (): Promise<ResourceTarget> => {
      const {targetId} = await cdp.send('Target.createTarget', {url: 'about:blank', background: true, hidden: true}); targets.add(targetId); opened++;
      const {sessionId} = await cdp.send('Target.attachToTarget', {targetId, flatten: true});
      return {onClose: fn => cdp.on('Target.detachedFromTarget', p => {if (p.sessionId === sessionId) fn();}), send: (m, p, ms) => cdp.send(m, p, sessionId, ms), on: (m, fn) => cdp.on(m, fn, sessionId), close: async () => {await cdp.send('Target.closeTarget', {targetId}); targets.delete(targetId); closed++;}};
    }, url => {if (new URL(url).origin !== origin) throw new Error('Generated destination refused');});
    let at = Date.now(); const response = await request(origin + '/slow');
    assert(Date.now() - at < 3000, 'Headers are returned before the seven-second generated file finishes');
    assert.equal(response.status, 200); const reader = response.body!.getReader(); const first = await reader.read(); assert(first.value && first.value.length <= 65536); await reader.cancel();
    await sleep(100); const slow = records.find(r => r.path === '/slow')!; assert(slow.closed); assert(slow.sent < 512 * 1024, 'Cancellation stops the response before buffering the whole10MB file'); assert(slow.cookie, 'Chromium supplies its generated HttpOnly cookie');
    const head = await request(origin + '/head', {method: 'HEAD'}); assert.equal(head.body, null); assert.equal(head.headers.get('content-length'), '10485760'); assert.equal(records.find(r => r.path === '/head')!.method, 'HEAD');
    const part = await request(origin + '/range', {headers: {Range: 'bytes=65536-', 'If-Range': '"generated-v1"'}}); assert.equal(part.status, 206, JSON.stringify(records)); assert.equal(part.headers.get('set-cookie'), null); assert.deepEqual(Buffer.from(await part.arrayBuffer()), bytes.subarray(65536));
    const range = records.find(r => r.path === '/range')!; assert.equal(range.range, 'bytes=65536-'); assert.equal(range.ifRange, '"generated-v1"');
    const redirect = await request(origin + '/redirect'); assert.equal(redirect.url, origin + '/range'); assert.deepEqual(Buffer.from(await redirect.arrayBuffer()), bytes);
    const html = await request(origin + '/html'); assert((await html.text()).includes('<script>')); await sleep(100); assert.equal(executed, 0, 'Downloaded HTML and frames never execute');
    await assert.rejects(request(origin + '/refused'), /destination refused/); assert.equal(refusedDestinationRequests, 0, 'Redirect authorization runs before network delivery');
    await assert.rejects(request(origin + '/loop'), /redirected too many/); assert(records.filter(r => r.path === '/loop').length <= 13);
    const stop = new AbortController(); const stopped = await request(origin + '/stopped', {signal: stop.signal}); stop.abort(); await assert.rejects(stopped.arrayBuffer(), {name: 'AbortError'});
    const unauthorized = await request(origin + '/auth'); assert.equal(unauthorized.status, 401); await unauthorized.body?.cancel();
    for (let i = 0; i < 100 && targets.size; i++) await sleep(20);
    assert.equal(targets.size, 0); assert.equal(opened, closed, 'Every temporary target is released');
    console.log(JSON.stringify({headersWithoutBuffering: true, earlyCancellationBytes: slow.sent, browserCookie: true, head: true, range: true, attachment: true, redirectedFile: true, noHTMLExecution: true, redirectRefusal: true, redirectLimit: true, abort: true, unauthorized: true, targetsReleased: closed}));
  });
  assert.notEqual(result, null, 'Real Chromium required');
} finally {server.closeAllConnections(); server.close(); forbidden.closeAllConnections(); forbidden.close();}
console.log('PASS actual owned-resource streaming with generated files: cookies, bounded cancellation, HEAD/Range, attachments, redirects, no page execution, abort and complete temporary-target cleanup.');
