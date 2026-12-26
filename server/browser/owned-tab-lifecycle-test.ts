import assert from 'node:assert/strict';
import {OwnedTabLifecycle} from './owned-tab-lifecycle.ts';
import type {Tab} from './tab.ts';
const commands:string[]=[];let filterSuspended=false;let failFreeze=false,failResume=false,owned=true,release!:()=>void;
let pause:Promise<void>|undefined;
const tab={suspendFilterFrames:()=>{filterSuspended=true;},resumeFilterFrames:()=>{filterSuspended=false;},settleFilterEffects:async()=>{},restoreFilterEffects:async()=>{},closed:false,incognito:false,asleep:false,sleepAt:0,url:'https://generated.example/',owner:{changed:()=>{}},stopCast:async()=>{},refreshNav:()=>{},navigate:async(url:string)=>{commands.push('navigate:'+url);return null;},s:{send:async(_method:string,{state}:{state:string})=>{commands.push(state);if(state==='frozen'){if(pause)await pause;if(failFreeze)throw Error('Uncertain freeze');}else if(failResume)throw Error('Unconfirmed resume');}}} as unknown as Tab;
const lifecycle=new OwnedTabLifecycle(()=>owned);
// A wake received before the freeze acknowledgment waits for that operation, then actually resumes it.
pause=new Promise(r=>{release=r;});const sleeping=lifecycle.sleep(tab),waking=lifecycle.wake(tab);await new Promise(r=>setTimeout(r,0));assert(tab.asleep);release();await Promise.all([sleeping,waking]);assert(!tab.asleep);assert(!filterSuspended);assert.deepEqual(commands,['frozen','active']);pause=undefined;
failFreeze=true;failResume=true;await assert.rejects(lifecycle.sleep(tab),/Uncertain/);assert(tab.asleep,'Ambiguous freeze/resume failure must keep input blocked');assert(filterSuspended);
failFreeze=false;failResume=false;await lifecycle.wake(tab);assert(!tab.asleep);
failFreeze=true;await assert.rejects(lifecycle.sleep(tab),/Uncertain/);assert(!tab.asleep,'Confirmed rollback permits input again');assert(!filterSuspended);failFreeze=false;
owned=false;const count=commands.length;await assert.rejects(lifecycle.sleep(tab),/personal tab/);assert.equal(commands.length,count);owned=true;
await assert.rejects(lifecycle.sleep(tab,{entries:[{url:'javascript:alert(1)',title:''}]}),/saved blank/);
tab.url='about:blank';await assert.rejects(lifecycle.sleep(tab,{entries:[{url:'javascript:alert(1)',title:''}]}),/Invalid saved/);
await lifecycle.sleep(tab,{entries:[{url:'https://generated.example/restore',title:''}]});await lifecycle.wake(tab);await lifecycle.wake(tab);assert.equal(commands.filter(x=>x.startsWith('navigate:')).length,1,'A restored blank page loads once; waking a live page never navigates');
tab.incognito=true;await assert.rejects(lifecycle.sleep(tab),/personal tab/);tab.incognito=false;
console.log('PASS owned lifecycle: queued wake, uncertain freeze fail-closed, confirmed rollback, ownership/private guards, safe one-time restore and no live-document replay.');

{
 let entered!:()=>void,release!:()=>void;const waiting=new Promise<void>(resolve=>entered=resolve),gate=new Promise<void>(resolve=>release=resolve),original=tab.settleFilterEffects;
 tab.settleFilterEffects=async()=>{entered();await gate;};const before=commands.length,pending=lifecycle.sleep(tab);await waiting;
 assert(!tab.asleep);assert(filterSuspended);assert.equal(commands.length,before,'Native freeze waits for effect quiescence');owned=false;release();
 await assert.rejects(pending,/personal tab/,'Ownership is rechecked after an asynchronous effect barrier');assert.equal(commands.length,before);assert(!tab.asleep);assert(!filterSuspended);owned=true;tab.settleFilterEffects=original;
}

{
 const original=tab.settleFilterEffects,before=commands.length;tab.settleFilterEffects=async()=>{throw Error('Generated effect barrier failure');};
 await assert.rejects(lifecycle.sleep(tab),/barrier failure/);assert.equal(commands.length,before);assert(!tab.asleep);assert(!filterSuspended);tab.settleFilterEffects=original;
}
