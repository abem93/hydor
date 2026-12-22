import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {SessionBrowser,setBrowserDeps} from './session.ts';
import {Tab} from './tab.ts';
const result=await withPage('frame-input-activation',{'/':req=>({body:`<iframe style="position:fixed;left:20px;top:440px;width:240px;height:50px;border:0" src="http://localhost:${req.headers.host!.split(':').pop()}/child"></iframe>`}),'/child':'<textarea style="position:absolute;left:5px;top:5px;width:200px;height:30px"></textarea>'},async page=>{
 const s=page.session!,root=(await s.send('Page.getFrameTree')).frameTree.frame.id;
 setBrowserDeps({toSubscribers:()=>{},broadcast:()=>{},sessions:{summary:()=>null}} as any);
 const browser=new SessionBrowser('preview:generated-frame-input','/tmp',{closed:true} as any,'');browser.driver='user';
 const tab=new Tab(browser,root,s,await page.evaluate<string>('navigator.userAgent'));browser.tabs=[tab];browser.active=tab;tab.url=page.url;await tab.init({w:700,h:500});
 await s.send('Emulation.setFocusEmulationEnabled',{enabled:false});
 const end=Date.now()+10000;while(!tab.frames.size&&Date.now()<end)await new Promise(r=>setTimeout(r,50));assert.equal(tab.frames.size,1);
 const child=[...tab.frames.values()][0];
 const click=async()=>{await s.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:70,y:450,button:'none',buttons:0});await s.send('Input.dispatchMouseEvent',{type:'mousePressed',x:70,y:450,button:'left',buttons:0,clickCount:1});await s.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:70,y:450,button:'left',buttons:0,clickCount:1});return (await child.send('Runtime.evaluate',{expression:'({active:document.activeElement.tagName,focus:document.hasFocus(),visible:document.visibilityState})',returnByValue:true})).result.value;};
 const other=await s.cdp.send('Target.createTarget',{url:'about:blank'});
 try{
 assert.deepEqual(await click(),{active:'BODY',focus:false,visible:'hidden'},'Raw input reproduces the background iframe focus failure');
 await browser.input([{t:'mouse',type:'move',x:.1,y:.9},{t:'mouse',type:'down',x:.1,y:.9,button:'left',clicks:1},{t:'mouse',type:'up',x:.1,y:.9,button:'left',clicks:1}],tab.targetId);
 const state=(await child.send('Runtime.evaluate',{expression:'({active:document.activeElement.tagName,focus:document.hasFocus(),visible:document.visibilityState})',returnByValue:true})).result.value;
 assert.deepEqual(state,{active:'TEXTAREA',focus:true,visible:'visible'},'Controlled stream input activates the intended iframe tab');
 const send=s.send.bind(s);let dispatched=0;
 s.send=async(method:string,params?:object,timeout?:number)=>{if(method==='Input.insertText')dispatched++;const result=await send(method,params,timeout);if(method==='Page.bringToFront')browser.driver='agent';return result;};
 try{await browser.input([{t:'text',text:'must not be sent'}],tab.targetId);assert.equal(dispatched,0,'Ownership loss during activation stops input');}
 finally{s.send=send;browser.driver='user';}
 s.send=async(method:string,params?:object,timeout?:number)=>{if(method==='Page.bringToFront')throw Error('Generated activation refusal');if(method==='Input.insertText')dispatched++;return send(method,params,timeout);};
 try{await assert.rejects(browser.input([{t:'text',text:'must not be sent'}],tab.targetId),/Generated activation refusal/);assert.equal(dispatched,0,'Activation failure never sends input');}
 finally{s.send=send;}
 const capture=await tab.pageContext(.1,.9,()=>{});assert(capture.field&&capture.context.editing?.writable);await capture.dispose?.();
 }finally{await browser.close('Generated frame input test ended');tab.close();await s.cdp.send('Target.closeTarget',{targetId:other.targetId});}
});assert.notEqual(result,null);
console.log('PASS real background iframe input: reproduced raw-input failure, intended-tab activation, native focus and editable context.');
