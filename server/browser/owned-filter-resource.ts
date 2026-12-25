// Only the host supplies an authenticated application root. No route accepts an extension path.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {APP_ROOT} from '../config.ts';

export const OWNED_FILTER_HELPER_ID = 'oedjkfadljpblhlbaiijffogecjkbjjb';
const FILES: Record<string, {bytes: number; sha256: string}> = {
  "manifest.json": {
    "bytes": 1077,
    "sha256": "78e7db1aee2b265d7b7932e371519a24b89aa75e373f0da6a2115bb78e4a201b"
  },
  "helper.html": {
    "bytes": 72,
    "sha256": "0ff4d194254446044edf64eeffeb128684416ae29c0ddafa720d60324a4aa1e7"
  },
  "frame.js": {
    "bytes": 423,
    "sha256": "feb53129f3cb139956d486a2e78fc1bc89ae5d022d96cff7b9e208e0871c9014"
  },
  "worker.js": {
    "bytes": 2255,
    "sha256": "90274d24ac8cd4d5d8e0d8a3d40dee31217eb7f9079dc379e3b8d4a10fa109d0"
  }
};
declare const resourceBrand: unique symbol;
export interface FilterHelperResource {readonly [resourceBrand]: true; readonly id: string; readonly dir: string}
const verified = new WeakMap<FilterHelperResource, string>();
const changed = () => new Error('The bundled browser filter resource changed');

function inspect(root: string): string {
  const dir = path.join(root, 'desktop/filter-helper');
  for (const folder of [path.join(root, 'desktop'), dir]) {
    const stat = fs.lstatSync(folder);
    if (!stat.isDirectory() || stat.isSymbolicLink() || fs.realpathSync(folder) !== folder) throw changed();
  }
  if (JSON.stringify(fs.readdirSync(dir).sort()) !== JSON.stringify(Object.keys(FILES).sort())) throw changed();
  for (const [name, expected] of Object.entries(FILES)) {
    const file = path.join(dir, name), before = fs.lstatSync(file);
    if (!before.isFile() || before.isSymbolicLink() || before.nlink !== 1 || before.size !== expected.bytes) throw changed();
    const fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NONBLOCK | fs.constants.O_NOFOLLOW);
    try {
      const opened = fs.fstatSync(fd);
      if (!opened.isFile() || opened.ino !== before.ino || opened.dev !== before.dev || opened.size !== expected.bytes || opened.nlink !== 1) throw changed();
      const bytes = Buffer.alloc(expected.bytes);let offset = 0;
      while (offset < bytes.length) {const count = fs.readSync(fd, bytes, offset, bytes.length - offset, offset);if (!count) throw changed();offset += count;}
      const after = fs.fstatSync(fd), current = fs.lstatSync(file);
      if (after.size !== opened.size || after.nlink !== 1 || current.nlink !== 1 || after.mtimeMs !== opened.mtimeMs || current.ino !== opened.ino || current.dev !== opened.dev || current.isSymbolicLink() || fs.realpathSync(file) !== file || crypto.createHash('sha256').update(bytes).digest('hex') !== expected.sha256) throw changed();
    } finally {fs.closeSync(fd);}
  }
  return dir;
}

function verify(root: string): string {try {return inspect(root);} catch {throw changed();}}

/** Tests may supply a scratch application root containing only these exact shipped bytes. */
export function bundledFilterHelper(applicationRoot = APP_ROOT): FilterHelperResource {
  if (!path.isAbsolute(applicationRoot)) throw changed();
  const root = fs.realpathSync(applicationRoot), dir = verify(root);
  const resource = Object.freeze({id: OWNED_FILTER_HELPER_ID, dir}) as FilterHelperResource;
  verified.set(resource, root);return resource;
}
export function verifyFilterHelper(resource: FilterHelperResource): void {
  const root = verified.get(resource);
  if (!root || resource.id !== OWNED_FILTER_HELPER_ID || resource.dir !== verify(root)) throw changed();
}
