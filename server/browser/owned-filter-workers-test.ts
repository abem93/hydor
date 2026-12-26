// Generated protocol responses only. Genuine normal/private restart behavior is checked in the host fixture.
import assert from 'node:assert/strict';
import {OwnedFilterWorkers} from './owned-filter-workers.ts';
import type {ResourceTarget} from './owned-resource-request.ts';
const id='oedjkfadljpblhlbaiijffogecjkbjjb',origin='chrome-extension://'+id;
function fixture(options:{wrongContext?:boolean;hold?:boolean;failResume?:boolean}={}){
 let current=true,listener:((message:any)=>void)|undefined,release!:()=>void;const trace:{method:string;params:any;session?:string}[]=[],fatals:Error[]=[];
 const gate=options.hold?new Promise<void>(resolve=>{release=resolve;}):Promise.resolve();
 const helper:ResourceTarget={async send(method){trace.push({method,params:{}});return method==='Target.getTargetInfo'?{targetInfo:{type:'other',url:origin+'/helper.html',browserContextId:'generated-private'}}:{};},on(_name,fn){listener=fn;return()=>{listener=undefined;};},onClose:()=>()=>{},async close(){}};
 const cdp={async send(method:string,params:any={},session?:string):Promise<any>{trace.push({method,params,session});if(method==='Target.getTargetInfo')return {targetInfo:{targetId:params.targetId,type:'service_worker',url:origin+'/worker.js',browserContextId:options.wrongContext?'foreign-private':'generated-private'}};if(method==='Target.attachToTarget'){await gate;return {sessionId:'generated-session'};}if(method==='Runtime.runIfWaitingForDebugger'&&options.failResume)throw Error('Generated resume failure');return {};}};
 const start=()=>OwnedFilterWorkers.start(helper,cdp,id,'generated-private',()=>current,error=>fatals.push(error));
 const emit=(version:any={})=>listener?.({versions:[{scriptURL:origin+'/worker.js',runningStatus:'starting',targetId:'generated-worker',...version}]});
 return{start,emit,trace,fatals,retire(){current=false;},release(){release();}};
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));
{
 const f=fixture(),watch=await f.start();for(const version of [{scriptURL:'https://foreign.invalid/worker.js'},{runningStatus:'running'},{targetId:''}])f.emit(version);await tick();assert(!f.trace.some(row=>row.method==='Target.attachToTarget'));
 f.emit();f.emit();await tick();assert.equal(f.trace.filter(row=>row.method==='Target.attachToTarget').length,1);assert.deepEqual(f.trace.filter(row=>row.method==='Runtime.runIfWaitingForDebugger').map(row=>row.session),['generated-session']);assert.equal(f.trace.filter(row=>row.method==='Target.detachFromTarget').length,1);await watch.close();const count=f.trace.length;f.emit();await tick();assert.equal(f.trace.length,count);assert.equal(f.fatals.length,0);
}
{
 const f=fixture({wrongContext:true}),watch=await f.start();f.emit();await tick();assert.equal(f.fatals.length,1);assert(!f.trace.some(row=>row.method==='Target.attachToTarget'));await watch.close();
}
{
 const f=fixture({hold:true}),watch=await f.start();f.emit();await tick();f.retire();const closing=watch.close();f.release();await closing;assert(!f.trace.some(row=>row.method==='Runtime.runIfWaitingForDebugger'));assert.equal(f.trace.filter(row=>row.method==='Target.detachFromTarget').length,1);assert.equal(f.fatals.length,0);
}
{
 const f=fixture({hold:true}),watch=await f.start();f.emit();await tick();watch.shutdown();const count=f.trace.length;f.release();await tick();assert.equal(f.trace.length,count,'Terminal browser shutdown sends no late native commands');
}
{
 const f=fixture({failResume:true}),watch=await f.start();f.emit();await tick();assert.equal(f.fatals.length,1);assert.equal(f.trace.filter(row=>row.method==='Target.detachFromTarget').length,1);await watch.close();
}
console.log('PASS fixed-worker monitor: native URL/type/context attestation, duplicate-start coalescing, foreign context refusal, retirement without resume, terminal silence and failed-resume cleanup. Native browser acceptance is separate.');
