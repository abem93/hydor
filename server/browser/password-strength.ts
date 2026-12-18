// Reuse the canonical generator; evaluate untrusted page regex rules in a bounded worker, never on the server thread.
import {fileURLToPath} from 'node:url';
import {Worker} from 'node:worker_threads';
export function strongPersonalPassword(rules:{minlength?:number;maxlength?:number;pattern?:string}):Promise<string>{
 return new Promise((resolve,reject)=>{
  const worker=new Worker(`const {parentPort,workerData}=require('node:worker_threads');
const {strongPassword}=require(workerData.module);
try {
 const r=workerData.rules,password=strongPassword(r);
 if(r.minlength&&password.length<r.minlength||r.maxlength&&password.length>r.maxlength)throw Error();
 if(r.pattern){let re;for(const flags of ['v','u']){try{re=new RegExp('^(?:'+r.pattern+')$',flags);break;}catch{}}if(re&&!re.test(password))throw Error();}
 parentPort.postMessage({password});
}catch{parentPort.postMessage({error:true});}`,{eval:true,workerData:{rules,module:fileURLToPath(new URL('../../desktop/passwords.cjs',import.meta.url))},resourceLimits:{maxOldGenerationSizeMb:16,maxYoungGenerationSizeMb:4,stackSizeMb:1}});
  let done=false;
  const end=(password?:string)=>{if(done)return;done=true;clearTimeout(timer);void worker.terminate();if(password)resolve(password);else reject(new Error('The page’s password rules could not be satisfied'));};
  const timer=setTimeout(()=>end(),1000);timer.unref();
  worker.once('message',m=>end(typeof m?.password==='string'&&m.password.length>=4&&m.password.length<=4096?m.password:undefined));worker.once('error',()=>end());worker.once('exit',()=>end());
 });
}
