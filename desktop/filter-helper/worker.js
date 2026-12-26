'use strict';
// Browser-supplied identity stays in this split context's memory; no storage or network.
const frames = new Map();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DOCUMENT_ID = /^[0-9a-f]{32}$/i;
const MAX = 2048, TTL = 120000;

// One bounded, in-memory feature request per exact native document/runtime. Only helper.html can answer.
const runtimes = new Map();
let featureSequence = 0;
const incarnation = crypto.randomUUID();
const helperSender = sender => sender.url === chrome.runtime.getURL('helper.html');
const keys = (value, expected) => value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).sort().join(',') === expected;
const runtimeToken = value => typeof value === 'string' && UUID.test(value);
function finishFeature(row, value, retry = false) {
  const pending = row.pending;if (!pending) return;
  delete row.pending;row.finished=pending.seq;clearTimeout(pending.timer);try{pending.reply(retry?{ok:false,retry:true}:{ok:true,value});}catch{}
}
function runtimeMessage(message, sender, reply) {
  const reject = () => {reply({ok:false});return false;};
  try {
    if(sender.id !== chrome.runtime.id || !runtimeToken(message.runtime))return reject();
    if(message.op === 'open-runtime') {
      const d = message.document;
      if(!helperSender(sender) || !keys(message,'document,op,runtime') || !keys(d,'documentId,frameId,incognito,tabId') || !Number.isSafeInteger(d.tabId) || d.tabId < 0 || !Number.isSafeInteger(d.frameId) || d.frameId < 0 || typeof d.documentId !== 'string' || !DOCUMENT_ID.test(d.documentId) || d.incognito !== (chrome.extension.inIncognitoContext === true) || runtimes.has(message.runtime) || runtimes.size >= MAX)return reject();
      runtimes.set(message.runtime,{...d});reply({ok:true,incarnation});return false;
    }
    const row = runtimes.get(message.runtime);
    if(!row){if(helperSender(sender)&&message.op==='reply-runtime-features'&&keys(message,'incarnation,op,runtime,seq,value')&&message.incarnation!==incarnation){reply({ok:false,restarted:true,incarnation});return false;}return reject();}
    if(message.op === 'runtime-features') {
      const values = message.values;
      if(!keys(message,'op,runtime,values') || !keys(values,'classes,hrefs,ids') || row.pending || !sender.tab || sender.tab.id !== row.tabId || sender.frameId !== row.frameId || sender.documentId !== row.documentId || !['active','prerender',undefined].includes(sender.documentLifecycle))return reject();
      if(!['classes','ids','hrefs'].every(key=>Array.isArray(values[key])&&values[key].length<=5000&&values[key].every(value=>typeof value==='string'&&value.length<400)) || JSON.stringify(values).length>262144 || featureSequence>=Number.MAX_SAFE_INTEGER)return reject();
      if([...runtimes.values()].filter(row=>row.pending).length>=64){reply({ok:false,retry:true});return false;}
      const pending={seq:++featureSequence,values,reply,taken:false,timer:0};row.pending=pending;
      pending.timer=setTimeout(()=>finishFeature(row,null,true),20000);return true;
    }
    if(!helperSender(sender))return reject();
    if(message.op === 'close-runtime' && keys(message,'op,runtime')) {
      finishFeature(row,null);runtimes.delete(message.runtime);reply({ok:true});return false;
    }
    if(message.op === 'reply-runtime-features' && keys(message,'incarnation,op,runtime,seq,value')) {
      if(message.incarnation!==incarnation){reply({ok:false,restarted:true,incarnation});return false;}
      const pending=row.pending,value=message.value;
      if(Number.isSafeInteger(message.seq)&&message.seq>0&&message.seq<=row.finished){reply({ok:false,expired:true,incarnation});return false;}
      if(!pending || pending.seq!==message.seq || !pending.taken || !(value===null || keys(value,'extended')&&Array.isArray(value.extended)&&value.extended.length<=5000) || JSON.stringify(value).length>1048576)return reject();
      finishFeature(row,value);reply({ok:true});return false;
    }
    return reject();
  } catch {return reject();}
}

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  const reject = () => {reply({ok: false}); return false;};
  try {
    if(message&&typeof message==='object'&&!Array.isArray(message)&&typeof message.op==='string'&&message.op.includes('runtime')) {
      if(message.op==='take-runtime-features') {
        if(sender.id!==chrome.runtime.id||!helperSender(sender)||!keys(message,'op'))return reject();
        const jobs=[];for(const [runtime,row] of runtimes){const pending=row.pending;if(pending&&!pending.taken){pending.taken=true;jobs.push({runtime,seq:pending.seq,values:pending.values});}}
        reply({ok:true,incarnation,jobs});return false;
      }
      return runtimeMessage(message,sender,reply);
    }
    if (sender.id !== chrome.runtime.id || !message || typeof message !== 'object' || Array.isArray(message) || Object.keys(message).sort().join(',') !== 'nonce,op' || typeof message.nonce !== 'string' || !UUID.test(message.nonce)) return reject();
    const now = performance.now();
    for (const [key, row] of frames) if (row.expires <= now) frames.delete(key);
    if (message.op === 'register') {
      if (!sender.tab || !Number.isSafeInteger(sender.tab.id) || sender.tab.id < 0 || !Number.isSafeInteger(sender.frameId) || sender.frameId < 0 || typeof sender.documentId !== 'string' || !DOCUMENT_ID.test(sender.documentId) || typeof sender.url !== 'string' || !/^(https?:\/\/|about:(blank|srcdoc)([#?]|$))/i.test(sender.url)) return reject();
      if (sender.documentLifecycle !== undefined && !['active', 'prerender'].includes(sender.documentLifecycle)) return reject();
      const previous = frames.get(message.nonce);
      if (previous && (previous.documentId !== sender.documentId || previous.tabId !== sender.tab.id || previous.frameId !== sender.frameId)) return reject();
      if (!previous && frames.size >= MAX) frames.delete(frames.keys().next().value);
      frames.set(message.nonce, {tabId: sender.tab.id, frameId: sender.frameId, documentId: sender.documentId, incognito: chrome.extension.inIncognitoContext === true, expires: now + TTL});
      reply({ok: true}); return false;
    }
    if (message.op === 'lookup') {
      if (sender.url !== chrome.runtime.getURL('helper.html')) return reject();
      const row = frames.get(message.nonce);frames.delete(message.nonce);
      if (!row) {reply({ok: true, found: false}); return false;}
      const {expires, ...document} = row;
      reply({ok: true, found: true, version: 1, document}); return false;
    }
    return reject();
  } catch {return reject();}
});
