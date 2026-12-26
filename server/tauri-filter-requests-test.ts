// Private pipe protocol fixtures, not native permissions or UI acceptance.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import crypto from 'node:crypto';
import path from 'node:path';
import {APP_ROOT} from './config.ts';
const {createFilterRequests}=createRequire(import.meta.url)(path.join(APP_ROOT,'tauri-client/native/filter-requests.cjs'));
let now=1000,mono=1000;const child={connected:true},other={connected:true},live={child,generation:1,available:true},sent:any[]=[],replies:any[]=[],timers=new Set<any>();
const broker=createFilterRequests({current:()=>live,send:(_child:any,message:any)=>sent.push(message),reply:(m:any)=>replies.push(m),now:()=>now,monotonic:()=>mono,setTimer:(callback:()=>void)=>{const timer={callback};timers.add(timer);return timer;},clearTimer:(timer:any)=>timers.delete(timer)});
const message=(op='page',payload:any=op==='page'?{target:'generated-tab'}:{})=>({type:'filter-client-request',id:crypto.randomUUID(),generation:1,expiresAt:now+5000,op,payload});
const respond=(m:any,answer:any,peer=child)=>broker.answer(peer,{type:'app-answer',id:'tauri-filtering:'+m.id,ok:true,answer});
const page={ads:1,trackers:2,hosts:[{host:'generated.invalid',count:3,kind:'ad'}],site:'generated.invalid',siteTotal:0,since:0};
const first=message();assert(broker.request(first));assert.equal(sent[0].what,'browser-filtering');assert.deepEqual(sent[0].fields,{op:'page',fields:first.payload});respond(first,{page},other);assert.equal(replies.length,0);respond(first,{page});assert.equal(replies.at(-1).ok,true);respond(first,{page});assert.equal(replies.length,1);

for(const op of ['stats','reset','update']){const m=message(op);assert(broker.request(m));const stats={since:1,total:{ads:1,trackers:0},bytes:1,days:[],hosts:[],sites:[],lists:{updatedAt:null,rules:0,ids:[],updating:false}};respond(m,op==='stats'?{stats}:{ok:true});assert.equal(replies.at(-1).ok,true);}
for(const m of [message('shell'),message('page',{target:'../file'}),message('stats',{method:'Runtime.evaluate'}),{...message(),generation:2},{...message(),expiresAt:now+17000}]){const before=sent.length;assert(!broker.request(m));assert.equal(sent.length,before);}
for(const value of [{page:{...page,password:'secret'}},{page:{...page,hosts:Array(51).fill(page.hosts[0])}},{page:{...page,ads:-1}},{page:{...page,site:'x'.repeat(254)}}]){const m=message();assert(broker.request(m));respond(m,value);assert.equal(replies.at(-1).ok,false);}
const stale=message();broker.request(stale);mono+=6000;now-=100;respond(stale,{page});assert.equal(replies.at(-1).ok,false);now=mono=1000;
const old=message();broker.request(old);live.generation=2;respond(old,{page});assert.notEqual(replies.at(-1).id,old.id);broker.reset();assert.equal(replies.at(-1).id,old.id);assert.equal(replies.at(-1).ok,false);live.generation=1;
for(let i=0;i<8;i++)assert(broker.request(message()));assert(!broker.request(message()));broker.reset();assert.equal(timers.size,0);
const timeout=message();broker.request(timeout);[...timers][0].callback();assert.equal(replies.at(-1).id,timeout.id);assert.equal(replies.at(-1).ok,false);assert.equal(timers.size,0);
console.log('PASS filtering private broker: fixed operations/fields, bounded data-only replies, peer/generation/wall/monotonic fencing, malformed requests/replies, admission, timeout and reset.');
