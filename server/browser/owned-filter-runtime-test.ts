import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type {Cdp} from './cdp.ts';
import {APP_ROOT} from '../config.ts';
import {bundledFilterHelper, type FilterHelperResource} from './owned-filter-resource.ts';
import {OwnedExtensionRuntime} from './owned-extension-runtime.ts';
import type {OwnedExtensionReviews} from './owned-extension-reviews.ts';
import type {ExtensionSnapshot} from './owned-extension-snapshots.ts';

const data=process.env.DATA_DIR;assert(data&&data.startsWith('/tmp/'));
const root=fs.mkdtempSync(path.join(data,'filter-runtime-'));
function fixture(){
  const app=fs.mkdtempSync(path.join(root,'app-'));fs.mkdirSync(path.join(app,'desktop'));fs.cpSync(path.join(APP_ROOT,'desktop/filter-helper'),path.join(app,'desktop/filter-helper'),{recursive:true});
  const helper=bundledFilterHelper(app),snapshot={id:'a'.repeat(32),runtimeId:'b'.repeat(32),dir:'/generated/private/snapshot',hash:'c'.repeat(64)} as ExtensionSnapshot;
  const calls:{method:string;params:any}[]=[];let desired:ExtensionSnapshot[]=[snapshot],entries:any[]=[],halted=0,current=true,wrongId=false,after=(_method:string)=>{};
  const cdp={async send(method:string,params:any){
    calls.push({method,params});let result:any={};
    if(method==='Extensions.getExtensions')result={extensions:entries.map(entry=>({...entry}))};
    if(method==='Extensions.loadUnpacked'){
      const internal=params.path===helper.dir;assert.equal(params.enableInIncognito,internal);
      const id=internal?(wrongId?'p'.repeat(32):helper.id):snapshot.runtimeId;entries.push({id,path:params.path,enabled:true});result={id};
    }
    if(method==='Extensions.uninstall')entries=entries.filter(entry=>entry.id!==params.id);
    after(method);return result;
  }} as unknown as Pick<Cdp,'send'>;
  const reviews={eligible:async()=>desired,isCurrent:()=>current,revoke:async()=>{current=false;}} as unknown as OwnedExtensionReviews;
  const runtime=new OwnedExtensionRuntime(cdp,reviews,async()=>{halted++;},'browsing',helper);
  return {runtime,helper,snapshot,calls,cdp,reviews,get halted(){return halted;},set entries(v:any[]){entries=v;},set desired(v:ExtensionSnapshot[]){desired=v;},set wrongId(v:boolean){wrongId=v;},set after(v:typeof after){after=v;}};
}
try{
  {
    const f=fixture();await f.runtime.sync();assert(f.runtime.approved(f.snapshot.runtimeId));assert(!f.runtime.approved(f.helper.id));assert.equal(f.runtime.runtimeId(f.helper.id),undefined);
    await f.runtime.sync();assert.equal(f.calls.filter(c=>c.method==='Extensions.loadUnpacked').length,2);
    await assert.rejects(f.runtime.revoke(f.helper.id),/managed by browser settings/);assert.equal(f.halted,0);
    await f.runtime.revoke(f.snapshot.id);assert(f.calls.some(c=>c.method==='Extensions.uninstall'&&c.params.id===f.snapshot.runtimeId));assert(!f.calls.some(c=>c.method==='Extensions.uninstall'&&c.params.id===f.helper.id));
  }
  {
    const f=fixture();f.desired=[];f.entries=[{id:f.helper.id,path:f.helper.dir,enabled:true}];await f.runtime.sync();assert.equal(f.halted,0);assert(!f.calls.some(c=>c.method==='Extensions.loadUnpacked'),'Exact verified built-in can be reused across host restart');assert(!f.runtime.approved(f.helper.id));
  }
  {
    const f=fixture();f.entries=[{id:'unknown',path:'/generated/foreign'}];await assert.rejects(f.runtime.sync(),/outside its approvals/);assert.equal(f.halted,1);assert(!f.calls.some(c=>c.method==='Extensions.loadUnpacked'));
  }
  {
    const f=fixture();f.wrongId=true;await assert.rejects(f.runtime.sync(),/Unexpected built-in/);assert.equal(f.halted,1);
  }
  for(const state of ['removed','disabled','wrong-path','duplicate']){
    const f=fixture();f.desired=[];await f.runtime.sync();
    f.entries=state==='removed'?[]:state==='disabled'?[{id:f.helper.id,path:f.helper.dir,enabled:false}]:state==='wrong-path'?[{id:f.helper.id,path:'/generated/foreign',enabled:true}]:Array(2).fill({id:f.helper.id,path:f.helper.dir,enabled:true});
    await assert.rejects(f.runtime.sync());assert.equal(f.halted,1);assert.equal(f.calls.filter(c=>c.method==='Extensions.loadUnpacked').length,1,'External changes must not re-enable the helper');
  }
  {
    const f=fixture();let loads=0;
    f.after=method=>{if(method==='Extensions.loadUnpacked'&&++loads===2)f.entries=[{id:f.helper.id,path:f.helper.dir,enabled:false},{id:f.snapshot.runtimeId,path:f.snapshot.dir,enabled:true}];};
    await assert.rejects(f.runtime.sync(),/disabled or removed/);assert.equal(f.halted,1);assert(!f.runtime.approved(f.snapshot.runtimeId));
  }
  for(const collideOriginal of [false,true]){
    const f=fixture();f.desired=[{...f.snapshot,...(collideOriginal?{id:f.helper.id}:{runtimeId:f.helper.id})}];await assert.rejects(f.runtime.sync(),/conflicts with the built-in/);assert.equal(f.calls.length,0);assert.equal(f.halted,1);
  }
  {
    const f=fixture();f.after=method=>{if(method==='Extensions.getExtensions')fs.appendFileSync(path.join(f.helper.dir,'worker.js'),'generated');};
    await assert.rejects(f.runtime.sync(),/resource changed/);assert.equal(f.halted,1);assert(!f.calls.some(c=>c.method==='Extensions.loadUnpacked'));
  }
  {
    const f=fixture();assert.throws(()=>new OwnedExtensionRuntime(f.cdp,f.reviews,async()=>{},'agents',f.helper),/browsing partition/);
    assert.throws(()=>new OwnedExtensionRuntime(f.cdp,f.reviews,async()=>{},'browsing',{id:f.helper.id,dir:f.helper.dir} as FilterHelperResource),/resource changed/);
  }
  console.log('PASS fixed filter runtime: verified resource only, separate browsing scope and private grant, user approval preserved, verified built-in restart reuse, stable identity, reserved-ID collisions, removed/disabled/foreign/duplicate refusal and post-await tampering checks.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
