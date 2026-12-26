import {startFrameRuntime, type FrameFeatures} from '../../desktop/adblock-frame-runtime.cjs';
import type {CosmeticResult} from '../../desktop/adblock-cosmetics.cjs';
import {ownedFilterSelectors} from './owned-filter-page-source.ts';
import {isFilterPartition, type FilterPartition} from './owned-filter-partition.ts';
// Internal document capabilities. Application routes never accept a frame, tab, document or context ID.
import {randomUUID} from 'node:crypto';
import type {CdpSession} from './cdp.ts';
import type {ResourceTarget} from './owned-resource-request.ts';

declare const documentBrand: unique symbol;
declare const styleBrand: unique symbol;
export interface FilterDocumentBinding {readonly [documentBrand]: true}
export interface PendingFilterStyle {readonly [styleBrand]: true}
export interface FilterDocumentScope {
  partition: FilterPartition;
  session: Pick<CdpSession, 'send'>;
  context: {uniqueId: string; origin: string; frameId: string; isDefault: boolean};
  /** Captured from the native frame registry, never supplied by page messages. */
  mainWorld?: {uniqueId: string; isDefault: true};
  /** Checks the same live context, frame, browser partition and application ownership generation. */
  current(): boolean;
  onRetire?(fn: () => void): () => void;
}
interface DocumentRecord {
  scope: FilterDocumentScope;
  tabId: number;
  frameId: number;
  documentId: string;
  nonce: string;
  active: boolean;
  offRetire?: () => void;
  scriptsStarted?: boolean;
  runtime?: PageRuntime;
}
export interface FilterPageProgram {
  extended: CosmeticResult['extended'];
  observe: boolean;
  features(values: FrameFeatures): CosmeticResult | null;
}
interface PageRuntime {token: string; tokens:Set<string>; incarnation?:string; row: DocumentRecord; binding: FilterDocumentBinding; program: FilterPageProgram; starting: Promise<void>; retired: boolean; styles: Set<string>}
interface StyleRecord {
  document: DocumentRecord;
  objectId?: string;
  active: boolean;
  retiring: boolean;
  bytes: number;
  marker: string;
  ready: Promise<void>;
  cancelling?: Promise<void>;
  releasing?: Promise<void>;
  removed?: boolean;
}
export class RetiredFilterDocument extends Error {constructor() {super('The filtered browser document changed');}}
const NONCE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DOCUMENT = /^[0-9a-f]{32}$/i;
const opaque = <T>(): T => Object.freeze(Object.create(null)) as T;
/** Native scripting errors are scoped by the exact tab/document injection that produced them. */
export function missingFilterDocument(message: unknown, target: {tabId:number;frameId:number;documentId:string}): boolean {
  return message==='No document with id '+target.documentId+' in tab with id '+target.tabId || message==='No tab with id: '+target.tabId || message==='No frame with ID: '+target.frameId || message==='Frame with ID '+target.frameId+' was removed.';
}


// Isolated fixtures inspect native Error fields before DevTools serializes them to empty objects.
function isolatedRuntimeReply(results: unknown, nonce: string) {
  const line = (value: unknown) => typeof value === 'string' ? value.split('\n')[0].replace(/\b(?:https?|file|chrome-extension|chrome):\/\/[^\s"'<>]+/g, '<url>').slice(0,512) : undefined;
  try {
    if (!Array.isArray(results)) return {type: typeof results};
    return results.slice(0,2).map((row: unknown) => {
      if (!row || typeof row !== 'object') return {type: typeof row};
      const entry = row as Record<string, unknown>, value = entry.result;
      const result = value && typeof value === 'object' ? value as Record<string, unknown> : undefined;
      const error = entry.error && typeof entry.error === 'object' ? entry.error as Record<string, unknown> : undefined;
      return {
        rowKeys: Object.keys(entry).slice(0,8).map(key=>key.slice(0,64)),
        resultType: typeof value,
        resultKeys: result ? Object.keys(result).slice(0,8).map(key=>key.slice(0,64)) : undefined,
        guardRefusal: result?.refused === 'Unexpected retired filter document', nonceMatches: result?.nonce === nonce,
        resultName: line(result?.name), resultMessage: line(result?.message),
        errorName: line(error?.name), errorMessage: line(error?.message),
      };
    });
  } catch {return {unreadable: true};}
}

/** A nonce mismatch is an explicit no-effect refusal, never a cleanup acknowledgement. */
export function stopFilterPageRuntime(token: string, nonce: string) {
  const identity = Object.getOwnPropertyDescriptor(globalThis, '__hydorFilterFrame');
  if (identity?.value?.nonce !== nonce) return {refused: 'Unexpected retired filter document', nonce};
  const manager = Object.getOwnPropertyDescriptor(globalThis, Symbol.for('hydor.filter-page-runtime.v1'))?.value;
  return manager ? manager.stop(token) : true;
}

/** A verified, script-disabled helper lease must belong to the same normal/private browser context. */
export class OwnedFilterDocuments {
  private documents = new WeakMap<FilterDocumentBinding, DocumentRecord>();
  private live = new Set<DocumentRecord>();
  private styles = new WeakMap<PendingFilterStyle, StyleRecord>();
  private pending = new Set<StyleRecord>();
  private installed = new Set<StyleRecord>();
  private bytes = 0;
  private scriptBytes = 0;
  private scriptBatches = 0;
  private runningScripts = new Set<Promise<void>>();
  private terminated = false;
  private closed = false;
  private halted = false;
  private closing?: Promise<void>;
  private offClose: () => void;
  private pageRuntimes = new Map<string, PageRuntime>();
  private runtimeWork = new Set<Promise<void>>();
  private runtimeTimer?: ReturnType<typeof setInterval>;
  private runtimePoll?: Promise<void>;
  private readonly origin: string;
  constructor(private id: string, private incognito: boolean, private helper: ResourceTarget, private uncertain: (error: Error) => void, private readonly partition: FilterPartition) {
    if (!/^[a-p]{32}$/.test(id) || typeof incognito !== 'boolean' || !isFilterPartition(partition)) throw new Error('Invalid filter helper identity');
    this.origin = 'chrome-extension://' + id;
    this.offClose = helper.onClose(() => {void this.close().catch(error => this.halt(error as Error));});
  }
  private current(row: DocumentRecord): boolean {
    try {return !this.closed && !this.halted && row.active && this.live.has(row) && row.scope.current();} catch {return false;}
  }
  private checkScope(scope: FilterDocumentScope) {
    const main = scope.mainWorld;
    if (main && (main.isDefault !== true || typeof main.uniqueId !== 'string' || !main.uniqueId || main.uniqueId.length > 256 || main.uniqueId === scope.context.uniqueId)) throw new RetiredFilterDocument();
    if (this.closed || this.halted || scope.partition !== this.partition || scope.context.origin !== this.origin || scope.context.isDefault !== false || typeof scope.context.uniqueId !== 'string' || !scope.context.uniqueId || scope.context.uniqueId.length > 256 || typeof scope.context.frameId !== 'string' || !scope.context.frameId || !scope.current()) throw new RetiredFilterDocument();
  }
  private check(row: DocumentRecord) {if (!this.current(row)) throw new RetiredFilterDocument();}
  private retire(row: DocumentRecord) {this.stopPageRuntime(row);row.active = false;this.live.delete(row);const off = row.offRetire;delete row.offRetire;off?.();}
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
    scope = {partition: scope.partition, session: scope.session, context: {...scope.context}, ...(scope.mainWorld ? {mainWorld: {...scope.mainWorld}} : {}), current: scope.current, onRetire: scope.onRetire};
    this.checkScope(scope);await this.sweep(false);this.checkScope(scope);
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
        const binding = opaque<FilterDocumentBinding>(), row: DocumentRecord = {scope, tabId: d.tabId, frameId: d.frameId, documentId: d.documentId, nonce: identity.nonce, active: true};
        this.documents.set(binding, row);this.live.add(row);
        try {const off = scope.onRetire?.(() => this.forget(binding));if (!row.active) {off?.();throw new RetiredFilterDocument();}row.offRetire = off;this.check(row);return binding;}
        catch (error) {this.forget(binding);throw error;}
      }
      await new Promise(resolve => setTimeout(resolve, 10));
    }
    throw new Error('The browser filter document did not register');
  }
  /** Internal trusted filter output only. Native unique contexts cannot retarget a replacement document. */
  async runScripts(binding: FilterDocumentBinding, scripts: readonly string[]): Promise<{applied: number; failed: number; skipped?: true}> {
    const row = this.documents.get(binding);
    if (!row) throw new Error('Unknown filter document binding');this.check(row);
    if (!row.scope.mainWorld) throw new Error('The filtered document main world is unavailable');
    if (!Array.isArray(scripts) || scripts.length > 128 || scripts.some(code => typeof code !== 'string' || !code.length || Buffer.byteLength(code, 'utf8') > 1024 * 1024)) throw new Error('Invalid filter scripts');
    const codes = [...scripts], bytes = codes.reduce((n, code) => n + Buffer.byteLength(code, 'utf8'), 0);
    if (bytes > 4 * 1024 * 1024 || this.scriptBytes + bytes > 16 * 1024 * 1024 || this.scriptBatches >= 64) throw new Error('Too many pending filter scripts');
    if (row.scriptsStarted) throw new Error('Filter binding scripts were already started');
    row.scriptsStarted = true;this.scriptBatches++;this.scriptBytes += bytes;
    let finished!: () => void;const done = new Promise<void>(resolve => {finished = resolve;});this.runningScripts.add(done);
    const objectGroup = `hydor-filter-scripts-${randomUUID()}`;
    let applied = 0, failed = 0;
    try {
      let reserved: unknown;
      try {
        reserved = this.value(await row.scope.session.send('Runtime.evaluate', {
          uniqueContextId: row.scope.context.uniqueId, objectGroup, awaitPromise: false, returnByValue: true,
          expression: `(()=>{
            const key=Symbol.for('hydor.filter-script-initialization.v1'), identity=Object.getOwnPropertyDescriptor(globalThis,'__hydorFilterFrame');
            if(identity?.value?.nonce!==${JSON.stringify(row.nonce)}||chrome.runtime.id!==${JSON.stringify(this.id)}||chrome.extension.inIncognitoContext!==${this.incognito})throw Error('Unexpected filter document initialization');
            const previous=Object.getOwnPropertyDescriptor(globalThis,key);
            if(previous){
              const value=previous.value;
              if(previous.writable!==false||previous.configurable!==false||previous.enumerable!==false||!Object.isFrozen(value)||value?.version!==1||value.nonce!==${JSON.stringify(row.nonce)}||value.documentId!==${JSON.stringify(row.documentId)}||value.tabId!==${row.tabId})throw Error('Unexpected filter script initialization state');
              return false;
            }
            Object.defineProperty(globalThis,key,{value:Object.freeze({version:1,nonce:${JSON.stringify(row.nonce)},documentId:${JSON.stringify(row.documentId)},tabId:${row.tabId}})});
            return true;
          })()`,
        }, 2000));
        if (typeof reserved !== 'boolean') throw new Error('The filter script reservation was not confirmed');
      } catch (error) {this.halt(error as Error);throw error;}
      this.check(row);
      if (!reserved) return {applied: 0, failed: 0, skipped: true};
      for (const code of codes) {
        this.check(row);
        let result: any;
        try {
          result = await row.scope.session.send('Runtime.evaluate', {
            uniqueContextId: row.scope.mainWorld.uniqueId, expression: code + '\n;void 0', objectGroup,
            awaitPromise: false, returnByValue: true, timeout: 1000, allowUnsafeEvalBlockedByCSP: true,
          }, 2000);
        } catch (error) {this.halt(error as Error);throw error;}
        this.check(row);
        if (!result?.result && !result?.exceptionDetails) {const error = new Error('The filter script effect was not confirmed');this.halt(error);throw error;}
        if (result.exceptionDetails) failed++;else applied++;
      }
      return {applied, failed};
    } finally {
      try {if (!this.terminated) await row.scope.session.send('Runtime.releaseObjectGroup', {objectGroup}, 1000);}
      catch (error) {this.halt(error as Error);throw error;}
      finally {this.scriptBatches--;this.scriptBytes -= bytes;this.runningScripts.delete(done);finished();}
    }
  }

  private runtimeMessage(message: object): Promise<any> {
    return this.helper.send('Runtime.evaluate',{expression:this.expression(`chrome.runtime.sendMessage(${JSON.stringify(message)})`),awaitPromise:true,returnByValue:true},5000).then(value=>this.value(value));
  }
  private trackRuntime(work: Promise<void>) {
    this.runtimeWork.add(work);void work.catch(error=>{if(!this.terminated&&!(error instanceof RetiredFilterDocument))this.halt(error as Error);}).finally(()=>this.runtimeWork.delete(work));return work;
  }
  private async runtimeExecution(row: DocumentRecord, func: string, args: unknown[], absent = false): Promise<void> {
    const injection={target:{tabId:row.tabId,documentIds:[row.documentId]},world:'ISOLATED'};
    const deadline = performance.now() + 5000;
    for (let attempt = 0; attempt < 3; attempt++) {
      const remaining = Math.ceil(deadline - performance.now());
      if (remaining <= 0) throw new Error('The page filter runtime acknowledgement timed out');
      const reply = await this.helper.send('Runtime.evaluate',{
        expression:this.expression(`(async()=>{try{const results=await chrome.scripting.executeScript({...${JSON.stringify(injection)},func:${func},args:${JSON.stringify(args)}});return {gone:false,results,...(${process.env.HYDOR_ISOLATED==='1'}?{diagnostics:(${isolatedRuntimeReply.toString()})(results,${JSON.stringify(row.nonce)})}:{})};}catch(error){if(${absent}&&(${missingFilterDocument.toString()})(error?.message,${JSON.stringify({tabId:row.tabId,frameId:row.frameId,documentId:row.documentId})}))return {gone:true};throw error;}})()`),
        awaitPromise:true,returnByValue:true,
      },remaining);
      if(reply.exceptionDetails||!reply.result){
        const error=new Error('The browser filter helper did not finish');
        if(process.env.HYDOR_ISOLATED==='1')Object.defineProperty(error,'cause',{value:{kind:'owned-filter-runtime-ack',attempt:attempt+1,absent,expectedFrame:row.frameId,expectedDocument:row.documentId,exceptionText:typeof reply.exceptionDetails?.text==='string'?reply.exceptionDetails.text.slice(0,256):undefined,exceptionMessage:typeof reply.exceptionDetails?.exception?.description==='string'?reply.exceptionDetails.exception.description.split('\n')[0].slice(0,512):undefined,hasResult:Boolean(reply.result)}});
        throw error;
      }
      const value=this.value(reply);if(absent&&value?.gone===true)return;
      const result = value?.gone === false && Array.isArray(value.results) && value.results.length === 1 ? value.results[0] : undefined;
      const refused = result?.result;
      // Retry only a proven no-effect refusal; keep the same immutable document target and deadline.
      if (absent && attempt < 2 && typeof result?.documentId === 'string' && DOCUMENT.test(result.documentId) && result.documentId !== row.documentId && !Object.hasOwn(result, 'error') && refused?.refused === 'Unexpected retired filter document' && refused.nonce === row.nonce && Object.keys(refused).length === 2) {
        await new Promise(resolve => setTimeout(resolve, Math.min(25, Math.max(0, deadline - performance.now()))));
        continue;
      }
      if(value?.gone!==false||!Array.isArray(value.results)||value.results.length!==1||value.results[0].documentId!==row.documentId||value.results[0].result!==true){
        const error=new Error('The page filter runtime effect was not confirmed');
        if(process.env.HYDOR_ISOLATED==='1')Object.defineProperty(error,'cause',{value:{kind:'owned-filter-runtime-ack',attempt:attempt+1,absent,expectedFrame:row.frameId,expectedDocument:row.documentId,gone:value?.gone===true?true:value?.gone===false?false:typeof value?.gone,count:Array.isArray(value?.results)?value.results.length:null,helperDiagnostics:value?.diagnostics,results:Array.isArray(value?.results)?value.results.slice(0,2).map((result:unknown)=>{if(!result||typeof result!=='object')return {type:typeof result};const r=result as Record<string,unknown>;return {document:typeof r.documentId==='string'?r.documentId.slice(0,64):typeof r.documentId,frame:typeof r.frameId==='number'?r.frameId:null,resultType:typeof r.result,hasResult:Object.hasOwn(r,'result'),result:r.result===true?true:r.result===false?false:null,hasError:Object.hasOwn(r,'error')};}):null}});
        throw error;
      }
      return;
    }
  }
  /** Only trusted engine output and the already-attested native binding enter this private runtime. */
  async startPageRuntime(binding: FilterDocumentBinding, program: FilterPageProgram): Promise<void> {
    const row=this.documents.get(binding);if(!row)throw Error('Unknown filter document binding');this.check(row);
    if(row.runtime)throw Error('The page filter runtime was already started');
    const runtime:PageRuntime={token:randomUUID(),row,binding,program,tokens:new Set(),starting:Promise.resolve(),retired:false,styles:new Set()};runtime.tokens.add(runtime.token);row.runtime=runtime;this.pageRuntimes.set(runtime.token,runtime);
    runtime.starting=Promise.resolve().then(()=>this.installPageRuntime(runtime));
    this.trackRuntime(runtime.starting);
    try{await runtime.starting;}catch(error){if(error instanceof RetiredFilterDocument)return;throw error;}
  }
  private async installPageRuntime(runtime:PageRuntime){
    const {row,program}=runtime;
    this.check(row);
    const document={tabId:row.tabId,frameId:row.frameId,documentId:row.documentId,incognito:this.incognito};this.check(row);
    const opened=await this.runtimeMessage({op:'open-runtime',runtime:runtime.token,document});if(opened?.ok!==true||typeof opened.incarnation!=='string'||!NONCE.test(opened.incarnation))throw Error('The page filter relay could not open');runtime.incarnation=opened.incarnation;this.check(row);
    const code=`function(options){
      const expected=options.document,identity=Object.getOwnPropertyDescriptor(globalThis,'__hydorFilterFrame');
      if(chrome.runtime.id!==options.extension||chrome.extension.inIncognitoContext!==expected.incognito||identity?.value?.nonce!==options.nonce)throw Error('Unexpected page filter document');
      const key=Symbol.for('hydor.filter-page-runtime.v1'),descriptor=Object.getOwnPropertyDescriptor(globalThis,key);let manager=descriptor?.value;
      if(manager){if(descriptor.writable!==false||descriptor.configurable!==false||descriptor.enumerable!==false||manager.version!==1||!Object.isFrozen(manager)||manager.nonce!==options.nonce||manager.documentId!==expected.documentId||manager.tabId!==expected.tabId)throw Error('Unexpected page filter state');}
      else{let current;manager=Object.freeze({version:1,nonce:options.nonce,documentId:expected.documentId,tabId:expected.tabId,
        active(token){return current?.token===token;},
        start(token,create){if(current?.token===token)return true;current?.runtime.stop();current={token,runtime:create()};return true;},
        stop(token){if(current?.token===token){current.runtime.stop();current=undefined;}return true;}});Object.defineProperty(globalThis,key,{value:manager});}
      const module={exports:{}},exports=module.exports;${ownedFilterSelectors()};const selectors=module.exports;
      return manager.start(options.token,()=>(${startFrameRuntime.toString()})({first:options.first,selectors,featureBatch:{items:5000,characters:262144,stringCharacters:400},insertCSS(){},features:async values=>{if(!['classes','ids','hrefs'].every(kind=>values[kind].every(value=>value.length<400)))return null;while(manager.active(options.token)){const answer=await chrome.runtime.sendMessage({op:'runtime-features',runtime:options.token,values});if(answer?.ok===true)return answer.value;if(answer?.retry!==true)return null;await new Promise(resolve=>setTimeout(resolve,25));}return null;}}));
    }`;
    await this.runtimeExecution(row,code,[{document,extension:this.id,nonce:row.nonce,token:runtime.token,first:{extended:program.extended,observe:program.observe}}]);this.check(row);
    if(!this.runtimeTimer)this.runtimeTimer=setInterval(()=>this.pollPageRuntimes(),50).unref();
  }
  private async recoverPageRuntime(runtime:PageRuntime){
    if(runtime.retired||!this.current(runtime.row))return;
    const previous=runtime.token;this.pageRuntimes.delete(previous);
    runtime.token=randomUUID();runtime.tokens.add(runtime.token);runtime.incarnation=undefined;this.pageRuntimes.set(runtime.token,runtime);
    const restarting=runtime.starting.then(()=>this.installPageRuntime(runtime));runtime.starting=restarting;this.trackRuntime(restarting);
    try{await restarting;runtime.tokens.delete(previous);}catch(error){if(!(error instanceof RetiredFilterDocument))throw error;}
  }
  private stopPageRuntime(row: DocumentRecord) {
    const runtime=row.runtime;if(!runtime)return;delete row.runtime;runtime.retired=true;this.pageRuntimes.delete(runtime.token);
    if(!this.pageRuntimes.size&&this.runtimeTimer){clearInterval(this.runtimeTimer);this.runtimeTimer=undefined;}
    if(this.terminated)return;
    const stop=async()=>{
      if(this.terminated)return;
      for(const token of [...runtime.tokens]){
        const answer=await this.runtimeMessage({op:'close-runtime',runtime:token});if(typeof answer?.ok!=='boolean')throw Error('The page filter relay did not close');
        await this.runtimeExecution(row,stopFilterPageRuntime.toString(),[token,row.nonce],true);
      }
    };
    // Repeat after startup acknowledgement so a late install cannot survive an earlier stop.
    const stopping=(async()=>{await stop();await runtime.starting.catch(()=>{});await stop();})();this.trackRuntime(stopping);
  }
  private pollPageRuntimes() {
    if(this.runtimePoll||this.closed||this.halted||!this.pageRuntimes.size)return;
    const polling=(async()=>{
      const answer=await this.runtimeMessage({op:'take-runtime-features'});
      if(answer?.ok!==true||typeof answer.incarnation!=='string'||!NONCE.test(answer.incarnation)||!Array.isArray(answer.jobs)||answer.jobs.length>64)throw Error('The page filter relay returned invalid jobs');
      for(const runtime of [...this.pageRuntimes.values()])if(runtime.incarnation&&runtime.incarnation!==answer.incarnation)await this.recoverPageRuntime(runtime);
      for(const job of answer.jobs){
        const runtime=this.pageRuntimes.get(job.runtime);if(!runtime)continue;
        const row=runtime.row;let value:{extended:CosmeticResult['extended']}|null=null;
        try{
          if(!runtime.retired&&this.current(row)){
            const values=job.values;if(!values||!['classes','ids','hrefs'].every(key=>Array.isArray(values[key])&&values[key].length<=5000&&values[key].every((item:unknown)=>typeof item==='string'&&item.length<400)))throw Error('The page filter features are invalid');
            const result=runtime.program.features(values);this.check(row);
            if(result?.active){
              if(result.styles&&!runtime.styles.has(result.styles)){const ticket=await this.insertStyle(runtime.binding,result.styles);await this.completeStyle(ticket);runtime.styles.add(result.styles);}
              this.check(row);value={extended:result.extended};
            }
          }
        }catch(error){if(!(error instanceof RetiredFilterDocument))throw error;}
        if(this.terminated)return;
        const replied=await this.runtimeMessage({op:'reply-runtime-features',runtime:job.runtime,incarnation:answer.incarnation,seq:job.seq,value});
        if(replied?.ok===false&&((replied.expired===true&&replied.incarnation===answer.incarnation)||(replied.restarted===true&&typeof replied.incarnation==='string'&&NONCE.test(replied.incarnation)&&replied.incarnation!==answer.incarnation)))continue;
        if(replied?.ok!==true&&!runtime.retired&&this.current(row))throw Error('The page filter relay did not finish');
      }
    })();
    this.runtimePoll=polling;void polling.catch(error=>{if(!this.terminated&&!this.closed)this.halt(error as Error);}).finally(()=>{if(this.runtimePoll===polling)this.runtimePoll=undefined;});
  }

  private retireStyles(row: DocumentRecord) {
    for (const style of this.installed) if (style.document === row) {
      style.retiring = true;void this.cancel(style).catch(error => this.halt(error as Error));
    }
  }
  forget(binding: FilterDocumentBinding) {
    const row = this.documents.get(binding);if (!row) return;
    this.retire(row);this.documents.delete(binding);this.retireStyles(row);
  }
  private call(style: StyleRecord, operation: 'cancel' | 'snapshot' | 'finish', wait = false): Promise<any> {
    if (!style.objectId) return Promise.reject(new Error('The filter stylesheet handle is unavailable'));
    return this.helper.send('Runtime.callFunctionOn', {
      objectId: style.objectId,
      functionDeclaration: `function(){if(location.href!==${JSON.stringify(this.origin + '/helper.html')}||chrome.runtime.id!==${JSON.stringify(this.id)}||chrome.extension.inIncognitoContext!==${this.incognito})throw Error('Unexpected filter helper context');return this.${operation}();}`,
      awaitPromise: wait, returnByValue: true,
    }, 2000).then(result => this.value(result));
  }
  private styleError(message: string, style: StyleRecord, result: any): Error {
    const error=new Error(message);
    if(process.env.HYDOR_ISOLATED==='1'){
      const raw=result?.failure?.message;
      const nativeMessage=typeof raw==='string'?raw.replace(/\b(?:https?|file|chrome-extension|chrome):\/\/[^\s"'<>]+/g,'<url>').slice(0,512):undefined;
      Object.defineProperty(error,'cause',{value:{kind:'owned-filter-style-operation',status:typeof result?.status==='string'?result.status.slice(0,32):typeof result?.status,operation:result?.failure?.operation==='insert'?'insert':result?.failure?.operation==='remove'?'remove':undefined,nativeMessage,tab:style.document.tabId,frame:style.document.frameId,document:style.document.documentId}});
    }
    return error;
  }
  private cancel(style: StyleRecord): Promise<void> {
    style.retiring = true;
    if (!style.active || !style.objectId) return Promise.resolve();
    return style.cancelling ??= this.call(style, 'cancel').then(() => {});
  }
  private async sweep(wait: boolean) {
    const rows = [...this.installed].filter(style => style.retiring);
    for (let i = 0; i < rows.length; i += 8) await Promise.all(rows.slice(i, i + 8).map(async style => {
      if (wait) await style.ready;
      if (!style.active || !style.objectId) return;
      try {
        await this.cancel(style);
        if (!style.active && style.removed) return;
        const result = await this.call(style, wait ? 'finish' : 'snapshot', wait);
        if (result?.status === 'removed') {style.removed = true;await this.release(style);}
        else if (!['pending', 'retiring'].includes(result?.status) || wait) throw this.styleError('The retired filter stylesheet was not removed',style,result);
      } catch (error) {this.halt(error as Error);await this.release(style).catch(() => {});throw error;}
    }));
  }
  /** After resuming paused documents, confirm their retired styles are removed. */
  async flushRetired(): Promise<void> {await Promise.all([...this.runtimeWork]);await this.sweep(true);}
  async insertStyle(binding: FilterDocumentBinding, css: string): Promise<PendingFilterStyle> {
    const row = this.documents.get(binding);
    if (!row) throw new Error('Unknown filter document binding');this.check(row);
    if (typeof css !== 'string' || !css.length || Buffer.byteLength(css, 'utf8') > 2 * 1024 * 1024) throw new Error('Invalid filter stylesheet');
    await this.sweep(false);this.check(row);
    const marker=randomUUID();
    const uniqueCSS = `/* hydor-filter-${marker} */\n${css}\n@property --hydor-filter-${marker}{syntax:"*";inherits:false;initial-value:0}\n:root{--hydor-filter-${marker}:${marker}!important}`, bytes = Buffer.byteLength(uniqueCSS, 'utf8');
    if (this.pending.size >= 64 || this.installed.size >= 4096 || this.bytes + bytes > 64 * 1024 * 1024) throw new Error('Too many pending filter styles');
    let ready!: () => void;
    const ticket = opaque<PendingFilterStyle>(), style: StyleRecord = {document: row, active: true, retiring: false, bytes, marker, ready: new Promise(resolve => {ready = resolve;})};
    this.styles.set(ticket, style);this.pending.add(style);this.installed.add(style);this.bytes += bytes;
    const injection = {target: {tabId: row.tabId, documentIds: [row.documentId]}, css: uniqueCSS, origin: 'USER'};
    try {
      const result = await this.helper.send('Runtime.evaluate', {
        expression: this.expression(`(()=>{
          const injection=${JSON.stringify(injection)};
          Object.freeze(injection.target.documentIds);Object.freeze(injection.target);Object.freeze(injection);
          let wanted=true,status='pending',removal,failure;
          const noteFailure=(operation,error)=>{if(${process.env.HYDOR_ISOLATED==='1'})failure={operation,message:typeof error?.message==='string'?error.message.split('\\n')[0].slice(0,512):typeof error};};
          const snapshot=()=>({status,...(${process.env.HYDOR_ISOLATED==='1'}&&status==='failed'&&failure?{failure}:{})});
          const remove=async()=>{try{await chrome.scripting.removeCSS(injection);}catch(error){
            if(error?.message!==${JSON.stringify('No document with id ' + row.documentId + ' in tab with id ' + row.tabId)}&&error?.message!==${JSON.stringify('No tab with id: ' + row.tabId)}){noteFailure('remove',error);throw error;}
          }};
          let applied;try{applied=Promise.resolve(chrome.scripting.insertCSS(injection));}catch(error){applied=Promise.reject(error);}
          applied.then(()=>{if(wanted)status='applied';},error=>{noteFailure('insert',error);if(wanted)status='failed';});
          const cancel=()=>{
            // Unique stylesheet text makes both removals safe for newer insertions.
            if(wanted){wanted=false;status='retiring';const first=remove();
              removal=Promise.allSettled([applied,first]).then(remove).then(()=>{status='removed';},()=>{status='failed';});
            }return snapshot();
          };
          const finish=async()=>{await applied.catch(()=>{});if(!wanted)await removal;return snapshot();};
          return Object.freeze({cancel,snapshot,finish});
        })()`),
        awaitPromise: false, returnByValue: false,
      }, 2000);
      if (typeof result.result?.objectId === 'string' && result.result.objectId) style.objectId = result.result.objectId;
      if (result.exceptionDetails || result.result?.type !== 'object' || !style.objectId) throw new Error('The document stylesheet was not confirmed');
      if (!this.current(row) || style.retiring) {this.retire(row);this.retireStyles(row);await this.cancel(style);throw new RetiredFilterDocument();}
      return ticket;
    } catch (error) {
      if (!(error instanceof RetiredFilterDocument)) {this.halt(error as Error);await this.release(style);}
      throw error;
    } finally {ready();}
  }
  /** Read the actual USER stylesheet in its captured isolated world before resuming page scripts. */
  async confirmStyleApplied(ticket: PendingFilterStyle): Promise<void> {
    const style = this.styles.get(ticket);
    if (!style?.active || !style.objectId) throw new Error('Unknown pending filter stylesheet');
    const row = style.document, deadline = performance.now() + 2000;
    while (true) {
      this.check(row);
      if (style.retiring) throw new RetiredFilterDocument();
      const remaining = deadline - performance.now();
      if (remaining <= 0) throw new Error('The document stylesheet was not applied before resume');
      const reply = await row.scope.session.send('Runtime.evaluate', {
        uniqueContextId: row.scope.context.uniqueId,
        expression: `(()=>{const identity=Object.getOwnPropertyDescriptor(globalThis,'__hydorFilterFrame');if(identity?.value?.nonce!==${JSON.stringify(row.nonce)}||chrome.runtime.id!==${JSON.stringify(this.id)}||chrome.extension.inIncognitoContext!==${this.incognito})throw Error('Unexpected filter stylesheet document');const root=document.documentElement;return !!root&&getComputedStyle(root).getPropertyValue(${JSON.stringify('--hydor-filter-'+style.marker)}).trim()===${JSON.stringify(style.marker)};})()`,
        returnByValue: true, awaitPromise: false,
      }, remaining).catch(error => {this.check(row);throw error;});
      this.check(row);
      const applied = this.value(reply);
      if (applied === true) return;
      if (applied !== false) throw new Error('The document stylesheet application was not confirmed');
      await new Promise(resolve => setTimeout(resolve, 10));
    }
  }
  /** Call after resuming the target debugger. Native CSS can take effect before its acknowledgement. */
  async completeStyle(ticket: PendingFilterStyle): Promise<void> {
    const style = this.styles.get(ticket);
    if (!style) throw new Error('Unknown pending filter stylesheet');
    this.styles.delete(ticket);
    if (style.removed) {await this.release(style);throw new RetiredFilterDocument();}
    if (!style.active || !style.objectId) throw new Error('Unknown pending filter stylesheet');
    try {
      if (!this.current(style.document) || style.retiring) {this.retire(style.document);this.retireStyles(style.document);await this.cancel(style);}
      if (style.removed) {await this.release(style);throw new RetiredFilterDocument();}
      let result = await this.call(style, 'finish', true);
      if (!this.current(style.document) || style.retiring) {
        this.retire(style.document);this.retireStyles(style.document);await this.cancel(style);
        if (style.removed) {await this.release(style);throw new RetiredFilterDocument();}
        result = await this.call(style, 'finish', true);
        if (result?.status !== 'removed') throw this.styleError('The retired filter stylesheet was not removed',style,result);
        style.removed = true;await this.release(style);throw new RetiredFilterDocument();
      }
      if (result?.status !== 'applied') throw this.styleError('The document stylesheet did not finish',style,result);
      this.pending.delete(style);
    } catch (error) {
      if (!(error instanceof RetiredFilterDocument)) {this.halt(error as Error);await this.release(style);}
      throw error;
    }
  }
  private release(style: StyleRecord): Promise<void> {
    if (style.releasing) return style.releasing;
    style.active = false;this.pending.delete(style);
    if (this.installed.delete(style)) this.bytes -= style.bytes;
    const objectId = style.objectId;delete style.objectId;
    style.releasing = (async () => {
      if (objectId) try {await this.helper.send('Runtime.releaseObject', {objectId}, 1000);} catch (error) {this.halt(error as Error);throw error;}
    })();
    return style.releasing;
  }
  /** Only after the owning browser is being terminated: no native document can be reused by this host. */
  shutdown() {
    this.closed = true;this.halted = true;this.terminated = true;if(this.runtimeTimer)clearInterval(this.runtimeTimer);this.runtimeTimer=undefined;this.offClose?.();
    for (const row of [...this.live]) this.retire(row);
    for (const style of this.installed) {style.active = false;style.retiring = true;delete style.objectId;}
    this.installed.clear();this.pending.clear();this.bytes = 0;
    this.documents = new WeakMap();this.styles = new WeakMap();this.closing = Promise.resolve();
  }
  close(): Promise<void> {
    if (this.closing) return this.closing;
    this.closed = true;this.offClose?.();if(this.runtimeTimer)clearInterval(this.runtimeTimer);this.runtimeTimer=undefined;
    for (const row of [...this.live]) {this.retire(row);this.retireStyles(row);}
    for (const style of this.installed) {style.retiring = true;void this.cancel(style).catch(error => this.halt(error as Error));}
    this.closing = (async () => {
      try {await Promise.all([...this.runningScripts,...this.runtimeWork]);await this.runtimePoll;if (this.terminated) return;await Promise.all([...this.installed].map(style => style.ready));await this.sweep(true);}
      finally {if (!this.terminated) await this.helper.close();}
    })();
    return this.closing;
  }
}
