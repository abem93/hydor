import assert from 'node:assert/strict';
import {Tab} from './tab.ts';
import type {CdpSession} from './cdp.ts';
import {ruleFor} from '../guide/api.ts';
const png=Buffer.alloc(33);Buffer.from([137,80,78,71,13,10,26,10]).copy(png);png.write('IHDR',12);png.writeUInt32BE(700,16);png.writeUInt32BE(500,20);
const owner={changed:()=>{},forget:()=>{},newId:()=>1,dialog:()=>{},opening:()=>0};
function fixture(){
 const calls:string[]=[],scripts:string[]=[];let changed=false;
 const view={w:350,h:250,scrollX:0,scrollY:20,url:'https://generated.example/',title:'Generated'};
 const session={send:async(method:string)=>{calls.push(method);if(method==='Page.getLayoutMetrics')return{cssVisualViewport:{pageX:0,pageY:20,clientWidth:350,clientHeight:250}};if(method==='Page.captureScreenshot')return{data:png.toString('base64')};throw Error('Unexpected '+method);}} as unknown as CdpSession;
 const tab=new Tab(owner,'generated-markup',session,'Generated');tab.url=view.url;tab.loaderId='generated-doc';tab.pageZoom=2;
 tab.evaluate=async(expression:string)=>{scripts.push(expression);return(expression.includes('part:')?{view:{...view},part:{selector:'#generated',tag:'button',text:'Generated',html:'<button>Generated</button>',rect:{x:5,y:10,w:30,h:15}}}:{...view}) as any;};
 const begin=()=>tab.markupSession(()=>{if(changed)throw Error('authority changed');});
 return{tab,view,calls,scripts,begin,revoke:()=>{changed=true;}};
}
const f=fixture(),m=await f.begin();assert.equal(m.begun.w,700);assert.equal(m.begun.h,500);assert.equal(m.begun.scrollY,40);assert(m.begun.picture.startsWith('data:image/png;base64,'));
assert.deepEqual((await m.pick(100,80,1))?.rect,{x:10,y:20,w:60,h:30});assert(f.scripts.at(-1)?.includes('.at(50,40,1)'));
for(const args of [[NaN,1,0],[1,Infinity,0],[-1,2,0],[700,2,0],[1,500,0],[1,2,13],[1,2,0.5],['1',2,0]]){const before=f.scripts.length;await assert.rejects(m.pick(...args as [unknown,unknown,unknown]),/Choose a point/);assert.equal(f.scripts.length,before);}
for(const change of ['navigation','session','owner','sleep','close','pending','authority','private','zoom','pane','scroll','size']){
 const f=fixture(),m=await f.begin();const before=f.scripts.length;
 if(change==='navigation')f.tab.loaderId='new-doc';if(change==='session')f.tab.s={} as CdpSession;if(change==='owner')f.tab.owner={...owner};if(change==='sleep')f.tab.asleep=true;if(change==='close')f.tab.closed=true;if(change==='pending')f.tab.navigating=true;if(change==='authority')f.revoke();if(change==='private')f.tab.incognito=true;if(change==='zoom')f.tab.pageZoom=1;if(change==='pane')f.tab.viewport={...f.tab.viewport,w:99};if(change==='scroll')f.view.scrollY++;if(change==='size')f.view.w++;
 await assert.rejects(m.pick(10,10,0),/changed|moved/);assert(f.scripts.slice(before).every(s=>!s.includes('part:')),'No point read after a stale capture');
}
{
 const f=fixture(),evaluate=f.tab.evaluate.bind(f.tab);f.tab.evaluate=async <T>(expression:string)=>{const value=await evaluate<T>(expression);f.tab.loaderId='replacement';return value;};await assert.rejects(f.begin(),/changed/);assert.equal(f.calls.length,0,'Navigation during size read prevents capture');
}
{
 const f=fixture(),m=await f.begin(),now=Date.now;try{Date.now=()=>now()+6*60_000;await assert.rejects(m.pick(10,10,0),/changed/);}finally{Date.now=now;}
}
for(const mode of ['private','opaque']){const f=fixture();if(mode==='private')f.tab.incognito=true;else f.tab.url='file:///generated';await assert.rejects(f.begin());assert.equal(f.calls.length,0);}
assert.equal(ruleFor('POST','/api/browser/browsing/tabs/generated/markup')?.level,'refuse');
console.log('PASS owned markup: bounded capture, zoom coordinates, invalid points, private/opaque refusal, document/ownership/geometry fences and agent route refusal.');
