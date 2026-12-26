// Fixed filtering operations on the owned backend's private pipe. No HTTP or raw protocol access.
'use strict';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const PREFIX='tauri-filtering:',ERROR='The filtering action could not be completed.';
const fields=(v,names,optional=[])=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&names.every(key=>Object.hasOwn(v,key))&&Object.keys(v).every(key=>names.includes(key)||optional.includes(key));
const natural=v=>Number.isSafeInteger(v)&&v>=0;
const text=(v,max)=>typeof v==='string'&&v.length<=max&&v.isWellFormed();
const hosts=(v,max)=>Array.isArray(v)&&v.length<=max&&v.every(row=>fields(row,['host','count','kind'])&&text(row.host,253)&&natural(row.count)&&['ad','tracker'].includes(row.kind));
const lists=v=>fields(v,['updatedAt','rules','ids','updating'],['error'])&&(v.updatedAt===null||natural(v.updatedAt))&&natural(v.rules)&&Array.isArray(v.ids)&&v.ids.length<=128&&v.ids.every(id=>text(id,128))&&typeof v.updating==='boolean'&&(!Object.hasOwn(v,'error')||text(v.error,4096));
function operation(op,payload){
 if(op==='page'&&fields(payload,['target'])&&typeof payload.target==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(payload.target))return {op,fields:{target:payload.target}};
 if(['stats','reset','update'].includes(op)&&fields(payload,[]))return {op,fields:{}};
 return null;
}
function safeAnswer(op,answer){
 if(op==='page'){
  const v=answer?.page;
  if(!fields(answer,['page'])||!(v===null||fields(v,['ads','trackers','hosts','site','siteTotal','since'])&&natural(v.ads)&&natural(v.trackers)&&hosts(v.hosts,50)&&text(v.site,253)&&natural(v.siteTotal)&&natural(v.since)))return null;
 }else if(op==='stats'){
  const v=answer?.stats;
  if(!fields(answer,['stats'])||!(v===null||fields(v,['since','total','bytes','days','hosts','sites','lists'])&&natural(v.since)&&fields(v.total,['ads','trackers'])&&natural(v.total.ads)&&natural(v.total.trackers)&&natural(v.bytes)&&Array.isArray(v.days)&&v.days.length<=30&&v.days.every(day=>fields(day,['day','ads','trackers'])&&typeof day.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day.day)&&natural(day.ads)&&natural(day.trackers))&&hosts(v.hosts,20)&&Array.isArray(v.sites)&&v.sites.length<=20&&v.sites.every(row=>fields(row,['site','count'])&&text(row.site,253)&&natural(row.count))&&lists(v.lists)))return null;
 }else if(!fields(answer,['ok'])||typeof answer.ok!=='boolean')return null;
 if(Buffer.byteLength(JSON.stringify(answer))>128*1024)return null;
 return JSON.parse(JSON.stringify(answer));
}
function createFilterRequests({current,send,reply,now=Date.now,monotonic=()=>performance.now(),setTimer=setTimeout,clearTimer=clearTimeout}){
 const pending=new Map();
 const finish=(id,answer)=>{const p=pending.get(id);if(!p)return;pending.delete(id);clearTimer(p.timer);reply({type:'filter-client-reply',id,generation:p.generation,ok:answer!==null,...(answer!==null?{answer}:{error:ERROR})});};
 return {
  request(m){
   if(!fields(m,['type','id','generation','expiresAt','op','payload'])||m.type!=='filter-client-request'||typeof m.id!=='string'||!UUID.test(m.id)||pending.has(m.id))return false;
   const live=current(),args=operation(m.op,m.payload),remaining=m.expiresAt-now(),limit=m.op==='update'?125000:16000;
   if(!args||!live.available||!live.child?.connected||!Number.isSafeInteger(m.generation)||m.generation!==live.generation||!Number.isSafeInteger(m.expiresAt)||remaining<=0||remaining>limit||pending.size>=8){reply({type:'filter-client-reply',id:m.id,generation:m.generation,ok:false,error:ERROR});return false;}
   const p={child:live.child,generation:live.generation,expiresAt:m.expiresAt,deadline:monotonic()+remaining,op:m.op,timer:null};pending.set(m.id,p);p.timer=setTimer(()=>finish(m.id,null),remaining);p.timer?.unref?.();
   try{send(live.child,{type:'app-ask',id:PREFIX+m.id,what:'browser-filtering',fields:args},error=>{if(error)finish(m.id,null);});}catch{finish(m.id,null);}return true;
  },
  answer(child,m){
   if(m?.type!=='app-answer'||typeof m.id!=='string'||!m.id.startsWith(PREFIX))return false;
   const id=m.id.slice(PREFIX.length),p=pending.get(id),live=current();
   if(!p||child!==p.child||child!==live.child||!live.child.connected||p.generation!==live.generation||!live.available)return true;
   finish(id,m.ok===true&&p.expiresAt>now()&&p.deadline>monotonic()?safeAnswer(p.op,m.answer):null);return true;
  },
  reset(){for(const id of [...pending.keys()])finish(id,null);},
 };
}
module.exports={createFilterRequests};
