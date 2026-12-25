import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {config} from '../config.ts';
import {openDb} from '../db.ts';
import type {Cdp} from './cdp.ts';
import {OwnedExtensionSnapshots} from './owned-extension-snapshots.ts';
import {OwnedExtensionReviews,type ReviewSource} from './owned-extension-reviews.ts';
import {OwnedExtensionRuntime} from './owned-extension-runtime.ts';

assert(process.env.DATA_DIR?.startsWith('/tmp/'),'Use private generated data');
fs.mkdirSync(config.dataDir,{recursive:true});
const root=fs.mkdtempSync(path.join(config.dataDir,'extension-scope-'));
const folder=path.join(root,'source');fs.mkdirSync(folder);
fs.writeFileSync(path.join(folder,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated scoped extension',version:'1.0',permissions:['storage']}));
const source:ReviewSource={id:'a'.repeat(32),dir:folder,source:'folder',name:'Generated scoped extension',version:'1.0',enabled:true,agents:true};
const db=openDb(path.join(root,'review.db'));
const reviews=new OwnedExtensionReviews(db,new OwnedExtensionSnapshots(path.join(root,'snapshots')),()=>[source]);
function engine(scope?:'browsing'|'agents',pauseLoad=false){
 let entries:{id:string;path:string;enabled:boolean}[]=[],halted=0;
 const calls:string[]=[];
 let beginLoad!:()=>void,resumeLoad!:()=>void;
 const loading=new Promise<void>(resolve=>{beginLoad=resolve;}),resume=new Promise<void>(resolve=>{resumeLoad=resolve;});
 const cdp={async send(method:string,params:any){
  calls.push(method);
  if(method==='Extensions.getExtensions')return {extensions:entries};
  if(method==='Extensions.loadUnpacked'){
   assert.equal(params.enableInIncognito,false,'Task scope cannot grant private-context access');beginLoad();if(pauseLoad)await resume;
   const manifest=JSON.parse(fs.readFileSync(path.join(params.path,'manifest.json'),'utf8'));
   const snapshot=(await reviews.eligible(scope??'browsing')).find(value=>value.dir===params.path);
   // The protocol identity comes from the verified copy, even after consent changes during the reply.
   const id=snapshot?.runtimeId??loadedIdentity;assert.equal(manifest.name,source.name);
   entries=[{id,path:params.path,enabled:true}];return {id};
  }
  if(method==='Extensions.uninstall'){entries=entries.filter(entry=>entry.id!==params.id);return {};}
  throw Error('Unexpected generated protocol command: '+method);
 }} as unknown as Pick<Cdp,'send'>;
 const args=[cdp,reviews,async()=>{halted++;},...(scope?[scope]:[])];
 const runtime=Reflect.construct(OwnedExtensionRuntime,args) as OwnedExtensionRuntime;
 return {runtime,calls,loading,resumeLoad,get halted(){return halted;},get entries(){return entries;}};
}
let loadedIdentity='';
const approve=async(agents:boolean)=>{const review=await reviews.prepare(source.id);loadedIdentity=review.runtimeId;await reviews.approve(review.token,agents);return review.runtimeId;};
try{
 const personal=engine(),task=engine('agents');
 await personal.runtime.sync();await task.runtime.sync();assert.equal(task.entries.length,0,'Saved legacy flags grant no code execution');
 const identity=await approve(false);
 await personal.runtime.sync();await task.runtime.sync();
 assert(personal.runtime.approved(identity),'Default callers retain Personal Browser scope');
 assert.equal(task.entries.length,0,'Personal Browser approval must not load an extension in task scope');
 assert.equal(task.runtime.approved(identity),false);
 await approve(true);await personal.runtime.sync();await task.runtime.sync();
 assert(task.runtime.approved(identity),'Explicit task consent activates the verified copy');assert.equal(task.entries.length,1);
 source.agents=false;assert(!task.runtime.approved(identity),'The task switch revokes eligibility immediately');
 await task.runtime.sync();assert.equal(task.entries.length,0);assert(personal.runtime.approved(identity),'Task removal preserves Personal Browser consent');
 source.agents=true;await task.runtime.sync();assert(task.runtime.approved(identity),'Unchanged fixed-copy consent permits the explicit switch');
 await approve(false);assert(!task.runtime.approved(identity),'A new Personal-Browser-only review revokes task scope immediately');
 await task.runtime.sync();await personal.runtime.sync();assert.equal(task.entries.length,0);assert(personal.runtime.approved(identity));
 await approve(true);const interrupted=engine('agents',true),sync=interrupted.runtime.sync();await interrupted.loading;
 source.agents=false;interrupted.resumeLoad();await assert.rejects(sync,/approval or installation changed/);
 assert.equal(interrupted.halted,1,'An in-flight task load loses only its owned process');assert.equal(personal.halted,0);
 assert(!interrupted.runtime.approved(identity));
 source.agents=true;await task.runtime.sync();assert.equal(task.entries.length,1,'The global revocation check starts with a running task extension');
 source.enabled=false;await personal.runtime.revoke(source.id);await task.runtime.revoke(source.id);
 assert.equal(personal.entries.length,0);assert.equal(task.entries.length,0);assert(!personal.runtime.approved(identity));
 assert.throws(()=>Reflect.construct(OwnedExtensionRuntime,[{},reviews,async()=>{},'unknown']),/scope/,'Unknown scopes cannot fall back to broader approval');
 console.log('PASS fixed-copy extension scopes: no legacy grant, separate personal/task consent, live removal, switch/review revocation, in-flight cancellation, private-context denial and unchanged default callers.');
}finally{db.close();fs.rmSync(root,{recursive:true,force:true});}
