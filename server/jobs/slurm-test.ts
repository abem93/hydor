// Checks for following SLURM jobs (sbatch.ts, slurm.ts): which commands submit, where, and which ids they print; a
// call's window; and whole lives against a fake cluster, whose squeue, sacct, scontrol and scancel are small programs
// that run the app's own scripts in bash: found in a tool call, queued, running, done, failed and cancelled; arrays; a
// host that cannot be reached and comes back; Stop; no job taken twice, and none of Experiments'; `job slurm`; Claude
// Code's background tasks; and the session's count while a job waits or runs.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/jobs/slurm-test.ts
//   DATA_DIR=/tmp/hydor-test-slurm CUDA_VISIBLE_DEVICES= node dist/dev/slurm-test.js
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import type { JobEntry, JobLog, JobSlurmAdded, JobsList } from '../../shared/jobs.ts';
import type { TimelineItem, ToolInfo, ToolItem } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import { openDb } from '../db.ts';
import { saveCluster, setSsh, type Ssh } from '../experiments/clusters.ts';
import { insertRun } from '../experiments/records.ts';
import type { Deps } from '../features/types.ts';
import type { BackgroundWork } from '../sessions.ts';
import { jobsToken } from './auth.ts';
import { createJobs } from './index.ts';
import { baseId, callWindow, hostKey, parseVia, printedIds, readCommand, SLACK_MS, taskCount } from './sbatch.ts';
import { activeRegistered, getRegistered, slurmRegistered } from './store.ts';
import { parseListed } from './slurm.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
process.env.CUDA_VISIBLE_DEVICES = '';
process.env.HYDOR_JOBS_TAGGER = '0';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-slurm-test-'));
const db = openDb(path.join(tmp, 'test.db'));
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function until(fn: () => boolean, what: string, ms = 8000) {
  const end = Date.now() + ms;
  while (!fn()) {
    if (Date.now() > end) assert.fail(`timed out waiting for ${what}`);
    await sleep(10);
  }
}

// ---- a fake cluster: SLURM's programs, answering from a file -----------------------------------------------------------

interface FakeJob {
  /** "123", an array's task "123_1" or its waiting rest "123_[2-4]". */
  id: string;
  name: string;
  state: string;
  inQueue: boolean;
  submit: number;
  start?: number;
  end?: number;
  reason?: string;
  exit?: string;
  elapsed?: string;
  out?: string;
}
interface FakeState {
  zone: string;
  jobs: FakeJob[];
  cancelled: string[];
  noAccounting?: boolean;
  squeueFails?: string;
}

const FAKE = `
const fs = require('fs');
const [prog, ...args] = process.argv.slice(2);
const file = process.env.FAKE_SLURM;
const s = JSON.parse(fs.readFileSync(file, 'utf8'));
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
const base = (id) => /^\\d+/.exec(id)[0];
const offset = (Number(s.zone.slice(1, 3)) * 60 + Number(s.zone.slice(3))) * 60000 * (s.zone[0] === '-' ? -1 : 1);
const time = (t, none) => (t ? new Date(t + offset).toISOString().slice(0, 19) : none);
const print = (j, fmt) => fmt.replace(/%([ijTrMNSV])/g, (_, c) => ({ i: j.id, j: j.name, T: j.state, r: j.reason || 'None', M: j.elapsed || '0:00', N: 'node1', S: time(j.start, 'N/A'), V: time(j.submit, 'N/A') })[c]);
if (prog === 'date') console.log(s.zone);
if (prog === 'squeue') {
  if (s.squeueFails) { console.error('slurm_load_jobs error: ' + s.squeueFails); process.exit(1); }
  const ids = opt('-j') && opt('-j').split(',');
  const found = s.jobs.filter((j) => j.inQueue && (!ids || ids.includes(base(j.id))));
  if (ids && ids.length === 1 && !found.length) { console.error('slurm_load_jobs error: Invalid job id specified'); process.exit(1); }
  for (const j of found) console.log(print(j, opt('-o')));
}
if (prog === 'sacct') {
  if (s.noAccounting) { console.error('Slurm accounting storage is disabled'); process.exit(1); }
  const ids = opt('-j').split(',');
  const fields = opt('-o').split(',');
  for (const j of s.jobs.filter((j) => ids.includes(base(j.id)))) {
    const v = { JobID: j.id, JobName: j.name, State: j.state, Submit: time(j.submit, 'Unknown'), ExitCode: j.exit || '0:0', Elapsed: j.elapsed || '00:00:00', Start: time(j.start, 'None'), End: time(j.end, 'Unknown') };
    console.log(fields.map((f) => v[f]).join('|'));
  }
}
if (prog === 'scontrol') {
  const j = s.jobs.find((j) => base(j.id) === args[2]);
  if (!j) { console.error('slurm_load_jobs error: Invalid job id specified'); process.exit(1); }
  console.log('JobId=' + j.id + ' JobName=' + j.name);
  if (j.out) console.log('   StdOut=' + j.out);
}
if (prog === 'scancel') {
  const hit = s.jobs.filter((j) => base(j.id) === args[0]);
  if (!hit.length) { console.error('scancel: error: Kill job error on job id ' + args[0] + ': Invalid job id specified'); process.exit(1); }
  s.cancelled.push(args[0]);
  for (const j of hit) if (j.inQueue) Object.assign(j, { state: 'CANCELLED by 1000', inQueue: false, end: Date.now() });
  fs.writeFileSync(file, JSON.stringify(s));
}
`;

const fakeBin = path.join(tmp, 'bin');
fs.mkdirSync(fakeBin, { recursive: true });
fs.writeFileSync(path.join(tmp, 'fake.cjs'), FAKE);
for (const p of ['squeue', 'sacct', 'scontrol', 'scancel', 'date'])
  fs.writeFileSync(path.join(fakeBin, p), `#!/bin/sh\nexec "${process.execPath}" "${path.join(tmp, 'fake.cjs')}" ${p} "$@"\n`, { mode: 0o755 });

const hosts = new Map<string, { file: string; down?: boolean }>();
/** Every call made to a host: '' is this computer. */
const calls: { host: string; script: string }[] = [];
function cluster(host: string, zone = '+0100') {
  const file = path.join(tmp, `${host.replace(/\W/g, '_') || 'here'}.json`);
  const state: FakeState = { zone, jobs: [], cancelled: [] };
  fs.writeFileSync(file, JSON.stringify(state));
  hosts.set(host, { file });
  const read = () => JSON.parse(fs.readFileSync(file, 'utf8')) as FakeState;
  const write = (fn: (s: FakeState) => void) => {
    const s = read();
    fn(s);
    fs.writeFileSync(file, JSON.stringify(s));
  };
  return {
    read,
    write,
    add: (j: Partial<FakeJob> & { id: string }) => write((s) => void s.jobs.push({ name: `train-${j.id}`, state: 'PENDING', inQueue: true, submit: Date.now() - 2000, ...j })),
    set: (id: string, j: Partial<FakeJob>) => write((s) => void Object.assign(s.jobs.find((x) => x.id === id)!, j)),
    drop: (id: string) => write((s) => void (s.jobs = s.jobs.filter((x) => x.id !== id))),
    down: (on: boolean) => void (hosts.get(host)!.down = on),
  };
}

const bash = (host: string, script: string) =>
  new Promise<{ code: number; out: string; err: string }>((resolve) => {
    calls.push({ host, script });
    const h = hosts.get(host);
    if (!h) return resolve({ code: 255, out: '', err: `ssh: Could not resolve hostname ${host}: Name or service not known` });
    if (h.down) return resolve({ code: 255, out: '', err: `ssh: connect to host ${host} port 22: Connection timed out` });
    execFile('bash', ['-c', script], { env: { PATH: `${fakeBin}:/usr/bin:/bin`, FAKE_SLURM: h.file }, encoding: 'utf8' }, (e, out, err) => resolve({ code: e ? (typeof e.code === 'number' ? e.code : 255) : 0, out, err }));
  });
setSsh(bash as Ssh);
let hasLocal = false;

// ---- the session manager, as much as Jobs uses of it -----------------------------------------------------------------

const work = new Map<string, BackgroundWork>();
const titles = new Map<string, string>();
const runs = new Map<string, string>();
const relisted: string[] = [];
const sessions = Object.assign(new EventEmitter(), {
  jobsAtWork: undefined as undefined | ((key: string) => number),
  jobSessions: undefined as undefined | (() => string[]),
  sweepDetached: undefined as undefined | (() => void),
  liveRuns: () => [],
  queueSummary: (key: string) => void relisted.push(key),
  backgroundWork: () => [...work.values()],
  summary: (key: string) => (titles.has(key) ? { key, id: key.split(':')[1], agent: key.split(':')[0], title: titles.get(key)!, cwd: '/work/project' } : null),
  liveByRun: (run: string) => (runs.has(run) ? { key: runs.get(run)!, agent: 'claude', cwd: tmp } : null),
  taskCommand: () => undefined,
  timeline: async () => null,
  async stopTask() {},
  async stop() {},
});
let seq = 0;
/** A session of its own for a test, so what one leaves does not count for another. */
function session(agent = 'claude'): string {
  const key = `${agent}:s${++seq}`;
  titles.set(key, `Session ${seq}`);
  db.prepare('insert or replace into app_sessions (key, agent, extra, created_at, updated_at) values (?, ?, ?, ?, ?)').run(key, agent, '{}', Date.now(), Date.now());
  return key;
}

const http = Fastify();
http.setErrorHandler((err: Error & { statusCode?: number }, _req, reply) => {
  reply.code(err instanceof HttpError ? err.status : (err.statusCode ?? 500)).send({ error: err.message });
});
const deps = { app: http, db, sessions: sessions as any, scheduler: null as any, models: null as any, broadcast: () => {}, toSubscribers: () => {}, publicBase: () => 'http://test.local' } as Deps;
const options = { batchMs: 5, pollMs: 60_000, retryMs: [40, 80], local: { has: () => hasLocal, run: ((_h: string, script: string) => bash('', script)) as Ssh } };
const jobs = createJobs({ slurm: options });
jobs.routes!(deps);
const slurm = jobs.slurm();

let clock = Date.now();
/** The next look at every host: long enough after the last, whatever its back-off. */
async function poll(later = 10 * 60_000) {
  clock += later;
  await slurm.pollDue(clock);
}

let item = 0;
function call(command: string, output = '', tool: Partial<ToolInfo> = {}, at = Date.now()): ToolItem {
  return { kind: 'tool', id: `tool-${++item}`, seq: item, ts: at - 3000, tool: { name: 'Bash', category: 'command', title: command, status: 'ok', output, durationMs: 3000, ...tool } };
}
async function saw(key: string, ...items: TimelineItem[]) {
  slurm.observe(key, items);
  await slurm.settle();
}

const mine = (key: string) => slurmRegistered(db).filter((j) => j.session === key);
const list = () => jobs.list(500);
const entry = (id: string): JobEntry => {
  const l: JobsList = list();
  const e = [...l.running, ...l.queued, ...l.servers, ...l.ended].find((x) => x.id === `job:${id}`);
  assert.ok(e, `job ${id} is listed`);
  return e;
};
const count = (key: string) => (jobs.tick(), sessions.jobsAtWork!(key));
/** Takes every job at work out of the way. */
function clear() {
  db.prepare('delete from bg_jobs').run();
}

const HEREDOC = `ssh -o BatchMode=yes hpc bash -s <<'REMOTE'
set -e
cd ~/proj
# the sbatch of this round
JID=$(sbatch --parsable -A acct -p gpu-spot --gres=gpu:1 jobs/train.sh); echo "submitted $JID on gpu-spot"
REMOTE`;

// ---- reading commands ------------------------------------------------------------------------------------------------

test('which commands submit', () => {
  const yes: [string, (string | null)[]][] = [
    ['sbatch job.sh', ['']],
    ['/usr/bin/sbatch job.sh', ['']],
    ['cd runs && sbatch job.sh', ['']],
    ['make; sbatch job.sh', ['']],
    ['test -f x || sbatch job.sh', ['']],
    ['(cd x; sbatch job.sh)', ['']],
    ['ID=$(sbatch --parsable job.sh | cut -d";" -f1)', ['']],
    ['ID=`sbatch --parsable job.sh`', ['']],
    ['echo "id: $(sbatch --parsable job.sh)"', ['']],
    ['set -x\nsbatch job.sh\n', ['']],
    ['FOO=1 BAR="a b" sbatch job.sh', ['']],
    ['sudo -u bob sbatch job.sh', ['']],
    ['nohup sbatch job.sh > out 2>&1 &', ['']],
    ['exec sbatch job.sh', ['']],
    ['time sbatch job.sh', ['']],
    ['ls *.sh | xargs -n 1 sbatch', ['']],
    ['find . -name "*.sh" | xargs -I{} sbatch {}', ['']],
    ['env SBATCH_ACCOUNT=x timeout 60 sbatch job.sh', ['']],
    ['for s in 1 2; do sbatch job.sh $s; done', ['']],
    ['if true; then sbatch job.sh; fi', ['']],
    ['sbatch -J name --wrap="python train.py --help"', ['']],
    ['sbatch job.sh --help', ['']],
    ['bash -lc "cd x && sbatch job.sh"', ['']],
    [HEREDOC, ['hpc']],
    ['ssh hpc sbatch job.sh', ['hpc']],
    ['ssh me@login.edu "cd runs && sbatch job.sh"', ['me@login.edu']],
    ["ssh hpc \"bash -lc 'sbatch --parsable job.sh'\"", ['hpc']],
    ['ssh -p 2222 me@h sbatch x', ['ssh://me@h:2222']],
    ['ssh -tt -l bob hpc sbatch x', ['bob@hpc']],
    ['ssh -i ~/.ssh/k -o ConnectTimeout=5 -J jump -L 1:a:2 hpc "cd r && sbatch x"', ['hpc']],
    ['ssh "$H" sbatch x', [null]],
    ['cat job.sh | ssh hpc sbatch --parsable', ['hpc']],
    ['ssh hpc <<EOF\ncd runs\nsbatch job.sh\nEOF', ['hpc']],
    ["cat <<'EOF' | ssh hpc bash\nsbatch job.sh\nEOF", ['hpc']],
    ["ssh hpc 'cd runs && bash -s' <<-EOF\n\tsbatch job.sh\n\tEOF", ['hpc']],
    ['bash <<EOF\nsbatch a.sh\nEOF', ['']],
    ['bash <<< "sbatch a.sh"', ['']],
    ["job run --name x -- ssh hpc sbatch y.sh", ['hpc']],
    ['sbatch --parsable <<EOF\n#!/bin/bash\nsbatch next.sh\nEOF', ['']],
    ['git commit -m "$(cat <<\'EOF\'\nDon\'t run sbatch here)\nEOF\n)" && sbatch job.sh', ['']],
    ['sbatch a.sh; ssh other sbatch b.sh', ['', 'other']],
    // A script written first and run after: here, copied and run there, fed to a shell there.
    ["cat > run.sh <<'EOF'\nsbatch a.sh\nEOF\nbash run.sh", ['']],
    ["cat <<'EOF' > run.sh\nsbatch a.sh\nEOF\nchmod +x run.sh && ./run.sh", ['']],
    ["cat > /tmp/r.sh <<'EOF'\nset -u\nsub() { j=$(TAG=$2 sbatch --parsable --job-name=x-$1 p.sbatch $1); echo \"$1 $j\"; }\nsub a\nEOF\nscp -q /tmp/r.sh hpc:/tmp/r.sh && ssh hpc 'bash /tmp/r.sh; squeue -u me'", ['hpc']],
    ["mkdir -p /tmp/x && cat > /tmp/x/run.sh <<'EOF'\nJ=$(sbatch --parsable a.sbatch)\necho \"job=$J\"\nEOF\nssh -o ConnectTimeout=20 hpc 'bash -s' < /tmp/x/run.sh; rm -rf /tmp/x", ['hpc']],
    ["tee r.sh >/dev/null <<'EOF'\nsbatch a.sh\nEOF\ncat r.sh | ssh hpc bash", ['hpc']],
    ["cat > r.sh <<'EOF'\nsbatch a.sh\nEOF\nscp r.sh hpc:runs/ && ssh hpc 'source runs/r.sh'", ['hpc']],
    // A batch script it wrote is the job's, run later: its own sbatch is not this command's.
    ["cat > job.sbatch <<'EOF'\n#!/bin/bash\nsbatch inner.sh\nEOF\nsbatch job.sbatch", ['']],
  ];
  for (const [command, where] of yes)
    assert.deepEqual(
      readCommand(command).submissions.map((s) => s.host),
      where,
      command,
    );
  const no = [
    'cat scripts/eval.sbatch',
    'grep sbatch notes.md',
    'grep -n "sbatch" jobs/*.sh',
    'man sbatch',
    'which sbatch',
    'command -v sbatch',
    'echo sbatch job.sh',
    '# sbatch job.sh',
    'ls # sbatch job.sh',
    'sbatch --test-only job.sh',
    'sbatch --parsable --test-only job.sh',
    'sbatch --help',
    'sbatch -p gpu --version',
    'ssh hpc "sbatch --test-only job.sh"',
    'vim train.sbatch',
    'bash jobs/run.sbatch',
    './submit.sbatch',
    "cat > submit.sh <<'EOF'\n#!/bin/bash\nsbatch a.sh\nEOF",
    "cat > submit.sh <<'EOF'\nsbatch a.sh\nEOF\ncat submit.sh && bash other.sh",
    "cat > submit.sh <<'EOF'\nsbatch a.sh\nEOF\nscp submit.sh hpc:/tmp/ && ssh hpc 'bash -c \"grep sbatch /tmp/submit.sh\"'",
    "python3 - <<'EOF'\nprint('x'); sbatch = 1\nEOF",
    'git commit -m "use sbatch"',
    "git log --grep 'sbatch; sbatch'",
    'rsync -a runs/ hpc:runs/ && ssh hpc "grep -c sbatch runs/log"',
  ];
  for (const command of no) assert.deepEqual(readCommand(command).submissions, [], command);
});

test('the heredoc example: submits on hpc, parsably; arrays; the hosts a command reaches', () => {
  assert.deepEqual(readCommand(HEREDOC), { submissions: [{ host: 'hpc', parsable: true, array: false }], sshHosts: ['hpc'] });
  for (const c of ['sbatch --array=1-10 a.sh', 'sbatch -a 1-4%2 a.sh', 'sbatch --array 0-3 a.sh', 'sbatch -p gpu --array=1,3 a.sh']) assert.equal(readCommand(c).submissions[0].array, true, c);
  assert.equal(readCommand('sbatch -A acct a.sh -a').submissions[0].array, false);
  assert.deepEqual(readCommand("ssh hpc './submit_all.sh' && ssh other ls").sshHosts, ['hpc', 'other']);
  assert.deepEqual(parseVia('ssh login.example.org'), { host: 'login.example.org', dropped: [] });
  assert.deepEqual(parseVia('ssh -p 22 -i key me@x'), { host: 'ssh://me@x:22', dropped: ['-i'] });
  for (const bad of ['scp x', 'ssh', 'ssh x ls', 'ssh x; rm -rf y', 'ssh "$H"']) assert.ok('error' in parseVia(bad), bad);
  assert.equal(hostKey('ssh://me@Login.edu:2222'), 'login.edu');
  assert.equal(baseId('123_[4-9]'), '123');
  assert.deepEqual([taskCount('123'), taskCount('123_4'), taskCount('123_[5-9,12%2]'), taskCount('123_[1-9:2]')], [1, 1, 6, 5]);
});

test('the ids an output prints', () => {
  assert.deepEqual(printedIds('x\nSubmitted batch job 123\nSubmitted batch job 124 on cluster b\nSubmitted batch job 123\n', false), { said: ['123', '124'], bare: [] });
  assert.deepEqual(printedIds('4815162\n4815163;hpc\n  99 \nsubmitted 5 on gpu\n2.5\n', true), { said: [], bare: ['4815162', '4815163', '99'] });
  assert.deepEqual(printedIds('4815162\n', false), { said: [], bare: [] });
  assert.deepEqual(printedIds('submitted 4815162 on gpu-spot\n', true), { said: [], bare: [] });
});

test('the window of a call, and a host’s listing', () => {
  assert.deepEqual(callWindow({ ts: 1_000_000, tool: { durationMs: 5000 } }, 9e12), { from: 1_000_000 - SLACK_MS, to: 1_005_000 + SLACK_MS });
  assert.deepEqual(callWindow({ ts: 1_000_000, tool: { startedAt: 1_060_000, durationMs: 5000 } }, 9e12), { from: 1_000_000 - SLACK_MS, to: 1_065_000 + SLACK_MS });
  assert.deepEqual(callWindow({ ts: 1_000_000, tool: {} }, 1_500_000), { from: 1_000_000 - SLACK_MS, to: 1_500_000 + SLACK_MS });
  assert.deepEqual(parseListed('7_1|a|b|RUNNING|2026-01-01T10:00:00\n7_[2-3]|a|b|PENDING|2026-01-01T10:00:00\n8|x|CANCELLED by 5|N/A\nnoise', '+0100'), [
    { id: '7', name: 'a|b', state: 'RUNNING', submit: Date.parse('2026-01-01T09:00:00Z'), array: true },
    { id: '8', name: 'x', state: 'CANCELLED', submit: undefined, array: undefined },
  ]);
});

// ---- whole lives -----------------------------------------------------------------------------------------------------

const hpc = cluster('hpc');

test('found in a tool call that printed no id of SLURM’s own, followed from the queue to done', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const key = session();
  const out = path.join(tmp, 'slurm-4815162.out');
  fs.writeFileSync(out, 'epoch 1\nepoch 2\n');
  hpc.add({ id: '4815162', name: 'train-v2', reason: 'Priority', out });
  // Another of yours, from long before the call: not this one's.
  hpc.add({ id: '4700000', name: 'old', submit: Date.now() - 3600_000 });
  slurm.observe(key, [call(HEREDOC, 'submitted 4815162 on gpu-spot\n')]);
  assert.equal(sessions.jobsAtWork!(key), 1, 'at work while it is looked into');
  assert.deepEqual(sessions.jobSessions!(), [key]);
  await slurm.settle();
  const [job] = mine(key);
  assert.equal(mine(key).length, 1);
  assert.deepEqual([job.slurm!.host, job.slurm!.id, job.name, job.state, job.pid, job.log], ['hpc', '4815162', 'train-v2', 'queued', 0, '']);
  assert.match(job.command, /^ssh -o BatchMode=yes hpc/);
  assert.equal(job.cwd, '/work/project');
  assert.equal(count(key), 1);
  assert.ok(relisted.includes(key));

  await poll();
  let e = entry(job.id);
  assert.deepEqual([e.state, e.waitingFor, e.slurm, e.stoppable, e.kind], ['queued', 'In the cluster’s queue: other jobs come first (Priority)', { host: 'hpc', id: '4815162' }, true, 'job']);
  assert.equal(count(key), 1);
  assert.equal(getRegistered(db, `job:${job.id}`)!.slurm!.out, out);
  // Neither the queue of `job run` nor the check of its processes takes it for one of theirs.
  jobs.tick();
  assert.equal(entry(job.id).state, 'queued');

  const started = Math.floor((Date.now() - 1000) / 1000) * 1000;
  hpc.set('4815162', { state: 'RUNNING', start: started });
  await poll();
  e = entry(job.id);
  assert.deepEqual([e.state, e.startedAt, e.waitingFor], ['running', started, undefined]);
  assert.equal(e.estimate, undefined, 'nothing is guessed from the command that sent it');
  assert.equal(count(key), 1);
  const log = (await http.inject({ method: 'GET', url: `/api/jobs/job:${job.id}/log` })).json() as JobLog;
  assert.equal(log.text, 'epoch 1\nepoch 2\n');

  hpc.set('4815162', { state: 'COMPLETED', inQueue: false, end: started + 60_000, elapsed: '00:01:00' });
  await poll();
  e = entry(job.id);
  assert.deepEqual([e.state, e.startedAt, e.endedAt, e.exitCode, e.stoppable, e.reason], ['done', started, started + 60_000, 0, undefined, undefined]);
  assert.equal(count(key), 0, 'not after it ended');
  assert.deepEqual(sessions.jobSessions!(), []);
  const asked = calls.length;
  await poll();
  assert.equal(calls.length, asked, 'no job at work: no host is asked');
});

test('nothing for a file’s name, a dry run, a refused call, a failed sbatch or a call long over', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  hpc.add({ id: '5' });
  const key = session();
  const asked = calls.length;
  await saw(
    key,
    call('ssh hpc cat scripts/eval.sbatch', '#!/bin/bash\n#SBATCH -p gpu'),
    call('ssh hpc sbatch --test-only jobs/train.sh', 'sbatch: Job 5 to start at 2026-01-01T00:00:00'),
    call('ssh hpc sbatch x.sh', '', { status: 'running' }),
    call('ssh hpc sbatch x.sh', 'The user doesn’t want to proceed with this tool use.', { status: 'error' }),
    call('ssh hpc sbatch x.sh', 'sbatch: error: Batch job submission failed: Invalid partition', { status: 'error' }),
    call('ssh hpc sbatch x.sh', '', {}, Date.now() - 3 * 24 * 3600_000),
    { ...call('Read output of b1', 'Submitted batch job 5'), tool: { name: 'BashOutput', category: 'command', title: 'Read output of b1', status: 'ok', output: 'Submitted batch job 5' } },
  );
  assert.equal(mine(key).length, 0);
  assert.equal(calls.length, asked);
});

test('printed ids are confirmed by their submit time, on the command’s host, here, Experiments’ clusters, then where the session’s ssh went', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const here = cluster('', '-0500');
  const cedar = cluster('cedar');
  const bridge = cluster('bridge.example.edu', '+0900');
  saveCluster(db, { name: 'Cedar', host: 'cedar', kind: 'slurm' });
  hasLocal = true;
  hpc.add({ id: '100' });
  hpc.add({ id: '101', submit: Date.now() - 3600_000 });
  const a = session('codex');
  // 101 is an old job whose id the output happens to name.
  await saw(a, call('ssh hpc ./submit_all.sh', 'Submitted batch job 100\nSubmitted batch job 101\n', { name: 'exec_command' }));
  assert.deepEqual(mine(a).map((j) => j.slurm!.id), ['100']);

  here.add({ id: '200' });
  const b = session('acp');
  await saw(b, call('sbatch --parsable a.sh', '200\n', { name: 'execute', input: { command: 'sbatch --parsable a.sh' }, title: 'bash' }));
  assert.deepEqual(mine(b).map((j) => [j.slurm!.host, j.slurm!.id, j.command]), [['', '200', 'sbatch --parsable a.sh']]);

  cedar.add({ id: '300' });
  const c = session();
  await saw(c, call('./run_on_cluster.py', 'Submitted batch job 300\n', { name: 'mcp__hydor__run_with_secrets', category: 'mcp', title: 'hydor · run_with_secrets', input: { command: './run_on_cluster.py' } }));
  assert.deepEqual(mine(c).map((j) => j.slurm!.host), ['cedar']);

  bridge.add({ id: '400' });
  const d = session();
  await saw(d, call('ssh bridge.example.edu ls runs', 'a\n'), call('git clone git@github.com:x/y && ssh -T git@github.com', ''));
  await saw(d, call('./submit.sh', 'Submitted batch job 400\n'));
  assert.deepEqual(mine(d).map((j) => j.slurm!.host), ['bridge.example.edu']);
  assert.ok(!calls.some((x) => x.host.includes('github')));
  hasLocal = false;
});

test('an item is read once, a job is taken once across sessions, and Experiments’ own are left to it', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  hpc.add({ id: '500' });
  const a = session();
  const first = call('ssh hpc sbatch a.sh', 'Submitted batch job 500\n');
  await saw(a, first, first);
  const asked = calls.length;
  await saw(a, { ...first, tool: { ...first.tool, subtitle: 'again' } });
  assert.equal(calls.length, asked);
  const b = session();
  await saw(b, call('ssh hpc sbatch a.sh', 'Submitted batch job 500\n'));
  // The same cluster under another name: its submit time says it is the same job.
  hosts.set('me@hpc.example.edu', hosts.get('hpc')!);
  await saw(b, call('ssh me@hpc.example.edu sbatch a.sh', 'Submitted batch job 500\n'));
  assert.equal(mine(a).length, 1);
  assert.equal(mine(b).length, 0);

  const c = saveCluster(db, { name: 'HPC', host: 'hpc', kind: 'slurm' });
  insertRun(db, { id: 'r-slurm', status: 'running', spec: { command: 'python train.py', cwd: tmp, where: `cluster:${c.id}` }, info: { clusterJob: '600' } });
  hpc.add({ id: '600', name: 'hydor-train' });
  hpc.add({ id: '601', name: 'mine' });
  const e = session();
  await saw(e, call(HEREDOC, 'submitted 601 on gpu\n'));
  assert.deepEqual(mine(e).map((j) => j.slurm!.id), ['601']);
});

test('how a job ends: failed, over its time, out of memory, cancelled by others, preempted before it started', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const key = session();
  for (const id of ['701', '702', '703', '704', '705']) hpc.add({ id });
  await saw(key, call('ssh hpc sbatch a.sh', ['701', '702', '703', '704', '705'].map((i) => `Submitted batch job ${i}`).join('\n')));
  assert.equal(count(key), 5);
  await poll();
  const start = Date.now() - 5000;
  const over = { inQueue: false, start, end: start + 3000, elapsed: '00:00:03' };
  hpc.set('701', { ...over, state: 'FAILED', exit: '2:0' });
  hpc.set('702', { ...over, state: 'TIMEOUT' });
  hpc.set('703', { ...over, state: 'OUT_OF_MEMORY', exit: '0:125' });
  hpc.set('704', { ...over, state: 'CANCELLED by 12' });
  hpc.set('705', { inQueue: false, state: 'CANCELLED by 12', start: Date.now(), end: Date.now(), elapsed: '00:00:00' });
  await poll();
  const by = new Map(mine(key).map((j) => [j.slurm!.id, j]));
  assert.deepEqual([by.get('701')!.state, by.get('701')!.reason, by.get('701')!.exitCode], ['failed', 'It ended as failed, with exit code 2', 2]);
  assert.match(by.get('702')!.reason!, /^It reached the cluster’s time limit:/);
  assert.equal(by.get('703')!.reason, 'The cluster stopped it for memory: give it more memory, or use a smaller batch');
  assert.equal(by.get('704')!.state, 'stopped');
  assert.match(by.get('704')!.reason!, /^It was cancelled in the cluster’s queue/);
  assert.equal(by.get('705')!.state, 'cancelled');
  assert.equal(count(key), 0);
});

test('a job gone from the queue that the accounting knows nothing of is waited for a few looks, then ends as unknown', async () => {
  clear();
  hpc.write((s) => void ((s.jobs = []), (s.noAccounting = true)));
  const key = session();
  hpc.add({ id: '800' });
  await saw(key, call('ssh hpc sbatch a.sh', 'Submitted batch job 800\n'));
  await poll();
  hpc.drop('800');
  for (let i = 0; i < 9; i++) await poll();
  assert.equal(count(key), 1, 'accounting that does not answer is given longer');
  await poll();
  const [j] = mine(key);
  assert.deepEqual([j.state, j.exitUnknown, j.reason], ['done', true, 'It left the queue, and the cluster’s accounting does not say how it ended']);
  hpc.write((s) => void (s.noAccounting = false));
  hpc.add({ id: '801' });
  await saw(key, call('ssh hpc sbatch a.sh', 'Submitted batch job 801\n'));
  await poll();
  hpc.drop('801');
  await poll();
  await poll();
  assert.equal(count(key), 1);
  await poll();
  assert.equal(count(key), 0);
});

test('an array is one job: it runs while any task does, and ends when none is left', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const key = session();
  hpc.add({ id: '900_[1-4]', name: 'sweep', reason: 'Resources' });
  hpc.add({ id: '901_[1-3]', name: 'ok-sweep' });
  await saw(key, call('ssh hpc sbatch --parsable --array=1-4 s.sh; ssh hpc sbatch --parsable --array=1-3 t.sh', '900\n901\n'));
  assert.deepEqual(mine(key).map((j) => [j.slurm!.id, j.slurm!.array, j.name]).sort(), [['900', true, 'sweep'], ['901', true, 'ok-sweep']]);
  assert.equal(count(key), 2);
  await poll();
  const of = (id: string) => mine(key).find((j) => j.slurm!.id === id)!;
  assert.deepEqual([of('900').state, of('900').slurm!.why], ['queued', 'In the cluster’s queue: the cluster waits for the resources it asks for to be free (Resources)']);
  const start = Date.now() - 4000;
  hpc.set('900_[1-4]', { id: '900_[3-4]' });
  hpc.add({ id: '900_1', name: 'sweep', state: 'RUNNING', start });
  hpc.add({ id: '900_2', name: 'sweep', state: 'COMPLETED', inQueue: false, start, end: start + 1000, elapsed: '00:00:01' });
  await poll();
  assert.equal(of('900').state, 'running');
  assert.deepEqual(entry(of('900').id).slurm, { host: 'hpc', id: '900', array: true });
  hpc.set('900_1', { state: 'FAILED', inQueue: false, exit: '1:0', end: start + 2000 });
  hpc.set('900_[3-4]', { id: '900_3', state: 'COMPLETED', inQueue: false, start, end: start + 3000 });
  hpc.add({ id: '900_4', name: 'sweep', state: 'TIMEOUT', inQueue: false, start, end: start + 3500 });
  hpc.drop('901_[1-3]');
  for (const n of [1, 2, 3]) hpc.add({ id: `901_${n}`, name: 'ok-sweep', state: 'COMPLETED', inQueue: false, start, end: start + n * 100 });
  await poll();
  assert.deepEqual([of('900').state, of('900').reason], ['failed', '2 of 4 tasks failed']);
  assert.equal(of('901').state, 'done');
  assert.equal(count(key), 0);
});

test('a host that cannot be reached keeps its jobs as they were, is tried less and less often, and may come back; three days end them', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const key = session();
  hpc.add({ id: '1000', state: 'RUNNING', start: Date.now() - 1000 });
  await saw(key, call('ssh hpc sbatch a.sh', 'Submitted batch job 1000\n'));
  await poll();
  hpc.down(true);
  await poll();
  const j = () => mine(key)[0];
  assert.deepEqual([j().state, j().slurm!.unreachable], ['running', 'ssh: connect to host hpc port 22: Connection timed out']);
  assert.equal(entry(j().id).slurm!.unreachable, j().slurm!.unreachable);
  assert.equal(count(key), 1);
  // 60 s, then twice as long each time, 5 minutes at most.
  const at: number[] = [];
  for (let i = 0; i < 40; i++) {
    const n = calls.length;
    await poll(30_000);
    if (calls.length > n) at.push(i * 30);
  }
  assert.deepEqual(at.slice(1).map((t, i) => t - at[i]), [120, 240, 300, 300]);
  hpc.down(false);
  await poll();
  assert.deepEqual([j().state, j().slurm!.unreachable, j().slurm!.lostSince], ['running', undefined, undefined]);
  hpc.down(true);
  await poll();
  await poll(2 * 24 * 3600_000);
  assert.equal(j().state, 'running');
  await poll(1.1 * 24 * 3600_000);
  assert.deepEqual([j().state, j().exitUnknown, j().reason], ['done', true, 'Hydor could not reach hpc to check it for 3 days']);
  assert.equal(count(key), 0);
  hpc.down(false);
});

test('a submission whose host did not answer is looked into again', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  hpc.add({ id: '1100' });
  hpc.down(true);
  const key = session();
  slurm.observe(key, [call(HEREDOC, 'submitted 1100 on gpu\n')]);
  await slurm.settle();
  assert.equal(mine(key).length, 0);
  assert.equal(sessions.jobsAtWork!(key), 0, 'no longer held while it waits to try again');
  hpc.down(false);
  await until(() => mine(key).length === 1, 'the retry');
  await slurm.settle();
});

test('one call to a host for what is asked together', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  for (const id of ['1200', '1201', '1202']) hpc.add({ id });
  const key = session();
  const n = calls.length;
  await saw(key, call('ssh hpc sbatch a.sh', 'Submitted batch job 1200\n'), call('ssh hpc sbatch b.sh', 'Submitted batch job 1201\n'), call(HEREDOC, 'submitted it\n'));
  assert.equal(calls.length - n, 1);
  assert.equal(mine(key).length, 3);
  const m = calls.length;
  await poll();
  assert.equal(calls.length - m, 1);
});

test('Stop runs scancel on the host, and the next look says it is cancelled', async () => {
  clear();
  hpc.write((s) => void ((s.jobs = []), (s.cancelled = [])));
  const key = session();
  hpc.add({ id: '1300', state: 'RUNNING', start: Date.now() - 1000 });
  hpc.add({ id: '1301' });
  await saw(key, call('ssh hpc sbatch a.sh', 'Submitted batch job 1300\nSubmitted batch job 1301\n'));
  await poll();
  const of = (id: string) => mine(key).find((j) => j.slurm!.id === id)!;
  hpc.down(true);
  const failed = await http.inject({ method: 'POST', url: `/api/jobs/job:${of('1300').id}/stop` });
  assert.equal(failed.statusCode, 502);
  assert.match(failed.json().error, /^Cannot cancel it on hpc: ssh: connect to host hpc/);
  hpc.down(false);
  for (const id of ['1300', '1301']) assert.equal((await http.inject({ method: 'POST', url: `/api/jobs/job:${of(id).id}/stop` })).statusCode, 200);
  assert.deepEqual(hpc.read().cancelled, ['1300', '1301']);
  assert.equal(entry(of('1300').id).stoppable, undefined);
  assert.equal(count(key), 2, 'until its cluster says so');
  // At once, without waiting a minute.
  clock += 1000;
  await slurm.pollDue(clock);
  assert.deepEqual([of('1300').state, of('1300').reason], ['stopped', 'Stopped']);
  assert.deepEqual([of('1301').state, of('1301').reason], ['cancelled', 'Stopped while it waited']);
  assert.equal(count(key), 0);
});

test('a Claude Code background task’s output is read as it grows and when it ends', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const key = session();
  const id = key.split(':')[1];
  const dir = path.join(os.tmpdir(), `claude-${os.userInfo().uid}`, `slurm-test-${process.pid}`, id, 'tasks');
  fs.mkdirSync(dir, { recursive: true });
  try {
    const file = path.join(dir, 'bg1.output');
    fs.writeFileSync(file, '');
    const w: BackgroundWork = { key, external: false, status: 'idle', running: [{ id: 'bg1', description: 'submit', kind: 'command', status: 'running' }], ended: [] };
    work.set(key, w);
    hpc.add({ id: '1400' });
    await saw(key, call('./submit_slowly.sh', 'Command running in background with ID: bg1', { background: true, taskId: 'bg1' }));
    await saw(key);
    const look = async () => {
      slurm.tick(Date.now());
      await slurm.settle();
    };
    // Where the id is: the cluster this session's ssh reached.
    await saw(key, call('ssh hpc true', ''));
    await look();
    assert.equal(mine(key).length, 0);
    fs.writeFileSync(file, 'Submitted batch job 1400\n');
    await look();
    assert.deepEqual(mine(key).map((j) => j.slurm!.id), ['1400']);
    // One that submits and prints no id: asked of its queue when it ends.
    fs.writeFileSync(path.join(dir, 'bg2.output'), 'sent\n');
    w.running = [{ id: 'bg2', description: 'submit', kind: 'command', status: 'running' }];
    w.ended = [{ id: 'bg1', description: 'submit', kind: 'command', status: 'completed', endedAt: Date.now() }];
    hpc.add({ id: '1401' });
    await saw(key, call('ssh hpc "sbatch --parsable x.sh >/dev/null; echo sent"', 'Command running in background with ID: bg2', { background: true, taskId: 'bg2' }));
    await look();
    assert.equal(mine(key).length, 1, 'not before it ends');
    w.running = [];
    w.ended.push({ id: 'bg2', description: 'submit', kind: 'command', status: 'completed', endedAt: Date.now() });
    await look();
    assert.deepEqual(mine(key).map((j) => j.slurm!.id).sort(), ['1400', '1401']);
  } finally {
    work.delete(key);
    fs.rmSync(path.join(os.tmpdir(), `claude-${os.userInfo().uid}`, `slurm-test-${process.pid}`), { recursive: true, force: true });
  }
});

test('a background task that goes on to follow a log has its host asked about each id once', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const key = session();
  const root = path.join(os.tmpdir(), `claude-${os.userInfo().uid}`, `slurm-test-${process.pid}`);
  const dir = path.join(root, key.split(':')[1], 'tasks');
  fs.mkdirSync(dir, { recursive: true });
  try {
    const running = ['bg3', 'bg4'].map((id) => ({ id, description: 'train', kind: 'command' as const, status: 'running' as const }));
    const w: BackgroundWork = { key, external: false, status: 'idle', running, ended: [] };
    work.set(key, w);
    const file = path.join(dir, 'bg3.output');
    fs.writeFileSync(file, '');
    hpc.add({ id: '1420' });
    hpc.add({ id: '1421' });
    await saw(key, call('ssh hpc "sbatch a.sh; tail -f train.log"', 'Command running in background with ID: bg3', { background: true, taskId: 'bg3' }));
    let now = Date.now();
    /** One look at the tasks' output, five seconds after the last (without the poll of followed jobs). */
    const round = async (add: string, to = file) => {
      fs.appendFileSync(to, add);
      slurm['checkTasks']((now += 5000));
      await slurm.settle();
    };
    const from = calls.length;
    const asked = () => calls.slice(from).map((c) => ['1420', '1421', '14'].filter((id) => new RegExp(`\\b${id}\\b`).test(c.script)));
    // A line still being written is not read as an id.
    await round('Submitted batch job 14');
    assert.deepEqual(asked(), []);
    await round('20\n');
    assert.deepEqual(asked(), [['1420']]);
    for (let i = 0; i < 6; i++) await round(`step ${i} loss 0.5\n`);
    // Enough that what was read before is far behind, then a line cut in two across reads.
    await round('x'.repeat(3 << 20) + '\n');
    await round('Submitted batch ');
    await round('job 1421\n');
    for (let i = 0; i < 6; i++) await round(`step ${i} loss 0.4\n`);
    assert.deepEqual(asked(), [['1420'], ['1421']]);
    assert.deepEqual(mine(key).map((j) => j.slurm!.id).sort(), ['1420', '1421']);

    // With --parsable any line that is a number could be an id: those are looked up once a poll at most.
    const other = path.join(dir, 'bg4.output');
    fs.writeFileSync(other, '');
    hpc.add({ id: '1430' });
    await saw(key, call('ssh hpc "sbatch --parsable b.sh; tail -f steps.log"', 'Command running in background with ID: bg4', { background: true, taskId: 'bg4' }));
    const before = calls.length;
    /** The calls to the cluster since: a number no host knows is asked of Experiments' clusters too. */
    const there = () => calls.slice(before).filter((c) => c.host === 'hpc').length;
    await round('1430\n', other);
    assert.equal(there(), 1);
    assert.ok(mine(key).some((j) => j.slurm!.id === '1430'));
    for (let i = 1; i <= 24; i++) await round(`${i * 100}\n`, other);
    assert.equal(there(), 3, 'two minutes of numbers: two more calls');
    // And the same numbers again are never asked about.
    for (let i = 1; i <= 24; i++) await round(`${i * 100}\n`, other);
    const after = calls.length;
    for (let i = 1; i <= 24; i++) await round(`${i * 100}\n`, other);
    assert.equal(calls.length, after);
    w.running = [];
    w.ended = running.map((x) => ({ ...x, status: 'completed' as const, endedAt: now }));
    await round('');
    assert.equal(calls.length, after, 'nothing more at its end');
  } finally {
    work.delete(key);
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('job slurm: follows ids given, after finding each on its host', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  const key = session();
  runs.set('run-slurm', key);
  const add = (body: object, token = jobsToken('run-slurm')) => http.inject({ method: 'POST', url: '/agent/jobs/slurm', headers: { authorization: `Bearer ${token}` }, payload: body });
  hpc.add({ id: '1500', name: 'a' });
  hpc.add({ id: '1501_2', name: 'arr', state: 'RUNNING', start: Date.now() });
  assert.equal((await add({ ids: ['1500'] }, 'nobody.sig')).statusCode, 401);
  const missing = await add({ ids: ['1500', '999'], via: 'ssh hpc' });
  assert.deepEqual([missing.statusCode, missing.json().error], [400, 'There is no SLURM job 999 on hpc']);
  assert.equal(mine(key).length, 0, 'all or none');
  const away = await add({ ids: ['1500'], host: 'nowhere' });
  assert.equal(away.statusCode, 502);
  assert.match(away.json().error, /^Cannot reach nowhere to check it: That host name is not known/);
  assert.match((await add({ ids: ['1500'], via: 'ssh -i k nowhere' })).json().error, /Of ssh’s options only -p and -l are kept: put -i/);
  assert.match((await add({ ids: ['1500'] })).json().error, /sbatch is not on this computer/);
  assert.equal((await add({ ids: ['x'], host: 'hpc' })).statusCode, 400);

  const r = (await add({ ids: ['1500', '1501_2'], via: 'ssh hpc', tags: ['experiments'], etaMs: 7200_000, cwd: '/somewhere' })).json() as JobSlurmAdded;
  assert.deepEqual(r.jobs.map((j) => [j.slurm, j.host, j.name, j.state, j.already]), [
    ['1500', 'hpc', 'a', 'queued', undefined],
    ['1501', 'hpc', 'arr', 'running', undefined],
  ]);
  await poll();
  const running = entry(r.jobs[1].id);
  assert.deepEqual([running.tags, running.session?.key, running.cwd, running.estimate?.source, running.slurm?.array], [['experiments'], key, '/somewhere', 'agent', true]);
  assert.equal(count(key), 2);
  const again = (await add({ ids: ['1500'], host: 'hpc', name: 'Second round' })).json() as JobSlurmAdded;
  assert.deepEqual([again.jobs[0].already, again.jobs[0].id, again.jobs[0].name], [true, r.jobs[0].id, 'Second round']);
  assert.equal(mine(key).length, 2);
});

test('it survives a restart: what the database holds is looked at again', async () => {
  const [j] = activeRegistered(db).filter((x) => x.slurm?.id === '1500');
  const again = createJobs({ slurm: options });
  const app = Fastify();
  again.routes!({ ...deps, app, sessions: Object.assign(new EventEmitter(), sessions) as any });
  hpc.set('1500', { state: 'COMPLETED', inQueue: false, start: Date.now(), end: Date.now() });
  await again.slurm().pollDue(Date.now());
  assert.equal(getRegistered(db, `job:${j.id}`)!.state, 'done');
  again.stop();
});

test('sessions’ items are listened to once the app has started, never what a transcript held when first read', async () => {
  clear();
  hpc.write((s) => void (s.jobs = []));
  hpc.add({ id: '1600' });
  const app = createJobs({ slurm: options, tickMs: 3600_000, idleMs: 3600_000 });
  const own = Object.assign(new EventEmitter(), sessions);
  app.routes!({ ...deps, app: Fastify(), sessions: own as any });
  app.start!(deps);
  const key = session();
  const it = call('ssh hpc sbatch a.sh', 'Submitted batch job 1600\n');
  own.emit('items', key, [it], 1, false, true);
  await app.slurm().settle();
  assert.equal(mine(key).length, 0);
  own.emit('items', key, [it], 1, false, false);
  await app.slurm().settle();
  assert.equal(mine(key).length, 1);
  app.stop();
  assert.equal(own.listenerCount('items'), 0);
});

// ---------------------------------------------------------------------------------------------------------------------

// The app's own timers let a process end; the server that keeps this one alive is not listening here.
const alive = setInterval(() => {}, 1000);
try {
  for (const [name, fn] of tests) {
    try {
      await fn();
      passed++;
    } catch (e) {
      console.error(`✗ ${name}`);
      throw e;
    }
  }
  console.log(`slurm: ${passed} checks passed`);
} finally {
  clearInterval(alive);
  jobs.stop();
  fs.rmSync(tmp, { recursive: true, force: true });
}
