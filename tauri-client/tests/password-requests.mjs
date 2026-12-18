import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {randomUUID} from 'node:crypto';
const {createPasswordRequests}=createRequire(import.meta.url)(process.argv[2]);
const child={connected:true},foreign={connected:true};let generation=1,available=true,clock=1000,serial=0;
const sent=[],replies=[],timers=new Map();
const options={current:()=>({child,generation,available}),send:(p,m)=>{assert.equal(p,child);sent.push(m);},reply:m=>replies.push(m),now:()=>clock,setTimer:(fn,ms)=>{const id=++serial;timers.set(id,{fn,ms});return id;},clearTimer:id=>timers.delete(id)};
const broker=createPasswordRequests(options);
const request=(op,payload,extra={})=>({type:'password-client-request',id:randomUUID(),generation,expiresAt:clock+1000,op,payload,...extra});
const id='lg_abcdefgh1234',otherId='lg_zzzzzzzz1234';
const metadata={id,host:'generated.example',origin:'https://generated.example',username:'generated-user',note:'generated-note',agent:false,createdAt:1,updatedAt:2};
const secret={id,host:metadata.host,origin:metadata.origin,username:metadata.username,password:'generated-password'};
const answer=(r,value,ok=true,p=child)=>broker.answer(p,{type:'app-answer',id:'tauri-password:'+r.id,ok,answer:value,error:'generated secret backend error'});
for(const [op,payload,what,value] of [['get',{id,use:true},'pw-get',secret],['save',{id,password:'generated-new'},'pw-save',{login:metadata}],['check',{url:metadata.origin,username:metadata.username,password:secret.password},'pw-check',{kind:'same',id,host:metadata.host}],['never',{host:metadata.host},'pw-never',{}]]){
 const r=request(op,payload);assert.equal(broker.request(r),true);assert.deepEqual(sent.at(-1),{type:'app-ask',id:'tauri-password:'+r.id,what,fields:payload});answer(r,value);assert.equal(replies.at(-1).ok,true);assert.deepEqual(replies.at(-1).answer,value);assert.equal(timers.size,0);
}
for(const r of [request('constructor',{}),request('__proto__',{}),request('vault-recovery-key',{}),request('import-file',{path:'/tmp/generated.csv'}),request('get',{id,use:'true'}),request('get',{id:'../secrets',use:true}),request('get',{id,use:true,what:'pw-save'}),request('save',{}),request('save',{password:'x'.repeat(4097)}),request('save',{username:'x'.repeat(501)}),request('save',{note:'x'.repeat(2001)}),request('save',{url:'x'.repeat(8193)}),request('check',{url:'https://generated.example',username:null,password:'generated'}),request('never',{host:''}),request('get',{id,use:true},{extra:true}),request('get',{id,use:true},{generation:0}),request('get',{id,use:true},{expiresAt:clock}),request('get',{id,use:true},{expiresAt:clock+300001})]){
 const n=sent.length;assert.equal(broker.request(r),false);assert.equal(sent.length,n);
}
for(const [op,payload,value] of [['get',{id,use:false},{...secret,id:otherId}],['get',{id,use:false},{...secret,extra:'generated secret'}],['get',{id,use:false},{...secret,password:'x'.repeat(4097)}],['save',{id,note:'generated'},{login:{...metadata,id:otherId}}],['save',{id,note:'generated'},{login:{...metadata,password:'generated secret'}}],['save',{id,note:'generated'},{login:{...metadata,createdAt:-1}}],['check',{url:metadata.origin,username:'generated',password:'generated'},{kind:'save',password:'generated secret'}],['never',{host:metadata.host},{password:'generated secret'}]]){
 const r=request(op,payload);assert(broker.request(r));answer(r,value);assert.equal(replies.at(-1).ok,false);assert(!JSON.stringify(replies.at(-1)).includes('generated secret'));
}
const r=request('get',{id,use:false});assert(broker.request(r));const count=replies.length;assert.equal(broker.request(r),false);assert.equal(replies.length,count);answer(r,secret,true,foreign);assert.equal(replies.length,count);answer(r,secret);assert.equal(replies.at(-1).ok,true);
const expired=request('get',{id,use:false});broker.request(expired);clock=expired.expiresAt;answer(expired,secret);assert.equal(replies.at(-1).ok,false,'expired reply refused even before timer dispatch');
const stale=request('get',{id,use:false});broker.request(stale);generation++;const n=replies.length;answer(stale,secret);assert.equal(replies.length,n);broker.reset();assert.equal(timers.size,0);
const timeout=request('get',{id,use:false});broker.request(timeout);[...timers.values()][0].fn();const afterTimeout=replies.length;answer(timeout,secret);assert.equal(replies.length,afterTimeout);assert.equal(timers.size,0);
for(let i=0;i<8;i++)assert(broker.request(request('get',{id,use:false})));assert.equal(broker.request(request('get',{id,use:false})),false);broker.reset();assert.equal(timers.size,0);
for(const send of [()=>{throw Error('generated secret');},(_p,_m,done)=>done(Error('generated secret'))]){const b=createPasswordRequests({...options,send});b.request(request('get',{id,use:false}));assert.equal(replies.at(-1).ok,false);assert(!JSON.stringify(replies.at(-1)).includes('generated secret'));assert.equal(timers.size,0);}
available=false;assert.equal(broker.request(request('get',{id,use:false})),false);available=true;child.connected=false;assert.equal(broker.request(request('get',{id,use:false})),false);
console.log('PASS password transport: fixed operations, bounded fields and replies, matching record IDs, private fields envelope, child/generation/expiry fencing, capacity and failure cleanup; no native browser or Keychain.');
