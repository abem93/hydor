import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import {spawn} from 'node:child_process';

const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const app=process.env.HYDOR_TAURI_EXE || path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app/Contents/MacOS/hydor-tauri');
const runtimeRoot=process.env.HYDOR_TEST_RUNTIME || path.resolve(path.dirname(app),'../Resources/runtime');
assert(fs.existsSync(path.join(runtimeRoot,'runtime.json')),'Build the standalone bundle first');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-reopen-'));
const home=path.join(scratch,'home'),dataDir=path.join(scratch,'data');
fs.mkdirSync(home);fs.mkdirSync(dataDir);
const bundle=path.resolve(path.dirname(app),'../..');assert(bundle.endsWith('.app'),'Use the actual packaged native app');
const loginDir=path.join(home,'Library/LaunchAgents');fs.mkdirSync(loginDir,{recursive:true});
const electronLogin=path.join(loginDir,'com.hydor.app.plist'),tauriLogin=path.join(loginDir,'com.abraham.hydor-tauri.plist');
fs.writeFileSync(electronLogin,'Original Electron rollback fixture');
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));
const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json');
// No Keychain provider: killing the native process must not leave fixture entries behind.
fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir,port,runtimeRoot,serverRoot:path.join(runtimeRoot,'server'),nativeVault:false,appPath:bundle}));
const env=Object.fromEntries(['PATH','HOME','LANG','TZ','TERM'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));env.CUDA_VISIBLE_DEVICES='';
const proof=path.join(scratch,'proof.json');
let child;const logs=[];
const waitExit=process=>process.exitCode!==null || process.signalCode!==null ? Promise.resolve() : new Promise(r=>process.once('exit',r));
const launch=(name,body)=>{
 const script=path.join(scratch,name+'.js');fs.writeFileSync(script,`(async()=>{try{${body}}catch(e){window.__hydorScratchProof={done:true,ok:false,error:String(e)}}})()`);
 const log=fs.openSync(path.join(scratch,name+'.log'),'w');logs.push(log);
 child=spawn(app,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',log,log]});return child;
};
const waitProof=async predicate=>{
 const deadline=Date.now()+45000;
 while(Date.now()<deadline){
  let value;try{value=JSON.parse(fs.readFileSync(proof,'utf8'))}catch{}
  if(value?.done && value.ok===false)throw Error(JSON.stringify(value));
  if(value && predicate(value))return value;
  if(child.exitCode!==null || child.signalCode!==null)throw Error('Native process exited before proof: '+JSON.stringify(value));
  await new Promise(r=>setTimeout(r,100));
 }
 throw Error('Native reopen proof timed out: '+scratch);
};
try{
 launch('before-crash',`
 const initial=await (await fetch('/api/startup')).json();if(initial.on||initial.how!=='login-item'||!initial.can)throw Error('Preview startup state');
 const enabled=await fetch('/api/startup',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({on:true})});if(!enabled.ok||!(await enabled.json()).on)throw Error('Enable own startup fixture');
 const response=await fetch('/api/tasks',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'Paused crash recovery fixture',prompt:'Fixture only; never run an agent.',agent:'claude',cwd:${JSON.stringify(home)},enabled:false,schedule:{kind:'daily',time:'09:00'}})});
 if(!response.ok)throw Error('Create paused task: '+response.status);
 const {task}=await response.json();if(!task?.id || task.enabled!==false)throw Error('Fixture is not paused');
 window.__hydorScratchProof={done:false,phase:'ready-to-crash',taskId:task.id};`);
 const before=await waitProof(value=>value.phase==='ready-to-crash');
 assert(fs.readFileSync(tauriLogin,'utf8').includes('<string>com.abraham.hydor-tauri</string>'));
 assert(fs.readFileSync(tauriLogin,'utf8').includes(bundle));
 assert(fs.readFileSync(tauriLogin,'utf8').includes('<string>--hidden</string>'));
 assert.equal(fs.readFileSync(electronLogin,'utf8'),'Original Electron rollback fixture');
 const owner=JSON.parse(fs.readFileSync(path.join(dataDir,'tauri-host.lock'),'utf8'));
 assert.equal(owner.v,2);assert(owner.pid>1);
 const crashed=child;assert(crashed.kill('SIGKILL'),'Kill only this fixture native process');await waitExit(crashed);
 fs.unlinkSync(proof);
 launch('after-reopen',`
 const startup=await (await fetch('/api/startup')).json();if(!startup.on)throw Error('Startup fixture not retained across crash');
 const disabled=await fetch('/api/startup',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({on:false})});if(!disabled.ok||(await disabled.json()).on)throw Error('Disable own startup fixture');
 const response=await fetch('/api/tasks');if(!response.ok)throw Error('Automatic sign-in after reopen: '+response.status);
 const result=await response.json();const task=result.tasks?.find(task=>task.id===${JSON.stringify(before.taskId)});
 if(!task || task.enabled!==false || task.name!=='Paused crash recovery fixture')throw Error('Paused task did not survive');
 window.__hydorScratchProof={done:true,ok:true,automaticSignIn:true,pausedTaskRetained:true,startupConfiguration:true,taskId:task.id};`);
 const after=await waitProof(value=>value.done===true);
 await Promise.race([waitExit(child),new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native process did not exit')),10000);timer.unref()})]);
 assert.equal(child.exitCode,0);assert.equal(after.ok,true);assert.equal(after.startupConfiguration,true);
 assert(!fs.existsSync(tauriLogin),'Only own startup entry removed');assert.equal(fs.readFileSync(electronLogin,'utf8'),'Original Electron rollback fixture');
 assert(!fs.existsSync(path.join(dataDir,'tauri-host.lock')),'Graceful reopen removes only its own compatibility record');
 assert(fs.existsSync(dataDir+'.tauri-lease'),'Stable kernel lease inode stays for safe reuse');
 console.log('PASS actual native SIGKILL and immediate reopen: automatic sign-in, paused task retained, ownership recovered; private startup enable/persist/disable preserves Electron rollback.');
 console.log('Proof:',proof);
}finally{
 if(child && child.exitCode===null && child.signalCode===null){child.kill('SIGTERM');await waitExit(child)}
 for(const log of logs)fs.closeSync(log);
}
