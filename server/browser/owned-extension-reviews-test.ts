import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {openDb,kvGet,kvSet} from '../db.ts';
import {OwnedExtensionSnapshots} from './owned-extension-snapshots.ts';
import {OwnedExtensionReviews,type ReviewSource} from './owned-extension-reviews.ts';
const data=process.env.DATA_DIR;assert(data&&data.startsWith('/tmp/'));fs.mkdirSync(data,{recursive:true});
const root=fs.mkdtempSync(path.join(data,'extension-reviews-')),folder=path.join(root,'source');fs.mkdirSync(folder,{mode:0o700});
const manifest={manifest_version:3,name:'Generated review',version:'1.0',permissions:['storage'],optional_permissions:['tabs'],host_permissions:['https://example.invalid/*'],content_scripts:[{matches:['https://example.invalid/*'],js:['content.js']}]};
fs.writeFileSync(path.join(folder,'manifest.json'),JSON.stringify(manifest));fs.writeFileSync(path.join(folder,'content.js'),'/* Generated inert source */');
const db=openDb(path.join(root,'test.db')),snapshots=new OwnedExtensionSnapshots(path.join(root,'copies'));
let entry:ReviewSource={id:'a'.repeat(32),dir:folder,source:'folder',name:'Generated review',version:'1.0',enabled:true,agents:true};
const make=()=>new OwnedExtensionReviews(db,snapshots,()=>[entry]);let reviews=make();
try{
 assert.deepEqual(await reviews.eligible('browsing'),[],'Legacy flags do not grant approval');
 const review=await reviews.prepare(entry.id);assert.deepEqual(review.permissions.required,['storage']);assert.deepEqual(review.permissions.optional,['tabs']);assert.equal('dir' in review,false);assert.equal('key' in review,false);assert.equal('hash' in review,false);assert.deepEqual(await reviews.eligible('browsing'),[],'Preparation alone does not approve');
 await assert.rejects(reviews.approve('forged',false));await reviews.approve(review.token,false);await assert.rejects(reviews.approve(review.token,false),'Tokens are one-use');
 assert.equal((await reviews.eligible('browsing')).length,1);assert.deepEqual(await reviews.eligible('agents'),[],'Old agent flag cannot expand new approval');
 const saved=kvGet(db,'browser.ownedExtensionApprovals')!;assert(!('manifest' in JSON.parse(saved).receipts[0].snapshot));reviews=make();assert.equal((await reviews.eligible('browsing'))[0].runtimeId,review.runtimeId,'Verified compact receipts survive restart');
 entry={...entry,enabled:false};assert.deepEqual(await reviews.eligible('browsing'),[]);entry={...entry,enabled:true};
 const second=await reviews.prepare(entry.id);assert.equal(second.runtimeId,review.runtimeId);await reviews.approve(second.token,true);assert.equal((await reviews.eligible('agents')).length,1);
 const pending=await reviews.prepare(entry.id);const before=kvGet(db,'browser.ownedExtensionApprovals');entry={...entry,version:'2.0'};await assert.rejects(reviews.approve(pending.token,true),/expired or changed/);assert.equal(kvGet(db,'browser.ownedExtensionApprovals'),before);assert.deepEqual(await reviews.eligible('browsing'),[]);entry={...entry,version:'1.0'};
 const cancelled=await reviews.prepare(entry.id);await reviews.cancel(cancelled.token);await assert.rejects(reviews.approve(cancelled.token,false));
 const expiry=await reviews.prepare(entry.id),now=Date.now;try{Date.now=()=>now()+300001;await assert.rejects(reviews.approve(expiry.token,false),/expired or changed/);}finally{Date.now=now;}
 const loaded=(await reviews.eligible('browsing'))[0];fs.writeFileSync(path.join(loaded.dir,'content.js'),'/* Generated tampering */');await assert.rejects(reviews.eligible('browsing'),/review it again/);
 await reviews.revoke(entry.id);assert.deepEqual(await reviews.eligible('browsing'),[]);
 const racing=await reviews.prepare(entry.id),verify=snapshots.verify.bind(snapshots);let release!:()=>void,entered!:()=>void;const waiting=new Promise<void>(r=>{release=r;}),started=new Promise<void>(r=>{entered=r;});
 snapshots.verify=async snapshot=>{await verify(snapshot);entered();await waiting;};
 const approval=reviews.approve(racing.token,false);await started;await reviews.revoke(entry.id);release();await assert.rejects(approval,/expired or changed/);snapshots.verify=verify;assert.deepEqual(await reviews.eligible('browsing'),[],'A late approval cannot undo revocation');
 kvSet(db,'browser.ownedExtensionApprovals','invalid generated metadata');await assert.rejects(reviews.prepare(entry.id),/cannot be read/);assert.equal(kvGet(db,'browser.ownedExtensionApprovals'),'invalid generated metadata','Corruption is not reset');
 console.log('PASS review receipts: no legacy/preparation grant, private one-use tokens, exact permissions, explicit agents, verified restart, source/enable/revocation/expiry fences, tamper refusal and corruption preservation.');
}finally{db.close();fs.rmSync(root,{recursive:true,force:true});}
