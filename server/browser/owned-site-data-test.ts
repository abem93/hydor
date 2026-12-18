// Real Chromium, generated loopback page and private profile only; no external sites or saved user data.
import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {CdpSession} from './cdp.ts';
import {clearOwnedSite} from './owned-site-data.ts';
const result=await withPage('site-data',{'/':'<title>Generated site data</title>'},async tab=>{
  assert(tab.session);const normal=tab.session,cdp=normal.cdp;
  const {browserContextId}=await cdp.send('Target.createBrowserContext');
  try {
    const {targetId}=await cdp.send('Target.createTarget',{url:'about:blank',browserContextId});
    const {sessionId}=await cdp.send('Target.attachToTarget',{targetId,flatten:true});
    const privatePage=new CdpSession(cdp,sessionId);
    await privatePage.send('Page.enable');await privatePage.send('Page.navigate',{url:tab.url});
    const evaluate=async(s:CdpSession,expression:string)=>{const r=await s.send('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
    for(let i=0;;i++){if(await evaluate(privatePage,`location.href===${JSON.stringify(tab.url)}&&document.readyState==='complete'`).catch(()=>false))break;assert(i<100);await new Promise(r=>setTimeout(r,25));}
    for(const [s,tag] of [[normal,'normal'],[privatePage,'private']] as const){
      await s.send('Network.setCookie',{name:'generated_site',value:tag,url:tab.url,httpOnly:true});
      await s.send('Network.setCookie',{name:'generated_peer',value:tag,url:'http://localhost/'});
      await evaluate(s,`localStorage.setItem('generated_site',${JSON.stringify(tag)})`);
    }
    const cookie=async(s:CdpSession,name:string)=>{const info=(await s.send('Target.getTargetInfo')).targetInfo;return (await cdp.send('Storage.getCookies',info.browserContextId?{browserContextId:info.browserContextId}:{})).cookies.find((c:any)=>c.name===name)?.value;};
    assert.equal(await cookie(normal,'generated_site'),'normal');assert.equal(await cookie(privatePage,'generated_site'),'private');
    await assert.rejects(clearOwnedSite(normal,tab.url+'changed',()=>{}),/tab changed/);
    assert.equal(await cookie(normal,'generated_site'),'normal','Changed document is refused before mutation');
    await assert.rejects(clearOwnedSite(normal,tab.url,()=>{throw Error('authority changed');}),/authority changed/);
    assert.equal(await cookie(normal,'generated_site'),'normal','Ownership loss is refused before mutation');
    assert.deepEqual(await clearOwnedSite(normal,tab.url,()=>{}),{cleared:true,site:'127.0.0.1'});
    assert.equal(await cookie(normal,'generated_site'),undefined,'Selected normal site HTTP-only cookie removed');
    assert.equal(await evaluate(normal,"localStorage.getItem('generated_site')"),null,'Selected origin storage removed');
    assert.equal(await cookie(normal,'generated_peer'),'normal','Other normal host cookie retained');
    assert.equal(await cookie(privatePage,'generated_site'),'private','Same site private cookie retained');
    assert.equal(await evaluate(privatePage,"localStorage.getItem('generated_site')"),'private','Private origin storage retained');
    await normal.send('Network.setCookie',{name:'generated_site',value:'normal-restored',url:tab.url,httpOnly:true});
    await evaluate(normal,"localStorage.setItem('generated_site','normal-restored')");
    await clearOwnedSite(privatePage,tab.url,()=>{});
    assert.equal(await cookie(privatePage,'generated_site'),undefined,'Selected private site cookie removed');
    assert.equal(await evaluate(privatePage,"localStorage.getItem('generated_site')"),null,'Selected private origin storage removed');
    assert.equal(await cookie(privatePage,'generated_peer'),'private','Other private host cookie retained');
    assert.equal(await cookie(normal,'generated_site'),'normal-restored','Private deletion keeps normal sign-in');
    assert.equal(await evaluate(normal,"localStorage.getItem('generated_site')"),'normal-restored','Private deletion keeps normal storage');
  } finally {await cdp.send('Target.disposeBrowserContext',{browserContextId});}
});
assert.notEqual(result,null,'Real Chromium is required for site-data acceptance');
console.log('PASS target-context site deletion: HTTP-only cookies, local storage, normal/private isolation, peer host retention and pre-mutation fences.');
