import assert from 'node:assert/strict';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {downloadMarker, markOwnedDownload} from './owned-download-marker.ts';
const data = process.env.DATA_DIR;
assert(data && path.resolve(data).startsWith(path.resolve(os.tmpdir()) + path.sep), 'A private scratch DATA_DIR is required');
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-marker-bridge-')));
let serial = 0;
async function fixture(mode: string, run: (marker: ReturnType<typeof downloadMarker>, file: fsp.FileHandle, stop: AbortController, record: string, permissions: {allowed: boolean}) => Promise<void>) {
  const folder = path.join(root, String(++serial)); fs.mkdirSync(folder, {mode: 0o700});
  const record = path.join(folder, 'record.json'), executable = path.join(folder, 'generated-helper.mjs');
  const body = `#!${process.execPath}
import fs from 'node:fs';
let bytes='';process.stdin.on('data',b=>bytes+=b);process.stdin.on('end',()=>{const p=JSON.parse(bytes);const part=Buffer.alloc(9);fs.readSync(3,part,0,9,0);fs.writeFileSync(${JSON.stringify(record)},JSON.stringify({pid:process.pid,url:p.url,args:process.argv.slice(2),part:part.toString()}));const reply={type:'download-mark-reply',id:p.id,marked:true};const mode=${JSON.stringify(mode)};if(mode==='timeout'){process.on('SIGTERM',()=>{});setInterval(()=>{},1000);return;}if(mode==='bad-id')reply.id='wrong';if(mode==='extra')reply.extra=true;if(mode==='false')reply.marked=false;if(mode==='overflow')return process.stdout.write('x'.repeat(8192));if(mode==='bad-json')return process.stdout.write('not json');if(mode==='exit')return process.exit(1);process.stdout.write(JSON.stringify(reply)+String.fromCharCode(10));});
`;
  fs.writeFileSync(executable, body, {mode: 0o700});
  const file = await fsp.open(path.join(folder, 'generated.part'), 'wx+'); await file.writeFile('generated');
  const stop = new AbortController(), permissions = {allowed: true};
  const marker = downloadMarker({executable, authorize: () => {if (!permissions.allowed) throw new Error('Generated ownership refused');}, timeoutMs: mode === 'timeout' ? 1000 : 2000, killGraceMs: 20});
  try {await run(marker, file, stop, record, permissions);} catch (error) {
    if (mode === 'valid') {const probe = spawnSync(executable, ['--mark-owned-download'], {input: JSON.stringify({id: '00000000-0000-4000-8000-000000000000', url: 'https://generated.example/file'}), stdio: ['pipe', 'pipe', 'pipe', file.fd], timeout: 2000, encoding: 'utf8'}); console.log(JSON.stringify({mode, status: probe.status, error: probe.error?.message, stderr: probe.stderr, stdout: probe.stdout, helper: body}));}
    throw error;
  } finally {await file.close();}
}
try {
  await fixture('valid', async (marker, file, stop, record) => {await marker(file, 'https://generated.example/file?signature=private#fragment', stop.signal); const value = JSON.parse(fs.readFileSync(record, 'utf8')); assert.equal(value.url, 'https://generated.example/file'); assert.deepEqual(value.args, ['--mark-owned-download']); assert.equal(value.part, 'generated');});
  for (const mode of ['bad-id','extra','false','overflow','bad-json','exit']) await fixture(mode, async (marker, file, stop) => {await assert.rejects(marker(file, 'https://generated.example/file', stop.signal), /could not be protected/);});
  await fixture('valid', async (marker, file, stop, record, permissions) => {permissions.allowed = false; await assert.rejects(marker(file, 'https://generated.example/file', stop.signal), /ownership refused/); assert(!fs.existsSync(record));});
  await fixture('valid', async (marker, file, stop, _record, permissions) => {const pending = marker(file, 'https://generated.example/file', stop.signal); permissions.allowed = false; await assert.rejects(pending, /ownership refused/);});
  await fixture('valid', async (marker, file, stop, record) => {stop.abort(); await assert.rejects(marker(file, 'https://generated.example/file', stop.signal), {name: 'AbortError'}); assert(!fs.existsSync(record));});
  await fixture('timeout', async (marker, file, stop, record) => {await assert.rejects(marker(file, 'https://generated.example/file', stop.signal), /could not be protected/); const value = JSON.parse(fs.readFileSync(record, 'utf8')); assert.throws(() => process.kill(value.pid, 0), {code: 'ESRCH'});});
  await fixture('timeout', async (marker, file, stop, record) => {const pending = marker(file, 'https://generated.example/file', stop.signal); void pending.catch(() => {}); const end = Date.now()+2000; while (!fs.existsSync(record)) {assert(Date.now()<end); await new Promise(r=>setTimeout(r,5));} stop.abort(); await assert.rejects(pending, {name: 'AbortError'}); const value = JSON.parse(fs.readFileSync(record, 'utf8')); assert.throws(() => process.kill(value.pid, 0), {code: 'ESRCH'});});
  await fixture('valid', async (_marker, file, stop) => {await assert.rejects(markOwnedDownload(file, 'https://generated.example/file', stop.signal), /owned desktop backend/);});
} finally {fs.rmSync(root, {recursive: true, force: true});}
console.log('PASS download marker bridge: inherited exact descriptor, token-free metadata address, strict correlated acknowledgement, mode/approval refusal, bounded output and helper termination before timeout/abort settles.');
