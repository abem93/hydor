(async()=>{
 if(window.__hydorHomeProofRunning)return;window.__hydorHomeProofRunning=true;
 const assert=(v,m)=>{if(!v)throw Error(m);};let stage='recent roots';
 const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,stage,waiting:label};for(let n=0;n<300;n++){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const titles=()=>[...document.querySelectorAll('[data-tour="recent"] > button span[translate="no"]')].map(x=>x.textContent);
 const draft='Generated Home draft; never send this message.';
 try{
  await wait(()=>titles().includes('Generated Home manual'),'generated root conversations');
  assert(JSON.stringify([...titles()].sort())===JSON.stringify(['Generated Home manual','Generated Home parent']),'Recent contains only the two root conversations');
  const recent=document.querySelector('[data-tour="recent"]');assert(!recent.textContent.includes('Generated Home internal review')&&!recent.textContent.includes('Generated Home command helper')&&!recent.textContent.includes('Generated Home manual child'),'No internal or standalone child rows');
  const composer=await wait(()=>document.querySelector('[data-tour="composer"]'),'Home composer');
  const bounds=composer.getBoundingClientRect();assert(bounds.width>0&&bounds.left>=-2&&bounds.right<=innerWidth+2,'composer fits viewport');
  const textarea=composer.querySelector('textarea');assert(textarea,'draft field exists');
  if(sessionStorage.getItem('home-proof-reload')==='1'){
   await wait(()=>textarea.value===draft,'draft restored on reload');
   assert(!composer.textContent.includes('generated-home-note.txt'),'unsent attachments correctly require reattachment after reload');
   const sessions=await (await fetch('/api/sessions')).json();assert(sessions.sessions.length===5,'No session was created by navigation or attachment');
   assert(sessions.sessions.every(s=>!s.live),'No real or generated program was started');
   window.__hydorScratchProof={done:true,ok:true,generatedDataOnly:true,rootConversationsOnly:true,internalHelpersHidden:true,manualChildGrouped:true,parentNavigation:true,optionsPreserved:true,generatedAttachment:true,reloadKeepsRoots:true,reloadKeepsDraft:true,noSessionsStarted:true,composerFitsViewport:true,viewport:{width:innerWidth,height:innerHeight},documentVisibility:document.visibilityState,physicalInputTested:false,providerWorkflowsTested:false};return;
  }
  stage='parent navigation';
  [...recent.querySelectorAll(':scope > button')].find(b=>b.textContent.includes('Generated Home parent')).click();
  await wait(()=>location.pathname==='/s/claude%3Aqa-home-parent'||decodeURIComponent(location.pathname)==='/s/claude:qa-home-parent','open real generated parent');
  if(!document.querySelector('[data-parent-session="claude:qa-home-parent"]')){const menu=document.querySelector('button[aria-label="Menu"]');assert(menu,'mobile navigation menu');menu.click();}
  const children=await wait(()=>document.querySelector('[data-parent-session="claude:qa-home-parent"]'),'parent task group');
  const child=()=>children.querySelector('[data-child-session="claude:qa-home-child"]');
  if(!child())children.querySelector('button').click();
  await wait(child,'manual child accessible under parent');
  assert(!document.querySelector('[data-select-key="codex:qa-home-internal"], [data-child-session="codex:qa-home-internal"]'),'Internal review remains out of sidebar');
  history.pushState({},'','/');window.dispatchEvent(new PopStateEvent('popstate'));
  await wait(()=>document.querySelector('[data-tour="composer"]'),'Home again');
  stage='Options and attachment';
  const home=document.querySelector('[data-tour="composer"]');const options=await wait(()=>home.querySelector('[data-tour="pickers"] button'),'Options');options.click();
  const menu=await wait(()=>[...document.querySelectorAll('[role="dialog"]')].find(d=>d.textContent.includes('Runs on')&&d.textContent.includes('Permissions')),'Options program and permission controls');assert(menu.textContent.includes('Agent')&&menu.textContent.includes('Memory'),'Assistant and memory choices retained');
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));await wait(()=>!menu.isConnected,'Options closes');
  const field=home.querySelector('textarea');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(field,draft);field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));await wait(()=>field.value===draft,'draft text');
  const transfer=new DataTransfer();transfer.items.add(new File(['Generated private attachment\n'],'generated-home-note.txt',{type:'text/plain'}));const input=home.querySelector('input[type="file"]');assert(input,'attachment file input');input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));await wait(()=>home.textContent.includes('generated-home-note.txt'),'generated attachment displayed');
  sessionStorage.setItem('home-proof-reload','1');await new Promise(r=>setTimeout(r,600));location.reload();
 }catch(e){window.__hydorScratchProof={done:true,ok:false,stage,error:String(e?.message||e)+' '+String(e?.stack||'')};}
})();
