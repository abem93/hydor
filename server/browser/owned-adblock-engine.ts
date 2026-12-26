// Portable filter-list lifecycle. Browser interception and page injection remain separate adapters.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {Worker} from 'node:worker_threads';
import {FiltersEngine} from '@ghostery/adblocker';
import {adListsToUse, isOptionalAdList, type BrowsingPrefs, type AdblockStats} from '../../shared/browser.ts';
import {createListStore, type AdblockList} from '../../desktop/adblock-lists.cjs';
import type {AdblockBuildInput, AdblockBuildResult} from '../../desktop/adblock-build.cjs';
import {cosmeticsFor, type CosmeticInput, type CosmeticResult} from '../../desktop/adblock-cosmetics.cjs';
import {APP_ROOT} from '../config.ts';

const require = createRequire(import.meta.url);
const digest = (bytes: Uint8Array | string) => crypto.createHash('sha256').update(bytes).digest('hex');
const {workerSource, ENV, CONFIG} = require(path.join(APP_ROOT, 'desktop/adblock-build.cjs')) as typeof import('../../desktop/adblock-build.cjs');
const VERSION = 'owned-adblock-1:' + digest(JSON.stringify({workerSource, ENV, CONFIG, library: require('@ghostery/adblocker/package.json').version}));
const MAX_CACHE = 128 * 1024 * 1024;
type Prefs = Pick<BrowsingPrefs, 'adblock' | 'cookieBanners' | 'adLists'>;
interface Snapshot {key: string; engine: FiltersEngine; ids: string[]; rules: number; updatedAt: number | null; trackerIds: Set<number>; trackerHosts: Set<string>}
export interface OwnedAdblockOptions {
  dir: string;
  fetch?: typeof globalThis.fetch;
  now?: () => number;
  log?: (...values: unknown[]) => void;
}

export class OwnedAdblockEngine {
  private lists: AdblockList[] = [];
  private enabled = false;
  private closed = false;
  private generation = 0;
  private configured = '';
  private snapshot: Snapshot | null = null;
  private serial: Promise<unknown> = Promise.resolve();
  private inflight?: {generation: number; force: boolean; promise: Promise<boolean>};
  private fetchController?: AbortController;
  private worker?: Worker;
  private downloaded = 0;
  private explicitFetch = false;
  private acknowledgedGeneration = -1;
  private updating = false;
  private error = '';
  private store: ReturnType<typeof createListStore>;
  private now: () => number;
  constructor(private options: OwnedAdblockOptions) {
    if (!path.isAbsolute(options.dir)) throw new Error('The filter cache needs an absolute path');
    this.now = options.now ?? Date.now;
    this.store = createListStore({dir: options.dir, now: this.now, log: options.log, fetch: (url, init = {}) => {
      if (this.closed || !this.enabled && !this.explicitFetch || !this.fetchController || this.fetchController.signal.aborted) return Promise.reject(new Error('Filter update stopped'));
      const signal = AbortSignal.any([this.fetchController.signal, ...(init.signal ? [init.signal] : [])]);
      return (async () => {
        const address = new URL(typeof url === 'string' || url instanceof URL ? String(url) : url.url);
        if (address.protocol !== 'https:' || address.username || address.password) throw new Error('Filter lists require HTTPS');
        const response = await (options.fetch ?? globalThis.fetch)(url, {...init, redirect: 'error', signal});
        if (!response.ok) {await response.body?.cancel(); return new Response(null, {status: response.status, headers: response.headers});}
        const cap = 24 * 1024 * 1024;
        const reader = response.body?.getReader();
        if (!reader) return response;
        const chunks: Uint8Array[] = []; let length = 0;
        try {
          if (Number(response.headers.get('content-length')) > cap) throw new Error('The filter list is too large');
          for (;;) {
            signal.throwIfAborted(); const chunk = await reader.read(); if (chunk.done) break;
            length += chunk.value.byteLength; this.downloaded += chunk.value.byteLength;
            if (length > cap || this.downloaded > 96 * 1024 * 1024) throw new Error('The filter update is too large');
            chunks.push(chunk.value);
          }
          return new Response(Buffer.concat(chunks), {status: response.status, headers: response.headers});
        } finally {await reader.cancel().catch(() => {}); reader.releaseLock();}
      })();
    }});
  }
  configure(prefs: Prefs): void {
    if (this.closed) return;
    const lists = adListsToUse({...prefs, adLists: prefs.adLists.filter(isOptionalAdList)});
    const key = JSON.stringify(lists);
    if (key === this.configured && prefs.adblock === this.enabled) return;
    this.generation++;
    this.fetchController?.abort();
    void this.worker?.terminate();
    this.configured = key; this.lists = lists; this.enabled = prefs.adblock;
    this.error = ''; this.updating = false;
  }
  get engine(): FiltersEngine | null {
    const s = this.snapshot;
    return !this.closed && this.enabled && s && s.ids.join(',') === this.lists.map(l => l.id).join(',') ? s.engine : null;
  }
  confirmedUpdate(){return !this.closed&&this.acknowledgedGeneration===this.generation;}
  cosmetics(input: CosmeticInput): CosmeticResult | null {
    const engine = this.engine;
    return engine ? cosmeticsFor(engine, input) : null;
  }
  status(): AdblockStats['lists'] {
    const s = this.snapshot;
    return {updatedAt: s?.updatedAt ?? null, rules: s?.rules ?? 0, ids: s ? [...s.ids] : [], updating: this.updating, ...(this.error ? {error: this.error} : {})};
  }
  kind(filterId: number | undefined, host: string): 'ad' | 'tracker' {
    const s = this.snapshot;
    if (s && filterId !== undefined && s.trackerIds.has(filterId)) return 'tracker';
    for (let h = host; h && h.includes('.'); h = h.slice(h.indexOf('.') + 1)) if (s?.trackerHosts.has(h)) return 'tracker';
    return 'ad';
  }
  /** Resolves whether the requested snapshot is available; status reports update failures separately. */
  refresh(force = false): Promise<boolean> {
    if (this.closed || !this.enabled && !force) return Promise.resolve(false);
    const generation = this.generation;
    if (this.inflight?.generation === generation && (!force || this.inflight.force)) return this.inflight.promise;
    const promise = this.serial.then(() => this.update(generation, force)).finally(() => {if (this.inflight?.promise === promise) this.inflight = undefined;});
    this.serial = promise.catch(() => {});
    this.inflight = {generation, force, promise};
    return promise;
  }
  async close(): Promise<void> {
    this.closed = true; this.generation++; this.snapshot = null;
    this.fetchController?.abort();
    const worker = this.worker;
    if (worker) await worker.terminate();
    await this.serial;
  }
  private valid(generation: number, explicit = false) {return !this.closed && (this.enabled || explicit) && generation === this.generation;}
  private key(lists: AdblockList[]) {
    return [VERSION, this.store.resources.info()?.hash ?? '', ...lists.map(l => `${l.id}:${this.store.info(l.id)?.hash ?? ''}`)].join('|');
  }
  private readCache(key: string, ids: string[]): boolean {
    try {
      const file = path.join(this.options.dir, 'engine.bin'), infoFile = path.join(this.options.dir, 'engine.json');
      if (fs.statSync(file).size > MAX_CACHE || fs.statSync(infoFile).size > 2 * 1024 * 1024) return false;
      const meta = JSON.parse(fs.readFileSync(infoFile, 'utf8'));
      const bytes = fs.readFileSync(file);
      if (meta.key !== key || meta.sha256 !== digest(bytes) || JSON.stringify(meta.ids) !== JSON.stringify(ids)) return false;
      if (!Number.isSafeInteger(meta.rules) || meta.rules < 0 || !Array.isArray(meta.trackerIds) || !meta.trackerIds.every((x: unknown) => Number.isSafeInteger(x)) || !Array.isArray(meta.trackerHosts) || !meta.trackerHosts.every((x: unknown) => typeof x === 'string' && x.length <= 253)) return false;
      this.snapshot = {key, engine: FiltersEngine.deserialize(bytes), ids, rules: meta.rules, updatedAt: Number.isFinite(meta.updatedAt) ? meta.updatedAt : null, trackerIds: new Set(meta.trackerIds), trackerHosts: new Set(meta.trackerHosts)};
      return true;
    } catch {return false;}
  }
  private write(file: string, value: Uint8Array | string): void {
    const target = path.join(this.options.dir, file), tmp = target + '.' + crypto.randomUUID() + '.tmp';
    fs.mkdirSync(this.options.dir, {recursive: true, mode: 0o700});
    try {fs.writeFileSync(tmp, value, {mode: 0o600, flag: 'wx'}); fs.renameSync(tmp, target);}
    finally {fs.rmSync(tmp, {force: true});}
  }
  private build(input: AdblockBuildInput): Promise<AdblockBuildResult> {
    return new Promise((resolve, reject) => {
      const worker = new Worker(workerSource, {eval: true, workerData: {libPath: require.resolve('@ghostery/adblocker'), input}, resourceLimits: {maxOldGenerationSizeMb: 384}});
      this.worker = worker;
      let settled = false;
      const finish = (error?: Error, result?: AdblockBuildResult) => {
        if (settled) return; settled = true; clearTimeout(timer);
        void worker.terminate().then(() => {
          if (this.worker === worker) this.worker = undefined;
          if (error) reject(error); else resolve(result!);
        }, reject);
      };
      const timer = setTimeout(() => finish(new Error('The filter worker took too long')), 30_000);
      worker.once('message', (reply: AdblockBuildResult & {ok?: boolean; error?: string}) => {
        if (!reply?.ok || !(reply.bytes instanceof Uint8Array) || reply.bytes.byteLength > MAX_CACHE || !Number.isSafeInteger(reply.rules) || reply.rules < 0 || !Array.isArray(reply.trackerIds) || !reply.trackerIds.every(x => Number.isSafeInteger(x) && x >= 0) || !Array.isArray(reply.trackerHosts) || !reply.trackerHosts.every(x => typeof x === 'string' && x.length <= 253)) finish(new Error('The filter worker did not return a valid engine'));
        else finish(undefined, reply);
      });
      worker.once('error', error => finish(error));
      worker.once('exit', () => finish(new Error('The filter worker stopped')));
    });
  }
  private async update(generation: number, force: boolean): Promise<boolean> {
    if (!this.valid(generation, force)) return false;
    this.acknowledgedGeneration=-1;this.fetchController = new AbortController(); this.explicitFetch=force; this.downloaded = 0; this.updating = true; this.error = '';
    const lists = this.lists.map(l => ({...l, urls: [...l.urls]})), ids = lists.map(l => l.id);
    try {
      if (!force && lists.every(l => !this.store.due(l.id)) && !this.store.resources.due() && (this.snapshot?.key === this.key(lists) || this.readCache(this.key(lists), ids))) return true;
      const fetched = await this.store.sync(lists, {force});
      if(this.valid(generation,force)&&fetched.fetched.length+fetched.unchanged.length>0)this.acknowledgedGeneration=generation;
      if (fetched.failed.length) this.error = 'Some filter lists could not be updated';
      if (!this.valid(generation, force)) return false;
      if (this.store.resources.due() || force) {
        if (await this.store.resources.refresh() === 'failed') this.error = 'Some filter resources could not be updated';
      }
      if (!this.valid(generation, force)) return false;
      const have = lists.filter(l => this.store.info(l.id));
      if (have.length !== lists.length) throw new Error('The selected filter lists are unavailable');
      const key = this.key(lists);
      if (this.snapshot?.key === key || this.readCache(key, ids)) return true;
      const built = await this.build({lists: have.map(l => ({id: l.id, file: this.store.textFile(l.id), trusted: l.id.startsWith('ublock-'), privacy: ['easyprivacy', 'ublock-privacy'].includes(l.id)})), resources: this.store.resources.info() ? this.store.resources.file : null, env: ENV, config: CONFIG});
      if (!this.valid(generation, force)) return false;
      const stamps = have.map(l => this.store.info(l.id)!.fetchedAt), updatedAt = stamps.length ? Math.max(...stamps) : null;
      const engine = FiltersEngine.deserialize(built.bytes);
      this.write('engine.bin', built.bytes);
      this.write('engine.json', JSON.stringify({key, ids, rules: built.rules, updatedAt, trackerIds: built.trackerIds, trackerHosts: built.trackerHosts, sha256: digest(built.bytes)}));
      this.snapshot = {key, engine, ids, rules: built.rules, updatedAt, trackerIds: new Set(built.trackerIds), trackerHosts: new Set(built.trackerHosts)};
      if (fetched.failed.length) this.error = 'Some filter lists could not be updated';
      return true;
    } catch (error) {
      if (!this.valid(generation, force)) return false;
      this.error = 'The filter lists could not be updated'; this.options.log?.(this.error, error);
      return this.engine !== null;
    } finally {this.explicitFetch=false;if (generation === this.generation) this.updating = false;}
  }
}
