// Owned temporary WebKit window and generated worktree/browser pages only.
(async()=>{
 const fixture=__FIXTURES__,stage=sessionStorage.getItem('responsive-stage')||'start';
 if(window.__responsiveStage===stage)return;window.__responsiveStage=stage;
 const result=JSON.parse(sessionStorage.getItem('responsive-result')||'{}');
 const assert=(value,label)=>{if(!value)throw Error(label);};
 const wait=async(test,label)=>{window.__hydorScratchProof={done:false,stage,waiting:label};const end=Date.now()+25000;while(Date.now()<end){const value=await test();if(value)return value;await new Promise(resolve=>setTimeout(resolve,80));}throw Error('Timeout: '+label);};
 const call=async(url,body)=>{const response=await fetch(url,{...(body===undefined?{}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})});assert(response.ok,url+': '+response.status);return response.json();};
 const workspace=()=>document.querySelector('aside[aria-label="Session workspace"]');
 const button=label=>[...workspace().querySelectorAll('button')].find(button=>button.textContent.trim()===label);
 const value=(input,text)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,text);input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));};
 const next=stage=>{sessionStorage.setItem('responsive-result',JSON.stringify(result));sessionStorage.setItem('responsive-stage',stage);const url='/s/'+encodeURIComponent(fixture.keys[0]);if(location.pathname===url)location.reload();else location.href=url;};
 try{
  assert(/HydorTauri/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent),'Actual native WebKit identity');
  assert(Math.abs(innerWidth-fixture.width)<=2,'Requested compact native viewport');
  await wait(()=>fetch('/api/sessions').then(response=>response.ok,()=>false),'private sign-in');
  if(stage==='start'){next('resize');return;}
  await wait(workspace,'compact session workspace');assert(document.documentElement.scrollWidth<=innerWidth+1,'No horizontal document overflow');
  if(stage==='resize'){
   button('Terminal').click();await wait(()=>button('Open a terminal here'),'terminal panel');
   const slider=workspace().querySelector('input[aria-label="Workspace height"]');assert(slider&&slider.getBoundingClientRect().width>40,'Compact workspace has a usable height control');
   const before=workspace().getBoundingClientRect().height;value(slider,'70');
   await wait(()=>workspace().getBoundingClientRect().height>before+8,'Height control changes actual panel geometry');const after=workspace().getBoundingClientRect().height,conversation=workspace().parentElement.firstElementChild.getBoundingClientRect().height;const editor=await wait(()=>document.querySelector('textarea[data-form-type="other"]'),'realistic generated-provider composer');const inputBox=editor.getBoundingClientRect(),send=document.querySelector('button[aria-label="Send"]')?.getBoundingClientRect();assert(inputBox.height>=40&&inputBox.top>=0&&send&&send.bottom<=workspace().getBoundingClientRect().top+1,'Conversation composer controls remain above the QA pane');result.composerVisible=true;assert(conversation>=178,'Compact resize reserves conversation space');result.resize={before,after,conversation};result.compactResize=true;
   const observed=[],Socket=WebSocket;window.WebSocket=class extends Socket{constructor(...args){super(...args);if(String(args[0]).includes('/ws/term/'))this.addEventListener('message',event=>observed.push(String(event.data)));}};
   const open=button('Open a terminal here');await wait(()=>!open.disabled,'terminal directory');open.click();
   const input=await wait(()=>workspace().querySelector('.xterm-helper-textarea'),'xterm');
   const terminal=await wait(async()=>{const {terminals}=await call('/api/terminals');return terminals.find(terminal=>terminal.cwd===fixture.dirs[0]&&terminal.attached>0);},'worktree terminal');
   const command=`printf 'COMPACT_QA:%s\\n' "$PWD"`;input.focus();input.value=command;input.dispatchEvent(new InputEvent('input',{bubbles:true,data:command,inputType:'insertText'}));input.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:'Enter',code:'Enter',keyCode:13,which:13}));
   await wait(()=>observed.join('').includes('COMPACT_QA:'+fixture.dirs[0]),'real keyboard output at worktree');result.terminalWorktree=true;result.terminalId=terminal.id;next('reload');return;
  }
  if(stage==='reload'){
   const slider=await wait(()=>workspace().querySelector('input[aria-label="Workspace height"]'),'restored height control');assert(slider.value==='70','Height choice survives reload');result.heightPersistence=true;
   await wait(()=>workspace().querySelector('.xterm-screen'),'restored terminal');await wait(async()=>{const {terminals}=await call('/api/terminals');return terminals.length===1&&terminals[0].id===result.terminalId&&terminals[0].attached>0;},'same terminal reattached');result.terminalReattach=true;
   button('Browser').click();const address=await wait(()=>workspace().querySelector('input[aria-label="Address"]'),'compact browser address');value(address,fixture.page+'/compact');button('Open a browser').click();
   (await wait(()=>button('Take over'),'browser opened')).click();await wait(()=>button('Hand back'),'user browser control');
   const state=await call('/api/browser/sessions/'+encodeURIComponent(fixture.keys[0]));assert(state.view.tabs.some(tab=>tab.url===fixture.page+'/compact'),'Generated local QA URL');
   const rect=address.getBoundingClientRect();assert(rect.width>=40&&rect.left>=0&&rect.right<=innerWidth+1,'Compact address is usable and inside viewport');
   await call('/api/browser/sessions/'+encodeURIComponent(fixture.keys[0])+'/watch',{w:800,h:500,viewer:'compact-native-proof'});
   const picture=await wait(()=>{const image=workspace().querySelector('img[alt="The browser’s page"]');return image?.naturalWidth>0?image:null;},'decoded live browser frame');assert(picture.getBoundingClientRect().width>100,'Compact browser has a rendered page');
   assert(document.documentElement.scrollWidth<=innerWidth+1,'Browser does not overflow compact document');result.browserLayout=true;result.viewport={width:innerWidth,height:innerHeight};window.__hydorScratchProof={...result,done:true,ok:true,documentVisibility:document.visibilityState};return;
  }
  throw Error('Unknown compact proof stage');
 }catch(error){window.__hydorScratchProof={...result,done:true,ok:false,stage,error:String(error),text:document.body.innerText.slice(-1000)};}
})();
