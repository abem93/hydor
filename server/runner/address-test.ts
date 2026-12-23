import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import {runnerEndpoint} from './address.ts';
import {privateRunnerTmp,readAddress} from './frames.ts';

const platform=Object.getOwnPropertyDescriptor(process,'platform')!;
try{
 Object.defineProperty(process,'platform',{value:'win32'});
 const endpoint=runnerEndpoint('unused');
 const prefix=['','','.','pipe','hydor-runner-'].join(String.fromCharCode(92));
 assert(endpoint.record&&endpoint.address.path.startsWith(prefix));
 assert(/^[0-9a-f]{24}$/.test(endpoint.address.path.slice(prefix.length)));
 assert(typeof endpoint.address.key==='string'&&/^[0-9a-f]{48}$/.test(endpoint.address.key));
 endpoint.cleanup();
}finally{Object.defineProperty(process,'platform',platform);}
if(process.platform==='win32'){
 console.log('PASS named-pipe format; Unix filesystem policy requires Unix.');
}else{
 const root=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-runner-address-'));
 const dir=path.join(root,'long-generated-data-'.repeat(5));fs.mkdirSync(dir,{mode:0o700});
 const record=path.join(dir,'sock'),endpoint=runnerEndpoint(dir);
 const server=net.createServer(socket=>socket.destroy());
 const store=(value:unknown)=>fs.writeFileSync(record,JSON.stringify(value),{mode:0o600});
 try{
  await new Promise<void>((resolve,reject)=>{server.once('error',reject);server.listen(endpoint.address.path,resolve);});
  fs.chmodSync(endpoint.address.path,0o600);store(endpoint.address);
  const found=readAddress(dir,fs,path);assert(found?.path===endpoint.address.path&&found?.key===endpoint.address.key);
  for(const value of [null,[],{}, {path:endpoint.address.path},{path:endpoint.address.path,key:'x'.repeat(48)}]){
   store(value);assert.equal(readAddress(dir,fs,path),null);
  }
  fs.writeFileSync(record,'{');assert.equal(readAddress(dir,fs,path),null);
  fs.writeFileSync(record,' '.repeat(2048));assert.equal(readAddress(dir,fs,path),null);
  store(endpoint.address);fs.chmodSync(record,0o644);assert.equal(readAddress(dir,fs,path),null);fs.chmodSync(record,0o600);
  fs.chmodSync(path.dirname(endpoint.address.path),0o755);assert.equal(readAddress(dir,fs,path),null);fs.chmodSync(path.dirname(endpoint.address.path),0o700);
  const saved=path.join(dir,'saved');fs.renameSync(record,saved);fs.symlinkSync(saved,record);assert.equal(readAddress(dir,fs,path),null);fs.unlinkSync(record);fs.renameSync(saved,record);
  const uid=Object.getOwnPropertyDescriptor(process,'getuid')!;
  try{const actual=process.getuid!();Object.defineProperty(process,'getuid',{value:()=>actual+1});assert.equal(readAddress(dir,fs,path),null);}
  finally{Object.defineProperty(process,'getuid',uid);}
  const rogue=runnerEndpoint(path.join(dir,'other'));
  try{
   fs.symlinkSync(endpoint.address.path,rogue.address.path);store(rogue.address);assert.equal(readAddress(dir,fs,path),null);
   fs.unlinkSync(rogue.address.path);
  }finally{rogue.cleanup();}
  const policy=(mode:number,owner:number)=>{
   const original=fs.lstatSync(root);
   const fake:typeof fs=Object.create(fs);
   Object.defineProperty(fake,'realpathSync',{value:()=>root});
   Object.defineProperty(fake,'lstatSync',{value:()=>Object.assign(Object.create(original),{mode,uid:owner})});
   return fake;
  };
  assert.equal(privateRunnerTmp(policy(0o40700,process.getuid!())),root);
  assert.equal(privateRunnerTmp(policy(0o41777,0)),root);
  assert.throws(()=>privateRunnerTmp(policy(0o40777,0)));
  assert.throws(()=>privateRunnerTmp(policy(0o40700,process.getuid!()+1)));
  const replace=runnerEndpoint(path.join(dir,'replacement'));
  const old=path.dirname(replace.address.path),moved=old+'-moved',victim=path.join(root,'victim');fs.mkdirSync(victim,{mode:0o700});
  try{
   fs.renameSync(old,moved);fs.symlinkSync(victim,old);replace.cleanup();assert(fs.existsSync(victim)&&fs.lstatSync(old).isSymbolicLink());
   fs.unlinkSync(old);fs.renameSync(moved,old);
  }finally{replace.cleanup();}
  console.log('PASS endpoint policy: legacy pipe shape, private records, limits, owner/mode/symlink refusals, safe temporary base and identity-fenced empty-directory cleanup.');
 }finally{
  await new Promise<void>(resolve=>server.close(()=>resolve()));endpoint.cleanup();fs.rmSync(root,{recursive:true,force:true});
 }
}
