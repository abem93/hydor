import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import {gzipSync, deflateSync, brotliCompressSync} from 'node:zlib';
import path from 'node:path';
import {CdpSession} from './cdp.ts';
import {OwnedResourceTargets} from './owned-resource-targets.ts';
import {resourceRequester} from './owned-resource-request.ts';
import {transferResource, type TransferProgress} from './owned-resource-transfer.ts';
import {withPage} from './reading/page-for-tests.ts';
const data = process.env.DATA_DIR;
assert(data && path.resolve(data).startsWith(path.resolve(os.tmpdir()) + path.sep), 'A private scratch DATA_DIR is required');
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hydor-real-transfer-'));
const bytes = Buffer.alloc(256 * 1024); for (let i = 0; i < bytes.length; i++) bytes[i] = i % 251;
const decoded = Buffer.from('Generated encoded fixture '.repeat(100));
const encodings: Record<string, Buffer> = {gzip: gzipSync(decoded), deflate: deflateSync(decoded), br: brotliCompressSync(decoded)};
const seen: {range?: string; ifRange?: string; cookie: boolean}[] = [];
try {
  const result = await withPage('owned-file-transfer', {
    '/seed': () => ({body: '<title>Generated normal tab</title>', headers: {'Set-Cookie': 'generated-transfer=yes; HttpOnly; SameSite=Lax; Path=/'}}),
    '/encoded': req => {const coding = new URL(req.url!, 'http://generated').searchParams.get('coding') ?? 'gzip'; const body = encodings[coding]; assert(body); return {body, headers: {'Content-Encoding': coding, 'Content-Length': String(body.length), ETag: '"encoded"', 'Last-Modified': 'Wed, 23 Dec 2026 10:00:00 GMT'}};},
    '/file': req => {
      const cookie = (req.headers.cookie ?? '').includes('generated-transfer=yes');
      seen.push({range: req.headers.range, ifRange: req.headers['if-range'] as string | undefined, cookie});
      assert(cookie);
      const start = /^bytes=(\d+)-$/.exec(req.headers.range ?? ''), offset = start ? Number(start[1]) : 0;
      return {status: start ? 206 : 200, type: 'application/octet-stream', headers: {'Content-Length': String(bytes.length - offset), ETag: '"generated-v1"', 'Last-Modified': 'Wed, 23 Dec 2026 10:00:00 GMT', ...(start ? {'Content-Range': `bytes ${offset}-${bytes.length - 1}/${bytes.length}`} : {})}, body: bytes.subarray(offset)};
    },
  }, async page => {
    const cdp = page.session!.cdp, origin = new URL(page.url).origin;
    const manager = new OwnedResourceTargets(cdp, error => {throw error;});
    let failure: Error | undefined;
    const off = [
      cdp.on('Target.attachedToTarget', (p, parent) => {
        if (parent) return;
        const session = new CdpSession(cdp, p.sessionId);
        void manager.attached(p.targetInfo.targetId, session).then(owned => {if (!owned) return session.send('Runtime.runIfWaitingForDebugger');}).catch(error => {failure = error;});
      }),
      cdp.on('Target.detachedFromTarget', p => {manager.detached(p.sessionId, p.targetId); cdp.dropSession(p.sessionId);}),
      cdp.on('Target.targetDestroyed', p => manager.destroyed(p.targetId)),
    ];
    cdp.onClose(() => manager.shutdown());
    try {
      await cdp.send('Target.setAutoAttach', {autoAttach: true, waitForDebuggerOnStart: true, flatten: true});
      const request = resourceRequester(() => manager.open(), url => {assert.equal(new URL(url).origin, origin);});
      for (const coding of Object.keys(encodings)) {
        const encodedFile = await fs.open(path.join(root, coding), 'wx+');
        try {
          const done = await transferResource({url: origin + '/encoded?coding=' + coding, file: encodedFile, request, signal: new AbortController().signal, mark: async () => {}, progress: () => {}});
          assert.equal(done.total, decoded.length); assert.equal(done.etag, ''); assert.equal(done.lastModified, '');
          assert((await fs.readFile(path.join(root, coding))).equals(decoded), coding + ': exact decoded bytes');
        } finally {await encodedFile.close();}
      }
      const file = await fs.open(path.join(root, 'part'), 'wx+'), url = origin + '/file';
      let latest!: TransferProgress, marked = 0;
      const stop = new AbortController();
      try {
        await assert.rejects(transferResource({url, file, request, signal: stop.signal, mark: async () => {marked++;}, progress: value => {latest = value; if (value.received >= 64 * 1024) stop.abort();}}), {name: 'AbortError'});
        const partial = await file.stat(); assert(partial.size > 0 && partial.size < bytes.length); assert.equal(marked, 0);
        const done = await transferResource({url, file, request, signal: new AbortController().signal, resume: {...latest, total: bytes.length}, mark: async () => {marked++;}, progress: value => {latest = value;}});
        assert.equal(done.received, bytes.length); assert.equal(done.restarted, false); assert.equal(marked, 1);
        assert.deepEqual(await fs.readFile(path.join(root, 'part')), bytes);
        assert.deepEqual(seen.map(x => x.range), [undefined, `bytes=${partial.size}-`]); assert.equal(seen[1].ifRange, '"generated-v1"');
        assert.equal(await page.evaluate('document.title'), 'Generated normal tab'); assert(!failure, failure?.message);
      } finally {await file.close();}
    } finally {for (const close of off) close(); manager.shutdown();}
  });
  assert.notEqual(result, null, 'Real Chromium required');
} finally {await fs.rm(root, {recursive: true, force: true});}
console.log('PASS real owned file transfer: HttpOnly cookie stays in Chromium, pause preserves a real partial file, Range/If-Range resume reproduces exact bytes, and marking is required before completion.');
