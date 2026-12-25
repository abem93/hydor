import assert from 'node:assert/strict';
import vm from 'node:vm';
import {OwnedExtensionBadges,type ExtensionBadgeTab} from './owned-extension-badges.ts';
const id='a'.repeat(32);
function fixture(){
 const trace:{phase:string;method?:string;params?:any}[]=[];
 const state={owned:true,approved:true,visible:true,window:9 as any,text:'7' as any,title:'Generated title' as any,color:[24,80,160,255]as any,tabs:[{id:3,windowId:9,incognito:false}]as any,reply:undefined as any,protocolReply:undefined as any,after:(_phase:string)=>{},opens:0,closes:0};
 const call=(phase:string,method?:string,params?:any)=>{trace.push({phase,method,params});state.after(phase);};
 const page={async send(method:string,params:object={}):Promise<any>{let answer:any={};if(method==='Page.getFrameTree')answer={frameTree:{frame:{id:'main'}}};if(method==='Page.createIsolatedWorld')answer={executionContextId:5};if(method==='Runtime.evaluate')answer={result:{value:state.visible}};call('page:'+method,method,params);return answer;}};
 const tab:ExtensionBadgeTab={targetId:'selected-page',closed:false,incognito:false,asleep:false,navigating:false,s:page,loaderId:'first-document',url:'https://generated.invalid/'};
 const cdp={async send(method:string,params:object={}):Promise<any>{const answer={windowId:state.window};call('browser:'+method,method,params);return answer;}};
 const target={async send(method:string,params:any={}):Promise<any>{let answer:any={};if(method==='Runtime.evaluate'){
  const chrome={runtime:{id},tabs:{query(_query:unknown,cb:(tabs:unknown)=>void){cb(state.tabs);}},action:{getBadgeText(_o:unknown,cb:(v:unknown)=>void){cb(state.text);},getBadgeBackgroundColor(_o:unknown,cb:(v:unknown)=>void){cb(state.color);},getTitle(_o:unknown,cb:(v:unknown)=>void){cb(state.title);}}};
  try{answer={result:{value:state.reply??await vm.runInNewContext(params.expression,{chrome,location:{protocol:'chrome-extension:',host:id,pathname:'/manifest.json'}})}};}catch{answer={exceptionDetails:{text:'Generated status refusal'}};}
 }state.protocolReply=answer.result?.value;call('status:'+method,method,params);return answer;},on(){return()=>{};},onClose(){return()=>{};},async close(){state.closes++;call('close');}};
 const badges=new OwnedExtensionBadges(cdp,async()=>{state.opens++;call('open');return target;},()=>state.owned,()=>state.approved);
 return {badges,tab,state,trace};
}
for(const kind of ['private','closed','asleep','navigating','foreign','unapproved','invalid']){
 const f=fixture();if(kind==='private')f.tab.incognito=true;if(kind==='closed')f.tab.closed=true;if(kind==='asleep')f.tab.asleep=true;if(kind==='navigating')f.tab.navigating=true;if(kind==='foreign')f.state.owned=false;if(kind==='unapproved')f.state.approved=false;
 await assert.rejects(f.badges.read(kind==='invalid'?'not-an-id':id,f.tab));assert.deepEqual(f.trace,[],kind+' is refused before any browser command');
}
{
 const f=fixture();assert.deepEqual(await f.badges.read(id,f.tab),{text:'7',color:'rgba(24,80,160,1)',title:'Generated title'});assert.equal(f.state.opens,1);assert.equal(f.state.closes,1);
 assert(f.trace.some(c=>c.method==='Page.navigate'&&c.params.url===`chrome-extension://${id}/manifest.json`));assert(f.trace.filter(c=>c.method==='Page.createIsolatedWorld').every(c=>c.params.grantUniveralAccess===false));assert(!f.trace.some(c=>/activate|trigger|loadUnpacked|ScriptExecutionDisabled/.test(c.method??'')),'Status reads do not activate tabs, invoke actions, load code or loosen the script guard');
}
{
 const f=fixture();f.state.text='x'.repeat(100);f.state.title='y'.repeat(500);f.state.color=[1,2,3,128];assert.deepEqual(await f.badges.read(id,f.tab),{text:'x'.repeat(12),color:'rgba(1,2,3,0.502)',title:'y'.repeat(200)});assert.equal(f.state.protocolReply.text.length,12);assert.equal(f.state.protocolReply.title.length,200,'Values are bounded before the private protocol reply as well as afterward');
}
for(const phase of ['page:Page.getFrameTree','page:Page.createIsolatedWorld','page:Runtime.evaluate','browser:Browser.getWindowForTarget','open','status:Page.navigate','status:Runtime.evaluate','close'])for(const change of ['approval','owner','target','private','closed','asleep','navigating','loader','url','session']){
 const f=fixture();f.state.after=current=>{if(current!==phase)return;if(change==='approval')f.state.approved=false;if(change==='owner')f.state.owned=false;if(change==='target')f.tab.targetId='replacement';if(change==='private')f.tab.incognito=true;if(change==='closed')f.tab.closed=true;if(change==='asleep')f.tab.asleep=true;if(change==='navigating')f.tab.navigating=true;if(change==='loader')f.tab.loaderId='replacement';if(change==='url')f.tab.url+='changed';if(change==='session')f.tab.s={send:f.tab.s.send};};
 await assert.rejects(f.badges.read(id,f.tab),change+' at '+phase);assert.equal(f.state.closes,f.state.opens,'Every created status lease closes after '+change+' at '+phase);
}
{
 const f=fixture();f.state.visible=false;await assert.rejects(f.badges.read(id,f.tab),/Select this browser tab/);assert.equal(f.state.opens,0,'A hidden or inactive document cannot borrow the visible peer tab badge');
}
for(const window of [null,-1,1.5,Number.MAX_SAFE_INTEGER+1,'9']){
 const f=fixture();f.state.window=window;await assert.rejects(f.badges.read(id,f.tab));assert.equal(f.state.opens,0);
}
for(const color of ['red',[0,0,0],[256,0,0,255],[0,0,0,Infinity],[0,0,0,0.5]]){
 const f=fixture();f.state.color=color;await assert.rejects(f.badges.read(id,f.tab));assert.equal(f.state.closes,1);
}
for(const change of ['id','window','tab','text','title']){
 const f=fixture();f.state.reply={id,windowId:9,tabId:3,text:'7',color:[1,2,3,255],title:'Generated'};if(change==='id')f.state.reply.id='b'.repeat(32);if(change==='window')f.state.reply.windowId=10;if(change==='tab')f.state.reply.tabId=-1;if(change==='text')f.state.reply.text={};if(change==='title')f.state.reply.title=[];await assert.rejects(f.badges.read(id,f.tab));assert.equal(f.state.closes,1);
}
{
 const f=fixture();const first=f.badges.read(id,f.tab),second=f.badges.read(id,f.tab);await assert.rejects(f.badges.read(id,f.tab),error=>(error as {status?:number}).status===429);await Promise.all([first,second]);assert.equal(f.state.opens,2);assert.equal(f.state.closes,2);const phases=f.trace.map(x=>x.phase);assert(phases.indexOf('close')<phases.lastIndexOf('open'),'Readers are serialized');await f.badges.read(id,f.tab);
}
{
 const f=fixture(),now=Date.now;let clock=now();try{Date.now=()=>clock;f.state.after=phase=>{if(phase==='open')clock+=5001;};await assert.rejects(f.badges.read(id,f.tab),/could not be confirmed/);assert.equal(f.state.closes,1);}finally{Date.now=now;}f.state.after=()=>{};await f.badges.read(id,f.tab);
}
console.log('PASS owned extension status: selected-document isolation, immutable approval/ownership/navigation fences, bounded values and queue, deadline and mandatory lease cleanup.');
