import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {AD_FILTER_LISTS} from '../../shared/browser.ts';
import {RESOURCES_URL} from '../../desktop/adblock-lists.cjs';
import {OwnedFilterLifecycle} from './owned-filter-lifecycle.ts';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-filter-lifecycle-'));
const known=new Set(AD_FILTER_LISTS.flatMap(list=>list.urls));known.add(RESOURCES_URL);
let prefs={adblock:true,cookieBanners:true,adLists:[] as string[]},calls=0,offline=false,hold=false,began!:()=>void;
const fetcher:typeof fetch=async(input,init={})=>{assert(known.has(String(input)));calls++;if(hold){hold=false;began();await new Promise<never>((_,reject)=>init.signal!.addEventListener('abort',()=>reject(init.signal!.reason),{once:true}));}if(offline)throw Error('Generated offline network');return new Response(String(input)===RESOURCES_URL?JSON.stringify({scriptlets:[],redirects:[]}):'! Expires: 4 days\nexample.generated.invalid##.bait\n');};
const lives:OwnedFilterLifecycle[]=[];
const make=(dir:string)=>{const published:{engine:unknown;ids:string[]}[]=[];const lifecycle=new OwnedFilterLifecycle({dir:path.join(root,dir),fetch:fetcher},()=>prefs,async source=>{published.push({engine:source.engine,ids:source.status().ids});});lives.push(lifecycle);return {lifecycle,published};};
try {
 const first=make('main');assert(await first.lifecycle.refresh());assert.equal(first.published[0].engine,null);assert(first.published.at(-1)!.engine);const snapshot=first.lifecycle.source.engine,downloads=calls;
 assert(await first.lifecycle.refresh());assert.equal(calls,downloads);assert.equal(first.lifecycle.source.engine,snapshot);
 prefs={...prefs,adblock:false};assert.equal(await first.lifecycle.refresh(),false);assert.equal(first.published.at(-1)!.engine,null);assert.equal(calls,downloads);
 prefs={...prefs,adblock:true,cookieBanners:false};assert(await first.lifecycle.refresh());assert(!first.lifecycle.source.status().ids.includes('easylist-cookies'));await first.lifecycle.close();
 offline=true;const beforeRestart=calls,restarted=make('main');assert(await restarted.lifecycle.refresh());assert.equal(calls,beforeRestart,'Restart publishes the matching cached engine without a download');await restarted.lifecycle.close();
 offline=false;prefs={...prefs,cookieBanners:true};const pending=make('cancel');hold=true;const started=new Promise<void>(resolve=>{began=resolve;});const updating=pending.lifecycle.refresh();await started;prefs={...prefs,adblock:false};assert.equal(await pending.lifecycle.refresh(),false);assert.equal(await updating,false);assert.equal(pending.lifecycle.source.engine,null);assert(!fs.existsSync(path.join(root,'cancel','engine.bin')));await pending.lifecycle.close();
 prefs={...prefs,adblock:true};const closing=make('closing');hold=true;const closeStarted=new Promise<void>(resolve=>{began=resolve;});const work=closing.lifecycle.refresh();await closeStarted;const notifications=closing.published.length;const close=closing.lifecycle.close();assert.equal(closing.lifecycle.close(),close);await close;assert.equal(await work,false);assert.equal(closing.published.length,notifications,'Close cannot publish a later engine');assert.equal(await closing.lifecycle.refresh(),false);assert.equal(closing.lifecycle.source.engine,null);
 console.log('PASS owned filter lifecycle: pre/post publication, unchanged identity, disabled no-download state, list selection, offline cache restart, cancellation and quiescent close.');
} finally {await Promise.all(lives.map(lifecycle=>lifecycle.close()));fs.rmSync(root,{recursive:true,force:true});}
