// Generated source files only: no network, installed app, keys or user repositories.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { makeSourceTar } from './source.ts';
const data = process.env.DATA_DIR;
assert(data && data.startsWith('/tmp/'));
const root = fs.mkdtempSync(path.join(data, 'source-archive-'));
let archive: Awaited<ReturnType<typeof makeSourceTar>> | undefined;
try {
  const source = path.join(root, 'source'), extracted = path.join(root, 'extracted');
  fs.mkdirSync(source); fs.mkdirSync(extracted);
  const files = ['normal.txt', '-C', '--version', 'space name.txt', 'new\nline.txt'];
  for (const file of files) fs.writeFileSync(path.join(source, file), `Generated content: ${file}`);
  archive = await makeSourceTar(source, files, new Map([['extra.txt', 'Generated extra']]));
  execFileSync('tar', ['-xzf', archive.file, '-C', extracted]);
  for (const file of files) assert.equal(fs.readFileSync(path.join(extracted, file), 'utf8'), `Generated content: ${file}`);
  assert.equal(fs.readFileSync(path.join(extracted, 'extra.txt'), 'utf8'), 'Generated extra');
  assert.deepEqual(fs.readdirSync(extracted).sort(), [...files, 'extra.txt'].sort());
  console.log('PASS source archive: literal option-like, newline and spaced filenames plus extras round-trip through the system tar.');
} finally {
  if (archive) fs.rmSync(archive.folder, {recursive: true, force: true});
  fs.rmSync(root, {recursive: true, force: true});
}
