// Fixed native print operations on the owned backend's private pipe, with no file paths in messages.
'use strict';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const ERROR='The page could not be prepared for printing.';
const PREFIX='tauri-print:';
const fields=(value,names)=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===names.length&&names.every(name=>Object.hasOwn(value,name));
function payload(op,value){
 const names=op==='prepare'?['job','target']:['job'];
 if(!['prepare','claim','cancel'].includes(op)||!fields(value,names)||typeof value.job!=='string'||!UUID.test(value.job))return null;
 if(op==='prepare'&&(typeof value.target!=='string'||!/^[A-Za-z0-9-]{1,128}$/.test(value.target)))return null;
 return {...value,op};
}
function answerFor(p,value){
 if(p.op==='prepare')return fields(value,['job','bytes','sha256','title'])&&value.job===p.job&&Number.isSafeInteger(value.bytes)&&value.bytes>=8&&value.bytes<=32*1024*1024&&typeof value.sha256==='string'&&/^[a-f0-9]{64}$/.test(value.sha256)&&typeof value.title==='string'&&value.title.length<=1024&&value.title.isWellFormed()?{...value}:null;
 const key=p.op==='claim'?'ready':'removed';return fields(value,[key])&&value[key]===true?{[key]:true}:null;
}
function createPrintRequests({current,send,reply,now=Date.now,monotonic=()=>performance.now(),setTimer=setTimeout,clearTimer=clearTimeout}){
 const pending=new Map();
 const finish=(id,answer)=>{const p=pending.get(id);if(!p)return;pending.delete(id);clearTimer(p.timer);reply({type:'print-client-reply',id,generation:p.generation,ok:answer!==null,...(answer!==null?{answer}:{error:ERROR})});};
 return {
  request(m){
   if(!fields(m,['type','id','generation','expiresAt','op','payload'])||m.type!=='print-client-request'||typeof m.id!=='string'||!UUID.test(m.id)||pending.has(m.id))return false;
   const live=current(),args=payload(m.op,m.payload),remaining=m.expiresAt-now();
   if(!args||!live.available||!live.child?.connected||!Number.isSafeInteger(m.generation)||m.generation!==live.generation||!Number.isSafeInteger(m.expiresAt)||remaining<=0||remaining>35000||pending.size>=4){reply({type:'print-client-reply',id:m.id,generation:m.generation,ok:false,error:ERROR});return false;}
   const p={child:live.child,generation:live.generation,expiresAt:m.expiresAt,deadline:monotonic()+remaining,op:m.op,job:args.job,timer:null};pending.set(m.id,p);
   p.timer=setTimer(()=>finish(m.id,null),remaining);p.timer?.unref?.();
   try{send(live.child,{type:'app-ask',id:PREFIX+m.id,what:'browser-print',fields:args},error=>{if(error)finish(m.id,null);});}catch{finish(m.id,null);}
   return true;
  },
  answer(child,m){
   if(m?.type!=='app-answer'||typeof m.id!=='string'||!m.id.startsWith(PREFIX))return false;
   const id=m.id.slice(PREFIX.length),p=pending.get(id),live=current();
   if(!p||child!==p.child||child!==live.child||!live.child.connected||p.generation!==live.generation||!live.available)return true;
   finish(id,m.ok===true&&p.expiresAt>now()&&p.deadline>monotonic()?answerFor(p,m.answer):null);return true;
  },
  reset(){for(const id of [...pending.keys()])finish(id,null);},
 };
}
module.exports={createPrintRequests};
