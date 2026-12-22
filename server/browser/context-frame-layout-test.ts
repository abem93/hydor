// Actual integrated context capture on generated transformed/srcdoc frames.
import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {Tab} from './tab.ts';
const result=await withPage('frame-layout-context',{'/':'<iframe src="/child" style="position:absolute;left:150px;top:100px;width:300px;height:200px;border:7px solid;transform-origin:0 0"></iframe>','/child':'<input style="position:absolute;left:40px;top:30px;width:80px;height:40px">'},async page=>{
 const s=page.session!,root=(await s.send('Page.getFrameTree')).frameTree.frame.id,tab=new Tab({newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0},root,s,await page.evaluate<string>('navigator.userAgent'));tab.url=page.url;await tab.init({w:1000,h:700});
 const point=async(name:string)=>{
  const doc=await s.send('DOM.getDocument',{depth:-1,pierce:true});const find=(n:any):any=>n.nodeName===name?n:((n.children??[]).map(find).find(Boolean)??(n.contentDocument&&find(n.contentDocument)));const node=find(doc.root);assert(node,'Generated target must exist');const q=(await s.send('DOM.getContentQuads',{backendNodeId:node.backendNodeId})).quads[0];return {x:(q[0]+q[2]+q[4]+q[6])/4,y:(q[1]+q[3]+q[5]+q[7])/4};
 };
 for(const transform of ['none','scale(1.3,.8)','rotate(12deg) skewX(8deg)','perspective(600px) rotateY(25deg) rotateZ(8deg)']){
  await page.evaluate(`document.querySelector('iframe').style.transform=${JSON.stringify(transform)};new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))`);const p=await point('INPUT');
  for(const type of ['mousePressed','mouseReleased'])await s.send('Input.dispatchMouseEvent',{type,x:p.x,y:p.y,button:'left',clickCount:1});
  const all=await tab.pageContext(p.x/1000,p.y/700,()=>{});assert(all.field,transform+' '+JSON.stringify(all.context)+' '+await page.evaluate(`JSON.stringify({top:document.activeElement.tagName,child:document.querySelector('iframe').contentDocument.activeElement.tagName})`));await all.field.run('select-all');await all.dispose?.();
  const menu=await tab.pageContext(p.x/1000,p.y/700,()=>{});assert(menu.field,transform);await menu.valid();await menu.field.run('paste','Generated transformed field');await menu.dispose?.();
  const selected=await tab.pageContext(.5,.5,()=>{},true);assert(selected.field);await selected.field.run('select-all');await selected.dispose?.();const copied=await tab.pageContext(.5,.5,()=>{},true);assert(copied.field);assert.equal((await copied.field.run('copy')).text,'Generated transformed field');await copied.dispose?.();
 }
 const base=page.url+'expected/';const html=`<base href="${base}"><a href="child">Generated frame link</a>`;
 await page.evaluate(`document.querySelector('iframe').style.transform='none';document.querySelector('iframe').srcdoc=${JSON.stringify(html)}`);
 const end=Date.now()+5000;while(!await page.evaluate(`!!document.querySelector('iframe').contentDocument?.querySelector('a')`)&&Date.now()<end)await new Promise(r=>setTimeout(r,50));
 const p=await point('A'),link=await tab.pageContext(p.x/1000,p.y/700,()=>{});assert.equal(link.context.link,base+'child','srcdoc links use the document base URL');await link.valid();await link.dispose?.();
 for(const href of ['javascript:alert(1)','data:text/plain,generated','file:///tmp/generated','https://user:generated@example.invalid/']){await page.evaluate(`document.querySelector('iframe').contentDocument.querySelector('a').setAttribute('href',${JSON.stringify(href)})`);const refused=await tab.pageContext(p.x/1000,p.y/700,()=>{});assert.equal(refused.context.link,'','Unsafe iframe destinations remain refused');await refused.dispose?.();}
});assert.notEqual(result,null,'Actual Chromium required');console.log('PASS integrated transformed editing and srcdoc/base-relative context links.');
