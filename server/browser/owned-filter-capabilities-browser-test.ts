// Capability proof only: generated first-party extension and sites, no Hydor UI or production integration.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import {once} from 'node:events';
import {config} from '../config.ts';
import {CdpSession} from './cdp.ts';
import {pickRunnableChrome} from './chrome.ts';
import {launchOwnedBrowser} from './owned-engine.ts';

assert(process.env.HYDOR_ISOLATED === '1' && process.env.DATA_DIR?.startsWith('/tmp/'));
const work = fs.mkdtempSync(path.join(config.dataDir, 'filter-capabilities-'));
const proofRoot=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-filter-cap-proof-'));
const proofFile=path.join(proofRoot,'proof.json');
const extension = path.join(work, 'extension'); fs.mkdirSync(extension);
fs.writeFileSync(path.join(extension, 'manifest.json'), JSON.stringify({manifest_version: 3, name: 'Generated filter capability fixture', version: '1.0.0', permissions: ['tabs', 'scripting', 'declarativeNetRequest'], host_permissions: ['http://127.0.0.1/*'], incognito: 'split'}));
const site = http.createServer((req, res) => {
  res.setHeader('content-type', 'text/html');res.setHeader('cache-control', 'no-store');
  res.setHeader('set-cookie', 'generatedFilterCookie=kept; SameSite=Lax');
  if (req.url === '/csp') res.setHeader('content-security-policy', "img-src 'none'");
  res.end('<!doctype html><html><head><script>window.generatedEarliestUserCss=getComputedStyle(document.documentElement).getPropertyValue("--generated-filter-probe").trim()==="ready";</script><style>#fixture{display:block!important}</style><div id="fixture" style="display:block!important">Generated ad</div><script>window.generatedRan=true;window.generatedInitiallyHidden=getComputedStyle(document.getElementById("fixture")).display==="none";</script>');
});
site.listen(0, '127.0.0.1');await once(site, 'listening');
const origin = `http://127.0.0.1:${(site.address() as import('node:net').AddressInfo).port}`;
let launched: Awaited<ReturnType<typeof launchOwnedBrowser>> | undefined;
const proof: Record<string, unknown> = {generatedDataOnly: true, liveAppChanged: false, realKeychainUsed: false};
try {
  const chrome = pickRunnableChrome('');assert(chrome);
  launched = await launchOwnedBrowser(chrome, {profile: 'filter-capability-fixture', headless: true, extensionDebugging: true});
  assert(launched.cdp && launched.wsUrl === '' && launched.proc.spawnargs.includes('--use-mock-keychain') && !launched.proc.spawnargs.includes('--no-sandbox'));
  const cdp = launched.cdp; proof.browser = await cdp.send('Browser.getVersion');
  const call = (method: string, params: object = {}) => cdp.send(method, params, undefined, 3000);
  const loaded = await call('Extensions.loadUnpacked', {path: extension, enableInIncognito: true});
  const hidden = await call('Target.createTarget', {url: `chrome-extension://${loaded.id}/manifest.json`, background: true});
  const hiddenAttach = await call('Target.attachToTarget', {targetId: hidden.targetId, flatten: true});
  const helper = new CdpSession(cdp, hiddenAttach.sessionId);
  const invoke = async (expression: string, timeout = 3000) => {
    const r = await helper.send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true}, timeout);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + r.result?.description);
    return r.result?.value;
  };
  for (let i = 0; i < 100; i++) {try {if (await invoke('!!chrome.scripting && !!chrome.declarativeNetRequest')) break;} catch {} await new Promise(resolve => setTimeout(resolve, 20));}
  const page = async (privateContext?: string, query = invoke) => {
    const marker = 'about:blank#generated-filter-' + crypto.randomUUID();
    const target = await call('Target.createTarget', {url: marker, ...(privateContext ? {browserContextId: privateContext} : {})});
    const attached = await call('Target.attachToTarget', {targetId: target.targetId, flatten: true});
    const session = new CdpSession(cdp, attached.sessionId);await session.send('Page.enable');
    let tab: any;
    for (let i = 0; i < 100 && !tab; i++) {tab = (await query('chrome.tabs.query({}).then(t=>t.map(x=>({id:x.id,url:x.url,pendingUrl:x.pendingUrl,incognito:x.incognito})))')).find((t: any) => t.url === marker || t.pendingUrl === marker);if (!tab) await new Promise(resolve => setTimeout(resolve, 20));}
    assert(Number.isInteger(tab?.id), 'Exact generated marker identifies the actual native tab without activation');
    if (privateContext) {const info = await call('Target.getTargetInfo', {targetId: target.targetId});assert.equal(info.targetInfo.browserContextId, privateContext);assert.equal(tab.incognito, true);}
    const evaluate = async (expression: string) => (await session.send('Runtime.evaluate', {expression, returnByValue: true})).result.value;
    const navigate = async (pathname: string) => {
      await session.send('Page.navigate', {url: origin + pathname});
      for (let i = 0; i < 150; i++) {if (await evaluate('location.href') === origin + pathname && await evaluate('document.readyState') === 'complete') return; await new Promise(resolve => setTimeout(resolve, 20));}
      assert.fail('Generated navigation did not finish');
    };
    return {session, evaluate, navigate, tab};
  };
  proof.incognitoAccess = await invoke('new Promise(resolve=>chrome.extension.isAllowedIncognitoAccess(resolve))');
  proof.stage = 'normal'; const normal = await page();
  const failures: string[] = [];
  normal.session.on('Fetch.requestPaused', p => {void (async () => {
    if (p.request.url === origin + '/csp') await invoke(`chrome.declarativeNetRequest.updateSessionRules({removeRuleIds:[1],addRules:[{id:1,priority:1,action:{type:'modifyHeaders',responseHeaders:[{header:'content-security-policy',operation:'append',value:"script-src 'none'"}]},condition:{tabIds:[${normal.tab.id}],urlFilter:${JSON.stringify('|' + origin + '/csp|')},resourceTypes:['main_frame']}}]})`);
    await normal.session.send('Fetch.continueRequest', {requestId: p.requestId, ...(p.request.url === origin + '/csp' ? {url: p.request.url} : {})});
  })().catch(error => {failures.push(String(error));void normal.session.send('Fetch.failRequest', {requestId: p.requestId, errorReason: 'Aborted'}).catch(() => {});});});
  await normal.session.send('Fetch.enable', {patterns: [{urlPattern: '*', requestStage: 'Request'}]});
  await normal.navigate('/csp');
  proof.requestPausedDnrCsp = await normal.evaluate('!window.generatedRan');
  proof.retainedCookie = (await normal.evaluate('document.cookie')).includes('generatedFilterCookie=kept');
  await normal.session.send('Fetch.disable');
  await invoke(`chrome.declarativeNetRequest.updateSessionRules({removeRuleIds:[2],addRules:[{id:2,priority:1,action:{type:'modifyHeaders',responseHeaders:[{header:'content-security-policy',operation:'append',value:"script-src 'none'"}]},condition:{tabIds:[${normal.tab.id}],urlFilter:${JSON.stringify('|' + origin + '/csp-preinstalled|')},resourceTypes:['main_frame']}}]})`);
  await normal.navigate('/csp-preinstalled'); proof.preinstalledDnrCsp = await normal.evaluate('!window.generatedRan');
  await normal.navigate('/style');
  await invoke(`chrome.scripting.insertCSS({target:{tabId:${normal.tab.id}},css:'#fixture{display:none!important}',origin:'USER'})`);
  proof.userOriginOverridesInlineImportant = await normal.evaluate('getComputedStyle(document.getElementById("fixture")).display === "none"');
  proof.stage = 'private context';
  const ctx = await call('Target.createBrowserContext', {disposeOnDetach: false});
  const privateHidden = await call('Target.createTarget', {url: `chrome-extension://${loaded.id}/manifest.json`, background: true, browserContextId: ctx.browserContextId});
  const privateAttached = await call('Target.attachToTarget', {targetId: privateHidden.targetId, flatten: true});
  const privateHelper = new CdpSession(cdp, privateAttached.sessionId);
  const privateInvoke = async (expression: string, timeout = 3000) => {
    const r = await privateHelper.send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true}, timeout);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + r.result?.description);
    return r.result?.value;
  };
  for (let i = 0; i < 100; i++) {try {if (await privateInvoke('!!chrome.scripting')) break;}catch{}await new Promise(resolve=>setTimeout(resolve,20));}
  proof.privateHelperContext = await privateInvoke('({incognito:chrome.extension.inIncognitoContext,allowed:!!chrome.scripting})');
  const privatePage = await page(ctx.browserContextId, privateInvoke);await privatePage.navigate('/private-style');
  proof.stage = 'private CSS';
  try {
    await privateInvoke(`chrome.scripting.insertCSS({target:{tabId:${privatePage.tab.id}},css:'#fixture{display:none!important}',origin:'USER'})`);
    proof.actualPrivateUserCss = await privatePage.evaluate('getComputedStyle(document.getElementById("fixture")).display === "none"');
  } catch (error) {proof.actualPrivateUserCss = false;proof.privateCssError = String(error);}
  proof.stage = 'paused CSS';
  let paused = false, cssBeforeResume = false;
  const pausedFinished = new Promise<void>(resolve => normal.session.on('Debugger.paused', () => {void (async () => {
    paused = true;
    let promiseId: string | undefined;
    try {
      const issued = await helper.send('Runtime.evaluate', {expression: `chrome.scripting.insertCSS({target:{tabId:${normal.tab.id}},css:'html{--generated-filter-probe:ready!important}#fixture{display:none!important}',origin:'USER'})`, awaitPromise:false, returnByValue:false});
      if (issued.exceptionDetails) throw new Error(issued.exceptionDetails.text);
      promiseId = issued.result?.objectId;
      proof.pauseHasRoot = await normal.evaluate('!!document.documentElement');
      for (let i = 0; i < 50; i++) {
        if (await normal.evaluate('!!document.documentElement && getComputedStyle(document.documentElement).getPropertyValue("--generated-filter-probe").trim() === "ready"')) {cssBeforeResume = true;break;}
        await new Promise(resolve => setTimeout(resolve,10));
      }
    } catch (error) {proof.pausedCssError = String(error);}
    finally {
      await normal.session.send('Debugger.resume').catch(() => {});
      if (promiseId) {try {const completed = await helper.send('Runtime.awaitPromise', {promiseObjectId:promiseId,returnByValue:true},1000);proof.cssPromiseCompleted = !completed.exceptionDetails;}catch(error){proof.cssPromiseError=String(error);}}
      resolve();
    }
  })();}));
  await normal.session.send('Debugger.enable');
  await normal.session.send('Page.addScriptToEvaluateOnNewDocument', {source: '(()=>{const stop=()=>{debugger;};if(document.documentElement)stop();else{const observer=new MutationObserver(()=>{if(document.documentElement){observer.disconnect();stop();}});observer.observe(document,{childList:true});}})();', worldName: 'generated-filter-pause'});
  await normal.navigate('/early-style');await Promise.race([pausedFinished, new Promise<never>((_, reject) => {const timeout = setTimeout(() => reject(new Error('No generated document-start pause')), 3000);timeout.unref();})]);
  proof.realDebuggerPause = paused;proof.userCssAppliedWhilePaused = cssBeforeResume;
  proof.userCssBeforeFirstInline = await normal.evaluate('window.generatedEarliestUserCss === true && window.generatedInitiallyHidden === true');
  proof.failures = failures;proof.extensionIncognitoEnabled = proof.incognitoAccess;
  fs.writeFileSync(proofFile, JSON.stringify(proof, null, 2));
  assert.deepEqual(failures, []);
  assert.equal(proof.requestPausedDnrCsp, false, 'Late rules do not affect the already paused request; this approach must not be used for policy enforcement');
  for (const field of ['preinstalledDnrCsp', 'retainedCookie', 'userOriginOverridesInlineImportant', 'actualPrivateUserCss', 'realDebuggerPause', 'userCssAppliedWhilePaused', 'userCssBeforeFirstInline']) assert.equal(proof[field], true, field + ': ' + JSON.stringify(proof));
  console.log('PASS generated browser capabilities: preinstalled DNR policy/late-rule refusal, exact user-origin CSS, actual private context and pre-inline paused insertion; no Hydor integration or provider acceptance claimed.');
  console.log('Capabilities: ' + JSON.stringify(proof));
  console.log('Proof: ' + proofFile);
} catch (error) {
  proof.error = String(error); fs.writeFileSync(proofFile, JSON.stringify(proof, null, 2));
  console.log('Capabilities: ' + JSON.stringify(proof));
  console.log('Proof: ' + proofFile);
  throw new Error(JSON.stringify(proof));
} finally {
  if (launched) {
    const proc = launched.proc, stopped = proc.exitCode !== null || proc.signalCode !== null ? Promise.resolve() : once(proc, 'exit');
    await launched.cdp?.send('Browser.close', {}, undefined, 1000).catch(() => {});await Promise.race([stopped, new Promise(resolve => setTimeout(resolve, 5000))]);
    if (proc.exitCode === null && proc.signalCode === null) {proc.kill('SIGKILL');await stopped;}
  }
  site.closeAllConnections();await new Promise<void>(resolve => site.close(() => resolve()));
}
