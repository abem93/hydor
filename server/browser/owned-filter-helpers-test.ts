import {createFilterPartition} from './owned-filter-partition.ts';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {OwnedFilterHelpers} from './owned-filter-helpers.ts';
import {bundledFilterHelper} from './owned-filter-resource.ts';
import type {ResourceContext} from './owned-resource-targets.ts';
import type {ResourceTarget} from './owned-resource-request.ts';
const resource = bundledFilterHelper();
function fixture(o: {hold?: boolean; wrongRealm?: boolean; failClose?: boolean; failNative?: boolean} = {}) {
  const trace: string[] = [], fatals: Error[] = [], targets: {target: ResourceTarget; lose(): void}[] = [];
  const caps = new WeakMap<ResourceContext, {id: string; current: () => boolean; active: boolean}>();
  const partitions=new Map<string|undefined,ReturnType<typeof createFilterPartition>>();
  const partition=(id?:string)=>{let value=partitions.get(id);if(!value){value=createFilterPartition();partitions.set(id,value);}return value;};
  let current = true, clock = 0, release!: () => void;
  const gate = o.hold ? new Promise<void>(resolve => {release = resolve;}) : Promise.resolve();
  const helpers = new OwnedFilterHelpers({
    context: (id, live) => {const cap = Object.freeze({}) as ResourceContext;caps.set(cap, {id,current:live,active:true});trace.push('register:'+id);return cap;},
    disposeContext: async cap => {const context=caps.get(cap)!;context.active=false;trace.push('revoke:'+context.id);},
    open: async cap => {
      await gate;const context=cap?caps.get(cap):undefined,id=context?.id??'normal';trace.push('open:'+id);
      const listeners=new Set<()=>void>();let closed=false,location='about:blank';
      const target:ResourceTarget={
        async send(method,params:any){
          assert(!closed);if(context)assert(context.active&&context.current());trace.push(method+':'+id);
          if(method==='Page.navigate')location=params.url;
          if(method==='Runtime.evaluate'){
            const value=vm.runInNewContext(params.expression,{location:{href:location},chrome:{runtime:{id:resource.id},extension:{inIncognitoContext:o.wrongRealm?!cap:!!cap},scripting:{insertCSS(){},removeCSS(){}}}});
            if(o.wrongRealm)clock+=6000;return {result:{value}};
          }return {};
        },
        on:()=>()=>{},onClose(fn){listeners.add(fn);return()=>{listeners.delete(fn);};},
        async close(){if(closed)return;if(o.failClose)throw new Error('Generated helper close failure');closed=true;trace.push('close:'+id);for(const fn of [...listeners])fn();},
      };
      targets.push({target,lose(){closed=true;for(const fn of [...listeners])fn();}});return target;
    },
  },resource,{current:()=>current,partition,disposeContext:async id=>{trace.push('native:'+id);if(o.failNative)throw new Error('Generated native disposal failure');},fatal:error=>{fatals.push(error);current=false;},now:()=>clock});
  return {helpers,trace,fatals,targets,release:()=>release(),end(){current=false;helpers.shutdown();for(const target of targets)target.lose();}};
}
{
  const f=fixture();const first=f.helpers.open(),second=f.helpers.open();assert.equal(first,second);const normal=await first;assert.equal(await f.helpers.open(),normal);assert.equal(f.trace.filter(line=>line==='open:normal').length,1);
  f.helpers.registerContext('generated-private',()=>true);const privateDocs=await f.helpers.open('generated-private');assert.notEqual(privateDocs,normal);
  const disposing=f.helpers.disposeContext('generated-private');assert.equal(f.helpers.disposeContext('generated-private'),disposing);await assert.rejects(f.helpers.open('generated-private'),/closed/);await disposing;
  assert(f.trace.indexOf('close:generated-private')<f.trace.indexOf('revoke:generated-private'));assert(f.trace.indexOf('revoke:generated-private')<f.trace.indexOf('native:generated-private'));
  assert.equal(await f.helpers.open(),normal);assert.equal(f.fatals.length,0);f.end();await normal.close();assert.equal(f.trace.filter(line=>line==='close:normal').length,0,'Terminal host retirement sends no cleanup command to its dead transport');
}
{
  const f=fixture({hold:true});f.helpers.registerContext('generated-private',()=>true);const opening=f.helpers.open('generated-private');const disposing=f.helpers.disposeContext('generated-private');f.release();
  await assert.rejects(opening,/closed/);await disposing;assert.equal(f.trace.filter(line=>line==='close:generated-private').length,1);assert.equal(f.trace.filter(line=>line==='native:generated-private').length,1);assert.equal(f.fatals.length,0);f.end();
}
{
  const f=fixture();await assert.rejects(f.helpers.open('unknown'),/Unknown/);await assert.rejects(f.helpers.disposeContext('unknown'),/Unknown/);assert.equal(f.targets.length,0);
  for(let i=0;i<8;i++)f.helpers.registerContext('private-'+i,()=>true);assert.throws(()=>f.helpers.registerContext('ninth',()=>true),/excessive/);assert.throws(()=>f.helpers.registerContext('private-0',()=>true),/Invalid/);f.end();
}
{
  const f=fixture({wrongRealm:true});await assert.rejects(f.helpers.open(),/did not become ready/);assert.equal(f.fatals.length,1);assert(f.trace.includes('close:normal'));await assert.rejects(f.helpers.open(),/closed/);
}
{
  const f=fixture({failClose:true});f.helpers.registerContext('generated-private',()=>true);await f.helpers.open('generated-private');await assert.rejects(f.helpers.disposeContext('generated-private'),/close failure/);assert.equal(f.fatals.length,1);assert(!f.trace.includes('native:generated-private'),'Unconfirmed helper cleanup does not proceed with context disposal');
}
{
  const f=fixture({failNative:true});f.helpers.registerContext('generated-private',()=>true);await f.helpers.open('generated-private');await assert.rejects(f.helpers.disposeContext('generated-private'),/native disposal failure/);assert.equal(f.fatals.length,1);await assert.rejects(f.helpers.open(),/closed/);
}
{
  const f=fixture();await f.helpers.open();f.targets[0].lose();assert.equal(f.fatals.length,1);await assert.rejects(f.helpers.open(),/closed/);
}
console.log('PASS helper lifecycle: coalesced normal/private leases, namespace/realm readiness, cleanup before revocation and native disposal, cancellation during opening, idempotent disposal, bounded contexts, fatal uncertainty and terminal-host shutdown.');

{
  const f=fixture();await f.helpers.open();f.helpers.registerContext('generated-private',()=>true);await f.helpers.open('generated-private');await f.helpers.close();
  assert(f.trace.includes('close:normal'));assert(f.trace.includes('close:generated-private'));assert(f.trace.includes('revoke:generated-private'));assert(!f.trace.includes('native:generated-private'),'Closing helpers does not erase a live user private context');assert.equal(f.fatals.length,0);await assert.rejects(f.helpers.open(),/closed/);await f.helpers.close();
}
