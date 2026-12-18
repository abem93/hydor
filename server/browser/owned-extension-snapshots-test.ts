import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {OwnedExtensionSnapshots,snapshotRecord} from './owned-extension-snapshots.ts';
const data=process.env.DATA_DIR;assert(data&&data.startsWith('/tmp/'),'Use generated private data only');
fs.mkdirSync(data,{recursive:true});
const work=fs.mkdtempSync(path.join(data,'extension-snapshots-')),source=path.join(work,'source'),root=path.join(work,'snapshots');fs.mkdirSync(source,{mode:0o700});fs.mkdirSync(path.join(source,'code'));
const base={manifest_version:3,name:'Generated extension',version:'1.0',permissions:['storage'],host_permissions:['https://example.invalid/*'],background:{service_worker:'code/worker.js'}};
const manifest=path.join(source,'manifest.json'),script=path.join(source,'code/worker.js');fs.writeFileSync(manifest,JSON.stringify(base));fs.writeFileSync(script,'/* Generated inert original */');
const entry={id:'a'.repeat(32),dir:source,source:'folder' as const},store=new OwnedExtensionSnapshots(root);
try{
 const original=fs.readFileSync(manifest),snapshot=await store.prepare(entry);assert.equal(snapshot.identityChanged,true);assert.match(snapshot.runtimeId,/^[a-p]{32}$/);assert.match(snapshot.hash,/^[a-f0-9]{64}$/);assert.equal(snapshot.files,2);
 const saved=JSON.parse(JSON.stringify(snapshotRecord(snapshot)));assert.equal(saved.manifest,undefined,'Receipts do not duplicate a potentially large manifest');
 const recovered=await new OwnedExtensionSnapshots(root).recover(saved);assert.deepEqual(recovered.manifest,snapshot.manifest);assert.equal(recovered.hash,snapshot.hash);await assert.rejects(store.recover({...saved,identityChanged:false}),/review it again/);
 assert(fs.readFileSync(manifest).equals(original),'Review never injects an identity into the original folder');assert.notEqual(snapshot.dir,source);assert.equal(fs.statSync(snapshot.dir).mode&0o777,0o700);assert.equal(fs.statSync(path.join(snapshot.dir,'code/worker.js')).mode&0o777,0o600);await store.verify(snapshot);
 for(const changed of [{...snapshot,runtimeId:'b'.repeat(32)},{...snapshot,key:'changed'},{...snapshot,manifest:{...snapshot.manifest,permissions:['tabs']}},{...snapshot,bytes:snapshot.bytes+1},{...snapshot,files:snapshot.files+1}])await assert.rejects(store.verify(changed),/review it again/);
 fs.writeFileSync(script,'/* Generated changed working file */');fs.writeFileSync(manifest,JSON.stringify({...base,permissions:['storage','tabs']}));await store.verify(snapshot);assert.equal(fs.readFileSync(path.join(snapshot.dir,'code/worker.js'),'utf8'),'/* Generated inert original */');assert.deepEqual(snapshot.manifest.permissions,['storage']);
 const next=await store.prepare(entry,snapshot.key);assert.equal(next.runtimeId,snapshot.runtimeId,'Review refresh keeps the approved local identity');assert.notEqual(next.hash,snapshot.hash);assert.deepEqual(next.manifest.permissions,['storage','tabs']);await store.verify(next);
 fs.writeFileSync(path.join(snapshot.dir,'code/worker.js'),'/* Generated snapshot tampering */');await assert.rejects(store.verify(snapshot),/review it again/);
 await assert.rejects(store.remove({dir:source}));assert(fs.existsSync(manifest));await store.remove(snapshot);await store.remove(next);assert.deepEqual(fs.readdirSync(root),[]);
 const key=snapshot.key;
 for(const limits of [{files:1},{bytes:2},{depth:1}]){
  const deeper=path.join(source,'code/deep');fs.mkdirSync(deeper,{recursive:true});fs.writeFileSync(path.join(deeper,'leaf.js'),'/* bounded */');
  await assert.rejects(new OwnedExtensionSnapshots(root,limits).prepare(entry,key));assert.deepEqual(fs.readdirSync(root),[]);fs.rmSync(deeper,{recursive:true});
 }
 const outside=path.join(work,'outside');fs.mkdirSync(outside,{mode:0o700});fs.writeFileSync(path.join(outside,'marker'),'preserve');
 for(const [target,name] of [[path.join(outside,'marker'),'linked.js'],[outside,'linked-directory']]){
  fs.symlinkSync(target,path.join(source,name));await assert.rejects(store.prepare(entry,key));assert.deepEqual(fs.readdirSync(root),[]);fs.unlinkSync(path.join(source,name));assert.equal(fs.readFileSync(path.join(outside,'marker'),'utf8'),'preserve');
 }
 const alias=path.join(work,'alias');fs.symlinkSync(outside,alias);await assert.rejects(new OwnedExtensionSnapshots(alias).prepare(entry,key));assert.deepEqual(fs.readdirSync(outside),['marker']);
 await assert.rejects(store.prepare({...entry,dir:work},key));await assert.rejects(store.prepare({...entry,dir:root},key));await assert.rejects(store.prepare({...entry,id:'invalid'},key));assert.deepEqual(fs.readdirSync(root),[]);
 fs.writeFileSync(manifest,JSON.stringify({...base,manifest_version:2}));await assert.rejects(store.prepare(entry,key),/Manifest V3/);assert.deepEqual(fs.readdirSync(root),[]);
 fs.writeFileSync(manifest,'not JSON: generated private text');await assert.rejects(store.prepare(entry,key),/safely copied/);assert.deepEqual(fs.readdirSync(root),[]);
 fs.writeFileSync(manifest,JSON.stringify(base));await assert.rejects(store.prepare({...entry,source:'store'},key));assert.deepEqual(fs.readdirSync(root),[]);
 const keyed=JSON.stringify({...base,key});fs.writeFileSync(manifest,keyed);const decoded=Buffer.from(key,'base64'),id=[...crypto.createHash('sha256').update(decoded).digest().subarray(0,16)].flatMap(byte=>[byte>>4,byte&15]).map(n=>String.fromCharCode(97+n)).join('');
 const signed=await store.prepare({...entry,id,source:'store'});assert.equal(signed.runtimeId,id);assert.equal(signed.identityChanged,false);assert.equal(fs.readFileSync(manifest,'utf8'),keyed);await store.remove(signed);await assert.rejects(store.prepare({...entry,source:'store'},key));assert.deepEqual(fs.readdirSync(root),[]);
 fs.writeFileSync(manifest,JSON.stringify(base));const first=store.prepare(entry,key),second=store.prepare(entry,key);await assert.rejects(store.prepare(entry,key),error=>(error as {status?:number}).status===429);for(const item of await Promise.all([first,second]))await store.remove(item);
 const now=Object.getOwnPropertyDescriptor(performance,'now');let ticks=0;
 try{Object.defineProperty(performance,'now',{configurable:true,value:()=>ticks++});await assert.rejects(new OwnedExtensionSnapshots(root,{milliseconds:1}).prepare(entry,key));}
 finally{if(now)Object.defineProperty(performance,'now',now);else delete (performance as any).now;}
 assert.deepEqual(fs.readdirSync(root),[]);const last=await store.prepare(entry,key);await store.verify(last);await store.remove(last);
 console.log('PASS private extension snapshots: source preservation, stable local identity, signed identity, exact content/permission hashes, tamper denial, links/recursive roots/bounds/expiry/concurrency refusal and scoped cleanup.');
}finally{fs.rmSync(work,{recursive:true,force:true});}
