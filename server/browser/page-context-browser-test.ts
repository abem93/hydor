// Generated loopback HTML and an isolated Chromium world only; never real profiles or external sites.
import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {Tab} from './tab.ts';
const result=await withPage('context-menu',{'/':`<title>Generated menu</title><style>body{margin:0;height:2000px}a,img,input,span{position:fixed;left:10px;width:300px;height:40px}a{top:10px}img{top:70px}input{top:130px}span{top:190px}</style><a href="/destination">Generated link</a><img src="/pixel"><input type="password" value="generated-secret"><span id="words">Generated selected words</span><script>window.getSelection=()=> 'PAGE_OVERRIDE';</script>`,'/destination':'Generated destination','/pixel':()=>({type:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"/>'})},async page=>{
 const s=page.session!;const frame=(await s.send('Page.getFrameTree')).frameTree.frame.id;
 const world=(await s.send('Page.createIsolatedWorld',{frameId:frame,worldName:'generated-context',grantUniveralAccess:false})).executionContextId;
 const owner={newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0};const tab=new Tab(owner,'generated-context',s,'');tab.url=page.url;tab.loaderId='generated-a';Object.assign(tab,{liveId:frame});
 tab.evaluate=async<T>(expression:string)=>{const r=await s.send('Runtime.evaluate',{expression,contextId:world,returnByValue:true,awaitPromise:true});assert(!r.exceptionDetails);return r.result.value as T;};
 const at=(y:number)=>tab.pageContext(0.03,y/700,()=>{if(tab.owner!==owner)throw Error('ownership changed');});
 const link=await at(25);assert(link.context.link.endsWith('/destination'));assert.equal(link.context.selection,'');assert(!JSON.stringify(link.context).includes('PAGE_OVERRIDE'));await link.valid();
 await tab.evaluate(`document.querySelector('a').focus()`);const keyboard=await tab.pageContext(0.5,0.5,()=>{},true);assert(keyboard.context.link.endsWith('/destination'),'Keyboard menu follows the focused page element');await tab.evaluate(`document.querySelector('a').blur()`);
 const image=await at(85);assert(image.context.image.endsWith('/pixel'));assert.equal(image.context.link,'','An absent link must not resolve to the current page');
 await tab.evaluate(`document.querySelector('input').focus();document.querySelector('input').select()`);const secret=await at(145);assert.equal(secret.context.selection,'');assert(!JSON.stringify(secret.context).includes('generated-secret'));
 assert.equal(secret.context.editing?.copy,false);assert(secret.field);await assert.rejects(secret.field.run('copy'),/field changed/);await secret.dispose?.();
 await tab.evaluate(`document.querySelector('input').type='text';document.querySelector('input').value='Generated editable';document.querySelector('input').select()`);const editable=await at(145);assert.equal(editable.context.editing?.copy,true);assert(!JSON.stringify(editable.context).includes('Generated editable'));assert.equal((await editable.field!.run('copy')).text,'Generated editable');await editable.dispose?.();
 const pasteContext=await at(145);await pasteContext.field!.run('paste','Generated edit through Tab');await pasteContext.dispose?.();assert.equal(await tab.evaluate(`document.querySelector('input').value`),'Generated edit through Tab');assert(tab.userTyped.size>0);
 await tab.evaluate(`document.querySelector('input').blur();const range=document.createRange();range.selectNodeContents(document.querySelector('#words'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);`);
 const text=await at(205);assert.equal(text.context.selection,'Generated selected words');
 for(const href of ['javascript:alert(1)','data:text/plain,generated','file:///tmp/generated','https://user:generated@example.invalid/']){await tab.evaluate(`document.querySelector('a').setAttribute('href',${JSON.stringify(href)})`);assert.equal((await at(25)).context.link,'');}
 const moved=await at(205);await tab.evaluate('scrollTo(0,100)');await assert.rejects(moved.valid(),/page moved/);
 const replaced=await at(205);tab.loaderId='generated-b';await assert.rejects(replaced.valid(),/page changed/);
 const handed=await at(205);tab.owner={...owner};await assert.rejects(handed.valid(),/ownership changed/);
});
assert.notEqual(result,null,'Real Chromium required');console.log('PASS actual isolated-world menu reads: links/images/selection, password-value redaction, main-world tamper isolation, forbidden URLs and scroll/document/ownership fences.');
