import assert from 'node:assert/strict';
import {Tab} from './tab.ts';
import type {CdpSession} from './cdp.ts';
const owner={changed:()=>{},forget:()=>{},newId:()=>1,dialog:()=>{},opening:()=>0};
for(const change of ['navigation','owner','session','sleep','close','navigating','authority']){
 const calls:string[]=[];let resolve!:(value:unknown)=>void,allowed=true;
 const session={send:async(method:string)=>{calls.push(method);return new Promise(r=>{resolve=r;});}} as unknown as CdpSession;
 const tab=new Tab(owner,'generated-export',session,'Generated');tab.url='https://generated.example/';tab.loaderId='generated-doc';
 const exporting=tab.exportPage('visible',()=>{if(!allowed)throw Error('authority changed');});
 await Promise.resolve();assert.equal(calls[0],'Page.getLayoutMetrics');
 if(change==='navigation')tab.loaderId='new-doc';if(change==='owner')tab.owner={...owner};if(change==='session')tab.s={} as CdpSession;if(change==='sleep')tab.asleep=true;if(change==='close')tab.closed=true;if(change==='navigating')tab.navigating=true;if(change==='authority')allowed=false;
 resolve({cssVisualViewport:{pageX:0,pageY:0,clientWidth:700,clientHeight:500}});
 await assert.rejects(exporting,/changed/);assert.deepEqual(calls,['Page.getLayoutMetrics'],'No image from a changed tab may be requested or published');
}
console.log('PASS tab export fencing: navigation, owner/session replacement, sleep, closure, pending navigation and authority changes.');
