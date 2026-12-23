// Generated browser/profile/extension only. Never reads real browser data or Keychain.
// Run with DATA_DIR=/tmp/hydor-test-extensions and HOME=/tmp/hydor-test-extensions-home.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {once} from 'node:events';
import http from 'node:http';
import {watchDocumentTitle} from './title-watch.ts';
import {CdpSession} from './cdp.ts';
import {config} from '../config.ts';
import {openDb} from '../db.ts';
import {OwnedExtensionReviews,type ReviewSource} from './owned-extension-reviews.ts';
import {OwnedExtensionRuntime} from './owned-extension-runtime.ts';
import {pickRunnableChrome} from './chrome.ts';
import {launchOwnedBrowser} from './owned-engine.ts';
import {OwnedExtensionActions,type ExtensionActionTab} from './owned-extension-actions.ts';
import {OwnedExtensionSnapshots} from './owned-extension-snapshots.ts';
process.env.HYDOR_ISOLATED='1';
const chrome=pickRunnableChrome('');
assert(chrome&&!chrome.shell,'A full Chromium is required for the owned extension acceptance test');
assert(process.env.HYDOR_ISOLATED==='1'&&process.env.DATA_DIR?.startsWith('/tmp/'));
fs.mkdirSync(config.dataDir,{recursive:true});
const work=fs.mkdtempSync(path.join(config.dataDir,'generated-extension-'));
const quote=(s:string)=>"'"+s.replaceAll("'","'\\''")+"'";
const wrapper=path.join(work,'chrome.sh');fs.writeFileSync(wrapper,`#!/bin/sh\nexec ${quote(chrome.path)} --use-mock-keychain --password-store=basic "$@"\n`,{mode:0o700});
const site=http.createServer((_req,res)=>{res.setHeader('Content-Type','text/html');res.end('<!doctype html><title>Generated extension boundary</title><p>Generated page</p>');});
await new Promise<void>(resolve=>site.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+(site.address() as {port:number}).port;
const reviewDb=openDb(path.join(work,'review.db'));
let privateContext:string|undefined;
let launched:Awaited<ReturnType<typeof launchOwnedBrowser>>|undefined;
try{
 launched=await launchOwnedBrowser({...chrome,path:wrapper},{profile:'generated-extension',headless:true,extensionDebugging:true});
 for(const flag of ['--use-mock-keychain','--password-store=basic','--mute-audio'])assert(launched.proc.spawnargs.includes(flag),'The launcher itself must isolate generated credentials before the wrapper runs');
 assert('cdp' in launched&&launched.cdp,'Owned browser must expose private pipe CDP');
 assert.equal(launched.wsUrl,'','Owned browser must not open a debugging TCP port');
 const cdp=launched.cdp;
 const call=async(method:string,params:object={})=>{try{return await cdp.send(method,params);}catch(error){throw new Error('Generated '+method+': '+(error as Error).message);}};
 const extension=path.join(work,'extension');fs.mkdirSync(extension);
 fs.writeFileSync(path.join(extension,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated Tauri extension',version:'1.0',permissions:['storage'],background:{service_worker:'worker.js'},host_permissions:[origin+'/*'],content_scripts:[{matches:[origin+'/*'],js:['content.js'],run_at:'document_end'}],action:{default_title:'Generated action'}}));
 fs.writeFileSync(path.join(extension,'content.js'),"document.documentElement.dataset.hydorGeneratedExtension='normal-only';chrome.runtime.onMessage.addListener((message,_sender,reply)=>{if(message.qa==='owner')reply(document.documentElement.dataset.qaOwner);});");
 fs.writeFileSync(path.join(extension,'worker.js'),"chrome.action.onClicked.addListener(async(tab)=>{const owner=await chrome.tabs.sendMessage(tab.id,{qa:'owner'});await chrome.storage.local.set({clicked:'generated',clickedOwner:owner,clickedTab:tab.id});});chrome.storage.local.set({ready:'generated'});");
 const snapshots=new OwnedExtensionSnapshots(path.join(work,'snapshots'));
 let source:ReviewSource={id:'a'.repeat(32),dir:extension,source:'folder',name:'Generated Tauri extension',version:'1.0',enabled:true,agents:true};
 const reviews=new OwnedExtensionReviews(reviewDb,snapshots,()=>[source]);
 const runtime=new OwnedExtensionRuntime(cdp,reviews,async()=>{await cdp.send('Browser.close').catch(()=>{});});
 await runtime.sync();assert.equal((await call('Extensions.getExtensions')).extensions.length,0,'Legacy flags alone never load an extension');
 const proposal=await reviews.prepare(source.id);await runtime.sync();assert.equal((await call('Extensions.getExtensions')).extensions.length,0,'A prepared review alone never loads code');
 fs.writeFileSync(path.join(extension,'content.js'),'/* Generated working edit awaiting review */');
 await reviews.approve(proposal.token,false);assert.equal((await reviews.eligible('agents')).length,0);
 await runtime.sync();const reviewed=(await reviews.eligible('browsing'))[0];
 const loaded={id:runtime.runtimeId(source.id)!};assert.equal(loaded.id,proposal.runtimeId);assert.match(loaded.id,/^[a-p]{32}$/);
 const all=await call('Extensions.getExtensions');assert(all.extensions.some((e:any)=>e.id===loaded.id&&e.enabled&&e.path===fs.realpathSync(reviewed.dir)),JSON.stringify(all));
 const target=await call('Target.createTarget',{url:'about:blank',forTab:true});
 // Discover the page through its actual tab session, never by matching its URL to another tab.
 const pageOf=async(tabId:string)=>{
  const tab=await call('Target.attachToTarget',{targetId:tabId,flatten:true});let page:{id:string;session:string}|undefined;
  const off=cdp.on('Target.attachedToTarget',(params,parent)=>{if(parent===tab.sessionId&&params.targetInfo.type==='page')page={id:params.targetInfo.targetId,session:params.sessionId};});
  try{
   await cdp.send('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:false,flatten:true,filter:[{type:'page',exclude:false},{exclude:true}]},tab.sessionId);
   const end=Date.now()+5000;while(!page&&Date.now()<end)await new Promise(r=>setTimeout(r,20));
   assert(page,'The outer tab exposes its actual page target');return {tab:tab.sessionId,...page};
  }finally{off();}
 };
 const normal=await pageOf(target.targetId);
 const actionTab:ExtensionActionTab={targetId:normal.id,closed:false,incognito:false,asleep:false};
 const actions=new OwnedExtensionActions(cdp,tab=>tab===actionTab,id=>runtime.approved(id));
 await cdp.send('Page.navigate',{url:origin+'/normal'},normal.session);
 const marker=async(session:string)=>{
  try{
   const result=await cdp.send('Runtime.evaluate',{expression:'({ready:document.readyState,marker:document.documentElement?.dataset.hydorGeneratedExtension||null,url:location.href})',returnByValue:true},session);
   if(result.exceptionDetails)throw new Error('Generated page marker failed: '+JSON.stringify(result.exceptionDetails));
   return result.result?.value;
  }catch(error){if(/Execution context was destroyed|Cannot find context with specified id|Cannot find default execution context|Inspected target navigated/.test((error as Error).message))return undefined;throw error;}
 };
 let normalValue:any;const normalDeadline=Date.now()+5000;
 while(Date.now()<normalDeadline){normalValue=await marker(normal.session);if(normalValue?.marker==='normal-only')break;await new Promise(r=>setTimeout(r,25));}
 assert.equal(normalValue?.marker,'normal-only','The generated extension actually executes in its approved normal page');
 const context=await call('Target.createBrowserContext');privateContext=context.browserContextId;
 const privateTab=await call('Target.createTarget',{url:'about:blank',forTab:true,browserContextId:privateContext});const priv=await pageOf(privateTab.targetId);
 assert.notEqual(priv.id,normal.id);assert.notEqual(priv.tab,normal.tab);
 await cdp.send('Page.navigate',{url:origin+'/private'},priv.session);let privateValue:any;const privateDeadline=Date.now()+5000;
 while(Date.now()<privateDeadline){privateValue=await marker(priv.session);if(privateValue?.ready==='complete'&&privateValue.url===origin+'/private')break;await new Promise(r=>setTimeout(r,25));}
 assert.equal(privateValue?.url,origin+'/private');assert.equal(privateValue?.ready,'complete');assert.equal(privateValue?.marker,null,'The extension is not enabled in the private browser context');
 await assert.rejects(actions.trigger(loaded.id,{targetId:priv.id,closed:false,incognito:true,asleep:false}),/normal tab/,'The host must refuse private actions before sending an engine command');
 assert((await call('Browser.getVersion')).product,'The browser remains alive after the host refuses a private action');
 await call('Target.disposeBrowserContext',{browserContextId:privateContext});privateContext=undefined;

 const peerTab=await call('Target.createTarget',{url:'about:blank',forTab:true}),peer=await pageOf(peerTab.targetId);
 await cdp.send('Page.navigate',{url:origin+'/normal'},peer.session);const peerDeadline=Date.now()+5000;let peerValue:any;
 while(Date.now()<peerDeadline){peerValue=await marker(peer.session);if(peerValue?.marker==='normal-only')break;await new Promise(r=>setTimeout(r,25));}
 assert.equal(peerValue?.marker,'normal-only');assert.notEqual(peer.id,normal.id);
 await cdp.send('Runtime.evaluate',{expression:'document.documentElement.dataset.qaOwner="selected"'},normal.session);
 await cdp.send('Runtime.evaluate',{expression:'document.documentElement.dataset.qaOwner="peer"'},peer.session);
 await call('Target.activateTarget',{targetId:normal.id});
 await assert.rejects(call('Extensions.getStorageItems',{id:loaded.id,storageArea:'local',keys:['clicked']}),/No associated browser context/,'Root browser commands must not masquerade as an extension storage context');
 const workerDeadline=Date.now()+5000;let worker:any;
 while(Date.now()<workerDeadline&&!worker){const targets=await call('Target.getTargets',{filter:[{type:'service_worker',exclude:false},{exclude:true}]});worker=targets.targetInfos.find((target:any)=>target.url===`chrome-extension://${loaded.id}/worker.js`);if(!worker)await new Promise(r=>setTimeout(r,25));}
 assert(worker,'The generated extension has its own worker context');
 const attached=await call('Target.attachToTarget',{targetId:worker.targetId,flatten:true});
 const readyDeadline=Date.now()+5000;let ready=false;
 while(Date.now()<readyDeadline){const stored=await cdp.send('Extensions.getStorageItems',{id:loaded.id,storageArea:'local',keys:['ready']},attached.sessionId);if(stored.data.ready==='generated'){ready=true;break;}await new Promise(r=>setTimeout(r,25));}
 assert(ready,'Generated action listener is registered before the user action');
 await actions.trigger(loaded.id,actionTab);
 const end=Date.now()+5000;let clicked=false;
 while(Date.now()<end){const stored=await cdp.send('Extensions.getStorageItems',{id:loaded.id,storageArea:'local',keys:['clicked','clickedOwner','clickedTab']},attached.sessionId);if(stored.data.clicked==='generated'){assert.equal(stored.data.clickedOwner,'selected','An identical-URL peer must not receive the selected tab action');assert(Number.isInteger(stored.data.clickedTab));clicked=true;break;}await new Promise(r=>setTimeout(r,25));}
 assert(clicked,'Chrome dispatches the real extension action and retains generated storage');
 const primarySessions=new Map<string,string>(),detachedSessions:string[]=[];
 cdp.on('Target.attachedToTarget',(params,parent)=>{if(!parent){if(params.targetInfo.type==='page')primarySessions.set(params.targetInfo.targetId,params.sessionId);void cdp.send('Runtime.runIfWaitingForDebugger',{},params.sessionId).catch(()=>{});}});
 cdp.on('Target.detachedFromTarget',params=>detachedSessions.push(params.sessionId));
 await call('Target.setDiscoverTargets',{discover:true});await call('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:true,flatten:true});
 const ordinary=await call('Target.createTarget',{url:origin+'/normal'});const primaryDeadline=Date.now()+5000;
 while(!primarySessions.has(ordinary.targetId)&&Date.now()<primaryDeadline)await new Promise(r=>setTimeout(r,20));
 const ordinarySession={sessionId:primarySessions.get(ordinary.targetId)!};assert(ordinarySession.sessionId,'An application-style primary page session is attached');
 const ordinaryDeadline=Date.now()+5000;let ordinaryValue:any;
 while(Date.now()<ordinaryDeadline){ordinaryValue=await marker(ordinarySession.sessionId);if(ordinaryValue?.marker==='normal-only')break;await new Promise(r=>setTimeout(r,25));}
 assert.equal(ordinaryValue?.marker,'normal-only');await cdp.send('Runtime.evaluate',{expression:'document.documentElement.dataset.qaOwner="ordinary"'},ordinarySession.sessionId);
 const ordinaryTab:ExtensionActionTab={targetId:ordinary.targetId,closed:false,incognito:false,asleep:false};
 let titleContext:number|undefined;const offTitleContext=cdp.on('Runtime.executionContextCreated',(params,parent)=>{if(parent===ordinarySession.sessionId&&params.context.name?.startsWith('hydor-title-'))titleContext=params.context.id;});
 let liveTitle='';const stopTitle=await watchDocumentTitle(new CdpSession(cdp,ordinarySession.sessionId),async()=>{const value=await cdp.send('Runtime.evaluate',{expression:'document.title',returnByValue:true},ordinarySession.sessionId);liveTitle=value.result.value;});
 let primaryFrames=0;const offFrames=cdp.on('Page.screencastFrame',(params,session)=>{if(session===ordinarySession.sessionId){primaryFrames++;void cdp.send('Page.screencastFrameAck',{sessionId:params.sessionId},session).catch(()=>{});}});
 await cdp.send('Page.enable',{},ordinarySession.sessionId);await cdp.send('Page.startScreencast',{format:'jpeg',maxWidth:400,maxHeight:300,everyNthFrame:1},ordinarySession.sessionId);
 const frameDeadline=Date.now()+5000;while(!primaryFrames&&Date.now()<frameDeadline)await new Promise(r=>setTimeout(r,20));assert(primaryFrames,'The primary page produces frames before the action');
 await new OwnedExtensionActions(cdp,tab=>tab===ordinaryTab,id=>runtime.approved(id)).trigger(loaded.id,ordinaryTab);
 assert(!detachedSessions.includes(ordinarySession.sessionId),'Action discovery must preserve the primary page attachment');
 assert((await marker(ordinarySession.sessionId))?.url===origin+'/normal','The primary page remains usable after the action');
 const ordinaryActionDeadline=Date.now()+5000;let ordinaryClicked=false;
 while(Date.now()<ordinaryActionDeadline){const stored=await cdp.send('Extensions.getStorageItems',{id:loaded.id,storageArea:'local',keys:['clickedOwner']},attached.sessionId);if(stored.data.clickedOwner==='ordinary'){ordinaryClicked=true;break;}await new Promise(r=>setTimeout(r,25));}
 const beforePaint=primaryFrames;await cdp.send('Runtime.evaluate',{expression:"document.body.style.background='red';document.title='Generated primary survives'"},ordinarySession.sessionId);
 const paintDeadline=Date.now()+5000;while(primaryFrames<=beforePaint&&Date.now()<paintDeadline)await new Promise(r=>setTimeout(r,20));assert(primaryFrames>beforePaint,'The original page stream continues after target discovery and action');
 const titleDeadline=Date.now()+5000;while(liveTitle!=='Generated primary survives'&&Date.now()<titleDeadline)await new Promise(r=>setTimeout(r,20));assert.equal(liveTitle,'Generated primary survives','The host observes the actual title even when browser metadata lags');
 const oldTitleContext=titleContext;await cdp.send('Page.navigate',{url:origin+'/normal?title-cleanup'},ordinarySession.sessionId);const navigationDeadline=Date.now()+5000;while(Date.now()<navigationDeadline){if(titleContext!==oldTitleContext&&(await marker(ordinarySession.sessionId))?.ready==='complete')break;await new Promise(r=>setTimeout(r,20));}assert.notEqual(titleContext,oldTitleContext,'Navigation creates a fresh private title world');
 await cdp.send('Runtime.evaluate',{expression:"document.title='Generated after navigation'"},ordinarySession.sessionId);const newTitleDeadline=Date.now()+5000;while(String(liveTitle)!=='Generated after navigation'&&Date.now()<newTitleDeadline)await new Promise(r=>setTimeout(r,20));assert.equal(liveTitle,'Generated after navigation');stopTitle();offTitleContext();
 assert(titleContext,'The actual title observer has an isolated context');await new Promise(r=>setTimeout(r,150));const releasedTitle=await cdp.send('Runtime.evaluate',{expression:'typeof globalThis.__hydorTitleObserver',contextId:titleContext,returnByValue:true},ordinarySession.sessionId);assert.equal(releasedTitle.result.value,'undefined','Stopping the observer releases its page-side hooks before sleep or reattachment');
 await cdp.send('Page.stopScreencast',{},ordinarySession.sessionId);offFrames();
 assert(ordinaryClicked,'The same guard resolves an ordinary app-created page to its real outer tab');await call('Target.closeTarget',{targetId:ordinary.targetId});
 await call('Target.detachFromTarget',{sessionId:attached.sessionId});
 await call('Target.closeTarget',{targetId:peerTab.targetId});
 await call('Target.closeTarget',{targetId:target.targetId});
 source={...source,version:'2.0'};const updatedManifest=JSON.parse(fs.readFileSync(path.join(extension,'manifest.json'),'utf8'));updatedManifest.version='2.0';fs.writeFileSync(path.join(extension,'manifest.json'),JSON.stringify(updatedManifest));
 const update=await reviews.prepare(source.id);assert.equal(update.runtimeId,loaded.id,'An approved update keeps the generated local identity');await reviews.approve(update.token,false);await runtime.sync();
 const updated=await call('Extensions.getExtensions');assert(updated.extensions.some((entry:any)=>entry.id===loaded.id&&entry.version==='2.0'));assert(runtime.approved(loaded.id));
 source={...source,enabled:false};assert(!runtime.approved(loaded.id),'Disabling revokes actions immediately');await runtime.sync();assert(!(await call('Extensions.getExtensions')).extensions.some((e:any)=>e.id===loaded.id));
 await reviews.revoke(source.id);assert.equal((await reviews.eligible('browsing')).length,0);
 console.log('PASS real owned Chromium private pipe, extension load/list/action/storage/uninstall, verified snapshot identity/source-edit isolation, host-side private-action refusal, authoritative tab/page association and normal/private content-script separation; generated localhost/profile only.');

}finally{
 if(privateContext&&launched?.cdp)await launched.cdp.send('Target.disposeBrowserContext',{browserContextId:privateContext}).catch(()=>{});
 if(launched?.proc.exitCode===null&&launched.proc.signalCode===null){const stopped=once(launched.proc,'exit');launched.proc.kill('SIGKILL');await stopped;}
 site.closeAllConnections();await new Promise<void>(resolve=>site.close(()=>resolve()));
 reviewDb.close();fs.rmSync(work,{recursive:true,force:true});
}
