// Chromium layout zoom keeps the pane's physical size while CSS pixels and DPR change together.
import type {Tab} from './tab.ts';
export const OWNED_ZOOMS=[0.25,0.33,0.5,0.67,0.75,0.8,0.9,1,1.1,1.25,1.5,1.75,2,2.5,3,4,5];
type ZoomTab=Pick<Tab,'url'|'targetId'|'incognito'>;
export class OwnedPageZoom {
  private choices=new Map<string,number>();
  private key(tab:ZoomTab) {
    let site='tab:'+tab.targetId;
    try{const url=new URL(tab.url);if(/^https?:$/.test(url.protocol))site=url.host.toLowerCase();}catch{}
    return `${tab.incognito?'private':'normal'}|${site}`;
  }
  factor(tab:ZoomTab,fallback:number) {return this.choices.get(this.key(tab))??fallback;}
  change(tab:ZoomTab,op:'in'|'out'|'reset',fallback:number) {
    const key=this.key(tab),now=this.factor(tab,fallback);
    if(op==='reset'){this.choices.delete(key);return fallback;}
    const next=op==='in'?(OWNED_ZOOMS.find(z=>z>now+0.001)??5):([...OWNED_ZOOMS].reverse().find(z=>z<now-0.001)??0.25);
    this.choices.delete(key);this.choices.set(key,next);
    if(this.choices.size>512)this.choices.delete(this.choices.keys().next().value!);
    return next;
  }
  forget(tab:ZoomTab) {this.choices.delete(`${tab.incognito?'private':'normal'}|tab:${tab.targetId}`);}
  clearPrivate() {for(const key of this.choices.keys())if(key.startsWith('private|'))this.choices.delete(key);}
}
export function zoomViewport(base:{w:number;h:number;mobile:boolean;scale:number},factor:number) {
  if(!Number.isFinite(factor)||factor<0.25||factor>5)throw Error('Invalid page zoom');
  return {w:Math.max(1,Math.round(base.w/factor)),h:Math.max(1,Math.round(base.h/factor)),mobile:base.mobile,scale:base.scale*factor};
}
