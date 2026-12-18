// Actual Chromium reflow, raster size and input at zoom; no external sites or profiles.
import assert from 'node:assert/strict';
import {Tab} from './tab.ts';
import {SessionBrowser,setBrowserDeps} from './session.ts';
import {withPage} from './reading/page-for-tests.ts';
let factor=1;
const result=await withPage('page-zoom',{'/':'<style>body{margin:0}#box{width:50vw;height:40px}input{display:block;width:100px;height:40px}</style><div id="box">Generated</div><input id="field">'},async original=>{
 assert(original.session);const frame=(await original.send('Page.getFrameTree')).frameTree.frame.id;
 setBrowserDeps({toSubscribers:()=>{},broadcast:()=>{},sessions:{summary:()=>null}} as any);
 const owner=new SessionBrowser('preview:generated-zoom','/tmp',{closed:true,close:async()=>{}} as any,'');owner.driver='user';owner.zoomFactor=()=>factor;
 const tab=new Tab(owner,frame,original.session,'Generated zoom');owner.tabs=[tab];owner.active=tab;
 try{
  await tab.init({w:800,h:600,scale:2});
  const read=()=>tab.evaluate<{width:number;dpr:number;box:number;css:string}>(`({width:innerWidth,dpr:devicePixelRatio,box:document.querySelector('#box').getBoundingClientRect().width,css:document.documentElement.style.zoom})`);
  assert.deepEqual(await read(),{width:800,dpr:2,box:400,css:''});
  factor=2;await tab.refreshZoom();assert.deepEqual(await read(),{width:400,dpr:4,box:200,css:''});
  const png=Buffer.from(await tab.screenshot({format:'png'}),'base64');assert.equal(png.readUInt32BE(16),1600);assert.equal(png.readUInt32BE(20),1200);
  await owner.input([{t:'mouse',type:'down',x:30/400,y:60/300,button:'left',clicks:1},{t:'mouse',type:'up',x:30/400,y:60/300,button:'left',clicks:1},{t:'text',text:'generated-zoom-input'}],tab.targetId);
  assert.equal(await tab.evaluate(`document.querySelector('input').value`),'generated-zoom-input','Input uses the effective CSS viewport');
  await tab.setViewport(1000,700,false,2);assert.equal((await read()).width,500);
  factor=0.5;await tab.refreshZoom();assert.equal((await read()).width,2000);assert.equal((await read()).dpr,1);
  factor=1;await tab.refreshZoom();assert.equal((await read()).width,1000);assert.equal(tab.paneViewport.w,1000);
  factor=5;await tab.setViewport(800,600,false,3);assert.equal((await read()).width,160);assert.equal((await read()).dpr,15);
 }finally{await owner.close('Generated zoom test ended');tab.close();}
});
assert.notEqual(result,null,'Real Chromium required for zoom acceptance');
console.log('PASS actual Chromium layout zoom: reflow, DPR, unchanged physical raster, native input, resize/reset and no page DOM rewrite.');
