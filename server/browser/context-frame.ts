import {randomUUID} from 'node:crypto';
import {HttpError} from '../auth.ts';
import type {CdpSession} from './cdp.ts';
import {framePoint} from './frame-point.ts';
const changed=()=>new HttpError(409,'The browser frame changed; open its menu again');
/** Resolve only frames belonging to this tab. No page values or caller-selected frame ids. */
export async function resolveContextFrame(root:CdpSession,rootFrame:string,frames:ReadonlyMap<string,CdpSession>,x:number,y:number,keyboard:boolean,guard:()=>void){
 if(![x,y].every(n=>Number.isFinite(n)&&n>=0&&n<1)||typeof keyboard!=='boolean')throw changed();
 const deadline=performance.now()+10_000,signature:unknown[]=[];
 const check=()=>{guard();if(performance.now()>deadline)throw changed();};
 const world=async(s:CdpSession,frame:string)=>{
  check();const w=await s.send('Page.createIsolatedWorld',{frameId:frame,worldName:'hydor-context-frame',grantUniveralAccess:false},5000);check();
  const r=await s.send('Runtime.evaluate',{contextId:w.executionContextId,returnByValue:true,expression:'({url:location.href.slice(0,4000),position:[scrollX,scrollY,innerWidth,innerHeight]})'},5000);check();
  const v=r.result?.value;if(r.exceptionDetails||!v||!Array.isArray(v.position)||v.position.length!==4||!v.position.every(Number.isFinite)||v.position[2]<=0||v.position[3]<=0)throw changed();
  signature.push([s.id,frame,w.executionContextId,v.url,v.position]);return {id:w.executionContextId as number,view:v as {url:string;position:number[]}};
 };
 let session=root,frame=rootFrame,current=await world(session,frame),px=x*current.view.position[2],py=y*current.view.position[3];
 for(let depth=0;depth<16;depth++){
  check();let node:any,hitFrame=frame;
  if(keyboard){
   const group='hydor-frame-focus-'+randomUUID();
   try{
    const r=await session.send('Runtime.evaluate',{contextId:current.id,objectGroup:group,returnByValue:false,expression:'(()=>{let e=document.activeElement;for(let i=0;e?.shadowRoot?.activeElement&&i<32;i++)e=e.shadowRoot.activeElement;return e;})()'},5000);check();
    if(r.exceptionDetails||!r.result?.objectId)throw changed();
    node=(await session.send('DOM.describeNode',{objectId:r.result.objectId},5000)).node;
   }finally{await session.send('Runtime.releaseObjectGroup',{objectGroup:group},2000).catch(()=>{});}
  }else{
   const hit=await session.send('DOM.getNodeForLocation',{x:Math.floor(px),y:Math.floor(py),includeUserAgentShadowDOM:false},5000);check();
   if(!hit.backendNodeId||!hit.frameId)throw changed();hitFrame=hit.frameId;
   node=(await session.send('DOM.describeNode',{backendNodeId:hit.backendNodeId},5000)).node;
  }
  check();if(!node)throw changed();
  const embedded=node.nodeName==='IFRAME'||node.nodeName==='FRAME';
  if(!embedded){
   if(!keyboard&&hitFrame!==frame){
    const owner=await session.send('DOM.getFrameOwner',{frameId:hitFrame},5000);check();
    const quad=(await session.send('DOM.getBoxModel',{backendNodeId:owner.backendNodeId},5000)).model?.content;check();
    const local=framePoint(quad,px,py);if(!local)throw changed();signature.push([owner.backendNodeId,quad]);frame=hitFrame;current=await world(session,frame);x=local.x;y=local.y;
   }else if(!keyboard){x=px/current.view.position[2];y=py/current.view.position[3];}
   check();return {session,frame,world:current.id,x,y,url:current.view.url,signature:JSON.stringify(signature)};
  }
  if(typeof node.frameId!=='string'||node.frameId===frame)throw changed();
  const quad=(await session.send('DOM.getBoxModel',{backendNodeId:node.backendNodeId},5000)).model?.content;check();
  signature.push([node.backendNodeId,quad]);const local=keyboard?{x:.5,y:.5}:framePoint(quad,px,py);if(!local)throw changed();
  const next=frames.get(node.frameId);
  if(!keyboard&&!next)throw changed();
  // An unattached cross-process frame must fail; never use a different frame as fallback.
  session=next??session;frame=node.frameId;current=await world(session,frame);px=local.x*current.view.position[2];py=local.y*current.view.position[3];
 }
 throw changed();
}

/** A fixed route; navigation, frame replacement, movement or ownership change invalidates it. */
export async function captureContextFrame(root:CdpSession,rootFrame:string,frames:ReadonlyMap<string,CdpSession>,x:number,y:number,keyboard:boolean,guard:()=>void){
 const route=await resolveContextFrame(root,rootFrame,frames,x,y,keyboard,guard);
 return {...route,async valid(){
  guard();try{
   const current=await resolveContextFrame(root,rootFrame,frames,x,y,keyboard,guard);
   if(current.session!==route.session||current.frame!==route.frame||current.world!==route.world||current.signature!==route.signature)throw changed();
  }catch{guard();throw changed();}
 }};
}
