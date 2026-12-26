import {createFilterPartition} from './owned-filter-partition.ts';
// Generated Chromium/resource/runtime proof; application tab ownership and live-profile integration remain separate.
import assert from 'node:assert/strict';
import {FiltersEngine, Request} from '@ghostery/adblocker';
import type {FilterSessionPreparation} from './owned-filter-frames.ts';
import {cosmeticsFor} from '../../desktop/adblock-cosmetics.cjs';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import {once} from 'node:events';
import {CdpSession} from './cdp.ts';
import {pickRunnableChrome} from './chrome.ts';
import {launchOwnedBrowser} from './owned-engine.ts';
import {OwnedResourceTargets, type ResourceContext} from './owned-resource-targets.ts';
import {OwnedFilterDocuments, missingFilterDocument, type PendingFilterStyle} from './owned-filter-documents.ts';
import {bundledFilterHelper} from './owned-filter-resource.ts';
import {OwnedExtensionRuntime} from './owned-extension-runtime.ts';
import {OwnedExtensionReviews, type ReviewSource} from './owned-extension-reviews.ts';
import {OwnedExtensionSnapshots} from './owned-extension-snapshots.ts';
import {openDb} from '../db.ts';
import {Tab} from './tab.ts';
import {OwnedTabLifecycle} from './owned-tab-lifecycle.ts';

assert(process.env.HYDOR_ISOLATED==='1'&&process.env.DATA_DIR?.startsWith('/tmp/'));
const proofRoot=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-filter-identity-proof-'));
const proof: Record<string,any>={generatedDataOnly:true,applicationWired:false,liveAppChanged:false,realKeychainUsed:false};
const site=http.createServer((req,res)=>{
  res.setHeader('content-type','text/html');res.setHeader('cache-control','no-store');
  res.setHeader('content-security-policy',"script-src 'nonce-fixture' 'strict-dynamic'; require-trusted-types-for 'script'");
  const address=site.address();const port=address&&typeof address==='object'?address.port:0;
  const children=req.url==='/root'?'<iframe src="/same"></iframe><iframe src="/same"></iframe>':req.url==='/cross'?'<iframe src="http://localhost:'+port+'/middle"></iframe>':req.url==='/middle'?'<iframe src="/same"></iframe>':req.url==='/sandbox'?'<iframe sandbox="allow-scripts" src="/same"></iframe>':'';
  res.end('<!doctype html><html><head><script nonce="fixture">window.generatedEarlyFilterScripts=(window.generatedFilterScriptlets||[]).slice();window.generatedEarlyIdentityStyled=getComputedStyle(document.documentElement).getPropertyValue("--hydor-filter-identity-probe").trim()==="ready";</script><style>#fixture{display:block!important}</style></head><body><div id="fixture" style="display:block!important">Generated frame</div>'+children+'</body></html>');
});
site.listen(0,'127.0.0.1');await once(site,'listening');const origin='http://127.0.0.1:'+(site.address()as import('node:net').AddressInfo).port;
let launched:Awaited<ReturnType<typeof launchOwnedBrowser>>|undefined,reviewDb:ReturnType<typeof openDb>|undefined,reviewRoot:string|undefined;
const controllers:OwnedFilterDocuments[]=[],controllerFailures:string[]=[],tabs:Tab[]=[],frameFailures:string[]=[];
try{
  const chrome=pickRunnableChrome('');assert(chrome);const resource=bundledFilterHelper(),runtimeFailures:string[]=[];
  reviewRoot=fs.mkdtempSync(path.join(process.env.DATA_DIR!,'filter-reviewed-'));reviewDb=openDb(path.join(reviewRoot,'reviews.db'));
  const sources:ReviewSource[]=[],reviews=new OwnedExtensionReviews(reviewDb,new OwnedExtensionSnapshots(path.join(reviewRoot,'snapshots')),()=>sources);
  let currentRuntime:OwnedExtensionRuntime|undefined;
  proof.helperRuntimeRestarts=[];
  for(let run=0;run<2;run++){
    launched=await launchOwnedBrowser(chrome,{profile:'filter-identity-test',headless:true,extensionDebugging:true});
    assert(launched.cdp&&launched.wsUrl===''&&launched.proc.spawnargs.includes('--use-mock-keychain')&&!launched.proc.spawnargs.includes('--no-sandbox'));
    const current=launched.cdp,before=await current.send('Extensions.getExtensions');
    const runtime=new OwnedExtensionRuntime(current,reviews,async()=>{runtimeFailures.push('Runtime requested owned-browser shutdown');await current.send('Browser.close').catch(()=>{});},'browsing',resource);
    currentRuntime=runtime;await runtime.sync();await runtime.sync();assert(!runtime.approved(resource.id));assert.equal(runtime.runtimeId(resource.id),undefined);
    const state=await current.send('Extensions.getExtensions');assert.equal(state.extensions.length,1);assert.equal(state.extensions[0].id,resource.id);assert.equal(state.extensions[0].path,resource.dir);assert.equal(state.extensions[0].enabled,true);
    const recovered=new OwnedExtensionRuntime(current,reviews,async()=>{runtimeFailures.push('Recreated runtime requested shutdown');await current.send('Browser.close').catch(()=>{});},'browsing',resource);await recovered.sync();
    proof.helperRuntimeRestarts.push({run,initialHelpers:before.extensions.filter((e:any)=>e.id===resource.id).length,verifiedHelpers:state.extensions.length,runtimeRecreated:true});
    if(run===0){const process=launched.proc,stopped=process.exitCode!==null||process.signalCode!==null?Promise.resolve():once(process,'exit');await current.send('Browser.close',{},undefined,1000);const timer=setTimeout(()=>process.kill('SIGKILL'),5000);await stopped;clearTimeout(timer);launched=undefined;}
  }
  assert(launched?.cdp);const cdp=launched.cdp;proof.browser=await cdp.send('Browser.getVersion');
  assert.deepEqual(runtimeFailures,[]);proof.fixedHelperRuntimeAndRestart=true;proof.userExtensionApprovals='Actual generated review records with explicit approval; no real accounts or profiles';
  const generatedExtension=path.join(reviewRoot,'extension');fs.mkdirSync(generatedExtension,{mode:0o700});
  fs.writeFileSync(path.join(generatedExtension,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated reviewed peer',version:'1.0'}));
  const source:ReviewSource={id:'a'.repeat(32),dir:generatedExtension,source:'folder',name:'Generated reviewed peer',version:'1.0',enabled:true,agents:false};sources.push(source);
  const proposal=await reviews.prepare(source.id);await reviews.approve(proposal.token,false);assert(currentRuntime);await currentRuntime.sync();
  const userId=currentRuntime.runtimeId(source.id);assert(userId&&userId!==resource.id);assert(currentRuntime.approved(userId));assert(!currentRuntime.approved(resource.id));
  const together=await cdp.send('Extensions.getExtensions');assert.equal(together.extensions.length,2);assert(together.extensions.some((entry:any)=>entry.id===resource.id&&entry.enabled));
  const userTarget=await cdp.send('Target.createTarget',{url:'chrome-extension://'+userId+'/manifest.json',background:true,hidden:true});
  try{
    const attached=await cdp.send('Target.attachToTarget',{targetId:userTarget.targetId,flatten:true});const userSession=new CdpSession(cdp,attached.sessionId);await userSession.send('Emulation.setScriptExecutionDisabled',{value:true});
    let confirmed=false;
    for(let i=0;i<100;i++){
      const result=await userSession.send('Runtime.evaluate',{expression:'new Promise(resolve=>chrome.extension.isAllowedIncognitoAccess(resolve))',awaitPromise:true,returnByValue:true});
      if(!result.exceptionDetails&&typeof result.result?.value==='boolean'){assert.equal(result.result.value,false);confirmed=true;break;}await new Promise(resolve=>setTimeout(resolve,10));
    }
    assert(confirmed,'Actual reviewed user extension private-access denial was confirmed');
  }finally{await cdp.send('Target.closeTarget',{targetId:userTarget.targetId});}
  proof.reviewedUserExtensionCoexists=true;proof.userExtensionPrivateAccessDenied=true;
  await reviews.revoke(source.id);await currentRuntime.sync();assert(!currentRuntime.approved(userId));
  const afterRevoke=await cdp.send('Extensions.getExtensions');assert.equal(afterRevoke.extensions.length,1);assert.equal(afterRevoke.extensions[0].id,resource.id);proof.userRevocationPreservesBuiltIn=true;
  const loaded={id:resource.id};
  const rawContexts:any[]=[];const offRawContexts=cdp.on('Runtime.executionContextCreated',(p,sid)=>{if(rawContexts.length<256)rawContexts.push({session:sid,context:p.context});});
  const extensionOrigin='chrome-extension://'+loaded.id;
  const partitions=new Map<string|undefined,ReturnType<typeof createFilterPartition>>();const partitionOf=(context?:string)=>{let value=partitions.get(context);if(!value){value=createFilterPartition();partitions.set(context,value);}return value;};
  const leases=new OwnedResourceTargets(cdp,error=>{controllerFailures.push(error.message);launched?.proc.kill('SIGKILL');});
  cdp.onClose(()=>leases.shutdown());
  const leaseOperations=new Set<Promise<unknown>>();
  const leaseOffs=[
    cdp.on('Target.attachedToTarget',(p,parent)=>{
      if(parent)return;
      const session=new CdpSession(cdp,p.sessionId);
      const operation=leases.attached(p.targetInfo.targetId,session).then(async owned=>{if(!owned)await session.send('Runtime.runIfWaitingForDebugger');}).catch(error=>{controllerFailures.push(String(error));});
      leaseOperations.add(operation);void operation.finally(()=>leaseOperations.delete(operation));
    }),
    cdp.on('Target.detachedFromTarget',p=>{leases.detached(p.sessionId,p.targetId);cdp.dropSession(p.sessionId);}),
    cdp.on('Target.targetDestroyed',p=>leases.destroyed(p.targetId)),
  ];
  await cdp.send('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:true,flatten:true});
  const helper=async(context?:ResourceContext,partition=partitionOf())=>{
    const s=await leases.open(context);
    await s.send('Page.navigate',{url:extensionOrigin+'/helper.html'});
    const call=async(expression:string,awaitPromise=true)=>{
      const r=await s.send('Runtime.evaluate',{expression,awaitPromise,returnByValue:awaitPromise},3000);
      if(r.exceptionDetails)throw new Error(r.exceptionDetails.text+': '+r.result?.description);
      return awaitPromise?r.result?.value:r.result;
    };
    for(let i=0;i<100;i++){try{if(await call('!!chrome.runtime && !!chrome.scripting'))break;}catch{}await new Promise(r=>setTimeout(r,10));}
    const documents=new OwnedFilterDocuments(loaded.id,!!context,s,error=>{controllerFailures.push(error.message);},partition);controllers.push(documents);
    return {s,call,documents};
  };
  const normalHelper=await helper();
  const page=async(context?:string,prepare?:FilterSessionPreparation)=>{
    const target=await cdp.send('Target.createTarget',{url:'about:blank',...(context?{browserContextId:context}:{})});
    const attached=await cdp.send('Target.attachToTarget',{targetId:target.targetId,flatten:true});const s=new CdpSession(cdp,attached.sessionId),contexts=new Map<number,any>();
    s.on('Runtime.executionContextCreated',p=>contexts.set(p.context.id,p.context));s.on('Runtime.executionContextDestroyed',p=>contexts.delete(p.executionContextId));s.on('Runtime.executionContextsCleared',()=>contexts.clear());
    const owner={newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0,takeovers:0,driver:'user' as 'user'|'agent'};
    const tab=new Tab(owner,target.targetId,s,proof.browser.userAgent);tab.incognito=!!context;tabs.push(tab);
    tab.configureFilterFrames(()=>{const current=tab.owner as typeof owner;return {partition:partitionOf(context),owner:current,generation:current.takeovers,driver:current.driver,private:tab.incognito};},error=>{frameFailures.push(error.message);launched?.proc.kill('SIGKILL');},prepare);
    await tab.init({w:1000,h:700});assert(tab.filterFrames);const worlds=new Map<string,Pick<CdpSession,'send'>>();
    const evaluate=async(expression:string,uniqueContextId?:string,awaitPromise=false)=>{
      const selected=uniqueContextId?worlds.get(uniqueContextId)??s:s;
      const r=await selected.send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise,...(uniqueContextId?{uniqueContextId}:{})});
      if(r.exceptionDetails)throw new Error(r.exceptionDetails.text+': '+r.result?.description);return r.result.value;
    };
    const world=async(frameId:string)=>{
      for(let i=0;i<150;i++){
        const scope=tab.filterFrames?.scope(frameId);
        if(scope){worlds.set(scope.context.uniqueId,scope.session);return scope.context;}await new Promise(r=>setTimeout(r,10));
      }
      proof.allContexts=rawContexts;proof.contexts=[...contexts.values()].map(c=>({id:c.id,uniqueId:c.uniqueId,origin:c.origin,name:c.name,auxData:c.auxData}));throw new Error('No authoritative extension world for the actual frame');
    };
    const navigate=async(pathname:string,frameId?:string)=>{
      await s.send('Page.navigate',{url:origin+pathname,...(frameId?{frameId}:{})});
      for(let i=0;i<200;i++){
        if(!frameId&&await evaluate('location.href')===origin+pathname&&await evaluate('document.readyState')==='complete')return;
        if(frameId){const w=await world(frameId);try{if(await evaluate('location.href',w.uniqueId)===origin+pathname&&await evaluate('document.readyState',w.uniqueId)==='complete')return;}catch{}}
        await new Promise(r=>setTimeout(r,10));
      }
      throw new Error('Generated navigation did not finish');
    };
    const identity=async(frameId:string)=>{
      const context=await world(frameId);assert(typeof context.uniqueId==='string');
      const value=await evaluate('({extension:chrome.runtime.id,...globalThis.__hydorFilterFrame,incognito:chrome.extension.inIncognitoContext})',context.uniqueId);
      assert.equal(value.extension,loaded.id);assert.equal(value.version,1);assert.match(value.nonce,/^[0-9a-f-]{36}$/i);
      return {context,value};
    };
    return {s,tab,world,evaluate,navigate,identity,contexts};
  };
  const lookup=async(h:Awaited<ReturnType<typeof helper>>,nonce:string)=>h.call(`chrome.runtime.sendMessage({op:'lookup',nonce:${JSON.stringify(nonce)}})`);
  const bind=async(p:Awaited<ReturnType<typeof page>>,h:Awaited<ReturnType<typeof helper>>,frameId:string)=>{
    const id=await p.identity(frameId);const scope=p.tab.filterFrames?.scope(frameId);assert(scope);assert.equal(scope.context.uniqueId,id.context.uniqueId);
    // Re-registering is idempotent and also handles a cold/restarted ephemeral worker. Its JS callback need not run while paused.
    await scope.session.send('Runtime.evaluate',{uniqueContextId:id.context.uniqueId,expression:'(()=>{void chrome.runtime.sendMessage({op:"register",nonce:globalThis.__hydorFilterFrame.nonce}).catch(()=>{});return true;})()',awaitPromise:false,returnByValue:true});
    for(let i=0;i<100;i++){const row=await lookup(h,id.value.nonce);proof.lastLookup=row;if(row.ok&&row.found){assert.equal(row.document.incognito,id.value.incognito);const binding=await h.documents.bind(scope);return {context:id.context,document:row.document,nonce:id.value.nonce,binding};}await new Promise(r=>setTimeout(r,10));}
    throw new Error('The browser document registration did not arrive');
  };
  const normal=await page();await normal.navigate('/root');
  const tree=await normal.s.send('Page.getFrameTree');assert.equal(tree.frameTree.childFrames.length,2);
  const rootFrame=tree.frameTree.frame.id,leftFrame=tree.frameTree.childFrames[0].frame.id,rightFrame=tree.frameTree.childFrames[1].frame.id;
  assert.equal(tree.frameTree.childFrames[0].frame.url,tree.frameTree.childFrames[1].frame.url);
  const rootIdentity=await normal.identity(rootFrame);
  const denied=await normal.evaluate(`chrome.runtime.sendMessage({op:'lookup',nonce:${JSON.stringify(rootIdentity.value.nonce)}})`,rootIdentity.context.uniqueId,true);
  assert.deepEqual(denied,{ok:false});assert.equal(await normal.evaluate('typeof globalThis.__hydorFilterFrame'),'undefined');
  const root=await bind(normal,normalHelper,rootFrame),left=await bind(normal,normalHelper,leftFrame),right=await bind(normal,normalHelper,rightFrame);
  assert.equal(root.document.frameId,0);assert.equal(left.document.tabId,right.document.tabId);assert.notEqual(left.document.frameId,right.document.frameId);assert.notEqual(left.document.documentId,right.document.documentId);
  const leftStyle=await normalHelper.documents.insertStyle(left.binding,'#fixture{display:none!important}');await normalHelper.documents.confirmStyleApplied(leftStyle);await normalHelper.documents.completeStyle(leftStyle);
  assert.equal(await normal.evaluate('getComputedStyle(document.getElementById("fixture")).display',left.context.uniqueId),'none');assert.equal(await normal.evaluate('getComputedStyle(document.getElementById("fixture")).display',right.context.uniqueId),'block');
  const registration=await normal.evaluate(`(()=>{const root=getComputedStyle(document.documentElement),child=getComputedStyle(document.getElementById('fixture'));return [...root].filter(name=>name.startsWith('--hydor-filter-')&&root.getPropertyValue(name).trim()!=='0').map(name=>({root:root.getPropertyValue(name).trim(),child:child.getPropertyValue(name).trim()}));})()`,left.context.uniqueId);assert.equal(registration.length,1);assert.match(registration[0].root,/^[0-9a-f-]{36}$/);assert.equal(registration[0].child,'0','The registration marker does not inherit into page descendants');proof.nonInheritedStyleRegistration=true;
  await normalHelper.documents.runScripts(left.binding,['globalThis.generatedBoundFilterScript="left-only"']);
  for(const [frameId,wanted]of[[leftFrame,'left-only'],[rightFrame,undefined]]as const){const scope=normal.tab.filterFrames!.scope(frameId)!;assert(scope.mainWorld);const value=await scope.session.send('Runtime.evaluate',{uniqueContextId:scope.mainWorld.uniqueId,expression:'globalThis.generatedBoundFilterScript',returnByValue:true});assert.equal(value.result.value,wanted);}
  proof.mainWorldBoundToOnlySameUrlPeer=true;
  proof.sameUrlFramesAreDistinct=true;proof.onlyBoundDocumentStyled=true;proof.contentLookupDenied=true;proof.pageCannotReadIdentity=true;
  await normal.navigate('/same',leftFrame);const reloaded=await bind(normal,normalHelper,leftFrame);assert.notEqual(reloaded.document.documentId,left.document.documentId);assert.notEqual(reloaded.context.uniqueId,left.context.uniqueId);await assert.rejects(normalHelper.documents.insertStyle(left.binding,'#fixture{display:none!important}'),/Unknown filter document binding/);normalHelper.documents.forget(left.binding);proof.controllerRejectsReloadedBinding=true;
  await assert.rejects(normalHelper.documents.runScripts(left.binding,['globalThis.generatedBoundFilterScript="stale"']),/Unknown filter document binding/);
  const reloadedScope=normal.tab.filterFrames!.scope(leftFrame)!;assert(reloadedScope.mainWorld);const untouched=await reloadedScope.session.send('Runtime.evaluate',{uniqueContextId:reloadedScope.mainWorld.uniqueId,expression:'typeof globalThis.generatedBoundFilterScript',returnByValue:true});assert.equal(untouched.result.value,'undefined');proof.staleMainWorldBindingRefusedOnReload=true;
  try{await normalHelper.call(`chrome.scripting.insertCSS({target:{tabId:${left.document.tabId},documentIds:[${JSON.stringify(left.document.documentId)}]},css:'#fixture{display:none!important}',origin:'USER'})`);proof.oldDocumentRejected=false;}catch{proof.oldDocumentRejected=true;}assert.equal(proof.oldDocumentRejected,true);
  proof.retiredDocumentRemoval=await normalHelper.call(`chrome.scripting.removeCSS({target:{tabId:${left.document.tabId},documentIds:[${JSON.stringify(left.document.documentId)}]},css:'#fixture{display:none!important}',origin:'USER'}).then(()=>({removed:true}),error=>({removed:false,error:String(error)}))`);
  assert.equal(await normal.evaluate('getComputedStyle(document.getElementById("fixture")).display',reloaded.context.uniqueId),'block');proof.oldDocumentDoesNotRetargetReload=true;
  const departed=await page();await departed.navigate('/departed');const departedTree=await departed.s.send('Page.getFrameTree'),departedBinding=await bind(departed,normalHelper,departedTree.frameTree.frame.id);
  await cdp.send('Target.closeTarget',{targetId:departed.tab.liveId});
  proof.closedTabRemoval=await normalHelper.call(`chrome.scripting.removeCSS({target:{tabId:${departedBinding.document.tabId},documentIds:[${JSON.stringify(departedBinding.document.documentId)}]},css:'body{}',origin:'USER'}).then(()=>({removed:true}),error=>({removed:false,error:String(error),message:error.message}))`);
  const privateContext=await cdp.send('Target.createBrowserContext',{disposeOnDetach:false});const privateLeaseContext=leases.context(privateContext.browserContextId,()=>true);const privateHelper=await helper(privateLeaseContext,partitionOf(privateContext.browserContextId)),privatePage=await page(privateContext.browserContextId);await privatePage.navigate('/private');const privateTree=await privatePage.s.send('Page.getFrameTree');
  const privateIdentity=await privatePage.identity(privateTree.frameTree.frame.id);assert.equal(privateIdentity.value.incognito,true);assert.deepEqual(await lookup(normalHelper,privateIdentity.value.nonce),{ok:true,found:false});
  const privateBinding=await bind(privatePage,privateHelper,privateTree.frameTree.frame.id);assert.equal(privateBinding.document.incognito,true);proof.privateIdentityNotInNormalWorker=true;
  const privateStyle=await privateHelper.documents.insertStyle(privateBinding.binding,'#fixture{display:none!important}');await privateHelper.documents.completeStyle(privateStyle);assert.equal(await privatePage.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'none');proof.privateDocumentStyled=true;
  const privateRemovalOptions={target:{tabId:privateBinding.document.tabId,documentIds:[privateBinding.document.documentId]},css:'html{--hydor-native-removal-probe:ready!important}',origin:'USER'};
  await privateHelper.call(`chrome.scripting.insertCSS(${JSON.stringify(privateRemovalOptions)})`);
  assert.equal(await privatePage.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--hydor-native-removal-probe").trim()'),'ready');
  proof.privateDocumentRemoval=await privateHelper.call(`chrome.scripting.removeCSS(${JSON.stringify(privateRemovalOptions)}).then(()=>({removed:true}),error=>({removed:false,error:String(error)}))`);
  assert.equal(proof.privateDocumentRemoval.removed,true);assert.equal(await privatePage.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--hydor-native-removal-probe").trim()'),'');
  proof.retiredNavigation=[];
  for(const realm of [{private:false,context:undefined,helper:normalHelper},{private:true,context:privateContext.browserContextId as string,helper:privateHelper}]){
    const moving=await page(realm.context);await moving.navigate('/cancel-navigation');const frame=(await moving.s.send('Page.getFrameTree')).frameTree.frame.id;
    const initial=await bind(moving,realm.helper,frame),pending=await realm.helper.documents.insertStyle(initial.binding,'#fixture{display:none!important}');
    await moving.navigate('/cancel-navigation?new');await assert.rejects(realm.helper.documents.completeStyle(pending),/document changed/);await realm.helper.documents.flushRetired();
    assert.equal(await moving.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'block');
    const old=await bind(moving,realm.helper,frame),oldTicket=await realm.helper.documents.insertStyle(old.binding,'#fixture{display:none!important}');await realm.helper.documents.completeStyle(oldTicket);realm.helper.documents.forget(old.binding);
    const fresh=await bind(moving,realm.helper,frame),freshTicket=await realm.helper.documents.insertStyle(fresh.binding,'#fixture{display:none!important}');await realm.helper.documents.completeStyle(freshTicket);await realm.helper.documents.flushRetired();
    assert.equal(await moving.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'none','Retired cleanup cannot remove a newer same-text stylesheet');
    realm.helper.documents.forget(fresh.binding);await realm.helper.documents.flushRetired();assert.equal(await moving.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'block');
    proof.retiredNavigation.push({private:realm.private,reloadNotStyled:true,freshStyleSurvivesOldCleanup:true,appliedStyleRemoved:true});
  }
  const lifetime=await page();await lifetime.navigate('/lifecycle');const lifetimeFrame=(await lifetime.s.send('Page.getFrameTree')).frameTree.frame.id;
  const beforeSleep=await bind(lifetime,normalHelper,lifetimeFrame),sleepScope=lifetime.tab.filterFrames!.scope(lifetimeFrame)!;
  const sleepStyle=await normalHelper.documents.insertStyle(beforeSleep.binding,'#fixture{display:none!important}');
  const lifecycle=new OwnedTabLifecycle(tab=>tab===lifetime.tab&&!tab.closed);await lifecycle.sleep(lifetime.tab);assert(lifetime.tab.asleep);assert(!sleepScope.current());assert.equal(lifetime.tab.filterFrames!.scope(lifetimeFrame),undefined);
  await assert.rejects(normalHelper.documents.insertStyle(beforeSleep.binding,'#fixture{display:none!important}'),/Unknown filter document binding/);
  await lifecycle.wake(lifetime.tab);assert(!lifetime.tab.asleep);const awake=await bind(lifetime,normalHelper,lifetimeFrame);await assert.rejects(normalHelper.documents.completeStyle(sleepStyle),/document changed/);await normalHelper.documents.flushRetired();assert.equal(await lifetime.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'block');proof.pendingStyleFreezeWakeRetired=true;assert.equal(awake.document.documentId,beforeSleep.document.documentId);
  const beforeOwner=lifetime.tab.filterFrames!.scope(lifetimeFrame)!;const replacement={...lifetime.tab.owner,takeovers:1,driver:'agent' as const};lifetime.tab.reown(replacement);assert(!beforeOwner.current());
  await assert.rejects(normalHelper.documents.insertStyle(awake.binding,'#fixture{display:none!important}'),/Unknown filter document binding/);
  const handed=await bind(lifetime,normalHelper,lifetimeFrame),handedStyle=await normalHelper.documents.insertStyle(handed.binding,'#fixture{display:none!important}');await normalHelper.documents.completeStyle(handedStyle);assert.equal(await lifetime.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'none');
  lifetime.tab.close();await assert.rejects(normalHelper.documents.insertStyle(handed.binding,'body{}'),/Unknown filter document binding/);proof.freezeWakePreservesDocumentButRetiresBinding=true;proof.ownerTransferRetiresBindingAndKeepsBrowsingEligible=true;proof.closedTabRetiresBinding=true;
  const cross=await page();await cross.navigate('/cross');assert(cross.tab.frames.size>0,'Actual cross-site frame uses its own attached session');
  const crossSession=[...cross.tab.frames.values()][0],crossTree=await crossSession.send('Page.getFrameTree'),crossFrame=crossTree.frameTree.frame.id;
  const crossBinding=await bind(cross,normalHelper,crossFrame);assert.equal(cross.tab.filterFrames!.scope(crossFrame)!.session,crossSession);assert.notEqual(crossSession,cross.s);
  assert.equal(cross.tab.filterFrames!.page(crossFrame,'Document').sourceUrl,origin+'/cross');assert.equal(cross.tab.filterFrames!.page(crossFrame,'Script').sourceUrl,'http://localhost:'+(site.address()as import('node:net').AddressInfo).port+'/middle');
  assert.equal(crossTree.frameTree.childFrames.length,1);const nestedFrame=crossTree.frameTree.childFrames[0].frame.id,nested=await bind(cross,normalHelper,nestedFrame),nestedStyle=await normalHelper.documents.insertStyle(nested.binding,'#fixture{display:none!important}');await normalHelper.documents.completeStyle(nestedStyle);
  assert.equal(await cross.evaluate('getComputedStyle(document.getElementById("fixture")).display',nested.context.uniqueId),'none');assert.equal(await cross.evaluate('getComputedStyle(document.getElementById("fixture")).display',crossBinding.context.uniqueId),'block');
  await cross.evaluate('document.querySelector("iframe").remove()');for(let i=0;i<100&&cross.tab.filterFrames!.scope(crossFrame);i++)await new Promise(r=>setTimeout(r,10));
  assert.equal(cross.tab.filterFrames!.scope(crossFrame),undefined);assert.equal(cross.tab.filterFrames!.scope(nestedFrame),undefined);await assert.rejects(normalHelper.documents.insertStyle(nested.binding,'body{}'),/Unknown filter document binding/);proof.actualOopNestedFrameSourceAndStyle=true;proof.removedParentRetiresNestedBindings=true;
  const sandbox=await page();await sandbox.navigate('/sandbox');let sandboxTree=await sandbox.s.send('Page.getFrameTree');proof.sandboxRootChildCount=sandboxTree.frameTree.childFrames?.length??0;proof.sandboxAttachedSessions=sandbox.tab.frames.size;let sandboxFrame=sandboxTree.frameTree.childFrames?.[0]?.frame?.id;if(!sandboxFrame){const child=[...sandbox.tab.frames.values()][0];assert(child,'Sandbox child has an actual attached session');sandboxTree=await child.send('Page.getFrameTree');sandboxFrame=sandboxTree.frameTree.frame.id;}proof.sandboxNativeFrame=sandboxTree.frameTree;proof.sandboxRegistryPage=sandbox.tab.filterFrames!.page(sandboxFrame,'Script');const sandboxBinding=await bind(sandbox,normalHelper,sandboxFrame);
  const sandboxStyle=await normalHelper.documents.insertStyle(sandboxBinding.binding,'#fixture{display:none!important}');await normalHelper.documents.completeStyle(sandboxStyle);assert.equal(await sandbox.evaluate('getComputedStyle(document.getElementById("fixture")).display',sandboxBinding.context.uniqueId),'none');proof.sandboxFrameDocumentBoundStyle=true;
  proof.scriptInitializationLifetimes=[];
  for(const realm of [{private:false,context:undefined,helper:normalHelper},{private:true,context:privateContext.browserContextId as string,helper:privateHelper}]){
    const once=await page(realm.context);await once.navigate('/script-once');const frame=(await once.s.send('Page.getFrameTree')).frameTree.frame.id;
    await once.evaluate("(()=>{const frame=document.createElement('iframe');frame.name='hydor.filter-script-initialization.v1';document.body.append(frame);globalThis[Symbol.for('hydor.filter-script-initialization.v1')]=Object.freeze({pageOnly:true});})()");
    const history=await once.s.send('Page.getNavigationHistory'),originalEntry=history.entries[history.currentIndex];assert.equal(originalEntry.url,origin+'/script-once');
    const a=await bind(once,realm.helper,frame),b=await bind(once,realm.helper,frame),code='globalThis.generatedFilterOnceCount=(globalThis.generatedFilterOnceCount||0)+1';
    const concurrent=await Promise.all([realm.helper.documents.runScripts(a.binding,[code]),realm.helper.documents.runScripts(b.binding,[code])]);
    assert.equal(await once.evaluate('window.generatedFilterOnceCount'),1,'Concurrent bindings initialize the actual document only once');
    assert.deepEqual(concurrent.sort((x,y)=>x.applied-y.applied),[{applied:0,failed:0,skipped:true},{applied:1,failed:0}]);
    assert.deepEqual(await once.evaluate("globalThis[Symbol.for('hydor.filter-script-initialization.v1')]"),{pageOnly:true},'Page-owned symbols and named DOM frames cannot reach isolated initialization state');
    const lifecycle=new OwnedTabLifecycle(tab=>tab===once.tab&&!tab.closed);
    if(realm.private)await assert.rejects(lifecycle.sleep(once.tab),/Only an open personal tab can sleep/);else{await lifecycle.sleep(once.tab);await lifecycle.wake(once.tab);}
    const awake=await bind(once,realm.helper,frame);assert.equal(awake.document.documentId,a.document.documentId);
    assert.deepEqual(await realm.helper.documents.runScripts(awake.binding,[code]),{applied:0,failed:0,skipped:true});assert.equal(await once.evaluate('window.generatedFilterOnceCount'),1);
    const nextOwner={...once.tab.owner,takeovers:1,driver:'agent' as const};once.tab.reown(nextOwner);const transferred=await bind(once,realm.helper,frame);
    assert.deepEqual(await realm.helper.documents.runScripts(transferred.binding,[code]),{applied:0,failed:0,skipped:true});assert.equal(await once.evaluate('window.generatedFilterOnceCount'),1);
    const marker=await once.evaluate('(()=>{const d=Object.getOwnPropertyDescriptor(globalThis,Symbol.for("hydor.filter-script-initialization.v1"));return {frozen:Object.isFrozen(d.value),writable:d.writable,configurable:d.configurable,enumerable:d.enumerable};})()',transferred.context.uniqueId);
    assert.deepEqual(marker,{frozen:true,writable:false,configurable:false,enumerable:false});
    await once.navigate('/script-once?reload');const reloaded=await bind(once,realm.helper,frame);assert.notEqual(reloaded.document.documentId,a.document.documentId);
    assert.deepEqual(await realm.helper.documents.runScripts(reloaded.binding,[code]),{applied:1,failed:0});assert.equal(await once.evaluate('window.generatedFilterOnceCount'),1);
    let historyNavigationType:string|undefined;const offHistory=once.s.on('Page.frameNavigated',event=>{if(event.frame.id===frame&&event.frame.url===originalEntry.url)historyNavigationType=event.type;});
    await once.s.send('Page.navigateToHistoryEntry',{entryId:originalEntry.id});let returned=false;
    for(let i=0;i<200;i++){try{if(await once.evaluate('location.href')===originalEntry.url&&await once.evaluate('document.readyState')==='complete'){returned=true;break;}}catch{}await new Promise(resolve=>setTimeout(resolve,10));}offHistory();assert(returned,'Native history navigation returned to the generated page');
    const restored=await bind(once,realm.helper,frame),sameDocument=restored.document.documentId===a.document.documentId;
    const prior=await once.evaluate('window.generatedFilterOnceCount');assert.equal(prior,sameDocument?1:undefined);
    assert.deepEqual(await realm.helper.documents.runScripts(restored.binding,[code]),sameDocument?{applied:0,failed:0,skipped:true}:{applied:1,failed:0});assert.equal(await once.evaluate('window.generatedFilterOnceCount'),1);
    proof.scriptInitializationLifetimes.push({private:realm.private,concurrentBindingsOnce:true,reboundOnce:true,freezeWakeOnce:realm.private?null:true,privateSleepRefused:realm.private,ownerTransferOnce:true,reloadInitializesNewDocument:true,markerFrozenAndPageInaccessible:true,pageOwnedSymbolAndDomNamesAreSeparate:true,historyRestoredSameDocument:sameDocument,historyNavigationType});
  }
  assert.equal(proof.scriptInitializationLifetimes.length,2);proof.nativeDocumentScriptInitializationOnce=true;
  const scriptEngine=FiltersEngine.parse('127.0.0.1,localhost##+js(generated-probe, 50%)');
  scriptEngine.updateResources(JSON.stringify({scriptlets:[{name:'generated-probe.js',aliases:[],dependencies:[],body:'function generatedProbe(value){(globalThis.generatedFilterScriptlets??=[]).push(value);}' }],redirects:[]}), 'generated');
  const trustedScripts=cosmeticsFor(scriptEngine,{url:origin+'/early',hostname:'127.0.0.1',domain:'127.0.0.1',getBaseRules:true,getInjectionRules:true,getRulesFromHostname:true,getRulesFromDOM:false}).scripts;assert.equal(trustedScripts.length,1);
  proof.earlyCases=[];
  await Promise.all([{private:false,cancel:false},{private:false,cancel:true},{private:true,cancel:false},{private:true,cancel:true}].map(async scenario=>{
    const early=await page(scenario.private?privateContext.browserContextId:undefined),h=scenario.private?privateHelper:normalHelper;let earlyResult:Record<string,unknown>|undefined;
    const ready=new Promise<void>(resolve=>early.s.on('Debugger.paused',event=>{if(event.callFrames?.[0]?.functionName==='hydorFilterStart'){void early.s.send('Debugger.resume');return;}void(async()=>{
      let pending:PendingFilterStyle|undefined;
      try{
        const frame=(await early.s.send('Page.getFrameTree')).frameTree.frame.id,binding=await bind(early,h,frame);
        const scriptEffects=await h.documents.runScripts(binding.binding,trustedScripts);assert.deepEqual(scriptEffects,{applied:1,failed:0});
        pending=await h.documents.insertStyle(binding.binding,'html{--hydor-filter-identity-probe:ready!important}');await h.documents.confirmStyleApplied(pending);
        let applied=false;for(let i=0;i<100;i++){if(await early.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--hydor-filter-identity-probe").trim()==="ready"')){applied=true;break;}await new Promise(r=>setTimeout(r,10));}
        earlyResult={...scenario,boundBeforeResume:true,styleObservedWhilePaused:applied,mainWorldScriptBeforeResume:true};
        if(scenario.cancel){
          h.documents.forget(binding.binding);let removed=false;
          for(let i=0;i<100;i++){if(await early.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--hydor-filter-identity-probe").trim()===""')){removed=true;break;}await new Promise(r=>setTimeout(r,10));}
          earlyResult.removedBeforeResume=removed;
        }
      }catch(error){earlyResult={...scenario,error:String(error)};}
      finally{
        await early.s.send('Debugger.resume').catch(()=>{});
        if(pending)try{await h.documents.completeStyle(pending);}catch(error){if(scenario.cancel&&/document changed/.test(String(error)))earlyResult={...earlyResult,retiredCompletionRejected:true};else earlyResult={...earlyResult,completionError:String(error)};}
        resolve();
      }
    })();}));
    await early.s.send('Debugger.enable');await early.s.send('Page.addScriptToEvaluateOnNewDocument',{worldName:'generated-identity-pause',source:'(()=>{const stop=()=>{debugger;};if(document.documentElement)stop();else{const o=new MutationObserver(()=>{if(document.documentElement){o.disconnect();stop();}});o.observe(document,{childList:true});}})();'});
    await early.navigate('/early');await ready;proof.earlyCases.push(earlyResult);
    assert.equal(earlyResult?.boundBeforeResume,true,JSON.stringify(earlyResult));assert.equal(earlyResult?.styleObservedWhilePaused,true);assert.equal(earlyResult?.completionError,undefined);
    assert.equal(await early.evaluate('window.generatedEarlyIdentityStyled'),!scenario.cancel,JSON.stringify(earlyResult));
    assert.deepEqual(await early.evaluate('window.generatedEarlyFilterScripts'),['50%']);
    const root=(await early.s.send('Page.getFrameTree')).frameTree.frame.id,isolated=await early.world(root);assert.equal(await early.evaluate('typeof globalThis.generatedFilterScriptlets',isolated.uniqueId),'undefined');
    if(scenario.cancel){assert.equal(earlyResult?.removedBeforeResume,true);assert.equal(earlyResult?.retiredCompletionRejected,true);}
    else if(!scenario.private)proof.early=earlyResult;
  }));
  assert.equal(proof.earlyCases.length,4);proof.concurrentPausedDocuments=true;proof.mainWorldScriptsBeforeEarliestInlineUnderCSP=true;
  proof.documentBoundStyleBeforeEarliestInline=true;proof.privateStyleBeforeEarliestInline=true;proof.retiredStyleRemovedBeforeEarliestInline=true;
  proof.earlyFrameCases=[];
  await Promise.all([false,true].flatMap(privateMode=>[
    {privateMode,path:'/root',frames:3}, {privateMode,path:'/cross',frames:3}, {privateMode,path:'/sandbox',frames:2},
  ]).map(async scenario=>{
    const h=scenario.privateMode?privateHelper:normalHelper,results=new Map<string,any>(),errors:string[]=[],work=new Set<Promise<void>>();
    let early!:Awaited<ReturnType<typeof page>>;
    const source='(()=>{if(!/^https?:$/.test(location.protocol)||globalThis.__generatedEarlyProbe)return;globalThis.__generatedEarlyProbe=true;const stop=()=>{debugger;};if(document.documentElement)stop();else{const o=new MutationObserver(()=>{if(document.documentElement){o.disconnect();stop();}});o.observe(document,{childList:true});}})();\n//# sourceURL=hydor-filter-early-probe';
    const prepare:FilterSessionPreparation=async session=>{
      const contexts=new Map<number,any>(),scripts=new Map<string,any>();
      const offs=[session.on('Runtime.executionContextCreated',p=>contexts.set(p.context.id,p.context)),session.on('Debugger.scriptParsed',p=>scripts.set(p.scriptId,p))];
      offs.push(session.on('Debugger.paused',p=>{
        const script=scripts.get(p.callFrames?.[0]?.location?.scriptId);
        if(script?.url!=='hydor-filter-early-probe'){void session.send('Debugger.resume').catch(error=>errors.push(String(error)));return;}
        const operation=(async()=>{
          let pending:PendingFilterStyle|undefined;
          try{
            const frameId=contexts.get(script.executionContextId)?.auxData?.frameId??script.executionContextAuxData?.frameId;assert(typeof frameId==='string');
            assert(!results.has(frameId),'Each generated document pauses once');
            const binding=await bind(early,h,frameId),scope=early.tab.filterFrames?.scope(frameId);assert(scope?.mainWorld);
            const url=early.tab.filterFrames!.page(frameId,'Script').sourceUrl,request=Request.fromRawDetails({url,type:'main_frame'});
            const calculated=cosmeticsFor(scriptEngine,{url,hostname:request.hostname,domain:request.domain,getBaseRules:true,getInjectionRules:true,getRulesFromHostname:true,getRulesFromDOM:false});assert.equal(calculated.scripts.length,1);
            assert.deepEqual(await h.documents.runScripts(binding.binding,calculated.scripts),{applied:1,failed:0});
            pending=await h.documents.insertStyle(binding.binding,'html{--hydor-filter-identity-probe:ready!important}');await h.documents.confirmStyleApplied(pending);
            let styled=false;for(let i=0;i<100;i++){if(await early.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--hydor-filter-identity-probe").trim()==="ready"',scope.context.uniqueId)){styled=true;break;}await new Promise(resolve=>setTimeout(resolve,10));}
            assert(styled,'CSS is observed while the exact child document is paused');
            results.set(frameId,{frameId,session:session.id,styledWhilePaused:styled,scriptBeforeResume:true});
          }catch(error){errors.push(String(error));}
          finally{await session.send('Debugger.resume').catch(error=>errors.push(String(error)));if(pending)await h.documents.completeStyle(pending).catch(error=>errors.push(String(error)));}
        })();work.add(operation);void operation.finally(()=>work.delete(operation));
      }));
      await session.send('Debugger.enable');await session.send('Page.addScriptToEvaluateOnNewDocument',{worldName:'generated-early-frames',source});
      return()=>{for(const off of offs)off();};
    };
    early=await page(scenario.privateMode?privateContext.browserContextId:undefined,prepare);
    await early.navigate(scenario.path);
    for(let i=0;i<500&&(!errors.length&&(results.size!==scenario.frames||work.size));i++)await new Promise(resolve=>setTimeout(resolve,10));
    await Promise.all([...work]);
    const nativeTrees=await Promise.all([early.s,...new Set(early.tab.frames.values())].map(async session=>({session:session.id,tree:(await session.send('Page.getFrameTree')).frameTree})));
    const parents=new Map<string,string|undefined>();const walk=(node:any,parent?:string)=>{const nativeParent=node.frame.parentId??parent;if(parents.has(node.frame.id))assert.equal(parents.get(node.frame.id),nativeParent);parents.set(node.frame.id,nativeParent);for(const child of node.childFrames??[])walk(child,node.frame.id);};for(const entry of nativeTrees)walk(entry.tree);
    const frames=[...parents.keys()],sessions=new Set([...results.values()].map(value=>value.session));
    const record={...scenario,results:[...results.values()],errors,nativeFrameCount:frames.length,nativeSessionCount:nativeTrees.length,effectSessions:sessions.size};proof.earlyFrameCases.push(record);
    for(const parent of parents.values())if(parent)assert(parents.has(parent),'Every native child remains connected to the captured tree');
    if(scenario.path==='/root')assert.equal(sessions.size,1,'Same-process sibling documents use the same debugger session');
    if(scenario.path==='/cross')assert(sessions.size>=2,'The cross-site nested case exercises separate native renderer sessions');
    assert.deepEqual(errors,[],JSON.stringify(record));assert.equal(results.size,scenario.frames,JSON.stringify(record));assert.equal(frames.length,scenario.frames);
    for(const frameId of frames){const scope=early.tab.filterFrames?.scope(frameId);assert(scope?.mainWorld);const observed=await scope.session.send('Runtime.evaluate',{uniqueContextId:scope.mainWorld.uniqueId,expression:'({styled:window.generatedEarlyIdentityStyled,scripts:window.generatedEarlyFilterScripts})',returnByValue:true});assert.deepEqual(observed.result.value,{styled:true,scripts:['50%']},JSON.stringify(record));}
  }));
  assert.equal(proof.earlyFrameCases.length,6);proof.nestedSandboxSharedRendererMainAndPrivateEarlyEffects=true;
  proof.removedRuntimeFrames=[];
  for(const privateMode of [false,true])for(const retirement of ['remove','navigate'] as const){
    const p=await page(privateMode?privateContext.browserContextId:undefined),h=privateMode?privateHelper:normalHelper;
    await p.navigate('/root');const tree=await p.s.send('Page.getFrameTree'),frame=tree.frameTree.childFrames[0].frame.id;
    const bound=await bind(p,h,frame);assert(bound.document.frameId>0);
    await h.documents.startPageRuntime(bound.binding,{extended:[],observe:true,features:()=>null});
    let acquired!:()=>void,release!:()=>void,held=false;
    const pending=new Promise<void>(resolve=>{acquired=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),before=h.s.send.bind(h.s);
    const record:Record<string,unknown>={privateMode,retirement,expectedFrame:bound.document.frameId,expectedDocument:bound.document.documentId};proof.removedRuntimeFrames.push(record);
    h.s.send=(async(method:string,params:Record<string,unknown>={},timeout?:number)=>{
      const cleanup=method==='Runtime.evaluate'&&String(params.expression).includes('Unexpected retired filter document')&&String(params.expression).includes(bound.document.documentId);
      if(cleanup&&!held){held=true;acquired();await gate;}
      const reply=await before(method,params,timeout);
      if(cleanup){record.nativeException=reply.exceptionDetails?.exception?.description?.split('\n')[0];record.nativeValue=reply.result?.value;}
      return reply;
    })as typeof h.s.send;
    try{
      if(retirement==='remove')await p.evaluate('document.querySelector("iframe").remove()');
      else await p.navigate('/same?replacement',frame);
      await pending;
      const after=await p.s.send('Page.getFrameTree');if(retirement==='remove')assert(!after.frameTree.childFrames.some((child:any)=>child.frame.id===frame));
      else{const replacement=await bind(p,h,frame);assert.notEqual(replacement.document.documentId,bound.document.documentId);record.replacementDocument=replacement.document.documentId;}
      release();await h.documents.flushRetired();
      record.retirementConfirmed=true;assert.deepEqual(controllerFailures,[]);
      await assert.rejects(h.documents.startPageRuntime(bound.binding,{extended:[],observe:true,features:()=>null}),/document changed|Unknown filter document binding/);
      record.staleInstallationRefused=true;
    }finally{release();h.s.send=before;}
  }
  proof.pendingRemovedFrameInjections=[];
  for(const privateMode of [false,true]){
    const p=await page(privateMode?privateContext.browserContextId:undefined),h=privateMode?privateHelper:normalHelper;
    await p.navigate('/cross');const child=[...p.tab.frames.values()][0];assert(child&&child!==p.s);
    const tree=await child.send('Page.getFrameTree'),frame=tree.frameTree.frame.id,bound=await bind(p,h,frame);
    let paused=false;const off=child.on('Debugger.paused',()=>{paused=true;});
    try{
      await child.send('Debugger.enable');const scope=p.tab.filterFrames?.scope(frame);assert(scope?.mainWorld);
      const pausing=child.send('Runtime.evaluate',{uniqueContextId:scope.mainWorld.uniqueId,expression:'debugger;true',returnByValue:true},5000);void pausing.catch(()=>{});
      for(let i=0;!paused;i++){assert(i<100,'Native child debugger pause is observed');await new Promise(resolve=>setTimeout(resolve,10));}
      const key='generatedPendingFrameInjection'+bound.document.frameId;
      const expression=`(()=>{const pending=chrome.scripting.executeScript({target:{tabId:${bound.document.tabId},documentIds:[${JSON.stringify(bound.document.documentId)}]},world:'ISOLATED',func:()=>true}).then(results=>({results}),error=>({nativeError:error.message}));globalThis[${JSON.stringify(key)}]=true;return pending;})()`;
      const pending=h.call(expression);void pending.catch(()=>{});
      for(let i=0;!await h.call(`globalThis[${JSON.stringify(key)}]===true`);i++){assert(i<100,'Native helper issued the original-document injection');await new Promise(resolve=>setTimeout(resolve,10));}
      await p.evaluate('document.querySelector("iframe").remove()');
      const answer=await pending;assert.equal(typeof answer.nativeError,'string',JSON.stringify(answer));
      proof.pendingRemovedFrameInjections.push({privateMode,expectedFrame:bound.document.frameId,expectedDocument:bound.document.documentId,nativeError:answer.nativeError});
      assert(missingFilterDocument(answer.nativeError,bound.document),JSON.stringify(answer));
      assert(!missingFilterDocument(answer.nativeError,{...bound.document,frameId:bound.document.frameId+1}), 'A native removed-frame reply cannot confirm a different frame');
      await h.call(`delete globalThis[${JSON.stringify(key)}]`);
    }finally{off();await child.send('Debugger.resume',{},1000).catch(()=>{});}
  }
  offRawContexts();assert.deepEqual(frameFailures,[]);proof.actualTabFrameRegistryUsed=true;proof.frameRegistryFailures=frameFailures;
  await Promise.all(controllers.map(controller=>controller.close()));assert.deepEqual(controllerFailures,[]);proof.helperCleanupCompleted=true;proof.documentControllerUsed=true;proof.managedHelperLeasesUsed=true;proof.controllerFailures=controllerFailures;
  await leases.disposeContext(privateLeaseContext);await Promise.all([...leaseOperations]);for(const off of leaseOffs)off();leases.shutdown();assert.deepEqual(controllerFailures,[]);
  proof.scriptDisabledHiddenHelpers=true;proof.permissionScope=['scripting','HTTP/HTTPS host access'];proof.extensionId=loaded.id;
  fs.writeFileSync(path.join(proofRoot,'proof.json'),JSON.stringify(proof,null,2));console.log('Proof: '+path.join(proofRoot,'proof.json'));
  console.log('PASS actual document identity: immutable browser document IDs, identical frame URLs, isolated nonce, denied content lookup, reload non-retargeting, split private metadata, hidden script-disabled helpers and document-bound USER CSS before earliest inline. Application integration remains separate.');
}catch(error){proof.error=String(error);fs.writeFileSync(path.join(proofRoot,'proof.json'),JSON.stringify(proof,null,2));console.log('Proof: '+path.join(proofRoot,'proof.json'));console.log('Identity proof: '+JSON.stringify(proof));throw error;}
finally{await Promise.allSettled(controllers.map(controller=>controller.close()));for(const tab of tabs)tab.close();if(launched){const p=launched.proc,stopped=p.exitCode!==null||p.signalCode!==null?Promise.resolve():once(p,'exit');await launched.cdp?.send('Browser.close',{},undefined,1000).catch(()=>{});const t=setTimeout(()=>p.kill('SIGKILL'),5000);await stopped;clearTimeout(t);}reviewDb?.close();if(reviewRoot)fs.rmSync(reviewRoot,{recursive:true,force:true});site.closeAllConnections();await new Promise<void>(resolve=>site.close(()=>resolve()));}
