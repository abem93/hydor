// Generated PID records and an owned wrapper only; teardown can signal only that child handle.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { aliveLocal, files } from './local.ts';
assert(process.env.DATA_DIR?.startsWith('/tmp/'));
if (process.platform === 'win32') {
  console.log('Not applicable: Windows keeps its existing fallback; this macOS regression also checks Linux /proc behavior.');
  process.exit(0);
}
const folder = fs.mkdtempSync(path.join(process.env.DATA_DIR!, 'foreign-run-'));
try {
  fs.writeFileSync(files(folder).pid, String(process.pid));
  assert.equal(aliveLocal(randomUUID(), folder), false, 'a PID that belongs to an unrelated live process must not authorize stopping it');
  fs.writeFileSync(files(folder).wrapper, 'read -r fixture_line\n', { mode: 0o700 });
  const child = spawn('/bin/bash', [files(folder).wrapper], { stdio: ['pipe', 'ignore', 'ignore'] });
  const ended = new Promise<void>(resolve => child.once('exit', () => resolve()));
  try {
    await new Promise<void>((resolve, reject) => { child.once('spawn', resolve); child.once('error', reject); });
    fs.writeFileSync(files(folder).pid, String(child.pid));
    assert.equal(aliveLocal(randomUUID(), folder), true, 'the actual generated wrapper still belongs to its run');
    child.stdin.end();
    await ended;
    assert.equal(aliveLocal(randomUUID(), folder), false, 'an exited wrapper is not a running experiment');
  } finally {
    if (child.exitCode === null && child.signalCode === null) { child.kill('SIGKILL'); await ended; }
  }
  console.log('PASS unrelated PID refusal, owned wrapper recognition and exited wrapper refusal.');
} finally { fs.rmSync(folder, { recursive: true, force: true }); }
