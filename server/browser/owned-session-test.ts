// Actual inherited-pipe CDP transport with generated executables; no real Chromium, Keychain or website.
// Run with DATA_DIR=/tmp/hydor-test-owned-session and HOME=/tmp/hydor-test-owned-session-home.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BROWSING_KEY, BROWSING_PROFILE, DESKTOP_CHROME, type ChromeInfo } from '../../shared/browser.ts';
import { config } from '../config.ts';
import { Chromium, type SessionBrowser } from './session.ts';
import type {Tab} from './tab.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
process.env.HYDOR_ISOLATED='1';
fs.mkdirSync(config.dataDir, { recursive: true });
const root = fs.realpathSync(fs.mkdtempSync(path.join(config.dataDir, 'owned-session-')));
const record = path.join(root, 'protocol.jsonl');
const worker = path.join(root, 'browser.cjs');
fs.writeFileSync(worker, `
const fs=require('node:fs');
const mode=process.argv[2];let sequence=0,versionReads=0,failPasswords=false,failGuard=false,closeOwnerOnResume=false;
const log=v=>fs.appendFileSync(${JSON.stringify(record)},JSON.stringify(v)+'\\n');
log({kind:'launch',mode,pid:process.pid,args:process.argv.slice(3)});
if(mode==='connect-fail'){process.exit(3);}
const socket={send:raw=>fs.writeSync(4,raw+'\\0'),close:()=>{fs.closeSync(4);setTimeout(()=>process.exit(0),5);}};
let buffered='';const input=fs.createReadStream('/dev/null',{fd:3,autoClose:false});input.on('data',chunk=>{buffered+=chunk;for(let at;(at=buffered.indexOf('\\0'))>=0;){const raw=buffered.slice(0,at);buffered=buffered.slice(at+1);if(raw)handle(raw);}});
function handle(raw){
 const msg=JSON.parse(raw);log({kind:'command',mode,method:msg.method,params:msg.params,sessionId:msg.sessionId});
 let result={};const failed=mode==='init-fail'&&msg.method==='Browser.getVersion'&&++versionReads>1||failPasswords&&msg.method==='Page.addScriptToEvaluateOnNewDocument'||failGuard&&msg.method==='Fetch.enable';
 if(msg.method==='Generated.failPasswords')failPasswords=true;
 if(msg.method==='Generated.allowPasswords')failPasswords=false;
 if(msg.method==='Generated.failGuard')failGuard=true;
 if(msg.method==='Generated.allowGuard')failGuard=false;
 if(msg.method==='Generated.closeOwnerOnResume')closeOwnerOnResume=true;
 if(msg.method==='Runtime.runIfWaitingForDebugger'&&closeOwnerOnResume){closeOwnerOnResume=false;socket.send(JSON.stringify({method:'Generated.ownerClosed',params:{}}));}
 if(msg.method==='Browser.getVersion')result={protocolVersion:'1.3',product:'Chrome/159.0.0.0',userAgent:'Generated Chromium/1.0'};
 if(msg.method==='Page.addScriptToEvaluateOnNewDocument')result={identifier:'generated-script'};
 if(msg.method==='Page.getFrameTree')result={frameTree:{frame:{id:'generated-root'}}};
 if(msg.method==='Page.createIsolatedWorld')result={executionContextId:1};
 if(msg.method==='Target.createTarget'){
  const targetId='generated-target-'+(++sequence);result={targetId};
  socket.send(JSON.stringify({method:'Target.attachedToTarget',params:{sessionId:'generated-session-'+sequence,targetInfo:{type:'page',targetId,browserContextId:msg.params.browserContextId,hydorSlot:msg.params.hydorWake},waitingForDebugger:true}}));
 }
 socket.send(JSON.stringify({id:msg.id,...(msg.sessionId?{sessionId:msg.sessionId}:{}),...(failed?{error:{message:'Generated CDP initialization failure'}}:{result})}));
 if(msg.method==='Generated.pause')socket.send(JSON.stringify({method:'Fetch.requestPaused',params:msg.params.pause,sessionId:msg.params.session}));
 if(msg.method==='Generated.disconnect')socket.close();if(msg.method==='Browser.close')setTimeout(()=>process.exit(0),10);
}`);
const quote = (s: string) => "'" + s.replaceAll("'", "'\\''") + "'";
const executable = (mode: string): ChromeInfo => {
  const file = path.join(root, mode + '.sh');
  fs.writeFileSync(file, `#!/bin/sh\nexec ${quote(process.execPath)} ${quote(worker)} ${quote(mode)} "$@"\n`, { mode: 0o700 });
  return { path: file, source: 'system', label: 'Generated CDP fixture' };
};
const records = (): any[] => fs.readFileSync(record, 'utf8').trim().split('\n').map(s => JSON.parse(s));
const gone = (pid: number) => assert.throws(() => process.kill(pid, 0), (error: unknown) => (error as NodeJS.ErrnoException).code === 'ESRCH');
const originalFlavor = process.env.HYDOR_DESKTOP_FLAVOR;
process.env.HYDOR_DESKTOP_FLAVOR = 'tauri';
let engine: Chromium | undefined;
try {
  await assert.rejects(Chromium.start(BROWSING_PROFILE, { path: DESKTOP_CHROME, source: 'desktop', label: 'Unavailable Electron engine' }, true), /owned Chromium executable/);
  engine = await Chromium.start(BROWSING_PROFILE, executable('ok'), true);
  assert.equal(engine.native, false, 'An owned CDP engine must not pretend to be an Electron native view');
  assert.equal(engine.ua, 'Generated Chromium/1.0');
  assert.equal(engine.dir, path.join(fs.realpathSync(config.dataDir), 'browser/native-profiles/personal'));
  const launch = records().find(x => x.kind === 'launch' && x.mode === 'ok');
  assert(launch.args.some((arg: string) => arg.startsWith('--proxy-server=')), 'Existing network guard proxy is retained');
  assert(launch.args.includes('--password-store=basic'));
  assert(launch.args.includes('--use-mock-keychain'));
  assert(!launch.args.includes('--no-sandbox'));
  assert(launch.args.includes('--remote-debugging-pipe'));assert(!launch.args.some((arg:string)=>arg.startsWith('--remote-debugging-port')));
  assert(records().some(x => x.kind === 'command' && x.method === 'Target.setAutoAttach'));
  const removed=new Map<string,number>();let policyFault=false;
  const ownerFor=(key:string)=>{
    const owner={key,chromium:engine,takeovers:0,driver:'user',closed:false,pendingTabs:0,privateOpening:0,privateCtx:undefined as string|undefined,tabs:[] as Tab[],
      policy:()=>({get blockPrivate(){if(policyFault)throw new Error('Generated approval check failure');return false;},allow:[],block:[],local:[]}),
      viewportFor:()=>({w:1000,h:700}),changed:()=>{},dialog:()=>{},newId:()=>1,forget:()=>{},opening:()=>0,
      adopt:(tab:Tab)=>owner.tabs.push(tab),tabGone:(tab:Tab)=>{removed.set(key,(removed.get(key)??0)+1);owner.tabs=owner.tabs.filter(t=>t!==tab);}};
    return owner as unknown as SessionBrowser;
  };
  const settled=async(predicate:()=>boolean)=>{for(let i=0;i<200;i++){if(predicate())return;await new Promise(r=>setTimeout(r,10));}assert.fail('Generated personal session did not settle');};
  const personal=ownerFor(BROWSING_KEY);
  const ownTab=await engine.newTab(personal,undefined);await settled(()=>personal.pendingTabs===0);
  assert.equal(ownTab.hasPasswordForms,true);assert(ownTab.filterFrames);
  const protocol=records().filter(x=>x.sessionId===ownTab.s.id);
  assert(protocol.findIndex(x=>x.method==='Page.addScriptToEvaluateOnNewDocument')<protocol.findIndex(x=>x.method==='Runtime.runIfWaitingForDebugger'),'Personal form setup completes before its page resumes');
  const pause=async(id:string)=>{
    await engine!.cdp.send('Generated.pause',{session:ownTab.s.id,pause:{requestId:id,request:{url:'https://generated.invalid/resource'},resourceType:'Script'}});
    await settled(()=>records().some(x=>x.params?.requestId===id&&['Fetch.continueRequest','Fetch.failRequest'].includes(x.method)));
    return records().filter(x=>x.params?.requestId===id&&['Fetch.continueRequest','Fetch.failRequest'].includes(x.method));
  };
  assert.equal((await pause('generated-allowed'))[0].method,'Fetch.continueRequest');
  policyFault=true;
  const denied=await pause('generated-policy-fault');
  assert.equal(denied.length,1);assert.equal(denied[0].method,'Fetch.failRequest','A failed approval check must not permit the request');
  policyFault=false;
  await engine.closeTab(ownTab);
  const scripts=()=>records().filter(x=>x.method==='Page.addScriptToEvaluateOnNewDocument'&&!x.params?.worldName?.startsWith('hydor-title-')).length;
  const before=scripts();personal.privateCtx='generated-private';
  const privateTab=await engine.newTab(personal,personal.privateCtx);await privateTab.ready;await settled(()=>personal.pendingTabs===0);
  assert.equal(privateTab.hasPasswordForms,false);assert(privateTab.filterFrames);assert.equal(scripts(),before);await engine.closeTab(privateTab);
  const agent=ownerFor('generated-agent');
  const agentTab=await engine.newTab(agent,undefined);await agentTab.ready;await settled(()=>agent.pendingTabs===0);
  assert.equal(agentTab.hasPasswordForms,false);assert(agentTab.filterFrames);assert.equal(scripts(),before);await engine.closeTab(agentTab);
  await engine.cdp.send('Generated.failGuard');
  const beforeGuard=records().filter(x=>x.method==='Runtime.runIfWaitingForDebugger').length;
  let guardRejected=false;try{await engine.newTab(agent,undefined);}catch(error){assert.match(String(error),/Generated CDP initialization failure/);guardRejected=true;}
  await settled(()=>agent.pendingTabs===0);
  assert.equal(records().filter(x=>x.method==='Runtime.runIfWaitingForDebugger').length,beforeGuard,'A refused root guard cannot resume its tab');
  assert.equal(agent.tabs.length,0,'A refused root guard cannot adopt a session tab');
  assert(guardRejected,'The caller receives the failed guard instead of a usable tab');
  await engine.cdp.send('Generated.allowGuard');
  const closing=ownerFor(BROWSING_KEY);
  const stopClosing=engine.cdp.on('Generated.ownerClosed',()=>{closing.closed=true;},'');
  await engine.cdp.send('Generated.closeOwnerOnResume');
  const closingTab=await engine.newTab(closing,undefined);
  await settled(()=>closing.pendingTabs===0&&closingTab.closed);stopClosing();
  assert.equal(closing.tabs.length,0,'An owner that closes during resume cannot adopt or leak its new tab');
  const beforeNotifications=removed.get(BROWSING_KEY);
  await engine.cdp.send('Generated.failPasswords');
  await assert.rejects(engine.newTab(personal,undefined),/Generated CDP initialization failure/);
  await settled(()=>personal.pendingTabs===0&&engine!.tabs.size===0);
  assert.equal(personal.tabs.length,0,'Failed setup leaves no adopted personal tab');
  assert.equal(removed.get(BROWSING_KEY),beforeNotifications,'An unadopted failed tab must not trigger last-tab replacement');
  await engine.cdp.send('Generated.allowPasswords');
  const sleeper=await engine.newTab(personal,undefined);await settled(()=>personal.pendingTabs===0);
  await engine.sleepTab(sleeper);assert.equal(sleeper.asleep,true);
  const physicalId=sleeper.liveId;
  await engine.cdp.send('Generated.failPasswords');
  await engine.wakeTab(personal,sleeper);
  assert.equal(sleeper.asleep,false);assert.equal(sleeper.liveId,physicalId);
  assert(sleeper.hasPasswordForms,'A frozen document keeps its original password driver');
  await engine.cdp.send('Generated.allowPasswords');
  await engine.sleepTab(sleeper);await engine.closeTab(sleeper);assert(sleeper.closed);
  assert(!records().some(x=>x.method?.startsWith('Hydor.')||x.params?.hydorWake),'Owned pages use standard Chromium lifecycle commands only');
  const marker = path.join(engine.dir, 'generated-profile-state');fs.writeFileSync(marker, 'retain sign-in profile state');
  await engine.close();gone(launch.pid);engine = undefined;
  assert.equal(fs.readFileSync(marker, 'utf8'), 'retain sign-in profile state');
  for (const mode of ['connect-fail', 'init-fail']) {
    await assert.rejects(Chromium.start(BROWSING_PROFILE, executable(mode), true), mode === 'init-fail' ? /Generated CDP initialization failure/ : /pipe|stopped/);
    gone(records().find(x => x.kind === 'launch' && x.mode === mode).pid);
    const pids = JSON.parse(fs.readFileSync(path.join(config.dataDir, 'browser/pids.json'), 'utf8'));
    assert.deepEqual(pids, [], 'Failed initialization leaves no tracked process');
  }
  engine = await Chromium.start(BROWSING_PROFILE, executable('reopened'), true);
  assert.equal(fs.readFileSync(marker, 'utf8'), 'retain sign-in profile state', 'A failed connection must not clear profile contents');
  const reopened = records().find(x => x.kind === 'launch' && x.mode === 'reopened');
  const disconnected = new Promise<void>(resolve => engine!.cdp.onClose(resolve));
  await engine.cdp.send('Generated.disconnect');
  await disconnected;
  await engine.close();gone(reopened.pid);engine = undefined;
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(config.dataDir, 'browser/pids.json'), 'utf8')), []);
  console.log('PASS owned personal session: actual CDP transport, proxy, persistent profile, personal initialization before resume, no private/agent injection, failed tab cleanup, no Electron sentinel, awaited close and failed connection/init cleanup.');
} finally {
  await engine?.close();
  if (originalFlavor === undefined) delete process.env.HYDOR_DESKTOP_FLAVOR;else process.env.HYDOR_DESKTOP_FLAVOR = originalFlavor;
  fs.rmSync(root, { recursive: true, force: true });
}
