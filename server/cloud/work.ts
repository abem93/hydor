// The folder a cloud session works in, there and back. A git repository goes as a bundle of its branch at its last commit
// (what is not committed here stays here, and the start says so), cloned on the box onto a branch of the box's own;
// any other folder goes as a tar (without node_modules and virtual environments) into a repository made there. Coming
// back, whatever the agent left uncommitted on the box is committed there first; a repository's new commits come back
// as a branch of its own here (cloud/<box name>), fetched without touching the folder's files or its checked-out branch;
// a plain folder's changes come back as a patch to download and apply. Everything goes through the provider's own way of
// running a command on the box (SSH for Hetzner, the SDKs for Modal and E2B), as base64 text.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { BoxBack, CloudQuote } from '../../shared/cloud.ts';
import { q } from './setup.ts';
import type { ExecResult } from './types.ts';

/** Runs a script on the box. */
export type BoxRun = (script: string, o?: { stdin?: Buffer; timeoutMs?: number }) => Promise<ExecResult>;

/** What was sent, kept in the box's record to bring the changes back. */
export interface Sent {
  /** The folder on the box the session works in. */
  cwd: string;
  /** The repository's folder on the box. */
  dir: string;
  git: boolean;
  /** Here: the repository's root, and the folder inside it. */
  repo?: string;
  sub?: string;
  branch?: string;
  base?: string;
  /** The folder here (a plain folder's patch applies to it). */
  local: string;
}

/** Most a folder may weigh when sent, in MB. */
export const MAX_SEND_MB = 300;
const SKIP = ['node_modules', '.venv', 'venv', '__pycache__', '.git', '.next', '.cache'];

function git(args: string[], cwd: string, o: { maxBuffer?: number; encoding?: 'buffer' } = {}): Promise<{ code: number; out: string; buf: Buffer; err: string }> {
  return new Promise((resolve) => {
    execFile('git', args, { cwd, maxBuffer: o.maxBuffer ?? 64 * 1024 * 1024, encoding: 'buffer', env: { ...process.env, GIT_TERMINAL_PROMPT: '0', LC_ALL: 'C' } }, (e, out, err) => {
      const buf = Buffer.isBuffer(out) ? out : Buffer.from(out ?? '');
      resolve({ code: e ? ((e as { code?: number }).code ?? 1) : 0, out: buf.toString('utf8').trim(), buf, err: String(err ?? '').trim() });
    });
  });
}

/** How big a folder is, in MB, leaving out what is not sent; stops counting past the most. */
function folderMb(dir: string): number {
  let bytes = 0;
  const walk = (d: string, depth: number) => {
    if (depth > 30 || bytes > MAX_SEND_MB * 2 ** 20 * 2) return;
    let list: fs.Dirent[] = [];
    try {
      list = fs.readdirSync(d, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of list) {
      if (SKIP.includes(e.name)) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p, depth + 1);
      else if (e.isFile()) {
        try {
          bytes += fs.statSync(p).size;
        } catch {}
      }
    }
  };
  walk(dir, 0);
  return Math.round((bytes / 2 ** 20) * 10) / 10;
}

/** What starting would send of a folder: a repository's branch and last commit, with how many files are changed and not committed, or a folder's size. */
export async function folderInfo(cwd: string | undefined): Promise<CloudQuote['folder'] | undefined> {
  if (!cwd) return undefined;
  if (!fs.existsSync(cwd)) return { path: cwd, git: false, mb: 0 };
  const root = await git(['rev-parse', '--show-toplevel'], cwd);
  const head = root.code === 0 ? await git(['rev-parse', '--short', 'HEAD'], cwd) : null;
  if (root.code === 0 && head?.code === 0) {
    const branch = await git(['symbolic-ref', '--short', '-q', 'HEAD'], cwd);
    const status = await git(['status', '--porcelain'], cwd);
    return { path: cwd, git: true, ...(branch.out ? { branch: branch.out } : {}), commit: head.out, uncommitted: status.out ? status.out.split('\n').length : 0 };
  }
  const mb = folderMb(cwd);
  return { path: cwd, git: false, mb, ...(mb > MAX_SEND_MB ? { tooBig: true } : {}) };
}

/** The git identity commits on the box are made with: the person's own, from this repository or their settings. */
async function identity(cwd: string): Promise<{ name: string; email: string }> {
  const name = (await git(['config', 'user.name'], cwd)).out || 'Hydor';
  const email = (await git(['config', 'user.email'], cwd)).out || 'hydor@localhost';
  return { name, email };
}

/** Sends the folder to the box: the session there works in `cwd` of what this returns. */
export async function sendFolder(run: BoxRun, o: { cwd?: string; box: string; name: string; home: string }): Promise<Sent> {
  const branchThere = `hydor-cloud/${o.box}`;
  const dir = `${o.home}/work/${o.name}`;
  const local = o.cwd ?? '';
  const root = local && fs.existsSync(local) ? await git(['rev-parse', '--show-toplevel'], local) : null;
  const head = root?.code === 0 ? await git(['rev-parse', 'HEAD'], local) : null;
  if (root?.code === 0 && head?.code === 0) {
    const repo = root.out;
    const sub = path.relative(repo, fs.realpathSync(local)).split(path.sep).join('/');
    const branch = (await git(['symbolic-ref', '--short', '-q', 'HEAD'], repo)).out;
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-send-'));
    try {
      const file = path.join(tmp, 'send.bundle');
      const b = await git(['bundle', 'create', file, branch || 'HEAD'], repo);
      if (b.code !== 0 || !fs.existsSync(file)) throw new Error(`The repository could not be packed to send: ${b.err.split('\n').pop()}`);
      const size = fs.statSync(file).size;
      if (size > MAX_SEND_MB * 2 ** 20) throw new Error(`The repository is ${Math.round(size / 2 ** 20)} MB packed: more than the ${MAX_SEND_MB} MB a box is sent`);
      const who = await identity(repo);
      const put = await run(`mkdir -p ${q(`${o.home}/work`)} && cat > ${q(`${o.home}/work/.send-${o.box}.bundle`)}`, { stdin: fs.readFileSync(file), timeoutMs: 600_000 });
      if (put.code !== 0) throw new Error(`The repository could not be copied to the box: ${put.err.trim().split('\n').pop()}`);
      const unpack = await run(
        [
          'set -e',
          `cd ${q(`${o.home}/work`)}`,
          `rm -rf ${q(o.name)}`,
          `git clone -q .send-${o.box}.bundle ${q(o.name)}`,
          `rm -f .send-${o.box}.bundle`,
          `cd ${q(o.name)}`,
          `git checkout -q -B ${q(branchThere)} ${q(head.out)}`,
          `git tag -f hydor-sent ${q(head.out)} >/dev/null`,
          `git config user.name ${q(who.name)}`,
          `git config user.email ${q(who.email)}`,
        ].join('\n'),
        { timeoutMs: 600_000 },
      );
      if (unpack.code !== 0) throw new Error(`The repository could not be unpacked on the box: ${unpack.err.trim().split('\n').pop()}`);
      return { cwd: sub ? `${dir}/${sub}` : dir, dir, git: true, repo, sub, ...(branch ? { branch } : {}), base: head.out, local };
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
  // A plain folder (or none): a tar of it, in a repository made on the box so its changes can come back as a patch.
  let tar: Buffer | null = null;
  if (local && fs.existsSync(local) && fs.readdirSync(local).length) {
    if (folderMb(local) > MAX_SEND_MB) throw new Error(`The folder is more than the ${MAX_SEND_MB} MB a box is sent`);
    tar = await new Promise<Buffer>((resolve, reject) => {
      execFile('tar', ['czf', '-', ...SKIP.map((s) => `--exclude=${s}`), '-C', local, '.'], { encoding: 'buffer', maxBuffer: (MAX_SEND_MB + 50) * 2 ** 20 }, (e, out) => (e ? reject(new Error('The folder could not be packed to send')) : resolve(out)));
    });
  }
  const r = await run(
    [
      'set -e',
      `rm -rf ${q(dir)} && mkdir -p ${q(dir)} && cd ${q(dir)}`,
      ...(tar ? ['tar xzf - -C .'] : []),
      `git init -q && git checkout -q -b ${q(branchThere)}`,
      'git config user.name Hydor && git config user.email hydor@localhost',
      'git add -A && git commit -q --allow-empty -m "The folder as it was sent"',
      'git tag -f hydor-sent >/dev/null',
    ].join('\n'),
    { ...(tar ? { stdin: tar } : {}), timeoutMs: 600_000 },
  );
  if (r.code !== 0) throw new Error(`The folder could not be copied to the box: ${r.err.trim().split('\n').pop()}`);
  return { cwd: dir, dir, git: false, local };
}

/** A branch name here for what came back: cloud/<box name>, or with a number when that is taken. */
async function freeBranch(repo: string, name: string): Promise<string> {
  const base = `cloud/${name}`.replace(/[^A-Za-z0-9/._-]+/g, '-');
  for (let i = 1; i < 100; i++) {
    const b = i === 1 ? base : `${base}-${i}`;
    if ((await git(['show-ref', '--verify', '--quiet', `refs/heads/${b}`], repo)).code !== 0) return b;
  }
  return `${base}-${Date.now()}`;
}

/**
 * Brings the changes back from the box: a branch in the repository here, or a patch kept at `patchFile`. Nothing here is
 * changed but that new branch (or that file).
 */
export async function bringBack(run: BoxRun, sent: Sent, o: { name: string; patchFile: string }): Promise<BoxBack> {
  const at = Date.now();
  const who = sent.repo ? await identity(sent.repo) : { name: 'Hydor', email: 'hydor@localhost' };
  const r = await run(
    [
      `cd ${q(sent.dir)} || { echo gone; exit 0; }`,
      'git add -A',
      `git diff --cached --quiet || git -c user.name=${q(who.name)} -c user.email=${q(who.email)} commit -q -m "Work left uncommitted in the cloud box"`,
      'n=$(git rev-list --count hydor-sent..HEAD 2>/dev/null || echo 0)',
      'echo "count:$n"',
      'if [ "$n" -gt 0 ]; then',
      sent.git
        ? '  f=$(mktemp); git bundle create "$f" hydor-sent..HEAD >/dev/null 2>&1 && base64 -w0 < "$f"; echo; rm -f "$f"; echo "files:$(git diff --name-only hydor-sent HEAD | wc -l)"'
        : '  git diff --binary hydor-sent HEAD | base64 -w0; echo; echo "files:$(git diff --name-only hydor-sent HEAD | wc -l)"',
      'fi',
    ].join('\n'),
    { timeoutMs: 600_000 },
  );
  if (r.code !== 0) throw new Error(`The changes could not be read on the box: ${r.err.trim().split('\n').pop() || `exit ${r.code}`}`);
  const lines = r.out.split('\n');
  if (lines[0]?.trim() === 'gone') return { kind: 'none', why: 'The folder is no longer on the box', at };
  const count = Number(/count:(\d+)/.exec(r.out)?.[1] ?? 0);
  if (!count) return { kind: 'none', why: 'Nothing changed', at };
  const payload = Buffer.from((lines.find((l, i) => i > 0 && /^[A-Za-z0-9+/=]{8,}$/.test(l.trim())) ?? '').trim(), 'base64');
  const files = Number(/files:\s*(\d+)/.exec(r.out)?.[1] ?? 0);
  if (!payload.length) throw new Error('The box sent no changes back');
  if (!sent.git || !sent.repo) {
    fs.mkdirSync(path.dirname(o.patchFile), { recursive: true });
    fs.writeFileSync(o.patchFile, payload, { mode: 0o600 });
    return { kind: 'patch', files, at };
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-back-'));
  try {
    const file = path.join(tmp, 'back.bundle');
    fs.writeFileSync(file, payload);
    const branch = await freeBranch(sent.repo, o.name);
    const f = await git(['fetch', '-q', file, `HEAD:refs/heads/${branch}`], sent.repo);
    if (f.code !== 0) {
      // The commit it started from is gone here (history rewritten meanwhile): the changes are kept as a patch instead.
      const diff = await run(`cd ${q(sent.dir)} && git diff --binary hydor-sent HEAD | base64 -w0`, { timeoutMs: 600_000 });
      fs.mkdirSync(path.dirname(o.patchFile), { recursive: true });
      fs.writeFileSync(o.patchFile, Buffer.from(diff.out.trim(), 'base64'), { mode: 0o600 });
      return { kind: 'patch', files, at };
    }
    return { kind: 'branch', branch, repo: sent.repo, commits: count, at };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
