// Generated encrypted logins and a private child channel only; never a real provider, Keychain, clipboard or listening server.
import assert from 'node:assert/strict';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {fork,spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import type {Deps} from './features/types.ts';
if(process.env.HYDOR_PASSWORD_FIXTURE_CHILD==='1'){
 process.env.HYDOR_DESKTOP='mac';process.env.HYDOR_DESKTOP_APP='/tmp/generated-password-fixture.app';
 const {default:Fastify}=await import('fastify');
 const {config}=await import('./config.ts');
 const {openDb}=await import('./db.ts');
 const {vaultTables}=await import('./connections/vault.ts');
 const {startVaultKey}=await import('./connections/vault-key.ts');
 const {passwordRoutes}=await import('./browser/logins.ts');
 const app=Fastify(),db=openDb(path.join(config.dataDir,'generated-logins.db'));
 vaultTables(db);await startVaultKey(db,null);
 passwordRoutes({app,db,broadcast:()=>{}} as unknown as Deps);
 await app.ready();
 process.on('message',async(raw:unknown)=>{
  const m=raw as {type?:string;id?:string};if(m.type!=='fixture-inspect')return;
  const response=await app.inject({method:'GET',url:'/api/browser/browsing/passwords'});
  const rows=db.prepare('select username,password,note from browser_logins').all() as Record<string,string>[];
  process.send!({type:'fixture-inspected',id:m.id,metadataOnly:response.statusCode===200&&!response.body.includes('generated-native-password'),encrypted:rows.length===1&&Object.values(rows[0]).every(v=>/^v1\.[0-9a-f]{8}\./.test(v))});
 });
 process.send!({type:'fixture-ready'});
}else{
 assert(process.env.DATA_DIR?.startsWith('/tmp/'));
 const moduleFile=path.resolve('tauri-client/native/password-requests.cjs');
 const unit=spawnSync(process.execPath,['tauri-client/tests/password-requests.mjs',moduleFile],{encoding:'utf8',timeout:15000});assert.equal(unit.status,0,unit.stdout+unit.stderr);console.log(unit.stdout.trim());
 const {createPasswordRequests}=createRequire(import.meta.url)(moduleFile);
 const child=fork(fileURLToPath(import.meta.url),[],{env:{...process.env,HYDOR_PASSWORD_FIXTURE_CHILD:'1'},stdio:['ignore','ignore','inherit','ipc']});
 const waiting=new Map<string,{resolve:(m:any)=>void;timer:ReturnType<typeof setTimeout>}>();
 const broker=createPasswordRequests({current:()=>({child,generation:1,available:true}),send:(p:any,m:any,done:any)=>p.send(m,done),reply:(m:any)=>{const p=waiting.get(m.id);if(p){waiting.delete(m.id);clearTimeout(p.timer);p.resolve(m);}}});
 const ready=new Promise<void>((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Generated password child did not start')),8000);child.on('message',(m:any)=>{if(m.type==='fixture-ready'){clearTimeout(timer);resolve();}else if(m.type==='app-answer')broker.answer(child,m);else if(m.type==='fixture-inspected'){const p=waiting.get(m.id);if(p){waiting.delete(m.id);clearTimeout(p.timer);p.resolve(m);}}});child.once('error',reject);});
 const ask=(op:string,payload:Record<string,unknown>)=>new Promise<any>((resolve,reject)=>{const id=crypto.randomUUID(),timer=setTimeout(()=>{waiting.delete(id);reject(Error('Generated password request timed out'));},8000);waiting.set(id,{resolve,timer});broker.request({type:'password-client-request',id,generation:1,expiresAt:Date.now()+5000,op,payload});});
 try{
  await ready;
  const capabilities=await ask('passkeys',{});assert.equal(capabilities.ok,true);
  assert.deepEqual(capabilities.answer,{platform:process.platform==='darwin'?'mac':process.platform==='win32'?'windows':'linux',securityKeys:false,platformAuth:'none',synced:false,browserWindow:false},'Metadata reads do not start an owned browser');
  const saved=await ask('save',{url:'https://generated.example/login',username:'generated-user',password:'generated-native-password',note:'generated-note'});assert.equal(saved.ok,true,"saved action: "+JSON.stringify(saved));const id=saved.answer.login.id;
  assert.equal((await ask('tab',{target:'generated-target'})).ok,false,'A private form request cannot pick an absent personal tab');
  assert.equal((await ask('fill',{target:'generated-target',id})).ok,false,'A saved login alone does not authorize any target');
  const got=await ask('get',{id,use:true});assert.equal(got.ok,true,"got action: "+JSON.stringify(got));assert.equal(got.answer.id,id);assert.equal(got.answer.password,'generated-native-password');
  const edited=await ask('save',{id,password:'generated-native-password-edited'});assert.equal(edited.ok,true,"edited action: "+JSON.stringify(edited));assert.equal(edited.answer.login.id,id);
  const checked=await ask('check',{url:'https://generated.example/',username:'generated-user',password:'generated-native-password-edited'});assert.equal(checked.ok,true,"checked action: "+JSON.stringify(checked));assert.equal(checked.answer.kind,'same');
  const changed=await ask('get',{id,use:false});assert.equal(changed.answer.password,'generated-native-password-edited');
  const never=await ask('never',{host:'never.generated.example'});assert.equal(never.ok,true,"never action: "+JSON.stringify(never));
  const report=await new Promise<any>((resolve,reject)=>{const id=crypto.randomUUID(),timer=setTimeout(()=>{waiting.delete(id);reject(Error('Generated inspection timed out'));},8000);waiting.set(id,{resolve,timer});child.send({type:'fixture-inspect',id});});assert.equal(report.metadataOnly,true,"metadata-only HTTP: "+JSON.stringify(report));assert.equal(report.encrypted,true,"encrypted rows: "+JSON.stringify(report));
  console.log('PASS real password IPC: generated save/read/edit/check/never preserve the record ID, encrypted rows and metadata-only HTTP responses; no external service or native secret store.');
 }finally{
  broker.reset();for(const p of waiting.values())clearTimeout(p.timer);waiting.clear();
  if(child.exitCode===null&&child.signalCode===null){const exit=new Promise<void>(resolve=>child.once('exit',()=>resolve()));child.kill('SIGTERM');await exit;}
 }
}
