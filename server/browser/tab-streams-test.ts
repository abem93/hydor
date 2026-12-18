// Controlled tab transports exercise viewer leases, expiry and late frames without browser or user data.
import assert from 'node:assert/strict';
import {TabStreams} from './tab-streams.ts';
import type {Tab} from './tab.ts';
const make=(id:string)=>({targetId:id,closed:false,asleep:false,viewport:{w:800,h:600},casting:false,starts:[] as object[],stops:0,callback:undefined as ((frame:{data:string;w:number;h:number})=>void)|undefined,
 async startCast(callback:any,size:object){this.callback=callback;this.starts.push(size);this.casting=true;},async stopCast(){this.casting=false;this.stops++;},async screenshot(){return 'generated-still';}});
const a=make('a'),b=make('b');let active=a,clock=1000;
const frames:{tab:string;data:string;scoped:boolean}[]=[];
const streams=new TabStreams(()=>[a,b] as unknown as Tab[],()=>active as unknown as Tab,(frame,scoped)=>frames.push({...frame,scoped}),()=>clock);
try{
 await streams.watch(640,400,'alpha','a');await streams.watch(160,100,'thumb','a');await streams.watch(320,200,'beta','b');
 assert.equal(a.starts.length,1,'A thumbnail cannot replace the larger pane size');assert.deepEqual(a.starts[0],{maxWidth:640,maxHeight:400});assert(b.casting);
 a.callback!({data:'alpha',w:800,h:600});b.callback!({data:'beta',w:800,h:600});assert.deepEqual(frames.map(f=>[f.tab,f.scoped]),[['a',false],['b',true]]);
 const stale=a.callback;await streams.watch(1000,800,'alpha','a');const count=frames.length;stale!({data:'stale',w:800,h:600});assert.equal(frames.length,count,'An old resize callback cannot publish');
 active=b;await streams.refresh();a.callback!({data:'alpha-after-switch',w:800,h:600});assert.equal(frames.at(-1)?.scoped,true);
 await streams.unwatch('beta','b');assert(!b.casting);assert(a.casting);
 await assert.rejects(streams.watch(400,300,'foreign','unknown'),/not open/);
 await streams.watch(200,100,'legacy');active=a;await streams.refresh();
 const legacy=frames.length;a.callback!({data:'active-legacy',w:800,h:600});assert.equal(frames.length,legacy+1);assert.equal(frames.at(-1)?.scoped,false);
 await streams.unwatch('legacy');
 clock+=45000;await streams.refresh();assert(!a.casting);assert(!streams.watched);
 const ended=frames.length;a.callback!({data:'expired',w:800,h:600});assert.equal(frames.length,ended);
}finally{await streams.close();}
console.log('PASS tab streams: simultaneous panes, largest view per tab, active/legacy separation, resize fencing, independent release, foreign refusal and exact expiry.');
