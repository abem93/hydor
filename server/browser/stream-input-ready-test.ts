import assert from 'node:assert/strict';
import {CdpSession,type Cdp} from './cdp.ts';
import {prepareStreamInput} from './stream-input-ready.ts';
function fixture(visible=false,paint=true){
 const state={owned:true,after:(_method:string,_paint:boolean)=>{}};const trace:{method:string;paint:boolean;timeout:number}[]=[];let evaluations=0;
 const transport={async send(method:string,params:any,_session?:string,timeout=0){const waiting=method==='Runtime.evaluate'&&!!params.awaitPromise;trace.push({method,paint:waiting,timeout});const reply=method==='Page.createIsolatedWorld'?{executionContextId:17}:method==='Runtime.evaluate'?{result:{value:++evaluations===1?visible:paint}}:{};state.after(method,waiting);return reply;}};
 const tab={s:new CdpSession(transport as unknown as Cdp,'generated-root'),liveId:'generated-frame',loaderId:'generated-document',closed:false,asleep:false,dialog:null as unknown,owner:{} as object};
 return {tab,state,trace,owns:()=>state.owned};
}
for(const visible of [false,true]){
 const f=fixture(visible);const current=await prepareStreamInput(f.tab,f.owns);assert(current);assert(current());
 assert.equal(f.trace.filter(e=>e.paint).length,visible?0:1,'Only a newly visible tab waits for paint');
 assert(f.trace.every(e=>e.timeout>0&&e.timeout<=5000),'Every protocol wait has a bounded deadline');
 f.tab.loaderId='replacement';assert.equal(current(),false,'A later document change fences unsent input');
}
for(const point of ['world','query','front','paint']){
 const f=fixture();f.state.after=(method,paint)=>{if(point==='world'&&method==='Page.createIsolatedWorld'||point==='query'&&method==='Runtime.evaluate'&&!paint||point==='front'&&method==='Page.bringToFront'||point==='paint'&&paint)f.state.owned=false;};
 assert.equal(await prepareStreamInput(f.tab,f.owns),null,'Ownership loss fences '+point);
 if(point==='world'||point==='query')assert(!f.trace.some(e=>e.method==='Page.bringToFront'));
}
for(const replace of [(f:ReturnType<typeof fixture>)=>f.tab.loaderId='new-document',(f:ReturnType<typeof fixture>)=>f.tab.owner={},(f:ReturnType<typeof fixture>)=>f.tab.closed=true,(f:ReturnType<typeof fixture>)=>f.tab.s=fixture().tab.s,(f:ReturnType<typeof fixture>)=>f.tab.liveId='replacement-frame']){
 const f=fixture();f.state.after=method=>{if(method==='Page.bringToFront')replace(f);};assert.equal(await prepareStreamInput(f.tab,f.owns),null,'Changed tab never receives later input');assert(!f.trace.some(e=>e.paint));
}
const refused=fixture(false,false);await assert.rejects(prepareStreamInput(refused.tab,refused.owns),/not ready for input/);
const hidden=fixture();hidden.state.owned=false;assert.equal(await prepareStreamInput(hidden.tab,hidden.owns),null);assert.equal(hidden.trace.length,0);
const descriptor=Object.getOwnPropertyDescriptor(performance,'now');let now=0;Object.defineProperty(performance,'now',{configurable:true,value:()=>now});
try{const expired=fixture();expired.state.after=()=>{now=5001;};await assert.rejects(prepareStreamInput(expired.tab,expired.owns),/not ready for input/);assert.equal(expired.trace.length,1,'Expired preparation cannot start another protocol operation');}
finally{if(descriptor)Object.defineProperty(performance,'now',descriptor);else Reflect.deleteProperty(performance,'now');}
console.log('PASS streamed input readiness: bounded paint, visible fast path, ownership/document/owner/close fences and deadline refusal.');
