// Real windowless native host + full Node HTTP app. Compile-time test Keychain only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import net from 'node:net';
import readline from 'node:readline';
import {spawn,spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const executable=process.env.HYDOR_VAULT_FIXTURE_EXE;
assert(executable&&path.isAbsolute(executable),'A separately compiled vault-fixture binary is required');
assert(fs.readFileSync(executable).includes(Buffer.from('Fixture-only binary: separate scratch vault helper required')),'Production-capable binaries are refused before execution');
const identity=spawnSync(executable,[],{encoding:'utf8',timeout:5000});assert.equal(identity.status,2);assert(identity.stderr.includes('Fixture-only binary:'));
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-headless-')),home=path.join(scratch,'home'),data=path.join(scratch,'data'),runtime=path.join(scratch,'runtime');fs.mkdirSync(home);fs.mkdirSync(data);
const staged=process.env.HYDOR_TEST_RUNTIME||path.join(root,'tauri-client/runtime');
const copy=spawnSync('/bin/cp',['-cR',staged,runtime],{encoding:'utf8'});assert.equal(copy.status,0,copy.stderr);
const node=path.join(runtime,'node/bin/node'),out=path.join(runtime,'server/dist/server');
const buildEnv={PATH:process.env.PATH,HOME:home,DATA_DIR:data,CLAUDE_CONFIG_DIR:path.join(home,'.claude'),CODEX_HOME:path.join(home,'.codex'),TMPDIR:scratch,CUDA_VISIBLE_DEVICES:'',HYDOR_ISOLATED:'1',HYDOR_EMBED:'off',HYDOR_SUGGEST:'off',OUTDIR:out};
const built=spawnSync(node,[path.join(root,'scripts/build-server.mjs'),path.join(root,'tauri-client/tests/headless-server-fixture.ts')],{cwd:root,env:buildEnv,encoding:'utf8'});assert.equal(built.status,0,built.stderr);
fs.renameSync(path.join(out,'headless-server-fixture.js'),path.join(out,'index.js'));
const manifestFile=path.join(runtime,'runtime.json'),manifest=JSON.parse(fs.readFileSync(manifestFile,'utf8'));manifest.critical['server/dist/server/index.js']=crypto.createHash('sha256').update(fs.readFileSync(path.join(out,'index.js'))).digest('hex');fs.writeFileSync(manifestFile,JSON.stringify(manifest));
const freePort=async()=>{const s=net.createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));assert.notEqual(port,8790);return port;};
const port=await freePort(),origin='http://127.0.0.1:'+port,configFile=path.join(scratch,'config.json');
const config={mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime};fs.writeFileSync(configFile,JSON.stringify(config),{mode:0o600});
const env=Object.fromEntries(['PATH','HOME','LANG','TZ','TERM'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));env.CUDA_VISIBLE_DEVICES='';
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=livePid();
let serial=0;
function start(file=configFile){
 const log=fs.openSync(path.join(scratch,'host-'+serial+++'.log'),'w',0o600);
 const app=spawn(executable,['--scratch-headless-backend',file],{env,stdio:['ignore','pipe',log]});
 const lines=readline.createInterface({input:app.stdout}),queue=[],pending=[];
 lines.on('line',line=>{const value=JSON.parse(line);assert(!('token'in value),'No desktop or vault token may leave the host');if(value.type==='ready'){const resolve=pending.shift();if(resolve)resolve(value);else queue.push(value);}});
 const exited=new Promise(resolve=>app.once('exit',resolve));
 return {app,exited,ready:()=>queue.length?Promise.resolve(queue.shift()):new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Native readiness timeout; see '+scratch)),30000);pending.push(value=>{clearTimeout(timer);resolve(value);});}),close:()=>{lines.close();fs.closeSync(log);}};
}
async function stop(host,signal='SIGTERM'){
 if(host.app.exitCode===null&&host.app.signalCode===null){host.app.kill(signal);await Promise.race([host.exited,new Promise((_,reject)=>{const timer=setTimeout(()=>{host.app.kill('SIGKILL');reject(Error('Native shutdown timeout'));},22000);timer.unref();})]);}
 host.close();
}
async function released(){
 const until=Date.now()+8000;
 while(Date.now()<until){
  const lease=spawnSync('/usr/bin/lockf',['-kns','-t','0',data+'.tauri-lease','/usr/bin/true'],{stdio:'ignore',timeout:1000});
  let down=false;try{await fetch(origin+'/api/health',{signal:AbortSignal.timeout(300)});}catch{down=true;}
  if(lease.status===0&&down&&!fs.existsSync(path.join(data,'tauri-host.lock')))return;
  await new Promise(r=>setTimeout(r,50));
 }
 throw Error('Owned backend/lease did not stop');
}
let cookie,taskId,metadata,host,ok=false;const evidence=[];
const call=async(route,body)=>{const response=await fetch(origin+route,{method:body===undefined?'GET':'POST',headers:{cookie,origin,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,route+': '+response.status);return response.json();};
async function verify(ready){
 assert(ready.headless&&Number.isInteger(ready.pid));
 assert.equal((await call('/api/auth/state')).desktop,false);
 assert.equal((await call('/api/browser/browsing/passwords/vault')).mode,'sealed');
 const list=await call('/api/connections');assert(list.secrets.some(s=>s.name==='HEADLESS_FIXTURE'));assert(!JSON.stringify(list).includes('generated-only-fixture-connection'));
 assert((await call('/api/tasks')).tasks.some(t=>t.id===taskId&&!t.enabled));
 const until=Date.now()+3000;let verified=false;
 while(Date.now()<until){try{const p=JSON.parse(fs.readFileSync(path.join(data,'decryption-proof.json'),'utf8'));verified=p.decrypted&&p.pid===ready.pid&&p.privateIPC&&p.noDesktop;}catch{}if(verified)break;await new Promise(r=>setTimeout(r,50));}assert(verified,'Current backend decrypted the fixture through its private native host');
 const bytes=fs.readFileSync(path.join(data,'vault.key.tauri.sealed'));if(metadata)assert.deepEqual(bytes,metadata);else metadata=bytes;
 assert(!fs.existsSync(path.join(data,'vault.key')));evidence.push({pid:ready.pid,generation:ready.generation,decryption:true,webAuth:true,masked:true,pausedTask:true});
}
try{
 host=start();let ready=await host.ready();assert.equal((await fetch(origin+'/api/connections')).status,401);
 const token=fs.readFileSync(path.join(data,'setup-token'),'utf8').trim(),password=crypto.randomBytes(24).toString('base64url');
 const setup=await fetch(origin+'/api/auth/setup',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({token,password})});assert(setup.ok);cookie=setup.headers.get('set-cookie').split(';')[0];
 await call('/api/connections/secrets',{name:'HEADLESS_FIXTURE',value:'generated-only-fixture-connection',domains:['fixture.example.invalid']});
 taskId=(await call('/api/tasks',{name:'Private host paused fixture',prompt:'Generated fixture; never run an agent.',agent:'claude',cwd:home,enabled:false,schedule:{kind:'daily',time:'09:00'}})).task.id;
 await verify(ready);
 const duplicateConfig=path.join(scratch,'duplicate.json');fs.writeFileSync(duplicateConfig,JSON.stringify({...config,port:await freePort()}));const duplicate=start(duplicateConfig);const status=await duplicate.exited;duplicate.close();assert.notEqual(status,0);await verify(ready);
 const busyData=path.join(scratch,'busy-data');fs.mkdirSync(busyData);const busyConfig=path.join(scratch,'busy.json');fs.writeFileSync(busyConfig,JSON.stringify({...config,dataDir:busyData}));const busy=start(busyConfig);assert.notEqual(await busy.exited,0);busy.close();assert(!fs.existsSync(path.join(busyData,'hydor.db')));
 // Kill only the PID delivered by this owned native host. Its supervisor must restart it.
 process.kill(ready.pid,'SIGKILL');const restarted=await host.ready();assert(restarted.generation>ready.generation&&restarted.pid!==ready.pid);await verify(restarted);
 await stop(host);host=null;await released();
 host=start();ready=await host.ready();await verify(ready);
 await stop(host,'SIGKILL');host=null;
 // Reopen immediately: the supervisor must wait for its prior owned child to drain.
 host=start();ready=await host.ready();await verify(ready);await stop(host);host=null;await released();
 assert.equal(livePid(),before);assert(!fs.readFileSync(path.join(data,'hydor.db')).includes(Buffer.from('generated-only-fixture-connection')));
 ok=true;console.log('PASS private windowless native host: real test Keychain, normal web auth, masked account, paused tasks, actual decryption across Node/native crashes, ownership/busy-port guards and unchanged live listener.');
}finally{
 if(host){await stop(host);await released();}
 const cleanup=spawnSync(executable,['--scratch-vault-helper',data],{env,input:JSON.stringify({id:crypto.randomUUID(),what:'vault-test-cleanup'})+'\n',encoding:'utf8',timeout:20000});assert.equal(cleanup.status,0);assert.equal(JSON.parse(cleanup.stdout).ok,true);
 if(metadata){const removed=spawnSync(executable,['--scratch-vault-helper',data],{env,input:JSON.stringify({id:crypto.randomUUID(),what:'vault-unseal',blob:JSON.parse(metadata.toString()).blob})+'\n',encoding:'utf8',timeout:20000});assert.equal(removed.status,0);assert.equal(JSON.parse(removed.stdout).ok,false);}
 if(ok){fs.writeFileSync(path.join(scratch,'proof.json'),JSON.stringify({ok:true,evidence,privateIPC:true,noPublicUnseal:true,ownership:true,busyPort:true,nodeCrash:true,nativeCrash:true,fixtureKeychainCleaned:true,liveListenerUnchanged:true},null,2));console.log('Proof:',path.join(scratch,'proof.json'));fs.rmSync(runtime,{recursive:true,force:true});}
}
