// Actual streamed menu in a scratch Tauri window; all pages and media state are generated.
(async()=>{
 const fixture=__FIXTURES__,result={};if(window.__mediaProofRunning)return;window.__mediaProofRunning=true;
 const assert=(value,label)=>{if(!value)throw Error(label);};
 const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,waiting:label};const until=Date.now()+30000;while(Date.now()<until){const value=await fn();if(value)return value;await new Promise(r=>setTimeout(r,75));}throw Error('Timeout: '+label);};
 const call=async(path,body,method=body===undefined?'GET':'POST')=>{const response=await fetch(path,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,path+': '+response.status);return response.json();};
 try{
  assert(/HydorTauri/.test(navigator.userAgent),'Actual Tauri identity');await wait(()=>fetch('/api/sessions').then(r=>r.ok,()=>false),'private sign-in');
  if(!location.pathname.startsWith('/s/')){location.href='/s/'+encodeURIComponent(fixture.keys[0]);return;}
  const workspace=await wait(()=>document.querySelector('aside[aria-label="Session workspace"]'),'Session workspace');
  const button=label=>[...workspace.querySelectorAll('button')].find(b=>b.textContent.trim()===label);
  (await wait(()=>button('Browser'),'Session Browser tab')).click();
  const address=await wait(()=>workspace.querySelector('input[aria-label="Address"]'),'Browser address');
  const value=url=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(address,url);address.dispatchEvent(new Event('input',{bubbles:true}));address.dispatchEvent(new Event('change',{bubbles:true}));};
  const base='/api/browser/sessions/'+encodeURIComponent(fixture.keys[0]);await call(base+'/options',{local:[new URL(fixture.page).host]},'PATCH');
  value(fixture.page+'/qa-media');(await wait(()=>button('Open a browser'),'Open generated media browser')).click();
  (await wait(()=>button('Take over'),'Take over generated media browser')).click();await wait(()=>button('Hand back'),'User control');
  await call(base+'/watch',{w:800,h:500,viewer:'hidden-media-proof'});
  const state=()=>call(base);const active=await wait(async()=>{const {view}=await state();return view.tabs.find(t=>t.active&&t.title==='Generated media QA');},'Generated media document');
  let picture=await wait(()=>{const image=workspace.querySelector('img[alt="The browser’s page"]');return image?.isConnected&&image.naturalWidth>0&&image;},'Actual streamed pixels');
  const actions=[],originalFetch=window.fetch.bind(window);window.fetch=async(...args)=>{const response=await originalFetch(...args);if(String(args[0])===base+'/context'&&args[1]?.body){const body=JSON.parse(args[1].body);if(body.op==='pick')actions.push({action:body.action,status:response.status});}return response;};
  const menu=async label=>{
   const {view}=await state(),rect=picture.getBoundingClientRect();const before=actions.length;
   picture.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2,clientX:rect.left+rect.width*100/view.viewport.w,clientY:rect.top+rect.height*70/view.viewport.h}));
   const item=await wait(()=>[...document.querySelectorAll('[role="menu"] button')].find(b=>b.textContent.replace(/✓/g,'').trim()===label&&!b.disabled),'Rendered media '+label);item.click();
   await wait(()=>actions.length===before+1,'Completed media '+label);assert(actions[before].status===200,'Successful media '+label);await wait(()=>!document.querySelector('[role="menu"]'),'Closed media menu');
  };
  const expect=async text=>wait(async()=>(await call(base+'/find',{target:active.id,text,matchCase:true})).count===1,'Actual video state: '+text);
  await expect('Media loop on muted on controls on');await menu('Loop');await expect('Media loop off muted on controls on');
  await menu('Unmute');await expect('Media loop off muted off controls on');await menu('Mute');await expect('Media loop off muted on controls on');
  await menu('Show controls');await expect('Media loop off muted on controls off');await menu('Show controls');await expect('Media loop off muted on controls on');
  result.mediaMenu=true;result.mediaToggles=true;result.mediaExactState=true;
  const {view}=await state();const ticket=await call(base+'/context',{op:'prepare',target:active.id,x:100/view.viewport.w,y:70/view.viewport.h});assert(ticket.context.media.kind==='video','Bounded media metadata');
  value(fixture.page+'/qa-media?replacement');button('Go').click();await wait(async()=>{const {view}=await state();return view.tabs.find(t=>t.id===active.id&&t.url.endsWith('?replacement')&&!t.loading);},'Replacement document');
  const stale=await fetch(base+'/context',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',target:active.id,token:ticket.token,action:'media-loop'})});assert(stale.status===409,'Old menu cannot mutate replacement document');result.mediaChangedDocumentDenied=true;
  const current=(await state()).view;const revoked=await call(base+'/context',{op:'prepare',target:active.id,x:100/current.viewport.w,y:70/current.viewport.h});button('Hand back').click();await wait(()=>button('Take over'),'Control returned');
  const denied=await fetch(base+'/context',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',target:active.id,token:revoked.token,action:'media-loop'})});assert(denied.status===409,'Lost control prevents media mutation');result.mediaControlRevoked=true;
  window.__hydorScratchProof={...result,ok:true,done:true,documentVisibility:document.visibilityState};
 }catch(error){window.__hydorScratchProof={...result,ok:false,done:true,error:String(error),text:document.body.innerText.slice(-1800)};}
})();
