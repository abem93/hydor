import assert from 'node:assert/strict';
import {OwnedExtensionActions,type ExtensionActionTab} from './owned-extension-actions.ts';
import type {Cdp} from './cdp.ts';
const id='a'.repeat(32);
function fixture(){
 const tab:ExtensionActionTab={targetId:'selected-page',closed:false,incognito:false,asleep:false};
 let owned=true,approved=true,handler:((params:any,parent?:string)=>void)|undefined;
 let targets:any=[{type:'tab',targetId:'peer-tab'},{type:'tab',targetId:'selected-tab'}];
 const calls:{method:string;params:any}[]=[];let after:((method:string)=>void)|undefined;
 const cdp={on(_method:string,fn:typeof handler){handler=fn;return()=>{handler=undefined;};},async send(method:string,params:any={},session?:string){calls.push({method,params});let result:any={};if(method==='Target.getTargets')result={targetInfos:targets};if(method==='Target.attachToTarget')result={sessionId:params.targetId};if(method==='Target.setAutoAttach')handler?.({targetInfo:{type:'page',targetId:session==='selected-tab'?'selected-page':'peer-page'}},session);after?.(method);return result;}} as unknown as Pick<Cdp,'send'|'on'>;
 const actions=new OwnedExtensionActions(cdp,()=>owned,()=>approved);
 return {actions,tab,calls,set targets(v:any){targets=v;},set owned(v:boolean){owned=v;},set approved(v:boolean){approved=v;},set after(v:typeof after){after=v;},get handler(){return handler;}};
}
for(const kind of ['private','closed','asleep','foreign','unapproved','invalid']){
 const f=fixture();if(kind==='private')f.tab.incognito=true;if(kind==='closed')f.tab.closed=true;if(kind==='asleep')f.tab.asleep=true;if(kind==='foreign')f.owned=false;if(kind==='unapproved')f.approved=false;
 await assert.rejects(f.actions.trigger(kind==='invalid'?'bad':id,f.tab));assert.deepEqual(f.calls,[],kind+' must fail before any browser command');
}
{
 const f=fixture();await f.actions.trigger(id,f.tab);assert.deepEqual(f.calls.at(-1),{method:'Extensions.triggerAction',params:{id,targetId:'selected-tab'}});assert(f.calls.some(c=>c.method==='Target.activateTarget'&&c.params.targetId==='selected-page'));assert.equal(f.calls.filter(c=>c.method==='Target.detachFromTarget').length,2);assert.equal(f.handler,undefined);
}
for(const change of ['approval','owner','page','private','closed','asleep'])for(const phase of ['Target.getTargets','Target.attachToTarget','Target.setAutoAttach','Target.activateTarget']){
 const f=fixture();f.after=method=>{if(method!==phase)return;if(change==='approval')f.approved=false;if(change==='owner')f.owned=false;if(change==='page')f.tab.targetId='replacement-page';if(change==='private')f.tab.incognito=true;if(change==='closed')f.tab.closed=true;if(change==='asleep')f.tab.asleep=true;};
 await assert.rejects(f.actions.trigger(id,f.tab));assert(!f.calls.some(c=>c.method==='Extensions.triggerAction'),change+' at '+phase);assert.equal(f.handler,undefined);
 if(phase==='Target.setAutoAttach'||phase==='Target.attachToTarget')assert(f.calls.some(c=>c.method==='Target.detachFromTarget'),'Revocation still detaches the observer');
}
{
 const f=fixture();const first=f.actions.trigger(id,f.tab);const second=f.actions.trigger(id,f.tab);await Promise.all([first,second]);const actions=f.calls.map(c=>c.method);const index=actions.indexOf('Extensions.triggerAction');assert.equal(actions.slice(0,index).filter(m=>m==='Target.getTargets').length,1,'Actions are serialized');assert.equal(actions.filter(m=>m==='Extensions.triggerAction').length,2);
}
for(const targets of [null,[],[{type:'page',targetId:'selected-page'}],[{type:'tab',targetId:'unrelated'}],Array.from({length:257},(_,i)=>({type:'tab',targetId:String(i)}))]){
 const f=fixture();f.targets=targets;await assert.rejects(f.actions.trigger(id,f.tab),/could not be confirmed/);assert(!f.calls.some(c=>c.method==='Extensions.triggerAction'));assert.equal(f.handler,undefined);
}
{
 const f=fixture();const first=f.actions.trigger(id,f.tab),second=f.actions.trigger(id,f.tab);await assert.rejects(f.actions.trigger(id,f.tab),error=>(error as {status?:number}).status===429);await Promise.all([first,second]);await f.actions.trigger(id,f.tab);
}
for(const phase of ['Target.setAutoAttach','Target.detachFromTarget','Target.activateTarget']){
 const f=fixture();f.after=method=>{if(method===phase)throw Error('Generated command failure');};await assert.rejects(f.actions.trigger(id,f.tab),/Generated command failure/);assert.equal(f.handler,undefined);assert(!f.calls.some(c=>c.method==='Extensions.triggerAction'));
}
{
 const f=fixture(),now=Date.now;let clock=now();
 try{Date.now=()=>clock;f.after=method=>{if(method==='Target.getTargets')clock+=5001;};await assert.rejects(f.actions.trigger(id,f.tab),/could not be confirmed/);assert(!f.calls.some(c=>c.method==='Target.attachToTarget'));}
 finally{Date.now=now;}
 f.after=undefined;await f.actions.trigger(id,f.tab);
}
console.log('PASS owned extension action boundary: approval/normal ownership before commands, canonical page-to-tab events, selected activation, revocation at await boundaries, observer cleanup and serialization.');
