// Self-contained package, generated data and fresh fixed-catalog cache; no external list fetch or Keychain.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import readline from 'node:readline';
import {spawn,spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {spawnHost} from './host.mjs';
import {seedFilterCache} from './filter-cache.mjs';
assert.equal(process.env.HYDOR_ISOLATED,'1');assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1');
const root=path.resolve(import.meta.dirname,'../..'),app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtime=process.env.HYDOR_TEST_RUNTIME||path.join(app,'Contents/Resources/runtime'),executable=process.env.HYDOR_TAURI_EXE||path.join(app,'Contents/MacOS/hydor-tauri');
const source=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8')).source;assert.equal(source.modified,false);
for(const file of ['server/browser/session.ts','server/browser/browsing.ts','server/browser/owned-adblock-engine.ts','desktop/adblock-lists.cjs','shared/browser.ts']){const original=spawnSync('git',['show',source.base+':'+file],{cwd:root,encoding:'utf8'});assert.equal(original.status,0);assert.equal(fs.readFileSync(path.join(root,file),'utf8'),original.stdout,'Package/source match: '+file);}
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-filtering-')),home=path.join(scratch,'home'),data=path.join(scratch,'data'),folder=path.join(home,'generated-files');
for(const dir of [home,data,folder,path.join(home,'.claude'),path.join(home,'.codex'),path.join(scratch,'tmp')])fs.mkdirSync(dir,{recursive:true,mode:0o700});
const received=[];const pages=http.createServer((req,res)=>{
 res.setHeader('access-control-allow-origin','*');res.setHeader('cache-control','no-store');
 if(req.url==='/qa-received'){res.setHeader('content-type','application/json');res.end(JSON.stringify(received));return;}
 if(req.url.startsWith('/generated-native-ad.js')){received.push(req.url);res.setHeader('content-type','application/javascript');res.end('window.generatedNativeAdRan=true;');return;}
 res.setHeader('content-type','text/html');res.end(req.url==='/blank'?'<title>Generated filter startup</title><p>Generated blank startup</p>':'<title>Generated filter page</title><p>Generated local filter page</p><script src="/generated-native-ad.js'+new URL(req.url,'http://fixture').search+'"></script>');
});await new Promise(resolve=>pages.listen(0,'127.0.0.1',resolve));const origin='http://127.0.0.1:'+pages.address().port;
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));const port=listener.address().port;await new Promise(resolve=>listener.close(resolve));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof.js'),settings={mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,bridgeFixtureFolder:folder};fs.writeFileSync(config,JSON.stringify(settings));
const live=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=live();
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),settings,{stdio:['pipe','pipe','inherit']}),hostGone=new Promise(resolve=>host.once('exit',resolve)),lines=readline.createInterface({input:host.stdout});
try{
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Generated bootstrap timeout')),35000);lines.once('line',line=>{clearTimeout(timer);resolve(JSON.parse(line));});host.once('exit',()=>{clearTimeout(timer);reject(Error('Generated bootstrap stopped'));});});
 const call=async(url,body,method='POST')=>{const response=await fetch('http://127.0.0.1:'+port+url,{method,headers:{cookie:'wa_session='+ready.token,origin:'http://127.0.0.1:'+port,'content-type':'application/json'},body:JSON.stringify(body)});assert(response.ok,url+': '+response.status);};
 await call('/api/tour',{version:1000});await call('/api/browser/settings',{enabled:true,chrome:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true},'PUT');await call('/api/browser/browsing/prefs',{home:origin+'/blank',suggest:false,importOffered:true,adblock:true,cookieBanners:true,adLists:[]},'PATCH');
}finally{host.stdin.end();await hostGone;lines.close();}
const cache=path.join(data,'browser/adblock'),generatedCacheWrites=await seedFilterCache(root,data,'|'+origin+'/generated-native-ad.js$script');assert(!fs.existsSync(path.join(cache,'engine.bin')),'Actual packaged engine must build its own generated cache');
fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/filtering-proof.js'),'utf8').replace('__FIXTURE__',JSON.stringify({origin})));
const env={PATH:[path.join(runtime,'node/bin'),path.join(runtime,'bin'),'/usr/bin','/bin','/usr/sbin','/sbin'].join(':'),HOME:home,DATA_DIR:data,CLAUDE_CONFIG_DIR:path.join(home,'.claude'),CODEX_HOME:path.join(home,'.codex'),TMPDIR:path.join(scratch,'tmp'),HYDOR_TEST_NO_KEYCHAIN:'1',HYDOR_ISOLATED:'1',CUDA_VISIBLE_DEVICES:'',HYDOR_EMBED:'off',HYDOR_SUGGEST:'off',CLAUDE_BIN:path.join(scratch,'no-claude'),CODEX_BIN:path.join(scratch,'no-codex')};
const fd=fs.openSync(path.join(scratch,'native.log'),'w'),child=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',fd,fd]}),gone=new Promise(resolve=>child.once('exit',resolve));
try{
 const code=await Promise.race([gone,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native filtering timeout: '+scratch)),120000);timer.unref();})]);const result=JSON.parse(fs.readFileSync(proof,'utf8'));result.source=source;result.generatedCacheWrites=generatedCacheWrites;result.receivedRequests=received;result.liveBackendUnchanged=live()===before;fs.writeFileSync(proof,JSON.stringify(result,null,2)+'\n');console.log('Proof: '+proof);
 assert.equal(code,0,JSON.stringify(result));assert.equal(result.ok,true);for(const key of ['ordinaryStartup','normalBlocked','privateBlocked','privateMetadataZero','allowSwitchUI','reenableSwitchUI','statisticsResetUI','retainedPageCounts','reload','liveBackendUnchanged'])assert.equal(result[key],true,key);assert.equal(result.documentVisibility,'hidden');assert.equal(result.cookieExposed,false);assert.equal(received.length,result.allowedRequests);assert(received.length>0&&received.every(url=>url.includes('case=private')));assert(fs.existsSync(path.join(cache,'engine.bin')),'Packaged engine built the generated fresh-list cache');
 const stats=JSON.parse(fs.readFileSync(path.join(cache,'stats.json'),'utf8'));assert(stats.ads+stats.trackers>=1,'Post-reload normal request is durably counted');const Database=createRequire(path.join(runtime,'server/package.json'))('better-sqlite3'),db=new Database(path.join(data,'hydor.db'),{readonly:true});let savedTabs;try{const row=db.prepare('select v from kv where k=?').get('browser.browsing.tabs');assert(row,'Final normal tabs are saved before actual backend shutdown');savedTabs=JSON.parse(row.v);assert(savedTabs.tabs.includes(origin+'/page?case=after-reload'),'Latest generated normal tab survives backend quit');assert(!savedTabs.tabs.some(url=>url.includes('case=private')),'Private tabs are absent from the saved restart list');}finally{db.close();}result.savedTabsAfterQuit=true;result.pendingStatsSavedAfterQuit=true;fs.writeFileSync(proof,JSON.stringify(result,null,2)+'\n');assert(!fs.existsSync(path.join(data,'vault.key')));console.log('PASS actual native ordinary filtering: fixed fresh-cache startup, generated normal/private blocking, real shield allow/reenable, durable reset and reload. No physical/provider/live-vault acceptance.');
}finally{if(child.exitCode===null&&child.signalCode===null){child.kill('SIGTERM');await gone;}fs.closeSync(fd);pages.closeAllConnections();await new Promise(resolve=>pages.close(resolve));}
