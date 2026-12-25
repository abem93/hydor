'use strict';
// Browser-supplied identity stays in this split context's memory; no storage or network.
const frames = new Map();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DOCUMENT_ID = /^[0-9a-f]{32}$/i;
const MAX = 2048, TTL = 120000;
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  const reject = () => {reply({ok: false}); return false;};
  try {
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
