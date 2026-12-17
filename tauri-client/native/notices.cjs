// Adapts the existing desktop notice policy to bounded private native requests.
// Nothing here selects a provider, opens a window, or asks the OS by itself.
'use strict';
const {EventEmitter} = require('node:events');
const {randomUUID} = require('node:crypto');
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const AUTH = new Set(['not-determined', 'denied', 'authorized', 'provisional']);
const ERROR = 'The system did not confirm this notification.';
const text = (value, max) => Array.from(String(value).toWellFormed()).slice(0, max).join('');
function wireNotice(value, origin) {
  const source = JSON.stringify(value);
  if (Buffer.byteLength(source) > 49152) throw Error(ERROR);
  let count = 0;
  function visit(item, depth) {
    if (depth > 16 || ++count > 1024) throw Error(ERROR);
    if (typeof item === 'string') return item.toWellFormed();
    if (Array.isArray(item)) return item.map(child => visit(child, depth + 1));
    if (item && typeof item === 'object') {
      const result = Object.create(null);
      for (const [key, child] of Object.entries(item)) {
        const clean = key.toWellFormed();
        if (Object.hasOwn(result, clean)) throw Error(ERROR);
        result[clean] = visit(child, depth + 1);
      }
      return result;
    }
    return item;
  }
  const notice = visit(JSON.parse(source), 0);
  if (notice.url !== undefined) { const path = localPath(notice.url, origin); if (!path) throw Error(ERROR); notice.url = path; }
  return notice;
}

function localPath(value, origin) {
  if (typeof value !== 'string' || value.length > 8192 || !value.startsWith('/') || value.startsWith('//') || /[\\\x00-\x1f\x7f]/.test(value)) return null;
  try {
    const url = new URL(value, origin);
    if (url.origin !== origin || url.username || url.password || /^\/api(?:\/|$)/.test(url.pathname)) return null;
    const path = url.pathname + url.search + url.hash;
    return Buffer.byteLength(path) <= 8192 ? path : null;
  } catch { return null; }
}

function createNativeNotices({createNotices, origin, send, front:readFront, inApp, open, showApp,
  setTimer = setTimeout, clearTimer = clearTimeout, now = Date.now}) {
  const address = new URL(origin);
  if (address.origin !== origin || address.hostname !== '127.0.0.1' || address.protocol !== 'http:') throw Error('An owned loopback origin is required');
  let generation = 0, closed = false, visible, queued = 0;
  let queue = Promise.resolve();
  const pending = new Map(), notes = new Map(), deliveries = new Map(), removals = new Map();
  const safeOpen = at => { const path = localPath(at, origin); if (path) open(path); };

  function request(op, payload = {}) {
    if (closed || !generation || pending.size >= 64) return Promise.reject(Error(ERROR));
    const id = randomUUID(), expiresAt = now() + (op === 'authorize' ? 30000 : 2500);
    const frame = {type:'notification-request', id, generation, expiresAt, op, payload};
    if (Buffer.byteLength(JSON.stringify(frame)) > 49152) return Promise.reject(Error(ERROR));
    return new Promise((resolve, reject) => {
      const timer = setTimer(() => { pending.delete(id); reject(Error(ERROR)); }, expiresAt - now());
      timer?.unref?.();
      pending.set(id, {op, generation, expiresAt, resolve, reject, timer});
      try { send(frame); }
      catch { clearTimer(timer); pending.delete(id); reject(Error(ERROR)); }
    });
  }
  function remove(id) {
    if (!UUID.test(id)) return Promise.resolve();
    if (removals.has(id)) return removals.get(id);
    const done = (deliveries.get(id) || Promise.resolve()).then(() => request('remove', {id})).catch(() => {}).finally(() => {
      if (removals.get(id) === done) removals.delete(id);
    });
    removals.set(id, done);
    return done;
  }
  class Notification extends EventEmitter {
    constructor(options, restored) {
      super();
      if (notes.size >= 100) throw Error(ERROR);
      this.id = restored || randomUUID();
      this.groupId = options.groupId ? localPath(options.groupId, origin) : undefined;
      if (options.groupId && !this.groupId) throw Error(ERROR);
      this.title = text(options.title || 'Hydor', 512);
      this.body = text(options.body || '', 8192);
      this.closed = false;
      notes.set(this.id, this);
    }
    static isSupported() { return !closed && generation > 0; }
    static remove(id) { void remove(id); }
    static async getHistory() {
      const result = await request('history');
      return result.notifications.map(item => notes.get(item.id) || new Notification({groupId:item.path}, item.id));
    }
    show() {
      if (this.closed || deliveries.has(this.id)) return;
      const delivery = request('deliver', {id:this.id, title:this.title, body:this.body, ...(this.groupId ? {path:this.groupId} : {})})
        .then(() => { if (!this.closed) this.emit('show'); })
        .catch(() => { notes.delete(this.id); if (!this.closed) this.emit('failed', {}, ERROR); })
        .finally(() => { if (deliveries.get(this.id) === delivery) deliveries.delete(this.id); });
      deliveries.set(this.id, delivery);
    }
    close() {
      if (this.closed) return;
      this.closed = true; notes.delete(this.id);
      void remove(this.id);
      this.emit('close');
    }
  }
  const policy = createNotices({Notification, mac:true, front:()=>visible === undefined ? readFront() : visible, inApp, open:safeOpen, showApp,
    badge:count => { void request('badge', {count:Math.min(9999, Math.max(0, Math.floor(count)))}).catch(() => {}); }});

  function validAnswer(op, answer) {
    if (!answer || typeof answer !== 'object') return false;
    if (op === 'window') return answer.path === null || (typeof answer.path === 'string' && localPath(answer.path, origin) === answer.path);
    if (op === 'deliver') return answer.delivered === true;
    if (op === 'remove') return answer.removed === true;
    if (op === 'badge') return answer.updated === true;
    if (op === 'status' || op === 'authorize') return AUTH.has(answer.authorization);
    if (op === 'history') return Buffer.byteLength(JSON.stringify(answer)) <= 49152 && Array.isArray(answer.notifications) && answer.notifications.length <= 50 &&
      answer.notifications.every(item => item && UUID.test(item.id) && localPath(item.path, origin) === item.path) &&
      new Set(answer.notifications.map(item => item.id)).size === answer.notifications.length;
    return false;
  }
  function receive(message) {
    if (!message || message.generation !== generation || closed) return false;
    if (message.type === 'notification-reply') {
      const ask = pending.get(message.id);
      if (!ask || ask.generation !== generation || message.op !== ask.op) return false;
      pending.delete(message.id); clearTimer(ask.timer);
      if (now() <= ask.expiresAt && message.ok === true && validAnswer(ask.op, message.answer)) ask.resolve(message.answer);
      else ask.reject(Error(ERROR));
      return true;
    }
    if (message.type === 'notification-event' && UUID.test(message.id) && message.event === 'click') {
      const note = notes.get(message.id);
      if (note && !note.closed) { notes.delete(message.id); note.emit('click'); }
      // A previous-run notification can be clicked before history restoration finishes.
      else if (message.path == null) showApp();
      else safeOpen(message.path);
      return true;
    }
    return false;
  }
  function reset(next) {
    if (!Number.isSafeInteger(next) || next <= generation || closed) return false;
    generation = next;
    for (const ask of pending.values()) { clearTimer(ask.timer); ask.reject(Error(ERROR)); }
    pending.clear();
    return true;
  }
  function enqueue(message, always = false) {
      if (closed || queued >= 50 || !localPath(message?.path, origin)) return Promise.resolve(false);
      let n;
      try { n = wireNotice(message.n, origin); } catch { return Promise.resolve(false); }
      const value = {...message, n, title:text(message.title || 'Hydor',512), body:text(message.body || '',8192)};
      const epoch = generation; queued++;
      const result = queue.then(async () => {
        if (closed || generation !== epoch) return false;
        try {
          const window = await request('window');
          if (closed || generation !== epoch) return false;
          visible = always ? '' : window.path;
          policy.show({...value, path:localPath(value.path,origin)});
          return true;
        } catch {
          if (!closed && generation === epoch) inApp(n);
          return false;
        } finally { visible = undefined; }
      }).finally(() => { queued--; });
      queue = result.catch(() => {});
      return result;
  }
  return {
    reset, receive,
    show(message) {
      if (closed) return false;
      const path = localPath(message?.path, origin);
      if (!path || !message.n || typeof message.n !== 'object') return false;
      let n;
      try { n = wireNotice(message.n, origin); } catch { return false; }
      policy.show({...message, n, path}); return true;
    },
    notify:message => enqueue(message),
    quickFailure(why) {
      const body=text(typeof why==='string'&&why ? why : 'The session did not start.',200);
      const title='Hydor did not start your question';
      const n={key:'hydor:quick-ask',kind:'failed',agent:'acp',system:true,title,body,at:now(),url:'/'};
      return enqueue({n,title,body,path:'/'},true).then(ok=>({ok,error:ok?'':ERROR}));
    },
    quickShortcut(shown) {
      const title='Quick ask’s shortcut is taken';
      const body=`${text(shown,80)} is used by another app. Pick another in Settings → General → Quick ask.`;
      const path='/settings?s=general&find=Quick%20ask';
      const n={key:'hydor:quick-shortcut',kind:'waiting',agent:'acp',system:true,title,body,at:now(),url:path};
      return enqueue({n,title,body,path},true).then(ok=>({ok,error:ok?'':ERROR}));
    },
    restore:() => policy.restore(), inView:() => policy.inView(), unseen:() => policy.unseen(),
    async state() {
      try {
        const status = await request('status');
        if (status.authorization === 'denied' || status.delivers === false) return {shows:false, error:ERROR};
        if (status.authorization === 'not-determined') return {shows:null, error:''};
        return policy.state();
      } catch { return {shows:false, error:ERROR}; }
    },
    async test(title, body) {
      try {
        const status = await request('authorize');
        if (!['authorized','provisional'].includes(status.authorization)) return {ok:false, error:ERROR};
        return await policy.test({title:text(title || 'Hydor',512), body:text(body || '',8192)});
      } catch { return {ok:false, error:ERROR}; }
    },
    close() {
      closed = true;
      for (const ask of pending.values()) { clearTimer(ask.timer); ask.reject(Error(ERROR)); }
      pending.clear(); notes.clear();
    },
  };
}
module.exports = {createNativeNotices, localPath};
