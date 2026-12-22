// Internal field lease. Validation and DOM edit run in the same isolated-world JavaScript turn.
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
import type {CdpSession} from './cdp.ts';
const ERROR='The selected field changed; open its menu again';
const COMMANDS={'select-all':'selectAll',undo:'undo',redo:'redo',paste:'insertText'} as const;
export async function captureFieldLease(session:CdpSession,frame:string,guard:()=>void,markPrivate:(id:number)=>void){
 guard();const group='hydor-field-'+crypto.randomBytes(12).toString('hex');let disposed=false,used=false,cutText='';
 const close=async()=>{if(disposed)return;disposed=true;cutText='';await session.send('Runtime.releaseObjectGroup',{objectGroup:group},2000).catch(()=>{});};
 const timer=setTimeout(()=>void close(),30000);timer.unref();
 const dispose=async()=>{clearTimeout(timer);await close();};
 try{
  const world=await session.send('Page.createIsolatedWorld',{frameId:frame,worldName:'hydor-field-edit',grantUniveralAccess:false},5000);guard();
  const result=await session.send('Runtime.evaluate',{contextId:world.executionContextId,objectGroup:group,returnByValue:false,expression:`(()=>{let e=document.activeElement;for(let i=0;e?.shadowRoot?.activeElement&&i<32;i++)e=e.shadowRoot.activeElement;if(!e||!['INPUT','TEXTAREA'].includes(e.tagName)||typeof e.selectionStart!=='number')return null;return {element:e,start:e.selectionStart,end:e.selectionEnd,type:e.type,autocomplete:e.autocomplete,readonly:e.readOnly,disabled:e.disabled,position:[scrollX,scrollY,innerWidth,innerHeight]};})()`},5000);
  guard();const object=result.result?.objectId;if(result.exceptionDetails||!object)throw new HttpError(409,ERROR);
  const call=async(op:string,text?:string)=>{
   guard();if(disposed)throw new HttpError(409,ERROR);
   const reply=await session.send('Runtime.callFunctionOn',{objectId:object,returnByValue:true,arguments:[{value:op},{value:text??''}],functionDeclaration:`function(op,text){const e=this.element;let active=document.activeElement;for(let i=0;active?.shadowRoot?.activeElement&&i<32;i++)active=active.shadowRoot.activeElement;if(JSON.stringify(this.position)!==JSON.stringify([scrollX,scrollY,innerWidth,innerHeight])||!e.isConnected||active!==e||e.selectionStart!==this.start||e.selectionEnd!==this.end||e.type!==this.type||e.autocomplete!==this.autocomplete||e.readOnly!==this.readonly||e.disabled!==this.disabled)return {ok:false};const protectedField=e.type==='password'||/(password|one-time-code|cc-)/i.test(e.autocomplete)||getComputedStyle(e).webkitTextSecurity!=='none';if(op==='inspect')return {ok:true,copy:!protectedField&&this.end>this.start,writable:!e.readOnly&&!e.disabled};if(op==='cut-commit'){if(protectedField||e.readOnly||e.disabled||!text||e.value.slice(this.start,this.end)!==text)return {ok:false};return {ok:document.execCommand('delete',false)};}if(op==='copy'){if(protectedField||this.end<=this.start||this.end-this.start>16000)return {ok:false};return {ok:true,text:e.value.slice(this.start,this.end)};}if(e.readOnly&&op!=='select-all'||e.disabled)return {ok:false};if(op==='select-all'){e.select();return {ok:true};}const commands={'select-all':'selectAll',undo:'undo',redo:'redo',paste:'insertText'};if(!Object.hasOwn(commands,op))return {ok:false};return {ok:document.execCommand(commands[op],false,op==='paste'?text:undefined)};}`},5000);
   guard();if(reply.exceptionDetails||reply.result?.value?.ok!==true)throw new HttpError(409,ERROR);return reply.result.value as {ok:true;copy?:boolean;writable?:boolean;text?:string};
  };
  const mark=async()=>{
     guard();const element=await session.send('Runtime.callFunctionOn',{objectId:object,objectGroup:group,functionDeclaration:'function(){return this.element;}'},5000);guard();
     if(!element.result?.objectId)throw new HttpError(409,ERROR);const node=await session.send('DOM.describeNode',{objectId:element.result.objectId},5000);guard();
     if(!Number.isInteger(node.node?.backendNodeId))throw new HttpError(409,ERROR);markPrivate(node.node.backendNodeId);
  };
  const metadata=await call('inspect');
  return {metadata,dispose,async prepareCut(){
   if(used||disposed)throw new HttpError(409,ERROR);used=true;
   try{
    if(!metadata.copy||!metadata.writable)throw new HttpError(409,ERROR);
    const selected=await call('copy');if(typeof selected.text!=='string'||!selected.text)throw new HttpError(409,ERROR);cutText=selected.text;
    let committed=false;
    return {text:selected.text,cancel:dispose,async commit(){
     if(committed||disposed)throw new HttpError(409,ERROR);committed=true;
     try{await mark();return await call('cut-commit',cutText);}finally{await dispose();}
    }};
   }catch(error){await dispose();throw error;}
  },async run(action:unknown,text?:unknown){
   if(used||disposed)throw new HttpError(409,ERROR);used=true;
   try{
    if(action!=='copy'&&(typeof action!=='string'||!Object.hasOwn(COMMANDS,action)))throw new HttpError(400,'Choose a supported page edit');
    if(action==='paste'&&(typeof text!=='string'||text.length>16000))throw new HttpError(400,'Paste text must be at most 16000 characters');
    if(action!=='copy')await mark();
    return await call(action as string,typeof text==='string'?text:undefined);
   }finally{await dispose();}
  }};
 }catch(error){await dispose();throw error;}
}
