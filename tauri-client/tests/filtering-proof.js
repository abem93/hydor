// Actual hidden WebKit, private IPC and generated local Chromium requests only.
(async()=>{
 if(window.__hydorFilteringRunning)return;window.__hydorFilteringRunning=true;
 const fixture=__FIXTURE__,assert=(value,label)=>{if(!value)throw Error(label);};
 const wait=async(fn,label)=>{const end=Date.now()+25000;while(Date.now()<end){window.__hydorScratchProof={done:false,waiting:label};const value=await fn();if(value)return value;await new Promise(resolve=>setTimeout(resolve,80));}throw Error('Timeout: '+label);};
 const call=async(url,body,method=body===undefined?'GET':'POST')=>{const response=await fetch(url,{method,headers:{'content-type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});assert(response.ok,url+': '+response.status);return response.json();};
 const view=async()=>(await call('/api/browser/sessions/browsing')).view;
 const received=async()=>{const response=await fetch(fixture.origin+'/qa-received',{credentials:'omit'});assert(response.ok,'Generated request ledger');return response.json();};
 const page=async id=>window.hydorDesktop.browserFiltering.adblockPage(id);
 const blocked=async id=>wait(async()=>{const current=(await view()).tabs.find(tab=>tab.id===id);if(!current||current.loading||!current.loadedAt)return;const counts=await page(id);return counts.ads+counts.trackers>0&&counts;},'actual blocked request in selected tab');
 const open=async(privateMode,name)=>{const url=fixture.origin+'/page?case='+name;await call('/api/browser/browsing/tabs',{url,private:privateMode});return wait(async()=>{const tab=(await view()).tabs.find(tab=>tab.url===url&&tab.active);return tab&&!tab.loading&&tab.loadedAt&&tab;},'generated '+name+' tab');};
 const toggle=async()=>{(await wait(()=>document.querySelector('button[aria-label^="Ad blocker:"],button[aria-label="Ads are allowed on this site"]'),'actual filtering shield')).click();(await wait(()=>document.querySelector('button[role="switch"][aria-label="Block ads on this site"]'),'actual site filtering switch')).click();};
 try{
  await wait(async()=>(await fetch('/api/sessions')).ok,'private automatic sign-in');
  assert(window.hydorDesktop?.browserMode==='streamed','actual owned browser mode');
  const saved=sessionStorage.getItem('filtering-proof');
  if(saved){
   const result=JSON.parse(saved),prefs=await call('/api/browser/browsing/prefs');assert(prefs.adblock&&prefs.allowAds.length===0,'existing preferences survive reload');
   await wait(async()=>(await view()).open,'owned browser retained after WebKit reload');const tab=await open(false,'after-reload');await blocked(tab.id);assert((await received()).length===result.allowedRequests,'reloaded window keeps normal blocking');
   window.__hydorScratchProof={...result,done:true,ok:true,reload:true,ordinaryStartup:true,documentVisibility:document.visibilityState,cookieExposed:document.cookie.includes('wa_session=')};return;
  }
  if(location.pathname!=='/browser'){location.href='/browser?url='+encodeURIComponent(fixture.origin+'/blank');return;}
  await wait(async()=>(await view()).open,'ordinary Browser page starts actual Chromium');
  await wait(async()=>{const stats=await window.hydorDesktop.browserFiltering.adblockStats();return stats.lists.rules>0&&!stats.lists.updating;},'ordinary startup builds generated fresh-cache lists');
  assert(document.querySelector('input[aria-label="Address"]'),'actual Browser controls render');
  const normal=await open(false,'normal');await blocked(normal.id);assert((await received()).length===0,'normal request never reaches generated server');
  const priv=await open(true,'private'),privateCounts=await blocked(priv.id);assert(privateCounts.since===0&&privateCounts.siteTotal===0,'private counters expose no durable site total or timestamp');assert((await received()).length===0,'private request never reaches generated server');
  await toggle();await wait(async()=>(await call('/api/browser/browsing/prefs')).allowAds.includes('127.0.0.1'),'real site allowance saved');await wait(async()=>(await received()).length>0,'allowed request reaches generated server');const allowedRequests=(await received()).length;
  await wait(async()=>{const counts=await page(priv.id);return counts.ads+counts.trackers===0;},'allowed page no longer blocked');
  await toggle();await wait(async()=>!(await call('/api/browser/browsing/prefs')).allowAds.includes('127.0.0.1'),'real site allowance removed');await blocked(priv.id);assert((await received()).length===allowedRequests,'reenabled filtering blocks the automatic reload');
  await call('/api/browser/browsing/tabs/'+priv.id,undefined,'DELETE');await call('/api/browser/sessions/browsing/tab',{id:normal.id});
  (await wait(()=>document.querySelector('button[aria-label^="Ad blocker:"]'),'normal filtering shield')).click();(await wait(()=>[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='Statistics'),'actual Statistics action')).click();
  const panel=await wait(()=>document.querySelector('section[aria-label="Ad blocker"]'),'actual Statistics panel');assert(!panel.textContent.includes('Update the desktop app'),'native filtering capability is recognized');
  (await wait(()=>[...panel.querySelectorAll('button')].find(button=>button.textContent.trim()==='Reset statistics'),'actual statistics reset')).click();(await wait(()=>[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='Reset'),'actual reset confirmation')).click();
  await wait(async()=>{const stats=await window.hydorDesktop.browserFiltering.adblockStats();return stats.total.ads+stats.total.trackers===0;},'durable native statistics reset');assert((await page(normal.id)).ads+(await page(normal.id)).trackers>0,'reset retains current page counts');panel.querySelector('button[aria-label="Close"]').click();
  sessionStorage.setItem('filtering-proof',JSON.stringify({normalBlocked:true,privateBlocked:true,privateMetadataZero:true,allowSwitchUI:true,reenableSwitchUI:true,statisticsResetUI:true,retainedPageCounts:true,allowedRequests}));location.reload();
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error),path:location.pathname,text:document.body.innerText.slice(-1600),documentVisibility:document.visibilityState};}
})();
