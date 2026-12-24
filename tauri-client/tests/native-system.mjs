// Private native System checks; host metrics are read-only and never retained in the proof.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import readline from 'node:readline';
import {spawn, spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN, '1');
assert.equal(process.env.HYDOR_ISOLATED, '1');
assert.equal(process.env.HYDOR_VISIBLE_SYSTEM, '1', 'Visible native QA requires explicit opt-in');
const root = path.resolve(import.meta.dirname, '../..');
const hiddenControl = process.argv.includes('--hidden-control');
const app = path.join(root, 'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtime = path.join(app, 'Contents/Resources/runtime');
const source = JSON.parse(fs.readFileSync(path.join(runtime, 'runtime.json'), 'utf8')).source;
for (const file of ['tauri-client/src-tauri/src/main.rs', 'tauri-client/src-tauri/src/backend-host.cjs', 'web/src/features/system/readings.ts', 'web/src/features/system/SystemResources.tsx', 'web/src/features/system/SystemOverview.tsx', 'web/src/features/system/SystemPage.tsx', 'web/src/features/system/SystemHeader.tsx', 'web/src/features/layout/Rail.tsx']) {
  const old = spawnSync('git', ['show', source.base + ':' + file], {cwd: root, encoding: 'utf8'});
  assert.equal(old.status, 0);
  assert.equal(fs.readFileSync(path.join(root, file), 'utf8'), old.stdout, 'Package source must match: ' + file);
}
const scratch = fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-system-'));
const home = path.join(scratch, 'home'), data = path.join(scratch, 'data');
for (const folder of [home, data, path.join(home, '.claude'), path.join(home, '.codex'), path.join(scratch, 'tmp')]) fs.mkdirSync(folder, {recursive: true, mode: 0o700});
const listener = net.createServer();
await new Promise(resolve => listener.listen(0, '127.0.0.1', resolve));
const port = listener.address().port;
await new Promise(resolve => listener.close(resolve));
assert.notEqual(port, 8790);
const config = path.join(scratch, 'config.json'), proof = path.join(scratch, 'proof.json'), script = path.join(scratch, 'proof.js');
const settings = {mode: 'scratch', home, dataDir: data, port, runtimeRoot: runtime, serverRoot: path.join(runtime, 'server'), nativeVault: false, proofWindowSize: {width: 1280, height: 800}};
fs.writeFileSync(config, JSON.stringify(settings));
const live = () => spawnSync('lsof', ['-t', '-iTCP:8790', '-sTCP:LISTEN'], {encoding: 'utf8'}).stdout.trim();
const before = live();
const host = spawnHost(fs.readFileSync(path.join(root, 'tauri-client/src-tauri/src/backend-host.cjs'), 'utf8'), settings, {stdio: ['pipe', 'pipe', 'ignore']});
const lines = readline.createInterface({input: host.stdout});
const exited = new Promise(resolve => host.once('exit', resolve));
try {
  const ready = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('private System bootstrap timeout')), 35000);
    lines.once('line', line => { clearTimeout(timer); resolve(JSON.parse(line)); });
    host.once('exit', () => { clearTimeout(timer); reject(Error('private System bootstrap stopped')); });
  });
  const response = await fetch(`http://127.0.0.1:${port}/api/tour`, {method: 'POST', headers: {cookie: 'wa_session=' + ready.token, origin: `http://127.0.0.1:${port}`, 'content-type': 'application/json'}, body: JSON.stringify({version: 1000})});
  assert(response.ok);
} finally {host.stdin.end(); await exited; lines.close();}
fs.writeFileSync(script, hiddenControl ? `(async()=>{for(let i=0;i<100&&!document.querySelector('[data-rail]');i++)await new Promise(r=>setTimeout(r,100));window.__hydorScratchProof={done:true,ok:!!document.querySelector('[data-rail]')&&document.visibilityState==='hidden',hiddenControl:true,documentVisibility:document.visibilityState,cookieExposed:document.cookie.includes('wa_session=')};})();` : fs.readFileSync(path.join(root, 'tauri-client/tests/system-proof.js'), 'utf8'));
const env = {PATH: [path.join(runtime, 'node/bin'), path.join(runtime, 'bin'), '/usr/bin', '/bin', '/usr/sbin', '/sbin'].join(':'), HOME: home, DATA_DIR: data, CLAUDE_CONFIG_DIR: path.join(home, '.claude'), CODEX_HOME: path.join(home, '.codex'), HYDOR_TEST_NO_KEYCHAIN: '1', HYDOR_ISOLATED: '1', CUDA_VISIBLE_DEVICES: '', CLAUDE_BIN: path.join(scratch, 'no-claude'), CODEX_BIN: path.join(scratch, 'no-codex'), HYDOR_EMBED: 'off', HYDOR_SUGGEST: 'off', TMPDIR: path.join(scratch, 'tmp')};
const fd = fs.openSync(path.join(scratch, 'native.log'), 'w');
const child = spawn(path.join(app, 'Contents/MacOS/hydor-tauri'), ['-ApplePersistenceIgnoreState', 'YES', '--scratch-backend', config, '--scratch-proof', proof, '--scratch-script', script, '--scratch-visible', ...(hiddenControl ? ['--hidden'] : [])], {env, stdio: ['ignore', fd, fd]});
const gone = new Promise(resolve => child.once('exit', resolve));
try {
  const code = await Promise.race([gone, new Promise((_, reject) => {const timer = setTimeout(() => reject(Error('Native System probe timeout: ' + scratch)), 120000); timer.unref();})]);
  const result = JSON.parse(fs.readFileSync(proof, 'utf8'));
  result.source = source; result.liveBackendUnchanged = live() === before;
  fs.writeFileSync(proof, JSON.stringify(result, null, 2) + '\n');
  console.log('Proof:', proof);
  assert.equal(code, 0, JSON.stringify(result)); assert.equal(result.ok, true, JSON.stringify(result));
  assert.equal(result.documentVisibility, hiddenControl ? 'hidden' : 'visible'); assert.equal(result.cookieExposed, false); assert.equal(result.liveBackendUnchanged, true);
  if (!hiddenControl) for (const key of ['overviewRetry', 'realMonitorPolling', 'lastGoodReadingsRetained', 'monitorRetry', 'cpuPanelNavigation', 'sectionNavigation', 'markerAlignedAcrossSixSwitches']) assert.equal(result[key], true, key);
  assert(!fs.existsSync(path.join(data, 'vault.key.tauri.sealed')));
  console.log(hiddenControl ? 'PASS explicit hidden mode takes precedence over visible scratch QA.' : 'PASS visible native System loading/retry/polling/navigation and sidebar geometry; physical input and perceived performance remain separate.');
} finally {
  if (child.exitCode === null && child.signalCode === null) {child.kill('SIGTERM'); const timer = setTimeout(() => child.kill('SIGKILL'), 5000); await gone; clearTimeout(timer);}
  fs.closeSync(fd);
}
