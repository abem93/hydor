import {createFilterPartition} from './owned-filter-partition.ts';
import assert from 'node:assert/strict';
import {OwnedFilterFrames, type FilterFrameAuthority, type FilterSessionPreparation} from './owned-filter-frames.ts';
import type {CdpSession} from './cdp.ts';
import {OWNED_FILTER_HELPER_ID} from './owned-filter-resource.ts';

function fixture(prepare?: FilterSessionPreparation) {
  let authority: FilterFrameAuthority | undefined = {partition: createFilterPartition(), owner: {}, generation: 0, driver: 'user', private: false};
  const failures: Error[] = [], registry = new OwnedFilterFrames(() => authority, error => {failures.push(error);}, prepare);
  const session = (id: string, tree: any) => {
    const events = new Map<string, Set<(p: any) => void>>();let beforeReply = () => {};
    const emit = (name: string, params: any) => {for (const fn of [...(events.get(name) ?? [])]) fn(params);};
    const s = {id, on(name: string, fn: (p: any) => void) {let set = events.get(name);if (!set) events.set(name, set = new Set());set.add(fn);return () => {set.delete(fn);};}, async send(method: string) {if (method === 'Page.getFrameTree') {beforeReply();return {frameTree: tree};}return {};}} as unknown as Pick<CdpSession, 'id' | 'send' | 'on'>;
    const context = (frame: string, number = 1, uniqueId = id + '-' + number) => emit('Runtime.executionContextCreated', {context: {id: number, uniqueId, origin: 'chrome-extension://' + OWNED_FILTER_HELPER_ID, auxData: {frameId: frame, isDefault: false}}});
    return {s, emit, context, set beforeReply(fn: () => void) {beforeReply = fn;}, listenerCount: () => [...events.values()].reduce((sum, set) => sum + set.size, 0)};
  };
  const tree = {frame: {id: 'root', loaderId: 'root-loader', url: 'https://root.generated.invalid/'}, childFrames: [
    {frame: {id: 'left', parentId: 'root', loaderId: 'left-loader', url: 'https://frame.generated.invalid/same'}, childFrames: [{frame: {id: 'nested', parentId: 'left', loaderId: 'nested-loader', url: 'about:blank'}}]},
    {frame: {id: 'right', parentId: 'root', loaderId: 'right-loader', url: 'https://frame.generated.invalid/same'}},
  ]};
  const main = session('main', tree);
  return {registry, failures, main, tree, session, get authority() {return authority;}, set authority(value: FilterFrameAuthority | undefined) {authority = value;}};
}
{
  const f = fixture();await f.registry.attach(f.main.s, true);for (const [n, id] of ['root', 'left', 'right', 'nested'].entries()) f.main.context(id, n + 1);
  const left = f.registry.scope('left')!, right = f.registry.scope('right')!;assert(left.current() && right.current());assert.notEqual(left.context.uniqueId, right.context.uniqueId);assert.equal(f.registry.scope('left'), left);
  assert.equal(f.registry.page('left', 'Document').sourceUrl, 'https://root.generated.invalid/');assert.equal(f.registry.page('left', 'Script').sourceUrl, 'https://frame.generated.invalid/same');
  assert.equal(f.registry.page('nested', 'Script').sourceUrl, 'https://frame.generated.invalid/same');assert(f.registry.page('nested', 'Document').allowed);assert(!f.registry.page('missing', 'Script').allowed);
  let retired = 0;left.onRetire!(() => {retired++;});
  f.main.emit('Runtime.executionContextDestroyed', {executionContextId: 2, executionContextUniqueId: 'obsolete-unique-id'});assert(left.current(), 'Late destruction cannot reuse an integer context ID');
  f.main.emit('Runtime.executionContextDestroyed', {executionContextId: 2, executionContextUniqueId: left.context.uniqueId});assert(!left.current());assert.equal(retired, 1);
  f.main.context('left', 2, 'left-new');assert.equal(f.registry.scope('left'), undefined, 'A new world before commit is provisional');
  f.main.emit('Page.frameNavigated', {frame: {id: 'left', parentId: 'root', loaderId: 'left-reload', url: 'https://frame.generated.invalid/same'}});
  assert(f.registry.scope('left')?.current());assert.equal(f.registry.scope('nested'), undefined);assert(right.current());assert.deepEqual(f.failures, []);f.registry.close();assert.equal(f.main.listenerCount(), 0);
}
{
  const f = fixture();await f.registry.attach(f.main.s, true);f.main.context('root');const scope = f.registry.scope('root')!;
  f.main.emit('Page.frameNavigated', {frame: {id: 'root', loaderId: 'new-root', url: 'https://new.generated.invalid/'}});assert(!scope.current());assert.equal(f.registry.scope('root'), undefined);
  f.main.context('root', 2);assert(f.registry.scope('root')?.current());assert.equal(f.registry.page('left', 'Script').allowed, false);f.registry.close();
}
{
  const f = fixture();f.main.beforeReply = () => f.main.emit('Page.frameNavigated', {frame: {id: 'root', loaderId: 'new-root', url: 'https://new.generated.invalid/'}});
  await f.registry.attach(f.main.s, true);f.main.context('root');assert.equal(f.registry.page('root', 'Script').url, 'https://new.generated.invalid/');assert.equal(f.registry.page('left', 'Document').allowed, false, 'A stale tree cannot resurrect old child frames');f.registry.close();
}
{
  const f = fixture();await f.registry.attach(f.main.s, true);f.main.context('root');let scope = f.registry.scope('root')!, retired = 0;scope.onRetire!(() => {retired++;});
  f.authority = {...f.authority!, driver: 'agent', generation: 1};assert(!scope.current());assert.equal(retired, 1);assert(f.registry.page('root', 'Script').allowed, 'Eligible handed-over browsing partitions retain filtering');
  scope = f.registry.scope('root')!;f.registry.invalidate();assert(!scope.current());assert(f.registry.scope('root')?.current());
  scope = f.registry.scope('root')!;f.authority = undefined;assert.equal(f.registry.scope('root'), undefined);assert(!scope.current());
  f.authority = {partition: createFilterPartition(), owner: {}, generation: 2, driver: 'user', private: true};assert.equal(f.registry.page('root', 'Script').private, true);assert(f.registry.scope('root')?.current());f.registry.close();
}
{
  const f = fixture();await f.registry.attach(f.main.s, true);f.main.context('root');const scope = f.registry.scope('root')!;
  f.main.emit('Page.navigatedWithinDocument', {frameId: 'root', url: 'https://root.generated.invalid/changed#section'});assert(!scope.current());assert(f.registry.scope('root')?.current());assert.equal(f.registry.page('root', 'Script').url, 'https://root.generated.invalid/changed#section');
  f.main.emit('Runtime.executionContextsCleared', {});assert.equal(f.registry.scope('root'), undefined);f.registry.close();
}
{
  const f = fixture();await f.registry.attach(f.main.s, true);f.main.context('left', 1);
  const child = f.session('child', {frame: {id: 'left', parentId: 'root', loaderId: 'oop-left', url: 'https://other.generated.invalid/'}});await f.registry.attach(child.s, false);child.context('left');const childScope = f.registry.scope('left')!;assert(childScope?.current());
  f.main.emit('Page.frameDetached', {frameId: 'left', reason: 'swap'});assert(childScope.current(), 'A late parent swap cannot remove the new child session');
  const replacement = f.session('replacement', {frame: {id: 'left', parentId: 'root', loaderId: 'replacement-left', url: 'https://other.generated.invalid/'}});await f.registry.attach(replacement.s, false);replacement.context('left');const scope = f.registry.scope('left')!;assert(scope?.current());assert(!childScope.current());
  f.registry.detach('child');assert(scope.current(), 'Late old-session detachment preserves the replacement');f.main.emit('Page.frameDetached', {frameId: 'left', reason: 'remove'});assert(!scope.current());assert(!f.registry.page('left', 'Document').allowed);f.registry.close();assert.equal(child.listenerCount(), 0);assert.equal(replacement.listenerCount(), 0);
}
{
  const f = fixture();await f.registry.attach(f.main.s, true);await assert.rejects(f.registry.attach(f.session('second-main', f.tree).s, true), /session changed/);
  f.main.emit('Runtime.executionContextCreated', {context: {id: 1, uniqueId: 'forged-main-world', origin: 'chrome-extension://' + OWNED_FILTER_HELPER_ID, auxData: {frameId: 'root', isDefault: true}}});assert.equal(f.registry.scope('root'), undefined);
  f.main.emit('Page.frameAttached', {frameId: 'root', parentFrameId: 'nested'});assert.equal(f.failures.length, 1);assert.equal(f.registry.scope('root'), undefined);assert.equal(f.main.listenerCount(), 0);
}
{
  const f = fixture();await f.registry.attach(f.main.s, true);f.main.context('nested');const scope = f.registry.scope('nested')!;assert(scope.current());
  f.main.emit('Page.frameDetached', {frameId: 'left', reason: 'swap'});assert(!scope.current(), 'A parent process swap retires descendant bindings');f.registry.close();
}
console.log('PASS frame registry: exact isolated contexts, same-URL peers, authoritative frame sources, both native commit/context orders, stale snapshots, parent/child removal, OOP swaps, ownership/freeze generations, private state and listener retirement.');

{
  const f=fixture();await f.registry.attach(f.main.s,true);f.main.context('root');const original=f.registry.scope('root')!;const before=original.partition;
  f.authority={...f.authority!,partition:createFilterPartition()};assert(!original.current());const fresh=f.registry.scope('root')!;assert.notEqual(fresh.partition,before);assert(fresh.current());f.registry.close();
}

{
  const f = fixture();await f.registry.attach(f.main.s, true);f.main.context('root');const isolated = f.registry.scope('root')!;
  assert.equal(isolated.mainWorld, undefined);
  const create = (id: number, uniqueId: string, frameId = 'root') => f.main.emit('Runtime.executionContextCreated', {context: {id, uniqueId, origin: 'https://root.generated.invalid', auxData: {frameId, isDefault: true}}});
  create(100, 'native-main-a');assert(!isolated.current());const first = f.registry.scope('root')!;
  assert.equal(first.mainWorld?.uniqueId, 'native-main-a');assert(first.current());assert(Object.isFrozen(first));assert(Object.isFrozen(first.mainWorld));assert(Object.isFrozen(first.context));
  assert.throws(() => {first.mainWorld!.uniqueId = 'foreign';}, TypeError);
  f.main.context('right', 2);create(101, 'native-main-peer', 'right');assert.equal(f.registry.scope('right')?.mainWorld?.uniqueId, 'native-main-peer');assert.equal(first.mainWorld?.uniqueId, 'native-main-a');
  f.main.emit('Runtime.executionContextDestroyed', {executionContextId: 100, executionContextUniqueId: 'obsolete'});assert(first.current());
  f.main.emit('Runtime.executionContextDestroyed', {executionContextId: 100, executionContextUniqueId: 'native-main-a'});assert(!first.current());
  create(100, 'native-main-b');assert.equal(f.registry.scope('root')?.mainWorld, undefined, 'A default world before commit is provisional');
  f.main.emit('Page.frameNavigated', {frame: {id: 'root', loaderId: 'reloaded-main', url: 'https://root.generated.invalid/'}});
  f.main.context('root', 3, 'new-isolated');assert.equal(f.registry.scope('root')?.mainWorld?.uniqueId, 'native-main-b');
  const final = f.registry.scope('root')!;f.authority = {...f.authority!, generation: 1};assert(!final.current());
  assert.equal(f.registry.scope('root')?.mainWorld?.uniqueId, 'native-main-b');assert.deepEqual(f.failures, []);f.registry.close();
}

for (const closeDuringPrepare of [false, true]) {
  let start!: () => void, resume!: () => void, cleaned = 0, attached = false;
  const started = new Promise<void>(resolve => {start = resolve;}), gate = new Promise<void>(resolve => {resume = resolve;});
  const f = fixture(async (session, main) => {assert.equal(session.id, 'main');assert.equal(main, true);start();await gate;return () => {cleaned++;};});
  const pending = f.registry.attach(f.main.s, true).then(() => {attached = true;});await started;assert.equal(attached, false, 'Attachment cannot finish before document-effects preparation');
  if (closeDuringPrepare) f.registry.close();resume();
  if (closeDuringPrepare) await assert.rejects(pending, /session changed/);else await pending;
  f.registry.close();assert.equal(cleaned, 1);assert.equal(f.main.listenerCount(), 0);
}
{
  const f = fixture(async () => {throw new Error('Generated filter preparation refusal');});
  await assert.rejects(f.registry.attach(f.main.s, true), /preparation refusal/);assert.equal(f.main.listenerCount(), 0);assert.equal(f.registry.scope('root'), undefined);
}

{
 const f=fixture();f.tree.frame.url='about:blank';await f.registry.attach(f.main.s,true);
 assert(!f.registry.page('root','Document').allowed);
 const pending=f.registry.page('root','Document','https://pending.generated.invalid/');assert(pending.allowed);assert.equal(pending.url,'https://pending.generated.invalid/');assert.equal(pending.sourceUrl,pending.url);
 assert(!f.registry.page('unknown','Document','https://pending.generated.invalid/').allowed,'A URL cannot supply missing native frame authority');f.authority=undefined;assert(!f.registry.page('root','Document','https://pending.generated.invalid/').allowed);f.registry.close();
}
