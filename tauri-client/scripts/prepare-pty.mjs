// npm's macOS node-pty prebuild can arrive without its helper's executable bit.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2] || path.join(path.dirname(new URL(import.meta.url).pathname), '../..'));
if (root.startsWith('/Applications/')) throw new Error('Never prepare an installed signed application');
if (process.platform === 'darwin') {
  const candidates = [`prebuilds/darwin-${process.arch}/spawn-helper`, 'build/Release/spawn-helper'];
  let found = false;
  for (const name of candidates) {
    const file = path.join(root, 'node_modules/node-pty', name);
    if (!fs.existsSync(file)) continue;
    const stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('PTY helper must be a regular file');
    if (!(stat.mode & 0o100)) fs.chmodSync(file, stat.mode | 0o100);
    fs.accessSync(file, fs.constants.X_OK);
    found = true;
  }
  if (!found) throw new Error('Install node-pty before preparing the backend');
}
console.log('PTY runtime executable permissions verified');
