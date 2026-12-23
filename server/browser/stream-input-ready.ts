import type {CdpSession} from './cdp.ts';
import {HttpError} from '../auth.ts';
interface InputPage {s:CdpSession;liveId:string;loaderId:string;closed:boolean;asleep:boolean;dialog:unknown;owner:unknown;}
const unavailable=()=>new HttpError(409,'The browser page is not ready for input; try again');
// A newly activated iframe surface must render before its first pointer event.
const painted=`new Promise(resolve=>{let first=0,second=0,timer=0,done=false;const finish=ready=>{if(done)return;done=true;cancelAnimationFrame(first);cancelAnimationFrame(second);clearTimeout(timer);resolve(ready);};timer=setTimeout(()=>finish(false),2000);first=requestAnimationFrame(()=>{second=requestAnimationFrame(()=>finish(document.visibilityState==='visible'));});})`;
export async function prepareStreamInput(tab:InputPage,owns:()=>boolean):Promise<(()=>boolean)|null>{
 const session=tab.s,frame=tab.liveId,loader=tab.loaderId,owner=tab.owner,deadline=performance.now()+5000;
 const current=()=>owns()&&!tab.closed&&!tab.asleep&&!tab.dialog&&tab.s===session&&tab.liveId===frame&&tab.loaderId===loader&&tab.owner===owner;
 const send=async(method:string,params:Record<string,unknown>,cap=5000)=>{const left=Math.ceil(deadline-performance.now());if(left<=0)throw unavailable();return session.send(method,params,Math.min(left,cap));};
 if(!current())return null;
 const world=await send('Page.createIsolatedWorld',{frameId:frame,worldName:'hydor-stream-input',grantUniveralAccess:false});
 if(!current())return null;
 if(!Number.isInteger(world.executionContextId)||world.executionContextId<=0)throw unavailable();
 const before=await send('Runtime.evaluate',{contextId:world.executionContextId,expression:"document.visibilityState==='visible'",returnByValue:true,timeout:1000},1500);
 if(!current())return null;
 if(before.exceptionDetails||typeof before.result?.value!=='boolean')throw unavailable();
 await send('Page.bringToFront',{});
 if(!current())return null;
 if(!before.result.value){
  const ready=await send('Runtime.evaluate',{contextId:world.executionContextId,expression:painted,returnByValue:true,awaitPromise:true,timeout:1000},3000);
  if(!current())return null;
  if(ready.exceptionDetails||ready.result?.value!==true)throw unavailable();
 }
 return current;
}
