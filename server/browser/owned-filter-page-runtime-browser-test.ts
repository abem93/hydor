// Actual DOM component proof. Native document authority and host feature transport are separate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {once} from 'node:events';
import {FiltersEngine, Request} from '@ghostery/adblocker';
import {APP_ROOT} from '../config.ts';
import {startFrameRuntime} from '../../desktop/adblock-frame-runtime.cjs';
import {cosmeticsFor} from '../../desktop/adblock-cosmetics.cjs';
import {CONFIG} from '../../desktop/adblock-build.cjs';
import {CdpSession} from './cdp.ts';
import {launchOwnedBrowser} from './owned-engine.ts';
import {pickRunnableChrome} from './chrome.ts';
assert(process.env.HYDOR_ISOLATED==='1'&&process.env.DATA_DIR?.startsWith('/tmp/'));
const proofRoot=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-page-filter-runtime-proof-'));
const selectorCode=fs.readFileSync(path.join(APP_ROOT,'node_modules/@ghostery/adblocker-extended-selectors/dist/adblocker.umd.min.js'),'utf8');
const site=http.createServer((_req,res)=>{
  res.setHeader('content-type','text/html');res.setHeader('cache-control','no-store');
  res.setHeader('content-security-policy',"script-src 'nonce-generated' 'strict-dynamic'; require-trusted-types-for 'script'");
  res.end('<!doctype html><div id="generic" class="runtime-generic">Generic</div><div id="procedural" class="runtime-procedural">Sponsored content</div><div id="removed" class="runtime-remove">Remove this</div>');
});
site.listen(0,'127.0.0.1');await once(site,'listening');
const origin='http://127.0.0.1:'+(site.address()as import('node:net').AddressInfo).port;
const engine=FiltersEngine.parse('##.runtime-generic\n##.runtime-later\n127.0.0.1##div.runtime-procedural:has-text(Sponsored)\n127.0.0.1##.runtime-remove:remove()',CONFIG);
const request=Request.fromRawDetails({url:origin+'/',type:'main_frame'}),page={url:request.url,hostname:request.hostname,domain:request.domain};
const first=cosmeticsFor(engine,{...page,getBaseRules:true,getInjectionRules:true,getRulesFromHostname:true,getRulesFromDOM:false});
const featureReply=cosmeticsFor(engine,{...page,classes:['runtime-generic','runtime-later'],getBaseRules:false,getInjectionRules:false,getRulesFromHostname:false,getRulesFromDOM:true});
assert(first.extended.length>=2);assert.match(featureReply.styles,/runtime-generic/);
let launched:Awaited<ReturnType<typeof launchOwnedBrowser>>|undefined;
const cases:Record<string,unknown>[]=[];
try{
  const chrome=pickRunnableChrome('');assert(chrome);launched=await launchOwnedBrowser(chrome,{profile:'page-filter-runtime-test',headless:true});
  assert(launched.cdp&&launched.wsUrl==='');assert(launched.proc.spawnargs.includes('--use-mock-keychain'));assert(!launched.proc.spawnargs.includes('--no-sandbox'));
  const cdp=launched.cdp;
  for(const privateMode of [false,true]){
    const context=privateMode?(await cdp.send('Target.createBrowserContext')).browserContextId:undefined;
    const target=await cdp.send('Target.createTarget',{url:'about:blank',...(context?{browserContextId:context}:{})});
    const attached=await cdp.send('Target.attachToTarget',{targetId:target.targetId,flatten:true}),session=new CdpSession(cdp,attached.sessionId);
    await session.send('Runtime.enable');await session.send('Page.enable');await session.send('Page.navigate',{url:origin+'/'});
    const main=async(expression:string)=>(await session.send('Runtime.evaluate',{expression,returnByValue:true})).result.value;
    for(let i=0;await main('document.readyState')!=='complete';i++){assert(i<150);await new Promise(resolve=>setTimeout(resolve,20));}
    const frame=(await session.send('Page.getFrameTree')).frameTree.frame.id;
    const world=(await session.send('Page.createIsolatedWorld',{frameId:frame,worldName:'hydor-generated-page-runtime'})).executionContextId;
    const evaluate=async(expression:string)=>{
      const reply=await session.send('Runtime.evaluate',{contextId:world,expression,returnByValue:true,awaitPromise:true});
      assert(!reply.exceptionDetails,JSON.stringify(reply.exceptionDetails));return reply.result.value;
    };
    const waitFor=async(expression:string)=>{for(let i=0;i<150;i++){if(await evaluate(expression))return;await new Promise(resolve=>setTimeout(resolve,20));}assert.fail('Generated runtime condition failed: '+expression);};
    await evaluate(`(()=>{
      const module={exports:{}},exports=module.exports;${selectorCode};const selectors=module.exports;
      const first=${JSON.stringify(first)},reply=${JSON.stringify(featureReply)};globalThis.componentCalls=[];globalThis.componentStyles=[];
      const insertCSS=text=>{componentStyles.push(text);const style=document.createElement('style');style.textContent=text;document.head.append(style);};
      insertCSS(first.styles);
      globalThis.componentRuntime=(${startFrameRuntime.toString()})({first:{extended:first.extended,observe:true},selectors,insertCSS,features:async values=>{componentCalls.push(values);return reply;}});
      return true;
    })()`);
    await waitFor(`getComputedStyle(document.getElementById('generic')).display==='none'&&getComputedStyle(document.getElementById('procedural')).display==='none'&&!document.getElementById('removed')`);
    assert.equal(await main('typeof componentRuntime'),'undefined','The page cannot access the isolated runtime');
    await main(`(()=>{const later=document.createElement('div');later.id='later';later.className='runtime-later';later.textContent='Later';document.body.append(later);const procedural=document.createElement('div');procedural.id='later-procedural';procedural.className='runtime-procedural';procedural.textContent='Sponsored later';document.body.append(procedural);})()`);
    await waitFor(`getComputedStyle(document.getElementById('later')).display==='none'&&getComputedStyle(document.getElementById('later-procedural')).display==='none'&&componentCalls.some(call=>call.ids.includes('later'))`);
    await evaluate('componentRuntime.stop();componentRuntime.stop();true');
    const before=await evaluate('componentCalls.length');
    await main(`(()=>{const later=document.createElement('div');later.id='after-stop';later.className='runtime-procedural';later.textContent='Sponsored after stop';document.body.append(later);})()`);
    await new Promise(resolve=>setTimeout(resolve,300));
    assert.equal(await evaluate('componentCalls.length'),before);
    assert.equal(await evaluate(`getComputedStyle(document.getElementById('after-stop')).display`),'block','A retired runtime cannot perform later procedural effects');
    await evaluate(`globalThis.componentPendingRuntime=(${startFrameRuntime.toString()})({first:{extended:[],observe:false},selectors:null,insertCSS:text=>componentStyles.push(text),features:()=>new Promise(resolve=>{globalThis.componentResolve=resolve;})});true`);
    await waitFor('typeof componentResolve==="function"');
    const styles=await evaluate('componentStyles.length');
    await evaluate('componentPendingRuntime.stop();componentResolve({styles:"body{--generated-late:yes}"});true');
    await new Promise(resolve=>setTimeout(resolve,20));assert.equal(await evaluate('componentStyles.length'),styles,'Retirement ignores an in-flight feature reply');
    cases.push({privateMode,realSelectorEvaluator:true,initialProceduralHideAndRemove:true,mutationFeaturesAndProceduralEffects:true,isolatedFromPage:true,stopPreventsLaterEffects:true,lateReplyIgnored:true});
    await cdp.send('Target.closeTarget',{targetId:target.targetId});if(context)await cdp.send('Target.disposeBrowserContext',{browserContextId:context});
  }
  fs.writeFileSync(path.join(proofRoot,'proof.json'),JSON.stringify({browser:await cdp.send('Browser.getVersion'),generatedDataOnly:true,realKeychainUsed:false,componentOnly:true,hostFeatureTransportConnected:false,USERStyleOriginAcceptance:false,cases},null,2));
  console.log('Proof: '+path.join(proofRoot,'proof.json'));
  console.log('PASS shared page runtime in real normal/private isolated worlds: procedural hide/removal, generic and mutation feature flow, page isolation, retired observer and late-reply rejection. Native host transport remains separate.');
}finally{
  if(launched){const proc=launched.proc,stopped=proc.exitCode!==null||proc.signalCode!==null?Promise.resolve():once(proc,'exit');await launched.cdp?.send('Browser.close',{},undefined,1000).catch(()=>{});const timer=setTimeout(()=>proc.kill('SIGKILL'),5000);await stopped;clearTimeout(timer);}
  site.closeAllConnections();await new Promise<void>(resolve=>site.close(()=>resolve()));
}
