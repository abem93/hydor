import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {prepareGrabPart} from './owned-grab-parts.ts';
import type {GrabOrder} from './grabs.ts';
const data = process.env.DATA_DIR;
assert(data && path.resolve(data).startsWith(path.resolve(os.tmpdir()) + path.sep), 'A private scratch DATA_DIR is required');
const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-grab-parts-')));
const signal = () => new AbortController().signal;
const mark = async () => {};
let serial = 0;
const fixture = () => {const directory = path.join(root, String(++serial)); fs.mkdirSync(directory, {mode: 0o700}); const key = '1:0:0123456789', file = path.join(directory, '.hydor-1-0-0123456789.part'); const order: GrabOrder = {op: 'start', key, file, url: 'https://generated.example/file'}; return {directory, order, file};};
try {
  {
    const f = fixture(); let marked = 0;
    const prepared = prepareGrabPart(f.order, f.directory, async handle => {assert.equal(handle.fd, part.file.fd); marked++;});
    const part = await prepared.open(signal()); assert.equal(fs.statSync(f.file).mode & 0o777, 0o600);
    await part.file.writeFile('generated'); await part.mark(part.file, f.order.url!, signal()); assert.equal(marked, 1);
    await assert.rejects(prepared.open(signal()), /already has a writer/); await assert.rejects(prepared.discard(), /writer is open/);
    await part.close(); await assert.rejects(part.mark(part.file, f.order.url!, signal()), /closed/);
    assert.equal(fs.readFileSync(f.file, 'utf8'), 'generated'); await prepared.discard(); assert(!fs.existsSync(f.file));
  }
  for (const file of ['/tmp/not-a-part', '../elsewhere', '']) {
    const f = fixture(); assert.throws(() => prepareGrabPart({...f.order, file}, f.directory, mark), /Invalid|outside/);
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'existing'); assert.throws(() => prepareGrabPart(f.order, f.directory, mark), /exclusive/); assert.equal(fs.readFileSync(f.file, 'utf8'), 'existing');
    const grant = prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark); const part = await grant.open(signal()); assert.equal(await part.file.readFile('utf8'), 'existing'); await part.close();
  }
  {
    const f = fixture(), elsewhere = path.join(root, 'kept'); fs.writeFileSync(elsewhere, 'keep'); fs.symlinkSync(elsewhere, f.file);
    assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /exclusive/); assert.equal(fs.readFileSync(elsewhere, 'utf8'), 'keep');
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'keep'); fs.linkSync(f.file, f.file + '.other'); assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /exclusive/);
  }
  {
    const f = fixture(); fs.writeFileSync(f.file + '.keep', 'legacy'); const grant = prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark); const part = await grant.open(signal()); assert.equal(await part.file.readFile('utf8'), 'legacy'); assert.equal((await part.file.stat()).nlink, 1); assert(!fs.existsSync(f.file + '.keep')); await part.close();
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'paired legacy'); fs.linkSync(f.file, f.file + '.keep');
    const grant = prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), part = await grant.open(signal());
    assert.equal(await part.file.readFile('utf8'), 'paired legacy'); assert.equal((await part.file.stat()).nlink, 1); assert(!fs.existsSync(f.file + '.keep')); await part.close();
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'part'); fs.writeFileSync(f.file + '.keep', 'different keeper');
    assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /legacy download links/);
    assert.equal(fs.readFileSync(f.file, 'utf8'), 'part'); assert.equal(fs.readFileSync(f.file + '.keep', 'utf8'), 'different keeper');
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'legacy with foreign link'); fs.linkSync(f.file, f.file + '.keep'); fs.linkSync(f.file, f.file + '.outside');
    assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /unknown hard link/); assert.equal(fs.statSync(f.file).nlink, 3);
  }
  {
    const f = fixture(), folder = fs.mkdtempSync(path.join(f.directory, '.hydor-legacy-1-0-0123456789-'));
    fs.writeFileSync(f.file, 'interrupted keeper claim'); fs.linkSync(f.file, path.join(folder, 'keep'));
    const grant = prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), part = await grant.open(signal());
    assert.equal(await part.file.readFile('utf8'), 'interrupted keeper claim'); assert.equal((await part.file.stat()).nlink, 1); assert(!fs.existsSync(folder)); await part.close();
  }
  {
    const f = fixture(), folder = fs.mkdtempSync(path.join(f.directory, '.hydor-legacy-1-0-0123456789-'));
    fs.writeFileSync(path.join(folder, 'keep'), 'held keeper only');
    const grant = prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), part = await grant.open(signal());
    assert.equal(await part.file.readFile('utf8'), 'held keeper only'); assert.equal((await part.file.stat()).nlink, 1); assert(!fs.existsSync(folder)); await part.close();
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'interrupted unlink'); fs.linkSync(f.file, f.file + '.keep');
    const unlink = fs.unlinkSync; let interrupted = false;
    Reflect.set(fs, 'unlinkSync', ((file: fs.PathLike) => {if (!interrupted && String(file).includes('.hydor-legacy-')) {interrupted = true; throw new Error('Generated interrupted unlink');} return unlink(file);}) as typeof fs.unlinkSync);
    try {assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /interrupted unlink/);} finally {Reflect.set(fs, 'unlinkSync', unlink);}
    assert.equal(fs.statSync(f.file).nlink, 2);
    const grant = prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), part = await grant.open(signal()); assert.equal(await part.file.readFile('utf8'), 'interrupted unlink'); assert.equal((await part.file.stat()).nlink, 1); await part.close();
  }
  {
    const f = fixture(); fs.writeFileSync(f.file + '.keep', 'new collision');
    assert.throws(() => prepareGrabPart(f.order, f.directory, mark), /legacy-part/); assert(!fs.existsSync(f.file)); assert.equal(fs.readFileSync(f.file + '.keep', 'utf8'), 'new collision');
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'original legacy'); fs.linkSync(f.file, f.file + '.keep');
    const rename = fs.renameSync; let swapped = false;
    Reflect.set(fs, 'renameSync', ((from: fs.PathLike, to: fs.PathLike) => {if (from === f.file + '.keep' && !swapped) {swapped = true; rename(from, f.file + '.keeper-old'); fs.writeFileSync(from, 'keeper replacement');} return rename(from, to);}) as typeof fs.renameSync);
    try {assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /restored or preserved/);} finally {Reflect.set(fs, 'renameSync', rename);}
    assert.equal(fs.readFileSync(f.file, 'utf8'), 'original legacy'); assert.equal(fs.readFileSync(f.file + '.keeper-old', 'utf8'), 'original legacy'); assert.equal(fs.readFileSync(f.file + '.keep', 'utf8'), 'keeper replacement');
  }
  {
    const f = fixture(), other = path.join(f.directory, 'unrelated'); fs.writeFileSync(other, 'unrelated'); fs.symlinkSync(other, f.file + '.keep');
    assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /legacy download links/); assert(!fs.existsSync(f.file)); assert.equal(fs.readFileSync(other, 'utf8'), 'unrelated'); assert(fs.lstatSync(f.file + '.keep').isSymbolicLink());
  }
  {
    const f = fixture(), folder = fs.mkdtempSync(path.join(f.directory, '.hydor-legacy-1-0-0123456789-'));
    fs.writeFileSync(path.join(folder, 'keep'), 'held'); fs.writeFileSync(path.join(folder, 'unrelated'), 'preserve');
    assert.throws(() => prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark), /unknown files/); assert(!fs.existsSync(f.file)); assert.equal(fs.readFileSync(path.join(folder, 'unrelated'), 'utf8'), 'preserve');
  }
  {
    const f = fixture(); const alias = path.join(root, 'alias'); fs.symlinkSync(f.directory, alias); assert.throws(() => prepareGrabPart({...f.order, file: path.join(alias, path.basename(f.file))}, alias, mark), /outside/);
  }
  {const f = fixture(); fs.chmodSync(f.directory, 0o777); assert.throws(() => prepareGrabPart(f.order, f.directory, mark), /without group/); fs.chmodSync(f.directory, 0o700);}
  {
    const f = fixture(); const grant = prepareGrabPart(f.order, f.directory, mark); const stop = new AbortController(); stop.abort(); await assert.rejects(grant.open(stop.signal), {name: 'AbortError'}); assert(!fs.existsSync(f.file));
  }
  {
    const f = fixture(); const grant = prepareGrabPart(f.order, f.directory, mark); fs.renameSync(f.directory, f.directory + '-old'); fs.mkdirSync(f.directory);
    await assert.rejects(grant.open(signal()), /directory changed/); assert(!fs.existsSync(f.file));
  }
  {
    const f = fixture(); fs.writeFileSync(f.file, 'original'); const grant = prepareGrabPart({...f.order, op: 'resume'}, f.directory, mark);
    fs.renameSync(f.file, f.file + '.old'); fs.writeFileSync(f.file, 'replacement'); await assert.rejects(grant.open(signal()), /part changed/);
    assert.equal(fs.readFileSync(f.file, 'utf8'), 'replacement'); await assert.rejects(grant.discard(), /changed/); assert.equal(fs.readFileSync(f.file + '.old', 'utf8'), 'original');
  }
  {
    const f = fixture(); const grant = prepareGrabPart(f.order, f.directory, mark); const part = await grant.open(signal()); await part.file.writeFile('original');
    fs.renameSync(f.file, f.file + '.old'); fs.writeFileSync(f.file, 'replacement'); await assert.rejects(part.mark(part.file, f.order.url!, signal()), /changed/); await part.close(); await assert.rejects(grant.discard(), /changed/); assert.equal(fs.readFileSync(f.file, 'utf8'), 'replacement');
  }
  {
    const f = fixture(); const grant = prepareGrabPart(f.order, f.directory, async () => {fs.renameSync(f.file, f.file + '.old'); fs.writeFileSync(f.file, 'replacement');}); const part = await grant.open(signal()); await assert.rejects(part.mark(part.file, f.order.url!, signal()), /changed/); await part.close(); assert.equal(fs.readFileSync(f.file, 'utf8'), 'replacement');
  }
  {
    const f = fixture(); const grant = prepareGrabPart(f.order, f.directory, mark); const part = await grant.open(signal()); await part.file.writeFile('original'); await part.close();
    const lstat = fs.lstatSync; let swapped = false;
    Reflect.set(fs, 'lstatSync', ((target: fs.PathLike, ...args: unknown[]) => {const value = Reflect.apply(lstat, fs, [target, ...args]); if (target === f.file && !swapped) {swapped = true; fs.renameSync(f.file, f.file + '.old'); fs.writeFileSync(f.file, 'replacement');} return value;}) as typeof fs.lstatSync);
    try {await assert.rejects(grant.discard(), /changed/);} finally {Reflect.set(fs, 'lstatSync', lstat);}
    assert.equal(fs.readFileSync(f.file, 'utf8'), 'replacement'); assert.equal(fs.readFileSync(f.file + '.old', 'utf8'), 'original');
  }
  {
    const f = fixture(); const grant = prepareGrabPart(f.order, f.directory, mark); const part = await grant.open(signal()); await part.file.writeFile('original'); await part.close();
    const lstat = fs.lstatSync, rename = fs.renameSync; let swapped = false;
    Reflect.set(fs, 'lstatSync', ((target: fs.PathLike, ...args: unknown[]) => {const value = Reflect.apply(lstat, fs, [target, ...args]); if (target === f.file && !swapped) {swapped = true; rename(f.file, f.file + '.old'); fs.writeFileSync(f.file, 'replacement');} return value;}) as typeof fs.lstatSync);
    Reflect.set(fs, 'renameSync', ((from: fs.PathLike, to: fs.PathLike) => {rename(from, to); if (from === f.file) fs.writeFileSync(f.file, 'new occupant');}) as typeof fs.renameSync);
    try {await assert.rejects(grant.discard(), /preserved at/);} finally {Reflect.set(fs, 'lstatSync', lstat); Reflect.set(fs, 'renameSync', rename);}
    assert.equal(fs.readFileSync(f.file, 'utf8'), 'new occupant'); assert.equal(fs.readFileSync(f.file + '.old', 'utf8'), 'original');
    const holding = fs.readdirSync(f.directory).find(name => name.startsWith('.hydor-discard-')); assert(holding); assert.equal(fs.readFileSync(path.join(f.directory, holding, 'part'), 'utf8'), 'replacement');
  }
} finally {fs.rmSync(root, {recursive: true, force: true});}
console.log('PASS owned part leases: exact job path, exclusive creation, canonical directory and inode identity, symlink/unknown-link refusal, verified legacy adoption/recovery, active-writer deletion refusal and replacement-safe marking/discard.');
