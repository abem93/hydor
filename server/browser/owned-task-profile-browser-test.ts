// Real generated Chromium/profile/site; managed IPC ownership is mocked at this unit boundary.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import Fastify from 'fastify';
import type {ChildProcess} from 'node:child_process';
import {config} from '../config.ts';
import {openDb} from '../db.ts';
import {HttpError} from '../auth.ts';
import type {Deps} from '../features/types.ts';
import {pickRunnableChrome} from './chrome.ts';
import {extensionRoutes} from './extensions.ts';
import {browserRoutes} from './routes.ts';
import {setBrowserSettings,addProfile,profileDir} from './settings.ts';
import {setBrowserDeps,ensureBrowser,closeAll,openBrowsers} from './session.ts';

assert(process.env.DATA_DIR?.startsWith('/tmp/'),'Use generated private data');
process.env.HYDOR_ISOLATED='1';assert.equal(openBrowsers().length,0);
const chrome=pickRunnableChrome('');assert(chrome&&!chrome.shell,'A real full Chromium is required');
fs.mkdirSync(config.dataDir,{recursive:true});const root=fs.mkdtempSync(path.join(config.dataDir,'owned-task-browser-'));
const site=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html');if(req.url==='/seed-profile-cookie')res.setHeader('Set-Cookie','generated_task_profile=retained; HttpOnly; SameSite=Lax; Max-Age=3600; Path=/');const retained=(req.headers.cookie||'').split(';').some(value=>value.trim()==='generated_task_profile=retained');res.end('<!doctype html><title>Generated task profile</title><p>Generated normal page</p><p id=profile-cookie>'+ (retained?'Generated cookie retained':'Generated cookie absent')+'</p>');});
await new Promise<void>(resolve=>site.listen(0,'127.0.0.1',resolve));const address=site.address();assert(address&&typeof address==='object'&&address.port!==8790);const origin='http://127.0.0.1:'+address.port;
const db=openDb(path.join(root,'test.db')),app=Fastify();app.setErrorHandler((error:Error,_req,reply)=>void reply.code(error instanceof HttpError?error.status:500).send({error:error.message}));
const deps={app,db,sessions:{summary:()=>null,list:()=>({sessions:[],total:0})},scheduler:{list:()=>[]},models:null,broadcast:()=>{},toSubscribers:()=>{},publicBase:()=>origin} as unknown as Deps;
setBrowserDeps(deps);extensionRoutes(deps);browserRoutes(deps);setBrowserSettings(db,{enabled:true,chrome:chrome.path,headless:true,blockPrivate:true,allow:[new URL(origin).host]});
const profile=addProfile(db,'Generated task profile'),marker=path.join(profileDir(profile.id),'generated-existing-state');fs.writeFileSync(marker,'Retain generated profile state');
const flavor=process.env.HYDOR_DESKTOP_FLAVOR,owned=process.env.HYDOR_OWNED_BROWSER,nativeHost=process.env.HYDOR_NATIVE_HOST,connected=Object.getOwnPropertyDescriptor(process,'connected');
const headless=process.env.HYDOR_TEST_HEADLESS_EXTENSIONS==='1';
process.env.HYDOR_DESKTOP_FLAVOR='tauri';
if(headless){delete process.env.HYDOR_OWNED_BROWSER;process.env.HYDOR_NATIVE_HOST='tauri';}else{process.env.HYDOR_OWNED_BROWSER='streamed';delete process.env.HYDOR_NATIVE_HOST;}
Object.defineProperty(process,'connected',{configurable:true,value:true});
const call=async(method:'GET'|'POST'|'PATCH',url:string,payload?:object)=>{const response=await app.inject({method,url,...(payload?{payload}:{})});assert.equal(response.statusCode,200,response.body);return response.json();};
const settled=async(fn:()=>Promise<boolean>,label:string)=>{for(let i=0;i<200;i++){if(await fn())return;await new Promise(resolve=>setTimeout(resolve,25));}assert.fail(label);};
try{
 const folder=path.join(root,'extension');fs.mkdirSync(folder);
 const original="const marker=document.createElement('p');marker.id='generated-task-extension';marker.textContent='Approved generated task extension';document.body.append(marker);";
 fs.writeFileSync(path.join(folder,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated task profile extension',version:'1.0',host_permissions:[origin+'/*'],content_scripts:[{matches:[origin+'/*'],js:['content.js'],run_at:'document_end'}]}));fs.writeFileSync(path.join(folder,'content.js'),original);
 const installed=await call('POST','/api/browser/extensions/folder',{path:folder}),id=installed.extension.id;
 await call('PATCH','/api/browser/extensions/'+id,{agents:true});
 let browser=await ensureBrowser('generated-task-extension-session',root,profile.id);
 const refused=await app.inject({method:'POST',url:'/api/browser/sessions/'+browser.key+'/navigate',payload:{url:origin+'/before-human'}});assert.equal(refused.statusCode,409,'Agent control cannot grant the private-address permission');
 await browser.takeOver(true);
 assert.equal(browser.chromium.dir,profileDir(profile.id),'The existing named profile is retained');
 const argv=(browser.chromium.proc as ChildProcess).spawnargs;assert(argv.includes('--remote-debugging-pipe'));assert(argv.includes('--enable-unsafe-extension-debugging'));assert(!argv.some(value=>value.startsWith('--remote-debugging-port')||value.startsWith('--load-extension=')));
 assert(argv.some(value=>value.startsWith('--proxy-server=')));assert(!argv.includes('--no-sandbox'));
 let tab=await browser.tab();
 const page=async()=>{const result=await tab.s.send('Runtime.evaluate',{expression:'({ready:document.readyState,url:location.href,marker:document.querySelector("#generated-task-extension")?.textContent||null,cookie:document.querySelector("#profile-cookie")?.textContent||null})',returnByValue:true});return result.result.value;};
 const navigate=async(tag:string)=>{await call('POST','/api/browser/sessions/'+browser.key+'/navigate',{url:origin+'/'+tag});assert(browser.policy().blockPrivate&&browser.policy().local.includes(new URL(origin).host),'Only the exact generated private address was granted by the user route');await settled(async()=>{const value=await page();return value.ready==='complete'&&value.url===origin+'/'+tag;},'Generated task page loaded: '+tag);};
 await navigate('legacy');assert.equal((await page()).marker,null,'A saved task flag cannot run unreviewed code');
 let review=await call('POST','/api/browser/extensions/reviews/prepare',{id});await call('POST','/api/browser/extensions/reviews/approve',{token:review.token,agents:false});await navigate('personal-only');assert.equal((await page()).marker,null,'Personal Browser approval cannot run task code');
 review=await call('POST','/api/browser/extensions/reviews/prepare',{id});await call('POST','/api/browser/extensions/reviews/approve',{token:review.token,agents:true});
 assert.equal((await call('GET','/api/browser/extensions')).extensions.find((entry:any)=>entry.id===id).agentsActive,true);
 fs.writeFileSync(path.join(folder,'content.js'),"document.body.textContent='Unreviewed working-folder edit';");
 await navigate('approved');await settled(async()=> (await page()).marker==='Approved generated task extension','The actual approved task content script runs');fs.writeFileSync(path.join(folder,'content.js'),original);
 await navigate('seed-profile-cookie');await navigate('verify-before-reopen');assert.equal((await page()).cookie,'Generated cookie retained');
 const old=browser.chromium,pid=old.proc.pid;await browser.close('generated profile reopen');await old.close();
 browser=await ensureBrowser('generated-task-extension-session',root,profile.id);await browser.takeOver(true);tab=await browser.tab();assert.notEqual(browser.chromium.proc.pid,pid,'Reopening creates another owned Chromium process');
 await navigate('verify-after-reopen');assert.equal((await page()).cookie,'Generated cookie retained','The existing generated persistent cookie survives process restart');await settled(async()=> (await page()).marker==='Approved generated task extension','The approved extension runs after reopening the same profile');
 const fresh=await ensureBrowser('generated-fresh-task',root,'');await fresh.takeOver(true);const freshTab=await fresh.tab();await call('POST','/api/browser/sessions/'+fresh.key+'/navigate',{url:origin+'/fresh'});
 await settled(async()=>{const result=await freshTab.s.send('Runtime.evaluate',{expression:'document.readyState',returnByValue:true});return result.result.value==='complete';},'Generated fresh page loaded');
 const freshResult=await freshTab.s.send('Runtime.evaluate',{expression:'document.querySelector("#generated-task-extension")?.textContent||null',returnByValue:true});assert.equal(freshResult.result.value,null,'Fresh browsers never receive profile extensions');
 await assert.rejects(browser.newTab({private:true}),/Only your own browsing has private tabs/);
 await call('PATCH','/api/browser/extensions/'+id,{agents:false});await navigate('task-switch-off');assert.equal((await page()).marker,null);assert(!browser.chromium.closed,'A healthy profile stays open after extension revocation');
 await call('PATCH','/api/browser/extensions/'+id,{agents:true});await navigate('task-switch-on');await settled(async()=> (await page()).marker==='Approved generated task extension','Re-enable uses the unchanged approved copy');
 review=await call('POST','/api/browser/extensions/reviews/prepare',{id});await call('POST','/api/browser/extensions/reviews/approve',{token:review.token,agents:false});await navigate('review-withdrawn');assert.equal((await page()).marker,null);
 assert.equal((await call('GET','/api/browser/extensions')).extensions.find((entry:any)=>entry.id===id).agentsActive,false);
 // One failing controller must not prevent revocation in a different live profile.
 review=await call('POST','/api/browser/extensions/reviews/prepare',{id});await call('POST','/api/browser/extensions/reviews/approve',{token:review.token,agents:true});
 const peerProfile=addProfile(db,'Generated peer task profile'),peerKey='generated-peer-task',peer=await ensureBrowser(peerKey,root,peerProfile.id);await peer.takeOver(true);const peerTab=await peer.tab();
 const peerNavigate=async(tag:string)=>{await call('POST','/api/browser/sessions/'+peerKey+'/navigate',{url:origin+'/'+tag});await settled(async()=>{const result=await peerTab.s.send('Runtime.evaluate',{expression:'document.readyState+" "+location.href',returnByValue:true});return result.result.value==='complete '+origin+'/'+tag;},'Generated peer page: '+tag);};
 const peerMarker=async()=>{const result=await peerTab.s.send('Runtime.evaluate',{expression:'document.querySelector("#generated-task-extension")?.textContent||null',returnByValue:true});return result.result.value;};
 await peerNavigate('peer-approved');await settled(async()=>await peerMarker()==='Approved generated task extension','Peer profile extension runs');
 const engine=browser.chromium,sync=engine.syncOwnedExtensions,revoke=engine.revokeOwnedExtension;
 engine.syncOwnedExtensions=async()=>{await sync.call(engine);throw new Error('Generated first-controller synchronization failure');};
 try{
  const response=await app.inject({method:'PATCH',url:'/api/browser/extensions/'+id,payload:{agents:false}});assert.equal(response.statusCode,500,'The first controller error is reported');
  await peerNavigate('peer-switch-revoked');assert.equal(await peerMarker(),null,'A failing first controller must not skip task-switch revocation in the peer profile');
 }finally{engine.syncOwnedExtensions=sync;}
 await call('PATCH','/api/browser/extensions/'+id,{agents:true});await peerNavigate('peer-enabled');await settled(async()=>await peerMarker()==='Approved generated task extension','Peer extension re-enabled');
 engine.revokeOwnedExtension=async(value:string)=>{await revoke.call(engine,value);throw new Error('Generated first-controller revocation failure');};
 try{
  const response=await app.inject({method:'PATCH',url:'/api/browser/extensions/'+id,payload:{enabled:false}});assert.equal(response.statusCode,500,'The first revocation error is reported');
  await peerNavigate('peer-globally-revoked');assert.equal(await peerMarker(),null,'A failing first controller must not skip global revocation in the peer profile');
 }finally{engine.revokeOwnedExtension=revoke;}
 assert.equal(fs.readFileSync(marker,'utf8'),'Retain generated profile state');
 console.log('PASS real '+(headless?'headless':'desktop')+' task profile: private pipe and existing profile, no legacy/personal-only grant, approved immutable content script, fresh/private exclusion, live switch/review unloading, reopened approved extension and retained profile/cookie data.');
}finally{
 await closeAll();await app.close();db.close();site.closeAllConnections();await new Promise<void>(resolve=>site.close(()=>resolve()));
 if(connected)Object.defineProperty(process,'connected',connected);else delete (process as any).connected;
 if(flavor===undefined)delete process.env.HYDOR_DESKTOP_FLAVOR;else process.env.HYDOR_DESKTOP_FLAVOR=flavor;
 if(owned===undefined)delete process.env.HYDOR_OWNED_BROWSER;else process.env.HYDOR_OWNED_BROWSER=owned;
 if(nativeHost===undefined)delete process.env.HYDOR_NATIVE_HOST;else process.env.HYDOR_NATIVE_HOST=nativeHost;
 fs.rmSync(root,{recursive:true,force:true});
}
