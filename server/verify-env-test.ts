// scripts/verify-env (an isolated scratch Hydor for reproducing a problem): its start, status, env and stop commands against a
// small stand-in for a built tree (a server that answers /api/health and /api/auth/setup, a CLI that gives a setup token, a
// child process), so it needs no build and starts no real Hydor. Checks that the copy gets a home, temporary folder, data
// folder and agent folders of its own, a free port, nothing of the caller's environment that points at the app in use, a
// password set the way a first run does; that `stop` ends the processes it started and only those (a PID that now belongs to
// another program is left alone), and that a folder that is not its own is never touched.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/verify-env-test.ts && DATA_DIR=/tmp/hydor-test-verify-env node dist/dev/verify-env-test.js
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { APP_ROOT } from './config.ts';

const script = path.join(APP_ROOT, 'scripts', 'verify-env');
const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-verify-env-test-')));
const base = path.join(tmp, 'base');
const tree = path.join(tmp, 'tree');
fs.mkdirSync(base);
let passed = 0;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const alive = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};
const strays: number[] = [];

async function test(name: string, fn: () => unknown) {
  try {
    await fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (e) {
    console.log(`  FAIL ${name}\n       ${(e as Error).stack?.split('\n').slice(0, 5).join('\n       ')}`);
    cleanup();
    process.exit(1);
  }
}

/** Runs the script with an environment like an agent's inside a Hydor session: variables that aim at the app in use. */
const run = (args: string[], extra: Record<string, string> = {}) =>
  spawnSync(process.execPath, [script, ...args], {
    encoding: 'utf8',
    timeout: 60_000,
    env: { PATH: process.env.PATH ?? '', HYDOR_SERVER_PORT: '8790', HYDOR_DATA_DIR: '/home/real/.hydor', GH_TOKEN: 'ghp_realtoken', ANTHROPIC_API_KEY: 'sk-real', ...extra },
  });

function cleanup() {
  for (const p of strays) {
    try {
      process.kill(p, 'SIGKILL');
    } catch {}
  }
  run(['stop', '--base', base, '--name', 'one']);
  run(['stop', '--base', base, '--name', 'two']);
  fs.rmSync(tmp, { recursive: true, force: true });
}

// A tree that "was built": a server that answers like the app's first run does, writes what it was started with, and has a child.
const write = (rel: string, text: string) => {
  fs.mkdirSync(path.dirname(path.join(tree, rel)), { recursive: true });
  fs.writeFileSync(path.join(tree, rel), text);
};
write(
  'dist/server/index.js',
  `const http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const data = process.env.DATA_DIR;
fs.writeFileSync(path.join(data, 'seen-env.json'), JSON.stringify({ ...process.env, cwd: process.cwd() }));
const kid = cp.spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
fs.writeFileSync(path.join(data, 'child.pid'), String(kid.pid));
let password = '';
http.createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    if (req.url === '/api/health') return res.end('{"ok":true,"version":"0.0.0"}');
    if (req.url === '/api/auth/setup' && req.method === 'POST') {
      const b = JSON.parse(body);
      if (b.token !== 'tok-' + process.env.PORT + '-setup' || req.headers.origin !== 'http://127.0.0.1:' + process.env.PORT) { res.statusCode = 403; return res.end('no'); }
      password = b.password;
      res.setHeader('set-cookie', 'wa_session=cookie-for-' + process.env.PORT + '; Path=/; HttpOnly');
      return res.end('{"ok":true}');
    }
    res.statusCode = 404; res.end('{}');
  });
}).listen(Number(process.env.PORT), '127.0.0.1');
process.on('SIGTERM', () => process.exit(0));
`,
);
write('dist/server/cli.js', `if (process.argv[2] === 'setup-token') console.log('tok-' + process.env.PORT + '-setup');\n`);
write('dist/web/index.html', '<!doctype html>\n');

console.log('verify-env');

await test('a tree that is not built is refused with the commands to build it, and nothing is made', () => {
  const r = run(['start', '--root', path.join(tmp, 'nothing'), '--base', base, '--name', 'one']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /has no built app \(dist\/server and dist\/web\)/);
  assert.match(r.stderr, /npm run build/);
  assert.equal(fs.readdirSync(base).length, 0);
  assert.equal(run(['start', '--root', tree, '--base', base, '--name', 'one', '--password', 'short']).status, 1);
  assert.equal(fs.readdirSync(base).length, 0, 'a refused password makes nothing either');
});

let info: any;
await test('start makes a folder of its own, signs in the way a first run does, and says how to reach it', () => {
  const r = run(['start', '--root', tree, '--base', base, '--name', 'one', '--json']);
  assert.equal(r.status, 0, r.stderr + r.stdout);
  info = JSON.parse(r.stdout);
  strays.push(info.pid);
  assert.equal(info.dir, path.join(base, 'hydor-verify-env-one'));
  assert.match(info.url, /^http:\/\/127\.0\.0\.1:\d+$/);
  assert.ok(info.password.length >= 10);
  assert.equal(info.cookie, `cookie-for-${info.port}`, 'the password was set with the token from the CLI and the cookie kept');
  assert.ok(fs.existsSync(path.join(info.dir, '.verify-env')), 'marked as its own');
  assert.equal(fs.statSync(path.join(info.dir, 'state.json')).mode & 0o077, 0, 'the state file holds the password: only its owner reads it');
  assert.ok(alive(info.pid));
  const human = run(['status', '--base', base, '--name', 'one']);
  assert.match(human.stdout, /Scratch Hydor "one" is running/);
  assert.match(human.stdout, new RegExp(info.url.replace(/\./g, '\\.')));
});

await test('the copy has its own home, temporary folder, data folder, agent folders and ports, and nothing that points at the app in use', () => {
  const seen = JSON.parse(fs.readFileSync(path.join(info.dataDir, 'seen-env.json'), 'utf8'));
  for (const k of ['HOME', 'TMPDIR', 'DATA_DIR', 'CLAUDE_CONFIG_DIR', 'CODEX_HOME']) assert.ok(seen[k].startsWith(`${info.dir}${path.sep}`), `${k} is inside the scratch folder: ${seen[k]}`);
  assert.equal(new Set([seen.HOME, seen.TMPDIR, seen.DATA_DIR, seen.CLAUDE_CONFIG_DIR, seen.CODEX_HOME]).size, 5, 'five different folders');
  assert.equal(seen.NODE_ENV, 'development', 'so it never installs a service');
  assert.equal(seen.HYDOR_EMBED, 'off');
  assert.equal(seen.CUDA_VISIBLE_DEVICES, '');
  assert.equal(seen.HOST, '127.0.0.1');
  assert.equal(seen.HYDOR_ROOT, tree);
  assert.equal(seen.cwd, info.home);
  assert.equal(new Set([seen.PORT, seen.PREVIEW_PORT, seen.APPS_PORT]).size, 3, 'three different ports');
  assert.notEqual(seen.PORT, '8790');
  for (const k of ['HYDOR_SERVER_PORT', 'HYDOR_DATA_DIR', 'GH_TOKEN', 'ANTHROPIC_API_KEY']) assert.equal(seen[k], undefined, `${k} of the caller does not reach it`);
  for (const d of [info.home, info.tmp, info.dataDir, info.claude, info.codex]) assert.ok(fs.statSync(d).isDirectory());
});

await test('env prints shell lines for scripts, and a second start reports the copy that runs instead of starting another', () => {
  const lines = run(['env', '--base', base, '--name', 'one']).stdout;
  assert.match(lines, new RegExp(`^export VERIFY_URL='${info.url.replace(/\./g, '\\.')}'$`, 'm'));
  assert.match(lines, new RegExp(`^export VERIFY_COOKIE='wa_session=cookie-for-${info.port}'$`, 'm'));
  const again = run(['start', '--root', tree, '--base', base, '--name', 'one', '--json']);
  assert.match(again.stderr, /is running already/);
  assert.equal(JSON.parse(again.stdout).pid, info.pid);
  assert.equal(run(['list', '--base', base]).stdout.split('\n')[0].split('\t')[1], 'running');
});

await test('stop ends the server and what it started, and removes the folder; a stranger’s process is left alone', async () => {
  const kid = Number(fs.readFileSync(path.join(info.dataDir, 'child.pid'), 'utf8'));
  assert.ok(alive(kid), 'the server’s child runs');
  // Another program, started by hand beside it: never by-name business of the script.
  const other = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
  strays.push(other.pid!);
  const r = run(['stop', '--base', base, '--name', 'one']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Stopped "one" \(pid \d+ and 1 more\)/);
  assert.match(r.stdout, /Removed /);
  await sleep(300);
  assert.ok(!alive(info.pid), 'the server is gone');
  assert.ok(!alive(kid), 'its child is gone');
  assert.ok(alive(other.pid!), 'the other program still runs');
  assert.ok(!fs.existsSync(info.dir), 'the folder is removed');
  assert.match(run(['status', '--base', base, '--name', 'one']).stdout, /is not running/);
  other.kill('SIGKILL');
});

await test('a PID that now belongs to another program is not killed, and --keep keeps the folder', async () => {
  const r = run(['start', '--root', tree, '--base', base, '--name', 'two', '--json']);
  assert.equal(r.status, 0, r.stderr);
  const two = JSON.parse(r.stdout);
  strays.push(two.pid);
  // Stop it for real first, then plant its state again with the pid of a program that is not the server (a reused pid).
  assert.equal(run(['stop', '--base', base, '--name', 'two', '--keep']).status, 0);
  assert.ok(fs.existsSync(two.dir), '--keep keeps it');
  const stranger = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
  strays.push(stranger.pid!);
  const st = JSON.parse(fs.readFileSync(path.join(two.dir, 'state.json'), 'utf8'));
  fs.writeFileSync(path.join(two.dir, 'state.json'), JSON.stringify({ ...st, pid: stranger.pid }));
  const s = run(['stop', '--base', base, '--name', 'two']);
  assert.match(s.stdout, /was not running .* left alone/);
  assert.ok(alive(stranger.pid!), 'the program that now has that pid lives');
  assert.ok(!fs.existsSync(two.dir), 'its folder still goes');
  stranger.kill('SIGKILL');
});

await test('a folder that is not its own is never replaced or removed', () => {
  const mine = path.join(base, 'hydor-verify-env-three');
  fs.mkdirSync(mine);
  fs.writeFileSync(path.join(mine, 'precious.txt'), 'x');
  const r = run(['start', '--root', tree, '--base', base, '--name', 'three']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /is not a verify-env folder/);
  assert.ok(fs.existsSync(path.join(mine, 'precious.txt')));
  assert.equal(run(['frobnicate']).status, 1);
  assert.equal(run(['start', '--bogus']).status, 1);
});

cleanup();
console.log(`\n${passed} passed, 0 failed`);
