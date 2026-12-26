import {createFilterPartition} from './owned-filter-partition.ts';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {randomUUID} from 'node:crypto';
import {OwnedFilterDocuments, type FilterDocumentBinding, type PendingFilterStyle} from './owned-filter-documents.ts';
import type {ResourceTarget} from './owned-resource-request.ts';

function fixture(incognito = false) {
  const partition = createFilterPartition();
  const id = 'a'.repeat(32), nonce = '20000000-0000-4000-8000-000000000001', documentId = '10000000000040008000000000000001';
  const calls: {method: string; params: any}[] = [], inserted: any[] = [], removed: any[] = [], fatals: Error[] = [], closers = new Set<() => void>(), retirees = new Set<() => void>();
  const handles = new Map<string, any>(), applied = new Set<string>(), suspended: (() => void)[] = [];
  let current = true, closed = 0, stage = 0, sequence = 0, after = (_stage: number) => {}, fail = '', hold = false, removalFailure = false, removalMessage = 'Generated removal refusal', holdMain = false, holdMainCleanup = false;
  let metadata: any = {ok: true, found: true, version: 1, document: {tabId: 4, frameId: 7, documentId, incognito}};
  let identity: any = {extension: id, incognito, version: 1, nonce, frozen: true, writable: false, configurable: false, enumerable: false};
  const observed = (result: any) => {after(++stage);return result;};
  const mainWorld = vm.createContext({}), mainWorlds=new Map([['generated-main-world',mainWorld]]), isolatedWorlds=new Map<string,vm.Context>(), nonces=new Map<string,string>(), metadataByNonce=new Map<string,any>();
  const isolated=(uniqueId:string,value:string)=>{const context=vm.createContext({chrome:{runtime:{id},extension:{inIncognitoContext:incognito}}});vm.runInContext(`Object.defineProperty(globalThis,'__hydorFilterFrame',{value:Object.freeze({version:1,nonce:${JSON.stringify(value)}})})`,context);isolatedWorlds.set(uniqueId,context);nonces.set(uniqueId,value);return context;};
  const isolatedWorld=isolated('generated-unique-context',nonce);
  Object.assign(isolatedWorld,{document:{documentElement:{}},getComputedStyle:()=>({getPropertyValue:(name:string)=>{for(const css of applied){const match=css.match(/:root\{(--hydor-filter-[0-9a-f-]{36}):([0-9a-f-]{36})!important\}$/);if(match?.[1]===name)return match[2];}return '';}})});

  const session = {async send(method: string, params: any) {
    calls.push({method, params});
    if (method === 'Runtime.releaseObjectGroup') {if (fail === 'main-cleanup') throw new Error('Generated main cleanup failure');if (holdMainCleanup) await new Promise<void>(resolve => suspended.push(resolve));return {};}
    assert.equal(method, 'Runtime.evaluate');
    if (mainWorlds.has(params.uniqueContextId)) {
      if (fail === 'main') throw new Error('Generated main command failure');
      try {const value = vm.runInContext(params.expression, mainWorlds.get(params.uniqueContextId)!, {timeout: params.timeout});if (holdMain) await new Promise<void>(resolve => suspended.push(resolve));return observed({result: {type: 'undefined', value}});}
      catch (error) {return observed({result: {type: 'object', objectId: 'generated-exception'}, exceptionDetails: {text: String(error)}});}
    }
    assert(isolatedWorlds.has(params.uniqueContextId));
    if(params.expression.includes('getComputedStyle'))return observed({result:{value:vm.runInContext(params.expression,isolatedWorlds.get(params.uniqueContextId)!)}});
    if(params.expression.includes('hydor.filter-script-initialization.v1')){try{return observed({result:{value:vm.runInContext(params.expression,isolatedWorlds.get(params.uniqueContextId)!)}});}catch(error){return observed({exceptionDetails:{text:String(error)},result:{type:'undefined'}});}}
    const frameIdentity=params.uniqueContextId==='generated-unique-context'?identity:{...identity,nonce:nonces.get(params.uniqueContextId)};
    return observed({result: {value: params.expression.includes('getOwnPropertyDescriptor') ? frameIdentity : true}});
  }};
  const world = {
    location: {href: 'chrome-extension://' + id + '/helper.html'},
    chrome: {runtime: {id, sendMessage(message: any) {assert.equal(message.op, 'lookup');assert(message.nonce===nonce||metadataByNonce.has(message.nonce));return message.nonce===nonce?metadata:metadataByNonce.get(message.nonce);}}, extension: {inIncognitoContext: incognito}, scripting: {
      insertCSS(options: any) {inserted.push(JSON.parse(JSON.stringify(options)));applied.add(options.css);return hold ? new Promise<void>(resolve => suspended.push(resolve)) : Promise.resolve();},
      removeCSS(options: any) {removed.push(JSON.parse(JSON.stringify(options)));if (removalFailure) return Promise.reject(new Error(removalMessage));applied.delete(options.css);return Promise.resolve();},
    }},
  };
  const helper: ResourceTarget = {
    async send(method, params: any) {
      calls.push({method, params});if (method === fail) throw new Error('Generated browser command failure');
      if (method === 'Runtime.evaluate') {
        const value = vm.runInNewContext(params.expression, world);
        if (params.awaitPromise) return observed({result: {value: await value}});
        const objectId = 'generated-style-' + ++sequence;handles.set(objectId, value);return observed({result: {type: 'object', objectId}});
      }
      if (method === 'Runtime.callFunctionOn') {
        assert(handles.has(params.objectId), 'A released handle cannot be used again');
        const fn = vm.runInNewContext('(' + params.functionDeclaration + ')', world), result = fn.call(handles.get(params.objectId));
        return observed({result: {value: params.awaitPromise ? await result : result}});
      }
      if (method === 'Runtime.releaseObject') handles.delete(params.objectId);
      return observed({result: {type: 'undefined'}});
    },
    on: () => () => {},
    onClose(fn) {closers.add(fn);return () => {closers.delete(fn);};},
    async close() {closed++;handles.clear();for (const fn of [...closers]) fn();},
  };
  const controller = new OwnedFilterDocuments(id, incognito, helper, error => {fatals.push(error);}, partition);
  const scope = {partition, session, context: {uniqueId: 'generated-unique-context', origin: 'chrome-extension://' + id, frameId: 'generated-frame', isDefault: false}, current: () => current, onRetire: (fn: () => void) => {retirees.add(fn);return () => {retirees.delete(fn);};}};
  const frame=(index:number)=>{const value=randomUUID(),uniqueId='generated-unique-context-'+index,mainId='generated-main-world-'+index;isolated(uniqueId,value);mainWorlds.set(mainId,vm.createContext({}));metadataByNonce.set(value,{ok:true,found:true,version:1,document:{tabId:4,frameId:7+index,documentId:(index+100).toString(16).padStart(32,'0'),incognito}});return {...scope,context:{...scope.context,uniqueId,frameId:'generated-frame-'+index},mainWorld:{uniqueId:mainId,isDefault:true as const}};};
  return {controller, scope, frame, mainWorld, isolatedWorld, calls, inserted, removed, applied, fatals, world, handles, retire() {for (const fn of [...retirees]) fn();}, unpause() {hold = false;holdMain = false;holdMainCleanup = false;for (const resolve of suspended.splice(0)) resolve();}, get listeners() {return retirees.size;}, get closed() {return closed;}, set current(value: boolean) {current = value;}, set after(value: typeof after) {after = value;}, set fail(value: string) {fail = value;}, set metadata(value: any) {metadata = value;}, set identity(value: any) {identity = value;}, set hold(value: boolean) {hold = value;}, set holdMain(value: boolean) {holdMain = value;}, set holdMainCleanup(value: boolean) {holdMainCleanup = value;}, set removalFailure(value: boolean) {removalFailure = value;}, set removalMessage(value: string) {removalMessage = value;}};
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);
  assert.deepEqual(Object.keys(binding), []);assert(Object.isFrozen(binding));
  const css = 'body::after{content:"generated \\" text"}\n#fixture{display:none!important}';
  const ticket = await f.controller.insertStyle(binding, css), inserted = f.inserted[0];
  assert.deepEqual(inserted.target, {tabId: 4, documentIds: ['10000000000040008000000000000001']});assert.equal(inserted.origin, 'USER');
  assert(inserted.css.includes('\n'+css+'\n'));assert.match(inserted.css,/^\/\* hydor-filter-[0-9a-f-]{36} \*\/\n/);
  await f.controller.completeStyle(ticket);assert.equal(f.removed.length,0);assert.equal(f.applied.size,1);
  await assert.rejects(f.controller.completeStyle(ticket), /Unknown pending/);
  await assert.rejects(f.controller.insertStyle({} as FilterDocumentBinding, 'body{}'), /Unknown filter/);
  await assert.rejects(f.controller.completeStyle({} as PendingFilterStyle), /Unknown pending/);
  await f.controller.close();assert.equal(f.closed, 1);assert.equal(f.handles.size,0);assert.equal(f.applied.size,0);assert.equal(f.fatals.length,0);
  assert(f.removed.every(options=>JSON.stringify(options)===JSON.stringify(inserted)));await f.controller.close();assert.equal(f.closed, 1);
}
for (let stage = 1; stage <= 3; stage++) {
  const f = fixture();f.after = n => {if (n === stage) f.current = false;};
  await assert.rejects(f.controller.bind(f.scope), /document changed/);assert.equal(f.inserted.length,0);await f.controller.close();assert.equal(f.fatals.length,0);
}
for (const change of [{origin: 'https://generated.invalid'}, {isDefault: true}, {uniqueId: ''}, {frameId: ''}]) {
  const f = fixture();Object.assign(f.scope.context,change);await assert.rejects(f.controller.bind(f.scope),/document changed/);assert.equal(f.calls.length,0);await f.controller.close();
}
for (const incognito of [false,true]) {
  const f = fixture(incognito);f.metadata = {ok:true,found:true,version:1,document:{tabId:4,frameId:7,documentId:'10000000000040008000000000000001',incognito:!incognito}};
  await assert.rejects(f.controller.bind(f.scope),/Invalid browser filter document identity/);await f.controller.close();
}
{
  const f = fixture();f.identity = {version:1,writable:true};await assert.rejects(f.controller.bind(f.scope),/identity could not/);assert.equal(f.calls.length,1);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);f.scope.context.uniqueId='caller-mutation';f.scope.context.origin='https://generated.invalid';
  const ticket = await f.controller.insertStyle(binding,'body{}');await f.controller.completeStyle(ticket);assert.equal(f.inserted[0].target.tabId,4);
  f.controller.forget(binding);await f.controller.flushRetired();assert.equal(f.applied.size,0);await assert.rejects(f.controller.insertStyle(binding,'body{}'),/Unknown filter/);await f.controller.close();assert.equal(f.fatals.length,0);
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);f.current=false;
  await assert.rejects(f.controller.insertStyle(binding,'body{}'),/document changed/);assert.equal(f.inserted.length,0);await f.controller.close();assert.equal(f.fatals.length,0);
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);await assert.rejects(f.controller.insertStyle(binding,'x'.repeat(2*1024*1024+1)),/Invalid filter stylesheet/);
  f.after=()=>{f.current=false;};await assert.rejects(f.controller.insertStyle(binding,'body{}'),/document changed/);
  await f.controller.close();assert.equal(f.fatals.length,0);assert.equal(f.applied.size,0);assert.equal(f.handles.size,0);
}
for (const revokeAfterAwait of [false,true]) {
  const f = fixture(), binding = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(binding,'body{}');
  if (revokeAfterAwait) f.after=()=>{f.current=false;};else f.current=false;
  await assert.rejects(f.controller.completeStyle(ticket),/document changed/);assert.equal(f.fatals.length,0);assert.equal(f.applied.size,0);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope);f.hold=true;
  const ticket = await f.controller.insertStyle(binding,'body{}');f.retire();assert.equal(f.listeners,0);
  await new Promise(resolve=>setTimeout(resolve,0));assert.equal(f.applied.size,0,'Cancellation removes CSS before waiting for insertion acknowledgement');assert.equal(f.fatals.length,0);
  f.unpause();await assert.rejects(f.controller.completeStyle(ticket),/document changed/);await f.controller.flushRetired();assert.equal(f.handles.size,0);await f.controller.close();assert.equal(f.fatals.length,0);
}
{
  const f = fixture(), first = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(first,'body{}');await f.controller.completeStyle(ticket);f.controller.forget(first);
  const second = await f.controller.bind(f.scope), fresh = await f.controller.insertStyle(second,'body{}');await f.controller.completeStyle(fresh);await f.controller.flushRetired();
  assert.notEqual(f.inserted[0].css,f.inserted[1].css);assert.deepEqual([...f.applied],[f.inserted[1].css],'Old cleanup cannot remove a newer identical stylesheet');await f.controller.close();assert.equal(f.fatals.length,0);
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(binding,'body{}');f.controller.forget(binding);
  const [completed,rebound]=await Promise.allSettled([f.controller.completeStyle(ticket),f.controller.bind(f.scope)]);
  assert.equal(completed.status,'rejected');if(completed.status==='rejected')assert.match(String(completed.reason),/document changed/);assert.equal(rebound.status,'fulfilled');assert.equal(f.fatals.length,0);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(binding,'body{}');f.fail='Runtime.callFunctionOn';
  await assert.rejects(f.controller.completeStyle(ticket),/Generated browser command failure/);assert.equal(f.fatals.length,1);assert(f.calls.some(call=>call.method==='Runtime.releaseObject'));await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(binding,'body{}');await f.controller.completeStyle(ticket);f.fail='Runtime.releaseObject';f.controller.forget(binding);
  await assert.rejects(f.controller.flushRetired(),/Generated browser command failure/);assert.equal(f.fatals.length,1);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope), ticket = await f.controller.insertStyle(binding,'body{}');await f.controller.completeStyle(ticket);f.removalFailure=true;f.controller.forget(binding);
  await assert.rejects(f.controller.flushRetired(),/not removed/);assert.equal(f.fatals.length,1);assert(f.calls.some(call=>call.method==='Runtime.releaseObject'));await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind(f.scope), tickets: PendingFilterStyle[]=[];
  for(let i=0;i<64;i++)tickets.push(await f.controller.insertStyle(binding,'body{}'));
  await assert.rejects(f.controller.insertStyle(binding,'body{}'),/Too many pending/);assert.equal(f.inserted.length,64);
  for(const ticket of tickets)await f.controller.completeStyle(ticket);
  await f.controller.close();assert.equal(f.handles.size,0);assert.equal(f.applied.size,0);assert.equal(new Set(f.calls.filter(call=>call.method==='Runtime.releaseObject').map(call=>call.params.objectId)).size,64);assert.equal(f.fatals.length,0);
}
for(const wrongRealm of [false,true]) {
  const f=fixture();if(wrongRealm)f.world.chrome.extension.inIncognitoContext=true;else f.world.location.href+='?wrong';
  await assert.rejects(f.controller.bind(f.scope),/Unexpected filter helper context/);assert.equal(f.inserted.length,0);await f.controller.close();
}
{
  const f=fixture(),binding=await f.controller.bind(f.scope);assert.equal(f.listeners,1);f.retire();assert.equal(f.listeners,0);await assert.rejects(f.controller.insertStyle(binding,'body{}'),/Unknown filter document binding/);await f.controller.close();assert.equal(f.fatals.length,0);
}
{
  const f=fixture();let removed=0;f.scope.onRetire=fn=>{fn();return()=>{removed++;};};await assert.rejects(f.controller.bind(f.scope),/document changed/);assert.equal(removed,1);await f.controller.close();
}
console.log('PASS filter styles: opaque document capabilities, immutable identity/realm, exact unique USER styles, retirement and cancellation without browser shutdown, concurrent cleanup, same-text isolation, bounded admission and mandatory handle/effect cleanup.');

for (const message of ['No document with id 10000000000040008000000000000001 in tab with id 4','No tab with id: 4','No document with id foreign in tab with id 4']) {
  const f=fixture(),binding=await f.controller.bind(f.scope),ticket=await f.controller.insertStyle(binding,'body{}');await f.controller.completeStyle(ticket);
  f.applied.clear();f.removalFailure=true;f.removalMessage=message;f.controller.forget(binding);
  if(message.includes('foreign')){await assert.rejects(f.controller.flushRetired(),/not removed/);assert.equal(f.fatals.length,1);}else{await f.controller.flushRetired();assert.equal(f.fatals.length,0);}
  await f.controller.close();assert.equal(f.handles.size,0);
}

{
  const f=fixture(),binding=await f.controller.bind(f.scope);await f.controller.insertStyle(binding,'body{}');const before=f.calls.length;
  f.controller.shutdown();assert.equal(f.calls.length,before);assert.equal(f.listeners,0);await f.controller.close();assert.equal(f.closed,0);assert.equal(f.fatals.length,0);await assert.rejects(f.controller.bind(f.scope),/document changed/);
}

{
  const f=fixture();await assert.rejects(f.controller.bind({...f.scope,partition:createFilterPartition()}),/document changed/);assert.equal(f.calls.length,0);await f.controller.close();
}

{
  const f=fixture(),serialized=JSON.parse(JSON.stringify(f.scope.partition));await assert.rejects(f.controller.bind({...f.scope,partition:serialized}),/document changed/);assert.equal(f.calls.length,0);await f.controller.close();
}

{
  const f = fixture(), binding = await f.controller.bind(f.scope);
  await assert.rejects(f.controller.runScripts(binding, ['globalThis.marker=true']), /main world is unavailable/);
  assert.equal(f.mainWorld.marker, undefined);await f.controller.close();
}
{
  const f = fixture(), descriptor = {...f.scope, mainWorld: {uniqueId: 'generated-main-world', isDefault: true as const}};
  const binding = await f.controller.bind(descriptor);descriptor.mainWorld.uniqueId = 'caller-mutation';
  const result = await f.controller.runScripts(binding, ['var sharedFilterState=1;', 'throw new Error("generated script failure")', 'globalThis.marker=sharedFilterState+1;']);
  assert.deepEqual(result, {applied: 2, failed: 1});assert.equal(f.mainWorld.marker, 2);
  const calls = f.calls.filter(call => call.params.uniqueContextId === 'generated-main-world');assert.equal(calls.length, 3);
  assert(calls.every(call => call.params.awaitPromise === false && call.params.timeout === 1000 && call.params.expression.endsWith('\n;void 0')));
  const release = f.calls.filter(call => call.method === 'Runtime.releaseObjectGroup');assert.equal(release.length, 1);
  assert(calls.every(call => call.params.objectGroup === release[0].params.objectGroup));
  await assert.rejects(f.controller.runScripts(binding, ['globalThis.marker=3']), /already started/);
  assert.equal(f.mainWorld.marker, 2);assert.equal(f.fatals.length, 0);await f.controller.close();
}
for (const codes of [Array(129).fill('void 0'), ['x'.repeat(1024*1024+1)], Array(5).fill('x'.repeat(1024*1024)), ['']]) {
  const f = fixture(), binding = await f.controller.bind({...f.scope, mainWorld: {uniqueId: 'generated-main-world', isDefault: true}});
  const before = f.calls.length;await assert.rejects(f.controller.runScripts(binding, codes), /Invalid filter scripts|Too many pending/);
  assert.equal(f.calls.length, before);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind({...f.scope, mainWorld: {uniqueId: 'generated-main-world', isDefault: true}});
  const before = f.calls.length;f.current = false;await assert.rejects(f.controller.runScripts(binding, ['globalThis.marker=1']), /document changed/);
  assert.equal(f.calls.length, before);assert.equal(f.fatals.length, 0);await f.controller.close();
}
{
  const f = fixture(), binding = await f.controller.bind({...f.scope, mainWorld: {uniqueId: 'generated-main-world', isDefault: true}});
  f.after = () => {if(f.mainWorld.marker===1)f.current = false;};await assert.rejects(f.controller.runScripts(binding, ['globalThis.marker=1', 'globalThis.marker=2']), /document changed/);
  assert.equal(f.mainWorld.marker, 1, 'Retirement prevents every remaining script in the captured batch');
  assert.equal(f.calls.filter(call => call.method === 'Runtime.releaseObjectGroup').length, 1);assert.equal(f.fatals.length, 0);await f.controller.close();
}
for (const fail of ['main', 'main-cleanup']) {
  const f = fixture(), binding = await f.controller.bind({...f.scope, mainWorld: {uniqueId: 'generated-main-world', isDefault: true}});f.fail = fail;
  await assert.rejects(f.controller.runScripts(binding, ['globalThis.marker=1']), /Generated main/);assert.equal(f.fatals.length, 1);
  assert.equal(f.calls.filter(call => call.method === 'Runtime.releaseObjectGroup').length, 1);await f.controller.close();
}

{
  const f = fixture(), binding = await f.controller.bind({...f.scope, mainWorld: {uniqueId: 'generated-main-world', isDefault: true}});f.holdMain = true;
  const running = f.controller.runScripts(binding, ['globalThis.marker=1']);const observed = running.then(() => 'resolved', error => String(error));
  await new Promise(resolve=>setImmediate(resolve));assert.equal(f.mainWorld.marker,1);const closing = f.controller.close();await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(f.closed, 0, 'Helper teardown waits for the exact in-flight script and handle cleanup');
  f.unpause();assert.match(await observed, /document changed/);await closing;assert.equal(f.closed, 1);assert.equal(f.fatals.length, 0);
}
{
  const f = fixture(), pending: Promise<{applied: number; failed: number}>[] = [];f.holdMainCleanup = true;
  for(let i=0;i<64;i++){const binding=await f.controller.bind(f.frame(i));pending.push(f.controller.runScripts(binding,['void 0']));}
  const extra=await f.controller.bind(f.frame(1000));
  const before=f.calls.length,outcome=f.controller.runScripts(extra,['void 0']).then(()=> 'accepted',error=>String(error));const admitted=f.calls.length!==before;
  f.unpause();for(const result of await Promise.all(pending))assert.deepEqual(result,{applied:1,failed:0});assert.match(await outcome,/Too many pending/);assert(!admitted,'Cleanup-pending batches retain their admission slots without another native call');await f.controller.close();assert.equal(f.fatals.length,0);
}

{
  const f=fixture(),pending:Promise<{applied:number;failed:number}>[]=[],code='/*'+'x'.repeat(1024*1024-4)+'*/';f.holdMain=true;
  for(let i=0;i<4;i++){const binding=await f.controller.bind(f.frame(i));pending.push(f.controller.runScripts(binding,Array(4).fill(code)));}
  const extra=await f.controller.bind(f.frame(1000)),before=f.calls.length;
  const outcome=f.controller.runScripts(extra,[code]).then(()=> 'accepted',error=>String(error)),admitted=f.calls.length!==before;
  f.unpause();for(const result of await Promise.all(pending))assert.deepEqual(result,{applied:4,failed:0});assert.match(await outcome,/Too many pending/);assert(!admitted,'Aggregate script bytes are bounded before native execution');await f.controller.close();assert.equal(f.fatals.length,0);
}
{
  const f=fixture(),binding=await f.controller.bind({...f.scope,mainWorld:{uniqueId:'generated-main-world',isDefault:true}});f.holdMain=true;
  const outcome=f.controller.runScripts(binding,['void 0']).then(()=> 'resolved',error=>String(error));f.controller.shutdown();const before=f.calls.length;
  f.unpause();assert.match(await outcome,/document changed/);assert.equal(f.calls.length,before,'Terminating a browser never sends late script cleanup commands');await f.controller.close();assert.equal(f.closed,0);assert.equal(f.fatals.length,0);
}

{
 const f=fixture(),descriptor={...f.scope,mainWorld:{uniqueId:'generated-main-world',isDefault:true as const}},a=await f.controller.bind(descriptor),b=await f.controller.bind(descriptor);
 const results=await Promise.all([f.controller.runScripts(a,['globalThis.once=(globalThis.once||0)+1']),f.controller.runScripts(b,['globalThis.once=(globalThis.once||0)+1'])]);
 assert.equal(f.mainWorld.once,1);assert.equal(results.filter(result=>result.skipped).length,1);
 f.controller.forget(a);f.controller.forget(b);const fresh=await f.controller.bind(descriptor);assert.deepEqual(await f.controller.runScripts(fresh,['globalThis.once++']),{applied:0,failed:0,skipped:true});assert.equal(f.mainWorld.once,1);
 assert.equal(vm.runInContext("Object.isFrozen(globalThis[Symbol.for('hydor.filter-script-initialization.v1')])&&Object.getOwnPropertyDescriptor(globalThis,Symbol.for('hydor.filter-script-initialization.v1')).writable===false",f.isolatedWorld),true);
 assert.equal(vm.runInContext("globalThis[Symbol.for('hydor.filter-script-initialization.v1')]",f.mainWorld),undefined);await f.controller.close();assert.equal(f.fatals.length,0);
}
{
 const f=fixture(),binding=await f.controller.bind({...f.scope,mainWorld:{uniqueId:'generated-main-world',isDefault:true}});
 vm.runInContext("globalThis[Symbol.for('hydor.filter-script-initialization.v1')]={version:1}",f.isolatedWorld);await assert.rejects(f.controller.runScripts(binding,['globalThis.marker=1']),/did not finish/);assert.equal(f.mainWorld.marker,undefined);assert.equal(f.fatals.length,1);await f.controller.close();
}

{
 const f=fixture(),descriptor={...f.scope,mainWorld:{uniqueId:'generated-main-world',isDefault:true as const}},binding=await f.controller.bind(descriptor);
 f.after=()=>{f.current=false;};await assert.rejects(f.controller.runScripts(binding,['globalThis.marker=1']),/document changed/);assert.equal(f.mainWorld.marker,undefined);
 f.after=()=>{};f.current=true;const next=await f.controller.bind(descriptor);assert.deepEqual(await f.controller.runScripts(next,['globalThis.marker=2']),{applied:0,failed:0,skipped:true});assert.equal(f.mainWorld.marker,undefined,'A canceled initialization attempt is never replayed automatically');await f.controller.close();assert.equal(f.fatals.length,0);
}

{
 const f=fixture();f.hold=true;const binding=await f.controller.bind(f.scope),ticket=await f.controller.insertStyle(binding,'#fixture{display:none!important}');
 await f.controller.confirmStyleApplied(ticket);assert.equal(f.fatals.length,0,'Native computed registration need not await the helper insertion promise');
 f.unpause();await f.controller.completeStyle(ticket);await f.controller.close();
}

{
 const f=fixture(),binding=await f.controller.bind(f.scope),ticket=await f.controller.insertStyle(binding,'#fixture{display:none!important}');
 f.after=()=>{f.current=false;};await assert.rejects(f.controller.confirmStyleApplied(ticket),/document changed/);f.after=()=>{};
 f.controller.forget(binding);await assert.rejects(f.controller.completeStyle(ticket),/document changed/);await f.controller.close();assert.equal(f.fatals.length,0,'A canceled read does not confirm a retired document');
}

for(const isolated of [true,false]){
 const saved=process.env.HYDOR_ISOLATED;process.env.HYDOR_ISOLATED=isolated?'1':'0';
 try{
  const f=fixture(),binding=await f.controller.bind(f.scope),ticket=await f.controller.insertStyle(binding,'#fixture{display:none!important}');await f.controller.completeStyle(ticket);
  f.removalFailure=true;f.removalMessage='Generated native refusal at https://generated.invalid/?private=value';f.controller.forget(binding);
  await assert.rejects(f.controller.flushRetired(),error=>{const cause=(error as Error).cause as {kind?:string;operation?:string;nativeMessage?:string}|undefined;if(isolated){assert.equal(cause?.kind,'owned-filter-style-operation');assert.equal(cause?.operation,'remove');assert.equal(cause?.nativeMessage,'Generated native refusal at <url>');}else assert.equal(cause,undefined);return true;});
  await f.controller.close().catch(()=>{});
 }finally{if(saved===undefined)delete process.env.HYDOR_ISOLATED;else process.env.HYDOR_ISOLATED=saved;}
}
