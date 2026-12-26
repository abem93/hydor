// Private IPC supervisor for the app-owned backend. No existing server is adopted.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { randomUUID } = require('node:crypto');
const { fork, spawnSync } = require('node:child_process');
const readline = require('node:readline');
const net = require('node:net');
const argument = process.argv[1];
const c = JSON.parse(argument.startsWith('{') ? argument : fs.readFileSync(argument, 'utf8'));
const scratch = c.mode === 'scratch';
if (!scratch && c.mode !== 'managed') throw new Error('Unknown backend mode');
if (!scratch && (c.nativeVault !== true || c.port !== 8790 || !path.isAbsolute(c.appPath || '') || !c.appPath.endsWith('.app'))) throw new Error('Managed backend requires a native vault and its own app bundle');
const roots = [...new Set([os.tmpdir(), '/tmp'].map(p => fs.realpathSync(p)))];
for (const key of ['home', 'dataDir']) {
  const p = fs.realpathSync(c[key]);
  if (scratch && !roots.some(root => p.startsWith(root + path.sep))) throw new Error('Scratch directories must be under the system temporary folder');
}
if (scratch && fs.existsSync(path.join(c.dataDir, 'vault.key.sealed'))) throw new Error('Never open an existing sealed vault in a scratch host');
if (!Number.isInteger(c.port) || c.port < 1024 || c.port > 65535 || (scratch && c.port === 8790)) throw new Error('Scratch port must differ from live Hydor');
if (JSON.parse(fs.readFileSync(path.join(c.serverRoot, 'package.json'), 'utf8')).version !== '0.162.0') throw new Error('Backend release mismatch');
// Match the desktop's private backend configuration; fixtures never read login profiles.
function blockedEnvironment(key) {
  return /^(ELECTRON_|DYLD_|NODE_CHANNEL_)/.test(key) || ['NODE_OPTIONS','NODE_PATH','NODE_UNIQUE_ID','LD_PRELOAD','LD_AUDIT','OPENSSL_CONF','OPENSSL_MODULES','OPENSSL_ENGINES'].includes(key);
}
function managedEnvironment() {
  let base = {...process.env};
  const shell = path.isAbsolute(base.SHELL || '') ? base.SHELL : '/bin/zsh';
  for (const key of Object.keys(base)) if (blockedEnvironment(key)) delete base[key];
  const mark = '__HYDOR_ENV__';
  const login = spawnSync(shell, ['-ilc', `printf '%s' '${mark}'; command env -0`], {
    encoding:'utf8',timeout:10000,maxBuffer:1024*1024,stdio:['ignore','pipe','ignore'],
    env:{...base,HOME:c.home,HYDOR_READING_ENV:'1'},
  });
  if (login.status === 0 && typeof login.stdout === 'string' && login.stdout.includes(mark)) {
    const values = {};
    for (const entry of login.stdout.slice(login.stdout.lastIndexOf(mark)+mark.length).split('\0')) {
      const at=entry.indexOf('=');
      if (at>0 && /^[A-Za-z_][A-Za-z0-9_]*$/.test(entry.slice(0,at))) values[entry.slice(0,at)]=entry.slice(at+1);
    }
    if(values.PATH) base={...base,...values};
  } else base.PATH=['/opt/homebrew/bin','/usr/local/bin',base.PATH||'/usr/bin:/bin:/usr/sbin:/sbin'].join(path.delimiter);
  for (const name of ['naget-agent.env','hydor.env']) {
    let text;
    try { text=fs.readFileSync(path.join(c.home,'.config',name),'utf8'); }
    catch(error) { if(error.code==='ENOENT')continue;throw Error('Cannot read backend configuration'); }
    for (const line of text.split('\n')) {
      const match=/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
      if(match)base[match[1]]=match[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
  if(base.DATA_DIR && path.resolve(base.DATA_DIR)!==path.resolve(c.dataDir)) {
    let same=false;try{same=fs.realpathSync(base.DATA_DIR)===fs.realpathSync(c.dataDir);}catch{}
    if(!same)throw Error('Backend configuration differs from the approved data directory');
  }
  for(const key of Object.keys(base))if(blockedEnvironment(key)||key.startsWith('HYDOR_DESKTOP_')||['SHLVL','PWD','OLDPWD','_','HYDOR_READING_ENV','HYDOR_ISOLATED','HYDOR_WEB_DIST','HYDOR_FORK_WEB_DIST','HYDOR_FORK_DATA_DIR','HYDOR_VAULT_PROVIDER','HYDOR_NATIVE_HOST','HYDOR_DESKTOP_BROWSER'].includes(key))delete base[key];
  return base;
}
const env = scratch ? {} : managedEnvironment();
if(scratch)for(const key of ['PATH','LANG','TZ','TERM'])if(process.env[key])env[key]=process.env[key];
env.PATH = [path.dirname(process.execPath), path.resolve(path.dirname(process.execPath), '../../bin'), env.PATH || ''].join(path.delimiter);
if(!env.CLAUDE_CONFIG_DIR)env.CLAUDE_CONFIG_DIR=path.join(c.home,'.claude');
if(!env.CODEX_HOME)env.CODEX_HOME=path.join(c.home,'.codex');
Object.assign(env, {HOME:c.home, DATA_DIR:c.dataDir, HYDOR_ROOT:c.serverRoot, HOST:'127.0.0.1', PORT:String(c.port), NODE_ENV:'production', HYDOR_DESKTOP:'mac', HYDOR_DESKTOP_FLAVOR:'tauri', HYDOR_DESKTOP_FORMAT:'dev', HYDOR_DESKTOP_UPDATABLE:'0', HYDOR_DESKTOP_APP:c.appPath || process.execPath, HYDOR_DESKTOP_CACHE:path.join(c.home,'Library/Caches/HydorTauri')});
if (scratch) {
  Object.assign(env,{PREVIEW_PORT:'0',APPS_PORT:'0',NODE_ENV:'development',HYDOR_EMBED:'off',HYDOR_SUGGEST:'off',HYDOR_ISOLATED:'1',CUDA_VISIBLE_DEVICES:''});
  env.CLAUDE_BIN = path.join(c.home,'.local/bin/claude');
  env.CODEX_BIN = path.join(c.home,'.local/bin/codex');
}
if(c.headless===true){delete env.HYDOR_DESKTOP;delete env.HYDOR_DESKTOP_APP;env.HYDOR_NATIVE_HOST='tauri';}
if(c.nativeDesktop===true&&c.headless!==true)env.HYDOR_OWNED_BROWSER='streamed';else delete env.HYDOR_OWNED_BROWSER;
if(c.nativeDesktop===true&&c.headless!==true&&c.nativeDownloadProtection===true&&typeof c.nativeDownloadExecutable==='string'&&path.isAbsolute(c.nativeDownloadExecutable)){env.HYDOR_DESKTOP_DOWNLOAD_MARKER='fd-v1';env.HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE=c.nativeDownloadExecutable;}else{delete env.HYDOR_DESKTOP_DOWNLOAD_MARKER;delete env.HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE;}
if (c.nativeVault === true) {
  if (!fs.readFileSync(path.join(c.serverRoot,'dist/server/index.js'),'utf8').includes('vault.key.tauri.sealed')) throw new Error('Backend does not support the separate Tauri vault');
  env.HYDOR_VAULT_PROVIDER = 'tauri';
}
// On macOS the native parent (or fixture launcher) must hold this kernel lease.
const lease = fs.realpathSync(c.dataDir) + '.tauri-lease';
if (process.platform === 'darwin') {
  const descriptor = fs.openSync(lease, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
  try {
    const held = fs.fstatSync(descriptor);
    if (!held.isFile() || held.nlink !== 1 || (held.mode & 0o077) !== 0) throw Error('Invalid native ownership lease');
  } finally { fs.closeSync(descriptor); }
  const check = spawnSync('/usr/bin/lockf', ['-kns','-t','0',lease,'/usr/bin/true'], {stdio:'ignore',timeout:2000});
  if (check.status !== 75) throw Error('The native parent must hold the ownership lease');
}

function ownerRecord() {
  let descriptor;
  try {
    descriptor=fs.openSync(lock,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK);
    const stat=fs.fstatSync(descriptor);
    if(!stat.isFile()||stat.nlink!==1||stat.size>512||stat.uid!==fs.statSync(c.dataDir).uid||(stat.mode&0o077)!==0)throw Error('Invalid ownership record');
    const bytes=Buffer.alloc(513);const length=fs.readSync(descriptor,bytes,0,bytes.length,0);
    if(length>512)throw Error('Invalid ownership record');
    const owner=JSON.parse(bytes.subarray(0,length).toString('utf8'));
    if(!Number.isInteger(owner.pid)||owner.pid<=1||owner.pid>2147483647)throw Error('Invalid ownership record');
    if(owner.v!==undefined&&owner.v!==2)throw Error('Unknown ownership record');
    const keys=Object.keys(owner).sort().join(',');if(keys!==(owner.v===2?'pid,started,v':'pid'))throw Error('Unknown ownership fields');
    if(owner.v===2&&(typeof owner.started!=='string'||!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) [A-Z][a-z]{2} +[0-9]{1,2} [0-9]{2}:[0-9]{2}:[0-9]{2} [0-9]{4}$/.test(owner.started)))throw Error('Invalid supervisor identity');
    return {...owner,stat};
  } catch(error) { if(error.code==='ENOENT')return null;throw error; }
  finally { if(descriptor!==undefined)fs.closeSync(descriptor); }
}
function alive(pid) {try{process.kill(pid,0);return true;}catch(error){if(error.code==='ESRCH')return false;throw error;}}
function started(pid) {
  if(process.platform!=='darwin')return null;
  const stamp=spawnSync('/bin/ps',['-p',String(pid),'-o','lstart='],{encoding:'utf8',timeout:2000,env:{PATH:'/usr/bin:/bin',LC_ALL:'C',TZ:'UTC'}});
  return stamp.status===0&&stamp.stdout.trim().length<=64 ? stamp.stdout.trim()||null : null;
}
function stale(owner) {
  if(!alive(owner.pid))return true;
  if(owner.v!==2||typeof owner.started!=='string'||!owner.started)return false;
  const current=started(owner.pid);
  return current!==null&&current!==owner.started;
}
function claim() {
  const before=ownerRecord();
  if(before) {
    if(process.platform!=='darwin'||!stale(before)){const busy=Error('Another or unverified backend owns this data directory');busy.code='OWNER_BUSY';throw busy;}
    const current=fs.lstatSync(lock);
    if(current.ino!==before.stat.ino||current.dev!==before.stat.dev||!current.isFile())throw Error('Ownership changed during recovery');
    fs.unlinkSync(lock);
  }
  const birth=started(process.pid);
  if(process.platform==='darwin'&&!birth)throw Error('Cannot verify the supervisor identity');
  fs.writeFileSync(lock,JSON.stringify(birth?{v:2,pid:process.pid,started:birth}:{pid:process.pid}),{flag:'wx',mode:0o600});
  ownership=ownerRecord();locked=true;
}
const lock = path.join(c.dataDir, 'tauri-host.lock');
let locked = false, ownership;
const origin = `http://127.0.0.1:${c.port}`;
let child, stopping = false, timer, retry, startupRetry, exitCode = 0, generation = 0, token, available = false, signingIn = false;
const crashes = [];
let waitingNativePreflight=false;
const computerStops = new Map();
const computerRequests = new Map();
const notices=c.nativeDesktop===true&&c.headless!==true ? require(path.join(c.serverRoot,'desktop/tauri-notices.cjs')).createNativeNotices({
  createNotices:require(path.join(c.serverRoot,'desktop/notices.cjs')).createNotices, origin,
  send:message=>process.stdout.write(JSON.stringify(message)+'\n'), front:()=>null,
  inApp:notice=>process.stdout.write(JSON.stringify({type:'notification-fallback',generation,notice})+'\n'),
  open:at=>process.stdout.write(JSON.stringify({type:'notification-open',generation,path:at})+'\n'),
  showApp:()=>process.stdout.write(JSON.stringify({type:'notification-open',generation,path:null})+'\n'),
}) : null;
const vaultUi=c.nativeDesktop===true&&c.headless!==true ? require(path.join(c.serverRoot,'desktop/tauri-vault-ui.cjs')).createVaultRequests({
  current:()=>({generation,available:available&&!stopping,child}),
  send:(proc,message,callback)=>proc.send(message,callback),
  reply:message=>process.stdout.write(JSON.stringify(message)+'\n'),
}) : null;
const passwordRequests=c.nativeDesktop===true&&c.headless!==true ? require(path.join(c.serverRoot,'desktop/tauri-password-requests.cjs')).createPasswordRequests({
  current:()=>({generation,available:available&&!stopping,child}),
  send:(proc,message,callback)=>proc.send(message,callback),
  reply:message=>process.stdout.write(JSON.stringify(message)+'\n'),
}) : null;
const printRequests=c.nativeDesktop===true&&c.headless!==true ? require(path.join(c.serverRoot,'desktop/tauri-print-requests.cjs')).createPrintRequests({
  current:()=>({generation,available:available&&!stopping,child}),
  send:(proc,message,callback)=>proc.send(message,callback),
  reply:message=>process.stdout.write(JSON.stringify(message)+'\n'),
}) : null;
const filterRequests=c.nativeDesktop===true&&c.headless!==true ? require(path.join(c.serverRoot,'desktop/tauri-filter-requests.cjs')).createFilterRequests({
  current:()=>({generation,available:available&&!stopping,child}),send:(proc,message,callback)=>proc.send(message,callback),reply:message=>process.stdout.write(JSON.stringify(message)+'\n'),
}) : null;
let noticesRestored=false;

function answerComputer(id,ok) {
  const pending=computerRequests.get(id);if(!pending)return;
  clearTimeout(pending.timer);computerRequests.delete(id);
  if(!stopping&&pending.generation===generation&&child===pending.proc&&child.connected)
    child.send({type:'reply',id:pending.originalId,ok,error:ok?undefined:'Native computer controls did not confirm the request'},()=>{});
}
function forgetComputerRequests() { for(const pending of computerRequests.values())clearTimeout(pending.timer);computerRequests.clear(); }
function requestComputer(proc,message) {
  if(typeof message.id!=='string'||!/^[a-zA-Z0-9-]{1,128}$/.test(message.id))return;
  const operation=message.what==='computer-controls'?{what:'computer-controls'}:message.what==='glow'&&message.show===false?{what:'glow',show:false}:message.what==='esc'&&message.on===false?{what:'esc',on:false}:null;
  if(!operation){proc.send({type:'reply',id:message.id,ok:false,error:'Unknown native computer control'});return;}
  if(computerRequests.size>=8){proc.send({type:'reply',id:message.id,ok:false,error:'Native computer controls are busy'});return;}
  const id=randomUUID(),expiresAt=Date.now()+1250;
  const timer=setTimeout(()=>answerComputer(id,false),1500);timer.unref();
  computerRequests.set(id,{proc,originalId:message.id,generation,timer,what:operation.what});
  process.stdout.write(JSON.stringify({type:'computer-request',id,generation,expiresAt,...operation})+'\n');
}
const permissionRequests = new Map();
function permissionReply(id,ok,answer={}) {
  const pending=permissionRequests.get(id);if(!pending)return;
  clearTimeout(pending.timer);permissionRequests.delete(id);
  if(!stopping&&pending.generation===generation&&child===pending.proc&&child.connected)
    child.send({type:'reply',id:pending.originalId,ok,...(ok?answer:{error:'Native permission request did not complete'})},()=>{});
}
function requestPermissions(proc,message) {
  if(typeof message.id!=='string'||!/^[a-zA-Z0-9-]{1,128}$/.test(message.id))return;
  if(message.what!=='permissions'&&(message.what!=='request'||!['accessibility','screen'].includes(message.which)))return;
  if(permissionRequests.size>=4){proc.send({type:'reply',id:message.id,ok:false,error:'Native permission requests are busy'});return;}
  const id=randomUUID(),delay=message.what==='permissions'?1250:12000;
  const timer=setTimeout(()=>permissionReply(id,false),delay+250);timer.unref();
  permissionRequests.set(id,{proc,originalId:message.id,generation,timer});
  process.stdout.write(JSON.stringify({type:'mac-permission-request',id,generation,expiresAt:Date.now()+delay,what:message.what,...(message.what==='request'?{which:message.which}:{})})+'\n');
}
function forgetPermissionRequests(){for(const pending of permissionRequests.values())clearTimeout(pending.timer);permissionRequests.clear();}

function stopReply(id,ok,stopped=0) { process.stdout.write(JSON.stringify({type:'computer-stop-reply',id,ok,stopped})+'\n'); }
function forgetStops() { for(const [id,pending] of computerStops){clearTimeout(pending.timer);stopReply(id,false);}computerStops.clear(); }
function finish() {
  vaultUi?.reset();passwordRequests?.reset();printRequests?.reset();filterRequests?.reset();
  notices?.close();
  clearTimeout(timer); clearTimeout(retry); clearTimeout(startupRetry);
  if(locked&&scratch)try {
    const sock=require(path.join(c.serverRoot,'dist/server/terminal-socket.js')).terminalSocket(c.dataDir,false);
    spawnSync(path.resolve(path.dirname(process.execPath),'../../bin/tmux'),['-S',sock,'kill-server'],{stdio:'ignore',timeout:5000});
  } catch {}
  try { const current=locked&&ownerRecord();if(current&&current.pid===process.pid&&current.stat.ino===ownership.stat.ino&&current.stat.dev===ownership.stat.dev)fs.unlinkSync(lock); } catch {}
  process.exit(exitCode);
}
function stop(code=0) {
  if(stopping)return; stopping=true;vaultUi?.reset();passwordRequests?.reset();printRequests?.reset();filterRequests?.reset();exitCode=code;clearTimeout(timer);clearTimeout(retry);clearTimeout(startupRetry);
  if(!child || child.exitCode !== null || child.signalCode !== null)return finish();
  child.kill('SIGTERM'); const kill=setTimeout(()=>child?.kill('SIGKILL'),15000);kill.unref();
}
process.on('SIGTERM',()=>stop()); process.on('SIGINT',()=>stop());
readline.createInterface({input:process.stdin}).on('line',line=>{
  try {
    const message=JSON.parse(line);
    if(message.type==='shutdown')return stop();
    if(message.type==='vault-client-request'){vaultUi?.request(message);return;}
    if(message.type==='password-client-request'){passwordRequests?.request(message);return;}
    if(message.type==='print-client-request'){printRequests?.request(message);return;}
    if(message.type==='filter-client-request'){filterRequests?.request(message);return;}
    if(message.type==='notification-reply'||message.type==='notification-event'){notices?.receive(message);return;}
    if(message.type==='notification-in-view'&&message.generation===generation){notices?.inView();return;}
    if(message.type==='notification-client-request'&&notices&&available&&message.generation===generation&&typeof message.id==='string'&&/^[0-9a-f-]{36}$/.test(message.id)&&['state','test','quick-failed','quick-shortcut'].includes(message.op)){
      const epoch=generation,proc=child;
      const task=message.op==='state'?notices.state():message.op==='quick-failed'
        ? (typeof message.payload?.body==='string'&&Array.from(message.payload.body).length<=200?notices.quickFailure(message.payload.body):Promise.reject(Error('Invalid Quick ask notice')))
        : message.op==='quick-shortcut'
          ? (typeof message.payload?.shown==='string'&&Array.from(message.payload.shown).length<=80?notices.quickShortcut(message.payload.shown):Promise.reject(Error('Invalid Quick ask shortcut notice')))
          : notices.test(message.payload?.title,message.payload?.body);
      Promise.resolve(task).then(answer=>{
        if(!stopping&&child===proc&&generation===epoch)process.stdout.write(JSON.stringify({type:'notification-client-reply',id:message.id,generation:epoch,ok:true,answer})+'\n');
      },()=>{if(!stopping&&child===proc&&generation===epoch)process.stdout.write(JSON.stringify({type:'notification-client-reply',id:message.id,generation:epoch,ok:false})+'\n');});
      return;
    }
    if(message.type==='native-preflight-ready'&&waitingNativePreflight&&c.headless===true){waitingNativePreflight=false;clearTimeout(timer);launch();return;}
    if(message.type==='sign-in') { signIn();return; }
    if(message.type==='computer-stop'&&typeof message.id==='string'&&/^[a-zA-Z0-9-]{1,64}$/.test(message.id)) {
      const id=message.id;
      if(computerStops.has(id))return;
      if(stopping||!child?.connected||message.generation!==generation||computerStops.size>=8){stopReply(id,false);return;}
      const timer=setTimeout(()=>{computerStops.delete(id);stopReply(id,false);},5000);timer.unref();
      computerStops.set(id,{timer,generation});
      child.send({type:'app-ask',id:'tauri-computer-stop:'+id,what:'computer-stop'},error=>{if(error&&computerStops.has(id)){clearTimeout(timer);computerStops.delete(id);stopReply(id,false);}});
      return;
    }
    if(message.type==='computer-control-reply'&&typeof message.id==='string'){
      const pending=computerRequests.get(message.id);
      if(pending&&message.generation===generation&&pending.generation===generation&&message.what===pending.what)answerComputer(message.id,message.ok===true);
      return;
    }
    if(message.type==='mac-permission-reply'&&typeof message.id==='string'){
      const pending=permissionRequests.get(message.id),answer=message.answer;
      if(pending&&message.generation===generation&&pending.generation===generation){
        const valid=message.ok===true&&typeof answer?.accessibility==='boolean'&&['granted','unknown'].includes(answer?.screen);
        permissionReply(message.id,valid,valid?{accessibility:answer.accessibility,screen:answer.screen}:{});
      }
      return;
    }
    if(message.type==='vault-reply'&&typeof message.id==='string'&&child?.connected) {
      child.send({type:'reply',id:message.id,ok:message.ok===true,...(message.answer||{}),...(message.error?{error:message.error}:{})});
    }
  } catch { stop(1); }
});
process.stdin.on('end',()=>stop());
function signIn() {
  if(signingIn||!available||!child?.connected)return;
  signingIn=true;
  child.send({type:'app-ask',id:'tauri-sign-in',what:'sign-in',...(token?{token}:{})});
}
function launch() {
  if(stopping)return;
  generation++;available=false;signingIn=false;notices?.reset(generation);
  if(c.nativeDesktop===true)process.stdout.write(JSON.stringify({type:'computer-generation',generation})+'\n');
  const proc = fork(path.join(c.serverRoot,'dist/server/index.js'), [], {env, cwd:c.serverRoot, detached:process.platform!=='win32', stdio:['ignore',c.headless===true?'pipe':'ignore',c.headless===true?'inherit':'ignore','ipc']});
  child = proc;
  if(c.headless===true)proc.stdout?.pipe(process.stderr);
  timer = setTimeout(()=>stop(1),30000);
  proc.on('error',()=>stop(1));
  proc.on('exit',()=>{
    vaultUi?.reset();passwordRequests?.reset();printRequests?.reset();filterRequests?.reset();
    available=false;signingIn=false;forgetStops();forgetComputerRequests();forgetPermissionRequests();
    process.stdout.write(JSON.stringify({type:'backend-stopped',generation})+'\n');
    clearTimeout(timer);
    // Only the process group created for this backend; tmux's detached server survives a crash.
    if(process.platform!=='win32')try{process.kill(-proc.pid,'SIGTERM');}catch{}
    if(stopping)return finish();
    const now=Date.now();crashes.push(now);while(crashes[0]<now-60000)crashes.shift();
    if(crashes.length>5){exitCode=1;return finish();}
    retry=setTimeout(launch,1000);
  });
  proc.on('message',async m=>{
    if(stopping || child!==proc)return;
    try {
      if(vaultUi?.answer(proc,m))return;
      if(passwordRequests?.answer(proc,m))return;
      if(printRequests?.answer(proc,m))return;
      if(filterRequests?.answer(proc,m))return;
      if(m.type==='notice'&&notices){void notices.notify(m).catch(()=>{});return;}
      if(m.type==='awake'&&!scratch) { process.stdout.write(JSON.stringify({type:'awake',on:m.on===true,pid:proc.pid})+'\n');return; }
      if(m.type==='ask'&&c.nativeVault===true&&['vault-store','vault-seal','vault-unseal'].includes(m.what)) { process.stdout.write(JSON.stringify({...m,type:'vault-request'})+'\n');return; }
      if(m.type==='ask'&&c.nativeDesktop===true&&(m.what==='permissions'||(m.what==='request'&&['accessibility','screen'].includes(m.which)))){requestPermissions(proc,m);return;}
      if(m.type==='ask'&&c.nativeDesktop===true&&(m.what==='computer-controls'||(m.what==='glow'&&m.show===false)||(m.what==='esc'&&m.on===false))){requestComputer(proc,m);return;}
      if(m.type==='ask') proc.send(m.what==='vault-store'?{type:'reply',id:m.id,ok:true,store:'none',real:false}:{type:'reply',id:m.id,ok:false,error:'Native capability is not implemented in this scratch supervisor'});
      if(c.nativeDesktop===true&&['computer','esc','glow','pointer'].includes(m.type)){process.stdout.write(JSON.stringify({...m,type:'computer-event',event:m.type,generation})+'\n');return;}
      if(m.type==='app-answer'&&typeof m.id==='string'&&m.id.startsWith('tauri-computer-stop:')) {
        const id=m.id.slice('tauri-computer-stop:'.length),pending=computerStops.get(id);
        if(!pending||pending.generation!==generation)return;
        clearTimeout(pending.timer);computerStops.delete(id);
        const n=m.answer?.stopped,ok=m.ok===true&&Number.isSafeInteger(n)&&n>=0;
        stopReply(id,ok,ok?n:0);return;
      }
      if(m.type==='ready') {
        if(new URL(m.url).origin!==origin)return stop(1);
        available=true;
        if(c.headless===true){clearTimeout(timer);process.stdout.write(JSON.stringify({type:'ready',headless:true,url:origin+'/',pid:proc.pid,supervisorPid:process.pid,generation})+'\n');return;}
        signIn();
      }
      if(m.type==='app-answer'&&m.id==='tauri-sign-in') {
        if(!m.ok||typeof m.answer?.token!=='string')return stop(1);
        const signedIn=m.answer.token;
        const renewed=typeof token==='string'&&token!==signedIn;
        const fixture=scratch ? await fetch(origin+'/api/tour',{method:'POST',headers:{origin,'content-type':'application/json',cookie:'wa_session='+signedIn},body:JSON.stringify({version:1000})}) : {ok:true};
        if(child!==proc||stopping)return;
        if(!fixture.ok)return stop(1);
        token=signedIn;signingIn=false;clearTimeout(timer);
        process.stdout.write(JSON.stringify({type:'ready',url:origin+'/',token,pid:proc.pid,supervisorPid:process.pid,generation,renewed})+'\n');
        if(notices&&!noticesRestored){noticesRestored=true;void notices.restore();}
      }
    } catch { stop(1); }
  });
}
// A dead native parent's backend may need a moment to release its port. Wait without touching its data.
let recoveryUntil=0, reportedWait=false;
try {
  const before=ownerRecord();
  if(process.platform==='darwin'&&before&&(before.v===2||stale(before)))recoveryUntil=Date.now()+5000;
} catch { stop(1); }
function claimAndLaunch() {
  if(stopping)return;
  try { claim();
    if(c.headless===true&&c.nativePreflight===true){waitingNativePreflight=true;timer=setTimeout(()=>stop(1),300000);timer.unref();process.stdout.write(JSON.stringify({type:'native-preflight'})+'\n');}
    else launch();
  }
  catch(error) {
    if(error.code==='OWNER_BUSY'&&Date.now()<recoveryUntil)startupRetry=setTimeout(claimAndLaunch,100);
    else stop(1);
  }
}
function probePort() {
  if(stopping)return;
  const probe=net.createServer();
  probe.once('error',error=>{
    if(error.code==='EADDRINUSE'&&Date.now()<recoveryUntil){
      if(!reportedWait){reportedWait=true;process.stdout.write(JSON.stringify({type:'starting',phase:'previous-backend-stopping'})+'\n');}
      startupRetry=setTimeout(probePort,100);
    }
    else stop(1);
  });
  probe.listen(c.port,'127.0.0.1',()=>probe.close(claimAndLaunch));
}
probePort();
