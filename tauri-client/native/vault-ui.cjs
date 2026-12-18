// Fixed-purpose vault requests over the owned supervisor's private pipes. No HTTP or file access.
'use strict';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const KEY = /^[0-9a-f]{8}$/;
const PREFIX = 'tauri-vault-ui:';
const ERROR = 'The vault could not complete this action. Check its state and the selected recovery file.';
const plain = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const keys = (v, wanted) => plain(v) && Object.keys(v).sort().join(',') === wanted.slice().sort().join(',');
const text = (v, size) => typeof v === 'string' && Buffer.byteLength(v) <= size;
function operation(op, payload) {
  if (!plain(payload)) return null;
  if (keys(payload, [])) {
    const what = new Map([['state','vault-state'],['export','vault-recovery-key'],['new','vault-new-key']]).get(op);
    if (what) return {what};
  }
  if (op === 'switch' && keys(payload,['on']) && typeof payload.on === 'boolean') return {what:'vault-switch',on:payload.on};
  if (op === 'exported' && keys(payload,['id']) && typeof payload.id === 'string' && KEY.test(payload.id)) return {what:'vault-recovery-saved',id:payload.id};
  if (op === 'import' && keys(payload,['text']) && text(payload.text,65536) && payload.text.length) return {what:'vault-recover',text:payload.text};
  return null;
}
function safeAnswer(op, answer) {
  if (op === 'export') return keys(answer,['id','text']) && typeof answer.id === 'string' && KEY.test(answer.id) && text(answer.text,65536) && answer.text.length ? {id:answer.id,text:answer.text} : null;
  if (!keys(answer,['state']) || !plain(answer.state)) return null;
  const s = answer.state;
  const fields = ['mode','store','why','headlessAt','error','canSeal','switch','recovery','recoveryAt','offerDismissed','message'];
  if (Object.keys(s).some(k=>!fields.includes(k)) || !['sealed','file','locked','opening'].includes(s.mode) || typeof s.canSeal !== 'boolean' || !['on','off','auto'].includes(s.switch) || !['none','current','old'].includes(s.recovery)) return null;
  if (s.store !== undefined && !['keychain','dpapi','gnome_libsecret','kwallet','kwallet5','kwallet6','basic_text','unknown','none'].includes(s.store)) return null;
  if (s.why !== undefined && !['no-app','no-store','off','headless','failed'].includes(s.why)) return null;
  if (['headlessAt','recoveryAt'].some(k=>s[k]!==undefined&&(!Number.isSafeInteger(s[k])||s[k]<0))) return null;
  if (['message','error'].some(k=>s[k]!==undefined&&!text(s[k],4096)) || (s.offerDismissed!==undefined&&typeof s.offerDismissed!=='boolean')) return null;
  return {state:{...s}};
}
function createVaultRequests({current,send,reply,now=Date.now,setTimer=setTimeout,clearTimer=clearTimeout}) {
  const pending = new Map();
  const finish = (id, ok, answer) => {
    const p = pending.get(id);if(!p)return;
    pending.delete(id);clearTimer(p.timer);
    reply({type:'vault-client-reply',id,generation:p.generation,ok,...(ok?{answer}:{error:ERROR})});
  };
  return {
    request(m) {
      if (!keys(m,['type','id','generation','expiresAt','op','payload']) || m.type!=='vault-client-request' || typeof m.id!=='string' || !UUID.test(m.id)) return false;
      if (pending.has(m.id)) return false;
      const live=current(),args=operation(m.op,m.payload),remaining=m.expiresAt-now();
      if(!args||!live.available||!live.child?.connected||!Number.isSafeInteger(m.generation)||m.generation!==live.generation||!Number.isSafeInteger(m.expiresAt)||remaining<=0||remaining>300000||pending.size>=8){reply({type:'vault-client-reply',id:m.id,generation:m.generation,ok:false,error:ERROR});return false;}
      const p={generation:live.generation,child:live.child,op:m.op,timer:null};pending.set(m.id,p);
      p.timer=setTimer(()=>finish(m.id,false),remaining);p.timer?.unref?.();
      try { const {what,...fields}=args;send(live.child,{type:'app-ask',id:PREFIX+m.id,what,fields},error=>{if(error)finish(m.id,false);}); }
      catch { finish(m.id,false); }
      return true;
    },
    answer(child,m) {
      if(m?.type!=='app-answer'||typeof m.id!=='string'||!m.id.startsWith(PREFIX))return false;
      const id=m.id.slice(PREFIX.length),p=pending.get(id),live=current();
      if(!p||child!==p.child||child!==live.child||p.generation!==live.generation||!live.available)return true;
      const answer=m.ok===true?safeAnswer(p.op,m.answer):null;
      finish(id,answer!==null,answer);return true;
    },
    reset() { for(const id of [...pending.keys()])finish(id,false); },
  };
}
module.exports={createVaultRequests};
