import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import crypto from 'node:crypto';
import readline from 'node:readline';
import {spawn,spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';

const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const executable=process.env.HYDOR_TAURI_EXE || path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app/Contents/MacOS/hydor-tauri');
const originalRuntime=process.env.HYDOR_TEST_RUNTIME || path.resolve(path.dirname(executable),'../Resources/runtime');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-oauth-'));
const home=path.join(scratch,'home'),dataDir=path.join(scratch,'data'),runtimeRoot=path.join(scratch,'runtime');
fs.mkdirSync(home);fs.mkdirSync(dataDir);
// Clone build resources only, never user data. Add a generated catalog entry outside the signed bundle.
const copy=spawnSync('/bin/cp',['-cR',originalRuntime,runtimeRoot],{encoding:'utf8'});assert.equal(copy.status,0,copy.stderr);
const manifest=fs.readFileSync(path.join(runtimeRoot,'runtime.json'),'utf8');fs.writeFileSync(path.join(scratch,'runtime-source.json'),manifest);
const codes=new Map(),clients=new Map(),access=new Set();let provider='';
const body=req=>new Promise(resolve=>{let s='';req.on('data',b=>s+=b);req.on('end',()=>resolve(s))});
const json=(res,status,value)=>{res.writeHead(status,{'content-type':'application/json'});res.end(JSON.stringify(value))};
const fake=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,provider);
  if(url.pathname==='/.well-known/oauth-protected-resource/mcp')return json(res,200,{resource:provider+'/mcp',authorization_servers:[provider+'/as'],scopes_supported:['read']});
  if(url.pathname==='/.well-known/oauth-authorization-server/as')return json(res,200,{issuer:provider+'/as',authorization_endpoint:provider+'/as/authorize',token_endpoint:provider+'/as/token',registration_endpoint:provider+'/as/register',code_challenge_methods_supported:['S256']});
  if(url.pathname==='/as/register'){
   const b=JSON.parse(await body(req));const id='fixture-client-'+clients.size;clients.set(id,b.redirect_uris);return json(res,201,{client_id:id,token_endpoint_auth_method:'none'});
  }
  if(url.pathname==='/as/authorize'){
   const q=url.searchParams;assert(clients.get(q.get('client_id'))?.includes(q.get('redirect_uri')));assert.equal(q.get('code_challenge_method'),'S256');
   const code=crypto.randomUUID();codes.set(code,{client:q.get('client_id'),redirect:q.get('redirect_uri'),challenge:q.get('code_challenge')});
   res.writeHead(302,{location:q.get('redirect_uri')+'?'+new URLSearchParams({code,state:q.get('state'),iss:provider+'/as'})});return res.end();
  }
  if(url.pathname==='/as/token'){
   const q=new URLSearchParams(await body(req)),record=codes.get(q.get('code'));codes.delete(q.get('code'));
   assert(record);assert.equal(q.get('client_id'),record.client);assert.equal(q.get('redirect_uri'),record.redirect);
   assert.equal(crypto.createHash('sha256').update(q.get('code_verifier')).digest('base64url'),record.challenge);
   const token='generated-'+crypto.randomUUID();access.add(token);return json(res,200,{access_token:token,token_type:'Bearer',expires_in:3600});
  }
  if(url.pathname==='/mcp'){
   if(!access.has(String(req.headers.authorization||'').replace(/^Bearer /,''))){res.setHeader('www-authenticate','Bearer resource_metadata="'+provider+'/.well-known/oauth-protected-resource/mcp"');return json(res,401,{error:'unauthorized'})}
   if(req.method!=='POST'){res.writeHead(405);return res.end()}
   const b=JSON.parse(await body(req));if(b.id===undefined){res.writeHead(202);return res.end()}
   const result=b.method==='initialize'?{protocolVersion:'2025-06-18',capabilities:{tools:{}},serverInfo:{name:'native-oauth-fixture',version:'1'}}:b.method==='tools/list'?{tools:[{name:'fixture_read',description:'Read generated fixtures only',inputSchema:{type:'object'}}]}:{content:[{type:'text',text:'fixture'}]};
   return json(res,200,{jsonrpc:'2.0',id:b.id,result});
  }
  json(res,404,{error:'not found'});
 }catch{json(res,400,{error:'fixture protocol assertion failed'})}
});
await new Promise(r=>fake.listen(0,'127.0.0.1',r));provider='http://127.0.0.1:'+fake.address().port;
const fixture={id:'native-qa-oauth',name:'Native QA OAuth',mcp:'native-qa-mcp',provider,home};
fs.writeFileSync(path.join(runtimeRoot,'server/catalog/connections',fixture.id+'.json'),JSON.stringify({id:fixture.id,name:fixture.name,description:'Generated local OAuth acceptance fixture.',category:'dev',icon:'github',homepage:provider,server:{transport:'http',url:provider+'/mcp'},auth:{type:'oauth'},verified:null}));
const portProbe=net.createServer();await new Promise(r=>portProbe.listen(0,'127.0.0.1',r));const port=portProbe.address().port;await new Promise(r=>portProbe.close(r));assert.notEqual(port,8790);
const config={mode:'scratch',home,dataDir,port,runtimeRoot,serverRoot:path.join(runtimeRoot,'server'),nativeVault:false};
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),config,{stdio:['pipe','pipe','inherit']});
const lines=readline.createInterface({input:host.stdout});
let app;let log;
const exit=child=>child.exitCode!==null||child.signalCode!==null?Promise.resolve():new Promise(r=>child.once('exit',r));
let ok=false;
try{
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Bootstrap timeout')),35000);lines.on('line',line=>{const msg=JSON.parse(line);if(msg.type==='ready'){clearTimeout(timer);resolve(msg)}});host.once('exit',()=>{clearTimeout(timer);reject(Error('Bootstrap exited'))})});
 const origin='http://127.0.0.1:'+port;
 const created=await fetch(origin+'/api/setup/mcp',{method:'POST',headers:{cookie:'wa_session='+ready.token,origin,'content-type':'application/json'},body:JSON.stringify({agents:['custom'],name:fixture.mcp,transport:'http',url:provider+'/mcp'})});
 assert(created.ok);assert((await created.json()).results.every(result=>result.ok));
 host.stdin.end();await exit(host);lines.close();
 const configFile=path.join(scratch,'config.json'),script=path.join(scratch,'proof-script.js'),proof=path.join(scratch,'proof.json');
 fs.writeFileSync(configFile,JSON.stringify(config));fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/oauth-proof.js'),'utf8').replace('__FIXTURES__',JSON.stringify(fixture)));
 const env=Object.fromEntries(['PATH','HOME','LANG','TZ','TERM'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));env.CUDA_VISIBLE_DEVICES='';
 log=fs.openSync(path.join(scratch,'native.log'),'w');app=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',configFile,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',log,log]});
 const handled=new Set(),deadline=Date.now()+120000;
 let result;
 while(Date.now()<deadline){
  try{result=JSON.parse(fs.readFileSync(proof,'utf8'))}catch{}
  if(result?.pendingOpen && !handled.has(result.pendingOpen.flow)){
   const auth=new URL(result.pendingOpen.url);assert.equal(auth.origin,provider);assert.equal(auth.pathname,'/as/authorize');handled.add(result.pendingOpen.flow);
   const response=await fetch(auth,{redirect:'manual'});assert.equal(response.status,302);
   const callback=new URL(response.headers.get('location'));assert.equal(callback.origin,origin);assert.equal(callback.pathname,'/connections/callback');
   const completion=await fetch(callback,{redirect:'manual'});assert.equal(completion.status,200);assert.equal(completion.headers.get('set-cookie'),null);assert.equal(completion.headers.get('location'),null);
   const html=await completion.text();assert(html.includes('Return to Hydor'));assert(!html.includes(callback.searchParams.get('code')));assert(!html.includes(result.pendingOpen.flow));
  }
  if(result?.done)break;
  if(app.exitCode!==null || app.signalCode!==null)throw Error('Native app exited before proof: '+JSON.stringify(result));
  await new Promise(r=>setTimeout(r,100));
 }
 assert.equal(result?.ok,true,JSON.stringify(result));await exit(app);assert.equal(app.exitCode,0);assert.equal(handled.size,2);
 ok=true;console.log('PASS native Connected apps and MCP sign-in: real UI/IPC, PKCE/one-use HTTP callbacks, result polling, retained app root and private cookie; OS browser opener stubbed.');console.log('Proof:',proof);
}finally{
 if(app && app.exitCode===null && app.signalCode===null){app.kill('SIGTERM');await exit(app)}
 if(host.exitCode===null && host.signalCode===null){host.stdin.end();await exit(host)}
 lines.close();if(log!==undefined)fs.closeSync(log);fake.closeAllConnections();await new Promise(r=>fake.close(r));
 if(ok)fs.rmSync(runtimeRoot,{recursive:true,force:true});
}
