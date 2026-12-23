// The trusted job adapter supplies the already-approved canonical directory; web callers cannot create these grants.
import fs from 'node:fs';
import path from 'node:path';
import {open} from 'node:fs/promises';
import {adoptLegacyGrabPart} from './owned-grab-legacy.ts';
import type {DB} from '../db.ts';
import type {GrabOrder} from './grabs.ts';
import {UncertainGrabRelease, type GrabPart} from './owned-grab-engine.ts';
import type {TransferOptions} from './owned-resource-transfer.ts';
const same = (a: fs.Stats, b: fs.Stats) => a.dev === b.dev && a.ino === b.ino;
const owner = (stat: fs.Stats) => stat.isFile() && stat.nlink === 1 &&
  (process.getuid === undefined || stat.uid === process.getuid()) && !(stat.mode & 0o022);
const ownDirectory = (stat: fs.Stats) => stat.isDirectory() && !stat.isSymbolicLink() &&
  (process.getuid === undefined || stat.uid === process.getuid()) && !(stat.mode & 0o022);
const stopped = (signal: AbortSignal) => {if (signal.aborted) throw new DOMException('The download was stopped', 'AbortError');};
export interface PreparedGrabPart {
  open(signal: AbortSignal): Promise<GrabPart>;
  discard(): Promise<void>;
}
/** Captures filesystem identity synchronously, while the scheduler's exact job row still grants this part. */
export function prepareGrabPart(order: GrabOrder, approvedDirectory: string, mark: TransferOptions['mark']): PreparedGrabPart {
  if (typeof fs.constants.O_NOFOLLOW !== 'number') throw new Error('Safe download parts are unavailable on this platform');
  if (typeof mark !== 'function') throw new Error('Download protection is required');
  const match = /^(\d+):(\d+):([a-f0-9]{10})$/.exec(order.key ?? '');
  if (!match || !order.file) throw new Error('Invalid download part key');
  const name = `.hydor-${match[1]}-${match[2]}-${match[3]}.part`;
  const directory = path.resolve(approvedDirectory), file = path.resolve(order.file);
  if (fs.realpathSync(directory) !== directory || file !== path.join(directory, name)) throw new Error('The download part is outside its granted directory');
  const parent = fs.lstatSync(directory);
  if (!ownDirectory(parent)) throw new Error('Downloads need an owned directory without group or public write access');
  const checkParent = () => {const now = fs.lstatSync(directory); if (!ownDirectory(now) || !same(parent, now) || fs.realpathSync(directory) !== directory) throw new Error('The download directory changed');};
  if (order.op !== 'start') adoptLegacyGrabPart(file, checkParent);
  const initial = fs.lstatSync(file, {throwIfNoEntry: false});
  if (initial && (!owner(initial) || order.op === 'start')) throw new Error('The download part is not an exclusive owned file');
  // A new transfer never adopts a colliding keeper; resumed jobs have already verified every known link.
  if (fs.lstatSync(file + '.keep', {throwIfNoEntry: false})) throw new Error('The saved download needs legacy-part adoption');
  let identity = initial, active = false, poisoned = false;
  const checkFile = (stat: fs.Stats) => {
    checkParent();
    const target = fs.lstatSync(file);
    if (!owner(stat) || !owner(target) || !same(stat, target) || (identity && !same(stat, identity))) throw new Error('The download part changed');
  };
  return {
    async open(signal) {
      if (poisoned) throw new UncertainGrabRelease('The download part could not be released');
      stopped(signal); checkParent();
      if (active) throw new Error('The download part already has a writer');
      active = true;
      let handle;
      try {
        const flags = fs.constants.O_RDWR | fs.constants.O_NOFOLLOW | (identity ? 0 : fs.constants.O_CREAT | fs.constants.O_EXCL);
        handle = await open(file, flags, 0o600);
        const stat = await handle.stat();
        checkFile(stat); identity = stat;
        stopped(signal);
        const fd = handle;
        let closed = false;
        return {file: fd,
          mark: async (given, source, stop) => {
            if (closed || given !== fd) throw new Error('The download file lease has closed');
            checkFile(await fd.stat()); stopped(stop);
            await mark(fd, source, stop);
            stopped(stop); checkFile(await fd.stat());
          },
          close: async () => {if (closed) return; await fd.close(); closed = true; active = false;},
        };
      } catch (error) {
        try {await handle?.close();} catch {poisoned = true; throw new UncertainGrabRelease('The download part could not be released');} finally {if (!poisoned) active = false;}
        throw error;
      }
    },
    async discard() {
      if (active) throw new Error('A download part cannot be removed while its writer is open');
      checkParent();
      const target = fs.lstatSync(file, {throwIfNoEntry: false});
      if (!target) return;
      if (!identity || !owner(target) || !same(identity, target)) throw new Error('The discarded download part changed');
      const holding = fs.mkdtempSync(path.join(directory, '.hydor-discard-'));
      const claimed = path.join(holding, 'part');
      try {
        checkParent();
        fs.renameSync(file, claimed);
        const moved = fs.lstatSync(claimed);
        if (!owner(moved) || !same(identity, moved)) {
          // The private directory prevents another writer swapping a checked file before unlink.
          // A changed file is restored without overwriting, or preserved here for recovery.
          try {fs.linkSync(claimed, file); fs.unlinkSync(claimed);}
          catch {throw new Error(`The discarded download part changed; it is preserved at ${claimed}`);}
          throw new Error('The discarded download part changed');
        }
        fs.unlinkSync(claimed);
      } finally {
        // Never recursively remove an unverified replacement retained in the private holding directory.
        try {fs.rmdirSync(holding);} catch {}
      }
    },
  };
}

/** The scheduler is the only authority: browser input cannot select a free-standing path or URL. */
export function prepareOwnedJobPart(db: DB, order: GrabOrder, mark: TransferOptions['mark']): PreparedGrabPart & {page: string} {
  if (!['start', 'resume', 'cancel'].includes(order.op) || !order.key || !order.file) throw new Error('Invalid download job order');
  const row = db.prepare(`select i.key, i.part, i.url, i.state, g.dir, g.page_url, g.state as job_state
    from browser_grab_items i join browser_grabs g on g.id = i.grab where i.key = ?`).get(order.key) as
    {key: string; part: string; url: string; state: string; dir: string; page_url: string; job_state: string} | undefined;
  if (!row || row.part !== order.file || !['running', 'paused', 'waiting'].includes(row.state) ||
      !['running', 'paused'].includes(row.job_state) || (order.op !== 'cancel' && row.url !== order.url))
    throw new Error('The exact download job no longer grants this part');
  return {...prepareGrabPart(order, row.dir, mark), page: row.page_url};
}
