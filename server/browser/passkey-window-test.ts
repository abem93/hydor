import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {spawnSync} from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
// Chromium's singleton socket must fit even when the test runner's TMPDIR is deeply nested.
const tempRoot = process.platform === 'win32' ? os.tmpdir() : fs.realpathSync('/tmp');
const scratch = fs.realpathSync(fs.mkdtempSync(path.join(tempRoot, 'hydor-pk-')));
for (const [key,name] of [['HOME','home'],['DATA_DIR','data'],['CLAUDE_CONFIG_DIR','claude'],['CODEX_HOME','codex'],['TMPDIR','tmp']]) {
 const dir=path.join(scratch,name);fs.mkdirSync(dir,{mode:0o700});process.env[key]=dir;
}
process.env.HYDOR_ISOLATED='1';process.env.HYDOR_EMBED='off';process.env.HYDOR_SUGGEST='off';process.env.CUDA_VISIBLE_DEVICES='';process.env.HYDOR_DESKTOP_FLAVOR='tauri';
const headed=process.env.HYDOR_PASSKEY_HEADED==='1';
if(headed)assert(process.platform==='linux'&&process.env.DISPLAY,'Headed acceptance requires an isolated Linux virtual display');
const {Chromium}=await import('./session.ts');
const {findChromes}=await import('./chrome.ts');
const {BROWSING_KEY,BROWSING_PROFILE}=await import('../../shared/browser.ts');
const {personalPasskeys}=await import('./password-actions.ts');
const chrome=findChromes().find(c=>c.source!=='desktop'&&!c.shell);if(!chrome){assert(!headed,'Headed acceptance requires real Chromium');console.log('skip real passkey window: no full Chromium found');process.exit(0);}
const server=http.createServer((_req,res)=>{res.setHeader('content-type','text/html');res.end('<title>Generated passkey compatibility</title><p>Generated local relying party</p>');});
await new Promise<void>(r=>server.listen(0,'127.0.0.1',r));
const address=server.address();assert(address && typeof address==='object');assert.notEqual(address.port,8790);
let browser:Awaited<ReturnType<typeof Chromium.start>>|undefined;
try {
 browser=await Chromium.start(BROWSING_PROFILE,chrome,!headed);
 assert.equal(browser.headless,!headed);
 const capability=personalPasskeys({key:BROWSING_KEY,driver:'user',closed:false,chromium:browser});
 assert.equal(capability.securityKeys,headed);assert.equal(capability.browserWindow,headed);
 assert(browser.proc.pid && !browser.native);
 const args=process.platform==='linux'
  ?fs.readFileSync('/proc/'+browser.proc.pid+'/cmdline','utf8').split('\0')
  :(()=>{const result=spawnSync('/bin/ps',['-p',String(browser!.proc.pid),'-ww','-o','command='],{encoding:'utf8'});assert.equal(result.status,0);return result.stdout.trim().split(/\s+/);})();
 assert.equal(args.some(a=>a==='--headless'||a.startsWith('--headless=')),!headed);
 assert(args.includes('--remote-debugging-pipe') && !args.some(a=>a.startsWith('--remote-debugging-port')));
 assert(args.includes('--disable-gpu') && args.includes('--use-mock-keychain'));
 const cdp=browser.cdp;
 const {targetId}=await cdp.send('Target.createTarget',{url:'about:blank'});
 const {sessionId}=await cdp.send('Target.attachToTarget',{targetId,flatten:true});
 const send=(method:string,params:Record<string,unknown>={})=>cdp.send(method,params,sessionId);
 const evaluate=async(expression:string)=>{const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description??result.exceptionDetails.text);return result.result.value;};
 await send('Page.enable');await send('Runtime.enable');
 await send('Page.navigate',{url:'http://localhost:'+address.port+'/'});
 await cdp.send('Target.activateTarget',{targetId});await send('Page.bringToFront');
 let page;
 for(let i=0;i<100;i++){page=await evaluate('({title:document.title,secure:isSecureContext,visibility:document.visibilityState,origin:location.origin})');if(page.title==='Generated passkey compatibility'&&page.secure&&page.visibility==='visible')break;await new Promise(r=>setTimeout(r,50));}
 assert.equal(page.title,'Generated passkey compatibility');assert(page.secure);assert.equal(page.visibility,'visible');
 const windowInfo=headed?await cdp.send('Browser.getWindowForTarget',{targetId}):undefined;if(headed)assert(windowInfo.bounds.width>0&&windowInfo.bounds.height>0);
 await send('WebAuthn.enable',{enableUI:false});
 const {authenticatorId}=await send('WebAuthn.addVirtualAuthenticator',{options:{protocol:'ctap2',transport:'usb',hasResidentKey:true,hasUserVerification:true,isUserVerified:true,automaticPresenceSimulation:true}});
 try {
  const registered=await evaluate(`(async()=>{const credential=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{id:'localhost',name:'Generated Hydor QA'},user:{id:new Uint8Array([1,2,3,4]),name:'generated-user',displayName:'Generated user'},pubKeyCredParams:[{type:'public-key',alg:-7}],authenticatorSelection:{authenticatorAttachment:'cross-platform',residentKey:'required',userVerification:'required'},timeout:10000,attestation:'none'}});window.generatedPasskeyId=new Uint8Array(credential.rawId);return {type:credential.type,idLength:credential.rawId.byteLength};})()`);
  assert.equal(registered.type,'public-key');assert(registered.idLength>0);
  const authenticated=await evaluate(`(async()=>{const credential=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rpId:'localhost',allowCredentials:[{type:'public-key',id:window.generatedPasskeyId,transports:['usb']}],userVerification:'required',timeout:10000}});const id=new Uint8Array(credential.rawId);return {type:credential.type,matched:id.length===window.generatedPasskeyId.length&&id.every((byte,index)=>byte===window.generatedPasskeyId[index])};})()`);
  assert.equal(authenticated.type,'public-key');assert.equal(authenticated.matched,true);
  const version=await cdp.send('Browser.getVersion');
  const proof=path.join(scratch,'proof.json');
  fs.writeFileSync(proof,JSON.stringify({ok:true,ownedPrivatePipe:true,debuggingTcp:false,headlessFlag:!headed,capability,actualDocumentVisible:true,secureGeneratedLocalhost:true,virtualUsbRegistration:true,virtualUsbAssertion:true,credentialMatched:true,physicalAuthenticatorTested:false,realAccountsUsed:false,realKeychainAccessed:false,gpuDisabled:true,browserVersion:version.product,windowBounds:windowInfo?.bounds??null},null,2)+'\n');
  console.log('PASS actual owned Chromium passkey flow: actual launched mode, generated localhost, virtual USB registration/assertion, private pipe and mock credential store; no physical hardware.');console.log('Proof:',proof);
 } finally {await send('WebAuthn.removeVirtualAuthenticator',{authenticatorId}).catch(()=>{});}
} finally {await browser?.close();if(browser)assert.equal(personalPasskeys({key:BROWSING_KEY,driver:'user',closed:false,chromium:browser}).securityKeys,false,'A stopped process cannot retain availability');server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));}
