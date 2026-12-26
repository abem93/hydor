// Injected only into the hidden, owned scratch WebKit window by native-workspace.mjs.
(async () => {
  const currentStage = sessionStorage.getItem('qa-stage') || 'start';
  if (window.__hydorWorkspaceRunning === currentStage) return;
  window.__hydorWorkspaceRunning = currentStage;
  const fixture = __FIXTURES__;
  const results = JSON.parse(sessionStorage.getItem('qa-proof') || '{}');
  results.desktopUserAgentRecognized = /\bHydorMac\//.test(navigator.userAgent);
  results.userAgent = navigator.userAgent;
  const assert = (condition, message) => { if (!condition) throw Error(message); };
  const wait = async (fn, label) => {
    window.__hydorScratchProof = { done: false, stage: currentStage, waiting: label };
    const deadline = Date.now() + 30000;
    while (Date.now() < deadline) { const result = await fn(); if (result) return result; await new Promise(r => setTimeout(r, 100)); }
    throw Error('Timeout: ' + label);
  };
  const call = async (p, body, method = body === undefined ? 'GET' : 'POST') => {
    const r = await fetch(p, { method, headers: { 'content-type': 'application/json' }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    assert(r.ok, p + ': ' + r.status); return r.json();
  };
  const workspace = () => document.querySelector('aside[aria-label="Session workspace"]');
  const button = label => [...workspace().querySelectorAll('button')].find(b => b.textContent.trim() === label);
  const setValue = (input, value) => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const next = (stage, path) => {
    sessionStorage.setItem('qa-proof', JSON.stringify(results)); sessionStorage.setItem('qa-stage', stage);
    if (location.pathname + location.search === path) location.reload(); else location.href = path;
  };
  const scheduledSelection = async () => {
    const tile = await wait(() => {
      const nav = document.querySelector('[data-rail]');
      const selected = nav && [...nav.querySelectorAll('[aria-current="page"]')];
      return selected?.length === 1 && selected[0].matches('[data-tour=nav-scheduled]') && selected[0];
    }, 'Scheduled tasks is the only selected rail item');
    const markers = [...document.querySelectorAll('[data-rail] [data-rail-static-marker]')];
    assert(markers.length === 1 && tile.contains(markers[0]), 'one direct marker belongs to Scheduled tasks');
    const m = markers[0].getBoundingClientRect(), t = tile.getBoundingClientRect();
    assert(Math.abs(m.top - t.top - 8) < 2 && Math.abs(m.height - (t.height - 16)) < 2, 'direct rail marker aligns with its selected tile');
    assert(getComputedStyle(markers[0]).transitionDuration.split(',').every(value => parseFloat(value) === 0), 'native marker has no movement tween');
    results.railMarker = { direct: true, aligned: true, selectionUnique: true };
  };
  const finishShortcut = async () => {
    assert(window.__scheduledShortcutDocument === true, 'Scheduled shortcut keeps the existing document');
    await wait(() => location.pathname === '/settings' && new URLSearchParams(location.search).get('s') === 'tasks' && document.querySelector('button[aria-label="Task menu"]'), 'scheduled page reached by SPA navigation');
    await scheduledSelection();
    results.shortcutSPA = true;
    next('tasks-edit', location.pathname + location.search);
  };
  try {
    assert(/\bHydorMac\//.test(navigator.userAgent) && /\bHydorTauri\//.test(navigator.userAgent), 'native desktop identity is present');
    assert(/AppleWebKit\//.test(navigator.userAgent), 'WebKit supplies its real engine identity');
    await wait(() => fetch('/api/sessions').then(response => response.status === 200, () => false), 'automatic sign-in');
    const stage = sessionStorage.getItem('qa-stage');
    if (!stage) { next('desktop-bridge', '/settings'); return; }
    if (!stage.startsWith('tasks') && !stage.startsWith('desktop')) {
      await wait(workspace, 'session workspace');
      const bounds = workspace().getBoundingClientRect();
      assert(bounds.width > 60 && bounds.height > 20, 'workspace is laid out');
    }
    if (stage === 'desktop-bridge') {
      const boot = await call('/api/bootstrap');
      assert(boot.update?.channel === 'fork-review' && boot.update.auto === false && boot.update.canRestart === false, 'private backend reports fork review updates');
      await wait(() => document.body.innerText.includes('Updates come from reviewed fork builds') && document.body.innerText.includes('Managed by the fork release process'), 'rendered fork update status');
      assert(![...document.querySelectorAll('button')].some(button => button.textContent.trim() === 'Check now'), 'General does not offer the stock update check');
      results.forkUpdateStatus = true;
      const desktop = await wait(() => window.hydorDesktop, 'restricted native bridge');
      assert(Object.isFrozen(desktop), 'native bridge is immutable');
      assert(Object.keys(desktop).sort().join(',') === 'browserFiltering,browserMode,chooseFolder,defaultBrowser,fullDiskAccess,noticeSettings,notices,onNotices,onOpenLink,openExternal,passwords,printPage,quick,reveal,signIn,stopComputer,testNotice,vault', 'only the scoped file/control, notification, Quick settings and vault methods are exposed');
      assert(desktop.printPage === undefined, 'settings page has no personal-browser printing capability');
      const filtering=desktop.browserFiltering;
      assert(filtering&&Object.isFrozen(filtering)&&Object.keys(filtering).sort().join(',')==='adblockPage,adblockReset,adblockStats,adblockUpdate','only four frozen filtering actions are exposed');
      const filterStats=await filtering.adblockStats();assert(filterStats.total.ads===7&&filterStats.total.trackers===3,'actual native/private-pipe statistics read generated persisted counts');
      const filterRoute=location.pathname+location.search;history.replaceState(null,'','/settings?s=browser');assert((await filtering.adblockStats()).total.ads===7,'filtering capability accepts actual Settings query routes');history.replaceState(null,'',filterRoute);
      let pageGuard=false,pageNative=false;try{await filtering.adblockPage('generated-foreign');}catch{pageGuard=true;}try{await window.__TAURI_INTERNALS__.invoke('filtering_action',{op:'page',fields:{target:'generated-foreign'}});}catch{pageNative=true;}assert(pageGuard&&pageNative,'Settings cannot read personal tab counters at either boundary');
      assert(await filtering.adblockReset()===true,'actual native/private-pipe reset acknowledgement');const resetStats=await filtering.adblockStats();assert(resetStats.total.ads===0&&resetStats.total.trackers===0,'statistics reset is read back through the real private pipe');
      let filterFieldsDenied=false;try{await window.__TAURI_INTERNALS__.invoke('filtering_action',{op:'update',fields:{url:'https://generated.invalid/not-a-filter-source'}});}catch{filterFieldsDenied=true;}assert(filterFieldsDenied,'native filtering update refuses arbitrary fields without fetching');
      results.filteringPrivateStats=true;results.filteringPrivateReset=true;results.filteringSettingsQuery=true;

      let rootPrintDenied=false;
      try { await window.__TAURI_INTERNALS__.invoke('print_browser', {target:'generated-foreign-target'}); } catch { rootPrintDenied=true; }
      assert(rootPrintDenied, 'native printing refuses a non-browser page');
      assert(Object.isFrozen(desktop.quick) && Object.keys(desktop.quick).sort().join(',') === 'open,set,state', 'root Quick bridge exposes settings only');
      assert(Object.isFrozen(desktop.vault) && Object.keys(desktop.vault).sort().join(',') === 'newKey,saveRecoveryKey,setSwitch,state,useRecoveryKey', 'root vault bridge exposes only the five explicit native actions');
      let quickClipboardDenied=false;
      try { await window.__TAURI_INTERNALS__.invoke('quick_window', {op:'clipboard',value:null}); } catch { quickClipboardDenied=true; }
      assert(quickClipboardDenied, 'root window cannot use the dedicated Quick clipboard command');
      assert(await desktop.chooseFolder('') === fixture.dirs[0], 'native picker fixture crosses the real IPC boundary');
      assert(await desktop.reveal(fixture.dirs[0]) === true, 'native reveal fixture accepts its local directory');
      assert(await desktop.reveal('relative') === false, 'relative reveal refused');
      assert(await desktop.reveal('//other-host/share') === false, 'network reveal refused');
      assert(await desktop.reveal('/not-there-hydor-fixture') === false, 'missing reveal refused');
      assert(await desktop.fullDiskAccess() === true, 'fixed Full Disk Access settings action crosses actual IPC without opening OS settings in scratch');
      results.fullDiskAccess = true;
      assert((await desktop.defaultBrowser.state()).state === 'no', 'scratch starts with a generated browser choice');
      assert((await desktop.defaultBrowser.make()).state === 'yes' && (await desktop.defaultBrowser.state()).state === 'yes', 'native default choice crosses IPC using generated state only');
      results.defaultBrowser = true;
      assert(await desktop.stopComputer() === 0, 'native stop confirms the owned backend has revoked computer access');
      assert(await desktop.signIn() === true, 'compatible sign-in bridge confirms private cookie installation');
      window.__nativeBridgeNoReload = true;
      await call('/api/auth/logout', {});
      assert(await desktop.signIn() === true, 'native sign-in restores a revoked session');
      assert(window.__nativeBridgeNoReload === true, 'explicit sign-in resolves without reloading the caller');
      await wait(() => fetch('/api/sessions').then(response => response.status === 200, () => false), 'authenticated after native sign-in');
      const invoke = window.__TAURI_INTERNALS__.invoke;
      let blocked = false;
      try { await invoke('plugin:window|set_title', {title:'unexpected'}); } catch (error) { blocked = /not allowed|denied/i.test(String(error)); }
      assert(blocked, 'ungranted core window commands are refused by Tauri ACL');
      assert(desktop.browserMode === 'streamed', 'owned root advertises real streamed personal browsing');
      const original = location.pathname + location.search;
      for (const path of ['/m/foreign/settings', '/p/shared', '/api/files/raw']) {
        history.replaceState(null, '', path);
        assert(desktop.browserMode === undefined, 'forwarded pages lose owned browsing capability');
        assert(desktop.browserFiltering===undefined,'foreign context loses filtering capability');let filterGuard=false,filterNative=false;try{await filtering.adblockStats();}catch{filterGuard=true;}try{await window.__TAURI_INTERNALS__.invoke('filtering_action',{op:'stats',fields:{}});}catch{filterNative=true;}assert(filterGuard&&filterNative,'captured filtering bridge and actual native command refuse '+path);

        let guarded = false, native = false;
        try { await desktop.chooseFolder(''); } catch { guarded = true; }
        try { await invoke('choose_folder', {current:''}); } catch (error) { native = /not allowed|only in this Mac/i.test(String(error)); }
        history.replaceState(null, '', original);
        assert(guarded && native, 'both script and native policy refuse ' + path);
        history.replaceState(null, '', path);
        let settingsGuard=false,settingsNative=false;
        try { await desktop.fullDiskAccess(); } catch { settingsGuard=true; }
        try { await invoke('full_disk_access', {}); } catch { settingsNative=true; }
        history.replaceState(null, '', original);
        assert(settingsGuard&&settingsNative,'both script and native settings policy refuse '+path);
        history.replaceState(null, '', path);
        let defaultsDenied=false,linksDenied=false;
        try { await invoke('browser_defaults',{op:'make'}); } catch { defaultsDenied=true; }
        try { await invoke('take_open_links',{}); } catch { linksDenied=true; }
        assert(defaultsDenied&&linksDenied&&desktop.defaultBrowser===undefined&&desktop.onOpenLink===undefined,'browser choice and links refuse '+path);
        history.replaceState(null, '', original);
        history.replaceState(null, '', path);
        let noticeGuard=false,noticeNative=false;
        try { await desktop.notices(); } catch { noticeGuard=true; }
        try { await invoke('notices_state'); } catch { noticeNative=true; }
        history.replaceState(null, '', original);
        assert(noticeGuard&&noticeNative,'notification status also refuses '+path);
        history.replaceState(null, '', path);
        let quickGuard=false,quickNative=false;
        try { await desktop.quick.state(); } catch { quickGuard=true; }
        try { await invoke('quick_settings',{op:'state',value:null}); } catch { quickNative=true; }
        history.replaceState(null, '', original);
        assert(quickGuard&&quickNative,'Quick settings refuse '+path);
      }
      results.desktopBridge = {pickerFixture:true,revealFixture:true,signIn:true,coreDenied:true,foreignContextsDenied:true,inPlaceSignIn:true};
      next('terminal-a', '/s/' + encodeURIComponent(fixture.keys[0])); return;
    }
    if (stage === 'terminal-a' || stage === 'terminal-b') {
      const i = stage === 'terminal-a' ? 0 : 1;
      const observed = [];
      const NativeSocket = WebSocket;
      window.WebSocket = class extends NativeSocket {
        constructor(...args) { super(...args); if (String(args[0]).includes('/ws/term/')) this.addEventListener('message', event => observed.push(String(event.data))); }
      };
      button('Terminal').click();
      const open = await wait(() => button('Open a terminal here'), 'terminal create action');
      await wait(() => !open.disabled, 'terminal directory ready'); open.click();
      await wait(() => workspace().querySelector('.xterm-helper-textarea'), 'xterm input');
      const terminal = await wait(async () => (await call('/api/terminals')).terminals.find(t => t.cwd === fixture.dirs[i] && t.attached > 0), 'attached session terminal');
      const input = workspace().querySelector('.xterm-helper-textarea');
      const marker = 'NATIVE_QA_' + i;
      const command = `printf '${marker}:%s\\n' "$PWD" ; qa_host_source=own; [ "\${HOST-}" = '127.0.0.1' ] && qa_host_source=server; printf 'SERVER_%s:%s:%s:%s:%s\\n' 'ENV' "\${DATA_DIR-unset}" "\${HYDOR_APPS_DIR-unset}" "\${PORT-unset}" "$qa_host_source"`;
      input.focus(); input.value = command; input.dispatchEvent(new InputEvent('input', { bubbles: true, data: command, inputType: 'insertText' }));
      input.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Enter', code: 'Enter', keyCode: 13, which: 13 }));
      await wait(() => observed.join('').includes(marker + ':' + fixture.dirs[i]), 'terminal keyboard output in correct directory');
      await wait(() => observed.join('').includes('SERVER_ENV:unset:unset:unset:own'), 'server variables excluded from the actual terminal');
      results.terminalEnvironment = true;
      if (i === 0) {
        const OriginalSocket = window.WebSocket, eventTransports = [];
        window.WebSocket = class extends OriginalSocket {
          constructor(...args) {
            super(...args);
            if (!String(args[0]).endsWith('/ws')) return;
            const record = { open: false, sent: [] };
            eventTransports.push(record);
            this.addEventListener('open', () => { record.open = true; });
            const originalSend = this.send.bind(this);
            this.send = data => {
              record.sent.push(JSON.parse(data).t);
              originalSend(data);
            };
          }
        };
        try {
          window.dispatchEvent(new Event('online'));
          await wait(() => eventTransports.length === 1 && eventTransports[0].open && eventTransports[0].sent.some(t => t === 'sub'), 'Actual event reconnect after network restoration');
          assert(eventTransports[0].sent.every(t => ['sub', 'device'].includes(t)), 'Reconnect sends subscriptions/device settings without task commands');
          await wait(() => fetch('/api/sessions').then(r => r.ok, () => false), 'Signed in after event reconnect');
          results.eventReconnect = true;
        } finally { window.WebSocket = OriginalSocket; }
      }
      const screen = workspace().querySelector('.xterm-screen').getBoundingClientRect();
      assert(screen.width > 100 && screen.height > 50, 'terminal has usable dimensions');
      results['terminal' + i] = { id: terminal.id, cwd: terminal.cwd, input: true, rendered: true };
      if (i === 0) { next('terminal-b', '/s/' + encodeURIComponent(fixture.keys[1])); return; }
      assert(results.terminal0.id !== terminal.id, 'terminals stay separate');
      next('terminal-reload', '/s/' + encodeURIComponent(fixture.keys[0])); return;
    }
    if (stage === 'terminal-reload') {
      await wait(() => workspace().querySelector('.xterm-screen'), 'remembered terminal after reload');
      await wait(async () => {
        const terminals = (await call('/api/terminals')).terminals;
        return terminals.length === 2 && terminals.some(t => t.id === results.terminal0.id && t.attached > 0);
      }, 'reload reattaches original terminal without creating one');
      results.terminalReload = true;
      assert(await window.hydorDesktop.stopComputer() === 0, 'native computer stop is confirmed while terminals are running');
      const retained = (await call('/api/terminals')).terminals;
      assert(retained.length === 2 && retained.some(t => t.id === results.terminal0.id && t.attached > 0) && retained.some(t => t.id === results.terminal1.id), 'computer stop preserves live per-session terminals');
      results.stopPreservesTerminals = true;
      button('Browser').click();
      const address = await wait(() => workspace().querySelector('input[aria-label="Address"]'), 'browser address');
      setValue(address, fixture.page + '/session-a');
      await call('/api/browser/sessions/'+encodeURIComponent(fixture.keys[0])+'/options',{local:[new URL(fixture.page).host,'localhost:'+new URL(fixture.page).port]},'PATCH');
      button('Open a browser').click();
      await wait(() => button('Take over'), 'browser opened'); button('Take over').click();
      await wait(() => button('Hand back'), 'user browser control');
      const state = await call('/api/browser/sessions/' + encodeURIComponent(fixture.keys[0]));
      assert(state.view.tabs.some(t => t.url === fixture.page + '/session-a'), 'browser local QA destination');
      // The native proof window stays hidden; request frames without changing the app's visibility policy.
      await call('/api/browser/sessions/'+encodeURIComponent(fixture.keys[0])+'/watch',{w:800,h:500,viewer:'hidden-native-proof'});
      const picture = await wait(() => { const image=workspace().querySelector('img[alt="The browser’s page"]');return image?.naturalWidth>0&&image?.naturalHeight>0?image:null; }, 'decoded live QA browser frame');
      const pixels=document.createElement('canvas');pixels.width=picture.naturalWidth;pixels.height=picture.naturalHeight;const context=pixels.getContext('2d');context.drawImage(picture,0,0);const color=context.getImageData(2,2,1,1).data;
      assert(Math.abs(color[0]-18)<12&&Math.abs(color[1]-60)<12&&Math.abs(color[2]-86)<12,'Live frame contains generated QA page pixels');
      const inputTrace=[];const originalFetch=window.fetch.bind(window);window.fetch=async(...args)=>{const response=await originalFetch(...args);if(String(args[0]).endsWith('/input'))inputTrace.push({body:args[1]?.body,status:response.status});return response;};
      results.browserDiagnostics={viewport:state.view.viewport,image:{w:picture.naturalWidth,h:picture.naturalHeight,rect:picture.getBoundingClientRect().toJSON()},inputTrace};
      const tap=(x,y)=>{const rect=picture.getBoundingClientRect();const options={bubbles:true,pointerId:17,pointerType:'touch',clientX:rect.left+rect.width*x/state.view.viewport.w,clientY:rect.top+rect.height*y/state.view.viewport.h};picture.dispatchEvent(new PointerEvent('pointerdown',options));picture.dispatchEvent(new PointerEvent('pointerup',options));};
      const holdRect=picture.getBoundingClientRect(),hold={bubbles:true,pointerId:19,pointerType:'touch',clientX:holdRect.left+holdRect.width*100/state.view.viewport.w,clientY:holdRect.top+holdRect.height*120/state.view.viewport.h};
      picture.dispatchEvent(new PointerEvent('pointerdown',hold));picture.dispatchEvent(new MouseEvent('contextmenu',{...hold,cancelable:true}));await wait(()=>document.querySelector('[role="menu"]'),'Touch context menu');picture.dispatchEvent(new PointerEvent('pointerup',hold));
      // Allow the generated page's input request to settle before checking a negative side effect.
      await new Promise(resolve=>setTimeout(resolve,250));assert(inputTrace.length===0,'Releasing a context-menu long press must not click the page button');document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));await wait(()=>!document.querySelector('[role="menu"]'),'Touch menu dismissed');results.contextLongPressNoClick=true;
      tap(100,40);
      const keyboard=workspace().querySelector('input[aria-label="Type into the page"]');assert(keyboard,'QA browser keyboard relay');keyboard.value='  native-qa';keyboard.dispatchEvent(new Event('input',{bubbles:true}));
      tap(100,120);
      await wait(async()=>(await call('/api/browser/sessions/'+encodeURIComponent(fixture.keys[0]))).view.tabs.some(t=>t.url===fixture.page+'/submitted?value=native-qa'),'QA form submits the typed text through a pointer click');
      const activeId=state.view.tabs.find(t=>t.active)?.id;assert(activeId&&inputTrace.length&&inputTrace.every(trace=>JSON.parse(trace.body).target===activeId),'Every UI input batch names the pictured logical tab');
      const contextPicture=await wait(()=>{const image=workspace().querySelector('img[alt="The browser’s page"]');return image?.isConnected&&image.naturalWidth>0&&image;},'Current session browser pane for context menu');
      const contextRect=contextPicture.getBoundingClientRect();contextPicture.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:contextRect.left+contextRect.width/2,clientY:contextRect.top+contextRect.height/2}));
      const contextMenu=await wait(()=>document.querySelector('[role="menu"]'),'Per-session streamed context menu');const reload=[...contextMenu.querySelectorAll('button')].find(el=>el.textContent.trim()==='Reload');assert(reload,'Session context menu has Reload');reload.click();
      await wait(()=>!document.querySelector('[role="menu"]'),'Session context menu closes after action');await wait(async()=>(await call('/api/browser/sessions/'+encodeURIComponent(fixture.keys[0]))).view.tabs.some(t=>t.id===activeId&&t.url===fixture.page+'/submitted?value=native-qa'),'Context reload retains the selected session tab');results.sessionContextMenu=true;
      const richKey='/api/browser/sessions/'+encodeURIComponent(fixture.keys[0]);
      const richState=await wait(async()=>{const v=(await call(richKey)).view;return v.tabs.some(t=>t.id===activeId&&!t.loading)&&v;},'Reloaded session page is ready for rich editing');
      const richPicture=await wait(()=>{const el=workspace().querySelector('img[alt="The browser’s page"]');return el?.isConnected&&el.naturalWidth>0&&el;},'Current session image for rich editing');
      const richRect=richPicture.getBoundingClientRect(),richPoint={bubbles:true,pointerId:27,pointerType:'touch',button:0,clientX:richRect.left+richRect.width*100/richState.viewport.w,clientY:richRect.top+richRect.height*250/richState.viewport.h};
      const richInputBefore=inputTrace.length;
      richPicture.dispatchEvent(new PointerEvent('pointerdown',{...richPoint,buttons:1}));richPicture.dispatchEvent(new PointerEvent('pointerup',{...richPoint,buttons:0}));
      await wait(()=>inputTrace.length>richInputBefore&&inputTrace.slice(richInputBefore).some(row=>row.status===200&&JSON.parse(row.body).events.some(e=>e.t==='mouse'&&e.type==='down')),'Rich editor pointer input delivered before opening its menu');
      const clipboardDescriptor=Object.getOwnPropertyDescriptor(navigator,'clipboard'),priorFetch=window.fetch;
      let generatedClipboard='Generated session rich text',clipboardWrites=0;const richActions=[],framePreparations=[];results.framePreparations=framePreparations;
      Object.defineProperty(navigator,'clipboard',{configurable:true,value:{readText:async()=>generatedClipboard,write:async items=>{generatedClipboard=await(await items[0].getType('text/plain')).text();clipboardWrites++;},writeText:async text=>{generatedClipboard=text;clipboardWrites++;}}});
      window.fetch=async(...args)=>{const response=await priorFetch(...args);if(String(args[0])===richKey+'/context'&&typeof args[1]?.body==='string'){const body=JSON.parse(args[1].body);if(body.op==='pick')richActions.push(response.status);if(body.op==='prepare'){const reply=await response.clone().json();framePreparations.push({status:response.status,context:reply.context,error:reply.error});}}return response;};
      const richMenu=async (label,point=richPoint)=>{
        const before=richActions.length;richPicture.dispatchEvent(new MouseEvent('contextmenu',{...point,cancelable:true,button:2}));
        const menu=await wait(()=>document.querySelector('[role="menu"]'),'Session rich-editor menu');
        const item=await wait(()=>[...menu.querySelectorAll('button')].find(el=>el.textContent.trim()===label&&!el.disabled),'Session rich-editor '+label);item.click();
        await wait(()=>richActions.length===before+1,'Session rich action response');assert(richActions[before]===200,'Session rich action succeeded: '+label);await wait(()=>!document.querySelector('[role="menu"]'),'Session rich menu closes');
      };
      try{
        await richMenu('Paste');await richMenu('Select all');await richMenu('Copy');await wait(()=>clipboardWrites===1,'Session rich selection reaches scratch clipboard');assert(generatedClipboard==='Generated session rich text','Per-session rich paste and copy retain exact generated text');
        const richMetadata=await call(richKey+'/context',{op:'prepare',target:activeId,x:100/richState.viewport.w,y:250/richState.viewport.h});assert(!JSON.stringify(richMetadata).includes('Generated session rich text'),'Session rich menu preparation reads no field text');
        await richMenu('Undo');await richMenu('Redo');await richMenu('Select all');await richMenu('Copy');await wait(()=>clipboardWrites===2,'Session rich redo retains selectable text');assert(generatedClipboard==='Generated session rich text','Per-session rich redo retains generated text');results.sessionRichEditing=true;
        generatedClipboard='Generated session iframe';const iframePoint={...richPoint,clientY:richRect.top+richRect.height*340/richState.viewport.h};const beforeInput=inputTrace.length;
        richPicture.dispatchEvent(new PointerEvent('pointerdown',{...iframePoint,buttons:1}));richPicture.dispatchEvent(new PointerEvent('pointerup',{...iframePoint,buttons:0}));await wait(()=>inputTrace.length>beforeInput&&inputTrace.slice(beforeInput).some(row=>row.status===200),'Iframe focus input delivered');
        await richMenu('Paste',iframePoint);await richMenu('Select all',iframePoint);await richMenu('Copy',iframePoint);await wait(()=>clipboardWrites===3,'Session iframe copy reaches scratch clipboard');assert(generatedClipboard==='Generated session iframe','Per-session iframe exact text');
        const iframeMeta=await call(richKey+'/context',{op:'prepare',target:activeId,x:100/richState.viewport.w,y:340/richState.viewport.h});assert(!JSON.stringify(iframeMeta).includes('Generated session iframe'),'Iframe menu metadata excludes user text');
        await richMenu('Undo',iframePoint);await richMenu('Redo',iframePoint);await richMenu('Select all',iframePoint);await richMenu('Copy',iframePoint);await wait(()=>clipboardWrites===4,'Session iframe redo restores text');assert(generatedClipboard==='Generated session iframe','Session iframe undo/redo retains text');results.sessionIframeEditing=true;

      }finally{window.fetch=priorFetch;if(clipboardDescriptor)Object.defineProperty(navigator,'clipboard',clipboardDescriptor);else delete navigator.clipboard;}
      results.browser = { open: true, userControl: true, url: fixture.page + '/submitted?value=native-qa', livePixels:true, keyboardInput:true, pointerClick:true, scopedInput:true, hiddenFixtureWatch:true };
      next('browser-reload', '/s/' + encodeURIComponent(fixture.keys[0])); return;
    }
    if (stage === 'browser-reload') {
      await wait(() => button('Hand back'), 'browser pane and control survive reload');
      const address = workspace().querySelector('input[aria-label="Address"]');
      results.browserReloadReadiness = { initialAddress: address.value };
      const retained = (await call('/api/browser/sessions/' + encodeURIComponent(fixture.keys[0]))).view;
      assert(retained.tabs.find(tab => tab.active)?.url === fixture.page + '/submitted?value=native-qa', 'backend retains the selected browser address');
      await wait(() => address.value === fixture.page + '/submitted?value=native-qa', 'restored browser address reaches the session pane');
      assert(address.value === fixture.page + '/submitted?value=native-qa', 'browser retains address');
      results.browserReloadReadiness.finalAddress = address.value;
      setValue(address, fixture.page + '/session-a-next'); button('Go').click();
      await wait(async () => (await call('/api/browser/sessions/' + encodeURIComponent(fixture.keys[0]))).view.tabs.some(t => t.url === fixture.page + '/session-a-next'), 'browser navigation');
      button('Back').click();
      await wait(() => address.value === fixture.page + '/submitted?value=native-qa', 'browser back');
      results.browserReload = true;
      results.cookieExposed = document.cookie.split(';').some(c => c.trim().startsWith('wa_session='));
      assert(!results.cookieExposed, 'auth cookie remains HttpOnly');
      next('sidebar', '/s/' + encodeURIComponent(fixture.keys[0])); return;
    }
    const row = (scope, key) => [...scope.querySelectorAll('[data-select-key], [data-child-session]')].find(el => (el.dataset.selectKey || el.dataset.childSession) === key);
    const active = () => document.querySelector('[data-session-group="active"]');
    const filter = async () => {
      document.querySelector('button[aria-label="Filter and group sessions"]').click();
      return wait(() => document.querySelector('button[role="switch"][aria-label="Hide scheduled runs in Active"]'), 'scheduled filter switch');
    };
    if (stage === 'sidebar') {
      await wait(active, 'Active group');
      const pinned = await wait(() => document.querySelector('[data-session-group="pinned"]'), 'Pinned group');
      assert(!!(pinned.compareDocumentPosition(active()) & Node.DOCUMENT_POSITION_FOLLOWING), 'Pinned precedes Active');
      results.pinnedAboveActive = true;
      assert(row(active(), fixture.keys[0]), 'manual session remains Active');
      assert(!row(active(), 'claude:qa-scheduled'), 'scheduled run hidden from Active by default');
      const projects = await call('/api/projects');
      const sessions = await call('/api/sessions');
      results.fixture = { projects: projects.spaces.map(s => s.id), sessions: sessions.sessions.map(s => ({ key: s.key, space: s.extra?.space })), places: [...document.querySelectorAll('[data-place]')].map(el => el.dataset.place) };
      const project = await wait(() => document.querySelector('[data-place="space:qaproject"]'), 'BulkLoads QA group');
      const heading = project.querySelector('button[aria-expanded]'); if (heading.getAttribute('aria-expanded') === 'false') heading.click();
      await wait(() => row(project, 'claude:qa-scheduled'), 'scheduled review retained under BulkLoads QA');
      const children = await wait(() => document.querySelector('[data-parent-session="claude:qa-parent"]'), 'parent task group');
      assert(pinned.contains(children), 'pinned parent keeps its task tree in Pinned');
      children.querySelector('button').click();
      await wait(() => row(children, 'claude:qa-child-task'), 'explicit child task nested under parent');
      assert(!row(document, 'codex:qa-internal-review'), 'internal Codex review is not a sidebar session');
      results.grouping = { parent: true, explicitTask: true, internalReviewHidden: true, scheduledProject: true, manualActive: true };
      const toggle = await filter(); assert(toggle.getAttribute('aria-checked') === 'true', 'filter defaults on'); toggle.click();
      await wait(() => row(active(), 'claude:qa-scheduled'), 'filter off includes scheduled run in Active');
      next('sidebar-reload', location.pathname); return;
    }
    if (stage === 'sidebar-reload') {
      await wait(() => active() && row(active(), 'claude:qa-scheduled'), 'filter off survives reload');
      const toggle = await filter(); assert(toggle.getAttribute('aria-checked') === 'false', 'switch remembers off'); toggle.click();
      await wait(() => !row(active(), 'claude:qa-scheduled'), 'scheduled run hidden again');
      results.filterPersistence = true;
      const schedules = await wait(() => [...document.querySelectorAll('button[aria-expanded]')].find(b => b.textContent.trim() === 'Scheduled tasks'), 'scheduled sidebar section');
      if (schedules.getAttribute('aria-expanded') !== 'true') schedules.click();
      await wait(() => [...schedules.parentElement.querySelectorAll('button')].some(b => b.textContent.includes('Native paused QA schedule') && b.textContent.includes('Paused')), 'paused task in the sidebar section');
      results.tasksSidebar = true;
      const shortcut = await wait(() => document.querySelector('[data-rail] [data-tour=nav-scheduled]') || document.querySelector('[data-hydor-tauri-scheduled]'), 'Scheduled tasks shortcut');
      window.__scheduledShortcutDocument = true;
      sessionStorage.setItem('qa-proof', JSON.stringify(results)); sessionStorage.setItem('qa-stage', 'tasks-shortcut-check');
      window.__hydorWorkspaceRunning = 'tasks-shortcut-check'; shortcut.click();
      await finishShortcut(); return;
    }
    if (stage === 'tasks-shortcut-check') { await finishShortcut(); return; }
    if (stage === 'tasks-edit') {
      assert(location.pathname === '/settings' && new URLSearchParams(location.search).get('s') === 'tasks', 'shortcut destination');
      const menu = await wait(() => document.querySelector('button[aria-label="Task menu"]'), 'scheduled task menu'); menu.click();
      const edit = await wait(() => [...document.querySelectorAll('button')].find(el => el.textContent.trim() === 'Edit'), 'Edit action'); edit.click();
      const name = await wait(() => document.querySelector('input[placeholder="Name, e.g. Morning CI summary"]'), 'task editor');
      setValue(name, 'Native schedule edited in WebKit');
      const save = [...document.querySelectorAll('button')].find(el => el.textContent.trim() === 'Save'); save.click();
      await wait(async () => (await call('/api/tasks')).tasks.some(t => t.id === fixture.task && t.name === 'Native schedule edited in WebKit' && !t.enabled), 'paused task edit saved');
      results.taskEdit = true;
      next('tasks-history', '/settings?s=tasks'); return;
    }
    if (stage === 'tasks-history') {
      await wait(() => document.body.textContent.includes('Native schedule edited in WebKit'), 'saved task after reload');
      document.querySelector('button[aria-label="Task menu"]').click();
      const history = await wait(() => [...document.querySelectorAll('button')].find(el => el.textContent.trim() === 'History'), 'task history'); history.click();
      const open = await wait(() => document.querySelector('button[aria-label="Open its session"]'), 'recorded run session');
      results.taskHistory = true; sessionStorage.setItem('qa-proof', JSON.stringify(results)); sessionStorage.setItem('qa-stage', 'task-session'); open.click();
      setTimeout(() => location.reload(), 500); return;
    }
    if (stage === 'task-session') {
      assert(decodeURIComponent(location.pathname) === '/s/claude:qa-scheduled', 'task history opens the scheduled session');
      results.taskSession = true;
      next('tasks-calendar', '/agents/schedules'); return;
    }
    if (stage === 'tasks-calendar') {
      const schedules = await wait(() => document.querySelector('[data-i18n="schedules"]'), 'schedules page');
      const sections = await wait(() => {
        const tasks = schedules.querySelector('[data-schedule-task-list]');
        const calendar = schedules.querySelector('[data-schedule-calendar]');
        return tasks && calendar && tasks.textContent.includes('Native schedule edited in WebKit') && [tasks, calendar];
      }, 'schedule list and calendar');
      assert(sections[0].textContent.includes('All schedules'), 'task list is first');
      assert(sections[1].textContent.includes('Today'), 'calendar is last');
      assert(sections[0].getBoundingClientRect().top < sections[1].getBoundingClientRect().top, 'calendar laid out after the task list');
      await scheduledSelection();
      results.calendarBottom = true;
      await call('/api/auth/logout', {});
      next('tasks-auth-renew', location.pathname + location.search); return;
    }
    if (stage === 'tasks-auth-renew') {
      await wait(() => fetch('/api/sessions').then(response => response.status === 200, () => false), 'native sign-in recovers after desktop session revocation');
      assert(location.pathname === '/agents/schedules', 'renewed window retains its page');
      await wait(() => document.querySelector('[data-i18n="schedules"]'), 'authenticated schedules page after renewal');
      assert(!document.cookie.split(';').some(value => value.trim().startsWith('wa_session=')), 'renewed cookie remains private');
      window.__hydorScratchProof = { done: true, ok: true, ...results, signInAfterRevocation: true, documentVisibility:document.visibilityState };
    }
  } catch (error) { window.__hydorScratchProof = { done: true, ok: false, stage: sessionStorage.getItem('qa-stage'), error: error.message, ...results }; }
})();
