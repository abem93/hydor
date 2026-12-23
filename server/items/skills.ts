// Skills of your own (the library's learned/<name> folders), given to another machine and taken from it as a folder of files.
// The skills that come with Hydor, a plugin's and a project's are not here. Nothing is ever followed through a link, written
// outside the skill's own folder or deleted: a skill that is replaced goes to the Trash first, and a changed SKILL.md is in
// its history.
import fs from 'node:fs';
import path from 'node:path';
import type { MachineItem } from '../../shared/machine-items.ts';
import { SKILL_NAME } from '../../shared/skillpack.ts';
import { HttpError } from '../auth.ts';
import { deletePath } from '../files.ts';
import { checkText, folders, isOff, parseSkill, syncView } from '../skillpack/library.ts';
import { skillText } from '../skillpack/library.ts';
import { record } from '../skillpack/history.ts';
import { isSafeRel, isTemporary, nameProblem, stagingName } from '../spaces/transfer/safe.ts';
import { bytesOf, fileFacts, holdsSecret, inside, isObject, SECRET_STAYS, sigOf, type ItemKindImpl, type ItemsCtx } from './common.ts';

export const MAX_FILES = 200;
export const MAX_BYTES = 4 << 20;
const TOO_BIG = 'Too big to keep in step';

/** Names no machine should carry: the operating systems' own litter and temporary files. */
const LEFT_OUT = /^(?:\.DS_Store|Thumbs\.db|desktop\.ini|\._.*|\.Spotlight-V100|\.Trashes|__MACOSX|\.git|\.hydor-.*|.*\.tmp|.*~|.*\.sw[a-p])$/i;
const leftOut = (name: string) => LEFT_OUT.test(name) || isTemporary(name);

interface Walked {
  files: { rel: string; abs: string; exec: boolean; size: number; mtime: number }[];
  tooBig: boolean;
}

/** The files of a skill's folder, links left out (never followed), at most MAX_FILES and MAX_BYTES of them. */
export function walkSkill(dir: string): Walked {
  const files: Walked['files'] = [];
  let bytes = 0;
  let tooBig = false;
  const go = (abs: string, rel: string) => {
    let names: fs.Dirent[];
    try {
      names = fs.readdirSync(abs, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of names.sort((a, b) => (a.name < b.name ? -1 : 1))) {
      if (tooBig) return;
      if (leftOut(e.name)) continue;
      const p = path.join(abs, e.name);
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isSymbolicLink()) continue;
      if (e.isDirectory()) go(p, r);
      else if (e.isFile()) {
        const st = fs.statSync(p);
        bytes += st.size;
        if (files.length + 1 > MAX_FILES || bytes > MAX_BYTES) {
          tooBig = true;
          return;
        }
        files.push({ rel: r, abs: p, exec: process.platform !== 'win32' && (st.mode & 0o111) !== 0, size: st.size, mtime: st.mtimeMs });
      }
    }
  };
  go(dir, '');
  return { files, tooBig };
}

export interface SkillFile {
  path: string;
  /** base64 */
  data: string;
  exec: boolean;
}

/** The names of the user's own skills: folders of learned/ that have a SKILL.md. */
function ownNames(): string[] {
  const root = folders().learned;
  let names: string[];
  try {
    names = fs.readdirSync(root);
  } catch {
    return [];
  }
  return names.filter((n) => SKILL_NAME.test(n) && fs.existsSync(path.join(root, n, 'SKILL.md'))).sort();
}

const dirOf = (name: string) => path.join(folders().learned, name);

function describe(name: string): MachineItem {
  const w = walkSkill(dirOf(name));
  let title = name;
  let detail: string | undefined;
  try {
    const fm = parseSkill(fs.readFileSync(path.join(dirOf(name), 'SKILL.md'), 'utf8').slice(0, 64 * 1024));
    detail = fm.description?.replace(/\s+/g, ' ').slice(0, 160) || undefined;
  } catch {}
  const base = { kind: 'skill' as const, id: name, title, ...(detail ? { detail } : {}), on: !isOff(name) };
  if (w.tooBig) return { ...base, sig: sigOf('skill', name, 'too big'), stays: TOO_BIG };
  let secret = false;
  const lines: string[] = [];
  for (const f of w.files) {
    let facts;
    try {
      facts = fileFacts(f.abs);
    } catch {
      continue;
    }
    secret ||= facts.secret;
    lines.push(`${f.rel}\0${f.exec ? 1 : 0}\0${facts.sha}`);
  }
  const at = Math.round(Math.max(0, ...w.files.map((f) => f.mtime)));
  return { ...base, sig: sigOf('skill', name, lines), ...(at ? { at } : {}), ...(secret ? { stays: SECRET_STAYS } : {}) };
}

const gone = (name: string) => new HttpError(404, `There is no skill of your own named ${name}`);

export const skills: ItemKindImpl = {
  list: () => ownNames().map(describe),

  give(_c, id) {
    if (!SKILL_NAME.test(id) || !ownNames().includes(id)) throw gone(id);
    const w = walkSkill(dirOf(id));
    if (w.tooBig) throw new HttpError(409, TOO_BIG);
    const files: SkillFile[] = [];
    for (const f of w.files) {
      const data = fs.readFileSync(f.abs);
      if (holdsSecret(data)) throw new HttpError(409, SECRET_STAYS);
      files.push({ path: f.rel, data: data.toString('base64'), exec: f.exec });
    }
    return { files };
  },

  async take(c: ItemsCtx, id, item) {
    if (!SKILL_NAME.test(id)) throw new HttpError(400, 'That is not the name of a skill');
    if (!isObject(item) || !Array.isArray(item.files)) throw new HttpError(400, 'The skill did not come as it should');
    if (item.files.length === 0 || item.files.length > MAX_FILES) throw new HttpError(409, item.files.length ? TOO_BIG : 'The skill came with no files');
    // Every file checked before anything is written: names, sizes, duplicates (also by case: some disks do not tell them apart).
    const seen = new Set<string>();
    const dirs = new Set<string>();
    const got: { rel: string; data: Buffer; exec: boolean }[] = [];
    let total = 0;
    for (const f of item.files) {
      if (!isObject(f) || !isSafeRel(f.path)) throw new HttpError(400, 'A file of the skill came with a path that goes somewhere else');
      const rel = f.path as string;
      const parts = rel.split('/');
      for (const part of parts) {
        if (leftOut(part)) throw new HttpError(400, `A file of the skill has a name it should not have: ${rel}`);
        const why = nameProblem(part);
        if (why) throw new HttpError(400, `A file of the skill cannot be had here: ${rel}, ${why}`);
      }
      const key = rel.toLowerCase();
      if (seen.has(key)) throw new HttpError(400, `The skill has the file ${rel} twice`);
      seen.add(key);
      parts.slice(0, -1).forEach((_p, i) => dirs.add(parts.slice(0, i + 1).join('/').toLowerCase()));
      const data = bytesOf(f.data, `The file ${rel}`, MAX_BYTES);
      total += data.length;
      if (total > MAX_BYTES) throw new HttpError(409, TOO_BIG);
      if (typeof f.exec !== 'boolean') throw new HttpError(400, 'A file of the skill came without saying whether it runs');
      got.push({ rel, data, exec: f.exec });
    }
    // A file and a folder of one name cannot both be.
    for (const k of seen) if (dirs.has(k)) throw new HttpError(400, 'The skill has a file and a folder of one name');
    const main = got.find((f) => f.rel === 'SKILL.md');
    if (!main) throw new HttpError(400, 'The skill came without its SKILL.md');
    for (const f of got) if (holdsSecret(f.data)) throw new HttpError(409, `${f.rel} looks to hold a key or a password: skills never carry those, so it was not taken`);
    const body = main.data.toString('utf8');
    try {
      checkText(id, body);
    } catch (e) {
      throw new HttpError(409, (e as Error).message);
    }

    const learned = folders().learned;
    fs.mkdirSync(learned, { recursive: true });
    // Written whole beside its place, then renamed over it.
    const stage = path.join(learned, stagingName('sync'));
    try {
      for (const f of got) {
        const file = inside(stage, f.rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, f.data, { mode: f.exec ? 0o755 : 0o644 });
        if (f.exec) fs.chmodSync(file, 0o755);
      }
      const dest = dirOf(id);
      const before = ownNames().includes(id) ? (skillText(id)?.text ?? null) : null;
      if (fs.lstatSync(dest, { throwIfNoEntry: false })) {
        // What was there goes to the Trash (it stays beside, out of sight, when the Trash is on another disk).
        try {
          const r = await deletePath(dest);
          if (!r.trashed) throw new Error('not trashed');
        } catch {
          fs.renameSync(dest, path.join(learned, `.hydor-replaced-${id}-${Date.now()}`));
        }
      }
      fs.renameSync(stage, dest);
      if (before !== body) record(c.db, { name: id, action: before === null ? 'create' : 'update', before, after: body });
      syncView();
      c.broadcast({ t: 'feature', id: 'skillpack', data: { library: true } });
    } finally {
      fs.rmSync(stage, { recursive: true, force: true });
    }
  },
};
