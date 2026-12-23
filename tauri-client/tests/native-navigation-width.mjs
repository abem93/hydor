// Actual packaged WebKit UI and managed server, using generated project/repository data and real native window resizes.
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
for(const file of ["web/src/features/apps/Gallery.tsx", "web/src/features/automations/ScheduleSidebar.tsx", "web/src/features/automations/SchedulesView.tsx", "web/src/features/automations/schedules.css", "web/src/features/experiments/ExperimentsPage.tsx", "web/src/features/experiments/Sidebar.tsx", "web/src/features/files/FileEditor.tsx", "web/src/features/files/FilesPage.tsx", "web/src/features/files/Places.tsx", "web/src/features/files/table/TableView.tsx", "web/src/features/files/workspace.css", "web/src/features/git/ChangesTab.tsx", "web/src/features/git/RepoView.tsx", "web/src/features/git/git.css", "web/src/features/inbox/InboxPage.tsx", "web/src/features/jobs/JobsPage.css", "web/src/features/jobs/JobsPage.tsx", "web/src/features/layout/SideColumn.tsx", "web/src/features/spaces/ProjectsPage.tsx", "web/src/features/spaces/SpacePage.tsx", "web/src/features/spaces/memory/ProjectMemory.tsx", "web/src/lib/store.ts", "web/src/features/layout/Sidebar.tsx", "web/src/features/layout/Rail.tsx", "web/src/features/layout/tools.tsx", "web/src/features/guide/HelpColumn.tsx", "web/src/features/settings/SettingsPage.tsx", "server/spaces/index.ts", "server/index.ts", "tauri-client/src-tauri/src/main.rs", "web/src/features/guide/GuidePage.tsx", "web/src/components/ui.tsx"]){
 const prior=spawnSync('git',['show',packageSource.base+':'+file],{cwd:root,encoding:'utf8'});assert.equal(prior.status,0);assert.equal(fs.readFileSync(path.join(root,file),'utf8'),prior.stdout,file+' matches packaged source');
}
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-navigation-width-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data'),work=path.join(home,'worktree');
for(const dir of [home,data,work,path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(dir,{recursive:true});
const listener=net.createServer();await new Promise(r=>listener.listen(0,'127.0.0.1',r));const port=listener.address().port;await new Promise(r=>listener.close(r));assert.notEqual(port,8790);
const dimensions=JSON.parse(process.argv[2]||'[1280,800]');assert([[1280,800]].some(x=>JSON.stringify(x)===JSON.stringify(dimensions)),'Supported generated navigation dimensions');
const config=path.join(scratch,'config.json'),proof=path.join(scratch,'proof.json'),script=path.join(scratch,'proof.js');
fs.writeFileSync(config,JSON.stringify({mode:'scratch',home,dataDir:data,port,runtimeRoot,serverRoot:path.join(runtimeRoot,'server'),nativeVault:false,bridgeFixtureFolder:work,proofWindowSize:{width:dimensions[0],height:dimensions[1]}}));
fs.writeFileSync(script,fs.readFileSync(path.join(root,'tauri-client/tests/navigation-width-proof.js'),'utf8').replace('__FIXTURES__',JSON.stringify({work})));
const live=()=>spawnSync('lsof',['-t','-iTCP:8790','-sTCP:LISTEN'],{encoding:'utf8'}).stdout.trim(),before=live();
const env=Object.fromEntries(['PATH','LANG','TZ','TERM','HOME'].filter(k=>process.env[k]).map(k=>[k,process.env[k]]));
env.HOME=home;env.DATA_DIR=data;env.CLAUDE_CONFIG_DIR=path.join(home,'.claude');env.CODEX_HOME=path.join(home,'.codex');env.HYDOR_TEST_NO_KEYCHAIN='1';env.HYDOR_ISOLATED='1';env.TMPDIR=path.join(scratch,'tmp');fs.mkdirSync(env.TMPDIR);
env.PATH=[path.join(runtimeRoot,'node/bin'),path.join(runtimeRoot,'bin'),'/usr/bin','/bin','/usr/sbin','/sbin'].join(path.delimiter);env.CUDA_VISIBLE_DEVICES='';env.GIT_CONFIG_GLOBAL='/dev/null';env.GIT_CONFIG_SYSTEM='/dev/null';
fs.writeFileSync(path.join(work,'README.md'),'Generated private navigation fixture.\n');
for(const args of [['init','--initial-branch=main',work],['-C',work,'add','README.md'],['-C',work,'-c','user.name=Fixture','-c','user.email=fixture@example.invalid','-c','core.hooksPath=/dev/null','commit','-m','Initialize navigation fixture']]){const result=spawnSync('/usr/bin/git',args,{env,encoding:'utf8'});assert.equal(result.status,0,result.stderr);}
const fd=fs.openSync(path.join(scratch,'native.log'),'w');
const proc=spawn(path.join(app,'Contents/MacOS/hydor-tauri'),['-ApplePersistenceIgnoreState','YES','--scratch-backend',config,'--scratch-proof',proof,'--scratch-script',script,'--scratch-resize'],{env,stdio:['ignore',fd,fd]});
const gone=new Promise(r=>proc.once('exit',r));
try{
 const code=await Promise.race([gone,new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Native navigation proof timed out')),180000);timer.unref();})]);
 const result=fs.existsSync(proof)?JSON.parse(fs.readFileSync(proof,'utf8')):null;
 assert.equal(code,0,JSON.stringify({code,signal:proc.signalCode,proof:result}));assert.equal(result?.ok,true,JSON.stringify(result));for(const key of ['sharedAcrossSections','keyboardResize','minimumAndMaximum','realWindowResize','chosenWidthPreservedWhileClamped','chosenWidthRestored','reloadPersistence','noSessionStarted'])assert.equal(result[key],true,key);assert.equal(result.serializationProbe?.nan,null);assert.equal(result.serializationProbe?.infinite,null);for(const label of ['Sessions','Files','Projects','Git','Inbox','Jobs','Experiments','Apps','Help','Settings','Agents','Schedules'])assert(result.sections.some(row=>row.label===label&&row.width===560),'Measured wide section: '+label);for(const [label,width] of [['Files minimum',180],['Files clamped',392],['Help restored',560],['Settings after reload',560]])assert(result.sections.some(row=>row.label===label&&row.width===width),'Measured '+label);assert(result.sections.some(row=>row.label==='Help narrow'&&row.hidden===true&&row.viewport.width===768));assert.equal(live(),before);result.requestedWindowSize=dimensions;result.uiSourceMatchesPackage=true;result.packageSource=JSON.parse(fs.readFileSync(path.join(runtimeRoot,'runtime.json'),'utf8')).source;result.liveBackendUnchanged=true;fs.writeFileSync(proof,JSON.stringify(result,null,2));console.log('PASS: native navigation widths and real resize. Proof:',proof);
}finally{
 if(proc.exitCode===null&&proc.signalCode===null){proc.kill('SIGTERM');const timer=setTimeout(()=>{if(proc.exitCode===null&&proc.signalCode===null)proc.kill('SIGKILL');},5000);await gone;clearTimeout(timer);}fs.closeSync(fd);
 spawnSync(path.join(runtimeRoot,'bin/tmux'),['-S',path.join(data,'tmux.sock'),'kill-server'],{stdio:'ignore'});
}
