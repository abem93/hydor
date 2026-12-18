// Actual owned scratch WebKit window; generated CSV files and private fixture Trash only.
(async()=>{
 if(window.__hydorPasswordImportRunning)return;window.__hydorPasswordImportRunning=true;
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 const invoke=(op,fields)=>window.__TAURI_INTERNALS__.invoke('password_action',{op,fields});
 const wait=async(fn,label)=>{const end=Date.now()+30000;while(Date.now()<end){window.__hydorScratchProof={done:false,waiting:label};if(await fn())return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const apply=async(token,dry)=>{const response=await fetch('/api/browser/browsing/passwords/import',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token,dry})});const text=await response.text();assert(!text.includes('generated-import-password')&&!text.includes('generated-clean-password'),'HTTP never returns imported password text');return {status:response.status,body:JSON.parse(text)};};
 const denied=async(op,fields)=>{let refused=false;try{await invoke(op,fields);}catch{refused=true;}assert(refused,op+' must be refused');};
 try{
  await wait(async()=>{try{return(await fetch('/api/sessions')).ok;}catch{return false;}},'private sign-in');
  assert(Object.isFrozen(window.hydorDesktop.passwords)&&Object.keys(window.hydorDesktop.passwords).length===17,'saved-password actions use the complete scoped native interface');
  const previous=sessionStorage.getItem('native-import-token');
  if(previous){
   const result=JSON.parse(sessionStorage.getItem('native-import-proof'));
   const again=await apply(previous,true);assert(again.status===200&&again.body.same===1,'private snapshot survives UI reload');
   await denied('import-trash',{token:previous});
   const own=location.pathname+location.search;history.replaceState({},'','/m/foreign/settings');
   await denied('import-pick',{});await denied('import-trash',{token:previous});await denied('fixture-change-import',{token:previous});history.replaceState({},'',own);
   assert(!document.cookie.includes('wa_session='),'private sign-in cookie stays HttpOnly');
   window.__hydorScratchProof={done:true,ok:true,...result,reload:true,forwardedDenied:true,keychainUsed:false,systemTrashUsed:false,systemDialogsUsed:false};return;
  }
  const selected=await invoke('import-pick',{});
  assert(Object.keys(selected).sort().join(',')==='name,token'&&/^[A-Za-z0-9_-]{16}$/.test(selected.token)&&selected.name==='generated-passwords.csv','only an opaque token and display name return to the page');
  await denied('import-pick',{file:'../generated-passwords.csv'});await denied('import-trash',{token:'../token'});
  await denied('import-trash',{token:selected.token});
  const preview=await apply(selected.token,true);assert(preview.status===200&&preview.body.added===1,'preview counts the selected snapshot');
  await invoke('fixture-change-import',{token:selected.token});
  const imported=await apply(selected.token,false);assert(imported.status===200&&imported.body.added===1,'apply uses the original frozen snapshot');
  const list=await(await fetch('/api/browser/browsing/passwords')).json();
  const original=list.logins.find(login=>login.host==='native-import.generated.example');assert(original&&!list.logins.some(login=>login.host==='changed.generated.example'),'editing the source cannot substitute another site');
  assert(await invoke('reveal',{id:original.id})==='generated-import-password','the selected original password was encrypted and imported');
  await denied('import-trash',{token:selected.token});
  const clean=await invoke('import-pick',{file:'generated-clean.csv'});assert(clean.name==='generated-clean.csv','second generated export selected');
  assert((await apply(clean.token,true)).body.added===1,'second preview is independent');await denied('import-trash',{token:clean.token});
  assert((await apply(clean.token,false)).body.added===1,'second selected snapshot applied');assert(await invoke('import-trash',{token:clean.token})===true,'completed unchanged export moves to private fixture Trash');
  assert((await apply(clean.token,true)).status===404,'cleaned-up token no longer references password text');await denied('import-trash',{token:clean.token});
  sessionStorage.setItem('native-import-token',selected.token);sessionStorage.setItem('native-import-proof',JSON.stringify({nativePick:true,opaqueTokenOnly:true,frozenSnapshot:true,metadataOnlyHTTP:true,privateImportedReveal:true,requiresApply:true,changedExportPreserved:true,privateTrash:true,forgottenToken:true,invalidPayloadsDenied:true}));location.reload();
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error.message||error),keychainUsed:false,systemTrashUsed:false,systemDialogsUsed:false};}
})();
