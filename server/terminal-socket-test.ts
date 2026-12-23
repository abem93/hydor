import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { execFile, execFileSync } from 'node:child_process';
import { terminalSocket } from './terminal-socket.ts';

if (process.argv[2] === '--address') {
  process.stdout.write(terminalSocket(process.argv[3]));
} else if (process.platform === 'win32') {
  console.log('SKIP private tmux sockets require Unix');
} else {
  const root = fs.realpathSync(fs.mkdtempSync('/tmp/hydor-terminal-test-'));
  const dirs = new Set<string>();
  const make = (name: string) => { const dir = path.join(root, name.repeat(10)); fs.mkdirSync(dir); return dir; };
  const remember = (dir: string) => { const socket = terminalSocket(dir); dirs.add(path.dirname(socket)); return socket; };
  const childAddress = (dir: string) => execFileSync(process.execPath, [import.meta.filename, '--address', dir], { encoding: 'utf8', timeout: 10_000 });
  let live: string | undefined;
  try {
    assert.equal(terminalSocket(root), path.join(root, 'tmux.sock'));
    const absent = make('unopened-data-');
    assert.throws(() => terminalSocket(absent, false)); assert.deepEqual(fs.readdirSync(absent), [], 'cleanup cannot allocate an address');
    const data = make('long-data-');
    const addresses = await Promise.all(Array.from({ length: 6 }, () => promisify(execFile)(process.execPath, [import.meta.filename, '--address', data], { timeout: 10_000 })));
    assert.equal(new Set(addresses.map(x => x.stdout)).size, 1, 'concurrent backends publish one complete address');
    const socket = remember(data);
    assert(Buffer.byteLength(socket) < 100);
    assert.equal(fs.statSync(path.dirname(socket)).mode & 0o777, 0o700);
    assert.equal(terminalSocket(data, false), socket);
    assert.equal(childAddress(data), socket, 'a separate backend process reuses the address');
    const moved = path.join(root, 'moved-data-'.repeat(10)); fs.renameSync(data, moved);
    assert.equal(childAddress(moved), socket, 'moving the same data directory preserves terminals');
    const copy = path.join(root, 'copied-data-'.repeat(10)); fs.cpSync(moved, copy, { recursive: true });
    assert.notEqual(remember(copy), socket, 'a copied installation cannot attach to the original terminals');
    fs.rmdirSync(path.dirname(socket));
    assert.equal(childAddress(moved), socket, 'an OS-cleared temporary directory can be recreated');
    const record = path.join(moved, fs.readdirSync(moved).find(x => x.startsWith('.tmux-address-'))!);
    fs.chmodSync(record, 0o644); assert.throws(() => terminalSocket(moved)); fs.chmodSync(record, 0o600);
    fs.chmodSync(path.dirname(socket), 0o755); assert.throws(() => terminalSocket(moved)); fs.chmodSync(path.dirname(socket), 0o700);
    const saved = `${record}.saved`; fs.renameSync(record, saved); fs.symlinkSync(saved, record);
    assert.throws(() => terminalSocket(moved)); fs.unlinkSync(record); fs.renameSync(saved, record);
    fs.symlinkSync(record, socket); assert.throws(() => terminalSocket(moved)); fs.unlinkSync(socket);
    const good = fs.readFileSync(record);
    for (const value of ['{', ' '.repeat(2048), JSON.stringify({path: '/tmp/someone-else/sock'})]) {
      fs.writeFileSync(record, value); assert.throws(() => terminalSocket(moved));
    }
    fs.writeFileSync(record, good);
    fs.renameSync(record, saved); execFileSync('mkfifo', [record]);
    assert.throws(() => terminalSocket(moved)); fs.unlinkSync(record); fs.renameSync(saved, record);
    const getuid = Object.getOwnPropertyDescriptor(process, 'getuid')!;
    try { const uid = process.getuid!(); Object.defineProperty(process, 'getuid', { value: () => uid + 1 }); assert.throws(() => terminalSocket(moved)); }
    finally { Object.defineProperty(process, 'getuid', getuid); }
    const endpointDir = path.dirname(socket), savedDir = `${endpointDir}-saved`;
    fs.renameSync(endpointDir, savedDir); fs.symlinkSync(root, endpointDir);
    assert.throws(() => terminalSocket(moved)); fs.unlinkSync(endpointDir); fs.renameSync(savedDir, endpointDir);
    const unicode = make('路径-'); assert(Buffer.byteLength(path.join(unicode, 'tmux.sock')) > 103); remember(unicode);
    fs.rmSync(copy, {recursive:true}); fs.mkdirSync(copy); assert.notEqual(remember(copy), socket);
    // A real daemon outlives the address-producing process, and the next process can still read its pane.
    execFileSync('tmux', ['-S', socket, 'new-session', '-d', '-s', 'probe', '-c', root, 'printf "terminal-restart-proof"; sleep 30'], {timeout: 10_000});
    live = socket;
    const again = childAddress(moved);
    let pane = '';
    for (let i = 0; i < 50 && !pane.includes('terminal-restart-proof'); i++) {
      pane = execFileSync('tmux', ['-S', again, 'capture-pane', '-p', '-t', 'probe'], {encoding:'utf8', timeout:5000});
      if (!pane.includes('terminal-restart-proof')) await new Promise(r => setTimeout(r, 50));
    }
    assert(pane.includes('terminal-restart-proof'));
    console.log('PASS short paths, restart/move persistence, copy/reset isolation, private modes, malformed/symlink refusal, UTF-8 limits and real tmux reconnect');
  } finally {
    if (live) try { execFileSync('tmux', ['-S', live, 'kill-server'], {timeout:5000, stdio:'ignore'}); } catch {}
    for (const dir of dirs) try { fs.rmdirSync(dir); } catch {}
    fs.rmSync(root, {recursive:true, force:true});
  }
}
