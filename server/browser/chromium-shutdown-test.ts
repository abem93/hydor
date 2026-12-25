// Generated protocol/process lifecycle: closing CDP must not interrupt a normal profile flush.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {config} from '../config.ts';
import {Chromium,openBrowsers} from './session.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'),'Use generated private data');assert.equal(openBrowsers().length,0);
fs.mkdirSync(config.dataDir,{recursive:true});const root=fs.mkdtempSync(path.join(config.dataDir,'generated-profile-shutdown-'));
function fixture(name:string){
 let alive=true,closed=false,killed=0,protocolClosed=false,timer:ReturnType<typeof setTimeout>|undefined;
 const file=path.join(root,name),exitListeners:(()=>void)[]=[],closeListeners:(()=>void)[]=[];
 let finish!:()=>void;const stopped=new Promise<void>(resolve=>{finish=resolve;});
 const exit=()=>{if(!alive)return;alive=false;for(const listener of exitListeners)listener();finish();};
 const cdp={onClose:(listener:()=>void)=>closeListeners.push(listener),close:()=>{if(protocolClosed)return;protocolClosed=true;for(const listener of closeListeners)listener();},send:async(method:string)=>{assert.equal(method,'Browser.close');timer=setTimeout(()=>{fs.writeFileSync(file,'Generated saved state');exit();},700);queueMicrotask(()=>cdp.close());return {};}};
 const proc={pid:undefined,on:(event:string,listener:()=>void)=>{assert.equal(event,'exit');exitListeners.push(listener);},kill:()=>{if(alive){killed++;if(timer)clearTimeout(timer);exit();}return true;}};
 const browser=Reflect.construct(Chromium,['generated-'+name,{path:'/generated/browser',source:'system',label:'Generated browser'},root,proc,cdp,{close:()=>{closed=true;}},null,stopped,true]) as Chromium;
 return {browser,file,get killed(){return killed;},get alive(){return alive;},get proxyClosed(){return closed;}};
}
try{
 const normal=fixture('normal');await normal.browser.close();assert.equal(fs.readFileSync(normal.file,'utf8'),'Generated saved state','Normal shutdown lets a profile finish writing after protocol closure');assert.equal(normal.killed,0,'Normal profile flush is not interrupted');assert(!normal.alive&&normal.proxyClosed);
 const security=fixture('security');await Reflect.apply(security.browser.close,security.browser,[true]);assert(!fs.existsSync(security.file),'A security stop never waits for profile code to continue');assert.equal(security.killed,1);assert(!security.alive&&security.proxyClosed);
 console.log('PASS normal profile flush after protocol closure and immediate security shutdown with generated process/protocol only.');
}finally{fs.rmSync(root,{recursive:true,force:true});}
