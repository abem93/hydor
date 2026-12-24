(async () => {
  const fixture = __FIXTURES__;
  const wait = async (fn, label) => {
    const until=Date.now()+15000;
    while(Date.now()<until){const value=await fn();if(value)return value;await new Promise(r=>setTimeout(r,100));}
    throw Error('Timed out: '+label);
  };
  const assert=(value,message)=>{if(!value)throw Error(message);};
  try {
    assert(/\bHydorMac\//.test(navigator.userAgent) && /\bHydorTauri\//.test(navigator.userAgent), 'native desktop identity is present');
    assert(/AppleWebKit\//.test(navigator.userAgent), 'WebKit supplies its real engine identity');
    await wait(()=>fetch('/api/sessions').then(r=>r.ok,()=>false),'authenticated app');
    const bridge=await wait(()=>window.hydorDesktop,'native bridge');
    assert(await bridge.fullDiskAccess()===true,'fixed Full Disk Access settings action crosses native IPC in scratch');
    assert(await bridge.stopComputer()===0,'private native stop confirmed by the actual owned backend');
    let shortcutDenied=false;try{await window.__TAURI_INTERNALS__.invoke('plugin:global-shortcut|register',{shortcuts:['Escape']});}catch(error){shortcutDenied=/not allowed|denied/i.test(String(error));}
    assert(shortcutDenied,'global shortcut registration has no frontend permission');
    const original=location.pathname+location.search;
    for(const path of ['/settings?s=wiki','/apps/connected?tab=market','/file?path=%2Ftmp%2Fgenerated-fixture','/s/'+encodeURIComponent(fixture.keys[0])]){
      history.replaceState(null,'',path);
      assert(await bridge.chooseFolder('')===fixture.dirs[0],'picker permission with query/path '+path);
    }
    history.replaceState(null,'',original);
    assert(await bridge.openExternal('https://example.invalid/authorize?state=generated-fixture')===true,'valid external web link crosses native IPC in scratch mode');
    for(const target of ['file:///tmp/fixture','javascript:alert(1)','data:text/html,fixture','https://user:password@example.invalid/','hydor://settings'])assert(await bridge.openExternal(target)===false,'unsafe external target denied: '+target);
    const popup=window.open(location.origin+'/settings?s=general','native-auxiliary-fixture');
    assert(popup,'same-origin auxiliary window opens');
    try {
      await wait(()=>{try{return popup.location.pathname==='/settings' && popup.document.readyState==='complete';}catch{return false;}},'auxiliary app window');
      assert((await popup.fetch('/api/sessions')).ok,'auxiliary app window shares private sign-in cookie');
      assert(/\bHydorMac\//.test(popup.navigator.userAgent), 'auxiliary view retains native desktop identity');
      assert(!popup.hydorDesktop,'auxiliary app window has no privileged bridge');
      assert(popup.opener===null,'auxiliary app window cannot access the privileged opener');
      let denied=true;
      if(popup.__TAURI_INTERNALS__?.invoke){try{await popup.__TAURI_INTERNALS__.invoke('choose_folder',{current:''});denied=false;}catch{}}
      assert(denied,'auxiliary app window has no native command capability');
    } finally {popup.close();}
    const frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');
    let html='';
    const probe=new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{window.removeEventListener('message',receive);reject(Error('Sandboxed preview probe did not run'));},10000);
      function receive(event){
        if(event.source!==frame.contentWindow)return;
        if(event.data?.type==='wa-nb-ready'){frame.contentWindow.postMessage({type:'wa-nb-html',html},'*');return;}
        if(event.data?.kind!=='hydor-native-frame-probe')return;
        clearTimeout(timer);window.removeEventListener('message',receive);resolve({origin:event.origin,...event.data});
      }
      window.addEventListener('message',receive);
    });
    html=`<script>(async()=>{let parentDenied=false;try{void parent.hydorDesktop.chooseFolder;}catch{parentDenied=true;}let nativeDenied=true;const invoke=window.__TAURI_INTERNALS__?.invoke;if(invoke){try{await invoke('choose_folder',{current:''});nativeDenied=false;}catch{}}parent.postMessage({kind:'hydor-native-frame-probe',parentDenied,nativeDenied,bridgeAbsent:!window.hydorDesktop},'*');})();<\/script>`;
    frame.src='/nbframe';document.body.append(frame);
    const result=await probe;frame.remove();
    assert(result.origin==='null','preview has an opaque sandbox origin');
    assert(result.parentDenied&&result.nativeDenied&&result.bridgeAbsent,'sandboxed preview cannot reach native files or the parent bridge');
    assert(!document.cookie.split(';').some(value=>value.trim().startsWith('wa_session=')),'native cookie remains HttpOnly');
    window.__hydorScratchProof={done:true,ok:true,queryPaths:true,fullDiskAccess:true,stopConfirmed:true,shortcutPermissionDenied:true,externalLinks:true,auxiliaryCookie:true,auxiliaryNativeDenied:true,sandboxedPreview:result,cookieExposed:false,documentVisibility:document.visibilityState};
  } catch(error){window.__hydorScratchProof={done:true,ok:false,error:error.message};}
})();
