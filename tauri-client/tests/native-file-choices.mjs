// Actual WebKit picker UI and Chromium inputs, using generated file selections only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import net from 'node:net';
import crypto from 'node:crypto';
import readline from 'node:readline';
import {spawn,spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
assert.equal(process.platform,'darwin');assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1');assert.equal(process.env.HYDOR_ISOLATED,'1');
const root=path.resolve(import.meta.dirname,'../..'),app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtime=process.env.HYDOR_TEST_RUNTIME||path.join(app,'Contents/Resources/runtime'),executable=process.env.HYDOR_TAURI_EXE||path.join(app,'Contents/MacOS/hydor-tauri');
const source=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8')).source;
for(const file of ['server/browser/file-choice-store.ts','server/browser/tab-file-choices.ts','server/browser/file-choice-routes.ts','server/browser/tab.ts','web/src/features/browser/FilePicker.tsx','web/src/features/browser/LiveView.tsx']){
 const old=spawnSync('git',['show',source.base+':'+file],{cwd:root,encoding:'utf8'});assert.equal(old.status,0,'Packaged feature source: '+file);assert.equal(fs.readFileSync(path.join(root,file),'utf8'),old.stdout,'Matching package source: '+file);
}
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-files-')),home=path.join(scratch,'home'),data=path.join(scratch,'data'),folder=path.join(home,'generated-files');
for(const p of [home,data,folder,path.join(home,'.claude'),path.join(home,'.codex'),path.join(scratch,'tmp')])fs.mkdirSync(p,{recursive:true,mode:0o700});
const vault=crypto.randomBytes(32);fs.writeFileSync(path.join(data,'vault.key'),vault,{mode:0o600});
const requests=[],received=[],fixtureErrors=[];
const pages=http.createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,'http://fixture');requests.push({method:req.method,path:url.pathname,tag:url.searchParams.get('tag')});
 if(req.method==='POST'){
  let total=0;const chunks=[];for await(const chunk of req){total+=chunk.length;if(total>20*1024*1024){res.writeHead(413).end();return;}chunks.push(chunk);}
  if(url.pathname==='/picked'){
   const rows=JSON.parse(Buffer.concat(chunks).toString());assert(Array.isArray(rows));received.push({tag:url.searchParams.get('tag'),files:rows.map(row=>{assert.equal(typeof row.text,'string');return {name:row.name,relative:row.relative,size:Buffer.byteLength(row.text),sha256:crypto.createHash('sha256').update(row.text).digest('hex')};})});
  }
  res.setHeader('content-type','application/json');res.end('{}');return;
 }
 res.setHeader('content-type','text/html');
 if(url.pathname==='/iframe'){res.end('<title>Generated iframe picker</title><script>addEventListener("message",event=>{if(event.origin==="http://localhost:'+pages.address().port+'"&&event.data?.tag==="iframe")document.title="Delivered iframe";});</script><iframe src="http://localhost:'+pages.address().port+'/pick?tag=iframe" style="position:fixed;left:0;top:0;width:100vw;height:100vh;border:0"></iframe>');return;}
 const tag=url.searchParams.get('tag')||'main',directory=tag==='folder';
 assert(['main','folder','iframe','stale'].includes(tag));
 res.end(`<title>Generated picker ${tag}</title><style>body{margin:0;background:#123c56;color:white}input{position:fixed;left:20px;top:20px;width:260px;height:50px}button{position:fixed;left:20px;top:100px;width:260px;height:35px}</style><form method="POST" action="/submitted"><input id="files" type="file" ${directory?'webkitdirectory':'multiple'} onclick="fetch('/clicked?tag=${tag}')"><button type="button" id="inspect">Inspect previous selection</button><button type="submit" style="top:160px">Submit</button></form><output id="status" style="position:fixed;left:20px;top:220px">Waiting</output><script>
 async function report(tag){const rows=[];for(const file of document.querySelector('#files').files)rows.push({name:file.name,relative:file.webkitRelativePath,text:await file.text()});await fetch('/picked?tag='+tag,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(rows)});document.querySelector('#status').textContent='Chosen '+rows.length;document.title='Delivered '+tag;if(tag==='iframe')parent.postMessage({tag},'*');}
 let inspected=0;document.querySelector('#files').onchange=()=>report(${JSON.stringify(tag)});document.querySelector('#inspect').onclick=()=>report(inspected++?'reloaded':'retained');
 </script>`);
 }catch(error){fixtureErrors.push(String(error));res.statusCode=500;res.end('Generated fixture failed');}
});
await new Promise(resolve=>pages.listen(0,'127.0.0.1',resolve));const pageOrigin='http://127.0.0.1:'+pages.address().port;
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));const port=listener.address().port;await new Promise(resolve=>listener.close(resolve));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),settings={mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,bridgeFixtureFolder:folder,proofWindowSize:{width:1200,height:800}};fs.writeFileSync(config,JSON.stringify(settings));
const live=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=live();
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),settings,{stdio:['pipe','pipe','ignore']});const lines=readline.createInterface({input:host.stdout}),hostGone=new Promise(resolve=>host.once('exit',resolve));
try{
 const ready=await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Private file bootstrap timeout')),35000);lines.once('line',line=>{clearTimeout(timeout);resolve(JSON.parse(line));});host.once('exit',()=>{clearTimeout(timeout);reject(Error('Private file bootstrap stopped'));});});
 const call=async(url,body,method=body===undefined?'GET':'POST')=>{const response=await fetch('http://127.0.0.1:'+port+url,{method,headers:{cookie:'wa_session='+ready.token,origin:'http://127.0.0.1:'+port,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,url+':'+response.status);return response.json();};
 await call('/api/tour',{version:1000});const browsers=await call('/api/browser/settings');const chrome=browsers.chromes.find(c=>c.source!=='desktop'&&!c.shell);assert(chrome);
 const wrapper=path.join(home,'Applications/Google Chrome.app/Contents/MacOS/Google Chrome');fs.mkdirSync(path.dirname(wrapper),{recursive:true});const quote=s=>"'"+s.replaceAll("'","'\\''")+"'";
 fs.writeFileSync(wrapper,'#!/bin/sh\nexec '+quote(chrome.path)+' --use-mock-keychain --password-store=basic "$@"\n',{mode:0o700});
 await call('/api/browser/settings',{enabled:true,chrome:wrapper,headless:true},'PUT');await call('/api/browser/browsing/prefs',{suggest:false,importOffered:true},'PATCH');
}finally{host.stdin.end();await hostGone;lines.close();}
const script=path.join(scratch,'proof.js'),proof=path.join(scratch,'proof.json');fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/file-choices-proof.js'),'utf8').replace('__FIXTURE__',JSON.stringify({pageOrigin})));
const env={PATH:[path.join(runtime,'node/bin'),path.join(runtime,'bin'),'/usr/bin','/bin','/usr/sbin','/sbin'].join(':'),HOME:home,DATA_DIR:data,CLAUDE_CONFIG_DIR:path.join(home,'.claude'),CODEX_HOME:path.join(home,'.codex'),TMPDIR:path.join(scratch,'tmp'),HYDOR_TEST_NO_KEYCHAIN:'1',HYDOR_ISOLATED:'1',CUDA_VISIBLE_DEVICES:'',HYDOR_EMBED:'off',HYDOR_SUGGEST:'off',CLAUDE_BIN:path.join(scratch,'no-claude'),CODEX_BIN:path.join(scratch,'no-codex')};
const fd=fs.openSync(path.join(scratch,'native.log'),'w'),child=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script,'--scratch-resize'],{env,stdio:['ignore',fd,fd]}),gone=new Promise(resolve=>child.once('exit',resolve));
try{
 const code=await Promise.race([gone,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native file proof timeout: '+scratch)),160000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof)):{};result.source=source;result.received=received;result.requests=requests;result.fixtureErrors=fixtureErrors;result.liveBackendUnchanged=live()===before;fs.writeFileSync(proof,JSON.stringify(result,null,2)+'\n');console.log('Proof:',proof);
 assert.equal(code,0,JSON.stringify(result));assert.equal(result.ok,true);assert.equal(result.liveBackendUnchanged,true);assert.equal(result.cookieExposed,false);
 const hash=text=>crypto.createHash('sha256').update(text).digest('hex');
 assert.deepEqual(received.map(row=>row.tag).sort(),['folder','iframe','main','reloaded','retained']);
 const main=received.find(row=>row.tag==='main');assert.deepEqual(main.files,[{name:'résumé.txt',relative:'',size:Buffer.byteLength('Generated café QA'),sha256:hash('Generated café QA')},{name:'empty.txt',relative:'',size:0,sha256:hash('')},{name:'chunked.txt',relative:'',size:8*1024*1024+17,sha256:hash('x'.repeat(8*1024*1024+17))}]);
 assert.deepEqual(received.find(row=>row.tag==='retained').files,main.files);assert.deepEqual(received.find(row=>row.tag==='reloaded').files,main.files);assert.deepEqual(fixtureErrors,[]);
 assert.deepEqual(received.find(row=>row.tag==='folder').files,[{name:'one.txt',relative:'Generated/sub/one.txt',size:3,sha256:hash('one')}]);
 assert.deepEqual(received.find(row=>row.tag==='iframe').files,[{name:'frame.txt',relative:'',size:5,sha256:hash('frame')}]);
 assert(!requests.some(req=>req.method==='POST'&&req.path==='/submitted'),'No app-added form submit');assert(fs.readFileSync(path.join(data,'vault.key')).equals(vault));
 assert(!fs.existsSync(path.join(data,'vault.key.tauri.sealed')));assert.deepEqual(fs.readdirSync(path.join(data,'browser-file-choices')),[],'Private selected copies removed on owned-host shutdown');
 console.log('PASS actual native file picker UI: generated single/multiple/empty/Unicode/folder/OOPIF bytes, cancel retains prior input, stale delivery refused, reload and compact bounds. Physical device pickers remain separate acceptance.');
}finally{if(child.exitCode===null&&child.signalCode===null){child.kill('SIGTERM');await gone;}fs.closeSync(fd);pages.closeAllConnections();await new Promise(resolve=>pages.close(resolve));}
