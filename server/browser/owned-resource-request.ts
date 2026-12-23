// Response-paused Chromium requests for Download everything. The leased target has no page scripts;
// browser cookies stay in Chromium, and consumers read bounded chunks instead of a buffered whole file.
export interface ResourceTarget {
  send(method: string, params?: object, timeoutMs?: number): Promise<any>;
  on(method: string, fn: (params: any) => void): () => void;
  close(): Promise<void>;
  onClose(fn: () => void): () => void;
}
export interface ResourceOptions {
  method?: string;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  cache?: string;
}
const CHUNK = 64 * 1024;
const RESPONSE_HEADERS = new Set(['content-type', 'content-length', 'content-range', 'content-disposition', 'content-encoding', 'etag', 'last-modified', 'retry-after', 'accept-ranges']);
function web(raw: string): string {
  const u = new URL(raw);
  if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password || raw.length > 4000) throw new Error('Downloads need a web address without credentials');
  u.hash = '';
  return u.href;
}
const aborted = () => new DOMException('The download was stopped', 'AbortError');

/** Only trusted download code supplies the lease and authorization check; no route exposes this transport. */
export function resourceRequester(open: () => Promise<ResourceTarget>, authorize: (url: string) => void | Promise<void>) {
  return async (raw: string, options: ResourceOptions = {}): Promise<Response> => {
    const url = web(raw), method = options.method ?? 'GET';
    if (!['GET', 'HEAD'].includes(method)) throw new Error('Downloads only read files');
    let referer: string | undefined;
    const extra: Record<string, string> = {};
    for (const [name, value] of Object.entries(options.headers ?? {})) {
      if (typeof value !== 'string' || /[\r\n]/.test(value) || value.length > 4000) throw new Error('Invalid download header');
      if (name.toLowerCase() === 'referer') referer = web(value);
      else if (name.toLowerCase() === 'range' && /^bytes=\d+-\d*$/.test(value)) extra.Range = value;
      else if (name.toLowerCase() === 'if-range' && value.length <= 500) extra['If-Range'] = value;
      else throw new Error('Unsupported download header');
    }
    if (options.signal?.aborted) throw aborted();
    await authorize(url);
    if (options.signal?.aborted) throw aborted();
    const target = await open();
    let closed = false, stream: string | undefined, request: string | undefined, returned = false;
    let body: ReadableStreamDefaultController<Uint8Array> | undefined;
    const off: (() => void)[] = [];
    let resolveResponse!: (response: Response) => void, rejectResponse!: (error: Error) => void;
    const response = new Promise<Response>((resolve, reject) => {resolveResponse = resolve; rejectResponse = reject;});
    void response.catch(() => {});
    const close = async () => {
      if (closed) return;
      closed = true;
      options.signal?.removeEventListener('abort', stop);
      for (const fn of off) fn();
      // Closing the target is mandatory even if an IO or Fetch cleanup command fails.
      try {
        if (stream) await target.send('IO.close', {handle: stream}, 2000).catch(() => {});
        if (request) await target.send('Fetch.failRequest', {requestId: request, errorReason: 'Aborted'}, 2000).catch(() => {});
      } finally { await target.close(); }
    };
    const fail = (error: Error) => {
      if (closed) return;
      if (returned) body?.error(error); else rejectResponse(error);
      void close().catch(() => {});
    };
    const stop = () => fail(aborted());
    try {
      if (options.signal?.aborted) throw aborted();
      options.signal?.addEventListener('abort', stop, {once: true});
      off.push(target.onClose(() => fail(new Error('The download browser has closed'))));
      if (closed) return await response;
      await target.send('Page.enable');
      await target.send('Network.enable');
      await target.send('Emulation.setScriptExecutionDisabled', {value: true});
      if (Object.keys(extra).length) await target.send('Network.setExtraHTTPHeaders', {headers: extra});
      let redirects = 0, responseStarted = false, latest = url;
      off.push(target.on('Fetch.authRequired', p => {
        void target.send('Fetch.continueWithAuth', {requestId: p.requestId, authChallengeResponse: {response: 'CancelAuth'}}).catch(fail);
      }));
      off.push(target.on('Fetch.requestPaused', p => {
        void (async () => {
          if (closed) return;
          request = p.requestId;
          const destination = web(String(p.request?.url ?? ''));
          if (p.resourceType !== 'Document') throw new Error('A download cannot load other resources');
          await authorize(destination);
          if (closed) return;
          latest = destination;
          if (p.responseStatusCode === undefined) {
            return target.send('Fetch.continueRequest', {requestId: request, method});
          }
          const status = Number(p.responseStatusCode);
          if ([301, 302, 303, 307, 308].includes(status)) {
            if (++redirects > 12) throw new Error('The download redirected too many times');
            return target.send('Fetch.continueResponse', {requestId: request});
          }
          if (responseStarted) throw new Error('The download returned more than one response');
          responseStarted = true;
          const headers = new Headers();
          for (const h of p.responseHeaders ?? []) if (RESPONSE_HEADERS.has(String(h.name).toLowerCase())) headers.append(h.name, h.value);
          if (method === 'HEAD' || [204, 205, 304].includes(status)) {
            const out = new Response(null, {status, headers});
            Object.defineProperty(out, 'url', {value: latest});
            try {await close();} catch (error) {rejectResponse(error as Error); return;}
            returned = true; resolveResponse(out); return;
          }
          const taken = await target.send('Fetch.takeResponseBodyAsStream', {requestId: request});
          stream = taken.stream;
          if (closed) return;
          let empty = 0;
          const readable = new ReadableStream<Uint8Array>({
            start(controller) {body = controller;},
            async pull(controller) {
              if (closed) return;
              try {
                for (;;) {
                  const part = await target.send('IO.read', {handle: stream, size: CHUNK}, 60_000);
                  if (closed) return;
                  const bytes = Buffer.from(part.data ?? '', part.base64Encoded ? 'base64' : 'utf8');
                  if (bytes.length > CHUNK || (!bytes.length && !part.eof && ++empty > 8)) throw new Error('Invalid download stream');
                  if (bytes.length) {empty = 0; controller.enqueue(bytes);}
                  if (part.eof) {await close(); controller.close(); return;}
                  if (bytes.length) return;
                }
              } catch (error) {controller.error(error); fail(error as Error);}
            },
            cancel() {return close();},
          }, {highWaterMark: 0});
          const out = new Response(readable, {status, headers});
          Object.defineProperty(out, 'url', {value: latest});
          returned = true; resolveResponse(out);
        })().catch(fail);
      }));
      await target.send('Fetch.enable', {handleAuthRequests: true, patterns: [{urlPattern: '*', requestStage: 'Request'}, {urlPattern: '*', requestStage: 'Response'}]});
      if (closed) throw aborted();
      // The intercepted document never commits or executes. Its navigation ends when the lease closes.
      void target.send('Page.navigate', {url, ...(referer ? {referrer: referer, referrerPolicy: 'strictOriginWhenCrossOrigin'} : {})}, 30_000).then(result => {
        if (!closed && !returned && result.errorText) fail(new Error('The download could not load'));
      }, error => {if (!closed && !returned) fail(error);});
      return await response;
    } catch (error) {
      await close().catch(() => {});
      throw error;
    }
  };
}
