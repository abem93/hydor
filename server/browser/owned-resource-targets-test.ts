import assert from 'node:assert/strict';
import {CdpSession, type Cdp} from './cdp.ts';
import {OwnedResourceTargets} from './owned-resource-targets.ts';
function fixture(o: {limit?: number; auto?: boolean; failCreate?: boolean; failGuard?: boolean; failClose?: boolean; detachesOnClose?: boolean; holdCreate?: boolean} = {}) {
  const trace: {method: string; params: any; session?: string}[] = [];
  let count = 0, fatal = 0, reply!: () => void;
  let manager!: OwnedResourceTargets;
  const cdp = {
    async send(method: string, params: any = {}, session?: string) {
      trace.push({method, params, session});
      if (method === 'Target.createTarget') {
        if (o.failCreate) throw new Error('Generated uncertain creation');
        const targetId = 'target-' + ++count;
        if (o.auto !== false) queueMicrotask(() => {void manager.attached(targetId, new CdpSession(cdp as unknown as Cdp, 'session-' + count));});
        if (o.holdCreate) await new Promise<void>(r => {reply = r;});
        return {targetId};
      }
      if (method === 'Emulation.setScriptExecutionDisabled' && o.failGuard) throw new Error('Generated script guard refusal');
      if (method === 'Target.closeTarget') {if (o.detachesOnClose) {manager.destroyed(params.targetId); throw new Error('Generated target already destroyed');} if (o.failClose) throw new Error('Generated uncertain closure'); return {success: true};}
      return {};
    },
    on() {return () => {};},
  };
  manager = new OwnedResourceTargets(cdp as unknown as Cdp, () => {fatal++;}, o.limit ?? 2, 50);
  return {manager, trace, cdp, fatal: () => fatal, reply: () => reply()};
}
const tick = () => new Promise(r => setTimeout(r, 0));
{
  const f = fixture({holdCreate: true}); const opening = f.manager.open(); await tick();
  const other = f.manager.attached('ordinary', new CdpSession(f.cdp as unknown as Cdp, 'normal-session'));
  assert(!f.trace.some(x => x.method === 'Emulation.setScriptExecutionDisabled'), 'Events wait until the create reply supplies the exact identity');
  f.reply(); const target = await opening; assert.equal(await other, false, 'Concurrent normal tabs are not claimed');
  const guard = f.trace.findIndex(x => x.method === 'Emulation.setScriptExecutionDisabled'), resume = f.trace.findIndex(x => x.method === 'Runtime.runIfWaitingForDebugger'); assert(guard >= 0 && resume > guard);
  assert(f.manager.ownsSession('session-1')); await target.close(); assert(!f.manager.ownsSession('session-1')); assert.equal(f.fatal(), 0);
}
{
  const f = fixture(), first = await f.manager.open(), second = await f.manager.open();
  await assert.rejects(f.manager.open(), /Too many/); assert.equal(f.trace.filter(x => x.method === 'Target.createTarget').length, 2);
  let notifications = 0; first.onClose(() => {notifications++;}); await first.close(); await first.close(); assert.equal(notifications, 1);
  const third = await f.manager.open(); assert.equal(f.trace.filter(x => x.method === 'Target.createTarget').length, 3);
  await Promise.all([second.close(), third.close()]);
  assert.equal(await f.manager.attached('target-1', new CdpSession(f.cdp as unknown as Cdp, 'late-session')), true, 'A late event for a closed hidden target is not adopted as a user tab');
  assert(!f.manager.ownsSession('late-session'));
}
{
  const f = fixture({failCreate: true}); await assert.rejects(f.manager.open(), /uncertain creation/); assert.equal(f.fatal(), 1); await assert.rejects(f.manager.open(), /closed/);
}
{
  const f = fixture({auto: false}); await assert.rejects(f.manager.open(), /did not attach/); assert.equal(f.trace.filter(x => x.method === 'Target.closeTarget').length, 1); assert.equal(f.fatal(), 0);
}
{
  const f = fixture({failGuard: true}); await assert.rejects(f.manager.open(), /guard refusal/); assert(!f.trace.some(x => x.method === 'Runtime.runIfWaitingForDebugger')); assert(f.trace.some(x => x.method === 'Target.closeTarget')); assert.equal(f.fatal(), 0);
}
{
  const f = fixture({failClose: true}), target = await f.manager.open(); let stopped = 0; target.onClose(() => {stopped++;});
  await assert.rejects(target.close(), /uncertain closure/); assert.equal(stopped, 1); assert.equal(f.fatal(), 1); await assert.rejects(f.manager.open(), /closed/);
}
{
  const f = fixture(), target = await f.manager.open(); let closed = 0; target.onClose(() => {closed++;});
  f.manager.detached('foreign-session', 'target-1'); assert.equal(closed, 0); assert(f.manager.ownsSession('session-1'));
  f.manager.detached('session-1', 'target-1'); assert.equal(closed, 1); assert(!f.manager.ownsSession('session-1')); await target.close(); assert.equal(f.trace.filter(x => x.method === 'Target.closeTarget').length, 0);
}
{
  const f = fixture(), target = await f.manager.open(); let closed = 0; target.onClose(() => {closed++;}); f.manager.destroyed('target-1'); assert.equal(closed, 1); assert(!f.manager.ownsSession('session-1')); await target.close();
}
{
  const f = fixture(), a = await f.manager.open(), b = await f.manager.open(); let closed = 0; a.onClose(() => {closed++;}); b.onClose(() => {closed++;});
  f.manager.shutdown(); f.manager.shutdown(); assert.equal(closed, 2); assert(!f.manager.ownsSession('session-1')); await assert.rejects(async () => a.send('Page.enable'), /closed/); await assert.rejects(f.manager.open(), /closed/);
}
{
  const f = fixture({holdCreate: true}); const opening = f.manager.open(); await tick(); f.manager.shutdown(); f.reply(); await assert.rejects(opening, /closed/); assert.equal(f.fatal(), 0);
}
{
  const f = fixture(), target = await f.manager.open(); await f.manager.attached('target-1', new CdpSession(f.cdp as unknown as Cdp, 'duplicate')); assert.equal(f.fatal(), 1); await assert.rejects(async () => target.send('Page.enable'), /closed/);
}
{
  const f = fixture({detachesOnClose: true}), target = await f.manager.open(); let closed = 0; target.onClose(() => {closed++;});
  await assert.doesNotReject(target.close()); assert.equal(closed, 1); assert.equal(f.fatal(), 0, 'An acknowledged destroyed target has no uncertain live page');
}
for (const limit of [0, 13, NaN]) assert.throws(() => new OwnedResourceTargets({} as Cdp, () => {}, limit), /Invalid/);
console.log('PASS managed resource targets: exact identity before adoption, bounded admission, script guard before resume, one-use close, late-event fencing, failure containment, detach identity and shutdown notification.');
