// Real Vite builds of generated pages only; no installed or staged app is changed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
const repo = process.cwd();
const root = fs.mkdtempSync(path.join(process.env.DATA_DIR!, 'tauri-web-assets-'));
const out = path.join(root, 'output');
const stale = path.join(out, 'assets', 'old-release.js');
try {
  fs.mkdirSync(path.dirname(stale), { recursive: true });
  fs.writeFileSync(stale, 'old-generated-release');
  fs.writeFileSync(path.join(root, 'index.html'), '<html><body><script type="module" src="/main.js"></script></body></html>');
  fs.writeFileSync(path.join(root, 'main.js'), "globalThis.fixtureBuild = 'current-fixture-build';");
  const build = (fresh: boolean) => {
    const result = spawnSync(process.execPath, [path.join(repo, 'node_modules/vite/bin/vite.js'), 'build', root, '--config', path.join(repo, 'vite.config.ts'), '--outDir', out], {
      cwd: repo, env: { ...process.env, HYDOR_FRESH_WEB_BUILD: fresh ? '1' : '0' }, encoding: 'utf8', timeout: 120_000, maxBuffer: 2 << 20,
    });
    assert.equal(result.status, 0, `${result.error ?? ''}\n${result.stdout}\n${result.stderr}`);
    assert(fs.readFileSync(path.join(out, 'index.html'), 'utf8').includes('assets/'), 'the generated entry references its compiled assets');
  };
  build(false);
  assert(fs.existsSync(stale), 'ordinary builds preserve earlier chunks for existing tabs');
  build(true);
  assert(!fs.existsSync(stale), 'standalone candidates must not accumulate old release chunks');
  const chunks = fs.readdirSync(path.join(out, 'assets')).filter(name => name.endsWith('.js'));
  assert(chunks.some(name => fs.readFileSync(path.join(out, 'assets', name), 'utf8').includes('current-fixture-build')), 'the current page remains compiled');
  console.log('PASS real Vite: ordinary retention, fresh candidate assets and current compiled page.');
} finally { fs.rmSync(root, { recursive: true, force: true }); }
