// Guide illustration with generated metadata only. native-vault-ui separately tests the actual private channel.
export const SHOTS=[{id:'connections-tauri-vault',width:1200,height:900,async take(page,ctx){
 await page.initScript('window.hydorDesktop={vault:Object.freeze({})};');
 await page.route(/\/api\/browser\/browsing\/passwords\/vault(?:\?|$)/,request=>{
  const url=new URL(request.url);if(url.hostname!=='127.0.0.1'||url.port==='8790'||request.method!=='GET')throw Error('Read-only private guide fixture only');
  return {json:{mode:'sealed',store:'keychain',canSeal:true,switch:'on',recovery:'current',recoveryAt:Date.UTC(2026,11,17,12)}};
 });
 await ctx.go('/settings?s=browser',{settle:1500});
 const section="[...document.querySelectorAll('section')].find(section=>section.querySelector('h3')?.textContent.trim()==='Recovery key')";
 await page.waitFor('!!('+section+')');await page.eval(`(${section}).scrollIntoView({block:'center'})`);await page.park();
 const bounds=await page.box('js:'+section);if(!bounds||bounds.height<100)throw Error('Missing recovery settings group');
 return page.shot(ctx.file,{clip:{x:Math.max(0,bounds.x-16),y:Math.max(0,bounds.y-16),width:Math.min(page.size.width-bounds.x+16,bounds.width+32),height:bounds.height+32}});
}}];
