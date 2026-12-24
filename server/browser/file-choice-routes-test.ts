import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import { HttpError } from '../auth.ts';
import { internalHeaders } from '../internal.ts';
import { ruleFor } from '../guide/api.ts';
import type { SessionBrowser } from './session.ts';
import { fileChoiceRoutes } from './file-choice-routes.ts';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'browser-file-routes-test-'));
const app=Fastify();app.addContentTypeParser('application/octet-stream',(_req,payload,done)=>done(null,payload));
app.setErrorHandler((error,_req,reply)=>{const err=error as {status?:number;statusCode?:number;message:string};reply.code(err.status??err.statusCode??500).send({error:err.message});});
let current='generated-choice',live=true;
const attached:{name:string;text:string}[][]=[];
const browser={closed:false,driver:'user',takeovers:1,chromium:{native:false},tabs:[] as any[]};
const tab={targetId:'one',owner:browser,closed:false,asleep:false,navigating:false,captureFileChoice(id:unknown){if(id!==current||!current)throw new HttpError(409,'changed');const expected=current;return {multiple:true,directory:false,valid(){if(current!==expected)throw new HttpError(409,'changed');},alive:()=>live,async attach(files:string[],valid:()=>void){valid();attached.push(files.map(file=>({name:path.basename(file),text:fs.readFileSync(file,'utf8')})));current='';}};},dismissFileChoice(id:unknown){if(id!==current)throw new HttpError(409,'changed');current='';}};
browser.tabs.push(tab);let mapped=browser;
fileChoiceRoutes(app,req=>(req.params as {key:string}).key,key=>key==='session'?mapped as unknown as SessionBrowser:undefined,()=>path.join(root,'private'));
const call=(body:object,key='session')=>app.inject({method:'POST',url:'/api/browser/sessions/'+key+'/files',payload:body});
const choose=(op:string,extra:object={})=>call({op,target:'one',request:current,...extra});
const piece=(token:string,body:string,extra:object={})=>app.inject({method:'PUT',url:'/api/browser/sessions/session/files/'+token+'?'+new URLSearchParams({target:'one',request:current,index:'0',offset:'0',...extra}),headers:{'content-type':'application/octet-stream'},payload:Buffer.from(body)});
try{
 for(const method of ['POST','PUT','DELETE'])for(const suffix of ['/files','/files/generated-token'])assert.equal(ruleFor(method,'/api/browser/sessions/session'+suffix).level,'refuse');
 assert.equal((await choose('begin',{target:'missing',files:[]})).statusCode,404);
 assert.equal((await call({op:'begin',target:'one',request:current,files:[]},'missing')).statusCode,404);
 assert.equal((await choose('begin',{request:'wrong',files:[]})).statusCode,409);
 browser.driver='agent';assert.equal((await choose('begin',{files:[]})).statusCode,409);browser.driver='user';
 browser.chromium.native=true;assert.equal((await choose('begin',{files:[]})).statusCode,409);browser.chromium.native=false;
 for(const op of ['begin','finish','cancel','dismiss'])assert.equal((await app.inject({method:'POST',url:'/api/browser/sessions/session/files',headers:internalHeaders(),payload:{op,target:'one',request:current,files:[]}})).statusCode,403);
 assert.equal((await app.inject({method:'PUT',url:'/api/browser/sessions/session/files/'+('0'.repeat(48))+'?target=one&request='+current+'&index=0&offset=0',headers:{...internalHeaders(),'content-type':'application/octet-stream'},payload:Buffer.from('x')})).statusCode,403);
 assert(!fs.existsSync(path.join(root,'private')),'Refused operations create no storage');
 const start=await choose('begin',{files:[{name:'résumé.txt',size:4}]});assert.equal(start.statusCode,200,start.body);const token=start.json().token;assert.deepEqual(Object.keys(start.json()).sort(),['piece','token']);
 const received=await piece(token,'data');assert.equal(received.statusCode,200,received.body);assert.equal(received.json().received,4);
 const finish=await choose('finish',{token});assert.equal(finish.statusCode,200,finish.body);assert.deepEqual(attached,[[{name:'résumé.txt',text:'data'}]]);
 assert.equal((await call({op:'finish',target:'one',request:'generated-choice',token})).statusCode,409);

 for(const change of ['takeover','tab','browser','navigation']){
  current='request-'+change;
  const begun=await choose('begin',{files:[{name:'x.txt',size:1}]});assert.equal(begun.statusCode,200,begun.body);
  const id=begun.json().token;
  if(change==='takeover')browser.takeovers++;
  if(change==='tab')browser.tabs.push({...tab,targetId:'other'});
  if(change==='browser'){mapped={...browser,tabs:[tab]};tab.owner=mapped;}
  if(change==='navigation')tab.navigating=true;
  const denied=await piece(id,'x',change==='tab'?{target:'other'}:{});assert.equal(denied.statusCode,409,denied.body);assert.equal(attached.length,1);
  mapped=browser;tab.owner=browser;tab.navigating=false;browser.tabs.splice(1);
 }
 current='new-selection';const first=await choose('begin',{files:[{name:'old.txt',size:1}]}),next=await choose('begin',{files:[{name:'new.txt',size:1}]});assert.equal(first.statusCode,200);assert.equal(next.statusCode,200);assert.equal((await piece(first.json().token,'x')).statusCode,409);assert.equal((await choose('cancel',{token:next.json().token})).statusCode,200);
 current='cancelled';const cancelled=await choose('begin',{files:[{name:'x.txt',size:1}]});assert.equal((await choose('cancel',{token:cancelled.json().token})).statusCode,200);assert.equal((await piece(cancelled.json().token,'x')).statusCode,409);assert.equal(attached.length,1);
 assert.equal((await choose('dismiss')).statusCode,200);assert.equal(current,'');assert.equal(attached.length,1);
 current='oversize';const over=await choose('begin',{files:[{name:'x.txt',size:1}]});assert.equal((await piece(over.json().token,'too large')).statusCode,413);assert.equal(attached.length,1);
 console.log('PASS browser file routes: byte transfer/attachment and no path exposure, human-only API rules, user/engine/session/tab/request/takeover/navigation fences, cancellation and size refusal.');
}finally{live=false;await app.close();fs.rmSync(root,{recursive:true,force:true});}
