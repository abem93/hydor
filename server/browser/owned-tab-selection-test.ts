// Generated selection fixture. No Chromium, OS window or user data is opened.
import assert from 'node:assert/strict';
import {SessionBrowser,type Chromium} from './session.ts';
import type {Tab} from './tab.ts';
import {BROWSING_KEY} from '../../shared/browser.ts';
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
function fixture(){
 const state={owned:true,hold:false,calls:[]as string[],release:undefined as undefined|(()=>void)};
 const chromium={get ownedZoom(){return state.owned;},cdp:{async send(method:string,params:{targetId:string}){assert.equal(method,'Target.activateTarget');state.calls.push(params.targetId);if(state.hold){state.hold=false;await new Promise<void>(resolve=>{state.release=resolve;});}return{};}}}as unknown as Chromium;
 const browser=new SessionBrowser(BROWSING_KEY,'/tmp',chromium,'');browser.driver='user';const a={targetId:'first',closed:false,asleep:false,owner:browser}as unknown as Tab,b={targetId:'peer',closed:false,asleep:false,owner:browser}as unknown as Tab;browser.tabs=[a,b];return{state,browser,a,b};
}
{
 const f=fixture();await f.browser.select(f.a);assert.equal(f.browser.active,f.a);assert.deepEqual(f.state.calls,['first']);await f.browser.select(f.b);assert.equal(f.browser.active,f.b);assert.deepEqual(f.state.calls,['first','peer']);
}
{
 const f=fixture();f.state.hold=true;const first=f.browser.select(f.a);await tick();const obsolete=f.browser.select(f.a),latest=f.browser.select(f.b);assert.deepEqual(f.state.calls,['first']);assert.equal(f.browser.active,f.b);f.state.release!();await Promise.all([first,obsolete,latest]);assert.deepEqual(f.state.calls,['first','peer'],'Superseded queued selections cannot steal the final focus');await f.browser.settleSelection();
}
for(const reason of ['other-engine','agent-control','sleeping','closed-browser','session']){
 const f=fixture();if(reason==='other-engine')f.state.owned=false;if(reason==='agent-control')f.browser.driver='agent';if(reason==='sleeping'){f.a.asleep=true;f.browser.wake=async()=>{};}if(reason==='closed-browser')f.browser.closed=true;
 if(reason==='session')Object.defineProperty(f.browser,'key',{value:'claude:generated'});
 await f.browser.select(f.a);assert.deepEqual(f.state.calls,[],reason+' gets no personal-browser native selection');
}
{
 const f=fixture();f.state.hold=true;const first=f.browser.select(f.a);await tick();const pending=f.browser.select(f.b);f.browser.setActive(f.a);f.state.release!();await Promise.all([first,pending]);assert.deepEqual(f.state.calls,['first'],'Internal owner changes invalidate queued focus');
}
console.log('PASS owned tab selection: user-requested native activation, queued selection coalescing and no agent/shared/closed privilege.');
