// Only the owned browser's host may construct this controller. It exposes no raw protocol endpoint.
import type {Cdp} from './cdp.ts';
import type {OwnedExtensionReviews} from './owned-extension-reviews.ts';
import type {ExtensionSnapshot} from './owned-extension-snapshots.ts';
import {HttpError} from '../auth.ts';
export class OwnedExtensionRuntime {
  private loaded=new Map<string,ExtensionSnapshot>();
  private pending:Promise<unknown>=Promise.resolve();
  private queued=0;
  private revoking=new Map<string,Promise<void>>();
  constructor(private cdp:Pick<Cdp,'send'>,private reviews:OwnedExtensionReviews,private halt:()=>Promise<void>,private readonly scope:'browsing'|'agents'='browsing'){
    if(scope!=='browsing'&&scope!=='agents')throw new Error('Invalid extension approval scope');
  }
  approved(runtimeId:string):boolean{
    for(const [id,snapshot] of this.loaded)if(snapshot.runtimeId===runtimeId)return this.reviews.isCurrent(id,snapshot.hash,this.scope);
    return false;
  }
  runtimeId(id:string):string|undefined{const value=this.loaded.get(id);return value&&this.approved(value.runtimeId)?value.runtimeId:undefined;}
  revoke(id:string):Promise<void>{
    const existing=this.revoking.get(id);if(existing)return existing;
    const invalidated=this.reviews.revoke(id);void invalidated.catch(()=>{});
    const run=async()=>{await invalidated;const current=this.loaded.get(id);this.loaded.delete(id);if(current)await this.cdp.send('Extensions.uninstall',{id:current.runtimeId},undefined,5000);};
    const result=this.pending.then(run,run).catch(async error=>{this.loaded.clear();await this.halt();throw error;}).finally(()=>{this.revoking.delete(id);});
    this.pending=result.catch(()=>{});this.revoking.set(id,result);return result;
  }
  sync():Promise<void>{
    if(this.queued>=2)return Promise.reject(new HttpError(429,'Extension synchronization is busy'));this.queued++;
    const run=async()=>{
      const desired=await this.reviews.eligible(this.scope);
      const all=await this.cdp.send('Extensions.getExtensions',{},undefined,5000);
      if(!Array.isArray(all.extensions))throw new HttpError(409,'The browser extension state could not be confirmed');
      for(const entry of all.extensions){
        if(![...this.loaded.values()].some(snapshot=>snapshot.runtimeId===entry.id&&snapshot.dir===entry.path)){
          throw new HttpError(409,'The owned browser contains an extension outside its approvals');
        }
      }
      for(const [id,current] of this.loaded){
        if(!all.extensions.some((entry:any)=>entry.id===current.runtimeId&&entry.path===current.dir&&entry.enabled)){
          await this.reviews.revoke(id);throw new HttpError(409,'The browser extension was disabled or removed outside Hydor');
        }
        const next=desired.find(snapshot=>snapshot.id===id);
        if(!next||next.runtimeId!==current.runtimeId){await this.cdp.send('Extensions.uninstall',{id:current.runtimeId},undefined,5000);this.loaded.delete(id);}
      }
      for(const snapshot of desired){
        if(!this.reviews.isCurrent(snapshot.id,snapshot.hash,this.scope))throw new HttpError(409,'The extension approval changed');
        const previous=this.loaded.get(snapshot.id);
        if(previous?.hash===snapshot.hash)continue;
        const installed=await this.cdp.send('Extensions.loadUnpacked',{path:snapshot.dir,enableInIncognito:false},undefined,5000);
        if(installed.id!==snapshot.runtimeId)throw new Error('Unexpected extension identity');
        const state=await this.cdp.send('Extensions.getExtensions',{},undefined,5000);
        if(!state.extensions?.some((entry:any)=>entry.id===snapshot.runtimeId&&entry.path===snapshot.dir&&entry.enabled)||!this.reviews.isCurrent(snapshot.id,snapshot.hash,this.scope))throw new Error('Extension approval or installation changed');
        this.loaded.set(snapshot.id,snapshot);
      }
    };
    const result=this.pending.then(run,run).catch(async error=>{this.loaded.clear();await this.halt();throw error;}).finally(()=>{this.queued--;});this.pending=result.catch(()=>{});return result;
  }
}
