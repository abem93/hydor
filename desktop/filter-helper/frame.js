'use strict';
// Isolated identity and owned-inspector readiness. No page message listener or DOM mutation.
(() => {
  if (Object.hasOwn(globalThis, '__hydorFilterFrame')) return;
  const identity = Object.freeze({version: 1, nonce: crypto.randomUUID()});
  Object.defineProperty(globalThis, '__hydorFilterFrame', {value: identity});
  void chrome.runtime.sendMessage({op: 'register', nonce: identity.nonce}).catch(() => {});
  function hydorFilterStart() {debugger;}
  hydorFilterStart();
})();
