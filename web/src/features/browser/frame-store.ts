import type {AgentPointer} from '@shared/pointer';
// Keep active-tab compatibility while selecting pictures by browser AND logical tab.
export interface BrowserFrame {data:string;w:number;h:number;tab:string;}
type Listener=(frame:BrowserFrame)=>void;
export class BrowserFrames {
  readonly latest=new Map<string,BrowserFrame>();
  private tabs=new Map<string,Map<string,BrowserFrame>>();
  private listeners=new Map<string,Set<Listener>>();
  private pointerListeners=new Map<string,Set<(pointer:AgentPointer)=>void>>();
  private key(browser:string,tab?:string){return JSON.stringify([browser,tab??null]);}
  get(browser:string,tab?:string){return tab===undefined?this.latest.get(browser):this.tabs.get(browser)?.get(tab);}
  put(browser:string,frame:BrowserFrame,scoped=false){
    let tabs=this.tabs.get(browser);if(!tabs)this.tabs.set(browser,tabs=new Map());tabs.set(frame.tab,frame);
    if(!scoped){this.latest.set(browser,frame);for(const fn of this.listeners.get(this.key(browser))??[])fn(frame);}
    for(const fn of this.listeners.get(this.key(browser,frame.tab))??[])fn(frame);
  }
  on(browser:string,fn:Listener,tab?:string){
    const key=this.key(browser,tab);let set=this.listeners.get(key);if(!set)this.listeners.set(key,set=new Set());set.add(fn);
    return ()=>{set.delete(fn);if(!set.size)this.listeners.delete(key);};
  }
  onPointer(browser:string,fn:(pointer:AgentPointer)=>void,tab?:string){
    const key=this.key(browser,tab);let set=this.pointerListeners.get(key);if(!set)this.pointerListeners.set(key,set=new Set());set.add(fn);
    return ()=>{set.delete(fn);if(!set.size)this.pointerListeners.delete(key);};
  }
  point(browser:string,tab:string,pointer:AgentPointer){
    for(const key of [this.key(browser),this.key(browser,tab)])for(const fn of this.pointerListeners.get(key)??[])fn(pointer);
  }
  clear(browser:string){this.latest.delete(browser);this.tabs.delete(browser);}
  retain(browser:string,ids:string[]){
    const tabs=this.tabs.get(browser);if(!tabs)return;
    for(const id of tabs.keys())if(!ids.includes(id))tabs.delete(id);
    const latest=this.latest.get(browser);if(latest&&!ids.includes(latest.tab))this.latest.delete(browser);
  }
}
export const browserFrames=new BrowserFrames();
