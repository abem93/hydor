import type {Cdp, CdpSession} from './cdp.ts';
import type {ResourceTarget} from './owned-resource-request.ts';
declare const contextBrand: unique symbol;
export interface ResourceContext {readonly [contextBrand]: true}
interface ContextState {id: string; current: () => boolean; active: boolean}
interface Lease {
  context?: ContextState;
  target: string;
  session?: CdpSession;
  ready: Promise<CdpSession>;
  resolve(session: CdpSession): void;
  reject(error: Error): void;
  closed: boolean;
  closing?: Promise<void>;
  listeners: Set<() => void>;
}
/** Internal blank targets use only host-owned contexts; none is adopted into the tab list. */
export class OwnedResourceTargets {
  private contexts = new WeakMap<ResourceContext, ContextState>();
  private targets = new Map<string, Lease>();
  private sessions = new Map<string, Lease>();
  private retired = new Set<string>();
  private registration?: Promise<void>;
  private registered?: () => void;
  private turn: Promise<unknown> = Promise.resolve();
  private reserved = 0;
  private closed = false;
  constructor(private cdp: Cdp, private fatal: (error: Error) => void, private limit = 12, private attachMs = 5000) {
    if (!Number.isInteger(limit) || limit < 1 || limit > 12 || !Number.isFinite(attachMs) || attachMs < 1 || attachMs > 10_000) throw new Error('Invalid download target limits');
  }
  context(id: string, current: () => boolean): ResourceContext {
    if (this.closed || typeof id !== 'string' || !id || !current()) throw new Error('The helper context is unavailable');
    const context = Object.freeze({}) as ResourceContext;
    this.contexts.set(context, {id, current, active: true});
    return context;
  }
  private live(context?: ContextState) {try {return !this.closed && (!context || (context.active && context.current()));} catch {return false;}}
  async disposeContext(context: ResourceContext): Promise<void> {
    const state = this.contexts.get(context);
    if (!state) throw new Error('Unknown helper context');
    state.active = false;
    // Include creations already in flight; queued creations observe the revoked handle before allocation.
    await this.turn;
    await Promise.all([...this.targets.values()].filter(lease => lease.context === state).map(lease => this.close(lease)));
  }
  ownsSession(id?: string): boolean {return !!id && this.sessions.has(id);}
  private stop(error: Error) {if (!this.closed) {this.shutdown(error); this.fatal(error);}}
  private release(lease: Lease, error: Error) {
    if (lease.closed) return;
    lease.closed = true;
    this.reserved--;
    this.targets.delete(lease.target);
    this.retired.add(lease.target);
    if (this.retired.size > 24) this.retired.delete(this.retired.values().next().value!);
    lease.reject(error);
    for (const fn of [...lease.listeners]) {try {fn();} catch {}}
    lease.listeners.clear();
  }
  private close(lease: Lease): Promise<void> {
    if (lease.closing) return lease.closing;
    if (lease.closed) return Promise.resolve();
    lease.closing = (async () => {
      try {
        const result = await this.cdp.send('Target.closeTarget', {targetId: lease.target}, undefined, 5000);
        if (result.success === false) throw new Error('The download target did not close');
        this.release(lease, new Error('The download target closed'));
        if (lease.session) this.sessions.delete(lease.session.id);
      } catch (error) {if (lease.closed) return; this.stop(error as Error); throw error;}
    })();
    return lease.closing;
  }
  open(context?: ResourceContext): Promise<ResourceTarget> {
    const state = context ? this.contexts.get(context) : undefined;
    if (context && !state) return Promise.reject(new Error('Unknown helper context'));
    if (!this.live(state)) return Promise.reject(new Error('The helper context has closed'));
    if (this.reserved >= this.limit) return Promise.reject(new Error('Too many download requests are open'));
    this.reserved++;
    const create = async (): Promise<ResourceTarget> => {
      if (!this.live(state)) {this.reserved--; throw new Error('The helper context has closed');}
      let lease: Lease | undefined;
      this.registration = new Promise(resolve => {this.registered = resolve;});
      try {
        const info = await this.cdp.send('Target.createTarget', {url: 'about:blank', background: true, hidden: true, ...(state ? {browserContextId: state.id} : {})}, undefined, 5000);
        if (this.closed) throw new Error('The download browser has closed');
        if (typeof info.targetId !== 'string' || !info.targetId || this.targets.has(info.targetId)) throw new Error('Invalid download target identity');
        let resolve!: Lease['resolve'], reject!: Lease['reject'];
        const ready = new Promise<CdpSession>((yes, no) => {resolve = yes; reject = no;});
        void ready.catch(() => {});
        lease = {target: info.targetId, context: state, ready, resolve, reject, closed: false, listeners: new Set()};
        this.targets.set(lease.target, lease);
      } catch (error) {
        // An unanswered creation could have allocated an unknown page. Close the owned browser.
        this.reserved--;
        this.stop(error as Error);
        throw error;
      } finally {
        this.registered?.(); this.registered = undefined; this.registration = undefined;
      }
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        if (!this.live(state)) throw new Error('The helper context has closed');
        const waiting = new Promise<never>((_, reject) => {timer = setTimeout(() => reject(new Error('The download target did not attach')), this.attachMs);});
        const session = await Promise.race([lease.ready, waiting]);
        if (lease.closed || !this.live(state)) throw new Error('The helper context has closed');
        const check = () => {if (lease!.closed || !this.live(state)) throw new Error('The download target has closed');};
        return {
          send: (method, params, ms) => {check(); return session.send(method, params, ms);},
          on: (method, fn) => {check(); return session.on(method, fn);},
          onClose: fn => {if (lease!.closed || this.closed) {fn(); return () => {};} lease!.listeners.add(fn); return () => {lease!.listeners.delete(fn);};},
          close: () => this.close(lease!),
        };
      } catch (error) {await this.close(lease).catch(() => {}); throw error;}
      finally {if (timer) clearTimeout(timer);}
    };
    const next = this.turn.then(create, create);
    this.turn = next.catch(() => {});
    return next;
  }
  /** Wait for the create reply before classifying an event that arrived before that reply. */
  async attached(target: string, session: CdpSession): Promise<boolean> {
    const registering = this.registration;
    if (registering) await registering;
    if (this.closed || this.retired.has(target)) return true;
    const lease = this.targets.get(target);
    if (!lease) return false;
    if (lease.session) {this.stop(new Error('A download target attached twice')); return true;}
    lease.session = session; this.sessions.set(session.id, lease);
    try {
      if (lease.context) {
        const {targetInfo} = await this.cdp.send('Target.getTargetInfo', {targetId: target}, undefined, 5000);
        if (targetInfo?.targetId !== target || targetInfo?.browserContextId !== lease.context.id) throw new Error('The helper context identity changed');
      }
      if (lease.closed || !this.live(lease.context)) throw new Error('The helper context has closed');
      await session.send('Emulation.setScriptExecutionDisabled', {value: true});
      if (lease.closed || !this.live(lease.context)) throw new Error('The helper context has closed');
      await session.send('Runtime.runIfWaitingForDebugger');
      if (lease.closed || !this.live(lease.context)) throw new Error('The helper context has closed');
      lease.resolve(session);
    } catch (error) {lease.reject(error as Error); await this.close(lease).catch(() => {});}
    return true;
  }
  detached(session: string, target?: string) {
    const lease = this.sessions.get(session);
    this.sessions.delete(session);
    if (lease) this.release(lease, new Error('The download target disconnected'));
  }
  destroyed(target: string) {
    const lease = this.targets.get(target);
    if (lease) {this.release(lease, new Error('The download target was destroyed')); if (lease.session) this.sessions.delete(lease.session.id);}
  }
  shutdown(error = new Error('The download browser has closed')) {
    if (this.closed) return;
    this.closed = true;
    this.registered?.(); this.registered = undefined; this.registration = undefined;
    for (const lease of [...this.targets.values()]) this.release(lease, error);
    this.sessions.clear(); this.retired.clear();
  }
}
