// Guide demo data, not evidence of a native picker or a real website upload.
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const source=process.env.HYDOR_GUIDE_SOURCE||path.resolve(import.meta.dirname,'../..');
const {browsingView}=await import(pathToFileURL(path.join(source,'scripts/guide-shots/demo.mjs')).href);
export const SHOTS=[{id:'web-file-picker',width:1100,height:760,async take(page,ctx){
 const session=ctx.sessions.checkout;if(!session)throw Error('Missing generated checkout session');
 const view=browsingView();view.key=session.key;view.driver='user';view.engine='chrome';view.busy=undefined;view.asks=[];view.groups=[];delete view.pointer;
 view.tabs=[{...view.tabs[0],active:true,title:'Upload QA evidence',url:'http://localhost:3000/qa-upload',group:undefined,fileChoice:{id:'generated-guide-choice',multiple:true,directory:false,accept:'.png,.txt',url:'http://localhost:3000/qa-upload'}}];
 await page.route(/\/api\/browser\/sessions\/[^/?]+(\/(watch|fit|open))?(\?|$)/,async()=>({json:{view,options:{},ok:true}}));
 await ctx.go('/s/'+encodeURIComponent(session.key),{settle:1500});
 const pane='aside[aria-label="Session workspace"]';await page.waitFor('!!document.querySelector('+JSON.stringify(pane)+')');
 await page.eval(`(()=>{const pane=document.querySelector(${JSON.stringify(pane)});[...pane.querySelectorAll('button')].find(button=>button.textContent.trim()==='Browser')?.click();})()`);
 const picker=pane+' [role="group"][aria-label="Files for this page"]';
 await page.waitFor('!!document.querySelector('+JSON.stringify(picker)+')');await page.park();
 const rect=await page.box(picker);if(!rect||rect.width<260||rect.height<70)throw Error('Guide picker did not lay out');
 const clip={x:Math.max(0,Math.floor(rect.x)-12),y:Math.max(0,Math.floor(rect.y)-12),width:Math.min(page.size.width-Math.max(0,Math.floor(rect.x)-12),Math.ceil(rect.width)+24),height:Math.min(page.size.height-Math.max(0,Math.floor(rect.y)-12),Math.ceil(rect.height)+24)};
 return page.shot(ctx.file,{clip});
}}];
