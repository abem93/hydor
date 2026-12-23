// Real Node supervisor/IPC, generated server and simulated native responses. Never an OS driver.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import readline from 'node:readline';
import {createRequire} from 'node:module';
import {spawnHost} from './host.mjs';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-computer-protocol-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),serverRoot=path.join(scratch,'server');fs.mkdirSync(home);fs.mkdirSync(data);fs.mkdirSync(serverRoot);
fs.writeFileSync(path.join(serverRoot,'package.json'),JSON.stringify({version:JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version,type:'module'}));
fs.mkdirSync(path.join(serverRoot,'desktop'));
fs.copyFileSync(path.join(root,'desktop/notices.cjs'),path.join(serverRoot,'desktop/notices.cjs'));
fs.copyFileSync(path.join(root,'tauri-client/native/notices.cjs'),path.join(serverRoot,'desktop/tauri-notices.cjs'));
const dependencies=path.join(process.env.HYDOR_TEST_RUNTIME||path.join(root,'tauri-client/runtime'),'server/node_modules');
assert(fs.statSync(dependencies).isDirectory());fs.symlinkSync(dependencies,path.join(serverRoot,'node_modules'),'dir');
const {build}=createRequire(path.join(root,'package.json'))('esbuild');
await build({entryPoints:[path.join(root,'tauri-client/tests/computer-fixture.ts')],outfile:path.join(serverRoot,'dist/server/index.js'),bundle:true,platform:'node',format:'esm',target:'node22',packages:'external'});
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),{mode:'scratch',home,dataDir:data,port,serverRoot,nativeDesktop:true},{stdio:['pipe','pipe','pipe']});
const lines=readline.createInterface({input:host.stdout});let errors='',ready,requests=0,escRequests=0,readinessRequests=0,glowRequests=0,permissionRequests=0,first,stops=0,active=false;host.stderr.on('data',b=>errors+=b);
const send=message=>host.stdin.write(JSON.stringify(message)+'\n');
lines.on('line',line=>{
 const m=JSON.parse(line);if(m.type==='ready')ready=m;
 if(m.type==='notification-request')send({type:'notification-reply',id:m.id,op:m.op,generation:m.generation,ok:true,answer:m.op==='history'?{notifications:[]}:m.op==='window'?{path:null}:{updated:true}});
 if(m.type==='computer-event'&&m.event==='computer')active=m.active===true;
 if(m.type==='mac-permission-request'){
  permissionRequests++;assert.equal(m.generation,1);assert(['permissions','request'].includes(m.what));
  send({type:'mac-permission-reply',id:m.id,generation:2,ok:true,answer:{accessibility:true,screen:'granted'}});
  setTimeout(()=>send({type:'mac-permission-reply',id:m.id,generation:1,ok:true,answer:{accessibility:false,screen:'unknown'}}),50);
 }

 if(m.type==='computer-request'){
  requests++;assert.equal(m.generation,1);assert(['esc','glow','computer-controls'].includes(m.what));
  if(m.what!=='esc'){
   if(m.what==='computer-controls')readinessRequests++;else{glowRequests++;assert.equal(m.show,false);}
   send({type:'computer-control-reply',id:m.id,generation:1,what:'wrong-operation',ok:!active});
   setTimeout(()=>send({type:'computer-control-reply',id:m.id,generation:1,what:m.what,ok:active}),30);return;
  }
  escRequests++;assert.equal(m.on,false);
  if(escRequests===1){first={...m,at:Date.now()};send({type:'computer-control-reply',id:m.id,generation:2,what:m.what,ok:true});}
  else if(escRequests===2){
   assert(Date.now()-first.at>=1200,'Wrong-generation reply must not bypass the native timeout');
   send({type:'computer-control-reply',id:first.id,generation:1,what:'esc',ok:true});
   send({type:'computer-control-reply',id:m.id,generation:2,what:m.what,ok:false});
   send({type:'computer-control-reply',id:m.id,generation:1,what:'glow',ok:false});
   setTimeout(()=>send({type:'computer-control-reply',id:m.id,generation:1,what:m.what,ok:true}),50);
  }else send({type:'computer-control-reply',id:m.id,generation:1,what:m.what,ok:active});
 }
});
const exited=new Promise(r=>host.once('exit',r));
try{
 const deadline=Date.now()+15000;while(!ready&&Date.now()<deadline){assert(host.exitCode===null,errors);await new Promise(r=>setTimeout(r,20));}assert(ready,'Fixture readiness');
 await fetch(ready.url);
 let report;
 while(Date.now()<deadline){
  report=await fetch(ready.url+'fixture',{headers:{cookie:'wa_session='+ready.token}}).then(r=>r.json());
  if(report.phase==='waiting-stop'&&(stops===0||(stops===1&&report.releaseFailedClosed))){stops++;send({type:'computer-stop',id:'fixture-stop',generation:ready.generation});}
  if(report.phase==='done')break;
  await new Promise(r=>setTimeout(r,20));
 }
 assert.equal(report?.ok,true,JSON.stringify(report));assert.equal(escRequests,5);assert.equal(readinessRequests,2);assert.equal(glowRequests,2);assert.equal(requests,9);assert.equal(stops,2);assert.equal(permissionRequests,3);assert(report.releaseFailedClosed&&report.heldInputReleased);
 fs.writeFileSync(path.join(scratch,'proof.json'),JSON.stringify({ok:true,report,requests,readinessRequests,glowRequests,permissionRequests,operationMismatchRefused:true,stalePermissionReplyRefused:true,staleReplyRefused:true,expiredCorrelationRefused:true,timeoutRefused:true},null,2));
 console.log('PASS private computer broker: wrong-generation replies ignored, timeout refuses, expired IDs cannot resolve a new action, current reply accepted, stopped requests refused, typed permission replies generation-bound.');console.log('Proof:',path.join(scratch,'proof.json'));
}finally{
 if(host.exitCode===null&&host.signalCode===null){host.stdin.end();await exited;}lines.close();
}
