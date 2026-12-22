// Real generated iframe boxes only; no external site, clipboard or user profile.
import assert from 'node:assert/strict';
import {framePoint} from './frame-point.ts';
import {withPage} from './reading/page-for-tests.ts';
const result=await withPage('frame-point',{'/':'<iframe id="frame" src="/child" style="position:absolute;left:150px;top:100px;width:300px;height:200px;border:7px solid;transform-origin:0 0"></iframe>','/child':'<input id="target" style="position:absolute;left:40px;top:30px;width:80px;height:40px">'},async page=>{
 const s=page.session!;
 for(const transform of ['none','scale(1.3,.8)','rotate(12deg) skewX(8deg)','perspective(600px) rotateY(25deg) rotateZ(8deg)']){
  await page.evaluate(`document.querySelector('iframe').style.transform=${JSON.stringify(transform)}`);
  const document=await s.send('DOM.getDocument',{depth:-1,pierce:true});
  const find=(node:any,name:string):any=>node.nodeName===name?node:((node.children??[]).map((child:any)=>find(child,name)).find(Boolean)??(node.contentDocument&&find(node.contentDocument,name)));
  const frame=find(document.root,'IFRAME'),input=find(document.root,'INPUT');assert(frame&&input,'Generated iframe and its input must be loaded');
  const content=(await s.send('DOM.getBoxModel',{backendNodeId:frame.backendNodeId})).model.content;
  const inputQuad=(await s.send('DOM.getContentQuads',{backendNodeId:input.backendNodeId})).quads[0];
  const x=(inputQuad[0]+inputQuad[2]+inputQuad[4]+inputQuad[6])/4,y=(inputQuad[1]+inputQuad[3]+inputQuad[5]+inputQuad[7])/4;
  const point=framePoint(content,x,y);assert(point,'Transformed input must map inside the frame');
  const hit=await page.evaluate<string>(`(()=>{const w=document.querySelector('iframe').contentWindow;return w.document.elementFromPoint(${point.x}*w.innerWidth,${point.y}*w.innerHeight)?.id;})()`);
  assert.equal(hit,'target','Mapped point hits the real child input for '+transform);
 }
});assert.notEqual(result,null,'Actual Chromium is required');
console.log('PASS actual iframe geometry: borders, scaling, skew/rotation and perspective map to the real child input.');
