// Shared preload contract only. No Electron launch or native permission acceptance.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {APP_ROOT} from '../config.ts';
import path from 'node:path';
import {startFrameRuntime} from '../../desktop/adblock-frame-runtime.cjs';
const require=createRequire(import.meta.url), calls:unknown[]=[];
const reply={styles:'generated first style',scripts:['generated script'],extended:[],observe:true};
let options:any;
const electron={
  ipcRenderer:{
    sendSync:(channel:string)=>{calls.push(channel);return reply;},
    invoke:async(channel:string,msg:unknown)=>{calls.push([channel,msg]);return null;},
  },
  webFrame:{
    executeJavaScript:(code:string)=>{calls.push(['script',code]);},
    insertCSS:(text:string,opts:unknown)=>{calls.push(['css',text,opts]);},
  },
};
const sandbox=vm.createContext({
  location:{href:'https://generated.invalid/'},
  require:(name:string)=>{assert.equal(name,'electron');return electron;},
  __adblockSelectors:null,
  __adblockFrameRuntime:(value:unknown)=>{options=value;calls.push('shared runtime');},
});
vm.runInContext(fs.readFileSync(path.join(APP_ROOT,'desktop/adblock-preload.cjs'),'utf8'),sandbox,{timeout:1000});
assert.equal(JSON.stringify(calls),JSON.stringify(['hydor:adblock-frame',['script','generated script'],['css','generated first style',{cssOrigin:'user'}],'shared runtime']));
assert.equal(options.first,reply);
await options.features({classes:['generated'],ids:[],hrefs:[]});
assert.equal((calls.at(-1)as unknown[])[0],'hydor:adblock-features');
assert.match(fs.readFileSync(path.join(APP_ROOT,'desktop/adblock.cjs'),'utf8'),/startFrameRuntime.toString\(\)/);
const packed=require('../../desktop/electron-builder.cjs');assert(packed.files.includes('adblock-frame-runtime.cjs'));
const staged=fs.readFileSync(path.join(APP_ROOT,'tauri-client/scripts/stage-runtime.mjs'),'utf8');
const native=fs.readFileSync(path.join(APP_ROOT,'tauri-client/src-tauri/src/runtime.rs'),'utf8');
assert(staged.includes("['desktop/adblock-frame-runtime.cjs','desktop/adblock-frame-runtime.cjs']"));
assert.equal(native.split('"server/desktop/adblock-frame-runtime.cjs"').length-1,3);
let listener:()=>void=()=>{},removed=0,asked=0;
const early=vm.createContext({
  document:{readyState:'loading',addEventListener:(_name:string,fn:()=>void)=>{listener=fn;},removeEventListener:()=>{removed++;}},
  setTimeout,clearTimeout,performance,features:async()=>{asked++;return null;},
});
vm.runInContext(`globalThis.runtime=(${startFrameRuntime.toString()})({first:{extended:[],observe:true},selectors:null,insertCSS(){},features})`,early);
early.runtime.stop();early.runtime.stop();listener();assert.equal(asked,0);assert.equal(removed,1);
console.log('PASS shared frame runtime: original script/USER style ordering and IPC feature contract, both packaging declarations, serialized browser closure, idempotent stop before load. Native DOM behavior is checked separately.');
