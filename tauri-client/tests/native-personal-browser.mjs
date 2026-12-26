import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import crypto from 'node:crypto';
import readline from 'node:readline';
import {createRequire} from 'node:module';
import {spawn,spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
import {seedFilterCache} from './filter-cache.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1','Native personal-browser fixture must never use Keychain');
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtime=process.env.HYDOR_TEST_RUNTIME||path.join(app,'Contents/Resources/runtime');
const executable=process.env.HYDOR_TAURI_EXE||path.join(app,'Contents/MacOS/hydor-tauri');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-personal-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),folder=path.join(home,'generated-passwords');
for(const p of [home,data,folder,path.join(home,'Downloads'),path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(p,{recursive:true,mode:0o700});
fs.mkdirSync(path.join(data,'browser/adblock'),{recursive:true,mode:0o700});for(const dir of [path.join(data,'browser'),path.join(data,'browser/adblock')])assert.equal(fs.statSync(dir).mode&0o077,0,'Generated statistics parents remain private');
const {createStats}=createRequire(import.meta.url)(path.join(root,'desktop/adblock-stats.cjs'));const filterStats=createStats({file:path.join(data,'browser/adblock/stats.json'),timers:false});for(let i=0;i<10;i++)filterStats.record({kind:i<7?'ad':'tracker',host:'generated-personal-stats.invalid',site:'generated-personal-stats.invalid',type:'script'});filterStats.flush();
await seedFilterCache(root,data,'||never-generated.invalid^');
const generated=crypto.randomBytes(32);fs.writeFileSync(path.join(data,'vault.key'),generated,{mode:0o600});
const received=[],requests=[];
const pages=http.createServer((req,res)=>{
 requests.push({method:req.method,path:req.url});
 const requestUrl=new URL(req.url,'http://fixture');
 if(requestUrl.pathname==='/reading-actions'){res.setHeader('content-type','text/html');res.end('<title>Generated reading actions</title><style>body{margin:0;background:#123c56;color:white}p{margin:0;line-height:30px;position:fixed;left:20px;top:20px;width:400px;height:40px}</style><p>Generated reading selection</p>');return;}
 if(requestUrl.pathname==='/qa-frame'){res.setHeader('content-type','text/html');res.end('<textarea style="position:absolute;left:5px;top:5px;width:200px;height:30px"></textarea>');return;}
 if(requestUrl.pathname==='/site-state'){
  const value=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('generated_site_http='))?.split('=')[1]||'missing';
  res.setHeader('content-type','application/json');res.end(JSON.stringify({value:['normal','private','peer'].includes(value)?value:'missing'}));return;
 }
 if(requestUrl.pathname==='/site-fixture'){
  const tag=requestUrl.searchParams.get('tag');assert(['normal','private','peer'].includes(tag));
  const seed=requestUrl.searchParams.has('seed');
  res.setHeader('content-type','text/html');if(seed)res.setHeader('set-cookie',`generated_site_http=${tag}; HttpOnly; SameSite=Lax; Path=/`);
  res.end(`<title>Generated site ${tag}</title><p id="state">Loading generated state</p><script>
   ${seed?`document.cookie='generated_site_visible=${tag}; SameSite=Lax; Path=/';localStorage.setItem('generated_site','${tag}');`:''}
   const url=new URL(location.href);url.searchParams.delete('seed');history.replaceState({},'',url);
   fetch('/site-state').then(r=>r.json()).then(r=>{const cookie=document.cookie.split(';').map(x=>x.trim()).find(x=>x.startsWith('generated_site_visible='))?.split('=')[1]||'missing';document.querySelector('#state').textContent='State '+cookie+' '+(localStorage.getItem('generated_site')||'missing')+' '+r.value;});
  </script>`);return;
 }

 if(req.method==='POST'){
  let body='';req.on('data',chunk=>{body+=chunk;});req.on('end',()=>{const form=new URLSearchParams(body);received.push({never:form.get('user')==='generated-never-user'&&form.get('pw')==='generated-never-password',manual:form.get('user')==='generated-manual-user'&&form.get('pw')==='generated-manual-password',generated:form.get('user')==='generated-manual-user'&&/^[A-Za-z0-9]{20,24}$/.test(form.get('pw')||'')&&form.get('pw')===form.get('again'),filled:form.get('user')==='generated-personal-user'&&form.get('pw')==='generated-personal-password',cookie:(req.headers.cookie||'').includes('generated_personal=retained')});res.setHeader('content-type','text/html');res.end('<title>Generated submitted</title><h1>Submitted</h1>');});return;
 }
 res.setHeader('content-type','text/html');res.setHeader('set-cookie','generated_personal=retained; SameSite=Lax; Path=/');
 const alpha=req.url.startsWith('/a'),signup=req.url.startsWith('/signup');res.end(`<title>Generated ${alpha?'Alpha':'Bravo'}</title><style>html{min-height:1600px;background:${alpha?'#123c56':'#503460'};color:white}input,button{position:fixed;left:20px;width:240px;height:36px}input[name=user]{top:20px}input[name=pw]{top:70px}button{top:120px}p{position:fixed;top:170px}</style><form method="POST" action="/submitted"><input name="user" autocomplete="username"><input name="pw" type="password" autocomplete="${signup?'new-password':'current-password'}" ${signup?'minlength="20" maxlength="24" pattern="[A-Za-z0-9]+"':''}>${signup?'<input name="again" type="password" autocomplete="new-password" style="top:90px">':''}<button>Submit generated form</button></form><a href="/context-destination" style="position:fixed;left:20px;top:220px;width:240px;height:36px;color:white">Generated context link</a><script>document.addEventListener('selectionchange',()=>{const e=document.activeElement;if(e?.id==='context-editor')fetch('/context-selection?start='+e.selectionStart+'&end='+e.selectionEnd+'&focus='+document.hasFocus()+'&mask='+getComputedStyle(e).webkitTextSecurity).catch(()=>{});});</script><textarea id="context-editor" style="position:fixed;left:20px;top:280px;width:240px;height:40px" oninput="document.querySelector('#context-echo').textContent=this.value"></textarea><output id="context-echo" style="position:fixed;left:20px;top:340px"></output><div id="rich-context-editor" contenteditable="true" aria-label="Generated rich editor" style="position:fixed;left:20px;top:380px;width:240px;min-height:40px;border:1px solid white"></div><iframe src="http://localhost:${req.headers.host.split(':').pop()}/qa-frame" style="position:fixed;left:20px;top:440px;width:240px;height:50px;border:0"></iframe><p>${alpha?'AlphaWord AlphaWord alphaword':'BravoWord'}</p>`);
});
await new Promise(resolve=>pages.listen(0,'127.0.0.1',resolve));const pageOrigin=`http://127.0.0.1:${pages.address().port}`;
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),settings={mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,bridgeFixtureFolder:folder};fs.writeFileSync(config,JSON.stringify(settings));
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim();const before=livePid();
const packagedSource=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8')).source;
assert.match(packagedSource.base,/^[0-9a-f]{40}$/);
for(const file of ['server/browser/owned-extension-badges.ts','server/browser/owned-resource-targets.ts','server/browser/routes.ts','web/src/features/browser/extension-badges.ts','server/browser/chrome.ts','shared/browser.ts','server/browser/extensions.ts','server/browser/session.ts','server/browser/owned-extension-runtime.ts','server/browser/owned-extension-reviews.ts','server/browser/browsing.ts','web/src/features/browser/Extensions.tsx','web/src/features/browser/BrowserPage.tsx','web/src/features/browser/browsing.ts','tauri-client/src-tauri/src/backend-host.cjs']){
 const original=spawnSync('git',['show',packagedSource.base+':'+file],{cwd:root,encoding:'utf8'});assert.equal(original.status,0);assert.equal(fs.readFileSync(path.join(root,file),'utf8'),original.stdout,'Packaged extension feature source must match '+file);
}
const popupExtensionFolder=path.join(home,'generated-popup-extension');fs.mkdirSync(popupExtensionFolder,{mode:0o700});
fs.writeFileSync(path.join(popupExtensionFolder,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated popup extension',version:'1.0',permissions:['storage'],action:{default_title:'Generated popup action',default_popup:'popup.html'},options_ui:{page:'options.html',open_in_tab:true}}));
const extensionDocument=(title,heading,button,script)=>`<!doctype html><meta charset="utf-8"><title>${title}</title><style>body{background:#2457c8;color:white}button{position:fixed;left:20px;top:80px;width:240px;height:40px}#status{position:fixed;left:20px;top:180px}#boundary{position:fixed;left:20px;top:230px}</style><h1>${heading}</h1><button id="action">${button}</button><p id="status">Generated preference not read</p><p id="boundary"></p><script src="${script}"></script>`;
fs.writeFileSync(path.join(popupExtensionFolder,'popup.html'),extensionDocument('Generated popup page','Generated extension popup','Store generated preference','popup.js'));
fs.writeFileSync(path.join(popupExtensionFolder,'options.html'),extensionDocument('Generated options page','Generated extension options','Read generated preference','options.js'));
const boundaryScript="document.querySelector('#boundary').textContent=window.hydorDesktop||window.__TAURI_INTERNALS__?'Unexpected native bridge':'Browser-only extension page';";
fs.writeFileSync(path.join(popupExtensionFolder,'popup.js'),boundaryScript+"chrome.storage.local.get('generatedPreference',value=>{document.querySelector('#status').textContent='Generated existing preference: '+(value.generatedPreference||'unset');});document.querySelector('#action').addEventListener('click',()=>chrome.storage.local.set({generatedPreference:'saved'},()=>{document.querySelector('#status').textContent='Generated popup preference stored';}));");
fs.writeFileSync(path.join(popupExtensionFolder,'options.js'),boundaryScript+"document.querySelector('#action').addEventListener('click',()=>chrome.storage.local.get('generatedPreference',value=>{document.querySelector('#status').textContent='Generated options preference: '+(value.generatedPreference||'unset');}));");
const bootstrap=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),settings,{stdio:['pipe','pipe','inherit']});
const lines=readline.createInterface({input:bootstrap.stdout});
let legacyPreferences;
try{
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Generated password bootstrap timeout')),35000);lines.once('line',line=>{clearTimeout(timer);resolve(JSON.parse(line));});bootstrap.once('exit',code=>{clearTimeout(timer);reject(Error('Generated password bootstrap stopped: '+code));});});
 const headers={cookie:'wa_session='+ready.token,origin:`http://127.0.0.1:${port}`,'content-type':'application/json'};
 const call=async(url,body,method=body===undefined?'GET':'POST')=>{const response=await fetch(`http://127.0.0.1:${port}`+url,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,url+':'+response.status);return response.json();};
 await call('/api/tour',{version:1000});
 const legacy=path.join(home,'generated-legacy-extension');fs.mkdirSync(legacy,{mode:0o700});
 fs.writeFileSync(path.join(legacy,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated saved extension awaiting review',version:'1.0',background:{service_worker:'worker.js'},permissions:['storage','scripting'],host_permissions:[pageOrigin+'/*'],content_scripts:[{matches:[pageOrigin+'/*'],js:['content.js'],run_at:'document_end'}],action:{default_title:'Generated extension action'}}));
 fs.writeFileSync(path.join(legacy,'worker.js'),"chrome.action.setBadgeText({text:'G'});chrome.action.setBadgeBackgroundColor({color:'#1850a0'});chrome.action.onClicked.addListener(async tab=>{await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>{document.title='Generated extension action completed';}});await chrome.action.setBadgeText({tabId:tab.id,text:'ACT'});await chrome.action.setTitle({tabId:tab.id,title:'Generated badge ACT'});});chrome.runtime.onMessage.addListener((message,_sender,reply)=>{if(message.ready)reply({ready:true});});");
 fs.writeFileSync(path.join(legacy,'content.js'),"chrome.runtime.sendMessage({ready:true},value=>{if(value?.ready){const marker=document.createElement('p');marker.textContent='Generated extension ready';document.body.append(marker);}});");
 const installed=await call('/api/browser/extensions/folder',{path:legacy});assert.match(installed.extension.id,/^[a-p]{32}$/);
 await call('/api/browser/extensions/'+installed.extension.id,{enabled:true,agents:true,pinned:false},'PATCH');
 const Database=createRequire(path.join(runtime,'server/package.json'))('better-sqlite3'),db=new Database(path.join(data,'hydor.db'),{readonly:true});legacyPreferences=db.prepare('select v from kv where k=?').get('browser.extensions').v;db.close();

 const browsers=await call('/api/browser/settings');const chrome=browsers.chromes.find(c=>c.source!=='desktop'&&!c.shell);assert(chrome,'Real Chromium required');
 const wrapper=path.join(home,'Applications/Google Chrome.app/Contents/MacOS/Google Chrome');fs.mkdirSync(path.dirname(wrapper),{recursive:true});
 const quote=s=>"'"+s.replaceAll("'","'\\''")+"'";
 fs.writeFileSync(wrapper,`#!/bin/sh\nif [ "$1" != "--version" ]; then printf '%s\\n' "$@" > ${quote(path.join(home,'generated-browser-args-'))}$$.txt; fi\nexec ${quote(chrome.path)} --use-mock-keychain --password-store=basic "$@"\n`,{mode:0o700});
 await call('/api/browser/settings',{enabled:true,chrome:wrapper,headless:true},'PUT');
 await call('/api/browser/browsing/prefs',{home:pageOrigin+'/a',suggest:false,importOffered:true,adblock:true,cookieBanners:true,adLists:[]},'PATCH');
 const denied=await fetch(`http://127.0.0.1:${port}/api/browser/browsing/open`,{method:'POST',headers,body:'{}'});assert.equal(denied.status,409,'Non-native bootstrap cannot open the personal browser');
 const badgePath='/api/browser/extensions/'+installed.extension.id+'/badge';assert.equal((await fetch(`http://127.0.0.1:${port}`+badgePath,{headers})).status,409,'Non-native bootstrap cannot inspect personal badge status');assert.equal((await fetch(`http://127.0.0.1:${port}`+badgePath)).status,401,'Unauthenticated badge inspection denied');
 const zoomDenied=await fetch(`http://127.0.0.1:${port}/api/browser/browsing/tabs/generated/zoom`,{method:'POST',headers,body:JSON.stringify({op:'in'})});assert.equal(zoomDenied.status,409,'Non-native bootstrap cannot zoom personal pages');
 const exportDenied=await fetch(`http://127.0.0.1:${port}/api/browser/browsing/tabs/generated/export`,{method:'POST',headers,body:JSON.stringify({kind:'visible'})});assert.equal(exportDenied.status,409,'Non-native bootstrap cannot export personal pages');
}finally{const exit=new Promise(r=>bootstrap.once('exit',r));bootstrap.stdin.end();if(bootstrap.exitCode===null)await exit;lines.close();}
const script=path.join(scratch,'proof-script.js'),proof=path.join(scratch,'proof.json'),log=fs.openSync(path.join(scratch,'native.log'),'w');
fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/personal-browser-proof.js'),'utf8').replace('__FIXTURE__',JSON.stringify({pageOrigin,popupExtensionFolder})));
const native=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env:{PATH:process.env.PATH,HOME:home,CUDA_VISIBLE_DEVICES:''},stdio:['ignore',log,log]});
try{
 const exit=await Promise.race([new Promise(r=>native.once('exit',r)),new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native personal-browser proof timed out')),120000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;if(result?.ok!==true)fs.writeFileSync(path.join(scratch,'requests.json'),JSON.stringify(requests));assert.equal(exit,0,JSON.stringify(result));assert.equal(result?.ok,true,JSON.stringify(result));assert.equal(result.siteDataIsolation,true);assert.equal(result.cookieExposed,false,'Private sign-in cookie remains HttpOnly');
 const Database=createRequire(path.join(runtime,'server/package.json'))('better-sqlite3');const db=new Database(path.join(data,'hydor.db'),{readonly:true});
 const rows=db.prepare('select id,username,password,note from browser_logins').all();assert.equal(db.prepare('select v from kv where k=?').get('browser.extensions').v,legacyPreferences,'Legacy extension preferences retained without rewrite');db.close();assert.equal(rows.length,2);assert(rows.some(row=>row.id===result.recordId));
 for(const row of rows)for(const key of ['username','password','note']){if(key==='note'&&row[key]===null)continue;assert.match(row[key],/^v1\.[0-9a-f]{8}\./,'Generated login '+key+' is encrypted');}
 assert.equal(result.extensionDocumentVisibility,'hidden','Extension fixture reports its actual hidden document');
 for(const field of ['taskExtensionDefaultOff','taskExtensionConsentUI','taskExtensionScript','taskExtensionSwitchRevokes','taskExtensionReenabled','taskExtensionFreshExcluded','taskExtensionPersonalReviewRevokes','taskExtensionReload'])assert.equal(result[field],true,field);
 for(const field of ['extensionBadgeUI','extensionBadgePerTab','extensionBadgeTitle','extensionBadgePrivateCleared','extensionBadgeDisabledCleared','extensionBadgeReadNoTab'])assert.equal(result[field],true,field);
 assert(result.extensionPopupUI&&result.extensionOptionsUI&&result.extensionStoredSetting&&result.extensionPopupReload&&result.extensionContentPrivilegeBoundary&&result.extensionRemovedUI,'Generated extension popup/Options/storage/reload/removal and content privilege boundary');
 assert(result.filterStatisticsUI&&result.filterResetUI&&result.filterShieldUI,'Actual filtering shield/statistics/reset UI crosses native private IPC');const filterSaved=JSON.parse(fs.readFileSync(path.join(data,'browser/adblock/stats.json'),'utf8'));assert.equal(filterSaved.ads,0);assert.equal(filterSaved.trackers,0);
 assert.equal(result.passkeysSettingsTruthful,true,'Settings describes the actual native capability after reload');
 assert.equal(result.passkeysActualMode,true,'Saved mode changes do not misreport a running browser');
 assert.equal(result.passkeysLiveState,true,'Settings receives browser changes without remaining on Browser');
 assert(result.editableContextUI&&result.editableCutUI&&result.scratchClipboardOnly,'Actual editable menu with isolated clipboard adapter');
 assert(result.richEditableContextUI,'Actual rich-text context editing');
 assert(result.iframeEditableContextUI,'Actual cross-process iframe editing');
 assert(result.readingQuestionVisible&&result.readingQuestionBounds.width>0&&result.readingQuestionBounds.left>=0&&result.readingQuestionBounds.right<=result.readingWindowWidth,'The quoted question is inside the actual native viewport');
 assert(result.readingMenuActions&&result.readingAskNoSend&&result.readingTranslationUI&&result.readingPrivateAskDenied,'Existing reading workflows are reachable from streamed menus without automatic submission');
 assert(result.streamedContextLink&&result.streamedContextPrivate&&result.streamedContextKeyboard&&result.streamedContextFences,'Streamed menu actual link/private/keyboard/ownership acceptance');
 assert(result.printMenuUI&&result.printKeyboardUI&&result.printTargetDenied&&result.printForwardedDenied&&result.printNoNativePrinter,'Actual scoped printing controls');assert.deepEqual(result.nativePrint,{fixture:true,validated:2,nativePrintRequests:0},'Native PDFKit parsed both snapshots without print operations');assert.deepEqual(fs.readdirSync(path.join(data,'print-jobs')),[],'Temporary print jobs removed before showing the dialog');
 assert(fs.readFileSync(path.join(data,'vault.key')).equals(generated),'Generated vault key unchanged');assert.equal(fs.statSync(path.join(data,'vault.key')).mode&0o777,0o600);
 assert.equal(received.length,5,'Exactly the five explicit generated form submissions');assert.equal(received[0].filled,true);assert(received.slice(1,3).every(value=>value.manual));assert.equal(received[3].generated,true);assert.equal(received[4].never,true);assert(received.every(value=>value.cookie));
 const heights=[];const exports=fs.readdirSync(path.join(home,'Downloads'));assert.equal(exports.filter(n=>n.endsWith('.png')).length,2);assert.equal(exports.filter(n=>n.endsWith('.pdf')).length,1);
 for(const name of exports){const file=path.join(home,'Downloads',name),bytes=fs.readFileSync(file);assert.equal(fs.statSync(file).mode&0o777,0o600);if(name.endsWith('.png')){assert.equal(bytes.subarray(1,4).toString(),'PNG');heights.push(bytes.readUInt32BE(20));assert(bytes.readUInt32BE(16)>0&&bytes.readUInt32BE(20)>0);}else{assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert(bytes.subarray(-1024).includes(Buffer.from('%%EOF')));}}
 assert.equal(new Set(heights).size,2,'Whole-page capture includes content beyond the viewport');
 const launches=fs.readdirSync(home).filter(name=>/^generated-browser-args-\d+\.txt$/.test(name)).map(name=>fs.readFileSync(path.join(home,name),'utf8').trim().split('\n'));
 const supervised=launches.filter(args=>args.includes('--remote-debugging-pipe'));
 assert(supervised.length>=2,'Personal and named-task processes use inherited pipes');
 assert(supervised.every(args=>!args.some(arg=>arg.startsWith('--remote-debugging-port'))&&args.includes('--enable-unsafe-extension-debugging')&&!args.includes('--no-sandbox')),'Supervised browsers retain their private pipe, capability and sandbox');
 assert(launches.some(args=>args.includes('--remote-debugging-port=0')&&!args.includes('--enable-unsafe-extension-debugging')),'Fresh automation retains its existing transport without extension-management capability');
 assert(launches.every(args=>!args.some(arg=>arg.startsWith('--load-extension=')||arg.startsWith('--disable-extensions-except='))),'Legacy entries never become launch paths');
 assert.equal(livePid(),before,'Live backend PID unchanged');assert(!fs.existsSync(path.join(data,'vault.key.tauri.sealed')),'No native key store used');
 fs.writeFileSync(proof,JSON.stringify({...result,packagedSourceCommit:packagedSource.base,extensionFeatureSourceMatched:true,hostVerification:{privatePipe:true,noDebuggingTcpListener:true,extensionManagementRequiresReview:true,personalBadgeDeniedOutsideOwnedGUI:true,unauthenticatedBadgeDenied:true,legacyExtensionPathsNotLoaded:true,legacyExtensionPreferencesRetained:true,realPageZoom:true,privateZoomIsolation:true,realPageExports:true,exportsPrivateFiles:true,wholePageBeyondViewport:true,encryptedLoginRows:true,keyFileUnchanged:true,liveBackendUnchanged:true,realFilledFormSubmitted:true,personalCookiesRetained:true,manualSaveOnly:true,strongPasswordReachedSignup:true}},null,2)+'\n');
 console.log('PASS native owned Personal Browser: real extension review/permissions/toolbar action/disable, UI entry/Chromium pixels, zoom menu/keys/default/private isolation, PNG/PDF exports, tab-scoped find/fit, positive private native login fill, generated form submission/cookies, reload and forwarded-capability refusal; full browser/password parity remains open.');console.log('Proof:',proof);
}finally{if(native.exitCode===null&&native.signalCode===null){const exit=new Promise(r=>native.once('exit',r));native.kill('SIGTERM');await exit;}fs.closeSync(log);pages.closeAllConnections();await new Promise(resolve=>pages.close(resolve));}
