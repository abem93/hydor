// Protocol controls only; the actual browser/host composition is a separate check.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {APP_ROOT} from '../config.ts';
import {ownedFilterSelectors} from './owned-filter-page-source.ts';
const code=fs.readFileSync(path.join(APP_ROOT,'desktop/filter-helper/worker.js'),'utf8');
function fixture(privateMode=false){
 let listener:(message:any,sender:any,reply:(value:any)=>void)=>boolean;
 const timers=new Map<number,()=>void>();let sequence=0;
 const id='oedjkfadljpblhlbaiijffogecjkbjjb',helper={id,url:'chrome-extension://oedjkfadljpblhlbaiijffogecjkbjjb/helper.html'};
 vm.runInNewContext(code,{crypto:webcrypto,performance:{now:()=>0},setTimeout:(fn:()=>void)=>{timers.set(++sequence,fn);return sequence;},clearTimeout:(id:number)=>timers.delete(id),chrome:{extension:{inIncognitoContext:privateMode},runtime:{id,getURL:(name:string)=>'chrome-extension://'+id+'/'+name,onMessage:{addListener:(fn:typeof listener)=>{listener=fn;}}}}});
 const source={id,url:'https://generated.invalid/',tab:{id:10},frameId:20,documentId:'10000000000040008000000000000001',documentLifecycle:'active'};
 const document={tabId:source.tab.id,frameId:source.frameId,documentId:source.documentId,incognito:privateMode};
 const send=(message:any,sender=helper)=>{const replies:any[]=[];const pending=listener(message,sender,value=>replies.push(JSON.parse(JSON.stringify(value))));return{pending,replies};};
 return{send,helper,source,document,timers};
}
const runtime='20000000-0000-4000-8000-000000000001',values={classes:['generated'],ids:[],hrefs:[]};
for(const privateMode of [false,true]){
 const f=fixture(privateMode),open={op:'open-runtime',runtime,document:f.document};
 assert.deepEqual(f.send(open,f.source).replies,[{ok:false}]);
 assert.deepEqual(f.send({...open,document:{...f.document,incognito:!privateMode}}).replies,[{ok:false}]);
 const opened=f.send(open).replies[0];assert.equal(opened.ok,true);assert.match(opened.incarnation,/^[0-9a-f-]{36}$/);
 for(const source of [{...f.source,id:'foreign'},{...f.source,tab:{id:11}},{...f.source,frameId:21},{...f.source,documentId:'20000000000040008000000000000001'},{...f.source,documentLifecycle:'cached'}])assert.deepEqual(f.send({op:'runtime-features',runtime,values},source).replies,[{ok:false}]);
 for(const invalid of [{classes:[1],ids:[],hrefs:[]},{classes:['x'.repeat(400)],ids:[],hrefs:[]},{classes:Array(5001).fill('x'),ids:[],hrefs:[]},{classes:Array(700).fill('x'.repeat(399)),ids:[],hrefs:[]},{...values,extra:[]}])assert.deepEqual(f.send({op:'runtime-features',runtime,values:invalid},f.source).replies,[{ok:false}]);
 const request=f.send({op:'runtime-features',runtime,values},f.source);assert(request.pending);assert.equal(request.replies.length,0);
 assert.deepEqual(f.send({op:'runtime-features',runtime,values},f.source).replies,[{ok:false}]);
 assert.deepEqual(f.send({op:'take-runtime-features'},f.source).replies,[{ok:false}]);
 const jobs=f.send({op:'take-runtime-features'}).replies[0].jobs;assert.equal(jobs.length,1);assert.equal(jobs[0].runtime,runtime);assert.deepEqual(jobs[0].values,values);
 assert.equal(f.send({op:'take-runtime-features'}).replies[0].jobs.length,0);
 const reply={op:'reply-runtime-features',runtime,incarnation:opened.incarnation,seq:jobs[0].seq,value:{extended:[]}};
 assert.deepEqual(f.send(reply,f.source).replies,[{ok:false}]);assert.deepEqual(f.send({...reply,seq:reply.seq+1}).replies,[{ok:false}]);
 assert.deepEqual(f.send(reply).replies,[{ok:true}]);assert.deepEqual(request.replies,[{ok:true,value:{extended:[]}}]);assert.equal(f.timers.size,0);
 const closing=f.send({op:'runtime-features',runtime,values},f.source);assert.deepEqual(f.send({op:'close-runtime',runtime}).replies,[{ok:true}]);assert.deepEqual(closing.replies,[{ok:true,value:null}]);assert.equal(f.timers.size,0);assert.deepEqual(f.send(reply).replies,[{ok:false}]);
 assert.equal(f.send(open).replies[0].ok,true);const expired=f.send({op:'runtime-features',runtime,values},f.source);for(const timer of [...f.timers.values()])timer();assert.deepEqual(expired.replies,[{ok:false,retry:true}]);assert.equal(f.timers.size,0);
 const late=f.send({op:'reply-runtime-features',runtime,incarnation:opened.incarnation,seq:jobs[0].seq+2,value:null}).replies[0];assert.equal(late.expired,true);assert.equal(late.incarnation,opened.incarnation);
 const restarted=fixture(privateMode),afterRestart=restarted.send({op:'take-runtime-features'}).replies[0];assert.notEqual(afterRestart.incarnation,opened.incarnation);
 const stale=restarted.send(reply).replies[0];assert.equal(stale.ok,false);assert.equal(stale.restarted,true);assert.equal(stale.incarnation,afterRestart.incarnation);
}
{
 const f=fixture(),requests:ReturnType<typeof f.send>[]=[];
 for(let i=0;i<65;i++){
   const token='30000000-0000-4000-8000-'+i.toString(16).padStart(12,'0');
   assert.equal(f.send({op:'open-runtime',runtime:token,document:f.document}).replies[0].ok,true);
   const request=f.send({op:'runtime-features',runtime:token,values},f.source);requests.push(request);
   if(i<64)assert(request.pending);else assert.deepEqual(request.replies,[{ok:false,retry:true}]);
 }
 assert.equal(f.send({op:'take-runtime-features'}).replies[0].jobs.length,64);
 for(const timer of [...f.timers.values()])timer();assert.equal(f.timers.size,0);assert(requests.slice(0,64).every(request=>request.replies.length===1));
 const retried=f.send({op:'runtime-features',runtime:'30000000-0000-4000-8000-000000000040',values},f.source);assert(retried.pending,'Queue saturation preserves the ability to retry after capacity returns');for(const timer of [...f.timers.values()])timer();assert.equal(retried.replies.length,1);
}
assert(ownedFilterSelectors().includes('querySelectorAll'));
console.log('PASS fixed feature relay: exact native document/private identity, helper-only open/take/reply/close, bounded messages, one pending request, consume-once jobs, retirement and expiry. Actual host transport remains separate.');
