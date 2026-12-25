// Generated HTTP route fixture. The owned-browser host is a stub at this boundary.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import Fastify from 'fastify';
import {config} from '../config.ts';
import {openDb} from '../db.ts';
import {HttpError} from '../auth.ts';
import type {Deps} from '../features/types.ts';
import {extensionRoutes,setOwnedExtensionHost} from './extensions.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
fs.mkdirSync(config.dataDir,{recursive:true});const root=fs.mkdtempSync(path.join(config.dataDir,'badge-routes-')),db=openDb(path.join(root,'review.db')),app=Fastify();
app.setErrorHandler((error:Error,_req,reply)=>void reply.code(error instanceof HttpError?error.status:500).send({error:error.message}));
const deps={app,db}as unknown as Deps;const calls:string[]=[];let refuse=false;
const host={sync:async()=>false,runtimeId:()=>undefined,action:async()=>{},revoke:async()=>{},badge:async(id:string)=>{calls.push(id);if(refuse)throw new HttpError(409,'Generated browser changed');return {extension:id,text:'8',color:'rgba(24,80,160,1)',title:'Generated title'};}};
setOwnedExtensionHost(host);extensionRoutes(deps);
const keys=['HYDOR_DESKTOP_FLAVOR','HYDOR_DESKTOP','HYDOR_OWNED_BROWSER','HYDOR_NATIVE_HOST','HYDOR_VAULT_PROVIDER']as const,saved=Object.fromEntries(keys.map(k=>[k,process.env[k]])),connected=Object.getOwnPropertyDescriptor(process,'connected');
process.env.HYDOR_DESKTOP_FLAVOR='tauri';process.env.HYDOR_DESKTOP='mac';process.env.HYDOR_OWNED_BROWSER='streamed';Object.defineProperty(process,'connected',{configurable:true,value:true});
try{
 const folder=path.join(root,'extension');fs.mkdirSync(folder);fs.writeFileSync(path.join(folder,'manifest.json'),JSON.stringify({manifest_version:3,name:'Generated route extension',version:'1.0',action:{default_title:'Generated action'}}));
 const installed=await app.inject({method:'POST',url:'/api/browser/extensions/folder',payload:{path:folder}});assert.equal(installed.statusCode,200,installed.body);const id=installed.json().extension.id;
 const response=await app.inject({method:'GET',url:'/api/browser/extensions/'+id+'/badge'});assert.equal(response.statusCode,200,response.body);assert.deepEqual(response.json(),{badge:{extension:id,text:'8',color:'rgba(24,80,160,1)',title:'Generated title'}});assert.deepEqual(calls,[id]);
 const unknown=await app.inject({method:'GET',url:'/api/browser/extensions/'+('f'.repeat(32))+'/badge'});assert.equal(unknown.statusCode,404);assert.equal(calls.length,1);
 const selected=await app.inject({method:'GET',url:'/api/browser/extensions/'+id+'/badge?target=foreign&runtimeId='+('p'.repeat(32))+'&method=Runtime.evaluate'});assert.equal(selected.statusCode,200);assert.deepEqual(calls,[id,id],'Only the installed source id reaches the host; the caller supplies no target or protocol operation');
 refuse=true;assert.equal((await app.inject({method:'GET',url:'/api/browser/extensions/'+id+'/badge'})).statusCode,409);const before=calls.length;
 delete process.env.HYDOR_DESKTOP;delete process.env.HYDOR_OWNED_BROWSER;process.env.HYDOR_NATIVE_HOST='tauri';process.env.HYDOR_VAULT_PROVIDER='tauri';assert.equal((await app.inject({method:'GET',url:'/api/browser/extensions/'+id+'/badge'})).statusCode,409,'A private headless host grants no personal badge access');assert.equal(calls.length,before);
 process.env.HYDOR_DESKTOP='mac';process.env.HYDOR_OWNED_BROWSER='streamed';Object.defineProperty(process,'connected',{configurable:true,value:false});assert.equal((await app.inject({method:'GET',url:'/api/browser/extensions/'+id+'/badge'})).statusCode,409);assert.equal(calls.length,before);
 console.log('PASS generated badge route: fixed source id, no raw protocol/target selection, changed browser refusal and no headless/disconnected privilege.');
}finally{
 for(const[key,value]of Object.entries(saved)){if(value===undefined)delete process.env[key];else process.env[key]=value;}
 if(connected)Object.defineProperty(process,'connected',connected);else Reflect.deleteProperty(process,'connected');
 await app.close();db.close();fs.rmSync(root,{recursive:true,force:true});
}
