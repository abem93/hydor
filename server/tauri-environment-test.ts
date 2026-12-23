// Exercise the real supervisor environment construction without starting any process or listener.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const data = process.env.DATA_DIR;
assert(data && data.startsWith('/tmp/'), 'Scratch DATA_DIR only');
const scratch = fs.mkdtempSync(path.join(data, 'tauri-env-'));
const home = path.join(scratch, 'home'), serverRoot = path.join(scratch, 'server');
fs.mkdirSync(home); fs.mkdirSync(path.join(serverRoot, 'dist/server'), { recursive: true });
fs.writeFileSync(path.join(serverRoot, 'package.json'), JSON.stringify({ version: JSON.parse(fs.readFileSync('package.json', 'utf8')).version }));
fs.writeFileSync(path.join(serverRoot, 'dist/server/index.js'), '// vault.key.tauri.sealed');
const source = fs.readFileSync(path.resolve('tauri-client/src-tauri/src/backend-host.cjs'), 'utf8');
const boundary = source.indexOf('// On macOS the native parent');
assert(boundary > 0, 'Environment construction must precede ownership and process startup');
function environment(mode: string, headless = false, configured = false, loginFails = false, nativeDesktop = false, nativeDownloadProtection = false, markerExecutable = true) {
  const config = { mode, home, dataDir: scratch, serverRoot, port: mode === 'managed' ? 8790 : 43210,
    nativeVault: true, headless, nativeDesktop, nativeDownloadProtection, nativeDownloadExecutable: markerExecutable ? path.join(scratch, 'actual-native-parent') : undefined, appPath: path.join(scratch, 'Hydor Tauri.app') };
  return vm.runInNewContext(source.slice(0, boundary) + '\n;({env,scratch});', {
    process: { argv: [process.execPath, JSON.stringify(config)], execPath: process.execPath,
      env: { PATH: '/usr/bin:/bin', HOME: '/not-the-fixture', HYDOR_DESKTOP_DOWNLOAD_MARKER: 'fd-v1', HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE: '/untrusted-inherited-parent', ...(mode === 'scratch' ? {PREVIEW_PORT:'0',APPS_PORT:'0',HYDOR_EMBED:'off'} : {}), ...(configured ? { HTTPS_PROXY: 'http://fixture.invalid:8080' } : {}) } },
    require: (name: string) => {
      if (name === 'node:child_process') return { fork: () => { throw Error('No processes in environment test'); }, spawnSync: (_shell: string, args: string[], options: {env:Record<string,string>;timeout:number}) => { assert.deepEqual(Array.from(args).slice(0,1), ['-ilc']); assert.equal(options.env.HOME, home); assert.equal(options.timeout, 10000); if (mode !== 'managed') throw Error('Scratch must not read a login shell'); if (loginFails) return {status:1}; return {status:0, stdout:'shell chatter__HYDOR_ENV__PATH=/fixture/bin\0CLAUDE_CONFIG_DIR=/fixture/claude\0CODEX_HOME=/fixture/codex\0NODE_OPTIONS=fixture-blocked\0'}; } };
      return require(name);
    },
  }).env as Record<string, string>;
}
try {
  assert.equal(environment('managed',false,false,false,true).HYDOR_OWNED_BROWSER,'streamed');
  assert.equal(environment('managed',false,false,false,true).HYDOR_DESKTOP_DOWNLOAD_MARKER,undefined);
  assert.equal(environment('managed',false,false,false,true,true).HYDOR_DESKTOP_DOWNLOAD_MARKER,'fd-v1');
  assert.equal(environment('managed',false,false,false,true,true).HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE,path.join(scratch,'actual-native-parent'));
  assert.equal(environment('managed',false,false,false,true,true,false).HYDOR_DESKTOP_DOWNLOAD_MARKER,undefined);
  assert.equal(environment('managed',true,false,false,true,true).HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE,undefined);
  assert.equal(environment('managed',true,false,false,true,true).HYDOR_DESKTOP_DOWNLOAD_MARKER,undefined);
  assert.equal(environment('managed',false,false,false,false,true).HYDOR_DESKTOP_DOWNLOAD_MARKER,undefined);
  assert.equal(environment('managed',true,false,false,true).HYDOR_OWNED_BROWSER,undefined);
  const normal = environment('managed');
  assert.equal(normal.HYDOR_OWNED_BROWSER,undefined);
  assert.equal(normal.HYDOR_DESKTOP_DOWNLOAD_MARKER,undefined);
  assert.equal(normal.HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE,undefined);
  assert.equal(normal.PREVIEW_PORT, undefined, 'Normal app must retain the upstream preview listener default');
  assert.equal(normal.APPS_PORT, undefined, 'Normal app must retain the upstream web-app listener default');
  assert.equal(normal.NODE_ENV, 'production');
  assert.equal(normal.HYDOR_ISOLATED, undefined); assert.equal(normal.HYDOR_EMBED, undefined);
  assert.equal(normal.HOME, home); assert.equal(normal.DATA_DIR, scratch);
  assert.equal(normal.CLAUDE_CONFIG_DIR, '/fixture/claude');
  assert.equal(normal.CODEX_HOME, '/fixture/codex');
  assert.equal(normal.SECRET, undefined);
  assert.equal(normal.CLAUDE_BIN, undefined); assert.equal(normal.CODEX_BIN, undefined);
  fs.mkdirSync(path.join(home, '.config'));
  const configFile = path.join(home, '.config/hydor.env');
  fs.writeFileSync(path.join(home, '.config/naget-agent.env'), 'CLAUDE_BIN=/fixture/legacy\nAPPS_PORT=43212\n');
  fs.writeFileSync(configFile, 'CLAUDE_BIN=/fixture/custom-claude\nPREVIEW_PORT=43211\nFIXTURE_API_TOKEN="fixture-only"\nCLAUDE_CONFIG_DIR=/fixture/config-profile\nCODEX_HOME=/fixture/config-codex\nHOST=0.0.0.0\nPORT=1\nHYDOR_ROOT=/wrong-runtime\nHYDOR_DESKTOP_BROWSER=wrong\nHYDOR_OWNED_BROWSER=streamed\nHYDOR_DESKTOP_UPDATABLE=1\nHYDOR_DESKTOP_CACHE=/wrong-cache\nDYLD_INSERT_LIBRARIES=blocked\nNODE_OPTIONS=blocked\nHYDOR_WEB_DIST=/wrong-build\n');
  const configured = environment('managed', false, true);
  assert.equal(configured.CLAUDE_BIN, '/fixture/custom-claude');
  assert.equal(configured.PREVIEW_PORT, '43211');
  assert.equal(configured.APPS_PORT, '43212');
  assert.equal(configured.CLAUDE_CONFIG_DIR, '/fixture/config-profile');
  assert.equal(configured.CODEX_HOME, '/fixture/config-codex');
  assert.equal(configured.HOST, '127.0.0.1'); assert.equal(configured.PORT, '8790');
  assert.equal(configured.HYDOR_ROOT, serverRoot);
  assert.equal(configured.HYDOR_DESKTOP_UPDATABLE, '0');
  assert.equal(configured.HYDOR_DESKTOP_BROWSER, undefined);
  assert.equal(configured.HYDOR_OWNED_BROWSER, undefined);
  assert.equal(configured.HYDOR_DESKTOP_DOWNLOAD_MARKER, undefined);
  assert.equal(configured.HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE, undefined);
  assert.equal(configured.HYDOR_DESKTOP_CACHE, path.join(home,'Library/Caches/HydorTauri'));
  assert.equal(configured.DYLD_INSERT_LIBRARIES, undefined);
  const fallback = environment('managed', false, true, true);
  assert(fallback.PATH.includes('/opt/homebrew/bin'));
  assert.equal(fallback.FIXTURE_API_TOKEN, 'fixture-only');
  assert.equal(configured.FIXTURE_API_TOKEN, 'fixture-only');
  assert.equal(configured.HTTPS_PROXY, 'http://fixture.invalid:8080');
  assert.equal(configured.NODE_OPTIONS, undefined);
  assert.equal(configured.HYDOR_WEB_DIST, undefined);
  const isolated = environment('scratch');
  assert.equal(isolated.FIXTURE_API_TOKEN, undefined);
  fs.writeFileSync(configFile, 'DATA_DIR=/unapproved-data\n');
  assert.throws(() => environment('managed'), /approved data directory/);
  fs.unlinkSync(configFile);
  fs.unlinkSync(path.join(home, '.config/naget-agent.env'));
  assert.equal(isolated.PREVIEW_PORT, '0'); assert.equal(isolated.APPS_PORT, '0');
  assert.equal(isolated.CLAUDE_BIN, path.join(home, '.local/bin/claude'), 'Scratch must not probe a real Claude installation');
  assert.equal(isolated.CODEX_BIN, path.join(home, '.local/bin/codex'), 'Scratch must not probe the bundled real Codex');
  assert.equal(isolated.HYDOR_ISOLATED, '1'); assert.equal(isolated.CUDA_VISIBLE_DEVICES, '');
  const headless = environment('managed', true);
  assert.equal(headless.PREVIEW_PORT, undefined); assert.equal(headless.APPS_PORT, undefined);
  assert.equal(headless.HYDOR_DESKTOP, undefined); assert.equal(headless.HYDOR_NATIVE_HOST, 'tauri');
  assert.throws(() => environment('invalid'), /Unknown backend mode/);
  console.log('PASS Tauri environment: normal preview/web-app defaults, isolated disabled listeners, private scratch profiles, managed login/config settings, pinned ownership and rejected startup hooks.');
} finally { fs.rmSync(scratch, { recursive: true, force: true }); }
