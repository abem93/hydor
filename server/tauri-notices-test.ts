// Generated notice/provider fixtures only: no native framework, user data or notifications.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {randomUUID} from 'node:crypto';
const require = createRequire(import.meta.url);
const {createNotices} = require('../../desktop/notices.cjs');
const {createNativeNotices, localPath} = require('../../tauri-client/native/notices.cjs');
const origin = 'http://127.0.0.1:12345';
const wellFormed = (value: string) => Array.from(value).every(char => { const n=char.codePointAt(0)!; return n<0xd800 || n>0xdfff; });
const tick = async () => { for (let i=0; i<8; i++) await Promise.resolve(); };
const setup = () => {
  const frames: any[] = [], fallback: any[] = [], opened: string[] = [];
  const timers = new Map<object, () => void>(); let front: string | null = null, clock = 1000;
  const broker = createNativeNotices({createNotices, origin, send:(message:any)=>frames.push(message),
    front:()=>front, inApp:(n:unknown)=>fallback.push(n), open:(at:string)=>opened.push(at), showApp:()=>opened.push('/'),
    now:()=>clock, setTimer:(fn:()=>void)=>{const id={};timers.set(id,fn);return id;},clearTimer:(id:object)=>timers.delete(id)});
  broker.reset(1);
  const reply = (frame:any, answer:unknown, overrides={}) => broker.receive({type:'notification-reply',id:frame.id,op:frame.op,generation:frame.generation,ok:true,answer,...overrides});
  const notice = (path='/s/fixture')=>({path,n:{key:'fixture',kind:'done'},title:'Generated fixture',body:'No OS delivery'});
  return {broker,frames,fallback,opened,timers,reply,notice,front:(value:string|null)=>{front=value;}, advance:(ms:number)=>{clock+=ms;}};
};
assert.equal(localPath('//elsewhere.invalid',origin),null);
assert.equal(localPath('/\\elsewhere.invalid',origin),null);
assert.equal(localPath('/api/credentials',origin),null);
assert.equal(localPath('/m/fixture/s/example?x=1',origin),'/m/fixture/s/example?x=1');
{
  const s=setup();s.front('/s/fixture');s.broker.show(s.notice());assert.equal(s.frames.length,0);
  s.front(null);s.broker.show(s.notice());assert.equal(s.broker.unseen(),1);
  const delivery=s.frames.find(m=>m.op==='deliver');assert(delivery);
  assert.equal(s.reply(delivery,{delivered:true},{generation:2}),false,'foreign generation cannot acknowledge delivery');
  assert.equal(s.reply(delivery,{delivered:true},{op:'remove'}),false,'operation cannot cross correlations');
  assert(s.reply(delivery,{delivered:true}));await tick();
  const state=s.broker.state();s.reply(s.frames.at(-1),{authorization:'authorized'});assert.equal((await state).shows,true);
  s.broker.receive({type:'notification-event',generation:1,event:'click',id:delivery.payload.id});assert.deepEqual(s.opened,['/s/fixture']);
  s.broker.inView();assert.equal(s.broker.unseen(),0);s.broker.close();
}
{
  const s=setup();s.broker.show(s.notice());const delivery=s.frames.find(m=>m.op==='deliver');
  s.reply(delivery,{delivered:false});await tick();assert.equal(s.fallback.length,1,'refused native delivery falls back inside the app');
  s.broker.close();
}
{
  const s=setup();s.broker.show(s.notice());const first=s.frames.find(m=>m.op==='deliver');
  s.broker.show(s.notice());assert.equal(s.frames.filter(m=>m.op==='remove').length,0,'replacement waits for the older add to settle');
  s.reply(first,{delivered:true});await tick();const removals=s.frames.filter(m=>m.op==='remove');
  assert.equal(removals.length,1,'close plus remove must issue one native removal');assert.equal(removals[0].payload.id,first.payload.id);
  s.reply(removals[0],{removed:true});await tick();s.broker.close();
}
{
  const s=setup(), id=randomUUID();const restore=s.broker.restore();await tick();
  s.reply(s.frames.at(-1),{notifications:[{id,path:'/s/from-before'}]});await restore;
  s.broker.receive({type:'notification-event',generation:1,event:'click',id,path:'/s/from-before'});assert.deepEqual(s.opened,['/s/from-before']);
  s.broker.receive({type:'notification-event',generation:1,event:'click',id:randomUUID(),path:'//elsewhere.invalid'});assert.equal(s.opened.length,1);
  s.broker.receive({type:'notification-event',generation:1,event:'click',id:randomUUID(),path:'/s/early-click'});assert.equal(s.opened.at(-1),'/s/early-click');
  s.broker.close();
}
{
  const s=setup();const test=s.broker.test('Generated','No prompt');s.reply(s.frames.at(-1),{authorization:'denied'});
  assert.equal((await test).ok,false);assert.equal(s.frames.filter(m=>m.op==='deliver').length,0,'denied authorization cannot deliver');
  const test2=s.broker.test('Generated','Timeout');s.reply(s.frames.at(-1),{authorization:'authorized'});await tick();
  for(const [id,fn]of [...s.timers]){s.timers.delete(id);fn();}await tick();assert.equal((await test2).ok,false,'native silence must fail before the upstream permissive test timeout');
  s.broker.close();
}
{
  const s=setup();s.broker.show(s.notice());const old=s.frames.find(m=>m.op==='deliver');s.broker.reset(2);await tick();
  assert.equal(s.reply(old,{delivered:true}),false);assert.equal(s.fallback.length,1);assert.equal(s.broker.reset(1),false);
  s.broker.close();
}
{
  const s=setup();s.broker.show(s.notice());const delivery=s.frames.find(m=>m.op==='deliver');
  s.advance(3000);s.reply(delivery,{delivered:true});await tick();assert.equal(s.fallback.length,1,'an expired reply cannot confirm delivery before its timer runs');
  assert.equal(s.reply(delivery,{delivered:true}),false);s.broker.close();assert.equal(s.broker.show(s.notice()),false);
}
{
  const s=setup();const queries=Array.from({length:65},()=>s.broker.state());assert.equal(s.frames.length,64,'private requests are bounded');
  for(const [id,fn]of [...s.timers]){s.timers.delete(id);fn();}
  assert((await Promise.all(queries)).every(state=>state.shows===false));s.broker.close();
}
{
  const s=setup();s.front('/');
  for(let i=0;i<60;i++){
    s.broker.show(s.notice('/s/retained-'+i));
    s.reply(s.frames.filter(m=>m.op==='deliver').at(-1),{delivered:true});await tick();
    for(const frame of s.frames.filter(m=>m.op==='remove'))s.reply(frame,{removed:true});
    await tick();
  }
  assert.equal(s.frames.filter(m=>m.op==='remove').length,10,'only fifty session notifications remain');s.broker.close();
}
{
  const s=setup();const restore=s.broker.restore();await tick();
  s.reply(s.frames.at(-1),{notifications:[{id:randomUUID(),path:'//outside.invalid'}]});await restore;
  assert.equal(s.opened.length,0);s.broker.close();
}
{
  const s=setup();const body='a'.repeat(8191)+String.fromCodePoint(0x1f600);
  s.broker.show({...s.notice(),body,title:'invalid '+String.fromCharCode(0xd83d)});
  const frame=s.frames.find(m=>m.op==='deliver');assert(wellFormed(frame.payload.body));assert(wellFormed(frame.payload.title));
  assert.equal(frame.payload.body,body,'truncation cannot split an emoji');assert(Buffer.byteLength(JSON.stringify(frame))<=49152);
  s.reply(frame,{delivered:false});await tick();s.broker.close();
  assert.equal(localPath('/s/'+String.fromCodePoint(0x1f600).repeat(2000),origin),null,'encoded local paths are bounded');
}
{
  const s=setup();const message={...s.notice(),n:{key:'fixture',text:String.fromCharCode(0xd83d)}};
  s.broker.show(message);s.reply(s.frames.find(m=>m.op==='deliver'),{delivered:false});await tick();
  assert(wellFormed(s.fallback[0].text),'fallback IPC strings must also be valid Unicode');s.broker.close();
}
{
  const s=setup();let deep: Record<string,unknown>={key:'fixture'};
  for(let i=0;i<20;i++)deep={nested:deep};
  assert.equal(s.broker.show({...s.notice(),n:deep}),false,'nested fallback data cannot exceed the native JSON recursion budget');
  assert.equal(s.frames.length,0);
  const key=String.fromCharCode(0xd83d);s.broker.show({...s.notice(),n:{key:'fixture',[key]:'generated'}});
  s.reply(s.frames.find(m=>m.op==='deliver'),{delivered:false});await tick();
  assert(Object.keys(s.fallback[0]).every(wellFormed));s.broker.close();
}
{
  const s=setup();const notification=s.broker.notify(s.notice());await tick();
  const query=s.frames.find(m=>m.op==='window');assert(query);
  s.reply(query,{path:'/s/fixture'});assert.equal(await notification,true);
  assert.equal(s.frames.filter(m=>m.op==='deliver').length,0,'native foreground URL suppresses the session already being viewed');
  s.broker.close();
}
{
  const s=setup();const notification=s.broker.notify(s.notice());await tick();
  s.reply(s.frames.find(m=>m.op==='window'),{path:null});await notification;
  assert(s.frames.some(m=>m.op==='deliver'));s.broker.close();
}
{
  const s=setup();assert.equal(s.broker.show({...s.notice(),n:{key:'fixture',url:'javascript:generated'}}),false);
  assert.equal(s.broker.show({...s.notice(),n:{key:'fixture',url:'//outside.invalid'}}),false);
  assert.equal(s.frames.length,0,'fallback navigation also remains local');s.broker.close();
}
{
  const s=setup();const status=s.broker.state();s.reply(s.frames.at(-1),{authorization:'authorized',delivers:false});
  assert.equal((await status).shows,false,'authorization alone does not mean any visible notification channel is enabled');s.broker.close();
}
{
  const s=setup();const notice=s.broker.quickFailure('Generated failure');await tick();
  s.reply(s.frames.find(m=>m.op==='window'),{path:'/'});assert.equal((await notice).ok,true);
  const delivery=s.frames.find(m=>m.op==='deliver');assert(delivery,'Quick failure is visible even when the root page is foreground');
  assert.equal(delivery.payload.title,'Hydor did not start your question');assert.equal(delivery.payload.body,'Generated failure');assert.equal(delivery.payload.path,'/');
  assert(!s.frames.some(m=>m.op==='authorize'),'failure never asks for notification permission');
  s.reply(delivery,{delivered:false});await tick();assert.equal(s.fallback[0].url,'/');assert.equal(s.fallback[0].kind,'failed');assert.equal(s.fallback[0].system,true);assert.equal(s.fallback[0].agent,'acp');s.broker.close();
}
{
  const s=setup();const notice=s.broker.quickFailure('a'.repeat(199)+String.fromCodePoint(0x1f600)+'omitted');await tick();
  s.reply(s.frames.find(m=>m.op==='window'),{path:null});await notice;
  const delivery=s.frames.find(m=>m.op==='deliver');assert.equal(Array.from(delivery.payload.body).length,200);assert(delivery.payload.body.endsWith(String.fromCodePoint(0x1f600)));
  s.reply(delivery,{delivered:true});await tick();s.broker.receive({type:'notification-event',generation:1,event:'click',id:delivery.payload.id});assert.deepEqual(s.opened,['/'],'Quick failure opens the app root');s.broker.close();
}
{
 const s=setup();const notice=s.broker.quickShortcut('⌃⌥H');await tick();s.reply(s.frames.find(m=>m.op==='window'),{path:'/'});assert.equal((await notice).ok,true);
 const delivery=s.frames.find(m=>m.op==='deliver');assert.equal(delivery.payload.title,'Quick ask’s shortcut is taken');assert.equal(delivery.payload.path,'/settings?s=general&find=Quick%20ask');
 assert(!s.frames.some(m=>m.op==='authorize'));s.reply(delivery,{delivered:true});await tick();s.broker.receive({type:'notification-event',generation:1,event:'click',id:delivery.payload.id});assert.deepEqual(s.opened,['/settings?s=general&find=Quick%20ask']);s.broker.close();
}
console.log('PASS native notice policy adapter: suppression, badges, private correlation, fallback, replacement ordering, deduplicated removal, history/clicks, denied/timeout failure and generation reset.');
