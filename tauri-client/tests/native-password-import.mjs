import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import crypto from 'node:crypto';
import readline from 'node:readline';
import {createRequire} from 'node:module';
import {spawn,spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1','Native password import fixture must never use Keychain');
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtime=process.env.HYDOR_TEST_RUNTIME||path.join(app,'Contents/Resources/runtime');
const executable=process.env.HYDOR_TAURI_EXE||path.join(app,'Contents/MacOS/hydor-tauri');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-password-import-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),folder=path.join(home,'generated-passwords');
for(const p of [home,data,folder,path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(p,{recursive:true,mode:0o700});
const generated=crypto.randomBytes(32);fs.writeFileSync(path.join(data,'vault.key'),generated,{mode:0o600});
const csv='url,username,password\nhttps://native-import.generated.example,generated-user,generated-import-password\n';
const cleanCsv='url,username,password\nhttps://clean-import.generated.example,generated-clean-user,generated-clean-password\n';
fs.writeFileSync(path.join(folder,'generated-passwords.csv'),csv,{mode:0o600});fs.writeFileSync(path.join(folder,'generated-clean.csv'),cleanCsv,{mode:0o600});

const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const config=path.join(scratch,'config.json'),settings={mode:'scratch',home,dataDir:data,port,runtimeRoot:runtime,serverRoot:path.join(runtime,'server'),nativeVault:false,bridgeFixtureFolder:folder};fs.writeFileSync(config,JSON.stringify(settings));
const livePid=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim();const before=livePid();
const bootstrap=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),settings,{stdio:['pipe','pipe','inherit']});
const lines=readline.createInterface({input:bootstrap.stdout});
try{
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Generated password bootstrap timeout')),35000);lines.once('line',line=>{clearTimeout(timer);resolve(JSON.parse(line));});bootstrap.once('exit',code=>{clearTimeout(timer);reject(Error('Generated password bootstrap stopped: '+code));});});
 const response=await fetch(`http://127.0.0.1:${port}/api/tour`,{method:'POST',headers:{cookie:'wa_session='+ready.token,origin:`http://127.0.0.1:${port}`,'content-type':'application/json'},body:JSON.stringify({version:1000})});assert(response.ok);
}finally{const exit=new Promise(r=>bootstrap.once('exit',r));bootstrap.stdin.end();if(bootstrap.exitCode===null)await exit;lines.close();}
const script=path.join(scratch,'proof-script.js'),proof=path.join(scratch,'proof.json'),log=fs.openSync(path.join(scratch,'native.log'),'w');
fs.copyFileSync(path.join(root,'tauri-client/tests/password-import-proof.js'),script);
const native=spawn(executable,['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env:{PATH:process.env.PATH,HOME:home,CUDA_VISIBLE_DEVICES:''},stdio:['ignore',log,log]});
try{
 const exit=await Promise.race([new Promise(r=>native.once('exit',r)),new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native password import proof timed out')),120000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;assert.equal(exit,0,JSON.stringify(result));assert.equal(result?.ok,true,JSON.stringify(result));
 const Database=createRequire(path.join(runtime,'server/package.json'))('better-sqlite3');const db=new Database(path.join(data,'hydor.db'),{readonly:true});
 const rows=db.prepare('select id,username,password,note from browser_logins').all();db.close();assert.equal(rows.length,2);
 for(const row of rows){for(const key of ['username','password'])assert.match(row[key],/^v1\.[0-9a-f]{8}\./,'Generated login '+key+' is encrypted');assert(row.note===null||/^v1\.[0-9a-f]{8}\./.test(row.note),'Optional notes are absent or encrypted');}
 assert.equal(fs.readFileSync(path.join(folder,'generated-passwords.csv'),'utf8'),'url,username,password\nhttps://changed.generated.example,generated,changed-generated-password\n','Changed source is preserved');
 assert(!fs.existsSync(path.join(folder,'generated-clean.csv')));const trash=fs.readdirSync(folder).filter(name=>name.startsWith('generated-trash-'));assert.equal(trash.length,1);
 assert.equal(fs.readFileSync(path.join(folder,trash[0],'generated-clean.csv'),'utf8'),cleanCsv,'Private fixture Trash preserves original export bytes');assert.equal(fs.statSync(path.join(folder,trash[0])).mode&0o777,0o700);
 assert(fs.readFileSync(path.join(data,'vault.key')).equals(generated),'Generated vault key unchanged');assert.equal(fs.statSync(path.join(data,'vault.key')).mode&0o777,0o600);
 assert.equal(livePid(),before,'Live backend PID unchanged');assert(!fs.existsSync(path.join(data,'vault.key.tauri.sealed')),'No native key store used');
 fs.writeFileSync(proof,JSON.stringify({...result,hostVerification:{encryptedLoginRows:true,keyFileUnchanged:true,liveBackendUnchanged:true,changedSourcePreserved:true,privateTrashBytesPreserved:true}},null,2)+'\n');
 console.log('PASS native password import: opaque private token, frozen selected CSV, encrypted rows, metadata-only HTTP, completed-import cleanup, changed-source refusal, reversible private fixture Trash, token disposal, reload and foreign-context denial; no Keychain, dialogs or system Trash.');console.log('Proof:',proof);
}finally{if(native.exitCode===null&&native.signalCode===null){const exit=new Promise(r=>native.once('exit',r));native.kill('SIGTERM');await exit;}fs.closeSync(log);}
