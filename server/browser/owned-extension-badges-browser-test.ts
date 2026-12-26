// Real Chromium/controller/hidden-manager fixture; tab ownership is mocked at this unit boundary.
// Run with DATA_DIR=/tmp/hydor-badge-browser and HOME=/tmp/hydor-badge-browser-home.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {once} from 'node:events';
import {config} from '../config.ts';
import {openDb} from '../db.ts';
import {CdpSession} from './cdp.ts';
import {pickRunnableChrome} from './chrome.ts';
import {launchOwnedBrowser} from './owned-engine.ts';
import {OwnedExtensionReviews,type ReviewSource} from './owned-extension-reviews.ts';
import {OwnedExtensionRuntime} from './owned-extension-runtime.ts';
import {OwnedExtensionSnapshots} from './owned-extension-snapshots.ts';
import {OwnedExtensionActions} from './owned-extension-actions.ts';
import {OwnedExtensionBadges,type ExtensionBadgeTab} from './owned-extension-badges.ts';
import {OwnedResourceTargets} from './owned-resource-targets.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));process.env.HYDOR_ISOLATED='1';fs.mkdirSync(config.dataDir,{recursive:true,mode:0o700});
const work=fs.mkdtempSync(path.join(config.dataDir,'badge-browser-')),db=openDb(path.join(work,'review.db'));
const site=http.createServer((_req,res)=>{res.setHeader('content-type','text/html');res.end('<!doctype html><title>Generated identical page</title><p>Generated page</p>');});
await new Promise<void>(resolve=>site.listen(0,'127.0.0.1',resolve));const address=site.address();assert(address&&typeof address==='object'&&address.port!==8790);const origin='http://127.0.0.1:'+address.port;
const chrome=pickRunnableChrome('');assert(chrome&&!chrome.shell);let launched:Awaited<ReturnType<typeof launchOwnedBrowser>>|undefined,resources:OwnedResourceTargets|undefined;
try{
 const extension=path.join(work,'extension');fs.mkdirSync(extension,{mode:0o700});fs.writeFileSync(path.join(extension,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated badge action',version:'1.0',background:{service_worker:'worker.js'},host_permissions:[origin+'/*'],content_scripts:[{matches:[origin+'/*'],js:['content.js']}],action:{default_title:'Generated global title'}}));
 fs.writeFileSync(path.join(extension,'content.js'),"chrome.runtime.onMessage.addListener((message,_sender,reply)=>{if(message.qa==='owner')reply(document.documentElement.dataset.qaOwner);});");
 fs.writeFileSync(path.join(extension,'worker.js'),"chrome.action.setBadgeText({text:'G'});chrome.action.setBadgeBackgroundColor({color:'#1850a0'});chrome.action.onClicked.addListener(async(tab)=>{const owner=await chrome.tabs.sendMessage(tab.id,{qa:'owner'});await chrome.action.setBadgeText({tabId:tab.id,text:owner==='first'?'A':'B'});});");
 const staticFolder=path.join(work,'static');fs.mkdirSync(staticFolder,{mode:0o700});fs.writeFileSync(path.join(staticFolder,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated workerless action',version:'1.0',action:{default_title:'Generated static title'}}));
 const sources:ReviewSource[]=[{id:'a'.repeat(32),dir:extension,source:'folder',name:'Generated badge action',version:'1.0',enabled:true,agents:false},{id:'b'.repeat(32),dir:staticFolder,source:'folder',name:'Generated workerless action',version:'1.0',enabled:true,agents:false}];
 launched=await launchOwnedBrowser(chrome,{profile:'badge-browser',headless:true,extensionDebugging:true});assert(launched.cdp&&launched.wsUrl==='');for(const flag of ['--use-mock-keychain','--password-store=basic'])assert(launched.proc.spawnargs.includes(flag));assert(!launched.proc.spawnargs.includes('--no-sandbox'));
 const cdp=launched.cdp,call=(method:string,params:object={},session?:string)=>cdp.send(method,params,session,3000);
 const reviews=new OwnedExtensionReviews(db,new OwnedExtensionSnapshots(path.join(work,'snapshots')),()=>sources);for(const source of sources){const proposal=await reviews.prepare(source.id);await reviews.approve(proposal.token,false);}const runtime=new OwnedExtensionRuntime(cdp,reviews,async()=>{await call('Browser.close').catch(()=>{});});await runtime.sync();const id=runtime.runtimeId(sources[0].id)!,staticId=runtime.runtimeId(sources[1].id)!;assert(id&&staticId);
 const pageOf=async(outer:string)=>{const attached=await call('Target.attachToTarget',{targetId:outer,flatten:true});let page:{target:string;session:string}|undefined;const off=cdp.on('Target.attachedToTarget',(p,parent)=>{if(parent===attached.sessionId&&p.targetInfo.type==='page')page={target:p.targetInfo.targetId,session:p.sessionId};});try{await call('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:false,flatten:true,filter:[{type:'page',exclude:false},{exclude:true}]},attached.sessionId);assert(page);return page;}finally{off();}};
 const pages:ExtensionBadgeTab[]=[];
 for(const owner of ['first','peer']){
  const outer=await call('Target.createTarget',{url:origin+'/same',forTab:true}),page=await pageOf(outer.targetId),s=new CdpSession(cdp,page.session);let loaded=false;
  for(let n=0;n<100;n++){const r=await s.send('Runtime.evaluate',{expression:'document.readyState',returnByValue:true});if(r.result?.value==='complete'){loaded=true;break;}await new Promise(resolve=>setTimeout(resolve,20));}assert(loaded);await s.send('Runtime.evaluate',{expression:'document.documentElement.dataset.qaOwner='+JSON.stringify(owner)});const tree=await s.send('Page.getFrameTree');pages.push({targetId:page.target,s,loaderId:tree.frameTree.frame.loaderId,url:origin+'/same',navigating:false,closed:false,incognito:false,asleep:false});
 }
 const streamed=new Set<string>();const offFrames=cdp.on('Page.screencastFrame',(p,session)=>{if(session){streamed.add(session);void call('Page.screencastFrameAck',{sessionId:p.sessionId},session).catch(()=>{});}});
 for(const page of pages){await page.s.send('Page.enable');await page.s.send('Page.startScreencast',{format:'jpeg',maxWidth:320,maxHeight:240,everyNthFrame:1});}
 const fatals:string[]=[];resources=new OwnedResourceTargets(cdp,error=>{fatals.push(error.message);launched?.proc.kill('SIGKILL');});const manager=resources;
 cdp.on('Target.attachedToTarget',(p,parent)=>{if(parent)return;void manager.attached(p.targetInfo.targetId,new CdpSession(cdp,p.sessionId)).then(handled=>{if(!handled)return call('Runtime.runIfWaitingForDebugger',{},p.sessionId);}).catch(error=>{fatals.push(error.message);});});
 cdp.on('Target.detachedFromTarget',p=>manager.detached(p.sessionId,p.targetId));cdp.on('Target.targetDestroyed',p=>manager.destroyed(p.targetId));await call('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:true,flatten:true});
 let selected=pages[0],opened=0;const reader=new OwnedExtensionBadges(cdp,()=>{opened++;return manager.open();},tab=>tab===selected,runtimeId=>runtime.approved(runtimeId)),actions=new OwnedExtensionActions(cdp,tab=>tab===selected,runtimeId=>runtime.approved(runtimeId));
 const readTabs=async()=>{const target=await manager.open();try{await target.send('Page.navigate',{url:`chrome-extension://${staticId}/manifest.json`});for(let n=0;n<100;n++){const r=await target.send('Runtime.evaluate',{expression:'chrome.tabs.query({}).then(t=>t.map(x=>({id:x.id,windowId:x.windowId,active:x.active})))',awaitPromise:true,returnByValue:true});if(!r.exceptionDetails&&Array.isArray(r.result?.value))return r.result.value;await new Promise(resolve=>setTimeout(resolve,20));}assert.fail('Generated Chrome tabs available');}finally{await target.close();}};
 for(const index of [0,1,0]){
  selected=pages[index];await actions.trigger(id,selected);let badge:Awaited<ReturnType<typeof reader.read>>|undefined;
  for(let n=0;n<100;n++){badge=await reader.read(id,selected);if(badge.text===(index===0?'A':'B'))break;await new Promise(resolve=>setTimeout(resolve,20));}
  let pageState:unknown;
  if(badge?.text!==(index===0?'A':'B'))pageState=await Promise.all(pages.map(async page=>{try{return {target:page.targetId,state:(await page.s.send('Runtime.evaluate',{expression:'({url:location.href,owner:document.documentElement.dataset.qaOwner})',returnByValue:true},2000)).result?.value};}catch(error){return {target:page.targetId,error:String(error)};}}));
  assert.equal(badge?.text,index===0?'A':'B','Same-URL peers retain their own action badge'+(pageState?' '+JSON.stringify(pageState):''));assert.equal(badge?.color,'rgba(24,80,160,1)');assert.equal(badge?.title,'Generated global title');
 }
 for(let n=0;n<100&&!pages.every(page=>streamed.has((page.s as CdpSession).id));n++)await new Promise(resolve=>setTimeout(resolve,20));assert(pages.every(page=>streamed.has((page.s as CdpSession).id)),'Both normal pages produce actual picture-stream frames');
 const before=await readTabs();assert.equal(before.length,3,'Only the initial blank page and two generated normal pages exist');const staticBadge=await reader.read(staticId,selected);assert.equal(staticBadge.text,'');assert.equal(staticBadge.title,'Generated static title');assert.deepEqual(await readTabs(),before,'Hidden status reads add no Chrome tabs and do not change selection');
 selected=pages[0];await call('Target.activateTarget',{targetId:pages[1].targetId});const openedBefore=opened;await assert.rejects(reader.read(id,selected),/Select this browser tab/);assert.equal(opened,openedBefore,'An inactive same-URL page cannot borrow its peer badge');
 await call('Target.activateTarget',{targetId:selected.targetId});await selected.s.send('Runtime.evaluate',{expression:'Object.defineProperty(Document.prototype,"visibilityState",{configurable:true,get:()=>"hidden"})'});assert.equal((await reader.read(id,selected)).text,'A','Main-world properties cannot spoof the isolated visibility read');
 await reviews.revoke(sources[0].id);await assert.rejects(reader.read(id,selected),/Review this extension/);assert.deepEqual(fatals,[]);offFrames();console.log('PASS real badge reader: reviewed fixed copies, same-URL per-tab state, workerless defaults, script-disabled hidden leases, isolated native visibility, no tab-list/selection side effects and revoked consent refusal.');
}finally{
 resources?.shutdown();if(launched){const proc=launched.proc,ended=proc.exitCode!==null||proc.signalCode!==null?Promise.resolve():once(proc,'exit');await launched.cdp?.send('Browser.close',{},undefined,1000).catch(()=>{});await Promise.race([ended,new Promise(resolve=>setTimeout(resolve,5000))]);if(proc.exitCode===null&&proc.signalCode===null){proc.kill('SIGKILL');await ended;}}
 db.close();site.closeAllConnections();await new Promise<void>(resolve=>site.close(()=>resolve()));fs.rmSync(work,{recursive:true,force:true});
}
