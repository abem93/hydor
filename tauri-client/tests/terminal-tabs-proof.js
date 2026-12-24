(async()=>{
 if(window.__hydorTerminalTabsProof)return;window.__hydorTerminalTabsProof=true;
 const received=[];const diagnostic=[];const NativeSocket=WebSocket;window.WebSocket=class extends NativeSocket{constructor(...args){super(...args);if(String(args[0]).includes('/ws/term/')){this.addEventListener('open',()=>diagnostic.push({socket:'open'}));this.addEventListener('close',e=>diagnostic.push({socket:'close',code:e.code,reason:e.reason}));this.addEventListener('message',e=>{if(received.join('').length<1000000)received.push(String(e.data));if(diagnostic.length<30)diagnostic.push({socket:'output',text:String(e.data).slice(-800)});});}}};const nativeFetch=fetch;window.fetch=async(...args)=>{const r=await nativeFetch(...args);if(String(args[0])==='/api/terminals'&&args[1]?.method==='POST')diagnostic.push({createStatus:r.status,body:await r.clone().text()});return r;};
 const assert=(v,m)=>{if(!v)throw Error(m);};let stage='private sign-in';
 const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,stage,waiting:label};const end=Date.now()+30000;while(Date.now()<end){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async p=>{const r=await fetch(p);assert(r.ok,p+': '+r.status);return r.json();};
 const tabs=()=>[...document.querySelectorAll('.term-tabs [role="tab"]:not([hidden])')];
 const selected=()=>document.querySelector('.term-tabs [role="tab"][aria-selected="true"]');
 const panel=()=>document.getElementById(selected()?.getAttribute('aria-controls'));
 const input=()=>panel()?.querySelector('.xterm-helper-textarea');
 const key=(el,k)=>el.dispatchEvent(new KeyboardEvent('keydown',{key:k,code:k,keyCode:k==='Enter'?13:undefined,which:k==='Enter'?13:undefined,bubbles:true,cancelable:true}));
 const type=(el,text)=>{el.focus();el.value=text;el.dispatchEvent(new InputEvent('input',{bubbles:true,data:text,inputType:'insertText'}));};
 const value=(el,text)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,text);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
 const records=async()=> (await call('/api/terminals')).terminals;
 const marker='GENERATED_TAB_OUTPUT',draft="printf 'GENERATED_TAB_DRAFT:%s\\n' 'kept'";
 try{
  await wait(async()=>(await fetch('/api/sessions')).ok,'private sign-in');
  if(location.pathname!=='/terminal'){location.href='/terminal';return;}
  await wait(()=>input(),'real terminal view');await wait(async()=>(await records()).some(t=>t.attached>0),'attached terminal');
  const saved=sessionStorage.getItem('terminal-tabs-proof');
  if(saved){
   stage='reload persistence';const prior=JSON.parse(saved);await wait(()=>tabs().length===2&&selected()?.textContent.includes('Generated café shell'),'active renamed tab restored');
   const live=await records();assert(live.length===2&&live.some(t=>t.id===prior.first&&t.name==='Generated café shell')&&live.some(t=>t.id===prior.second),'Reload preserves the same terminal IDs and name');
   await wait(()=>received.join('').includes('GENERATED_TAB_DRAFT:kept'),'original output replayed after reload');
   stage='foreground close confirmation';type(input(),'sleep 120');key(input(),'Enter');await wait(async()=>(await records()).some(t=>t.id===prior.first&&t.command==='sleep'),'private foreground process');
   selected().focus();key(selected(),'Delete');const confirm=await wait(()=>[...document.querySelectorAll('[role="dialog"], [role="alertdialog"]')].find(d=>d.textContent.includes('Closing ends the shell')),'foreground close confirmation');
   assert(confirm.textContent.includes('sleep'),'Confirmation identifies the current foreground process');const cancel=[...confirm.querySelectorAll('button')].find(b=>b.textContent==='Cancel');assert(cancel,'Cancel exists');cancel.click();await wait(()=>!confirm.isConnected,'close cancelled');assert((await records()).some(t=>t.id===prior.first&&t.command==='sleep'),'Cancel preserves the running private process');
   stage='close idle sibling';key(selected(),'End');await wait(()=>!selected().textContent.includes('Generated café shell'),'idle sibling selected');key(selected(),'Delete');await wait(()=>tabs().length===1&&selected()?.textContent.includes('Generated café shell'),'closing selected sibling chooses surviving neighbor');assert((await records()).length===1,'Only idle sibling closed');
   const sessions=await call('/api/sessions');assert(sessions.sessions.length===0,'No sessions started');
   window.__hydorScratchProof={done:true,ok:true,generatedDataOnly:true,renameByKeyboard:true,renameEscapePreservesName:true,tabKeyboardNavigation:true,liveViewAndDraftRetained:true,reloadKeepsTerminalIds:true,reloadKeepsNameAndSelection:true,reloadReplaysPriorOutput:true,unicodeCommandOutput:true,visualRenderingTested:false,foregroundCloseConfirmation:true,cancelKeepsForegroundProcess:true,closingSelectsNeighbor:true,noSessionsStarted:true,viewport:{width:innerWidth,height:innerHeight},documentVisibility:document.visibilityState,physicalInputTested:false};return;
  }
  stage='rename and shell input';assert(tabs().length===1,'One first terminal');const first=(await records())[0].id;
  selected().focus();key(selected(),'F2');let editor=await wait(()=>document.querySelector('input[aria-label="Terminal name"]'),'F2 rename');value(editor,'Generated café shell');key(editor,'Enter');await wait(()=>selected()?.textContent.includes('Generated café shell'),'name rendered');await wait(async()=>(await records()).some(t=>t.id===first&&t.name==='Generated café shell'),'name saved on private server');
  key(selected(),'F2');editor=await wait(()=>document.querySelector('input[aria-label="Terminal name"]'),'rename again');value(editor,'Discard this name');key(editor,'Escape');await wait(()=>!document.querySelector('input[aria-label="Terminal name"]'),'rename cancelled');assert(selected().textContent.includes('Generated café shell'),'Escape retains the original name');
  type(input(),"printf '"+marker+":%s\\n' 'café'");key(input(),'Enter');await wait(()=>received.join('').includes(marker+':café'),'real Unicode command output received');type(input(),draft);const firstView=input();
  stage='independent second tab';document.querySelector('button[aria-label="New terminal"]').click();await wait(()=>tabs().length===2&&input()&&input()!==firstView,'second shell view');await wait(async()=>(await records()).length===2&&(await records()).every(t=>t.attached>0),'both shell transports attached');const second=(await records()).find(t=>t.id!==first).id;
  selected().focus();key(selected(),'Home');await wait(()=>input()===firstView,'Home restores original xterm instance');assert(!panel().hidden,'restored pane is visible');key(selected(),'ArrowRight');await wait(()=>input()!==firstView,'right switches shell');key(selected(),'ArrowLeft');await wait(()=>input()===firstView,'left restores shell');key(selected(),'End');await wait(()=>input()!==firstView,'End selects last shell');key(selected(),'Home');await wait(()=>input()===firstView,'Home selects first shell');
  key(input(),'Enter');await wait(()=>received.join('').includes('GENERATED_TAB_DRAFT:kept'),'partly typed command preserved across switches');sessionStorage.setItem('terminal-tabs-proof',JSON.stringify({first,second}));await new Promise(r=>setTimeout(r,500));location.reload();
 }catch(error){window.__hydorScratchProof={done:true,ok:false,stage,diagnostic,path:location.pathname,terminals:await records().catch(()=>[]),terminalText:document.querySelector('.term-panel')?.textContent.slice(-1500),error:String(error?.message||error)+' '+String(error?.stack||'')};}
})();
