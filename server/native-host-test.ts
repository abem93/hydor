// Generated helper executables and loopback ports only; never Keychain, agents or existing data.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { checkHeadlessPort, requireNativeBackendHost } from './native-host.ts';
if(!process.env.DATA_DIR?.startsWith('/tmp/'))throw Error('Scratch DATA_DIR only');
if(process.env.NATIVE_HOST_CHILD==='1'){
  requireNativeBackendHost();console.log('READY');setInterval(()=>{},1000);
}else{
  const dir=fs.mkdtempSync(path.join(process.env.DATA_DIR,'native-host-'));
  const quote=(s:string)=>"'"+s.replaceAll("'","'\\''")+"'";
  const occupied=net.createServer(socket=>socket.destroy());await new Promise<void>(r=>occupied.listen(0,'127.0.0.1',r));const port=(occupied.address() as net.AddressInfo).port;
  try{await assert.rejects(checkHeadlessPort('127.0.0.1',port),/No database was opened/);}finally{await new Promise<void>(r=>occupied.close(()=>r()));}
  await checkHeadlessPort('127.0.0.1',port);
  try{
    for(const mode of ['bad','large','exit','loss']){
      const script=path.join(dir,mode+'.mjs'),helper=path.join(dir,mode+' helper');
      fs.writeFileSync(script,`const mode=${JSON.stringify(mode)};if(mode==='exit')process.exit(1);if(mode==='bad')console.log('not a lease');else if(mode==='large')console.log('x'.repeat(600));else{console.log(JSON.stringify({type:'backend-lease',ok:true}));setTimeout(()=>process.exit(1),150);}`);
      fs.writeFileSync(helper,'#!/bin/sh\nexec '+quote(process.execPath)+' '+quote(script)+' "$@"\n',{mode:0o700});
      const env={...process.env,NATIVE_HOST_CHILD:'1',HYDOR_VAULT_PROVIDER:'tauri',HYDOR_VAULT_HELPER:helper};delete (env as NodeJS.ProcessEnv).HYDOR_DESKTOP;delete (env as NodeJS.ProcessEnv).HYDOR_DESKTOP_APP;
      const child=spawn(process.execPath,[process.argv[1]],{env,stdio:['ignore','pipe','pipe']});let out='',err='';child.stdout.on('data',b=>out+=b);child.stderr.on('data',b=>err+=b);
      const timer=setTimeout(()=>child.kill('SIGKILL'),10000);timer.unref();const code=await new Promise<number|null>(r=>child.once('exit',r));clearTimeout(timer);
      assert.notEqual(code,0);assert.notEqual(child.signalCode,'SIGKILL','helper failure must not hang startup');
      assert(!out.includes('READY'));assert(err.includes('No database was opened'),'A forged public helper cannot authorize a protected backend');
    }
    assert(!fs.existsSync(path.join(process.env.DATA_DIR,'hydor.db')));
    console.log('PASS native host: occupied port refusal, free port probe, public helper replies cannot authorize a protected backend without its private native host.');
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
