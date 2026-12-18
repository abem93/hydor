// Real Tab lifecycle against generated loopback forms in the existing isolated browser test harness.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CdpSession} from './cdp.ts';
import {Tab, type TabOwner} from './tab.ts';
import {withPage} from './reading/page-for-tests.ts';
const preload=fs.readFileSync('desktop/passwords-preload.cjs','utf8');
const form='<form><input autocomplete="username" name="user"><input type="password" name="pw"></form>';
const owner:TabOwner={newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0};
const viewport={w:1000,h:700};
const result=await withPage('password-lifecycle',{'/':form,'/next':form,'/frame':form,'/foreign':req=>({body:form+`<iframe src="http://127.0.0.1:${req.headers.host?.split(':').pop()}/frame"></iframe>`})},async page=>{
  assert(page.session);
  const cdp=page.session.cdp;
  const attached=new Map<string,{sessionId:string;waitingForDebugger:boolean}>();
  const off=cdp.on('Target.attachedToTarget',p=>attached.set(p.targetInfo.targetId,p),'');
  await cdp.send('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:true,flatten:true});
  const {targetId:pausedId}=await cdp.send('Target.createTarget',{url:page.url});
  let paused:Tab|undefined;
  try {
    for(let i=0;i<100&&!attached.has(pausedId);i++)await new Promise(r=>setTimeout(r,10));
    const info=attached.get(pausedId);assert(info?.waitingForDebugger,'The new real Chromium target must actually be paused');
    const session=new CdpSession(cdp,info.sessionId);
    paused=new Tab(owner,pausedId,session,'Generated paused personal tab');paused.url=page.url;
    paused.configurePasswords(preload,()=>true);
    let deadline:ReturnType<typeof setTimeout>|undefined;
    try {await Promise.race([paused.init(viewport),new Promise((_,reject)=>{deadline=setTimeout(()=>reject(Error('Paused password setup did not complete before resume')),5000);})]);}
    finally {clearTimeout(deadline);}
    await session.send('Runtime.runIfWaitingForDebugger');
    for(let i=0;i<200&&!paused.passwordForm().password;i++)await new Promise(r=>setTimeout(r,10));
    assert.equal(await paused.fillPassword({url:page.url,username:'paused-user',password:'paused-password'}),1);
  }finally{
    paused?.close();await cdp.send('Target.closeTarget',{targetId:pausedId});
    await cdp.send('Target.setAutoAttach',{autoAttach:false,waitForDebuggerOnStart:false,flatten:true});off();
  }
  const rootId=(await page.send('Page.getFrameTree')).frameTree.frame.id;
  const tab=new Tab(owner,rootId,page.session,'Generated password lifecycle test');
  tab.url=page.url;
  let owned=true;
  tab.configurePasswords(preload,()=>owned);
  const wait=async(predicate:()=>boolean)=>{for(let i=0;i<200;i++){if(predicate())return;await new Promise(r=>setTimeout(r,10));}assert.fail('Password form lifecycle did not settle');};
  try {
    await tab.init(viewport);
    await wait(()=>tab.passwordForm().password);
    assert.equal(await tab.fillPassword({url:page.url,username:'fixture-user',password:'fixture-password'}),1);
    await page.load('/next');
    await wait(()=>tab.url===page.url&&tab.passwordForm().password);
    assert.equal(await tab.fillPassword({url:page.url,username:'next-user',password:'next-password'}),1);
    assert.equal(await page.evaluate(`document.querySelector('[name=user]').value`),'next-user');
    await page.evaluate(`const iframe=document.createElement('iframe');iframe.src='/frame';document.body.append(iframe);`);
    let filled=0;
    for(let i=0;i<100;i++){
      filled=await tab.fillPassword({url:page.url,username:'frame-user',password:'frame-password'});
      if(filled===2)break;await new Promise(r=>setTimeout(r,10));
    }
    assert.equal(filled,2,'Same-origin root and embedded frame are independently filled');
    await page.evaluate(`const foreign=document.createElement('iframe');foreign.src=new URL('/foreign',location.href).href.replace('127.0.0.1','localhost');document.body.append(foreign);`);
    await wait(()=>tab.frames.size>=2);
    for(let i=0;i<100;i++){
      filled=await tab.fillPassword({url:page.url,username:'nested-user',password:'nested-password'});
      if(filled===3)break;await new Promise(r=>setTimeout(r,10));
    }
    assert.equal(filled,3,'Nested OOP same-origin frame fills after layout; foreign-origin ancestor never does');
    let foreignChecked=false;
    for(const frame of tab.frames.values()){
      const state=await frame.send('Runtime.evaluate',{expression:`({host:location.hostname,value:document.querySelector('[name=pw]')?.value})`,returnByValue:true});
      if(state.result?.value?.host==='localhost'){assert.equal(state.result.value.value,'');foreignChecked=true;}
    }
    assert(foreignChecked,'The foreign frame was actually loaded in another process');
    owned=false;
    assert.equal(tab.passwordForm().password,false);
    assert.equal(await tab.fillPassword({url:page.url,username:'blocked',password:'blocked'}),0);
    owned=true;
    tab.fallAsleep();
    assert.equal(tab.passwordForm().password,false);
    assert.equal(await tab.fillPassword({url:page.url,username:'sleeping',password:'sleeping'}),0);
    const cdp=page.session.cdp;
    const {targetId}=await cdp.send('Target.createTarget',{url:page.url});
    const {sessionId}=await cdp.send('Target.attachToTarget',{targetId,flatten:true});
    const fresh=new CdpSession(cdp,sessionId);
    try {
      await tab.wake(fresh,targetId,viewport,false);
      await wait(()=>tab.passwordForm().password);
      assert.equal(await tab.fillPassword({url:page.url,username:'awake-user',password:'awake-password'}),1);
      const answer=await fresh.send('Runtime.evaluate',{expression:`document.querySelector('[name=user]').value`,returnByValue:true});
      assert.equal(answer.result.value,'awake-user');
      assert.equal(await page.evaluate(`document.querySelector('[name=user]').value`),'nested-user','A wake never fills the discarded old target');
      tab.close();
      assert.equal(tab.passwordForm().password,false);
      assert.equal(await tab.fillPassword({url:page.url,username:'closed',password:'closed'}),0);
    }finally{await cdp.send('Target.closeTarget',{targetId});}
  }finally{tab.close();}
  const privateTab=new Tab(owner,rootId,page.session,'Generated private test');privateTab.incognito=true;
  assert.throws(()=>privateTab.configurePasswords(preload,()=>true),/new personal tab/);
  assert.equal(privateTab.passwordForm().password,false);
  const agentTab=new Tab(owner,rootId,page.session,'Generated agent test');
  assert.equal(await agentTab.fillPassword({url:page.url,username:'agent',password:'agent'}),0);
});
assert.notEqual(result,null,'The lifecycle proof must run, not skip');
console.log('PASS real personal-tab password lifecycle: actual paused startup before resume, navigation, same-origin and nested OOP frames, cross-origin refusal, ownership refusal, sleep, fresh-target wake, close, private and unconfigured agent denial.');
