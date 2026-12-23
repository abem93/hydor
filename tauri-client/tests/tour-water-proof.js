(async()=>{
 if(window.__hydorTourWaterRunning)return;window.__hydorTourWaterRunning=true;
 const assert=(v,m)=>{if(!v)throw Error(m);};let stage='setup';const trace={writes:[],samples:0};
 const wait=async(fn,label)=>{window.__hydorScratchProof={done:false,waiting:label,stage,trace};const end=Date.now()+20000;while(Date.now()<end){const v=await fn();if(v)return v;await sleep(100);}throw Error('Timeout: '+label);};
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const active=id=>document.querySelector('.tour-page[data-step="'+id+'"]:not([inert])');
 const water=()=>active('welcome')?.querySelector('.tour-water');
 const pixels=()=>{const c=water()?.querySelector('canvas');assert(c&&[352,464].includes(c.width)&&c.height===c.width,'bounded native canvas');trace.samples++;return c.getContext('2d').getImageData(0,0,c.width,c.height).data;};
 const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 const still=async()=>{await sleep(160);const a=pixels();for(let i=0;i<8;i++){await sleep(100);assert(same(a,pixels()),'paused canvas pixels stay unchanged');}return a.length;};

 let actual,oldMotion;
 try{
 if(location.pathname!=='/guide'){location.href='/guide';return;}
 actual=window.fetch.bind(window);await wait(async()=>(await actual('/api/sessions')).ok,'private sign-in');
 const close=document.querySelector('button[aria-label="Close the tour"]');if(close){close.click();await wait(()=>!document.querySelector('.tour-page:not([inert]),.tour-hint'),'existing tour closed');}
 window.fetch=(input,init)=>{const url=new URL(typeof input==='string'?input:input.url,location.origin),method=(init?.method||(input instanceof Request?input.method:'GET')).toUpperCase();if(url.origin===location.origin&&!['GET','HEAD'].includes(method)&&/^\/api\/(accounts|models|acp-agents|images|videos|audio|memory\/bring-in)(?:\/|$)/.test(url.pathname)){trace.writes.push({path:url.pathname,method});return Promise.reject(Error('Generated fixture refuses setup writes'));}return actual(input,init);};
 oldMotion=document.documentElement.getAttribute('data-motion');
 (await wait(()=>document.querySelector('button[aria-label="Take the tour"]'),'Take the tour')).click();await wait(()=>active('welcome'),'welcome');assert(document.hidden,'This fixture intentionally measures a hidden scratch window');document.documentElement.setAttribute('data-motion','off');await wait(()=>water()?.getAttribute('aria-label')==='Play water animation','motion preference paused');const initial=pixels();let paintedPixels=0;for(let i=3;i<initial.length;i+=4)if(initial[i])paintedPixels++;assert(paintedPixels>1000,'the bounded canvas contains an actual painted mark');await still();
 stage='play';water().click();await wait(()=>water()?.getAttribute('aria-label')==='Pause water animation','play rendered');await still();
 stage='pause';water().click();await wait(()=>water()?.getAttribute('aria-label')==='Play water animation','pause rendered');await still();
 stage='Back';active('welcome').querySelector('[data-tour-next]').click();await wait(()=>active('choose'),'Choose your agents');document.querySelector('button[aria-label="Back"]').click();await wait(()=>water()?.getAttribute('aria-label')==='Play water animation','pause retained through Back');await still();
 stage='preference';document.documentElement.setAttribute('data-motion','full');await wait(()=>water()?.getAttribute('aria-label')==='Pause water animation','motion on applied');await still();document.documentElement.setAttribute('data-motion','off');await wait(()=>water()?.getAttribute('aria-label')==='Play water animation','motion off applied');await still();
 stage='skip confirmation';[...active('welcome').querySelectorAll('button')].find(b=>b.textContent.trim()==='Skip the tour').click();const keep=await wait(()=>[...document.querySelectorAll('[role="dialog"] button')].find(b=>b.textContent.trim()==='Keep going'),'skip confirmation');assert(document.querySelector('.tour-page[data-step="welcome"]')?.closest('[inert]'),'underlying welcome inert');keep.click();await wait(()=>{const page=active('welcome');return page&&!page.closest('[inert]')},'Keep going restores welcome');assert(trace.writes.length===0,'no protected writes');
 const c=water().querySelector('canvas');window.__hydorScratchProof={done:true,ok:true,generatedDataOnly:true,motionOffStill:true,hiddenWindowStopsPixels:true,pauseStopsPixels:true,backRetainsPause:true,preferenceChangesApplied:true,skipConfirmationCancelled:true,noProtectedWrites:true,canvas:{width:c.width,height:c.height},paintedPixels,samples:trace.samples,contentSize:{width:innerWidth,height:innerHeight},hidden:document.hidden,visibleAnimationTested:false,physicalInputTested:false};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,stage,trace,hidden:document.hidden,motion:document.documentElement.dataset.motion,waterHTML:water()?.outerHTML,dialogs:[...document.querySelectorAll('[role="dialog"]')].map(x=>x.textContent.slice(0,700)),error:String(error?.message||error)+' '+String(error?.stack||'')};}
 finally{if(actual)window.fetch=actual;if(oldMotion!==undefined){if(oldMotion===null)document.documentElement.removeAttribute('data-motion');else document.documentElement.setAttribute('data-motion',oldMotion);}}
})();
