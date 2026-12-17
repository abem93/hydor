import {spawnHost} from './host.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import WebSocket from '../../node_modules/ws/wrapper.mjs';
const require = createRequire(import.meta.url);
const Database = require('better-sqlite3');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const scratch = fs.realpathSync(fs.mkdtempSync(path.join(process.platform === 'darwin' ? '/tmp' : os.tmpdir(),'hydor-workspace-runtime-')));
const home = path.join(scratch,'home'), data=path.join(scratch,'data');
fs.mkdirSync(home);fs.mkdirSync(data);
const repos=['repo-a','repo-b'].map(n=>path.join(home,n));for(const r of repos)fs.mkdirSync(r);
const gitEnv={PATH:process.env.PATH,HOME:home,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null'};
const git=(args)=>{const result=spawnSync('git',args,{env:gitEnv,encoding:'utf8'});assert.equal(result.status,0,result.stderr);};
const baseRepo=path.join(home,'git-base');
git(['init','--template=','--initial-branch=main',baseRepo]);
git(['-C',baseRepo,'-c','user.name=QA Fixture','-c','user.email=qa@example.invalid','-c','core.hooksPath=/dev/null','commit','--allow-empty','-m','Scratch fixture']);
git(['-C',baseRepo,'worktree','add','-b','qa-worktree',repos[0]]);

const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));
const config=path.join(scratch,'config.json');fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,serverRoot:root}));
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),JSON.parse(fs.readFileSync(config,'utf8')),{stdio:['pipe','pipe','pipe']});
let error='';host.stderr.on('data',b=>error+=b);
const ready=await new Promise((resolve,reject)=>{
 let text='';const timer=setTimeout(()=>reject(Error('Host startup timeout')),35000);
 host.stdout.on('data',b=>{text+=b;const at=text.indexOf('\n');if(at>=0){clearTimeout(timer);resolve(JSON.parse(text.slice(0,at)));}});
 host.on('exit',code=>{clearTimeout(timer);reject(Error(`Host exited ${code}: ${error.slice(0,500)}`));});
});
const base=`http://127.0.0.1:${port}`,cookie=`wa_session=${ready.token}`;
const call=async(p,body,method=body===undefined?'GET':'POST')=>{
 const r=await fetch(base+p,{method,headers:{cookie,origin:base,'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!r.ok)throw Error(`${p}: ${r.status} ${(await r.text()).slice(0,200)}`);
 return r.json();
};
const pages=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html');res.end(`<title>Scratch ${req.url}</title><p>QA ${req.url}</p>`);});
await new Promise(r=>pages.listen(0,'127.0.0.1',r));
const pageBase=`http://127.0.0.1:${pages.address().port}`;
try {
 const db=new Database(path.join(data,'hydor.db'));
 const now=Date.now();
 for(let i=0;i<2;i++)db.prepare('insert into app_sessions (key,agent,title,cwd,created_at,updated_at) values (?,?,?,?,?,?)').run(`claude:qa-${i}`,'claude',`Scratch QA ${i}`,repos[i],now,now);
 db.close();
 const sessions=await Promise.all([0,1].map(i=>call(`/api/sessions/${encodeURIComponent(`claude:qa-${i}`)}`)));
 assert.deepEqual(sessions.map(s=>s.summary.cwd),repos);
 const terms=await Promise.all(repos.map(cwd=>call('/api/terminals',{cwd})));
 assert.notEqual(terms[0].id,terms[1].id);assert.deepEqual(terms.map(t=>t.cwd),repos);
 async function attach(t,command,expected){
  const ws=new WebSocket(`ws://127.0.0.1:${port}/ws/term/${t.id}?cols=90&rows=24`,{headers:{cookie,origin:base}});
  return new Promise((resolve,reject)=>{
   let text='';let settled=false;const timeout=setTimeout(()=>{settled=true;ws.close();reject(Error('Terminal output timeout: '+JSON.stringify(text.slice(-700))));},8000);
   ws.on('error',reject);ws.on('close',()=>{if(!settled){settled=true;clearTimeout(timeout);reject(Error('Terminal detached: '+JSON.stringify(text.slice(-700))));}});ws.on('message',b=>{text+=b;if(text.includes(expected)){settled=true;clearTimeout(timeout);ws.close();resolve(text);}});
   ws.on('open',()=>setTimeout(()=>{ws.send(JSON.stringify({t:'resize',cols:100,rows:30}));ws.send(JSON.stringify({t:'in',d:command+'\n'}));},200));
  });
 }
 for(let i=0;i<2;i++){
  const marker=`QA_${i}_READY`;
  await attach(terms[i],`printf '${marker}:%s\\n' "$PWD"`,`${marker}:${repos[i]}`);
 }
 await attach(terms[0], "printf 'WORKTREE_BRANCH:'; git branch --show-current", 'WORKTREE_BRANCH:qa-worktree');
 const output=await attach(terms[0],"printf 'RECONNECTED:%s\\n' \"$PWD\"",`RECONNECTED:${repos[0]}`);
 assert(!output.includes(`QA_1_READY:${repos[1]}`));
 console.log('PASS: two scratch sessions keep distinct terminals and working directories; real shell input, resize, detach and reconnect passed.');
 await call('/api/browser/settings',{enabled:true,chrome:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true},'PUT');
 const keys=[0,1].map(i=>encodeURIComponent(`claude:qa-${i}`));
 for(let i=0;i<2;i++)await call(`/api/browser/sessions/${keys[i]}/open`,{url:pageBase+`/qa-${i}`});
 const views=await Promise.all(keys.map(k=>call(`/api/browser/sessions/${k}`)));
 assert(views[0].view.tabs.some(t=>t.url===pageBase+'/qa-0'));
 assert(views[1].view.tabs.some(t=>t.url===pageBase+'/qa-1'));
 assert(!views[0].view.tabs.some(t=>t.url===pageBase+'/qa-1'));
 assert(!views[1].view.tabs.some(t=>t.url===pageBase+'/qa-0'));
 for(const k of keys)await call(`/api/browser/sessions/${k}/close`,{});
 console.log('PASS: two session browsers retain separate tabs and local QA destinations.');

} catch (error) {
 console.error('Runtime fixture failure:', error.message); throw error;
} finally {
 for(const i of [0,1]) { try { await call(`/api/browser/sessions/${encodeURIComponent(`claude:qa-${i}`)}/close`,{}); } catch {} }
 pages.closeAllConnections();
 await new Promise(r=>pages.close(r));
 host.stdin.end();await new Promise(r=>host.once('exit',r));
 spawnSync(path.resolve(path.dirname(process.execPath),'../../bin/tmux'),['-S',path.join(data,'tmux.sock'),'kill-server'],{stdio:'ignore'});
 fs.rmSync(scratch,{recursive:true,force:true,maxRetries:10,retryDelay:100});
}
