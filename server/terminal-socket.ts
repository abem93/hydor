import fs from 'node:fs';
import path from 'node:path';
import { privateRunnerTmp, UNIX_SOCKET_PATH_BYTES } from './runner/frames.ts';

const ERROR = 'Hydor could not open a private terminal connection';

function privateEntry(st: fs.Stats, directory: boolean): boolean {
  return (directory ? st.isDirectory() : st.isFile()) && !st.isSymbolicLink() && st.uid === process.getuid?.() && (st.mode & 0o077) === 0;
}

/** Keep the old address when it fits. A private, atomically published record keeps long-path terminals reachable across restarts. */
export function terminalSocket(dataDir: string, create = true): string {
  const ordinary = path.join(dataDir, 'tmux.sock');
  if (process.platform === 'win32' || Buffer.byteLength(ordinary) <= UNIX_SOCKET_PATH_BYTES) return ordinary;
  const identity = fs.statSync(dataDir, { bigint: true });
  const record = path.join(dataDir, `.tmux-address-${identity.dev}-${identity.ino}.json`);
  const base = privateRunnerTmp(fs);
  const read = (): string => {
    const fd = fs.openSync(record, fs.constants.O_RDONLY | fs.constants.O_NONBLOCK | (fs.constants.O_NOFOLLOW ?? 0));
    try {
      const st = fs.fstatSync(fd);
      if (!privateEntry(st, false) || st.size > 1024) throw Error(ERROR);
      const buffer = Buffer.alloc(1025);
      const length = fs.readSync(fd, buffer, 0, buffer.length, 0);
      if (length > 1024) throw Error(ERROR);
      const value = JSON.parse(buffer.subarray(0, length).toString('utf8'));
      if (!value || typeof value.path !== 'string') throw Error(ERROR);
      const dir = path.dirname(value.path);
      if (path.dirname(dir) !== base || !/^hydor-terminal-[A-Za-z0-9]{6}$/.test(path.basename(dir)) || value.path !== path.join(dir, 'sock') || Buffer.byteLength(value.path) > UNIX_SOCKET_PATH_BYTES) throw Error(ERROR);
      if (create) {
        try { fs.mkdirSync(dir, { mode: 0o700 }); } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e; }
      }
      if (!privateEntry(fs.lstatSync(dir), true)) throw Error(ERROR);
      try {
        const socket = fs.lstatSync(value.path);
        if (!socket.isSocket() || socket.uid !== process.getuid?.()) throw Error(ERROR);
      } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e; }
      return value.path;
    } finally { fs.closeSync(fd); }
  };
  try { return read(); } catch (e) { if (!create || (e as NodeJS.ErrnoException).code !== 'ENOENT') throw Error(ERROR); }
  const dir = fs.mkdtempSync(path.join(base, 'hydor-terminal-'));
  const temporary = path.join(dataDir, `.tmux-address-pending-${path.basename(dir)}`);
  let published = false;
  let written = false;
  try {
    fs.chmodSync(dir, 0o700);
    const fd = fs.openSync(temporary, 'wx', 0o600);
    written = true;
    try { fs.writeFileSync(fd, JSON.stringify({ path: path.join(dir, 'sock') })); }
    finally { fs.closeSync(fd); }
    try { fs.linkSync(temporary, record); published = true; }
    catch (e) { if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e; }
    return read();
  } catch { throw Error(ERROR); }
  finally {
    if (written) fs.unlinkSync(temporary);
    // Only the losing allocator's newly created, empty directory may be removed.
    if (!published) fs.rmdirSync(dir);
  }
}
