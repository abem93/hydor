(async()=>{
 if(window.__hydorNavigationWidthRunning)return;window.__hydorNavigationWidthRunning=true;
 const fixture=__FIXTURES__,assert=(v,m)=>{if(!v)throw Error(m);};let stage=sessionStorage.getItem('width-phase')||'setup';
 const results=JSON.parse(sessionStorage.getItem('width-results')||'[]');
 const wait=async(fn,label,resizeWindow)=>{window.__hydorScratchProof={done:false,stage,waiting:label,...(resizeWindow?{resizeWindow}:{})};const end=Date.now()+25000;while(Date.now()<end){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const call=async(path,body,method=body===undefined?'GET':'POST')=>{assert(location.hostname==='127.0.0.1'&&location.port!=='8790','private loopback backend');const r=await fetch(path,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(r.ok,path+': '+r.status+' '+(r.ok?'':await r.text()));return r.json();};
 const prefs=()=>JSON.parse(localStorage.getItem('wa.ui.v1')||'{}');
 const seed=width=>localStorage.setItem('wa.ui.v1',JSON.stringify({...prefs(),navigationWidth:width,sideOpen:true,motion:'off'}));
 const separator=()=>[...document.querySelectorAll('[role="separator"][aria-label="Resize navigation"]')].find(e=>e.getBoundingClientRect().height>0);
 const value=()=>{const n=Number(separator()?.getAttribute('aria-valuenow'));return Number.isFinite(n)?n:null;};
 const snapshot=async(label,width)=>{const e=await wait(()=>separator()&&value()===width&&separator(),'width in '+label);const b=e.parentElement.getBoundingClientRect();assert(Math.abs(b.width-width)<=1,label+' rendered pane matches accessibility width');assert(b.x>=-1&&b.right<=innerWidth+1,label+' pane within viewport');assert(document.documentElement.scrollWidth<=innerWidth+2,label+' page has no horizontal overflow');assert(Number(e.getAttribute('aria-valuemin'))===180,'accessible minimum');const row={label,path:location.pathname+location.search,width:value(),max:Number(e.getAttribute('aria-valuemax')),pane:{x:b.x,width:b.width,right:b.right},viewport:{width:innerWidth,height:innerHeight},saved:prefs().navigationWidth};results.push(row);return e;};
 const rail=label=>[...document.querySelectorAll('[data-rail] button')].find(b=>b.getAttribute('aria-label')===label||b.getAttribute('aria-label')?.startsWith(label+' (')||b.getAttribute('aria-label')?.startsWith(label+': '));
 const open=async(label,width)=>{const tile=await wait(()=>rail(label),'rail '+label);if(tile.getAttribute('aria-current')!=='page')tile.click();await wait(()=>rail(label)?.getAttribute('aria-current')==='page','selected '+label);return snapshot(label,width);};
 const key=async(k,width)=>{const e=separator();assert(e,'resize grip');e.focus();assert(document.activeElement===e,'resize grip receives focus');e.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));await wait(()=>value()===width,'keyboard '+k);assert(prefs().navigationWidth===width,'keyboard width saved');};
 const next=phase=>{sessionStorage.setItem('width-results',JSON.stringify(results));sessionStorage.setItem('width-phase',phase);location.reload();};
 try{
 assert(fixture.work.startsWith('/private/tmp/hydor-native-navigation-width-'),'generated folder only');await wait(async()=>(await fetch('/api/sessions')).ok,'private sign-in');
 if(stage==='setup'){
  const close=document.querySelector('button[aria-label="Close the tour"]');if(close){close.click();await wait(()=>!document.querySelector('.tour-page:not([inert]),.tour-hint'),'existing tour closed');}
  await call('/api/tips',{on:false},'PUT');await call('/api/projects',{name:'Generated navigation',folder:fixture.work,wikiMemory:false,sharedKnowledge:false});await call('/api/git/repos',{path:fixture.work});seed(560);sessionStorage.setItem('width-phase','wide');sessionStorage.setItem('width-results','[]');location.href='/';return;
 }
 if(stage==='wide'){
  await snapshot('Sessions',560);await key('ArrowLeft',550);await key('ArrowRight',560);await key('ArrowRight',560);
  for(const label of ['Files','Projects','Git','Inbox','Jobs','Experiments','Apps','Help','Settings','Agents'])await open(label,560);
  const schedules=await wait(()=>[...document.querySelectorAll('nav[aria-label="Places in Agents"] button')].find(b=>b.textContent.trim()==='Schedules'),'Schedules navigation');schedules.click();await wait(()=>location.pathname==='/agents/schedules','Schedules route');await snapshot('Schedules',560);
  await open('Files',560);seed(180);next('minimum');return;
 }
 if(stage==='minimum'){
  await snapshot('Files minimum',180);await key('ArrowLeft',180);await key('ArrowRight',190);await key('ArrowLeft',180);seed(560);next('responsive');return;
 }
 if(stage==='responsive'){
  await snapshot('Files before shrink',560);await wait(()=>innerWidth===768,'real native shrink',{width:768,height:800});await snapshot('Files clamped',392);assert(prefs().navigationWidth===560,'temporary clamp preserves chosen width');await open('Settings',392);assert(prefs().navigationWidth===560,'sections preserve chosen width while clamped');const help=await wait(()=>rail('Help'),'Help at narrow width');help.click();await wait(()=>rail('Help')?.getAttribute('aria-current')==='page'&&!separator(),'Help intentionally hides column below1024px');results.push({label:'Help narrow',hidden:true,viewport:{width:innerWidth,height:innerHeight},saved:prefs().navigationWidth});
  await wait(()=>innerWidth===1280,'real native widen',{width:1280,height:800});await snapshot('Help restored',560);assert(prefs().navigationWidth===560,'chosen width restored after widening');await open('Settings',560);next('final');return;
 }
 assert(stage==='final','known proof phase');await snapshot('Settings after reload',560);const sessions=await call('/api/sessions');assert(Array.isArray(sessions.sessions)&&sessions.sessions.length===0,'no sessions were created');
 window.__hydorScratchProof={done:true,ok:true,generatedDataOnly:true,sharedAcrossSections:true,keyboardResize:true,minimumAndMaximum:true,realWindowResize:true,chosenWidthPreservedWhileClamped:true,chosenWidthRestored:true,reloadPersistence:true,noSessionStarted:true,sections:results,contentSize:{width:innerWidth,height:innerHeight},physicalInputTested:false,externalDisplayTested:false,providerTested:false,serializationProbe:{nan:NaN,infinite:Infinity}};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,stage,sections:results,path:location.pathname+location.search,width:value(),saved:prefs().navigationWidth,viewport:{width:innerWidth,height:innerHeight},rail:[...document.querySelectorAll('[data-rail] button')].map(b=>b.getAttribute('aria-label')),error:String(error?.message||error)+' '+String(error?.stack||'')};}
})();
