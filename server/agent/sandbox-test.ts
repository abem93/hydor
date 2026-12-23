// Script tests for the sandbox's parts that need no particular system: Seatbelt's profile (macOS), which folders
// Windows' sandbox never marks, and how each system words a command that ran into the walls. The sandbox itself runs
// in server/platform-test.ts, on each system in the desktop apps' CI.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/agent/sandbox-test.ts && node dist/dev/sandbox-test.js
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { gitRoot, mirrorPath, tooBroad } from './lowbox.ts';
import { netRefused, sandboxAvailable, seatbeltProfile, strictUserBwrapArgs, wallsHit } from './sandbox.ts';

const tests: [string, () => void][] = [
  [
    'Seatbelt: writes only in the folders given, the terminal devices too; the network as it is',
    () => {
      const p = seatbeltProfile(3, { walls: true, cut: false });
      assert.match(p, /^\(version 1\)\n\(allow default\)\n/);
      assert.match(p, /\(deny file-write\*\)\n\(allow file-write\* \(subpath \(param "W0"\)\) \(subpath \(param "W1"\)\) \(subpath \(param "W2"\)\) /, 'the allowed folders come after the deny, so they win');
      for (const dev of ['(literal "/dev/null")', '(regex #"^/dev/tty")', '(regex #"^/dev/fd/")']) assert.ok(p.includes(dev), dev);
      assert.ok(!p.includes('network'), 'other sessions keep the network');
      assert.ok(!p.includes('W3'));
    },
  ],
  [
    'Seatbelt: a confidential session has no network, in every mode; files as the mode has them',
    () => {
      const cut = seatbeltProfile(0, { walls: false, cut: true });
      assert.match(cut, /\(deny network\*\)/);
      assert.ok(!cut.includes('file-write'), 'Ask mode: files as they are');
      const both = seatbeltProfile(1, { walls: true, cut: true });
      assert.match(both, /\(deny network\*\)/);
      assert.match(both, /\(subpath \(param "W0"\)\)/);
    },
  ],
  [
    'Windows: never a drive, the home folder or one above it, system folders, or app data but for the temporary folder',
    () => {
      const home = 'C:\\Users\\Ana';
      const tmp = 'C:\\Users\\Ana\\AppData\\Local\\Temp';
      const env = { WINDIR: 'C:\\Windows', ProgramFiles: 'C:\\Program Files', 'ProgramFiles(x86)': 'C:\\Program Files (x86)', ProgramData: 'C:\\ProgramData' };
      const broad = (d: string) => tooBroad(d, home, tmp, env);
      for (const d of ['C:\\', 'D:\\', 'C:\\Users', 'C:\\Users\\Ana', 'c:\\users\\ana\\', 'C:\\Windows\\Temp', 'C:\\Program Files\\Git', 'C:\\ProgramData\\x', 'C:\\Users\\Ana\\AppData', 'C:\\Users\\Ana\\AppData\\Roaming\\Code', tmp, '\\\\server\\share'])
        assert.equal(broad(d), true, d);
      for (const d of ['C:\\Users\\Ana\\code\\app', 'C:\\Users\\Ana\\Documents\\Hydor\\task-1', 'D:\\work\\repo', `${tmp}\\hydor-platform-1\\sandbox-2`, 'C:\\Users\\Anabel\\x', '\\\\server\\share\\repo'])
        assert.equal(broad(d), false, d);
    },
  ],
  [
    'Windows: Git’s folder for its bash, and PATH for sandboxed commands: Git’s programs from the mirror',
    () => {
      assert.equal(gitRoot('C:\\Program Files\\Git\\bin\\bash.exe'), 'C:\\Program Files\\Git');
      assert.equal(gitRoot('C:\\Program Files\\Git\\usr\\bin\\bash.exe'), 'C:\\Program Files\\Git');
      assert.equal(gitRoot('D:\\Tools\\PortableGit\\bin\\bash.exe'), 'D:\\Tools\\PortableGit');
      const mirror = 'C:\\Users\\Ana\\AppData\\Local\\Hydor\\sandbox\\msys-0123456789';
      const before = ['C:\\Windows\\system32', 'C:\\Program Files\\Git\\cmd', 'c:\\program files\\git\\usr\\bin\\', 'C:\\Program Files\\Git\\bin', 'C:\\Program Files\\Git\\mingw64\\bin', 'C:\\Program Files\\Git2\\usr\\bin', 'C:\\Program Files\\nodejs'].join(';');
      assert.equal(
        mirrorPath(before, 'C:\\Program Files\\Git', mirror),
        ['C:\\Windows\\system32', 'C:\\Program Files\\Git\\mingw64\\bin', `${mirror}\\usr\\bin`, `${mirror}\\usr\\bin`, 'C:\\Program Files\\Git\\mingw64\\bin', 'C:\\Program Files\\Git2\\usr\\bin', 'C:\\Program Files\\nodejs'].join(';'),
        'bash and its programs from the mirror, git without its launcher, other folders as they are',
      );
    },
  ],
  [
    'the walls, as each system words them',
    () => {
      assert.equal(wallsHit('touch: cannot touch \'/home/a/x\': Read-only file system', 'linux'), true);
      assert.equal(wallsHit('bash: /Users/a/x: Operation not permitted', 'darwin'), true);
      assert.equal(wallsHit('bash: /c/Users/a/x: Permission denied', 'win32'), true);
      assert.equal(wallsHit("Error: EPERM: operation not permitted, open 'C:\\Users\\a\\x'", 'win32'), true);
      assert.equal(wallsHit('all good', 'darwin'), false);
      assert.equal(wallsHit('bash: /x: Operation not permitted', 'linux'), false, 'each system its own words');
    },
  ],
  [
    'no network, as macOS and Linux word it',
    () => {
      assert.equal(netRefused('curl: (6) Could not resolve host: example.com'), true);
      assert.equal(netRefused('getaddrinfo ENOTFOUND example.com'), true);
      assert.equal(netRefused('nodename nor servname provided, or not known'), true);
      assert.equal(netRefused('bash: connect: Operation not permitted'), true);
      assert.equal(netRefused('/bin/bash: socket: Operation not permitted'), true);
      assert.equal(netRefused('socket EPERM'), true);
      assert.equal(netRefused('open EPERM: operation not permitted, open /tmp/file'), false);
      assert.equal(netRefused('touch: Operation not permitted'), false);
      assert.equal(netRefused('socket connected'), false);
      assert.equal(netRefused('all good'), false);
    },
  ],
  [
    'a non-admin’s command: the owner’s disk covered, the session folder bound after, no network (the arguments)',
    () => {
      const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-strict-')));
      try {
        const home = path.join(tmp, 'owner');
        const data = path.join(tmp, 'data');
        const work = path.join(tmp, 'data', 'users', 'u1', 'workspace');
        for (const d of ['.ssh', '.web-agent', '.nvm/versions/node/v22/bin', '.local/bin', '.cargo/bin', '.web-agent/shelltools/bin', '.ssh/bin']) fs.mkdirSync(path.join(home, d), { recursive: true });
        fs.mkdirSync(work, { recursive: true });
        const path1 = ['.nvm/versions/node/v22/bin', '.local/bin', '.cargo/bin', '.web-agent/shelltools/bin', '.ssh/bin', '.missing/bin'].map((d) => path.join(home, d)).concat(['/usr/bin', '/bin']).join(':');
        const a = strictUserBwrapArgs(work, { home, dataDir: data, path: path1 });
        const at = (flag: string, v: string) => a.findIndex((x, i) => x === flag && a[i + 1] === v);
        assert.deepEqual(a.slice(0, 3), ['--ro-bind', '/', '/']);
        for (const f of ['--unshare-net', '--unshare-pid', '--clearenv', '--die-with-parent', '--new-session']) assert.ok(a.includes(f), f);
        assert.ok(a.includes('--proc') && a.includes('--dev'), 'fresh /proc and /dev');
        const covers = [home, data, '/tmp', ...['/home', '/root', '/mnt', '/media', '/srv', '/run/user'].filter((d) => fs.existsSync(d))];
        const bind = at('--bind', work);
        assert.ok(bind > 0 && a[bind + 2] === work, 'the session folder is bound read-write');
        for (const c of covers) {
          const i = at('--tmpfs', c === '/tmp' ? c : fs.realpathSync(c));
          assert.ok(i >= 0, `${c} is covered by an empty folder`);
          assert.ok(i < bind, `${c} is covered before the session folder is bound`);
        }
        // Toolchains under the covered home come back read-only: nvm's install folder, the two bin folders; never the app's folders or a secret one.
        const ro = (d: string) => at('--ro-bind', d);
        assert.ok(ro(path.join(home, '.nvm/versions/node/v22')) > at('--tmpfs', home), 'nvm: the version folder');
        assert.ok(ro(path.join(home, '.local/bin')) > 0 && ro(path.join(home, '.cargo/bin')) > 0, '.local/bin and .cargo/bin themselves');
        assert.equal(at('--ro-bind', path.join(home, '.local')), -1, 'not all of .local');
        for (const d of ['.web-agent', '.web-agent/shelltools/bin', '.ssh', '.ssh/bin', '.missing/bin']) assert.equal(a.findIndex((x, i) => x === '--ro-bind' && a[i + 1].startsWith(path.join(home, d))), -1, `${d} is not given back`);
        // The session folder in the home itself: its secret folders are covered once it is bound.
        const inHome = strictUserBwrapArgs(home, { home, dataDir: data, path: '/usr/bin' });
        const hb = inHome.findIndex((x, i) => x === '--bind' && inHome[i + 1] === home);
        assert.ok(hb > 0 && inHome.findIndex((x, i) => x === '--tmpfs' && inHome[i + 1] === path.join(home, '.ssh')) > hb, '.ssh is covered after the home is bound');
      } finally {
        fs.rmSync(tmp, { recursive: true, force: true });
      }
    },
  ],
  [
    'a non-admin’s command, run for real in bubblewrap: no home, no ~/.ssh, no network, no keys; writes in the session folder only',
    () => {
      const box = sandboxAvailable();
      if (box?.kind !== 'bwrap') return console.log('     (skipped: no working bubblewrap here)');
      const work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-strict-live-')));
      try {
        const run = (cmd: string) => spawnSync(box.bin, [...strictUserBwrapArgs(work), '/bin/bash', '-c', cmd], { encoding: 'utf8', timeout: 20_000, env: { ...process.env, SECRET_KEY_FOR_TEST: 'sk-test-123' } });
        const home = fs.realpathSync(os.homedir());
        // Only the mount points of the toolchains on PATH show in the home (their folders, read-only), nothing else of it.
        const listed = run(`ls -A ${JSON.stringify(home)}`);
        // (PATH entries as the sandbox sees them: a link such as node_modules/.bin in a worktree is followed.)
        const onPath = (process.env.PATH ?? '').split(':').flatMap((d) => (fs.existsSync(d) ? [fs.realpathSync(d)] : []));
        const tools = new Set(onPath.filter((d) => d.startsWith(home + '/')).map((d) => d.slice(home.length + 1).split('/')[0]));
        const seen = listed.stdout.split('\n').filter(Boolean);
        assert.ok(seen.every((n) => tools.has(n)), `the owner's home shows only toolchains: ${seen.join(' ')}`);
        for (const secret of ['.ssh', '.web-agent', '.claude', '.codex', '.aws', '.gnupg', '.netrc', '.npmrc']) assert.ok(!seen.includes(secret), `${secret} is not there`);
        assert.equal(run(`cat ${JSON.stringify(path.join(home, '.ssh/known_hosts'))}`).status === 0, false, '~/.ssh/known_hosts cannot be read');
        assert.ok(run('ls -A /home').stdout.split('\n').filter(Boolean).every((n) => n === path.basename(home)), '/home holds no other user’s folder');
        assert.equal(run('for d in /root /mnt /media /srv; do ls -A $d 2>/dev/null; done').stdout.trim(), '', '/root, /mnt, /media and /srv are empty');
        assert.equal(run('echo hi > "$PWD/made.txt" && cat made.txt').stdout.trim(), 'hi', 'writes in the session folder');
        assert.equal(fs.readFileSync(path.join(work, 'made.txt'), 'utf8').trim(), 'hi');
        assert.equal(run('touch /usr/hydor-no 2>/dev/null; echo $?').stdout.trim() !== '0', true, 'the system is read-only');
        assert.equal(run('tail -n +3 /proc/net/dev | cut -d: -f1 | tr -d " "').stdout.trim(), 'lo', 'no network device but loopback');
        assert.equal(run('exec 3<>/dev/tcp/1.1.1.1/53').status === 0, false, 'no connection out');
        const env = run('env').stdout;
        assert.ok(!env.includes('SECRET_KEY_FOR_TEST') && !env.includes('sk-test-123'), 'the app’s environment is not passed on');
        assert.equal(run('cat /proc/self/environ | tr "\\0" "\\n" | grep -c SECRET_KEY').stdout.trim(), '0');
        // A link in the session folder to the owner's files leads nowhere inside it.
        fs.symlinkSync(path.join(home, '.ssh'), path.join(work, 'ssh-link'));
        assert.equal(run('ls -A ssh-link 2>&1 | wc -l').stdout.trim() === '0' || run('ls ssh-link/known_hosts 2>&1').status !== 0, true, 'a link out of the folder leads to nothing');
      } finally {
        fs.rmSync(work, { recursive: true, force: true });
      }
    },
  ],
];

let passed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}\n${(e as Error).stack}`);
    process.exitCode = 1;
  }
}
console.log(`\n${passed}/${tests.length} passed`);
process.exit(process.exitCode ?? 0);
