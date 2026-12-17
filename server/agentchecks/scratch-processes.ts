// Scratch cleanup discovers work by its actual directory and process tree, never by text in a command line.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export interface ScratchProcess { pid: number; ppid: number; start: string; cwd: string; zombie: boolean }
const canonical = (p: string): string => { try { return fs.realpathSync(p); } catch { return ''; } };
const read = (cmd: string, args: string[]): string => execFileSync(cmd, args, { encoding: 'utf8', timeout: 5000, maxBuffer: 64 << 20, env: { PATH: '/usr/bin:/bin:/usr/sbin:/sbin', LC_ALL: 'C', TZ: 'UTC' }, stdio: ['ignore', 'pipe', 'ignore'] });

/** A missing identity is never permission to signal a process. macOS ps birth stamps have second precision. */
export function scratchIdentity(pid: number): { start: string; zombie: boolean } | null {
  try {
    if (process.platform === 'linux') {
      const stat = fs.readFileSync(`/proc/${pid}/stat`, 'utf8');
      const fields = stat.slice(stat.lastIndexOf(')') + 2).split(' ');
      return fields[19] ? { start: fields[19], zombie: fields[0] === 'Z' } : null;
    }
    if (process.platform === 'darwin') {
      const value = read('/bin/ps', ['-p', String(pid), '-o', 'stat=,lstart=']).trim();
      const match = /^(\S+)\s+(.+)$/.exec(value);
      return match && Number.isFinite(Date.parse(match[2])) ? { start: match[2].replace(/\s+/g, ' '), zombie: match[1].startsWith('Z') } : null;
    }
  } catch {}
  return null;
}

/** NUL-delimited fields keep spaces and newlines in a directory out of the process grammar. */
export function scratchCwds(text: string): Map<number, string> {
  const result = new Map<number, string>();
  let pid = 0;
  for (const raw of text.split('\0')) {
    const field = raw.replace(/^\n/, '');
    if (/^p\d+$/.test(field)) pid = Number(field.slice(1));
    else if (field.startsWith('n') && pid > 1) result.set(pid, field.slice(1));
  }
  return result;
}

export function selectScratchProcesses(rows: ScratchProcess[], root: string, excluded = new Set([process.pid, process.ppid])): Map<number, string> {
  const own = canonical(root);
  if (!own) return new Map();
  const usable = rows.filter(r => r.pid > 1 && !excluded.has(r.pid) && !!r.start && !r.zombie);
  const mine = new Set(usable.filter(r => { const cwd = canonical(r.cwd); return cwd === own || cwd.startsWith(own + path.sep); }).map(r => r.pid));
  for (let grew = true; grew;) {
    grew = false;
    for (const row of usable) if (!mine.has(row.pid) && mine.has(row.ppid)) { mine.add(row.pid); grew = true; }
  }
  return new Map(usable.filter(r => mine.has(r.pid)).map(r => [r.pid, r.start]));
}

export function scratchProcesses(root: string): Map<number, string> {
  try {
    const table = read('ps', ['-axo', 'pid=,ppid=']).split('\n').flatMap(line => {
      const m = /^\s*(\d+)\s+(\d+)\s*$/.exec(line);
      return m ? [{ pid: Number(m[1]), ppid: Number(m[2]) }] : [];
    });
    let dirs = new Map<number, string>();
    if (process.platform === 'darwin') {
      let output = '';
      try { output = read('/usr/sbin/lsof', ['-nP', '-d', 'cwd', '-F0pn']); }
      catch (error) { output = String((error as { stdout?: string }).stdout ?? ''); }
      dirs = scratchCwds(output);
    }
    const cwd = (pid: number): string => {
      if (process.platform === 'darwin') return dirs.get(pid) ?? '';
      try { return fs.readlinkSync(`/proc/${pid}/cwd`); } catch { return ''; }
    };
    // Determine the small candidate tree before querying per-process birth stamps on macOS.
    const candidates = selectScratchProcesses(table.map(r => ({ ...r, cwd: cwd(r.pid), start: 'candidate', zombie: false })), root);
    const rows = table.filter(r => candidates.has(r.pid)).flatMap(r => { const identity = scratchIdentity(r.pid); return identity ? [{ ...r, cwd: cwd(r.pid), ...identity }] : []; });
    return selectScratchProcesses(rows, root);
  } catch { return new Map(); }
}
