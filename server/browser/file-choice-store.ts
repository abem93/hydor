// Bytes chosen by a person for one website input, kept private for that document's lifetime.
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import type { Readable } from 'node:stream';
import { HttpError } from '../auth.ts';
import { pruneFileChoices } from './file-choice-cleanup.ts';

export const FILE_CHOICE_PIECE = 8 * 1024 * 1024;
const MAX_BYTES = 1024 * 1024 * 1024;
const MAX_FILES = 32;
const IDLE = 10 * 60_000;
interface FileMeta { name: string; size: number; relativePath?: string; }
interface Part extends FileMeta { file: string; received: number; ino: number; dev: number; }
export interface FileChoiceLease {
  multiple: boolean;
  directory: boolean;
  valid(): void;
  alive(): boolean;
  attach(files: string[], valid: () => void): Promise<void>;
}
interface Job {
  owner: object; tab: object; lease: FileChoiceLease; folder: string; parts: Part[]; bytes: number;
  used: number; busy: boolean; cancelled: boolean; attached: boolean; committing: boolean; input?: Readable; work?: Promise<unknown>;
}
const stale = () => new HttpError(409, 'The file choice changed. Choose your files again.');
const noFollow = fs.constants.O_NOFOLLOW || 0;
function segments(value: string): string[] {
  const parts = value.split('/');
  if (parts.length > 32 || parts.some(p => !p || p === '.' || p === '..' || Buffer.byteLength(p) > 240 || /[\\\u0000-\u001f\u007f]/.test(p))) throw new HttpError(400, 'Choose files with ordinary file and folder names.');
  return parts;
}
function manifest(raw: unknown, lease: FileChoiceLease): FileMeta[] {
  if (!Array.isArray(raw) || !raw.length || raw.length > MAX_FILES || (!lease.multiple && !lease.directory && raw.length !== 1)) throw new HttpError(400, 'Choose up to 32 files, or one file when the page asks for one.');
  let total = 0, root = '';
  const names = new Set<string>();
  return raw.map(value => {
    if (!value || typeof value.name !== 'string' || !Number.isSafeInteger(value.size) || value.size < 0 || value.size > MAX_BYTES || segments(value.name).length !== 1) throw new HttpError(400, 'Invalid chosen file.');
    total += value.size;
    if (total > MAX_BYTES) throw new HttpError(413, 'The chosen files can total up to 1 GB.');
    if (!lease.directory) {
      if (value.relativePath !== undefined) throw new HttpError(400, 'This page asks for files, not a folder.');
      return { name: value.name, size: value.size };
    }
    if (typeof value.relativePath !== 'string') throw new HttpError(400, 'Choose a folder for this page.');
    const parts = segments(value.relativePath);
    if (parts.length < 2 || parts.at(-1) !== value.name || (root && root !== parts[0])) throw new HttpError(400, 'Choose one folder for this page.');
    root = parts[0];
    const key = parts.map(p => p.normalize('NFC').toLowerCase()).join('/');
    if (names.has(key)) throw new HttpError(400, 'The chosen folder contains conflicting file names.');
    names.add(key);
    return { name: value.name, size: value.size, relativePath: parts.join('/') };
  });
}
export class FileChoiceStore {
  private jobs = new Map<string, Job>();
  private work = new Set<Promise<unknown>>();
  private reserved = 0;
  private closed = false;
  private timer: NodeJS.Timeout;
  readonly folder: string;
  constructor(base: string, private now = () => performance.now(), private freeBytes?: () => number) {
    fs.mkdirSync(base, { recursive: true, mode: 0o700 });
    const stat = fs.lstatSync(base);
    if (!stat.isDirectory() || stat.isSymbolicLink() || (process.platform !== 'win32' && ((stat.mode & 0o077) !== 0 || stat.uid !== process.getuid?.()))) throw new Error('Browser file choices need a private folder.');
    pruneFileChoices(base);
    this.folder = fs.mkdtempSync(path.join(base, `run-${process.pid}-`));
    fs.writeFileSync(path.join(this.folder, 'owner.json'), JSON.stringify({ pid: process.pid }), { mode: 0o600, flag: 'wx' });
    this.timer = setInterval(() => this.sweep(), 30_000);this.timer.unref();
  }
  prepare(owner: object, tab: object, raw: unknown, lease: FileChoiceLease) {
    if (this.closed) throw stale();
    lease.valid();this.sweep();
    for(const [token,job] of this.jobs)if(job.owner===owner&&job.tab===tab&&!job.attached&&!job.committing&&!job.busy)this.drop(token,job);
    const meta = manifest(raw, lease), bytes = meta.reduce((sum, p) => sum + p.size, 0);
    if ([...this.jobs.values()].filter(j => !j.attached).length >= 8 || this.jobs.size >= 256 || bytes + this.reserved > MAX_BYTES) throw new HttpError(429, 'Close an earlier page with chosen files before choosing more.');
    const free = this.freeBytes?.() ?? (() => { const disk = fs.statfsSync(this.folder);return Number(disk.bavail) * Number(disk.bsize); })();
    if (free < bytes + this.reserved + 32 * 1024 * 1024) throw new HttpError(507, 'There is not enough room on this computer for these files.');
    const token = randomBytes(24).toString('hex'), folder = path.join(this.folder, token);
    fs.mkdirSync(folder, { mode: 0o700 });
    try {
      const parts = meta.map((m, i) => {
        const file = m.relativePath ? path.join(folder, 'chosen', m.relativePath) : path.join(folder, String(i), m.name);
        fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
        fs.writeFileSync(file, '', { mode: 0o600, flag: 'wx' });
        const stat = fs.lstatSync(file);
        return { ...m, file, received: 0, ino: stat.ino, dev: stat.dev };
      });
      lease.valid();
      this.jobs.set(token, { owner, tab, lease, folder, parts, bytes, used: this.now(), busy: false, cancelled: false, attached: false, committing: false });
      this.reserved += bytes;
      return { token, piece: FILE_CHOICE_PIECE };
    } catch (error) { fs.rmSync(folder, { recursive: true, force: true });throw error; }
  }
  private get(owner: object, tab: object, token: unknown) {
    const job = typeof token === 'string' && /^[0-9a-f]{48}$/.test(token) ? this.jobs.get(token) : undefined;
    if (!job || job.owner !== owner || job.tab !== tab || this.closed || job.cancelled || job.attached) throw stale();
    if (this.now() - job.used > IDLE) { this.drop(String(token), job);throw stale(); }
    job.lease.valid();return job;
  }
  private drop(token: string, job: Job) {
    job.cancelled = true;job.input?.destroy(stale());
    if (job.busy) return;
    if (this.jobs.get(token) !== job) return;
    try { fs.rmSync(job.folder, { recursive: true, force: true }); } catch { return; }
    this.jobs.delete(token);this.reserved -= job.bytes;
  }
  private async use<T>(owner: object, tab: object, token: unknown, run: (job: Job, valid: () => void) => Promise<T>): Promise<T> {
    const job = this.get(owner, tab, token);
    if (job.busy) throw new HttpError(409, 'Wait for the current file transfer.');
    job.busy = true;job.used = this.now();
    const valid = () => { if (this.closed || job.cancelled || !job.lease.alive()) throw stale();job.lease.valid(); };
    const task = Promise.resolve().then(() => run(job, valid));this.work.add(task);job.work=task;
    try { return await task; }
    catch (error) {
      if (job.committing && job.lease.alive()) job.attached = true;
      else job.cancelled = true;
      const code = (error as NodeJS.ErrnoException).code;
      if (code === 'ENOSPC' || code === 'EDQUOT') throw new HttpError(507, 'There is not enough room on this computer for these files.');
      if (code === 'ELOOP' || code === 'EMLINK' || code === 'ENOENT') throw stale();
      throw error;
    }
    finally { this.work.delete(task);job.work=undefined;job.busy = false;job.committing = false;job.input = undefined;if (job.cancelled || this.closed) this.drop(String(token), job); }
  }
  async piece(owner: object, tab: object, token: unknown, index: number, offset: number, body: Readable) {
    return this.use(owner, tab, token, async (job, valid) => {
      valid();
      if (!Number.isSafeInteger(index) || index < 0 || index >= job.parts.length || !Number.isSafeInteger(offset) || offset < 0) throw new HttpError(400, 'Invalid file transfer position.');
      const part = job.parts[index];
      if (part.received !== offset) throw new HttpError(409, 'The file transfer is out of step.');
      if (!body || typeof body[Symbol.asyncIterator] !== 'function' || typeof body.destroy !== 'function') throw new HttpError(415, 'Send the selected file bytes.');
      job.input = body;const chunks: Buffer[] = [];let count = 0, overflow = false;
      for await (const value of body) {
        valid();job.used = this.now();const chunk = Buffer.isBuffer(value) ? value : Buffer.from(value);count += chunk.length;
        if (count > FILE_CHOICE_PIECE + 1024 * 1024) { overflow = true;break; }
        if (count > FILE_CHOICE_PIECE || offset + count > part.size) { overflow = true;continue; }
        chunks.push(chunk);
      }
      if (overflow) throw new HttpError(413, 'The file transfer is larger than expected.');
      valid();
      const file = await fs.promises.open(part.file, fs.constants.O_RDWR | noFollow);
      try {
        const stat = await file.stat();valid();
        if (!stat.isFile() || stat.nlink !== 1 || stat.ino !== part.ino || stat.dev !== part.dev || stat.size !== offset) throw stale();
        const bytes = Buffer.concat(chunks);let wrote = 0;
        while (wrote < bytes.length) { valid();const next = await file.write(bytes, wrote, bytes.length - wrote, offset + wrote);if (!next.bytesWritten) throw new Error('The selected file could not be written.');wrote += next.bytesWritten; }
        valid();part.received += wrote;job.used = this.now();return { received: part.received };
      } finally { await file.close(); }
    });
  }
  async finish(owner: object, tab: object, token: unknown) {
    return this.use(owner, tab, token, async (job, valid) => {
      if (job.parts.some(p => p.received !== p.size)) throw new HttpError(409, 'Wait for all the selected files to finish transferring.');
      valid();
      for (const part of job.parts) {
        const handle = await fs.promises.open(part.file, fs.constants.O_RDONLY | noFollow);
        try { const stat = await handle.stat();valid();if (!stat.isFile() || stat.nlink !== 1 || stat.ino !== part.ino || stat.dev !== part.dev || stat.size !== part.size) throw stale(); }
        finally { await handle.close(); }
      }
      valid();
      const files = job.lease.directory ? [path.join(job.folder, 'chosen', segments(job.parts[0].relativePath!)[0])] : job.parts.map(p => p.file);
      job.committing = true;
      await job.lease.attach(files, valid);
      // The command was authorized at dispatch; control can change while Chromium acknowledges it.
      job.attached = true;job.used = this.now();
      if (!job.lease.alive()) job.cancelled = true;
      return { ok: true };
    });
  }
  async replacePending(owner: object, tab: object) {
    const work: Promise<unknown>[]=[];
    for(const [token,job] of this.jobs)if(job.owner===owner&&job.tab===tab&&!job.attached&&!job.committing){this.drop(token,job);if(job.work)work.push(job.work);}
    await Promise.allSettled(work);
  }
  cancel(owner: object, tab: object, token: unknown) {
    const job = this.get(owner, tab, token);
    if (job.committing) throw new HttpError(409, 'The page is receiving your chosen files.');
    this.drop(String(token), job);return { ok: true };
  }
  sweep() {
    for (const [token, job] of this.jobs) {
      let valid = !job.cancelled && job.lease.alive();
      if (!job.attached && !job.committing) { try { job.lease.valid(); } catch { valid = false; }valid &&= this.now() - job.used <= IDLE; }
      if (!valid) this.drop(token, job);
    }
  }
  async close() {
    this.closed = true;clearInterval(this.timer);
    for (const [token, job] of this.jobs) this.drop(token, job);
    await Promise.allSettled([...this.work]);
    for (const [token, job] of this.jobs) this.drop(token, job);
    fs.rmSync(this.folder, { recursive: true, force: true });
  }
}
