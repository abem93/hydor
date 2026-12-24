// Saved-password actions use owned private pipes and fixed personal-tab operations; no HTTP credential API.
'use strict';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const PENDING=/^pq_[A-Za-z0-9_-]{22}$/;
const pending=v=>typeof v==='string'&&PENDING.test(v);
const LOGIN=/^lg_[A-Za-z0-9_-]{12}$/;
const TARGET=/^[A-Za-z0-9_-]{1,128}$/;
const target=v=>typeof v==='string'&&TARGET.test(v);
const TOKEN=/^[A-Za-z0-9_-]{16}$/;
const PREFIX='tauri-password:';
const ERROR='The saved-password action could not be completed.';
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const fields=(v,required,optional=[])=>object(v)&&required.every(k=>Object.hasOwn(v,k))&&Object.keys(v).every(k=>required.includes(k)||optional.includes(k));
const text=(v,max)=>typeof v==='string'&&v.length<=max;
const login=v=>typeof v==='string'&&LOGIN.test(v);
const natural=v=>Number.isSafeInteger(v)&&v>=0;
function operation(op,payload){
 if(op==='passkeys'&&fields(payload,[]))return {what:'pw-passkeys',fields:{}};
 if(op==='pending-state'&&fields(payload,[]))return {what:'pw-pending-state',fields:{}};
 if(['pending-show','pending-never','pending-dismiss'].includes(op)&&fields(payload,['id'])&&pending(payload.id))return {what:'pw-'+op,fields:{...payload}};
 if(op==='pending-save'&&fields(payload,['id'],['username','password'])&&pending(payload.id)&&(!Object.hasOwn(payload,'username')||text(payload.username,500))&&(!Object.hasOwn(payload,'password')||text(payload.password,4096)))return {what:'pw-pending-save',fields:{...payload}};

 if(op==='suggest'&&fields(payload,['target'])&&target(payload.target))return {what:'pw-form-suggest',fields:{...payload}};
 if(op==='tab'&&fields(payload,['target'])&&target(payload.target))return {what:'pw-form-tab',fields:{...payload}};
 if(op==='fill'&&fields(payload,['target','id'])&&target(payload.target)&&login(payload.id))return {what:'pw-form-fill',fields:{...payload}};
 if(op==='get'&&fields(payload,['id','use'])&&login(payload.id)&&typeof payload.use==='boolean')return {what:'pw-get',fields:{...payload}};
 if(op==='save'&&fields(payload,[],['id','url','username','password','note'])&&Object.keys(payload).length&&(!Object.hasOwn(payload,'id')||login(payload.id))&&['url','username','password','note'].every(k=>!Object.hasOwn(payload,k)||text(payload[k],{url:8192,username:500,password:4096,note:2000}[k])))return {what:'pw-save',fields:{...payload}};
 if(op==='check'&&fields(payload,['url','username','password'])&&text(payload.url,8192)&&text(payload.username,500)&&text(payload.password,4096))return {what:'pw-check',fields:{...payload}};
 if(op==='never'&&fields(payload,['host'])&&text(payload.host,1024)&&payload.host.length)return {what:'pw-never',fields:{...payload}};
 if(op==='import-text'&&fields(payload,['text','name'])&&typeof payload.text==='string'&&Buffer.byteLength(payload.text)<=20*1024*1024&&text(payload.name,255)&&payload.name.length&&!['.','..'].includes(payload.name)&&!/[\\/\x00-\x1f\x7f]/.test(payload.name))return {what:'pw-import-text',fields:{...payload}};
 if(['import-state','import-forget'].includes(op)&&fields(payload,['token'])&&typeof payload.token==='string'&&TOKEN.test(payload.token))return {what:op==='import-state'?'pw-import-state':'pw-import-forget',fields:{...payload}};
 return null;
}
function view(v){
 if(!fields(v,['id','host','origin','username','note','agent','createdAt','updatedAt'],['agentNames','usedAt','breached','checkedAt'])||!login(v.id)||!text(v.host,1024)||!text(v.origin,8192)||(v.username!==null&&!text(v.username,500))||!text(v.note,2000)||typeof v.agent!=='boolean'||!natural(v.createdAt)||!natural(v.updatedAt))return false;
 if(['usedAt','breached','checkedAt'].some(k=>Object.hasOwn(v,k)&&!natural(v[k])))return false;
 if(Object.hasOwn(v,'agentNames')&&(!fields(v.agentNames,['password'],['username'])||!text(v.agentNames.password,1024)||(Object.hasOwn(v.agentNames,'username')&&!text(v.agentNames.username,1024))))return false;
 return true;
}
function safeAnswer(p,answer){
 if(p.op==='passkeys')return fields(answer,['platform','securityKeys','platformAuth','synced','browserWindow'])&&['mac','windows','linux'].includes(answer.platform)&&typeof answer.securityKeys==='boolean'&&answer.platformAuth==='none'&&answer.synced===false&&answer.browserWindow===answer.securityKeys?{...answer}:null;
 if(p.op==='pending-state'){
  if(!fields(answer,['tabs','pending'])||!Array.isArray(answer.tabs)||answer.tabs.length>64||!Array.isArray(answer.pending)||answer.pending.length>64)return null;
  const ids=new Set(),questions=new Set();
  for(const t of answer.tabs){if(!fields(t,['target','host','password','signup'])||!target(t.target)||ids.has(t.target)||!text(t.host,1024)||typeof t.password!=='boolean'||typeof t.signup!=='boolean')return null;ids.add(t.target);}
  for(const q of answer.pending){if(!fields(q,['id','target','host','username','kind'])||!pending(q.id)||questions.has(q.id)||!ids.has(q.target)||!text(q.host,1024)||!text(q.username,500)||!['save','update'].includes(q.kind))return null;questions.add(q.id);}
  return {tabs:answer.tabs.map(t=>({...t})),pending:answer.pending.map(q=>({...q}))};
 }
 if(p.op==='pending-show')return fields(answer,['password'])&&text(answer.password,4096)&&answer.password.length?{password:answer.password}:null;
 if(p.op==='pending-save')return fields(answer,['login'])&&view(answer.login)?{login:{...answer.login}}:null;
 if(['pending-never','pending-dismiss'].includes(p.op))return fields(answer,['ok'])&&answer.ok===true?{ok:true}:null;

 if(p.op==='tab')return fields(answer,['target','host','password','signup'])&&answer.target===p.fields.target&&target(answer.target)&&text(answer.host,1024)&&typeof answer.password==='boolean'&&typeof answer.signup==='boolean'?{...answer}:null;
 if(p.op==='fill'||p.op==='suggest')return fields(answer,['filled'])&&natural(answer.filled)&&answer.filled<=10000?{filled:answer.filled}:null;
 if(p.op==='get')return fields(answer,['id','host','origin','username','password'])&&answer.id===p.fields.id&&login(answer.id)&&text(answer.host,1024)&&text(answer.origin,8192)&&text(answer.username,500)&&text(answer.password,4096)?{...answer}:null;
 if(p.op==='save')return fields(answer,['login'])&&view(answer.login)&&(!p.fields.id||answer.login.id===p.fields.id)?{login:{...answer.login}}:null;
 if(p.op==='check')return fields(answer,['kind'],['id','host'])&&['save','update','same','never','off'].includes(answer.kind)&&(!Object.hasOwn(answer,'id')||login(answer.id))&&(!Object.hasOwn(answer,'host')||text(answer.host,1024))?{...answer}:null;
 if(p.op==='never')return fields(answer,[])&&Object.keys(answer).length===0?{}:null;
 if(p.op==='import-text')return fields(answer,['token','name'])&&typeof answer.token==='string'&&TOKEN.test(answer.token)&&answer.name===p.fields.name?{...answer}:null;
 if(p.op==='import-state')return fields(answer,['available','applied'])&&typeof answer.available==='boolean'&&typeof answer.applied==='boolean'&&(!answer.applied||answer.available)?{...answer}:null;
 if(p.op==='import-forget')return fields(answer,['ok'])&&answer.ok===true?{ok:true}:null;
 return null;
}
function createPasswordRequests({current,send,reply,now=Date.now,setTimer=setTimeout,clearTimer=clearTimeout}){
 const pending=new Map();
 const finish=(id,answer)=>{const p=pending.get(id);if(!p)return;pending.delete(id);clearTimer(p.timer);reply({type:'password-client-reply',id,generation:p.generation,ok:answer!==null,...(answer!==null?{answer}:{error:ERROR})});};
 return {
  request(m){
   if(!fields(m,['type','id','generation','expiresAt','op','payload'])||Object.keys(m).length!==6||m.type!=='password-client-request'||typeof m.id!=='string'||!UUID.test(m.id)||pending.has(m.id))return false;
   const live=current(),args=operation(m.op,m.payload),remaining=m.expiresAt-now();
   if(!args||!live.available||!live.child?.connected||!Number.isSafeInteger(m.generation)||m.generation!==live.generation||!Number.isSafeInteger(m.expiresAt)||remaining<=0||remaining>300000||pending.size>=8){reply({type:'password-client-reply',id:m.id,generation:m.generation,ok:false,error:ERROR});return false;}
   const p={child:live.child,generation:live.generation,expiresAt:m.expiresAt,op:m.op,fields:args.fields,timer:null};pending.set(m.id,p);
   p.timer=setTimer(()=>finish(m.id,null),remaining);p.timer?.unref?.();
   try{send(live.child,{type:'app-ask',id:PREFIX+m.id,what:args.what,fields:args.fields},error=>{if(error)finish(m.id,null);});}catch{finish(m.id,null);}
   return true;
  },
  answer(child,m){
   if(m?.type!=='app-answer'||typeof m.id!=='string'||!m.id.startsWith(PREFIX))return false;
   const id=m.id.slice(PREFIX.length),p=pending.get(id),live=current();
   if(!p||child!==p.child||child!==live.child||p.generation!==live.generation||!live.available)return true;
   finish(id,m.ok===true&&p.expiresAt>now()?safeAnswer(p,m.answer):null);return true;
  },
  reset(){for(const id of [...pending.keys()])finish(id,null);},
 };
}
module.exports={createPasswordRequests};
