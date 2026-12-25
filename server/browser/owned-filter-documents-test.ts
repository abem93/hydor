import assert from 'node:assert/strict';
import vm from 'node:vm';
import {OwnedFilterDocuments, type FilterDocumentBinding, type PendingFilterStyle} from './owned-filter-documents.ts';
import type {ResourceTarget} from './owned-resource-request.ts';

function fixture(incognito = false) {
  const id = 'a'.repeat(32), nonce = '20000000-0000-4000-8000-000000000001', documentId = '10000000000040008000000000000001';
  const calls: {method: string; params: any}[] = [], inserted: any[] = [], fatals: Error[] = [], closers = new Set<() => void>(), retirees = new Set<() => void>();
  let current = true, closed = 0, stage = 0, after = (_stage: number) => {}, fail = '', identity: any;
  let metadata: any = {ok: true, found: true, version: 1, document: {tabId: 4, frameId: 7, documentId, incognito}};
  identity = {extension: id, incognito, version: 1, nonce, frozen: true, writable: false, configurable: false, enumerable: false};
  const observed = (result: any) => {after(++stage);return result;};
  const session = {async send(method: string, params: any) {
    calls.push({method, params});assert.equal(method, 'Runtime.evaluate');assert.equal(params.uniqueContextId, 'generated-unique-context');
    return observed({result: {value: params.expression.includes('getOwnPropertyDescriptor') ? identity : true}});
  }};
  const world = {
    location: {href: 'chrome-extension://' + id + '/helper.html'},
    chrome: {runtime: {id, sendMessage(message: any) {assert.equal(message.op, 'lookup');assert.equal(message.nonce, nonce);return metadata;}}, extension: {inIncognitoContext: incognito}, scripting: {insertCSS(options: any) {inserted.push(JSON.parse(JSON.stringify(options)));return {};}}},
  };
  const helper: ResourceTarget = {
    async send(method, params: any) {
      calls.push({method, params});
      if (method === fail) throw new Error('Generated browser command failure');
      if (method === 'Runtime.evaluate') {
        const value = vm.runInNewContext(params.expression, world);
        return observed(params.awaitPromise ? {result: {value}} : {result: {type: 'object', subtype: 'promise', objectId: 'generated-promise-' + inserted.length}});
      }
      return observed({result: {type: 'undefined'}});
    },
    on: () => () => {},
    onClose(fn) {closers.add(fn);return () => {closers.delete(fn);};},
    async close() {closed++;for (const fn of [...closers]) fn();},
  };
  const controller = new OwnedFilterDocuments(id, incognito, helper, error => {fatals.push(error);});
  const scope = {session, context: {uniqueId: 'generated-unique-context', origin: 'chrome-extension://' + id, frameId: 'generated-frame', isDefault: false}, current: () => current, onRetire: (fn: () => void) => {retirees.add(fn);return () => {retirees.delete(fn);};}};
  return {controller, scope, calls, inserted, fatals, world, retire() {for (const fn of [...retirees]) fn();}, get listeners() {return retirees.size;}, get closed() {return closed;}, set current(value: boolean) {current = value;}, set after(value: typeof after) {after = value;}, set fail(value: string) {fail = value;}, set metadata(value: any) {metadata = value;}, set identity(value: any) {identity = value;}};
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);
  assert.deepEqual(Object.keys(binding), []);assert(Object.isFrozen(binding));
  const css = 'body::after{content:"generated \\" text"}\n#fixture{display:none!important}';
  const ticket = await f.controller.insertStyle(binding, css);
  assert.deepEqual(f.inserted, [{target: {tabId: 4, documentIds: ['10000000000040008000000000000001']}, css, origin: 'USER'}]);
  await f.controller.completeStyle(ticket);
  assert.equal(f.calls.filter(c => c.method === 'Runtime.awaitPromise').length, 1);
  assert.equal(f.calls.filter(c => c.method === 'Runtime.releaseObject').length, 1);
  await assert.rejects(f.controller.completeStyle(ticket), /Unknown pending/);
  await assert.rejects(f.controller.insertStyle({} as FilterDocumentBinding, 'body{}'), /Unknown filter/);
  await assert.rejects(f.controller.completeStyle({} as PendingFilterStyle), /Unknown pending/);
  assert.equal(f.fatals.length, 0);await f.controller.close();assert.equal(f.closed, 1);await f.controller.close();assert.equal(f.closed, 1);
}
for (let stage = 1; stage <= 3; stage++) {
  const f = fixture();f.after = n => {if (n === stage) f.current = false;};
  await assert.rejects(f.controller.bind(f.scope), /document changed/);
  assert.equal(f.inserted.length, 0);assert.equal(f.fatals.length, 0);await f.controller.close();
}
for (const change of [{origin: 'https://generated.invalid'}, {isDefault: true}, {uniqueId: ''}, {frameId: ''}]) {
  const f = fixture();Object.assign(f.scope.context, change);await assert.rejects(f.controller.bind(f.scope), /document changed/);assert.equal(f.calls.length, 0);await f.controller.close();
}
for (const incognito of [false, true]) {
  const f = fixture(incognito);f.metadata = {ok: true, found: true, version: 1, document: {tabId: 4, frameId: 7, documentId: '10000000000040008000000000000001', incognito: !incognito}};
  await assert.rejects(f.controller.bind(f.scope), /Invalid browser filter document identity/);await f.controller.close();
}
{
  const f = fixture();f.identity = {version: 1, writable: true};await assert.rejects(f.controller.bind(f.scope), /identity could not/);assert.equal(f.calls.length, 1);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);f.scope.context.uniqueId = 'caller-mutation';f.scope.context.origin = 'https://generated.invalid';
  const ticket = await f.controller.insertStyle(binding, 'body{}');await f.controller.completeStyle(ticket);assert.equal(f.inserted[0].target.tabId, 4);
  f.controller.forget(binding);await assert.rejects(f.controller.insertStyle(binding, 'body{}'), /Unknown filter/);assert.equal(f.inserted.length, 1);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);f.current = false;
  await assert.rejects(f.controller.insertStyle(binding, 'body{}'), /document changed/);assert.equal(f.inserted.length, 0);assert.equal(f.fatals.length, 0);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);
  await assert.rejects(f.controller.insertStyle(binding, 'x'.repeat(2 * 1024 * 1024 + 1)), /Invalid filter stylesheet/);
  f.after = () => {f.current = false;};
  await assert.rejects(f.controller.insertStyle(binding, 'body{}'), /document changed/);
  assert.equal(f.fatals.length, 1);assert(f.calls.some(c => c.method === 'Runtime.releaseObject'));await f.controller.close();
}
for (const fail of ['Runtime.awaitPromise', 'Runtime.releaseObject']) {
  const f = fixture(), binding = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(binding, 'body{}');
  f.fail = fail;
  await assert.rejects(f.controller.completeStyle(ticket), /Generated browser command failure/);
  assert.equal(f.fatals.length, 1);assert(f.calls.some(c => c.method === 'Runtime.releaseObject'));await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);await f.controller.insertStyle(binding, 'body{}');f.controller.forget(binding);
  assert.equal(f.fatals.length, 1);await f.controller.close();assert.equal(f.fatals.length, 1);assert(f.calls.some(c => c.method === 'Runtime.releaseObject'));
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);await f.controller.insertStyle(binding, 'body{}');await f.controller.close();
  assert.equal(f.fatals.length, 1);assert.equal(f.closed, 1);assert(f.calls.some(c => c.method === 'Runtime.releaseObject'));
}

for (const revokeAfterAwait of [false, true]) {
  const f = fixture(), binding = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(binding, 'body{}');
  if (revokeAfterAwait) f.after = () => {f.current = false;};else f.current = false;
  await assert.rejects(f.controller.completeStyle(ticket), /document changed/);
  assert.equal(f.fatals.length, 1);assert(f.calls.some(c => c.method === 'Runtime.releaseObject'));
  assert.equal(f.calls.some(c => c.method === 'Runtime.awaitPromise'), revokeAfterAwait);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope), tickets: PendingFilterStyle[] = [];
  for (let i = 0; i < 64; i++) tickets.push(await f.controller.insertStyle(binding, 'body{}'));
  await assert.rejects(f.controller.insertStyle(binding, 'body{}'), /Too many pending/);assert.equal(f.inserted.length, 64);
  for (const ticket of tickets) await f.controller.completeStyle(ticket);
  assert.equal(new Set(f.calls.filter(c => c.method === 'Runtime.releaseObject').map(c => c.params.objectId)).size, 64);
  assert.equal(f.fatals.length, 0);await f.controller.close();
}
for (const wrongRealm of [false, true]) {
  const f = fixture();
  if (wrongRealm) f.world.chrome.extension.inIncognitoContext = true;else f.world.location.href += '?wrong';
  await assert.rejects(f.controller.bind(f.scope), /Unexpected filter helper context/);assert.equal(f.inserted.length, 0);await f.controller.close();
}

{
  const f = fixture(), binding = await f.controller.bind(f.scope);assert.equal(f.listeners, 1);f.retire();assert.equal(f.listeners, 0);
  await assert.rejects(f.controller.insertStyle(binding, 'body{}'), /Unknown filter document binding/);assert.equal(f.fatals.length, 0);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);await f.controller.insertStyle(binding, 'body{}');f.retire();assert.equal(f.listeners, 0);assert.equal(f.fatals.length, 1);await f.controller.close();assert(f.calls.some(c => c.method === 'Runtime.releaseObject'));
}
{
  const f = fixture();let removed = 0;f.scope.onRetire = fn => {fn();return () => {removed++;};};
  await assert.rejects(f.controller.bind(f.scope), /document changed/);assert.equal(removed, 1);await f.controller.close();
}
console.log('PASS filter document controller: opaque bindings, exact native document targeting, context/ownership fences, private realm, immutable identity, bounded styles, pending promise completion, revocation and mandatory remote-handle cleanup.');
