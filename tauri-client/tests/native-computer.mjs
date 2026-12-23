// Real Tauri + private supervisor IPC; fake driver/server in a disposable runtime clone.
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
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-computer-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),runtime=path.join(scratch,'runtime');fs.mkdirSync(home);fs.mkdirSync(data);
const copy=spawnSync('/bin/cp',['-cR',original,runtime],{encoding:'utf8'});assert.equal(copy.status,0,copy.stderr);
const {build}=createRequire(path.join(root,'package.json'))('esbuild');
const entry=path.join(runtime,'server/dist/server/index.js');
await build({entryPoints:[path.join(root,'tauri-client/tests/computer-fixture.ts')],outfile:entry,bundle:true,platform:'node',format:'esm',target:'node22',packages:'external'});
const manifest=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8'));manifest.critical['server/dist/server/index.js']=crypto.createHash('sha256').update(fs.readFileSync(entry)).digest('hex');fs.writeFileSync(path.join(runtime,'runtime.json'),JSON.stringify(manifest));
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));
assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof-script.js');
fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server')}));
fs.writeFileSync(script,`(async()=>{if(window.__computerFixtureRunning)return;window.__computerFixtureRunning=true;try{const until=Date.now()+20000;while(Date.now()<until){const r=await fetch('/fixture');if(r.ok){const p=await r.json();if(p.phase==='waiting-stop'){if(!p.releaseFailedClosed){let refused=false;try{await window.hydorDesktop.stopComputer();}catch{refused=true;}if(!refused)throw Error('Failed cleanup acknowledged');}else if(await window.hydorDesktop.stopComputer()!==1)throw Error('Stop count');}if(p.phase==='done'){window.__hydorScratchProof={...p,done:true,cookieExposed:document.cookie.includes('wa_session=')};return;}}await new Promise(r=>setTimeout(r,50));}throw Error('Fixture timeout');}catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error)};}})()`);
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=livePid();
const env=Object.fromEntries(['PATH','HOME','LANG','TZ','TERM'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));env.CUDA_VISIBLE_DEVICES='';
const log=fs.openSync(path.join(scratch,'native.log'),'w'),app=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',log,log]});
const exited=new Promise(r=>app.once('exit',r));let ok=false;
try{
 const status=await Promise.race([exited,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native computer fixture timeout')),45000);timer.unref();})]);
 const result=JSON.parse(fs.readFileSync(proof,'utf8'));assert.equal(status,0,JSON.stringify(result));assert.equal(result.ok,true,JSON.stringify(result));assert.equal(result.cookieExposed,false);assert(result.heldInputReleased&&result.controlsRetainedDuringRelease&&result.releaseFailedClosed);assert(result.permissionInspection&&result.permissionRequestsSimulated&&result.invalidPermissionRefused);
 assert.equal(livePid(),before,'Live backend remains untouched');assert(!fs.existsSync(path.join(data,'vault.key')),'No plaintext key fixture');
 ok=true;console.log('PASS real native Escape acknowledgment, inactive/stopped refusal, inactive-overlay refusal, ready/visible and capture-concealment acknowledgment and private Stop with held-input cleanup/failure retry plus simulated permission inspection/requests; no OS keys or input driver used.');console.log('Proof:',proof);
}finally{
 if(app.exitCode===null&&app.signalCode===null){app.kill('SIGTERM');await exited;}fs.closeSync(log);if(ok)fs.rmSync(runtime,{recursive:true,force:true});
}
