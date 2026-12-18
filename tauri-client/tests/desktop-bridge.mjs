import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../src-tauri/src/desktop-bridge.js',import.meta.url),'utf8').replace('__OWNED_ORIGIN__','http://127.0.0.1:41415').replace('__OWNED_PAGES__',fs.readFileSync(new URL('../native/owned-pages.json',import.meta.url),'utf8'));
function context(address,subframe=false){
 const calls=[];const window={addEventListener:()=>{},__TAURI_INTERNALS__:{invoke:(name,args)=>{calls.push({name,args});return Promise.resolve(name==='choose_folder'?'/tmp/generated-fixture':name==='stop_computer'?0:true);}}};window.top=subframe?{}:window;
 const c=vm.createContext({window,location:new URL(address),Set,Promise,Error,Object,String});vm.runInContext(source,c);return {c,window,calls};
}
const own=context('http://127.0.0.1:41415/settings?s=wiki');assert(Object.isFrozen(own.window.hydorDesktop));
assert.equal(await own.window.hydorDesktop.chooseFolder('/tmp/start'),'/tmp/generated-fixture');
assert.equal(await own.window.hydorDesktop.reveal('/tmp/generated-fixture'),true);
assert.equal(await own.window.hydorDesktop.signIn(),true);
assert.equal(await own.window.hydorDesktop.stopComputer(),0);
assert.equal(await own.window.hydorDesktop.openExternal('https://example.invalid/authorize'),true);
assert.equal(await own.window.hydorDesktop.notices(),true);assert.equal(await own.window.hydorDesktop.testNotice('Generated','Body'),true);assert.equal(await own.window.hydorDesktop.noticeSettings(),true);
assert.deepEqual(own.calls.map(x=>x.name),['choose_folder','reveal_file','refresh_sign_in','stop_computer','open_external','notices_state','test_notice','notice_settings']);
assert.equal(own.calls[0].args.current,'/tmp/start');assert.equal(own.calls[1].args.target,'/tmp/generated-fixture');
for(const url of ['http://127.0.0.1:41415/m/other/settings','http://127.0.0.1:41415/p/share','http://127.0.0.1:41415/api/files/raw','http://127.0.0.1:41416/settings','https://example.invalid/settings','tauri://localhost/settings']){
 const denied=context(url);assert.equal(denied.window.hydorDesktop,undefined,url);assert.equal(denied.calls.length,0);
}
assert.equal(own.window.hydorDesktop.browserMode,'streamed');
const browser=context('http://127.0.0.1:41415/browser');assert(browser.window.hydorDesktop);assert.equal(await browser.window.hydorDesktop.notices(),true);assert.equal(await browser.window.hydorDesktop.chooseFolder(''),'/tmp/generated-fixture','trusted Browser UI retains the native folder chooser');
assert.equal(context('http://127.0.0.1:41415/settings',true).window.hydorDesktop,undefined,'child frames never get the bridge');
own.c.location=new URL('http://127.0.0.1:41415/m/other/settings');
assert.equal(own.window.hydorDesktop.browserMode,undefined);
await assert.rejects(own.window.hydorDesktop.reveal('/tmp/generated-fixture'),/another machine/);
await assert.rejects(own.window.hydorDesktop.chooseFolder('/tmp/start'),/another machine/);
await assert.rejects(own.window.hydorDesktop.signIn(),/another machine/);
await assert.rejects(own.window.hydorDesktop.openExternal('https://example.invalid'),/another machine/);
await assert.rejects(own.window.hydorDesktop.stopComputer(),/another machine/);
await assert.rejects(own.window.hydorDesktop.notices(),/another machine/);await assert.rejects(own.window.hydorDesktop.testNotice('Generated','Body'),/another machine/);await assert.rejects(own.window.hydorDesktop.noticeSettings(),/another machine/);
assert.equal(own.calls.length,8,'SPA navigation cannot keep using a formerly allowed native bridge');
console.log('PASS native bridge script: compatible picker/reveal/sign-in/external dispatch, no credentials, foreign/frame/shared/API contexts denied.');

const vault=context('http://127.0.0.1:41415/settings?s=browser');
assert(Object.isFrozen(vault.window.hydorDesktop.vault));
await vault.window.hydorDesktop.vault.state();await vault.window.hydorDesktop.vault.setSwitch(false);await vault.window.hydorDesktop.vault.newKey();await vault.window.hydorDesktop.vault.saveRecoveryKey();await vault.window.hydorDesktop.vault.useRecoveryKey();
assert.deepEqual(vault.calls.map(x=>[x.name,x.args.op,x.args.on]),[['vault_action','state',null],['vault_action','switch',false],['vault_action','new',null],['vault_action','save',null],['vault_action','recover',null]]);
await assert.rejects(vault.window.hydorDesktop.vault.useRecoveryKey('generated text'),/native dialog/);await assert.rejects(vault.window.hydorDesktop.vault.setSwitch('false'),/boolean/);assert.equal(vault.calls.length,5);
vault.c.location=new URL('http://127.0.0.1:41415/m/other/settings');await assert.rejects(vault.window.hydorDesktop.vault.state(),/another machine/);assert.equal(vault.calls.length,5);
console.log('PASS vault bridge: fixed-purpose native commands, no recovery text argument, boolean switch and navigation reauthorization.');

const actions=context('http://127.0.0.1:41415/browser');
let timerCallback,cleared=0,state={tabs:[{target:'fixture',host:'example.test',password:true,signup:false}],pending:[]};
actions.c.setInterval=fn=>{timerCallback=fn;return 1;};actions.c.clearInterval=()=>{cleared++;};
actions.window.__TAURI_INTERNALS__.invoke=async(name,args)=>{actions.calls.push({name,args});return args.op==='pending-state'?JSON.parse(JSON.stringify(state)):true;};
const savedBridge=actions.window.hydorDesktop.passwords;assert(Object.isFrozen(savedBridge));assert.equal(Object.keys(savedBridge).length,17);
const changes=[],gone=[];const offs=[savedBridge.onTab(value=>changes.push(value)),savedBridge.onPending(value=>changes.push(value)),savedBridge.onPendingGone(value=>gone.push(value))];
await savedBridge.pending();const question={id:'pq_'+'a'.repeat(22),target:'fixture',host:'example.test',username:'generated',kind:'save'};state={...state,pending:[question]};
await savedBridge.pending();assert(changes.some(value=>value.id===question.id));state={...state,pending:[]};await savedBridge.pending();assert.equal(gone[0].id,question.id);
const before=actions.calls.length;actions.c.location=new URL('http://127.0.0.1:41415/m/foreign/browser');assert.equal(actions.window.hydorDesktop.passwords,undefined);await assert.rejects(savedBridge.save({password:'generated'}),/own page/);timerCallback();assert.equal(actions.calls.length,before);
offs.forEach(off=>off());assert.equal(cleared,1,'last listener releases its polling clock');
console.log('PASS saved-password bridge: 17 real action mappings, metadata event reconciliation, timer cleanup and navigation reauthorization.');
