// What the kinds of items (skills, plugins, connections, MCP servers) share: the shape of a kind, hashing files the same
// way on every machine, looking for keys in text that would travel, and checking what arrives from another machine.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { MachineItem } from '../../shared/machine-items.ts';
import type { ServerEvent } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import type { DB } from '../db.ts';
import { realValue, scanSkill } from '../skillpack/scan.ts';

/** What a kind needs of the app. */
export interface ItemsCtx {
  db: DB;
  broadcast(e: ServerEvent): void;
}

/** One kind of item: what this machine has, what it gives of one, and what it takes. */
export interface ItemKindImpl {
  list(c: ItemsCtx): Promise<MachineItem[]> | MachineItem[];
  /** What another machine needs to have it. Throws a 404 HttpError when there is none, a 409 in words when it cannot be given. */
  give(c: ItemsCtx, id: string): Promise<unknown> | unknown;
  /** Takes what `give` made on another machine: checked as coming from outside. Throws a 400, 409 or 413 HttpError in words. */
  take(c: ItemsCtx, id: string, item: unknown): Promise<void>;
}

export const sha = (data: string | Buffer) => crypto.createHash('sha256').update(data).digest('hex');

/** A short, stable hash of some parts: the same parts give the same text on every machine. */
export const sigOf = (...parts: unknown[]) => sha(JSON.stringify(parts)).slice(0, 32);

export const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

/** A string of a given length, else a 400 in words. `what` names it ("the skill's file name"). */
export function text(v: unknown, what: string, max: number, o: { min?: number } = {}): string {
  if (typeof v !== 'string' || v.length < (o.min ?? 0) || v.length > max) throw new HttpError(400, `${what} is not as it should be`);
  if (v.includes('\0')) throw new HttpError(400, `${what} has a character it cannot have`);
  return v;
}

/** The bytes of a base64 text, checked: only the characters base64 has, and the size it says. */
export function bytesOf(v: unknown, what: string, max: number): Buffer {
  if (typeof v === 'string' && v.length > Math.ceil(max * 1.4) + 8) throw new HttpError(413, `${what} is over ${Math.round(max / 1e6)} MB`);
  if (typeof v !== 'string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(v)) throw new HttpError(400, `${what} did not come as it should`);
  const b = Buffer.from(v, 'base64');
  if (b.length > max) throw new HttpError(413, `${what} is over ${Math.round(max / 1e6)} MB`);
  return b;
}

// ---- keys in what would travel ---------------------------------------------------------------------------

const isBinary = (b: Buffer) => b.subarray(0, 8000).includes(0);
const SCAN_AT_MOST = 256 * 1024;
/** A name that says what it holds (OPENAI_API_KEY, db_password) set to a value that is no placeholder: the skill scan only sees the bare words. */
const NAMED = /[A-Za-z0-9_]*(?:API[_-]?KEY|ACCESS[_-]?KEY|SECRET|TOKEN|PASSWORD|PASSWD|PASSPHRASE|PRIVATE[_-]?KEY)[A-Za-z0-9_]*["']?\s*[:=]\s*["']?([^\s"'`,;$<{(]{10,})/gi;

/** Whether a file looks to hold a key, a token or a password: a text file read as skills are before they are saved. */
export function holdsSecret(data: Buffer): boolean {
  if (data.length > SCAN_AT_MOST || isBinary(data)) return false;
  try {
    const t = data.toString('utf8');
    if (scanSkill(t).some((f) => f.kind === 'secret')) return true;
    for (const m of t.matchAll(NAMED)) if (realValue(m[1])) return true;
    return false;
  } catch {
    return false;
  }
}

/** The words for something that holds a secret: it stays where it is. */
export const SECRET_STAYS = 'It holds what looks like a key or a password, so it is not sent: take that out to keep it in step';

// ---- files ------------------------------------------------------------------------------------------------

/** Content is read on every check: file times can stay equal across edits. Cache only the text scan. */
interface FileFacts { sha: string; secret: boolean }
const hashes = new Map<string, FileFacts>();

/** The current bytes determine both synchronization identity and the secret decision. */
export function fileFacts(abs: string): FileFacts {
  const data = fs.readFileSync(abs), digest = sha(data), hit = hashes.get(abs);
  if (hit?.sha === digest) return hit;
  const facts = { sha: digest, secret: holdsSecret(data) };
  hashes.set(abs, facts);
  if (hashes.size > 20_000) hashes.delete(hashes.keys().next().value!);
  return facts;
}

/** `rel` below `root`, checked: only parts that stay inside (names a system without links cannot trick). */
export function inside(root: string, rel: string): string {
  const out = path.join(root, ...rel.split('/'));
  const back = path.relative(root, out);
  if (!back || back.startsWith('..') || path.isAbsolute(back)) throw new HttpError(400, 'A file came with a path that goes somewhere else');
  return out;
}

// ---- one at a time ----------------------------------------------------------------------------------------

const queues = new Map<string, Promise<unknown>>();

/** Runs `fn` after the ones before it with the same key, so two machines asking for the same thing do not cross. */
export function oneAtATime<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const before = queues.get(key) ?? Promise.resolve();
  const run = before.then(fn, fn);
  const tail = run.catch(() => {});
  queues.set(key, tail);
  void tail.then(() => {
    if (queues.get(key) === tail) queues.delete(key);
  });
  return run;
}
