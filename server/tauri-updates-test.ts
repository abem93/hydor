// Own database and fake network only; stock feeds, Git and installers must never run.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
process.env.HYDOR_DESKTOP_FLAVOR='tauri';
const headless=process.argv.includes('--headless-fixture');
if(headless){delete process.env.HYDOR_DESKTOP;delete process.env.HYDOR_DESKTOP_APP;}
else{process.env.HYDOR_DESKTOP='mac';process.env.HYDOR_DESKTOP_APP='/fixture/Hydor Tauri.app';process.env.HYDOR_DESKTOP_FORMAT='app';process.env.HYDOR_DESKTOP_UPDATABLE='1';}
let requests=0;globalThis.fetch=async()=>{requests++;throw Error('Stock network forbidden in fork fixture');};
const updates=await import('./updates.ts');
const status=await updates.checkUpdates();
assert.equal(status?.channel,'fork-review','Tauri must report its own review channel');
assert.equal(requests,0,'No stock release-feed request');
const {openDb,kvSet,kvGet}=await import('./db.ts');
const folder=fs.mkdtempSync(path.join(process.env.DATA_DIR!,'fork-updates-'));
const db=openDb(path.join(folder,'test.db'));
const timeout=globalThis.setTimeout,interval=globalThis.setInterval;let timers=0;
try{
 kvSet(db,'update.auto','1');kvSet(db,'update.check',JSON.stringify({behind:1,latest:'999.0.0',checkedAt:1}));
 globalThis.setTimeout=((..._args:unknown[])=>{timers++;return {unref(){}};}) as unknown as typeof setTimeout;
 globalThis.setInterval=globalThis.setTimeout as unknown as typeof setInterval;
 updates.watchUpdates(db,()=>{});assert.equal(timers,0,'No stock check or install timers');
 assert.equal(updates.updateState()?.auto,false);assert.equal(updates.updateState()?.canRestart,false);assert.equal(updates.updateState()?.latest,undefined);
 assert.equal(updates.setAutoUpdate(true)?.auto,false);assert.equal(kvGet(db,'update.auto'),'1','Do not rewrite Electron rollback preference');
 for(const operation of [()=>updates.startUpdate(false),()=>updates.startUpdate(true),()=>updates.installUpdateNow()])assert.throws(operation,/reviewed fork build/);
 assert.equal(requests,0);
 console.log('PASS Tauri '+(headless?'headless':'GUI')+' updater: fork status, no stock feed/timers/install, stale state ignored and rollback setting preserved.');
}finally{globalThis.setTimeout=timeout;globalThis.setInterval=interval;db.close();fs.rmSync(folder,{recursive:true,force:true});}
if(!headless){const child=spawnSync(process.execPath,[fileURLToPath(import.meta.url),'--headless-fixture'],{env:process.env,encoding:'utf8',timeout:30000});assert.equal(child.status,0,child.stdout+child.stderr);console.log(child.stdout.trim());}
