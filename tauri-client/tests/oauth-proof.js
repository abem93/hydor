// The native OS browser opener is stubbed; native IPC, UI, HTTP OAuth and polling are real scratch paths.
(async()=>{
 const fixture=__FIXTURES__;
 const assert=(v,label)=>{if(!v)throw Error(label)};
 const wait=async(fn,label)=>{const end=Date.now()+30000;while(Date.now()<end){const v=await fn();if(v)return v;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label)};
 const call=async(url)=>{const r=await fetch(url);assert(r.ok,'Authenticated '+url);return r.json()};
 const stage=sessionStorage.getItem('oauth-stage');
 const results=JSON.parse(sessionStorage.getItem('oauth-results')||'{}');
 const next=(name,url)=>{sessionStorage.setItem('oauth-stage',name);sessionStorage.setItem('oauth-results',JSON.stringify(results));location.href=url;};
 const dialog=()=>document.querySelector('[role=dialog]');
 const button=(root,label)=>[...root.querySelectorAll('button')].find(b=>b.textContent.trim()===label);
 try{
  await wait(()=>fetch('/api/sessions').then(r=>r.ok,()=>false),'automatic sign-in');
  if(!stage){next('connected','/apps/connected?tab=market');return;}
  let started;
  const nativeFetch=window.fetch.bind(window);
  window.fetch=async(input,options)=>{
   const response=await nativeFetch(input,options);
   if(options?.method==='POST' && /\/api\/(connections\/[^/]+\/oauth|setup\/mcp\/signin)$/.test(String(input))){
    const payload=JSON.parse(options.body||'{}');
    started={...(await response.clone().json()),returnToApp:payload.returnToApp===true};
   }
   return response;
  };
  const before=location.pathname+location.search,ownOrigin=location.origin,ownPath=location.pathname;
  if(stage==='connected'){
   const card=await wait(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes(fixture.name)&&b.textContent.includes('Connect')),'fixture marketplace card');card.click();
   const modal=await wait(dialog,'connection dialog');
   const sign=await wait(()=>[...modal.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith('Sign in to')),'connection sign-in button');sign.click();
  }else if(stage==='mcp'){
   const check=await wait(()=>button(document,'Check connections'),'MCP connection check');check.click();
   const sign=await wait(()=>button(document,'Sign in'),'MCP sign-in action');sign.click();
   const modal=await wait(dialog,'MCP sign-in dialog');
   const start=await wait(()=>button(modal,'Sign in'),'MCP sign-in confirmation');start.click();
  }else throw Error('Unknown OAuth stage');
  await wait(()=>started?.flow&&started.url,'real OAuth start response');
  assert(started.returnToApp,'native UI requests external browser completion');
  assert(new URL(started.url).origin===fixture.provider,'only the local fake provider is used');
  await wait(()=>dialog()?.textContent.includes('Waiting for you to finish signing in'),'native opener completed and dialog waiting');
  assert(location.pathname+location.search===before,'privileged root never navigates to the provider');
  window.__hydorScratchProof={done:false,stage,pendingOpen:{url:started.url,flow:started.flow}};
  await wait(()=>!dialog(),'sign-in dialog closes after polling');
  const flow=await call('/api/connections/flows/'+encodeURIComponent(started.flow));assert(flow.result?.ok,'completed flow polled in app');
  assert(location.origin===ownOrigin && location.pathname===ownPath,'root retained after external completion: '+location.pathname+location.search);
  assert(!document.cookie.split(';').some(v=>v.trim().startsWith('wa_session=')),'native cookie remains private');
  if(stage==='connected'){
   const response=await call('/api/connections');assert(response.connections.some(c=>c.id===fixture.id),'account saved on real backend');
   results.connected=true;next('mcp','/settings?s=mcp');return;
  }
  const response=await call('/api/setup/mcp?cwd='+encodeURIComponent(fixture.home));
  assert(response.servers.some(s=>s.name===fixture.mcp && s.signedIn),'MCP sign-in saved on real backend');
  results.mcp=true;
  window.__hydorScratchProof={done:true,ok:true,...results,rootRetained:true,cookieExposed:false};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,stage,error:String(error)};}
})();
