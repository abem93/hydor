import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import crypto from 'node:crypto';
import readline from 'node:readline';
import {spawn,spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1','Native vault UI fixture must never use Keychain');
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtime=process.env.HYDOR_TEST_RUNTIME||path.join(app,'Contents/Resources/runtime');
const executable=process.env.HYDOR_TAURI_EXE||path.join(app,'Contents/MacOS/hydor-tauri');
const node=path.join(root,'desktop/build/node/bin/node');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-vault-ui-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),folder=path.join(home,'generated-recovery');
for(const p of [home,data,folder,path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(p,{recursive:true,mode:0o700});
const bin=path.join(home,'.local/bin'),ghLog=path.join(scratch,'generated-gh.log');fs.mkdirSync(bin,{recursive:true});
const quote=value=>"'"+value.replaceAll("'","'\\''")+"'";
fs.writeFileSync(path.join(bin,'gh'),`#!/bin/sh\nprintf '%s\\n' "$*" >> ${quote(ghLog)}\nexit 1\n`,{mode:0o700});
const sourceToken='generated-scm-retained-token',providerReads=[];
const provider=http.createServer((req,res)=>{
 assert.equal(req.method,'GET','Only local provider reads');assert.equal(req.headers.authorization,'token '+sourceToken);
 const match=/^\/api\/v1\/repos\/o\/r\/pulls\/([12])$/.exec(req.url);assert(match,'Only generated PR lookup paths');
 const number=Number(match[1]);providerReads.push(number);res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify({number,title:'Generated protected PR '+number,state:'open',html_url:'/o/r/pulls/'+number}));
});
await new Promise(resolve=>provider.listen(0,'127.0.0.1',resolve));const scmOrigin='http://127.0.0.1:'+provider.address().port;
const fixtureEnv={SCM_FIXTURE_ORIGIN:scmOrigin,PATH:bin+path.delimiter+process.env.PATH,HOME:home,DATA_DIR:data,CLAUDE_CONFIG_DIR:path.join(home,'.claude'),CODEX_HOME:path.join(home,'.codex'),HYDOR_ISOLATED:'1',HYDOR_EMBED:'off',HYDOR_SUGGEST:'off',CUDA_VISIBLE_DEVICES:'',CLAUDE_BIN:path.join(scratch,'unavailable-claude'),CODEX_BIN:path.join(scratch,'unavailable-codex')};
const build=spawnSync(node,['scripts/build-server.mjs','tauri-client/tests/vault-data-fixture.ts'],{cwd:root,env:{...fixtureEnv,OUTDIR:'dist/native-vault-fixture'},encoding:'utf8'});assert.equal(build.status,0,build.stdout+build.stderr);
const fixture=mode=>{const result=spawnSync(node,['dist/native-vault-fixture/vault-data-fixture.js',mode],{cwd:root,env:fixtureEnv,encoding:'utf8'});assert.equal(result.status,0,result.stdout+result.stderr);};
const generated=crypto.randomBytes(32),older=crypto.randomBytes(32);fs.writeFileSync(path.join(data,'vault.key'),generated,{mode:0o600});fs.writeFileSync(path.join(data,'vault.key.old'),older,{mode:0o600});fixture('seed');
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),settings={mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,bridgeFixtureFolder:folder};fs.writeFileSync(config,JSON.stringify(settings));
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim();const before=livePid();
const bootstrap=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),settings,{env:fixtureEnv,stdio:['pipe','pipe','inherit']});
const lines=readline.createInterface({input:bootstrap.stdout});
try{
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Generated vault bootstrap timeout')),35000);lines.once('line',line=>{clearTimeout(timer);resolve(JSON.parse(line));});bootstrap.once('exit',code=>{clearTimeout(timer);reject(Error('Generated vault bootstrap stopped: '+code));});});
 const response=await fetch(`http://127.0.0.1:${port}/api/tour`,{method:'POST',headers:{cookie:'wa_session='+ready.token,origin:`http://127.0.0.1:${port}`,'content-type':'application/json'},body:JSON.stringify({version:1000})});assert(response.ok);
}finally{const exit=new Promise(r=>bootstrap.once('exit',r));bootstrap.stdin.end();if(bootstrap.exitCode===null)await exit;lines.close();}
const script=path.join(scratch,'proof-script.js'),proof=path.join(scratch,'proof.json'),log=fs.openSync(path.join(scratch,'native.log'),'w');
fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/vault-ui-proof.js'),'utf8').replace('__SCM_FIXTURE__',JSON.stringify({origin:scmOrigin})));
const native=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env:{PATH:fixtureEnv.PATH,HOME:home,CUDA_VISIBLE_DEVICES:''},stdio:['ignore',log,log]});
try{
 const exit=await Promise.race([new Promise(r=>native.once('exit',r)),new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native vault UI proof timed out')),120000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;assert.equal(exit,0,JSON.stringify(result));assert.equal(result?.ok,true,JSON.stringify(result));
 assert.equal(result.sourceControlMetadata,true);assert.equal(result.sourceControlProviderAfterRecovery,true);assert.equal(result.sourceControlRetry,true);assert.deepEqual(providerReads,[1,2]);assert(fs.readFileSync(ghLog,'utf8').includes('auth token'),'Only the generated failing gh executable is used');
 fixture('verify');assert(fs.readFileSync(path.join(data,'vault.key')).equals(generated),'Generated vault key unchanged');assert(fs.readFileSync(path.join(data,'vault.key.old')).equals(older),'Generated older key unchanged');
 const recovery=path.join(folder,'generated-vault-recovery.txt');assert.equal(fs.statSync(recovery).mode&0o777,0o600);assert.equal(fs.readFileSync(recovery,'utf8').split('\n').filter(line=>line.startsWith('hydor-vault-1-')).length,2,'Generated recovery contains both retained keys');
 assert.equal(livePid(),before,'Live backend PID unchanged');assert(!fs.existsSync(path.join(data,'vault.key.tauri.sealed')),'No native key store used');
 fs.writeFileSync(proof,JSON.stringify({...result,hostVerification:{retainedKeys:2,currentAndOlderValuesDecrypt:true,keyFilesUnchanged:true,recoveryMode0600:true,liveBackendUnchanged:true}},null,2)+'\n');
 console.log('PASS native vault UI: rendered recovery settings, private IPC, generated recovery export/import, no overwrite, private permissions, retained keys and current/older encrypted connection values, forwarded-context refusal; no Keychain or OS dialogs.');console.log('Proof:',proof);
}finally{if(native.exitCode===null&&native.signalCode===null){const exit=new Promise(r=>native.once('exit',r));native.kill('SIGTERM');await exit;}fs.closeSync(log);provider.closeAllConnections();await new Promise(resolve=>provider.close(resolve));}
