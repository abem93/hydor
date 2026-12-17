// Real generated children, read-only discovery; cleanup signals only ChildProcess handles created here.
import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startScratch } from './scratch.ts';
import { scratchCwds, scratchIdentity, scratchProcesses, selectScratchProcesses } from './scratch-processes.ts';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'scratch-ownership-'));
const dataDir=path.join(root,'data');fs.mkdirSync(dataDir);
const children: ChildProcess[]=[];
const childAt=async(cwd:string,args:string[]=[])=>{const child=spawn(process.execPath,['-e','setInterval(()=>{},1000)',...args],{cwd,stdio:'ignore'});children.push(child);await new Promise<void>((resolve,reject)=>{child.once('spawn',resolve);child.once('error',reject);});return child;};
try {
 const observer=await childAt(os.tmpdir(),[path.join(dataDir,'read-only-report.txt')]);
 const owned=await childAt(dataDir);
 if(process.platform==='linux'||process.platform==='darwin'){
  const found=scratchProcesses(root);
  assert.equal(found.has(observer.pid!),false,'A command merely naming a scratch file is not owned');
  assert.equal(found.has(owned.pid!),true,'An actual scratch working directory remains discoverable');
  assert(found.get(owned.pid!)?.length,'Cleanup requires a nonempty process birth stamp');
  assert.equal(scratchIdentity(owned.pid!)?.start,found.get(owned.pid!));
 }
 const row=(pid:number,ppid:number,cwd:string,start='birth',zombie=false)=>({pid,ppid,cwd,start,zombie});
 const selected=selectScratchProcesses([row(101,1,dataDir),row(102,101,os.tmpdir()),row(103,1,root+'-other'),row(104,1,dataDir,''),row(105,1,dataDir,'birth',true)],root,new Set());
 assert.deepEqual([...selected.keys()],[101,102],'Owned descendants survive a directory change; siblings, unknown identities and zombies are refused');
 assert.equal(selectScratchProcesses([row(101,1,dataDir)],root,new Set([101])).size,0,'Excluded parent never seeds cleanup');
 assert.deepEqual([...scratchCwds('p101\0ncwd with spaces\0\np102\0nline\nbreak\0')],[[101,'cwd with spaces'],[102,'line\nbreak']]);
 if(process.platform==='linux'||process.platform==='darwin'){
  const server=path.join(root,'standin-server');fs.mkdirSync(server);
  fs.writeFileSync(path.join(server,'cli.js'),"console.log('generated-fixture-token');");
  fs.writeFileSync(path.join(server,'index.js'),`const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process');const child=spawn(process.execPath,['-e','setTimeout(()=>{},30000)'],{cwd:process.env.DEFAULT_CWD,stdio:'ignore'});fs.writeFileSync(path.join(process.env.DATA_DIR,'generated-worker.pid'),String(child.pid));http.createServer((req,res)=>{res.setHeader('content-type','application/json');res.end('{}');}).listen(Number(process.env.PORT),'127.0.0.1');`);
  const app=await startScratch({root:path.join(root,'managed'),server,endMs:1000,readyMs:5000});
  const worker=Number(fs.readFileSync(path.join(app.dataDir,'generated-worker.pid'),'utf8'));
  try{
   assert.equal(await app.stop(),0,'Scratch server and its orphaned worker finish');
   assert.equal(observer.exitCode,null,'Unrelated observer remains alive after actual stop');
   assert.equal(observer.signalCode,null);
   assert.equal(scratchIdentity(worker),null,'Orphaned scratch worker has exited');
  }finally{await app.remove();}
 }
 console.log('PASS: observer excluded and survives stop; orphaned scratch worker reaped, identities required, descendants bounded, NUL paths preserved.');
} finally {
 await Promise.all(children.map(child=>new Promise<void>(resolve=>{if(child.exitCode!==null||child.signalCode!==null)return resolve();child.once('exit',()=>resolve());child.kill('SIGTERM');})));
 fs.rmSync(root,{recursive:true,force:true});
}
