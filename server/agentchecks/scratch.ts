// The scratch Hydor the checks run in: this app's own server started again with a data folder, a port and an access token
// of its own, so no session of the checks shows in the app you use and the app you use never hears of them. It starts nothing
// on the computer for itself (NODE_ENV=development: no service, no program updates), uses the programs the running app uses
// (CLAUDE_BIN, CODEX_BIN) and the sign-ins they are signed in with (their own folders, as the environment names them), and
// has no memory, models or accounts of Hydor's own beyond what the checks put there. Deleting its folder ends nothing it
// left running: `stop` ends its server and the runners it left (a runner outlives the server on purpose, to keep a program
// working through a restart, so ending the server alone would leave them).
import { execFileSync, spawn, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { APP_ROOT } from '../config.ts';
import { scratchIdentity, scratchProcesses } from './scratch-processes.ts';

export interface Reply<T = any> {
  status: number;
  body: T;
}

/** A small client for the scratch app's API. */
export class Api {
  constructor(
    public base: string,
    public token: string,
  ) {}

  async call<T = any>(method: string, p: string, body?: unknown, timeoutMs = 30_000): Promise<Reply<T>> {
    const r = await fetch(this.base + p, {
      method,
      headers: { authorization: `Bearer ${this.token}`, ...(body !== undefined ? { 'content-type': 'application/json' } : {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await r.text();
    let parsed: any = text;
    try {
      parsed = text ? JSON.parse(text) : {};
    } catch {}
    return { status: r.status, body: parsed };
  }

  /** The answer, or an Error that says what the app said. */
  async ok<T = any>(method: string, p: string, body?: unknown, timeoutMs?: number): Promise<T> {
    const r = await this.call<T>(method, p, body, timeoutMs);
    if (r.status >= 400) throw new ApiError(r.status, (r.body as any)?.error ?? `${method} ${p}: ${r.status}`, r.body);
    return r.body;
  }
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: any,
  ) {
    super(message);
  }
}

export interface Scratch {
  /** The folder everything of this run is in. */
  root: string;
  dataDir: string;
  /** The folder the checks' sessions work in, one folder for each program. */
  work: string;
  api: Api;
  pid: () => number | undefined;
  /** Ends the server and starts it again on the same data and port. */
  restart(): Promise<void>;
  /** Ends the server and every program of the run, waiting until each has gone; how many were left after the time is the answer. The folder stays until `remove`. */
  stop(): Promise<number>;
  /** As `stop`, and deletes the folder. */
  remove(): Promise<number>;
}

const freePort = (): Promise<number> =>
  new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const { port } = s.address() as net.AddressInfo;
      s.close(() => resolve(port));
    });
  });

/** What the scratch server does not inherit: the running app's own address, data and keys. */
const NOT_INHERITED = /^(PORT|HOST|DATA_DIR|HYDOR_APPS_DIR|HYDOR_JOBS_TOKEN|HYDOR_SERVER_PORT|HYDOR_DATA_DIR|INVOCATION_ID|NOTIFY_SOCKET|AGENT_CONSOLE_RESTARTS|HYDOR_RESTARTS|ALLOWED_ORIGINS|HYDOR_MODELS|HYDOR_STATE|HYDOR_MCP_SERVERS)$/;

export interface ScratchOptions {
  /** The folder to work in (made when it is not there); a new one in the temporary folder when not given. */
  root?: string;
  /** More environment for the server (stand-ins' PATH, CLAUDE_BIN…). */
  env?: Record<string, string>;
  /** Where the app's built server is (its `dist/server`). */
  server?: string;
  /** How long the server may take to answer at first, in ms. */
  readyMs?: number;
  /** Called with the server's output lines, to keep or to show. */
  log?: (line: string) => void;
  /** Called with the data folder before the server starts (Custom's models are put there). */
  prepare?: (dataDir: string) => void;
  /** How long the programs of the run may take to end when asked, in ms, before they are ended by force. */
  endMs?: number;
}

export async function startScratch(o: ScratchOptions = {}): Promise<Scratch> {
  const root = o.root ?? fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-agent-checks-'));
  const dataDir = path.join(root, 'data');
  const work = path.join(root, 'work');
  fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  fs.mkdirSync(work, { recursive: true });
  o.prepare?.(dataDir);
  const entry = path.join(o.server ?? path.join(APP_ROOT, 'dist/server'), 'index.js');
  if (!fs.existsSync(entry)) throw new Error(`The app’s server is not built here (${entry}): run npm run build:server first.`);
  const port = await freePort();
  const env: Record<string, string> = Object.fromEntries(Object.entries(process.env).filter(([k, v]) => v !== undefined && !NOT_INHERITED.test(k)) as [string, string][]);
  Object.assign(env, {
    NODE_ENV: 'development',
    DATA_DIR: dataDir,
    PORT: String(port),
    HOST: '127.0.0.1',
    HYDOR_APPS_DIR: path.join(dataDir, 'apps'),
    DEFAULT_CWD: work,
    CUDA_VISIBLE_DEVICES: '',
    HYDOR_SUGGEST: 'off',
    // No search by meaning: its worker would be one more program to end.
    HYDOR_EMBED: 'off',
    HYDOR_SHELL_TOOLS: '0',
    PREVIEW_PORT: '0',
    APPS_PORT: '0',
    ...o.env,
  });
  const token = execFileSync(process.execPath, [path.join(path.dirname(entry), 'cli.js'), 'access-token', 'Agent checks'], { env, encoding: 'utf8', timeout: 30_000 }).trim().split('\n').pop()!;
  const api = new Api(`http://127.0.0.1:${port}`, token);
  const logFile = path.join(root, 'server.log');
  let proc: ChildProcess | null = null;

  const up = async () => {
    const out = fs.openSync(logFile, 'a');
    proc = spawn(process.execPath, [entry], { env, stdio: ['ignore', out, out], detached: false });
    fs.closeSync(out);
    const p = proc;
    p.on('error', (e) => o.log?.(`server: ${e.message}`));
    const until = Date.now() + (o.readyMs ?? 90_000);
    for (;;) {
      if (p.exitCode !== null) throw new Error(`The scratch app stopped at its start (${p.exitCode}); its log: ${logFile}`);
      try {
        const r = await api.call('GET', '/api/health', undefined, 2000);
        if (r.status === 200) return;
      } catch {}
      if (Date.now() > until) {
        p.kill('SIGTERM');
        throw new Error(`The scratch app did not answer within ${Math.round((o.readyMs ?? 90_000) / 1000)} seconds; its log: ${logFile}`);
      }
      await new Promise((r) => setTimeout(r, 300));
    }
  };
  const down = async () => {
    const p = proc;
    proc = null;
    if (!p || p.exitCode !== null) return;
    await new Promise<void>((resolve) => {
      const t = setTimeout(() => p.kill('SIGKILL'), 8000);
      p.once('exit', () => {
        clearTimeout(t);
        resolve();
      });
      p.kill('SIGTERM');
    });
  };
  const alive = () => scratchProcesses(root);
  const isUp = (pid: number, start: string) => {
    const now = scratchIdentity(pid);
    return !!start && !!now && !now.zombie && now.start === start;
  };
  /**
   * Ends the server and every process of the run, and waits until each has really gone: a program asked to end can take a while and
   * write its history once more as it goes, so what it leaves is taken away only after. Returns how many were still there after the
   * time given (they are ended by force first).
   */
  const ending = async (): Promise<number> => {
    await down();
    const known = new Map<number, string>();
    const termed = new Set<number>();
    const refresh = () => {
      for (const [pid, start] of alive()) known.set(pid, start);
      return [...known].filter(([pid, start]) => isUp(pid, start)).map(([pid]) => pid);
    };
    const signal = (sig: NodeJS.Signals, only?: Set<number>) => {
      for (const pid of refresh()) {
        if (only?.has(pid)) continue;
        try {
          process.kill(pid, sig);
          if (sig === 'SIGTERM') termed.add(pid);
        } catch {}
      }
    };
    const gone = async (ms: number) => {
      for (const end = Date.now() + ms; Date.now() < end; ) {
        signal('SIGTERM', termed);
        if (!refresh().length) return true;
        await new Promise((r) => setTimeout(r, 200));
      }
      return !refresh().length;
    };
    signal('SIGTERM');
    if (await gone(o.endMs ?? 10_000)) return 0;
    signal('SIGKILL');
    await gone(3000);
    return refresh().length;
  };
  await up();
  return {
    root,
    dataDir,
    work,
    api,
    pid: () => proc?.pid,
    restart: async () => {
      await down();
      await up();
    },
    stop: ending,
    remove: async () => {
      const left = await ending();
      fs.rmSync(root, { recursive: true, force: true });
      return left;
    },
  };
}
