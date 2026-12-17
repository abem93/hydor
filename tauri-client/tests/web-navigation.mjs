// Shared React navigation in isolated desktop and phone web contexts; never starts an agent.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import readline from 'node:readline';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {Browser} from '../../scripts/guide-shots/cdp.mjs';
import {spawnHost} from './host.mjs';
const root=path.resolve(import.meta.dirname,'../..');
const scratch=fs.realpathSync(fs.mkdtempSync('/tmp/hydor-web-nav-'));
const home=path.join(scratch,'home'),data=path.join(scratch,'data');
fs.mkdirSync(home);fs.mkdirSync(data);
const socket=net.createServer();await new Promise(r=>socket.listen(0,'127.0.0.1',r));
const port=socket.address().port;await new Promise(r=>socket.close(r));assert.notEqual(port,8790);
const host=spawnHost(fs.readFileSync(path.join(root,'tauri-client/src-tauri/src/backend-host.cjs'),'utf8'),{mode:'scratch',home,dataDir:data,port,serverRoot:root},{stdio:['pipe','pipe','pipe']});
const exited=new Promise(r=>host.once('exit',r));let stderr='';host.stderr.on('data',b=>stderr+=b);
const lines=readline.createInterface({input:host.stdout});let browser;
try {
 const ready=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Scratch startup timeout')),35000);lines.once('line',line=>{clearTimeout(timer);try{resolve(JSON.parse(line));}catch(e){reject(e);}});host.once('exit',code=>{clearTimeout(timer);reject(Error(`Scratch host exited ${code}: ${stderr.slice(-300)}`));});});
 const base=`http://127.0.0.1:${port}`;
 const r=await fetch(base+'/api/tasks',{method:'POST',headers:{cookie:`wa_session=${ready.token}`,origin:base,'content-type':'application/json'},body:JSON.stringify({name:'Shared navigation paused QA',prompt:'Generated fixture; never run.',agent:'claude',cwd:home,enabled:false,schedule:{kind:'daily',time:'09:00'}})});
 assert(r.ok,'Paused fixture task');
 const tips=await fetch(base+'/api/tips',{method:'PUT',headers:{cookie:`wa_session=${ready.token}`,origin:base,'content-type':'application/json'},body:JSON.stringify({on:false})});assert(tips.ok,'Disable scratch teaching overlays');
 const Database=createRequire(import.meta.url)('better-sqlite3'),db=new Database(path.join(data,'hydor.db')),now=Date.now();
 db.prepare('insert into app_sessions (key,agent,title,cwd,created_at,updated_at) values (?,?,?,?,?,?)').run('claude:qa-web-navigation','claude','Generated navigation fixture',home,now,now);db.close();
 if(process.platform==='darwin'&&!process.env.CHROME)process.env.CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
 browser=await Browser.launch();
 const uniqueSelection=`(() => {const a=[...document.querySelectorAll('[data-rail] [aria-current="page"]')];return a.length===1&&a[0].matches('[data-tour="nav-scheduled"]');})()`;
 for(const mobile of [false,true]){
  const page=await browser.page();await page.viewport(mobile?390:1280,820,{scale:1,mobile});await page.cookie('wa_session',ready.token,base);await page.goto(base);
  await page.waitFor('!!document.querySelector(\'[data-tour="sidebar-search"]\')');
  assert.equal(await page.eval('typeof window.hydorDesktop'),'undefined','Web route requires no native bridge');
  if(mobile)await page.click('button[aria-label="Menu"]');
  const selector=mobile?'[data-tour="sidebar-search"] [data-tour="nav-scheduled"]':'[data-rail] [data-tour="nav-scheduled"]';
  await page.waitFor(`!!document.querySelector(${JSON.stringify(selector)})?.getClientRects().length`);
  await page.eval(`window.__navigationDocument=true;document.querySelector(${JSON.stringify(selector)}).focus()`);
  if(mobile)await page.key(' ','Space',32);
  else {
   // CDP needs the Enter character as well as its key code to activate a native button.
   await page.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r'});
   await page.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  }
  try {await page.waitFor(`location.pathname==='/settings'&&new URLSearchParams(location.search).get('s')==='tasks'&&document.body.textContent.includes('Shared navigation paused QA')`);} catch(error) {await page.shot(path.join(scratch,'failure.webp'));console.error('Navigation diagnostics',await page.eval('({path:location.pathname+location.search,focus:document.activeElement?.outerHTML.slice(0,450),text:document.body.innerText.slice(0,1800)})'));throw error;}
  assert.equal(await page.eval('window.__navigationDocument'),true,'Shortcut stays in same document');
  if(mobile){
   await page.click('button[aria-label="Menu"]');
   await page.waitFor(`document.querySelector(${JSON.stringify(selector)})?.getAttribute('aria-current')==='page'`);
  }else{
   await page.waitFor(uniqueSelection);
   await page.click(page.byText('Week view'));
   await page.waitFor(`location.pathname==='/agents/schedules'`);await page.waitFor(uniqueSelection);
   assert.equal(await page.eval('window.__navigationDocument'),true,'Calendar route stays in same document');
  }
  await page.shot(path.join(scratch,mobile?'phone.webp':'desktop.webp'));
  assert.deepEqual(page.errors,[],'No browser runtime errors');
  console.log(`PASS: ${mobile?'390px drawer Space-key':'1280px rail Enter-key and calendar'} shared navigation, same document and selected state.`);
 }
 console.log('Isolated screenshots:',scratch);
} finally {
 if(browser)await browser.close();
 host.stdin.end();await exited;lines.close();
 spawnSync(path.join(root,'desktop/build/bin/tmux'),['-S',path.join(data,'tmux.sock'),'kill-server'],{stdio:'ignore'});
}
