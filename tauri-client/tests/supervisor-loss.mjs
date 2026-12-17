import {spawnHost} from './host.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import readline from 'node:readline';
import {spawn, spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const runtime=path.join(root,'tauri-client/runtime');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-supervisor-loss-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data');fs.mkdirSync(home);fs.mkdirSync(data);
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));
const config=JSON.stringify({mode:'scratch',home,dataDir:data,port,serverRoot:path.join(runtime,'server')});
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),config,{stdio:['pipe','pipe','pipe']});
const lines=readline.createInterface({input:host.stdout});let error='';host.stderr.on('data',b=>error+=b);
const ready=await new Promise((resolve,reject)=>{
 const timer=setTimeout(()=>reject(Error('Scratch readiness timeout: '+error.slice(0,250))),35000);
 lines.on('line',line=>{const m=JSON.parse(line);if(m.type==='ready'){clearTimeout(timer);resolve(m);}});
 host.once('exit',code=>{clearTimeout(timer);reject(Error('Scratch supervisor exited '+code));});
});
const origin=`http://127.0.0.1:${port}`;
let recovered, recoveryLines;
try {
 const response=await fetch(origin+'/api/terminals',{method:'POST',headers:{origin,cookie:'wa_session='+ready.token,'content-type':'application/json'},body:JSON.stringify({cwd:home})});assert(response.ok);
 // This PID is the supervisor just spawned by this fixture, never a discovered live process.
 assert(Number.isInteger(ready.supervisorPid)&&ready.supervisorPid>1);
 const exited=new Promise(r=>host.once('exit',r));process.kill(ready.supervisorPid,'SIGKILL');await exited;
 const until=Date.now()+10000;let alive=true;
 while(Date.now()<until){try{process.kill(ready.pid,0);}catch{alive=false;break;}await new Promise(r=>setTimeout(r,100));}
 assert(!alive,'Owned backend must exit after its private supervisor channel disappears');
 await assert.rejects(fetch(origin+'/api/health',{signal:AbortSignal.timeout(2000)}));
 const terminal=net.createConnection(path.join(data,'tmux.sock'));
 await new Promise((resolve,reject)=>{terminal.once('error',reject);terminal.once('connect',()=>{terminal.destroy();resolve();});});
 console.log('PASS supervisor loss: owned backend released its listener, detached terminal survived for recovery.');
 recovered=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),config,{stdio:['pipe','pipe','inherit']});
 recoveryLines=readline.createInterface({input:recovered.stdout});
 const next=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Recovery readiness timeout')),35000);recoveryLines.on('line',line=>{const m=JSON.parse(line);if(m.type==='ready'){clearTimeout(timer);resolve(m);}});recovered.once('exit',code=>{clearTimeout(timer);reject(Error('Recovery exited '+code));});});
 assert.notEqual(next.supervisorPid,ready.supervisorPid);
 const terminals=await fetch(origin+'/api/terminals',{headers:{cookie:'wa_session='+next.token}});assert(terminals.ok);
 assert((await terminals.json()).terminals.some(t=>t.cwd===home),'Recovered supervisor reattaches the original working directory terminal');
 console.log('PASS supervisor recovery: fresh owner starts on the same data and port, preserving the original terminal.');
} finally {
 if(host.exitCode===null&&host.signalCode===null){host.stdin.end();await new Promise(r=>host.once('exit',r));}
 if(recovered&&recovered.exitCode===null&&recovered.signalCode===null){const ended=new Promise(r=>recovered.once('exit',r));recovered.stdin.end();await ended;}
 recoveryLines?.close();lines.close();spawnSync(path.join(runtime,'bin/tmux'),['-S',path.join(data,'tmux.sock'),'kill-server'],{stdio:'ignore'});
}
