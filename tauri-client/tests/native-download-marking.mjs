// Generated files only. This fixed helper mode never starts the managed backend, window or vault.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {spawnSync,execFileSync} from 'node:child_process';
if(process.env.HYDOR_TEST_NO_KEYCHAIN!=='1')throw Error('HYDOR_TEST_NO_KEYCHAIN=1 is required before any fixture setup');
if(process.platform!=='darwin')throw Error('Native macOS download marking requires macOS');
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const target=fs.realpathSync(path.join(repo,'tauri-client/src-tauri/target'));
const binary=fs.realpathSync(process.argv[2]||path.join(target,'release/hydor-tauri'));
assert(binary.startsWith(target+path.sep),'Use the isolated review-build executable');
const executable=fs.readFileSync(binary);
assert(process.argv[3],'The exact native build artifact record is required before launch');
const artifact=JSON.parse(fs.readFileSync(path.resolve(process.argv[3]),'utf8'));
assert.equal(artifact.type,'hydor-native-download-artifact');assert.equal(artifact.protocol,'fd-v1');assert.equal(fs.realpathSync(artifact.binary),binary);
assert.equal(crypto.createHash('sha256').update(executable).digest('hex'),artifact.binarySha256,'The binary must match its exact build record');
assert.deepEqual(Object.keys(artifact.sourceFiles).sort(),['tauri-client/src-tauri/src/download_marking.rs','tauri-client/src-tauri/src/main.rs','tauri-client/src-tauri/src/backend-host.cjs'].sort());
for(const [file,digest]of Object.entries(artifact.sourceFiles))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(repo,file))).digest('hex'),digest,'Native source changed since the recorded build');
const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'hydor-native-download-cli-')));
const env={PATH:'/usr/bin:/bin:/usr/sbin:/sbin',CUDA_VISIBLE_DEVICES:'',HYDOR_TEST_NO_KEYCHAIN:'1',HYDOR_ISOLATED:'1'};
for(const [key,name]of [['HOME','home'],['DATA_DIR','data'],['CLAUDE_CONFIG_DIR','claude'],['CODEX_HOME','codex'],['TMPDIR','tmp']]){const folder=path.join(root,name);fs.mkdirSync(folder,{mode:0o700});env[key]=folder;}
const original=Buffer.from('Generated native descriptor acceptance only\n');
const url='https://generated.example/download?signature=fixture-private#fragment';
const clean='https://generated.example/download';
const records=[];
let serial=0;
function command(input,fd,args=['--mark-owned-download']){
 const result=spawnSync(binary,args,{env,input:typeof input==='string'?input:JSON.stringify(input),stdio:fd===undefined?['pipe','pipe','pipe']:['pipe','pipe','pipe',fd],timeout:10000,encoding:'utf8',maxBuffer:4096});
 assert(!result.error,result.error?.message);return result;
}
function attr(file,name,hex=false){const value=spawnSync('/usr/bin/xattr',[hex?'-px':'-p',name,file],{encoding:'utf8'});return value.status===0?value.stdout.trim():null;}
function fixture(mode,fn){const folder=path.join(root,String(++serial));fs.mkdirSync(folder,{mode:0o700});const file=path.join(folder,mode==='ordinary'?'ordinary.txt':'.hydor-1-0-0123456789.part');fs.writeFileSync(file,original,{mode:0o600});const fd=fs.openSync(file,mode==='readonly'?'r':'r+');try{fn({folder,file,fd});assert.deepEqual(fs.readFileSync(file),original);}finally{fs.closeSync(fd);}}
try{
 fixture('valid',({file,fd})=>{
  const id=crypto.randomUUID(),result=command({id,url},fd);assert.equal(result.status,0,result.stderr);assert.deepEqual(JSON.parse(result.stdout),{type:'download-mark-reply',id,marked:true});
  const quarantine=attr(file,'com.apple.quarantine');assert(quarantine);assert.equal(parseInt(quarantine.split(';')[0],16)&0x0081,0x0081);
  const raw=attr(file,'com.apple.metadata:kMDItemWhereFroms',true);assert(raw);
  const metadata=JSON.parse(execFileSync('/usr/bin/plutil',['-convert','json','-o','-','-'],{input:Buffer.from(raw.replace(/\s/g,''),'hex'),encoding:'utf8'}));assert.deepEqual(metadata,[clean]);
  records.push({case:'valid',quarantine,whereFroms:metadata,bytesUnchanged:true});
 });
 for(const mode of ['ordinary','readonly','linked','shared'])fixture(mode,({folder,file,fd})=>{
  if(mode==='linked')fs.linkSync(file,path.join(folder,'other'));
  if(mode==='shared')fs.chmodSync(folder,0o777);
  const before=attr(file,'com.apple.quarantine');
  try{const result=command({id:crypto.randomUUID(),url},fd);assert.notEqual(result.status,0);assert.equal(result.stdout,'');assert.equal(attr(file,'com.apple.quarantine'),before);records.push({case:mode,refused:true,bytesUnchanged:true});}finally{if(mode==='shared')fs.chmodSync(folder,0o700);}
 });
 fixture('invalid-protocol',({file,fd})=>{
  const before=attr(file,'com.apple.quarantine');
  for(const input of [{id:crypto.randomUUID(),url:'file:///tmp/generated'},{id:crypto.randomUUID(),url:'https://user:fixture@generated.example/file'},{id:'invalid',url},{id:crypto.randomUUID(),url,extra:true},'x'.repeat(9000)]){const result=command(input,fd);assert.notEqual(result.status,0);assert.equal(result.stdout,'');assert.equal(attr(file,'com.apple.quarantine'),before);}
  const args=command({id:crypto.randomUUID(),url},fd,['--mark-owned-download','/not-an-argument']);assert.equal(args.status,2);records.push({case:'invalid-protocol',refused:true,bytesUnchanged:true});
 });
 const missing=command({id:crypto.randomUUID(),url});assert.notEqual(missing.status,0);assert.equal(missing.stdout,'');records.push({case:'missing-descriptor',refused:true});
 assert.deepEqual(fs.readdirSync(env.DATA_DIR),[],'No backend database or vault may be created');assert(!fs.existsSync(path.join(env.HOME,'.hydor')));
 const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(path.join(repo,file))).digest('hex');
 const proof={scope:'fixed inherited-descriptor native helper only',artifactRecord:path.resolve(process.argv[3]),harnessSha256:hash('tauri-client/tests/native-download-marking.mjs'),binary,binarySha256:crypto.createHash('sha256').update(executable).digest('hex'),sourceBase:execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim(),sourceModified:!!execFileSync('git',['status','--porcelain'],{cwd:repo,encoding:'utf8'}).trim(),sourceFiles:Object.fromEntries(['tauri-client/src-tauri/src/download_marking.rs','tauri-client/src-tauri/src/main.rs','tauri-client/src-tauri/src/backend-host.cjs'].map(file=>[file,hash(file)])),records,installedAppChanged:false,liveDataCopied:false,vaultCalled:false,backendStarted:false,fullDownloadJobUiVerified:false};
 fs.writeFileSync(path.join(root,'proof.json'),JSON.stringify(proof,null,2)+'\n');console.log(path.join(root,'proof.json'));console.log('PASS native download helper: real quarantine/origin metadata, token stripping, unchanged bytes and unsafe-file/protocol refusal. Job UI remains unconnected.');
}catch(error){fs.writeFileSync(path.join(root,'failure.json'),JSON.stringify({message:error.message,stack:error.stack},null,2)+'\n');console.error(root);throw error;}
