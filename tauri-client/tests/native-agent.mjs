// Actual packaged WebKit UI, backed solely by the repository's generated agent protocol stand-ins.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import {spawn,spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'../..');
const agent=process.argv[2]||'claude';assert(['claude','codex'].includes(agent),'Only generated Claude/Codex fixtures are supported');
const app=path.join(root,'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtimeRoot=path.join(app,'Contents/Resources/runtime');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-agent-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),work=path.join(home,'worktree'),bin=path.join(home,'.local/bin'),state=path.join(scratch,'state');
for(const dir of [home,data,work,bin,state,path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(dir,{recursive:true});
const scenario=path.join(scratch,'scenario.json');fs.writeFileSync(scenario,JSON.stringify({slow:80}));
const quote=s=>"'"+s.replaceAll("'","'\\''")+"'";
const launcher=path.join(bin,agent);
fs.writeFileSync(launcher,`#!/bin/sh\nCLAUDE_CONFIG_DIR=${quote(path.join(home,'.claude'))} CODEX_HOME=${quote(path.join(home,'.codex'))} STANDIN_STATE=${quote(state)} STANDIN_SCENARIO=${quote(scenario)} exec ${quote(path.join(runtimeRoot,'node/bin/node'))} ${quote(path.join(root,`server/agentchecks/standins/${agent}.mjs`))} "$@"\n`,{mode:0o700});
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const compactControls=process.env.HYDOR_AGENT_CONTROLS==='1';
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof.js');
fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,runtimeRoot,serverRoot:path.join(runtimeRoot,'server'),nativeVault:false,bridgeFixtureFolder:work,...(compactControls?{proofWindowSize:{width:300,height:480}}:{})}));
fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/agent-proof.js'),'utf8').replace('__FIXTURES__',JSON.stringify({work,agent,model:agent==='claude'?'haiku':'standin-mini',mode:agent==='claude'?'default':'read-only',compactControls})));
const live=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=live();
const env=Object.fromEntries(['PATH','LANG','TZ','TERM','HOME'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));
env.PATH=[bin,path.join(runtimeRoot,'node/bin'),path.join(runtimeRoot,'bin'),'/usr/bin','/bin','/usr/sbin','/sbin'].join(path.delimiter);env.CUDA_VISIBLE_DEVICES='';
const fd=fs.openSync(path.join(scratch,'native.log'),'w');
const proc=spawn(path.join(app,'Contents/MacOS/hydor-tauri'),['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script],{env,stdio:['ignore',fd,fd]});
const gone=new Promise(r=>proc.once('exit',r));
try{
 const code=await Promise.race([gone,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native agent proof timed out')),120000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;
 assert.equal(code,0,JSON.stringify(result));assert.equal(result?.ok,true,JSON.stringify(result));assert.equal(result.agent,agent);if(compactControls){assert.equal(result.composerControlsSeparated,true,'Actual compact controls');assert.equal(result.busyComposerControlsSeparated,true,'Actual compact Send and Stop together');}
 for(const key of ['sendAndCompletion','approvalUI','denialUI','streamAndInterruptUI','continueAfterStop','reload'])assert.equal(result[key],true,key);
 assert.deepEqual(result.nativeTray,{fixture:true,iconInstalled:false,actionsWithoutSideEffects:true});
 assert.equal(fs.readFileSync(path.join(work,'native-approve.txt'),'utf8'),'hello');assert(!fs.existsSync(path.join(work,'native-deny.txt')),'Denied file must not exist');
 assert.equal(live(),before,'Port8790 listener state must not change');assert(!fs.existsSync(path.join(data,'vault.key')));
 console.log(`PASS: packaged WebKit ${agent} generated-agent UI send/completion, approve/deny, streaming/interrupt, continuation and reload.`);console.log('Proof:',proof);
}finally{
 if(proc.exitCode===null&&proc.signalCode===null){proc.kill('SIGTERM');await gone;}fs.closeSync(fd);
 spawnSync(path.join(runtimeRoot,'bin/tmux'),['-S',path.join(data,'tmux.sock'),'kill-server'],{stdio:'ignore'});
}
