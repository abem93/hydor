import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import readline from 'node:readline';
import {spawn,spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
if(process.platform!=='darwin')throw Error('This test verifies the native macOS lifetime lease');
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const runtime=path.join(root,'tauri-client/runtime'),source=fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8');
const base=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-lock-recovery-'));
async function port(){const server=net.createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const value=server.address().port;await new Promise(r=>server.close(r));return value;}
async function fixture(name){const dir=path.join(base,name),home=path.join(dir,'home'),dataDir=path.join(dir,'data');fs.mkdirSync(home,{recursive:true});fs.mkdirSync(dataDir);return{mode:'scratch',home,dataDir,port:await port(),serverRoot:path.join(runtime,'server')};}
function start(config){
 const child=spawnHost(source,config,{stdio:['pipe','pipe','pipe']}),lines=readline.createInterface({input:child.stdout});let errors='';child.stderr.on('data',b=>errors+=b);
 let waitResolve;const waiting=new Promise(resolve=>waitResolve=resolve);
 const exited=new Promise(r=>child.once('exit',r));
 const ready=new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Fixture readiness timeout: '+errors.slice(0,250))),35000);lines.on('line',line=>{const m=JSON.parse(line);if(m.type==='starting'&&m.phase==='previous-backend-stopping')waitResolve(m);if(m.type==='ready'){clearTimeout(timer);resolve(m);}});child.once('exit',code=>{clearTimeout(timer);reject(Error('Fixture refused: '+code));});});ready.catch(()=>{});
 return{child,exited,ready,lines,waiting};
}
async function stop(host){if(host.child.exitCode===null&&host.child.signalCode===null){host.child.stdin.end();await host.exited;}host.lines.close();}
async function refused(name,contents,setup){
 const c=await fixture(name),file=path.join(c.dataDir,'tauri-host.lock');if(setup)setup(file,c);else fs.writeFileSync(file,contents,{mode:0o600});
 const before=fs.lstatSync(file),host=start(c);
 try{assert.notEqual(await host.exited,0,name);assert(!fs.existsSync(path.join(c.dataDir,'hydor.db')),name+': no database opened');const after=fs.lstatSync(file);assert.equal(after.ino,before.ino,name+': record left in place');if(!setup)assert.equal(fs.readFileSync(file,'utf8'),contents,name+': record unchanged');}
 finally{await stop(host);}
}
const ownBirth=spawnSync('/bin/ps',['-p',String(process.pid),'-o','lstart='],{encoding:'utf8',env:{PATH:'/usr/bin:/bin',LC_ALL:'C',TZ:'UTC'}}).stdout.trim();assert(ownBirth);
const dead=spawn('/usr/bin/true',[],{stdio:'ignore'});await new Promise(r=>dead.once('exit',r));assert.throws(()=>process.kill(dead.pid,0));
await refused('live-legacy',JSON.stringify({pid:process.pid}));
await refused('live-current',JSON.stringify({v:2,pid:process.pid,started:ownBirth}));
for(const [name,value] of [['malformed','not a lock'],['empty',''],['invalid-pid',JSON.stringify({pid:0})],['invalid-stamp',JSON.stringify({v:2,pid:process.pid,started:'unknown'})],['unknown-fields',JSON.stringify({pid:dead.pid,other:'preserve'})],['oversized','x'.repeat(1024)]])await refused(name,value);
await refused('symlink',null,(file,c)=>{const target=path.join(c.home,'preserve.json');fs.writeFileSync(target,JSON.stringify({pid:dead.pid}),{mode:0o600});fs.symlinkSync(target,file);});
await refused('fifo',null,file=>{const made=spawnSync('/usr/bin/mkfifo',[file]);assert.equal(made.status,0);});
console.log('PASS ownership refusal: live, malformed, unknown, oversized, symlink and FIFO records stay untouched; no database opened.');
for(const [name,record] of [['dead-legacy',{pid:dead.pid}],['reused-pid',{v:2,pid:process.pid,started:'Mon Jan  1 00:00:00 2001'}]]){
 const c=await fixture(name);fs.writeFileSync(path.join(c.dataDir,'tauri-host.lock'),JSON.stringify(record),{mode:0o600});const host=start(c);
 try{const m=await host.ready;const owner=JSON.parse(fs.readFileSync(path.join(c.dataDir,'tauri-host.lock'),'utf8'));assert.equal(owner.v,2);assert.equal(owner.pid,m.supervisorPid);assert.notEqual(owner.pid,record.pid);const health=await fetch(`http://127.0.0.1:${c.port}/api/health`);assert(health.ok);}
 finally{await stop(host);}
}
console.log('PASS ownership recovery: dead legacy owner and verified recycled PID are recovered under the kernel lease.');
const residual=await fixture('residual-listener'),oldFile=path.join(residual.dataDir,'tauri-host.lock'),oldBytes=JSON.stringify({pid:dead.pid});fs.writeFileSync(oldFile,oldBytes,{mode:0o600});
const oldListener=net.createServer();await new Promise(r=>oldListener.listen(residual.port,'127.0.0.1',r));const waitingHost=start(residual);
try{
 let waitTimer;try{await Promise.race([waitingHost.waiting,new Promise((_,reject)=>{waitTimer=setTimeout(()=>reject(Error('No verified shutdown wait')),5000);})]);}finally{clearTimeout(waitTimer);}
 assert(!fs.existsSync(path.join(residual.dataDir,'hydor.db')));assert.equal(fs.readFileSync(oldFile,'utf8'),oldBytes);
 await new Promise(r=>oldListener.close(r));await waitingHost.ready;
 console.log('PASS shutdown window: residual listener is waited out without opening data or changing its ownership record.');
}finally{if(oldListener.listening)await new Promise(r=>oldListener.close(r));await stop(waitingHost);}

const c=await fixture('cross-port'),first=start(c);
try{
 const active=await first.ready;const bytes=fs.readFileSync(path.join(c.dataDir,'tauri-host.lock'),'utf8');const second=start({...c,port:await port()});
 try{assert.notEqual(await second.exited,0,'A different port must not bypass data ownership');assert.equal(fs.readFileSync(path.join(c.dataDir,'tauri-host.lock'),'utf8'),bytes);assert.equal(JSON.parse(bytes).pid,active.supervisorPid);}
 finally{await stop(second);}
 const alias=path.join(c.home,'data-alias');fs.symlinkSync(c.dataDir,alias);const aliasHost=start({...c,dataDir:alias,port:await port()});try{assert.notEqual(await aliasHost.exited,0,'A data alias cannot bypass the kernel lease');}finally{await stop(aliasHost);}
 const replacement=JSON.stringify({pid:process.pid});fs.unlinkSync(path.join(c.dataDir,'tauri-host.lock'));fs.writeFileSync(path.join(c.dataDir,'tauri-host.lock'),replacement,{mode:0o600});await stop(first);assert.equal(fs.readFileSync(path.join(c.dataDir,'tauri-host.lock'),'utf8'),replacement,'Shutdown cannot delete a replaced ownership record');
}finally{await stop(first);}
console.log('PASS kernel ownership: different-port contender refused; shutdown leaves replacement metadata intact.');
console.log('Fixture evidence:',base);
