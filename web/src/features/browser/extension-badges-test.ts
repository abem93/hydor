import assert from 'node:assert/strict';
import {watchExtensionBadges,type StreamedBadge} from './extension-badges';
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
function fixture(ids=['first','peer']){
 const state={visible:true,requests:[]as string[],published:[]as Record<string,StreamedBadge>[],active:0,maxActive:0,fail:''};let changed:(()=>void)|undefined;
 const timers:{fn:()=>void;cancelled:boolean}[]=[];
 const stop=watchExtensionBadges({ids,read:async(id,signal)=>{assert(!signal.aborted);state.active++;state.maxActive=Math.max(state.maxActive,state.active);state.requests.push(id);await tick();state.active--;if(id===state.fail)throw Error('Generated status unavailable');return {extension:id,text:id};},publish:badges=>state.published.push(badges),visible:()=>state.visible,visibility:fn=>{changed=fn;return()=>{changed=undefined;};},schedule:fn=>{const timer={fn,cancelled:false};timers.push(timer);return()=>{timer.cancelled=true;};}});
 return{state,timers,stop,change:()=>changed?.()};
}
{
 const f=fixture();await tick();await tick();await tick();assert.deepEqual(f.state.requests,['first','peer']);assert.equal(f.state.maxActive,1,'Only one status request runs at a time');assert.deepEqual(Object.keys(f.state.published.at(-1)!),['first','peer']);assert.equal(f.timers.length,1);f.stop();assert(f.timers[0].cancelled);
}
{
 const f=fixture();f.state.visible=false;await tick();await tick();await tick();assert.deepEqual(f.state.requests,['first','peer'],'A selected-document change gets one immediate read in a hidden fixture');assert.equal(f.timers.length,0,'Hidden pages do not keep polling');f.state.visible=true;f.change();await tick();await tick();await tick();assert.equal(f.state.requests.length,4);f.state.visible=false;f.change();assert(f.timers.at(-1)!.cancelled);const count=f.state.requests.length;f.timers.at(-1)!.fn();await tick();assert.equal(f.state.requests.length,count);f.stop();
}
{
 const f=fixture();f.state.fail='peer';await tick();await tick();await tick();assert.deepEqual(Object.keys(f.state.published.at(-1)!),['first'],'An unavailable extension clears only its own stale badge');f.stop();
}
{
 let reply!:(value:StreamedBadge)=>void,signal!:AbortSignal;const published:Record<string,StreamedBadge>[]=[];
 const stop=watchExtensionBadges({ids:['old'],read:(_id,s)=>{signal=s;return new Promise(resolve=>{reply=resolve;});},publish:v=>published.push(v),visible:()=>true,visibility:()=>()=>{},schedule:()=>{throw Error('A stopped reader cannot schedule');}});
 assert.equal(signal.aborted,false);stop();assert.equal(signal.aborted,true);reply({extension:'old',text:'stale'});await tick();assert.deepEqual(published,[{}],'A disposed document cannot publish a late reply');
}
{
 const published:Record<string,StreamedBadge>[]=[];const stop=watchExtensionBadges({ids:['wanted'],read:async()=>({extension:'foreign',text:'wrong'}),publish:v=>published.push(v),visible:()=>false,visibility:()=>()=>{}});await tick();assert.deepEqual(published,[{},{}],'The source identity must match');stop();
}
{
 const f=fixture([]);await tick();assert.deepEqual(f.state.requests,[]);assert.deepEqual(f.state.published,[{}]);assert.deepEqual(f.timers,[]);f.stop();f.stop();
}
console.log('PASS streamed badge reader: serialized reads, visible-only polling, immediate document refresh, identity validation, stale-value clearing and abort/late-reply fencing.');
