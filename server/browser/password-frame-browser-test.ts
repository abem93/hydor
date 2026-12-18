// Canonical form code in a real test Chromium, isolated profiles and generated loopback forms only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {passwordFrameScript} from './password-frame.ts';
import {PasswordForms} from './password-forms.ts';
import {withPage} from './reading/page-for-tests.ts';
const binding='hydor_pw_'+'c'.repeat(32), delivery='hydor_pw_'+'d'.repeat(32);
const canonical=fs.readFileSync('desktop/passwords-preload.cjs','utf8');
const form=`<form><input name="user" autocomplete="username"><input name="pw" type="password" autocomplete="current-password"><button>Sign in</button></form>
<script>globalThis.events={input:0,change:0,submit:0};for(const kind of Object.keys(events)) document.addEventListener(kind,e=>{events[kind]++;if(kind==='submit')e.preventDefault();});</script>`;
const result=await withPage('password-frame',{'/':form,'/signup':form.replace('current-password','new-password')},async tab=>{
  const install=async()=>{
    const frameId=(await tab.send('Page.getFrameTree')).frameTree.frame.id;
    const {executionContextId}=await tab.send('Page.createIsolatedWorld',{frameId,worldName:'generated-password-test',grantUniveralAccess:false});
    const evaluate=async(expression:string)=>{
      const reply=await tab.send('Runtime.evaluate',{expression,contextId:executionContextId,returnByValue:true,awaitPromise:true});
      assert(!reply.exceptionDetails,reply.exceptionDetails?.text);return reply.result.value;
    };
    await evaluate(`globalThis.metadata=[];globalThis[${JSON.stringify(binding)}]=raw=>metadata.push(JSON.parse(raw));`);
    await evaluate(passwordFrameScript(canonical,binding,delivery));
    const metadata=await evaluate('metadata');assert.equal(metadata.length,1);assert.equal(metadata[0].password,true);
    return {evaluate,meta:metadata[0]};
  };
  let owned=true;
  const driver=await PasswordForms.attach({send:tab.send,on:(method,fn)=>tab.on!(method,fn)},canonical,()=>owned,()=>tab.url,()=>{});
  try {
    // The installed new-document script also initializes the already loaded page.
    for(let i=0;i<100&&!driver.form().password;i++)await new Promise(r=>setTimeout(r,10));
    assert.equal(driver.form().password,true);
    assert.equal(await driver.fill({url:'https://elsewhere.test',username:'generated-user',password:'generated-secret'}),0);
    owned=false;assert.equal(driver.form().password,false);
    assert.equal(await driver.fill({url:tab.url,username:'generated-user',password:'generated-secret'}),0);
    owned=true;
    assert.equal(await driver.fill({url:tab.url,username:'generated-user',password:'generated-secret'}),1,'Real CDP fills through the system-unique context');
    await tab.evaluate(`document.querySelector('[name=user]').value='';document.querySelector('[name=pw]').value='';for(const k of Object.keys(events))events[k]=0;`);
    const oldDocumentFill=driver.prepareFill({url:tab.url,username:'stale-user',password:'stale-password'});
    await tab.load('/signup');
    assert.equal(await oldDocumentFill(),0,'A prepared fill cannot target a replacement document on the same origin');
    assert.equal(await tab.evaluate(`document.querySelector('[name=pw]').value`),'');
    await tab.load('/');
  } finally {await driver.dispose();}
  let isolated=await install();
  assert.equal(await tab.evaluate(`typeof globalThis[${JSON.stringify(delivery)}]`),'undefined','The page cannot call the isolated delivery');
  const message={doc:isolated.meta.doc,origin:new URL(tab.url).origin,password:'generated-secret',username:'generated-user',signup:false};
  const fill=(m:object)=>isolated.evaluate(`${delivery}(${JSON.stringify(m)})`);
  assert.equal(await fill({...message,origin:'https://127.0.0.1'}),false);
  assert.equal(await fill({...message,doc:'previous-document'}),false);
  assert.equal(await tab.evaluate(`document.querySelector('[name=pw]').value`),'');
  assert.equal(await fill(message),true);
  assert.deepEqual(await tab.evaluate(`({user:document.querySelector('[name=user]').value,pw:document.querySelector('[name=pw]').value,events})`),{user:'generated-user',pw:'generated-secret',events:{input:2,change:2,submit:0}});
  await tab.evaluate(`document.querySelector('form').requestSubmit()`);
  assert.equal((await isolated.evaluate('metadata')).length,1,'Submitting credentials never emits captured values through the adapter');
  const stale=isolated;
  await tab.load('/signup');
  await assert.rejects(stale.evaluate('true'),/context|destroyed|Cannot find/i,'A replaced document loses its execution context');
  isolated=await install();assert.equal(isolated.meta.signup,true);
  assert.equal(await fill({...message,doc:isolated.meta.doc,signup:true}),true);
  assert.deepEqual(await tab.evaluate(`({pw:document.querySelector('[name=pw]').value,events})`),{pw:'generated-secret',events:{input:1,change:1,submit:0}});
});
assert.notEqual(result,null,'The required browser proof must run, not skip');
console.log('PASS canonical forms in real Chromium: isolated delivery, exact origin/document refusal, login and signup filling, native input/change, no submission, no credential capture and old context destroyed.');
