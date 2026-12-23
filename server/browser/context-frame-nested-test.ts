// Generated loopback origins only; no production site, agent or clipboard.
import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {Tab} from './tab.ts';
const result=await withPage('nested-context',{
 '/':req=>({body:`<iframe src="http://localhost:${req.headers.host!.split(':').pop()}/outer" style="position:absolute;left:20px;top:100px;width:600px;height:400px;border:0"></iframe>`}),
 '/outer':req=>({body:`<iframe src="http://127.0.0.1:${req.headers.host!.split(':').pop()}/leaf" style="position:absolute;left:30px;top:40px;width:300px;height:200px;border:0"></iframe>`}),
 '/leaf':'<input style="position:absolute;left:20px;top:20px;width:160px;height:40px">',
},async page=>{
 const s=page.session!,frame=(await s.send('Page.getFrameTree')).frameTree.frame.id;
 const tab=new Tab({newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0},frame,s,await page.evaluate<string>('navigator.userAgent'));tab.url=page.url;await tab.init({w:1000,h:700});
 const end=Date.now()+5000;while(tab.frames.size<2&&Date.now()<end)await new Promise(r=>setTimeout(r,50));assert.equal(tab.frames.size,2,'Both nested cross-process frames must attach without password configuration');
 await page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
 const focusBy=Date.now()+5000;let focused=false;
 while(!focused&&Date.now()<focusBy){
  await s.send('Input.dispatchMouseEvent',{type:'mousePressed',x:80,y:170,button:'left',clickCount:1});await s.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:80,y:170,button:'left',clickCount:1});
  for(const frameSession of tab.frames.values()){
   const r=await frameSession.send('Runtime.evaluate',{returnByValue:true,expression:"location.pathname==='/leaf'&&document.hasFocus()&&document.activeElement===document.querySelector('input')"});
   focused ||= r.result?.value===true;
  }
  if(!focused)await new Promise(r=>setTimeout(r,50));
 }
 assert(focused,'The generated nested input must receive pointer focus before opening its menu');
 const menu=await tab.pageContext(.08,170/700,()=>{});assert(menu.field&&menu.context.editing?.writable);await menu.valid();await menu.field.run('paste','Generated nested private');await menu.dispose?.();
 const selected=await tab.pageContext(.5,.5,()=>{},true);assert(selected.field);await selected.field.run('select-all');await selected.dispose?.();const copied=await tab.pageContext(.5,.5,()=>{},true);assert(copied.field);assert.equal((await copied.field.run('copy')).text,'Generated nested private');await copied.dispose?.();
 assert(!(await tab.snapshot(8000)).outline.body.includes('Generated nested private'),'Nested values stay out of agent outlines');
});assert.notEqual(result,null,'Actual Chromium required');console.log('PASS actual nested cross-process context: recursive attachment, pointer/keyboard edits and private outlines.');
