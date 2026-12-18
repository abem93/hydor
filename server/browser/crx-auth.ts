// Keep signature hashing and verification off the server's event loop.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {Worker} from 'node:worker_threads';
import {HttpError} from '../auth.ts';
export interface CrxInfo {zipStart:number;id:string;key:Buffer;zipSha256:string;zipBytes:number;}
const module=fileURLToPath(new URL('../../server/browser/crx-format.cjs',import.meta.url));
const require=createRequire(import.meta.url);
export function readCrx(file:string):CrxInfo {try{return require(module).readCrx(file);}catch(error){if((error as {status?:number}).status===400)throw new HttpError(400,(error as Error).message);throw error;}}
let active=0;
export function authenticateCrx(file:string):Promise<CrxInfo>{
  if(active>=2)return Promise.reject(new HttpError(429,'Extension signature verification is busy'));
  active++;
  return new Promise((resolve,reject)=>{
    let worker:Worker;
    try{worker=new Worker(`const {parentPort,workerData}=require('node:worker_threads');
try{const value=require(workerData.module).readCrx(workerData.file);parentPort.postMessage({value});}
catch(error){parentPort.postMessage({error:error?.status===400?error.message:'The extension file could not be verified'});}`,{eval:true,workerData:{module,file},env:{},execArgv:[],resourceLimits:{maxOldGenerationSizeMb:32,maxYoungGenerationSizeMb:8,stackSizeMb:2}});}
    catch{active--;reject(new HttpError(400,'The extension file could not be verified'));return;}
    let done=false;
    const finish=async(error?:Error,value?:CrxInfo)=>{
      if(done)return;done=true;clearTimeout(timer);
      try{await worker.terminate();}catch{error=new HttpError(400,'The extension signature verifier could not stop');}
      finally{if(worker.threadId===-1)active--;else worker.once('exit',()=>active--);if(error)reject(error);else resolve(value!);}
    };
    const timer=setTimeout(()=>void finish(new HttpError(400,'The extension signature verification took too long')),31_000);timer.unref();
    worker.once('message',message=>{
      const value=message?.value;
      if(message?.error)return void finish(new HttpError(400,String(message.error).slice(0,300)));
      if(!value||!Number.isInteger(value.zipStart)||!Number.isInteger(value.zipBytes)||value.zipStart<12||value.zipBytes<1||value.zipStart+value.zipBytes>200*1024*1024||!/^[a-p]{32}$/.test(value.id)||!/^[a-f0-9]{64}$/.test(value.zipSha256)||!(value.key instanceof Uint8Array)||value.key.length<1||value.key.length>10_000)return void finish(new HttpError(400,'The extension signature reply was invalid'));
      void finish(undefined,{...value,key:Buffer.from(value.key)});
    });
    worker.once('error',()=>void finish(new HttpError(400,'The extension file could not be verified')));
    worker.once('exit',()=>void finish(new HttpError(400,'The extension signature verifier stopped')));
  });
}
