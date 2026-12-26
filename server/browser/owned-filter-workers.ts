// A restarted extension worker may reuse its inspector target without a fresh auto-attach event.
import type {Cdp} from './cdp.ts';
import type {ResourceTarget} from './owned-resource-request.ts';
export class OwnedFilterWorkers {
 private closed=false;
 private terminal=false;
 private work=new Map<string,Promise<void>>();
 private off?:()=>void;
 private constructor(private helper:ResourceTarget,private cdp:Pick<Cdp,'send'>,private script:string,private context:string,private current:()=>boolean,private fatal:(error:Error)=>void){}
 static async start(helper:ResourceTarget,cdp:Pick<Cdp,'send'>,id:string,expectedContext:string|undefined,current:()=>boolean,fatal:(error:Error)=>void){
  if(!/^[a-p]{32}$/.test(id)||!current())throw Error('The filter worker owner changed');
  const {targetInfo}=await helper.send('Target.getTargetInfo',{},2000),origin='chrome-extension://'+id;
  if(!current()||targetInfo?.type!=='page'&&targetInfo?.type!=='other'||targetInfo?.url!==origin+'/helper.html'||typeof targetInfo.browserContextId!=='string'||!targetInfo.browserContextId||expectedContext!==undefined&&targetInfo.browserContextId!==expectedContext)throw Error('The filter worker context changed');
  const monitor=new OwnedFilterWorkers(helper,cdp,origin+'/worker.js',targetInfo.browserContextId,current,fatal);
  monitor.off=helper.on('ServiceWorker.workerVersionUpdated',message=>{
   if(!monitor.active())return;
   for(const version of message.versions??[])if(version.scriptURL===monitor.script&&version.runningStatus==='starting'&&typeof version.targetId==='string'&&version.targetId.length>0&&version.targetId.length<=256)monitor.resume(version.targetId);
  });
  try{await helper.send('ServiceWorker.enable',{},2000);if(!current())throw Error('The filter worker owner changed');return monitor;}
  catch(error){monitor.shutdown();throw error;}
 }
 private active(){return !this.closed&&!this.terminal&&this.current();}
 private resume(target:string){
  if(!this.active()||this.work.has(target))return;
  if(this.work.size>=4){this.fatal(Error('Too many starting filter workers'));return;}
  const operation=Promise.resolve().then(async()=>{
   if(!this.active())return;
   const {targetInfo}=await this.cdp.send('Target.getTargetInfo',{targetId:target},undefined,2000);
   if(!this.active())return;
   if(targetInfo?.targetId!==target||targetInfo.type!=='service_worker'||targetInfo.url!==this.script||targetInfo.browserContextId!==this.context)throw Error('The starting filter worker identity changed');
   const attached=await this.cdp.send('Target.attachToTarget',{targetId:target,flatten:true},undefined,2000);
   if(typeof attached.sessionId!=='string'||!attached.sessionId||attached.sessionId.length>256)throw Error('The starting filter worker did not attach');
   try{if(this.active())await this.cdp.send('Runtime.runIfWaitingForDebugger',{},attached.sessionId,2000);}
   finally{if(!this.terminal)await this.cdp.send('Target.detachFromTarget',{sessionId:attached.sessionId},undefined,2000);}
  });
  this.work.set(target,operation);void operation.catch(error=>{if(this.active())this.fatal(error as Error);}).finally(()=>{if(this.work.get(target)===operation)this.work.delete(target);});
 }
 async close(){if(this.closed)return;this.closed=true;this.off?.();this.off=undefined;await Promise.all([...this.work.values()]);if(!this.terminal)await this.helper.send('ServiceWorker.disable',{},2000);}
 shutdown(){this.closed=true;this.terminal=true;this.off?.();this.off=undefined;}
}
