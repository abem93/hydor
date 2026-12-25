// Only the owned browser's host may construct this controller. It exposes no raw protocol endpoint.
import type {Cdp} from './cdp.ts';
import type {OwnedExtensionReviews} from './owned-extension-reviews.ts';
import type {ExtensionSnapshot} from './owned-extension-snapshots.ts';
import {verifyFilterHelper, type FilterHelperResource} from './owned-filter-resource.ts';
import {HttpError} from '../auth.ts';
export class OwnedExtensionRuntime {
  private loaded=new Map<string,ExtensionSnapshot>();
  private filterLoaded=false;
  private pending:Promise<unknown>=Promise.resolve();
  private queued=0;
  private revoking=new Map<string,Promise<void>>();
  constructor(private cdp:Pick<Cdp,'send'>,private reviews:OwnedExtensionReviews,private halt:()=>Promise<void>,private readonly scope:'browsing'|'agents'='browsing',private filter?:FilterHelperResource){
    if(scope!=='browsing'&&scope!=='agents')throw new Error('Invalid extension approval scope');
    if(filter){if(scope!=='browsing')throw new Error('The built-in filter helper requires the browsing partition');verifyFilterHelper(filter);}
  }
  private checkResource(){if(this.filter)verifyFilterHelper(this.filter);}
  private async send(method:string,params:object={}){
    this.checkResource();const result=await this.cdp.send(method,params,undefined,5000);this.checkResource();return result;
  }
  private known(entry:any):boolean{
    return [...this.loaded.values()].some(snapshot=>snapshot.runtimeId===entry.id&&snapshot.dir===entry.path)||!!(this.filterLoaded&&this.filter&&entry.id===this.filter.id&&entry.path===this.filter.dir);
  }
  private state(all:any,installing?:ExtensionSnapshot){
    if(!Array.isArray(all.extensions))throw new HttpError(409,'The browser extension state could not be confirmed');
    for(const entry of all.extensions)if(!entry||(!this.known(entry)&&!(installing&&entry.id===installing.runtimeId&&entry.path===installing.dir)))throw new HttpError(409,'The owned browser contains an extension outside its approvals');
    if(this.filterLoaded&&this.filter){
      const matches=all.extensions.filter((entry:any)=>entry.id===this.filter!.id&&entry.path===this.filter!.dir);
      if(matches.length!==1||matches[0].enabled!==true)throw new HttpError(409,'The built-in browser filter helper was disabled or removed');
    }
  }
  approved(runtimeId:string):boolean{
    for(const [id,snapshot] of this.loaded)if(snapshot.runtimeId===runtimeId)return this.reviews.isCurrent(id,snapshot.hash,this.scope);
    return false;
  }
  runtimeId(id:string):string|undefined{const value=this.loaded.get(id);return value&&this.approved(value.runtimeId)?value.runtimeId:undefined;}
  revoke(id:string):Promise<void>{
    if(this.filter?.id===id)return Promise.reject(new HttpError(403,'Built-in browser filters are managed by browser settings'));
    const existing=this.revoking.get(id);if(existing)return existing;
    const invalidated=this.reviews.revoke(id);void invalidated.catch(()=>{});
    const run=async()=>{await invalidated;const current=this.loaded.get(id);this.loaded.delete(id);if(current)await this.send('Extensions.uninstall',{id:current.runtimeId});};
    const result=this.pending.then(run,run).catch(async error=>{this.loaded.clear();this.filterLoaded=false;await this.halt();throw error;}).finally(()=>{this.revoking.delete(id);});
    this.pending=result.catch(()=>{});this.revoking.set(id,result);return result;
  }
  sync():Promise<void>{
    if(this.queued>=2)return Promise.reject(new HttpError(429,'Extension synchronization is busy'));this.queued++;
    const run=async()=>{
      this.checkResource();const desired=await this.reviews.eligible(this.scope);this.checkResource();
      if(this.filter&&desired.some(snapshot=>snapshot.id===this.filter!.id||snapshot.runtimeId===this.filter!.id))throw new HttpError(409,'A user extension conflicts with the built-in filter helper');
      let all=await this.send('Extensions.getExtensions');
      // A persisted built-in is authorized only by this host's exact verified resource contract.
      if(this.filter&&!this.filterLoaded&&Array.isArray(all.extensions)){
        const existing=all.extensions.filter((entry:any)=>entry?.id===this.filter!.id);
        if(existing.length){
          if(existing.length!==1||existing[0].path!==this.filter.dir||existing[0].enabled!==true)throw new HttpError(409,'The built-in browser filter helper was changed or disabled');
          this.filterLoaded=true;
        }
      }
      this.state(all);
      if(this.filter&&!this.filterLoaded){
        const installed=await this.send('Extensions.loadUnpacked',{path:this.filter.dir,enableInIncognito:true});
        if(installed.id!==this.filter.id)throw new Error('Unexpected built-in browser filter identity');
        this.filterLoaded=true;all=await this.send('Extensions.getExtensions');this.state(all);
      }
      for(const [id,current] of this.loaded){
        if(!all.extensions.some((entry:any)=>entry.id===current.runtimeId&&entry.path===current.dir&&entry.enabled)){
          await this.reviews.revoke(id);throw new HttpError(409,'The browser extension was disabled or removed outside Hydor');
        }
        const next=desired.find(snapshot=>snapshot.id===id);
        if(!next||next.runtimeId!==current.runtimeId){await this.send('Extensions.uninstall',{id:current.runtimeId});this.loaded.delete(id);}
      }
      for(const snapshot of desired){
        if(!this.reviews.isCurrent(snapshot.id,snapshot.hash,this.scope))throw new HttpError(409,'The extension approval changed');
        const previous=this.loaded.get(snapshot.id);
        if(previous?.hash===snapshot.hash)continue;
        const installed=await this.send('Extensions.loadUnpacked',{path:snapshot.dir,enableInIncognito:false});
        if(installed.id!==snapshot.runtimeId)throw new Error('Unexpected extension identity');
        const state=await this.send('Extensions.getExtensions');this.state(state,snapshot);
        if(!state.extensions?.some((entry:any)=>entry.id===snapshot.runtimeId&&entry.path===snapshot.dir&&entry.enabled)||!this.reviews.isCurrent(snapshot.id,snapshot.hash,this.scope))throw new Error('Extension approval or installation changed');
        this.loaded.set(snapshot.id,snapshot);
      }
    };
    const result=this.pending.then(run,run).catch(async error=>{this.loaded.clear();this.filterLoaded=false;await this.halt();throw error;}).finally(()=>{this.queued--;});this.pending=result.catch(()=>{});return result;
  }
}
