// Detached supervisor for one agent CLI process.
//
//   node runner.js <runDir>
//
// Reads <runDir>/spec.json ({cmd, args, cwd, env}), starts the agent with pipes,
// appends its stdout to out.log, and serves a Unix socket (<runDir>/sock; on Windows a
// named pipe, see RunnerAddress) through which the web server writes to the agent's
// stdin and receives live output.
// The runner outlives web-server restarts; the agent ends when its stdin closes, or when <runDir> is deleted.
import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { encodeFrame, FrameDecoder, FRAME_CONTROL, FRAME_STDERR, FRAME_STDOUT } from './frames.ts';
import { launch } from '../platform.ts';
import { runnerEndpoint,type RunnerEndpoint } from './address.ts';

const runDir = process.argv[2];
if (!runDir) {
  console.error('usage: runner.js <runDir>');
  process.exit(2);
}

interface Spec {
  cmd: string;
  args: string[];
  cwd: string;
  env: Record<string, string>;
}

const spec = JSON.parse(fs.readFileSync(path.join(runDir, 'spec.json'), 'utf8')) as Spec;
const WIN = process.platform === 'win32';
/** The file that says where this runner listens: the socket itself, or on Windows the pipe's name and key. */
const sockPath = path.join(runDir, 'sock');
let endpoint:RunnerEndpoint;
try{endpoint=runnerEndpoint(runDir);}
catch(e){
 fs.writeFileSync(path.join(runDir,'exit.json'),JSON.stringify({code:null,signal:null,error:(e as Error).message,at:Date.now()}),{mode:0o600});
 process.exit(1);
}
const address=endpoint.address;
const MAX_STDERR = 8 * 1024 * 1024;

const outFd = fs.openSync(path.join(runDir, 'out.log'), 'a');
let outSize = fs.fstatSync(outFd).size;
const errFd = fs.openSync(path.join(runDir, 'err.log'), 'a');
let errSize = fs.fstatSync(errFd).size;

if (!WIN) {
  process.on('SIGHUP', () => {});
  process.on('SIGPIPE', () => {});
}

// On Windows, npm's .cmd launchers run through Node.js (see launch).
// The scoped token never enters spec.json or the detached runner's output files.
if (process.env.HYDOR_WIKI_HOOK_TOKEN) spec.env.HYDOR_WIKI_HOOK_TOKEN = process.env.HYDOR_WIKI_HOOK_TOKEN;
const program = launch(spec.cmd, spec.args, spec.env);
const child = spawn(program.cmd, program.args, {
  cwd: spec.cwd,
  env: spec.env,
  stdio: ['pipe', 'pipe', 'pipe'],
  windowsHide: true,
});

const startedAt = Date.now();
const clients = new Set<net.Socket>();
const peers = new Set<net.Socket>();
let startupError:string|undefined;
let exited = false;

function writeState(extra: Record<string, unknown> = {}) {
  const tmp = path.join(runDir, 'state.json.tmp');
  fs.writeFileSync(tmp, JSON.stringify({ runnerPid: process.pid, childPid: child.pid ?? null, startedAt, ...extra }));
  fs.renameSync(tmp, path.join(runDir, 'state.json'));
}
writeState();

function broadcast(frame: Buffer) {
  for (const c of clients) {
    if (!c.destroyed) c.write(frame);
  }
}

child.stdout.on('data', (buf: Buffer) => {
  // Written synchronously before forwarding, so a client that reads out.log up to the
  // `size` it got in `hello` and then consumes live frames never misses or repeats bytes.
  fs.writeSync(outFd, buf);
  outSize += buf.length;
  broadcast(encodeFrame(FRAME_STDOUT, buf));
});

child.stderr.on('data', (buf: Buffer) => {
  if (errSize < MAX_STDERR) {
    fs.writeSync(errFd, buf);
    errSize += buf.length;
  }
  broadcast(encodeFrame(FRAME_STDERR, buf));
});

child.stdin.on('error', () => {});

child.on('error', (err) => {
  fs.writeSync(errFd, Buffer.from(`\n[runner] failed to start ${spec.cmd}: ${err.message}\n`));
  finish(null, null, err.message);
});

child.on('close', (code, signal) => finish(code, signal,startupError));

let stopTimers: NodeJS.Timeout[] = [];

function stop(graceMs = 4000) {
  if (exited) return;
  try {
    child.stdin.end();
  } catch {}
  stopTimers.push(
    setTimeout(() => {
      if (!exited) child.kill('SIGTERM');
    }, graceMs),
  );
  stopTimers.push(
    setTimeout(() => {
      if (!exited) child.kill('SIGKILL');
    }, graceMs + 5000),
  );
}

function finish(code: number | null, signal: NodeJS.Signals | null, error?: string) {
  if (exited) return;
  exited = true;
  for (const t of stopTimers) clearTimeout(t);
  const info = { code, signal, error: error ?? null, at: Date.now() };
  try {
    fs.writeFileSync(path.join(runDir, 'exit.json'), JSON.stringify(info));
  } catch {
    // Its folder is gone (below): nobody is left to read it.
  }
  broadcast(encodeFrame(FRAME_CONTROL, JSON.stringify({ op: 'exit', ...info })));
  for (const c of peers) { if(clients.has(c))c.end();else c.destroy(); }
  try{server.close(()=>endpoint.cleanup());}catch{endpoint.cleanup();}
  if(!WIN&&endpoint.record)setTimeout(()=>{for(const c of peers)c.destroy();},200);
  // Retain an inactive fallback record with exit.json; never unlink a replacement record.
  if(WIN||!endpoint.record)try{fs.rmSync(sockPath,{force:true});}catch{}
  setTimeout(() => process.exit(0), 300);
}

const server = net.createServer((sock) => {
  peers.add(sock);
  const decoder = new FrameDecoder();
  // Legacy short sockets use their private folder; recorded endpoints require the existing key handshake.
  let known = false;
  const welcome = () => {
    known = true;
    clients.add(sock);
    sock.write(encodeFrame(FRAME_CONTROL, JSON.stringify({ op: 'hello', size: outSize, childPid: child.pid ?? null, startedAt })));
  };
  if (!address.key) welcome();
  sock.on('data', (chunk) => {
    decoder.push(chunk, (type, payload) => {
      if (type !== FRAME_CONTROL) return;
      let msg: { op: string; data?: string; sig?: NodeJS.Signals; graceMs?: number; key?: string };
      try {
        msg = JSON.parse(payload.toString('utf8'));
      } catch {
        return;
      }
      if (!known) {
        const ok = msg.op === 'auth' && typeof msg.key === 'string' && /^[0-9a-f]{48}$/.test(msg.key) && crypto.timingSafeEqual(Buffer.from(msg.key), Buffer.from(address.key!));
        if (ok) welcome();
        else sock.destroy();
        return;
      }
      if (msg.op === 'write' && typeof msg.data === 'string' && !exited) child.stdin.write(msg.data);
      else if (msg.op === 'signal' && msg.sig && !exited) child.kill(msg.sig);
      else if (msg.op === 'stop') stop(msg.graceMs);
    });
  });
  sock.on('close', () => {clients.delete(sock);peers.delete(sock);});
  sock.on('error', () => clients.delete(sock));
});

server.on('error',error=>{startupError=error.message;stop(0);});

process.on('SIGTERM', () => stop(2000));
process.on('SIGINT', () => stop(2000));

// The app removes a run folder only once its agent has ended. One gone while the agent runs went with its app's data
// folder (a copy of the app tried out under /tmp, deleted once done with): no app can reach this runner again, and its
// agent went on working unseen, for a week in one case (eleven such runners on 2026-11-19). Missing at two checks in a
// row, the agent is stopped. HYDOR_RUNNER_CHECK_MS shortens the wait for a test.
const CHECK_MS = Number(process.env.HYDOR_RUNNER_CHECK_MS) || 30_000;
let missing = 0;
setInterval(() => {
  if (fs.existsSync(runDir)) missing = 0;
  else if (++missing >= 2) stop();
}, CHECK_MS).unref();

try {
  fs.rmSync(sockPath, { force: true });
} catch {}
server.listen(address.path, () => {
  try{
    if(endpoint.record){
      if(!WIN)fs.chmodSync(address.path,0o600);
      fs.writeFileSync(`${sockPath}.tmp`,JSON.stringify(address),{mode:0o600,...(!WIN?{flag:'wx'}:{})});
      fs.renameSync(`${sockPath}.tmp`,sockPath);
    }else{
      fs.chmodSync(sockPath,0o600);
    }
  }catch(e){startupError=(e as Error).message;stop(0);}
});
