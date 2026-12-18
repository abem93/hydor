import assert from 'node:assert/strict';
import {watchDocumentTitle} from './title-watch.ts';
import type {CdpSession} from './cdp.ts';
const delay=(ms:number)=>new Promise(resolve=>setTimeout(resolve,ms));
function protocol(fail=false){
  let listener:((params:any)=>void)|undefined,binding='';const removed:string[]=[];
  const session={
    on:(_event:string,callback:(params:any)=>void)=>{listener=callback;return ()=>{listener=undefined;};},
    send:async(method:string,params:any={})=>{
      if(method==='Runtime.addBinding')binding=params.name;
      if(method==='Page.addScriptToEvaluateOnNewDocument')return {identifier:'generated-script'};
      if(method==='Page.getFrameTree'){if(fail)throw Error('Generated protocol failure');return {frameTree:{frame:{id:'generated-root'}}};}
      if(method==='Page.createIsolatedWorld')return {executionContextId:1};
      if(method.startsWith('Runtime.remove')||method.startsWith('Page.remove'))removed.push(method);
      return {};
    },
  } as unknown as Pick<CdpSession,'send'|'on'>;
  return {session,removed,emit:(payload:string,name=binding)=>listener?.({name,payload}),listening:()=>!!listener};
}
const p=protocol();let reads=0,active=0,maxActive=0,release:(()=>void)|undefined;
const stop=await watchDocumentTitle(p.session,async()=>{reads++;active++;maxActive=Math.max(maxActive,active);if(reads===1)await new Promise<void>(resolve=>{release=resolve;});active--;});
p.emit('forged document title','wrong-binding');await delay(150);assert.equal(reads,0);
for(let i=0;i<25;i++)p.emit('untrusted page payload');await delay(200);assert.equal(reads,1);
for(let i=0;i<25;i++)p.emit('another untrusted title');await delay(150);assert.equal(reads,1);release!();await delay(250);assert.equal(reads,2);assert.equal(maxActive,1);
stop();p.emit('after disposal');await delay(150);assert.equal(reads,2);assert.equal(p.listening(),false);assert.deepEqual(p.removed,['Runtime.removeBinding','Page.removeScriptToEvaluateOnNewDocument']);stop();assert.equal(p.removed.length,2);
const failed=protocol(true);await assert.rejects(watchDocumentTitle(failed.session,async()=>{}),/Generated protocol failure/);assert.equal(failed.listening(),false);assert.deepEqual(failed.removed,['Runtime.removeBinding','Page.removeScriptToEvaluateOnNewDocument']);
console.log('PASS title notifications: untrusted payloads only trigger fenced reads, bursts coalesce, readers serialize and failure/disposal release hooks.');
