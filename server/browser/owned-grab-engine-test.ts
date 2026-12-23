import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {OwnedGrabEngine, UncertainGrabRelease, type OwnedGrabOptions} from './owned-grab-engine.ts';
import type {GrabNews} from '../desktop.ts';
const data = process.env.DATA_DIR;
assert(data && path.resolve(data).startsWith(path.resolve(os.tmpdir()) + path.sep), 'A private scratch DATA_DIR is required');
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hydor-grab-engine-'));
const tick = () => new Promise(r => setTimeout(r, 0));
let serial = 0;
async function fixture(run: (engine: OwnedGrabEngine, state: {news: GrabNews[]; events: string[]; options: OwnedGrabOptions; file: string; gateClose(): void; opened(): number; fatal(): number}) => Promise<void>) {
  const file = path.join(root, String(++serial)), news: GrabNews[] = [], events: string[] = [];
  let opened = 0, active = 0, fatal = 0, release!: () => void;
  const closeGate = new Promise<void>(r => {release = r;});
  const options: OwnedGrabOptions = {
    request: async (_url, o) => new Response(new ReadableStream({start(controller) {controller.enqueue(Buffer.from('abc')); o.signal!.addEventListener('abort', () => controller.error(new DOMException('Stopped', 'AbortError')), {once: true});}})),
    prepare: () => ({
      open: async () => {opened++; active++; assert.equal(active, 1, 'Only one writer may hold a part'); events.push('open'); const handle = await fs.open(file, opened === 1 ? 'wx+' : 'r+'); return {file: handle, mark: async () => {events.push('mark');}, close: async () => {await closeGate; await handle.close(); active--; events.push('close');}};},
      discard: async () => {assert.equal(active, 0); events.push('discard'); await fs.rm(file, {force: true});},
    }),
    ask: async () => ({status: 200}), fatal: () => {fatal++; events.push('fatal');},
  };
  const engine = new OwnedGrabEngine(options); engine.listen(value => {news.push(value);});
  try {await run(engine, {news, events, options, file, gateClose: release, opened: () => opened, fatal: () => fatal});}
  finally {release(); engine.order({op: 'reset'}); await engine.settled();}
}
const start = {op: 'start' as const, key: '1:0:generated', url: 'https://generated.example/file', file: 'caller-authorized-part'};
try {
  await fixture(async (engine, s) => {
    let prepared = 0; const prepare = s.options.prepare; s.options.prepare = order => {prepared++; return prepare(order);};
    engine.order(start); assert.equal(prepared, 1, 'Part authority is captured synchronously');
    while (!s.news.some(x => x.received === 3)) await tick();
    engine.order({op: 'pause', key: start.key}); engine.order({...start, op: 'resume'});
    s.options.request = async () => new Response('abcdef');
    await tick(); assert.equal(s.opened(), 1, 'Resume waits for the previous fd close');
    assert(!s.news.some(x => x.state === 'paused'));
    s.gateClose(); await engine.settled();
    assert.equal(prepared, 1, 'Pause/resume retains the original inode grant');
    assert.equal(s.opened(), 2); assert.deepEqual(s.events, ['open', 'close', 'open', 'mark', 'close']);
    assert.equal(s.news.filter(x => x.state === 'paused').length, 1); assert.equal(s.news.filter(x => x.state === 'done').length, 1);
    assert.equal(await fs.readFile(s.file, 'utf8'), 'abcdef'); assert.equal(s.fatal(), 0);
    assert.equal(s.news.at(-1)?.restarted, true);
  });
  await fixture(async (engine, s) => {
    engine.order(start); while (!s.news.some(x => x.received === 3)) await tick();
    engine.order({...start, op: 'resume'}); assert.equal(s.opened(), 1, 'Duplicate resume is ignored while running');
    engine.order({op: 'cancel', key: start.key, file: start.file}); await tick(); assert(!s.events.includes('discard'));
    s.gateClose(); await engine.settled(); assert.deepEqual(s.events, ['open', 'close', 'discard']);
    assert(!s.news.some(x => x.state === 'done' || x.state === 'failed')); await assert.rejects(fs.stat(s.file), {code: 'ENOENT'});
  });
  await fixture(async (engine, s) => {
    engine.order(start); while (!s.news.some(x => x.received === 3)) await tick();
    engine.order({op: 'reset'}); s.gateClose(); await engine.settled(); assert.equal(await fs.readFile(s.file, 'utf8'), 'abc'); assert(!s.news.some(x => x.state === 'done' || x.state === 'failed')); assert.equal(s.fatal(), 0);
  });
  await fixture(async (engine, s) => {
    s.options.request = async () => new Response('done');
    const prepare = s.options.prepare;
    s.options.prepare = m => {const grant = prepare(m); return {...grant, open: async signal => {const part = await grant.open(signal); return {...part, close: async () => {await part.close(); throw new Error('Generated uncertain release');}};}};};
    s.gateClose(); engine.order(start); await engine.settled(); assert.equal(s.fatal(), 1); assert(!s.news.some(x => x.state === 'done'));
    engine.order({...start, op: 'resume'}); await engine.settled(); assert.equal(s.opened(), 1, 'No new writer after uncertain release'); assert.equal(s.news.at(-1)?.state, 'failed'); await assert.rejects(engine.ask('https://generated.example/file', ''), /closed/);
  });
  await fixture(async (engine, s) => {
    s.options.request = async () => new Response('done');
    const prepare = s.options.prepare;
    s.options.prepare = m => {const grant = prepare(m); return {...grant, open: async signal => {const part = await grant.open(signal); return {...part, mark: async () => {throw new Error('Generated platform marking refusal');}};}};};
    s.gateClose(); engine.order(start); await engine.settled(); assert.equal(s.news.at(-1)?.state, 'failed'); assert(!s.news.some(x => x.state === 'done')); assert.equal(s.fatal(), 0);
  });
  await fixture(async (engine, s) => {s.options.prepare = () => {throw new UncertainGrabRelease('Generated uncertain open cleanup');}; s.gateClose(); engine.order(start); await engine.settled(); assert.equal(s.fatal(), 1); assert.equal(s.news.at(-1)?.state, 'failed');});
  await fixture(async (engine, s) => {
    s.options.prepare = () => {throw new Error('Generated authority refusal');};
    engine.order({op: 'cancel', key: start.key, file: start.file});
    assert.equal(s.fatal(), 1); await engine.settled(); assert.equal(s.opened(), 0);
  });
  await fixture(async (engine, s) => {
    s.options.prepare = () => {throw new Error('Generated authority refusal');};
    engine.order(start); await engine.settled(); assert.equal(s.opened(), 0); assert.equal(s.news.at(-1)?.state, 'failed'); assert.equal(s.fatal(), 0);
  });
  await fixture(async (engine, s) => {
    const prepare = s.options.prepare;
    s.options.request = async () => {throw new Error('Use the job-bound request');};
    s.options.prepare = order => ({...prepare(order), request: async () => new Response(new ReadableStream({start(controller) {for (let i = 0; i < 100; i++) controller.enqueue(Buffer.alloc(1024)); controller.close();}}))});
    s.options.now = () => 0; s.gateClose(); engine.order(start); await engine.settled();
    assert.equal(s.news.filter(x => x.state === 'progress').length, 3, 'Headers, first bytes and final size are immediate; intermediate chunk progress is throttled');
    assert.equal(s.news.at(-1)?.state, 'done'); assert.equal(s.news.at(-1)?.received, 100 * 1024, 'Completion retains the latest byte count');
  });
  await fixture(async (engine, s) => {engine.order(start); engine.order({op: 'pause', key: start.key}); s.gateClose(); await engine.settled(); assert.equal(s.opened(), 0);});
} finally {await fs.rm(root, {recursive: true, force: true});}
console.log('PASS owned grab engine: serialized file leases, pause/resume ordering, duplicate suppression, cancel-after-close, quiet reset, marking failure and fail-closed uncertain release.');
