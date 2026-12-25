// Internal document capabilities. Application routes never accept a frame, tab, document or context ID.
import type {CdpSession} from './cdp.ts';
import type {ResourceTarget} from './owned-resource-request.ts';

declare const documentBrand: unique symbol;
declare const styleBrand: unique symbol;
export interface FilterDocumentBinding {readonly [documentBrand]: true}
export interface PendingFilterStyle {readonly [styleBrand]: true}
export interface FilterDocumentScope {
  session: Pick<CdpSession, 'send'>;
  context: {uniqueId: string; origin: string; frameId: string; isDefault: boolean};
  /** Checks the same live context, frame, browser partition and application ownership generation. */
  current(): boolean;
  onRetire?(fn: () => void): () => void;
}
interface DocumentRecord {
  scope: FilterDocumentScope;
  tabId: number;
  documentId: string;
  active: boolean;
  offRetire?: () => void;
}
interface StyleRecord {document: DocumentRecord; objectId?: string; active: boolean}
const NONCE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DOCUMENT = /^[0-9a-f]{32}$/i;
const opaque = <T>(): T => Object.freeze(Object.create(null)) as T;

/** A verified, script-disabled helper lease must belong to the same normal/private browser context. */
export class OwnedFilterDocuments {
  private documents = new WeakMap<FilterDocumentBinding, DocumentRecord>();
  private live = new Set<DocumentRecord>();
  private styles = new WeakMap<PendingFilterStyle, StyleRecord>();
  private pending = new Set<StyleRecord>();
  private closed = false;
  private halted = false;
  private closing?: Promise<void>;
  private offClose: () => void;
  private readonly origin: string;
  constructor(private id: string, private incognito: boolean, private helper: ResourceTarget, private uncertain: (error: Error) => void) {
    if (!/^[a-p]{32}$/.test(id) || typeof incognito !== 'boolean') throw new Error('Invalid filter helper identity');
    this.origin = 'chrome-extension://' + id;
    this.offClose = helper.onClose(() => {void this.close().catch(error => this.halt(error as Error));});
  }
  private current(row: DocumentRecord): boolean {
    try {return !this.closed && !this.halted && row.active && this.live.has(row) && row.scope.current();} catch {return false;}
  }
  private checkScope(scope: FilterDocumentScope) {
    if (this.closed || this.halted || scope.context.origin !== this.origin || scope.context.isDefault !== false || typeof scope.context.uniqueId !== 'string' || !scope.context.uniqueId || scope.context.uniqueId.length > 256 || typeof scope.context.frameId !== 'string' || !scope.context.frameId || !scope.current()) throw new Error('The filtered browser document changed');
  }
  private check(row: DocumentRecord) {if (!this.current(row)) throw new Error('The filtered browser document changed');}
  private retire(row: DocumentRecord) {row.active = false;this.live.delete(row);const off = row.offRetire;delete row.offRetire;off?.();}
  private halt(error: Error) {
    if (this.halted) return;
    this.halted = true;for (const row of [...this.live]) this.retire(row);
    try {this.uncertain(error);} catch {}
  }
  private expression(body: string): string {
    return `(()=>{if(location.href!==${JSON.stringify(this.origin + '/helper.html')}||chrome.runtime.id!==${JSON.stringify(this.id)}||chrome.extension.inIncognitoContext!==${this.incognito})throw Error('Unexpected filter helper context');return ${body};})()`;
  }
  private value(result: any): any {
    if (result.exceptionDetails || !result.result) throw new Error('The browser filter helper did not finish');
    return result.result.value;
  }
  async bind(scope: FilterDocumentScope): Promise<FilterDocumentBinding> {
    // Copy authoritative metadata so later mutation of the caller's descriptor cannot retarget a command.
    scope = {session: scope.session, context: {...scope.context}, current: scope.current, onRetire: scope.onRetire};
    this.checkScope(scope);
    if (this.live.size >= 2048) throw new Error('Too many filter document bindings');
    const identity = this.value(await scope.session.send('Runtime.evaluate', {
      uniqueContextId: scope.context.uniqueId,
      expression: `(()=>{const d=Object.getOwnPropertyDescriptor(globalThis,'__hydorFilterFrame');return d&&{extension:chrome.runtime.id,incognito:chrome.extension.inIncognitoContext,version:d.value?.version,nonce:d.value?.nonce,frozen:Object.isFrozen(d.value),writable:d.writable,configurable:d.configurable,enumerable:d.enumerable};})()`,
      returnByValue: true,
    }, 2000));
    this.checkScope(scope);
    if (!identity || identity.extension !== this.id || identity.incognito !== this.incognito || identity.version !== 1 || typeof identity.nonce !== 'string' || !NONCE.test(identity.nonce) || identity.frozen !== true || identity.writable !== false || identity.configurable !== false || identity.enumerable !== false) throw new Error('The browser filter identity could not be confirmed');
    // Do not await a target-world JS callback while its debugger is paused.
    const registered = await scope.session.send('Runtime.evaluate', {
      uniqueContextId: scope.context.uniqueId,
      expression: `(()=>{void chrome.runtime.sendMessage({op:'register',nonce:${JSON.stringify(identity.nonce)}}).catch(()=>{});return true;})()`,
      returnByValue: true, awaitPromise: false,
    }, 2000);
    this.checkScope(scope);if (this.value(registered) !== true) throw new Error('The filter document could not register');
    for (let attempt = 0; attempt < 50; attempt++) {
      this.checkScope(scope);
      const reply = this.value(await this.helper.send('Runtime.evaluate', {
        expression: this.expression(`chrome.runtime.sendMessage({op:'lookup',nonce:${JSON.stringify(identity.nonce)}})`),
        awaitPromise: true, returnByValue: true,
      }, 2000));
      this.checkScope(scope);
      if (!reply || reply.ok !== true || typeof reply.found !== 'boolean') throw new Error('The filter helper rejected the document');
      if (reply.found) {
        const d = reply.document;
        if (reply.version !== 1 || !d || !Number.isSafeInteger(d.tabId) || d.tabId < 0 || !Number.isSafeInteger(d.frameId) || d.frameId < 0 || typeof d.documentId !== 'string' || !DOCUMENT.test(d.documentId) || d.incognito !== this.incognito) throw new Error('Invalid browser filter document identity');
        if (this.live.size >= 2048) throw new Error('Too many filter document bindings');
        const binding = opaque<FilterDocumentBinding>(), row: DocumentRecord = {scope, tabId: d.tabId, documentId: d.documentId, active: true};
        this.documents.set(binding, row);this.live.add(row);
        try {const off = scope.onRetire?.(() => this.forget(binding));if (!row.active) {off?.();throw new Error('The filtered browser document changed');}row.offRetire = off;this.check(row);return binding;}
        catch (error) {this.forget(binding);throw error;}
      }
      await new Promise(resolve => setTimeout(resolve, 10));
    }
    throw new Error('The browser filter document did not register');
  }
  forget(binding: FilterDocumentBinding) {
    const row = this.documents.get(binding);if (!row) return;
    this.retire(row);this.documents.delete(binding);
    if ([...this.pending].some(style => style.document === row)) this.halt(new Error('A pending filter style lost its document'));
  }
  async insertStyle(binding: FilterDocumentBinding, css: string): Promise<PendingFilterStyle> {
    const row = this.documents.get(binding);
    if (!row) throw new Error('Unknown filter document binding');this.check(row);
    if (typeof css !== 'string' || !css.length || Buffer.byteLength(css, 'utf8') > 2 * 1024 * 1024) throw new Error('Invalid filter stylesheet');
    if (this.pending.size >= 64) throw new Error('Too many pending filter styles');
    const ticket = opaque<PendingFilterStyle>(), style: StyleRecord = {document: row, active: true};
    this.styles.set(ticket, style);this.pending.add(style);
    try {
      const result = await this.helper.send('Runtime.evaluate', {
        expression: this.expression(`chrome.scripting.insertCSS(${JSON.stringify({target: {tabId: row.tabId, documentIds: [row.documentId]}, css, origin: 'USER'})})`),
        awaitPromise: false, returnByValue: false,
      }, 2000);
      // Retain the remote handle before checking a possibly revoked document, so cleanup cannot leak it.
      if (typeof result.result?.objectId === 'string' && result.result.objectId) style.objectId = result.result.objectId;
      this.check(row);
      if (!style.active || result.exceptionDetails || result.result?.subtype !== 'promise' || !style.objectId) throw new Error('The document stylesheet was not confirmed');
      return ticket;
    } catch (error) {this.halt(error as Error);await this.release(style);throw error;}
  }
  /** Call after resuming the target's debugger; insertion can take effect before this promise settles. */
  async completeStyle(ticket: PendingFilterStyle): Promise<void> {
    const style = this.styles.get(ticket);
    if (!style || !style.active || !style.objectId) throw new Error('Unknown pending filter stylesheet');
    this.styles.delete(ticket);
    try {
      this.check(style.document);
      const result = await this.helper.send('Runtime.awaitPromise', {promiseObjectId: style.objectId, returnByValue: true}, 2000);
      this.check(style.document);
      if (!style.active || result.exceptionDetails) throw new Error('The document stylesheet did not finish');
    } catch (error) {this.halt(error as Error);throw error;}
    finally {await this.release(style);}
  }
  private async release(style: StyleRecord): Promise<void> {
    style.active = false;this.pending.delete(style);
    const objectId = style.objectId;delete style.objectId;
    if (objectId) await this.helper.send('Runtime.releaseObject', {objectId}, 1000).catch(error => {this.halt(error as Error);throw error;});
  }
  close(): Promise<void> {
    if (this.closing) return this.closing;
    this.closed = true;
    this.offClose?.();
    for (const row of [...this.live]) this.retire(row);
    if (this.pending.size) this.halt(new Error('The filter helper closed with pending styles'));
    this.closing = (async () => {
      try {await Promise.all([...this.pending].map(style => this.release(style)));}
      finally {await this.helper.close();}
    })();
    return this.closing;
  }
}
