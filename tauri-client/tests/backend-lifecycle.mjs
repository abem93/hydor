import {spawnHost} from './host.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import readline from 'node:readline';
import {randomUUID} from 'node:crypto';
import { spawn } from 'node:child_process';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const runtimeRoot=path.join(root,'tauri-client/runtime');
assert(fs.existsSync(path.join(runtimeRoot,'runtime.json')),'Stage the standalone runtime first');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-host-lifecycle-'));
const home=path.join(scratch,'home'),data=path.join(scratch,process.argv.includes('--long-data')?'data-'.repeat(25):'data');fs.mkdirSync(home);fs.mkdirSync(data);
const probe=net.createServer();await new Promise(r=>probe.listen(0,'127.0.0.1',r));const port=probe.address().port;await new Promise(r=>probe.close(r));
const config=path.join(scratch,'config.json');fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,nativeDesktop:true,serverRoot:path.join(runtimeRoot,'server')}));
const script=fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8');
const start=()=>spawnHost(script,JSON.parse(fs.readFileSync(config,'utf8')),{stdio:['pipe','pipe','pipe']});
// A busy unrelated listener must be rejected before the data directory is opened.
const occupied=net.createServer();await new Promise(r=>occupied.listen(port,'127.0.0.1',r));
const refused=start();refused.stdout.resume();refused.stderr.resume();
assert.notEqual(await new Promise(r=>refused.once('exit',r)),0);
assert.deepEqual(fs.readdirSync(data),[],'Busy-port refusal must not open the database or write a lock');
await new Promise(r=>occupied.close(r));
const host=start(),lines=readline.createInterface({input:host.stdout}),queue=[],waiting=[];
const stops=new Map(), generations=[],passwords=new Map();
let errors='';host.stderr.on('data',b=>errors+=b);
lines.on('line',line=>{const value=JSON.parse(line);if(value.type==='computer-generation')generations.push(value.generation);if(value.type==='computer-event')assert.equal(value.generation,generations.at(-1),'Native events must name their live backend generation');if(value.type==='computer-stop-reply'){stops.get(value.id)?.(value);stops.delete(value.id);}
if(value.type==='password-client-reply'){passwords.get(value.id)?.(value);passwords.delete(value.id);}
if(value.type==='ready'){const resolve=waiting.shift();if(resolve)resolve(value);else queue.push(value);}});
function ready(){
 if(queue.length)return Promise.resolve(queue.shift());
 return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Backend readiness timeout: '+errors.slice(0,300))),35000);waiting.push(value=>{clearTimeout(timer);resolve(value);});});
}
function stopComputer(id,extra={},expectedGeneration=generations.at(-1)) {
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{stops.delete(id);reject(Error('Private stop confirmation timed out'));},7000);
  stops.set(id,value=>{clearTimeout(timer);resolve(value)});
  host.stdin.write(JSON.stringify({...extra,type:'computer-stop',id,generation:expectedGeneration})+'\n');
 });
}
function password(op,payload,generation=generations.at(-1)){
 return new Promise((resolve,reject)=>{
  const id=randomUUID(),timer=setTimeout(()=>{passwords.delete(id);reject(Error('Generated private password action timed out'));},7000);
  passwords.set(id,value=>{clearTimeout(timer);resolve(value);});
  host.stdin.write(JSON.stringify({type:'password-client-request',id,generation,expiresAt:Date.now()+5000,op,payload})+'\n');
 });
}
const base=`http://127.0.0.1:${port}`;
let cookie;
const call=async(p,body)=>{const r=await fetch(base+p,{method:body===undefined?'GET':'POST',headers:{cookie,origin:base,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(r.ok,p+': '+r.status);return r.json();};
try {
 const first=await ready();assert.equal(first.generation,1);assert.deepEqual(generations,[1]);cookie='wa_session='+first.token;
 const saved=await password('save',{url:'https://generated-host.example',username:'generated-user',password:'generated-native-host-password'});
 assert.equal(saved.ok,true,'Private host creates a generated encrypted login');const loginId=saved.answer.login.id;
 const fetched=await password('get',{id:loginId,use:false});assert.equal(fetched.ok,true);assert.equal(fetched.answer.password,'generated-native-host-password');
 assert(!JSON.stringify(await call('/api/browser/browsing/passwords')).includes('generated-native-host-password'),'HTTP contains metadata only');
 assert.equal(fs.statSync(path.join(data,'vault.key')).mode&0o777,0o600,'Generated unprotected fixture key stays private');
 const terminal=await call('/api/terminals',{cwd:home});
 const duplicate=start();duplicate.stderr.resume();const duplicateExit=await new Promise(r=>duplicate.once('exit',r));assert.notEqual(duplicateExit,0,'A second host must not open the same data');
 assert.equal((await call('/api/health')).ok,true);
 const stopped=await stopComputer('first-stop',{what:'vault-recovery-key'});
 assert.deepEqual(stopped,{type:'computer-stop-reply',id:'first-stop',ok:true,stopped:0},'Stop is fixed-purpose, never a generic app-ask or credential export');
 assert((await call('/api/terminals')).terminals.some(t=>t.id===terminal.id),'A refused second host must not clean up the current host terminal');
 // The PID came from this supervisor's private pipe, for its newly forked scratch backend only.
 assert(Number.isInteger(first.pid)&&first.pid>1&&first.pid!==process.pid);
 await call('/api/auth/logout',{});
 const refusedAuth=await fetch(base+'/api/sessions',{headers:{cookie}});assert.equal(refusedAuth.status,401);
 host.stdin.write(JSON.stringify({type:'sign-in'})+'\n');
 const renewed=await ready();assert(renewed.renewed);assert.notEqual(renewed.token,first.token);
 cookie='wa_session='+renewed.token;await call('/api/sessions');
 process.kill(first.pid,'SIGKILL');
 const second=await ready();assert.equal(second.generation,2);assert.deepEqual(generations,[1,2],'Restart announces a new native control generation before readiness');assert.notEqual(second.pid,first.pid);
 assert.equal(second.token,renewed.token,'Existing desktop authentication survives restart');
 const stalePassword=await password('get',{id:loginId,use:false},1);assert.equal(stalePassword.ok,false,'Previous generation cannot read the restarted vault');assert(!JSON.stringify(stalePassword).includes('generated-native-host-password'));
 const retainedPassword=await password('get',{id:loginId,use:false});assert.equal(retainedPassword.ok,true);assert.equal(retainedPassword.answer.password,'generated-native-host-password','Generated encrypted login survives a real backend crash');
 console.log('PASS private host password channel: create/read, metadata-only HTTP, private generated key, crash persistence and stale-generation refusal.');

 assert.deepEqual(await stopComputer('stale-generation',{},1),{type:'computer-stop-reply',id:'stale-generation',ok:false,stopped:0},'An old native stop request cannot target the restarted backend');
 assert.deepEqual(await stopComputer('after-restart'),{type:'computer-stop-reply',id:'after-restart',ok:true,stopped:0},'Stop reaches the current backend generation');
 assert((await call('/api/terminals')).terminals.some(t=>t.id===terminal.id&&t.cwd===home),'tmux terminal survives backend crash');
 console.log('PASS managed backend: exclusive data ownership, crash restart, retained sign-in and terminal.');
} finally {
 const exited=new Promise(r=>host.once('exit',r));
 if(host.exitCode===null&&host.signalCode===null){host.stdin.end();await exited;}
 lines.close();
 assert(!fs.existsSync(path.join(data,'tauri-host.lock')),'Graceful shutdown releases only its own lock');
 const {terminalSocket}=await import(path.join(runtimeRoot,'server/dist/server/terminal-socket.js'));
 const tmux=net.createConnection(terminalSocket(data,false));await new Promise((resolve,reject)=>{tmux.once('error',resolve);tmux.once('connect',()=>{tmux.destroy();reject(Error('Scratch tmux survived explicit shutdown'));});});
 console.log('PASS managed backend: explicit shutdown cleans up the owned scratch processes and lock.');
}
