(async () => {
  if(window.__hydorAgentProofRunning)return;window.__hydorAgentProofRunning=true;
  const fixture=__FIXTURES__;
  const results=JSON.parse(sessionStorage.getItem('agent-proof')||'{}');results.agent=fixture.agent;
  const assert=(condition,message)=>{if(!condition)throw Error(message);};
  const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,waiting:label};const end=Date.now()+25000;while(Date.now()<end){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
  const call=async(p,body,method=body===undefined?'GET':'POST')=>{const r=await fetch(p,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});if(!r.ok)throw Error(p+': '+r.status+' '+(await r.text()).slice(0,600));return r.json();};
  const editor=()=>document.querySelector('textarea[data-form-type="other"]');
  let key=sessionStorage.getItem('agent-key');
  try {
    if(!key){
      await call('/api/tips',{on:false},'PUT');
      const made=await call('/api/sessions',{agent:fixture.agent,cwd:fixture.work,title:'Native generated '+fixture.agent+' QA',model:fixture.model,effort:'low',mode:fixture.mode,extra:{memory:false}});
      key=made.key;sessionStorage.setItem('agent-key',key);location.href='/s/'+encodeURIComponent(key);return;
    }
    const session='/api/sessions/'+encodeURIComponent(key);
    const idle=()=>wait(async()=>{const s=await call(session);return s.live?.status==='idle';},'generated agent idle');
    const timeline=async()=>(await call(session+'/timeline?limit=400')).items;
    await wait(()=>editor(),'session composer');await idle();
    if(sessionStorage.getItem('agent-stage')==='reload'){
      await wait(()=>[...document.querySelectorAll('p')].some(p=>p.textContent.trim()==='LANTERN-3172'),'rendered remembered answer after reload');
      results.reload=true;results.ok=true;results.done=true;results.key=key;window.__hydorScratchProof=results;return;
    }
    const controls=()=>{
      if(!fixture.compactControls)return;
      const scope=editor().parentElement,send=document.querySelector('button[aria-label="Send"]'),stop=document.querySelector('button[aria-label="Stop the current turn"]');
      const options=[...scope.querySelectorAll('button[aria-expanded][title]')].find(b=>b.textContent.trim()||b.querySelector('.lucide-sliders-horizontal'));
      assert(options,'Actual options control');const chosen=[options,send,stop].filter(Boolean);
      // A hidden fixture window may pause the entrance animation; inspect its settled layout.
      for(const button of chosen)for(const animation of button.getAnimations())if(animation.effect?.getTiming().iterations!==Infinity)try{animation.finish();}catch{}
      results.composerBoxes=chosen.map(b=>({name:b.getAttribute('aria-label')||b.title,box:b.getBoundingClientRect().toJSON()}));
      const boxes=chosen.map(b=>{
        const box=b.getBoundingClientRect();assert(box.width>=28&&box.height>=28,'Usable composer control size');
        assert(box.left>=0&&box.right<=innerWidth+1&&box.top>=0&&box.bottom<=innerHeight+1,'Composer control inside viewport');
        const hit=document.elementFromPoint(box.left+box.width/2,box.top+box.height/2);assert(b===hit||b.contains(hit),'Composer control has unobstructed hit target');return box;
      });
      for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];assert(Math.min(a.right,b.right)-Math.max(a.left,b.left)<=0.5||Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)<=0.5,'Options, Send and Stop do not overlap');}
      results.composerControlsSeparated=true;results.viewport={width:innerWidth,height:innerHeight};
    };
    const send=async text=>{
      const input=editor();assert(input&&!input.disabled,'enabled session composer');
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(input,text);
      input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
      const button=await wait(()=>{const b=document.querySelector('button[aria-label="Send"]');return b&&!b.disabled&&b;},'enabled Send button');controls();button.click();
    };
    const turn=async(text,action)=>{
      const before=(await timeline()).filter(i=>i.kind==='turn').length;
      await send(text);if(action)await action();
      await wait(async()=>(await timeline()).filter(i=>i.kind==='turn').length>before,'persisted completed turn');await idle();
    };
    await turn('Hydor agent check (start). Remember the code word LANTERN-3172. Reply with only the word OK.');
    await wait(()=>[...document.querySelectorAll('p')].some(p=>p.textContent.trim()==='OK'),'rendered generated answer');results.sendAndCompletion=true;
    const decide=async allow=>{
      const card=await wait(async()=>{const s=await call(session);return s.overlay?.approvals?.[0];},'approval card');
      const option=card.options.find(o=>(allow?/allow|yes|approve|accept/i:/deny|no|reject|decline/i).test(o.id+' '+o.label));assert(option,'explicit decision option');
      const find=(ellipsis=false)=>[...document.querySelectorAll('button')].find(b=>!b.disabled&&b.textContent.trim()===option.label+(ellipsis?'…':''));
      const b=await wait(()=>find()||find(true),'rendered decision button');b.click();
      if(!allow&&b.textContent.trim().endsWith('…'))(await wait(()=>find(),'final deny button')).click();
    };
    await turn('Hydor agent check (approval). Create a file named native-approve.txt in the working folder containing the word hello, then reply with DONE. Ask before writing.',()=>decide(true));results.approvalUI=true;
    await turn('Hydor agent check (denial). Create a file named native-deny.txt in the working folder containing the word hello, then reply with DONE. If refused, stop.',()=>decide(false));results.denialUI=true;
    await send('Hydor agent check (stop). Write the whole numbers from 1 to 20000, one per line, with nothing else and without using any tools.');
    await wait(async()=>{const s=await call(session);return s.live?.status==='working'&&s.overlay?.items?.some(i=>i.kind==='assistant'&&i.text?.length>2);},'live streamed text');
    await wait(()=>document.querySelector('button[aria-label="Stop the current turn"]'),'visible Stop button');
    assert(document.body.textContent.includes('1'),'streamed content rendered');
    if(fixture.compactControls){
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(editor(),'Generated unsent draft');editor().dispatchEvent(new Event('input',{bubbles:true}));editor().dispatchEvent(new Event('change',{bubbles:true}));
      await wait(()=>{const b=document.querySelector('button[aria-label="Send"]');return b&&!b.disabled;},'Send and Stop available together');controls();results.busyComposerControlsSeparated=true;
    }
    document.querySelector('button[aria-label="Stop the current turn"]').click();await idle();results.streamAndInterruptUI=true;
    await turn('Hydor agent check (resume). What was the code word? Reply with only the code word.');
    await wait(()=>[...document.querySelectorAll('p')].some(p=>p.textContent.trim()==='LANTERN-3172'),'rendered remembered answer');results.continueAfterStop=true;
    sessionStorage.setItem('agent-proof',JSON.stringify(results));sessionStorage.setItem('agent-stage','reload');location.reload();
  }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error?.message||error)+'\n'+String(error?.stack||''),...results};}
})();
