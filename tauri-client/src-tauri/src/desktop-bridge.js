(() => {
  const origin = '__OWNED_ORIGIN__';
  const ownedPages = __OWNED_PAGES__;
  const own = () => window.top === window && location.origin === origin && ownedPages.some(path => path.endsWith('*') ? location.pathname.startsWith(path.slice(0,-1)) : location.pathname === path);
  const ownNotice = own;
  if (!ownNotice() || !window.__TAURI_INTERNALS__?.invoke) return;
  const invoke = (name, args) => own() ? window.__TAURI_INTERNALS__.invoke(name, args) : Promise.reject(new Error('This page belongs to another machine or shared context'));
  const invokeNotice = (name, args) => ownNotice() ? window.__TAURI_INTERNALS__.invoke(name, args) : Promise.reject(new Error('This page belongs to another machine or shared context'));
  let linkBusy = false, linkAgain = false;
  const linkHandlers = new Set();
  const pullLinks = async () => {
    if (!own() || !linkHandlers.size) return;
    if (linkBusy) { linkAgain = true; return; }
    linkBusy = true;
    try {
      do {
        linkAgain = false;
        const urls = await invoke('take_open_links', {});
        if (!own() || !linkHandlers.size) return;
        if (Array.isArray(urls)) for (const url of urls) if (typeof url === 'string') for (const fn of linkHandlers) { try { fn(url); } catch {} }
      } while (linkAgain && own() && linkHandlers.size);
    } catch {} finally { linkBusy = false; }
  };
  const openLink = fn => {
    if (!own() || typeof fn !== 'function') return () => {};
    if (linkHandlers.size >= 16) throw Error('Too many incoming-link listeners');
    linkHandlers.add(fn); void pullLinks();
    return () => linkHandlers.delete(fn);
  };
  window.addEventListener('__hydorOpenLinks', () => { void pullLinks(); });
  const defaultBrowser = Object.freeze({state: () => invoke('browser_defaults', {op:'state'}), make: () => invoke('browser_defaults', {op:'make'})});
  let noticeHandlers;
  const receive = event => {
    if (!noticeHandlers || !event || typeof event !== 'object') return;
    if (event.kind === 'notice') noticeHandlers.show(event.value);
    if (event.kind === 'open' && typeof event.value === 'string') noticeHandlers.open(event.value);
  };
  window.addEventListener('__hydorNativeNotice', event => receive(event.detail));
  let passwordTail = Promise.resolve(), passwordQueued = 0, snapshot;
  const passwordCall = (op, fields = {}) => {
    if (!own()) return Promise.reject(new Error('Saved passwords belong to this Mac’s own page'));
    if (passwordQueued >= 8) return Promise.reject(new Error('Too many saved-password actions are waiting'));
    passwordQueued++;
    const result = passwordTail.then(() => invoke('password_action', {op, fields})).then(value => {
      if (!own()) throw new Error('The owned app page changed');
      return value;
    }).finally(() => passwordQueued--);
    passwordTail = result.catch(() => {});
    return result;
  };
  const listeners = {tab:new Set(),pending:new Set(),gone:new Set()};
  let passwordTimer, oldTabs = new Map(), oldPending = new Map();
  const emitPassword = (kind, value) => { if (own()) for (const fn of listeners[kind]) { try { fn(value); } catch {} } };
  const passwordSnapshot = () => {
    if (snapshot) return snapshot;
    snapshot = passwordCall('pending-state').then(state => {
      if (!own()) throw new Error('The owned app page changed');
      const tabs = new Map(state.tabs.map(tab => [tab.target,tab])), pending = new Map(state.pending.map(p => [p.id,p]));
      for (const [id,tab] of tabs) if (JSON.stringify(tab) !== JSON.stringify(oldTabs.get(id))) emitPassword('tab',tab);
      for (const [id,tab] of oldTabs) if (!tabs.has(id)) emitPassword('tab',{...tab,password:false,signup:false});
      for (const [id,p] of pending) if (JSON.stringify(p) !== JSON.stringify(oldPending.get(id))) emitPassword('pending',p);
      for (const id of oldPending.keys()) if (!pending.has(id)) emitPassword('gone',{id});
      oldTabs = tabs; oldPending = pending; return state;
    }).finally(() => { snapshot = undefined; });
    return snapshot;
  };
  const listenPassword = (kind, fn) => {
    if (!own() || typeof fn !== 'function') return () => {};
    if (Object.values(listeners).reduce((n,set) => n + set.size,0) >= 128) throw new Error('Too many saved-password listeners');
    listeners[kind].add(fn);
    const poll = () => { if (own() && !passwordQueued) void passwordSnapshot().catch(() => {}); };
    if (!passwordTimer) { passwordTimer = setInterval(poll,1000); poll(); }
    return () => {
      listeners[kind].delete(fn);
      if (!Object.values(listeners).some(set => set.size)) { clearInterval(passwordTimer); passwordTimer = undefined; oldTabs.clear(); oldPending.clear(); }
    };
  };
  const passwords = Object.freeze({
    tab: target => passwordCall('tab',{target:String(target)}),
    onTab: fn => listenPassword('tab',fn),
    pending: () => passwordSnapshot().then(state => state.pending),
    onPending: fn => listenPassword('pending',fn),
    onPendingGone: fn => listenPassword('gone',fn),
    pendingShow: id => passwordCall('pending-show',{id:String(id)}),
    pendingSave: (id,username,password) => passwordCall('pending-save',{id:String(id),...(typeof username === 'string' ? {username} : {}),...(typeof password === 'string' ? {password} : {})}),
    pendingNever: id => passwordCall('pending-never',{id:String(id)}),
    pendingDismiss: id => passwordCall('pending-dismiss',{id:String(id)}),
    fill: (target,id) => passwordCall('fill',{target:String(target),id:String(id)}),
    suggest: target => passwordCall('suggest',{target:String(target)}),
    reveal: id => passwordCall('reveal',{id:String(id)}),
    copy: (id,what) => passwordCall('copy',{id:String(id),what:what === 'username' ? 'username' : 'password'}),
    save: fields => passwordCall('save',fields && typeof fields === 'object' ? {...fields} : {}),
    importPick: () => passwordCall('import-pick'),
    importTrash: token => passwordCall('import-trash',{token:String(token)}),
    passkeys: () => passwordCall('passkeys'),
  });
  const filterHere = op => own() && (location.pathname === '/browser' || op !== 'page' && location.pathname === '/settings');
  const filterCall = (op, fields = {}) => {
    if (!filterHere(op)) return Promise.reject(new Error('Filtering belongs to this Mac’s Browser or Settings page'));
    return invoke('filtering_action', {op, fields}).then(answer => {
      if (!filterHere(op)) throw new Error('The owned filtering page changed');
      return answer;
    });
  };
  const browserFiltering = Object.freeze({
    adblockPage: target => filterCall('page', {target:String(target || '')}).then(answer => answer.page),
    adblockStats: () => filterCall('stats').then(answer => answer.stats),
    adblockReset: () => filterCall('reset').then(answer => answer.ok === true),
    adblockUpdate: () => filterCall('update').then(answer => answer.ok === true),
  });
  Object.defineProperty(window, 'hydorDesktop', { value: Object.freeze({
    get defaultBrowser() { return own() ? defaultBrowser : undefined; },
    get onOpenLink() { return own() ? openLink : undefined; },
    get passwords() { return own() ? passwords : undefined; },
    get browserFiltering() { return filterHere('stats') ? browserFiltering : undefined; },
    get browserMode() { return own() ? 'streamed' : undefined; },
    get printPage() { return own() && location.pathname === '/browser' ? target => invoke('print_browser', {target:String(target || '')}) : undefined; },
    vault: Object.freeze({
      state: () => invoke('vault_action', {op:'state',on:null}),
      setSwitch: on => typeof on === 'boolean' ? invoke('vault_action', {op:'switch',on}) : Promise.reject(new Error('A vault switch value must be boolean')),
      newKey: () => invoke('vault_action', {op:'new',on:null}),
      saveRecoveryKey: () => invoke('vault_action', {op:'save',on:null}),
      useRecoveryKey: (...args) => args.length ? Promise.reject(new Error('Choose a recovery file in the native dialog')) : invoke('vault_action', {op:'recover',on:null}),
    }),
    quick: Object.freeze({state:()=>invoke("quick_settings",{op:"state",value:null}),set:value=>invoke("quick_settings",{op:"set",value:String(value||"")}),open:()=>invoke("quick_settings",{op:"open",value:null})}),
    onNotices: (show, open) => {
      if (typeof show !== 'function' || typeof open !== 'function') return;
      noticeHandlers = {show, open};
      void invokeNotice('listen_notices', {}).then(events => { if (Array.isArray(events)) events.forEach(receive); }).catch(() => {});
    },
    notices: () => invokeNotice('notices_state', {}),
    testNotice: (title, body) => invokeNotice('test_notice', {title:String(title || ''),body:String(body || '')}),
    noticeSettings: () => invokeNotice('notice_settings', {}),
    stopComputer: () => invoke('stop_computer', {}),
    openExternal: target => invoke('open_external', {target:String(target || '')}),
    signIn: () => invoke('refresh_sign_in', {}),
    fullDiskAccess: () => invoke('full_disk_access', {}),
    chooseFolder: current => invoke('choose_folder', {current:String(current || '')}),
    reveal: target => invoke('reveal_file', {target:String(target || '')}),
  }), writable:false, configurable:false });
})();
