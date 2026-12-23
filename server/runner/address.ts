import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {privateRunnerTmp,UNIX_SOCKET_PATH_BYTES,type RunnerAddress} from './frames.ts';

export interface RunnerEndpoint {
 address:RunnerAddress;
 record:boolean;
 cleanup():void;
}
const UNAVAILABLE='Hydor could not create a private connection for this session';

export function runnerEndpoint(runDir:string):RunnerEndpoint {
 if(process.platform==='win32')return {
  address:{path:`\\\\.\\pipe\\hydor-runner-${crypto.randomBytes(12).toString('hex')}`,key:crypto.randomBytes(24).toString('hex')},
  record:true,cleanup(){},
 };
 const ordinary=path.join(runDir,'sock');
 if(Buffer.byteLength(ordinary)<=UNIX_SOCKET_PATH_BYTES)return {address:{path:ordinary},record:false,cleanup(){}};
 let dir:string|undefined,identity:fs.BigIntStats|undefined;
 const cleanup=()=>{
  if(!dir||!identity)return;
  try{
   const current=fs.lstatSync(dir,{bigint:true});
   if(current.isDirectory()&&!current.isSymbolicLink()&&current.uid===identity.uid&&current.dev===identity.dev&&current.ino===identity.ino)fs.rmdirSync(dir);
  }catch{}
 };
 try{
  dir=fs.mkdtempSync(path.join(privateRunnerTmp(fs),'hydor-runner-'));
  identity=fs.lstatSync(dir,{bigint:true});
  const uid=process.getuid?.();
  if(uid===undefined||!identity.isDirectory()||identity.uid!==BigInt(uid))throw Error(UNAVAILABLE);
  fs.chmodSync(dir,0o700);
  const file=path.join(dir,'sock');
  if(Buffer.byteLength(file)>UNIX_SOCKET_PATH_BYTES)throw Error(UNAVAILABLE);
  return {address:{path:file,key:crypto.randomBytes(24).toString('hex')},record:true,cleanup};
 }catch{cleanup();throw Error(UNAVAILABLE);}
}
