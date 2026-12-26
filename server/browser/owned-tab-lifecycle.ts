// Standard Chromium freezes the live document; it cannot restore Electron navigation-history slots.
import {HttpError} from '../auth.ts';
import type {Tab} from './tab.ts';
type Saved = {entries:{url:string;title:string}[];index?:number};
export class OwnedTabLifecycle {
  private frozen = new Map<Tab, {url?:string}>();
  private turn:Promise<unknown> = Promise.resolve();
  constructor(private owned:(tab:Tab)=>boolean) {}
  private serial<T>(run:()=>Promise<T>):Promise<T> {
    const next=this.turn.then(run,run);this.turn=next.catch(()=>{});return next;
  }
  private require(tab:Tab) {
    if (!this.owned(tab)||tab.closed||tab.incognito) throw new HttpError(409,'Only an open personal tab can sleep');
  }
  sleep(tab:Tab,saved?:Saved):Promise<void> {
    return this.serial(async()=>{
      this.require(tab);if(tab.asleep)return;
      let url:string|undefined;
      if(saved) {
        if(saved.entries.length!==1||(saved.index!==undefined&&saved.index!==0)||tab.url!=='about:blank')throw new HttpError(409,'Only a saved blank tab can start asleep');
        url=saved.entries[0].url;
        if(typeof url!=='string'||url.length>4000||! /^(https?:\/\/|file:\/\/|chrome-extension:\/\/)/i.test(url))throw new HttpError(400,'Invalid saved tab address');
      }
      tab.suspendFilterFrames();
      try {await tab.settleFilterEffects();this.require(tab);await tab.stopCast();this.require(tab);} catch (error) {tab.resumeFilterFrames();await tab.restoreFilterEffects();throw error;}
      this.frozen.set(tab,{url});tab.asleep=true;tab.sleepAt=Date.now();tab.owner.changed();
      try { await tab.s.send('Page.setWebLifecycleState',{state:'frozen'}); }
      catch(error) {
        // A timed-out command may have reached Chromium. Keep input blocked unless resume is confirmed.
        try {
          await tab.s.send('Page.setWebLifecycleState',{state:'active'});
          this.frozen.delete(tab);tab.asleep=false;tab.sleepAt=0;tab.resumeFilterFrames();await tab.restoreFilterEffects();tab.owner.changed();
        } catch {}
        throw error;
      }
    });
  }
  wake(tab:Tab):Promise<void> {
    return this.serial(async()=>{
      this.require(tab);
      const state=this.frozen.get(tab);
      if(!state){if(tab.asleep)throw new HttpError(409,'That tab has no owned page to wake');return;}
      await tab.s.send('Page.setWebLifecycleState',{state:'active'});
      if(tab.closed||!this.owned(tab))return;
      tab.resumeFilterFrames();
      // Only an unloaded restored tab navigates. A frozen live document never replays a request.
      const url=state.url;delete state.url;
      try { if(url) { const error=await tab.navigate(url);if(error)throw new Error(error); } await tab.restoreFilterEffects(); }
      finally { this.frozen.delete(tab);tab.asleep=false;tab.sleepAt=0;tab.refreshNav();tab.owner.changed(); }
    });
  }
  forget(tab:Tab) {this.frozen.delete(tab);}
}
