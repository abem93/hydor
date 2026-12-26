import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {OwnedFilterStats} from './owned-filter-stats.ts';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-filter-stats-')),file=path.join(root,'stats.json');
const store=new OwnedFilterStats({file,timers:false,now:()=>Date.UTC(2026,0,2)});
const normal={s:{id:'normal'},loaderId:'first',url:'https://normal.generated.invalid/',incognito:false},priv={s:{id:'private'},loaderId:'first',url:'https://private.generated.invalid/',incognito:true};
try {
 store.record(normal,{host:'public-ad.generated.invalid',site:'normal.generated.invalid',kind:'ad',type:'script',private:false});
 store.record(priv,{host:'private-tracker.generated.invalid',site:'private.generated.invalid',kind:'tracker',type:'script',private:true});
 store.record(normal,{host:'wrong.generated.invalid',site:'other.generated.invalid',kind:'ad',type:'script',private:false});
 store.record(priv,{host:'wrong.generated.invalid',site:'private.generated.invalid',kind:'ad',type:'script',private:false});
 assert.deepEqual(store.summary().total,{ads:1,trackers:1});assert.equal(store.page(normal).ads,1);assert.equal(store.page(priv).trackers,1);assert.equal(store.page(priv).siteTotal,0);assert.equal(store.page(normal).siteTotal,1);
 assert.equal(store.page(priv).since,0,'Private page statistics must match the original desktop privacy contract');
 const privatePage=store.page(priv);assert.equal(privatePage.hosts[0].host,'private-tracker.generated.invalid');
 normal.loaderId='next';assert.equal(store.page(normal).ads,0,'A new native document starts new page counts');store.close();const saved=fs.readFileSync(file,'utf8');assert(!saved.includes('private.generated.invalid'));assert(!saved.includes('private-tracker.generated.invalid'));assert(!saved.includes('wrong.generated.invalid'));
 const restarted=new OwnedFilterStats({file,timers:false});assert.deepEqual(restarted.summary().total,{ads:1,trackers:1});assert.equal(restarted.summary().hosts.length,1);assert.equal(restarted.summary().sites.length,1);restarted.record(normal,{host:'reset.generated.invalid',site:'normal.generated.invalid',kind:'ad',type:'script',private:false});const pageBeforeReset=restarted.page(normal).ads;restarted.reset();assert.equal(restarted.page(normal).ads,pageBeforeReset,'Resetting totals preserves the current page counters, as the original desktop does');assert.equal(JSON.parse(fs.readFileSync(file,'utf8')).ads,0,'Reset is durable before returning');assert.deepEqual(restarted.summary().total,{ads:0,trackers:0});restarted.close();store.record(normal,{host:'late',site:'normal.generated.invalid',kind:'ad',type:'script',private:false});assert.deepEqual(store.summary().total,{ads:1,trackers:1});
 const coldFile=path.join(root,'before-browser/adblock/stats.json'),cold=new OwnedFilterStats({file:coldFile,timers:false});cold.reset();cold.close();for(const dir of [path.dirname(coldFile),path.dirname(path.dirname(coldFile))])assert.equal(fs.statSync(dir).mode&0o077,0,'A cold statistics reset creates private storage parents');
 const existing=path.join(root,'existing-parent');fs.mkdirSync(existing,{mode:0o755});const oldMode=fs.statSync(existing).mode&0o777;const retained=new OwnedFilterStats({file:path.join(existing,'adblock/stats.json'),timers:false});retained.reset();retained.close();assert.equal(fs.statSync(existing).mode&0o777,oldMode,'Statistics do not silently change existing directory permissions');
 console.log('PASS existing statistics persistence: private totals only, ephemeral private page hosts, native document reset, mismatched-site/private refusal, restart/reset and closed-store refusal.');
} finally {store.close();fs.rmSync(root,{recursive:true,force:true});}
