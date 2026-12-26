import assert from 'node:assert/strict';
import {OwnedRequestDispatcher} from './owned-request-dispatcher.ts';
import type {FilterPause} from './owned-adblock-network.ts';
const pause: FilterPause = {requestId: 'generated-request', request: {url: 'https://generated.invalid/resource'}, resourceType: 'Script'};
const tick = () => new Promise(resolve => setTimeout(resolve, 0));
function fixture(limit = 4096) {
  const trace: string[] = [], replies: {method: string; session?: string}[] = [];
  let current = true, why: string | null = null, fault = false, resource = false, fatalities = 0;
  let check: () => Promise<string | null> = async () => {trace.push('guard');if (fault) throw new Error('Generated approval failure');return why;};
  const dispatcher = new OwnedRequestDispatcher({
    resourceOwns: () => resource,
    approval: () => ({current: () => current, check: () => check(), blocked: () => {trace.push('blocked');}}),
    send: async (method, _params, session) => {trace.push(method);replies.push({method, session});},
    fatal: () => {fatalities++;},
  }, limit);
  return {dispatcher, trace, replies, fatalities: () => fatalities, revoke: () => {current = false;}, refuse: () => {why = 'Generated refusal';}, fail: () => {fault = true;}, resource: () => {resource = true;}, check: (fn: typeof check) => {check = fn;}};
}
{
  const f = fixture();await f.dispatcher.dispatch(pause, 'normal');
  assert.deepEqual(f.trace, ['guard', 'Fetch.continueRequest']);
  await f.dispatcher.dispatch({...pause, responseStatusCode: 200}, 'normal');
  assert.equal(f.replies[1].method, 'Fetch.continueResponse');assert.equal(f.replies[1].session, 'normal');
}
for (const kind of ['refuse', 'fail', 'revoke'] as const) {
  const f = fixture();f[kind]();f.dispatcher.setFilter({respond: async () => {assert.fail('A denied request cannot reach the filter');}});
  await f.dispatcher.dispatch(pause);assert.deepEqual(f.replies.map(r => r.method), ['Fetch.failRequest']);assert.equal(f.fatalities(), 0);
}
{
  const f = fixture();f.resource();await f.dispatcher.dispatch(pause);assert.deepEqual(f.trace, []);
}
{
  const f = fixture();let release!: () => void;
  f.check(() => new Promise(resolve => {release = () => resolve(null);}));
  const first = f.dispatcher.dispatch(pause, 'a'), duplicate = f.dispatcher.dispatch(pause, 'a');assert.equal(first, duplicate);
  await tick();f.revoke();release();await first;assert.deepEqual(f.replies.map(r => r.method), ['Fetch.failRequest']);
}
{
  const f = fixture();f.dispatcher.setFilter({respond: async (_pause, session) => {assert.equal(session, 'a');assert.deepEqual(f.trace, ['guard']);f.trace.push('filter');return true;}});
  await f.dispatcher.dispatch(pause, 'a');assert.deepEqual(f.trace, ['guard', 'filter']);assert.equal(f.replies.length, 0);
}
{
  const f = fixture();f.dispatcher.setFilter({respond: async () => {f.trace.push('filter-fulfilled');throw new Error('Generated post-fulfillment failure');}});
  await f.dispatcher.dispatch(pause);assert.equal(f.fatalities(), 1);assert.equal(f.replies.length, 0);
  await f.dispatcher.dispatch(pause);assert.equal(f.fatalities(), 1);assert.throws(() => f.dispatcher.setFilter(), /closed/);
}
{
  const f = fixture();f.dispatcher.setFilter({respond: async (_pause, _session, approved) => {assert(approved());f.revoke();assert(!approved());return false;}});
  await f.dispatcher.dispatch(pause);assert.deepEqual(f.replies.map(r => r.method), ['Fetch.failRequest']);
}
{
  const f = fixture();await Promise.all([f.dispatcher.dispatch(pause, 'a'),f.dispatcher.dispatch(pause, 'b'),f.dispatcher.dispatch({...pause,responseStatusCode:200},'a')]);
  assert.equal(f.replies.length, 3);
}
{
  const f = fixture();let release!: () => void;
  f.check(() => new Promise(resolve => {release = () => resolve(null);}));
  const operation = f.dispatcher.dispatch(pause);await tick();f.dispatcher.close();release();await operation;assert.equal(f.replies.length, 0);
}
{
  const f = fixture(1);let release!: () => void;
  f.check(() => new Promise(resolve => {release = () => resolve(null);}));
  const operation = f.dispatcher.dispatch(pause);await tick();await f.dispatcher.dispatch({...pause,requestId:'second'});assert.equal(f.fatalities(),1);release();await operation;assert.equal(f.replies.length,0);
}
for (const limit of [0, 4097, NaN]) assert.throws(() => fixture(limit), /Invalid/);
console.log('PASS guarded request dispatch: transfer precedence, approval before filtering, guard faults and revocation denied, duplicate coalescing, per-session/stage identity, no second answer after filter failure, bounded admission and closure.');

{
  let current = true, attempts = 0;
  const dispatcher = new OwnedRequestDispatcher({resourceOwns:()=>false,approval:()=>({current:()=>current,check:async()=>null,blocked:()=>{}}),send:()=>{attempts++;throw new Error('Generated synchronous transport failure');},fatal:()=>{assert.fail('A rejected protocol send is not answered again');}});
  dispatcher.setFilter({respond:async()=>{current=false;return false;}});
  await dispatcher.dispatch(pause);assert.equal(attempts,1);dispatcher.close();
}

{
 let filtered=0;const replies:string[]=[];const dispatcher=new OwnedRequestDispatcher({resourceOwns:()=>false,approval:()=>({current:()=>false,finishing:()=>true,check:async()=>null,blocked:()=>{}}),send:async method=>{replies.push(method);},fatal:()=>assert.fail('Denied admission cannot become a completion')});dispatcher.setFilter({respond:async()=>{filtered++;return true;}});await dispatcher.dispatch(pause);assert.equal(filtered,0);assert.deepEqual(replies,['Fetch.failRequest']);dispatcher.close();
}
{
 let current=true,stable=true;const dispatcher=new OwnedRequestDispatcher({resourceOwns:()=>false,approval:()=>({current:()=>current,finishing:()=>stable,check:async()=>null,blocked:()=>{}}),send:async()=>assert.fail('A handled decision is never answered twice'),fatal:()=>assert.fail('A completion fence does not grant admission')});dispatcher.setFilter({respond:async(_pause,_session,admit,finish)=>{assert(admit());assert(finish!());current=false;assert(!admit());assert(finish!());stable=false;assert(!finish!());dispatcher.close();stable=true;assert(!finish!(),'Closed dispatcher invalidates completion too');return true;}});await dispatcher.dispatch(pause);
}
