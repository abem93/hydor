import {isFilterPartition, type FilterPartition} from './owned-filter-partition.ts';
// Native frame/context metadata only. No page script, network decision or public protocol endpoint.
import type {CdpSession} from './cdp.ts';
import type {FilterDocumentScope} from './owned-filter-documents.ts';
import type {FilterPage} from './owned-adblock-network.ts';
import {OWNED_FILTER_HELPER_ID} from './owned-filter-resource.ts';

export interface FilterFrameAuthority {partition: FilterPartition; owner: object; generation: number; driver: 'user' | 'agent'; private: boolean}
type Session = Pick<CdpSession, 'id' | 'send' | 'on'>;
export type FilterSessionPreparation = (session: Session, main: boolean) => Promise<void | (() => void)>;
interface Entry {session: Session; main: boolean; active: boolean; root?: string; contexts: Map<number, Context>; offs: (() => void)[]}
interface Frame {id: string; parent?: string; children: Set<string>; url: string; loader: string; version: number; stamp: number; boundary: number; entry?: Entry}
interface Context {isDefault: boolean; id: number; uniqueId: string; frame: Frame; entry: Entry; version: number; created: number; committed: boolean; lease?: Lease}
interface Lease {active: boolean; context: Context; mainWorld?: Context; frameVersion: number; generation: number; listeners: Set<() => void>; scope: FilterDocumentScope}
const token = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 256;
const web = (value: string) => /^https?:\/\//i.test(value);
const inherited = (value: string) => /^(about:(blank|srcdoc)([?#]|$)|data:|blob:)/i.test(value);

export class OwnedFilterFrames {
  private entries = new Map<string, Entry>();
  private frames = new Map<string, Frame>();
  private leases = new Set<Lease>();
  private main = '';
  private sequence = 0;
  private generation = 0;
  private authority?: FilterFrameAuthority;
  private closed = false;
  private origin = 'chrome-extension://' + OWNED_FILTER_HELPER_ID;
  constructor(private readAuthority: () => FilterFrameAuthority | undefined, private fatal: (error: Error) => void, private prepare?: FilterSessionPreparation) {}
  private refresh(): FilterFrameAuthority | undefined {
    if (this.closed) return undefined;
    let value: FilterFrameAuthority | undefined;
    try {value = this.readAuthority();} catch {}
    if (value && (!isFilterPartition(value.partition) || !value.owner || typeof value.owner !== 'object' || !Number.isSafeInteger(value.generation) || value.generation < 0 || !['user', 'agent'].includes(value.driver) || typeof value.private !== 'boolean')) value = undefined;
    const old = this.authority;
    if (old?.partition !== value?.partition || old?.owner !== value?.owner || old?.generation !== value?.generation || old?.driver !== value?.driver || old?.private !== value?.private) {
      this.authority = value ? {...value} : undefined;this.invalidate();
    }
    return this.authority;
  }
  private fail(error: Error) {if (!this.closed) {this.close();try {this.fatal(error);} catch {}}}
  private retire(lease?: Lease) {
    if (!lease?.active) return;
    lease.active = false;this.leases.delete(lease);
    if (lease.context.lease === lease) lease.context.lease = undefined;
    for (const fn of [...lease.listeners]) {try {fn();} catch {}}
    lease.listeners.clear();
  }
  /** Owner transfer and freeze/wake invalidate leases while retaining a live document's metadata. */
  invalidate() {this.generation++;for (const lease of [...this.leases]) this.retire(lease);}
  private frame(id: string): Frame {
    let frame = this.frames.get(id);
    if (!frame) {
      if (!token(id) || this.frames.size >= 4096) throw new Error('The browser frame registry exceeded its limits');
      frame = {id, children: new Set(), url: '', loader: '', version: 0, stamp: 0, boundary: 0};this.frames.set(id, frame);
    }
    return frame;
  }
  private parent(frame: Frame, parent?: string) {
    if (parent === frame.id) throw new Error('Invalid browser frame parent');
    if (frame.parent === parent) return;
    const seen = new Set([frame.id]);let ancestor = parent;
    for (let depth = 0; ancestor; depth++) {if (depth > 64 || seen.has(ancestor)) throw new Error('Invalid browser frame ancestry');seen.add(ancestor);ancestor = this.frames.get(ancestor)?.parent;}
    if (frame.parent) this.frames.get(frame.parent)?.children.delete(frame.id);
    frame.parent = parent;if (parent) this.frame(parent).children.add(frame.id);
  }
  private contexts(frame: Frame): Context[] {
    return [...this.entries.values()].flatMap(entry => [...entry.contexts.values()].filter(context => context.frame === frame));
  }
  private dropContext(context: Context) {
    this.retire(context.lease);
    if (context.isDefault) for (const peer of this.contexts(context.frame)) this.retire(peer.lease);
    if (context.entry.contexts.get(context.id) === context) context.entry.contexts.delete(context.id);
    context.frame.boundary = ++this.sequence;
  }
  private suspend(frame: Frame) {
    frame.version++;for (const context of this.contexts(frame)) this.retire(context.lease);
    for (const id of frame.children) {const child = this.frames.get(id);if (child) this.suspend(child);}
  }
  private remove(frame: Frame) {
    for (const child of [...frame.children]) {const value = this.frames.get(child);if (value) this.remove(value);}
    for (const context of this.contexts(frame)) this.dropContext(context);
    if (frame.parent) this.frames.get(frame.parent)?.children.delete(frame.id);
    this.frames.delete(frame.id);if (this.main === frame.id) this.main = '';
  }
  private commit(entry: Entry, raw: any, parent?: string, cutoff?: number) {
    if (!raw || !token(raw.id)) throw new Error('Invalid native browser frame');
    const frame = this.frame(raw.id);if (cutoff !== undefined && frame.stamp > cutoff) return frame;
    const url = typeof raw.url === 'string' && raw.url.length <= 65536 ? raw.url + (typeof raw.urlFragment === 'string' && raw.urlFragment.length <= 4096 ? raw.urlFragment : '') : '';
    const loader = token(raw.loaderId) ? raw.loaderId : '';
    const changed = !!frame.loader && loader !== frame.loader || !!frame.entry && frame.entry !== entry && (cutoff === undefined || frame.entry.root !== frame.id);
    if (changed) {
      frame.version++;
      for (const child of [...frame.children]) {const value = this.frames.get(child);if (value) this.remove(value);}
      const boundary = frame.boundary;
      for (const context of this.contexts(frame)) {
        // A fresh context can precede its commit event after the previous native context was destroyed.
        const fresh = context.entry === entry && boundary > frame.stamp && context.created > boundary;
        this.retire(context.lease);if (fresh) {context.version = frame.version;context.committed = true;}else this.dropContext(context);
      }
    }
    if (cutoff === undefined || !frame.entry || !frame.entry.active || frame.entry === entry || frame.entry.root !== frame.id) frame.entry = entry;
    frame.url = url;frame.loader = loader;frame.stamp = ++this.sequence;
    this.parent(frame, token(raw.parentId) ? raw.parentId : parent ?? frame.parent);
    if (entry.main && !frame.parent) {if (entry.root && entry.root !== frame.id) {const previous = this.frames.get(entry.root);if (previous) this.remove(previous);}entry.root = frame.id;this.main = frame.id;}
    return frame;
  }
  private created(entry: Entry, raw: any) {
    const isDefault = raw?.auxData?.isDefault;
    if (!raw || typeof isDefault !== 'boolean' || (!isDefault && raw.origin !== this.origin) || !token(raw.auxData?.frameId) || !token(raw.uniqueId) || !Number.isSafeInteger(raw.id) || raw.id < 1) return;
    const frame = this.frame(raw.auxData.frameId), old = entry.contexts.get(raw.id);
    if (old && old.uniqueId === raw.uniqueId && old.frame === frame && old.isDefault === isDefault) return;
    if (old) this.dropContext(old);
    for (const context of this.contexts(frame)) {
      if (context.isDefault === isDefault) this.dropContext(context);
      else if (isDefault) this.retire(context.lease);
    }
    if (entry.contexts.size >= 4096) throw new Error('The browser context registry exceeded its limits');
    if (frame.entry !== entry) {frame.version++;frame.entry = entry;}
    entry.contexts.set(raw.id, {isDefault, id: raw.id, uniqueId: raw.uniqueId, frame, entry, version: frame.version, committed: !frame.loader || frame.boundary <= frame.stamp, created: ++this.sequence});
  }
  async attach(session: Session, main: boolean): Promise<void> {
    if (this.closed || this.entries.has(session.id) || main && [...this.entries.values()].some(entry => entry.main)) throw new Error('The browser frame session changed');
    if (this.entries.size >= 128) {const error = new Error('Too many browser frame sessions');this.fail(error);throw error;}
    const entry: Entry = {session, main, active: true, contexts: new Map(), offs: []};this.entries.set(session.id, entry);
    const on = (method: string, fn: (p: any) => void) => entry.offs.push(session.on(method, p => {
      if (!entry.active || this.closed) return;try {fn(p);} catch (error) {this.fail(error as Error);}
    }));
    on('Page.frameAttached', p => {if (token(p.frameId) && token(p.parentFrameId)) {const frame = this.frame(p.frameId);this.parent(frame, p.parentFrameId);frame.stamp = ++this.sequence;}});
    on('Page.frameNavigated', p => this.commit(entry, p.frame));
    on('Page.navigatedWithinDocument', p => {
      const frame = this.frames.get(p.frameId);if (!frame || typeof p.url !== 'string' || p.url.length > 65536) return;
      frame.url = p.url;frame.version++;frame.stamp = ++this.sequence;
      for (const context of this.contexts(frame)) {this.retire(context.lease);context.version = frame.version;context.committed = true;}
    });
    on('Page.frameDetached', p => {
      const frame = this.frames.get(p.frameId);if (!frame) return;
      if (p.reason === 'swap') {
        if (frame.entry !== entry) return;
        for (const context of this.contexts(frame)) if (context.entry === entry) this.dropContext(context);
        this.suspend(frame);frame.entry = undefined;
      } else this.remove(frame);
    });
    on('Runtime.executionContextCreated', p => this.created(entry, p.context));
    on('Runtime.executionContextDestroyed', p => {
      const context = entry.contexts.get(p.executionContextId);
      if (context && (!p.executionContextUniqueId || p.executionContextUniqueId === context.uniqueId)) this.dropContext(context);
    });
    on('Runtime.executionContextsCleared', () => {for (const context of [...entry.contexts.values()]) this.dropContext(context);});
    const check = () => {if (this.closed || !entry.active || this.entries.get(session.id) !== entry) throw new Error('The browser frame session changed');};
    try {
      await session.send('Page.enable');check();const cutoff = this.sequence;
      const tree = await session.send('Page.getFrameTree');check();
      if (!tree.frameTree?.frame || !token(tree.frameTree.frame.id)) throw new Error('The browser frame tree is unavailable');
      const rootId: string = tree.frameTree.frame.id, newerRoot = entry.root && this.frames.get(entry.root)?.stamp;
      const staleRoot = !!(entry.root && entry.root !== rootId && newerRoot && newerRoot > cutoff);
      if (!staleRoot) {entry.root = rootId;if (main) this.main = rootId;}
      const seed = (node: any, parent?: string, depth = 0) => {
        if (depth > 64) throw new Error('The browser frame tree is too deep');
        if ((this.frames.get(node.frame?.id)?.stamp ?? 0) > cutoff) return;
        const frame = this.commit(entry, node.frame, parent, cutoff);
        for (const child of node.childFrames ?? []) seed(child, frame.id, depth + 1);
      };
      if (!staleRoot) seed(tree.frameTree);await session.send('Runtime.enable');check();
      const cleanup = await this.prepare?.(session, main);
      try {check();} catch (error) {cleanup?.();throw error;}
      if (cleanup) entry.offs.push(cleanup);
    } catch (error) {this.detach(session.id);throw error;}
  }
  /** Reconcile native metadata while a document-start helper is paused before queued commit events. */
  async refreshSession(id: string): Promise<void> {
    const entry = this.entries.get(id);if (!entry?.active || this.closed) return;
    const cutoff = this.sequence, tree = await entry.session.send('Page.getFrameTree');
    if (this.closed || !entry.active || this.entries.get(id) !== entry) return;
    if (!tree.frameTree?.frame || !token(tree.frameTree.frame.id)) throw new Error('The browser frame tree is unavailable');
    const seed = (node: any, parent?: string, depth = 0) => {
      if (depth > 64) throw new Error('The browser frame tree is too deep');
      if ((this.frames.get(node.frame?.id)?.stamp ?? 0) > cutoff) return;
      const frame = this.commit(entry, node.frame, parent, cutoff);
      for (const child of node.childFrames ?? []) seed(child, frame.id, depth + 1);
    };
    seed(tree.frameTree);
  }
  fixedContext(session: string, id: number) {
    const entry = this.entries.get(session), context = entry?.contexts.get(id);
    return !this.closed && entry?.active && context && !context.isDefault ? Object.freeze({frameId: context.frame.id, uniqueId: context.uniqueId}) : undefined;
  }
  scopeForContext(session: string, id: number, uniqueId: string) {
    const context = this.fixedContext(session, id);if (context?.uniqueId !== uniqueId) return undefined;
    const scope = this.scope(context.frameId);return scope?.context.uniqueId === uniqueId ? scope : undefined;
  }
  scopes(): FilterDocumentScope[] {return [...this.frames.keys()].flatMap(id => {const scope = this.scope(id);return scope?.mainWorld ? [scope] : [];});}
  cosmeticFrame(id: string): {url: string; ancestors: string[]} | undefined {
    if (!this.refresh()) return;
    let frame = this.frames.get(id);if (!frame || !this.connected(frame)) return;
    for (let n = 0; frame && /^(about:blank|about:srcdoc)([?#]|$)/i.test(frame.url) && frame.parent && n < 64; n++) frame = this.frames.get(frame.parent);
    if (!frame || !web(frame.url)) return;
    const url = frame.url, ancestors: string[] = [];
    for (let n = 0; frame.parent && n < 64; n++) {frame = this.frames.get(frame.parent);if (!frame) break;if (web(frame.url)) ancestors.push(frame.url);}
    return {url, ancestors};
  }
  detach(id: string) {
    const entry = this.entries.get(id);if (!entry) return;
    if (entry.main) {this.close();return;}
    entry.active = false;this.entries.delete(id);for (const off of entry.offs) off();
    for (const context of [...entry.contexts.values()]) this.dropContext(context);
    const owned = [...this.frames.values()].filter(frame => frame.entry === entry);
    for (const frame of owned) if (!frame.parent || this.frames.get(frame.parent)?.entry !== entry) this.suspend(frame);
    for (const frame of owned) frame.entry = undefined;
  }
  private connected(frame: Frame): boolean {
    const seen = new Set<string>();let at: Frame | undefined = frame;
    for (let depth = 0; at && depth <= 64; depth++) {
      if (seen.has(at.id)) return false;seen.add(at.id);if (at.id === this.main) return true;at = at.parent ? this.frames.get(at.parent) : undefined;
    }
    return false;
  }
  private url(frame?: Frame): string {
    const seen = new Set<string>();
    for (let depth = 0; frame && depth <= 64; depth++) {
      if (seen.has(frame.id)) return '';seen.add(frame.id);if (web(frame.url)) return frame.url;
      if (!inherited(frame.url)) return '';frame = frame.parent ? this.frames.get(frame.parent) : undefined;
    }
    return '';
  }
  page(frameId?: string, resourceType?: string, requestUrl?: string): FilterPage {
    const authority = this.refresh(), main = this.frames.get(this.main), frame = frameId ? this.frames.get(frameId) : undefined;
    const source = resourceType === 'Document' && frame && frame.id !== this.main ? this.frames.get(frame.parent ?? '') : frame;
    const pendingMain = resourceType === 'Document' && frame === main && requestUrl && web(requestUrl);
    const url = pendingMain ? requestUrl : this.url(main), sourceUrl = pendingMain ? requestUrl : this.url(source);
    return {url, sourceUrl, mainFrame: this.main, private: authority?.private ?? false, allowed: !!authority && !!frame && this.connected(frame) && !!url && !!sourceUrl, document: frame ? `${this.generation}:${frame.version}:${frame.loader}` : undefined};
  }
  private contextCurrent(context: Context): boolean {
    const frame = context.frame, entry = context.entry;
    return this.frames.get(frame.id) === frame && frame.entry === entry && context.version === frame.version && context.committed && entry.active && this.entries.get(entry.session.id) === entry && entry.contexts.get(context.id) === context && this.connected(frame);
  }
  private current(lease: Lease): boolean {
    if (!this.refresh() || !lease.active || this.closed) return false;
    return this.generation === lease.generation && lease.context.frame.version === lease.frameVersion && this.contextCurrent(lease.context) && (!lease.mainWorld || this.contextCurrent(lease.mainWorld));
  }
  scope(frameId: string): FilterDocumentScope | undefined {
    if (!this.refresh()) return undefined;
    const frame = this.frames.get(frameId);if (!frame || !this.connected(frame) || !this.url(frame)) return undefined;
    const context = [...(frame.entry?.contexts.values() ?? [])].find(value => !value.isDefault && value.frame === frame && value.version === frame.version && value.committed);
    if (!context) return undefined;
    if (context.lease && this.current(context.lease)) return context.lease.scope;
    this.retire(context.lease);
    const mainWorld = [...context.entry.contexts.values()].find(value => value.isDefault && value.frame === frame && this.contextCurrent(value));
    const lease = {active: true, context, mainWorld, frameVersion: frame.version, generation: this.generation, listeners: new Set<() => void>()} as Lease;
    lease.scope = Object.freeze({... (mainWorld ? {mainWorld: Object.freeze({uniqueId: mainWorld.uniqueId, isDefault: true as const})} : {}), partition: this.authority!.partition, session: context.entry.session, context: Object.freeze({uniqueId: context.uniqueId, origin: this.origin, frameId, isDefault: false}), current: () => this.current(lease), onRetire: (fn: () => void) => {
      if (!this.current(lease)) {fn();return () => {};}
      lease.listeners.add(fn);return () => {lease.listeners.delete(fn);};
    }});
    context.lease = lease;this.leases.add(lease);return lease.scope;
  }
  close() {
    if (this.closed) return;this.closed = true;this.invalidate();
    for (const entry of this.entries.values()) {entry.active = false;for (const off of entry.offs) off();entry.contexts.clear();}
    this.entries.clear();this.frames.clear();this.main = '';this.authority = undefined;
  }
}
