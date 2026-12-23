// Only generated run files and a private fixture tmux server; never reads or signals a live app's jobs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { aliveLocal, exitOf, files, pidOf, startLocal, stopLocal, stopTmuxServer } from './local.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
if (process.platform === 'win32') { console.log('Not applicable: private tmux stop regression is for macOS/Linux.'); process.exit(0); }
const temp = fs.mkdtempSync('/tmp/hydor-local-stop-');
process.env.TMPDIR = temp;
const folder = path.join(temp, 'run');
const realTmux = execFileSync('which', ['tmux'], { encoding: 'utf8' }).trim();
const bin = path.join(temp, 'bin'), delay = path.join(temp, 'delay');
fs.mkdirSync(bin);
const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
fs.writeFileSync(path.join(bin, 'tmux'), [
  '#!/bin/bash', 'args=("$@")',
  'for arg in "${args[@]}"; do',
  '  if [ "$arg" = new-session ]; then',
  '    last=$((${#args[@]} - 1))',
  '    args[$last]="${args[$last]}; :"',
  `    if [ -f ${quote(delay)} ]; then args[$last]="sleep 2; \${args[$last]}"; fi`,
  '    break', '  fi', 'done',
  `exec ${quote(realTmux)} "\${args[@]}"`, '',
].join('\n'), { mode: 0o700 });
process.env.PATH = bin + path.delimiter + process.env.PATH;
const originalWrite = fs.writeFileSync;
const earlyFiles = files(path.join(temp, 'early-run'));
const realMv = execFileSync('which', ['mv'], { encoding: 'utf8' }).trim();
// A follow-up stop can reach the exit publisher after the command has already ended.
fs.writeFileSync(path.join(bin, 'mv'), [
  '#!/bin/bash',
  `if [ "$1" = ${quote(earlyFiles.exit + '.tmp')} ]; then kill -TERM $$; fi`,
  `exec ${quote(realMv)} "$@"`, '',
].join('\n'), { mode: 0o700 });

let paused = 0;
fs.writeFileSync = ((...args: Parameters<typeof fs.writeFileSync>) => {
  const [file, data, options] = args;
  let body = data;
  if (typeof file === 'string' && typeof body === 'string' && [earlyFiles.command, earlyFiles.wrapper].includes(file)) {
    const publication = /(echo (?:\$\$|"\$PPID") >[^\n]*\n)/g;
    const found = [...body.matchAll(publication)].length;
    assert(found <= 1);
    if (found) { paused++; body = body.replace(publication, '$1sleep 2\n'); }
  }
  return originalWrite(file, body, options);
}) as typeof fs.writeFileSync;

const id = randomUUID().replaceAll('-', '');
const pause = () => new Promise(resolve => setTimeout(resolve, 50));
try {
  await startLocal({ id, folder, cwd: temp, command: 'echo fixture-ready; while :; do sleep 0.1; done', env: {} });
  const started = Date.now();
  while (!pidOf(folder) && Date.now() - started < 5000) await pause();
  assert(pidOf(folder), 'owned wrapper wrote its PID');
  assert(aliveLocal(id, folder), 'owned wrapper is alive before stop');
  const group = Number(execFileSync('ps', ['-p', String(pidOf(folder)), '-o', 'pgid='], { encoding: 'utf8' }).trim());
  assert.equal(group, pidOf(folder), 'the generated wrapper must lead its own process group even through a non-optimizing shell');
  await stopLocal(id, folder);
  const stopped = Date.now();
  while (exitOf(folder) === null && Date.now() - stopped < 25_000) await pause();
  if (exitOf(folder) === null) {
    const pid = pidOf(folder)!;
    const meta = execFileSync('ps', ['-p', String(pid), '-o', 'pid=,ppid=,pgid=,stat=,command='], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    console.log('Generated wrapper metadata:', meta.trim());
    console.log('Generated log:', fs.readFileSync(files(folder).log, 'utf8'));
  }
  assert.notEqual(exitOf(folder), null, 'stopping the private fixture must let its wrapper record an exit');
  console.log('PASS private local experiment stop and recorded exit.');
  fs.writeFileSync(delay, 'fixture delay');
  const early = path.join(temp, 'early-run'), earlyId = randomUUID().replaceAll('-', '');
  await startLocal({ id: earlyId, folder: early, cwd: temp, command: 'echo delayed-fixture-ready; sleep 30', env: {} });
  assert.equal(paused, 1, 'the fixture pauses after the actual PID publication');
  assert.equal(pidOf(early), null, 'the fixture deliberately pauses before publishing its wrapper PID');
  try {
    await stopLocal(earlyId, early, 0);
    const limit = Date.now() + 12_000;
    while (exitOf(early) === null && Date.now() < limit) await pause();
    assert.notEqual(exitOf(early), null, 'an early stop must reach the same owned start after its PID is published');
    console.log('PASS early stop during delayed PID publication.');

    const replaced = path.join(temp, 'replaced-run'), replacedId = randomUUID().replaceAll('-', '');
    await startLocal({ id: replacedId, folder: replaced, cwd: temp, command: 'echo replacement-fixture-ready; sleep 30', env: {} });
    assert.equal(pidOf(replaced), null);
    const pending = stopLocal(replacedId, replaced, 0);
    fs.writeFileSync(files(replaced).start, randomUUID(), { mode: 0o600 });
    await pending;
    const published = Date.now() + 5000;
    while (!pidOf(replaced) && Date.now() < published) await pause();
    try {
      assert(aliveLocal(replacedId, replaced), 'an earlier stop cannot signal a replacement start marker');
      assert.equal(exitOf(replaced), null, 'the replacement attempt is left running');
    } finally {
      await stopLocal(replacedId, replaced, 0);
      const cleanup = Date.now() + 2000;
      while (exitOf(replaced) === null && Date.now() < cleanup) await pause();
    }
    console.log('PASS replacement-start refusal while a stop waits for PID publication.');

  } finally {
    // Only this generated run; an ordinary stop after PID publication is already verified above.
    await stopLocal(earlyId, early, 0);
    const cleanup = Date.now() + 2000;
    while (exitOf(early) === null && Date.now() < cleanup) await pause();
  }
} finally {
  fs.writeFileSync = originalWrite;
  await stopTmuxServer();
  fs.rmSync(temp, { recursive: true, force: true });
}
