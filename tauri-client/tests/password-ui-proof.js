// Actual owned scratch WebKit window. All login and clipboard contents are generated.
(async()=>{
 if(window.__hydorPasswordUiRunning)return;window.__hydorPasswordUiRunning=true;
 const assert=(ok,message)=>{if(!ok)throw Error(message);};
 const wait=async(fn,label,ms=30000)=>{const deadline=Date.now()+ms;while(Date.now()<deadline){window.__hydorScratchProof={done:false,waiting:label};const result=await fn();if(result)return result;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+label);};
 const invoke=(op,fields)=>window.__TAURI_INTERNALS__.invoke('password_action',{op,fields});
 try{
  await wait(async()=>{try{return(await fetch('/api/sessions')).ok;}catch{return false;}},'automatic private sign-in');
  assert(Object.isFrozen(window.hydorDesktop.passwords)&&Object.keys(window.hydorDesktop.passwords).length===17,'complete native saved-password action interface');
  if(sessionStorage.getItem('native-password-id')){
   const id=sessionStorage.getItem('native-password-id');
   assert(await invoke('reveal',{id})==='generated-native-password-edited','saved login survives UI reload');
   const result=JSON.parse(sessionStorage.getItem('native-password-result'));
   const own=location.pathname+location.search;
   const pending=invoke('reveal',{id});history.replaceState({},'','/m/foreign/settings');
   let inFlight=false;try{await pending;}catch{inFlight=true;}assert(inFlight,'navigation revokes pending password access');
   for(const op of ['reveal','copy','fixture-clipboard','tab','fill']){
    let denied=false;try{await invoke(op,op==='fixture-clipboard'?{expected:''}:op==='copy'?{id,what:'password'}:op==='tab'?{target:'absent-target'}:op==='fill'?{target:'absent-target',id}:{id});}catch{denied=true;}assert(denied,'forwarded context loses '+op);
   }
   history.replaceState({},'',own);
   assert(!document.cookie.includes('wa_session='),'sign-in cookie remains HttpOnly');
   window.__hydorScratchProof={done:true,ok:true,...result,reload:true,forwardedDenied:true,navigationRevokesPending:true,cookieExposed:false,keychainUsed:false,systemClipboardUsed:false,recordId:id};return;
  }
  const password='generated-native-password',username='generated-native-user';
  const saved=await invoke('save',{url:'https://generated-password.example/login',username,password,note:'generated note'});
  const id=saved?.login?.id;assert(/^lg_[A-Za-z0-9_-]{12}$/.test(id),'created login returns a business record ID');assert(!JSON.stringify(saved).includes(password),'save returns metadata only');
  assert(await invoke('reveal',{id})===password,'private native reveal reads the created login');
  const edited=await invoke('save',{id,password:password+'-edited'});assert(edited.login.id===id,'edit retains the same login record');
  assert(await invoke('reveal',{id})===password+'-edited','private native edit stored the changed password');
  const listed=await(await fetch('/api/browser/browsing/passwords')).text();assert(!listed.includes(password),'HTTP contains no password values');
  for(const [op,fields] of [['tab',{target:'absent-target'}],['fill',{target:'absent-target',id}],['tab',{target:'../target'}],['fill',{target:'generated-target',id,password:'not-accepted'}],['get',{id}],['reveal',{id:'../generated'}],['copy',{id,what:'token'}],['save',{id,password:'x'.repeat(4097)}],['save',{id,password:'generated',what:'pw-get'}]]){
   let denied=false;try{await invoke(op,fields);}catch{denied=true;}assert(denied,'invalid native operation/payload refused');
  }
  assert(await invoke('copy',{id,what:'password'})===true,'password copy crosses native private IPC');
  let clip=await invoke('fixture-clipboard',{expected:password+'-edited'});assert(clip.matches&&clip.active&&clip.expiryMs===30000,'generated clipboard has a 30-second lease');
  const copiedAt=performance.now();
  await wait(async()=>{const value=await invoke('fixture-clipboard',{expected:''});return !value.active&&value.empty;},'30-second clipboard expiry',36000);
  assert(performance.now()-copiedAt>=29000,'expiry uses the production 30-second duration');
  assert(await invoke('copy',{id,what:'username'})===true,'username copy uses the same native path');
  clip=await invoke('fixture-clipboard',{expected:username});assert(clip.matches&&clip.active,'username was copied');
  await invoke('fixture-replace',{text:'later generated external clipboard'});
  await wait(async()=>!(await invoke('fixture-clipboard',{expected:'later generated external clipboard'})).active,'retired lease after later copy',36000);
  clip=await invoke('fixture-clipboard',{expected:'later generated external clipboard'});assert(clip.matches&&!clip.empty,'expiry preserves a newer clipboard value');
  sessionStorage.setItem('native-password-id',id);sessionStorage.setItem('native-password-result',JSON.stringify({created:true,edited:true,privateReveal:true,metadataOnlyHTTP:true,invalidPayloadsDenied:true,personalTargetsDenied:true,clipboardFixture:true,clipboardExpiry:true,laterClipboardPreserved:true}));location.reload();
 }catch(error){window.__hydorScratchProof={done:true,ok:false,error:String(error.message||error),keychainUsed:false,systemClipboardUsed:false};}
})();
