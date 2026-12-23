// Owned scratch app, generated preferences and simulated shortcuts/notification center only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import {spawn,spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const exe=process.env.HYDOR_TAURI_EXE||path.join(root,'tauri-client/src-tauri/target/debug/hydor-tauri');
const runtime=process.env.HYDOR_TEST_RUNTIME||path.join(root,'tauri-client/runtime');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-quick-startup-')),home=path.join(scratch,'home'),data=path.join(scratch,'data');fs.mkdirSync(home);fs.mkdirSync(data);
const setting=path.join(data,'quick.json');fs.writeFileSync(setting,JSON.stringify({shortcut:'Control+Alt+H'}),{mode:0o600});
const dummy=path.join(data,'unused-quick.js');fs.writeFileSync(dummy,'');
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=livePid();
const env=Object.fromEntries(['PATH','HOME','LANG','TZ','TERM'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));env.CUDA_VISIBLE_DEVICES='';
const results=[];
for(let phase=0;phase<3;phase++){
 const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
 const config=path.join(scratch,`config-${phase}.json`),script=path.join(scratch,`script-${phase}.js`),proof=path.join(scratch,`proof-${phase}.json`);
 const taken=phase===2?'Control+Alt+J':'Control+Alt+H',attempts=phase===1?0:1;
 fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,noticeFixture:{initialAuthorization:'authorized'},quickProof:{script:dummy,output:path.join(data,`unused-proof-${phase}.json`),taken}}));
 fs.writeFileSync(script,`(async()=>{if(window.__startupProof)return;window.__startupProof=true;const check=(v,m)=>{if(!v)throw Error(m);};const wait=async(fn,m)=>{const end=Date.now()+20000;while(Date.now()<end){const value=await fn();if(value)return value;await new Promise(r=>setTimeout(r,50));}throw Error(m);};try{
 const d=await wait(()=>window.hydorDesktop,'Desktop bridge');
 const q=await wait(async()=>{const value=await d.quick.state();return value.fixtureStartupSettled?value:null;},'Startup warning settled');
 check(q.setting===${JSON.stringify(taken)}&&!q.on&&q.why==='taken','Saved shortcut remains a reported conflict');
 const n=await wait(async()=>{const value=await d.notices();return value.fixture.attempts===${attempts}&&value.fixture.accepted===${attempts}?value:null;},'Expected notice count');
 check(n.fixture.authorizations===0,'Startup warning never prompts for permission');
 ${phase===1?"const changed=await d.quick.set('Control+Alt+J');check(changed.on&&changed.setting==='Control+Alt+J','Settings repairs the shortcut');":''}
 window.__hydorScratchProof={done:true,ok:true,phase:${phase},attempts:n.fixture.attempts,accepted:n.fixture.accepted,noPrompt:true,savedConflict:true,settingsRepair:${phase===1}};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error)};}})()`);
 const log=fs.openSync(path.join(scratch,`native-${phase}.log`),'w'),app=spawn(exe,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',log,log]});const exited=new Promise(r=>app.once('exit',r));
 try{const status=await Promise.race([exited,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native startup timeout: '+scratch)),45000);timer.unref();})]);const result=JSON.parse(fs.readFileSync(proof,'utf8'));assert.equal(status,0,JSON.stringify(result));assert(result.ok,JSON.stringify(result));results.push(result);
 const saved=JSON.parse(fs.readFileSync(setting,'utf8'));assert.equal(saved.shortcut,phase===0?'Control+Alt+H':'Control+Alt+J');assert.equal(saved.told,phase===1?null:`${taken}:taken`);
 }finally{if(app.exitCode===null&&app.signalCode===null){app.kill('SIGTERM');await exited;}fs.closeSync(log);}
}
assert.equal(livePid(),before,'Live backend unchanged');assert(!fs.existsSync(path.join(data,'vault.key')));fs.writeFileSync(path.join(scratch,'proof.json'),JSON.stringify({ok:true,results,noRealShortcuts:true,noRealNotifications:true,noKeychain:true,liveBackendUnchanged:true},null,2));console.log('PASS native Quick startup: first conflict warned once, relaunch quiet, Settings repair and changed conflict warned, no authorization prompts.');console.log('Proof:',path.join(scratch,'proof.json'));
