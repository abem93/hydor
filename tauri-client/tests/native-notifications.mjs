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
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-notifications-')),home=path.join(scratch,'home'),data=path.join(scratch,'data'),runtime=path.join(scratch,'runtime');fs.mkdirSync(home);fs.mkdirSync(data);
const copy=spawnSync('/bin/cp',['-cR',original,runtime],{encoding:'utf8'});assert.equal(copy.status,0,copy.stderr);
const {build}=createRequire(path.join(root,'package.json'))('esbuild');const entry=path.join(runtime,'server/dist/server/index.js');
await build({entryPoints:[path.join(root,'tauri-client/tests/notification-fixture.ts')],outfile:entry,bundle:true,platform:'node',format:'esm',target:'node22',packages:'external'});
const manifest=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8'));manifest.critical['server/dist/server/index.js']=crypto.createHash('sha256').update(fs.readFileSync(entry)).digest('hex');fs.writeFileSync(path.join(runtime,'runtime.json'),JSON.stringify(manifest));
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));const port=listener.address().port;await new Promise(resolve=>listener.close(resolve));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof-script.js');
fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),noticeFixture:{authorization:['denied','authorized'],delivery:[true,false,true,true],history:[{id:crypto.randomUUID(),path:'/s/generated-history'}],clickHistory:true}}));
fs.writeFileSync(script,`(async()=>{if(window.__noticeFixture)return;window.__noticeFixture=true;try{
 const assert=(value,label)=>{if(!value)throw Error(label);};const until=Date.now()+25000;
 const wait=async(test,label)=>{while(Date.now()<until){if(await test())return;await new Promise(resolve=>setTimeout(resolve,25));}throw Error(label);};
 const d=window.hydorDesktop,shown=[],opened=[];assert(d&&d.onNotices&&d.testNotice,'Notification bridge');d.onNotices(n=>shown.push(n),at=>opened.push(at));
 await wait(()=>opened.includes('/s/generated-history'),'Restored click');assert((await d.notices()).shows===null,'Initial authorization');
 assert((await d.testNotice('Generated','Denied fixture')).ok===false,'Denied authorization');
 assert((await d.testNotice('Generated','Accepted fixture')).ok===true,'Confirmed native test');assert((await d.notices()).shows===true,'Native status');
 const send=kind=>fetch('/fixture/notice',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind})}).then(r=>assert(r.ok,'Fixture HTTP'));
 await send('failed');await wait(()=>shown.some(n=>n.key==='generated-failed'),'Fallback notification');
 await send('review');await wait(async()=>((await d.notices()).fixture.accepted===2),'Review delivery');
 await send('replacement');await wait(async()=>((await d.notices()).fixture.removed===1),'Old notification removal');
 const state=await d.notices();assert(state.fixture.authorizations===2&&state.fixture.attempts===4&&state.fixture.accepted===3,'Simulated provider facts');
 assert(await d.noticeSettings()===true,'Simulated fixed settings link');assert(!document.cookie.includes('wa_session='),'HttpOnly sign-in');
 window.__hydorScratchProof={done:true,ok:true,privateSignIn:true,denied:true,confirmedTest:true,fallback:true,historyClick:true,replacementRemoved:true,typedStatus:true,settingsSimulated:true,noRealNativeProvider:true,cookieExposed:false};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error)};}})()`);
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=livePid();
const env=Object.fromEntries(['PATH','HOME','LANG','TZ','TERM'].filter(key=>process.env[key]).map(key=>[key,process.env[key]]));env.CUDA_VISIBLE_DEVICES='';
const log=fs.openSync(path.join(scratch,'native.log'),'w'),app=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',log,log]});const exited=new Promise(resolve=>app.once('exit',resolve));let ok=false;
try{
 const status=await Promise.race([exited,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native notifications timed out: '+scratch)),45000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;assert.equal(status,0,JSON.stringify(result));assert.equal(result?.ok,true,JSON.stringify(result));assert.equal(livePid(),before,'Live backend unchanged');assert(!fs.existsSync(path.join(data,'vault.key')));
 ok=true;console.log('PASS real native notice bridge: denied/accepted tests, confirmed delivery/status, fallback, history click, replacement removal and private sign-in; native center/settings simulated.');console.log('Proof:',proof);
}finally{if(app.exitCode===null&&app.signalCode===null){app.kill('SIGTERM');await exited;}fs.closeSync(log);if(ok)fs.rmSync(runtime,{recursive:true,force:true});}
