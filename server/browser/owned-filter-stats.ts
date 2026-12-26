import {createStats} from '../../desktop/adblock-stats.cjs';
import type {AdblockPage, AdblockStats, BlockedKind} from '../../shared/browser.ts';
import type {FilterBlock} from './owned-adblock-network.ts';
interface Page {doc: string; ads: number; trackers: number; hosts: Map<string, {count: number; kind: BlockedKind}>}
interface Tab {s: {id: string}; loaderId: string; url: string; incognito: boolean}
const hostOf = (url: string) => {try {return new URL(url).hostname.toLowerCase().replace(/\.$/, '').replace(/^www\./, '');} catch {return '';}};
/** Existing desktop persistence; native private status is supplied by the owning tab, never page content. */
export class OwnedFilterStats {
 private store: ReturnType<typeof createStats>;
 private pages = new WeakMap<Tab, Page>();
 private closed = false;
 constructor(options: Parameters<typeof createStats>[0]) {this.store = createStats(options);}
 private state(tab: Tab) {const doc=JSON.stringify([tab.s.id,tab.loaderId]);let page=this.pages.get(tab);if(!page||page.doc!==doc){page={doc,ads:0,trackers:0,hosts:new Map()};this.pages.set(tab,page);}return page;}
 record(tab: Tab, block: FilterBlock) {
  if(this.closed||tab.incognito!==block.private||block.site!==hostOf(tab.url))return;
  this.store.record(block);const page=this.state(tab);page[block.kind==='tracker'?'trackers':'ads']++;
  const old=page.hosts.get(block.host);page.hosts.set(block.host,{count:(old?.count??0)+1,kind:block.kind});
  if(page.hosts.size>1000){const keep=[...page.hosts].sort((a,b)=>b[1].count-a[1].count).slice(0,500);page.hosts=new Map(keep);}
 }
 page(tab: Tab): AdblockPage {const page=this.state(tab),site=hostOf(tab.url),summary=this.store.summary();return {ads:page.ads,trackers:page.trackers,hosts:[...page.hosts].sort((a,b)=>b[1].count-a[1].count||a[0].localeCompare(b[0])).slice(0,50).map(([host,value])=>({host,...value})),site,siteTotal:tab.incognito?0:this.store.siteTotal(site),since:tab.incognito?0:summary.since};}
 summary(lists?: AdblockStats['lists']) {return this.store.summary(lists);}
 forget(tab: Tab) {this.pages.delete(tab);}
 reset() {if(!this.closed){this.store.reset();this.store.flush();}}
 close() {if(this.closed)return;this.closed=true;this.pages=new WeakMap();this.store.flush();}
}
