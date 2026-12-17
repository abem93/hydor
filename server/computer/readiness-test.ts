// A synthetic driver must not receive a key before the native safety gate confirms readiness.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
if(!process.env.DATA_DIR?.startsWith('/tmp/'))throw Error('Scratch data only');
process.env.HYDOR_DESKTOP='mac';process.env.HYDOR_DESKTOP_FLAVOR='tauri';process.env.HYDOR_DESKTOP_APP='/tmp/generated-control-fixture.app';
const original=process.send,connected=Object.getOwnPropertyDescriptor(process,'connected');
Object.defineProperty(process,'connected',{configurable:true,value:true});
const requests:Record<string,unknown>[]=[];
let accept=false,deferReady=false;let pendingReady:(()=>void)|undefined,readySeen:(()=>void)|undefined;
process.send=((message:Record<string,unknown>)=>{requests.push(message);if(message.type==='ask'){const ok=accept;const reply=()=>process.emit('message',{type:'reply',id:message.id,ok,error:'Generated native readiness refusal'},undefined);if(message.what==='computer-controls'&&deferReady){pendingReady=reply;readySeen?.();}else queueMicrotask(reply);}return true;}) as typeof process.send;
const {openDb}=await import('../db.ts');
const access=await import('./access.ts');
const {computerTools,machine}=await import('./tools.ts');
fs.mkdirSync(process.env.DATA_DIR,{recursive:true});const db=openDb(path.join(process.env.DATA_DIR,'readiness.db'));
const deps={db,broadcast:()=>{},sessions:{adapterByRun:()=>({ask:async()=>({decision:'accept'})}),summary:()=>({title:'Generated readiness fixture'}),on:()=>{}}} as never;
access.setComputerDeps(deps);access.hooks.system=()=> 'mac';access.hooks.permissions=async()=>({accessibility:true,screen:'granted'});access.hooks.problem=async()=>null;
let entered=0;machine.drive=async ops=>{if(ops.some(op=>op.op!=='release'))entered++;return {done:ops.length,positions:[]};};machine.openApp=async()=>{entered++;};
const ctx={key:'claude:generated-readiness',runId:'generated-readiness',agent:'claude',cwd:process.env.DATA_DIR,deps} as never;
try{
 access.setComputerSettings(db,{enabled:true});
 const tool=computerTools(ctx).find(tool=>tool.name==='computer_act')!;
 const result=await tool.run({action:'key',text:'cmd+k',screenshot:false},ctx);
 assert(typeof result!=='string'&&result.isError===true,'Refused native readiness must reject an approved keyboard-only call');
 assert.equal(entered,0,'No synthetic driver input before native readiness');
 assert(requests.some(message=>message.what==='computer-controls'),'Readiness uses the private native request channel');
 accept=true;
 const accepted=await tool.run({action:'key',text:'cmd+k',screenshot:false},ctx);assert(typeof accepted!=='string'&&!accepted.isError);assert.equal(entered,1);
 access.stopAll();await access.waitForInputRelease();deferReady=true;
 const observed=new Promise<void>(resolve=>{readySeen=resolve;});const waiting=tool.run({action:'key',text:'cmd+k',screenshot:false},ctx);await observed;access.stopAll();pendingReady!();
 const stopped=await waiting;assert(typeof stopped!=='string'&&stopped.isError);assert.equal(entered,1,'A late ready reply cannot revive a stopped call');
 deferReady=false;await access.waitForInputRelease();
 const originalTimeout=globalThis.setTimeout;let idle:(()=>void)|undefined;
 globalThis.setTimeout=((fn:(...args:unknown[])=>void,delay?:number,...args:unknown[])=>{const timer=originalTimeout(fn,delay,...args);if(delay===access.IDLE_MS)idle=()=>{clearTimeout(timer);fn(...args);};return timer;}) as typeof setTimeout;
 let release!:()=>void,driving!:()=>void;const blocked=new Promise<void>(resolve=>{release=resolve;}),started=new Promise<void>(resolve=>{driving=resolve;});
 machine.drive=async ops=>{if(ops.some(op=>op.op!=='release')){driving();await blocked;}return {done:ops.length,positions:[]};};
 const long=tool.run({action:'key',text:'cmd+k',screenshot:false},ctx);
 try{await started;assert(idle,'Idle callback captured');idle();assert(access.activeView(),'An in-flight driver must keep its active indicator and session ownership');}
 finally{release();await long;globalThis.setTimeout=originalTimeout;}
 idle!();assert.equal(access.activeView(),null,'An idle completed action must still clear its indicator');
 console.log('PASS native readiness refusal/acceptance, stopped late reply and long-action activity; synthetic driver only.');
}finally{
 access.stopAll();await access.waitForInputRelease();db.close();process.send=original;
 if(connected)Object.defineProperty(process,'connected',connected);else delete(process as {connected?:boolean}).connected;
}
