// Generated identifiers and private child IPC only: no app launch, vault, Keychain or user data.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {fork} from 'node:child_process';
import {fileURLToPath} from 'node:url';
if(process.env.HYDOR_REQUEST_FIXTURE_CHILD==='1') {
  process.env.HYDOR_DESKTOP='mac';process.env.HYDOR_DESKTOP_APP='/tmp/generated-fixture.app';
  const {answerDesktop}=await import('./desktop.ts');
  answerDesktop('generated-lookup',m=>({businessId:m.id,what:m.what,type:m.type,legacy:m.legacy}));
  process.send!({type:'fixture-ready'});
} else {
  assert(process.env.DATA_DIR?.startsWith('/tmp/'));
  const main=fs.readFileSync('desktop/main.cjs','utf8');
  const start=main.indexOf('function askServer('),end=main.indexOf('\n// ----',start);
  assert(start>0&&end>start);
  const waiting=new Map();let sent:any;
  const ask=vm.runInNewContext(main.slice(start,end)+'\naskServer',{Promise,Error,crypto,server:{connected:true},serverAsks:waiting,setTimeout,clearTimeout,toServer:(message:any)=>{sent=message;}});
  const result=ask('pw-get',{id:'generated-login-id'});
  const pending=waiting.get(sent.id);clearTimeout(pending.timer);pending.resolve({});await result;
  assert.equal(sent.fields?.id,'generated-login-id','desktop request must preserve the login id separately from correlation');
  assert.notEqual(sent.id,'generated-login-id');assert.equal(sent.what,'pw-get');
  const child=fork(fileURLToPath(import.meta.url),[],{env:{...process.env,HYDOR_REQUEST_FIXTURE_CHILD:'1'},stdio:['ignore','ignore','inherit','ipc']});
  const requests=new Map<string,{resolve:(m:any)=>void;reject:(e:Error)=>void;timer:ReturnType<typeof setTimeout>}>();
  const ready=new Promise<void>((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Private fixture did not start')),5000);child.on('message',(raw:any)=>{if(raw.type==='fixture-ready'){clearTimeout(timer);resolve();}else if(raw.type==='app-answer'){const p=requests.get(raw.id);if(p){clearTimeout(p.timer);requests.delete(raw.id);p.resolve(raw);}}});child.once('error',reject);});
  const call=(message:any)=>new Promise<any>((resolve,reject)=>{const timer=setTimeout(()=>{requests.delete(message.id);reject(Error('Private fixture did not reply'));},5000);requests.set(message.id,{resolve,reject,timer});child.send(message);});
  try {
    await ready;
    const nested=await call({type:'app-ask',id:'correlation-a',what:'generated-lookup',fields:{id:'generated-record',what:'other-operation',type:'other-message'}});
    assert.equal(nested.id,'correlation-a');assert.equal(nested.ok,true);assert.equal(nested.answer.businessId,'generated-record');assert.equal(nested.answer.what,'generated-lookup');assert.equal(nested.answer.type,'app-ask');
    const create=await call({type:'app-ask',id:'creation-correlation',what:'generated-lookup',fields:{legacy:'nested-body'}});
    assert.equal(create.ok,true);assert.equal(create.answer.businessId,undefined,'a new record must not inherit the correlation id');assert.equal(create.answer.legacy,'nested-body');
    const legacy=await call({type:'app-ask',id:'legacy-correlation',what:'generated-lookup',legacy:'retained'});
    assert.equal(legacy.ok,true);assert.equal(legacy.answer.businessId,'legacy-correlation');assert.equal(legacy.answer.legacy,'retained');
    for(const fields of [null,[],true,'generated']) {
      const reply=await call({type:'app-ask',id:'invalid-'+crypto.randomUUID(),what:'generated-lookup',fields});
      assert.equal(reply.ok,false);assert.match(reply.error,/Invalid desktop request fields/);
    }
    console.log('PASS desktop requests: real builder preserves record ids, private IPC separates correlation and fields, reserved routing fields protected, legacy supported, malformed fields refused.');
  } finally {
    for(const p of requests.values()){clearTimeout(p.timer);p.reject(Error('Fixture closed'));}requests.clear();
    if(child.exitCode===null&&child.signalCode===null){const exit=new Promise<void>(r=>child.once('exit',()=>r()));child.kill('SIGTERM');await exit;}
  }
}
