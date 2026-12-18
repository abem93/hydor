import assert from 'node:assert/strict';
import {PendingPasswords} from './password-pending.ts';
import {Tab} from './tab.ts';
import type {CdpSession} from './cdp.ts';
let clock=1000;process.env.HYDOR_DESKTOP_FLAVOR='tauri';
const owner={key:'browsing',closed:false,driver:'user',chromium:{native:false,profile:'browsing'},changed:()=>{},forget:()=>{},newId:()=>1,dialog:()=>{},opening:()=>0};
const tab=new Tab(owner,'generated-pending',{id:'fixture',cdp:{dropSession:()=>{}}} as unknown as CdpSession,'Generated');tab.configurePasswords('fixture',()=>true);tab.url='https://generated.example/login';
const saved:any[]=[],never:string[]=[];let kind='save';
const queue=new PendingPasswords({now:()=>clock,check:()=>({kind,id:kind==='update'?'lg_aaaaaaaaaaaa':undefined}),save:fields=>{saved.push({...fields});return {id:'lg_aaaaaaaaaaaa',host:'generated.example',origin:'https://generated.example',username:fields.username??'generated-user',note:'',agent:false,createdAt:clock,updatedAt:clock};},never:host=>never.push(host)});
const fields=(document:string,password:boolean)=>queue.receive(tab,{kind:'fields',document,origin:'https://generated.example',main:true,password,signup:false});
const submit=(document:string,password='generated-secret',origin='https://generated.example')=>queue.receive(tab,{kind:'submit',document,origin,main:true,url:origin+'/login',username:'generated-user',password});
try{
 fields('first',true);submit('first');assert.equal(queue.state().pending.length,0,'A submission is not automatically saved or offered before success');
 fields('next',false);const q=queue.state().pending[0];assert(q);assert(!JSON.stringify(queue.state()).includes('generated-secret'));
 assert.equal(queue.show(q.id).password,'generated-secret');queue.save(q.id);assert.equal(saved.length,1);assert.equal(saved[0].password,'generated-secret');assert.equal(queue.state().pending.length,0);assert.throws(()=>queue.show(q.id),/gone/);
 fields('second',true);submit('second');fields('third',true);assert.equal(queue.state().pending.length,0,'A replacement login form does not prove success');
 submit('third');clock+=120000;fields('fourth',false);assert.equal(queue.state().pending.length,0,'Expired candidates cannot become questions');
 fields('fifth',true);submit('fifth');queue.receive(tab,{kind:'gone',document:'wrong',origin:'https://generated.example',main:true});assert.equal(queue.state().pending.length,0);queue.receive(tab,{kind:'gone',document:'fifth',origin:'https://generated.example',main:true});const gone=queue.state().pending[0];assert(gone);queue.dismiss(gone.id);assert.equal(saved.length,1);
 fields('sixth',true);submit('sixth','foreign-secret','https://foreign.example');fields('seventh',false);assert.equal(queue.state().pending.length,0);
 fields('eighth',true);submit('eighth');fields('ninth',false);const expiring=queue.state().pending[0];clock+=1800000;assert.throws(()=>queue.show(expiring.id),/gone/);
 fields('ten',true);submit('ten');fields('eleven',false);const blocked=queue.state().pending[0];owner.driver='agent';assert.throws(()=>queue.save(blocked.id),/gone/);owner.driver='user';assert.equal(saved.length,1);
 kind='update';fields('twelve',true);submit('twelve');fields('thirteen',false);queue.save(queue.state().pending[0].id);assert.equal(saved.at(-1).id,'lg_aaaaaaaaaaaa');
 fields('fourteen',true);submit('fourteen');fields('fifteen',false);queue.never(queue.state().pending[0].id);assert.deepEqual(never,['generated.example']);
 tab.incognito=true;submit('fifteen');fields('sixteen',false);assert.equal(queue.state().pending.length,0);
}finally{queue.close();tab.close();}
console.log('PASS private pending sign-ins: success proof, no automatic writes, metadata-only snapshots, expiry, document/origin/control/private guards, explicit save/update/never/dismiss.');
