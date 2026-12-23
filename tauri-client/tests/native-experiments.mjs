// Actual packaged WebKit UI and managed server, using generated local CPU jobs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import {spawn,spawnSync} from 'node:child_process';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1','Generated fixture must not use Keychain');
const root=path.resolve(import.meta.dirname,'../..');
const app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtimeRoot=path.join(app,'Contents/Resources/runtime');
const packageSource=JSON.parse(fs.readFileSync(path.join(runtimeRoot,'runtime.json'),'utf8')).source;
for(const file of ["web/src/features/experiments/ExperimentsPage.tsx", "web/src/features/experiments/Experiment.tsx", "web/src/features/experiments/Findings.tsx", "web/src/features/experiments/RunView.tsx", "web/src/features/experiments/RunsTable.tsx", "web/src/features/experiments/RunsTable.css", "web/src/features/experiments/Sidebar.tsx", "web/src/features/experiments/lineage.ts", "web/src/features/experiments/runList.ts", "server/experiments/index.ts", "server/experiments/queue.ts"]){
 const prior=spawnSync('git',['show',packageSource.base+':'+file],{cwd:root,encoding:'utf8'});assert.equal(prior.status,0);assert.equal(fs.readFileSync(path.join(root,file),'utf8'),prior.stdout,file+' matches packaged source');
}
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-experiments-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),work=path.join(home,'worktree');
for(const dir of [home,data,work,path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(dir,{recursive:true});
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const dimensions=JSON.parse(process.argv[2]||'[390,480]');assert([[390,480],[334,480],[768,480],[1280,800]].some(x=>JSON.stringify(x)===JSON.stringify(dimensions)),'Supported generated experiment dimensions');
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof.js');
fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,runtimeRoot,serverRoot:path.join(runtimeRoot,'server'),nativeVault:false,bridgeFixtureFolder:work,proofWindowSize:{width:dimensions[0],height:dimensions[1]}}));
fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/experiments-proof.js'),'utf8').replace('__FIXTURES__',JSON.stringify({work})));
const live=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=live();
const env=Object.fromEntries(['PATH','LANG','TZ','TERM','HOME'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));
env.HOME=home;env.DATA_DIR=data;env.CLAUDE_CONFIG_DIR=path.join(home,'.claude');env.CODEX_HOME=path.join(home,'.codex');env.HYDOR_TEST_NO_KEYCHAIN='1';env.HYDOR_ISOLATED='1';env.TMPDIR=path.join(scratch,'tmp');fs.mkdirSync(env.TMPDIR);
env.PATH=[path.join(runtimeRoot,'node/bin'),path.join(runtimeRoot,'bin'),'/usr/bin','/bin','/usr/sbin','/sbin'].join(path.delimiter);env.CUDA_VISIBLE_DEVICES='';
const fd=fs.openSync(path.join(scratch,'native.log'),'w');
const proc=spawn(path.join(app,'Contents/MacOS/hydor-tauri'),['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',fd,fd]});
const gone=new Promise(r=>proc.once('exit',r));
try{
 const code=await Promise.race([gone,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native experiments proof timed out')),120000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;
 assert.equal(code,0,JSON.stringify(result));assert.equal(result?.ok,true,JSON.stringify(result));for(const key of ['actualCpuJobs','statusCountsAndFilters','listAndTable','searchCounts','viewSurvivesReload','runReproducibility','findingsLineage','parentNavigation','responsiveRunRows'])assert.equal(result[key],true,key);assert.equal(live(),before);result.requestedWindowSize=dimensions;result.uiSourceMatchesPackage=true;result.packageSource=JSON.parse(fs.readFileSync(path.join(runtimeRoot,'runtime.json'),'utf8')).source;result.liveBackendUnchanged=true;fs.writeFileSync(proof,JSON.stringify(result,null,2));console.log('PASS: native generated experiment navigation. Proof:',proof);
}finally{
 if(proc.exitCode===null&&proc.signalCode===null){proc.kill('SIGTERM');const timer=setTimeout(()=>{if(proc.exitCode===null&&proc.signalCode===null)proc.kill('SIGKILL');},5000);await gone;clearTimeout(timer);}fs.closeSync(fd);
 spawnSync(path.join(runtimeRoot,'bin/tmux'),['-S',path.join(data,'tmux.sock'),'kill-server'],{stdio:'ignore'});
}
