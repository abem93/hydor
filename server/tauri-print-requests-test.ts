import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import path from 'node:path';
import crypto from 'node:crypto';
import {APP_ROOT} from './config.ts';
const {createPrintRequests}=createRequire(import.meta.url)(path.join(APP_ROOT,'tauri-client/native/print-requests.cjs'));
const id=()=>crypto.randomUUID();
let now=1000,mono=1000;const child={connected:true},other={connected:true},sent:any[]=[],replies:any[]=[],timers=new Set<any>();
const live={generation:1,available:true,child};
const api=createPrintRequests({current:()=>live,send:(peer:unknown,m:unknown,done:(e?:Error)=>void)=>{assert.equal(peer,child);sent.push(m);done();},reply:(m:unknown)=>replies.push(m),now:()=>now,monotonic:()=>mono,setTimer:(callback:()=>void)=>{const timer={callback,unref:()=>{}};timers.add(timer);return timer;},clearTimer:(timer:any)=>timers.delete(timer)});
const message=(op='prepare',job=id())=>({type:'print-client-request',id:id(),generation:1,expiresAt:now+34000,op,payload:{job,...(op==='prepare'?{target:'generated-tab'}:{})}});
const respond=(m:any,value:any,peer=child)=>api.answer(peer,{type:'app-answer',id:'tauri-print:'+m.id,ok:true,answer:value});
const good=(m:any)=>({job:m.payload.job,bytes:123,sha256:'a'.repeat(64),title:'Generated page'});
const first=message();assert(api.request(first));assert.equal(sent[0].what,'browser-print');assert.equal(sent[0].fields.job,first.payload.job);assert(!('path' in sent[0].fields));assert(!api.request(first));assert.equal(sent.length,1);respond(first,good(first),other);assert.equal(replies.length,0);respond(first,good(first));assert.equal(replies.length,1);assert.equal(replies[0].ok,true);respond(first,good(first));assert.equal(replies.length,1);assert.equal(timers.size,0);
for(const op of ['claim','cancel']){const m=message(op);assert(api.request(m));respond(m,{[op==='claim'?'ready':'removed']:true});assert.equal(replies.at(-1).ok,true);}
for(const bad of [message('shell'),{...message(),generation:2},{...message(),expiresAt:now+36000},{...message(),payload:{job:id(),target:'../path'}},{...message(),payload:{job:id(),target:'generated-tab',path:'/private/file'}}]){const before:number=sent.length;assert(!api.request(bad));assert.equal(sent.length,before);assert.equal(replies.at(-1).ok,false);}
for(const change of [(v:any)=>({...v,job:id()}),(v:any)=>({...v,bytes:33*1024*1024}),(v:any)=>({...v,path:'/private/path'}),(v:any)=>({...v,title:'\ud800'})]){const m=message();api.request(m);respond(m,change(good(m)));assert.equal(replies.at(-1).ok,false);}
const stale=message();api.request(stale);mono+=35000;now-=1000;respond(stale,good(stale));assert.equal(replies.at(-1).ok,false);now=mono=1000;
const old=message();api.request(old);live.generation=2;respond(old,good(old));assert.notEqual(replies.at(-1).id,old.id);api.reset();assert.equal(replies.at(-1).id,old.id);assert.equal(replies.at(-1).ok,false);live.generation=1;
for(let i=0;i<4;i++)assert(api.request(message()));assert(!api.request(message()));assert.equal(replies.at(-1).ok,false);api.reset();assert.equal(timers.size,0);
const timeout=message();api.request(timeout);[...timers][0].callback();assert.equal(replies.at(-1).id,timeout.id);assert.equal(replies.at(-1).ok,false);assert.equal(timers.size,0);
console.log('PASS private print RPC: fixed operations, body/envelope IDs, generation/peer/expiry fencing, strict path-free receipts, malformed replies, bounded admission, reset and timeout.');
