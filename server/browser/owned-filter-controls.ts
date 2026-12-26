// The native private channel alone calls these operations. No HTTP route exposes personal filter data.
import fs from 'node:fs';
import path from 'node:path';
import type {DB} from '../db.ts';
import {config} from '../config.ts';
import {HttpError} from '../auth.ts';
import {BROWSING_KEY,BROWSING_PROFILE,type AdblockStats,type AdblockPage,type BrowsingPrefs} from '../../shared/browser.ts';
import {OwnedFilterStats} from './owned-filter-stats.ts';
import {OwnedFilterLifecycle} from './owned-filter-lifecycle.ts';
import type {OwnedAdblockOptions} from './owned-adblock-engine.ts';
import type {Tab,TabOwner} from './tab.ts';
interface Host {
 closed:boolean;ownedZoom:boolean;profile:string;
 ownedFilterStatus():AdblockStats['lists']|undefined;
 ownedFilterSummary():AdblockStats|undefined;
 ownedFilterPage(tab:Tab):AdblockPage|undefined;
 resetOwnedFilterStats():boolean;
 updateOwnedFilterLists():Promise<boolean>;
}
export interface FilterControlBrowser extends TabOwner {key:string;closed:boolean;driver:string;tabs:Tab[];chromium:Host}
type Prefs=Pick<BrowsingPrefs,'adblock'|'cookieBanners'|'adLists'>;
const services=new WeakMap<DB,OwnedFilterControls>();
const emptyLists=():AdblockStats['lists']=>({updatedAt:null,rules:0,ids:[],updating:false});
const exact=(v:unknown,names:string[]):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===names.length&&names.every(key=>Object.hasOwn(v,key));
export function requireFilterDesktop(){
 if(process.env.HYDOR_DESKTOP_FLAVOR!=='tauri'||process.env.HYDOR_DESKTOP!=='mac'||process.env.HYDOR_OWNED_BROWSER!=='streamed'||process.connected!==true)throw new HttpError(409,'Filtering controls require the owned Tauri app');
}
export class OwnedFilterControls {
 private options:OwnedAdblockOptions;
 private host?:Host;
 private lists=emptyLists();
 private updating?:Promise<boolean>;
 constructor(private prefs:()=>Prefs,options:OwnedAdblockOptions={dir:path.join(config.dataDir,'browser/adblock')}){this.options=options;this.loadListMetadata();}
 private loadListMetadata(){try{
  const file=path.join(this.options.dir,'engine.json');if(fs.statSync(file).size>2*1024*1024)return;
  const value=JSON.parse(fs.readFileSync(file,'utf8'));
  if(Number.isSafeInteger(value.rules)&&value.rules>=0&&Array.isArray(value.ids)&&value.ids.length<=128&&value.ids.every((id:unknown)=>typeof id==='string'&&/^[a-z0-9-]{1,128}$/.test(id))&&(value.updatedAt===null||Number.isSafeInteger(value.updatedAt)&&value.updatedAt>=0))this.lists={updatedAt:value.updatedAt,rules:value.rules,ids:[...value.ids],updating:false};
 }catch{}}
 attach(host:Host,options:OwnedAdblockOptions):Promise<boolean>|undefined{
  if(!host.ownedZoom||host.profile!==BROWSING_PROFILE||this.host&&!this.host.closed&&this.host!==host)throw new HttpError(409,'The owned filter host changed');
  const wait=this.updating;this.host=host;this.options=options;this.lists=emptyLists();this.loadListMetadata();return wait;
 }
 release(host:Host){if(this.host===host){const lists=host.ownedFilterStatus();if(lists)this.lists={...lists,ids:[...lists.ids],updating:false};}}
 private active(){const host=this.host;return host&&!host.closed&&host.ownedZoom&&host.profile===BROWSING_PROFILE?host:undefined;}
 private idle(){return new OwnedFilterStats({file:path.join(this.options.dir,'stats.json'),timers:false,now:this.options.now});}
 summary():AdblockStats{
  const live=this.active()?.ownedFilterSummary();if(live)return live;
  const store=this.idle();try{return store.summary({...this.lists,updating:!!this.updating});}finally{store.close();}
 }
 private reset(){const host=this.active();if(host)return host.resetOwnedFilterStats();const store=this.idle();try{store.reset();return true;}finally{store.close();}}
 private update():Promise<boolean>{
  if(this.updating)return this.updating;
  const host=this.active();
  const operation=host?host.updateOwnedFilterLists():(async()=>{const source=new OwnedFilterLifecycle(this.options,this.prefs,async engine=>{this.lists=engine.status();});try{const ready=await source.refresh(true);return ready&&source.source.confirmedUpdate();}finally{this.lists={...source.source.status(),updating:false};await source.close();}})();
  this.updating=operation;void operation.then(()=>{if(this.updating===operation)this.updating=undefined;},()=>{if(this.updating===operation)this.updating=undefined;});return operation;
 }
 async action(op:unknown,fields:unknown,browser?:FilterControlBrowser):Promise<Record<string,unknown>>{
  requireFilterDesktop();
  if(op==='page'&&exact(fields,['target'])&&typeof fields.target==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(fields.target)){
   const host=this.active(),tab=browser?.tabs.find(tab=>tab.targetId===fields.target);
   if(!host||!browser||browser.closed||browser.key!==BROWSING_KEY||browser.driver!=='user'||browser.chromium!==host||!tab||tab.owner!==browser||tab.closed||tab.asleep||tab.navigating)throw new HttpError(409,'Choose a personal browser tab you are driving');
   return {page:host.ownedFilterPage(tab)??null};
  }
  if(!exact(fields,[]))throw new HttpError(400,'Invalid filtering fields');
  if(op==='stats')return {stats:this.summary()};
  if(op==='reset')return {ok:this.reset()};
  if(op==='update')return {ok:await this.update()};
  throw new HttpError(400,'Unknown filtering operation');
 }
}
export function ownedFilterControls(db:DB,prefs:()=>Prefs):OwnedFilterControls{
 let service=services.get(db);if(!service){service=new OwnedFilterControls(prefs);services.set(db,service);}return service;
}
