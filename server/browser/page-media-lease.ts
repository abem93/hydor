// Retain the exact media element in an isolated world; menu actions cannot choose a new target.
import {randomUUID} from 'node:crypto';
import {HttpError} from '../auth.ts';
import type {CdpSession} from './cdp.ts';
import type {BrowserMediaContext} from '../../shared/browser-context.ts';
const ERROR='The media changed; open its menu again';
export const MEDIA_ACTIONS=['media-play','media-pause','media-mute','media-unmute','media-loop','media-controls'] as const;
export async function captureMediaLease(session:CdpSession,world:number,x:number,y:number,keyboard:boolean,guard:()=>void){
 guard();const group='hydor-media-'+randomUUID();let disposed=false,used=false;
 const dispose=async()=>{if(disposed)return;disposed=true;clearTimeout(timer);await session.send('Runtime.releaseObjectGroup',{objectGroup:group},2000).catch(()=>{});};
 const timer=setTimeout(()=>void dispose(),30000);timer.unref();
 try{
  const result=await session.send('Runtime.evaluate',{contextId:world,objectGroup:group,returnByValue:false,expression:`(()=>{
   const x=${x}*innerWidth,y=${y}*innerHeight;let e=${keyboard?'document.activeElement':'document.elementFromPoint(x,y)'};
   for(let i=0;e?.shadowRoot&&i<32;i++){const next=${keyboard?'e.shadowRoot.activeElement':'e.shadowRoot.elementFromPoint(x,y)'};if(!next||next===e)break;e=next;}
   if(!['VIDEO','AUDIO'].includes(e?.tagName))return null;
   return {element:e,document,url:location.href,source:e.currentSrc,src:e.getAttribute('src'),paused:e.paused,muted:e.muted,loop:e.loop,controls:e.controls,error:!!e.error,position:[scrollX,scrollY,innerWidth,innerHeight],x,y,keyboard:${keyboard}};
  })()`},5000);guard();
  const object=result.result?.objectId;if(result.exceptionDetails||!object)throw new HttpError(409,ERROR);
  const call=async(action:string)=>{
   guard();if(disposed)throw new HttpError(409,ERROR);
   const reply=await session.send('Runtime.callFunctionOn',{objectId:object,returnByValue:true,awaitPromise:true,userGesture:action==='media-play',arguments:[{value:action}],functionDeclaration:`async function(action){
    const e=this.element;let hit=this.keyboard?document.activeElement:document.elementFromPoint(this.x,this.y);
    for(let i=0;hit?.shadowRoot&&i<32;i++){const next=this.keyboard?hit.shadowRoot.activeElement:hit.shadowRoot.elementFromPoint(this.x,this.y);if(!next||next===hit)break;hit=next;}
    if(this.document!==document||this.url!==location.href||!e.isConnected||hit!==e||this.source!==e.currentSrc||this.src!==e.getAttribute('src')||this.paused!==e.paused||this.muted!==e.muted||this.loop!==e.loop||this.controls!==e.controls||this.error!==!!e.error||JSON.stringify(this.position)!==JSON.stringify([scrollX,scrollY,innerWidth,innerHeight]))return {ok:false};
    if(action==='inspect')return {ok:true,media:{kind:e.tagName==='VIDEO'?'video':'audio',paused:e.paused,muted:e.muted,loop:e.loop,controls:e.controls,error:!!e.error}};
    if(action==='media-pause'&&!this.paused)e.pause();
    else if(action==='media-mute'&&!this.muted)e.muted=true;
    else if(action==='media-unmute'&&this.muted)e.muted=false;
    else if(action==='media-loop')e.loop=!this.loop;
    else if(action==='media-controls')e.controls=!this.controls;
    else if(action==='media-play'&&this.paused&&!this.error){
     let timer;try{await Promise.race([e.play(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Media playback did not start')),3000);})]);}catch{e.pause();return {ok:false};}finally{clearTimeout(timer);}
    }else return {ok:false};
    return {ok:true};
   }`},5000);guard();
   if(reply.exceptionDetails||reply.result?.value?.ok!==true)throw new HttpError(409,ERROR);return reply.result.value;
  };
  const value=await call('inspect'),metadata=value.media as BrowserMediaContext;
  if(!metadata||!['video','audio'].includes(metadata.kind)||!['paused','muted','loop','controls','error'].every(k=>typeof metadata[k as keyof BrowserMediaContext]==='boolean'))throw new HttpError(409,ERROR);
  return {metadata,dispose,async run(action:unknown){
   if(used||disposed)throw new HttpError(409,ERROR);used=true;
   try{if(typeof action!=='string'||!MEDIA_ACTIONS.includes(action as typeof MEDIA_ACTIONS[number]))throw new HttpError(400,'Choose a supported media control');await call(action);return {ok:true};}finally{await dispose();}
  }};
 }catch(error){await dispose();throw error;}
}
