// Internal field lease. Validation and DOM edit run in the same isolated-world JavaScript turn.
import crypto from 'node:crypto';
import {HttpError} from '../auth.ts';
import type {CdpSession} from './cdp.ts';
const ERROR='The selected field changed; open its menu again';
const COMMANDS={'select-all':'selectAll',undo:'undo',redo:'redo',paste:'insertText'} as const;
export async function captureFieldLease(session:CdpSession,frame:string,guard:()=>void,markPrivate:(id:number,rich?:boolean)=>void){
 guard();const group='hydor-field-'+crypto.randomBytes(12).toString('hex');let disposed=false,used=false,cutText='',object:string|undefined;
 const close=async()=>{if(disposed)return;disposed=true;cutText='';if(object)await session.send('Runtime.callFunctionOn',{objectId:object,functionDeclaration:'function(){this.observer?.disconnect();}'},2000).catch(()=>{});await session.send('Runtime.releaseObjectGroup',{objectGroup:group},2000).catch(()=>{});};
 const timer=setTimeout(()=>void close(),30000);timer.unref();
 const dispose=async()=>{clearTimeout(timer);await close();};
 try{
  const world=await session.send('Page.createIsolatedWorld',{frameId:frame,worldName:'hydor-field-edit',grantUniveralAccess:false},5000);guard();
  const result=await session.send('Runtime.evaluate',{contextId:world.executionContextId,objectGroup:group,returnByValue:false,expression:`(()=>{
   let e=document.activeElement;for(let i=0;e?.shadowRoot?.activeElement&&i<32;i++)e=e.shadowRoot.activeElement;const active=e;
   const control=e&&['INPUT','TEXTAREA'].includes(e.tagName)&&typeof e.selectionStart==='number';
   const rich=!control&&e?.isContentEditable;if(!control&&!rich)return null;
   if(rich)while(e.parentElement?.isContentEditable)e=e.parentElement;
   const state={element:e,active,rich,type:e.type,autocomplete:e.getAttribute('autocomplete'),readonly:e.readOnly,disabled:e.disabled,editable:e.getAttribute('contenteditable'),ariaReadonly:e.getAttribute('aria-readonly'),ariaDisabled:e.getAttribute('aria-disabled'),position:[scrollX,scrollY,innerWidth,innerHeight]};
   if(!rich)return Object.assign(state,{start:e.selectionStart,end:e.selectionEnd});
   const selection=e.getRootNode().getSelection?.()||getSelection();
   if(!selection||selection.rangeCount!==1||!e.contains(selection.anchorNode)||!e.contains(selection.focusNode))return null;
   Object.assign(state,{anchor:selection.anchorNode,anchorOffset:selection.anchorOffset,focus:selection.focusNode,focusOffset:selection.focusOffset,changed:false});
   state.observer=new MutationObserver(()=>{state.changed=true;});state.observer.observe(e,{subtree:true,childList:true,characterData:true});return state;
  })()`},5000);
  guard();object=result.result?.objectId;if(result.exceptionDetails||!object)throw new HttpError(409,ERROR);
  const call=async(op:string,text?:string)=>{
   guard();if(disposed)throw new HttpError(409,ERROR);
   const reply=await session.send('Runtime.callFunctionOn',{objectId:object,returnByValue:true,arguments:[{value:op},{value:text??''}],functionDeclaration:`function(op,text){
     const e=this.element;let active=document.activeElement;for(let i=0;active?.shadowRoot?.activeElement&&i<32;i++)active=active.shadowRoot.activeElement;
     if(JSON.stringify(this.position)!==JSON.stringify([scrollX,scrollY,innerWidth,innerHeight])||!e.isConnected||active!==this.active||e.type!==this.type||e.getAttribute('autocomplete')!==this.autocomplete||e.readOnly!==this.readonly||e.disabled!==this.disabled||e.getAttribute('contenteditable')!==this.editable||e.getAttribute('aria-readonly')!==this.ariaReadonly||e.getAttribute('aria-disabled')!==this.ariaDisabled)return {ok:false};
     let selection;
     if(this.rich){
       selection=e.getRootNode().getSelection?.()||getSelection();
       if(!e.isContentEditable||this.changed||this.observer.takeRecords().length||!selection||selection.rangeCount!==1||selection.anchorNode!==this.anchor||selection.anchorOffset!==this.anchorOffset||selection.focusNode!==this.focus||selection.focusOffset!==this.focusOffset||!e.contains(selection.anchorNode)||!e.contains(selection.focusNode))return {ok:false};
     }else if(e.selectionStart!==this.start||e.selectionEnd!==this.end)return {ok:false};
     const protectedNode=n=>n.type==='password'||/(password|one-time-code|cc-)/i.test(n.getAttribute('autocomplete')||'')||getComputedStyle(n).webkitTextSecurity!=='none';
     let protectedField=protectedNode(e);
     if(this.rich&&!protectedField){
       const nodes=e.querySelectorAll('*'),range=selection.getRangeAt(0);
       protectedField=nodes.length>1000||Array.from(nodes).some(n=>range.intersectsNode(n)&&protectedNode(n));
     }
     const writable=!e.readOnly&&!e.disabled&&this.ariaReadonly!=='true'&&this.ariaDisabled!=='true';
     const selected=()=>this.rich?selection.toString():e.value.slice(this.start,this.end);
     if(op==='inspect')return {ok:true,rich:this.rich,copy:!protectedField&&(this.rich?!selection.isCollapsed:this.end>this.start),writable};
     if(op==='cut-commit'){if(protectedField||!writable||!text||selected()!==text)return {ok:false};return {ok:document.execCommand('delete',false)};}
     if(op==='copy'){if(protectedField)return {ok:false};const text=selected();if(!text||text.length>16000)return {ok:false};return {ok:true,text};}
     if(!writable&&op!=='select-all'||e.disabled)return {ok:false};
     if(op==='select-all'){
       if(this.rich)selection.selectAllChildren(e);else e.select();return {ok:true};
     }
     const commands={'select-all':'selectAll',undo:'undo',redo:'redo',paste:'insertText'};
     if(!Object.hasOwn(commands,op))return {ok:false};return {ok:document.execCommand(commands[op],false,op==='paste'?text:undefined)};
   }`},5000);
   guard();if(reply.exceptionDetails||reply.result?.value?.ok!==true)throw new HttpError(409,ERROR);return reply.result.value as {ok:true;copy?:boolean;writable?:boolean;rich?:boolean;text?:string};
  };
  const mark=async()=>{
     guard();const element=await session.send('Runtime.callFunctionOn',{objectId:object,objectGroup:group,functionDeclaration:'function(){return this.element;}'},5000);guard();
     if(!element.result?.objectId)throw new HttpError(409,ERROR);const node=await session.send('DOM.describeNode',{objectId:element.result.objectId},5000);guard();
     if(!Number.isInteger(node.node?.backendNodeId))throw new HttpError(409,ERROR);markPrivate(node.node.backendNodeId,metadata.rich===true);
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
