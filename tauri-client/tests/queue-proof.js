(async()=>{
 if(window.__hydorQueueProofRunning)return;window.__hydorQueueProofRunning=true;
 const fixture=__FIXTURES__,assert=(v,m)=>{if(!v)throw Error(m);};let stage='setup',lastState;
 const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,waiting:label,stage};for(let n=0;n<250;n++){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async(p,body,method=body===undefined?'GET':'POST')=>{const r=await fetch(p,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(r.ok,p+': '+r.status);return r.json();};
 const setText=(el,text)=>{Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(el,text);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
 try{
 let key=sessionStorage.getItem('queue-proof-key');if(!key){await call('/api/tips',{on:false},'PUT');const s=await call('/api/sessions',{agent:fixture.agent,cwd:fixture.work,title:'Generated queue controls QA',model:fixture.model,effort:'low',mode:fixture.mode,extra:{memory:false}});sessionStorage.setItem('queue-proof-key',s.key);location.href='/s/'+encodeURIComponent(s.key);return;}
 const base='/api/sessions/'+encodeURIComponent(key),editor=await wait(()=>document.querySelector('textarea[data-form-type="other"]'),'composer');
 if(sessionStorage.getItem('queue-proof-stage')==='reload'){
  stage='reload';const state=await wait(async()=>{const s=await call(base);return s.summary?.queueHeld&&s.summary?.queue?.length===1&&s;},'remaining paused message');assert(state.summary.queue[0].text.includes('resume'),'correct remaining message');
  const resume=await wait(()=>document.querySelector('button.queue-resume'),'Resume queue');resume.click();
  await wait(async()=>{const s=await call(base);return !s.summary?.queue?.length&&s.live?.status==='idle';},'resumed queue completed');
  window.__hydorScratchProof={done:true,ok:true,generatedDataOnly:true,queueInitiallyFolded:true,queueEditorPreserved:true,sendNowLeavesOtherPaused:true,reloadKeepsPausedQueue:true,resumeQueueCompletes:true};return;
 }
 stage='stream';await wait(async()=>(await call(base)).live?.status==='idle','idle');setText(editor,'Hydor agent check (stop). Write the whole numbers from 1 to 20000, one per line, with nothing else and without using any tools.');(await wait(()=>{const b=document.querySelector('button[aria-label="Send"]');return b&&!b.disabled&&b;},'Send')).click();
 await wait(async()=>{const s=await call(base);return s.live?.status==='working'&&s.overlay?.items?.some(i=>i.kind==='assistant'&&i.text?.length>2);},'streamed text');
 stage='pause';await call(base+'/queue',{text:'Hydor agent check (start). Remember the code word LANTERN-3172. Reply with only the word OK.'});await call(base+'/queue',{text:'Hydor agent check (resume). What was the code word? Reply with only the code word.'});await call(base+'/stop',{});
 await wait(async()=>{const s=await call(base);lastState={live:s.live,queue:s.summary?.queue,held:s.summary?.queueHeld};return (!s.live||s.live.status==='idle')&&s.summary?.queueHeld&&s.summary?.queue?.length===2;},'paused queue');
 const toggle=await wait(()=>document.querySelector('button.queue-toggle'),'queue toggle');assert(toggle.getAttribute('aria-expanded')==='false','queue initially folded');assert(document.querySelector('.queue-preview')?.textContent.includes('LANTERN-3172'),'next message preview');toggle.click();
 stage='edit';let row=await wait(()=>document.querySelector('.queue-message-row'),'queue row');row.querySelector('button[aria-label="More"]').click();(await wait(()=>[...document.querySelectorAll('.queue-row-menu button')].find(b=>b.textContent.trim()==='Edit'),'Edit')).click();
 const edit=await wait(()=>document.querySelector('.queue-messages textarea'),'queue editor');const changed='Hydor agent check (start). Remember the code word LANTERN-3172. Reply with only the word OK. Generated queue edit.';setText(edit,changed);toggle.click();assert(document.querySelector('.queue-messages textarea')===edit,'fold keeps editor mounted');toggle.click();assert(edit.value===changed,'fold preserves unsaved text');
 const save=await wait(()=>[...document.querySelectorAll('.queue-messages button')].find(b=>b.textContent.trim()==='Save'),'Save');save.click();await wait(async()=>(await call(base)).summary?.queue?.[0]?.text===changed,'saved queue edit');
 stage='send one';row=await wait(()=>document.querySelector('.queue-message-row'),'saved row');[...row.querySelectorAll('button')].find(b=>b.textContent.trim()==='Send now').click();
 await wait(async()=>{const s=await call(base);return s.live?.status==='idle'&&s.summary?.queueHeld&&s.summary?.queue?.length===1;},'one sent; other remains paused');
 sessionStorage.setItem('queue-proof-stage','reload');location.reload();
 }catch(error){window.__hydorScratchProof={done:true,ok:false,stage,lastState,error:String(error?.message||error)+' '+String(error?.stack||'')};}
})();
