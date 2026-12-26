// Executes the actual native preload with generated replies. No native permission or UI acceptance.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const origin='http://127.0.0.1:41415';
const source=fs.readFileSync('tauri-client/src-tauri/src/desktop-bridge.js','utf8').replace('__OWNED_ORIGIN__',origin).replace('__OWNED_PAGES__',fs.readFileSync('tauri-client/native/owned-pages.json','utf8'));
function fixture(path='/browser',foreign=false,frame=false){
 const calls:any[]=[],location={origin:foreign?'https://foreign.invalid':origin,pathname:path};let release:((value:any)=>void)|undefined,hold=false;
 const window:any={addEventListener(){},__TAURI_INTERNALS__:{invoke(name:string,args:any){calls.push({name,args});if(hold)return new Promise(resolve=>{release=resolve;});return Promise.resolve(args.op==='page'?{page:{ads:1,trackers:2}}:args.op==='stats'?{stats:{total:{ads:3,trackers:4}}}:{ok:true});}}};window.top=frame?{}:window;
 vm.runInNewContext(source,{window,location,setInterval,clearInterval});return{window,location,calls,hold(){hold=true;},release(value:any){release?.(value);}};
}
const f=fixture(),bridge=f.window.hydorDesktop.browserFiltering;assert(Object.isFrozen(bridge));assert.equal(f.window.hydorDesktop.browser,undefined,'Filtering does not advertise Electron native page-view methods');
assert.equal((await bridge.adblockPage('generated-target')).ads,1);assert.equal((await bridge.adblockStats()).total.ads,3);assert.equal(await bridge.adblockReset(),true);assert.equal(await bridge.adblockUpdate(),true);
assert.equal(JSON.stringify(f.calls),JSON.stringify([{name:'filtering_action',args:{op:'page',fields:{target:'generated-target'}}},{name:'filtering_action',args:{op:'stats',fields:{}}},{name:'filtering_action',args:{op:'reset',fields:{}}},{name:'filtering_action',args:{op:'update',fields:{}}}]));
f.location.pathname='/settings';assert(f.window.hydorDesktop.browserFiltering);await assert.rejects(bridge.adblockPage('generated-target'));assert.equal((await bridge.adblockStats()).total.ads,3);
for(const path of ['/','/m/remote/browser','/p/shared','/api/files/raw']){f.location.pathname=path;assert.equal(f.window.hydorDesktop.browserFiltering,undefined);for(const method of ['adblockStats','adblockReset','adblockUpdate'])await assert.rejects(bridge[method]());}
for(const denied of [fixture('/browser',true),fixture('/browser',false,true)])assert.equal(denied.window.hydorDesktop,undefined);
const stale=fixture(),captured=stale.window.hydorDesktop.browserFiltering;stale.hold();const pending=captured.adblockPage('generated-target');stale.location.pathname='/settings';stale.release({page:{ads:99}});await assert.rejects(pending,/changed/);
console.log('PASS owned filtering preload: four fixed operations, no native page-view advertisement, Browser/Settings scope, forwarded/shared/frame/foreign refusal and stale reply rejection.');
