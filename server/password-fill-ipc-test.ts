// Actual private child channel and owned Chromium registry, with generated records and a mock-keychain browser wrapper.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import {fork} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
if(process.env.HYDOR_FILL_FIXTURE_CHILD==='1'){
 process.env.HYDOR_DESKTOP='mac';process.env.HYDOR_DESKTOP_APP='/tmp/generated-fill-fixture.app';process.env.HYDOR_DESKTOP_FLAVOR='tauri';
 const [{default:Fastify},{config},{openDb},{startVaultKey},{vaultTables},{passwordRoutes},{findChromes,forgetChromes},{setBrowserDeps,ensureBrowser},{BROWSING_KEY,BROWSING_PROFILE}]=await Promise.all([
  import('fastify'),import('./config.ts'),import('./db.ts'),import('./connections/vault-key.ts'),import('./connections/vault.ts'),import('./browser/logins.ts'),import('./browser/chrome.ts'),import('./browser/session.ts'),import('../shared/browser.ts')]);
 const chrome=findChromes().find(c=>c.source!=='desktop'&&!c.shell);assert(chrome,'Real Chromium required');
 const wrapper=process.platform==='darwin'?path.join(process.env.HOME!,'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'):path.join(process.env.HOME!,'generated-browser-bin/chromium');
 fs.mkdirSync(path.dirname(wrapper),{recursive:true});
 const quote=(v:string)=>"'"+v.replaceAll("'","'\\''")+"'";
 fs.writeFileSync(wrapper,`#!/bin/sh\nexec ${quote(chrome.path)} --use-mock-keychain --password-store=basic "$@"\n`,{mode:0o700});
 if(process.platform!=='darwin')process.env.PATH=path.dirname(wrapper)+path.delimiter+process.env.PATH;
 forgetChromes();assert(findChromes().some(c=>c.path===wrapper),'Generated wrapper must be a normally discovered browser');
 const app=Fastify(),db=openDb(path.join(config.dataDir,'fill-private.db'));vaultTables(db);await startVaultKey(db,null);
 db.prepare('insert or replace into kv (k,v) values (?,?)').run('browser.settings',JSON.stringify({chrome:wrapper,headless:true,enabled:true}));
 const deps={app,db,broadcast:()=>{},toSubscribers:()=>{}} as any;setBrowserDeps(deps);passwordRoutes(deps);await app.ready();
 let posts=0;const web=http.createServer((req,res)=>{if(req.method==='POST')posts++;res.setHeader('content-type','text/html');res.end(req.url==='/posted'?'<h1>Posted</h1><script>window.documentToken=Math.random();window.ticks=0;window.freezeCount=0;window.resumeCount=0;document.addEventListener("freeze",()=>window.freezeCount++);document.addEventListener("resume",()=>window.resumeCount++);setInterval(()=>window.ticks++,20)</script>':req.url==='/empty'?'<p>No form</p>':'<form><input autocomplete="username" name="user"><input type="password" name="pw"></form>');});
 await new Promise<void>(r=>web.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${(web.address() as {port:number}).port}/`;
 const browser=await ensureBrowser(BROWSING_KEY,config.dataDir,BROWSING_PROFILE);const tab=browser.active!;assert(tab?.hasPasswordForms);
 await tab.navigate(url);for(let i=0;i<200&&!tab.passwordForm().password;i++)await new Promise(r=>setTimeout(r,10));assert(tab.passwordForm().password);
 process.on('message',async(m:any)=>{if(m.type!=='fixture-inspect')return;
  const values=await tab.evaluate<{user:string;password:string}>(`({user:document.querySelector('[name=user]').value,password:document.querySelector('[name=pw]').value})`);
  const response=await app.inject({method:'GET',url:'/api/browser/browsing/passwords'});
  console.error('Generated lifecycle: live form');
  const doc=await tab.evaluate(`(window.retainedToken=Math.random())`);
  const id=tab.liveId;
  await browser.sleep(tab);assert(tab.asleep);await browser.wake(tab);assert(!tab.asleep);assert.equal(tab.liveId,id);
  assert.equal(await tab.evaluate('window.retainedToken'),doc);
  assert.equal(await tab.evaluate(`document.querySelector('[name=pw]').value`),'generated-private-secret');
  console.error('Generated lifecycle: POST navigation');
  await tab.evaluate(`(()=>{const form=document.createElement('form');form.method='POST';form.action='/posted';document.body.append(form);form.submit()})()`);
  for(let i=0;i<200&&!tab.url.endsWith('/posted');i++)await new Promise(r=>setTimeout(r,10));
  for(let i=0;i<200&&!(await tab.evaluateMain('window.documentToken'));i++)await new Promise(r=>setTimeout(r,10));
  const token=await tab.evaluateMain('window.documentToken');
  const before=await tab.s.send('Page.getNavigationHistory');
  console.error('Generated lifecycle: freeze POST');
  await browser.sleep(tab);const frozenTicks=await tab.evaluateMain('window.ticks');await new Promise(r=>setTimeout(r,1200));assert.equal(await tab.evaluateMain('window.ticks'),frozenTicks,'Frozen page timers stop');
  await Promise.all([browser.wake(tab),browser.wake(tab)]);
  assert.equal(await tab.evaluateMain('window.documentToken'),token);assert.equal(posts,1,'Waking a live POST response cannot replay the request');
  assert.deepEqual(await tab.s.send('Page.getNavigationHistory'),before,'Navigation history is preserved exactly');
  assert.deepEqual(await tab.evaluateMain('[window.freezeCount,window.resumeCount]'),[1,1],'The document receives the real Chromium freeze/resume events');
  for(let i=0;i<25&&Number(await tab.evaluateMain('window.ticks'))<=Number(frozenTicks);i++)await new Promise(r=>setTimeout(r,100));
  assert(Number(await tab.evaluateMain('window.ticks'))>Number(frozenTicks),'Waking resumes timers within the background throttle interval');
  console.error('Generated lifecycle: restored blank');
  const blank=await browser.newTab();await browser.sleep(blank,{entries:[{url:url+'empty',title:'Generated lazy tab'}]});assert(blank.asleep);
  await browser.wake(blank);for(let i=0;i<200&&blank.url!==url+'empty';i++)await new Promise(r=>setTimeout(r,10));assert.equal(blank.url,url+'empty');
  await browser.sleep(blank);await browser.closeTab(blank);assert(blank.closed);assert(!browser.tabs.includes(blank));
  process.send!({type:'fixture-inspected',id:m.id,lifecycle:true,filled:values.user==='generated-private-user'&&values.password==='generated-private-secret',metadataOnly:!response.body.includes('generated-private-secret')});
 });
 process.once('SIGTERM',()=>void(async()=>{await browser.close('Generated proof finished');await browser.chromium.close();web.closeAllConnections();await new Promise<void>(r=>web.close(()=>r()));await app.close();db.close();process.exit(0);})());
 process.send!({type:'fixture-ready',target:tab.targetId,url});
}else{
 const child=fork(fileURLToPath(import.meta.url),[],{env:{...process.env,HYDOR_FILL_FIXTURE_CHILD:'1'},stdio:['ignore','ignore','inherit','ipc']});
 const {createPasswordRequests}=createRequire(import.meta.url)(path.resolve('tauri-client/native/password-requests.cjs'));
 const pending=new Map<string,{resolve:(value:any)=>void;timer:ReturnType<typeof setTimeout>}>();
 const broker=createPasswordRequests({current:()=>({child,generation:1,available:true}),send:(p:any,m:any,done:any)=>p.send(m,done),reply:(m:any)=>{const p=pending.get(m.id);if(p){pending.delete(m.id);clearTimeout(p.timer);p.resolve(m);}}});
 const ready=new Promise<any>((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Generated owned browser did not start')),20000);child.on('message',(m:any)=>{if(m.type==='fixture-ready'){clearTimeout(timer);resolve(m);}else if(m.type==='app-answer')broker.answer(child,m);else if(m.type==='fixture-inspected'){const p=pending.get(m.id);if(p){pending.delete(m.id);clearTimeout(p.timer);p.resolve(m);}}});child.once('error',reject);child.once('exit',code=>{clearTimeout(timer);reject(Error('Generated fill child stopped: '+code));for(const p of pending.values()){clearTimeout(p.timer);p.resolve({ok:false,childStopped:code});}pending.clear();});});
 const ask=(op:string,payload:object)=>new Promise<any>((resolve,reject)=>{const id=crypto.randomUUID(),timer=setTimeout(()=>{pending.delete(id);reject(Error('Private fill did not finish'));},12000);pending.set(id,{resolve,timer});broker.request({type:'password-client-request',id,generation:1,expiresAt:Date.now()+10000,op,payload});});
 try{
  const {target,url}=await ready;
  const saved=await ask('save',{url,username:'generated-private-user',password:'generated-private-secret'});assert.equal(saved.ok,true);const id=saved.answer.login.id;
  const fields=await ask('tab',{target});assert.equal(fields.ok,true);assert.deepEqual(fields.answer,{target,host:new URL(url).host,password:true,signup:false});
  const filled=await ask('fill',{target,id});assert.equal(filled.ok,true);assert.deepEqual(filled.answer,{filled:1});assert(!JSON.stringify(filled).includes('generated-private-secret'));
  assert.equal((await ask('fill',{target:'absent-target',id})).ok,false);
  const state=await new Promise<any>((resolve,reject)=>{const id=crypto.randomUUID(),timer=setTimeout(()=>reject(Error('Generated inspection timeout')),15000);pending.set(id,{resolve,timer});child.send({type:'fixture-inspect',id});});
  assert.equal(state.lifecycle,true);assert.equal(state.filled,true);assert.equal(state.metadataOnly,true);
  console.log('PASS real private fill IPC: actual personal browser registry and owned launch, generated encrypted login to real Chromium form, tab metadata/count only, absent target denied and HTTP values protected; frozen live document/password/history/timers/POST preserved, saved blank tab wake and frozen close; fixture wrapper uses mock Keychain.');
 }finally{
  broker.reset();for(const p of pending.values())clearTimeout(p.timer);pending.clear();
  if(child.exitCode===null&&child.signalCode===null){const exit=new Promise<void>(resolve=>child.once('exit',()=>resolve()));child.kill('SIGTERM');await exit;}
 }
}
