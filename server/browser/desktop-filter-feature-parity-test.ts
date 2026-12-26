// Actual desktop handler and real filter engine; only Electron IPC/session plumbing is generated.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {APP_ROOT} from '../config.ts';
const source=path.join(APP_ROOT,'desktop/adblock.cjs'),require=createRequire(source),{FiltersEngine}=require('@ghostery/adblocker');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-desktop-feature-parity-')),handlers=new Map<string,(event:any,values:any)=>any>();
const ipcMain={on(){},handle(name:string,fn:(event:any,values:any)=>any){handlers.set(name,fn);},removeAllListeners(){},removeHandler(name:string){handlers.delete(name);}};
const facade={webRequest:{onBeforeRequest(){},onHeadersReceived(){}},registerPreloadScript(){return 'generated-preload';},unregisterPreloadScript(){}};
const module={exports:{}as any};
vm.runInNewContext(fs.readFileSync(source,'utf8'),{module,exports:module.exports,__dirname:path.dirname(source),require:(name:string)=>name==='electron'?{ipcMain}:name==='./request-hub.cjs'?{hubOf:()=>({facade})}:require(name),process,Buffer,URL,Response,setInterval,clearInterval,setTimeout,clearTimeout});
const short='x'.repeat(399),long='x'.repeat(400),engine=FiltersEngine.parse(['##.generated-valid','##.'+short,'##.'+long].join('\n'));
const seen:any[]=[],original=engine.matchCosmeticFilters.bind(engine);engine.matchCosmeticFilters=(values:any)=>{seen.push(values);return original(values);};
const blocker=module.exports.createAdblock({dir:root,modulePath:()=>path.join(APP_ROOT,'node_modules/@ghostery/adblocker'),log(){},engine,fetch:async()=>{throw Error('No downloads in the generated desktop contract check');}});
const session={protocol:{handle(){},unhandle(){}}},frame={url:'https://generated.invalid/page',top:{url:'https://generated.invalid/page'}},event={sender:{session},senderFrame:frame};
try{
 blocker.attach(session);assert(blocker.isOn(session));const features=handlers.get('hydor:adblock-features');assert(features,'The actual module registered its feature handler');
 const result=features(event,{classes:[long,'generated-valid',short,null,42],ids:[long,'generated-valid-id'],hrefs:[long,'https://generated.invalid/valid']});
 assert(result?.styles.includes('.generated-valid'));assert(result.styles.includes(short));assert(!result.styles.includes(long));
 assert.deepEqual(Array.from(seen.at(-1).classes),['generated-valid',short]);assert.deepEqual(Array.from(seen.at(-1).ids),['generated-valid-id']);assert.deepEqual(Array.from(seen.at(-1).hrefs),['https://generated.invalid/valid']);
 const many=Array.from({length:5001},(_,i)=>'generated-'+i);features(event,{classes:many});assert.equal(seen.at(-1).classes.length,5000);assert.equal(seen.at(-1).classes.at(-1),'generated-4999');
 const count=seen.length;assert.equal(features({...event,sender:{session:{}}},{classes:['generated-valid']}),null);assert.equal(seen.length,count);
 console.log('PASS actual desktop feature contract: mixed valid/oversized values preserve valid siblings, 399 accepted and400 ignored for classes/IDs/hrefs, first5000 entry cap, real styles and foreign-session refusal. No Electron process or physical permission acceptance.');
}finally{blocker.close();fs.rmSync(root,{recursive:true,force:true});}
