// Real generated runner/agent processes; no provider, vault, user profile or live server.
import assert from 'node:assert/strict';
import {spawn,spawnSync,type ChildProcess} from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import {build} from 'esbuild';
import {Runner,type RunMeta} from './client.ts';
import {readAddress,encodeFrame,FRAME_CONTROL} from './frames.ts';

if(process.platform==='win32'){
 console.log('SKIP long Unix path test on Windows; existing named-pipe transport remains separate');
}else{
 const root=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-runner-paths-'));
 const sleep=(ms:number)=>new Promise<void>(r=>setTimeout(r,ms));
 const until=async(check:()=>boolean,message:string)=>{const end=Date.now()+4000;while(!check()&&Date.now()<end)await sleep(20);assert(check(),message);};
 const program=path.join(root,'runner.mjs');
 try{
  await build({entryPoints:['server/runner/runner.ts'],outfile:program,bundle:true,platform:'node',format:'esm',target:'node22',packages:'external',logLevel:'silent'});
  for(const name of ['long','orphan','utf8','short']){
   const dir=name==='short'?path.join(root,'short'):path.join(root,name==='utf8'?'λ'.repeat(40):'long-generated-data-'.repeat(5),'runs',name);
   fs.mkdirSync(dir,{recursive:true,mode:0o700});
   assert.equal(Buffer.byteLength(path.join(dir,'sock'))>107,name!=='short');
   if(name==='utf8')assert(path.join(dir,'sock').length<=103,'The byte limit, not just string length, selects the fallback');
   const homes=Object.fromEntries(['HOME','CLAUDE_CONFIG_DIR','CODEX_HOME'].map(key=>{const folder=path.join(root,key);fs.mkdirSync(folder,{recursive:true,mode:0o700});return [key,folder];}));
   const code="process.stdin.setEncoding('utf8');process.stdin.on('data',b=>process.stdout.write(b));process.stdin.on('end',()=>process.exit(0));console.log('FIXTURE_READY');";
   fs.writeFileSync(path.join(dir,'spec.json'),JSON.stringify({cmd:process.execPath,args:['-e',code],cwd:root,env:{...homes,PATH:path.dirname(process.execPath),CUDA_VISIBLE_DEVICES:''}}),{mode:0o600});
   let proc:ChildProcess|null=null;const peers=new Set<net.Socket>();let stderr='';
   try{
    proc=spawn(process.execPath,[program,dir],{cwd:dir,env:{...process.env,HYDOR_RUNNER_CHECK_MS:'100'},stdio:['ignore','ignore','pipe']});
    proc.stderr!.on('data',b=>{stderr=(stderr+String(b)).slice(-12000);});
    const ended=new Promise<void>(resolve=>proc!.once('exit',()=>resolve()));
    await until(()=>!!readAddress(dir,fs,path),'A '+name+'-path runner publishes a usable endpoint; '+stderr);
    const address=readAddress(dir,fs,path)!;
    assert(Buffer.byteLength(address.path)<=(process.platform==='linux'?107:103));
    const metadata=fs.lstatSync(path.join(dir,'sock'));
    if(name!=='short'){
     assert(metadata.isFile(),'Long paths use the existing authenticated address-record format');
     assert.equal(metadata.mode&0o777,0o600);
     assert(typeof address.key==='string'&&/^[0-9a-f]{48}$/.test(address.key));
     assert.equal(fs.lstatSync(path.dirname(address.path)).mode&0o777,0o700);
     assert.equal(fs.lstatSync(address.path).mode&0o777,0o600);
     const untrusted=net.connect(address.path);peers.add(untrusted);untrusted.on('error',()=>{});let bytes=0;untrusted.on('data',b=>bytes+=b.length);
     await sleep(100);assert.equal(bytes,0,'An unauthenticated peer hears no agent output');
     untrusted.write(encodeFrame(FRAME_CONTROL,JSON.stringify({op:'write',data:'UNAUTHORIZED\n'})));
     await until(()=>untrusted.destroyed,'Unauthenticated commands are refused');
     const wrong=net.connect(address.path);peers.add(wrong);wrong.on('error',()=>{});
     const key=(address.key![0]==='0'?'1':'0')+address.key!.slice(1);
     wrong.write(encodeFrame(FRAME_CONTROL,JSON.stringify({op:'auth',key})));
     await until(()=>wrong.destroyed,'An incorrect fixture key is refused');
     for(const malformed of ['x'.repeat(48),'λ'.repeat(48)]){
      const peer=net.connect(address.path);peers.add(peer);peer.on('error',()=>{});
      peer.write(encodeFrame(FRAME_CONTROL,JSON.stringify({op:'auth',key:malformed})));
      await until(()=>peer.destroyed,'Malformed authentication input is refused');
      assert.equal(proc.exitCode,null,'Malformed control input cannot terminate the fixture');
     }
     const held=net.connect(address.path);peers.add(held);held.on('error',()=>{});
    }else{
     assert(metadata.isSocket());assert.equal(address.key,undefined,'Short Unix sockets retain their legacy format');
    }
    const meta:RunMeta={runId:name,agent:'claude',createdAt:Date.now(),cwd:root,opts:{}};
    const first=new Runner(dir,meta),seen:string[]=[];first.on('line',line=>seen.push(line));await first.connect(2000);
    first.writeLine('FIXTURE_ONE');await until(()=>seen.includes('FIXTURE_ONE'),'Authenticated input/output works');
    assert(!seen.includes('UNAUTHORIZED'));
    const replayed:string[]=[];const second=new Runner(dir,meta);second.on('line',line=>replayed.push(line));await second.connect(2000);
    assert(replayed.includes('FIXTURE_ONE'),'Another client replays the saved output');
    second.writeLine('FIXTURE_TWO');await until(()=>replayed.includes('FIXTURE_TWO'),'Reattached input/output works');
    if(name==='orphan')fs.rmSync(dir,{recursive:true,force:true});else second.stop(1000);
    await Promise.race([ended,sleep(5000)]);assert.notEqual(proc.exitCode,null,'The runner ends');
    await until(()=>!fs.existsSync(address.path),'The endpoint closes after stopping');
    if(name!=='short')await until(()=>!fs.existsSync(path.dirname(address.path)),'The new private endpoint directory is removed');
    assert.equal(readAddress(dir,fs,path),null,'An exited endpoint cannot be adopted');
   }finally{
    for(const peer of peers)peer.destroy();
    if(proc&&proc.exitCode===null&&proc.signalCode===null){
     proc.kill('SIGTERM');
     for(let n=0;n<80&&proc.exitCode===null&&proc.signalCode===null;n++)await sleep(25);
     if(proc.exitCode===null&&proc.signalCode===null)proc.kill('SIGKILL');
    }
   }
  }
  const blocked=path.join(root,'blocked-private-temp-'.repeat(5),'r'),marker=path.join(root,'must-not-start');
  fs.mkdirSync(blocked,{recursive:true,mode:0o700});
  fs.writeFileSync(path.join(blocked,'spec.json'),JSON.stringify({cmd:process.execPath,args:['-e',"require('node:fs').writeFileSync(process.argv[1],'started')",marker],cwd:root,env:{HOME:root,PATH:path.dirname(process.execPath),CUDA_VISIBLE_DEVICES:''}}),{mode:0o600});
  const hook=path.join(root,'unavailable-temp.mjs');
  fs.writeFileSync(hook,"import fs from 'node:fs';const original=fs.realpathSync;fs.realpathSync=(file,...args)=>{if(file==='/tmp')throw Error('fixture temp unavailable');return original(file,...args)};");
  const refused=spawnSync(process.execPath,['--import',hook,program,blocked],{cwd:blocked,env:process.env,encoding:'utf8',timeout:5000});
  assert.equal(refused.status,1,'Unavailable private IPC refuses startup');
  assert(!fs.existsSync(marker)&&!fs.existsSync(path.join(blocked,'state.json')),'No agent process starts before private IPC preparation succeeds');
  const failure=JSON.parse(fs.readFileSync(path.join(blocked,'exit.json'),'utf8'));
  assert.equal(failure.error,'Hydor could not create a private connection for this session');
  console.log('PASS real runner paths: private long endpoint, unauthenticated/wrong-key refusal, input/output, replay, cleanup and legacy short socket.');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
}
