// Actual owned native WebKit UI and real isolated Chromium; credentials and pages are generated.
(async()=>{
 if(window.__hydorPersonalRunning)return;window.__hydorPersonalRunning=true;
 const fixture=__FIXTURE__;
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 const wait=async(fn,label)=>{const end=Date.now()+25000;while(Date.now()<end){window.__hydorScratchProof={done:false,waiting:label};const value=await fn();if(value)return value;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async(path,body,method=body===undefined?'GET':'POST')=>{const response=await fetch(path,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,path+':'+response.status);return response.json();};
 const rawInvoke=(op,fields)=>window.__TAURI_INTERNALS__.invoke('password_action',{op,fields});
 const invoke=(op,fields)=>{const p=window.hydorDesktop.passwords;if(!p)return rawInvoke(op,fields);return op==='tab'?p.tab(fields.target):op==='fill'?p.fill(fields.target,fields.id):op==='save'?p.save(fields):op==='reveal'?p.reveal(fields.id):rawInvoke(op,fields);};
 const view=async()=> (await call('/api/browser/sessions/browsing')).view;
 try{
  await wait(async()=>{try{return(await fetch('/api/sessions')).ok;}catch{return false;}},'private sign-in');
  assert(window.hydorDesktop?.browserMode==='streamed','real owned browser capability');assert(!window.hydorDesktop.browser,'no fabricated Electron view bridge');assert(Object.keys(window.hydorDesktop.passwords).length===17,'all saved-password bridge actions are real native operations');
  const previous=sessionStorage.getItem('personal-proof');
  if(previous){
   const result=JSON.parse(previous);
   await wait(async()=>{const v=await view();return v.open&&v.tabs.some(t=>t.url.includes('/submitted'));},'personal tabs survive WebKit reload');
   assert(await invoke('reveal',{id:result.recordId})==='generated-personal-password','encrypted login retained');
   const original=location.pathname+location.search;history.replaceState({},'','/m/foreign/browser');assert(window.hydorDesktop.browserMode===undefined,'forwarded SPA context loses capability');let denied=false;try{await invoke('fill',{target:result.target,id:result.recordId});}catch{denied=true;}assert(denied,'forwarded native fill denied');history.replaceState({},'',original);
   if(location.pathname!=='/settings'){location.href='/settings?s=browser&find=Passkeys';return;}
   await wait(()=>document.body.innerText.includes('Passkeys are not available in this browser.'),'Settings reflects the real unavailable passkey capability');
   assert(!document.body.innerText.includes('Security keys work.'),'Settings does not promise unsupported security keys');
   // Native invoke is read-only; observe completed replies without replacing it.
   const callbacks=window.__TAURI_INTERNALS__.callbacks,originalSet=callbacks.set;let passkeyReads=0,lastPasskey;
   assert(callbacks instanceof Map&&!Object.hasOwn(callbacks,'set'),'Unmodified native callback registry is available to the scratch fixture');
   callbacks.set=function(id,callback){return originalSet.call(this,id,value=>{if(value&&typeof value.securityKeys==='boolean'&&typeof value.browserWindow==='boolean'&&value.platformAuth==='none'&&value.synced===false){passkeyReads++;lastPasskey=value;}return callback(value);});};
   assert(Object.hasOwn(callbacks,'set'),'Observe actual replies without replacing read-only native invoke');
   try {
    await call('/api/browser/sessions/browsing/close',{});
    await wait(()=>passkeyReads>0&&lastPasskey?.securityKeys===false&&lastPasskey?.browserWindow===false&&document.body.innerText.includes('Passkeys are not available in this browser.'),'Settings receives the real browser-close event and completes the native capability read');
    assert(!(await view()).open,'Only the generated personal browser closed');
   } finally {delete callbacks.set;assert(callbacks.set===originalSet,'Native callback registry restored');}
   window.__hydorScratchProof={done:true,ok:true,...result,reload:true,forwardedDenied:true,passkeysSettingsTruthful:true,passkeysLiveState:true,cookieExposed:document.cookie.includes('wa_session='),keychainUsed:false};return;
  }
  if(location.pathname!=='/browser'){location.href='/browser?url='+encodeURIComponent(fixture.pageOrigin+'/a');return;}
  const alpha=await wait(async()=>{const v=await view();return v.open&&v.tabs.find(t=>t.title==='Generated Alpha');},'Personal Browser UI starts actual Chromium');
  assert(document.querySelector('input[aria-label="Address"]')||document.querySelector('input[placeholder*="Search or"]')||document.body.textContent.includes('Generated Alpha'),'personal browser UI rendered');
  const originalNativeInvoke=window.__TAURI_INTERNALS__.invoke.bind(window.__TAURI_INTERNALS__);
  const printParsed=count=>window.__hydorScratchNativePrint?.fixture&&window.__hydorScratchNativePrint.validated===count&&window.__hydorScratchNativePrint.nativePrintRequests===0;
  document.querySelector('button[aria-label="Menu"]').click();
  const printItem=await wait(()=>[...document.querySelectorAll('[role="menuitem"],button')].find(el=>el.textContent.trim().startsWith('Print')&&!el.disabled),'Enabled native Print menu');printItem.click();
  await wait(()=>printParsed(1),'Actual native print snapshot parsed');
  const printAddress=document.querySelector('input[aria-label="Address"]');assert(printAddress,'Native browser address for shortcut');printAddress.focus();
  const printKey=new KeyboardEvent('keydown',{key:'p',code:'KeyP',metaKey:true,bubbles:true,cancelable:true});printAddress.dispatchEvent(printKey);assert(printKey.defaultPrevented,'Print shortcut handled by the application');await wait(()=>printParsed(2),'Native keyboard print snapshot parsed');
  let invalidPrintDenied=false;try{await originalNativeInvoke('print_browser',{target:'generated-foreign-target'});}catch{invalidPrintDenied=true;}assert(invalidPrintDenied,'Foreign browser target is refused');
  const printRoute=location.pathname+location.search,heldPrint=window.hydorDesktop.printPage;history.replaceState({},'','/m/generated-foreign/browser');assert(window.hydorDesktop.printPage===undefined,'Forwarded context has no print capability');
  let forwardedPrintDenied=false,nativePrintDenied=false;try{await heldPrint(alpha.id);}catch{forwardedPrintDenied=true;}try{await originalNativeInvoke('print_browser',{target:alpha.id});}catch{nativePrintDenied=true;}history.replaceState({},'',printRoute);assert(forwardedPrintDenied&&nativePrintDenied,'Forwarded native printing denied at both boundaries');
  const invokeFields=await wait(async()=>{const fields=await invoke('tab',{target:alpha.id});return fields.password&&fields;},'native personal form metadata');assert(invokeFields.host===new URL(fixture.pageOrigin).host,'owned form origin');
  await call('/api/browser/browsing/tabs',{url:fixture.pageOrigin+'/b'});
  const bravo=await wait(async()=>{const v=await view();return v.tabs.find(t=>t.title==='Generated Bravo');},'second real personal tab');
  const scoped=await call('/api/browser/sessions/browsing/find',{target:alpha.id,text:'AlphaWord',matchCase:true});assert(scoped.count===2&&scoped.tab===alpha.id,'find selects inactive pane with exact case');
  const globalView=await view();assert(globalView.tabs.find(t=>t.active).id===bravo.id,'find preserves active tab');
  await call('/api/browser/sessions/browsing/fit',{target:alpha.id,w:700,h:500,scale:1});
  const wrong=await fetch('/api/browser/sessions/browsing/fit',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({target:'foreign',w:700,h:500})});assert(wrong.status===404,'foreign pane resize refused');
  await call('/api/browser/browsing/tabs',{url:fixture.pageOrigin+'/a?private-zoom',private:true});
  const privateTab=await wait(async()=> (await view()).tabs.find(t=>t.private&&t.title==='Generated Alpha'),'private zoom fixture');
  const privateZoom=await call('/api/browser/browsing/tabs/'+encodeURIComponent(privateTab.id)+'/zoom',{op:'out'});assert(privateZoom.zoom===0.9,'private site zoom');assert(privateZoom.view.tabs.find(t=>t.id===alpha.id).zoom===1,'private choice cannot affect normal page');
  await call('/api/browser/browsing/tabs/'+encodeURIComponent(privateTab.id),undefined,'DELETE');
  await call('/api/browser/browsing/tabs',{url:fixture.pageOrigin+'/a?fresh-private-zoom',private:true});
  const freshPrivate=await wait(async()=> (await view()).tabs.find(t=>t.private&&t.title==='Generated Alpha'),'fresh private zoom fixture');assert(freshPrivate.zoom===1,'last private tab closing clears private choices');
  const privateViewport=(await view()).viewport;
  const privateContext=await call('/api/browser/sessions/browsing/context',{op:'prepare',target:freshPrivate.id,x:70/privateViewport.w,y:235/privateViewport.h});assert(privateContext.context.link.endsWith('/context-destination'),'Private context captured generated link');await call('/api/browser/sessions/browsing/context',{op:'pick',target:freshPrivate.id,token:privateContext.token,action:'open-link'});
  const privateContextTab=await wait(async()=> (await view()).tabs.find(t=>t.private&&t.url.includes('/context-destination')),'Context link retains private browser context');await call('/api/browser/browsing/tabs/'+privateContextTab.id,undefined,'DELETE');
  const privateMarkup=await fetch('/api/browser/browsing/tabs/'+freshPrivate.id+'/markup',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'begin'})});assert(privateMarkup.status===409,'private markup refused');
  await call('/api/browser/browsing/tabs/'+encodeURIComponent(freshPrivate.id),undefined,'DELETE');
  await call('/api/browser/sessions/browsing/tab',{id:alpha.id});
  // A hidden native proof window cannot start a visibility-gated cast. Lease this exact fixture tab explicitly.
  await call('/api/browser/sessions/browsing/watch',{target:alpha.id,w:700,h:500,viewer:'personal-proof'});
  let image=await wait(()=>{const el=document.querySelector('img[alt="The browser’s page"]');return el?.complete&&el.naturalWidth>0&&el.getAttribute('src')?.startsWith('data:image/jpeg')&&el;},'real personal page pixels in WebKit');
  const clipboardDescriptor=Object.getOwnPropertyDescriptor(navigator,'clipboard');let generatedClipboard='Generated context edit',clipboardReads=0,clipboardWrites=0,clipboardFail=false;
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{readText:async()=>{clipboardReads++;return generatedClipboard;},write:async items=>{if(clipboardFail)throw Error('Generated clipboard refusal');generatedClipboard=await(await items[0].getType('text/plain')).text();clipboardWrites++;},writeText:async text=>{if(clipboardFail)throw Error('Generated clipboard refusal');generatedClipboard=text;clipboardWrites++;}}});
  const editResponses=[],editPreparations=[],editAcks=[];window.__hydorEditDiagnostics={responses:editResponses,preparations:editPreparations,acks:editAcks};const editFetch=window.fetch.bind(window);window.fetch=async(...args)=>{const response=await editFetch(...args);if(String(args[0]).endsWith('/context')&&typeof args[1]?.body==='string'){const body=JSON.parse(args[1].body);if(body.op==='pick')editResponses.push({action:body.action,status:response.status});if(body.op==='cut-commit'||body.op==='cut-cancel')editAcks.push({op:body.op,status:response.status});if(body.op==='prepare'){const data=await response.clone().json();editPreparations.push({status:response.status,editing:data.context?.editing,url:data.context?.url});}}return response;};
  const fieldMenu=async (label,rowY=0.6)=>{const before=editResponses.length;const r=image.getBoundingClientRect();image.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:r.left+r.width*0.1,clientY:r.top+r.height*rowY}));const menu=await wait(()=>document.querySelector('[role="menu"]'),'Editable streamed field menu');const item=await wait(()=>[...menu.querySelectorAll('button')].find(el=>el.textContent.trim()===label&&!el.disabled),'Enabled field '+label);item.click();await wait(()=>!document.querySelector('[role="menu"]'),'Field menu closes');await wait(()=>editResponses.length===before+1,'Field action response '+label);assert(editResponses[before].status===200,'Successful field action '+label+': '+editResponses[before].status);};
  const echo=async()=> (await call('/api/browser/sessions/browsing/find',{target:alpha.id,text:'Generated context edit',matchCase:true})).count;
  await call('/api/browser/sessions/browsing/input',{target:alpha.id,events:[{t:'mouse',type:'down',x:0.1,y:0.6,button:'left',clicks:1},{t:'mouse',type:'up',x:0.1,y:0.6,button:'left',clicks:1}]});
  await fieldMenu('Paste');await wait(async()=>await echo()===1,'Actual editable-field paste input and visible generated echo');assert(clipboardReads===1,'Paste reads only the scratch clipboard adapter');
  await fieldMenu('Select all');await fieldMenu('Copy');await wait(()=>clipboardWrites===1,'Selected field copied through actual ClipboardItem flow');assert(generatedClipboard==='Generated context edit','Actual field selection reaches scratch clipboard');
  await fieldMenu('Undo');await wait(async()=>await echo()===0,'Actual field undo');await fieldMenu('Redo');await wait(async()=>await echo()===1,'Actual field redo');
  await fieldMenu('Select all');clipboardFail=true;await fieldMenu('Cut');await wait(()=>editAcks.some(row=>row.op==='cut-cancel'&&row.status===200),'Clipboard refusal cancels actual cut ticket');assert(await echo()===1,'Failed clipboard write preserves field text');
  clipboardFail=false;await fieldMenu('Select all');await fieldMenu('Cut');await wait(()=>editAcks.some(row=>row.op==='cut-commit'&&row.status===200),'Clipboard success completes actual Cut');await wait(async()=>await echo()===0,'Actual Cut deletes only after acknowledgement');assert(generatedClipboard==='Generated context edit'&&clipboardWrites===2,'Successful Cut writes selected text to scratch clipboard');
  await fieldMenu('Undo');await wait(async()=>await echo()===1,'Cut keeps native undo history');
  generatedClipboard='Generated rich context edit';
  const richEcho=async()=> (await call('/api/browser/sessions/browsing/find',{target:alpha.id,text:'Generated rich context edit',matchCase:true})).count;
  await call('/api/browser/sessions/browsing/input',{target:alpha.id,events:[{t:'mouse',type:'down',x:0.1,y:0.8,button:'left',clicks:1},{t:'mouse',type:'up',x:0.1,y:0.8,button:'left',clicks:1}]});
  await fieldMenu('Paste',0.8);await wait(async()=>await richEcho()===1,'Actual rich editor paste');
  await fieldMenu('Select all',0.8);await fieldMenu('Copy',0.8);await wait(()=>clipboardWrites===3,'Actual rich selection copied');assert(generatedClipboard==='Generated rich context edit','Rich editor clipboard text');
  await fieldMenu('Undo',0.8);await wait(async()=>await richEcho()===0,'Actual rich editor undo');await fieldMenu('Redo',0.8);await wait(async()=>await richEcho()===1,'Actual rich editor redo');
  await fieldMenu('Select all',0.8);const ackBefore=editAcks.length;clipboardFail=true;await fieldMenu('Cut',0.8);await wait(()=>editAcks.length===ackBefore+1&&editAcks[ackBefore].op==='cut-cancel'&&editAcks[ackBefore].status===200,'Rich cut cancellation after clipboard refusal');assert(await richEcho()===1,'Rich editor text retained after clipboard refusal');
  clipboardFail=false;await fieldMenu('Select all',0.8);const commitBefore=editAcks.length;await fieldMenu('Cut',0.8);await wait(()=>editAcks.length===commitBefore+1&&editAcks[commitBefore].op==='cut-commit'&&editAcks[commitBefore].status===200,'Rich cut commits only after clipboard success');await wait(async()=>await richEcho()===0,'Actual rich cut deletion');
  await fieldMenu('Undo',0.8);await wait(async()=>await richEcho()===1,'Actual rich cut undo');
  generatedClipboard='Generated native iframe edit';const iframeWrites=clipboardWrites;
  await call('/api/browser/sessions/browsing/input',{target:alpha.id,events:[{t:'mouse',type:'move',x:0.1,y:0.9},{t:'mouse',type:'down',x:0.1,y:0.9,button:'left',clicks:1},{t:'mouse',type:'up',x:0.1,y:0.9,button:'left',clicks:1}]});
  await fieldMenu('Paste',0.9);await fieldMenu('Select all',0.9);await fieldMenu('Copy',0.9);await wait(()=>clipboardWrites===iframeWrites+1,'Actual iframe copy reaches scratch clipboard');assert(generatedClipboard==='Generated native iframe edit','Iframe paste/copy exact text');
  await fieldMenu('Undo',0.9);await fieldMenu('Redo',0.9);await fieldMenu('Select all',0.9);const iframeAck=editAcks.length;await fieldMenu('Cut',0.9);await wait(()=>editAcks.length===iframeAck+1&&editAcks[iframeAck].op==='cut-commit'&&editAcks[iframeAck].status===200,'Actual iframe cut commits after clipboard acknowledgement');
  await fieldMenu('Select all',0.9);const emptyFrame=await call('/api/browser/sessions/browsing/context',{op:'prepare',target:alpha.id,x:0.1,y:0.9});assert(emptyFrame.context.editing?.copy===false,'Committed iframe cut leaves no selected text');
  await fieldMenu('Undo',0.9);await fieldMenu('Select all',0.9);await fieldMenu('Copy',0.9);await wait(()=>clipboardWrites===iframeWrites+3,'Iframe cut undo restores exact text');assert(generatedClipboard==='Generated native iframe edit','Iframe undo preserves text');
  window.fetch=editFetch;
  if(clipboardDescriptor)Object.defineProperty(navigator,'clipboard',clipboardDescriptor);else delete navigator.clipboard;
  const contextRect=image.getBoundingClientRect();image.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:contextRect.left+contextRect.width*0.1,clientY:contextRect.top+contextRect.height*0.47}));
  const contextOpen=await wait(()=>[...document.querySelectorAll('[role="menuitem"],button')].find(el=>el.textContent.trim()==='Open link in new tab'),'Streamed link context menu');contextOpen.click();
  const contextTab=await wait(async()=> (await view()).tabs.find(t=>t.url.includes('/context-destination')),'Context action opens the captured link');await call('/api/browser/browsing/tabs/'+contextTab.id,undefined,'DELETE');await call('/api/browser/sessions/browsing/tab',{id:alpha.id});
  image=await wait(()=>{const el=document.querySelector('[data-browser-key="browsing"][data-browser-tab="'+alpha.id+'"] img[alt="The browser’s page"]');return el?.isConnected&&el.complete&&el.naturalWidth>0&&el;},'Original streamed pane restored after opening a context link');
  const contextPrepared=await call('/api/browser/sessions/browsing/context',{op:'prepare',target:alpha.id,x:0.1,y:0.47});
  const wrongContext=await fetch('/api/browser/sessions/browsing/context',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',target:bravo.id,token:contextPrepared.token,action:'open-link'})});assert(wrongContext.status===409,'Context token refuses another pane');
  await call('/api/browser/browsing/tabs/'+alpha.id+'/zoom',{op:'in'});
  const staleContext=await fetch('/api/browser/sessions/browsing/context',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',target:alpha.id,token:contextPrepared.token,action:'open-link'})});assert(staleContext.status===409,'Context action refuses changed page zoom');await call('/api/browser/browsing/tabs/'+alpha.id+'/zoom',{op:'reset'});
  image.closest('[data-browser-live]').focus();const contextKey=new KeyboardEvent('keydown',{key:'F10',code:'F10',shiftKey:true,bubbles:true,cancelable:true});image.dispatchEvent(contextKey);assert(contextKey.defaultPrevented,'Shift F10 is handled by the app');
  await wait(()=>[...document.querySelectorAll('[role="menuitem"],button')].find(el=>el.textContent.trim()==='Reload'),'Keyboard context menu');document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));await wait(()=>!document.querySelector('[role="menu"]'),'Context menu dismissed');
  const factor=async id=>(await view()).tabs.find(t=>t.id===id)?.zoom;
  document.querySelector('button[aria-label="Menu"]').click();
  const zoomIn=await wait(()=>document.querySelector('button[aria-label^="Zoom in ("]'),'enabled native zoom control');assert(!zoomIn.disabled,'zoom is available');zoomIn.click();
  await wait(async()=>await factor(alpha.id)===1.1,'real zoom menu');assert(await factor(bravo.id)===1.1,'site zoom shared with same-site tab');
  document.querySelector('button[aria-label="Menu"]').click();
  image.dispatchEvent(new KeyboardEvent('keydown',{key:'+',code:'Equal',metaKey:true,shiftKey:true,bubbles:true,cancelable:true}));
  await wait(async()=>await factor(alpha.id)===1.25,'Cmd+plus from live page');
  await call('/api/browser/sessions/browsing/fit',{target:alpha.id,w:760,h:540,scale:2});
  assert(await factor(alpha.id)===1.25,'pane resize preserves site zoom');
  image.dispatchEvent(new KeyboardEvent('keydown',{key:'0',code:'Digit0',metaKey:true,bubbles:true,cancelable:true}));
  await wait(async()=>await factor(alpha.id)===1,'Cmd+0 from live page');
  await call('/api/browser/browsing/prefs',{zoom:1.25},'PATCH');await wait(async()=>await factor(alpha.id)===1.25,'default zoom preference');
  await call('/api/browser/browsing/prefs',{zoom:1},'PATCH');await wait(async()=>await factor(alpha.id)===1,'restore default zoom');
  await call('/api/browser/sessions/browsing/fit',{target:alpha.id,w:700,h:500,scale:1});
  const wrongZoom=await fetch('/api/browser/browsing/tabs/foreign/zoom',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'in'})});assert(wrongZoom.status===404,'foreign zoom target refused');
  image.dispatchEvent(new KeyboardEvent('keydown',{key:'f',code:'KeyF',metaKey:true,bubbles:true,cancelable:true}));
  const findInput=await wait(()=>document.querySelector('input[aria-label="Find in page"]'),'Cmd+F from the live page opens the app find bar');
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(findInput,'AlphaWord');findInput.dispatchEvent(new Event('input',{bubbles:true}));
  await wait(()=>findInput.parentElement.textContent.includes('3 matches'),'find bar searches the real page');
  document.querySelector('button[aria-label="Match case"]').click();
  await wait(()=>findInput.parentElement.textContent.includes('2 matches'),'find bar match case reaches real Chromium');
  document.querySelector('button[aria-label="Close"]').click();
  assert(document.querySelector('button[aria-label="Mark up"]'),'owned Tauri exposes the real Mark up button');
  document.querySelector('button[aria-label="Mark up"]').click();
  const markupClose=await wait(()=>document.querySelector('button[aria-label="Leave Mark up"]'),'real annotation editor opens');
  assert(document.querySelector('input[aria-label="Say what to change (optional)"]'),'existing annotation notes editor');
  markupClose.click();await wait(()=>!document.querySelector('button[aria-label="Leave Mark up"]'),'leaving sends nothing');
  const markupPath='/api/browser/browsing/tabs/'+alpha.id+'/markup';
  const markup=await call(markupPath,{op:'begin'});assert(markup.picture.startsWith('data:image/png;base64,')&&markup.w>0&&markup.h>0,'actual bounded markup capture');
  const picked=await call(markupPath,{op:'pick',token:markup.token,x:20,y:20,level:0});assert(picked.part?.selector&&picked.part?.rect,'real canonical element picker');
  const invalid=await fetch(markupPath,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',token:markup.token,x:-1,y:20,level:0})});assert(invalid.status===400,'out-of-page point denied');
  const other=await fetch('/api/browser/browsing/tabs/'+bravo.id+'/markup',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',token:markup.token,x:20,y:20,level:0})});assert(other.status===409,'markup capture bound to its exact tab');
  await call('/api/browser/browsing/tabs/'+alpha.id+'/zoom',{op:'in'});
  const staleMarkup=await fetch(markupPath,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',token:markup.token,x:20,y:20,level:0})});assert(staleMarkup.status===409,'zoom invalidates old markup');
  await call('/api/browser/browsing/tabs/'+alpha.id+'/zoom',{op:'reset'});
  const exportResults=[],originalFetch=window.fetch;
  window.fetch=async(...args)=>{const response=await originalFetch.apply(window,args);if(String(args[0]).includes('/export'))exportResults.push({status:response.status,result:await response.clone().json()});return response;};
  try{
   for(const label of ['Screenshot of what you see','Screenshot of the whole page','Save as PDF…']){
    const before=exportResults.length;
    document.querySelector('button[aria-label="Menu"]').click();
    const submenu=await wait(()=>[...document.querySelectorAll('[role="menuitem"],button')].find(el=>el.textContent.trim()==='Screenshot or PDF'&&!el.disabled),'enabled export submenu');submenu.click();
    const item=await wait(()=>[...document.querySelectorAll('[role="menuitem"],button')].find(el=>el.textContent.trim()===label&&!el.disabled),'enabled '+label);item.click();
    await wait(()=>exportResults.length===before+1,'real export completes');assert(exportResults[before].status===200,'export API success');assert(exportResults[before].result.copied===false,'no fake clipboard claim');
   }
  }finally{window.fetch=originalFetch;}
  const exportDenied=await fetch('/api/browser/browsing/tabs/foreign/export',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:'visible'})});assert(exportDenied.status===404,'foreign export target refused');
  const bravoRow=await wait(()=>document.querySelector('[role="tab"][title="Generated Bravo"]'),'inactive tab row for split');
  const rowRect=bravoRow.getBoundingClientRect();bravoRow.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2,clientX:rowRect.left+20,clientY:rowRect.top+20}));
  const splitItem=await wait(()=>[...document.querySelectorAll('[role="menuitem"],button')].find(el=>el.textContent.trim()==='Open in split view'&&!el.disabled),'split menu enabled');splitItem.click();
  await wait(()=>document.querySelector('[data-split]'),'actual split rendered');
  const rightPane=await wait(()=>[...document.querySelectorAll('[data-split] [data-browser-live]')].find(el=>el.dataset.browserTab===bravo.id),'right streamed pane');
  rightPane.focus();assert(document.activeElement===rightPane,'real DOM focus reaches right pane');
  rightPane.querySelector('img').dispatchEvent(new KeyboardEvent('keydown',{key:'f',code:'KeyF',metaKey:true,bubbles:true,cancelable:true}));
  const rightFind=await wait(()=>document.querySelector('input[aria-label="Find in page"]'),'find opens immediately from right pane');
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(rightFind,'BravoWord');rightFind.dispatchEvent(new Event('input',{bubbles:true}));
  await wait(()=>rightFind.parentElement.textContent.includes('1 match'),'find searches the newly focused right pane');
  await wait(async()=> (await view()).tabs.find(t=>t.active)?.id===bravo.id,'streamed split focus selects right tab');
  assert(document.querySelector('input[aria-label="Address"]').value.includes('/b'),'address bar follows the focused right tab');
  document.querySelector('button[aria-label="Close"]').click();
  const leftPane=[...document.querySelectorAll('[data-split] [data-browser-live]')].find(el=>el.dataset.browserTab===alpha.id);
  leftPane.focus();rightPane.focus();leftPane.focus();
  await wait(async()=> (await view()).tabs.find(t=>t.active)?.id===alpha.id,'latest rapid focus selects left tab');
  document.querySelector('button[aria-label="Close split view"]').click();await wait(()=>!document.querySelector('[data-split]'),'split closes');
  await call('/api/browser/sessions/browsing/fit',{target:alpha.id,w:700,h:500,scale:1});
  await call('/api/browser/sessions/browsing/watch',{target:alpha.id,w:700,h:500,viewer:'personal-proof'});

  const saved=await invoke('save',{url:fixture.pageOrigin+'/a',username:'generated-personal-user',password:'generated-personal-password',note:'generated personal note'});const id=saved.login.id;assert(!JSON.stringify(saved).includes('generated-personal-password'),'private save returns metadata');
  const chip=await wait(()=>document.querySelector('button[aria-label="Passwords for this site"]'),'rendered saved-password chip');chip.click();
  const savedChoice=await wait(()=>[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='generated-personal-user'),'saved login in actual password popover');savedChoice.click();
  const metadata=await(await fetch('/api/browser/browsing/passwords')).text();assert(!metadata.includes('generated-personal-password'),'no password in HTTP metadata');
  const activeImage=await wait(()=>{const el=document.querySelector('img[alt="The browser’s page"]');return el?.isConnected&&el.complete&&el.naturalWidth>0&&el;},'current page image after closing split');
  const rect=activeImage.getBoundingClientRect(),x=rect.left+rect.width*40/700,y=rect.top+rect.height*138/500;
  for(const [type,buttons] of [['pointerdown',1],['pointerup',0]])activeImage.dispatchEvent(new PointerEvent(type,{bubbles:true,clientX:x,clientY:y,button:0,buttons,pointerId:1,pointerType:'mouse'}));
  await wait(async()=>{const v=await view();return v.tabs.find(t=>t.id===alpha.id&&t.url.includes('/submitted'));},'filled form reaches generated server through real UI pointer input');
  const bridge=window.hydorDesktop.passwords;
  const caps=await bridge.passkeys();assert(caps.securityKeys===false&&caps.synced===false&&caps.browserWindow===false,'Streamed browser does not advertise physical passkeys');
  try {
   await call('/api/browser/settings',{headless:false},'PUT');
   const runningCaps=await bridge.passkeys();assert(runningCaps.securityKeys===false&&runningCaps.browserWindow===false,'A saved window setting cannot change the running headless browser capability');
  } finally {await call('/api/browser/settings',{headless:true},'PUT');}
  const list=()=>call('/api/browser/browsing/passwords');
  const clickPage=()=>{const img=document.querySelector('img[alt="The browser’s page"]'),r=img.getBoundingClientRect();for(const [type,buttons]of [['pointerdown',1],['pointerup',0]])img.dispatchEvent(new PointerEvent(type,{bubbles:true,clientX:r.left+r.width*40/700,clientY:r.top+r.height*138/500,button:0,buttons,pointerId:1,pointerType:'mouse'}));};
  const manual=async(how,username='generated-manual-user',password='generated-manual-password')=>{
    await call('/api/browser/browsing/go',{text:fixture.pageOrigin+'/manual',tab:alpha.id});
    await wait(async()=> (await bridge.tab(alpha.id)).password,'manual login fields');
    await call('/api/browser/sessions/browsing/input',{target:alpha.id,events:[{t:'mouse',type:'down',x:40/700,y:38/500,button:'left',clicks:1},{t:'mouse',type:'up',x:40/700,y:38/500,button:'left',clicks:1},{t:'text',text:username},{t:'mouse',type:'down',x:40/700,y:78/500,button:'left',clicks:1},{t:'mouse',type:'up',x:40/700,y:78/500,button:'left',clicks:1},{t:'text',text:password}]});
    await call('/api/browser/sessions/browsing/watch',{target:alpha.id,w:700,h:500,viewer:'personal-proof'});
    clickPage();const bar=await wait(()=>[...document.querySelectorAll('[role=region][aria-label="Question about this page"]')].find(region=>region.textContent.includes('Save the password for '+username)),'actual Save password bar after success');
    const pending=await bridge.pending();assert(pending.length===1&&!JSON.stringify(pending).includes(password),'pending metadata has no password');
    const show=[...bar.querySelectorAll('button')].find(b=>b.textContent.trim()==='Show');show.click();await wait(()=>document.body.textContent.includes(password),'Show reads pending password privately');
    const action=[...bar.querySelectorAll('button')].find(b=>b.textContent.trim()===how);assert(action,'pending action exists');action.click();
    await wait(async()=>!(await bridge.pending()).length,'explicit pending answer removes question');
  };
  await manual('Not now');assert((await list()).logins.length===1,'Not now never writes a login');
  await manual('Save');await wait(async()=> (await list()).logins.length===2,'Save explicitly persists the captured sign-in');
  const http=JSON.stringify(await list());assert(!http.includes('generated-manual-password'),'captured password never reaches HTTP metadata');
  await call('/api/browser/browsing/go',{text:fixture.pageOrigin+'/signup',tab:alpha.id});
  await wait(async()=> (await bridge.tab(alpha.id)).signup,'signup fields');
  await call('/api/browser/sessions/browsing/input',{target:alpha.id,events:[{t:'mouse',type:'down',x:40/700,y:38/500,button:'left',clicks:1},{t:'mouse',type:'up',x:40/700,y:38/500,button:'left',clicks:1},{t:'text',text:'generated-manual-user'}]});
  const signupChip=await wait(()=>document.querySelector('button[aria-label="Passwords for this site"]'),'signup password chip');signupChip.click();
  const generate=await wait(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Suggest a strong password'),'actual strong-password choice');generate.click();
  await new Promise(r=>setTimeout(r,1200));clickPage();
  await wait(async()=> (await bridge.pending()).length===1,'generated signup yields an explicit pending question');
  const dismiss=await wait(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Not now'),'signup Not now');dismiss.click();
  await wait(async()=>!(await bridge.pending()).length,'signup dismissed without another saved login');
  await manual('Never for this site','generated-never-user','generated-never-password');
  const afterNever=await list();assert(afterNever.never.some(site=>site.host===new URL(fixture.pageOrigin).host)&&afterNever.logins.length===2,'Never records the site without saving another login');
  const siteTabs=[];
  for(const tag of ['normal','private','peer']){
   const origin=tag==='peer'?fixture.pageOrigin.replace('127.0.0.1','localhost'):fixture.pageOrigin;
   await call('/api/browser/browsing/tabs',{url:origin+'/site-fixture?tag='+tag+'&seed=1',private:tag==='private'});
   const tab=await wait(async()=> (await view()).tabs.find(t=>t.title==='Generated site '+tag),'generated '+tag+' site fixture');siteTabs.push(tab);
   await wait(async()=> (await call('/api/browser/sessions/browsing/find',{target:tab.id,text:'State '+tag+' '+tag+' '+tag})).count===1,'seeded '+tag+' site state');
  }
  const normalSite=siteTabs[0];
  await call('/api/browser/sessions/browsing/tab',{id:normalSite.id});
  const wrongClear=await fetch('/api/browser/browsing/tabs/foreign/clear-site',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:normalSite.url})});assert(wrongClear.status===404,'foreign site deletion refused');
  const staleClear=await fetch('/api/browser/browsing/tabs/'+normalSite.id+'/clear-site',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:normalSite.url+'changed'})});assert(staleClear.status===409,'changed confirmation refused');
  await wait(()=>document.querySelector('input[aria-label="Address"]')?.value.includes('/site-fixture?tag=normal'),'site info follows the selected normal fixture');
  const openDelete=async()=>{
   const siteButton=await wait(()=>document.querySelector('button[aria-label="Site information"]'),'real Site information button');siteButton.click();
   const row=await wait(()=>[...document.querySelectorAll('[role="dialog"] div')].find(el=>el.children.length===3&&el.textContent.includes('Cookies and site data')&&el.querySelector('button')),'real site-data row');
   const button=row.querySelector('button');assert(!button.disabled,'owned Tauri site deletion enabled');button.click();
   return wait(()=>[...document.querySelectorAll('[role="dialog"]')].find(el=>el.textContent.includes('Delete cookies and site data')&&el.textContent.includes('You’ll be signed out')),'explicit site deletion confirmation');
  };
  let confirmation=await openDelete();[...confirmation.querySelectorAll('button')].find(el=>el.textContent.trim()==='Cancel').click();
  await wait(async()=> (await call('/api/browser/sessions/browsing/find',{target:normalSite.id,text:'State normal normal normal'})).count===1,'Cancel preserves site data');
  // The site-info popover remains open after cancelling its confirmation.
  const existingInfo=[...document.querySelectorAll('[role="dialog"]')].find(el=>el.textContent.includes('Cookies and site data'));
  if(existingInfo)document.querySelector('button[aria-label="Site information"]').click();
  const beforeDelete=(await view()).tabs.find(t=>t.id===normalSite.id).loadedAt;
  confirmation=await openDelete();[...confirmation.querySelectorAll('button')].find(el=>el.textContent.trim()==='Delete').click();
  await wait(async()=> (await view()).tabs.find(t=>t.id===normalSite.id)?.loadedAt>beforeDelete,'selected page reload completes after deletion');
  await wait(async()=> (await call('/api/browser/sessions/browsing/find',{target:normalSite.id,text:'State missing missing missing'})).count===1,'real UI clears cookie HTTP-only cookie and local storage after reload');
  for(const [tab,tag] of [[siteTabs[1],'private'],[siteTabs[2],'peer']]){
   const beforeReload=(await view()).tabs.find(t=>t.id===tab.id).loadedAt;
   await call('/api/browser/browsing/tabs/'+tab.id+'/reload',{});
   await wait(async()=> (await view()).tabs.find(t=>t.id===tab.id)?.loadedAt>beforeReload,'retained '+tag+' page reload completes');
   await wait(async()=> (await call('/api/browser/sessions/browsing/find',{target:tab.id,text:'State '+tag+' '+tag+' '+tag})).count===1,'site deletion preserves '+tag+' context');
  }
  for(const tab of siteTabs)await call('/api/browser/browsing/tabs/'+tab.id,undefined,'DELETE');
  await call('/api/browser/sessions/browsing/tab',{id:alpha.id});
  assert((await list()).logins.length===2,'site deletion preserves encrypted saved logins');
  const extensionState=await call('/api/browser/extensions'),savedExtension=extensionState.extensions.find(e=>e.name==='Generated saved extension awaiting review');assert(savedExtension&&!savedExtension.runtimeId,'Legacy settings grant no running extension');
  const openExtensions=async()=>{document.querySelector('button[aria-label="Menu"]').click();const item=await wait(()=>[...document.querySelectorAll('[role="menuitem"],button')].find(el=>el.textContent.trim()==='Extensions'),'Extensions menu item');item.click();return wait(()=>document.querySelector('section[aria-label="Extensions"]'),'Extensions panel');};
  let extensionPanel=await openExtensions();const reviewButton=await wait(()=>[...extensionPanel.querySelectorAll('button')].find(el=>el.textContent.trim()==='Review access'),'Visible review button');reviewButton.click();
  const reviewSection=await wait(()=>extensionPanel.querySelector('section[aria-label="Extension access review"]'),'Permission review section');await wait(()=>reviewSection.textContent.includes('Site access')&&reviewSection.textContent.includes(fixture.pageOrigin),'Exact generated site access displayed');assert(reviewSection.textContent.includes('scripting'),'Requested API access displayed');
  [...reviewSection.querySelectorAll('button')].find(el=>el.textContent.trim()==='Approve copy').click();
  await wait(async()=> (await call('/api/browser/extensions')).extensions.find(e=>e.id===savedExtension.id)?.runtimeId,'Approved copy actually active');
  const pinExtension=await wait(()=>extensionPanel.querySelector('button[aria-label="Pin to toolbar"]'),'Extension pin switch');pinExtension.click();await wait(async()=> (await call('/api/browser/extensions')).extensions.find(e=>e.id===savedExtension.id)?.pinned,'Pin choice saved');
  extensionPanel.querySelector('button[aria-label="Close"]').click();await call('/api/browser/browsing/tabs',{url:fixture.pageOrigin+'/a?extension-ui'});
  const extensionTab=await wait(async()=> (await view()).tabs.find(t=>t.url.includes('extension-ui')),'Extension QA tab');
  await wait(async()=> (await call('/api/browser/sessions/browsing/find',{target:extensionTab.id,text:'Generated extension ready'})).count===1,'Generated worker listener is ready');
  const actionButton=await wait(()=>document.querySelector('button[title="Generated extension action"]'),'Actual extension toolbar button');actionButton.click();
  await wait(async()=> (await view()).tabs.some(t=>t.id===extensionTab.id&&t.title==='Generated extension action completed'),'Toolbar action changes actual Chromium document');
  extensionPanel=await openExtensions();const disable=await wait(()=>extensionPanel.querySelector('button[aria-label="Turn off Generated saved extension awaiting review"]'),'Disable extension switch');disable.click();
  await wait(async()=> !(await call('/api/browser/extensions')).extensions.find(e=>e.id===savedExtension.id)?.runtimeId,'Disabling removes active copy');
  await call('/api/browser/extensions/'+savedExtension.id,{enabled:true,pinned:false},'PATCH');assert(!(await call('/api/browser/extensions')).extensions.find(e=>e.id===savedExtension.id)?.runtimeId,'Re-enabling does not recreate withdrawn approval');extensionPanel.querySelector('button[aria-label="Close"]').click();
  const readingUrl=fixture.pageOrigin+'/reading-actions';await call('/api/browser/browsing/tabs',{url:readingUrl});
  const readingTab=await wait(async()=>(await view()).tabs.find(t=>t.url===readingUrl&&t.title==='Generated reading actions'&&!t.loading&&t.loadedAt>0),'Reading actions fixture');
  await call('/api/browser/sessions/browsing/watch',{target:readingTab.id,w:700,h:500,viewer:'reading-proof'});
  const readingBase='/api/browser/sessions/browsing',readingActions=[],translationRequests=[];let sessionSubmissions=0;
  window.__hydorReadingDiagnostics={responses:readingActions};
  const readingFetch=window.fetch;window.fetch=async(...args)=>{
   const url=String(args[0]),method=args[1]?.method?.toUpperCase()||'GET';
   if(url==='/api/sessions'&&method==='POST'){sessionSubmissions++;throw Error('Opening a question must not submit a session');}
   if(url==='/api/browser/browsing/translate'&&method==='POST'){const body=JSON.parse(args[1].body);translationRequests.push(body);assert(body.text.trim()==='Generated reading selection','Only the explicitly selected generated words are translated');return new Response(JSON.stringify({text:'Generated local translation',from:'en',model:'Generated fixture'}),{status:200,headers:{'content-type':'application/json'}});}
   const response=await readingFetch.apply(window,args);if(url===readingBase+'/context'&&args[1]?.body&&JSON.parse(args[1].body).op==='prepare'){const reply=await response.clone().json();window.__hydorReadingDiagnostics.lastPreparation={status:response.status,url:reply.context?.url,selection:reply.context?.selection,private:reply.context?.personal?.private};}if(url===readingBase+'/context'&&args[1]?.body){const body=JSON.parse(args[1].body);if(body.op==='pick'){const entry={action:body.action,status:response.status};readingActions.push(entry);void response.clone().json().then(reply=>{entry.command=reply.command;});}}return response;
  };
  const readingMenu=async(id,label)=>{
   const v=await view(),picture=await wait(()=>{const el=document.querySelector('[data-browser-key="browsing"][data-browser-tab="'+id+'"] img[alt="The browser’s page"]');if(!el?.isConnected||!el.complete||el.naturalWidth<=0||!el.getAttribute('src')?.startsWith('data:image/jpeg')||el.classList.contains('invisible')||el.closest('[data-browser-live]')?.tabIndex!==0)return;const bounds=el.getBoundingClientRect();return bounds.width>0&&bounds.height>0&&el;},'Reading page pixels'),r=picture.getBoundingClientRect(),before=readingActions.length;
   window.__hydorReadingDiagnostics.picture={target:id,className:picture.className,rect:r.toJSON(),connected:picture.isConnected,viewport:v.viewport,driver:v.driver,active:v.tabs.find(t=>t.active)?.id};
   picture.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2,clientX:r.left+r.width*100/v.viewport.w,clientY:r.top+r.height*35/v.viewport.h}));
   const menu=await wait(()=>document.querySelector('[role="menu"]'),'Reading menu');if(!label)return menu;
   const item=await wait(()=>[...menu.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith(label)&&!b.disabled),'Reading action '+label);item.click();await wait(()=>readingActions.length===before+1,'Reading action response');assert(readingActions[before].status===200,'Reading action succeeds');await wait(()=>!document.querySelector('[role="menu"]'),'Reading menu closes');
  };
  const readingSelection=async id=>{const v=await view();await call(readingBase+'/input',{target:id,events:[{t:'mouse',type:'down',x:100/v.viewport.w,y:35/v.viewport.h,clicks:3},{t:'mouse',type:'up',x:100/v.viewport.w,y:35/v.viewport.h,clicks:3}]});return wait(async()=>{const current=await view(),capture=await call(readingBase+'/context',{op:'prepare',target:id,x:100/current.viewport.w,y:35/current.viewport.h});return capture.context.selection.trim()==='Generated reading selection'&&capture;},'Actual generated page selection');};
  try{
   await readingMenu(readingTab.id,'Bookmark this page');await wait(async()=>(await call('/api/browser/bookmarks')).nodes.some(n=>n.url===readingUrl&&n.title==='Generated reading actions'),'Existing bookmark store updated');
   await readingMenu(readingTab.id,'Read this page later');await wait(async()=>(await call('/api/browser/browsing/later')).items.some(n=>n.url===readingUrl),'Existing Read later store updated');
   await readingSelection(readingTab.id);await readingMenu(readingTab.id,'Ask an agent about');
   const question=await wait(()=>{const el=document.querySelector('textarea[aria-label="Your question about this page"]');if(!el)return;const r=el.getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth&&document.body.innerText.includes('Generated reading selection')&&document.querySelector('button[aria-label="Leave it out"]')&&el;},'Visible quoted Ask panel');assert(question.value==='','No invented or submitted question');const readingQuestionBounds=question.getBoundingClientRect().toJSON();window.__hydorReadingDiagnostics.questionBounds=readingQuestionBounds;window.__hydorReadingDiagnostics.windowWidth=innerWidth;
   const panel=question.closest('.bg-sidebar');assert(panel,'Existing Ask panel container');panel.querySelector('button[aria-label="Close"]').click();await wait(()=>!document.querySelector('textarea[aria-label="Your question about this page"]'),'Ask closes without sending');assert(sessionSubmissions===0,'No session submission from opening Ask');
   await readingSelection(readingTab.id);await readingMenu(readingTab.id,'Translate');const translation=await wait(()=>[...document.querySelectorAll('[role="dialog"]')].find(el=>el.innerText.includes('Generated local translation')),'Existing translation dialog uses generated local response');[...translation.querySelectorAll('button')].find(b=>b.textContent.trim()==='Close').click();await wait(()=>!translation.isConnected,'Translation dialog closed');assert(translationRequests.length===1,'Only explicit translation runs');
   await call('/api/browser/browsing/tabs',{url:readingUrl+'?private',private:true});const privateReading=await wait(async()=>(await view()).tabs.find(t=>t.private&&t.url===readingUrl+'?private'&&!t.loading&&t.loadedAt>0),'Private reading page');await call(readingBase+'/watch',{target:privateReading.id,w:700,h:500,viewer:'private-reading-proof'});
   const privateCapture=await readingSelection(privateReading.id);assert(privateCapture.context.personal.private===true,'Server marks private personal context');const menu=await readingMenu(privateReading.id);assert(![...menu.querySelectorAll('button')].some(b=>b.textContent.startsWith('Ask an agent about')),'Private selection has no Ask action');assert([...menu.querySelectorAll('button')].some(b=>b.textContent.startsWith('Translate')),'Private selection keeps explicit translation');document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));await wait(()=>!document.querySelector('[role="menu"]'),'Private menu dismissed');
   const current=await view(),privateTicket=await call(readingBase+'/context',{op:'prepare',target:privateReading.id,x:100/current.viewport.w,y:35/current.viewport.h});const denied=await fetch(readingBase+'/context',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({op:'pick',target:privateReading.id,token:privateTicket.token,action:'ask-selection'})});assert(denied.status===409,'Backend independently refuses private Ask');assert(sessionSubmissions===0,'Private refusal creates no session');
   await call('/api/browser/browsing/tabs/'+privateReading.id,undefined,'DELETE');await call('/api/browser/browsing/tabs/'+readingTab.id,undefined,'DELETE');
  }finally{window.fetch=readingFetch;}
  const result={readingQuestionVisible:true,readingQuestionBounds:window.__hydorReadingDiagnostics.questionBounds,readingWindowWidth:window.__hydorReadingDiagnostics.windowWidth,readingMenuActions:true,readingAskNoSend:true,readingTranslationUI:true,readingPrivateAskDenied:true,iframeEditableContextUI:true,richEditableContextUI:true,editableContextUI:true,editableCutUI:true,scratchClipboardOnly:true,streamedContextLink:true,streamedContextPrivate:true,streamedContextKeyboard:true,streamedContextFences:true,printMenuUI:true,printKeyboardUI:true,printTargetDenied:true,printForwardedDenied:true,printNoNativePrinter:true,extensionReviewUI:true,extensionPermissionsUI:true,extensionActionUI:true,extensionDisableUI:true,extensionNoLegacyGrant:true,markupPrivateDenied:true,markupEditor:true,markupCapture:true,markupPick:true,markupTabFence:true,markupZoomFence:true,siteDataIsolation:true,siteDataConfirmation:true,siteDataChangedPageDenied:true,uiEntry:true,passwordChipFill:true,pendingShow:true,pendingDismiss:true,pendingSave:true,pendingNever:true,strongPasswordUI:true,passkeysTruthful:true,passkeysActualMode:true,keyboardFind:true,realFindBar:true,ownedChromium:true,realPixels:true,pageExports:true,splitFocus:true,splitAddress:true,splitFind:true,splitRapidFocus:true,layoutZoom:true,privateZoom:true,zoomMenu:true,zoomKeys:true,zoomDefault:true,hiddenFixtureWatch:true,tabScopedFind:true,caseSensitive:true,tabScopedFit:true,foreignFitDenied:true,privateNativeFill:true,metadataOnlyHTTP:true,recordId:id,target:alpha.id};
  sessionStorage.setItem('personal-proof',JSON.stringify(result));location.reload();
 }catch(error){let browserState,snapshot,fields;try{browserState=await view();const target=browserState.tabs?.[0]?.id;if(target){snapshot=await call('/api/browser/browsing/tabs/'+target+'/snapshot',{});fields=await invoke('tab',{target});}}catch{}window.__hydorScratchProof={done:true,ok:false,readingDiagnostics:window.__hydorReadingDiagnostics,questionNodes:[...document.querySelectorAll('textarea[aria-label="Your question about this page"]')].map(el=>({rect:el.getBoundingClientRect().toJSON(),parentText:el.parentElement?.parentElement?.textContent?.slice(0,1200)})),editDiagnostics:window.__hydorEditDiagnostics,menuButtons:[...document.querySelectorAll('[role="menu"] button')].map(el=>({label:el.textContent.trim(),disabled:el.disabled})),bodyTail:document.body.innerText.slice(-1200),error:String(error.message||error),browserState,snapshot,fields,path:location.pathname,body:document.body.innerText.slice(0,700),keychainUsed:false};}
})();
