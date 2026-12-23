// Real Tauri/private supervisor/policy/bridge; the native center is simulated by scratch mode.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import net from 'node:net';
import {spawn,spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const executable=process.env.HYDOR_TAURI_EXE||path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app/Contents/MacOS/hydor-tauri');
const original=process.env.HYDOR_TEST_RUNTIME||path.resolve(path.dirname(executable),'../Resources/runtime');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-downloads-')),home=path.join(scratch,'home'),data=path.join(scratch,'data'),runtime=path.join(scratch,'runtime');fs.mkdirSync(home);fs.mkdirSync(data);
const copy=spawnSync('/bin/cp',['-cR',original,runtime],{encoding:'utf8'});assert.equal(copy.status,0,copy.stderr);
const {build}=createRequire(path.join(root,'package.json'))('esbuild');const entry=path.join(runtime,'server/dist/server/index.js');
await build({entryPoints:[path.join(root,'tauri-client/tests/download-fixture.ts')],outfile:entry,bundle:true,platform:'node',format:'esm',target:'node22',packages:'external'});
const manifest=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8'));manifest.critical['server/dist/server/index.js']=crypto.createHash('sha256').update(fs.readFileSync(entry)).digest('hex');fs.writeFileSync(path.join(runtime,'runtime.json'),JSON.stringify(manifest));
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));const port=listener.address().port;await new Promise(resolve=>listener.close(resolve));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof-script.js');
fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server')}));
fs.writeFileSync(script,`(async()=>{if(window.__downloadFixture)return;window.__downloadFixture=true;try{
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const download=(url,name)=>{const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();};
 history.pushState({},'', '/m/generated-foreign/');download('/fixture/download?denied=1','foreign.txt');await wait(600);
 history.pushState({},'', '/');download('/fixture/download?single=1','first.txt');
 const until=async count=>{for(let i=0;i<100;i++){const state=await fetch('/fixture/saved').then(r=>r.json());if(state.files>=count)return;await wait(50);}throw Error('Native file count did not reach '+count);};
 await until(1);
 for(let i=0;i<2;i++){const frame=document.createElement('iframe');frame.src='/fixture/download?same=1';document.body.append(frame);}
 await until(3);
 const blob=URL.createObjectURL(new Blob(['Generated blob download. No user data.\\n'],{type:'text/plain'}));download(blob,'generated-blob.txt');
 await until(4);await wait(100);URL.revokeObjectURL(blob);
 window.__hydorScratchProof={done:true,ok:true,privateSignIn:!document.cookie.includes('wa_session='),noRealSaveDialog:true,attemptedOwned:4,attemptedForeign:1};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error)};}})()`);
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=livePid();
const env=Object.fromEntries(['PATH','HOME','LANG','TZ','TERM'].filter(key=>process.env[key]).map(key=>[key,process.env[key]]));env.CUDA_VISIBLE_DEVICES='';
const log=fs.openSync(path.join(scratch,'native.log'),'w');let app=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',log,log]});let exited=new Promise(resolve=>app.once('exit',resolve));let ok=false;
try{
 const status=await Promise.race([exited,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native downloads timed out: '+scratch)),45000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;assert.equal(status,0,JSON.stringify(result));assert.equal(result?.ok,true,JSON.stringify(result));assert.equal(livePid(),before,'Live backend unchanged');assert(!fs.existsSync(path.join(data,'vault.key')));
 const downloads=path.join(data,'native-downloads'),files=fs.existsSync(downloads)?fs.readdirSync(downloads):[];
 assert.equal(files.length,4,'Four actual native downloads; foreign page must not save a fourth');
 const contents=files.map(file=>fs.readFileSync(path.join(downloads,file),'utf8'));
 assert.equal(contents.filter(text=>text==='Generated concurrent native download. No user data.\n').length,2,'Concurrent same-URL files keep separate destinations');
 assert.equal(contents.filter(text=>text==='Generated single native download. No user data.\n').length,1,'Single authenticated file');
 assert(!contents.some(text=>text.includes('Foreign route')),'Foreign route has no saved bytes');
 assert.equal(contents.filter(text=>text==='Generated blob download. No user data.\n').length,1,'Blob contents');
 assert(files.every(file=>/^[0-9a-f-]{36}-[^/]+$/.test(file)));assert(result.privateSignIn);
 const restartProof=path.join(scratch,'restart-proof.json');
 fs.writeFileSync(script,`fetch('/fixture/saved').then(r=>r.json()).then(state=>{window.__hydorScratchProof={done:true,ok:state.files===4,scratchDirectoryReused:state.files===4};}).catch(error=>{window.__hydorScratchProof={done:true,ok:false,error:String(error)};});`);
 app=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',restartProof,'--scratch-script',script],{env,stdio:['ignore',log,log]});exited=new Promise(resolve=>app.once('exit',resolve));
 const restarted=await Promise.race([exited,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native download restart timed out: '+scratch)),45000);timer.unref();})]);
 assert.equal(restarted,0);assert.equal(JSON.parse(fs.readFileSync(restartProof,'utf8')).scratchDirectoryReused,true);assert.equal(livePid(),before);
 fs.writeFileSync(proof,JSON.stringify({...result,filesVerified:true,concurrentSameUrl:true,foreignPageDenied:true,scratchOnly:true,scratchDirectoryReused:true}));
 ok=true;console.log('PASS native WebKit downloads: actual authenticated files and blob, concurrent same URL, foreign route denied, scratch-only destinations; no real Save dialog.');console.log('Proof:',proof);
}finally{if(app.exitCode===null&&app.signalCode===null){app.kill('SIGTERM');await exited;}fs.closeSync(log);if(ok)fs.rmSync(runtime,{recursive:true,force:true});}
