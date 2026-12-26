import {Request, type FiltersEngine} from '@ghostery/adblocker';
import type {BlockedKind} from '../../shared/browser.ts';
import type {CdpSession} from './cdp.ts';

export class UncertainFilterStream extends Error {}
class RetiredFilterPolicy extends Error {}

export interface FilterPage {
  url: string;
  sourceUrl: string;
  mainFrame: string;
  private: boolean;
  allowed: boolean;
  document?: string;
}
export interface FilterBlock {host: string; site: string; kind: BlockedKind; type: string; private: boolean}
export interface FilterSource {
  readonly engine: FiltersEngine | null;
  kind(id: number | undefined, host: string): BlockedKind;
}
export interface FilterPause {
  requestId: string;
  networkId?: string;
  request: {url: string};
  resourceType: string;
  frameId?: string;
  responseStatusCode?: number;
  responseErrorReason?: string;
  responseStatusText?: string;
  responseHeaders?: {name: string; value: string}[];
}
type Session = Pick<CdpSession, 'id'> & {send(method: string, params?: object, timeoutMs?: number): Promise<unknown>; on?: CdpSession['on']};
interface StreamWork {requestId: string; networkId?: string; canceled: boolean; stream?: string; acquiring: boolean; started: boolean; closed: boolean; committing: boolean; closing?: Promise<void>; aborting?: Promise<void>}
type Entry = {session: Session; page: (frameId?:string, resourceType?:string, requestUrl?:string) => FilterPage; blocked: (block: FilterBlock) => void; retiring: boolean; pending: Set<Promise<boolean>>; streams: Set<StreamWork>; off?: () => void};
const TYPES: Record<string, string> = {Document: 'subFrame', Stylesheet: 'stylesheet', Image: 'image', Media: 'media', Font: 'font', Script: 'script', XHR: 'xhr', Fetch: 'xhr', Ping: 'ping', WebSocket: 'websocket'};
const hostOf = (url: string) => {try {return new URL(url).hostname.toLowerCase().replace(/\.$/, '');} catch {return '';}};
const web = (url: string) => /^https?:\/\//i.test(url);

/** One internal request responder. The caller applies network approval policy before calling it. */
export class OwnedAdblockNetwork {
  private sessions = new Map<string, Entry>();
  private buffered = 0;
  private allowedSites: string[] = [];
  private policyVersion = 0;
  constructor(private source: FilterSource) {}
  configure(allowAds: string[]) {
    const sites = [...new Set(allowAds.map(h => h.trim().toLowerCase().replace(/^\.+|\.+$/g, '')).filter(h => h.length <= 253 && /^[a-z0-9][a-z0-9.-]*$/.test(h)))].sort();
    if(JSON.stringify(sites)!==JSON.stringify(this.allowedSites)){this.policyVersion++;this.allowedSites=sites;}
  }
  allows(host: string) {return this.allowedSites.some(site => host === site || host.endsWith('.' + site));}
  async attach(session: Session, page: (frameId?:string, resourceType?:string, requestUrl?:string) => FilterPage, blocked: (block: FilterBlock) => void): Promise<() => void> {
    if (this.sessions.has(session.id)) throw new Error('This browser frame already has a filter responder');
    const entry: Entry = {session, page, blocked, retiring:false, pending:new Set(), streams:new Set()}; this.sessions.set(session.id, entry);
    entry.off=session.on?.('Network.loadingFailed',p=>{
      if(p.canceled!==true||p.errorText!=='net::ERR_ABORTED'||p.type!=='Document'||typeof p.requestId!=='string')return;
      for(const work of entry.streams)if(work.networkId===p.requestId)work.canceled=true;
    });
    try {await session.send('Fetch.enable', {patterns: [{urlPattern: '*', requestStage: 'Request'}, {urlPattern: '*', requestStage: 'Response'}]});}
    catch (error) {entry.off?.();this.sessions.delete(session.id); throw error;}
    return () => {entry.off?.();if (this.sessions.get(session.id) === entry) this.sessions.delete(session.id);};
  }
  has(session: string | undefined) {return !!session && this.sessions.has(session);}
  clear() {for(const entry of this.sessions.values())entry.off?.();this.sessions.clear();}
  private closeStream(entry: Entry, work: StreamWork, timeout = 1000): Promise<void> {
    if(work.closing)return work.closing;if(!work.stream)return Promise.resolve();
    work.closing=entry.session.send('IO.close',{handle:work.stream},timeout).then(()=>{work.closed=true;work.stream=undefined;},()=>{throw new UncertainFilterStream('The filtered response stream could not be closed');});return work.closing;
  }
  private abort(entry: Entry, work: StreamWork): Promise<void> {
    if(work.canceled)return Promise.resolve();
    return work.aborting??=entry.session.send('Fetch.failRequest',{requestId:work.requestId,errorReason:'Aborted'},3000).then(()=>{});
  }
  /** Drain known requests while their captured native sessions still exist. New pauses are denied by the host. */
  async retire(sessionIds: string[]): Promise<void> {
    const entries=[...new Set(sessionIds)].flatMap(id=>{const entry=this.sessions.get(id);return entry?[entry]:[];});for(const entry of entries)entry.retiring=true;
    const cancel=entries.flatMap(entry=>[...entry.streams].filter(work=>work.stream&&!work.committing).map(async work=>{await this.closeStream(entry,work);await this.abort(entry,work);}));
    let timer:ReturnType<typeof setTimeout>|undefined;
    const drain=(async()=>{await Promise.all(cancel);for(;;){const pending=entries.flatMap(entry=>[...entry.pending]);if(!pending.length)return;await Promise.all(pending);}})();
    try {await Promise.race([drain,new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(new Error('The browser response cleanup did not finish')),5000);})]);} finally {if(timer)clearTimeout(timer);}
  }
  private async responsePolicy(entry: Entry, p: FilterPause, initial: FilterPage, headers: {name: string; value: string}[], approved: () => boolean, filterCurrent: () => boolean, work: StreamWork, finishing: () => boolean) {
    const deadline = Date.now() + 30_000, chunks: Buffer[] = [];
    let length = 0, empty = 0;
    const validate = () => {
      if(work.canceled)throw new RetiredFilterPolicy('The native browser canceled the response');
      if (!approved()) throw new Error('The filtered request approval changed');
      if (!filterCurrent()) throw new RetiredFilterPolicy('The browser filter policy changed');
      if(entry.retiring)throw new RetiredFilterPolicy('The browser response is retiring');
      const current = entry.page(p.frameId,p.resourceType,p.request.url);
      if (this.sessions.get(entry.session.id) !== entry || !current.allowed || current.url !== initial.url || current.sourceUrl !== initial.sourceUrl || current.mainFrame !== initial.mainFrame || current.document !== initial.document || current.private !== initial.private) throw new Error('The filtered document changed');
      if (Date.now() >= deadline) throw new Error('The filtered response took too long');
    };
    const send = async (method: string, params: object) => {validate(); const result = await entry.session.send(method, params, Math.max(1, deadline - Date.now())); validate(); return result;};
    try {
      validate();
      work.acquiring=true;
      const taken = await entry.session.send('Fetch.takeResponseBodyAsStream', {requestId: p.requestId}, Math.max(1, deadline - Date.now())) as {stream?: unknown};
      if (typeof taken.stream !== 'string' || !taken.stream) throw new Error('The response stream is unavailable');
      work.stream = taken.stream;work.started=true;work.acquiring=false;validate();
      for (;;) {
        const chunk = await send('IO.read', {handle: work.stream, size: 64 * 1024}) as {data?: unknown; base64Encoded?: unknown; eof?: unknown};
        if (typeof chunk.data !== 'string' || chunk.data.length > 90_000 || typeof chunk.eof !== 'boolean') throw new Error('The response stream is invalid');
        const bytes = Buffer.from(chunk.data, chunk.base64Encoded ? 'base64' : 'utf8');
        if (bytes.length > 64 * 1024 || length + bytes.length > 16 * 1024 * 1024 || this.buffered + bytes.length > 64 * 1024 * 1024) throw new Error('The filtered response is too large');
        length += bytes.length; this.buffered += bytes.length; chunks.push(bytes);
        if (chunk.eof) break;
        if (!bytes.length && ++empty > 8) throw new Error('The response stream stopped');
        if (bytes.length) empty = 0;
      }
      validate();await this.closeStream(entry,work,Math.max(1,deadline-Date.now()));validate();
      const body = Buffer.concat(chunks);
      // A body override makes the additional policy take effect. The header-only real-browser test left the inline script running.
      const copied = headers.filter(h => !['content-length', 'transfer-encoding', 'content-encoding', 'cache-control'].includes(h.name.toLowerCase()));
      validate();
      work.committing=true;
      await entry.session.send('Fetch.fulfillRequest', {requestId: p.requestId, responseCode: p.responseStatusCode, responseHeaders: [...copied, {name: 'Content-Length', value: String(body.length)}, {name: 'Cache-Control', value: 'no-store'}], body: body.toString('base64')}, Math.max(1, deadline-Date.now()));
      if(entry.retiring&&finishing())return;
      if (!approved() || this.sessions.get(entry.session.id) !== entry || !entry.page(p.frameId,p.resourceType,p.request.url).allowed) throw new Error('The filtered frame changed');
    } finally {
      this.buffered -= length;
      await this.closeStream(entry,work);
    }
  }
  respond(p: FilterPause, sid: string | undefined, approved: () => boolean = () => true, finishing: () => boolean = approved): Promise<boolean> {
    const entry=sid?this.sessions.get(sid):undefined;if(!entry)return Promise.resolve(false);
    const operation=Promise.resolve().then(()=>this.run(entry,p,sid!,approved,finishing));entry.pending.add(operation);void operation.then(()=>entry.pending.delete(operation),()=>entry.pending.delete(operation));return operation;
  }
  private async run(entry: Entry, p: FilterPause, sid: string, approved: () => boolean, finishing: () => boolean): Promise<boolean> {
    if(entry.retiring){await entry.session.send('Fetch.failRequest',{requestId:p.requestId,errorReason:'Aborted'},3000);return true;}
    if (!approved()) throw new Error('The filtered request approval changed');
    const page = entry.page(p.frameId,p.resourceType,p.request.url), engine = this.source.engine;
    if (!page.allowed) return false;
    const response = p.responseStatusCode !== undefined || p.responseErrorReason !== undefined;
    const requestId = p.requestId;
    const main = p.resourceType === 'Document' && p.frameId === page.mainFrame;
    const type = main ? 'mainFrame' : TYPES[p.resourceType] ?? 'other';
    const top = main ? p.request.url : page.url;
    const source = main ? p.request.url : page.sourceUrl;
    const bypass = !engine || !web(p.request.url) || !web(top) || this.allows(hostOf(top));
    const send = (method: string, params: object) => {if (!approved()) throw new Error('The filtered request approval changed');return entry.session.send(method, params, 3000);};
    const go = () => send(response ? 'Fetch.continueResponse' : 'Fetch.continueRequest', {requestId});
    if (bypass || p.responseErrorReason || (p.resourceType === 'Document' && (!page.mainFrame || !p.frameId))) {await go(); return true;}
    const request = Request.fromRawDetails({url: p.request.url, sourceUrl: web(source)?source:undefined, type: type as Parameters<typeof Request.fromRawDetails>[0]['type']});
    if (response) {
      const csp = p.resourceType === 'Document' ? engine.getCSPDirectives(request) : undefined;
      if (!csp || [204,205,304].includes(p.responseStatusCode ?? 0) || (p.responseStatusCode! >= 300 && p.responseStatusCode! < 400)) {await go(); return true;}
      if (csp.length > 64 * 1024 || /[\r\n]/.test(csp)) throw new Error('The filter policy is invalid');
      const headers = p.responseHeaders ?? [];
      if (!Number.isInteger(p.responseStatusCode) || p.responseStatusCode! < 100 || p.responseStatusCode! > 599 || headers.length > 512) throw new Error('The response headers could not be filtered');
      const version=this.policyVersion,work:StreamWork={requestId,networkId:p.networkId,canceled:false,acquiring:false,started:false,closed:false,committing:false};entry.streams.add(work);
      try {await this.responsePolicy(entry, p, page, [...headers, {name: 'Content-Security-Policy', value: csp}], approved,()=>this.source.engine===engine&&this.policyVersion===version,work,finishing);}
      catch(error){if(error instanceof UncertainFilterStream||work.committing||work.acquiring)throw error;
        // The captured native request is already terminal. Confirm stream cleanup without a second answer.
        if(work.canceled&&(!work.started||work.closed))return true;
        if(!(error instanceof RetiredFilterPolicy)&&!(entry.retiring&&(!work.started||work.closed)))throw error;await this.abort(entry,work);}
      finally {entry.streams.delete(work);}
      return true;
    }
    if (main) {await go(); return true;}
    const match = engine.match(request);
    if (!match.match && !match.redirect) {await go(); return true;}
    let replaced = false;
    if (match.redirect && match.redirect.body.length <= 2 * 1024 * 1024 && match.redirect.contentType.length <= 200 && !/[\r\n]/.test(match.redirect.contentType)) {
      const base64 = /;\s*base64(?:;|$)/i.test(match.redirect.contentType);
      const body = Buffer.from(match.redirect.body, base64 ? 'base64' : 'utf8');
      const mime = match.redirect.contentType.replace(/;\s*base64(?=;|$)/ig, '');
      if (body.length <= 2 * 1024 * 1024 && /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+(?:;[^\r\n]*)?$/i.test(mime)) {
        await send('Fetch.fulfillRequest', {requestId, responseCode: 200, responseHeaders: [{name: 'Content-Type', value: mime}, {name: 'Content-Length', value: String(body.length)}, {name: 'Cache-Control', value: 'no-store'}, {name: 'Access-Control-Allow-Origin', value: '*'}], body: body.toString('base64')});
        replaced = true;
      }
    }
    if (!replaced) await send('Fetch.failRequest', {requestId, errorReason: 'BlockedByClient'});
    // Only completed CDP decisions count. A closed target cannot publish a late page statistic.
    const current = entry.page(p.frameId,p.resourceType,p.request.url);
    if (this.sessions.get(sid!) === entry && current.allowed && current.url === page.url && current.document === page.document) {
      const host = hostOf(p.request.url);
      entry.blocked({host, site: hostOf(top).replace(/^www\./, ''), kind: this.source.kind(match.filter?.getId(), host), type, private: page.private});
    }
    return true;
  }
}
