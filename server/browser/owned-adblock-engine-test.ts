import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createRequire} from 'node:module';
import {Request} from '@ghostery/adblocker';
import {AD_FILTER_LISTS, adListsToUse} from '../../shared/browser.ts';
import {RESOURCES_URL} from '../../desktop/adblock-lists.cjs';
import {OwnedAdblockEngine} from './owned-adblock-engine.ts';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-owned-adblock-'));
const prefs = {adblock: true, cookieBanners: true, adLists: [] as string[]};
const calls: {url: string; init: RequestInit}[] = [];
let offline = false, oversized = false, pending: (() => void) | undefined;
let pause: {started(): void; wait: Promise<void>} | undefined;
let oversizedStream = false, streamed = false;
const known = new Set(AD_FILTER_LISTS.flatMap(l => l.urls)); known.add(RESOURCES_URL);
const fakeFetch: typeof fetch = async (input, init = {}) => {
  const url = String(input); assert(known.has(url), 'Only shipped catalog URLs are requested');
  assert.equal(init.redirect, 'error'); assert(init.signal); init.signal.throwIfAborted();
  calls.push({url, init});
  if (pause) {const gate = pause; pause = undefined; gate.started(); await gate.wait; init.signal.throwIfAborted();}
  if (pending) {const callback = pending; pending = undefined; callback(); await new Promise((_, reject) => init.signal!.addEventListener('abort', () => reject(init.signal!.reason), {once: true}));}
  if (offline) throw new Error('Generated offline network');
  if (oversizedStream) {
    if (streamed) return new Response(null, {status: 503});
    streamed = true;
    return new Response(new ReadableStream({start(controller) {controller.enqueue(new Uint8Array(13 * 1024 * 1024)); controller.enqueue(new Uint8Array(12 * 1024 * 1024)); controller.close();}}));
  }
  if (oversized) return new Response('generated', {headers: {'content-length': String(25 * 1024 * 1024)}});
  if (url === RESOURCES_URL) return new Response(JSON.stringify({scriptlets: [], redirects: []}));
  const privacy = /privacy/i.test(url);
  return new Response('! Expires: 4 days\n' + (privacy ? '||tracker.generated.invalid^\n' : '||ads.generated.invalid^\nsite.generated.invalid##.generated-bait\n'));
};
const request = (host: string) => Request.fromRawDetails({url: `https://${host}/ad.js`, sourceUrl: 'https://site.generated.invalid/', type: 'script'});
const diagnostics: string[][] = [];
const make = (name: string) => new OwnedAdblockEngine({dir: path.join(root, name), fetch: fakeFetch, log: (...args) => diagnostics.push(args.map(String))});
const instances: OwnedAdblockEngine[] = [];
try {
  const engine = make('main'); instances.push(engine);
  const frame = {url: 'https://site.generated.invalid/', hostname: 'site.generated.invalid', domain: 'generated.invalid', getBaseRules: true, getInjectionRules: true, getRulesFromHostname: true, getRulesFromDOM: false};
  assert.equal(engine.cosmetics(frame), null, 'Unconfigured engines have no page effects');
  assert.equal(await engine.refresh(), false); assert.equal(calls.length, 0);
  engine.configure({...prefs, adLists: ['unknown', 'https://untrusted.invalid/list', 'ublock-injected', 'easylist-cookies']});
  assert.equal(calls.length, 0, 'Configuration alone never downloads lists');
  const first = engine.refresh(); assert.equal(engine.refresh(), first, 'Concurrent ordinary updates share one job');
  assert.equal(await first, true, JSON.stringify(diagnostics)); assert(engine.engine);
  assert.equal(fs.statSync(path.join(root,'main')).mode&0o077,0,'New filter cache directories are private');const cold=make('before-browser/adblock');instances.push(cold);cold.configure(prefs);assert(await cold.refresh());assert.equal(fs.statSync(path.join(root,'before-browser')).mode&0o077,0,'An initial list update does not create a shared browser parent');
  assert(engine.engine.match(request('ads.generated.invalid')).match);
  assert.match(engine.cosmetics(frame)!.styles, /generated-bait/, 'Owned engines use the shared desktop calculation');
  const tracker = engine.engine.match(request('tracker.generated.invalid'));
  assert(tracker.match); assert.equal(engine.kind(tracker.filter?.getId(), 'tracker.generated.invalid'), 'tracker');
  assert(!engine.engine.match(request('ordinary.generated.invalid')).match);
  assert.deepEqual(engine.status().ids, adListsToUse(prefs).map(l => l.id));
  assert(engine.status().rules > 0); assert.equal(engine.status().updating, false);
  const count = calls.length;
  offline = true;
  const freshSnapshot = engine.engine;
  assert.equal(await engine.refresh(), true); assert.equal(calls.length, count, 'Fresh cache loads without any network call');
  assert.equal(engine.engine === freshSnapshot, true, 'Fresh unchanged caches preserve the current engine identity');
  await engine.close(); assert.equal(engine.engine, null);assert.equal(engine.cosmetics(frame), null, 'Closed engines cannot supply page effects');
  const restart = make('main'); instances.push(restart); restart.configure(prefs);
  assert.equal(await restart.refresh(), true); assert.equal(calls.length, count, 'Serialized engine survives a process-owner restart');
  assert(restart.engine?.match(request('ads.generated.invalid')).match);
  const beforeFailure = restart.engine;
  assert.equal(await restart.refresh(true), true, 'A failed refresh retains a matching selected-list snapshot');
  assert.equal(restart.confirmedUpdate(),false,'A usable cached engine does not claim a failed network update succeeded');
  assert.equal(restart.engine, beforeFailure); assert(calls.length > count, 'A later forced refresh is not swallowed by an already resolved promise');
  const beforeOff = calls.length;
  restart.configure({...prefs, adblock: false}); assert.equal(restart.engine, null);assert.equal(restart.cosmetics(frame), null, 'Disabled engines cannot supply page effects');
  assert.equal(await restart.refresh(), false); assert.equal(calls.length,beforeOff,'Disabled blocking never downloads automatically');
  offline=false;assert.equal(await restart.refresh(true),true,'An explicit user refresh works while blocking remains off, as in the original desktop');assert(calls.length>beforeOff);assert.equal(restart.engine,null);assert.equal(restart.cosmetics(frame),null);assert.equal(restart.confirmedUpdate(),true);

  restart.configure({...prefs, cookieBanners: false}); assert.equal(restart.engine, null, 'A prior cookie-list snapshot cannot satisfy changed consent');
  assert.equal(await restart.refresh(), true); assert(!restart.status().ids.includes('easylist-cookies'));
  await restart.close();

  offline = false;
  const cancelled = make('cancelled'); instances.push(cancelled); cancelled.configure(prefs);
  let started!: () => void; const signalStarted = new Promise<void>(resolve => {started = resolve;}); pending = started;
  const updating = cancelled.refresh(); await signalStarted;
  cancelled.configure({...prefs, adblock: false}); assert.equal(await updating, false);
  assert.equal(cancelled.engine, null); assert.equal(cancelled.status().updating, false);
  assert(!fs.existsSync(path.join(root, 'cancelled', 'engine.bin')), 'Revoked work cannot publish a filter engine');
  await cancelled.close();

  const forced = make('forced'); instances.push(forced); forced.configure(prefs);
  let resume!: () => void, began!: () => void;
  const waiting = new Promise<void>(resolve => {began = resolve;});
  pause = {started: began, wait: new Promise<void>(resolve => {resume = resolve;})};
  const beforeForced = calls.length, ordinary = forced.refresh(); await waiting;
  const forceFollowup = forced.refresh(true); assert.notEqual(forceFollowup, ordinary);
  assert.equal(forced.refresh(true), forceFollowup, 'Repeated force requests share the queued force round');
  resume(); assert.equal(await ordinary, true); assert.equal(await forceFollowup, true);
  assert.equal(calls.length - beforeForced, 2 * (adListsToUse(prefs).length + 1), 'A force request during a current round runs exactly one subsequent fetch round');
  await forced.close();

  const closing = make('closing'); instances.push(closing); closing.configure(prefs);
  let closingStarted!: () => void; const beganClose = new Promise<void>(resolve => {closingStarted = resolve;}); pending = closingStarted;
  const closeUpdate = closing.refresh(); await beganClose; await closing.close();
  assert.equal(await closeUpdate, false); assert.equal(closing.engine, null);
  assert(!fs.existsSync(path.join(root, 'closing', 'engine.bin')), 'Shutdown cannot publish a late filter engine');

  oversized = true;
  const bounded = make('bounded'); instances.push(bounded); bounded.configure(prefs);
  assert.equal(await bounded.refresh(), false); assert.equal(bounded.engine, null);
  assert(!fs.existsSync(path.join(root, 'bounded', 'engine.bin')), 'Oversized replies never reach the worker');
  await bounded.close(); oversized = false;

  oversizedStream = true;
  const streamBound = make('stream-bound'); instances.push(streamBound); streamBound.configure(prefs);
  assert.equal(await streamBound.refresh(), false); assert(streamed);
  assert.equal(streamBound.engine, null, 'Actual streamed bytes are bounded even without Content-Length');
  assert(!fs.existsSync(path.join(root, 'stream-bound', 'engine.bin')));
  await streamBound.close(); oversizedStream = false;

  const corrupted = make('main'); instances.push(corrupted); corrupted.configure({...prefs, cookieBanners: false});
  const file = path.join(root, 'main', 'engine.bin'); const bytes = fs.readFileSync(file); bytes[0] ^= 0xff; fs.writeFileSync(file, bytes);
  assert.equal(await corrupted.refresh(), true, 'A corrupt byte cache is rebuilt from intact list copies');
  assert(corrupted.engine?.match(request('ads.generated.invalid')).match);
  const loaded = Object.keys(createRequire(import.meta.url).cache);
  assert(!loaded.some(p => p.includes('/@ghostery/adblocker-electron/')), 'The portable engine does not load the Electron wrapper');
  await corrupted.close(); const lastCalls = calls.length;
  corrupted.configure(prefs); assert.equal(await corrupted.refresh(true), false); assert.equal(calls.length, lastCalls);
  console.log('Portable owned adblock engine: real worker and filter matching, fixed catalog, persistence, offline reuse, consent changes, cancellation, response bounds and corruption recovery passed. Browser/UI adapter remains separate.');
} finally {await Promise.all(instances.map(i => i.close())); fs.rmSync(root, {recursive: true, force: true});}
