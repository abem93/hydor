// Actual loopback CDP transport with generated executables; no real Chromium, Keychain or website.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { BROWSING_PROFILE, DESKTOP_CHROME, type ChromeInfo } from '../../shared/browser.ts';
import { config } from '../config.ts';
import { Chromium } from './session.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
fs.mkdirSync(config.dataDir, { recursive: true });
const root = fs.realpathSync(fs.mkdtempSync(path.join(config.dataDir, 'owned-session-')));
const record = path.join(root, 'protocol.jsonl');
const worker = path.join(root, 'browser.cjs');
const ws = createRequire(path.resolve('package.json')).resolve('ws');
fs.writeFileSync(worker, `const fs=require('node:fs');const {WebSocketServer}=require(${JSON.stringify(ws)});const mode=process.argv[2];const log=v=>fs.appendFileSync(${JSON.stringify(record)},JSON.stringify(v)+'\\n');const server=new WebSocketServer({host:'127.0.0.1',port:0,verifyClient:()=>mode!=='connect-fail'});server.on('listening',()=>{log({kind:'launch',mode,pid:process.pid,args:process.argv.slice(3)});process.stderr.write('DevTools listening on ws://127.0.0.1:'+server.address().port+'/devtools/browser/generated\\n')});server.on('connection',socket=>socket.on('message',raw=>{const msg=JSON.parse(raw);log({kind:'command',mode,method:msg.method,params:msg.params});const failed=mode==='init-fail'&&msg.method==='Browser.getVersion';socket.send(JSON.stringify({id:msg.id,...(failed?{error:{message:'Generated CDP initialization failure'}}:{result:msg.method==='Browser.getVersion'?{userAgent:'Generated Chromium/1.0'}:{}})}));if(msg.method==='Generated.disconnect')socket.close();if(msg.method==='Browser.close')setTimeout(()=>process.exit(0),10)}));`);
const quote = (s: string) => "'" + s.replaceAll("'", "'\\''") + "'";
const executable = (mode: string): ChromeInfo => {
  const file = path.join(root, mode + '.sh');
  fs.writeFileSync(file, `#!/bin/sh\nexec ${quote(process.execPath)} ${quote(worker)} ${quote(mode)} "$@"\n`, { mode: 0o700 });
  return { path: file, source: 'system', label: 'Generated CDP fixture' };
};
const records = (): any[] => fs.readFileSync(record, 'utf8').trim().split('\n').map(s => JSON.parse(s));
const gone = (pid: number) => assert.throws(() => process.kill(pid, 0), (error: unknown) => (error as NodeJS.ErrnoException).code === 'ESRCH');
const originalFlavor = process.env.HYDOR_DESKTOP_FLAVOR;
process.env.HYDOR_DESKTOP_FLAVOR = 'tauri';
let engine: Chromium | undefined;
try {
  await assert.rejects(Chromium.start(BROWSING_PROFILE, { path: DESKTOP_CHROME, source: 'desktop', label: 'Unavailable Electron engine' }, true), /owned Chromium executable/);
  engine = await Chromium.start(BROWSING_PROFILE, executable('ok'), true);
  assert.equal(engine.native, false, 'An owned CDP engine must not pretend to be an Electron native view');
  assert.equal(engine.ua, 'Generated Chromium/1.0');
  assert.equal(engine.dir, path.join(fs.realpathSync(config.dataDir), 'browser/native-profiles/personal'));
  const launch = records().find(x => x.kind === 'launch' && x.mode === 'ok');
  assert(launch.args.some((arg: string) => arg.startsWith('--proxy-server=')), 'Existing network guard proxy is retained');
  assert(!launch.args.includes('--password-store=basic'));
  assert(!launch.args.includes('--use-mock-keychain'));
  assert(!launch.args.includes('--no-sandbox'));
  assert(records().some(x => x.kind === 'command' && x.method === 'Target.setAutoAttach'));
  const marker = path.join(engine.dir, 'generated-profile-state');fs.writeFileSync(marker, 'retain sign-in profile state');
  await engine.close();gone(launch.pid);engine = undefined;
  assert.equal(fs.readFileSync(marker, 'utf8'), 'retain sign-in profile state');
  for (const mode of ['connect-fail', 'init-fail']) {
    await assert.rejects(Chromium.start(BROWSING_PROFILE, executable(mode), true), mode === 'init-fail' ? /Generated CDP initialization failure/ : /401/);
    gone(records().find(x => x.kind === 'launch' && x.mode === mode).pid);
    const pids = JSON.parse(fs.readFileSync(path.join(config.dataDir, 'browser/pids.json'), 'utf8'));
    assert.deepEqual(pids, [], 'Failed initialization leaves no tracked process');
  }
  engine = await Chromium.start(BROWSING_PROFILE, executable('reopened'), true);
  assert.equal(fs.readFileSync(marker, 'utf8'), 'retain sign-in profile state', 'A failed connection must not clear profile contents');
  const reopened = records().find(x => x.kind === 'launch' && x.mode === 'reopened');
  const disconnected = new Promise<void>(resolve => engine!.cdp.onClose(resolve));
  await engine.cdp.send('Generated.disconnect');
  await disconnected;
  await engine.close();gone(reopened.pid);engine = undefined;
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(config.dataDir, 'browser/pids.json'), 'utf8')), []);
  console.log('PASS owned personal session: actual CDP transport, proxy, persistent profile, no Electron sentinel, awaited close and failed connection/init cleanup.');
} finally {
  await engine?.close();
  if (originalFlavor === undefined) delete process.env.HYDOR_DESKTOP_FLAVOR;else process.env.HYDOR_DESKTOP_FLAVOR = originalFlavor;
  fs.rmSync(root, { recursive: true, force: true });
}
