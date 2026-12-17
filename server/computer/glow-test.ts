// The native handshakes use only fake IPC: no screenshots, keys or OS permissions.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
const legacy = process.argv.includes('--legacy');
process.env.HYDOR_DESKTOP = 'mac';
process.env.HYDOR_DESKTOP_APP = '/tmp/hydor-control-fixture.app';
process.env.HYDOR_DESKTOP_FLAVOR = legacy ? 'electron' : 'tauri';
const { withoutEsc, withoutGlow } = await import('./glow.ts');
const sent: Record<string, unknown>[] = [];
let accept = false;
const original = process.send;
const connected = Object.getOwnPropertyDescriptor(process, 'connected');
Object.defineProperty(process, 'connected', { configurable: true, value: true });
process.send = ((message: Record<string, unknown>) => {
  sent.push(message);
  if (message.type === 'ask') queueMicrotask(() => process.emit('message', { type: 'reply', id: message.id, ok: accept, error: 'Fixture refused' }, undefined));
  return true;
}) as typeof process.send;
try {
  for (const [kind, run] of [['esc', withoutEsc], ['glow', withoutGlow]] as const) {
    accept = false; sent.length = 0;
    let entered = false;
    const action = run(async () => { entered = true; return 42; });
    if (legacy) assert.equal(await action, 42, 'existing Electron fallback is retained');
    else await assert.rejects(action, /not confirm|unavailable/i, 'Tauri must not enter the driver after a refused handshake');
    assert.equal(entered, legacy);
    assert.equal(sent.filter(m => m.type === kind).length, 0, 'no restore is sent without a completed handoff');
    accept = true; sent.length = 0;
    assert.equal(await run(async () => 42), 42);
    assert.equal(sent[0].what, kind);
    assert.equal(sent.at(-1)?.type, kind, 'successful handoff is restored');
    sent.length = 0;
    await assert.rejects(run(async () => { throw Error('Fixture action failed'); }), /Fixture action failed/);
    assert.equal(sent.at(-1)?.type, kind, 'a failed action also restores native state');
  }
  console.log(`PASS ${legacy ? 'Electron fallback' : 'Tauri fail-closed'} computer handshakes`);
} finally { process.send = original; if (connected) Object.defineProperty(process, 'connected', connected); else delete (process as { connected?: boolean }).connected; }
if (!legacy) {
  const child = spawnSync(process.execPath, [process.argv[1], '--legacy'], { env: process.env, encoding: 'utf8' });
  assert.equal(child.status, 0, child.stderr || child.stdout);
  console.log(child.stdout.trim());
}
