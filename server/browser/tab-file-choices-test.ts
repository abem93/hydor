import assert from 'node:assert/strict';
import { TabFileChoices } from './tab-file-choices.ts';
import type { CdpSession } from './cdp.ts';
class Session {
  handlers=new Map<string,Set<(p:any)=>void>>();calls:{method:string;params:any}[]=[];
  connected=true;directory=false;frame='root';url='http://generated.example/pick';hold:Promise<void>|undefined;attachHold:Promise<void>|undefined;
  constructor(readonly id:string){}
  on(method:string,fn:(p:any)=>void){let set=this.handlers.get(method);if(!set)this.handlers.set(method,set=new Set());set.add(fn);return()=>set!.delete(fn);}
  emit(method:string,p:any){for(const fn of this.handlers.get(method)??[])fn(p);}
  async send(method:string,params:any={}){
    this.calls.push({method,params});
    if(method==='DOM.setFileInputFiles'&&this.attachHold)await this.attachHold;
    if(method==='DOM.resolveNode'){if(this.hold)await this.hold;return {object:{objectId:'generated-node'}};}
    if(method==='Page.getFrameTree')return {frameTree:{frame:{id:this.frame,url:this.url}}};
    if(method==='Runtime.callFunctionOn')return {result:{value:params.functionDeclaration.includes('directory:')?(this.connected?{directory:this.directory,accept:'.txt'}:null):this.connected}};
    return {};
  }
}
const root=new Session('root-session'),child=new Session('child-session');child.frame='iframe';child.url='http://frame.example/pick';
const cast=(s:Session)=>s as unknown as CdpSession;
let source:object|null=null,doc='first',live=true,enabled=true,changed=0;const clock=0;
const sessions=new Set([cast(root),cast(child)]);
const choices=new TabFileChoices({enabled:()=>enabled,live:()=>live,document:()=>doc,has:s=>sessions.has(s),frame:id=>id==='iframe'?cast(child):undefined,source:()=>source,start:(_s,node,multiple)=>(source={node,multiple}),clear:old=>{if(source===old)source=null;},changed:()=>changed++},()=>clock);
const stopRoot=choices.listen(cast(root)),stopChild=choices.listen(cast(child));
const info=()=>choices.info;
async function ready(){for(let i=0;i<10;i++){await new Promise(r=>setImmediate(r));const value=info();if(value)return value;}throw Error('No ready generated chooser');}
const open=(s:Session,node:number)=>s.emit('Page.fileChooserOpened',{backendNodeId:node,mode:'selectMultiple',frameId:s.frame});
try{
 open(root,11);const a=await ready();assert(a.multiple);assert.equal(a.url,root.url);assert.equal(a.accept,'.txt');assert(!JSON.stringify(a).includes('backendNodeId'));
 assert.throws(()=>choices.capture('wrong'));
 const lease=choices.capture(a.id);await lease.attach(['/generated-only/selected.txt'],lease.valid);
 assert.equal(root.calls.filter(c=>c.method==='DOM.setFileInputFiles').length,1);assert.equal(info(),undefined);assert.equal(source,null);assert(lease.alive());assert.throws(lease.valid);
 doc='second';assert(!lease.alive());choices.reset();

 child.directory=true;root.emit('Page.fileChooserOpened',{backendNodeId:22,mode:'selectMultiple',frameId:'iframe'});
 const b=await ready();assert.equal(b.url,child.url);assert(b.directory);const frameLease=choices.capture(b.id);
 open(child,22);await new Promise(r=>setImmediate(r));assert.equal(info()?.id,b.id,'Same root/iframe protocol event is deduplicated');
 await frameLease.attach(['/generated-only/folder'],frameLease.valid);
 assert.equal(child.calls.filter(c=>c.method==='DOM.setFileInputFiles').length,1);assert(frameLease.alive());
 root.emit('Page.frameNavigated',{frame:{id:'other-frame'}});assert(frameLease.alive());
 child.emit('Page.frameNavigated',{frame:{id:'iframe'}});assert(!frameLease.alive());

 open(root,33);const dismissed=await ready(),before=root.calls.length;choices.dismiss(dismissed.id);assert.equal(info(),undefined);assert(!root.calls.slice(before).some(c=>c.method==='DOM.setFileInputFiles'),'Cancel never clears an old selected input');
 open(root,44);const replaced=await ready(),old=choices.capture(replaced.id);open(root,45);const fresh=await ready();assert.notEqual(fresh.id,replaced.id);assert.throws(old.valid);assert(old.alive(),'Replacing a chooser is not document death');
 const detached=choices.capture(fresh.id);root.connected=false;await assert.rejects(detached.attach(['/generated-only/never.txt'],detached.valid));assert.equal(root.calls.filter(c=>c.method==='DOM.setFileInputFiles').length,1);root.connected=true;
 root.emit('Page.frameDetached',{frameId:'root'});assert(!detached.alive());assert.equal(info(),undefined);

 let release!:()=>void;root.hold=new Promise<void>(r=>release=r);open(root,55);doc='third';release();root.hold=undefined;await new Promise(r=>setImmediate(r));assert.equal(info(),undefined,'Late metadata cannot follow navigation');choices.reset();
 open(root,66);const closed=choices.capture((await ready()).id);live=false;assert.equal(info(),undefined);assert(!closed.alive());choices.reset();live=true;
 let acknowledge!:()=>void;root.attachHold=new Promise<void>(resolve=>acknowledge=resolve);open(root,88);const claimed=await ready(),one=choices.capture(claimed.id),two=choices.capture(claimed.id);const beforeAttach=root.calls.filter(c=>c.method==='DOM.setFileInputFiles').length;
 const dispatched=one.attach(['/generated-only/one.txt'],one.valid);while(root.calls.filter(c=>c.method==='DOM.setFileInputFiles').length===beforeAttach)await new Promise(resolve=>setImmediate(resolve));assert.equal(info(),undefined);assert.throws(two.valid);await assert.rejects(two.attach(['/generated-only/two.txt'],two.valid));assert(one.alive());acknowledge();await dispatched;root.attachHold=undefined;assert.equal(root.calls.filter(c=>c.method==='DOM.setFileInputFiles').length,beforeAttach+1);
 enabled=false;open(root,77);await new Promise(r=>setImmediate(r));assert(source,'Native free mode preserves the legacy chooser');assert.equal(info(),undefined);
 assert(changed>=5);
 console.log('PASS tab file choices: exact opaque request, root/OOPIF routing and directory metadata, duplicate event fencing, no clearing on cancel, stale/replaced/disconnected/navigation/session guards and original native mode.');
}finally{stopRoot();stopChild();choices.reset();}
