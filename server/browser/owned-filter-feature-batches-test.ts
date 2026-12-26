// Shared runtime with generated DOM-shaped values; actual Chromium/helper behavior is checked separately.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {startFrameRuntime,type FrameFeatures} from '../../desktop/adblock-frame-runtime.cjs';
const limits={items:5000,characters:262144,stringCharacters:400},kinds=['classes','ids','hrefs']as const;
function element(values:{classes?:string[];id?:string;href?:string}={}){return {nodeType:1,classList:values.classes??[],getAttribute:(key:string)=>key==='id'?values.id??null:key==='href'?values.href??null:null,querySelectorAll:()=>[]};}
function fixture(initial:ReturnType<typeof element>[],options:{batch?:typeof limits;hold?:boolean}={}){
 const calls:FrameFeatures[]=[],timers=new Map<number,()=>void>();let sequence=0,mutation!:(records:any[])=>void,disconnected=false,release!:()=>void,busy=0,maxBusy=0;
 const gate=options.hold?new Promise<void>(resolve=>{release=resolve;}):Promise.resolve();
 const root={...element(),querySelectorAll:()=>initial};
 const context=vm.createContext({document:{readyState:'complete',documentElement:root,addEventListener(){},removeEventListener(){}},performance,MutationObserver:class{constructor(fn:typeof mutation){mutation=fn;}observe(){}disconnect(){disconnected=true;}},setTimeout:(fn:()=>void)=>{timers.set(++sequence,fn);return sequence;},clearTimeout:(timer:number)=>timers.delete(timer),batch:options.batch,features:async(values:FrameFeatures)=>{calls.push(values);maxBusy=Math.max(maxBusy,++busy);try{if(calls.length===1)await gate;return null;}finally{busy--;}}});
 vm.runInContext(`globalThis.runtime=(${startFrameRuntime.toString()})({first:{extended:[],observe:true},selectors:null,featureBatch:batch,insertCSS(){},features})`,context);
 return{calls,get maxBusy(){return maxBusy;},get disconnected(){return disconnected;},stop:()=>context.runtime.stop(),release:()=>release(),mutate(nodes:ReturnType<typeof element>[]){mutation([{type:'childList',addedNodes:nodes}]);for(const[id,fn]of [...timers]){timers.delete(id);fn();}}};
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const expected=(nodes:ReturnType<typeof element>[]):FrameFeatures=>({classes:[...new Set(nodes.flatMap(node=>node.classList))],ids:[...new Set(nodes.map(node=>node.getAttribute('id')).filter((value):value is string=>!!value))],hrefs:[...new Set(nodes.map(node=>node.getAttribute('href')).filter((value):value is string=>!!value))]});
function allDelivered(calls:FrameFeatures[],wanted:FrameFeatures){for(const key of kinds)assert.deepEqual(calls.flatMap(call=>Array.from(call[key])),wanted[key]);}
function bounded(calls:FrameFeatures[]){for(const call of calls){assert(JSON.stringify(call).length<=limits.characters);for(const key of kinds){assert(call[key].length<=limits.items);assert(call[key].every(value=>value.length<limits.stringCharacters));}}}
{
 const nodes=Array.from({length:150000},(_,i)=>element({classes:['generated-'+i]})),f=fixture(nodes);await tick();assert.equal(f.calls.length,1,'Existing desktop IPC keeps its unbatched contract');allDelivered(f.calls,expected(nodes));f.stop();
}
{
 const nodes=Array.from({length:5201},(_,i)=>element({classes:['class-'+i],id:'id-'+i,href:'https://generated.invalid/'+i})),f=fixture(nodes,{batch:limits});await tick();assert(f.calls.length>=2);allDelivered(f.calls,expected(nodes));bounded(f.calls);assert.equal(f.maxBusy,1);f.stop();
}
{
 const nodes=Array.from({length:1400},(_,i)=>element({classes:['escaped-'+i+String.fromCharCode(34,92,1).repeat(100)],id:'id-'+i,href:'https://generated.invalid/'+i+'/😀'})),f=fixture(nodes,{batch:limits});await tick();assert(f.calls.length>=4,'Encoded JSON size splits a batch below the item-count cap');allDelivered(f.calls,expected(nodes));bounded(f.calls);f.stop();
}
{
 const bad='z'.repeat(400),huge='h'.repeat(1000000),nodes=[element({classes:[bad],id:'valid-id',href:huge}),element({classes:['valid-class'],href:'https://valid.generated.invalid'})],f=fixture(nodes,{batch:limits});await tick();allDelivered(f.calls,expected(nodes));
 for(const call of f.calls){const values=kinds.flatMap(key=>Array.from(call[key]));if(values.some(value=>value.length>=400))assert.equal(values.length,1,'An unsupported single feature never shares a message with valid siblings');else bounded([call]);}f.stop();
}
{
 const nodes=Array.from({length:5201},(_,i)=>element({classes:['initial-'+i]})),more=Array.from({length:20},(_,i)=>element({classes:['later-'+i],id:'later-id-'+i})),f=fixture(nodes,{batch:limits,hold:true});await tick();assert.equal(f.calls.length,1);f.mutate(more);await tick();assert.equal(f.calls.length,1,'Mutations wait behind the active transport request');f.release();await tick();allDelivered(f.calls,expected([...nodes,...more]));bounded(f.calls);assert.equal(f.maxBusy,1);f.stop();
}
{
 const nodes=Array.from({length:5201},(_,i)=>element({classes:['stopped-'+i]})),f=fixture(nodes,{batch:limits,hold:true});await tick();assert.equal(f.calls.length,1);f.mutate([element({classes:['never-after-stop']})]);f.stop();f.release();await tick();assert.equal(f.calls.length,1);assert(f.disconnected);
}
console.log('PASS feature batching: 150000-value desktop compatibility without argument overflow, exact per-kind delivery, JSON escaping/size/count bounds, unsupported-value isolation, mutations queued behind one request, compaction and stop without late sends. Native transport is checked separately.');
