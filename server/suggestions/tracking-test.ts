// Isolated lifecycle checks for suggestion delegation and chosen completion rules.
// No model, network, connected account or external process.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Deps } from '../features/types.ts';
import { openDb, type DB } from '../db.ts';
import { tables as experimentTables } from '../experiments/records.ts';
import { jobsSchema } from '../jobs/store.ts';
import { outboxTables } from '../outbox/index.ts';
import { addCards, cardById, suggestionTables } from './store.ts';
import { delegate, refreshTasks } from './tracking.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-suggestion-tracking-'));
const NOW = 1_800_000_000_000;
let seq = 0;

function fixture() {
  const db: DB = openDb(path.join(tmp, `db-${++seq}.sqlite`));
  suggestionTables(db);
  jobsSchema(db);
  experimentTables(db);
  outboxTables(db);
  const summaries = new Map<string, any>();
  const busy = new Set<string>();
  const d = {
    db,
    sessions: {
      summary: (key: string) => summaries.get(key) ?? null,
      atWork: (key: string) => busy.has(key),
    },
    broadcast: () => {},
  } as unknown as Deps;
  const card = (title = `Card ${seq}`) => addCards(db, [{ kind: 'pickup', title, why: 'w', prompt: 'p', source: `source-${seq}` }], 'pass', NOW)[0];
  const delegated = async (rule: unknown = 'manual', start: () => Promise<string> = async () => `claude:session-${seq}`) => {
    const c = card();
    const session = await delegate(d, c.id, rule, start, NOW);
    return { c, session };
  };
  return { db, d, summaries, busy, card, delegated };
}

function summary(key: string, status: string, pr?: unknown) {
  return { key, title: key, live: { status }, ...(pr ? { pr } : {}) };
}

async function test(name: string, run: () => void | Promise<void>) {
  await run();
  console.log(`ok - ${name}`);
}

await test('manual delegation requires review on idle and never auto completes', async () => {
  const f = fixture();
  const { c, session } = await f.delegated('manual');
  f.summaries.set(session, summary(session, 'idle'));
  refreshTasks(f.d, NOW);
  assert.equal(cardById(f.db, c.id)?.status, 'attention');
  assert.equal(cardById(f.db, c.id)?.completion, undefined);
});

await test('a waiting session needs attention; a working session stays working', async () => {
  for (const [live, expected] of [['waiting', 'attention'], ['working', 'working']] as const) {
    const f = fixture();
    const { c, session } = await f.delegated('manual');
    f.summaries.set(session, summary(session, live));
    if (live === 'working') f.busy.add(session);
    refreshTasks(f.d, NOW);
    assert.equal(cardById(f.db, c.id)?.status, expected);
  }
});

await test('only the explicitly chosen completion rule can finish a card', async () => {
  // Mail requires the matching session, email shape, send_email tool, sent outcome and a post-delegation timestamp.
  {
    const f = fixture();
    const { c, session } = await f.delegated('mail');
    const put = (id: string, key: string, shape: string, tool: string, status: string, at: number) => f.db.prepare(
      'insert into outbox_calls (id,status,key,run_id,app,app_name,tool,shape,input,at,decided_at) values (?,?,?,null,\'app\',\'App\',?,?,\'{}\',?,?)',
    ).run(id, status, key, tool, shape, at, at);
    put('unrelated', 'elsewhere', 'email', 'send_email', 'sent', NOW + 1);
    put('wrong-shape', session, 'tool', 'send_email', 'sent', NOW + 2);
    put('wrong-tool', session, 'email', 'send', 'sent', NOW + 3);
    put('failed', session, 'email', 'send_email', 'failed', NOW + 4);
    put('old', session, 'email', 'send_email', 'sent', NOW - 1);
    f.summaries.set(session, summary(session, 'working'));
    f.busy.add(session);
    refreshTasks(f.d, NOW + 4);
    assert.notEqual(cardById(f.db, c.id)?.status, 'done', 'unrelated, wrong shape/tool, failed and old mail do not complete');
    put('mail-ok', session, 'email', 'send_email', 'sent', NOW + 5);
    refreshTasks(f.d, NOW + 10);
    assert.equal(cardById(f.db, c.id)?.status, 'done');
    assert.ok(cardById(f.db, c.id)?.completion?.text);
  }
  // An experiment must be done and carry the originating session in info.startedBy.session.
  {
    const f = fixture();
    const { c, session } = await f.delegated('run');
    const add = (id: string, status: string, startedBy: string, at: number) => f.db.prepare(
      'insert into exp_runs (id,status,cwd,created_at,started_at,ended_at,spec,info) values (?,?,\'/tmp\',?,?,?,\'{}\',?)',
    ).run(id, status, at, at, at, JSON.stringify({ startedBy: { session: startedBy } }));
    add('wrong-session', 'done', 'elsewhere', NOW + 1);
    add('failed-run', 'failed', session, NOW + 2);
    add('old-run', 'done', session, NOW - 1);
    f.summaries.set(session, summary(session, 'working'));
    f.busy.add(session);
    refreshTasks(f.d, NOW + 4);
    assert.notEqual(cardById(f.db, c.id)?.status, 'done', 'wrong-session, failed and old runs do not complete');
    add('run-ok', 'done', session, NOW + 5);
    refreshTasks(f.d, NOW + 10);
    assert.equal(cardById(f.db, c.id)?.status, 'done');
  }
  // A background job must be successful, done and linked by data.session.
  {
    const f = fixture();
    const { c, session } = await f.delegated('job');
    const add = (id: string, state: string, owner: string, at: number) => f.db.prepare(
      'insert into bg_jobs (id,mine,state,name,queued_at,ended_at,data) values (?,1,?,\'Job\',?,?,?)',
    ).run(id, state, at, at, JSON.stringify({ session: owner }));
    add('wrong-session', 'done', 'elsewhere', NOW + 1);
    add('blocked', 'blocked', session, NOW + 2);
    add('dropped', 'dropped', session, NOW + 3);
    add('failed-job', 'failed', session, NOW + 4);
    add('old-job', 'done', session, NOW - 1);
    f.summaries.set(session, summary(session, 'working'));
    f.busy.add(session);
    refreshTasks(f.d, NOW + 4);
    assert.notEqual(cardById(f.db, c.id)?.status, 'done', 'wrong-session, failed, blocked, dropped and old jobs do not complete');
    add('job-ok', 'done', session, NOW + 5);
    refreshTasks(f.d, NOW + 10);
    assert.equal(cardById(f.db, c.id)?.status, 'done');
  }
  // A merge rule checks only the originating session's PR state.
  {
    const f = fixture();
    const { c, session } = await f.delegated('merge');
    f.summaries.set('elsewhere', summary('elsewhere', 'idle', { state: 'merged' }));
    f.summaries.set(session, summary(session, 'idle', { state: 'open' }));
    refreshTasks(f.d, NOW);
    assert.notEqual(cardById(f.db, c.id)?.status, 'done');
    f.summaries.set(session, summary(session, 'idle', { state: 'merged', mergedAt: NOW - 1 }));
    refreshTasks(f.d, NOW);
    assert.notEqual(cardById(f.db, c.id)?.status, 'done');
    f.summaries.set(session, summary(session, 'idle', { state: 'merged', mergedAt: NOW + 1, number: 12, repo: 'demo/code' }));
    refreshTasks(f.d, NOW + 1);
    assert.equal(cardById(f.db, c.id)?.status, 'done');
  }
});

await test('duplicate delegation does not start twice, including simultaneous clicks', async () => {
  const f = fixture();
  const c = f.card();
  let starts = 0;
  let release!: (key: string) => void;
  const start = () => { starts++; return new Promise<string>(resolve => { release = resolve; }); };
  const one = delegate(f.d, c.id, 'manual', start, NOW);
  const two = delegate(f.d, c.id, 'manual', start, NOW);
  while (!release) await new Promise(resolve => setTimeout(resolve, 0));
  release('claude:once');
  const results = await Promise.allSettled([one, two]);
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
  assert.equal(results.filter(result => result.status === 'rejected').length, 1);
  assert.equal(starts, 1);
  let duplicateStarts = 0;
  await assert.rejects(delegate(f.d, c.id, 'manual', async () => { duplicateStarts++; return 'claude:twice'; }, NOW + 1));
  assert.equal(duplicateStarts, 0);
});

await test('invalid rules and rejected starts leave the card new', async () => {
  {
    const f = fixture();
    const c = f.card();
    let starts = 0;
    await assert.rejects(delegate(f.d, c.id, 'automatic', async () => { starts++; return 'claude:bad'; }, NOW));
    assert.equal(starts, 0);
    assert.equal(cardById(f.db, c.id)?.status, 'new');
  }
  {
    const f = fixture();
    const c = f.card();
    await assert.rejects(delegate(f.d, c.id, 'manual', async () => { throw new Error('start refused'); }, NOW), /start refused/);
    assert.equal(cardById(f.db, c.id)?.status, 'new');
  }
});

fs.rmSync(tmp, { recursive: true, force: true });
console.log('ok - isolated suggestion tracking');
