// Adapt the canonical Electron form detector to a private CDP execution world.
// The owner installs this only for personal tabs; page scripts never receive this transport.
export function passwordFrameScript(preload: string, binding: string, delivery: string, capture = false): string {
  const marker = "const { ipcRenderer } = require('electron');";
  if (preload.split(marker).length !== 2) throw new Error('Password preload transport changed');
  for (const name of [binding, delivery])
    if (!/^hydor_pw_[a-f0-9]{32}$/.test(name)) throw new Error('Invalid private password transport');
  if (binding === delivery) throw new Error('Password transport names must differ');
  const transport = `const ipcRenderer = (() => {
    const emit = globalThis[${JSON.stringify(binding)}];
    let documentId = '', fill = null;
    const origin = location.origin;
    Object.defineProperty(globalThis, ${JSON.stringify(delivery)}, {value: (m) => {
      if (!m || m.doc !== documentId || !documentId || m.origin !== origin || location.origin !== origin ||
          !/^https?:$/.test(location.protocol) || typeof m.password !== 'string' || m.password.length > 4096 ||
          typeof m.username !== 'string' || m.username.length > 500 || typeof m.signup !== 'boolean' || !fill) return false;
      return fill(null, {...m, host: String(location.host).toLowerCase().replace(/\\.(?=:\\d+$|$)/, '')}) === true;
    }});
    return {
      invoke: async (channel, m) => {
        if (channel !== 'hydor:pw-hello' || typeof m?.doc !== 'string' || m.doc.length > 128) return {off:true};
        documentId = m.doc;
        return {off:false};
      },
      on: (channel, callback) => { if (channel === 'hydor:pw-fill') fill = callback; },
      send: (channel, m) => {
        if (${capture} && m?.doc === documentId && typeof emit === 'function') {
          if (channel === 'hydor:pw-submit' && typeof m.username === 'string' && m.username.length <= 500 && typeof m.password === 'string' && m.password.length > 0 && m.password.length <= 4096 && typeof m.url === 'string' && m.url.length <= 8192 && new URL(m.url).origin === origin) {
            emit(JSON.stringify({kind:'submit',doc:documentId,origin,url:m.url,username:m.username,password:m.password}));return;
          }
          if (channel === 'hydor:pw-username' && typeof m.username === 'string' && m.username.length <= 500) { emit(JSON.stringify({kind:'username',doc:documentId,origin,username:m.username}));return; }
          if (channel === 'hydor:pw-gone') { emit(JSON.stringify({kind:'gone',doc:documentId,origin}));return; }
        }
        if (channel !== 'hydor:pw-fields' || m?.doc !== documentId || typeof emit !== 'function' ||
            typeof m.password !== 'boolean' || typeof m.signup !== 'boolean') return;
        const r = m.rules;
        const rules = r && Number.isInteger(r.minlength) && r.minlength >= 0 && r.minlength <= 4096 &&
          Number.isInteger(r.maxlength) && r.maxlength >= 0 && r.maxlength <= 4096 &&
          typeof r.pattern === 'string' && r.pattern.length <= 1024
          ? {minlength:r.minlength,maxlength:r.maxlength,pattern:r.pattern} : null;
        emit(JSON.stringify({doc:documentId, origin, password:m.password, signup:m.signup, ...(rules ? {rules} : {})}));
      }
    };
  })();`;
  return preload.replace(marker, transport);
}
