// Internal controller boundary. No page or agent receives a raw extension/CDP command surface.
import type {Cdp} from './cdp.ts';
import {HttpError} from '../auth.ts';
export interface ExtensionActionTab {targetId:string;closed:boolean;incognito:boolean;asleep:boolean;}
export class OwnedExtensionActions {
  private pending:Promise<unknown>=Promise.resolve();
  private queued=0;
  constructor(private cdp:Pick<Cdp,'send'|'on'>,private owns:(tab:ExtensionActionTab)=>boolean,private approved:(id:string)=>boolean) {}
  trigger(id:string,tab:ExtensionActionTab):Promise<void>{
    if(this.queued>=2)return Promise.reject(new HttpError(429,'The extension action queue is full'));
    this.queued++;
    const page=tab.targetId;
    const require=()=>{
      if(!/^[a-p]{32}$/.test(id)||!this.approved(id))throw new HttpError(409,'Review this extension before using it');
      if(tab.closed||tab.incognito||tab.asleep||tab.targetId!==page||!this.owns(tab))throw new HttpError(409,'Take over a normal tab of your own browser first');
    };
    const run=async()=>{
      require();
      const deadline=Date.now()+5000;
      const send=(method:string,params:object={},session?:string)=>{require();const remaining=deadline-Date.now();if(remaining<=0)throw new HttpError(409,'The extension tab could not be confirmed');return this.cdp.send(method,params,session,Math.min(remaining,1000));};
      const found=await send('Target.getTargets',{filter:[{type:'tab',exclude:false},{exclude:true}]});require();
      if(!Array.isArray(found.targetInfos)||found.targetInfos.length>256)throw new HttpError(409,'The extension tab could not be confirmed');
      let outer:string|undefined;
      for(const info of found.targetInfos){
        if(info?.type!=='tab'||typeof info.targetId!=='string')continue;
        const attached=await send('Target.attachToTarget',{targetId:info.targetId,flatten:true});
        if(typeof attached.sessionId!=='string')throw new HttpError(409,'The extension tab could not be confirmed');
        let matches=false;
        const off=this.cdp.on('Target.attachedToTarget',(params,parent)=>{if(parent===attached.sessionId&&params?.targetInfo?.type==='page'&&params.targetInfo.targetId===page)matches=true;});
        try{
          require();
          await send('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:false,flatten:true,filter:[{type:'page',exclude:false},{exclude:true}]},attached.sessionId);
          require();if(matches)outer=info.targetId;
        }finally{
          off();
          // Cleanup must run even after ownership or approval is revoked.
          await this.cdp.send('Target.detachFromTarget',{sessionId:attached.sessionId},undefined,1000);
        }
        if(outer)break;
      }
      require();if(!outer)throw new HttpError(409,'The extension tab could not be confirmed');
      await send('Target.activateTarget',{targetId:page});require();
      await send('Extensions.triggerAction',{id,targetId:outer});
    };
    const result=this.pending.then(run,run).finally(()=>{this.queued--;});this.pending=result.catch(()=>{});return result;
  }
}
