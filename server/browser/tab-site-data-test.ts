import assert from 'node:assert/strict';
import {Tab} from './tab.ts';
import type {CdpSession} from './cdp.ts';
const owner={changed:()=>{},forget:()=>{},newId:()=>1,dialog:()=>{},opening:()=>0};
for(const change of ['navigation','owner','session','sleep','close','navigating','authority']){
 const calls:string[]=[];let resolve!:(value:unknown)=>void,allowed=true;
 const session={send:async(method:string)=>{calls.push(method);return new Promise(r=>{resolve=r;});}} as unknown as CdpSession;
 const tab=new Tab(owner,'generated-site',session,'Generated');tab.url='https://generated.example/';tab.loaderId='generated-doc';
 const exporting=tab.clearSiteData(()=>{if(!allowed)throw Error('authority changed');});
 await Promise.resolve();assert.equal(calls[0],'Page.getFrameTree');
 if(change==='navigation')tab.loaderId='new-doc';if(change==='owner')tab.owner={...owner};if(change==='session')tab.s={} as CdpSession;if(change==='sleep')tab.asleep=true;if(change==='close')tab.closed=true;if(change==='navigating')tab.navigating=true;if(change==='authority')allowed=false;
 resolve({frameTree:{frame:{id:'generated-frame',loaderId:'generated-doc',url:tab.url}}});
 await assert.rejects(exporting,/changed/);assert.deepEqual(calls,['Page.getFrameTree'],'No cookie or storage command may follow a changed tab');
}
console.log('PASS tab site-data fencing: navigation, owner/session replacement, sleep, closure, pending navigation and authority changes.');
