// The existing CDP picture stream, independently leased to each visible tab/pane.
import {HttpError} from '../auth.ts';
import type {Tab} from './tab.ts';
type Frame={tab:string;data:string;w:number;h:number};
type Viewer={target?:string;w:number;h:number;until:number};
type Running={tab:Tab;w:number;h:number;last?:Frame;fresh?:NodeJS.Timeout};
export class TabStreams {
  private viewers=new Map<string,Viewer>();
  private running=new Map<string,Running>();
  private timer:NodeJS.Timeout|undefined;
  private chain:Promise<void>=Promise.resolve();
  private closed=false;
  constructor(private tabs:()=>Tab[],private active:()=>Tab|null,private emit:(frame:Frame,scoped:boolean)=>void,private now=Date.now){}
  private key(viewer:string,target?:string){return JSON.stringify([target??null,viewer]);}
  private tab(id:string){return this.tabs().find(t=>t.targetId===id&&!t.closed&&!t.asleep);}
  private resolve(viewer:Viewer){return viewer.target===undefined?this.active():this.tab(viewer.target);}
  private prune(){for(const [id,v] of this.viewers)if(v.until<=this.now()||(v.target!==undefined&&!this.tab(v.target)))this.viewers.delete(id);}
  get watched(){return !this.closed&&[...this.viewers.values()].some(v=>v.until>this.now());}
  async watch(w:number,h:number,viewer:string,target?:string){
    if(this.closed)return;
    if(target!==undefined&&!this.tab(target))throw new HttpError(404,'That browser tab is not open');
    this.prune();const id=this.key(viewer,target);
    if(!this.viewers.has(id)&&this.viewers.size>=64)throw new HttpError(429,'Too many browser views are open');
    this.viewers.set(id,{target,w:Math.max(160,Math.min(1600,Math.round(w))),h:Math.max(100,Math.min(1600,Math.round(h))),until:this.now()+45000});
    await this.refresh();
    const t=target===undefined?this.active():this.tab(target),state=t&&this.running.get(t.targetId);
    if(state?.last)this.publish(state,state.last);
  }
  async unwatch(viewer:string,target?:string){this.viewers.delete(this.key(viewer,target));await this.refresh();}
  private wanted(tab:Tab){return !this.closed&&!tab.closed&&!tab.asleep&&this.tabs().includes(tab)&&[...this.viewers.values()].some(v=>v.until>this.now()&&this.resolve(v)===tab);}
  private publish(state:Running,frame:Frame){
    if(this.running.get(state.tab.targetId)!==state||!this.wanted(state.tab))return;
    state.last=frame;
    // Old clients receive only their active tab. New panes also accept tab-scoped frames.
    this.emit(frame,this.active()!==state.tab);
  }
  fresh(tab:Tab){
    const state=this.running.get(tab.targetId);if(!state||!this.wanted(tab))return;
    const {w,h}=tab.viewport;
    void tab.screenshot({quality:60,width:state.w,height:state.h}).then(data=>this.publish(state,{tab:tab.targetId,data,w,h})).catch(()=>{});
  }
  refresh(force?:Tab):Promise<void>{
    const next=this.chain.then(()=>this.reconcile(force));this.chain=next.catch(()=>{});return next;
  }
  private async reconcile(force?:Tab){
    try {
    this.prune();
    const groups=new Map<Tab,{w:number;h:number}>();
    if(!this.closed)for(const v of this.viewers.values()){
      const tab=this.resolve(v);if(!tab||tab.closed||tab.asleep)continue;
      const size=groups.get(tab)??{w:0,h:0};size.w=Math.max(size.w,v.w);size.h=Math.max(size.h,v.h);groups.set(tab,size);
    }
    for(const [id,state] of this.running)if(!groups.has(state.tab)){
      this.running.delete(id);clearTimeout(state.fresh);await state.tab.stopCast().catch(()=>{});
    }
    for(const [tab,size] of groups){
      const old=this.running.get(tab.targetId);
      if(old&&old.tab===tab&&old.w===size.w&&old.h===size.h&&tab.casting&&force!==tab)continue;
      if(old){this.running.delete(tab.targetId);clearTimeout(old.fresh);}
      const state:Running={tab,...size};this.running.set(tab.targetId,state);
      try{
        await tab.startCast(frame=>{
          if(!this.wanted(tab)){void this.refresh();return;}
          this.publish(state,{tab:tab.targetId,...frame});
        },{maxWidth:size.w,maxHeight:size.h});
        state.fresh=setTimeout(()=>this.fresh(tab),400);state.fresh.unref?.();
      }catch(error){
        if(this.running.get(tab.targetId)===state)this.running.delete(tab.targetId);
        await tab.stopCast().catch(()=>{});throw error;
      }
    }
    } finally { this.arm(); }
  }
  private arm(){
    clearTimeout(this.timer);this.timer=undefined;
    if(!this.closed&&this.viewers.size){
      const until=Math.min(...[...this.viewers.values()].map(v=>v.until));
      this.timer=setTimeout(()=>void this.refresh().catch(()=>{}),Math.max(1,until-this.now()));this.timer.unref?.();
    }
  }
  async close(){this.closed=true;this.viewers.clear();clearTimeout(this.timer);await this.refresh();}
}
