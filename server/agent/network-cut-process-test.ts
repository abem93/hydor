// Real Linux filter loading, private IPC and process termination; only generated local files.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {networkCutCommand} from './network-cut.ts';
import {sandboxAvailable,sandboxArgs} from './sandbox.ts';

const box=sandboxAvailable();
if(process.platform!=='linux'||box?.kind!=='bwrap'){
 if(process.platform==='linux')assert.notEqual(process.env.HYDOR_REQUIRE_NETCUT_TEST,'1','A real Linux bubblewrap is required');
 console.log('SKIP Linux filter process test on this platform');
}else{
 const work=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'hydor-net-process-')));
 const base=[...sandboxArgs(work,{walls:true,cut:true}),'--new-session','--'];
 const run=async(argv:string[],options:{input?:string;stopOnReady?:boolean;badFilter?:boolean}={})=>{
  const command=networkCutCommand(box.bin,[...base,...argv]);
  if(options.badFilter)command.args[3]='invalid';
  return await new Promise<{code:number|null;signal:string|null;out:string;rpc:string;stopped:boolean;afterStopMs:number}>((resolve,reject)=>{
   const p=spawn(command.cmd,command.args,{cwd:work,env:process.env,stdio:['pipe','pipe','pipe','pipe'],detached:true});let out='',rpc='',stoppedAt=0;
   const timer=setTimeout(()=>{try{process.kill(-p.pid!,'SIGKILL');}catch{}},6500);
   p.stdin.on('error',()=>{});p.stdin.end(options.input??'');
   p.stdout.on('data',b=>{out+=b;if(options.stopOnReady&&!stoppedAt&&out.includes('CHILD_READY')){stoppedAt=Date.now();p.kill('SIGTERM');}});
   p.stderr.on('data',b=>out+=b);(p.stdio[3] as NodeJS.ReadableStream).on('data',b=>rpc+=b);
   p.once('error',e=>{clearTimeout(timer);reject(e);});p.once('close',(code,signal)=>{clearTimeout(timer);resolve({code,signal,out,rpc,stopped:!!stoppedAt,afterStopMs:stoppedAt?Date.now()-stoppedAt:0});});
  });
 };
 try{
  const io=await run(['/bin/sh','-c',"cat; printf RPC_FIXTURE >&3; exit 23"],{input:'STDIN_FIXTURE'});
  assert.equal(io.code,23,io.out);assert.equal(io.out,'STDIN_FIXTURE');assert.equal(io.rpc,'RPC_FIXTURE','fd 3 remains a private code-step channel');
  const child=await run([process.execPath,'-e',"process.stdout.write(require('node:child_process').execFileSync(process.execPath,['-e',\"process.stdout.write('CHILD_PIPE_FIXTURE')\"]))"]);
  assert.equal(child.code,0,child.out);assert.equal(child.out,'CHILD_PIPE_FIXTURE','Node can still create private child pipes');
  const pairs=await run(['/usr/bin/python3','-c',"import socket\nfor kind in [socket.SOCK_STREAM,socket.SOCK_SEQPACKET]:\n a,b=socket.socketpair(socket.AF_UNIX,kind);a.sendmsg([b'PRIVATE_PAIR']);assert b.recv(64)==b'PRIVATE_PAIR';a.close();b.close()\nprint('PRIVATE_PAIRS_OK')"]);
  assert.equal(pairs.code,0,pairs.out);assert.match(pairs.out,/PRIVATE_PAIRS_OK/);
  const datagram=await run(['/usr/bin/python3','-c',"import socket,errno\ntry:\n a,b=socket.socketpair(socket.AF_UNIX,socket.SOCK_DGRAM)\nexcept OSError as e:\n assert e.errno==errno.EPERM;print('DATAGRAM_REFUSED')\nelse:\n raise RuntimeError('An addressable datagram pair must not be created')"]);
  assert.equal(datagram.code,0,datagram.out);assert.match(datagram.out,/DATAGRAM_REFUSED/);
  const marker=path.join(work,'not-created'),literal="literal'$(touch "+marker+")`touch "+marker+"`";
  const text=await run(['/usr/bin/printf','%s',literal]);assert.equal(text.code,0,text.out);assert.equal(text.out,literal);assert(!fs.existsSync(marker),'Arguments are never evaluated by the outer loader');
  const invalid=await run(['/bin/sh','-c','touch '+marker],{badFilter:true});assert.notEqual(invalid.code,0);assert(!fs.existsSync(marker),'An invalid policy must fail before the user command runs');
  const stopped=await run(['/bin/sh','-c','printf CHILD_READY; sleep 5'],{stopOnReady:true});
  assert(stopped.stopped,stopped.out);assert(stopped.afterStopMs<2500,'Stopping the loader also terminates its namespace descendants');
  console.log('PASS real Linux policy: stdin/fd3, child processes, private stream/seqpacket IPC, datagram refusal, literal args, invalid-policy refusal and stop propagation.');
 }finally{fs.rmSync(work,{recursive:true,force:true});}
}
