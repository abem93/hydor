(async()=>{
 if(window.__hydorTourProbe)return;window.__hydorTourProbe=true;
 const wait=async(fn,label)=>{const end=Date.now()+20000;while(Date.now()<end){const x=await fn();if(x)return x;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label)};
 const results=[];const box=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right}};
 try{
 await wait(async()=> (await fetch('/api/sessions')).ok,'private sign-in');
 if(!document.querySelector('.tour-page:not([inert]),.tour-hint')){
  if(location.pathname!=='/guide'){location.href='/guide';return;}
  const start=await wait(()=>document.querySelector('button[aria-label="Take the tour"]'),'Take the tour control');start.click();
 }
 let dialog=await wait(()=>document.querySelector('.tour-page:not([inert]),.tour-hint'),'tour');
 for(let i=0;i<6;i++){
  await new Promise(r=>setTimeout(r,500));
  for(const a of document.getAnimations())if(a.effect?.getTiming().iterations!==Infinity)try{a.finish()}catch{}
  dialog=await wait(()=>{const d=document.querySelector('.tour-page:not([inert]),.tour-hint');const t=document.getElementById('tour-title');return d&&t&&t.getBoundingClientRect().width>0?d:null},'active tour step');
  const next=dialog.querySelector('[data-tour-next],.tour-hint-foot button:last-child');
  results.push({step:dialog.dataset.step||document.getElementById('tour-title')?.textContent,viewport:{width:innerWidth,height:innerHeight},title:box(document.getElementById('tour-title')),next:next?{...box(next),disabled:next.disabled,label:next.textContent.trim()}:null,scroll:{width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight},choices:[...dialog.querySelectorAll('.tour-provider,.tour-agents .tour-row')].map(e=>({text:e.textContent.trim().slice(0,80),...box(e)}))});
  if(dialog.dataset.step==='choose'){const pick=[...dialog.querySelectorAll('.tour-provider')].find(b=>b.textContent.includes('Claude'));if(pick?.getAttribute('aria-pressed')!=='true')pick?.click();await new Promise(r=>setTimeout(r,200));}
  if(!next||next.disabled)break;
  const title=document.getElementById('tour-title')?.textContent;next.click();
  await wait(()=>{const t=document.getElementById('tour-title');return t&&t.textContent!==title},'next tour step');
 }
 for(const step of results){for(const name of ['title','next']){const b=step[name];if(!b||b.x < -1||b.y < -1||b.right>step.viewport.width+1||b.bottom>step.viewport.height+1||b.width<20||b.height<20)throw Error('Clipped '+name+' on '+step.step);}}
 if(results.length!==6)throw Error('Six initial steps must be measured');
 window.__hydorScratchProof={done:true,ok:true,geometryWithinViewport:true,tourGeometry:results,scope:'Six initial tour steps; no account sign-in, permission or install controls clicked. Geometry, not screenshots or physical-device acceptance.'};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error),tourGeometry:results,body:document.body.innerText.slice(0,1000)}}
})();
