(async()=>{
 if(window.__hydorIncomingProofRunning)return;window.__hydorIncomingProofRunning=true;
 const fixture=__FIXTURES__,stage=sessionStorage.getItem('incoming-stage')||'links';
 const result=JSON.parse(sessionStorage.getItem('incoming-result')||'{}');
 const assert=(value,label)=>{if(!value)throw Error(label);};
 const wait=async(fn,label)=>{const end=Date.now()+25000;while(Date.now()<end){window.__hydorScratchProof={done:false,stage,waiting:label};const value=await fn();if(value)return value;await new Promise(resolve=>setTimeout(resolve,100));}throw Error('Timeout: '+label);};
 const view=async()=>{const response=await fetch('/api/browser/sessions/browsing');assert(response.ok,'owned browser state');return (await response.json()).view;};
 try{
  assert(location.hostname==='127.0.0.1'&&location.port!=='8790','Private owned scratch application');
  await wait(()=>window.hydorDesktop?.defaultBrowser,'Native browser choice bridge');
  if(stage==='links'){
   const state=await wait(async()=>{const state=await view();return state?.tabs&&fixture.urls.every(url=>state.tabs.some(tab=>tab.url===url))?state:null;},'Every incoming page opens in its own tab');
   const tabs=state.tabs.filter(tab=>fixture.urls.includes(tab.url));assert(JSON.stringify(tabs.map(tab=>tab.url))===JSON.stringify(fixture.urls),'Incoming tabs keep arrival order');assert(tabs.every(tab=>!tab.private),'Incoming tabs are normal tabs');
   await wait(()=>['Generated incoming /first','Generated incoming /second','Generated incoming local HTML'].every(title=>[...document.querySelectorAll('[role="tab"]')].some(tab=>tab.getAttribute('title')===title)),'All three incoming browser tab rows render');
   result.incomingTabRows=true;
   result.incomingTabs=true;result.incomingOrder=true;result.normalTabs=true;result.localHTML=true;
   const before=await window.hydorDesktop.defaultBrowser.state();assert(before.state==='no'&&before.can===true&&before.how==='dialog','Generated browser state before the choice');
   sessionStorage.setItem('incoming-result',JSON.stringify(result));sessionStorage.setItem('incoming-stage','default');location.href='/settings?s=browser&find=Default%20browser';return;
  }
  assert(stage==='default','Known proof stage');
  const row=()=>[...document.querySelectorAll('span')].find(node=>node.textContent.trim()==='Default browser')?.parentElement?.parentElement?.parentElement;
  const make=await wait(()=>row()&&[...row().querySelectorAll('button')].find(button=>button.textContent.trim()==='Make default'&&!button.disabled),'Actual Default browser row and enabled Make default');make.click();
  await wait(()=>row()?.textContent.includes('Hydor is your default browser')&&![...row().querySelectorAll('button')].some(button=>button.textContent.trim()==='Make default'),'Actual setting row reports completed generated choice');
  assert((await window.hydorDesktop.defaultBrowser.state()).state==='yes','Native choice persists across reads');
  result.defaultBrowserUI=true;result.generatedChoice=true;result.cookieExposed=document.cookie.includes('wa_session=');assert(!result.cookieExposed,'Private authentication is not exposed');
  window.__hydorScratchProof={...result,done:true,ok:true};
 }catch(error){let tabs;try{tabs=(await view())?.tabs.map(tab=>({url:tab.url,private:!!tab.private}));}catch{}window.__hydorScratchProof={...result,done:true,ok:false,stage,error:String(error?.message||error),generatedTabs:tabs};}
})();
