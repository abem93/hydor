// Guide demo metadata only; native-workspace separately verifies the real owned backend channel.
export const SHOTS=[{id:'app-tauri-updates',width:1200,height:900,async take(page,ctx){
 await page.route(/\/api\/bootstrap(?:\?|$)/,async request=>{
  const url=new URL(request.url);if(url.hostname!=='127.0.0.1'||url.port==='8790')throw Error('Private guide fixture only');
  const response=await fetch(url,{headers:{cookie:request.headers.Cookie||request.headers.cookie||''}});
  if(!response.ok)throw Error('Guide fixture bootstrap failed');
  const boot=await response.json();return {json:{...boot,update:{kind:'app',channel:'fork-review',format:'dev',behind:0,checkedAt:0,auto:false,canRestart:false}}};
 });
 await page.route(/\/api\/startup(?:\?|$)/,request=>{const url=new URL(request.url);if(url.hostname!=='127.0.0.1'||url.port==='8790'||request.method!=='GET')throw Error('Read-only guide fixture only');return {json:{how:'login-item',platform:'mac',on:false,can:true}};});
 await ctx.go('/settings?s=general',{settle:1500});
 await page.waitFor("document.body.innerText.includes('Updates come from reviewed fork builds')");
 const section="[...document.querySelectorAll('section')].find(section=>section.querySelector('h3')?.textContent.trim()==='Startup and updates')";
 await page.eval(`(${section}).scrollIntoView({block:'center'})`);await page.park();
 const bounds=await page.box('js:'+section);if(!bounds||bounds.height<100)throw Error('Missing fork update group');
 return page.shot(ctx.file,{clip:{x:Math.max(0,bounds.x-16),y:Math.max(0,bounds.y-16),width:Math.min(page.size.width-bounds.x+16,bounds.width+32),height:bounds.height+32}});
}}];
