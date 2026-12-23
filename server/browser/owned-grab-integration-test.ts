import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {openDb} from '../db.ts';
import {Grabber} from './grabs.ts';
import {OwnedGrabEngine} from './owned-grab-engine.ts';
import {prepareOwnedJobPart, type PreparedGrabPart} from './owned-grab-parts.ts';
const data = process.env.DATA_DIR;
assert(data && path.resolve(data).startsWith(path.resolve(os.tmpdir()) + path.sep), 'A private scratch DATA_DIR is required');
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-grab-integration-')));
const db = openDb(path.join(root, 'generated.sqlite'));
const directory = path.join(root, 'files'); fs.mkdirSync(directory, {mode: 0o700});
let release!: () => void; const gate = new Promise<void>(r => {release = r;});
let grant: PreparedGrabPart | undefined, file = '', received = 0, fatal = 0;
const options: import('./owned-grab-engine.ts').OwnedGrabOptions = {
  request: async (_url, o) => new Response(new ReadableStream({start(controller) {controller.enqueue(Buffer.from('generated')); o.signal!.addEventListener('abort', () => controller.error(new DOMException('Stopped', 'AbortError')), {once: true});}})),
  prepare: order => {
    const row = db.prepare('select key, part, state from browser_grab_items where key = ?').get(order.key) as {key: string; part: string; state: string} | undefined;
    assert(row && row.part === order.file && row.state === 'running', 'Capture only the exact live job row');
    file = order.file!; grant = prepareOwnedJobPart(db, order, async () => {});
    const prepared = grant;
    return {open: async signal => {const part = await prepared.open(signal); return {...part, close: async () => {await gate; await part.close();}};}, discard: () => prepared.discard()};
  }, ask: async () => ({status: 200}), fatal: () => {fatal++;},
};
const engine = new OwnedGrabEngine(options);
engine.listen(value => {received = value.received ?? received;});
let room = 1024 ** 3;
const jobs = new Grabber(db, engine, {free: () => room, big: 100});
try {
  const job = jobs.create({page: {url: 'https://generated.example/page', title: 'Generated', host: 'generated.example'}, space: null, dir: directory, files: [{url: 'https://generated.example/file', name: 'generated.bin', program: false}]});
  assert(grant, 'The exact job must grant its part before the scheduler can clear or remove its row');
  const row = db.prepare('select key, part from browser_grab_items where grab = ?').get(job.id) as {key: string; part: string};
  for (const order of [
    {op: 'resume' as const, key: row.key, file: row.part, url: 'https://unlisted.example/other'},
    {op: 'cancel' as const, key: row.key, file: path.join(directory, 'other.part')},
    {op: 'cancel' as const, key: '999:0:0123456789', file: row.part},
  ]) assert.throws(() => prepareOwnedJobPart(db, order, async () => {}), /exact download job/);

  const end = Date.now() + 5000; while (!received) {assert(Date.now() < end, 'Generated transfer progress required'); await new Promise(r => setTimeout(r, 5));}
  jobs.stop(job.id);
  assert(fs.existsSync(file), 'The scheduler must leave part deletion to the owning engine until its writer closes');
  assert.equal(jobs.get(job.id).state, 'stopped');
  jobs.remove(job.id); assert.throws(() => jobs.get(job.id), /No such/);
  release(); await engine.settled(); assert(!fs.existsSync(file)); assert.equal(fatal, 0);
  options.request = async () => new Response('generated program', {headers: {'content-disposition': 'attachment; filename="unexpected.exe"'}});
  const program = jobs.create({page: {url: 'https://generated.example/page', title: 'Generated', host: 'generated.example'}, space: null, dir: directory, files: [{url: 'https://generated.example/program', name: 'report.txt', program: false}]});
  await engine.settled(); await jobs.idle();
  assert.equal(jobs.get(program.id).failed, 1); assert.match(jobs.get(program.id).error ?? '', /sent a program/);
  assert(!fs.existsSync(path.join(directory, 'report.txt'))); assert(!fs.existsSync(path.join(directory, 'unexpected.exe')));
  options.now = () => 0;
  options.request = async () => new Response(new ReadableStream({start(controller) {for (let i = 0; i < 8; i++) controller.enqueue(Buffer.alloc(32)); controller.close();}}));
  const unknown = jobs.create({page: {url: 'https://generated.example/page', title: 'Generated', host: 'generated.example'}, space: null, dir: directory, files: [{url: 'https://generated.example/unknown', name: 'unknown.bin', program: false}]});
  await engine.settled(); await jobs.idle();
  assert.equal(jobs.get(unknown.id).paused, 'big', 'Unknown-length chunked files must ask before exceeding the job approval limit');
  assert.equal(jobs.get(unknown.id).saved, 0); assert(!fs.existsSync(path.join(directory, 'unknown.bin')));
  assert.throws(() => jobs.resume(unknown.id), /over|large|GB/);
  jobs.resume(unknown.id, true); await engine.settled(); await jobs.idle(); assert.equal(jobs.get(unknown.id).saved, 1);
  options.request = async () => {room = 1; return new Response('generated disk fixture');};
  const disk = jobs.create({page: {url: 'https://generated.example/page', title: 'Generated', host: 'generated.example'}, space: null, dir: directory, files: [{url: 'https://generated.example/disk', name: 'disk.bin', program: false}]});
  await engine.settled(); await jobs.idle(); assert.equal(jobs.get(disk.id).paused, 'disk', 'A disk that loses room after start must pause before finalization');
  assert(!fs.existsSync(path.join(directory, 'disk.bin'))); room = 1024 ** 3;



} finally {release(); engine.order({op: 'reset'}); await engine.settled(); jobs.close(); db.close(); fs.rmSync(root, {recursive: true, force: true});}
console.log('PASS owned scheduler integration: stopped jobs retain the part until its live writer closes, then the authorized engine removes it.');
