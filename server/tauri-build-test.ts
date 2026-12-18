// Generated build inputs only. Never packages or launches an actual app.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
const { prepareRuntime } = await import(pathToFileURL(path.resolve('tauri-client/scripts/prepare-runtime.mjs')).href);
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
const root = fs.mkdtempSync(path.join(process.env.DATA_DIR!, 'tauri-build-'));
const client = path.join(root, 'client');
fs.mkdirSync(path.join(client, 'scripts'), { recursive: true });
const source = path.join(root, 'source.txt'), compiled = path.join(root, 'compiled.txt');
const staged = path.join(root, 'runtime.txt'), notice = path.join(root, 'notice.txt');
const npm = path.join(root, 'npm.cjs');
const stage = path.join(client, 'scripts/stage-runtime.mjs');
try {
  fs.writeFileSync(source, 'new fork feature');fs.writeFileSync(compiled, 'old upstream build');fs.writeFileSync(staged, 'previous candidate');
  fs.writeFileSync(npm, `const fs=require('node:fs');if(process.argv.slice(2).join(' ')!=='run build')process.exit(90);const source=fs.readFileSync('source.txt','utf8');if(source==='invalid source')process.exit(17);if(process.env.HYDOR_FRESH_WEB_BUILD!=='1')process.exit(91);if(process.env.NODE_ENV!=='production')process.exit(92);if(process.env.HYDOR_ISOLATED!=='1')process.exit(93);fs.writeFileSync('compiled.txt',source);`);
  fs.writeFileSync(path.join(client, 'scripts/verify-fork-policy.mjs'), `// Generated policy fixture.\n`);
  fs.writeFileSync(stage, `import fs from 'node:fs';fs.copyFileSync('compiled.txt','runtime.txt');`);
  fs.writeFileSync(path.join(client, 'scripts/license-native.mjs'), `import fs from 'node:fs';fs.writeFileSync('notice.txt','generated notices');`);
  // Reproduce stale staging before the fix: packaging success alone cannot prove current source.
  assert.equal(spawnSync(process.execPath, [stage], { cwd: root }).status, 0);
  assert.notEqual(fs.readFileSync(staged, 'utf8'), fs.readFileSync(source, 'utf8'));
  const options = { root, client, node: process.execPath, npm, env: { ...process.env, NODE_ENV: 'development', HYDOR_ISOLATED: '1', HYDOR_FRESH_WEB_BUILD: '0' } };
  prepareRuntime(options);
  assert.equal(options.env.NODE_ENV, 'development', 'production compilation does not mutate the caller');
  assert.equal(options.env.HYDOR_FRESH_WEB_BUILD, '0', 'candidate mode does not mutate the caller environment');
  assert.equal(fs.readFileSync(staged, 'utf8'), 'new fork feature', 'packaging must contain current compiled source');
  assert.equal(fs.readFileSync(notice, 'utf8'), 'generated notices');
  fs.writeFileSync(source, 'invalid source');fs.writeFileSync(notice, 'previous notices');
  assert.throws(() => prepareRuntime(options), /Runtime preparation failed \(17\)/);
  assert.equal(fs.readFileSync(staged, 'utf8'), 'new fork feature', 'failed builds must not replace runtime resources');
  assert.equal(fs.readFileSync(notice, 'utf8'), 'previous notices', 'failed builds must not replace notices');
  console.log('PASS Tauri preparation: stale-output reproduction, production frontend, retained isolation, current-source rebuild and failed-build resource preservation.');
} finally { fs.rmSync(root, { recursive: true, force: true }); }
