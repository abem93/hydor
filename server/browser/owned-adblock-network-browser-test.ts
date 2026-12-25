// Real Chromium transport/rule test. This is not a Hydor UI or network-approval acceptance test.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {once} from 'node:events';
import {gzipSync, brotliCompressSync} from 'node:zlib';
import {FiltersEngine, Request} from '@ghostery/adblocker';
import {CdpSession} from './cdp.ts';
import {pickRunnableChrome} from './chrome.ts';
import {launchOwnedBrowser} from './owned-engine.ts';
import {OwnedAdblockNetwork, type FilterBlock} from './owned-adblock-network.ts';

assert(process.env.HYDOR_ISOLATED === '1' && process.env.DATA_DIR?.startsWith('/tmp/'));
const hits = new Map<string, number>();
const pixel = 'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const compressedCases: unknown[] = [];
const proofRoot=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-filter-network-proof-')); 
const site = http.createServer((req, res) => {
  const pathname = new URL(req.url!, 'http://generated.invalid').pathname;
  hits.set(pathname, (hits.get(pathname) ?? 0) + 1);
  res.setHeader('cache-control', 'no-store');
  if (pathname === '/blocked.js') {res.setHeader('content-type', 'application/javascript');res.end('window.generatedBlockedRan = true;');}
  else if (pathname === '/surrogate.js') {res.setHeader('content-type', 'application/javascript');res.end('window.generatedOriginalSurrogate = true;');}
  else if (pathname === '/surrogate.gif' || pathname === '/policy-pixel') {res.setHeader('content-type','image/gif');res.end(Buffer.from(pixel,'base64'));}
  else if (pathname === '/ordinary.js') {res.setHeader('content-type', 'application/javascript');res.end('window.generatedOrdinary = true;');}
  else if (pathname.startsWith('/csp')) {res.setHeader('content-type', 'text/html');res.setHeader('content-security-policy', "img-src 'none'");res.setHeader('set-cookie', 'generatedCsp=kept; SameSite=Lax');let body = Buffer.from('<!doctype html><script>window.generatedCspRan = true;</script><p>Generated CSP page</p><img src="/policy-pixel">');if (pathname.endsWith('-gzip')) {body = gzipSync(body);res.setHeader('content-encoding','gzip');}if (pathname.endsWith('-br')) {body = brotliCompressSync(body);res.setHeader('content-encoding','br');}res.end(body);}
  else if (pathname === '/blocked-frame') {res.setHeader('content-type', 'text/html');res.end('<!doctype html>Generated frame');}
  else {res.setHeader('content-type', 'text/html');res.end('<!doctype html><title>Generated filter page</title><script src="/blocked.js"></script><script src="/surrogate.js"></script><script src="/ordinary.js"></script><iframe src="/blocked-frame"></iframe><img id="generated-pixel" src="/surrogate.gif">');}
});
site.listen(0, '127.0.0.1'); await once(site, 'listening');
const origin = `http://127.0.0.1:${(site.address() as import('node:net').AddressInfo).port}`;
const engine = FiltersEngine.parse(`|${origin}/surrogate.gif$image,redirect=1x1.gif\n|${origin}/blocked.js$script\n|${origin}/surrogate.js$script,redirect=noop.js\n|${origin}/blocked-frame$subdocument\n|${origin}/page\n|${origin}/csp$csp=script-src 'none'`);
engine.updateResources(JSON.stringify({scriptlets: [], redirects: [{name: 'noop.js', aliases: [], contentType: 'application/javascript', body: 'window.generatedSurrogate = true;'}, {name:'1x1.gif',aliases:[],contentType:'image/gif;base64',body:pixel}]}), 'generated');
const blocks: FilterBlock[] = [], failures: string[] = [];
const cspTrace: unknown[] = [];
const network = new OwnedAdblockNetwork({engine, kind: () => 'ad'});
let launched: Awaited<ReturnType<typeof launchOwnedBrowser>> | undefined;
try {
  assert(engine.getCSPDirectives(Request.fromRawDetails({url: origin + '/csp', sourceUrl: origin + '/csp', type: 'mainFrame'})), 'Generated CSP rule must match before testing transport');
  const chrome = pickRunnableChrome(''); assert(chrome, 'A real Chromium is required, not a skipped fixture');
  launched = await launchOwnedBrowser(chrome, {profile: 'filter-network-test', headless: true});
  assert(launched.cdp && launched.wsUrl === ''); assert(launched.proc.spawnargs.includes('--use-mock-keychain')); assert(!launched.proc.spawnargs.includes('--no-sandbox'));
  const cdp = launched.cdp;
  const target = await cdp.send('Target.createTarget', {url: 'about:blank'});
  const attached = await cdp.send('Target.attachToTarget', {targetId: target.targetId, flatten: true});
  const session = new CdpSession(cdp, attached.sessionId);
  await session.send('Page.enable');
  const tree = await session.send('Page.getFrameTree');
  let mainFrame = tree.frameTree.frame.id, url = 'about:blank';
  session.on('Page.frameNavigated', p => {if (!p.frame.parentId) {mainFrame = p.frame.id; url = p.frame.url;}});
  session.on('Fetch.requestPaused', p => {if (p.request.url === origin + '/csp') cspTrace.push({phase: 'paused', response: p.responseStatusCode, frame: p.frameId, mainFrame, url, type: p.resourceType}); void network.respond(p, session.id).then(done => {if (!done) return session.send('Fetch.continueRequest', {requestId: p.requestId});}).catch(error => {failures.push(String(error));void session.send('Fetch.failRequest', {requestId: p.requestId, errorReason: 'Aborted'}).catch(() => {});});});
  await network.attach({id: session.id, send: async (method, params = {}, timeout) => {if (method === 'Fetch.fulfillRequest' && 'responseHeaders' in params) cspTrace.push({phase: 'send', method, params});return session.send(method, params, timeout);}}, () => ({url, sourceUrl:url, mainFrame, private: false, allowed: true}), block => blocks.push(block));
  const evaluate = async (expression: string) => (await session.send('Runtime.evaluate', {expression, returnByValue: true})).result.value;
  const navigate = async (path: string) => {
    await session.send('Page.navigate', {url: origin + path});
    for (let i = 0; i < 150; i++) {if (url === origin + path && await evaluate('document.readyState') === 'complete') return;await new Promise(resolve => setTimeout(resolve, 20));}
    assert.fail('The generated page must finish with all paused requests answered');
  };
  await navigate('/page');
  assert.equal(hits.get('/page'), 1, 'A network rule cannot cancel top-level navigation');
  assert.equal(hits.get('/blocked.js') ?? 0, 0); assert.equal(hits.get('/surrogate.js') ?? 0, 0); assert.equal(hits.get('/blocked-frame') ?? 0, 0);
  assert.equal(await evaluate('window.generatedOrdinary'), true); assert.equal(await evaluate('window.generatedSurrogate'), true); assert.equal(await evaluate('!!window.generatedBlockedRan'), false);
  assert.equal(hits.get('/surrogate.gif')??0,0);assert.equal(await evaluate('document.getElementById("generated-pixel").naturalWidth'),1);
  const blockedBeforeAllow = Object.fromEntries(['/blocked.js','/surrogate.js','/blocked-frame','/surrogate.gif'].map(k=>[k,hits.get(k)??0]));
  assert.equal(blocks.length, 4); assert(blocks.every(b => b.site === '127.0.0.1' && b.private === false));
  network.configure(['127.0.0.1']); await navigate('/page?allowed');
  assert.equal(hits.get('/blocked.js'), 1); assert.equal(hits.get('/surrogate.js'), 1); assert.equal(hits.get('/blocked-frame'), 1);assert.equal(hits.get('/surrogate.gif'),1);
  assert.equal(await evaluate('window.generatedOriginalSurrogate'), true); assert.equal(await evaluate('!!window.generatedSurrogate'), false, 'A surrogate is not cached at the original URL after allowing ads');
  network.configure([]); await navigate('/csp');
  assert.equal(await evaluate('!!window.generatedCspRan'), false, 'The additional response CSP takes effect before inline scripts: ' + JSON.stringify(cspTrace));
  assert((await evaluate('document.cookie')).includes('generatedCsp=kept'), 'Other response headers survive the added filter policy');
  for (const path of ['/csp-gzip','/csp-br']) {
    await navigate(path);
    assert.equal(await evaluate('!!window.generatedCspRan'), false, 'Compressed response retains enforced policy: '+path);
    assert.equal(await evaluate('document.querySelector("p")?.textContent'), 'Generated CSP page', 'Compressed HTML retains exact content: '+path);
    compressedCases.push({path,inlineBlocked:!(await evaluate('!!window.generatedCspRan')),text:await evaluate('document.querySelector("p")?.textContent')});
  }
  assert.equal(hits.get('/policy-pixel')??0,0,'The original server image policy remains enforced alongside the filter script policy');
  assert.deepEqual(failures, []);
  fs.writeFileSync(path.join(proofRoot,'proof.json'),JSON.stringify({browser:await cdp.send('Browser.getVersion'),generatedDataOnly:true,liveAppChanged:false,realKeychainUsed:false,normalMainPage:true,blockedBeforeAllow,serverHits:Object.fromEntries(hits),binarySurrogateWidth:1,compressedCases,originalImagePolicyRetained:(hits.get('/policy-pixel')??0)===0,cookieRetained:(await evaluate('document.cookie')).includes('generatedCsp=kept'),failures,applicationWired:false,callerApprovalTested:false},null,2));
  console.log('Proof: '+path.join(proofRoot,'proof.json'));
  console.log('PASS real owned Chromium network filtering: sandbox/private pipe, local main page preserved, script/frame requests never reach server, exact surrogate bytes/no-cache, site allow/reload, CSP before inline scripts and retained cookie header. UI, caller approval policy and cosmetics remain separate.');
} finally {
  network.clear();
  if (launched) {
    const proc = launched.proc, stopped = proc.exitCode !== null || proc.signalCode !== null ? Promise.resolve() : once(proc, 'exit');
    await launched.cdp?.send('Browser.close', {}, undefined, 1000).catch(() => {});
    await Promise.race([stopped, new Promise(resolve => setTimeout(resolve, 5000))]);
    if (proc.exitCode === null && proc.signalCode === null) {proc.kill('SIGKILL'); await stopped;}
  }
  site.closeAllConnections(); await new Promise<void>(resolve => site.close(() => resolve()));
}
