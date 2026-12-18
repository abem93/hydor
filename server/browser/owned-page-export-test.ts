import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {capturePageExport,savePageExport} from './owned-page-export.ts';
import type {CdpSession} from './cdp.ts';
import {ruleFor} from '../guide/api.ts';
const png=Buffer.alloc(33);Buffer.from([137,80,78,71,13,10,26,10]).copy(png);png.write('IHDR',12);png.writeUInt32BE(700,16);png.writeUInt32BE(500,20);
let stale=false,mode='normal',reads=0;const calls:{method:string;params:any;timeout:number}[]=[];
const guard=()=>{if(stale)throw Error('document changed');};
const session={send:async(method:string,params:any,timeout:number)=>{
 calls.push({method,params,timeout});
 if(method==='Page.getLayoutMetrics')return{cssVisualViewport:{pageX:3,pageY:17,clientWidth:700,clientHeight:500},cssContentSize:{width:10000,height:50000}};
 if(method==='Page.captureScreenshot')return{data:mode==='invalid'?'invalid':png.toString('base64')};
 if(method==='Page.printToPDF'){if(mode==='stale')stale=true;return{stream:'generated-stream'};}
 if(method==='IO.read'){reads++;if(mode==='long')return{data:'A'.repeat(64*1024),eof:false};if(mode==='empty')return{data:'',eof:false};if(mode==='oversize')return{data:'A'.repeat(129*1024),eof:true};return{data:Buffer.from('%PDF-1.7\nGenerated fixture\n%%EOF\n').toString('base64'),base64Encoded:true,eof:true};}
 return{};
}} as unknown as CdpSession;
assert((await capturePageExport(session,'visible',2,guard)).equals(png));
let shot=calls.find(c=>c.method==='Page.captureScreenshot')!;assert.equal(shot.params.clip.y,17);assert.equal(shot.params.captureBeyondViewport,false);
calls.length=0;await capturePageExport(session,'whole',3,guard);shot=calls.find(c=>c.method==='Page.captureScreenshot')!;
assert.equal(shot.params.clip.height,16384);assert.equal(shot.params.captureBeyondViewport,true);assert(shot.params.clip.width*shot.params.clip.height*9*shot.params.clip.scale**2<=32*1024*1024+1);
mode='invalid';await assert.rejects(capturePageExport(session,'visible',1,guard),/invalid screenshot/);
mode='normal';png.writeUInt32BE(20000,16);await assert.rejects(capturePageExport(session,'visible',1,guard),/size limit/);png.writeUInt32BE(700,16);calls.length=0;assert((await capturePageExport(session,'pdf',1,guard)).includes(Buffer.from('%%EOF')));assert.equal(calls.at(-1)?.method,'IO.close');assert(calls.every(c=>c.timeout<=20_000));
for(const value of ['stale','empty','oversize','long']){mode=value;calls.length=0;await assert.rejects(capturePageExport(session,'pdf',1,guard));assert.equal(calls.at(-1)?.method,'IO.close','Streams close even on stale or malformed replies');stale=false;}
const before=reads;stale=true;await assert.rejects(capturePageExport(session,'pdf',1,guard),/document changed/);assert.equal(reads,before);stale=false;
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'hydor-generated-exports-'));
try{const a=savePageExport(folder,'../Bad\u202etitle/\n','visible',png),b=savePageExport(folder,'../Bad\u202etitle/\n','visible',png);assert.notEqual(a.path,b.path);assert.equal(path.dirname(a.path),folder);assert(!/[\u202e\n/]/.test(a.name));assert.equal(fs.statSync(a.path).mode&0o777,0o600);assert(fs.readFileSync(a.path).equals(png));assert.equal(a.copied,false);}finally{fs.rmSync(folder,{recursive:true,force:true});}
assert.equal(ruleFor('POST','/api/browser/browsing/tabs/generated/export')?.level,'refuse');
console.log('PASS owned page export: bounded pixels/bytes, document fence, PDF stream cleanup, private exclusive files, no clipboard claim and agent route refusal.');
