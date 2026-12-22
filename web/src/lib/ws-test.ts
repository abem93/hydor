// Controlled browser lifecycle and socket callbacks; no network or real session commands.
import assert from 'node:assert/strict';
class Surface extends EventTarget {visibilityState='visible';}
const documentFixture=new Surface(),windowFixture=new Surface();let clock=1000,id=0;
const timeouts=new Map<number,()=>void>(),intervals=new Map<number,()=>void>();
class Socket {
 static OPEN=1;static CONNECTING=0;static CLOSED=3;static all:Socket[]=[];
 readyState=0;sent:string[]=[];onopen:(()=>void)|null=null;onmessage:((m:{data:string})=>void)|null=null;onclose:(()=>void)|null=null;
 constructor(readonly url:string){Socket.all.push(this);}
 send(text:string){this.sent.push(text);}close(){this.readyState=3;}open(){this.readyState=1;this.onopen?.();}
}
const originals=new Map(['window','document','location','WebSocket'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));const oldNow=Date.now;
try{
 Object.assign(windowFixture,{setTimeout:(fn:()=>void)=>{timeouts.set(++id,fn);return id;},clearTimeout:(key:number)=>timeouts.delete(key),setInterval:(fn:()=>void)=>{intervals.set(++id,fn);return id;},clearInterval:(key:number)=>intervals.delete(key)});
 for(const [key,value]of Object.entries({window:windowFixture,document:documentFixture,location:{protocol:'https:',host:'generated.invalid',pathname:'/'},WebSocket:Socket}))Object.defineProperty(globalThis,key,{configurable:true,value});Date.now=()=>clock;
 const {live}=await import('./ws');const status:boolean[]=[];const off=live.onStatus(up=>status.push(up));const release=live.sub('claude:generated-parent');live.device({id:'generated-device'});live.start();live.start();assert.equal(Socket.all.length,1);
 const old=Socket.all[0];old.open();assert.equal(old.sent.filter(x=>JSON.parse(x).t==='sub').length,1);assert.equal(live.up,true);
 documentFixture.dispatchEvent(new Event('visibilitychange'));assert.equal(Socket.all.length,1,'Healthy brief foreground return keeps the transport');
 documentFixture.visibilityState='hidden';documentFixture.dispatchEvent(new Event('visibilitychange'));clock+=60000;documentFixture.visibilityState='visible';documentFixture.dispatchEvent(new Event('visibilitychange'));
 assert.equal(Socket.all.length,2,'Foreground return replaces a stale socket that still claims OPEN');const fresh=Socket.all[1];fresh.open();old.onclose?.();assert.equal(live.up,true,'Old close cannot mark the replacement disconnected');assert.equal(timeouts.size,0,'Old close cannot schedule another connection');
 assert.deepEqual(fresh.sent.map(x=>JSON.parse(x).t),['sub','device'],'Reconnect restores reads/settings only, never starts a task');assert.equal(intervals.size,1,'Only current transport owns a heartbeat');let messages=0;const stopMessages=live.on(()=>messages++);old.onmessage?.({data:JSON.stringify({t:'hello',version:'old'})});fresh.onmessage?.({data:JSON.stringify({t:'hello',version:'current'})});assert.equal(messages,1,'Replaced socket messages are ignored');stopMessages();
 live.stop();assert.equal(live.up,false);assert.equal(intervals.size,0);assert.equal(timeouts.size,0);windowFixture.dispatchEvent(new Event('online'));documentFixture.dispatchEvent(new Event('visibilitychange'));assert.equal(Socket.all.length,2,'Stopped client ignores wake/network events');
 live.start();assert.equal(Socket.all.length,3);Socket.all[2].open();windowFixture.dispatchEvent(new Event('online'));assert.equal(Socket.all.length,4,'Network restoration refreshes an apparently open transport');const stalled=Socket.all[3];assert.equal(timeouts.size,1);[...timeouts.values()][0]();assert.equal(Socket.all.length,5,'Stalled connection deadline creates a replacement');stalled.open();assert.equal(live.up,false,'Late open from stalled transport is ignored');live.stop();assert.equal(intervals.size,0);assert.equal(timeouts.size,0);release();off();
}finally{Date.now=oldNow;for(const [key,descriptor]of originals){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else Reflect.deleteProperty(globalThis,key);}}
console.log('PASS event reconnect: stale OPEN wake, late-close fencing, read-only resubscribe, one heartbeat and stopped lifecycle.');
