// Protocol-control unit fixtures; actual Chromium/IPC behavior is checked separately by the host fixture.
import assert from 'node:assert/strict';
import {OwnedFilterEffects} from './owned-filter-effects.ts';
import {createFilterPartition} from './owned-filter-partition.ts';
import {OWNED_FILTER_HELPER_ID} from './owned-filter-resource.ts';
import type {CdpSession} from './cdp.ts';
import type {OwnedFilterFrames} from './owned-filter-frames.ts';
import type {OwnedFilterDocuments, FilterDocumentBinding, PendingFilterStyle} from './owned-filter-documents.ts';
function fixture(){
 const events=new Map<string,Set<(p:any)=>void>>(),trace:string[]=[],fatal:Error[]=[],retirees=new Set<()=>void>();let live=true,policy=true,unique='extension-unique',hold:Promise<void>|undefined,release!:()=>void,began!:()=>void,refuse=false,styleHold:Promise<void>|undefined,releaseStyle!:()=>void,styleBegan!:()=>void,styleRefused=false;
 let bound=0,scripts=0,styles=0,finished=0;const started=new Promise<void>(resolve=>began=resolve);const styleStarted=new Promise<void>(resolve=>styleBegan=resolve);
 const session={id:'main',on(method:string,fn:(p:any)=>void){let set=events.get(method);if(!set)events.set(method,set=new Set());set.add(fn);return()=>{set!.delete(fn);};},async send(method:string){trace.push(method);return{};}} as unknown as Pick<CdpSession,'id'|'on'|'send'>;
 const scope={partition:createFilterPartition(),session,context:{uniqueId:'extension-unique',origin:'chrome-extension://'+OWNED_FILTER_HELPER_ID,frameId:'root',isDefault:false},mainWorld:{uniqueId:'main-unique',isDefault:true as const},current:()=>live,onRetire:(fn:()=>void)=>{retirees.add(fn);return()=>{retirees.delete(fn);};}};
 const binding=Object.freeze({}) as FilterDocumentBinding,ticket=Object.freeze({}) as PendingFilterStyle;
 const documents={async bind(){trace.push('bind');bound++;began();await hold;return binding;},async runScripts(){trace.push('scripts');scripts++;return{applied:1,failed:0};},async insertStyle(){trace.push('style-start');styles++;return ticket;},async confirmStyleApplied(){trace.push('style-observe-start');styleBegan();await styleHold;if(styleRefused)throw Error('Generated stylesheet confirmation refusal');trace.push('style-observed');},async completeStyle(){trace.push('style-finish');finished++;},async flushRetired(){trace.push('flush');},forget(){trace.push('forget');}} as unknown as OwnedFilterDocuments;
 const frames={async refreshSession(){trace.push('metadata');},fixedContext:()=>({frameId:'root',uniqueId:unique}),scopeForContext:(_session:string,_id:number,expected:string)=>expected===unique?scope:undefined,scopes:()=>[scope]} as unknown as OwnedFilterFrames;
 const effects=new OwnedFilterEffects({frames:()=>frames,enabled:()=>true,plan:()=>{if(refuse)throw Error('Generated plan refusal');return{scripts:['void 0'],styles:'body{}',current:()=>policy};},documents:async()=>documents,fatal:error=>fatal.push(error)});
 const emit=(method:string,p:any)=>{for(const fn of events.get(method)??[])fn(p);};
 const parsed=()=>emit('Debugger.scriptParsed',{url:'chrome-extension://'+OWNED_FILTER_HELPER_ID+'/frame.js',scriptId:'fixed',executionContextId:5,executionContextAuxData:{frameId:'root'}});
 const pause=()=>emit('Debugger.paused',{callFrames:[{functionName:'hydorFilterStart',location:{scriptId:'fixed'}}]});
 return{effects,session,trace,fatal,started,styleStarted,holdStyle(){styleHold=new Promise<void>(resolve=>releaseStyle=resolve);},releaseStyle:()=>releaseStyle(),set styleRefused(value:boolean){styleRefused=value;},parsed,pause,emit,release:()=>release(),hold(){hold=new Promise<void>(resolve=>release=resolve);},set policy(value:boolean){policy=value;},set unique(value:string){unique=value;},set refuse(value:boolean){refuse=value;},retire(){live=false;for(const fn of [...retirees])fn();},get bound(){return bound;},get scripts(){return scripts;},get styles(){return styles;},get finished(){return finished;},listeners:()=>[...events.values()].reduce((n,set)=>n+set.size,0)};
}
{
 const f=fixture();const off=await f.effects.prepare(f.session,true);f.parsed();f.pause();await f.effects.settle();
 assert.equal(f.scripts,1);assert.equal(f.styles,1);assert(f.trace.indexOf('style-start')<f.trace.indexOf('Debugger.resume'));assert(f.trace.indexOf('style-start')<f.trace.indexOf('style-observed'));assert(f.trace.indexOf('style-observed')<f.trace.indexOf('Debugger.resume'));assert(f.trace.indexOf('Debugger.resume')<f.trace.indexOf('style-finish'));assert.equal(f.fatal.length,0);off!();f.effects.shutdown();assert.equal(f.listeners(),0);
}
{
 const f=fixture();f.hold();const a=f.effects.restore(),b=f.effects.restore();await f.started;assert.equal(f.bound,1,'Concurrent initialization coalesces before metadata binding');f.release();await Promise.all([a,b]);assert.equal(f.scripts,1);assert.equal(f.styles,1);assert.equal(f.finished,1);f.effects.shutdown();
}
{
 const f=fixture();f.hold();const old=f.effects.restore();await f.started;f.effects.invalidate();f.release();await old;
 assert.equal(f.scripts,0,'Canceled work cannot continue after a binding reply, even if the policy object is unchanged');assert.equal(f.styles,0);
 await f.effects.restore();assert.equal(f.scripts,1);assert.equal(f.styles,1);f.effects.shutdown();
}
{
 const f=fixture();await f.effects.prepare(f.session,true);f.parsed();f.unique='replacement';f.pause();await f.effects.settle();assert.equal(f.bound,0);assert(f.trace.includes('Debugger.resume'));f.effects.shutdown();
}
{
 const f=fixture();await f.effects.prepare(f.session,true);f.emit('Debugger.scriptParsed',{url:'https://page.invalid/frame.js',scriptId:'fixed',executionContextId:5});f.pause();await f.effects.settle();assert.equal(f.scripts,0);assert(f.trace.includes('Debugger.resume'));f.effects.shutdown();
}
{
 const f=fixture();await f.effects.prepare(f.session,true);f.refuse=true;f.parsed();f.pause();await f.effects.settle();assert.equal(f.fatal.length,1);assert(!f.trace.includes('Debugger.resume'),'An unknown initialization failure cannot resume a possibly affected document');f.effects.shutdown();
}
console.log('PASS effect coordinator protocol control: before/after-resume ordering, coalescing, cancellation epoch, stale context rejection, ordinary pause compatibility and fatal refusal. Native behavior is checked separately.');

{
 const f=fixture();f.hold();await f.effects.prepare(f.session,true);f.parsed();f.pause();await f.started;const before=f.trace.length;f.effects.shutdown();f.release();await f.effects.settle();assert.equal(f.trace.length,before,'Terminal coordinator shutdown sends no late effect or resume commands');assert.equal(f.scripts,0);assert.equal(f.listeners(),0);
}

{
 const f=fixture();f.hold();const restoring=f.effects.restore();await f.started;let settled=false;
 const barrier=f.effects.settle().then(()=>{settled=true;});await new Promise<void>(resolve=>setImmediate(resolve));
 try {assert.equal(settled,false,'Restoration participates in the sleep/shutdown barrier');} finally {f.release();await Promise.all([restoring,barrier]);f.effects.shutdown();}
}

{
 const f=fixture();f.holdStyle();await f.effects.prepare(f.session,true);f.parsed();f.pause();await f.styleStarted;
 assert(!f.trace.includes('Debugger.resume'),'A stylesheet still awaiting native confirmation cannot resume page scripts');assert.equal(f.finished,0);
 f.releaseStyle();await f.effects.settle();assert(f.trace.includes('Debugger.resume'));assert.equal(f.finished,1);assert.equal(f.fatal.length,0);f.effects.shutdown();
}
{
 const f=fixture();f.styleRefused=true;await f.effects.prepare(f.session,true);f.parsed();f.pause();await f.effects.settle();
 assert.equal(f.fatal.length,1);assert(!f.trace.includes('Debugger.resume'),'An unconfirmed stylesheet cannot resume a possibly affected document');assert.equal(f.finished,0);f.effects.shutdown();
}
