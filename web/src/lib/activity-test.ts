// Script test for what a session shows as its activity (activity.ts): a lead whose subagents still run is working,
// not done, also when its own process has stopped, and it still takes messages. Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs web/src/lib/activity-test.ts && node dist/dev/activity-test.js
import assert from 'node:assert/strict';
import type { SessionSummary } from '@shared/types';
import { activityLabel, activityOf, backgroundLine, doingLabel, inBackground, isBusy, isWorking, leftWords, metricValue, ordinal, statusLine, type LinePiece } from './activity';

let n = 0;
const ses = (more: Partial<SessionSummary> = {}): SessionSummary => ({ key: `claude:${++n}`, agent: 'claude', id: String(n), title: 'S', stats: {} as SessionSummary['stats'], ...more });
const live = (status: string, more: Record<string, unknown> = {}) => ({ status, startedAt: 1, pendingApprovals: 0, ...more }) as unknown as SessionSummary['live'];
let passed = 0;
let total = 0;
const test = (name: string, fn: () => void) => {
  total++;
  try {
    fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}\n${(e as Error).stack}`);
    process.exitCode = 1;
  }
};

test('an idle lead with running child sessions is working, with a label that counts them', () => {
  const a = activityOf(ses({ live: live('idle'), helpers: 2 }));
  assert.equal(a?.helpers, 2);
  assert.equal(isBusy(a), false);
  assert.equal(inBackground(a), true);
  assert.equal(isWorking(a), true);
  assert.equal(activityLabel(a!), 'Working · 2 subagents running');
  assert.equal(backgroundLine(a!), 'Working · 2 subagents');
  assert.equal(activityLabel(activityOf(ses({ live: live('idle'), helpers: 1 }))!), 'Working · 1 subagent running');
});

test('a lead whose process has stopped between turns is still working while its children run', () => {
  for (const s of [ses({ live: null, helpers: 1 }), ses({ helpers: 1 }), ses({ live: live('exited'), helpers: 3 })]) {
    const a = activityOf(s);
    assert.equal(a?.kind, 'app');
    assert.equal(a?.status, 'idle');
    assert.equal(isWorking(a), true);
  }
  assert.equal(activityOf(ses({ live: null })), null);
  assert.equal(activityOf(ses({ live: null, helpers: 0 })), null);
});

test('automatic follow-ups bridge idle gaps, held messages and paused goals do not', () => {
  const queue = [{ id: 'm', text: 'Continue', at: 1 }];
  for (const extra of [{ queue }, { delivering: true }, { goal: { objective: 'Test', status: 'active' as const } }]) {
    assert.equal(statusLine(ses({ live: live('idle'), ...extra }))?.id, 'working');
  }
  assert.equal(statusLine(ses({ live: live('idle'), queue, queueHeld: true }))?.id, 'ready');
  assert.equal(statusLine(ses({ live: live('idle'), goal: { objective: 'Test', status: 'paused' } }))?.id, 'ready');
  assert.equal(isWorking(activityOf(ses({ live: null, delivering: true }))), true);
});

test('an idle live event waits for the session summary to confirm that work ended', () => {
  const s = ses({ live: live('idle'), workState: { kind: 'working' } });
  assert.equal(statusLine(s)?.id, 'working');
  assert.equal(statusLine({ ...s, workState: { kind: 'idle' } })?.id, 'ready');
});

test('an open command outliving its turn counts as background work', () => {
  const a = activityOf(ses({ live: live('idle', { openCommands: 1 }) }))!;
  assert.equal(isWorking(a), true);
  assert.equal(inBackground(a), true);
  assert.equal(activityLabel(a), 'Working · 1 background task running');
  assert.equal(isWorking(activityOf(ses({ live: live('exited', { openCommands: 1 }) }))!), false);
});

test('background tasks and child sessions together, and neither: an idle lead is ready', () => {
  const both = activityOf(ses({ live: live('idle', { backgroundTasks: [{}, {}] }), helpers: 1 }))!;
  assert.equal(activityLabel(both), 'Working · 1 subagent and 2 background tasks running');
  assert.equal(backgroundLine(both), 'Working · 1 subagent, 2 in background');
  const tasks = activityOf(ses({ live: live('idle', { backgroundTasks: [{}] }) }))!;
  assert.equal(activityLabel(tasks), 'Working · 1 background task running');
  assert.equal(backgroundLine(tasks), 'Working · 1 in background');
  const idle = activityOf(ses({ live: live('idle') }))!;
  assert.equal(isWorking(idle), false);
  assert.equal(activityLabel(idle), 'Running, idle');
});

test('the program’s own subagents (background tasks of kind agent) count as subagents, not as background tasks', () => {
  const agent = { kind: 'local_agent' };
  const cmd = { kind: 'local_bash' };
  // Only a program subagent: "1 subagent", no background task.
  const one = activityOf(ses({ live: live('idle', { backgroundTasks: [agent] }) }))!;
  assert.deepEqual([one.background, one.agents, one.helpers], [1, 1, 0]);
  assert.equal(inBackground(one), true);
  assert.equal(activityLabel(one), 'Working · 1 subagent running');
  assert.equal(backgroundLine(one), 'Working · 1 subagent');
  // With a command, and with a Hydor subagent too: 2 subagents (one of each) and 1 background task.
  const mixed = activityOf(ses({ live: live('idle', { backgroundTasks: [agent, cmd] }), helpers: 1 }))!;
  assert.deepEqual([mixed.background, mixed.agents, mixed.helpers], [2, 1, 1]);
  assert.equal(activityLabel(mixed), 'Working · 2 subagents and 1 background task running');
  assert.equal(backgroundLine(mixed), 'Working · 2 subagents, 1 in background');
  // Commands only are still background tasks.
  const cmds = activityOf(ses({ live: live('idle', { backgroundTasks: [cmd, cmd] }) }))!;
  assert.equal(cmds.agents, 0);
  assert.equal(activityLabel(cmds), 'Working · 2 background tasks running');
  // A session open in VS Code counts the same way; and a lead with only Hydor subagents has none of its own.
  const ext = activityOf(ses({ live: null, external: { status: 'idle', client: 'VS Code', pid: 1, backgroundTasks: [agent, agent] } as SessionSummary['external'] }))!;
  assert.deepEqual([ext.background, ext.agents], [2, 2]);
  assert.equal(activityLabel(ext), 'Working in VS Code · 2 subagents running');
  assert.equal(backgroundLine(ext), 'Working in VS Code · 2 subagents');
  assert.equal(activityOf(ses({ live: null, helpers: 2 }))!.agents, 0);
});

test('a lead working or waiting itself keeps that status; its helpers are only counted', () => {
  assert.equal(activityOf(ses({ live: live('working'), helpers: 2 }))?.status, 'working');
  const w = activityOf(ses({ live: live('waiting'), helpers: 2 }))!;
  assert.equal(w.status, 'waiting');
  assert.equal(inBackground(w), false);
  assert.equal(activityLabel(w), 'Waiting for you');
});

test('a session waiting for its project’s memory to be built is working, and says Building memory; asking, it needs you', () => {
  const b = activityOf(ses({ live: live('working', { memory: 'building' }) }))!;
  assert.equal(b.status, 'working');
  assert.equal(b.memory, true);
  assert.equal(isBusy(b), true);
  assert.equal(activityLabel(b), 'Building memory');
  const q = activityOf(ses({ live: live('waiting', { memory: 'asking' }) }))!;
  assert.equal(q.status, 'waiting');
  assert.equal(q.memory, undefined);
  assert.equal(activityLabel(q), 'Waiting for you');
  assert.equal(activityOf(ses({ live: live('working') }))?.memory, undefined, 'a session at work is just working');
  assert.equal(activityLabel(activityOf(ses({ live: live('working') }))!), 'Working');
});

test('jobs it started that wait or run (the `job` command, runs of Experiments) keep a session working, also once its process is gone', () => {
  // Between turns, its agent idle with no background task of its own: not Ready while its jobs run.
  const idle = activityOf(ses({ live: live('idle', { backgroundTasks: [] }), jobs: 2 }))!;
  assert.deepEqual([idle.status, idle.background, idle.agents], ['idle', 2, 0]);
  assert.equal(inBackground(idle), true);
  assert.equal(isWorking(idle), true);
  assert.equal(isBusy(idle), false, 'its turn is over: it takes messages');
  assert.equal(backgroundLine(idle), 'Working · 2 in background');
  assert.equal(activityLabel(idle), 'Working · 2 background tasks running');
  // Counted beside its own background tasks.
  const both = activityOf(ses({ live: live('idle', { backgroundTasks: [{ kind: 'local_bash' }] }), jobs: 1 }))!;
  assert.equal(both.background, 2);
  // Its process ended, or it never had one here (a detached job outlives it).
  for (const s of [ses({ live: null, jobs: 1 }), ses({ jobs: 1 }), ses({ live: live('exited'), jobs: 1 })]) {
    const a = activityOf(s)!;
    assert.deepEqual([a.kind, a.status, a.background], ['app', 'idle', 1]);
    assert.equal(isWorking(a), true);
  }
  // Open in VS Code or a terminal, idle there.
  const ext = activityOf(ses({ external: { status: 'idle', client: 'VS Code' } as SessionSummary['external'], jobs: 1 }))!;
  assert.equal(backgroundLine(ext), 'Working in VS Code · 1 in background');
  // None left: Ready again.
  assert.equal(activityOf(ses({ live: null, jobs: 0 })), null);
  assert.equal(isWorking(activityOf(ses({ live: live('idle'), jobs: 0 }))), false);
});

// ---- the status line

const words = (pieces: LinePiece[]) => pieces.map((p) => ('text' in p ? p.text : p.k === 'time' ? '<time>' : '<left>')).join(' | ');
const doing = (kind: string, detail?: string) => ({ kind, detail, since: 1 });

test('a running turn says what it does: the kind, the time, a few of its own words', () => {
  const l = statusLine(ses({ live: live('working', { turnStartedAt: 5, doing: doing('testing', 'npm run check') }) }))!;
  assert.equal(words(l.pieces), 'Testing | <time> | npm run check');
  assert.equal(l.icon, 'testing');
  assert.equal(l.tone, 'busy');
  assert.equal(l.id, 'doing:testing');
  assert.equal(l.title, 'Testing · npm run check');
  // The detail is the agent's: kept out of translation, and gone in a confidential session.
  assert.deepEqual(l.pieces.find((p) => p.k === 'own'), { k: 'own', text: 'npm run check', sep: true });
  const c = statusLine(ses({ live: live('working', { turnStartedAt: 5, doing: doing('testing', 'npm run check') }) }), { confidential: true })!;
  assert.equal(words(c.pieces), 'Testing | <time>');
  assert.equal(c.title, 'Testing');
});

test('without a doing it still says Working, as before; runs and subagents follow', () => {
  assert.equal(words(statusLine(ses({ live: live('working', { turnStartedAt: 5 }) }))!.pieces), 'Working | <time>');
  const l = statusLine(ses({ live: live('working', { turnStartedAt: 5, doing: doing('editing', '3 files') }), work: { running: 2, queued: 0, runs: true }, helpers: 2 }))!;
  assert.equal(words(l.pieces), 'Editing | <time> | 3 files | 2 runs | 2 subagents');
  assert.equal(words(statusLine(ses({ live: live('working', { doing: doing('running') }), jobs: 1 }))!.pieces), 'Running | <time> | 1 job');
  assert.equal(words(statusLine(ses({ live: live('starting') }))!.pieces), 'Starting | <time>');
  assert.equal(words(statusLine(ses({ live: live('working', { memory: 'building', doing: doing('testing') }) }))!.pieces), 'Building memory | <time>');
});

test('the hover names the plan step', () => {
  const l = statusLine(ses({ live: live('working', { doing: doing('building', 'the web app') }), step: { n: 3, of: 5, text: 'Wire the sidebar' } }))!;
  assert.equal(l.title, 'Step 3 of 5 · Wire the sidebar\nBuilding · the web app');
  assert.equal(statusLine(ses({ live: live('working', { doing: doing('building', 'x') }), step: { n: 1, of: 2, text: 'secret' } }), { confidential: true })!.title, 'Building');
});

test('waiting says what it needs', () => {
  const line = (need?: unknown) => words(statusLine(ses({ live: live('waiting', { need }) }))!.pieces);
  assert.equal(line({ kind: 'approve', detail: 'git push origin main' }), 'Needs you | approve | git push origin main');
  assert.equal(line({ kind: 'answer', detail: 'Squash the 4 commits…?' }), 'Needs you | answer: | Squash the 4 commits…?');
  assert.equal(line({ kind: 'sign-in', detail: 'github.com' }), 'Needs you | sign in on | github.com');
  assert.equal(line({ kind: 'sign-in' }), 'Needs you | sign in');
  assert.equal(line({ kind: 'spending' }), 'Needs you | spending check');
  assert.equal(line({ kind: 'plan' }), 'Needs you | approve the plan');
  assert.equal(line({ kind: 'form', detail: 'Server details' }), 'Needs you | fill in | Server details');
  assert.equal(line({ kind: 'memory' }), 'Needs you | memory question');
  assert.equal(line(), 'Needs you');
  assert.equal(statusLine(ses({ live: live('waiting', { need: { kind: 'approve', detail: 'rm -rf x' } }) }), { confidential: true })!.pieces.some((p) => p.k === 'own'), false);
  assert.equal(statusLine(ses({ live: live('waiting') }))!.tone, 'warn');
  assert.equal(words(statusLine(ses({ external: { status: 'waiting', client: 'VS Code' } as SessionSummary['external'] }))!.pieces), 'Needs you in VS Code');
});

test('a warning is amber and says what is wrong', () => {
  const quiet = statusLine(ses({ live: live('working', { alert: { kind: 'quiet', detail: 'npm run build', since: Date.now() - 7 * 60_000 }, doing: doing('building') }) }))!;
  assert.equal(words(quiet.pieces), 'No output for 7 min | npm run build');
  assert.equal(quiet.tone, 'warn');
  assert.equal(quiet.id, 'alert:quiet');
  const retry = statusLine(ses({ live: live('working', { alert: { kind: 'retrying', detail: 'npm test', count: 3, since: 1 } }) }))!;
  assert.equal(words(retry.pieces), 'Failing again | npm test | 3rd try');
  assert.equal(words(statusLine(ses({ live: live('working', { alert: { kind: 'retrying', detail: 'npm test', count: 3, running: true, since: 1 } }) }))!.pieces), 'Failing again | npm test | 4th try');
});

test('between turns with only runs or jobs left it says what it waits for', () => {
  const w = { running: 2, queued: 1, runs: true, pct: 62, endsAt: Date.now() + 38 * 60_000, metric: { name: 'nDCG@10', value: 0.41234, trend: 'up' as const } };
  const l = statusLine(ses({ live: live('idle'), jobs: 3, work: w }))!;
  assert.equal(words(l.pieces), 'Waiting on 3 runs | nDCG@10 0.412 ↑ | <left>');
  assert.equal(l.icon, 'clock');
  assert.equal(l.bar, 62);
  assert.equal(l.id, 'background:work');
  const job = statusLine(ses({ live: live('idle'), jobs: 1, work: { running: 1, queued: 0, runs: false, text: '1200/5000', pct: 24 } }))!;
  assert.equal(words(job.pieces), 'Waiting on 1 job | step 1200/5000');
  assert.equal(job.bar, 24);
  // Without the server's word on them it still counts them; no bar.
  const bare = statusLine(ses({ live: live('idle'), jobs: 2 }))!;
  assert.equal(words(bare.pieces), 'Waiting on 2 jobs');
  assert.equal(bare.bar, undefined);
  // Confidential: counts only. Subagents too: the older line, as before.
  assert.equal(words(statusLine(ses({ live: live('idle'), jobs: 3, work: w }), { confidential: true })!.pieces), 'Waiting on 3 runs | 62% | <left>');
  assert.equal(words(statusLine(ses({ live: live('idle'), jobs: 1, helpers: 1 }))!.pieces), 'Working · 1 subagent, 1 in background');
});

test('ready, open elsewhere, stopping and nothing', () => {
  assert.equal(words(statusLine(ses({ live: live('idle') }))!.pieces), 'Ready');
  assert.equal(statusLine(ses({ live: null })), null);
  assert.equal(words(statusLine(ses({ live: live('stopping') }))!.pieces), 'Stopping…');
  assert.equal(words(statusLine(ses({ external: { status: 'idle', client: 'VS Code' } as SessionSummary['external'] }))!.pieces), 'Open in VS Code');
});

test('words: kinds, ordinals, metrics, time left', () => {
  assert.equal(doingLabel('searching-code'), 'Searching code');
  assert.equal(doingLabel('web-search'), 'Searching the web');
  assert.equal(doingLabel('tool'), 'Using');
  assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 22].map(ordinal), ['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd']);
  assert.deepEqual([0.4123, 12.345, 123.456, 12345.6, 1e-4].map(metricValue), ['0.412', '12.3', '123.5', '12346', '0.0001']);
  assert.equal(leftWords(38 * 60_000), '38 min left');
  assert.equal(leftWords(125 * 60_000), '2h 5m left');
  assert.equal(leftWords(10_000), 'under a minute left');
});


// A program can finish its turn while command items keep running.
test('unfinished command items keep an idle session working until they settle', () => {
  const active=activityOf(ses({live:live('idle',{openCommands:2})}));
  assert.equal(isWorking(active),true);
  assert.equal(inBackground(active),true);
  assert.equal(active?.background,2);
  assert.equal(isWorking(activityOf(ses({live:live('idle',{openCommands:0})}))),false);
  assert.equal(isWorking(activityOf(ses({live:live('exited',{openCommands:2})}))),false);
  assert.equal(isWorking(activityOf(ses({live:live('error',{openCommands:2})}))),false);
});

test('ready continuation stays active without turning held or future work into a running turn', () => {
  const queue=[{id:'generated-next',text:'Continue',at:1}];
  for (const more of [{delivering:true},{queue},{goal:{objective:'Generated objective',status:'active' as const}},{workState:{kind:'working' as const}}]) {
    const a=activityOf(ses({live:live('idle'),...more}));
    assert.equal(a?.status,'working');
    assert.equal(isWorking(a),true);
  }
  for (const more of [{queue,queueHeld:true},{queue,resumeAt:Date.now()+60_000},{goal:{objective:'Generated objective',status:'paused' as const}}]) {
    assert.equal(isWorking(activityOf(ses({live:live('idle'),...more}))),false);
  }
  const pending=activityOf(ses({live:live('idle',{openCommands:2}),delivering:true}));
  assert.equal(pending?.status,'working');
  assert.equal(pending?.background,2);
});

console.log(`${passed}/${total} passed`);
