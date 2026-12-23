// Controlled services only: the Unix endpoint relays a fixed response from a loopback TCP fixture.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import {sandboxAvailable,netCutAvailable,sandboxShell,type Shell} from './sandbox.ts';

const available=sandboxAvailable();
if(!available||!netCutAvailable()){
 assert.notEqual(process.env.HYDOR_REQUIRE_NETCUT_TEST,'1','A real network-cut sandbox is required for this acceptance run');
 console.log('SKIP kernel socket test: no working network-cut sandbox here');
}else{
 const work=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'hydor-netcut-sockets-')));
 const token='PUBLIC_LOOPBACK_FIXTURE';
 const tcp=net.createServer(c=>{c.on('error',()=>{});c.end(token);});
 await new Promise<void>(r=>tcp.listen(0,'127.0.0.1',r));
 const port=(tcp.address() as net.AddressInfo).port,socket=path.join(work,'broker.sock');
 const proxy=net.createServer(c=>{c.on('error',()=>{});const upstream=net.connect(port,'127.0.0.1');upstream.on('error',()=>c.destroy());upstream.pipe(c);c.on('close',()=>upstream.destroy());});
 await new Promise<void>(r=>proxy.listen(socket,r));
 const quote=(s:string)=>"'"+s.replaceAll("'","'\\''")+"'";
 const client=(options:object)=>`console.log('CLIENT_READY');const n=require('node:net');const s=n.connect(${JSON.stringify(options)});s.on('data',b=>process.stdout.write(b));s.on('end',()=>process.exit(0));s.on('error',()=>{console.log('REFUSED');process.exit(2)});setTimeout(()=>{console.log('REFUSED_TIMEOUT');process.exit(3)},2500);`;
 const run=async(command:Shell)=>await new Promise<{code:number|null;out:string}>((resolve,reject)=>{
  const p=spawn(command.cmd,command.args,{cwd:work,env:{...process.env,...command.env},stdio:['ignore','pipe','pipe']});let out='';
  const timer=setTimeout(()=>p.kill('SIGKILL'),6000);
  p.stdout.on('data',b=>out+=b);p.stderr.on('data',b=>out+=b);p.once('error',error=>{clearTimeout(timer);reject(error);});p.once('close',code=>{clearTimeout(timer);resolve({code,out});});
 });
 const command=(options:object)=>quote(process.execPath)+' -e '+quote(client(options));
 const prior=process.env.HYDOR_USER_ISOLATED;
 try{
  for(const options of [{host:'127.0.0.1',port},{path:socket}]){
   const outside=await run({cmd:process.execPath,args:['-e',client(options)]});
   assert.equal(outside.code,0,outside.out);assert(outside.out.includes(token),'The fixture must be reachable before testing refusal');
  }
  for(const restricted of available.kind==='bwrap'?[false,true]:[false]){
   if(restricted)process.env.HYDOR_USER_ISOLATED='1';else delete process.env.HYDOR_USER_ISOLATED;
   const box=await sandboxShell(work,'full',true);assert(box);
   for(const options of [{host:'127.0.0.1',port},{path:socket}]){
    const inside=await run(box(command(options)));
    assert.match(inside.out,/CLIENT_READY/,'The client really runs inside the sandbox');
    assert(!inside.out.includes(token),'A network-disabled command must not reach a host service through TCP or a Unix relay');
    assert.match(inside.out,/REFUSED/);assert.notEqual(inside.code,0);
   }
  }
  console.log(`PASS kernel network cut: positive controls, direct TCP, Unix relay, owner${available.kind==='bwrap'?' and restricted':''} command paths.`);
 }finally{
  if(prior===undefined)delete process.env.HYDOR_USER_ISOLATED;else process.env.HYDOR_USER_ISOLATED=prior;
  await new Promise<void>(r=>proxy.close(()=>r()));await new Promise<void>(r=>tcp.close(()=>r()));fs.rmSync(work,{recursive:true,force:true});
 }
}
