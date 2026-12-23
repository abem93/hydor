// A live usage reply has the internal plan id, not its display name from initialize.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { keychainService, resetReads } from './claudeResets.ts';
import type { AgentUsage } from '../../shared/types.ts';
import { ClaudeControl, claudeFamily, claudeSignedOut, claudeUsage, CodexControl, limitHolds, mergeCodexSnapshot, newerUsage, pastItsReset } from './control.ts';

const raw = { subscription_type: 'max', rate_limits: { five_hour: { utilization: 21 } } };
const init = { account: { email: 'work@example.com', subscriptionType: 'Claude Ultra' } };
assert.equal(claudeUsage(raw, init).account?.plan, 'Claude Ultra');
assert.equal(claudeUsage(raw, null).account?.plan, 'max');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-usage-metadata-'));
const originalFetch = globalThis.fetch;
// A stand-in sign-in keeps reset reads from renewing through the metadata probe.
fs.writeFileSync(path.join(dir, '.credentials.json'), JSON.stringify({ claudeAiOauth: { accessToken: 'test-only' } }));
globalThis.fetch = async () => new Response('{}', { status: 200 });
try {
  const control = new ClaudeControl({ CLAUDE_CONFIG_DIR: dir });
  // Stub only the CLI boundary; no account, network or model turn is needed.
  const internals = control as any;
  let probes = 0;
  let providerInit = { account: { ...init.account } };
  const probe = async () => {
    probes++;
    return { init: providerInit, usage: { ...raw, rate_limits: { five_hour: { utilization: 99 } } } };
  };
  internals.probe = probe;
  const live = async () => raw;
  let report = await control.usage(live);
  assert.equal(report.account?.plan, 'Claude Ultra', 'live usage loads the display name even before models are read');
  assert.equal(report.account?.email, 'work@example.com');
  assert.equal(report.windows[0].usedPercent, 21, 'keep the fresh live numbers');
  assert.equal(probes, 1);
  await control.usage(live);
  assert.equal(probes, 1, 'reuse account metadata rather than probing on each live update');
  providerInit = { account: { ...init.account, subscriptionType: 'Claude Pro' } };
  internals.initCache.at = Date.now() - 61 * 60_000;
  report = await control.usage(live);
  assert.equal(probes, 2, 'refresh old metadata even while live usage is available');
  assert.equal(report.account?.plan, 'Claude Pro', 'a provider plan change replaces the cached display name');
  assert.equal(report.windows[0].usedPercent, 21, 'metadata refresh keeps current live usage');
  control.restart();
  await control.usage(live);
  assert.equal(probes, 3, 'reload metadata after a CLI restart');
  internals.initCache.at = Date.now() - 61 * 60_000;
  internals.probe = async () => ({ init: null, usage: null });
  report = await control.usage(live);
  assert.equal(report.account?.plan, 'Claude Pro', 'a temporary probe failure keeps the last known display name');
  providerInit = { account: { ...init.account, subscriptionType: 'Claude Ultra' } };
  internals.probe = probe;
  report = await control.usage(live);
  assert.equal(report.account?.plan, 'Claude Ultra', 'retry expired metadata on the next read after a failure');
  assert.equal(probes, 4);
  internals.initCache = null;
  internals.probe = async () => ({ init: null, usage: null });
  report = await control.usage(live);
  assert.equal(report.ok, true, 'a failed metadata probe does not discard live usage');
  assert.equal(report.windows[0].usedPercent, 21);
  console.log('Claude live usage account metadata passed');
} finally {
  globalThis.fetch = originalFetch;
  fs.rmSync(dir, { recursive: true, force: true });
}

// On a Mac, Claude Code keeps its sign-in in the login Keychain, under a name it makes from the config folder.
{
  const env = { dir: process.env.CLAUDE_CONFIG_DIR, store: process.env.CLAUDE_SECURESTORAGE_CONFIG_DIR };
  delete process.env.CLAUDE_CONFIG_DIR;
  delete process.env.CLAUDE_SECURESTORAGE_CONFIG_DIR;
  try {
    assert.equal(keychainService(), 'Claude Code-credentials', 'the default folder: no suffix');
    assert.equal(keychainService('/Users/me/.hydor/accounts/claude-ab12cd34'), 'Claude Code-credentials-bc8fbd49', 'an added account: its folder’s hash');
    process.env.CLAUDE_CONFIG_DIR = '/Users/me/.hydor/accounts/claude-ab12cd34';
    assert.equal(keychainService(), 'Claude Code-credentials-bc8fbd49', 'CLAUDE_CONFIG_DIR for the default account too');
  } finally {
    if (env.dir === undefined) delete process.env.CLAUDE_CONFIG_DIR;
    else process.env.CLAUDE_CONFIG_DIR = env.dir;
    if (env.store !== undefined) process.env.CLAUDE_SECURESTORAGE_CONFIG_DIR = env.store;
  }
}

// Limit resets: read seldom (Anthropic refuses reads that come too often), kept through a refused read, a sign-in that
// did not renew in time and a restart; a Codex limits read that failed keeps the last ones too.
{
  const dir2 = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-usage-resets-'));
  const creds = (expiresAt?: number) => fs.writeFileSync(path.join(dir2, '.credentials.json'), JSON.stringify({ claudeAiOauth: { accessToken: 'test-only', expiresAt } }));
  creds();
  fs.writeFileSync(path.join(dir2, '.claude.json'), JSON.stringify({ oauthAccount: { organizationUuid: '0b5c4f4e-8a3c-4c1e-9d7e-3f2a1b0c9d8e' } }));
  const grants = [
    { id: 'full-reset-2611', label: 'One full limit reset', resets_left: 1, usable_now: true },
    { id: 'launch-fable', label: 'One Fable reset', resets_left: 2, usable_now: true },
  ];
  let reads = 0;
  let refuse = false;
  globalThis.fetch = (async (url: string, init?: RequestInit) => {
    if (init?.method === 'POST') return new Response(JSON.stringify({ result: 'reset' }), { status: 200 });
    reads++;
    if (refuse) return new Response(JSON.stringify({ error: { type: 'rate_limit_error' } }), { status: 429 });
    return new Response(JSON.stringify({ cedar_ember: { grants } }), { status: 200 });
  }) as typeof fetch;
  const ids = (u: { resetCredits?: { items: { id: string }[] } | null }) => u.resetCredits?.items.map((r) => r.id);
  try {
    const control = new ClaudeControl({ CLAUDE_CONFIG_DIR: dir2 });
    (control as any).probe = async () => ({ init, usage: raw });
    let report = await control.usage();
    assert.deepEqual(ids(report), ['full-reset-2611', 'launch-fable'], 'the resets are read');
    report = await control.usage();
    assert.equal(reads, 1, 'not again within ten minutes');
    assert.deepEqual(ids(report), ['full-reset-2611', 'launch-fable']);

    // Due again, and refused: the last ones stand, and the next read waits (longer each time).
    (control as any).resetsNext = 0;
    refuse = true;
    report = await control.usage();
    assert.equal(reads, 2);
    assert.deepEqual(ids(report), ['full-reset-2611', 'launch-fable'], 'a refused read (HTTP 429) keeps the resets from the last one');
    await control.usage();
    assert.equal(reads, 2, 'and the next read waits');
    assert.equal((control as any).resetsWait, 2 * resetReads.every, 'longer after each refusal');

    // A sign-in that did not renew in time: the same.
    refuse = false;
    (control as any).resetsNext = 0;
    creds(Date.now() - 1000);
    report = await control.usage();
    assert.deepEqual(ids(report), ['full-reset-2611', 'launch-fable'], 'a sign-in that did not renew keeps them too');
    creds();

    // After a restart, refused at once: the ones kept on disk show.
    const again = new ClaudeControl({ CLAUDE_CONFIG_DIR: dir2 });
    (again as any).probe = async () => ({ init, usage: raw });
    refuse = true;
    report = await again.usage();
    assert.deepEqual(ids(report), ['full-reset-2611', 'launch-fable'], 'a restart shows the resets kept from before');

    // Using one takes it off the list at once, and the next usage read asks again.
    refuse = false;
    const used = await again.useReset('launch-fable');
    assert.equal(used.outcome, 'reset');
    assert.equal(again.lastUsage?.resetCredits?.items.find((r) => r.id === 'launch-fable')?.left, 1, 'one use of it left');
    assert.equal(again.lastUsage?.resetCredits?.available, 2);
    await again.useReset('full-reset-2611');
    assert.deepEqual(ids(again.lastUsage!), ['launch-fable'], 'a reset used up leaves the list');
    const before = reads;
    await again.usage();
    assert.equal(reads, before + 1, 'read again after a reset is used');

    const codex = new CodexControl();
    let fail = false;
    const limits = {
      rateLimits: { limitId: 'codex', primary: { usedPercent: 40, windowDurationMins: 300, resetsAt: 1_900_000_000 } },
      rateLimitResetCredits: { availableCount: 1, credits: [{ id: 'c1', title: 'Limit reset', status: 'available' }] },
    };
    (codex as any).call = async (method: string) => {
      if (method === 'account/read') return { account: { email: 'me@example.com', planType: 'plus', type: 'chatgpt' } };
      if (method === 'account/rateLimits/read') {
        if (fail) throw new Error('network');
        return limits;
      }
      return null;
    };
    let cx = await codex.usage();
    assert.equal(cx.resetCredits?.available, 1);
    assert.equal(cx.windows.length, 1);
    fail = true;
    cx = await codex.usage();
    assert.equal(cx.resetCredits?.available, 1, 'a failed limits read keeps the last resets');
    assert.equal(cx.windows[0]?.usedPercent, 40, 'and the last limits, rather than none');
    console.log('Limit resets: read seldom, kept through refusals and restarts passed');
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(dir2, { recursive: true, force: true });
  }
}

// A limit the last read of the resets found is held only while it can be true: until its window resets, or until the next read is due, never past a refused read.
{
  const dir3 = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-usage-hold-'));
  fs.writeFileSync(path.join(dir3, '.credentials.json'), JSON.stringify({ claudeAiOauth: { accessToken: 'test-only' } }));
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  let atLimit = true;
  let refuse = false;
  let reads = 0;
  globalThis.fetch = (async () => {
    reads++;
    if (refuse) return new Response('{}', { status: 429 });
    return new Response(JSON.stringify({ cedar_ember: { at_limit: atLimit, grants: [] } }), { status: 200 });
  }) as typeof fetch;
  const savedEvery = resetReads.every;
  try {
    const control = new ClaudeControl({ CLAUDE_CONFIG_DIR: dir3 });
    let five: { utilization: number; resets_at: string } = { utilization: 100, resets_at: new Date(Date.now() + 300).toISOString() };
    (control as any).probe = async () => ({ init, usage: { rate_limits: { five_hour: five } } });

    // 1. The window is full and the resets say at limit: the report shows that limit.
    let report = await control.usage();
    assert.equal(report.limited?.label, report.windows[0].label, 'a full window is the limit shown');

    // 2. Its reset time has passed and the window is back to 3%: the hold ends, and it does not come back on the next report.
    await sleep(350);
    five = { utilization: 3, resets_at: new Date(Date.now() + 5 * 3600_000).toISOString() };
    report = await control.usage();
    assert.equal(report.limited, null, 'a hold ends when its window has reset');
    report = await control.usage();
    assert.equal(report.limited, null, 'and no bare "Usage limit" comes back from the next report');
    assert.equal(reads, 1, 'the resets were not read again');

    // 3. A read that is due again still says at limit, with no known window: the hold lasts until the next read.
    resetReads.every = 300;
    (control as any).resetsNext = 0;
    report = await control.usage();
    assert.deepEqual(report.limited, { label: 'Usage limit', resetsAt: null }, 'at limit with no window known: held until the next read');
    report = await control.usage();
    assert.deepEqual(report.limited, { label: 'Usage limit', resetsAt: null }, 'still held on a report at once');

    // 4. The next read is due after the hold, and is refused: the hold does not last beyond its time.
    await sleep(350);
    refuse = true;
    report = await control.usage();
    assert.equal(report.limited, null, 'a refused read does not keep the hold longer');

    // 5. A live refusal for a weekly limit (one hour) holds through a lagging usage() read even before resetsNext elapses,
    //    and also holds through a resets read that says at limit with no window shown.
    refuse = false;
    const at = Math.floor(Date.now() / 1000) + 3600;
    const live = control.applyRateLimit({ status: 'rejected', rateLimitType: 'seven_day', resetsAt: at });
    (control as any).resetsNext = Date.now() + 600_000;
    report = await control.usage();
    assert.deepEqual(report.limited, live!.limited, 'a lagging usage() read before resetsNext does not wipe the live refusal');
    (control as any).resetsNext = 0;
    report = await control.usage();
    assert.deepEqual(report.limited, live!.limited, 'the live refusal is what is held');
    assert.equal(report.limited?.resetsAt, at * 1000, 'until its reset time');
    report = await control.usage();
    assert.deepEqual(report.limited, live!.limited, 'and still held on the next report');

    // 5b. An allowed rate-limit event clears a held live refusal for that scope.
    const allowed = control.applyRateLimit({ status: 'allowed', rateLimitType: 'seven_day' });
    assert.equal(allowed?.limited, null, 'an allowed event clears the limit');
    (control as any).resetsNext = Date.now() + 600_000;
    report = await control.usage();
    assert.equal(report.limited, null, 'and the hold does not come back after an allowed event');

    // 5c. A live refusal arriving before the first usage() read (usageCache null) is preserved once usage() runs.
    const fresh = new ClaudeControl({ CLAUDE_CONFIG_DIR: dir3 });
    (fresh as any).probe = async () => ({ init, usage: { rate_limits: { five_hour: five } } });
    (fresh as any).resetsNext = Date.now() + 600_000;
    assert.equal(fresh.applyRateLimit({ status: 'rejected', rateLimitType: 'five_hour', resetsAt: at }), null, 'still returns null so caller fetches full usage');
    const first = await fresh.usage();
    assert.equal(first.limited?.resetsAt, at * 1000, 'the first usage() read preserves the rejected limit');

    // 6. The resets no longer say at limit: the hold is gone.
    control.applyRateLimit({ status: 'rejected', rateLimitType: 'seven_day', resetsAt: at });
    atLimit = false;
    (control as any).resetsNext = 0;
    report = await control.usage();
    assert.equal(report.limited, null, 'not at limit any more, so nothing is held');
    console.log('Limit held from the resets read only while it can be true passed');
  } finally {
    resetReads.every = savedEvery;
    globalThis.fetch = originalFetch;
    fs.rmSync(dir3, { recursive: true, force: true });
  }
}

// A limit of one model alone (Weekly · Fable only) names its model, and holds back only the sessions on it.
{
  const T1 = Date.parse('2026-12-01T00:00:00Z');
  const T2 = Date.parse('2026-12-03T00:00:00Z');
  const limit = (kind: string, percent: number, resets: number, model?: string) => ({
    kind,
    group: kind === 'session' ? 'session' : 'weekly',
    percent,
    resets_at: new Date(resets).toISOString(),
    ...(model ? { scope: { model: { display_name: model } } } : {}),
  });
  const read = (...limits: object[]) => claudeUsage({ rate_limits: { limits } }, init);

  let u = read(limit('weekly_all', 40, T1), limit('weekly_scoped', 100, T2, 'Fable'));
  const fable = u.windows.find((w) => w.id === 'weekly_fable');
  assert.equal(fable?.model, 'fable', 'a window of one model names its family');
  assert.equal(fable?.label, 'Weekly · Fable only');
  assert.equal(u.windows.find((w) => w.id === 'weekly_all')?.model, undefined, 'a window of the whole account names none');
  assert.deepEqual(u.limited, { label: 'Weekly · Fable only', resetsAt: T2, model: 'fable' }, 'only the model’s window is full: its limit says which model');

  u = read(limit('weekly_all', 100, T1), limit('weekly_scoped', 100, T2, 'Fable'));
  assert.deepEqual(u.limited, { label: 'Weekly · all models', resetsAt: T1 }, 'both full: the whole account’s limit, with no model, even when the model’s lifts later');

  u = read(limit('weekly_all', 30, T1), limit('weekly_scoped', 50, T2, 'Fable'));
  assert.equal(u.limited, null);

  // The older form of the report.
  u = claudeUsage({ rate_limits: { seven_day: { utilization: 10 }, seven_day_opus: { utilization: 100, resets_at: new Date(T1).toISOString() }, seven_day_sonnet: { utilization: 5 } } }, init);
  assert.equal(u.windows.find((w) => w.id === 'weekly_opus')?.model, 'opus');
  assert.equal(u.windows.find((w) => w.id === 'weekly_sonnet')?.model, 'sonnet');
  assert.equal(u.windows.find((w) => w.id === 'weekly_all')?.model, undefined);
  assert.deepEqual(u.limited, { label: 'Weekly · Opus only', resetsAt: T1, model: 'opus' });

  for (const [model, family] of [
    ['claude-fable-5-2', 'fable'],
    ['fable', 'fable'],
    ['fable[1m]', 'fable'],
    ['Fable 5.2', 'fable'],
    ['claude-3-5-sonnet-20241022', 'sonnet'],
    ['claude-opus-4-1', 'opus'],
    ['opusplan', null], // Opus to plan, Sonnet otherwise: not one model
    ['default', null],
    ['', null],
    [null, null],
    [undefined, null],
  ] as const) {
    assert.equal(claudeFamily(model), family, `family of ${JSON.stringify(model)}`);
  }

  assert.equal(limitHolds(undefined, 'fable'), true, 'a limit of the whole account holds every model');
  assert.equal(limitHolds('', 'fable'), true);
  assert.equal(limitHolds(null, null), true);
  assert.equal(limitHolds('fable', null), true, 'a session whose model is not known is held by every limit');
  assert.equal(limitHolds('fable', 'fable'), true);
  assert.equal(limitHolds('opus', 'opus'), true);
  assert.equal(limitHolds('opus', 'opusplan'), true, 'opusplan runs Opus');
  assert.equal(limitHolds('fable', 'sonnet'), false, 'a limit of another model alone does not');
  console.log('Limits of one model alone passed');
}

// A live rejection: a model the plan does not include is no limit; a weekly limit of one model names it.
{
  const dirs: string[] = [];
  const scratch = (name: string) => (dirs.push(fs.mkdtempSync(path.join(os.tmpdir(), name))), dirs[dirs.length - 1]);
  const control = new ClaudeControl({ CLAUDE_CONFIG_DIR: scratch('hydor-usage-model-') });
  const c = control as any;
  const cached = () => claudeUsage({ rate_limits: { five_hour: { utilization: 20 }, seven_day: { utilization: 30 } } }, init);
  c.usageCache = cached();
  const before = c.usageCache;
  const same = control.applyRateLimit({ status: 'rejected', errorCode: 'credits_required', rateLimitType: 'seven_day' });
  assert.equal(same, before, 'the cached report comes back unchanged');
  assert.ok(!same?.limited, 'a model the plan does not include is no limit of the account');

  const at = Math.floor(Date.now() / 1000) + 3600;
  const opus = control.applyRateLimit({ status: 'rejected', rateLimitType: 'seven_day_opus', resetsAt: at });
  assert.equal(opus?.limited?.model, 'opus');
  assert.equal(opus?.limited?.resetsAt, at * 1000);
  const whole = control.applyRateLimit({ status: 'rejected', rateLimitType: 'seven_day', resetsAt: at });
  assert.equal(whole?.limited?.model, undefined, 'a limit of the whole account names no model');

  // Refused models: remembered for a day, until the plan or extra usage changes, and not across a sign-out.
  const refuse = (usage: object | null) => {
    const k = new ClaudeControl({ CLAUDE_CONFIG_DIR: scratch('hydor-usage-refused-') });
    (k as any).usageCache = usage;
    return k;
  };
  const withPlan = (plan: string, extra = false) => ({ ...cached(), account: { plan }, extra: { enabled: extra } });
  const day = 24 * 60 * 60_000;

  let k = refuse(withPlan('Pro'));
  assert.equal(k.refuses('fable'), false, 'nothing refused yet');
  k.noteRefused('fable');
  assert.equal(k.refuses('fable'), true);
  assert.equal(k.refuses('sonnet'), false, 'only the family it turned away');
  assert.equal(k.refuses(null), false);
  assert.equal(k.refuses(undefined), false);

  k.noteRefused('opus', Date.now() - day - 60_000);
  assert.equal(k.refuses('opus'), false, 'a refusal older than a day is not kept');

  k = refuse(withPlan('Pro'));
  k.noteRefused('fable', Date.now() - 1000);
  k.noteRefused('fable', Date.now() - 5000);
  assert.equal((k as any).refused.get('fable').at >= Date.now() - 1500, true, 'an older one does not replace the one kept');

  k = refuse(withPlan('Pro'));
  k.noteRefused('fable', Date.now() - day + 60_000);
  assert.equal(k.refuses('fable'), true, 'still within the day');
  (k as any).refused.get('fable').at = Date.now() - day - 1;
  assert.equal(k.refuses('fable'), false, 'after a day it is forgotten');
  assert.equal((k as any).refused.has('fable'), false);

  k = refuse(withPlan('Pro'));
  k.noteRefused('fable');
  (k as any).usageCache = withPlan('Max');
  assert.equal(k.refuses('fable'), false, 'a plan that changed since may include it now');
  (k as any).usageCache = withPlan('Pro');
  assert.equal(k.refuses('fable'), false, 'and it stays forgotten');

  k = refuse(withPlan('Pro', false));
  k.noteRefused('fable');
  (k as any).usageCache = withPlan('Pro', true);
  assert.equal(k.refuses('fable'), false, 'extra usage turned on since: it may take the model now');

  k = refuse(withPlan('Pro', true));
  k.noteRefused('fable');
  (k as any).usageCache = withPlan('Pro', true);
  assert.equal(k.refuses('fable'), true, 'extra usage that was on already changes nothing');

  k = refuse(null);
  k.noteRefused('fable');
  assert.equal(k.refuses('fable'), true, 'with no usage read, the refusal stands');
  for (const d of dirs) fs.rmSync(d, { recursive: true, force: true });
  console.log('Models the plan does not include passed');
}

// pastItsReset: a reading that said a limit holds until a time that has come since it was taken is read again.
{
  const T = Date.now();
  const at = (ago: number) => T - ago;
  const reading = (fetchedAgo: number, limited: AgentUsage['limited'], windows: AgentUsage['windows'] = []): AgentUsage => ({
    agent: 'claude',
    ok: true,
    fetchedAt: at(fetchedAgo),
    windows,
    limited,
  });
  const full = (resetsAgo: number | null, usedPercent = 100) => ({ id: 'w', label: 'Weekly', usedPercent, resetsAt: resetsAgo === null ? null : at(resetsAgo) });
  assert.equal(pastItsReset(reading(30_000, { label: 'x', resetsAt: at(10_000) }), T), true, 'a limit reset 10 s ago, read 30 s ago');
  assert.equal(pastItsReset(reading(30_000, { label: 'x', resetsAt: T + 10 * 60_000 }), T), false, 'a limit that resets in 10 min');
  assert.equal(pastItsReset(reading(10_000, { label: 'x', resetsAt: at(60_000) }), T), false, 'read after its reset time: it already knows');
  assert.equal(pastItsReset(reading(30_000, null, [full(10_000)]), T), true, 'a window at 100% reset 10 s ago');
  assert.equal(pastItsReset(reading(30_000, null, [full(10_000, 80)]), T), false, 'a window at 80% is not a limit');
  assert.equal(pastItsReset(reading(30_000, null), T), false, 'no limit and no windows');
  console.log('Usage readings past their reset are read again passed');
}

// newerUsage: of two readings of one account, the one taken later.
{
  const mk = (fetchedAt: number): AgentUsage => ({ agent: 'codex', ok: true, fetchedAt, windows: [], limited: null });
  const older = mk(1_000);
  const newer = mk(2_000);
  assert.equal(newerUsage(older, newer), newer);
  assert.equal(newerUsage(newer, older), newer, 'the newer one whichever comes first');
  const same = mk(1_500);
  const twin = mk(1_500);
  assert.equal(newerUsage(same, twin), same, 'equal times give the first');
  assert.equal(newerUsage(null, newer), newer, 'a missing one gives the other');
  assert.equal(newerUsage(undefined, older), older);
  assert.equal(newerUsage(older, null), older);
  assert.equal(newerUsage(null, undefined), null, 'both missing gives null');
  assert.equal(newerUsage(undefined, null), null);
  console.log('Newer usage reading passed');
}

// A signed-out Claude Code has no limits at all, which must not read as none used (sessions were sent there).
{
  const outRaw = { subscription_type: null, rate_limits_available: false, rate_limits: null };
  const outInit = { account: { tokenSource: 'none', apiProvider: 'firstParty' } };
  assert.equal(claudeSignedOut(outRaw, outInit), true);
  assert.equal(claudeSignedOut(outRaw, null), false);
  const out = claudeUsage(outRaw, outInit);
  assert.equal(out.ok, false, 'no sign-in is not a reading of 0 % used');
  assert.equal(out.signedOut, true);
  assert.equal(out.error, 'Not signed in');
  assert.deepEqual(out.windows, []);
  assert.ok(!out.limited, 'no limit either');
  for (const [why, account] of [
    ['an API key', { ...outInit.account, apiKeySource: 'ANTHROPIC_API_KEY' }],
    ['a token in the environment', { ...outInit.account, tokenSource: 'CLAUDE_CODE_OAUTH_TOKEN' }],
    ['another provider (Bedrock)', { ...outInit.account, apiProvider: 'bedrock' }],
    ['an email', { ...outInit.account, email: 'me@example.com' }],
  ] as const) {
    const u = claudeUsage(outRaw, { account });
    assert.equal(u.ok, true, `signed in with ${why}`);
    assert.ok(!u.signedOut, why);
  }
  const live = claudeUsage({ ...outRaw, subscription_type: 'max' }, outInit);
  assert.equal(live.ok, true, 'a plan in the live usage outranks the older initialize that said none');
  assert.ok(!live.signedOut);
  assert.equal(claudeUsage({ ...outRaw, rate_limits_available: true }, outInit).ok, true, 'rate limits available means a plan');
  assert.equal(claudeUsage(outRaw, null).ok, true, 'without the initialize answer nothing says signed out');
  assert.equal(claudeUsage(outRaw, { account: { ...outInit.account, apiKeySource: 'none' } }).signedOut, true, 'an API key source of "none" is no key');
  console.log('Claude Code signed out, from its usage and initialize passed');
}

// ClaudeControl: what its readings say of the sign-in, and what follows.
{
  const dirs: string[] = [];
  const scratch = () => (dirs.push(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-usage-signin-'))), dirs[dirs.length - 1]);
  const saved = globalThis.fetch;
  // No network: the limit resets are not read (their next read is never due).
  globalThis.fetch = (async () => {
    throw new Error('no network in this test');
  }) as typeof fetch;
  const outInit = { account: { tokenSource: 'none', apiProvider: 'firstParty' } };
  const outUsage = { subscription_type: null, rate_limits_available: false, rate_limits: null };
  const inInit = { account: { email: 'me@example.com', subscriptionType: 'Claude Max', tokenSource: 'claude.ai' } };
  const inUsage = { subscription_type: 'max', rate_limits: { five_hour: { utilization: 30 } } };
  try {
    const make = (init: object | null, usage: object | null) => {
      const k = new ClaudeControl({ CLAUDE_CONFIG_DIR: scratch() });
      const c = k as any;
      c.resetsNext = Infinity;
      const state = { init, usage, probes: 0 };
      c.probe = async () => (state.probes++, { init: state.init, usage: state.usage });
      const heard: [boolean, string | undefined][] = [];
      k.on('signin', (ok: boolean, email?: string) => heard.push([ok, email]));
      return { k, c, state, heard };
    };

    // A signed-out reading is kept, tells the sign-in is gone, and then signed in it tells it is back, with the email.
    let t = make(outInit, outUsage);
    let u = await t.k.usage();
    assert.equal(u.signedOut, true);
    assert.equal(t.k.lastUsage?.signedOut, true, 'kept as the last reading');
    assert.deepEqual(t.heard, [[false, undefined]], 'signed out is heard');
    t.state.init = inInit;
    t.state.usage = inUsage;
    t.c.initCache.at = 0; // old metadata is read again
    u = await t.k.usage();
    assert.equal(u.ok, true);
    assert.equal(u.account?.email, 'me@example.com');
    assert.deepEqual(t.heard, [[false, undefined], [true, 'me@example.com']], 'signed in again is heard, with the email');

    // A rate-limit event of an account read as signed out has nothing to apply to: the caller reads again.
    t = make(outInit, outUsage);
    await t.k.usage();
    assert.equal(t.k.applyRateLimit({ status: 'rejected', rateLimitType: 'seven_day', resetsAt: Math.floor(Date.now() / 1000) + 3600 }), null);
    assert.equal(t.k.lastUsage?.signedOut, true, 'and the reading is left as it was');
    // Signed in, the same event is applied.
    t = make(inInit, inUsage);
    await t.k.usage();
    assert.ok(t.k.applyRateLimit({ status: 'rejected', rateLimitType: 'seven_day', resetsAt: Math.floor(Date.now() / 1000) + 3600 })?.limited);

    // A live reading that says a plan while what was read of the account said none (it was signed in since): read again.
    t = make(outInit, outUsage);
    await t.k.usage();
    assert.equal(t.state.probes, 1);
    t.state.init = inInit;
    t.state.usage = inUsage;
    u = await t.k.usage(async () => inUsage);
    assert.equal(t.state.probes, 2, 'a live plan against an account read as having none probes again');
    assert.equal(u.ok, true);
    assert.equal(u.account?.plan, 'Claude Max', 'and takes the plan from the new answer');
    await t.k.usage(async () => inUsage);
    assert.equal(t.state.probes, 2, 'not again once they agree');

    // The other way round: signed out since (the live reading has no plan, the cached answer had one).
    t = make(inInit, inUsage);
    await t.k.usage();
    assert.equal(t.state.probes, 1);
    t.state.init = outInit;
    t.state.usage = outUsage;
    u = await t.k.usage(async () => outUsage);
    assert.equal(t.state.probes, 2, 'a live reading with no plan against an account read as signed in probes again');
    assert.equal(u.signedOut, true);
    assert.deepEqual(t.heard.at(-1), [false, undefined]);

    // The email of the sign-in before stays on the signed-out reading, to name the account by; its resets and limit do not.
    t = make(inInit, inUsage);
    await t.k.usage();
    t.c.usageCache.resetCredits = { available: 1, items: [{ id: 'r', title: 't', left: 1 }] };
    t.c.limitHold = { limited: { label: 'Usage limit', resetsAt: Date.now() + 3600_000 }, until: Date.now() + 3600_000 };
    t.state.init = outInit;
    t.state.usage = outUsage;
    t.c.initCache.at = 0;
    u = await t.k.usage();
    assert.equal(u.signedOut, true);
    assert.equal(u.account?.email, 'me@example.com', 'its email stays');
    assert.ok(!u.resetCredits, 'what the sign-in before had does not');
    assert.ok(!u.limited, 'nor a limit held for it');
    assert.equal(t.c.limitHold, null);

    // models() reads the sign-in too (its probe's usage is a reading).
    t = make(outInit, outUsage);
    await t.k.models();
    assert.equal(t.k.lastUsage?.signedOut, true, 'a probe for the models notes the sign-out as well');
    assert.deepEqual(t.heard, [[false, undefined]]);

    console.log('Claude Code control: sign-in from its readings passed');
  } finally {
    globalThis.fetch = saved;
    for (const d of dirs) fs.rmSync(d, { recursive: true, force: true });
  }
}

// Codex can report a plan change in limits before its saved sign-in catches up.
{
  const codex = new CodexControl();
  const account = { email: 'me@example.com', planType: 'prolite', type: 'chatgpt' };
  let limits: object | null = { rateLimits: { planType: 'unknown' } };
  (codex as any).call = async (method: string) => {
    if (method === 'account/read') return { account };
    if (method === 'account/rateLimits/read') {
      if (!limits) throw new Error('network');
      return limits;
    }
    return null;
  };
  assert.equal((await codex.usage()).account?.plan, 'prolite', 'unknown plan falls back to the sign-in');
  limits = { rateLimits: { planType: 'pro' }, rateLimitsByLimitId: { codex: { limitId: 'codex' } } };
  const upgraded = await codex.usage();
  assert.equal(upgraded.account?.plan, 'pro', 'limits override the stale sign-in');
  assert.equal((await codex.account()).plan, 'pro', 'Settings agrees with Usage');
  limits = null;
  assert.equal((await codex.usage()).account?.plan, 'pro', 'a failed read keeps the last plan');
  account.planType = 'plus';
  assert.equal((await codex.account()).plan, 'plus', 'a changed sign-in supersedes the cached plan');
  account.planType = 'prolite';
  account.email = 'other@example.com';
  assert.equal((await codex.usage()).account?.plan, 'prolite', 'another account uses its own plan');

  const merged = mergeCodexSnapshot(upgraded, { limitId: 'codex', planType: 'plus' });
  assert.equal(merged?.account?.plan, 'plus', 'a live snapshot can lower the plan too');
  assert.equal(upgraded.account?.plan, 'pro', 'snapshot merge leaves the previous report intact');
}

// CodexControl: no account is a signed-out reading, unless its model provider needs no sign-in.
{
  const answer: { account: { email?: string; planType?: string; type?: string } | null; requiresOpenaiAuth?: boolean } = { account: null, requiresOpenaiAuth: true };
  const limits = { rateLimits: { limitId: 'codex', primary: { usedPercent: 40, windowDurationMins: 300, resetsAt: 1_900_000_000 } } };
  const fake = () => {
    const codex = new CodexControl();
    (codex as any).call = async (method: string) => {
      if (method === 'account/read') return answer;
      if (method === 'account/rateLimits/read') return limits;
      return null;
    };
    const heard: [boolean, string | undefined][] = [];
    codex.on('signin', (ok: boolean, email?: string) => heard.push([ok, email]));
    return { codex, heard };
  };

  let { codex, heard } = fake();
  answer.account = null;
  answer.requiresOpenaiAuth = true;
  let u = await codex.usage();
  assert.equal(u.ok, false);
  assert.equal(u.signedOut, true);
  assert.equal(u.error, 'Not signed in');
  assert.deepEqual(u.windows, [], 'no limits read as none used');
  assert.equal(codex.lastUsage?.signedOut, true, 'kept as the last reading');
  assert.deepEqual(heard, [[false, undefined]]);

  ({ codex, heard } = fake());
  answer.requiresOpenaiAuth = false;
  u = await codex.usage();
  assert.equal(u.ok, true, 'a model provider of its own that asks for no sign-in works with none');
  assert.ok(!u.signedOut);
  assert.deepEqual(heard, [[true, undefined]]);

  ({ codex, heard } = fake());
  answer.account = { email: 'me@example.com', planType: 'plus', type: 'chatgpt' };
  answer.requiresOpenaiAuth = true;
  u = await codex.usage();
  assert.equal(u.ok, true);
  assert.equal(u.account?.email, 'me@example.com');
  assert.deepEqual(heard, [[true, 'me@example.com']]);

  // account() says the same, signed in and out; its email stays on the signed-out reading.
  ({ codex, heard } = fake());
  assert.equal((await codex.account()).loggedIn, true);
  assert.deepEqual(heard, [[true, 'me@example.com']]);
  await codex.usage();
  answer.account = null;
  assert.equal((await codex.account()).loggedIn, false);
  assert.deepEqual(heard.at(-1), [false, undefined]);
  u = await codex.usage();
  assert.equal(u.signedOut, true);
  assert.equal(u.account?.email, 'me@example.com', 'the email of the sign-in before names the account');
  assert.equal(codex.lastUsage?.signedOut, true);

  // Signed in from Codex's own sign-in flow: what was read while signed out is dropped.
  let offered = 'gpt-5.6-luna';
  (codex as any).call = async (method: string) => {
    assert.equal(method, 'model/list');
    return { data: [{ model: offered }] };
  };
  assert.equal((await codex.models())[0].value, offered);
  offered = 'gpt-6.2-sol';
  (codex as any).onNotification('account/login/completed', { success: true });
  assert.equal(codex.lastUsage, null);
  assert.equal((await codex.models())[0].value, offered, 'sign-in replaces the signed-out catalog');
  offered = 'gpt-6.3-astra';
  (codex as any).onNotification('account/updated', {});
  assert.equal((await codex.models())[0].value, offered, 'a changed account gets its own models');
  // A live rate-limit snapshot has nothing to merge into while signed out (null), as before any reading.
  const snap = { limitId: 'codex', primary: { usedPercent: 50, windowDurationMins: 300, resetsAt: 1_900_000_000 } };
  assert.equal(mergeCodexSnapshot({ agent: 'codex', ok: false, signedOut: true, error: 'Not signed in', fetchedAt: 1, windows: [] }, snap), null);
  assert.equal(mergeCodexSnapshot(null, snap), null);
  assert.ok(mergeCodexSnapshot({ agent: 'codex', ok: true, fetchedAt: 1, windows: [] }, snap), 'a signed-in reading takes it');
  console.log('Codex signed out, from its account passed');
}
