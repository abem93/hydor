// Only expired copies from a dead browser-file staging process; never the chosen originals.
import fs from 'node:fs';
import path from 'node:path';
function dead(pid: number) {
  try { process.kill(pid, 0);return false; }
  catch (error) { return (error as NodeJS.ErrnoException).code === 'ESRCH'; }
}
export function pruneFileChoices(base: string, now = Date.now(), isDead = dead) {
  let removed = 0;
  for (const name of fs.readdirSync(base).slice(0, 1000)) {
    if (removed >= 4) break;
    const match = /^run-([1-9]\d{0,9})-[a-zA-Z0-9]{6}$/.exec(name);
    if (!match) continue;
    const pid = Number(match[1]);if (!Number.isSafeInteger(pid) || pid > 2147483647) continue;
    const dir = path.join(base, name);
    let fd: number | undefined;
    try {
      const before = fs.lstatSync(dir);
      if (!before.isDirectory() || before.isSymbolicLink() || now - before.mtimeMs < 24 * 3600_000 || (process.platform !== 'win32' && (before.uid !== process.getuid?.() || (before.mode & 0o077) !== 0))) continue;
      fd = fs.openSync(path.join(dir, 'owner.json'), fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0));
      const owner = fs.fstatSync(fd);
      if (!owner.isFile() || owner.nlink !== 1 || owner.size > 128 || (process.platform !== 'win32' && (owner.uid !== before.uid || (owner.mode & 0o077) !== 0))) continue;
      const receipt = JSON.parse(fs.readFileSync(fd, 'utf8'));
      if (!receipt || Object.keys(receipt).length !== 1 || receipt.pid !== pid || !isDead(pid)) continue;
      const after = fs.lstatSync(dir);
      if (!after.isDirectory() || after.isSymbolicLink() || after.ino !== before.ino || after.dev !== before.dev) continue;
      fs.closeSync(fd);fd = undefined;
      fs.rmSync(dir, { recursive: true, force: true });removed++;
    } catch { /* A changed or unreadable folder is left for a later start. */ }
    finally { if (fd !== undefined) fs.closeSync(fd); }
  }
  return removed;
}
