import {spawnHost} from './host.mjs';
import {requireVisibleConsole} from './visible-preflight.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import readline from 'node:readline';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const media = process.env.HYDOR_MEDIA_ONLY === '1';
const engineering = process.env.HYDOR_ENGINEERING_ONLY === '1';
const responsive = process.env.HYDOR_RESPONSIVE_ONLY === '1';
assert([engineering,responsive,media].filter(Boolean).length<=1,'Select one native proof scenario');
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1','GUI workspace fixtures require HYDOR_TEST_NO_KEYCHAIN=1');
assert(process.argv.length<=3&&(process.argv[2]===undefined||process.argv[2]==='--visible'),'Use optional --visible only');
const visible=process.argv[2]==='--visible',visibleBefore=visible?requireVisibleConsole():null;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const runtimeRoot = process.env.HYDOR_TEST_RUNTIME || path.join(root, 'tauri-client/runtime');
assert(fs.existsSync(path.join(runtimeRoot, 'runtime.json')), 'Stage the standalone runtime first');
const Database = createRequire(path.join(runtimeRoot, 'server/package.json'))('better-sqlite3');
const scratch = fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-workspace-'));
const home = path.join(scratch, 'home'), data = path.join(scratch, 'data');
fs.mkdirSync(home); fs.mkdirSync(data);
if(responsive){
 const bin=path.join(home,'.local/bin'),state=path.join(scratch,'agent-state');
 for(const directory of [bin,state,path.join(home,'.claude'),path.join(home,'.codex')])fs.mkdirSync(directory,{recursive:true});
 const quote=value=>"'"+value.replaceAll("'","'\\''")+"'";
 fs.writeFileSync(path.join(bin,'claude'),`#!/bin/sh\nCLAUDE_CONFIG_DIR=${quote(path.join(home,'.claude'))} CODEX_HOME=${quote(path.join(home,'.codex'))} STANDIN_STATE=${quote(state)} exec ${quote(path.join(runtimeRoot,'node/bin/node'))} ${quote(path.join(root,'server/agentchecks/standins/claude.mjs'))} "$@"\n`,{mode:0o700});
}

const dirs = ['worktree-a', 'working-files-b'].map(name => path.join(home, name));
fs.mkdirSync(dirs[1]);
const repo = path.join(home, 'main-repository');
const gitEnv = {PATH:process.env.PATH,HOME:home,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null'};
const git = args => { const result = spawnSync('git', args, {env:gitEnv,encoding:'utf8'}); assert.equal(result.status,0,result.stderr); return result.stdout.trim(); };
git(['init','--template=','--initial-branch=main',repo]);
git(['-C',repo,'-c','user.name=QA Fixture','-c','user.email=qa@example.invalid','-c','core.hooksPath=/dev/null','commit','--allow-empty','-m','Fixture']);
git(['-C',repo,'worktree','add','-b','qa-worktree',dirs[0]]);
const gitHashes={};
if(engineering){
 for(const [key,value] of [['user.name','Native QA Fixture'],['user.email','qa@example.invalid'],['core.hooksPath','/dev/null'],['commit.gpgsign','false'],['tag.gpgsign','false']])git(['-C',repo,'config',key,value]);
 gitHashes.base=git(['-C',repo,'rev-parse','HEAD']);
 fs.writeFileSync(path.join(repo,'main-only.txt'),'Generated main branch file\n');git(['-C',repo,'add','main-only.txt']);git(['-C',repo,'commit','-m','Engineering main branch']);gitHashes.main=git(['-C',repo,'rev-parse','HEAD']);
 fs.writeFileSync(path.join(dirs[0],'README.md'),'Worktree committed line\nShared line\n');git(['-C',dirs[0],'add','README.md']);git(['-C',dirs[0],'commit','-m','Engineering worktree branch']);gitHashes.worktree=git(['-C',dirs[0],'rev-parse','HEAD']);
 fs.writeFileSync(path.join(dirs[0],'README.md'),'Worktree working line\nShared line\nNew working line\n');fs.writeFileSync(path.join(dirs[0],'untracked.txt'),'Generated untracked file\n');
}

const keys = ['claude:qa-native-a', 'claude:qa-native-b'];
const portServer = net.createServer(); await new Promise(r => portServer.listen(0, '127.0.0.1', r));
const port = portServer.address().port; await new Promise(r => portServer.close(r));
const config = path.join(scratch, 'config.json');
const settings = { mode: 'scratch', home, dataDir: data, port, runtimeRoot, serverRoot: path.join(runtimeRoot, 'server') };
if(responsive){const width=Number(process.env.HYDOR_RESPONSIVE_WIDTH||390);assert(Number.isInteger(width)&&width>=300&&width<1024);const height=Number(process.env.HYDOR_RESPONSIVE_HEIGHT||820);assert(Number.isInteger(height)&&height>=480&&height<=2160);settings.proofWindowSize={width,height};}
if(engineering&&process.env.HYDOR_ENGINEERING_WIDTH){const width=Number(process.env.HYDOR_ENGINEERING_WIDTH);assert(Number.isInteger(width)&&width>=300&&width<=4096);settings.proofWindowSize={width,height:820};}
fs.writeFileSync(config, JSON.stringify(settings));
const livePid = () => spawnSync('lsof', ['-t', '-iTCP:8790', '-sTCP:LISTEN'], { encoding: 'utf8' }).stdout.trim();
const before = livePid();
const helper = fs.readFileSync(path.join(root, 'tauri-client/src-tauri/src/backend-host.cjs'), 'utf8');
const bootstrap = spawnHost(helper,JSON.parse(fs.readFileSync(config,'utf8')), { stdio: ['pipe', 'pipe', 'inherit'] });
const lines = readline.createInterface({ input: bootstrap.stdout });
const ready = await new Promise((resolve, reject) => {
 const timer = setTimeout(() => reject(Error('Scratch bootstrap timeout')), 35000);
 lines.once('line', line => { clearTimeout(timer); resolve(JSON.parse(line)); });
 bootstrap.once('exit', code => { clearTimeout(timer); reject(Error('Scratch bootstrap exited: ' + code)); });
});
let task;
try {
 const responseTask = await fetch(`http://127.0.0.1:${port}/api/tasks`, { method: 'POST', headers: { cookie: 'wa_session=' + ready.token, origin: `http://127.0.0.1:${port}`, 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Native paused QA schedule', prompt: 'Scratch fixture; never run an agent.', agent: 'claude', cwd: dirs[0], enabled: false, schedule: { kind: 'daily', time: '09:00' } }) });
 assert(responseTask.ok, 'create paused scratch task'); task = (await responseTask.json()).task;
 const db = new Database(path.join(data, 'hydor.db')), now = Date.now();
 if(engineering){for(const [key,cwd] of [['claude:qa-git-main',repo],['claude:qa-git-worktree',dirs[0]]]){const file=path.join(home,key.replaceAll(':','-')+'.jsonl');fs.writeFileSync(file,'');db.prepare('insert into sessions (key,agent,id,path,cwd,created_at,updated_at) values (?,?,?,?,?,?,?)').run(key,'claude',key.split(':')[1],file,cwd,now,now);}}
 for (let i = 0; i < keys.length; i++) db.prepare('insert into app_sessions (key,agent,title,cwd,created_at,updated_at) values (?,?,?,?,?,?)').run(keys[i], 'claude', 'Native QA ' + i, dirs[i], now, now);
 db.prepare('update app_sessions set cwd = ?, worktree = ? where key = ?').run(repo, JSON.stringify({path:dirs[0],repo,branch:'qa-worktree',base:'main'}), keys[0]);
 db.prepare('update app_sessions set pinned = 1 where key = ?').run(keys[1]);
 const parent = 'claude:qa-parent', scheduled = 'claude:qa-scheduled';
 for (const [key, extra] of [[parent, {}], ['claude:qa-child-task', { parent, sidebarRole: 'task' }], ['codex:qa-internal-review', { parent, sidebarRole: 'internal' }], [scheduled, { space: 'qaproject', automations: { task: task.id } }]]) {
  db.prepare('insert into app_sessions (key,agent,title,cwd,created_at,updated_at,extra) values (?,?,?,?,?,?,?)').run(key, key.split(':')[0], key, dirs[0], now, now, JSON.stringify(extra));
 }
 db.prepare('update app_sessions set pinned = 1 where key = ?').run(parent);
 db.prepare('insert into spaces (id,data,created_at) values (?,?,?)').run('qaproject', JSON.stringify({ id: 'qaproject', name: 'BulkLoads QA', color: 'blue', folder: dirs[0], createdAt: now }), now);
 db.prepare('insert into task_runs (id,task_id,trigger,started_at,ended_at,status,summary,key) values (?,?,?,?,?,?,?,?)').run('qa-recorded-run', task.id, 'schedule', now - 1000, now, 'done', 'Scratch recorded review', scheduled);
 db.close();
 const recorded = await fetch(`http://127.0.0.1:${port}/api/automations/tasks/${task.id}/runs`, { headers: { cookie: 'wa_session=' + ready.token } });
 assert(recorded.ok, 'Generated recorded-run fixture is readable');
 const recordedRun = (await recorded.json()).runs.find(run => run.id === 'qa-recorded-run');
 assert.equal(recordedRun?.status, 'done', 'Generated completion uses the canonical run outcome');
 assert.equal(recordedRun?.key, scheduled, 'Generated history retains its scheduled session');
 const projectCheck = await fetch(`http://127.0.0.1:${port}/api/projects`, { headers: { cookie: 'wa_session=' + ready.token } });
 assert(projectCheck.ok, 'Scratch project fixture: ' + (await projectCheck.text()).slice(0, 400));
 const response = await fetch(`http://127.0.0.1:${port}/api/browser/settings`, { method: 'PUT', headers: { cookie: 'wa_session=' + ready.token, origin: `http://127.0.0.1:${port}`, 'content-type': 'application/json' }, body: JSON.stringify({ enabled: true, chrome: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true }) });
 assert(response.ok, 'scratch browser settings');
} finally { bootstrap.stdin.end(); await new Promise(r => bootstrap.once('exit', r)); lines.close(); }
if(process.env.HYDOR_TEST_STALE_OWNER==='1'){
 assert(Number.isInteger(ready.supervisorPid)&&ready.supervisorPid>1);assert.throws(()=>process.kill(ready.supervisorPid,0));
 fs.writeFileSync(path.join(data,'tauri-host.lock'),JSON.stringify({pid:ready.supervisorPid}),{mode:0o600});
}
if(!engineering&&!responsive&&!media&&process.env.HYDOR_BRIDGE_ONLY!=='1'){
 fs.mkdirSync(path.join(data,'browser/adblock'),{recursive:true,mode:0o700});for(const dir of [path.join(data,'browser'),path.join(data,'browser/adblock')])assert.equal(fs.statSync(dir).mode&0o077,0,'Generated statistics parents remain private');
 const {createStats}=createRequire(import.meta.url)(path.join(root,'desktop/adblock-stats.cjs'));
 const stats=createStats({file:path.join(data,'browser/adblock/stats.json'),timers:false});
 for(let i=0;i<10;i++)stats.record({kind:i<7?'ad':'tracker',host:'generated-workspace.invalid',site:'generated-workspace.invalid',type:'script'});stats.flush();
}
// GUI regression can exclude all native Keychain access; protected-vault acceptance uses
// native-headless.mjs with the production namespace compiled out.
settings.nativeVault = false; settings.bridgeFixtureFolder = dirs[0]; fs.writeFileSync(config, JSON.stringify(settings));
const browserEvents=[];
const pages = http.createServer((req, res) => { if(req.url.startsWith('/qa-media')){res.setHeader('Content-Type','text/html');res.end(`<title>Generated media QA</title><style>body{margin:0;background:#123c56;color:white}video{position:fixed;left:20px;top:20px;width:300px;height:160px}output{position:fixed;left:20px;top:220px}</style><video controls muted loop></video><output></output><script>const v=document.querySelector('video'),out=document.querySelector('output');function update(){out.textContent='Media loop '+(v.loop?'on':'off')+' muted '+(v.muted?'on':'off')+' controls '+(v.controls?'on':'off');}new MutationObserver(update).observe(v,{attributes:true});v.addEventListener('volumechange',update);update();</script>`);return;} if(req.url==='/qa-frame'){browserEvents.push('generated-child-loaded');fs.writeFileSync(path.join(scratch,'browser-events.json'),JSON.stringify(browserEvents));res.setHeader('Content-Type','text/html');res.end('<textarea style="position:absolute;left:5px;top:5px;width:200px;height:40px"></textarea>');return;} if(req.url.startsWith('/qa-event?')){browserEvents.push(req.url);fs.writeFileSync(path.join(scratch,'browser-events.json'),JSON.stringify(browserEvents));res.writeHead(204);res.end();return;}res.setHeader('Content-Type', 'text/html'); res.end(`<title>Native QA ${req.url}</title><style>html{background:#123c56;color:white}input,button{position:fixed;left:20px;width:240px;height:40px;box-sizing:border-box}input{top:20px}button{top:100px}</style><input aria-label="Generated QA input" oninput="document.title='QA typed '+this.value"><button onclick="location.href='/submitted?value='+encodeURIComponent(document.querySelector('input').value)">Submit generated QA</button><p style="position:fixed;top:160px">Local QA fixture</p><div contenteditable="true" style="position:fixed;left:20px;top:230px;width:240px;min-height:40px;border:1px solid white"></div><iframe src="http://localhost:${req.headers.host.split(':').pop()}/qa-frame" style="position:fixed;left:20px;top:320px;width:300px;height:100px;border:0"></iframe><script>for(const type of ['pointerdown','focusin','input'])document.addEventListener(type,event=>fetch('/qa-event?'+new URLSearchParams({type,target:event.target.tagName,value:event.target.value||'',title:document.title,x:event.clientX||0,y:event.clientY||0})));</script>`); });
await new Promise(r => pages.listen(0, '127.0.0.1', r));
const script = path.join(scratch, 'proof-script.js'), proof = path.join(scratch, 'proof.json');
fs.writeFileSync(script, fs.readFileSync(path.join(root, 'tauri-client/tests', responsive ? 'responsive-workspace-proof.js' : engineering ? 'engineering-proof.js' : media ? 'media-proof.js' : process.env.HYDOR_BRIDGE_ONLY === '1' ? 'desktop-bridge-proof.js' : 'workspace-proof.js'), 'utf8').replace('__FIXTURES__', JSON.stringify({ keys, dirs, repo, gitHashes, width:settings.proofWindowSize?.width, task: task.id, page: `http://127.0.0.1:${pages.address().port}` })));
const log = fs.openSync(path.join(scratch, 'native.log'), 'w');
const env = Object.fromEntries(['PATH', 'LANG', 'TZ', 'TERM', 'HOME'].filter(k => process.env[k]).map(k => [k, process.env[k]]));
env.CUDA_VISIBLE_DEVICES = '';
// Native macOS Keychain needs the login environment; the Node supervisor sets its child's scratch HOME itself.
const executable = process.env.HYDOR_TAURI_EXE || path.join(root, 'tauri-client/src-tauri/target/release/hydor-tauri');
const app = spawn(executable, ['-ApplePersistenceIgnoreState','YES','--scratch-backend', config, '--scratch-proof', proof, '--scratch-script', script,...(visible?['--scratch-visible']:[])], { env, stdio: ['ignore', log, log] });
try {
 const exit = await Promise.race([new Promise(resolve => app.once('exit', resolve)), new Promise((_, reject) => { const timer = setTimeout(() => reject(Error('Native workspace timed out')), 120000); timer.unref(); })]);
 const result = fs.existsSync(proof) ? JSON.parse(fs.readFileSync(proof, 'utf8')) : null;
 assert.equal(exit, 0, JSON.stringify(result)); assert.equal(result?.ok, true, 'Native WebKit proof missing');
 assert.deepEqual(result.nativeMediaPolicy,{fixture:true,microphoneDenied:true,cameraDenied:true},'Actual scratch media adapter refuses capture');
 assert.deepEqual(result.nativeLinks,{fixture:true,defaultReads:0,defaultRequests:0,received:0},'Scratch never queries or changes the OS default browser');
 assert.deepEqual(result.nativeDesktopSettings,{fixture:true,fullDiskRequests:0},'Scratch never opens Full Disk Access settings');
 assert.deepEqual(result.nativeTray,{fixture:true,iconInstalled:false,actionsWithoutSideEffects:true},'All native menu actions stay free of OS side effects in scratch');
 assert.equal(livePid(), before, 'Live backend PID changed');
 if(media){for(const key of ['mediaMenu','mediaToggles','mediaExactState','mediaChangedDocumentDenied','mediaControlRevoked'])assert.equal(result[key],true,key);}
 if(responsive){for(const key of ['compactResize','heightPersistence','terminalWorktree','terminalReattach','browserLayout'])assert.equal(result[key],true,key);}
 if(!engineering&&!responsive&&!media&&process.env.HYDOR_BRIDGE_ONLY!=='1'){assert.equal(result.fullDiskAccess,true,'Actual fixed native privacy settings action');assert.equal(result.forkUpdateStatus,true,'Actual rendered fork update status');assert.equal(result.eventReconnect,true,'Actual event transport replacement after online');assert.equal(result.sessionContextMenu,true,'Actual per-session streamed context menu');assert.equal(result.sessionRichEditing,true,'Actual per-session rich-editor paste/copy/undo');assert.equal(result.sessionIframeEditing,true,'Actual per-session cross-process iframe editing');assert(browserEvents.includes('generated-child-loaded'),'Generated cross-process iframe reached its explicitly allowed fixture server');assert.equal(result.contextLongPressNoClick,true,'Context long press cannot click the generated form');assert(browserEvents.some(url=>url.includes('type=input&target=INPUT&value=native-qa')), 'Generated page received typed QA text');assert(browserEvents.some(url=>url.includes('type=pointerdown&target=BUTTON')), 'Generated page received QA button pointer');}
 if(!engineering&&!responsive&&!media&&process.env.HYDOR_BRIDGE_ONLY!=='1'){for(const key of ['filteringPrivateStats','filteringPrivateReset','filteringSettingsQuery'])assert.equal(result[key],true,key);const stats=JSON.parse(fs.readFileSync(path.join(data,'browser/adblock/stats.json'),'utf8'));assert.equal(stats.ads,0);assert.equal(stats.trackers,0);}
 assert(!fs.existsSync(path.join(data, 'vault.key')), 'No plaintext scratch vault key');
 if(engineering){assert.equal(git(['-C',repo,'rev-parse','HEAD']),gitHashes.main,'Main branch unchanged');assert.equal(git(['-C',dirs[0],'log','-1','--format=%s']),'Native engineering selected change');assert.equal(git(['-C',dirs[0],'status','--porcelain']),'?? untracked.txt','Only the excluded generated file remains');assert.equal(fs.readFileSync(path.join(dirs[0],'untracked.txt'),'utf8'),'Generated untracked file\n');assert.equal(git(['-C',repo,'remote']), '','No external Git remote');}
 if(visible){assert.equal(result.documentVisibility,'visible','Actual workspace document must be visible');result.visibleConsole={before:visibleBefore,after:requireVisibleConsole()};result.visibleVerification=true;}else{assert.equal(result.documentVisibility,'hidden','Default workspace fixture must remain hidden');result.visibleVerification=false;}
 fs.writeFileSync(proof,JSON.stringify(result,null,2)+'\n');
 console.log('PASS native WebKit workspace:', JSON.stringify(result));
 if(process.env.HYDOR_TEST_STALE_OWNER==='1')console.log('PASS actual Tauri startup recovered a leftover legacy owner under its kernel lifetime lease.');
 console.log('Proof:', proof);
} finally {
 if (app.exitCode === null) { app.kill('SIGTERM'); await new Promise(r => app.once('exit', r)); }
 fs.closeSync(log); pages.closeAllConnections(); await new Promise(r => pages.close(r));
 spawnSync(path.join(runtimeRoot, 'bin/tmux'), ['-S', path.join(data, 'tmux.sock'), 'kill-server'], { stdio: 'ignore' });
}
