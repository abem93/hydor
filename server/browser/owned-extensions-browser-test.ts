// Generated browser/profile/extension only. Never reads real browser data or Keychain.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {once} from 'node:events';
import {config} from '../config.ts';
import {pickRunnableChrome} from './chrome.ts';
import {launchOwnedBrowser} from './owned-engine.ts';
const chrome=pickRunnableChrome('');
assert(chrome&&!chrome.shell,'A full Chromium is required for the owned extension acceptance test');
assert(process.env.HYDOR_ISOLATED==='1'&&process.env.DATA_DIR?.startsWith('/tmp/'));
fs.mkdirSync(config.dataDir,{recursive:true});
const work=fs.mkdtempSync(path.join(config.dataDir,'generated-extension-'));
const quote=(s:string)=>"'"+s.replaceAll("'","'\\''")+"'";
const wrapper=path.join(work,'chrome.sh');fs.writeFileSync(wrapper,`#!/bin/sh\nexec ${quote(chrome.path)} --use-mock-keychain --password-store=basic "$@"\n`,{mode:0o700});
let launched:Awaited<ReturnType<typeof launchOwnedBrowser>>|undefined;
try{
 launched=await launchOwnedBrowser({...chrome,path:wrapper},{profile:'generated-extension',headless:true,extensionDebugging:true});
 assert('cdp' in launched&&launched.cdp,'Owned browser must expose private pipe CDP');
 assert.equal(launched.wsUrl,'','Owned browser must not open a debugging TCP port');
 const cdp=launched.cdp;
 const call=async(method:string,params:object={})=>{try{return await cdp.send(method,params);}catch(error){throw new Error('Generated '+method+': '+(error as Error).message);}};
 const extension=path.join(work,'extension');fs.mkdirSync(extension);
 fs.writeFileSync(path.join(extension,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated Tauri extension',version:'1.0',permissions:['storage'],background:{service_worker:'worker.js'},action:{default_title:'Generated action'}}));
 fs.writeFileSync(path.join(extension,'worker.js'),"chrome.action.onClicked.addListener(async()=>{await chrome.storage.local.set({clicked:'generated'});});chrome.storage.local.set({ready:'generated'});");
 const loaded=await call('Extensions.loadUnpacked',{path:extension,enableInIncognito:false});assert.match(loaded.id,/^[a-p]{32}$/);
 const all=await call('Extensions.getExtensions');assert(all.extensions.some((e:any)=>e.id===loaded.id&&e.enabled&&e.path===fs.realpathSync(extension)),JSON.stringify(all));
 const target=await call('Target.createTarget',{url:'about:blank',forTab:true});
 await assert.rejects(call('Extensions.getStorageItems',{id:loaded.id,storageArea:'local',keys:['clicked']}),/No associated browser context/,'Root browser commands must not masquerade as an extension storage context');
 const workerDeadline=Date.now()+5000;let worker:any;
 while(Date.now()<workerDeadline&&!worker){const targets=await call('Target.getTargets',{filter:[{type:'service_worker',exclude:false},{exclude:true}]});worker=targets.targetInfos.find((target:any)=>target.url===`chrome-extension://${loaded.id}/worker.js`);if(!worker)await new Promise(r=>setTimeout(r,25));}
 assert(worker,'The generated extension has its own worker context');
 const attached=await call('Target.attachToTarget',{targetId:worker.targetId,flatten:true});
 const readyDeadline=Date.now()+5000;let ready=false;
 while(Date.now()<readyDeadline){const stored=await cdp.send('Extensions.getStorageItems',{id:loaded.id,storageArea:'local',keys:['ready']},attached.sessionId);if(stored.data.ready==='generated'){ready=true;break;}await new Promise(r=>setTimeout(r,25));}
 assert(ready,'Generated action listener is registered before the user action');
 await call('Extensions.triggerAction',{id:loaded.id,targetId:target.targetId});
 const end=Date.now()+5000;let clicked=false;
 while(Date.now()<end){const stored=await cdp.send('Extensions.getStorageItems',{id:loaded.id,storageArea:'local',keys:['clicked']},attached.sessionId);if(stored.data.clicked==='generated'){clicked=true;break;}await new Promise(r=>setTimeout(r,25));}
 assert(clicked,'Chrome dispatches the real extension action and retains generated storage');
 await call('Target.detachFromTarget',{sessionId:attached.sessionId});
 await call('Target.closeTarget',{targetId:target.targetId});
 await call('Extensions.uninstall',{id:loaded.id});assert(!(await call('Extensions.getExtensions')).extensions.some((e:any)=>e.id===loaded.id));
 console.log('PASS real owned Chromium private pipe, extension load/list/action/storage/uninstall; generated profile only.');

}finally{
 if(launched?.proc.exitCode===null&&launched.proc.signalCode===null){const stopped=once(launched.proc,'exit');launched.proc.kill('SIGKILL');await stopped;}
 fs.rmSync(work,{recursive:true,force:true});
}
