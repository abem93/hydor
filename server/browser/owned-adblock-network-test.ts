import assert from 'node:assert/strict';
import {FiltersEngine} from '@ghostery/adblocker';
import {OwnedAdblockNetwork, UncertainFilterStream, type FilterPause, type FilterBlock} from './owned-adblock-network.ts';

const pixel = 'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const engine = FiltersEngine.parse('||frame-resource.generated.invalid^$domain=iframe-context.other.invalid\n||pixel.generated.invalid^$image,redirect=1x1.gif\n||ads.generated.invalid^\n||surrogate.generated.invalid^$script,redirect=noop.js\n||frame.generated.invalid^$subdocument\n||site.generated.invalid^$csp=script-src \'none\'');
engine.updateResources(JSON.stringify({scriptlets: [], redirects: [{name: 'noop.js', aliases: [], contentType: 'application/javascript', body: 'window.generatedSurrogate = true;'}, {name:'1x1.gif',aliases:[],contentType:'image/gif;base64',body:pixel}]}), 'generated');
const calls: {method: string; params: any}[] = [], blocks: FilterBlock[] = [];
let enabled = true, allowed = true, privateTab = false, failed = false;
const network = new OwnedAdblockNetwork({get engine() {return enabled ? engine : null;}, kind: () => 'tracker'});
let afterSend = (_method: string) => {};
let bodyMode = 'normal', documentId = 'first';
const session = {id: 'generated', async send(method: string, params: object = {}) {
  if (failed || (bodyMode === 'close-fails' && method === 'IO.close')) throw new Error('Generated detached frame'); calls.push({method, params});
  const reply = bodyMode === 'limit' && method === 'IO.read' ? {data:Buffer.alloc(64*1024).toString('base64'),base64Encoded:true,eof:false} : bodyMode === 'oversized' && method === 'IO.read' ? {data:Buffer.alloc(65537).toString('base64'),base64Encoded:true,eof:true} : method === 'Fetch.takeResponseBodyAsStream' ? {stream:'generated-body'} : method === 'IO.read' ? {data:'<!doctype html><p>Generated body</p>',base64Encoded:false,eof:true} : {};
  afterSend(method); return reply;
}};
const page = (frameId?:string) => ({sourceUrl:frameId==='child'?'https://iframe-context.other.invalid/':'https://site.generated.invalid/',url: 'https://site.generated.invalid/', mainFrame: 'root', private: privateTab, allowed, document:documentId});
const detach = await network.attach(session, page, block => blocks.push(block));
assert.equal(calls[0].method, 'Fetch.enable');
const request = (url: string, more: Partial<FilterPause> = {}): FilterPause => ({requestId: 'generated-request', request: {url}, resourceType: 'Script', frameId: 'root', ...more});
await network.respond(request('https://ads.generated.invalid/a.js'), session.id);
assert.equal(calls.at(-1)?.method, 'Fetch.failRequest'); assert.equal(blocks.length, 1); assert.equal(blocks[0].site, 'site.generated.invalid');
await network.respond(request('https://frame-resource.generated.invalid/a.js',{frameId:'child'}),session.id);
assert.equal(calls.at(-1)?.method,'Fetch.failRequest','Iframe domain filters use the frame source, not the top page');
assert.equal(blocks.at(-1)?.site,'site.generated.invalid','Statistics belong to the top site');
await network.respond(request('https://frame-resource.generated.invalid/a.js',{frameId:'root'}),session.id);assert.equal(calls.at(-1)?.method,'Fetch.continueRequest');

await network.respond(request('https://surrogate.generated.invalid/a.js'), session.id);
const replacement = calls.at(-1)!; assert.equal(replacement.method, 'Fetch.fulfillRequest');
assert.equal(Buffer.from(replacement.params.body, 'base64').toString(), 'window.generatedSurrogate = true;');
assert(replacement.params.responseHeaders.some((h: any) => h.name === 'Cache-Control' && h.value === 'no-store'));
await network.respond(request('https://pixel.generated.invalid/a.gif',{resourceType:'Image'}),session.id);
assert.equal(calls.at(-1)?.method,'Fetch.fulfillRequest');assert.equal(calls.at(-1)?.params.body,pixel);
assert(calls.at(-1)?.params.responseHeaders.some((h:any)=>h.name==='Content-Type'&&h.value==='image/gif'));

await network.respond(request('https://frame.generated.invalid/', {resourceType: 'Document', frameId: 'child'}), session.id);
assert.equal(calls.at(-1)?.method, 'Fetch.failRequest');
await network.respond(request('https://ads.generated.invalid/', {resourceType: 'Document'}), session.id);
assert.equal(calls.at(-1)?.method, 'Fetch.continueRequest', 'Main navigation is never an ad block');
const childResponseStart=calls.length;
await network.respond(request('https://site.generated.invalid/child', {resourceType:'Document',frameId:'child',responseStatusCode:200,responseHeaders:[{name:'Content-Security-Policy',value:"img-src 'none'"}]}),session.id);
assert.equal(calls.at(-1)?.method,'Fetch.continueResponse');assert(!calls.slice(childResponseStart).some(call=>call.method==='Fetch.takeResponseBodyAsStream'),'The shared engine only applies CSP response streaming to main-frame requests');
const original = [{name: 'Content-Security-Policy', value: 'img-src https:'}, {name: 'Set-Cookie', value: 'generated=1; Secure'}];
await network.respond(request('https://site.generated.invalid/', {resourceType: 'Document', responseStatusCode: 200, responseHeaders: original}), session.id);
const csp = calls.at(-1)!; assert.equal(csp.method, 'Fetch.fulfillRequest');
assert.equal(Buffer.from(csp.params.body, 'base64').toString(), '<!doctype html><p>Generated body</p>');
assert.deepEqual(csp.params.responseHeaders.slice(0, 2), original, 'Server CSP and other response headers remain intact');
assert(csp.params.responseHeaders.some((h: any) => h.name === 'Content-Security-Policy' && h.value.includes("script-src 'none'")));
network.configure(['generated.invalid']);
await network.respond(request('https://ads.generated.invalid/a.js'), session.id); assert.equal(calls.at(-1)?.method, 'Fetch.continueRequest', 'Site allow-list includes its subdomains');
network.configure(['ite.generated.invalid']);
await network.respond(request('https://ads.generated.invalid/a.js'), session.id); assert.equal(calls.at(-1)?.method, 'Fetch.failRequest', 'Allow-list is a domain boundary, not a text suffix');
privateTab = true; await network.respond(request('https://ads.generated.invalid/a.js'), session.id); assert.equal(blocks.at(-1)?.private, true);
enabled = false; const count = blocks.length; await network.respond(request('https://ads.generated.invalid/a.js'), session.id); assert.equal(blocks.length, count); assert.equal(calls.at(-1)?.method, 'Fetch.continueRequest');
enabled = true; allowed = false; const before = calls.length; assert.equal(await network.respond(request('https://ads.generated.invalid/a.js'), session.id), false); assert.equal(calls.length, before, 'Foreign frames remain the caller network guard responsibility');
allowed = true; failed = true; await assert.rejects(network.respond(request('https://ads.generated.invalid/a.js'), session.id)); assert.equal(blocks.length, count, 'Failed protocol decisions do not count'); failed = false;
const cleanupStart = calls.length;
afterSend = method => {if (method === 'Fetch.takeResponseBodyAsStream') allowed = false;};
await assert.rejects(network.respond(request('https://site.generated.invalid/', {resourceType:'Document',responseStatusCode:200,responseHeaders:original}), session.id));
afterSend = () => {};allowed = true;
assert(calls.slice(cleanupStart).some(c => c.method === 'IO.close' && c.params.handle === 'generated-body'), 'A created response handle closes even if ownership changes before its reply is consumed');
const response = request('https://site.generated.invalid/', {resourceType:'Document',responseStatusCode:200,responseHeaders:original});
const readRace = calls.length;
afterSend = method => {if (method === 'IO.read') documentId = 'second';};
await assert.rejects(network.respond(response, session.id)); afterSend = () => {};
assert(calls.slice(readRace).some(c => c.method === 'IO.close'));
assert(!calls.slice(readRace).some(c => c.method === 'Fetch.fulfillRequest'), 'A later document cannot receive the prior response');
bodyMode = 'oversized';const overStart = calls.length;await assert.rejects(network.respond(response,session.id));
assert(calls.slice(overStart).some(c => c.method === 'IO.close'));
bodyMode = 'close-fails';await assert.rejects(network.respond(response,session.id), UncertainFilterStream, 'Unconfirmed cleanup requires the owner to recycle its browser');
bodyMode = 'limit';for(let i=0;i<4;i++)await assert.rejects(network.respond(response,session.id),/too large/);
bodyMode = 'normal';assert.equal(await network.respond(response,session.id),true,'Four abandoned full-size responses release the aggregate buffer budget');
afterSend = method => {if(method==='Fetch.fulfillRequest')documentId='committed';};
assert.equal(await network.respond(response,session.id),true,'Successful fulfillment can naturally commit the new document');afterSend=()=>{};
const redirectStart = calls.length;await network.respond({...response,responseStatusCode:302},session.id);
assert(!calls.slice(redirectStart).some(c=>c.method==='Fetch.takeResponseBodyAsStream'),'Intermediate redirects are not committed documents');
let approved = true;const policyRace = calls.length;
afterSend = method => {if (method === 'IO.read') approved = false;};
await assert.rejects(network.respond(response,session.id,()=>approved), /approval changed/);afterSend = () => {};
assert(calls.slice(policyRace).some(call=>call.method==='IO.close'), 'Policy revocation still closes its owned response stream');
assert(!calls.slice(policyRace).some(call=>call.method==='Fetch.fulfillRequest'), 'A changed approval policy cannot receive the buffered response');

for(const change of ['disabled','site-allowed']){
 const start=calls.length;network.configure([]);enabled=true;
 afterSend=method=>{if(method==='IO.read'){if(change==='disabled')enabled=false;else network.configure(['site.generated.invalid']);}};
 try {assert.equal(await network.respond(response,session.id),true);assert.equal(calls.at(-1)?.method,'Fetch.failRequest','Changed filter policy aborts an unfulfilled buffered response');assert.equal(calls.at(-1)?.params.errorReason,'Aborted');assert(!calls.slice(start).some(call=>call.method==='Fetch.fulfillRequest'));assert.equal(calls.slice(start).filter(call=>call.method==='IO.close').length,1);}
 finally {afterSend=()=>{};enabled=true;network.configure([]);}
}
bodyMode='close-fails';afterSend=method=>{if(method==='IO.read')enabled=false;};await assert.rejects(network.respond(response,session.id),UncertainFilterStream,'Unknown cleanup cannot become a known policy cancellation');afterSend=()=>{};enabled=true;bodyMode='normal';
network.configure(['unrelated.generated.invalid']);afterSend=method=>{if(method==='IO.read')network.configure(['unrelated.generated.invalid']);};assert.equal(await network.respond(response,session.id),true);assert.equal(calls.at(-1)?.method,'Fetch.fulfillRequest','Unchanged allowances do not retire a buffered response');afterSend=()=>{};network.configure([]);
detach(); assert.equal(network.has(session.id), false); assert.equal(await network.respond(request('https://ads.generated.invalid/a.js'), session.id), false);
console.log('Owned filter responder: real rules, surrogate bytes/no-cache, CSP preservation, top/subframe distinction, allowed sites, privacy marker and closed-frame refusal passed. Caller policy and browser integration are separate.');

{
 let began!:()=>void,release!:()=>void;const started=new Promise<void>(resolve=>{began=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),trace:string[]=[];
 const retiring=new OwnedAdblockNetwork({engine,kind:()=> 'ad'}),session={id:'unknown-acquisition',async send(method:string){trace.push(method);if(method==='Fetch.takeResponseBodyAsStream'){began();await gate;throw Error('Generated unconfirmed acquisition');}return {};}};
 await retiring.attach(session,()=>({url:'https://site.generated.invalid/',sourceUrl:'https://site.generated.invalid/',mainFrame:'root',private:false,allowed:true}),()=>{});
 const reading=retiring.respond(response,session.id);await started;const closing=retiring.retire([session.id]);release();const results=await Promise.allSettled([reading,closing]);assert.equal(results.every(result=>result.status==='rejected'),true,'Unconfirmed stream acquisition remains uncertain during retirement');assert(!trace.includes('Fetch.failRequest'),'An unconfirmed acquired handle cannot be treated as cleaned up');
}

for(const mode of ['reading','late-acquisition','close-fails']){
 let began!:()=>void,release!:()=>void;const started=new Promise<void>(resolve=>{began=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),trace:string[]=[];
 const retiring=new OwnedAdblockNetwork({engine,kind:()=> 'ad'}),session={id:'retirement-'+mode,async send(method:string){trace.push(method);if(method==='Fetch.takeResponseBodyAsStream'){if(mode==='late-acquisition'){began();await gate;}return {stream:'owned-retiring-stream'};}if(method==='IO.read'){began();await gate;return {data:'generated',eof:true};}if(method==='IO.close'){release();if(mode==='close-fails')throw Error('Generated cleanup failure');}return {};}};
 const off=await retiring.attach(session,()=>({url:'https://site.generated.invalid/',sourceUrl:'https://site.generated.invalid/',mainFrame:'root',private:false,allowed:true}),()=>{});
 const reading=retiring.respond(response,session.id);await started;const closing=retiring.retire([session.id]);if(mode==='late-acquisition')release();const results=await Promise.allSettled([reading,closing]);
 if(mode==='close-fails'){assert(results.every(result=>result.status==='rejected'&&result.reason instanceof UncertainFilterStream));assert(!trace.includes('Fetch.failRequest'));}
 else {assert(results.every(result=>result.status==='fulfilled'));assert.equal(trace.filter(method=>method==='IO.close').length,1);assert.equal(trace.filter(method=>method==='Fetch.failRequest').length,1);assert(!trace.includes('Fetch.fulfillRequest'));assert.equal(await retiring.respond(request('https://ads.generated.invalid/'),session.id,()=>false),true,'New work on a retiring session is denied, never granted');assert.equal(trace.at(-1),'Fetch.failRequest');}
 off();assert(!retiring.has(session.id));
}

for(const mode of ['confirmed','revoked','unconfirmed']){
 let began!:()=>void,release!:()=>void,admit=true;const started=new Promise<void>(resolve=>{began=resolve;}),gate=new Promise<void>(resolve=>{release=resolve;}),trace:string[]=[];
 const retiring=new OwnedAdblockNetwork({engine,kind:()=> 'ad'}),session={id:'completion-'+mode,async send(method:string){trace.push(method);if(method==='Fetch.takeResponseBodyAsStream')return {stream:'completion-stream'};if(method==='IO.read')return {data:'generated',eof:true};if(method==='Fetch.fulfillRequest'){began();await gate;if(mode==='unconfirmed')throw Error('Generated unconfirmed fulfillment');}return {};}};
 await retiring.attach(session,()=>({url:'https://site.generated.invalid/',sourceUrl:'https://site.generated.invalid/',mainFrame:'root',private:false,allowed:true}),()=>{});
 const reading=retiring.respond(response,session.id,()=>admit,()=>mode!=='revoked');await started;admit=false;const closing=retiring.retire([session.id]);release();const results=await Promise.allSettled([reading,closing]);assert(results.every(result=>result.status===(mode==='confirmed'?'fulfilled':'rejected')));assert.equal(trace.filter(method=>method==='Fetch.fulfillRequest').length,1);assert.equal(trace.filter(method=>method==='IO.close').length,1);assert(!trace.includes('Fetch.failRequest'),'A possibly fulfilled request is never answered again');
}

for(const mode of ['canceled','retiring-canceled','other-request','not-canceled','other-error','other-type','unknown-close','unknown-acquisition','committing']){
 const trace:string[]=[];let retirement:Promise<void>|undefined;let nativeFailure:((params:any)=>void)|undefined,unsubscribed=0;
 const responder=new OwnedAdblockNetwork({engine,kind:()=> 'ad'});
 const emit=()=>nativeFailure!({requestId:mode==='other-request'?'other-network':'owned-network',canceled:mode!=='not-canceled',errorText:mode==='other-error'?'net::ERR_FAILED':'net::ERR_ABORTED',type:mode==='other-type'?'Script':'Document'});
 const native={id:'native-cancel-'+mode,on(method:string,fn:(params:any)=>void){assert.equal(method,'Network.loadingFailed');nativeFailure=fn;return()=>{unsubscribed++;};},async send(method:string){trace.push(method);
   if(method==='Fetch.takeResponseBodyAsStream'){if(mode==='unknown-acquisition'){emit();throw Error('Generated unknown acquisition');}return {stream:'native-cancel-stream'};}
   if(method==='IO.read'){if(mode!=='committing')emit();if(mode==='retiring-canceled')retirement=responder.retire([native.id]);return {data:'generated',eof:true};}
   if(method==='IO.close'&&mode==='unknown-close')throw Error('Generated unconfirmed close');
   if(method==='Fetch.fulfillRequest'&&mode==='committing'){emit();throw Error('Generated unconfirmed fulfillment');}return {};
 }};
 const off=await responder.attach(native,()=>({url:'https://site.generated.invalid/',sourceUrl:'https://site.generated.invalid/',mainFrame:'root',private:false,allowed:true}),()=>{});
 const reading=responder.respond({...response,networkId:'owned-network'},native.id);
 if(['unknown-close','unknown-acquisition','committing'].includes(mode))await assert.rejects(reading);else assert.equal(await reading,true);
 if(retirement)await retirement;
 assert.equal(trace.includes('Fetch.fulfillRequest'),['other-request','not-canceled','other-error','other-type','committing'].includes(mode));
 assert(!trace.includes('Fetch.failRequest'),'A native terminal request is never answered twice');
 assert.equal(trace.filter(method=>method==='IO.close').length,mode==='unknown-acquisition'?0:1);off();assert.equal(unsubscribed,1);
}
