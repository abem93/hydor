import assert from 'node:assert/strict';
import {CdpSession} from './cdp.ts';
import {OwnedResourceTargets} from './owned-resource-targets.ts';
import {resourceRequester} from './owned-resource-request.ts';
import {withPage} from './reading/page-for-tests.ts';
const tick = () => new Promise(r => setTimeout(r, 20));
let cookies = 0, privateCookies = 0;
const result = await withPage('managed-resource-targets', {
  '/seed': () => ({body: '<title>Generated normal tab</title>', headers: {'Set-Cookie': 'generated-owned-transfer=present; HttpOnly; SameSite=Lax; Path=/'}}),
  '/file': req => {assert((req.headers.cookie ?? '').includes('generated-owned-transfer=present')); assert(!(req.headers.cookie ?? '').includes('generated-private-transfer')); cookies++; return {type: 'application/octet-stream', body: Buffer.alloc(128 * 1024, 41)};},
  '/private-seed': req => {assert(!(req.headers.cookie ?? '').includes('generated-owned-transfer')); return {type: 'application/octet-stream', body: 'private seed', headers: {'Set-Cookie': 'generated-private-transfer=present; HttpOnly; SameSite=Lax; Path=/'}};},
  '/private-file': req => {assert((req.headers.cookie ?? '').includes('generated-private-transfer=present')); assert(!(req.headers.cookie ?? '').includes('generated-owned-transfer')); privateCookies++; return {type: 'application/octet-stream', body: 'private bytes'};},
}, async page => {
  const cdp = page.session!.cdp, origin = new URL(page.url).origin, normal = new Set<string>(), handled = new Set<Promise<unknown>>();
  const events: object[] = [];
  let fatal = 0, unownedFetchEvents = 0, failure: Error | undefined;
  const manager = new OwnedResourceTargets(cdp, () => {fatal++; cdp.close();}, 2);
  cdp.onClose(() => manager.shutdown());
  const off = [
    cdp.on('Target.attachedToTarget', (p, parent) => {
      events.push({kind: 'attached', target: p.targetInfo.targetId, type: p.targetInfo.type, parent});
      if (parent) return;
      const session = new CdpSession(cdp, p.sessionId);
      const operation = manager.attached(p.targetInfo.targetId, session).then(async owned => {if (!owned) {if (p.targetInfo.type === 'page') normal.add(p.targetInfo.targetId); await session.send('Runtime.runIfWaitingForDebugger');}}).catch(error => {failure = error;});
      handled.add(operation); void operation.finally(() => handled.delete(operation));
    }),
    cdp.on('Target.targetCreated', p => events.push({kind: 'created', target: p.targetInfo.targetId, type: p.targetInfo.type, url: p.targetInfo.url})),
    cdp.on('Target.detachedFromTarget', p => {manager.detached(p.sessionId, p.targetId); cdp.dropSession(p.sessionId);}),
    cdp.on('Target.targetDestroyed', p => manager.destroyed(p.targetId)),
    cdp.on('Fetch.requestPaused', (_p, session) => {if (!manager.ownsSession(session)) unownedFetchEvents++;}),
  ];
  try {
    await cdp.send('Target.setDiscoverTargets', {discover: true});
    await cdp.send('Target.setAutoAttach', {autoAttach: true, waitForDebuggerOnStart: true, flatten: true});
    const before = (await cdp.send('Target.getTargets')).targetInfos.filter((t: any) => t.type === 'page').length;
    const request = resourceRequester(() => manager.open(), url => {if (new URL(url).origin !== origin) throw new Error('Generated resource destination refused');});
    const [file, ordinary] = await Promise.all([request(origin + '/file'), cdp.send('Target.createTarget', {url: 'about:blank', background: true})]);
    assert.deepEqual(Buffer.from(await file.arrayBuffer()), Buffer.alloc(128 * 1024, 41));
    for (let i = 0; i < 100 && !normal.has(ordinary.targetId); i++) await tick();
    assert(normal.has(ordinary.targetId), 'A concurrent normal page remains a normal page');
    assert(!failure, failure?.message); assert.equal(fatal, 0); assert.equal(unownedFetchEvents, 0, 'Only transfer-owned sessions carry intercepted requests');
    const {browserContextId} = await cdp.send('Target.createBrowserContext', {disposeOnDetach: false});
    let contextLive = true;
    const privateContext = manager.context(browserContextId, () => contextLive);
    const privateRequest = resourceRequester(() => manager.open(privateContext), url => {if (new URL(url).origin !== origin) throw new Error('Generated private destination refused');});
    assert.equal(await (await privateRequest(origin + '/private-seed')).text(), 'private seed');
    assert.equal(await (await privateRequest(origin + '/private-file')).text(), 'private bytes');
    const held = await manager.open(privateContext);
    const {targetInfo: heldInfo} = await held.send('Target.getTargetInfo');
    assert.equal(heldInfo.browserContextId, browserContextId);
    await held.send('Page.navigate', {url: origin + '/private-file'});
    const heldClose = new Promise<void>(resolve => held.onClose(resolve));
    contextLive = false; await manager.disposeContext(privateContext); await heldClose;
    await assert.rejects(async () => held.send('Page.enable'), /closed/);
    await assert.rejects(manager.open(privateContext), /closed/);
    for (let i = 0; ; i++) {
      const targets = (await cdp.send('Target.getTargets')).targetInfos;
      if (!targets.some((t: any) => t.targetId === heldInfo.targetId)) break;
      assert(i < 100, 'The exact private helper must disappear before context disposal'); await tick();
    }
    await cdp.send('Target.disposeBrowserContext', {browserContextId});
    assert(privateCookies >= 1);
    const a = await request(origin + '/file'), b = await request(origin + '/file');
    await assert.rejects(manager.open(), /Too many/); await Promise.all([a.body!.cancel(), b.body!.cancel()]);
    await Promise.all([...handled]);
    const after = (await cdp.send('Target.getTargets')).targetInfos.filter((t: any) => t.type === 'page');
    assert.equal(after.length, before + 1, 'Hidden transfer targets are gone; only the new normal page remains');
    assert.equal(await page.evaluate('document.title'), 'Generated normal tab', 'The user document is unchanged');
    assert.equal(cookies, 3); assert.equal(unownedFetchEvents, 0);
    const interrupted = await request(origin + '/file'); manager.shutdown();
    await assert.rejects(interrupted.arrayBuffer(), /browser has closed/);
    cdp.close(); assert.equal(fatal, 0);
  } catch (error) {console.log(JSON.stringify({events, targets: (await cdp.send('Target.getTargets')).targetInfos.map((t: any) => ({id: t.targetId, type: t.type, url: t.url})), normal: [...normal], failure: failure?.message})); throw error;}
  finally {for (const fn of off) fn(); manager.shutdown();}
});
assert.notEqual(result, null, 'Real Chromium required');
console.log('PASS real managed resource targets: automatic attachment races, normal-tab separation, exact session ownership, shared generated cookies, bounded admission, cancellation cleanup and browser-loss body rejection.');
