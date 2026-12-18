(() => {
  const origin = '__OWNED_ORIGIN__';
  const ownedPages = __OWNED_PAGES__;
  const own = () => window.top === window && location.origin === origin && ownedPages.some(path => path.endsWith('*') ? location.pathname.startsWith(path.slice(0,-1)) : location.pathname === path);
  const ownNotice = own;
  if (!ownNotice() || !window.__TAURI_INTERNALS__?.invoke) return;
  const invoke = (name, args) => own() ? window.__TAURI_INTERNALS__.invoke(name, args) : Promise.reject(new Error('This page belongs to another machine or shared context'));
  const invokeNotice = (name, args) => ownNotice() ? window.__TAURI_INTERNALS__.invoke(name, args) : Promise.reject(new Error('This page belongs to another machine or shared context'));
  let noticeHandlers;
  const receive = event => {
    if (!noticeHandlers || !event || typeof event !== 'object') return;
    if (event.kind === 'notice') noticeHandlers.show(event.value);
    if (event.kind === 'open' && typeof event.value === 'string') noticeHandlers.open(event.value);
  };
  window.addEventListener('__hydorNativeNotice', event => receive(event.detail));
  Object.defineProperty(window, 'hydorDesktop', { value: Object.freeze({
    get browserMode() { return own() ? 'streamed' : undefined; },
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
    chooseFolder: current => invoke('choose_folder', {current:String(current || '')}),
    reveal: target => invoke('reveal_file', {target:String(target || '')}),
  }), writable:false, configurable:false });
})();
