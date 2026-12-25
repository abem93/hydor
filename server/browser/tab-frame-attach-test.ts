// Transport fixture only: verify paused frames cannot resume before their network guard.
import assert from 'node:assert/strict';
import {CdpSession,type Cdp} from './cdp.ts';
import {Tab} from './tab.ts';
import {OwnedFilterFrames} from './owned-filter-frames.ts';
import {createFilterPartition} from './owned-filter-partition.ts';
for(const failAt of [undefined,'Fetch.enable','Page.enable','Target.setAutoAttach']){
 const events=new Map<string,(value:any)=>void>(),trace:{method:string;session?:string;params:any}[]=[];
 let completed!:()=>void;const done=new Promise<void>(resolve=>completed=resolve);
 const transport={on(method:string,fn:(value:any)=>void,session=''){events.set(session+'|'+method,fn);return()=>{};},async send(method:string,params:any,session?:string){trace.push({method,session,params});if(method===failAt)throw Error('Generated guard refusal');if(method==='Runtime.runIfWaitingForDebugger'||method==='Target.closeTarget')completed();return {};},dropSession(){}};
 const root=new CdpSession(transport as unknown as Cdp,'root'),tab=new Tab({newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0},'root',root,'');tab.guarded=true;
 (tab as unknown as {listenFrames:(s:CdpSession,epoch:number)=>void}).listenFrames(root,0);
 events.get('root|Target.attachedToTarget')!({sessionId:'child',targetInfo:{type:'iframe',targetId:'generated-child'}});
 await done;await Promise.resolve();
 if(failAt){assert(!trace.some(t=>t.method==='Runtime.runIfWaitingForDebugger'),'A failed guard never resumes the paused frame');assert(trace.some(t=>t.method==='Target.closeTarget'));assert(!tab.frames.has('generated-child'));}
 else{const guard=trace.findIndex(t=>t.method==='Fetch.enable'),resume=trace.findIndex(t=>t.method==='Runtime.runIfWaitingForDebugger');assert(guard>=0&&resume>guard);assert(events.has('child|Target.attachedToTarget'),'Nested attachment does not depend on password configuration');assert(trace.find(t=>t.method==='Target.setAutoAttach')?.params.waitForDebuggerOnStart);}
}
console.log('PASS frame attachment: recursive listener, guard before resume and close without resume on guard failure.');

for(const refuse of [false,true]){
 const events=new Map<string,(value:any)=>void>(),trace:string[]=[];let entered!:()=>void,resume!:()=>void,completed!:()=>void;
 const preparing=new Promise<void>(resolve=>entered=resolve),gate=new Promise<void>(resolve=>resume=resolve),done=new Promise<void>(resolve=>completed=resolve);
 const transport={on(method:string,fn:(value:any)=>void,session=''){const key=session+'|'+method;events.set(key,fn);return()=>{if(events.get(key)===fn)events.delete(key);};},async send(method:string,_params:any,session?:string){trace.push(session+'|'+method);if(method==='Page.getFrameTree')return{frameTree:{frame:{id:session==='root'?'root':'generated-child',...(session==='root'?{}:{parentId:'root'}),loaderId:'generated-loader',url:'https://generated.invalid/'}}};if(method==='Runtime.runIfWaitingForDebugger'||method==='Target.closeTarget')completed();return{};},dropSession(){}};
 const root=new CdpSession(transport as unknown as Cdp,'root'),tab=new Tab({newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0},'root',root,'');
 const registry=new OwnedFilterFrames(()=>({partition,owner:tab.owner,generation:0,driver:'user',private:false}),()=>{},async(_session,main)=>{if(!main){entered();await gate;if(refuse)throw Error('Generated effects preparation refusal');trace.push('prepared');}}),partition=createFilterPartition();
 await registry.attach(root,true);(tab as unknown as {filterFrameRegistry:OwnedFilterFrames}).filterFrameRegistry=registry;
 (tab as unknown as {listenFrames:(s:CdpSession,epoch:number)=>void}).listenFrames(root,0);
 events.get('root|Target.attachedToTarget')!({sessionId:'child',targetInfo:{type:'iframe',targetId:'generated-child'}});await preparing;
 assert(!trace.includes('child|Runtime.runIfWaitingForDebugger'),'Effects preparation holds the native frame before resume');resume();await done;await Promise.resolve();
 if(refuse){assert(!trace.includes('child|Runtime.runIfWaitingForDebugger'));assert(trace.includes('undefined|Target.closeTarget'));assert(!tab.frames.has('generated-child'));}
 else assert(trace.indexOf('prepared')<trace.indexOf('child|Runtime.runIfWaitingForDebugger'));
 registry.close();
}
console.log('PASS effects frame preparation: awaited before resume; refusal closes without resuming.');
