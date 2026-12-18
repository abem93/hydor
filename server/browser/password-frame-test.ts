// Isolated-world transport boundary tests; all credentials and documents are generated.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {passwordFrameScript} from './password-frame.ts';
const binding = 'hydor_pw_' + 'a'.repeat(32), delivery = 'hydor_pw_' + 'b'.repeat(32);
const marker = "const { ipcRenderer } = require('electron');";
const sent: string[] = [], filled: unknown[] = [];
const location = {origin:'https://example.test:8443',protocol:'https:',host:'example.test:8443'};
const context = vm.createContext({location, [binding]:(v:string)=>sent.push(v)});
// Use the same adapter with a small protocol peer to exercise events without a DOM imitation.
const peer = `${marker}
  globalThis.ready = ipcRenderer.invoke('hydor:pw-hello', {doc:'fixture-document'}).then(() => {
    ipcRenderer.on('hydor:pw-fill', (_e,m) => { globalThis.filled = m; return true; });
    ipcRenderer.send('hydor:pw-fields', {doc:'fixture-document',password:true,signup:false});
    ipcRenderer.send('hydor:pw-submit', {doc:'fixture-document',password:'generated-secret'});
    ipcRenderer.send('hydor:pw-username', {doc:'fixture-document',username:'generated-user'});
    ipcRenderer.send('hydor:pw-gone', {doc:'fixture-document'});
  });`;
vm.runInContext(passwordFrameScript(peer,binding,delivery),context);
await context.ready;
assert.equal(sent.length,1,'Only field metadata crosses the binding');
assert(!sent[0].includes('generated-secret'));assert(!sent[0].includes('generated-user'));
const message={doc:'fixture-document',origin:location.origin,password:'generated-secret',username:'generated-user',signup:false};
const call=(m:object)=>{context.message=m;return vm.runInContext(`${delivery}(message)`,context);};
for(const wrong of [{doc:'old-document'},{origin:'http://example.test:8443'},{origin:'https://example.test'},{password:42},{username:null},{signup:'yes'},{password:'x'.repeat(4097)}]) {
  assert.equal(call({...message,...wrong}),false);assert.equal(context.filled,undefined);
}
assert.equal(call(message),true);filled.push(context.filled);assert.equal((filled[0] as any).host,location.host);
location.origin='https://elsewhere.test';assert.equal(call(message),false,'A navigation cannot reuse the old document delivery');
assert.throws(()=>passwordFrameScript('changed preload',binding,delivery),/transport changed/);
assert.throws(()=>passwordFrameScript(peer,binding,binding),/must differ/);
assert.throws(()=>passwordFrameScript(peer,'arbitrary',delivery),/Invalid/);
const captured:string[]=[];
const captureContext=vm.createContext({URL,location:{...location,origin:'https://example.test:8443'},[binding]:(value:string)=>captured.push(value)});
const capturePeer=peer.replace("{doc:'fixture-document',password:'generated-secret'}","{doc:'fixture-document',url:'https://example.test:8443/login',username:'generated-user',password:'generated-secret'}");
vm.runInContext(passwordFrameScript(capturePeer,binding,delivery,true),captureContext);await captureContext.ready;
assert.equal(captured.length,4,'Only explicit private-queue opt-in captures submit/username/gone events');
assert.equal(JSON.parse(captured[1]).kind,'submit');assert.equal(JSON.parse(captured[1]).password,'generated-secret');
const canonical=fs.readFileSync('desktop/passwords-preload.cjs','utf8');
new vm.Script(passwordFrameScript(canonical,binding,delivery));
assert.equal((canonical.match(/return true;/g)||[]).length,2,'Both canonical fill branches acknowledge actual filling');
console.log('PASS private form transport: canonical script parses, metadata only, exact origin/document, bounded fields, fail closed on upstream transport changes.');
