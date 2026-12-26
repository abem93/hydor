// Real private child channel and owned Chromium, with generated data and fixed synthetic list transport.
import assert from 'node:assert/strict';
import {fork} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {once} from 'node:events';
if(process.env.HYDOR_FILTER_IPC_CHILD==='1'){
 const {config}=await import('./config.ts'),{openDb}=await import('./db.ts');
 const {setBrowserDeps,ensureBrowser,killAll}=await import('./browser/session.ts');
 process.once('exit',killAll);
 const {setBrowserSettings}=await import('./browser/settings.ts');
 const {registerFilterControls}=await import('./browser/owned-filter-private.ts');
 const {BROWSING_KEY,AD_FILTER_LISTS}=await import('../shared/browser.ts');
 const {RESOURCES_URL}=await import('../desktop/adblock-lists.cjs');
 const {default:http}=await import('node:http');
 const db=openDb(path.join(config.dataDir,'generated-filter-ipc.db'));
 const deps={db,broadcast(){},toSubscribers(){},sessions:{summary:()=>undefined}}as any;setBrowserDeps(deps);setBrowserSettings(db,{headless:true,blockPrivate:false});registerFilterControls(db);
 let hits=0,fetches=0,shutdownLoads=0,retainedCookie=false;
 const site=http.createServer((req,res)=>{if(req.url==='/shutdown'){shutdownLoads++;if(shutdownLoads>1&&req.headers.cookie?.includes('generatedStopCookie=retained'))retainedCookie=true;res.setHeader('set-cookie','generatedStopCookie=retained; Max-Age=3600; HttpOnly; SameSite=Lax; Path=/');}if(req.url==='/generated-ad.js'){hits++;res.setHeader('content-type','application/javascript');res.end('window.generatedAdRan=true;');}else{res.setHeader('content-type','text/html');res.end('<!doctype html><p>Generated control page</p><script src="/generated-ad.js"></script>');}});
 site.listen(0,'127.0.0.1');await once(site,'listening');const origin='http://127.0.0.1:'+(site.address()as import('node:net').AddressInfo).port;
 const catalog=new Set(AD_FILTER_LISTS.flatMap(list=>list.urls));
 let releaseList!:()=>void,completeUpdate!:()=>void,holdList=true;const listGate=new Promise<void>(resolve=>{releaseList=resolve;}),updateCompleted=new Promise<void>(resolve=>{completeUpdate=resolve;});process.on('message',(message:any)=>{if(message?.type==='fixture-release-list')releaseList();if(message?.type==='fixture-update-completed')completeUpdate();});
 globalThis.fetch=(async value=>{const url=String(value);assert(catalog.has(url)||url===RESOURCES_URL,'Only generated fixed-catalog list requests are permitted');fetches++;if(holdList){holdList=false;process.send!({type:'fixture-update-started'});await listGate;}return new Response(url===RESOURCES_URL?JSON.stringify({scriptlets:[],redirects:[]}):'! Expires: 4 days\n|'+origin+'/generated-ad.js$script\n');})as typeof fetch;
 await new Promise<void>(resolve=>{const resume=(message:any)=>{if(message?.type==='fixture-continue'){process.off('message',resume);resolve();}};process.on('message',resume);process.send!({type:'fixture-controls-ready'});});
 const browser=await ensureBrowser(BROWSING_KEY,config.dataDir,undefined,{empty:true}),host=browser.chromium;
 let stopping=false;const stop=async()=>{if(stopping)return;stopping=true;await browser.close('generated cleanup');await host.close();site.closeAllConnections();await new Promise<void>(resolve=>site.close(()=>resolve()));db.close();if(process.connected)process.disconnect();};
 process.on('SIGTERM',()=>{void stop();});process.on('disconnect',()=>{void stop();});
 assert((host.proc as any).spawnargs.includes('--use-mock-keychain'));assert(!(host.proc as any).spawnargs.includes('--no-sandbox'));
 const normal=await browser.tab(),privateTab=await browser.newTab({private:true});process.send!({type:'fixture-browser-opened'});await updateCompleted;
 assert(await host.refreshOwnedFilters(),'Ordinary owned-browser startup must attach filtering without private startup options');
 await normal.navigate(origin+'/normal');await privateTab.navigate(origin+'/private');
 for(const tab of [normal,privateTab])for(let i=0;;i++){if(await tab.evaluateMain('document.readyState==="complete"')&&host.ownedFilterPage(tab)!.trackers===1)break;assert(i<300,JSON.stringify({url:tab.url,state:await tab.evaluateMain('document.readyState'),page:host.ownedFilterPage(tab),status:host.ownedFilterStatus(),hits}));await new Promise(resolve=>setTimeout(resolve,10));}
 assert.equal(hits,0);
 const savedTotal=()=>{const saved=JSON.parse(fs.readFileSync(path.join(config.dataDir,'browser/adblock/stats.json'),'utf8'));return saved.ads+saved.trackers;};
 const countedBrowser=async()=>{const fresh=await ensureBrowser(BROWSING_KEY,config.dataDir,undefined,{empty:true});assert(await fresh.chromium.refreshOwnedFilters());const tab=await fresh.tab();await tab.navigate(origin+'/shutdown');for(let i=0;;i++){if(fresh.chromium.ownedFilterPage(tab)!.trackers===1)break;assert(i<300,JSON.stringify({url:tab.url,closed:fresh.chromium.closed,page:fresh.chromium.ownedFilterPage(tab),status:fresh.chromium.ownedFilterStatus(),hits,shutdownLoads}));await new Promise(resolve=>setTimeout(resolve,10));}return fresh;};
 process.on('message',async(message:any)=>{
  if(message?.type==='fixture-close'){await browser.close('generated control close');await host.close();process.send!({type:'fixture-closed',fetches});}
  if(message?.type==='fixture-inspect')process.send!({type:'fixture-inspected',closed:host.closed,fetches,statsFile:fs.existsSync(path.join(config.dataDir,'browser/adblock/stats.json'))});
  if(message?.type==='fixture-normal-stop'){
   const fresh=await countedBrowser(),expected=fresh.chromium.ownedFilterSummary()!.total;await(await import('./browser/index.ts')).browser.stop?.(deps);const observed={closed:fresh.closed&&fresh.chromium.closed,persisted:savedTotal(),expected:expected.ads+expected.trackers};
   await fresh.close('generated normal-stop cleanup');await fresh.chromium.close();process.send!({type:'fixture-normal-stopped',...observed});
  }
  if(message?.type==='fixture-exit-guard'){
   const fresh=await countedBrowser(),expected=fresh.chromium.ownedFilterSummary()!.total,before=savedTotal();killAll();const observed={closed:fresh.chromium.closed,before,persisted:savedTotal(),expected:expected.ads+expected.trackers,retainedCookie};
   await fresh.chromium.close();process.send!({type:'fixture-exit-guarded',...observed});
  }
 });
 process.send!({type:'fixture-ready',normal:normal.targetId,private:privateTab.targetId,fetches});
}else{
 assert(process.env.HYDOR_ISOLATED==='1'&&process.env.DATA_DIR?.startsWith('/tmp/'));
 const {createFilterRequests}=createRequire(import.meta.url)(path.resolve('tauri-client/native/filter-requests.cjs'));
 const root=fs.mkdtempSync(path.join(process.platform==='linux'?'/tmp':os.tmpdir(),'hydor-filter-ipc-'));const env:NodeJS.ProcessEnv={...process.env,HYDOR_FILTER_IPC_CHILD:'1',HYDOR_DESKTOP:'mac',HYDOR_DESKTOP_APP:path.join(root,'generated-fixture.app'),HYDOR_DESKTOP_FLAVOR:'tauri',HYDOR_OWNED_BROWSER:'streamed'};
 for(const[key,name]of [['HOME','home'],['DATA_DIR','data'],['CLAUDE_CONFIG_DIR','claude'],['CODEX_HOME','codex'],['TMPDIR','tmp']]){const dir=path.join(root,name);fs.mkdirSync(dir,{mode:0o700});env[key]=dir;}
 const child=fork(fileURLToPath(import.meta.url),[],{env,execArgv:[],stdio:['ignore','pipe','pipe','ipc']});let output='';child.stdout!.on('data',data=>{output=(output+data).slice(-20000);});child.stderr!.on('data',data=>{output=(output+data).slice(-20000);});
 const pending=new Map<string,{resolve:(value:any)=>void;timer:ReturnType<typeof setTimeout>}>();
 const broker=createFilterRequests({current:()=>({child,generation:1,available:true}),send:(peer:any,message:any,done:any)=>peer.send(message,done),reply:(message:any)=>{const p=pending.get(message.id);if(p){pending.delete(message.id);clearTimeout(p.timer);p.resolve(message);}}});
 const events=new Map<string,(value:any)=>void>();child.on('message',(message:any)=>{if(message?.type==='app-answer')broker.answer(child,message);else events.get(message?.type)?.(message);});
 const wait=(type:string)=>new Promise<any>((resolve,reject)=>{const timer=setTimeout(()=>{events.delete(type);reject(Error('Generated filter IPC wait failed: '+type+' '+output));},15000);events.set(type,value=>{events.delete(type);clearTimeout(timer);resolve(value);});});
 const ask=(op:string,payload={})=>new Promise<any>((resolve,reject)=>{const id=crypto.randomUUID(),timer=setTimeout(()=>{pending.delete(id);reject(Error('Generated filter IPC action failed: '+op+' '+output));},15000);pending.set(id,{resolve,timer});broker.request({type:'filter-client-request',id,generation:1,expiresAt:Date.now()+12000,op,payload});});
 try{
  await wait('fixture-controls-ready');assert.equal((await ask('stats')).answer.stats.total.ads,0);assert.equal((await ask('reset')).answer.ok,true);assert.equal(fs.statSync(path.join(env.DATA_DIR!,'browser')).mode&0o077,0,'Reset before the first browser keeps its parent private');const updateStarted=wait('fixture-update-started'),updating=ask('update');await updateStarted;const browserOpened=wait('fixture-browser-opened'),opening=wait('fixture-ready');child.send({type:'fixture-continue'});await browserOpened;child.send({type:'fixture-release-list'});assert.equal((await updating).answer.ok,true);child.send({type:'fixture-update-completed'});const ready=await opening;
  const normal=await ask('page',{target:ready.normal});assert.equal(normal.ok,true,JSON.stringify(normal));assert.equal(normal.answer.page.trackers,1);
  const privatePage=await ask('page',{target:ready.private});assert.equal(privatePage.ok,true);assert.equal(privatePage.answer.page.trackers,1);assert.equal(privatePage.answer.page.siteTotal,0);assert.equal(privatePage.answer.page.since,0);
  const stats=await ask('stats');assert.equal(stats.ok,true);assert.equal(stats.answer.stats.total.trackers,2);assert.equal(stats.answer.stats.sites[0].count,1);
  assert.equal((await ask('page',{target:'foreign'})).ok,false);
  assert.equal((await ask('reset')).answer.ok,true);assert.equal((await ask('stats')).answer.stats.total.trackers,0);assert.equal((await ask('page',{target:ready.normal})).answer.page.trackers,1);
  const closing=wait('fixture-closed');child.send({type:'fixture-close'});await closing;
  assert.equal((await ask('stats')).answer.stats.total.trackers,0);assert.equal((await ask('update')).answer.ok,true);
  const inspected=wait('fixture-inspected');child.send({type:'fixture-inspect'});const report=await inspected;assert(report.closed);assert(report.statsFile);assert(report.fetches>ready.fetches);
  const normalStopping=wait('fixture-normal-stopped');child.send({type:'fixture-normal-stop'});const normalStop=await normalStopping;
  const exiting=wait('fixture-exit-guarded');child.send({type:'fixture-exit-guard'});const exitGuard=await exiting;
  assert.deepEqual({normalClosed:normalStop.closed,normalPersisted:normalStop.persisted,normalExpected:normalStop.expected,exitClosed:exitGuard.closed,exitBefore:exitGuard.before,exitPersisted:exitGuard.persisted,exitExpected:exitGuard.expected},{normalClosed:true,normalPersisted:1,normalExpected:1,exitClosed:true,exitBefore:1,exitPersisted:2,exitExpected:2},'Actual feature stop and synchronous exit guard preserve pending real-browser counters before asynchronous fixture cleanup');assert.equal(exitGuard.retainedCookie,true,'Generated persistent cookie survives actual graceful browser-process shutdown and restart');
  fs.writeFileSync(path.join(root,'proof.json'),JSON.stringify({genuinePrivateIPC:true,normalProfileCookieRetainedAfterFeatureStop:true,normalFeatureStopClosesOwnedBrowser:true,normalFeatureStopFlushesPendingStats:true,exitGuardFlushesSynchronously:true,ordinaryBrowserStartupFiltering:true,openedDuringIdleListUpdate:true,existingNormalPrivateFramesFiltered:true,privateStartupOptionsUsed:false,fixedCatalogSyntheticFetchOnly:true,firstIdleResetPreservesBrowserRoot:true,realBrowserRegistry:true,realNormalPrivateBlocking:true,privateSinceAndSiteTotalZero:true,resetDurableWithoutClearingPageCounts:true,idleMetadataAndExplicitUpdateWithoutBrowser:true,generatedDataOnly:true,realKeychainUsed:false,nativeWindowAcceptance:false},null,2));
  console.log('Proof: '+path.join(root,'proof.json'));console.log('PASS genuine private filtering IPC: real registry and normal/private Chromium counters, protected target refusal, durable reset with retained page counts, idle metadata/update without relaunch. Native WebKit UI acceptance is separate.');
 }finally{
  broker.reset();for(const p of pending.values())clearTimeout(p.timer);pending.clear();
  if(child.exitCode===null&&child.signalCode===null){const stopped=once(child,'exit');child.kill('SIGTERM');const timer=setTimeout(()=>child.kill('SIGKILL'),8000);await stopped;clearTimeout(timer);}
 }
}
