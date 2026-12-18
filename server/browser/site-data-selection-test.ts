import assert from 'node:assert/strict';
import {clearOwnedSite} from './owned-site-data.ts';
import type {CdpSession} from './cdp.ts';
import {ruleFor} from '../guide/api.ts';
let opaque=false,stale=false;const calls:{method:string;params:any}[]=[];
const frame={id:'generated-frame',loaderId:'generated-loader',url:'https://alice.github.io/path'};
const session={send:async(method:string,params:object)=>{
 calls.push({method,params});
 if(method==='Page.getFrameTree')return{frameTree:{frame:{...frame}}};
 if(method==='Target.getTargetInfo')return{targetInfo:{type:'page',targetId:'generated-target',browserContextId:'generated-private-context'}};
 return{};
},cdp:{send:async(method:string,params:object)=>{
 calls.push({method,params});if(stale)frame.loaderId='replaced-document';
 return{cookies:[{name:'generated-alice',domain:'.alice.github.io',path:'/',value:'not-returned',partitionKeyOpaque:opaque},{name:'generated-alice-sub',domain:'sub.alice.github.io',path:'/path',partitionKey:{topLevelSite:'https://alice.github.io',hasCrossSiteAncestor:false}},{name:'generated-bob',domain:'.bob.github.io',path:'/'},{name:'generated-suffix',domain:'.github.io',path:'/'}]};
}}} as unknown as CdpSession;
assert.deepEqual(await clearOwnedSite(session,frame.url,()=>{}),{cleared:true,site:'alice.github.io'});
assert.deepEqual(calls.find(c=>c.method==='Storage.getCookies')?.params,{browserContextId:'generated-private-context'});
const deleted=calls.filter(c=>c.method==='Network.deleteCookies');assert.deepEqual(deleted.map(c=>c.params.name),['generated-alice','generated-alice-sub']);assert(deleted.every(c=>!('value' in c.params)));assert(deleted[1].params.partitionKey);
assert(calls.filter(c=>c.method==='Storage.clearDataForOrigin').every(c=>new URL(c.params.origin).hostname==='alice.github.io'));
for(const invalid of ['https://github.io/','file:///generated','https://co.uk/']){calls.length=0;await assert.rejects(clearOwnedSite(session,invalid,()=>{}));assert.equal(calls.length,0);}
for(const mode of ['opaque','stale']){calls.length=0;opaque=mode==='opaque';stale=mode==='stale';frame.loaderId='generated-loader';await assert.rejects(clearOwnedSite(session,frame.url,()=>{}));assert(!calls.some(c=>c.method==='Network.deleteCookies'||c.method==='Storage.clearDataForOrigin'),'Refuse before any mutation: '+mode);}
assert.equal(ruleFor('POST','/api/browser/browsing/tabs/generated/clear-site')?.level,'refuse');
console.log('PASS tenant selection, opaque-partition refusal, explicit context enumeration, pre-write document fence and agent route refusal.');
