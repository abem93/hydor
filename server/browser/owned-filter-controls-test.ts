// Generated service controls only: no native UI, real user data, provider or Keychain.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {OwnedFilterControls,type FilterControlBrowser} from './owned-filter-controls.ts';
import {OwnedFilterStats} from './owned-filter-stats.ts';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-filter-control-'));
const saved=Object.fromEntries(['HYDOR_DESKTOP_FLAVOR','HYDOR_DESKTOP','HYDOR_OWNED_BROWSER'].map(key=>[key,process.env[key]])),connected=Object.getOwnPropertyDescriptor(process,'connected');
Object.assign(process.env,{HYDOR_DESKTOP_FLAVOR:'tauri',HYDOR_DESKTOP:'mac',HYDOR_OWNED_BROWSER:'streamed'});Object.defineProperty(process,'connected',{configurable:true,value:true});
const prefs=()=>({adblock:false,cookieBanners:true,adLists:[]});
try{
 const options={dir,fetch:(async()=>{throw Error('No external fetch');})as typeof fetch};
 const service=new OwnedFilterControls(prefs,options);
 assert.equal((await service.action('stats',{})).stats!==null,true,'Statistics metadata needs no browser process');
 const stats=new OwnedFilterStats({file:path.join(dir,'stats.json'),timers:false}),tab={targetId:'generated-tab',s:{id:'generated'},loaderId:'one',url:'https://generated.invalid',incognito:true,closed:false,asleep:false,navigating:false}as any;
 stats.record(tab,{host:'private.generated.invalid',site:'generated.invalid',kind:'ad',type:'script',private:true});
 const host={closed:false,ownedZoom:true,profile:'browsing',ownedFilterStatus:()=>({updatedAt:1,rules:2,ids:['easylist'],updating:false}),ownedFilterSummary:()=>stats.summary(),ownedFilterPage:()=>stats.page(tab),resetOwnedFilterStats:()=>{stats.reset();return true;},updateOwnedFilterLists:async()=>true};
 const browser={key:'browsing',closed:false,driver:'user',tabs:[tab],chromium:host}as unknown as FilterControlBrowser;tab.owner=browser;
 service.attach(host,options);const page=(await service.action('page',{target:'generated-tab'},browser)).page as {since:number;siteTotal:number};assert.equal(page.since,0);assert.equal(page.siteTotal,0);
 for(const fields of [{target:'foreign'},{target:'generated-tab',method:'Runtime.evaluate'}])await assert.rejects(service.action('page',fields,browser));
 browser.driver='agent';await assert.rejects(service.action('page',{target:'generated-tab'},browser));browser.driver='user';assert.deepEqual(await service.action('update',{}),{ok:true});
 assert.deepEqual(await service.action('reset',{}),{ok:true});assert.equal(stats.page(tab).ads,1);stats.close();service.release(host);host.closed=true;
 assert.equal(((await service.action('stats',{})).stats as {total:{ads:number}}).total.ads,0,'Closed-host metadata comes from durable statistics');
 assert.deepEqual(await service.action('reset',{}),{ok:true});assert.deepEqual(await service.action('update',{}),{ok:false});
 delete process.env.HYDOR_OWNED_BROWSER;for(const op of ['stats','reset','update'])await assert.rejects(service.action(op,{}));
 console.log('PASS private filtering service: idle metadata, durable reset, retained page counts, closed-host reads, private since/site total zero, exact personal ownership, no raw fields and headless refusal.');
}finally{for(const[key,value]of Object.entries(saved)){if(value===undefined)delete process.env[key];else process.env[key]=value;}if(connected)Object.defineProperty(process,'connected',connected);else Reflect.deleteProperty(process,'connected');fs.rmSync(dir,{recursive:true,force:true});}
