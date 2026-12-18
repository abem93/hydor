import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {randomUUID} from 'node:crypto';
const require=createRequire(import.meta.url);
const {createVaultRequests}=require(process.argv[2]);
const child={connected:true},other={connected:true};let generation=1,available=true,clock=1000;
const sent=[],replies=[],timers=new Map();let serial=0;
const broker=createVaultRequests({current:()=>({generation,available,child}),send:(target,m)=>{assert.equal(target,child);sent.push(m);},reply:m=>replies.push(m),now:()=>clock,setTimer:(fn,ms)=>{const id=++serial;timers.set(id,{fn,ms});return id;},clearTimer:id=>timers.delete(id)});
const request=(op,payload={},extra={})=>({type:'vault-client-request',id:randomUUID(),generation,expiresAt:clock+1000,op,payload,...extra});
const state={mode:'sealed',store:'keychain',canSeal:true,switch:'on',recovery:'none'};
const answer=(r,value={state},ok=true,target=child)=>broker.answer(target,{type:'app-answer',id:'tauri-vault-ui:'+r.id,ok,answer:value});
for(const [op,payload,what] of [['state',{},'vault-state'],['switch',{on:true},'vault-switch'],['new',{},'vault-new-key'],['export',{},'vault-recovery-key'],['exported',{id:'1234abcd'},'vault-recovery-saved'],['import',{text:'generated fixture recovery'},'vault-recover']]){
 const r=request(op,payload);assert.equal(broker.request(r),true);assert.equal(sent.at(-1).what,what);assert.deepEqual(sent.at(-1).fields,payload);assert.equal(sent.at(-1).id,'tauri-vault-ui:'+r.id);
 assert.equal(answer(r,op==='export'?{id:'1234abcd',text:'generated fixture recovery'}:{state}),true);assert.equal(replies.at(-1).ok,true);assert.equal(timers.size,0);
}
for(const r of [request('constructor'),request('__proto__'),request('pw-get',{id:'secret'}),request('state',{what:'vault-recovery-key'}),request('switch',{on:'yes'}),request('import',{text:'x'.repeat(65537)}),request('exported',{id:'../secret'}),request('state',{}, {generation:0}),request('state',{}, {expiresAt:clock}),request('state',{}, {expiresAt:clock+300001}),request('state',{}, {extra:true})]){
 const n=sent.length;assert.equal(broker.request(r),false);assert.equal(sent.length,n);
}
const p=request('state');broker.request(p);const replyCount=replies.length;assert.equal(broker.request(p),false);assert.equal(replies.length,replyCount,'duplicate cannot settle an existing request');
answer(p,{state},true,other);assert.equal(replies.length,replyCount,'foreign process cannot reply');
answer(p,{state:{...state,password:'generated secret'}});assert.equal(replies.at(-1).ok,false,'unknown secret fields are refused');assert(!JSON.stringify(replies.at(-1)).includes('generated secret'));
const q=request('export');broker.request(q);answer(q,{id:'1234abcd',text:'x'.repeat(65537)});assert.equal(replies.at(-1).ok,false);
const timeout=request('state');broker.request(timeout);const timer=[...timers.values()][0];timer.fn();assert.equal(replies.at(-1).id,timeout.id);assert.equal(replies.at(-1).ok,false);const n=replies.length;answer(timeout);assert.equal(replies.length,n,'late reply ignored');
for(let i=0;i<8;i++)assert.equal(broker.request(request('state')),true);assert.equal(broker.request(request('state')),false);broker.reset();assert.equal(timers.size,0);
const stale=request('state');broker.request(stale);generation++;const count=replies.length;answer(stale);assert.equal(replies.length,count);broker.reset();assert.equal(timers.size,0);
available=false;assert.equal(broker.request(request('export')),false);
const failed=createVaultRequests({current:()=>({generation,available:true,child}),send:()=>{throw Error('generated failure with secret');},reply:m=>replies.push(m),now:()=>clock,setTimer:(fn,ms)=>{const id=++serial;timers.set(id,{fn,ms});return id;},clearTimer:id=>timers.delete(id)});
failed.request(request('state'));assert.equal(replies.at(-1).ok,false);assert(!JSON.stringify(replies.at(-1)).includes('secret'));assert.equal(timers.size,0);
let callback;
const asyncFailure=createVaultRequests({current:()=>({generation,available:true,child}),send:(_target,_message,done)=>{callback=done;},reply:m=>replies.push(m),now:()=>clock,setTimer:(fn,ms)=>{const id=++serial;timers.set(id,{fn,ms});return id;},clearTimer:id=>timers.delete(id)});
asyncFailure.request(request('state'));assert.equal(timers.size,1);callback(Error('generated private send error'));assert.equal(replies.at(-1).ok,false);assert.equal(timers.size,0);assert(!JSON.stringify(replies.at(-1)).includes('private send error'));
console.log('PASS private vault requests: fixed operations, schema/size/deadline limits, process/generation correlation, no secret error echo, concurrency, timeout/reset and late-reply refusal.');
