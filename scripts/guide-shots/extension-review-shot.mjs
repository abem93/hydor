// Generated visual demo only. Native extension behavior has its own packaged acceptance fixture.
import {browsingView} from './demo.mjs';
export const SHOTS=[{id:'web-extension-review',width:1180,height:1000,async take(page,ctx){
 const view=browsingView();view.driver='user';view.engine='chrome';view.groups=[];view.tabs=view.tabs.slice(0,1);delete view.busy;delete view.pointer;
 await page.initScript("window.hydorDesktop={browserMode:'streamed'};");
 await page.route(/\/api\/browser\/(sessions\/browsing(\/watch)?|browsing\/open)(\?|$)/,async()=>({json:{view,options:{},ok:true}}));
 const extension={id:'a'.repeat(32),name:'QA page helper',version:'1.0',source:'folder',enabled:true,agents:true,pinned:false,agentsApproved:false,agentsActive:false,installedAt:Date.now()};
 await page.route(/\/api\/browser\/extensions(\?|$)/,async()=>({json:{extensions:[extension],sources:[],runs:true,reviewRequired:true}}));
 await page.route(/\/api\/browser\/extensions\/reviews\/prepare$/,async()=>({json:{token:'b'.repeat(64),name:extension.name,version:'1.0',identityChanged:true,permissions:{required:['storage'],hosts:['http://localhost:3000/*'],contentScripts:['http://localhost:3000/*']}}}));
 await ctx.go('/browser?panel=extensions',{settle:1400});
 await page.waitFor(`!!document.querySelector('section[aria-label="Extensions"]')`);
 await page.click(`js:[...document.querySelectorAll('section[aria-label="Extensions"] button')].find(e=>e.textContent.trim()==="Review access")`,{wait:400});
 await page.waitFor(`!!document.querySelector('section[aria-label="Extension access review"] button[aria-label="Also in agents’ browsers"]')`);
 await page.park();const rect=await page.box('section[aria-label="Extensions"]');if(!rect||rect.width<300)throw Error('Review panel did not lay out');
 return page.shot(ctx.file,{clip:{x:Math.floor(rect.x),y:Math.floor(rect.y),width:Math.ceil(rect.width),height:Math.ceil(rect.height)}});
}}];
