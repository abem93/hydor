(async()=>{
 if(window.__imageDraftProofRunning)return;window.__imageDraftProofRunning=true;
 const fixture=__FIXTURES__;
 const assert=(v,m)=>{if(!v)throw Error(m);};
 const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,waiting:label};for(let n=0;n<250;n++){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async(p,body,method=body===undefined?'GET':'POST')=>{const r=await fetch(p,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(r.ok,p+': '+r.status);return r.json();};
 let stage='session setup';
 try{
 let key=sessionStorage.getItem('image-draft-key');
 if(!key){await call('/api/tips',{on:false},'PUT');const s=await call('/api/sessions',{agent:fixture.agent,cwd:fixture.work,title:'Generated image draft QA',model:fixture.model,effort:'low',mode:fixture.mode,extra:{memory:false}});sessionStorage.setItem('image-draft-key',s.key);location.href='/s/'+encodeURIComponent(s.key);return;}
 stage='composer';const editor=await wait(()=>document.querySelector('textarea[data-form-type="other"]'),'composer');
 const input=await wait(()=>document.querySelector('input[type="file"]'),'attachment input');
 stage='generate image';const canvas=document.createElement('canvas');canvas.width=64;canvas.height=48;const ctx=canvas.getContext('2d');ctx.fillStyle='#194d92';ctx.fillRect(0,0,64,48);
 const original=await new Promise(r=>canvas.toBlob(r,'image/png'));assert(original,'generated PNG');
 const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()))).map(n=>n.toString(16).padStart(2,'0')).join('');
 stage='attach image';const before=await digest(original);const transfer=new DataTransfer();transfer.items.add(new File([original],'generated-original.png',{type:'image/png'}));input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));
 stage='open viewer';(await wait(()=>document.querySelector('button[aria-label="Show generated-original.png large"]'),'original thumbnail')).click();
 stage='open markup';(await wait(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Mark up'),'Mark up')).click();
 stage='enter feedback';const zoomIn=await wait(()=>document.querySelector('dialog[open] button[aria-label="Zoom in"]'),'zoom control');zoomIn.click();await wait(()=>document.querySelector('dialog[open]')?.textContent.includes('150%'),'zoomed view');const note=await wait(()=>document.querySelector('dialog[open] input[aria-label="Say what to change (optional)"]'),'overall feedback');
 Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(note,'Generated image feedback stays in this draft');note.dispatchEvent(new Event('input',{bubbles:true}));note.dispatchEvent(new Event('change',{bubbles:true}));
 stage='add feedback';(await wait(()=>[...document.querySelectorAll('dialog[open] button')].find(b=>b.textContent.trim()==='Add to message'&&!b.disabled),'enabled Add to message')).click();
 stage='decode feedback';const feedback=await wait(()=>document.querySelector('button[aria-label="Show feedback.png large"] img'),'feedback PNG in draft');
 await wait(()=>feedback.complete&&feedback.naturalWidth===64&&feedback.naturalHeight===48,'decoded feedback dimensions');assert(editor.value.includes('Generated image feedback stays in this draft'),'editable feedback text');
 stage='verify original';const originalImage=document.querySelector('button[aria-label="Show generated-original.png large"] img');assert(originalImage,'original remains attached');const copy=document.createElement('canvas');copy.width=64;copy.height=48;const copyContext=copy.getContext('2d');copyContext.drawImage(originalImage,0,0);const expected=ctx.getImageData(0,0,64,48).data;assert(Array.from(copyContext.getImageData(0,0,64,48).data).every((v,i)=>v===expected[i]),'original rendered pixels unchanged');assert(await digest(original)===before,'generated input bytes unchanged');
 stage='verify no turn';const timeline=await call('/api/sessions/'+encodeURIComponent(key)+'/timeline?limit=400');assert(!timeline.items.some(i=>i.kind==='turn'),'feedback did not start a turn');
 window.__hydorScratchProof={done:true,ok:true,generatedDataOnly:true,canvasToPngDraft:true,originalRenderedPixelsUnchanged:true,generatedInputBytesUnchanged:true,feedbackTextEditable:true,noTurnSent:true,dimensions:{width:feedback.naturalWidth,height:feedback.naturalHeight},zoomedViewPreservesFullImage:true,pointerDrawingTested:false};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,stage,error:String(error?.stack||error)};}
})();
