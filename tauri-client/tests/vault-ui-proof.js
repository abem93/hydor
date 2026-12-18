// Runs only in the actual owned scratch WebKit window; all recovery material is generated.
(async()=>{
 if(window.__hydorVaultUiRunning)return;window.__hydorVaultUiRunning=true;
 const fixture=__SCM_FIXTURE__;
 const assert=(v,message)=>{if(!v)throw Error(message);};
 const wait=async(fn,label)=>{const deadline=Date.now()+30000;while(Date.now()<deadline){window.__hydorScratchProof={done:false,waiting:label};if(await fn())return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 try {
  await wait(async()=>{try{return(await fetch('/api/sessions')).ok;}catch{return false;}},'private sign-in');
  history.pushState({},'','/settings?s=browser&find=Recovery%20key');dispatchEvent(new PopStateEvent('popstate'));
  await wait(()=>document.body.innerText.includes('Recovery key')&&document.querySelector('[aria-label="Keep the vault’s key in the system’s key store"]'),'rendered native recovery settings');
  const vault=window.hydorDesktop?.vault;assert(vault&&Object.isFrozen(vault),'fixed native vault bridge');assert(Object.isFrozen(window.hydorDesktop.passwords)&&Object.keys(window.hydorDesktop.passwords).length===17,'saved-password actions use the complete scoped native interface');
  const before=await vault.state();assert(before.state.mode==='file','generated fixture uses a file, never Keychain');
  const readProtectedPr=async number=>{
   const url=fixture.origin+'/o/r/pulls/'+number;
   const response=await fetch('/api/chips',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({urls:[url]})});assert(response.ok,'private generated source-control read');
   const body=await response.json();assert(body.chips[url]?.title==='Generated protected PR '+number,'older-key credential authenticates generated provider');assert(!JSON.stringify(body).includes('generated-scm-retained-token'),'no credential in provider metadata');
  };
  await readProtectedPr(1);
  const saved=await vault.saveRecoveryKey();assert(saved&&typeof saved.path==='string'&&saved.path.endsWith('/generated-vault-recovery.txt'),'native generated file saved');
  let overwrite=false;try{await vault.saveRecoveryKey();}catch{overwrite=true;}assert(overwrite,'existing recovery file is never overwritten');
  const recovered=await vault.useRecoveryKey();assert(recovered?.state.mode==='file','generated recovery file accepted');
  assert(!JSON.stringify({before,saved,recovered}).includes('hydor-vault-1-'),'no recovery text in native responses to JavaScript');
  await readProtectedPr(2);
  const navigate=path=>{history.pushState({},'',path);dispatchEvent(new PopStateEvent('popstate'));};
  navigate('/settings?s=scm');await wait(()=>document.body.innerText.includes('generated-scm-user'),'protected source-control account rendered after recovery');assert(!document.body.innerText.includes('generated-scm-retained-token'),'account UI never renders credentials');
  const originalFetch=window.fetch;let denyOnce=true;
  try {
   window.fetch=(input,init)=>{
    const url=new URL(typeof input==='string'?input:input.url,location.href);
    if(denyOnce&&url.origin===location.origin&&url.pathname==='/api/scm/accounts'){denyOnce=false;return Promise.resolve(new Response(JSON.stringify({error:'Generated vault locked'}),{status:423,headers:{'content-type':'application/json'}}));}
    return originalFetch(input,init);
   };
   navigate('/settings?s=browser');await wait(()=>document.querySelector('[aria-label="Keep the vault’s key in the system’s key store"]'),'return to existing recovery controls');
   navigate('/settings?s=scm');await wait(()=>[...document.querySelectorAll('[role="alert"]')].some(el=>el.textContent.includes('Generated vault locked')),'source-control lock is an inline actionable error');
   const retry=[...document.querySelectorAll('[role="alert"] button')].find(button=>button.textContent.trim()==='Try again');assert(retry,'source-control retry is visible');retry.click();
   await wait(()=>document.body.innerText.includes('generated-scm-user')&&![...document.querySelectorAll('[role="alert"]')].some(el=>el.textContent.includes('Generated vault locked')),'retry reads the unchanged protected account');
  }finally{window.fetch=originalFetch;}

  const path=location.pathname+location.search;history.pushState({},'','/m/other/settings');
  let bridgeDenied=false;try{await vault.state();}catch{bridgeDenied=true;}assert(bridgeDenied,'forwarded page loses bridge authority');
  let nativeDenied=false;try{await window.__TAURI_INTERNALS__.invoke('vault_action',{op:'state',on:null});}catch{nativeDenied=true;}assert(nativeDenied,'raw native command rejects forwarded page');
  history.replaceState({},'',path);
  assert(!document.cookie.includes('wa_session='),'private cookie stays HttpOnly');
  window.__hydorScratchProof={done:true,ok:true,sourceControlMetadata:true,sourceControlProviderAfterRecovery:true,sourceControlRetry:true,renderedRecoverySettings:true,privateState:true,recoverySaved:true,overwriteRefused:true,recoveryImported:true,noSecretTextToPage:true,forwardedBridgeDenied:true,forwardedNativeDenied:true,keychainUsed:false,physicalDialogsUsed:false};
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error.message||error)};}
})();
