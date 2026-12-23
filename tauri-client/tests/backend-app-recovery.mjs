// Scratch managed host with the packaged server; no native window is opened.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import readline from 'node:readline';
import {spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1');
const root=path.resolve(import.meta.dirname,'../..');
const runtime=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app/Contents/Resources/runtime');
const packageSource=JSON.parse(fs.readFileSync(path.join(runtime,'runtime.json'),'utf8')).source;
const source=fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8');
assert.equal(source,spawnSync('git',['show',packageSource.base+':tauri-client/src-tauri/src/backend-host.cjs'],{cwd:root,encoding:'utf8'}).stdout,'supervisor matches packaged source');
for(const file of ['server/apps/flow.ts','server/apps/runs.ts','server/apps/sturdy.ts','server/apps/store.ts']){const original=spawnSync('git',['show',packageSource.base+':'+file],{cwd:root,encoding:'utf8'});assert.equal(original.status,0);assert.equal(fs.readFileSync(path.join(root,file),'utf8'),original.stdout,file+' matches packaged source');}
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-app-crash-')),home=path.join(scratch,'home'),dataDir=path.join(scratch,'data');fs.mkdirSync(home);fs.mkdirSync(dataDir);
const probe=net.createServer();await new Promise(r=>probe.listen(0,'127.0.0.1',r));const port=probe.address().port;await new Promise(r=>probe.close(r));assert.notEqual(port,8790);
const config={mode:'scratch',home,dataDir,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,nativeDesktop:true};
const env={PATH:[path.dirname(process.execPath),path.join(runtime,'bin'),'/usr/bin','/bin','/usr/sbin','/sbin'].join(':'),HOME:home,DATA_DIR:dataDir,CLAUDE_CONFIG_DIR:path.join(home,'.claude'),CODEX_HOME:path.join(home,'.codex'),TMPDIR:path.join(scratch,'tmp'),CUDA_VISIBLE_DEVICES:'',HYDOR_TEST_NO_KEYCHAIN:'1'};fs.mkdirSync(env.TMPDIR);
const live=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=live();
const host=spawnHost(source,config,{env,stdio:['pipe','pipe','pipe']}),lines=readline.createInterface({input:host.stdout}),pending=[],readyQueue=[];let errors='',cookie;
host.stderr.on('data',b=>errors=(errors+b).slice(-4000));
lines.on('line',line=>{const v=JSON.parse(line);if(v.type==='ready'){const resolve=pending.shift();if(resolve)resolve(v);else readyQueue.push(v);}});
const ready=()=>readyQueue.length?Promise.resolve(readyQueue.shift()):new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Readiness: '+errors.slice(0,500))),40000);pending.push(v=>{clearTimeout(timer);resolve(v);});});
const base=`http://127.0.0.1:${port}`;
const call=async(p,body)=>{const r=await fetch(base+p,{method:body===undefined?'GET':'POST',headers:{cookie,origin:base,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(r.ok,p+': '+r.status+' '+(r.ok?'':await r.text()));return r.json();};
const wait=async(fn,label)=>{for(let n=0;n<200;n++){const x=await fn();if(x)return x;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
try{
 const first=await ready();assert.equal(first.generation,1);cookie='wa_session='+first.token;
 const {app}=await call('/api/apps',{recipe:{name:'Generated crash recovery',prompt:'',agent:'claude',fields:[],data:{items:{title:'text'}},answer:[{id:'note',label:'Note',type:'text',required:true}],flow:{steps:[{id:'record',do:'data',op:'add',collection:'items',with:{title:'Generated record before crash'}},{id:'confirm',do:'ask',question:'Continue the generated recovery check?'}],outputs:{note:'{{record.record.title}}'}}}});
 const {run}=await call('/api/apps/'+encodeURIComponent(app.id)+'/runs',{inputs:{}}),runPath='/api/apps/runs/'+encodeURIComponent(run.id);
 const waiting=await wait(async()=>{const r=await call(runPath);return r.question?.step==='confirm'&&r;},'waiting confirmation');assert.equal(waiting.run.status,'waiting');
 const recordsPath='/api/apps/'+encodeURIComponent(app.id)+'/data/items';const prior=await call(recordsPath);assert.equal(prior.records.length,1);const recordId=prior.records[0].id;
 assert(Number.isInteger(first.pid)&&first.pid>1&&first.pid!==process.pid);assert.equal(spawnSync('lsof',['-t','-iTCP:'+port,'-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),String(first.pid),'kill target is this private listener');
 process.kill(first.pid,'SIGKILL');const second=await ready();assert.equal(second.generation,2);assert.notEqual(second.pid,first.pid);assert.equal(second.token,first.token);
 await wait(async()=>{const r=await call(runPath);return r.run.status==='waiting'&&r.question?.step==='confirm';},'confirmation after real crash');
 const after=await call(recordsPath);assert.equal(after.records.length,1);assert.equal(after.records[0].id,recordId,'saved action did not repeat');
 assert.equal((await call('/api/apps/'+encodeURIComponent(app.id)+'/runs')).runs.length,1,'same run retained');
 await call(runPath+'/answer',{step:'confirm',yes:true});const done=await wait(async()=>{const r=await call(runPath);return r.run.status==='done'&&r;},'recovered run complete');assert.equal(done.run.result.note,'Generated record before crash');assert.equal((await call(recordsPath)).records.length,1);
 assert.equal(live(),before);const proof={ok:true,packageSource,generatedDataOnly:true,realBackendCrash:true,confirmationRetained:true,savedRecordNotDuplicated:true,originalRunRetained:true,resultAfterConfirmation:true,privateSignInRetained:true,liveBackendUnchanged:true,nativeUiTested:false,supervisorAndRecoverySourceMatchPackage:true,node:process.version};fs.writeFileSync(path.join(scratch,'proof.json'),JSON.stringify(proof,null,2));console.log('PASS packaged managed app recovery. Proof:',path.join(scratch,'proof.json'));
}finally{
 const gone=host.exitCode!==null||host.signalCode!==null?Promise.resolve():new Promise(r=>host.once('exit',r));if(host.exitCode===null&&host.signalCode===null){host.stdin.end();await gone;}lines.close();assert(!fs.existsSync(path.join(dataDir,'tauri-host.lock')),'scratch supervisor lock released');
}
