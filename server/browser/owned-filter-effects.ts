import type {CdpSession} from './cdp.ts';
import type {OwnedFilterFrames, FilterSessionPreparation} from './owned-filter-frames.ts';
import {OwnedFilterDocuments, RetiredFilterDocument, type FilterDocumentScope, type FilterDocumentBinding, type PendingFilterStyle, type FilterPageProgram} from './owned-filter-documents.ts';
import {OWNED_FILTER_HELPER_ID} from './owned-filter-resource.ts';

type Session = Pick<CdpSession, 'id' | 'send' | 'on'>;
export interface FilterEffectPlan {scripts: string[]; styles: string; runtime?: FilterPageProgram; current(): boolean}
interface Options {
  frames(): OwnedFilterFrames | undefined;
  enabled(): boolean;
  plan(frameId: string): FilterEffectPlan | undefined;
  documents(): Promise<OwnedFilterDocuments>;
  fatal(error: Error): void;
}
interface Prepared {finish(): Promise<void>}
interface FrameState {scope: FilterDocumentScope; documents?: OwnedFilterDocuments; binding?: FilterDocumentBinding; ticket?: PendingFilterStyle; retired: boolean; off?: () => void; finished?: Promise<void>}
interface SessionState {session: Session; active: boolean; enabled: boolean; pause?: object; scripts: Map<string, {id: number; uniqueId: string; frameId: string}>; off: (() => void)[]}
const START = 'chrome-extension://' + OWNED_FILTER_HELPER_ID + '/frame.js';

/** One tab's document effects. Only the verified extension-world pause may initialize a native frame. */
export class OwnedFilterEffects {
  private sessions = new Map<string, SessionState>();
  private work = new Set<Promise<void>>();
  private states = new Set<FrameState>();
  private starting = new WeakMap<FilterDocumentScope, Promise<Prepared>>();
  private retired = new Set<OwnedFilterDocuments>();
  private closed = false;
  private failed = false;
  private epoch = 0;
  constructor(private options: Options) {}
  private fail(error: unknown) {if (!this.closed && !this.failed) {this.failed = true;this.options.fatal(error instanceof Error ? error : new Error(String(error)));}}
  private live(scope: FilterDocumentScope) {try {return !this.closed && !this.failed && scope.current();} catch {return false;}}
  private remember(operation: Promise<void>) {
    this.work.add(operation);void operation.catch(error => this.fail(error)).finally(() => this.work.delete(operation));
  }
  private retire(state: FrameState) {
    state.retired = true;state.off?.();state.off = undefined;
    if (!this.closed && state.binding && state.documents) {state.documents.forget(state.binding);this.retired.add(state.documents);}
    this.states.delete(state);
  }
  private begin(base: FilterDocumentScope): Promise<Prepared> {
    const existing = this.starting.get(base);if (existing) return existing;
    const operation = this.start(base);this.starting.set(base, operation);return operation;
  }
  private async start(base: FilterDocumentScope): Promise<Prepared> {
    const empty: Prepared = {finish: async () => {}}, epoch = this.epoch;
    if (!this.live(base)) return empty;
    const plan = this.options.plan(base.context.frameId);if (!plan || !plan.current()) return empty;
    const scope: FilterDocumentScope = {...base, current: () => epoch === this.epoch && base.current() && plan.current()}, scripts = [...plan.scripts], styles = plan.styles;
    const state: FrameState = {scope, retired: false};
    let runtimeStarted=false;
    const finish = () => state.finished ??= (async () => {
      try {if (state.ticket && state.documents) await state.documents.completeStyle(state.ticket);}
      catch (error) {if (!(error instanceof RetiredFilterDocument)) throw error;}
      if (state.documents) await state.documents.flushRetired();
      if(plan.runtime&&!runtimeStarted&&state.documents&&state.binding&&this.live(scope)) {runtimeStarted=true;await state.documents.startPageRuntime(state.binding,plan.runtime);}
    })();
    if (this.states.size >= 2048) throw new Error('Too many active filter documents');
    this.states.add(state);state.off = base.onRetire?.(() => this.retire(state));
    try {
      if (!this.live(scope)) {this.retire(state);return {finish};}
      state.documents = await this.options.documents();
      if (!this.live(scope)) {this.retire(state);return {finish};}
      try {state.binding = await state.documents.bind(scope);}
      catch (error) {if (!this.live(scope)) {this.retire(state);return {finish};}throw error;}
      if (!this.live(scope)) {this.retire(state);return {finish};}
      if (scripts.length) await state.documents.runScripts(state.binding, scripts);
      if (styles) {state.ticket = await state.documents.insertStyle(state.binding, styles);await state.documents.confirmStyleApplied(state.ticket);}
      return {finish};
    } catch (error) {
      this.retire(state);if (error instanceof RetiredFilterDocument) return {finish};throw error;
    }
  }
  readonly prepare: FilterSessionPreparation = async session => {
    if (this.closed || this.failed || this.sessions.has(session.id) || this.sessions.size >= 128) throw new Error('The filter frame session changed');
    const row: SessionState = {session, active: true, enabled: false, scripts: new Map(), off: []};this.sessions.set(session.id, row);
    row.off.push(session.on('Debugger.scriptParsed', p => {
      if (!row.active || p.url !== START || typeof p.scriptId !== 'string') return;
      const context = this.options.frames()?.fixedContext(session.id, p.executionContextId);
      if (!context || p.executionContextAuxData?.frameId && p.executionContextAuxData.frameId !== context.frameId) return;
      if (row.scripts.size >= 4096) {this.fail(new Error('Too many filter script records'));return;}
      row.scripts.set(p.scriptId, {id: p.executionContextId, ...context});
    }));
    row.off.push(session.on('Runtime.executionContextDestroyed', p => {for (const [id, context] of row.scripts) if (context.id === p.executionContextId && (!p.executionContextUniqueId || context.uniqueId === p.executionContextUniqueId)) row.scripts.delete(id);}));
    row.off.push(session.on('Runtime.executionContextsCleared', () => row.scripts.clear()));
    row.off.push(session.on('Debugger.paused', p => {
      const token = {};row.pause = token;
      const context = row.scripts.get(p.callFrames?.[0]?.location?.scriptId);
      const own = !!context && p.callFrames?.[0]?.functionName === 'hydorFilterStart';
      this.remember((async () => {
        let prepared: Prepared | undefined;
        try {
          if (own && context && row.active && !this.closed && !this.failed) {
            const frames = this.options.frames();await frames?.refreshSession(session.id);
            const scope = frames?.scopeForContext(session.id, context.id, context.uniqueId);
            if (scope) prepared = await this.begin(scope);
          }
        } catch (error) {this.fail(error);}
        finally {
          // This owned inspector has no user breakpoint API. Other page debugger statements retain their prior no-op behavior.
          if (row.active && !this.closed && !this.failed && row.pause === token) {row.pause = undefined;await session.send('Debugger.resume', {}, 2000);}
          if (prepared && !this.closed && !this.failed) await prepared.finish();
        }
      })());
    }));
    try {if (this.options.enabled()) {await session.send('Debugger.enable');row.enabled = true;}}
    catch (error) {this.forget(row);throw error;}
    return () => this.forget(row);
  };
  private forget(row: SessionState) {row.active = false;for (const off of row.off) off();row.scripts.clear();if (this.sessions.get(row.session.id) === row) this.sessions.delete(row.session.id);}
  invalidate() {this.epoch++;for (const state of [...this.states]) this.retire(state);this.starting = new WeakMap();}
  async enable(): Promise<void> {for (const row of this.sessions.values()) if (row.active && !row.enabled) {await row.session.send('Debugger.enable');row.enabled = true;}}
  async settle(): Promise<void> {
    const deadline = Date.now() + 5000;
    while (this.work.size) {
      const remaining = deadline - Date.now();if (remaining <= 0) throw new Error('Wait for the page to finish loading before putting it to sleep');
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {await Promise.race([Promise.all([...this.work]), new Promise<never>((_, reject) => {timer = setTimeout(() => reject(new Error('Wait for the page to finish loading before putting it to sleep')), remaining);})]);}
      finally {if (timer) clearTimeout(timer);}
    }
    if (this.closed || this.failed) return;
    for (const documents of [...this.retired]) {await documents.flushRetired();this.retired.delete(documents);}
  }
  async restore(): Promise<void> {
    await this.settle();if (this.closed || this.failed || !this.options.enabled()) return;
    const restoring = (async () => {
      for (const scope of this.options.frames()?.scopes() ?? []) {const prepared = await this.begin(scope);await prepared.finish();}
    })();
    this.remember(restoring);await restoring;
  }
  shutdown() {this.closed = true;this.epoch++;for (const row of [...this.sessions.values()]) this.forget(row);for (const state of this.states) {state.off?.();state.off = undefined;}this.states.clear();this.retired.clear();this.starting = new WeakMap();}
}
