// Compiled only into a cloned scratch runtime by native-computer.mjs. Never shipped as a server entry.
import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { askDesktop } from '../../server/desktop.ts';
import { readyControls, withoutEsc, withoutGlow } from '../../server/computer/glow.ts';
import { beginInput, exclusive, finishInput, markActive, stopAll, waitForInputRelease } from '../../server/computer/access.ts';
if (process.env.HYDOR_ISOLATED !== '1' || !fs.realpathSync(process.env.DATA_DIR!).startsWith(fs.realpathSync('/tmp') + '/')) throw Error('Scratch data only');
const origin = `http://127.0.0.1:${process.env.PORT}`;
const token = crypto.randomBytes(32).toString('hex');
let started = false, releaseAttempts = 0, resume!: () => void;
const report: Record<string, unknown> = { phase: 'starting' };
const waitingStop = new Promise<void>(resolve => { resume = resolve; });
async function exercise() {
  try {
    let calls = 0;
    const denied = { accessibility: false, screen: 'unknown' };
    const inspect = (value: Record<string, unknown>) => ({ accessibility: value.accessibility, screen: value.screen });
    assert.deepEqual(inspect(await askDesktop({ what: 'permissions' }, 4000)), denied);
    for (const which of ['accessibility', 'screen']) assert.deepEqual(inspect(await askDesktop({ what: 'request', which } as never, 4000)), denied);
    await assert.rejects(askDesktop({ what: 'request', which: 'shell' } as never, 2000));
    report.permissionInspection = true; report.permissionRequestsSimulated = true; report.invalidPermissionRefused = true;
    await assert.rejects(withoutEsc(async () => { calls++; }), /not confirm/);
    assert.equal(calls, 0); report.inactiveRefused = true;
    await assert.rejects(withoutGlow(async () => { calls++; }), /not confirm/);
    assert.equal(calls, 0); report.inactiveOverlayRefused = true;
    await assert.rejects(readyControls());report.inactiveReadinessRefused=true;
    const lease = await exclusive(() => beginInput('generated-held-input', async () => {
      releaseAttempts++;
      assert.equal(await withoutEsc(async () => true), true);
      report.controlsRetainedDuringRelease = true;
      if (releaseAttempts === 1) throw Error('Generated release refusal');
      report.heldInputReleased = true;
    }));
    finishInput(lease, [{ op: 'down' }]);
    markActive('generated-held-input', 'Generated computer fixture');
    await readyControls();report.readinessAcknowledged=true;
    await withoutGlow(async()=>{report.overlayConcealmentAcknowledged=true;});
    assert.equal(await withoutEsc(async () => { calls++; return 'fake driver only'; }), 'fake driver only');
    assert.equal(calls, 1); report.escapeAcknowledged = true;
    // This malformed operation must not be widened into a native capability.
    await assert.rejects(askDesktop({ what: 'esc', on: true } as never, 2000));
    report.invalidRequestRefused = true;
    report.phase = 'waiting-stop';
    await waitingStop;
    await assert.rejects(withoutEsc(async () => { calls++; }), /not confirm/);
    assert.equal(calls, 1); report.stoppedRefused = true;
    report.phase = 'done'; report.ok = true;
  } catch (error) { report.phase = 'done'; report.ok = false; report.error = String(error); }
}
process.on('message', async (raw: unknown) => {
  const m = raw as { type?: string; what?: string; id?: string };
  if (m.type !== 'app-ask') return;
  if (m.what === 'sign-in') process.send!({ type: 'app-answer', id: m.id, ok: true, answer: { token } });
  else if (m.what === 'computer-stop') {
    try {
      const stopped = stopAll();
      await waitForInputRelease();
      process.send!({ type: 'app-answer', id: m.id, ok: true, answer: { stopped } });
      resume();
    } catch {
      report.releaseFailedClosed = true;
      process.send!({ type: 'app-answer', id: m.id, ok: false, error: 'Generated cleanup did not complete' });
    }
  }
});
const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/api/tour') return res.end('{}');
  if (req.url === '/fixture') {
    if (!req.headers.cookie?.split(';').some(c => c.trim() === 'wa_session=' + token)) { res.statusCode = 401; return res.end('{}'); }
    return res.end(JSON.stringify(report));
  }
  res.setHeader('Content-Type', 'text/html'); res.end('<!doctype html><title>Generated computer fixture</title>');
  if (!started) { started = true; setTimeout(exercise, 100); }
});
server.listen(Number(process.env.PORT), '127.0.0.1', () => process.send!({ type: 'ready', url: origin + '/' }));
process.on('SIGTERM', () => { server.closeAllConnections(); server.close(() => process.exit(0)); });
