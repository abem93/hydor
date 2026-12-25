// Real scratch supervisor, full HTTP backend and Chromium. No GUI/Keychain; native vault operations are explicitly refused.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import crypto from 'node:crypto';
import readline from 'node:readline';
import {spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1');assert.equal(process.env.HYDOR_ISOLATED,'1');
const root=path.resolve(import.meta.dirname,'../..'),scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-headless-extensions-'));
const runtime=process.env.HYDOR_TEST_RUNTIME||path.join(root,'tauri-client/runtime'),serverRoot=process.env.HYDOR_TEST_SERVER_ROOT||root;
const home=path.join(scratch,'home'),data=path.join(scratch,'data');for(const p of[home,data,path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(p,{recursive:true,mode:0o700});
const pages=http.createServer((_req,res)=>{res.setHeader('Content-Type','text/html');res.end('<!doctype html><title>Generated headless task page</title><p>Generated normal page</p>');});
await new Promise(resolve=>pages.listen(0,'127.0.0.1',resolve));const pageOrigin='http://127.0.0.1:'+pages.address().port;
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));const port=listener.address().port;await new Promise(resolve=>listener.close(resolve));assert.notEqual(port,8790);
const origin='http://127.0.0.1:'+port,config={mode:'scratch',headless:true,nativeVault:true,home,dataDir:data,port,runtimeRoot:runtime,serverRoot};
const log=fs.openSync(path.join(scratch,'host.log'),'w',0o600),host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),config,{stdio:['pipe','pipe',log]});
const exited=new Promise(resolve=>host.once('exit',resolve)),lines=readline.createInterface({input:host.stdout});let cookie='',ok=false,result;
const call=async(route,body,method=body===undefined?'GET':'POST')=>{assert(route.startsWith('/api/'));const response=await fetch(origin+route,{method,headers:{cookie,origin,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,route+': '+response.status);return response.json();};
const wait=async(fn,label)=>{for(let i=0;i<120;i++){if(await fn())return;await new Promise(resolve=>setTimeout(resolve,50));}throw Error(label);};
try{
 const messageTypes=[];
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Generated headless startup timeout')),35000);const receive=line=>{try{const value=JSON.parse(line);messageTypes.push({type:value.type,headless:value.headless,tokenPresent:Object.hasOwn(value,'token')});if(value.type==='vault-request'){assert.equal(typeof value.id,'string');host.stdin.write(JSON.stringify({type:'vault-reply',id:value.id,ok:false,error:'Generated fixture has no native vault provider'})+'\n');}if(value.type==='ready'){clearTimeout(timer);resolve(value);}}catch(error){clearTimeout(timer);reject(error);}};lines.on('line',receive);host.once('exit',code=>{clearTimeout(timer);reject(Error('Generated headless startup stopped: '+code));});});
 fs.writeFileSync(path.join(scratch,'startup-message-types.json'),JSON.stringify(messageTypes,null,2)+'\n',{mode:0o600});
 assert(ready.headless&&ready.type==='ready'&&!('token'in ready),'Headless readiness exposes no desktop sign-in token');
 assert.equal((await fetch(origin+'/api/browser/extensions')).status,401,'Unauthenticated clients cannot inspect extensions');
 const token=fs.readFileSync(path.join(data,'setup-token'),'utf8').trim(),password=crypto.randomBytes(24).toString('base64url');
 const setup=await fetch(origin+'/api/auth/setup',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({token,password})});assert(setup.ok);cookie=setup.headers.get('set-cookie').split(';')[0];assert(cookie.startsWith('wa_session='));
 assert.equal((await call('/api/auth/state')).desktop,false,'This host has no desktop identity');
 const settings=await call('/api/browser/settings');const chrome=settings.chromes.find(c=>c.source!=='desktop'&&!c.shell);assert(chrome,'A full generated-profile Chromium is required');
 await call('/api/browser/settings',{enabled:true,headless:true,chrome:chrome.path,blockPrivate:true},'PUT');
 const profile=(await call('/api/browser/profiles',{name:'Generated headless QA profile'})).profile,key='claude:generated-headless-profile',base='/api/browser/sessions/'+encodeURIComponent(key);
 await call(base+'/options',{profile:profile.id},'PATCH');await call(base+'/open',{});await call(base+'/takeover',{on:true});
 const folder=path.join(home,'generated-extension');fs.mkdirSync(folder,{mode:0o700});
 fs.writeFileSync(path.join(folder,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated headless extension',version:'1.0',host_permissions:[pageOrigin+'/*'],content_scripts:[{matches:[pageOrigin+'/*'],js:['content.js'],run_at:'document_end'}]}));
 fs.writeFileSync(path.join(folder,'content.js'),"const e=document.createElement('p');e.textContent='Approved headless extension running';document.body.append(e);");
 const installed=await call('/api/browser/extensions/folder',{path:folder}),id=installed.extension.id;
 await call('/api/browser/extensions/'+id,{agents:true},'PATCH');
 const navigate=async tag=>{await call(base+'/navigate',{url:pageOrigin+'/'+tag});await wait(async()=>{const view=(await call(base)).view;return view.tabs.some(t=>t.active&&!t.loading&&t.url===pageOrigin+'/'+tag);},'Generated headless page loaded');};
 const count=async()=>{const view=(await call(base)).view;return(await call(base+'/find',{target:view.tabs.find(t=>t.active).id,text:'Approved headless extension running',matchCase:true})).count;};
 await navigate('legacy');assert.equal(await count(),0,'Saved task flag grants no execution');
 let review=await call('/api/browser/extensions/reviews/prepare',{id});await call('/api/browser/extensions/reviews/approve',{token:review.token,agents:false});await navigate('personal-only');assert.equal(await count(),0,'Personal consent is not task consent');
 review=await call('/api/browser/extensions/reviews/prepare',{id});const approved=await call('/api/browser/extensions/reviews/approve',{token:review.token,agents:true});assert.equal(approved.activation,'active','The live headless named profile activates the approved copy');
 await navigate('approved');await wait(async()=>await count()===1,'The actual headless content script executes');
 await call('/api/browser/extensions/'+id,{agents:false},'PATCH');await navigate('withdrawn');assert.equal(await count(),0,'Headless task revocation unloads the copy');assert((await call(base)).view.open,'The healthy task browser stays open');
 assert(!fs.existsSync(path.join(data,'vault.key')),'No plaintext vault fallback is created');assert(!fs.existsSync(path.join(data,'vault.key.tauri.sealed')),'The fixture never successfully stores a native vault key');
 result={ok:true,sourceBackedScratchSupervisor:true,fullHttpBackend:true,desktopIdentity:false,readyTokenExposed:false,unauthenticatedDenied:true,normalWebSetup:true,namedProfileApprovedCode:true,noLegacyOrPersonalOnlyGrant:true,liveRevocation:true,healthyBrowserRetained:true,realKeychainUsed:false,nativeVaultProviderUnavailable:true,vaultRequestsRefused:messageTypes.filter(value=>value.type==='vault-request').length,noPlaintextVaultFallback:true,generatedDataOnly:true,liveHandoff:false,serverRoot,compiledServerSha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(serverRoot,'dist/server/index.js'))).digest('hex')};ok=true;
}finally{
 host.stdin.end();if(host.exitCode===null&&host.signalCode===null)await Promise.race([exited,new Promise((_,reject)=>{const timer=setTimeout(()=>{host.kill('SIGKILL');reject(Error('Generated headless shutdown timeout'));},22000);timer.unref();})]);
 lines.close();fs.closeSync(log);pages.closeAllConnections();await new Promise(resolve=>pages.close(resolve));
 if(ok){const proof=path.join(scratch,'proof.json');fs.writeFileSync(proof,JSON.stringify(result,null,2)+'\n',{mode:0o600});console.log('Proof:',proof);}
 else console.log('Generated headless failure artifacts:',scratch);
}
