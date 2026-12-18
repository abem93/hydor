import assert from 'node:assert/strict';
import type {Cdp} from './cdp.ts';
import type {OwnedExtensionReviews} from './owned-extension-reviews.ts';
import type {ExtensionSnapshot} from './owned-extension-snapshots.ts';
import {OwnedExtensionRuntime} from './owned-extension-runtime.ts';
function fixture(){
 const snapshot={id:'a'.repeat(32),runtimeId:'b'.repeat(32),dir:'/generated/private/snapshot',hash:'c'.repeat(64)} as ExtensionSnapshot;
 let desired=[snapshot],current=true,halted=0,fail='',entries:any[]=[];const calls:string[]=[];
 const cdp={async send(method:string,params:any){calls.push(method);if(method===fail)throw Error('Generated failure');if(method==='Extensions.getExtensions')return {extensions:entries};if(method==='Extensions.loadUnpacked'){entries=[{id:snapshot.runtimeId,path:params.path,enabled:true}];assert.equal(params.enableInIncognito,false);return {id:snapshot.runtimeId};}if(method==='Extensions.uninstall'){entries=[];return {};}}} as unknown as Pick<Cdp,'send'>;
 const reviews={eligible:async()=>desired,isCurrent:()=>current,revoke:async()=>{current=false;}} as unknown as OwnedExtensionReviews;
 const runtime=new OwnedExtensionRuntime(cdp,reviews,async()=>{halted++;});
 return {runtime,snapshot,calls,get halted(){return halted;},set current(v:boolean){current=v;},set desired(v:ExtensionSnapshot[]){desired=v;},set entries(v:any[]){entries=v;},set fail(v:string){fail=v;}};
}
{
 const f=fixture();assert(!f.runtime.approved(f.snapshot.runtimeId));await f.runtime.sync();assert(f.runtime.approved(f.snapshot.runtimeId));assert.equal(f.runtime.runtimeId(f.snapshot.id),f.snapshot.runtimeId);await f.runtime.sync();assert.equal(f.calls.filter(c=>c==='Extensions.loadUnpacked').length,1);
 f.current=false;assert(!f.runtime.approved(f.snapshot.runtimeId));f.desired=[];await f.runtime.sync();assert(f.calls.includes('Extensions.uninstall'));assert.equal(f.halted,0);
}
{
 const f=fixture();f.entries=[{id:'unknown',path:'/generated/foreign'}];await assert.rejects(f.runtime.sync(),/outside its approvals/);assert.equal(f.halted,1);assert(!f.calls.includes('Extensions.loadUnpacked'));
}
for(const fail of ['Extensions.getExtensions','Extensions.loadUnpacked','Extensions.uninstall']){
 const f=fixture();if(fail==='Extensions.uninstall'){await f.runtime.sync();f.desired=[];f.current=false;}f.fail=fail;await assert.rejects(f.runtime.sync(),/Generated failure/);assert.equal(f.halted,1);assert(!f.runtime.approved(f.snapshot.runtimeId));
}
{
 const f=fixture();f.current=false;await assert.rejects(f.runtime.sync(),/approval changed/);assert(!f.calls.includes('Extensions.loadUnpacked'));assert.equal(f.halted,1);
}
for(const removed of [true,false]){
 const f=fixture();await f.runtime.sync();f.entries=removed?[]:[{id:f.snapshot.runtimeId,path:f.snapshot.dir,enabled:false}];await assert.rejects(f.runtime.sync(),/disabled or removed/);assert.equal(f.halted,1);assert(!f.runtime.approved(f.snapshot.runtimeId));assert.equal(f.calls.filter(c=>c==='Extensions.loadUnpacked').length,1,'External revocation must not auto-enable');
}
{
 const f=fixture();await f.runtime.sync();const stopped=f.runtime.revoke(f.snapshot.id);assert(!f.runtime.approved(f.snapshot.runtimeId),'Revocation removes action consent before browser work completes');await stopped;assert(f.calls.includes('Extensions.uninstall'));assert.equal(f.halted,0);
}
console.log('PASS owned extension runtime: verified-copy selection, stable mapping, explicit incognito denial, idempotence, revocation/unload, unknown identity refusal and fail-closed engine errors.');
