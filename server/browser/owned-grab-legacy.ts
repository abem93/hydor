// Adopts only the exact old download's known links; unrelated files and interrupted claims are preserved.
import fs from 'node:fs';
import path from 'node:path';
const same = (a: fs.Stats, b: fs.Stats) => a.dev === b.dev && a.ino === b.ino;
const owned = (s: fs.Stats) => (process.getuid === undefined || s.uid === process.getuid()) && !(s.mode & 0o022);
const regular = (s: fs.Stats) => s.isFile() && owned(s);
const privateDirectory = (s: fs.Stats) => s.isDirectory() && !s.isSymbolicLink() && owned(s) && !(s.mode & 0o077);
export function adoptLegacyGrabPart(file: string, checkParent: () => void): void {
  const directory = path.dirname(file), match = /^\.hydor-(\d+)-(\d+)-([a-f0-9]{10})\.part$/.exec(path.basename(file));
  if (!match) throw new Error('Invalid legacy download part');
  checkParent();
  const prefix = `.hydor-legacy-${match[1]}-${match[2]}-${match[3]}-`, keep = file + '.keep';
  const folders = new Map<string, fs.Stats>();
  let links: string[] = [];
  const maybe = (name: string) => fs.lstatSync(name, {throwIfNoEntry: false});
  for (const name of [file, keep]) if (maybe(name)) links.push(name);
  for (const name of fs.readdirSync(directory)) {
    if (!name.startsWith(prefix)) continue;
    if (folders.size >= 16) throw new Error('Too many interrupted legacy download claims; files were preserved');
    const folder = path.join(directory, name), stat = fs.lstatSync(folder);
    if (!privateDirectory(stat)) throw new Error('The legacy download claim changed');
    const children = fs.readdirSync(folder);
    if (children.length === 0) continue;
    if (children.length !== 1 || children[0] !== 'keep') throw new Error('The legacy download claim has unknown files');
    folders.set(folder, stat); links.push(path.join(folder, 'keep'));
  }
  if (!links.some(name => name !== file)) return;
  const identity = fs.lstatSync(links[0]);
  const check = () => {
    checkParent();
    for (const [folder, identity] of folders) {
      const stat = fs.lstatSync(folder);
      if (!privateDirectory(stat) || !same(stat, identity) || fs.readdirSync(folder).join() !== 'keep') throw new Error('The legacy download claim changed');
    }
    for (const name of links) {
      const stat = fs.lstatSync(name);
      if (!regular(stat) || !same(stat, identity) || stat.nlink !== links.length) throw new Error('The legacy download links changed or have an unknown hard link');
    }
  };
  check();
  if (!links.includes(file)) {
    // No overwrite: a missing part can be restored only from its verified keeper.
    fs.linkSync(links[0], file); links.push(file); check();
  }
  if (links.includes(keep)) {
    const folder = fs.mkdtempSync(path.join(directory, prefix)), held = path.join(folder, 'keep');
    const folderIdentity = fs.lstatSync(folder);
    try {
      check(); fs.renameSync(keep, held);
      links = links.map(name => name === keep ? held : name); folders.set(folder, folderIdentity);
      try {check();} catch (error) {
        // Restore a swapped source without overwrite, or preserve it inside the private claim.
        try {checkParent(); if (!same(fs.lstatSync(folder), folderIdentity)) throw error; fs.linkSync(held, keep); fs.unlinkSync(held); fs.rmdirSync(folder);} catch {}
        throw new Error(`The legacy download changed; its files were restored or preserved at ${held}`);
      }
    } catch (error) {try {fs.rmdirSync(folder);} catch {} throw error;}
  }
  for (const held of [...links]) {
    if (held === file) continue;
    check(); fs.unlinkSync(held); links = links.filter(name => name !== held);
    const folder = path.dirname(held); folders.delete(folder);
    // No recursive cleanup: an unexpected file in a claim must survive.
    fs.rmdirSync(folder);
  }
  check();
}
