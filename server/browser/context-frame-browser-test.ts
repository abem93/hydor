import {withPage} from './reading/page-for-tests.ts';
import {Tab} from './tab.ts';
import assert from 'node:assert/strict';
import {captureContextFrame} from './context-frame.ts';
import {contextScript} from './page-context.ts';
const result=await withPage('frame-context-probe',{'/':req=>({body:`<style>iframe{position:absolute;top:100px;width:300px;height:200px;border:0}</style><iframe style="left:20px" src="/same"></iframe><iframe style="left:400px" src="http://localhost:${req.headers.host!.split(':').pop()}/cross"></iframe>`}),'/same':'<input style="position:absolute;top:20px;left:20px;width:200px;height:40px">','/cross':'<input style="position:absolute;top:20px;left:20px;width:200px;height:40px">'},async page=>{
 const s=page.session!,root=(await s.send('Page.getFrameTree')).frameTree.frame.id;
 const tab=new Tab({newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0},root,s,await page.evaluate<string>('navigator.userAgent'));tab.url=page.url;await tab.init({w:1000,h:700});
 const end=Date.now()+10000;while(!tab.frames.size&&Date.now()<end)await new Promise(r=>setTimeout(r,50));assert(tab.frames.size,'Cross-process frame must attach');
 for(const [kind,x] of [['same',60],['cross',440]] as const){
  await s.send('Input.dispatchMouseEvent',{type:'mousePressed',x,y:140,button:'left',clickCount:1});await s.send('Input.dispatchMouseEvent',{type:'mouseReleased',x,y:140,button:'left',clickCount:1});
  let hit=await s.send('DOM.getNodeForLocation',{x,y:140,includeUserAgentShadowDOM:false});let session=s,frame=hit.frameId;
  const outer=(await s.send('DOM.describeNode',{backendNodeId:hit.backendNodeId})).node;
  if(outer.nodeName==='IFRAME'){frame=outer.frameId;session=tab.frames.get(frame)!;assert(session,'Attached frame session required');hit=await session.send('DOM.getNodeForLocation',{x:40,y:40,includeUserAgentShadowDOM:false});}
  const world=await session.send('Page.createIsolatedWorld',{frameId:frame,worldName:'generated-frame-proof',grantUniveralAccess:false});
  const focused=(await session.send('Runtime.evaluate',{contextId:world.executionContextId,expression:'document.activeElement.tagName',returnByValue:true})).result.value;assert.equal(focused,'INPUT','Native click must focus the iframe input');
  for(const keyboard of [false,true]){
   const route=await captureContextFrame(s,root,tab.frames,x/1000,140/700,keyboard,()=>{});
   const reply=await route.session.send('Runtime.evaluate',{contextId:route.world,returnByValue:true,expression:contextScript(route.x,route.y,keyboard)});
   assert.equal(reply.result.value.field,true,'Resolved iframe menu reaches the focused input');assert.equal(reply.result.value.selection,'');await route.valid();
  }
  let owns=true;const owned=await captureContextFrame(s,root,tab.frames,x/1000,140/700,false,()=>{if(!owns)throw Error('ownership revoked');});owns=false;await assert.rejects(owned.valid(),/ownership revoked/);
  const moved=await captureContextFrame(s,root,tab.frames,x/1000,140/700,false,()=>{});
  await page.evaluate(`document.querySelectorAll('iframe')[0].style.top='110px'`);await assert.rejects(moved.valid(),/frame changed/);
  await page.evaluate(`document.querySelectorAll('iframe')[0].style.top='100px'`);
  const navigated=await captureContextFrame(s,root,tab.frames,x/1000,140/700,false,()=>{});
  await session.send('Page.navigate',{url:page.url+(kind==='same'?'same':'cross'),frameId:frame}).catch(error=>{assert.match(String(error),/tab has closed|target closed|session.*closed/i,'Only expected process-swap closure may interrupt navigation');});
  await new Promise(r=>setTimeout(r,150));await assert.rejects(navigated.valid(),/frame changed/);
  const removed=await captureContextFrame(s,root,tab.frames,x/1000,140/700,false,()=>{});await page.evaluate(`document.querySelectorAll('iframe')[0].remove()`);await assert.rejects(removed.valid(),/frame changed/);

 }
});assert.notEqual(result,null);console.log('PASS real iframe routes: focused same-origin and cross-process pointer/keyboard, private metadata and movement/document fences.');
