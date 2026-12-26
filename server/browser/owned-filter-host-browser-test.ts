// Actual backend lifecycle in a genuine IPC child and scratch Chromium. No native-vault or installed-app acceptance.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {fork} from 'node:child_process';
import {once} from 'node:events';
import {BROWSING_KEY, BROWSING_PROFILE} from '../../shared/browser.ts';
import {config} from '../config.ts';
import {openDb} from '../db.ts';
import type {Deps} from '../features/types.ts';
import {pickRunnableChrome} from './chrome.ts';
import {Chromium, setBrowserDeps, type SessionBrowser} from './session.ts';
import {setBrowserSettings} from './settings.ts';
import {OWNED_FILTER_HELPER_ID} from './owned-filter-resource.ts';
import type {Tab} from './tab.ts';
import {OwnedAdblockEngine} from './owned-adblock-engine.ts';
import {AD_FILTER_LISTS} from '../../shared/browser.ts';
import {RESOURCES_URL} from '../../desktop/adblock-lists.cjs';
import {setBrowsingPrefs} from './browsing.ts';
import {gzipSync,brotliCompressSync} from 'node:zlib';
import type {Policy} from './guard.ts';
assert(process.env.HYDOR_ISOLATED === '1' && process.env.DATA_DIR?.startsWith('/tmp/'));
const pause = () => new Promise(resolve => setTimeout(resolve, 10));
async function childRun() {
  assert.equal(process.connected, true, 'Backend ownership uses an actual IPC channel');
  process.env.HYDOR_DESKTOP_FLAVOR = 'tauri';process.env.HYDOR_OWNED_BROWSER = 'streamed';
  const db = openDb(path.join(config.dataDir, 'generated-helper-host.db'));
  setBrowserDeps({db} as Deps);setBrowserSettings(db, {headless:true,blockPrivate:false});
  const pendingBodies=new Set<http.ServerResponse>();
  const hits=new Map<string,number>();let deniedHits=0,deniedOrigin='';const deniedSite=http.createServer((_req,res)=>{deniedHits++;res.setHeader('content-type','application/javascript');res.end('window.generatedDenied=true;');});
  const site = http.createServer((req,res) => {
    res.setHeader('content-type','text/html');res.setHeader('cache-control','no-store');
    if(req.url==='/normal')res.setHeader('Set-Cookie','generatedRealm=normal; SameSite=Lax; Path=/');
    if(req.url==='/private')res.setHeader('Set-Cookie','generatedRealm=private; SameSite=Lax; Path=/');
    const route=new URL(req.url??'/', 'http://generated.invalid').pathname;
    hits.set(route,(hits.get(route)??0)+1);
    if(route==='/network-blocked.js'||route==='/network-surrogate.js'||route==='/network-ordinary.js'){res.setHeader('content-type','application/javascript');res.end(route==='/network-ordinary.js'?'window.generatedOrdinary=true;':'window.generatedOriginal=true;');return;}
    if(route==='/network-pixel'||route==='/network-surrogate.gif'){res.setHeader('content-type','image/gif');res.end(Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','base64'));return;}
    if(route==='/network-csp-race'){res.setHeader('content-security-policy',"img-src 'none'");res.write('<!doctype html><p>Generated pending response</p>');pendingBodies.add(res);res.once('close',()=>pendingBodies.delete(res));return;}
    if(route.startsWith('/network-csp')){res.setHeader('content-security-policy',"img-src 'none'");res.setHeader('set-cookie','generatedNetworkCsp=kept; SameSite=Lax; Path=/');let body=Buffer.from('<!doctype html><script>window.generatedCspRan=true;</script><p>CSP body</p><img src="/network-pixel">');if(route.endsWith('-gzip')){body=gzipSync(body);res.setHeader('content-encoding','gzip');}if(route.endsWith('-br')){body=brotliCompressSync(body);res.setHeader('content-encoding','br');}res.end(body);return;}
    if(route==='/runtime-page'){res.setHeader('content-security-policy',"script-src 'nonce-fixture' 'strict-dynamic'; require-trusted-types-for 'script'");res.end('<!doctype html><style>.runtime-generic,.runtime-procedural,.runtime-later{display:block!important}</style><div id="runtime-generic" class="runtime-generic">Generated generic</div><div id="runtime-procedural" class="runtime-procedural">Generated Sponsored content</div><div id="runtime-remove" class="runtime-remove">Generated removal</div>');return;}
    if(route==='/network-page'){res.end('<!doctype html><script src="/network-blocked.js"></script><script src="/network-surrogate.js"></script><script src="/network-ordinary.js"></script><iframe src="/network-frame"></iframe><img id="replacement" src="/network-surrogate.gif">');return;}
    if(route==='/network-guard'||route==='/network-guard-child'){const address=site.address(),port=address&&typeof address==='object'?address.port:0,child=route==='/network-guard'?'<iframe src="http://localhost:'+port+'/network-guard-child"></iframe>':'';res.end('<!doctype html><script src="'+deniedOrigin+'/guard.js"></script><script src="/network-ordinary.js"></script>'+child);return;}

    if(route.startsWith('/automatic')){
      res.setHeader('content-security-policy',"script-src 'nonce-fixture' 'strict-dynamic'; require-trusted-types-for 'script'");
      const leaf='<!doctype html><html><head><style>.automatic-ad{display:block!important}</style></head><body><p class="automatic-ad">Generated automatic ad</p><script nonce="fixture">window.generatedEarlyAutomatic={marker:window.generatedHostFilter,style:getComputedStyle(document.querySelector(".automatic-ad")).display};</script><script nonce="fixture">debugger;window.generatedAfterDebugger=true;</script></body></html>';
      const address=site.address(),port=address&&typeof address==='object'?address.port:0;
      const children=route==='/automatic-siblings'?'<iframe src="/automatic-leaf"></iframe><iframe src="/automatic-leaf"></iframe>':route==='/automatic-cross'?'<iframe src="http://localhost:'+port+'/automatic-middle"></iframe>':route==='/automatic-middle'?'<iframe src="/automatic-leaf"></iframe>':route==='/automatic-sandbox'?'<iframe sandbox="allow-scripts" src="/automatic-leaf"></iframe>':route==='/automatic-srcdoc'?'<iframe srcdoc="'+leaf.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')+'"></iframe>':'';
      res.end(leaf.replace('</body>',children+'</body>'));return;
    }
    res.end('<!doctype html><style>#fixture{display:block!important}</style><p id="fixture">Generated backend helper page</p>');
  });
  let engine:Chromium|undefined;
  const disconnected = () => {void Promise.resolve(engine?.close(true)).finally(()=>process.exit(1));};
  process.once('disconnect',disconnected);
  try {
    deniedSite.listen(0,'127.0.0.1');await once(deniedSite,'listening');deniedOrigin='http://127.0.0.1:'+(deniedSite.address()as import('node:net').AddressInfo).port;
    site.listen(0,'127.0.0.1');await once(site,'listening');const origin='http://127.0.0.1:'+(site.address()as import('node:net').AddressInfo).port;
    const networkRules=[origin,origin.replace('127.0.0.1','localhost')].flatMap(base=>[ '|'+base+'/network-blocked.js$script','|'+base+'/network-frame$subdocument','|'+base+'/network-surrogate.js$script,redirect=noop.js','|'+base+'/network-surrogate.gif$image,redirect=1x1.gif',"|"+base+"/network-csp$csp=script-src 'none'"] ).join('\n');
    const allowedLists=new Set(AD_FILTER_LISTS.flatMap(list=>list.urls));let filterDownloads=0,offlineLists=false,pauseList:(()=>void)|undefined,abortedList=false;
    const filterOptions={dir:path.join(config.dataDir,'generated-effect-lists'),fetch:(async (url,init={})=>{
      const address=String(url);assert(address===RESOURCES_URL||allowedLists.has(address),'Generated list responses never leave the fixed catalog');filterDownloads++;if(offlineLists)throw Error('Generated offline lists');if(pauseList){const started=pauseList;pauseList=undefined;started();await new Promise<never>((_,reject)=>init.signal!.addEventListener('abort',()=>{abortedList=true;reject(init.signal!.reason);},{once:true}));}
      return new Response(address===RESOURCES_URL?JSON.stringify({scriptlets:[{name:'generated-host.js',aliases:[],dependencies:[],body:'function generatedHost(value){globalThis.generatedHostFilter=value;globalThis.generatedHostCount=(globalThis.generatedHostCount||0)+1;}'}],redirects:[{name:'noop.js',aliases:[],contentType:'application/javascript',body:'window.generatedSurrogate=true;'},{name:'1x1.gif',aliases:[],contentType:'image/gif;base64',body:'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'}]}):'! Expires: 4 days\n127.0.0.1,localhost##.automatic-ad\n127.0.0.1,localhost##+js(generated-host, ready50%)\n##.runtime-generic\n##.runtime-later\n##.runtime-pending-generic\n##.runtime-after-worker\n##.runtime-batch-tail\n##.runtime-budget-tail\n127.0.0.1,localhost##div.runtime-procedural:has-text(Generated Sponsored)\n127.0.0.1,localhost##.runtime-remove:remove()\n'+networkRules);
    }) as typeof fetch};
    const chrome=pickRunnableChrome('');assert(chrome,'Actual Chromium is required');await assert.rejects(Chromium.start('generated-filter-task',chrome,true,filterOptions),/requires the owned browsing host/);engine=await Chromium.start(BROWSING_PROFILE,chrome,true,filterOptions);
    assert(await engine.refreshOwnedFilters());assert(filterDownloads>0,'The backend constructs and builds its own engine');
    const restartMarker=path.join(engine.dir,'generated-filter-restart-marker');fs.writeFileSync(restartMarker,'generated restart state');let updateStarted!:()=>void;const updateBegan=new Promise<void>(resolve=>{updateStarted=resolve;});pauseList=updateStarted;const pendingUpdate=engine.refreshOwnedFilters(true);await updateBegan;await engine.close();assert.equal(await pendingUpdate,false);assert(abortedList,'Closing the browser aborts its pending list request');const beforeRestart=filterDownloads;offlineLists=true;engine=await Chromium.start(BROWSING_PROFILE,chrome,true,filterOptions);assert(await engine.refreshOwnedFilters());assert.equal(filterDownloads,beforeRestart,'A clean browser restart uses the matching offline cache');assert.equal(fs.readFileSync(restartMarker,'utf8'),'generated restart state');offlineLists=false;
    const host=engine,proc=host.proc as unknown as import('node:child_process').ChildProcess;
    const diagnosticHelpers=(host as any).filterHelpers,originalFatal=diagnosticHelpers.options.fatal;diagnosticHelpers.options.fatal=(error:Error)=>{console.error('Generated filter fault:',error);originalFatal(error);};
    assert(proc.spawnargs.includes('--use-mock-keychain'));assert(proc.spawnargs.includes('--password-store=basic'));assert(!proc.spawnargs.includes('--no-sandbox'));assert.equal(host.ownedZoom,true);
    const proof:Record<string,unknown>={browser:await host.cdp.send('Browser.getVersion'),generatedDataOnly:true,genuineBackendIPC:true,realKeychainUsed:false,protectedVaultAcceptance:false,defaultApplicationNetworkFilteringEnabled:false,privateStartupNetworkFilteringEnabled:true,automaticProductionConfigurationEnabled:false,documentEffectEngineConfigured:true};
    const extensions=await host.cdp.send('Extensions.getExtensions');assert.equal(extensions.extensions.length,1);assert.equal(extensions.extensions[0].id,OWNED_FILTER_HELPER_ID);assert.equal(host.ownedExtensionId(OWNED_FILTER_HELPER_ID),undefined);
    assert.equal(host.tabs.size,0,'The eagerly initialized helper is never adopted as a session tab');
    const ownerFor=(key:string,backend:Chromium=host,policy:Policy={blockPrivate:false,allow:[],block:[],local:[]})=>{
      const owner={key,chromium:backend,takeovers:0,driver:'user',closed:false,pendingTabs:0,privateOpening:0,privateCtx:undefined as string|undefined,tabs:[] as Tab[],
        policy:()=>policy,viewportFor:()=>({w:1000,h:700}),changed:()=>{},dialog:()=>{},newId:()=>1,forget:()=>{},opening:()=>0,
        adopt:(tab:Tab)=>owner.tabs.push(tab),tabGone:(tab:Tab)=>{owner.tabs=owner.tabs.filter(t=>t!==tab);}};
      return owner as unknown as SessionBrowser;
    };
    const loaded=async(tab:Tab,route:string,base=origin)=>{
      await tab.s.send('Page.navigate',{url:base+route});
      for(let i=0;i<300;i++){if(await tab.evaluate<boolean>(`location.href===${JSON.stringify(base+route)}&&document.readyState==='complete'`).catch(()=>false))return;await pause();}
      const state=await tab.evaluate('({url:location.href,ready:document.readyState})').catch(error=>({error:String(error)}));
      assert.fail('The generated backend page did not finish: '+JSON.stringify({route,base,closed:host.closed,state}));
    };
    const scopeFor=async(tab:Tab)=>{
      const frame=(await tab.s.send('Page.getFrameTree')).frameTree.frame.id;
      for(let i=0;i<300;i++){const scope=tab.filterFrames?.scope(frame);if(scope)return scope;await pause();}
      throw new Error('The actual backend frame registry did not expose the fixed helper world');
    };
    const rootLoss=process.env.HYDOR_TEST_FILTER_ROOT_LOSS_MODE;
    if(rootLoss==='normal'||rootLoss==='private'){
      const privateMode=rootLoss==='private',lostHost=host,lostOwner=ownerFor(BROWSING_KEY,lostHost),lostContext=privateMode?await lostHost.privateContext(lostOwner):undefined,lostTab=await lostHost.newTab(lostOwner,lostContext);
      const waitLossRuntime=async(tab:Tab,expression:string)=>{for(let i=0;i<300;i++){if(await tab.evaluateMain<boolean>(expression))return;await pause();}assert.fail('Generated root-loss page runtime was not ready');};
      await loaded(lostTab,'/runtime-page');await waitLossRuntime(lostTab,`getComputedStyle(document.getElementById('runtime-generic')).display==='none'`);await lostHost.settleOwnedEffects(lostTab);
      const docs=await lostHost.filterDocuments(lostTab),scope=await scopeFor(lostTab),binding=await docs.bind(scope),lostProc=lostHost.proc as unknown as import('node:child_process').ChildProcess;
      const retained=path.join(lostHost.dir,'generated-root-loss-marker');fs.writeFileSync(retained,'generated persistent root-loss profile');
      const {targetInfos}=await lostHost.cdp.send('Target.getTargets');const helpers=targetInfos.filter((target:any)=>target.url==='chrome-extension://'+OWNED_FILTER_HELPER_ID+'/helper.html'&&(!privateMode||target.browserContextId===lostContext));
      assert.equal(helpers.length,1,'Select exactly the actual normal/private helper root');
      let taken!:()=>void,release!:()=>void,held=false;const acquired=new Promise<void>(resolve=>{taken=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),before=lostHost.cdp.send.bind(lostHost.cdp);
      lostHost.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
        const result=await before(method,params,session,timeout),jobs=result.result?.value?.jobs;
        if(!held&&method==='Runtime.evaluate'&&String(params.expression).includes('take-runtime-features')&&Array.isArray(jobs)&&jobs.some((job:any)=>job.values?.ids?.includes('root-loss-pending'))){held=true;taken();await gate;}return result;
      })as typeof lostHost.cdp.send;
      try{
        await lostTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='root-loss-pending';node.className='runtime-pending-generic';document.body.append(node);})()`);await acquired;
        const closed=await lostHost.cdp.send('Target.closeTarget',{targetId:helpers[0].targetId});assert.notEqual(closed.success,false);
        for(let i=0;!lostHost.closed;i++){assert(i<300,'Actual helper target loss must retire its owned browser');await pause();}
        release();await lostHost.close();assert.throws(()=>process.kill(lostProc.pid!,0),{code:'ESRCH'});
        assert.equal(fs.readFileSync(retained,'utf8'),'generated persistent root-loss profile');
        await assert.rejects(docs.insertStyle(binding,'body{display:none!important}'),/closed|document changed|stopped|Unknown filter document binding/);
        await assert.rejects(lostHost.filterDocuments(lostTab),/unavailable|changed/);const downloadsAfterLoss=filterDownloads;assert.equal(await lostHost.refreshOwnedFilters(),false);assert.equal(filterDownloads,downloadsAfterLoss);
        proof.nativeHelperRootLossCases=[{privateMode,actualRootTargetDestroyed:true,heldOriginalNativeFeatureAcknowledgement:true,ownedProcessExited:true,staleDocumentCapabilityRefused:true,lateFilterRefreshRefused:true,persistentProfileRetained:true}];
      }finally{release();lostHost.cdp.send=before;await lostHost.close();}
      await new Promise<void>((resolve,reject)=>process.send!({kind:'filter-host-proof',proof},error=>error?reject(error):resolve()));return;
    }
    const foreignEngine=new OwnedAdblockEngine({dir:path.join(config.dataDir,'generated-foreign-filter')});await assert.rejects(host.configureOwnedEffects(foreignEngine),/unavailable/);await foreignEngine.close();proof.foreignEngineOverrideRefused=true;
    assert(host.ownedFilterStatus()!.ids.includes('easylist-cookies'));setBrowsingPrefs(db,{cookieBanners:false});assert(await host.refreshOwnedFilters());assert(!host.ownedFilterStatus()!.ids.includes('easylist-cookies'));setBrowsingPrefs(db,{cookieBanners:true});assert(await host.refreshOwnedFilters());assert(host.ownedFilterStatus()!.ids.includes('easylist-cookies'));proof.managedListSelectionFollowsPrefs=true;proof.backendOwnsFilterEngine=true;proof.privateStartupOptionUsed=true;proof.nativeBrowserRestartUsesOfflineCache=true;proof.pendingRefreshAbortedOnClose=true;proof.gracefulRestartPreservesProfile=true;proof.otherProfileStartupRefused=true;
    const automaticOwner=ownerFor(BROWSING_KEY),automatic=await host.newTab(automaticOwner,undefined);await loaded(automatic,'/automatic');await host.settleOwnedEffects(automatic);
    assert.deepEqual(await automatic.evaluateMain('window.generatedEarlyAutomatic'),{marker:'ready50%',style:'none'});assert.equal(await automatic.evaluateMain('window.generatedAfterDebugger'),true);
    assert.equal(await automatic.evaluateMain('window.generatedHostCount'),1);const beforeForce=filterDownloads;assert(await host.refreshOwnedFilters(true));assert(filterDownloads>beforeForce);assert.equal(await automatic.evaluateMain('window.generatedHostCount'),1);proof.forcedListRefreshDoesNotReplayScripts=true;await host.sleepTab(automatic);await host.wakeTab(automaticOwner,automatic);await host.settleOwnedEffects(automatic);
    assert.equal(await automatic.evaluateMain('window.generatedHostCount'),1);assert.equal(await automatic.evaluate('getComputedStyle(document.querySelector(".automatic-ad")).display'),'none');
    proof.automaticDocumentStartEffects=true;proof.automaticNormalWakeRestoresStylesWithoutScriptReplay=true;proof.pageDebuggerStatementDoesNotStall=true;
    await host.closeTab(automatic);assert(!host.closed);assert.equal(host.tabs.size,0);
    const automaticFrames:Record<string,unknown>[]=[];
    for(const privateMode of [false,true])for(const scenario of [{route:'/automatic-siblings',count:3},{route:'/automatic-cross',count:3},{route:'/automatic-srcdoc',count:2},{route:'/automatic-sandbox',count:2}]){
      const owner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(owner):undefined,tab=await host.newTab(owner,ctx);await loaded(tab,scenario.route);await host.settleOwnedEffects(tab);
      const scopes=tab.filterFrames!.scopes();assert.equal(scopes.length,scenario.count,JSON.stringify({privateMode,...scenario}));const sessions=new Set(scopes.map(scope=>scope.session));
      if(scenario.route==='/automatic-cross')assert(sessions.size>=2,'The actual backend exercises cross-process frame preparation');
      if(scenario.route==='/automatic-siblings')assert.equal(sessions.size,1);
      for(const scope of scopes){assert(scope.mainWorld);const result=await scope.session.send('Runtime.evaluate',{uniqueContextId:scope.mainWorld.uniqueId,expression:'({early:window.generatedEarlyAutomatic,afterDebugger:window.generatedAfterDebugger,count:window.generatedHostCount})',returnByValue:true});assert.deepEqual(result.result.value,{early:{marker:'ready50%',style:'none'},afterDebugger:true,count:1},JSON.stringify({privateMode,...scenario}));}
      automaticFrames.push({private:privateMode,route:scenario.route,frames:scopes.length,nativeSessions:sessions.size,allEarliestScriptsObservedEffects:true});
      if(ctx){owner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(tab);assert(!host.closed);
    }
    proof.automaticEarlyFrameCases=automaticFrames;
    const policyCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const owner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(owner):undefined,tab=await host.newTab(owner,ctx);await loaded(tab,'/automatic-cross');await host.settleOwnedEffects(tab);
      let policyStage=0;const check=async(expected:string)=>{const stage=++policyStage,scopes=tab.filterFrames!.scopes();assert.equal(scopes.length,3,'Policy checks retain all native frames');for(const scope of scopes){const result=await scope.session.send('Runtime.evaluate',{uniqueContextId:scope.mainWorld!.uniqueId,expression:'({style:getComputedStyle(document.querySelector(".automatic-ad")).display,count:window.generatedHostCount})',returnByValue:true});assert.deepEqual(result.result.value,{style:expected,count:1},JSON.stringify({privateMode,stage,frame:scope.context.frameId}));}};
      setBrowsingPrefs(db,{adblock:false});await host.refreshOwnedFilters();await check('block');
      setBrowsingPrefs(db,{adblock:true,allowAds:['127.0.0.1']});await host.refreshOwnedFilters();await check('block');
      const allowedTab=await host.newTab(owner,ctx);await loaded(allowedTab,'/automatic');await host.settleOwnedEffects(allowedTab);assert.equal(await allowedTab.evaluateMain('window.generatedHostCount'),undefined);assert.equal(await allowedTab.evaluate('getComputedStyle(document.querySelector(".automatic-ad")).display'),'block');await host.closeTab(allowedTab);
      setBrowsingPrefs(db,{allowAds:['localhost']});await host.refreshOwnedFilters();await check('none');
      setBrowsingPrefs(db,{allowAds:[]});await host.refreshOwnedFilters();await check('none');
      setBrowsingPrefs(db,{allowAds:['127.0.0.1']});const allowing=host.refreshOwnedFilters();setBrowsingPrefs(db,{allowAds:[]});const blocking=host.refreshOwnedFilters();await Promise.all([allowing,blocking]);await check('none');
      if(!ctx){await host.sleepTab(tab);setBrowsingPrefs(db,{adblock:false});await host.refreshOwnedFilters();await host.wakeTab(owner,tab);await host.settleOwnedEffects(tab);await check('block');setBrowsingPrefs(db,{adblock:true});await host.refreshOwnedFilters();await check('none');}
      policyCases.push({private:privateMode,disableRemovesStyles:true,topSiteAllowanceCoversCrossOriginFrames:true,allowedNewDocumentHasNoScriptEffect:true,childHostAllowanceDoesNotExemptTopSite:true,reenableDoesNotReplayScripts:true,rapidChangesUseLatestPolicy:true,frozenPolicyChange:!privateMode});
      if(ctx){owner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(tab);assert(!host.closed);
    }
    proof.documentPolicyCases=policyCases;
    const networkCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const owner=ownerFor(BROWSING_KEY,host,{blockPrivate:true,allow:[],block:['127.0.0.1','localhost'],local:[]}),ctx=privateMode?await host.privateContext(owner):undefined,tab=await host.newTab(owner,ctx),base=privateMode?origin.replace('127.0.0.1','localhost'):origin,before=host.ownedFilterSummary()!;
      await loaded(tab,'/network-page',base);assert.equal(await tab.evaluateMain('window.generatedOriginal'),undefined);assert.equal(await tab.evaluateMain('window.generatedOrdinary'),true);assert.equal(await tab.evaluateMain('window.generatedSurrogate'),true);assert(await tab.evaluate('document.getElementById("replacement").complete&&document.getElementById("replacement").naturalWidth===1'));
      for(const path of ['/network-blocked.js','/network-surrogate.js','/network-frame','/network-surrogate.gif'])assert.equal(hits.get(path)??0,0,'Blocked resources never reach the generated server');const page=host.ownedFilterPage(tab)!;assert.equal(page.ads+page.trackers,4);assert(page.hosts.length>0);
      const after=host.ownedFilterSummary()!;assert.equal(after.total.ads+after.total.trackers-before.total.ads-before.total.trackers,4);if(privateMode){assert.equal(page.siteTotal,0);assert.deepEqual(after.hosts,before.hosts);assert.deepEqual(after.sites,before.sites);assert(page.hosts.some(row=>row.host==='localhost'));}
      for(const suffix of ['','-gzip','-br']){const fresh=await host.newTab(owner,ctx);await loaded(fresh,'/network-csp'+suffix,base);assert.equal(await fresh.evaluateMain('window.generatedCspRan'),undefined);assert.equal(hits.get('/network-pixel')??0,0);assert((await fresh.evaluate<string>('document.cookie')).includes('generatedNetworkCsp=kept'));await host.closeTab(fresh);}
      networkCases.push({private:privateMode,blockedBeforeServer:true,scriptAndBinarySurrogates:true,firstNavigationCspAndCompressedBodies:true,originalPolicyAndCookieRetained:true,privateTotalsOnly:privateMode,personalBrowsingRetainsUnrestrictedPolicy:true});
      if(ctx){owner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(tab);assert(!host.closed);
    }
    const task=ownerFor('generated-network-review',host,{blockPrivate:false,allow:[],block:['127.0.0.1:'+new URL(deniedOrigin).port],local:[]}),guarded=await host.newTab(task,undefined);setBrowsingPrefs(db,{allowAds:['127.0.0.1']});await host.refreshOwnedFilters();await loaded(guarded,'/network-guard');assert.equal(deniedHits,0);assert.equal(await guarded.evaluateMain('window.generatedDenied'),undefined);assert(guarded.blocked.filter(row=>row.why.includes('blocked sites')).length>=2);assert(new Set(guarded.filterFrames!.scopes().map(scope=>scope.session)).size>=2,'Guarded cross-origin child uses its native renderer session');setBrowsingPrefs(db,{allowAds:[]});await host.refreshOwnedFilters();await host.guardTab(guarded);await loaded(guarded,'/network-csp');assert.equal(await guarded.evaluateMain('window.generatedCspRan'),undefined);await host.closeTab(guarded);proof.nativeNetworkCases=networkCases;proof.adAllowanceCannotBypassTaskApproval=true;proof.crossProcessChildRetainsTaskApproval=true;proof.guardReconfigurationRetainsResponseInterception=true;

    const raceOwner=ownerFor(BROWSING_KEY),raceTab=await host.newTab(raceOwner,undefined),raceUrl=origin+'/network-csp-race';let raceId:string|undefined,raceSession:string|undefined,stream:string|undefined,taken!:()=>void,aborted!:()=>void,attemptedFulfill=0,closeAcks=0,abortAcks=0;
    const acquired=new Promise<void>(resolve=>{taken=resolve;}),canceled=new Promise<void>(resolve=>{aborted=resolve;}),sendBeforeRace=host.cdp.send.bind(host.cdp),offPause=host.cdp.on('Fetch.requestPaused',(p,sid)=>{if(p.request.url===raceUrl&&p.responseStatusCode!==undefined){raceId=p.requestId;raceSession=sid;}});
    host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
      const own=params.requestId===raceId&&session===raceSession&&raceId!==undefined;if(own&&method==='Fetch.fulfillRequest')attemptedFulfill++;
      const reply=await sendBeforeRace(method,params,session,timeout);
      if(own&&method==='Fetch.takeResponseBodyAsStream'){assert.equal(typeof reply.stream,'string');stream=reply.stream;taken();}
      if(method==='IO.close'&&params.handle===stream&&stream!==undefined)closeAcks++;
      if(own&&method==='Fetch.failRequest'){assert.equal(params.errorReason,'Aborted');abortAcks++;aborted();}return reply;
    }) as typeof host.cdp.send;
    try {const navigating=raceTab.s.send('Page.navigate',{url:raceUrl});await acquired;setBrowsingPrefs(db,{adblock:false});await host.refreshOwnedFilters();for(const response of pendingBodies)if(!response.destroyed)response.end('<p>Generated end</p>');await canceled;await navigating;assert.equal(attemptedFulfill,0);assert.equal(closeAcks,1);assert.equal(abortAcks,1);assert(!host.closed);process.kill(proc.pid!,0);setBrowsingPrefs(db,{adblock:true});await host.refreshOwnedFilters();await loaded(raceTab,'/network-page');assert.equal(await raceTab.evaluateMain('window.generatedSurrogate'),true);}
    finally {host.cdp.send=sendBeforeRace;offPause();await host.closeTab(raceTab);}
    proof.policyChangeAfterStreamAcquisitionCancelsOnlyRequest=true;
    const keeperOwner=ownerFor(BROWSING_KEY),keeper=await host.newTab(keeperOwner,undefined);await loaded(keeper,'/automatic');const keeperLoader=keeper.loaderId,closureCases:Record<string,unknown>[]=[];
    for(const kind of ['normal-tab','private-tab','private-context']){
      const closingOwner=ownerFor(BROWSING_KEY),ctx=kind==='normal-tab'?undefined:await host.privateContext(closingOwner),closingTab=await host.newTab(closingOwner,ctx),closingUrl=origin+'/network-csp-race?closing='+kind;let closingId:string|undefined,closingSession:string|undefined,closingStream:string|undefined,streamReady!:()=>void,cleanupDone!:()=>void,closeAcks=0,abortAcks=0,fulfills=0;const destructions:{closeAcks:number;abortAcks:number}[]=[];
      const streamAcquired=new Promise<void>(resolve=>{streamReady=resolve;}),cleanupFinished=new Promise<void>(resolve=>{cleanupDone=resolve;}),sendBeforeClose=host.cdp.send.bind(host.cdp),offClosing=host.cdp.on('Fetch.requestPaused',(p,sid)=>{if(p.request.url===closingUrl&&p.responseStatusCode!==undefined){closingId=p.requestId;closingSession=sid;}});
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
        const own=closingId!==undefined&&params.requestId===closingId&&session===closingSession;
        if(own&&method==='Fetch.fulfillRequest')fulfills++;
        if(method==='Target.closeTarget'&&params.targetId===closingTab.liveId||method==='Target.disposeBrowserContext'&&ctx!==undefined&&params.browserContextId===ctx)destructions.push({closeAcks,abortAcks});
        try {const reply=await sendBeforeClose(method,params,session,timeout);if(own&&method==='Fetch.takeResponseBodyAsStream'){assert.equal(typeof reply.stream,'string');closingStream=reply.stream;streamReady();}if(method==='IO.close'&&params.handle===closingStream&&closingStream!==undefined)closeAcks++;if(own&&method==='Fetch.failRequest'){assert.equal(params.errorReason,'Aborted');abortAcks++;}return reply;}
        finally {if(method==='IO.close'&&params.handle===closingStream&&closingStream!==undefined)cleanupDone();}
      }) as typeof host.cdp.send;
      try {const navigating=closingTab.s.send('Page.navigate',{url:closingUrl});void navigating.catch(()=>{});await streamAcquired;if(kind==='private-context'){closingOwner.privateCtx=undefined;await host.disposeContext(ctx!);}else await host.closeTab(closingTab);for(const response of pendingBodies)if(!response.destroyed)response.end('<p>Closed target end</p>');await cleanupFinished;await Promise.allSettled([navigating]);const alive=await keeper.evaluate<boolean>('document.readyState==="complete"').catch(()=>false);assert.equal(!host.closed&&alive,true,'Closing one tab must keep the owned browser alive');assert.equal(keeper.loaderId,keeperLoader);assert.equal(await keeper.evaluateMain('window.generatedHostCount'),1);assert.equal(closeAcks,1);assert.equal(abortAcks,1);assert.equal(fulfills,0);assert(destructions.length>0);assert(destructions.every(row=>row.closeAcks===1&&row.abortAcks===1),'Native destruction follows confirmed response cleanup');closureCases.push({kind,closeAcks,abortAcks,fulfills,keeperSameDocument:true,cleanupBeforeNativeDestruction:true});}
      finally {host.cdp.send=sendBeforeClose;offClosing();if(ctx){closingOwner.privateCtx=undefined;await host.disposeContext(ctx);}}
    }
    await host.closeTab(keeper);proof.managedStreamClosureCases=closureCases;
    const commitKeeperOwner=ownerFor(BROWSING_KEY),commitKeeper=await host.newTab(commitKeeperOwner,undefined);await loaded(commitKeeper,'/automatic');const commitKeeperLoader=commitKeeper.loaderId,completionCases:Record<string,unknown>[]=[];
    for(const kind of ['normal-tab','private-tab','private-context','closed-owner','closed-private-context']){
      const commitOwner=ownerFor(BROWSING_KEY),ctx=kind.includes('private')?await host.privateContext(commitOwner):undefined,commitTab=await host.newTab(commitOwner,ctx),commitUrl=origin+'/network-csp?closing=committed-'+kind;let commitId:string|undefined,commitSession:string|undefined,acknowledged!:()=>void,releaseAck!:()=>void,fulfillAcks=0,commitAborts=0,delivered=false;const destructions:boolean[]=[];
      const nativeAcknowledged=new Promise<void>(resolve=>{acknowledged=resolve;}),ackGate=new Promise<void>(resolve=>{releaseAck=resolve;}),sendBeforeCommit=host.cdp.send.bind(host.cdp),offCommit=host.cdp.on('Fetch.requestPaused',(p,sid)=>{if(p.request.url===commitUrl&&p.responseStatusCode!==undefined){commitId=p.requestId;commitSession=sid;}});
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
        if(method==='Target.closeTarget'&&params.targetId===commitTab.liveId||method==='Target.disposeBrowserContext'&&ctx!==undefined&&params.browserContextId===ctx)destructions.push(delivered);
        const own=commitId!==undefined&&params.requestId===commitId&&session===commitSession;if(own&&method==='Fetch.failRequest')commitAborts++;const reply=await sendBeforeCommit(method,params,session,timeout);
        if(own&&method==='Fetch.fulfillRequest'){fulfillAcks++;acknowledged();await ackGate;delivered=true;}return reply;
      }) as typeof host.cdp.send;
      try {const navigating=commitTab.s.send('Page.navigate',{url:commitUrl});void navigating.catch(()=>{});await nativeAcknowledged;if(kind.startsWith('closed-'))commitOwner.closed=true;let closing:Promise<void>;if(kind.endsWith('context')){commitOwner.privateCtx=undefined;closing=host.disposeContext(ctx!);}else closing=host.closeTab(commitTab);releaseAck();const results=await Promise.allSettled([navigating,closing]);assert.equal(results[1].status,'fulfilled');const alive=await commitKeeper.evaluate<boolean>('document.readyState==="complete"').catch(()=>false);assert.equal(!host.closed&&alive,true,'Confirmed completion during close must preserve the browser');assert.equal(commitKeeper.loaderId,commitKeeperLoader);assert.equal(await commitKeeper.evaluateMain('window.generatedHostCount'),1);assert.equal(fulfillAcks,1);assert.equal(commitAborts,0);assert(destructions.length>0&&destructions.every(Boolean),'Native destruction waits for delivery of the confirmed acknowledgement');completionCases.push({kind,fulfillAcks,commitAborts,keeperSameDocument:true,nativeDestructionAfterDelivery:true});}
      finally {releaseAck();host.cdp.send=sendBeforeCommit;offCommit();if(ctx){commitOwner.privateCtx=undefined;await host.disposeContext(ctx);}}
    }
    await host.closeTab(commitKeeper);proof.confirmedCompletionClosureCases=completionCases;
    const navigationKeeperOwner=ownerFor(BROWSING_KEY),navigationKeeper=await host.newTab(navigationKeeperOwner,undefined);await loaded(navigationKeeper,'/automatic');
    const navigationKeeperLoader=navigationKeeper.loaderId,navigationCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const navigationOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(navigationOwner):undefined,navigationTab=await host.newTab(navigationOwner,ctx),navigationUrl=origin+'/network-csp-race?navigating='+privateMode;
      let requestId:string|undefined,requestSession:string|undefined,nativeNetworkId:string|undefined,stream:string|undefined,acquired!:()=>void,cancellation!:()=>void,closeAcks=0,abortAcks=0,fulfills=0;
      const acquiredStream=new Promise<void>(resolve=>{acquired=resolve;}),cancellationSeen=new Promise<void>(resolve=>{cancellation=resolve;}),sendBeforeNavigation=host.cdp.send.bind(host.cdp),nativeCancellations:unknown[]=[];
      const offNavigation=host.cdp.on('Fetch.requestPaused',(p,sid)=>{if(p.request.url===navigationUrl&&p.responseStatusCode!==undefined){requestId=p.requestId;requestSession=sid;nativeNetworkId=p.networkId;}});
      const offFailure=host.cdp.on('Network.loadingFailed',(p,sid)=>{if(p.requestId===nativeNetworkId&&sid===requestSession){nativeCancellations.push(p);if(p.canceled===true&&p.errorText==='net::ERR_ABORTED')cancellation();}});
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
        const own=requestId!==undefined&&params.requestId===requestId&&session===requestSession;if(own&&method==='Fetch.fulfillRequest')fulfills++;
        const reply=await sendBeforeNavigation(method,params,session,timeout);
        if(own&&method==='Fetch.takeResponseBodyAsStream'){stream=reply.stream;acquired();}if(method==='IO.close'&&stream!==undefined&&params.handle===stream)closeAcks++;if(own&&method==='Fetch.failRequest')abortAcks++;return reply;
      })as typeof host.cdp.send;
      try {
        const firstNavigation=navigationTab.s.send('Page.navigate',{url:navigationUrl});void firstNavigation.catch(()=>{});await acquiredStream;
        const nextNavigation=loaded(navigationTab,'/automatic');void nextNavigation.catch(()=>{});
        await cancellationSeen;for(const response of pendingBodies)if(!response.destroyed)response.end('<p>Navigated response end</p>');
        const result=await Promise.allSettled([firstNavigation,nextNavigation]);
        const alive=await navigationKeeper.evaluate<boolean>('document.readyState==="complete"').catch(()=>false);
        assert.equal(!host.closed&&alive,true,'Navigating one loading tab must keep the owned browser alive');assert.equal(result[1].status,'fulfilled');assert.equal(navigationKeeper.loaderId,navigationKeeperLoader);assert.equal(await navigationKeeper.evaluateMain('window.generatedHostCount'),1);assert.equal(closeAcks,1);assert.equal(fulfills,0);assert.equal(abortAcks,0);assert.equal(nativeCancellations.length,1);
        navigationCases.push({privateMode,closeAcks,abortAcks,fulfills,nativeCancellations,keeperSameDocument:true});
      }finally{host.cdp.send=sendBeforeNavigation;offNavigation();offFailure();if(ctx){navigationOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(navigationTab);}
    }
    await host.closeTab(navigationKeeper);proof.acquiredNavigationCases=navigationCases;
    const frameKeeperOwner=ownerFor(BROWSING_KEY),frameKeeper=await host.newTab(frameKeeperOwner,undefined);await loaded(frameKeeper,'/automatic');const frameKeeperLoader=frameKeeper.loaderId,frameRemovalCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const frameOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(frameOwner):undefined,frameTab=await host.newTab(frameOwner,ctx);await loaded(frameTab,'/automatic-cross');await host.settleOwnedEffects(frameTab);
      const before=frameTab.filterFrames!.scopes();assert.equal(before.length,3);const childIds=[...frameTab.frames.values()].map(session=>session.id);assert(childIds.length>0,'The fixture includes an actual cross-process child');
      await frameTab.evaluateMain('document.querySelector("iframe").remove()');for(let i=0;i<300&&frameTab.frames.size;i++)await pause();await host.settleOwnedEffects(frameTab);
      assert(!host.closed);assert.equal(frameTab.frames.size,0);assert.equal(frameTab.filterFrames!.scopes().length,1);assert.equal(frameKeeper.loaderId,frameKeeperLoader);assert.equal(await frameKeeper.evaluateMain('window.generatedHostCount'),1);assert.equal(await frameTab.evaluateMain('window.generatedHostCount'),1);
      frameRemovalCases.push({privateMode,removedNativeChildSessions:childIds.length,remainingNativeScopes:1,keeperSameDocument:true,scriptletsNotReplayed:true});
      if(ctx){frameOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(frameTab);
    }
    await host.closeTab(frameKeeper);proof.nativeChildFrameRemovalCases=frameRemovalCases;
    const pageRuntimeCases:Record<string,unknown>[]=[];
    const waitRuntime=async(tab:Tab,expression:string)=>{for(let i=0;i<300;i++){if(await tab.evaluateMain<boolean>(expression))return;await pause();}assert.fail('The genuine host runtime did not satisfy: '+expression);};
    for(const privateMode of [false,true]){
      const runtimeOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(runtimeOwner):undefined,runtimeTab=await host.newTab(runtimeOwner,ctx);await loaded(runtimeTab,'/runtime-page');
      await waitRuntime(runtimeTab,`getComputedStyle(document.getElementById('runtime-generic')).display==='none'&&getComputedStyle(document.getElementById('runtime-procedural')).display==='none'&&!document.getElementById('runtime-remove')`);
      assert.equal(await runtimeTab.evaluateMain('window.generatedHostCount'),1);
      assert.equal(await runtimeTab.evaluateMain(`Object.getOwnPropertyDescriptor(globalThis,Symbol.for('hydor.filter-page-runtime.v1'))===undefined`),true,'The page cannot access the fixed helper runtime manager');
      await runtimeTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='runtime-later';node.className='runtime-later';node.textContent='Generated later';document.body.append(node);const procedural=document.createElement('div');procedural.id='runtime-later-procedural';procedural.className='runtime-procedural';procedural.textContent='Generated Sponsored later';document.body.append(procedural);})()`);
      await waitRuntime(runtimeTab,`getComputedStyle(document.getElementById('runtime-later')).display==='none'&&getComputedStyle(document.getElementById('runtime-later-procedural')).display==='none'`);
      setBrowsingPrefs(db,{adblock:false});await host.refreshOwnedFilters();await runtimeTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='runtime-after-stop';node.className='runtime-procedural';node.textContent='Generated Sponsored after stop';document.body.append(node);})()`);await new Promise(resolve=>setTimeout(resolve,250));
      assert(!host.closed);assert.equal(await runtimeTab.evaluateMain(`getComputedStyle(document.getElementById('runtime-after-stop')).display`),'block');assert.equal(await runtimeTab.evaluateMain(`getComputedStyle(document.getElementById('runtime-generic')).display`),'block');
      setBrowsingPrefs(db,{adblock:true});await host.refreshOwnedFilters();await waitRuntime(runtimeTab,`getComputedStyle(document.getElementById('runtime-generic')).display==='none'&&getComputedStyle(document.getElementById('runtime-after-stop')).display==='none'`);assert.equal(await runtimeTab.evaluateMain('window.generatedHostCount'),1);
      pageRuntimeCases.push({privateMode,genuineBackendIPC:true,realEngineAndNativeRelay:true,proceduralHideAndRemoval:true,mutationFeatures:true,USERStylesOverrideImportantAuthorCSS:true,pageCannotAccessRuntimeManager:true,disableStopsLaterEffectsAndRemovesStyles:true,reenableWithoutScriptReplay:true});
      if(ctx){runtimeOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(runtimeTab);
    }
    proof.nativePageRuntimeCases=pageRuntimeCases;
    const featureBatchCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const batchOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(batchOwner):undefined,batchTab=await host.newTab(batchOwner,ctx);await loaded(batchTab,'/runtime-page');await waitRuntime(batchTab,`getComputedStyle(document.getElementById('runtime-generic')).display==='none'`);
      const before=host.cdp.send.bind(host.cdp),counts:number[]=[],sizes:number[]=[],classes=new Set<string>();
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{const result=await before(method,params,session,timeout);if(method==='Runtime.evaluate'&&String(params.expression).includes('take-runtime-features'))for(const job of result.result?.value?.jobs??[]){if(job.values.classes.some((value:string)=>value.startsWith('generated-count-')||value.startsWith('generated-budget-')||value==='runtime-batch-tail'||value==='runtime-budget-tail')){counts.push(Math.max(...['classes','ids','hrefs'].map(key=>job.values[key].length)));sizes.push(JSON.stringify(job.values).length);for(const value of job.values.classes)classes.add(value);}}return result;})as typeof host.cdp.send;
      try{
        await batchTab.evaluateMain(`(()=>{const fragment=document.createDocumentFragment();for(let i=0;i<5200;i++){const node=document.createElement('div');node.className='generated-count-'+i;fragment.append(node);}const tail=document.createElement('div');tail.id='runtime-batch-tail';tail.className='runtime-batch-tail';fragment.append(tail);document.body.append(fragment);})()`);
        await waitRuntime(batchTab,`getComputedStyle(document.getElementById('runtime-batch-tail')).display==='none'`);for(let i=0;i<300&&classes.size<5201;i++)await pause();assert.equal([...classes].filter(value=>value.startsWith('generated-count-')).length,5200);
        await batchTab.evaluateMain(`(()=>{const fragment=document.createDocumentFragment();for(let i=0;i<1000;i++){const node=document.createElement('div');node.className='generated-budget-'+i+'x'.repeat(350);fragment.append(node);}const over=document.createElement('div');over.className='z'.repeat(400);fragment.append(over);const tail=document.createElement('div');tail.id='runtime-budget-tail';tail.className='runtime-budget-tail';fragment.append(tail);document.body.append(fragment);})()`);
        await waitRuntime(batchTab,`getComputedStyle(document.getElementById('runtime-budget-tail')).display==='none'`);for(let i=0;i<300&&[...classes].filter(value=>value.startsWith('generated-budget-')).length<1000;i++)await pause();assert.equal([...classes].filter(value=>value.startsWith('generated-budget-')).length,1000);assert(counts.length>=4);assert(Math.max(...counts)<=5000);assert(Math.max(...sizes)<=262144);assert(!host.closed);assert.equal(await batchTab.evaluateMain('window.generatedHostCount'),1);
        featureBatchCases.push({privateMode,uniqueShortFeaturesDelivered:5200,nearLimitFeaturesDelivered:1000,maximumFeaturesPerKind:Math.max(...counts),maximumSerializedFeatureCharacters:Math.max(...sizes),unsupportedLongFeatureDoesNotDiscardValidSiblings:true,scriptletsNotReplayed:true});
      }finally{host.cdp.send=before;if(ctx){batchOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(batchTab);}
    }
    proof.nativeFeatureBatchCases=featureBatchCases;

    const workerRestartCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true])for(const pendingRestart of [false,true]){
      const restartOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(restartOwner):undefined,restartTab=await host.newTab(restartOwner,ctx);await loaded(restartTab,'/runtime-page');await waitRuntime(restartTab,`getComputedStyle(document.getElementById('runtime-generic')).display==='none'`);
      const versions=new Map<string,any>(),stopped=new Set<string>(),off=restartTab.s.on('ServiceWorker.workerVersionUpdated',message=>{for(const version of message.versions){versions.set(version.versionId,version);if(version.runningStatus==='stopped')stopped.add(version.versionId);}});
      const incarnations=new Set<string>(),before=host.cdp.send.bind(host.cdp);
      let held=false,taken!:()=>void,release!:()=>void;const acquired=new Promise<void>(resolve=>{taken=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;});
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{let result:any;try{result=await before(method,params,session,timeout);}catch(error){console.error('Generated worker state at failure:',JSON.stringify({privateMode,versions:[...versions.values()]}));console.error('Generated native request failed:',JSON.stringify({method,session,op:String(params.expression).match(/(?:take-runtime-features|open-runtime|reply-runtime-features|close-runtime|const expected=options.document)/)?.[0],privateMode}));throw error;}if(method==='Runtime.evaluate'&&String(params.expression).includes('take-runtime-features')&&String(params.expression).includes('chrome.extension.inIncognitoContext!=='+privateMode)&&typeof result.result?.value?.incarnation==='string')incarnations.add(result.result.value.incarnation);if(pendingRestart&&!held&&method==='Runtime.evaluate'&&String(params.expression).includes('take-runtime-features')&&result.result?.value?.jobs?.some((job:any)=>job.values?.ids?.includes('runtime-held-restart'))){held=true;taken();await gate;}return result;})as typeof host.cdp.send;
      try{
        for(let i=0;i<300&&!incarnations.size;i++)await pause();assert.equal(incarnations.size,1);
        const beforeTargets=(await host.cdp.send('Target.getTargets')).targetInfos,expectedContext=beforeTargets.find((target:any)=>target.targetId===restartTab.targetId)?.browserContextId;assert(expectedContext);const workerIds=new Set(beforeTargets.filter((target:any)=>target.type==='service_worker'&&target.browserContextId===expectedContext&&target.url===`chrome-extension://${OWNED_FILTER_HELPER_ID}/worker.js`).map((target:any)=>target.targetId));
        await restartTab.s.send('ServiceWorker.enable');let version:any;
        for(let i=0;i<300;i++){version=[...versions.values()].find(value=>value.scriptURL===`chrome-extension://${OWNED_FILTER_HELPER_ID}/worker.js`&&value.runningStatus==='running'&&workerIds.has(value.targetId));if(version)break;await pause();}
        assert(version,'The actual owned extension worker is exposed by native ServiceWorker events');
        if(pendingRestart){await restartTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='runtime-held-restart';node.className='runtime-pending-generic';document.body.append(node);})()`);await acquired;}
        const loader=restartTab.loaderId,workerTarget=version.targetId;assert(workerTarget);stopped.clear();await restartTab.s.send('ServiceWorker.stopWorker',{versionId:version.versionId});
        for(let i=0;i<300&&!stopped.has(version.versionId);i++)await pause();assert(stopped.has(version.versionId),'Chrome confirmed actual worker shutdown');
        await restartTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='runtime-after-worker';node.className='runtime-after-worker';node.textContent='Generated after actual worker stop';document.body.append(node);})()`);
        release();
        await waitRuntime(restartTab,`getComputedStyle(document.getElementById('runtime-after-worker')).display==='none'`);
        if(pendingRestart)await waitRuntime(restartTab,`getComputedStyle(document.getElementById('runtime-held-restart')).display==='none'`);
        for(let i=0;i<300&&incarnations.size<2;i++)await pause();assert.equal(incarnations.size,2,'The exact normal/private helper observed a new real worker incarnation');assert(!host.closed);assert.equal(restartTab.loaderId,loader);assert.equal(await restartTab.evaluateMain('window.generatedHostCount'),1);
        workerRestartCases.push({privateMode,heldOriginalNativeFeatureReply:pendingRestart,nativeWorkerStopped:true,nativeWorkerIncarnationChanged:true,sameDocument:true,newGenericRulesRecovered:true,scriptletsNotReplayed:true});
      }finally{release();host.cdp.send=before;off();if(!host.closed)await restartTab.s.send('ServiceWorker.disable');if(ctx){restartOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(restartTab);}
    }
    proof.nativeWorkerRestartCases=workerRestartCases;
    const expiredFeatureCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const expiryOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(expiryOwner):undefined,expiryTab=await host.newTab(expiryOwner,ctx);await loaded(expiryTab,'/runtime-page');await waitRuntime(expiryTab,`getComputedStyle(document.getElementById('runtime-generic')).display==='none'`);
      let held=false,taken!:()=>void,release!:()=>void;const acquired=new Promise<void>(resolve=>{taken=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),before=host.cdp.send.bind(host.cdp),expiredReplies:number[]=[],featureSequences=new Set<number>();
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{const result=await before(method,params,session,timeout);if(method==='Runtime.evaluate'&&String(params.expression).includes('take-runtime-features'))for(const job of result.result?.value?.jobs??[])if(job.values?.ids?.includes('runtime-expired'))featureSequences.add(job.seq);if(!held&&method==='Runtime.evaluate'&&String(params.expression).includes('take-runtime-features')&&result.result?.value?.jobs?.some((job:any)=>job.values?.ids?.includes('runtime-expired'))){held=true;taken();await gate;}if(method==='Runtime.evaluate'&&String(params.expression).includes('reply-runtime-features')&&result.result?.value?.expired===true)expiredReplies.push(Date.now());return result;})as typeof host.cdp.send;
      try{
        await expiryTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='runtime-expired';node.className='runtime-pending-generic';document.body.append(node);})()`);await acquired;const began=Date.now();await new Promise(resolve=>setTimeout(resolve,20200));release();
        await waitRuntime(expiryTab,`getComputedStyle(document.getElementById('runtime-expired')).display==='none'`);for(let i=0;i<300&&!expiredReplies.length;i++)await pause();assert.equal(expiredReplies.length,1,'The worker confirms the original genuine feature job expired');for(let i=0;i<300&&featureSequences.size<2;i++)await pause();assert(featureSequences.size>=2,'The same features were genuinely resubmitted with a fresh worker sequence');assert(!host.closed);assert(Date.now()-began>=20000);assert.equal(await expiryTab.evaluateMain('window.generatedHostCount'),1);
        expiredFeatureCases.push({privateMode,originalNativeJobHeldPastRealTwentySecondExpiry:true,oldReplyAcknowledgedExpired:true,genuineRetrySequenceObserved:true,retriedFeaturesFiltered:true,scriptletsNotReplayed:true});
      }finally{release();host.cdp.send=before;if(ctx){expiryOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(expiryTab);}
    }
    proof.nativeExpiredFeatureCases=expiredFeatureCases;


    const pendingRuntimeCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const pendingOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(pendingOwner):undefined,pendingTab=await host.newTab(pendingOwner,ctx);await loaded(pendingTab,'/runtime-page');await waitRuntime(pendingTab,`getComputedStyle(document.getElementById('runtime-generic')).display==='none'`);await host.settleOwnedEffects(pendingTab);
      let taken!:()=>void,release!:()=>void,held=false;const acquired=new Promise<void>(resolve=>{taken=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),before=host.cdp.send.bind(host.cdp);
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
        const result=await before(method,params,session,timeout),jobs=result.result?.value?.jobs;
        if(!held&&method==='Runtime.evaluate'&&String(params.expression).includes('take-runtime-features')&&Array.isArray(jobs)&&jobs.some((job:any)=>job.values?.ids?.includes('runtime-pending'))){held=true;taken();await gate;}return result;
      })as typeof host.cdp.send;
      try{
        await pendingTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='runtime-pending';node.className='runtime-pending-generic';node.textContent='Generated pending feature';document.body.append(node);})()`);await acquired;
        assert.equal(await pendingTab.evaluateMain(`getComputedStyle(document.getElementById('runtime-pending')).display`),'block');
        setBrowsingPrefs(db,{adblock:false});await host.refreshOwnedFilters();release();await new Promise(resolve=>setTimeout(resolve,150));assert(!host.closed);assert.equal(await pendingTab.evaluateMain(`getComputedStyle(document.getElementById('runtime-pending')).display`),'block','A held native feature job cannot apply after policy retirement');
        host.cdp.send=before;setBrowsingPrefs(db,{adblock:true});await host.refreshOwnedFilters();await waitRuntime(pendingTab,`getComputedStyle(document.getElementById('runtime-pending')).display==='none'`);assert.equal(await pendingTab.evaluateMain('window.generatedHostCount'),1);
        pendingRuntimeCases.push({privateMode,heldOriginalNativeTakeAcknowledgement:true,retirementFinishesBeforeHeldJobDelivery:true,lateJobCannotApplyStyles:true,reenableRecalculatesWithoutScriptReplay:true});
      }finally{release();host.cdp.send=before;if(ctx){pendingOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(pendingTab);}
    }
    proof.pendingNativePageRuntimeCases=pendingRuntimeCases;
    const startingRuntimeCases:Record<string,unknown>[]=[];
    for(const privateMode of [false,true]){
      const startingOwner=ownerFor(BROWSING_KEY),ctx=privateMode?await host.privateContext(startingOwner):undefined,startingTab=await host.newTab(startingOwner,ctx);
      let installed!:()=>void,closed!:()=>void,release!:()=>void,held=false;const nativeInstalled=new Promise<void>(resolve=>{installed=resolve;}),nativeClosed=new Promise<void>(resolve=>{closed=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),before=host.cdp.send.bind(host.cdp);
      host.cdp.send=(async(method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
        const result=await before(method,params,session,timeout),expression=String(params.expression);
        if(!held&&method==='Runtime.evaluate'&&expression.includes('const expected=options.document')&&expression.includes('hydor.filter-page-runtime.v1')){held=true;installed();await gate;}
        if(held&&method==='Runtime.evaluate'&&expression.includes('close-runtime')&&result.result?.value?.ok===true)closed();return result;
      })as typeof host.cdp.send;
      try{
        const opening=startingTab.s.send('Page.navigate',{url:origin+'/runtime-page'});void opening.catch(()=>{});await nativeInstalled;
        setBrowsingPrefs(db,{adblock:false});const retiring=host.refreshOwnedFilters();void retiring.catch(()=>{});await nativeClosed;release();await retiring;await opening;
        assert(!host.closed,'Retiring an acknowledged runtime startup keeps the browser alive');host.cdp.send=before;
        await startingTab.evaluateMain(`(()=>{const node=document.createElement('div');node.id='starting-after-stop';node.className='runtime-procedural';node.textContent='Generated Sponsored after startup stop';document.body.append(node);})()`);await new Promise(resolve=>setTimeout(resolve,150));assert.equal(await startingTab.evaluateMain(`getComputedStyle(document.getElementById('starting-after-stop')).display`),'block');
        setBrowsingPrefs(db,{adblock:true});await host.refreshOwnedFilters();await waitRuntime(startingTab,`getComputedStyle(document.getElementById('starting-after-stop')).display==='none'`);assert.equal(await startingTab.evaluateMain('window.generatedHostCount'),1);
        startingRuntimeCases.push({privateMode,heldOriginalNativeInstallAcknowledgement:true,nativeRelayClosedBeforeAcknowledgementDelivery:true,startupRetirementKeepsBrowserAlive:true,retiredRuntimeCannotApplyLaterEffects:true,reenableWithoutScriptReplay:true});
      }finally{release();host.cdp.send=before;if(ctx){startingOwner.privateCtx=undefined;await host.disposeContext(ctx);}else await host.closeTab(startingTab);}
    }
    proof.startingNativePageRuntimeCases=startingRuntimeCases;

    const normalOwner=ownerFor('generated-browsing-task'),normal=await host.newTab(normalOwner,undefined);await loaded(normal,'/normal');
    const normalDocs=await host.filterDocuments(normal),normalScope=await scopeFor(normal),normalBinding=await normalDocs.bind(normalScope);
    const normalStyle=await normalDocs.insertStyle(normalBinding,'#fixture{display:none!important}');await normalDocs.completeStyle(normalStyle);assert.equal(await normal.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'none');
    assert((await normal.evaluate<string>('document.cookie')).includes('generatedRealm=normal'));
    await assert.rejects(host.filterDocuments({} as Tab));
    const user=ownerFor(BROWSING_KEY),context=await host.privateContext(user),privateTab=await host.newTab(user,context);await loaded(privateTab,'/private');
    const stale=host.filterDocuments(privateTab);user.takeovers++;await assert.rejects(stale,/context changed/);
    const privateDocs=await host.filterDocuments(privateTab);assert.notEqual(privateDocs,normalDocs);const privateScope=await scopeFor(privateTab),privateBinding=await privateDocs.bind(privateScope);
    const privateStyle=await privateDocs.insertStyle(privateBinding,'#fixture{display:none!important}');await privateDocs.completeStyle(privateStyle);
    assert.equal(await privateTab.evaluate('getComputedStyle(document.getElementById("fixture")).display'),'none');assert((await privateTab.evaluate<string>('document.cookie')).includes('generatedRealm=private'));
    assert.equal(host.tabs.size,2,'Normal and private hidden helpers stay outside session tab maps');
    const sibling=ownerFor(BROWSING_KEY),siblingContext=await host.privateContext(sibling),siblingTab=await host.newTab(sibling,siblingContext);await loaded(siblingTab,'/sibling-private');
    const siblingDocs=await host.filterDocuments(siblingTab),siblingScope=await scopeFor(siblingTab);assert(privateScope.current());assert.notEqual(siblingScope.partition,privateScope.partition);
    let foreignReads=0;const foreignScope={...privateScope,session:{send:(...args:Parameters<typeof privateScope.session.send>)=>{foreignReads++;return privateScope.session.send(...args);}}};
    await assert.rejects(siblingDocs.bind(foreignScope),/document changed/);assert.equal(foreignReads,0,'A foreign private partition is refused before reading its document');
    assert.equal(await siblingTab.evaluate('document.cookie'),'');sibling.privateCtx=undefined;await host.disposeContext(siblingContext);assert(!host.closed);proof.twoPrivatePartitionsIsolated=true;
    user.privateCtx=undefined;const movedContext=await host.privateContext(user);
    await assert.rejects(host.filterDocuments(privateTab),/context changed/,'A live tab cannot be routed through the UI’s replacement private context');
    user.privateCtx=context;await host.disposeContext(movedContext);
    user.privateCtx=undefined;
    const popupSend=host.cdp.send.bind(host.cdp);let popupFaultTarget:string|undefined;
    host.cdp.send=((method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
      if(method==='Target.closeTarget'&&!popupFaultTarget){popupFaultTarget=String(params.targetId);return Promise.reject(new Error('Generated retiring popup close failure'));}
      return popupSend(method,params,session,timeout);
    }) as typeof host.cdp.send;
    const orphan=await host.cdp.send('Target.createTarget',{url:'about:blank',background:true,browserContextId:context});
    for(let i=0;;i++){const targets=await host.cdp.send('Target.getTargets');if(!targets.targetInfos.some((target:any)=>target.targetId===orphan.targetId))break;assert(i<300,'A popup from a retiring private context must close');await pause();}
    assert(!host.tabs.has(orphan.targetId));assert.equal(popupFaultTarget,orphan.targetId);host.cdp.send=popupSend;proof.retiringPrivatePopupRejected=true;proof.popupCloseFaultContainedInPrivateContext=true;
    await host.disposeContext(context);assert(!host.closed);assert(!(await host.cdp.send('Target.getBrowserContexts')).browserContextIds.includes(context));
    await assert.rejects(privateDocs.bind(privateScope),/document changed/);assert.equal(await host.filterDocuments(normal),normalDocs);assert((await normal.evaluate<string>('document.cookie')).includes('generatedRealm=normal'));
    proof.normalPrivateStyles=true;proof.hiddenHelpersNotAdopted=true;proof.staleGenerationRefused=true;proof.nativeContextSelectionRefusedStaleUI=true;proof.uiContextClearedBeforeCleanup=true;proof.normalSurvivesPrivateDisposal=true;
    const freshContext=await host.privateContext(user),freshPrivate=await host.newTab(user,freshContext);await loaded(freshPrivate,'/fresh-private');assert.equal(await freshPrivate.evaluate('document.cookie'),'');
    await host.filterDocuments(freshPrivate);user.closed=true;user.privateCtx=undefined;await host.disposeContext(freshContext);assert(!host.closed);assert.equal(await host.filterDocuments(normal),normalDocs);
    proof.privateCookiesForgotten=true;proof.closedOwnerCleanupKeepsNativeLease=true;
    const marker=path.join(host.dir,'generated-retained-profile');fs.writeFileSync(marker,'generated persistent profile');
    const last=ownerFor(BROWSING_KEY),failureContext=await host.privateContext(last),failureTab=await host.newTab(last,failureContext);await loaded(failureTab,'/disposal-fault');await host.filterDocuments(failureTab);
    const original=host.cdp.send.bind(host.cdp);let injected=false;
    host.cdp.send=((method:string,params:Record<string,unknown>={},session?:string,timeout?:number)=>{
      if(method==='Target.disposeBrowserContext'&&params.browserContextId===failureContext){injected=true;return Promise.reject(new Error('Generated native context disposal failure'));}
      return original(method,params,session,timeout);
    }) as typeof host.cdp.send;
    await host.disposeContext(failureContext);assert(injected);assert(host.closed);assert.throws(()=>process.kill(proc.pid!,0),{code:'ESRCH'});assert.equal(fs.readFileSync(marker,'utf8'),'generated persistent profile');
    proof.nativeDisposalFaultInjected=true;proof.faultWaitsForOwnedBrowserExit=true;proof.persistentProfilePreserved=true;
    await host.close();const afterClose=filterDownloads;assert.equal(await host.refreshOwnedFilters(),false);assert.equal(filterDownloads,afterClose);proof.closedHostRejectsLaterFilterRefresh=true;const savedStats=fs.readFileSync(path.join(filterOptions.dir,'stats.json'),'utf8');assert(!savedStats.includes('localhost'),'Private hostname is absent from persisted statistics');proof.privateHostAbsentFromSavedStatistics=true;

    await new Promise<void>((resolve,reject)=>process.send!({kind:'filter-host-proof',proof},error=>error?reject(error):resolve()));
  } finally {
    await engine?.close();site.closeAllConnections();deniedSite.closeAllConnections();await Promise.all([new Promise<void>(resolve=>site.close(()=>resolve())),new Promise<void>(resolve=>deniedSite.close(()=>resolve()))]);db.close();process.removeListener('disconnect',disconnected);
  }
}
if(process.env.HYDOR_TEST_FILTER_HOST_CHILD==='1') {
  try{await childRun();}catch(error){console.error(error);process.exitCode=1;}finally{if(process.connected)process.disconnect();}
}else{
  const proofs:Record<string,Record<string,unknown>>={};
  for(const scenario of ['baseline','normal','private']){
    const root=fs.mkdtempSync(path.join(process.platform==='linux'?'/tmp':os.tmpdir(),'hydor-filter-host-'));const env:NodeJS.ProcessEnv={...process.env,HYDOR_TEST_FILTER_HOST_CHILD:'1'};
    delete env.HYDOR_TEST_FILTER_ROOT_LOSS_MODE;if(scenario!=='baseline')env.HYDOR_TEST_FILTER_ROOT_LOSS_MODE=scenario;
    for(const [key,name]of [['HOME','home'],['DATA_DIR','data'],['CLAUDE_CONFIG_DIR','claude'],['CODEX_HOME','codex'],['TMPDIR','tmp']]){const dir=path.join(root,name);fs.mkdirSync(dir,{mode:0o700});env[key]=dir;}
    const child=fork(process.argv[1],[],{env,execArgv:[],stdio:['ignore','pipe','pipe','ipc']});let stdout='',stderr='',proof:Record<string,unknown>|undefined,timedOut=false;
    child.stdout!.on('data',data=>{stdout=(stdout+data).slice(-1024*1024);});child.stderr!.on('data',data=>{stderr=(stderr+data).slice(-1024*1024);});
    child.on('message',(message:any)=>{if(message?.kind==='filter-host-proof')proof=message.proof;});
    const timeout=setTimeout(()=>{timedOut=true;if(child.connected)child.disconnect();setTimeout(()=>child.kill('SIGKILL'),5000).unref();},90_000);
    try{
      const [code,signal]=await once(child,'close');assert(!timedOut,'Actual backend helper fixture exceeded its deadline: '+scenario);assert.equal(signal,null);assert.equal(code,0,scenario+'\n'+stdout+'\n'+stderr);assert(proof);proofs[scenario]=proof;
      if(scenario!=='baseline'){const cases=proof.nativeHelperRootLossCases as Record<string,unknown>[];assert.equal(cases.length,1);assert.equal(cases[0].privateMode,scenario==='private');assert.equal(cases[0].ownedProcessExited,true);}
    }finally{clearTimeout(timeout);if(child.exitCode===null&&child.signalCode===null)child.kill('SIGKILL');fs.rmSync(root,{recursive:true,force:true,maxRetries:10,retryDelay:200});}
  }
  const proof={...proofs.baseline,nativeHelperRootLossCases:[...(proofs.normal.nativeHelperRootLossCases as unknown[]),...(proofs.private.nativeHelperRootLossCases as unknown[])]};
  const proofRoot=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-filter-host-proof-'));fs.writeFileSync(path.join(proofRoot,'proof.json'),JSON.stringify(proof,null,2));console.log('Proof: '+path.join(proofRoot,'proof.json'));
  console.log('PASS actual backend helper lifecycle: genuine IPC, normal/private native roots and contexts, held native replies, owned-process exit on root loss/disposal failure, stale-capability refusal and profile retention. Native vault, installed UI and ordinary filtering remain separate.');
}
