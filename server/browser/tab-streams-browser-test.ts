// Actual two-tab CDP picture/input proof; all HTML, fields and data are generated on loopback.
import assert from 'node:assert/strict';
import {CdpSession} from './cdp.ts';
import {SessionBrowser,setBrowserDeps} from './session.ts';
import {Tab} from './tab.ts';
import {withPage} from './reading/page-for-tests.ts';
const page=(name:string,color:string)=>`<body style="background:${color}"><h1>${name}</h1><input id="field"></body>`;
const result=await withPage('tab-streams',{'/a':page('Alpha','#445566'),'/b':page('Bravo','#667788')},async original=>{
 assert(original.session);
 const events:any[]=[];
 setBrowserDeps({toSubscribers:(_key:string,event:unknown)=>events.push(event),broadcast:()=>{},sessions:{summary:()=>null}} as any);
 const browser=new SessionBrowser('preview:generated-tabs','/tmp',{closed:true} as any,'');browser.driver='user';
 const id=(await original.send('Page.getFrameTree')).frameTree.frame.id;
 const a=new Tab(browser,id,original.session,'Generated multi-tab test');a.url=original.url;
 const cdp=original.session.cdp;
 const {targetId}=await cdp.send('Target.createTarget',{url:new URL('/b',original.url).href});
 const {sessionId}=await cdp.send('Target.attachToTarget',{targetId,flatten:true});
 const b=new Tab(browser,targetId,new CdpSession(cdp,sessionId),'Generated multi-tab test');b.url=new URL('/b',original.url).href;
 browser.tabs=[a,b];browser.active=a;
 const wait=async(predicate:()=>boolean)=>{for(let i=0;i<300;i++){if(predicate())return;await new Promise(r=>setTimeout(r,10));}assert.fail('Generated two-tab view did not settle');};
 try{
  await a.init({w:800,h:600});await b.init({w:800,h:600});
  await browser.watch(320,240,'alpha',a.targetId);await browser.watch(640,480,'bravo',b.targetId);
  await wait(()=>[a,b].every(tab=>events.some(e=>e.data?.tab===tab.targetId&&['frame','tab-frame'].includes(e.data.type)&&e.data.data)));
  const alpha=events.find(e=>e.data?.tab===a.targetId&&e.data?.type==='frame').data;
  const bravo=events.find(e=>e.data?.tab===b.targetId&&e.data?.type==='tab-frame').data;
  assert.notEqual(alpha.data,bravo.data,'Both real pages produce distinct pixels');
  browser.setActive(b);
  await browser.pointAt(a,{x:10,y:10,act:'move'});assert.equal(browser.view().pointerTab,a.targetId,'Resting pointer state names its own tab');
  await a.evaluate(`document.querySelector('input').focus()`);
  await browser.input([{t:'text',text:'alpha-only'}],a.targetId);
  assert.equal(await a.evaluate(`document.querySelector('input').value`),'alpha-only');
  assert.equal(await b.evaluate(`document.querySelector('input').value`),'','Input in the left pane cannot follow the active right tab');
  await assert.rejects(browser.input([{t:'text',text:'wrong'}],'foreign-target'),/not open/);
  browser.driver='agent';await assert.rejects(browser.input([{t:'text',text:'denied'}],a.targetId),/Take over/);browser.driver='user';
  const send=a.s.send.bind(a.s);
  a.s.send=async(method:string,params?:object,timeout?:number)=>{const result=await send(method,params,timeout);if(method==='Input.insertText')browser.driver='agent';return result;};
  await browser.input([{t:'text',text:'-accepted'},{t:'text',text:'-refused'}],a.targetId);
  a.s.send=send;browser.driver='user';
  assert.equal(await a.evaluate(`document.querySelector('input').value`),'alpha-only-accepted','Handoff during a batch stops unsent input');
  await browser.unwatch('bravo',b.targetId);assert(!b.casting);assert(a.casting);
  a.close();await assert.rejects(browser.input([{t:'text',text:'closed'}],a.targetId),/not open/);
 }finally{await browser.close('Generated test ended');a.close();b.close();await cdp.send('Target.closeTarget',{targetId});}
});
assert.notEqual(result,null,'Real Chromium required for selected-pane acceptance');
console.log('PASS real two-tab stream/input: independent pictures, inactive-pane input targets its own real field, foreign/closed/agent refusal and independent stream cleanup.');
