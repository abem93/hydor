// Generated local incoming pages and default-choice replies; never changes an OS default.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import readline from 'node:readline';
import {spawn,spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {spawnHost} from './host.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1');assert.equal(process.env.HYDOR_ISOLATED,'1');
const root=path.resolve(import.meta.dirname,'../..'),app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app'),runtime=path.join(app,'Contents/Resources/runtime');
const source=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8')).source;
for(const file of ['tauri-client/src-tauri/src/native_links.rs','tauri-client/src-tauri/native/default_browser.m','tauri-client/src-tauri/src/desktop-bridge.js','tauri-client/src-tauri/src/main.rs','tauri-client/src-tauri/Info.plist','web/src/features/browser/links.ts']){
 const old=spawnSync('git',['show',source.base+':'+file],{cwd:root,encoding:'utf8'});assert.equal(old.status,0);assert.equal(fs.readFileSync(path.join(root,file),'utf8'),old.stdout,'Matching package source: '+file);
}
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-links-')),home=path.join(scratch,'home'),data=path.join(scratch,'data'),folder=path.join(home,'generated-pages');
for(const directory of [home,data,folder,path.join(home,'.claude'),path.join(home,'.codex'),path.join(scratch,'tmp')])fs.mkdirSync(directory,{recursive:true,mode:0o700});
const file=path.join(folder,'incoming.html');fs.writeFileSync(file,'<title>Generated incoming local HTML</title><p>Generated local page</p>');
const seen=[];const pages=http.createServer((request,response)=>{seen.push(request.url);response.setHeader('content-type','text/html');response.end('<title>Generated incoming '+request.url+'</title><p>Generated local page</p>');});await new Promise(resolve=>pages.listen(0,'127.0.0.1',resolve));
const pageOrigin='http://127.0.0.1:'+pages.address().port;
const urls=[pageOrigin+'/first',pageOrigin+'/second',pathToFileURL(file).href];
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));const port=listener.address().port;await new Promise(resolve=>listener.close(resolve));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof.js');
const settings={mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,bridgeFixtureFolder:folder,proofWindowSize:{width:1280,height:800}};
fs.writeFileSync(config,JSON.stringify(settings));
const live=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=live();
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),settings,{stdio:['pipe','pipe','ignore']});const lines=readline.createInterface({input:host.stdout}),hostGone=new Promise(resolve=>host.once('exit',resolve));
try{
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Private bootstrap timeout')),35000);lines.once('line',line=>{clearTimeout(timer);resolve(JSON.parse(line));});host.once('exit',()=>{clearTimeout(timer);reject(Error('Private bootstrap stopped'));});});
 const call=async(url,body,method='POST')=>{const response=await fetch('http://127.0.0.1:'+port+url,{method,headers:{cookie:'wa_session='+ready.token,origin:'http://127.0.0.1:'+port,'content-type':'application/json'},body:JSON.stringify(body)});assert(response.ok,'Generated setup '+url+': '+response.status);};
 await call('/api/tour',{version:1000});await call('/api/browser/settings',{enabled:true,chrome:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true},'PUT');
}finally{host.stdin.end();await hostGone;lines.close();}
fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/incoming-links-proof.js'),'utf8').replace('__FIXTURES__',JSON.stringify({urls})));
const env={PATH:[path.join(runtime,'node/bin'),path.join(runtime,'bin'),'/usr/bin','/bin','/usr/sbin','/sbin'].join(':'),HOME:home,DATA_DIR:data,CLAUDE_CONFIG_DIR:path.join(home,'.claude'),CODEX_HOME:path.join(home,'.codex'),TMPDIR:path.join(scratch,'tmp'),HYDOR_TEST_NO_KEYCHAIN:'1',HYDOR_ISOLATED:'1',CUDA_VISIBLE_DEVICES:'',HYDOR_EMBED:'off',HYDOR_SUGGEST:'off',CLAUDE_BIN:path.join(scratch,'no-claude'),CODEX_BIN:path.join(scratch,'no-codex')};
const log=fs.openSync(path.join(scratch,'native.log'),'w');const child=spawn(path.join(app,'Contents/MacOS/hydor-tauri'),['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script,...urls.flatMap(url=>['--scratch-open-url',url])],{env,stdio:['ignore',log,log]});const gone=new Promise(resolve=>child.once('exit',resolve));
try{
 const code=await Promise.race([gone,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Private incoming-link proof timeout: '+scratch)),120000);timer.unref();})]);
 const result=JSON.parse(fs.readFileSync(proof,'utf8'));result.source=source;result.liveBackendUnchanged=live()===before;result.generatedHTTPRequests=seen;fs.writeFileSync(proof,JSON.stringify(result,null,2)+'\n');console.log('Proof:',proof);
 assert.equal(code,0,JSON.stringify(result));assert.equal(result.ok,true);assert.equal(result.liveBackendUnchanged,true);assert.deepEqual(result.nativeLinks,{fixture:true,defaultReads:0,defaultRequests:0,received:3});for(const field of ['incomingTabs','incomingTabRows','incomingOrder','normalTabs','localHTML','defaultBrowserUI','generatedChoice'])assert.equal(result[field],true,field);assert.equal(result.cookieExposed,false);assert(!fs.existsSync(path.join(data,'vault.key.tauri.sealed')));console.log('PASS actual native incoming web/file tabs and existing default-browser UI, with generated OS replies only.');
}finally{if(child.exitCode===null&&child.signalCode===null){child.kill('SIGTERM');await gone;}fs.closeSync(log);pages.closeAllConnections();await new Promise(resolve=>pages.close(resolve));}
