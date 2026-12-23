// Actual packaged native host; every account, page, cookie, file and directory is generated.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import net from 'node:net';
import crypto from 'node:crypto';
import readline from 'node:readline';
import {createRequire} from 'node:module';
import {spawn, spawnSync} from 'node:child_process';
import {spawnHost} from './host.mjs';
assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN, '1', 'The native fixture must not use Keychain');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const app = path.join(root, 'tauri-client/src-tauri/target/release/bundle/macos/Hydor Tauri.app');
const runtime = process.env.HYDOR_TEST_RUNTIME || path.join(app, 'Contents/Resources/runtime');
const executable = process.env.HYDOR_TAURI_EXE || path.join(app, 'Contents/MacOS/hydor-tauri');
const scratch = fs.realpathSync(fs.mkdtempSync('/tmp/hydor-native-downloads-'));
const home = path.join(scratch, 'home'), data = path.join(scratch, 'data');
for (const dir of [home, data, path.join(home, 'Downloads'), path.join(home, '.claude'), path.join(home, '.codex')]) fs.mkdirSync(dir, {recursive: true, mode: 0o700});
const key = crypto.randomBytes(32); fs.writeFileSync(path.join(data, 'vault.key'), key, {mode: 0o600});
const report = Buffer.from('<script>fetch("/must-not-run")</script>Generated report.');
const unexpected = Buffer.from('Generated distinct unexpected program payload.');
const picture = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a3ioAAAAASUVORK5CYII=', 'base64');
const slow = Buffer.alloc(256 * 1024); for (let i = 0; i < slow.length; i++) slow[i] = i % 251;
const legacy = Buffer.alloc(128 * 1024); for (let i = 0; i < legacy.length; i++) legacy[i] = (i * 7) % 251;
const legacyId = 500, legacyOffset = 64 * 1024;
const requests = [];
const pages = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://generated');
  requests.push({method: req.method, path: req.url, range: req.headers.range, referer: req.headers.referer, cookie: (req.headers.cookie || '').includes('generated_download=yes')});
  if (url.pathname === '/files' || url.pathname === '/slow' || url.pathname === '/unexpected') {
    res.setHeader('content-type', 'text/html'); res.setHeader('set-cookie', 'generated_download=yes; HttpOnly; SameSite=Lax; Path=/');
    const links = url.pathname === '/files' ? '<a href="/file/report.txt" download>Report</a><img src="/file/picture.png">' : url.pathname === '/slow' ? '<a href="/file/slow.bin" download>Long file</a><a href="/file/slow.bin?stop=1" download="stopped.bin">Stop file</a>' : '<a href="/file/unexpected.txt" download>Listed document</a>';
    res.end('<title>Generated downloads</title>' + links); return;
  }
  if (url.pathname.startsWith('/file/')) {
    if (!(req.headers.cookie || '').includes('generated_download=yes')) {res.writeHead(403); res.end(); return;}
    const bytes = url.pathname.endsWith('picture.png') ? picture : url.pathname.endsWith('slow.bin') ? slow : url.pathname.endsWith('legacy.bin') ? legacy : url.pathname.endsWith('unexpected.txt') ? unexpected : report;
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    const from = range ? Number(range[1]) : 0, to = range && range[2] ? Math.min(Number(range[2]), bytes.length - 1) : bytes.length - 1;
    res.statusCode = range ? 206 : 200;
    res.setHeader('content-type', url.pathname.endsWith('.png') ? 'image/png' : 'application/octet-stream');
    res.setHeader('content-length', String(to - from + 1)); res.setHeader('etag', '"generated-download-v1"'); res.setHeader('last-modified', 'Wed, 23 Dec 2026 10:00:00 GMT');
    res.setHeader('content-disposition', 'attachment; filename="' + (url.pathname.endsWith('unexpected.txt') && req.method !== 'HEAD' ? 'unexpected.exe' : path.basename(url.pathname)) + '"');
    if (range) res.setHeader('content-range', `bytes ${from}-${to}/${bytes.length}`);
    if (req.method === 'HEAD') {res.end(); return;}
    if (url.pathname.endsWith('slow.bin')) {
      let at = from;
      const timer = setInterval(() => {if (at > to) {clearInterval(timer); res.end(); return;} const end = Math.min(at + 8192, to + 1); res.write(bytes.subarray(at, end)); at = end;}, 20);
      res.once('close', () => clearInterval(timer));
    } else res.end(bytes.subarray(from, to + 1));
    return;
  }
  res.writeHead(404); res.end();
});
await new Promise(resolve => pages.listen(0, '127.0.0.1', resolve));
const pageOrigin = `http://127.0.0.1:${pages.address().port}`;
const listener = net.createServer(); await new Promise(r => listener.listen(0, '127.0.0.1', r)); const port = listener.address().port; await new Promise(r => listener.close(r)); assert.notEqual(port, 8790);
const settings = {mode: 'scratch', home, dataDir: data, port, runtimeRoot: runtime, serverRoot: path.join(runtime, 'server'), nativeVault: false};
const config = path.join(scratch, 'config.json'); fs.writeFileSync(config, JSON.stringify(settings));
const livePid = () => spawnSync('lsof', ['-t', '-iTCP:8790', '-sTCP:LISTEN'], {encoding: 'utf8'}).stdout.trim(); const before = livePid();
let native, log;
try {
  const bootstrap = spawnHost(fs.readFileSync(path.join(root, 'tauri-client/src-tauri/src/backend-host.cjs'), 'utf8'), settings, {stdio: ['pipe', 'pipe', 'inherit']});
  const lines = readline.createInterface({input: bootstrap.stdout});
  try {
    const ready = await new Promise((resolve, reject) => {const timer = setTimeout(() => reject(Error('Generated bootstrap timeout')), 35000); lines.once('line', line => {clearTimeout(timer); resolve(JSON.parse(line));}); bootstrap.once('exit', code => {clearTimeout(timer); reject(Error('Bootstrap stopped: ' + code));});});
    const headers = {cookie: 'wa_session=' + ready.token, origin: `http://127.0.0.1:${port}`, 'content-type': 'application/json'};
    const call = async (url, body, method = body === undefined ? 'GET' : 'POST') => {const res = await fetch(`http://127.0.0.1:${port}` + url, {method, headers, ...(body === undefined ? {} : {body: JSON.stringify(body)})}); assert(res.ok, url + ': ' + res.status); return res.json();};
    await call('/api/tour', {version: 1000});
    const browsers = await call('/api/browser/settings'), chrome = browsers.chromes.find(c => c.source !== 'desktop' && !c.shell); assert(chrome, 'Real Chromium is required');
    const wrapper = path.join(home, 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'); fs.mkdirSync(path.dirname(wrapper), {recursive: true});
    const quote = s => "'" + s.replaceAll("'", "'\\''") + "'";
    fs.writeFileSync(wrapper, `#!/bin/sh\nexec ${quote(chrome.path)} --use-mock-keychain --password-store=basic "$@"\n`, {mode: 0o700});
    await call('/api/browser/settings', {enabled: true, chrome: wrapper, headless: true, blockPrivate: false}, 'PUT');
    await call('/api/browser/browsing/prefs', {home: pageOrigin + '/files', suggest: false, importOffered: true}, 'PATCH');
    const denied = await fetch(`http://127.0.0.1:${port}/api/browser/browsing/grabs/scan`, {method: 'POST', headers, body: JSON.stringify({tab: 'generated'})}); assert.equal(denied.status, 409, 'Headless bootstrap has no owned desktop capability');
  } finally {const exited = new Promise(r => bootstrap.once('exit', r)); bootstrap.stdin.end(); if (bootstrap.exitCode === null) await exited; lines.close();}
  // Seed a stopped, generated bootstrap database with an Electron-style resumable pair.
  const part = path.join(home, 'Downloads/.hydor-500-0-0123456789.part'), legacyUrl = pageOrigin + '/file/legacy.bin';
  fs.writeFileSync(part, legacy.subarray(0, legacyOffset), {mode: 0o600}); fs.linkSync(part, part + '.keep');
  const Database = createRequire(path.join(runtime, 'server/package.json'))('better-sqlite3'), db = new Database(path.join(data, 'hydor.db'));
  try {db.transaction(() => {
    db.prepare('insert into browser_grabs(id,created,page_url,page_title,site,dir,state,paused) values(?,?,?,?,?,?,?,?)').run(legacyId, Date.now(), pageOrigin + '/files', 'Generated legacy download', '127.0.0.1', path.join(home, 'Downloads'), 'paused', 'app');
    db.prepare('insert into browser_grab_items(grab,n,url,host,name,size,state,received,key,part,resume) values(?,?,?,?,?,?,?,?,?,?,?)').run(legacyId, 0, legacyUrl, new URL(pageOrigin).host, 'legacy.bin', legacy.length, 'paused', legacyOffset, '500:0:0123456789', part, JSON.stringify({etag: '"generated-download-v1"', lastModified: 'Wed, 23 Dec 2026 10:00:00 GMT', total: legacy.length, urlChain: [legacyUrl]}));
  })();} finally {db.close();}
  const script = path.join(scratch, 'proof-script.js'), proof = path.join(scratch, 'proof.json'); log = fs.openSync(path.join(scratch, 'native.log'), 'w');
  fs.writeFileSync(script, fs.readFileSync(path.join(root, 'tauri-client/tests/owned-grabs-proof.js'), 'utf8').replace('__FIXTURE__', JSON.stringify({pageOrigin, legacyId})));
  native = spawn(executable, ['-ApplePersistenceIgnoreState', 'YES', '--scratch-backend', config, '--scratch-proof', proof, '--scratch-script', script], {env: {PATH: process.env.PATH, HOME: home, CUDA_VISIBLE_DEVICES: ''}, stdio: ['ignore', log, log]});
  const exit = await Promise.race([new Promise(r => native.once('exit', r)), new Promise((_, reject) => {const timer = setTimeout(() => reject(Error('Native download proof timed out')), 120000); timer.unref();})]);
  const result = fs.existsSync(proof) ? JSON.parse(fs.readFileSync(proof, 'utf8')) : null; fs.writeFileSync(path.join(scratch, 'requests.json'), JSON.stringify(requests, null, 2));
  assert.equal(exit, 0, JSON.stringify(result)); assert.equal(result?.ok, true, JSON.stringify(result)); assert.equal(result.cookieExposed, false); assert.equal(result.personalBrowserDeferred, true);
  const downloads = path.join(home, 'Downloads');
  for (const [name, bytes] of [['report.txt', report], ['picture.png', picture], ['slow.bin', slow], ['legacy.bin', legacy]]) {
    const file = path.join(downloads, name); assert(fs.readFileSync(file).equals(bytes), name + ': exact bytes'); assert.equal(fs.statSync(file).mode & 0o777, 0o600);
    const quarantine = spawnSync('/usr/bin/xattr', ['-p', 'com.apple.quarantine', file], {encoding: 'utf8'}); assert.equal(quarantine.status, 0); assert.equal(parseInt(quarantine.stdout.split(';')[0], 16) & 0x81, 0x81, name + ': quarantine retained through finalization');
  }
  assert.deepEqual(fs.readdirSync(downloads).sort(), ['legacy.bin', 'picture.png', 'report.txt', 'slow.bin']);
  assert(!requests.some(r => r.path === '/must-not-run'), 'Download target executes no document script');
  assert(requests.some(r => r.path === '/file/legacy.bin' && r.range === 'bytes=' + legacyOffset + '-'), 'Cold legacy pair resumes its exact offset');
  assert(requests.some(r => r.path === '/file/slow.bin' && /^bytes=\d+-$/.test(r.range || '')), 'Actual Range resume');
  assert(requests.filter(r => r.path.startsWith('/file/') && r.method === 'GET').every(r => r.cookie), 'Cookie stays in Chromium');
  assert(requests.some(r => r.path === '/file/report.txt' && r.method === 'GET' && r.referer === pageOrigin + '/files'), 'Job retains the page referrer');
  assert.equal(livePid(), before); assert(fs.readFileSync(path.join(data, 'vault.key')).equals(key)); assert(!fs.existsSync(path.join(data, 'vault.key.tauri.sealed')));
  fs.writeFileSync(proof, JSON.stringify({...result, hostVerification: {exactBytes: true, quarantineRetained: true, privateFiles: true, noExecutedDownload: true, rangeResume: true, legacyKeepAdopted: true, cookiesInChromium: true, pageReferrer: true, noLeftoverParts: true, liveBackendUnchanged: true, generatedKeyUnchanged: true}}, null, 2) + '\n');
  console.log('PASS packaged native download workflow; proof:', proof);
} finally {
  if (native && native.exitCode === null && native.signalCode === null) {const exited = new Promise(r => native.once('exit', r)); native.kill('SIGTERM'); await exited;}
  if (log !== undefined) fs.closeSync(log); pages.closeAllConnections(); await new Promise(r => pages.close(r));
}
