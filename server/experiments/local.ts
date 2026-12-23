// Runs on this computer. Each runs in a tmux session of its own on a private tmux server (as the app's terminals
// do, on a socket of Experiments' own), so it outlives the app's server: a small wrapper script goes into the
// job's folder, sets the GPUs it was given, runs the command with its output going to the run's log, and writes the
// exit code to a file when it ends. Where tmux is missing (Windows) the wrapper runs as a detached process instead.
// The wrapper keeps its process id, so the server finds its runs again after a restart and stops them whole
// (their process group: Ctrl-C first, then TERM, then KILL).
import { execFile, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { agentBaseEnv } from '../env.ts';
import { terminalSocket } from '../terminal-socket.ts';
import { bashPath, killTree, WIN } from '../platform.ts';
import { q } from './capture.ts';
import { RUNS_ROOT } from './records.ts';
import { processInfo } from '../webapps/sweep.ts';

/** Each physical experiment data folder owns its restart-persistent private tmux address. */
export function socketPath(): string {
  fs.mkdirSync(RUNS_ROOT, { recursive: true, mode: 0o700 });
  return terminalSocket(RUNS_ROOT);
}

const session = (id: string) => `x${id}`;

let hasTmux: boolean | null = null;

function tmux(args: string[], timeout = 8000): Promise<{ code: number; out: string; err: string }> {
  return new Promise((resolve) => {
    execFile('tmux', ['-S', socketPath(), ...args], { env: agentBaseEnv(), timeout }, (e, out, err) =>
      resolve({ code: e ? (typeof (e as NodeJS.ErrnoException).code === 'number' ? Number((e as NodeJS.ErrnoException).code) : (e as NodeJS.ErrnoException).code === 'ENOENT' ? 127 : 1) : 0, out: String(out ?? ''), err: String(err ?? '') }),
    );
  });
}

async function tmuxThere(): Promise<boolean> {
  if (WIN) return false;
  if (hasTmux === null) hasTmux = (await tmux(['-V'])).code !== 127;
  return hasTmux;
}

/** The files of a run's folder. */
export const files = (folder: string) => ({
  log: path.join(folder, 'log.txt'),
  exit: path.join(folder, 'exit'),
  pid: path.join(folder, 'pid'),
  start: path.join(folder, 'start-id'),
  command: path.join(folder, 'command.sh'),
  wrapper: path.join(folder, 'run.sh'),
  patch: path.join(folder, 'changes.patch'),
});

/**
 * The wrapper: keeps its process id, goes into the job's folder, sets the run's variables, runs the command with its
 * output to the log (and nothing to read from), and writes its exit code when it ends. Ctrl-C and TERM reach the
 * command (they go to the whole process group) and the wrapper waits for its end before writing the code; hang-ups
 * are ignored, so the run goes on if its tmux goes. The command runs in the foreground: in the background a
 * non-interactive shell would have it ignore Ctrl-C.
 */
export function wrapperScript(o: { id: string; folder: string; cwd: string; env: Record<string, string>; commandPublishesPid?: boolean }): string {
  const f = files(o.folder);
  const exports = Object.entries(o.env)
    .filter(([k]) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(k))
    .map(([k, v]) => `export ${k}=${q(v)}`);
  return [
    '#!/bin/bash',
    `# Hydor runs this for the run ${o.id}: the command in its folder, its output into log.txt, its exit code into exit.`,
    ...(o.commandPublishesPid ? [] : [`echo $$ > ${q(f.pid)}`]),
    "trap '' HUP",
    "trap ':' INT TERM",
    `cd -- ${q(o.cwd)} || { echo "Hydor: the folder ${o.cwd.replace(/["$`\\']/g, '')} is not there" >> ${q(f.log)}; echo 1 > ${q(f.exit)}; exit 1; }`,
    ...exports,
    `bash ${q(f.command)} >> ${q(f.log)} 2>&1 < /dev/null`,
    'code=$?',
    // The command has ended; later stop signals must not interrupt its exit record.
    ...(o.commandPublishesPid ? ["trap '' INT TERM"] : []),
    `echo $code > ${q(f.exit + '.tmp')} && mv ${q(f.exit + '.tmp')} ${q(f.exit)}`,
    '',
  ].join('\n');
}

/** Starts a run: its command and wrapper written into its folder, then the wrapper in tmux (or detached). */
export async function startLocal(o: { id: string; folder: string; cwd: string; command: string; env: Record<string, string> }): Promise<void> {
  const f = files(o.folder);
  fs.mkdirSync(o.folder, { recursive: true, mode: 0o700 });
  for (const x of [f.exit, f.pid]) fs.rmSync(x, { force: true });
  fs.writeFileSync(f.start, randomUUID(), { mode: 0o600 });
  // Publish the wrapper PID only after its signal handlers are installed and its foreground shell exists.
  fs.writeFileSync(f.command, `echo "$PPID" > ${q(f.pid)} || exit 1\n${o.command}\n`, { mode: 0o600 });
  fs.writeFileSync(f.wrapper, wrapperScript({ ...o, commandPublishesPid: true }), { mode: 0o700 });
  if (await tmuxThere()) {
    fs.mkdirSync(path.dirname(socketPath()), { recursive: true, mode: 0o700 });
    // tmux's server leaves when its last session ends: a run that starts just then meets a server on its way out
    // ("server exited unexpectedly", "lost server", "no server running"). That passes in a moment, so it is tried
    // again, unless the session is there after all.
    let r = await tmux(['new-session', '-d', '-s', session(o.id), '-x', '200', '-y', '50', '-c', o.cwd, `exec bash ${q(f.wrapper)}`]);
    for (let again = 1; r.code !== 0 && again <= 4 && /server exited|lost server|no server running|error connecting/i.test(r.err); again++) {
      await new Promise((done) => setTimeout(done, 150 * again));
      if ((await tmux(['has-session', '-t', session(o.id)])).code === 0) return;
      r = await tmux(['new-session', '-d', '-s', session(o.id), '-x', '200', '-y', '50', '-c', o.cwd, `exec bash ${q(f.wrapper)}`]);
    }
    if (r.code !== 0) throw new Error(`tmux could not start it: ${r.err.trim() || `exit code ${r.code}`}`);
    return;
  }
  const bash = WIN ? bashPath() : '/bin/bash';
  if (!bash) throw new Error('Running jobs needs bash (Git for Windows on Windows)');
  const p = spawn(bash, [f.wrapper], { cwd: o.cwd, env: agentBaseEnv(), detached: true, stdio: 'ignore', windowsHide: true });
  p.on('error', () => {});
  p.unref();
}

/** The exit code a run wrote, or null while it has not ended. */
export function exitOf(folder: string): number | null {
  try {
    const t = fs.readFileSync(files(folder).exit, 'utf8').trim();
    return /^-?\d+$/.test(t) ? Number(t) : null;
  } catch {
    return null;
  }
}

export function pidOf(folder: string): number | null {
  try {
    const n = Number(fs.readFileSync(files(folder).pid, 'utf8').trim());
    return Number.isInteger(n) && n > 1 ? n : null;
  } catch {
    return null;
  }
}

function startOf(folder: string): string | null {
  try {
    const value = fs.readFileSync(files(folder).start, 'utf8').trim();
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(value) ? value : null;
  } catch { return null; }
}

/** The command line of a process (null when there is none). */
function cmdline(pid: number): string | null {
  try {
    return fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ');
  } catch {}
  if (process.platform === 'darwin') return processInfo(pid)?.cmdline || null;
  try {
    process.kill(pid, 0);
  } catch {
    return null;
  }
  // Other platforms without /proc retain their existing fallback.
  return '';
}

/** Whether the run's wrapper still runs (its process, by its id, running its own wrapper: an id taken again after a restart is not it). */
export function aliveLocal(id: string, folder: string): boolean {
  const pid = pidOf(folder);
  if (!pid) return false;
  const c = cmdline(pid);
  return c !== null && (c === '' || c.includes(folder) || c.includes(id));
}

export class LocalIdentityPending extends Error {
  constructor() { super('The run has not published its process identity yet; try Stop again shortly.'); }
}

/**
 * Stops a run whole: Ctrl-C to its process group (the warning, which a program may take to save a checkpoint and
 * leave), TERM after `graceMs`, KILL 10 s after that, then its tmux session goes. (On Windows the first signal ends
 * it at once.)
 */
export async function stopLocal(id: string, folder: string, graceMs = 10_000): Promise<void> {
  const start = startOf(folder);
  let pid = pidOf(folder);
  if (!pid && start && exitOf(folder) === null) {
    const deadline = Date.now() + 5000;
    while (!pid && startOf(folder) === start && exitOf(folder) === null && Date.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 25));
      pid = pidOf(folder);
    }
    if (startOf(folder) !== start) return;
    if (!pid && exitOf(folder) === null) throw new LocalIdentityPending();
  }
  if (!pid) return;
  // A later attempt must not receive this attempt's delayed stop signals or tmux cleanup.
  const same = () => startOf(folder) === start && pidOf(folder) === pid;
  const sig = (s: NodeJS.Signals) => {
    if (pid && same() && aliveLocal(id, folder)) killTree(pid, s);
  };
  sig('SIGINT');
  const later = (ms: number, fn: () => void) => setTimeout(fn, ms).unref();
  later(graceMs, () => sig('SIGTERM'));
  later(graceMs + 10_000, () => {
    sig('SIGKILL');
    void tmuxThere().then((t) => {
      if (t && startOf(folder) === start && (same() || pidOf(folder) === null)) void tmux(['kill-session', '-t', `=${session(id)}`]);
    });
  });
}

/** For the tests: the tmux server of their own data folder goes. */
export async function stopTmuxServer() {
  if (await tmuxThere()) await tmux(['kill-server']);
}
