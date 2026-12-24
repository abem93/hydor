// Executes the real native preload with generated replies; no app, OS preferences or network.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const origin='http://127.0.0.1:41415';
const source=fs.readFileSync('tauri-client/src-tauri/src/desktop-bridge.js','utf8').replace('__OWNED_ORIGIN__',origin).replace('__OWNED_PAGES__',fs.readFileSync('tauri-client/native/owned-pages.json','utf8'));
interface Bridge {defaultBrowser?:{state():Promise<unknown>;make():Promise<unknown>};onOpenLink?:(fn:(url:string)=>void)=>()=>void;}
const flush=()=>new Promise<void>(resolve=>setImmediate(resolve));
function fixture(pathname='/settings',foreign=false,frame=false){
 const calls:{name:string;args:unknown}[]=[],events=new Map<string,((event:unknown)=>void)[]>();
 const location={origin:foreign?'https://elsewhere.invalid':origin,pathname};let links:unknown=['http://127.0.0.1:41416/first','http://127.0.0.1:41416/second'];let held:((value:unknown)=>void)|undefined;
 const page:{top:unknown;addEventListener(name:string,fn:(event:unknown)=>void):void;__TAURI_INTERNALS__:{invoke(name:string,args:unknown):Promise<unknown>};hydorDesktop?:Bridge}={top:null,addEventListener(name,fn){events.set(name,[...events.get(name)??[],fn]);},__TAURI_INTERNALS__:{invoke(name,args){calls.push({name,args});if(name==='take_open_links'){const value=links;links=[];return held?new Promise(resolve=>{held=resolve;}):Promise.resolve(value);}return Promise.resolve({state:'no',can:true,how:'dialog'});}}};
 page.top=frame?{}:page;vm.runInNewContext(source,{window:page,location,setInterval,clearInterval});
 return {page,location,calls,events,setLinks:(value:unknown)=>{links=value;},hold:()=>{held=()=>{};},release:(value:unknown)=>{held?.(value);held=undefined;}};
}
const f=fixture(),bridge=f.page.hydorDesktop!;assert.equal(typeof bridge.defaultBrowser,'object');assert(Object.isFrozen(bridge.defaultBrowser));
await bridge.defaultBrowser!.state();await bridge.defaultBrowser!.make();assert.equal(JSON.stringify(f.calls),JSON.stringify([{name:'browser_defaults',args:{op:'state'}},{name:'browser_defaults',args:{op:'make'}}]),'Only fixed state and make operations cross IPC');
const received:string[]=[],off=bridge.onOpenLink!(url=>received.push(url));await flush();assert.deepEqual(received,['http://127.0.0.1:41416/first','http://127.0.0.1:41416/second']);
f.setLinks(['http://127.0.0.1:41416/third',null,12]);for(const fn of f.events.get('__hydorOpenLinks')??[])fn({});await flush();assert.equal(received.at(-1),'http://127.0.0.1:41416/third');assert.equal(received.length,3,'Malformed native values are never delivered as links');off();
f.setLinks(['http://127.0.0.1:41416/not-listening']);const before=f.calls.length;for(const fn of f.events.get('__hydorOpenLinks')??[])fn({});await flush();assert.equal(f.calls.length,before,'An unsubscribed page does not consume queued links');
const captured=bridge.defaultBrowser!;
for(const pathname of ['/m/remote/settings','/p/shared','/api/files/raw']){f.location.pathname=pathname;assert.equal(bridge.defaultBrowser,undefined);assert.equal(bridge.onOpenLink,undefined);await assert.rejects(captured.state(),/another machine or shared context/);await assert.rejects(captured.make(),/another machine or shared context/);}
f.location.pathname='/settings';f.location.origin='https://elsewhere.invalid';await assert.rejects(captured.state(),/another machine or shared context/);
for(const denied of [fixture('/m/remote/settings'),fixture('/settings',true),fixture('/settings',false,true)])assert.equal(denied.page.hydorDesktop,undefined);
const stale=fixture();stale.hold();const later:string[]=[];stale.page.hydorDesktop!.onOpenLink!(url=>later.push(url));stale.location.pathname='/m/remote/settings';stale.release(['http://127.0.0.1:41416/stale']);await flush();assert.deepEqual(later,[],'A reply arriving after an owned-page context change is not delivered');
console.log('PASS browser choice and incoming preload: fixed operations, ordered generated delivery, unsubscribe, stale replies and foreign/shared/frame refusal.');
