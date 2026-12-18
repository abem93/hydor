// Actual owned native WebKit UI and real isolated Chromium; credentials and pages are generated.
(async()=>{
 if(window.__hydorPersonalRunning)return;window.__hydorPersonalRunning=true;
 const fixture=__FIXTURE__;
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 const wait=async(fn,label)=>{const end=Date.now()+25000;while(Date.now()<end){window.__hydorScratchProof={done:false,waiting:label};const value=await fn();if(value)return value;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async(path,body,method=body===undefined?'GET':'POST')=>{const response=await fetch(path,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,path+':'+response.status);return response.json();};
 const invoke=(op,fields)=>window.__TAURI_INTERNALS__.invoke('password_action',{op,fields});
 const view=async()=> (await call('/api/browser/sessions/browsing')).view;
 try{
  await wait(async()=>{try{return(await fetch('/api/sessions')).ok;}catch{return false;}},'private sign-in');
  assert(window.hydorDesktop?.browserMode==='streamed','real owned browser capability');assert(!window.hydorDesktop.browser,'no fabricated Electron view bridge');assert(!window.hydorDesktop.passwords,'full password bridge remains gated');
  const previous=sessionStorage.getItem('personal-proof');
  if(previous){
   const result=JSON.parse(previous);
   await wait(async()=>{const v=await view();return v.open&&v.tabs.some(t=>t.url.includes('/submitted'));},'personal tabs survive WebKit reload');
   assert(await invoke('reveal',{id:result.recordId})==='generated-personal-password','encrypted login retained');
   const original=location.pathname+location.search;history.replaceState({},'','/m/foreign/browser');assert(window.hydorDesktop.browserMode===undefined,'forwarded SPA context loses capability');let denied=false;try{await invoke('fill',{target:result.target,id:result.recordId});}catch{denied=true;}assert(denied,'forwarded native fill denied');history.replaceState({},'',original);
   window.__hydorScratchProof={done:true,ok:true,...result,reload:true,forwardedDenied:true,cookieExposed:document.cookie.includes('wa_session='),keychainUsed:false};return;
  }
  if(location.pathname!=='/browser'){location.href='/browser?url='+encodeURIComponent(fixture.pageOrigin+'/a');return;}
  const alpha=await wait(async()=>{const v=await view();return v.open&&v.tabs.find(t=>t.title==='Generated Alpha');},'Personal Browser UI starts actual Chromium');
  assert(document.querySelector('input[aria-label="Address"]')||document.querySelector('input[placeholder*="Search or"]')||document.body.textContent.includes('Generated Alpha'),'personal browser UI rendered');
  const invokeFields=await wait(async()=>{const fields=await invoke('tab',{target:alpha.id});return fields.password&&fields;},'native personal form metadata');assert(invokeFields.host===new URL(fixture.pageOrigin).host,'owned form origin');
  await call('/api/browser/browsing/tabs',{url:fixture.pageOrigin+'/b'});
  const bravo=await wait(async()=>{const v=await view();return v.tabs.find(t=>t.title==='Generated Bravo');},'second real personal tab');
  const scoped=await call('/api/browser/sessions/browsing/find',{target:alpha.id,text:'AlphaWord',matchCase:true});assert(scoped.count===2&&scoped.tab===alpha.id,'find selects inactive pane with exact case');
  const globalView=await view();assert(globalView.tabs.find(t=>t.active).id===bravo.id,'find preserves active tab');
  await call('/api/browser/sessions/browsing/fit',{target:alpha.id,w:700,h:500,scale:1});
  const wrong=await fetch('/api/browser/sessions/browsing/fit',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({target:'foreign',w:700,h:500})});assert(wrong.status===404,'foreign pane resize refused');
  await call('/api/browser/sessions/browsing/tab',{id:alpha.id});
  // A hidden native proof window cannot start a visibility-gated cast. Lease this exact fixture tab explicitly.
  await call('/api/browser/sessions/browsing/watch',{target:alpha.id,w:700,h:500,viewer:'personal-proof'});
  const image=await wait(()=>{const el=document.querySelector('img[alt="The browser’s page"]');return el?.complete&&el.naturalWidth>0&&el.getAttribute('src')?.startsWith('data:image/jpeg')&&el;},'real personal page pixels in WebKit');
  const saved=await invoke('save',{url:fixture.pageOrigin+'/a',username:'generated-personal-user',password:'generated-personal-password',note:'generated personal note'});const id=saved.login.id;assert(!JSON.stringify(saved).includes('generated-personal-password'),'private save returns metadata');
  const filled=await invoke('fill',{target:alpha.id,id});assert(filled.filled===1&&!JSON.stringify(filled).includes('generated-personal-password'),'native fill returns only count');
  const metadata=await(await fetch('/api/browser/browsing/passwords')).text();assert(!metadata.includes('generated-personal-password'),'no password in HTTP metadata');
  const rect=image.getBoundingClientRect(),x=rect.left+rect.width*40/700,y=rect.top+rect.height*138/500;
  for(const [type,buttons] of [['pointerdown',1],['pointerup',0]])image.dispatchEvent(new PointerEvent(type,{bubbles:true,clientX:x,clientY:y,button:0,buttons,pointerId:1,pointerType:'mouse'}));
  await wait(async()=>{const v=await view();return v.tabs.find(t=>t.id===alpha.id&&t.url.includes('/submitted'));},'filled form reaches generated server through real UI pointer input');
  const result={uiEntry:true,ownedChromium:true,realPixels:true,hiddenFixtureWatch:true,tabScopedFind:true,caseSensitive:true,tabScopedFit:true,foreignFitDenied:true,privateNativeFill:true,metadataOnlyHTTP:true,recordId:id,target:alpha.id};
  sessionStorage.setItem('personal-proof',JSON.stringify(result));location.reload();
 }catch(error){let browserState,snapshot,fields;try{browserState=await view();const target=browserState.tabs?.[0]?.id;if(target){snapshot=await call('/api/browser/browsing/tabs/'+target+'/snapshot',{});fields=await invoke('tab',{target});}}catch{}window.__hydorScratchProof={done:true,ok:false,error:String(error.message||error),browserState,snapshot,fields,path:location.pathname,body:document.body.innerText.slice(0,700),keychainUsed:false};}
})();
