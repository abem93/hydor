import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pruneFileChoices } from './file-choice-cleanup.ts';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'browser-file-cleanup-test-')),base=path.join(root,'private');fs.mkdirSync(base,{mode:0o700});
const now=Date.now(),old=new Date(now-25*3600_000),dead=17;
function folder(name:string,pid:number,age=true){const dir=path.join(base,name);fs.mkdirSync(dir,{mode:0o700});fs.writeFileSync(path.join(dir,'owner.json'),JSON.stringify({pid}),{mode:0o600});fs.writeFileSync(path.join(dir,'selected.txt'),'generated chosen copy',{mode:0o600});if(age)fs.utimesSync(dir,old,old);return dir;}
try{
 const eligible=folder('run-17-abcdef',dead),live=folder('run-18-abcdef',18),young=folder('run-17-young1',dead,false),unknown=folder('ordinary-data',dead),mismatch=folder('run-19-abcdef',dead);
 const outside=path.join(root,'outside');fs.mkdirSync(outside,{mode:0o700});fs.writeFileSync(path.join(outside,'keep'),'original');
 if(process.platform!=='win32')fs.symlinkSync(outside,path.join(base,'run-17-linked'));
 const linked=folder('run-17-owner1',dead);fs.unlinkSync(path.join(linked,'owner.json'));if(process.platform!=='win32')fs.symlinkSync(path.join(outside,'keep'),path.join(linked,'owner.json'));else fs.writeFileSync(path.join(linked,'owner.json'),'not a receipt',{mode:0o600});fs.utimesSync(linked,old,old);
 const queried:number[]=[];assert.equal(pruneFileChoices(base,now,pid=>{queried.push(pid);return pid===dead;}),1);assert(!fs.existsSync(eligible));
 for(const keep of [live,young,unknown,mismatch,linked])assert(fs.existsSync(keep));assert.equal(fs.readFileSync(path.join(outside,'keep'),'utf8'),'original');assert.deepEqual(queried.sort((a,b)=>a-b),[17,18]);
 for(let i=0;i<6;i++)folder('run-17-'+String(i).padStart(6,'0'),dead);
 assert.equal(pruneFileChoices(base,now,pid=>pid===dead),4);assert.equal(pruneFileChoices(base,now,pid=>pid===dead),2);
 console.log('PASS browser file cleanup: expired dead-process copies only, live/recent/unrecognized/mismatched receipts retained, foreign symlinks untouched and cleanup bounded.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
