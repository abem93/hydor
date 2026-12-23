import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {transferResource, type TransferOptions, type TransferProgress} from './owned-resource-transfer.ts';
import type {GrabResume} from '../desktop.ts';
const data = process.env.DATA_DIR;
assert(data && path.resolve(data).startsWith(path.resolve(os.tmpdir()) + path.sep), 'A private scratch DATA_DIR is required');
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hydor-transfer-'));
const url = 'https://generated.example/file';
const resume: GrabResume = {etag: '"one"', lastModified: 'Wed, 23 Dec 2026 10:00:00 GMT', total: 6, urlChain: [url]};
let number = 0;
async function fixture(before: string, run: (o: TransferOptions, news: TransferProgress[], marks: string[], stop: AbortController) => Promise<void>) {
  const file = await fs.open(path.join(root, String(++number)), 'wx+');
  await file.writeFile(before);
  const news: TransferProgress[] = [], marks: string[] = [], stop = new AbortController();
  const o: TransferOptions = {url, file, signal: stop.signal, request: async () => new Response('abcdef', {headers: {'content-length': '6'}}), mark: async (fd, source) => {assert.equal(fd, file); marks.push(source);}, progress: value => news.push(value)};
  try {await run(o, news, marks, stop);} finally {await file.close();}
}
const read = async (o: TransferOptions) => {const stat = await o.file.stat(), b = Buffer.alloc(stat.size); await o.file.read(b, 0, b.length, 0); return b.toString();};
try {
  await fixture('', async (o, news, marks) => {
    const result = await transferResource(o);
    assert.equal(await read(o), 'abcdef'); assert.equal(result.received, 6); assert.equal(result.total, 6);
    assert.deepEqual(marks, [url]); assert.equal(news.at(-1)?.received, 6);
  });
  await fixture('', async o => {
    o.request = async () => new Response('generated', {headers: {'content-disposition': "attachment; filename*=UTF-8''unexpected%20program.exe"}});
    const result = await transferResource(o); assert.equal((result as TransferProgress & {name?: string}).name, 'unexpected program.exe', 'Final server filename must reach the scheduler program-file guard');
  });
  await fixture('', async o => {
    o.had = true; const result = await transferResource(o); assert.equal(result.restarted, true, 'A missing saved part is reported as a restart');
  });
  await fixture('', async o => {
    o.request = async () => {const response = new Response('generated'); Object.defineProperty(response, 'url', {value: 'https://generated.example/final%20name.exe'}); return response;};
    const result = await transferResource(o); assert.equal(result.name, 'final name.exe', 'Redirect filename is used without a disposition');
  });
  await fixture('abc', async (o, news) => {
    o.resume = resume;
    o.request = async (asked, options) => {assert.equal(asked, url); assert.deepEqual(options.headers, {Range: 'bytes=3-', 'If-Range': '"one"'}); return new Response('def', {status: 206, headers: {'content-range': 'bytes 3-5/6', 'content-length': '3', etag: resume.etag, 'last-modified': resume.lastModified}});};
    const result = await transferResource(o); assert.equal(await read(o), 'abcdef'); assert.equal(result.restarted, false); assert.equal(news[0].received, 3);
  });
  await fixture('abc', async (o, news) => {o.resume = resume; const result = await transferResource(o); assert.equal(await read(o), 'abcdef'); assert(result.restarted); assert.equal(news[0].received, 0);});
  for (const headers of [
    {'content-range': 'bytes 2-5/6', 'content-length': '4'},
    {'content-range': 'bytes 3-4/6', 'content-length': '2'},
    {'content-range': 'bytes 3-5/7', 'content-length': '3'},
    {'content-range': 'bytes 3-5/6', 'content-length': '2'},
    {'content-range': 'bytes 3-5/6', 'content-length': '3', etag: '"changed"'},
    {'content-range': 'bytes 3-5/6', 'content-length': '3', 'last-modified': 'changed'},
  ]) await fixture('abc', async (o, _news, marks) => {
    o.resume = resume; let cancelled = 0;
    o.request = async () => new Response(new ReadableStream({cancel() {cancelled++;}}), {status: 206, headers: {etag: resume.etag, 'last-modified': resume.lastModified, ...headers}});
    await assert.rejects(transferResource(o), /partial download/); assert.equal(await read(o), 'abc'); assert.equal(cancelled, 2); assert.equal(marks.length, 0);
  });
  await fixture('abc', async o => {
    o.resume = resume; let requests = 0;
    o.request = async (_url, options) => {requests++; if (requests === 1) return new Response('bad', {status: 206, headers: {'content-range': 'bytes 1-3/6', 'content-length': '3'}}); assert.deepEqual(options.headers, {}); return new Response('new entity');};
    const result = await transferResource(o); assert.equal(requests, 2); assert(result.restarted); assert.equal(await read(o), 'new entity');
  });
  await fixture('abc', async o => {
    o.resume = resume;
    o.request = async () => {const response = new Response('def', {status: 206, headers: {'content-range': 'bytes 3-5/6', 'content-length': '3', etag: resume.etag, 'last-modified': resume.lastModified}}); Object.defineProperty(response, 'url', {value: 'https://other.example/file'}); return response;};
    await assert.rejects(transferResource(o), /partial download/); assert.equal(await read(o), 'abc');
  });
  await fixture('abc', async o => {o.resume = {...resume, etag: 'W/"one"'}; o.request = async (_url, options) => {assert.deepEqual(options.headers, {}); return new Response('new');}; const result = await transferResource(o); assert(result.restarted); assert.equal(await read(o), 'new'); assert.equal(result.total, 3);});
  for (const [body, length, message] of [['abc', '6', /whole/], ['abcdef', '3', /exceeds/], ['abc', '9007199254740992', /length/], ['abc', '-1', /length/]] as const) await fixture('', async (o, _news, marks) => {o.request = async () => new Response(body, {headers: {'content-length': length}}); await assert.rejects(transferResource(o), message); assert.equal(marks.length, 0);});
  await fixture('kept', async (o, _news, marks) => {o.request = async () => new Response('bad', {status: 403}); await assert.rejects(transferResource(o), /HTTP 403/); assert.equal(await read(o), 'kept'); assert.equal(marks.length, 0);});
  await fixture('kept', async o => {o.request = async () => new Response('decoded', {headers: {'content-encoding': 'gzip', 'content-length': '999', etag: '"encoded"', 'last-modified': 'encoded'}}); const result = await transferResource(o); assert.equal(await read(o), 'decoded'); assert.equal(result.total, 7); assert.equal(result.etag, ''); assert.equal(result.lastModified, '');});
  await fixture('kept', async o => {o.request = async () => new Response('unsupported', {headers: {'content-encoding': 'unknown'}}); await assert.rejects(transferResource(o), /encoding/); assert.equal(await read(o), 'kept');});
  await fixture('abc', async o => {o.resume = resume; let count = 0; o.request = async (_url, options) => {count++; if (count === 1) return new Response('encoded partial', {status: 206, headers: {'content-encoding': 'gzip'}}); assert.deepEqual(options.headers, {}); return new Response('decoded', {headers: {'content-encoding': 'gzip'}});}; const result = await transferResource(o); assert.equal(count, 2); assert.equal(await read(o), 'decoded'); assert(result.restarted); assert.equal(result.etag, '');});
  await fixture('', async (o, _news, marks, stop) => {stop.abort(); await assert.rejects(transferResource(o), {name: 'AbortError'}); assert.equal(marks.length, 0);});
  await fixture('', async (o, _news, marks, stop) => {o.progress = value => {if (value.received) stop.abort();}; await assert.rejects(transferResource(o), {name: 'AbortError'}); assert.equal(await read(o), 'abcdef'); assert.equal(marks.length, 0);});
  await fixture('', async (o, _news, _marks, stop) => {o.mark = async () => {stop.abort();}; await assert.rejects(transferResource(o), {name: 'AbortError'});});
  await fixture('', async o => {o.mark = async () => {throw new Error('Generated marking refusal');}; await assert.rejects(transferResource(o), /marking refusal/);});
  await fixture('', async (o, _news, marks) => {
    const write = o.file.write.bind(o.file), sync = o.file.sync.bind(o.file);
    const trace: string[] = [];
    o.file.write = ((buffer: Uint8Array, offset: number, length: number, position: number) => {trace.push('write'); return write(buffer, offset, Math.min(length, 2), position);}) as typeof o.file.write;
    o.file.sync = async () => {trace.push('sync'); await sync();};
    o.mark = async () => {trace.push('mark');};
    await transferResource(o); assert.equal(await read(o), 'abcdef'); assert.deepEqual(trace, ['write', 'write', 'write', 'sync', 'mark', 'sync']); assert.equal(marks.length, 0);
  });
  await fixture('', async (o, _news, marks) => {o.file.write = (async () => ({bytesWritten: 0})) as unknown as typeof o.file.write; await assert.rejects(transferResource(o), /could not be written/); assert.equal(marks.length, 0);});
  await fixture('', async (o, _news, marks) => {o.file.sync = async () => {throw new Error('Generated disk sync refusal');}; await assert.rejects(transferResource(o), /disk sync refusal/); assert.equal(marks.length, 0);});
  await fixture('kept', async o => {delete (o as Partial<TransferOptions>).mark; await assert.rejects(transferResource(o), /protection/); assert.equal(await read(o), 'kept');});
} finally {await fs.rm(root, {recursive: true, force: true});}
console.log('PASS owned transfer: positional writes, validated Range resume, restart on complete responses, malformed/truncated/oversized refusal, cancellation and required marking before completion.');
