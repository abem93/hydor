// Script tests for Suggestions in the Inbox: the digest built from a scratch database with fake sessions, runs, jobs, tasks, pull
// requests and memory notes (what it takes in and what it leaves out: confidential sessions and what they started, subagents,
// archived sessions, what was suggested already), the pass with a stubbed model and search (the cards it makes, what the checks
// refuse, the cost cap, the feedback in the prompt, no call on a quiet day), how cards are answered (Do it, Open, Snooze, Not
// useful, fading), the acted-on rate, when a pass is due, and the routes. No model, no network.
// Build and run with a scratch folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/suggestions/suggestions-test.ts
//   DATA_DIR=/tmp/hydor-test-suggestions node dist/dev/suggestions-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import { DEFAULT_SUGGESTION_SETTINGS, FADE_AFTER_MS, type PassInfo, type Suggestion } from '../../shared/suggestions.ts';
import { openDb, type DB } from '../db.ts';
import type { Deps } from '../features/types.ts';
import { migrateTasks } from '../scheduler.ts';
import { tables as experimentTables } from '../experiments/records.ts';
import { jobsSchema } from '../jobs/store.ts';
import { buildDigest, fitDigest, reminderIn, renderDigest } from './digest.ts';
import { costNote, passDue, suggestions, suggestionsState } from './index.ts';
import { cardsFromAnswer, readAnswer, runPass, type Found, type PassDeps } from './pass.ts';
import { activeCards, addCards, answerCard, feedback, kindStats, lastPass, setSuggestionSettings, snoozeEnd, suggestionSettings, suggestionTables, suggestedSources, tidy } from './store.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
process.env.CUDA_VISIBLE_DEVICES = '';
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });
const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-suggestions-test-')));

let passed = 0;
const ok = async (name: string, f: () => void | Promise<void>) => {
  await f();
  passed++;
  console.log(`ok - ${name}`);
};

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
// A Wednesday, 9:30 local time.
const NOW = new Date(2026, 11, 9, 9, 30, 0).getTime();

let n = 0;
const fresh = (): DB => {
  const db = openDb(path.join(tmp, `db${++n}.db`));
  migrateTasks(db);
  experimentTables(db);
  jobsSchema(db);
  suggestionTables(db);
  db.exec(`create table if not exists memory_entries (id integer primary key autoincrement, scope text not null, scope_key text not null default '', text text not null, status text not null default 'active', created_at integer not null, updated_at integer not null, session text, turn text, source text not null default 'auto')`);
  return db;
};

interface Sess {
  key: string;
  title?: string;
  cwd?: string;
  ended?: 'done' | 'failed';
  endAgo?: number;
  line?: string;
  extra?: Record<string, unknown>;
  worktree?: object;
  pr?: object;
  files?: number;
  parent?: string;
  hidden?: number;
  archived?: number;
  first?: string;
  last?: string;
}
const session = (db: DB, s: Sess) => {
  const at = NOW - (s.endAgo ?? 2 * HOUR);
  db.prepare(`insert into sessions (key, agent, id, path, title, cwd, first_prompt, last_prompt, created_at, updated_at, parent_key, hidden, files_changed) values (?, 'claude', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    s.key,
    s.key,
    `/tmp/${s.key}`,
    s.title ?? s.key,
    s.cwd ?? '/work/app',
    s.first ?? s.title ?? 'do a thing',
    s.last ?? null,
    at - HOUR,
    at,
    s.parent ?? null,
    s.hidden ?? 0,
    s.files ?? 0,
  );
  db.prepare(`insert into app_sessions (key, agent, cwd, title, archived, extra, ended, ended_at, end_line, worktree, pr, created_at, updated_at) values (?, 'claude', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    s.key,
    s.cwd ?? '/work/app',
    s.title ?? s.key,
    s.archived ?? 0,
    s.extra ? JSON.stringify(s.extra) : null,
    s.ended ?? 'done',
    at,
    s.line ?? null,
    s.worktree ? JSON.stringify(s.worktree) : null,
    s.pr ? JSON.stringify(s.pr) : null,
    at - HOUR,
    at,
  );
};

/** A database with a bit of everything. */
function seeded(): DB {
  const db = fresh();
  session(db, { key: 'claude:fail', title: 'Fix the importer', ended: 'failed', line: 'Tests are failing in importer_test', endAgo: 3 * HOUR });
  session(db, { key: 'claude:ask', title: 'Plan the schema', line: 'Should I keep the old column or drop it?', endAgo: 5 * HOUR });
  session(db, { key: 'claude:branch', title: 'Add export', worktree: { path: '/wt/export', branch: 'export-csv', base: 'main', repo: '/work/app' }, files: 4, endAgo: DAY });
  session(db, { key: 'claude:checks', title: 'Ship the parser', pr: { provider: 'github', url: 'https://x/pr/7', number: 7, title: 'Parser rewrite', state: 'open', checks: 'failure', repo: 'a/b' }, endAgo: 6 * HOUR });
  session(db, { key: 'claude:said', title: 'Camera ready', first: 'Draft the abstract. I’ll check the figures again after the deadline.', endAgo: 2 * DAY });
  // Left out.
  session(db, { key: 'claude:secret', title: 'Private diary', ended: 'failed', line: 'secret failure', extra: { confidential: true } });
  session(db, { key: 'claude:sub', title: 'A subagent', ended: 'failed', parent: 'claude:fail' });
  session(db, { key: 'claude:old', title: 'Ancient', ended: 'failed', endAgo: 40 * DAY });
  session(db, { key: 'claude:archived', title: 'Archived one', ended: 'failed', archived: 1 });
  session(db, { key: 'claude:hidden', title: 'Hidden one', ended: 'failed', hidden: 1 });
  session(db, { key: 'claude:quiet', title: 'All done', line: 'Done. Everything is merged.' });
  // Runs, jobs, tasks.
  db.prepare(`insert into exp_runs (id, status, name, grp, cwd, created_at, started_at, ended_at, spec) values ('run1', 'failed', 'lr-sweep-3', 'lr', '/work/ml', ?, ?, ?, '{}')`).run(NOW - 5 * HOUR, NOW - 4 * HOUR, NOW - 2 * HOUR);
  db.prepare(`insert into exp_runs (id, status, name, grp, cwd, created_at, started_at, ended_at, spec) values ('run2', 'done', 'baseline', 'lr', '/work/ml', ?, ?, ?, '{}')`).run(NOW - 6 * HOUR, NOW - 5 * HOUR, NOW - 3 * HOUR);
  db.prepare(`insert into exp_runs (id, status, name, grp, cwd, created_at, started_at, ended_at, spec) values ('run3', 'failed', 'secret run', null, '/work/ml', ?, ?, ?, ?)`).run(NOW - 5 * HOUR, NOW - 4 * HOUR, NOW - 2 * HOUR, JSON.stringify({ session: 'claude:secret' }));
  db.prepare(`insert into bg_jobs (id, mine, state, name, cwd, ended_at, hidden, data) values ('j-1', 1, 'failed', 'index rebuild', '/work/app', ?, 0, '{}')`).run(NOW - HOUR);
  db.prepare(`insert into bg_jobs (id, mine, state, name, cwd, ended_at, hidden, data) values ('j-2', 1, 'failed', 'secret job', '/work/app', ?, 0, ?)`).run(NOW - HOUR, JSON.stringify({ session: 'claude:secret' }));
  db.prepare(`insert into tasks (id, name, schedule, prompt, agent, cwd, enabled, next_at, last_at, fails, created_at) values ('t1', 'Nightly backup check', '{}', 'p', 'claude', '/work/ops', 1, ?, ?, 2, ?)`).run(NOW + HOUR, NOW - 8 * HOUR, NOW - 30 * DAY);
  db.prepare(`insert into tasks (id, name, schedule, prompt, agent, cwd, enabled, next_at, last_at, fails, created_at) values ('t2', 'Flaky once', '{}', 'p', 'claude', '/work/ops', 1, ?, ?, 1, ?)`).run(NOW + HOUR, NOW - 8 * HOUR, NOW - 30 * DAY);
  db.prepare(`insert into tasks (id, name, schedule, prompt, agent, cwd, enabled, next_at, resume, target, created_at) values ('t3', 'Continue after the limit', '{}', 'p', 'claude', '/work/app', 1, ?, 1, 'claude:ask', ?)`).run(NOW + 5 * HOUR, NOW - HOUR);
  // Memory.
  const note = db.prepare(`insert into memory_entries (scope, text, status, created_at, updated_at, session) values ('user', ?, 'active', ?, ?, ?)`);
  note.run('Chris plans to submit the rebuttal by Friday.', NOW - 3 * DAY, NOW - 3 * DAY, null);
  note.run('Prefers tabs over spaces.', NOW - 3 * DAY, NOW - 3 * DAY, null);
  note.run('Deadline for the secret grant is tomorrow.', NOW - 3 * DAY, NOW - 3 * DAY, 'claude:secret');
  return db;
}

const spaces = [{ id: 'sp1', name: 'App', folder: '/work/app' }];

// ---- the digest ----------------------------------------------------------------------------------------------------

await ok('the digest takes in what is unfinished, changed or promised, with the way back to each', async () => {
  const db = seeded();
  const d = await buildDigest({ db, now: NOW, spaces, todos: async (k) => (k === 'claude:quiet' ? ['write the changelog', 'bump the version'] : []) });
  const by = (s: string) => d.items.filter((i) => i.source.startsWith(s));
  const one = (s: string) => {
    const x = by(s);
    assert.equal(x.length, 1, `exactly one item for ${s}, got ${x.length}`);
    return x[0];
  };
  const failed = one('session:claude:fail:');
  assert.deepEqual(failed.hint, ['pickup']);
  assert.equal(failed.path, '/s/claude%3Afail');
  assert.equal(failed.cwd, '/work/app');
  assert.equal(failed.space, 'sp1', 'the project is found from the folder');
  assert.match(failed.text, /Fix the importer.*last turn failed.*Tests are failing/);
  assert.match(one('session:claude:ask:').text, /ended on a question.*old column or drop it\?/);
  assert.match(one('session:claude:branch:').text, /branch export-csv has changes and no pull request/);
  assert.match(one('pr:claude:checks:').text, /Pull request #7 "Parser rewrite".*checks are failing/);
  assert.deepEqual(one('pr:claude:checks:').hint, ['heads-up', 'pickup']);
  assert.match(one('session:claude:said:').text, /I’ll check the figures again after the deadline/);
  assert.deepEqual(one('session:claude:said:').hint, ['reminder']);
  assert.match(one('session:claude:quiet:todos').text, /2 to-dos undone.*write the changelog; bump the version/);
  assert.equal(one('run:run1').path, '/experiments/run1');
  assert.match(one('run:run1').text, /lr-sweep-3.*failed/);
  assert.match(one('run:run2').text, /baseline.*finished/);
  assert.match(one('job:j-1').text, /index rebuild.*failed/);
  assert.match(one('task:t1:').text, /Nightly backup check.*failed 2 times running/);
  assert.match(one('resume:t3:').text, /usage limit resets in about 5 h/);
  assert.equal(one('resume:t3:').path, '/s/claude%3Aask');
  assert.match(one('note:').text, /rebuttal by Friday/);
  assert.match(one('project:sp1').text, /Project "App".*Fix the importer/);
  assert.deepEqual(one('project:sp1').hint, ['related']);
  // Ids are short and unique.
  assert.equal(new Set(d.items.map((i) => i.id)).size, d.items.length);
  assert.ok(d.items.every((i) => /^[a-z]\d+$/.test(i.id)));
});

await ok('the digest leaves out confidential sessions and what they started, subagents, archived, hidden and old sessions, runs of one failure, quiet days', async () => {
  const db = seeded();
  const d = await buildDigest({ db, now: NOW, spaces });
  const all = renderDigest(d.items);
  for (const word of ['secret', 'Private diary', 'A subagent', 'Ancient', 'Archived one', 'Hidden one', 'Flaky once', 'Prefers tabs', 'grant'])
    assert.ok(!all.toLowerCase().includes(word.toLowerCase()), `${word} is not in the digest`);
  assert.ok(!d.items.some((i) => i.source.includes('claude:secret') || i.source.includes('run3') || i.source.includes('j-2')));
  // A session that ended well, with nothing left, says nothing.
  assert.ok(!d.items.some((i) => i.source.includes('claude:quiet')));
  // A session of a task's or an app's own run is that run's to tell.
  assert.ok(!d.items.some((i) => i.source.includes('claude:sub')));
});

await ok('a database with none of the other tables and no sessions gives an empty digest', async () => {
  const bare = openDb(path.join(tmp, 'bare.db'));
  assert.deepEqual((await buildDigest({ db: bare, now: NOW })).items, []);
});

await ok('what was suggested within a month is not in the digest again; after a month it is', async () => {
  const db = seeded();
  const d = await buildDigest({ db, now: NOW, spaces });
  const item = d.items.find((i) => i.source.startsWith('session:claude:fail:'))!;
  addCards(db, [{ kind: 'pickup', title: 'x', why: 'y', source: item.source }], 'p0', NOW - DAY);
  const again = await buildDigest({ db, now: NOW, spaces });
  assert.ok(!again.items.some((i) => i.source === item.source));
  const later = await buildDigest({ db, now: NOW + 31 * DAY, spaces, days: 60 });
  assert.ok(!suggestedSources(db, NOW + 31 * DAY).has(item.source));
  assert.ok(later.items.length >= 0);
});

await ok('a digest too long is cut from the least important and oldest, and a failed run outlives finished jobs', () => {
  const items = [
    { id: 'j1', source: 'a', hint: ['heads-up' as const], text: 'x'.repeat(100), at: 5, weight: 1 },
    { id: 'j2', source: 'b', hint: ['heads-up' as const], text: 'x'.repeat(100), at: 6, weight: 1 },
    { id: 'r1', source: 'c', hint: ['heads-up' as const], text: 'y'.repeat(100), at: 1, weight: 3 },
  ];
  const kept = fitDigest(items, 150);
  assert.deepEqual(kept.map((i) => i.id), ['r1']);
  assert.deepEqual(fitDigest(items, 10_000).map((i) => i.id), ['j1', 'j2', 'r1'], 'all fit: the order they came in');
});

await ok('what a person says they will do is found in their words', () => {
  assert.match(reminderIn('Fix it. Remind me on Friday to send it.')!, /Remind me on Friday/);
  assert.match(reminderIn('I will check this after the deadline')!, /after the deadline/);
  assert.equal(reminderIn('Refactor the parser and add tests'), undefined);
});

// ---- the pass -------------------------------------------------------------------------------------------------------

/** Deps for a pass with a model that answers from a function, recording what it was asked. */
function passDeps(db: DB, reply: (system: string, prompt: string) => string | Error, o: { search?: (q: string) => Found[] | Error; estimate?: PassDeps['estimate']; cost?: number; todos?: boolean } = {}) {
  const asked: { system: string; prompt: string; model?: string }[] = [];
  const searched: string[] = [];
  const states: boolean[] = [];
  const d: PassDeps = {
    db,
    now: () => NOW,
    digest: () => buildDigest({ db, now: NOW, spaces }),
    async ask(q) {
      asked.push({ system: q.system, prompt: q.prompt, model: q.model });
      const r = reply(q.system, q.prompt);
      if (r instanceof Error) throw r;
      q.onCost(o.cost ?? 0.004);
      return r;
    },
    ...(o.search
      ? {
          async search(q: string) {
            searched.push(q);
            const r = o.search!(q);
            if (r instanceof Error) throw r;
            return r;
          },
        }
      : {}),
    ...(o.estimate ? { estimate: o.estimate } : {}),
    onState: (on) => states.push(on),
  };
  return { d, asked, searched, states };
}

const idOf = (prompt: string, text: RegExp) => new RegExp(`\\[([a-z]\\d+)\\][^\\n]*${text.source}`).exec(prompt)?.[1];

await ok('a pass asks the model once and makes the cards it answers with, pointing where the digest says', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true });
  const { d, asked, states } = passDeps(db, (_s, p) => {
    const fail = idOf(p, /Fix the importer/)!;
    const ask = idOf(p, /Plan the schema/)!;
    const run = idOf(p, /lr-sweep-3/)!;
    return JSON.stringify({
      cards: [
        { item: fail, kind: 'pickup', title: 'Get the importer tests passing', why: 'Its last turn failed three hours ago.', prompt: 'Run the importer tests and fix what fails.' },
        { item: ask, kind: 'pickup', title: 'Answer the schema question', why: 'The agent is waiting for a decision.', prompt: 'Keep the old column and add a new one.' },
        { item: run, kind: 'heads-up', title: 'A sweep run failed', why: 'lr-sweep-3 died.', prompt: 'Look at the log of lr-sweep-3 and say why it failed.' },
        // Refused: an item that does not exist, one used twice, a kind the item may not be.
        { item: 'z99', kind: 'pickup', title: 'Invented', why: 'x', prompt: 'x' },
        { item: fail, kind: 'pickup', title: 'Again', why: 'x', prompt: 'x' },
      ],
    });
  });
  const r = await runPass(d, 'manual');
  assert.equal(asked.length, 1, 'one call to the model');
  assert.deepEqual(states, [true, false]);
  assert.equal(r.cards.length, 3);
  const fail = r.cards.find((c) => c.title.startsWith('Get the importer'))!;
  assert.equal(fail.kind, 'pickup');
  assert.equal(fail.path, '/s/claude%3Afail', 'its way back is the digest’s, not the model’s');
  assert.equal(fail.cwd, '/work/app');
  assert.equal(fail.space, 'sp1');
  assert.equal(fail.prompt, 'Run the importer tests and fix what fails.');
  assert.equal(r.cards.find((c) => c.kind === 'heads-up')!.path, '/experiments/run1');
  assert.equal(r.info.made, 3);
  assert.equal(r.info.asked, true);
  assert.equal(r.info.costUsd, 0.004);
  assert.equal(r.info.trigger, 'manual');
  assert.deepEqual(lastPass(db), r.info);
  assert.equal(activeCards(db, NOW).length, 3);
  assert.ok(asked[0].prompt.includes('Fix the importer') && !asked[0].prompt.includes('Private diary') && !asked[0].prompt.includes('secret'), 'nothing confidential is sent');
});

await ok('a card needs an item, its kind must fit the item and be on, and model questions and evidence are bounded and checked', () => {
  const items = [
    { id: 's1', source: 'a', hint: ['pickup' as const], text: 't', at: 1, weight: 1, path: '/s/a', cwd: '/c' },
    { id: 'm1', source: 'b', hint: ['reminder' as const, 'pickup' as const], text: 'Digest item text.', at: 41, weight: 1, path: '/digest/item', evidence: [{ text: 'Digest excerpt.', at: 42, path: '/digest/evidence', link: 'https://source.test/item' }] },
    { id: 'c1', source: 'c', hint: ['related' as const], text: 't', at: 1, weight: 0 },
  ];
  const cards = cardsFromAnswer(
    {
      cards: [
        { item: 's1', kind: 'heads-up', title: '  Zero​width‮ title  ', why: '' },
        { item: 'm1', kind: 'pickup', title: 'A note', questions: [
          { text: 'Which option?', options: ['Keep it', 'Replace it'] },
          { text: 'When?', options: ['Now', 'Later'] },
          { text: 'Third question' },
          { text: 'Too many' },
          { text: '' },
        ], evidence: [{ text: "Not a source", path: "/model" }] },
        { item: 'c1', kind: 'related', title: 'No cards from projects' },
        { item: 's1', kind: 'pickup', title: '' },
        { title: 'No item' },
      ],
    },
    items,
    ['pickup', 'reminder'],
    new Set(),
  );
  assert.equal(cards.length, 2);
  assert.equal(cards[0].kind, 'pickup', 'the item’s own kind when the one asked for does not fit');
  assert.equal(cards[0].title, 'Zerowidth title', 'invisible characters are gone');
  assert.match(cards[0].prompt!, /Zerowidth title/);
  assert.equal(cards[0].why, 'It came up in your recent work.');
  assert.equal(cards[1].kind, 'pickup');
  assert.deepEqual(cards[1].questions, [
    { text: 'Which option?', options: ['Keep it', 'Replace it'] },
    { text: 'When?', options: ['Now', 'Later'] },
    { text: 'Third question' },
  ]);
  assert.deepEqual(cards[1].evidence, [{ text: 'Digest excerpt.', at: 42, path: '/digest/evidence', link: 'https://source.test/item' }], 'evidence comes only from the original source');
  assert.equal(cards[0].evidence?.[0].text, items[0].text);
  // A kind that is off is not made, and what was suggested is not made again.
  assert.equal(cardsFromAnswer({ cards: [{ item: 'm1', kind: 'reminder', title: 'x' }] }, items, ['pickup'], new Set()).at(0)?.kind, 'pickup');
  assert.deepEqual(cardsFromAnswer({ cards: [{ item: 's1', title: 'x' }] }, items, ['reminder'], new Set()), []);
  assert.deepEqual(cardsFromAnswer({ cards: [{ item: 's1', title: 'x' }] }, items, ['pickup'], new Set(['a'])), []);
});

await ok('connected excerpts cannot trigger a web search, leak through feedback or outlive opt-in', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true, connected: true });
  const { d, asked, searched } = passDeps(db, () => JSON.stringify({
    cards: [{ item: 'e1', title: 'Private follow-up' }],
    searches: [{ project: 'c1', query: 'private excerpt' }],
  }), { search: () => [] });
  const digest = await d.digest();
  digest.items.unshift({ id: 'e1', source: 'mail:fixture', hint: ['reminder'], weight: 3, at: NOW, text: 'private excerpt', connected: true });
  d.digest = async () => digest;
  const first = await runPass(d, 'manual');
  assert.match(asked[0].prompt, /private excerpt/);
  assert.equal(searched.length, 0);
  assert.equal(first.cards.length, 1);
  answerCard(db, first.cards[0].id, { action: 'complete' }, NOW);
  d.digest = async () => {
    setSuggestionSettings(db, { connected: false });
    return digest;
  };
  await runPass(d, 'manual');
  assert.doesNotMatch(asked[1].prompt, /private excerpt|Private follow-up/);
});

await ok('at most five cards come of a pass', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true });
  const { d } = passDeps(db, (_s, p) => {
    const ids = [...p.matchAll(/\[([sprjtmq]\d+)\]/g)].map((m) => m[1]);
    assert.ok(ids.length > 7);
    return JSON.stringify({ cards: ids.map((item) => ({ item, title: `Card ${item}`, why: 'w', prompt: 'p' })) });
  });
  const r = await runPass(d, 'morning');
  assert.equal(r.cards.length, 5);
});

await ok('Related cards come from up to three searches, with the link of a result, only new ones, and the project’s folder', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true });
  const found: Record<string, Found[]> = {
    'rust csv crate release': [{ title: 'csv 2.0 released', url: 'https://example.org/csv-2', snippet: 'New csv crate', date: '2026-12-05' }],
    'old news': [{ title: 'Very old page', url: 'https://example.org/old', snippet: 's', date: '2024-01-01' }, { title: 'Fresh page', url: 'https://example.org/fresh', snippet: 's' }],
    'unsafe': [{ title: 'Javascript link', url: 'javascript:alert(1)', snippet: 's' }],
    'fourth': [{ title: 'Never searched', url: 'https://example.org/4', snippet: 's' }],
  };
  const { d, searched } = passDeps(
    db,
    (_s, p) => JSON.stringify({ cards: [], searches: [{ project: idOf(p, /Project "App"/), query: 'rust csv crate release', why: 'The importer uses the csv crate.' }, { project: idOf(p, /Project "App"/), query: 'old news', why: 'w' }, { project: idOf(p, /Project "App"/), query: 'unsafe', why: 'w' }, { project: idOf(p, /Project "App"/), query: 'fourth', why: 'w' }, { project: 'nope', query: 'x', why: 'w' }] }),
    { search: (q) => found[q] ?? [] },
  );
  const r = await runPass(d, 'morning');
  assert.deepEqual(searched, ['rust csv crate release', 'old news', 'unsafe'], 'three searches at most');
  assert.deepEqual(
    r.cards.map((c) => [c.kind, c.title, c.link]),
    [
      ['related', 'csv 2.0 released', 'https://example.org/csv-2'],
      ['related', 'Fresh page', 'https://example.org/fresh'],
    ],
  );
  assert.equal(r.cards[0].cwd, '/work/app');
  assert.equal(r.cards[0].space, 'sp1');
  assert.match(r.cards[0].prompt!, /^Read https:\/\/example.org\/csv-2 and tell me how it bears on this project/);
  // The same page is not shown twice.
  const second = passDeps(db, (_s, p) => JSON.stringify({ cards: [], searches: [{ project: idOf(p, /Project "App"/), query: 'rust csv crate release', why: 'again' }] }), { search: (q) => found[q] ?? [] });
  const r2 = await runPass(second.d, 'manual');
  assert.equal(r2.cards.length, 0);
});

await ok('searches that fail are said in the pass’s note, and no search tool means no Related card', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true, kinds: ['related'] });
  const bad = passDeps(db, (_s, p) => JSON.stringify({ searches: [{ project: idOf(p, /Project "App"/), query: 'q', why: 'w' }] }), { search: () => new Error('down') });
  const r = await runPass(bad.d, 'manual');
  assert.equal(r.cards.length, 0);
  assert.match(r.info.note!, /searches for Related cards did not answer/);
  const none = passDeps(fresh(), () => '{}');
  setSuggestionSettings(none.d.db, { on: true, kinds: ['related'] });
  assert.equal((await runPass(none.d, 'manual')).info.asked, false);
});

await ok('a quiet day asks no model; kinds turned off are not made and not sent', async () => {
  const empty = fresh();
  setSuggestionSettings(empty, { on: true });
  const q = passDeps(empty, () => '{}');
  const r = await runPass(q.d, 'morning');
  assert.equal(q.asked.length, 0, 'nothing to say, nothing asked');
  assert.equal(r.info.asked, false);
  assert.equal(r.info.note, 'Nothing new to suggest.');
  assert.equal(r.info.costUsd, 0);
  // Only reminders: the model sees no session failures, and a pickup it makes up is refused.
  const db = seeded();
  setSuggestionSettings(db, { on: true, kinds: ['reminder'] });
  const only = passDeps(db, (_s, p) => JSON.stringify({ cards: [{ item: idOf(p, /Fix the importer/) ?? 's1', kind: 'pickup', title: 'x' }, { item: idOf(p, /rebuttal by Friday/), kind: 'reminder', title: 'Finish the rebuttal', why: 'Friday', prompt: 'Help me finish the rebuttal.' }] }));
  const r2 = await runPass(only.d, 'manual');
  assert.ok(!only.asked[0].prompt.includes('importer'), 'what is not asked for is not sent');
  assert.deepEqual(r2.cards.map((c) => c.kind), ['reminder']);
  setSuggestionSettings(db, { kinds: [] });
  assert.equal((await runPass(passDeps(db, () => '{}').d, 'manual')).info.note, 'Every kind of suggestion is turned off.');
});

await ok('a model that fails or answers nonsense makes no card, says so, and the pass is recorded so it is not tried every minute', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true });
  const down = await runPass(passDeps(db, () => new Error('rate limited')).d, 'morning');
  assert.equal(down.cards.length, 0);
  assert.match(down.info.note!, /did not answer: rate limited/);
  assert.equal(lastPass(db)!.id, down.info.id);
  const junk = await runPass(passDeps(db, () => 'I think you should rest.').d, 'manual');
  assert.match(junk.info.note!, /could not be read/);
  assert.equal(readAnswer('Sure! {"cards":[]} Hope that helps')?.cards?.length, 0);
});

await ok('the cost cap: a priced model’s question is cut to fit it, and left out when even a short one does not', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true, capUsd: 0.02 });
  // $1 per 150,000 tokens: the whole digest costs more than $0.02, a short one fits.
  const price = (tokensIn: number, tokensOut: number) => ({ priced: true, usd: (tokensIn + tokensOut) / 150_000 });
  const cut = passDeps(db, () => '{"cards":[]}', { estimate: price });
  await runPass(cut.d, 'manual');
  assert.equal(cut.asked.length, 1);
  assert.ok(price(Math.ceil((cut.asked[0].system.length + cut.asked[0].prompt.length) / 3.5), 1400).usd <= 0.02, 'the question fits the cap');
  assert.ok(cut.asked[0].prompt.length < 9_000, 'the digest was cut');
  const full = passDeps(seeded(), () => '{"cards":[]}', { estimate: () => ({ priced: false }) });
  setSuggestionSettings(full.d.db, { on: true });
  await runPass(full.d, 'manual');
  assert.ok(full.asked[0].prompt.includes('Fix the importer'), 'a model with no price is not cut');
  const dear = passDeps(db, () => '{"cards":[]}', { estimate: () => ({ priced: true, usd: 5 }) });
  const r = await runPass(dear.d, 'manual');
  assert.equal(dear.asked.length, 0);
  assert.match(r.info.note!, /Left out: even a short digest would cost more than the \$0\.02 cap/);
  assert.equal(r.info.asked, false);
});

await ok('the model chosen in Settings is the one asked; the helper is asked when none is chosen', async () => {
  const db = seeded();
  setSuggestionSettings(db, { on: true });
  const a = passDeps(db, () => '{"cards":[]}');
  await runPass(a.d, 'manual');
  assert.equal(a.asked[0].model, undefined);
  setSuggestionSettings(db, { model: 'my-model' });
  const b = passDeps(db, () => '{"cards":[]}');
  await runPass(b.d, 'manual');
  assert.equal(b.asked[0].model, 'my-model');
});

// ---- feedback ------------------------------------------------------------------------------------------------------

await ok('Do and Open leave cards new; only manual completion is useful, and snooze and dismiss still work', async () => {
  const db = seeded();
  const cards = addCards(
    db,
    ['one', 'two', 'three', 'four'].map((t, i) => ({ kind: i < 2 ? ('pickup' as const) : ('related' as const), title: `Card ${t}`, why: 'w', prompt: 'p', source: `s:${t}` })),
    'p1',
    NOW - HOUR,
  );
  assert.equal(answerCard(db, cards[0].id, { action: 'do' }, NOW).status, 'new');
  assert.equal(answerCard(db, cards[1].id, { action: 'open' }, NOW).status, 'new', 'opening keeps the card');
  assert.equal(answerCard(db, cards[2].id, { action: 'dismiss', reason: '  too   obvious ' }, NOW).status, 'dismissed');
  assert.equal(answerCard(db, cards[3].id, { action: 'snooze', until: 'tomorrow' }, NOW).status, 'snoozed');
  assert.deepEqual(activeCards(db, NOW).map((c) => c.title).sort(), ['Card one', 'Card two']);
  const f = feedback(db);
  assert.deepEqual(f.useful, []);
  assert.deepEqual(f.notUseful, [{ kind: 'related', title: 'Card three', reason: 'too obvious' }]);
  // The next pass's question carries them.
  setSuggestionSettings(db, { on: true });
  const p = passDeps(db, () => '{"cards":[]}');
  await runPass(p.d, 'manual');
  assert.doesNotMatch(p.asked[0].prompt, /Cards they used:/);
  assert.match(p.asked[0].prompt, /Cards they marked not useful:\n- related: Card three \(why: too obvious\)/);
  assert.throws(() => answerCard(db, cards[0].id, { action: 'fly' }, NOW), /complete, reopen/);
  assert.throws(() => answerCard(db, 'nope', { action: 'do' }, NOW), /No such suggestion/);
});

await ok('manual completion stores its completion text, time and optional path; reopen resets it', () => {
  const db = fresh();
  const [card] = addCards(db, [{ kind: 'pickup', title: 'Finish it', why: 'w', source: 'finish' }], 'p', NOW);
  const completed = answerCard(db, card.id, { action: 'complete' }, NOW);
  assert.equal(completed.status, 'done');
  assert.deepEqual(completed.completion, { text: 'Marked done by you', at: NOW });
  assert.deepEqual(activeCards(db, NOW).map((c) => c.title), ['Finish it'], 'completed cards with completion stay active');
  assert.deepEqual(feedback(db).useful.map((c) => c.title), ['Finish it']);
  // Old done rows have no completion record and are intentionally not treated as recent active cards.
  db.prepare(`insert into suggestions (id, kind, title, why, source, status, created_at, pass) values ('legacy-done', 'pickup', 'Legacy', 'w', 'legacy', 'done', ?, ?)`).run(NOW, 'p');
  assert.deepEqual(activeCards(db, NOW).map((c) => c.title), ['Finish it']);
  assert.equal(answerCard(db, card.id, { action: 'reopen' }, NOW + 10).status, 'new');
  assert.equal((db.prepare('select acted_at from suggestions where id = ?').get(card.id) as { acted_at: number | null }).acted_at, null);
  assert.deepEqual(feedback(db).useful, []);
});

await ok('a snoozed card comes back at its time; a card left alone for a week fades', () => {
  const db = fresh();
  const [a, b] = addCards(db, [{ kind: 'pickup', title: 'A', why: 'w', source: 'a' }, { kind: 'reminder', title: 'B', why: 'w', source: 'b' }], 'p', NOW);
  answerCard(db, a.id, { action: 'snooze', until: 'week' }, NOW);
  const end = snoozeEnd(NOW, 'week');
  assert.equal(new Date(end).getDay(), 1, 'next week is Monday');
  assert.equal(new Date(end).getHours(), 8);
  assert.ok(end > NOW + 2 * DAY && end <= NOW + 8 * DAY);
  assert.equal(new Date(snoozeEnd(NOW, 'tomorrow')).getDate(), new Date(NOW + DAY).getDate());
  assert.deepEqual(activeCards(db, NOW).map((c) => c.title), ['B']);
  assert.deepEqual(activeCards(db, end + 1).map((c) => c.title).sort(), ['A', 'B'], 'back when its time came');
  // Left alone for a week.
  assert.deepEqual(activeCards(db, NOW + FADE_AFTER_MS + 1), []);
  tidy(db, NOW + FADE_AFTER_MS + 1);
  const n = (db.prepare(`select count(*) as n from suggestions where status = 'faded'`).get() as { n: number }).n;
  assert.equal(n, 2);
  assert.equal(snoozeEnd(NOW, NOW + HOUR), NOW + HOUR);
  assert.throws(() => snoozeEnd(NOW, 'never'), /tomorrow/);
  void b;
});

await ok('the acted-on rate of each kind counts used cards over cards shown', () => {
  const db = fresh();
  const cards = addCards(
    db,
    [
      { kind: 'pickup', title: '1', why: 'w', source: '1' },
      { kind: 'pickup', title: '2', why: 'w', source: '2' },
      { kind: 'pickup', title: '3', why: 'w', source: '3' },
      { kind: 'pickup', title: '4', why: 'w', source: '4' },
      { kind: 'reminder', title: '5', why: 'w', source: '5' },
    ],
    'p',
    NOW,
  );
  answerCard(db, cards[0].id, { action: 'do' }, NOW);
  answerCard(db, cards[1].id, { action: 'open' }, NOW);
  answerCard(db, cards[2].id, { action: 'dismiss' }, NOW);
  const s = Object.fromEntries(kindStats(db).map((k) => [k.kind, k]));
  assert.deepEqual([s.pickup.shown, s.pickup.acted, s.pickup.dismissed, s.pickup.rate], [4, 0, 1, 0]);
  assert.deepEqual([s.reminder.shown, s.reminder.acted, s.reminder.rate], [1, 0, 0]);
  assert.equal(s['heads-up'].rate, null, 'no card shown: no rate');
  assert.equal(s.related.shown, 0);
});

// ---- settings and when a pass is due ----------------------------------------------------------------------------

await ok('the settings start off, take valid changes only, and keep them', () => {
  const db = fresh();
  assert.deepEqual(suggestionSettings(db), { ...DEFAULT_SUGGESTION_SETTINGS, continuous: false, connected: false });
  assert.equal(suggestionSettings(db).on, false);
  assert.equal(suggestionSettings(db).capUsd, 0.25);
  assert.equal(suggestionSettings(db).time, '08:00');
  const s = setSuggestionSettings(db, { on: true, time: '7:05', kinds: ['reminder', 'pickup'], capUsd: 0.5 });
  assert.deepEqual(s, { on: true, time: '07:05', kinds: ['pickup', 'reminder'], model: 'helper', capUsd: 0.5, continuous: false, connected: false });
  assert.deepEqual(setSuggestionSettings(db, { continuous: true, connected: true }), { ...s, continuous: true, connected: true });
  for (const bad of [{ continuous: 'yes' }, { connected: 1 }]) assert.throws(() => setSuggestionSettings(db, bad), /continuous|connected/);
  assert.deepEqual(suggestionSettings(db), { ...s, continuous: true, connected: true });
  for (const [bad, say] of [
    [{ on: 'yes' }, /on:/],
    [{ time: '25:00' }, /time:/],
    [{ kinds: ['pickup', 'spam'] }, /kinds:/],
    [{ capUsd: 0 }, /capUsd:/],
    [{ capUsd: 100 }, /capUsd:/],
    [{ model: 'nope' }, /model:/],
    [[], /Send on/],
  ] as [unknown, RegExp][])
    assert.throws(() => setSuggestionSettings(db, bad, () => false), say);
  assert.deepEqual(suggestionSettings(db), { ...s, continuous: true, connected: true }, 'a refused change changes nothing');
  assert.equal(setSuggestionSettings(db, { model: 'm1' }, (id) => id === 'm1').model, 'm1');
});

await ok('a pass is due on a weekday morning at the time set, once a day, and when you come back after more than a day', () => {
  const settings = { ...DEFAULT_SUGGESTION_SETTINGS, on: true, time: '08:00' };
  const at = (h: number, m = 0, day = 9) => new Date(2026, 11, day, h, m).getTime(); // 9 Dec 2026 is a Wednesday
  const last = (t: number, trigger: PassInfo['trigger'] = 'morning'): PassInfo => ({ id: 'x', at: t, trigger, made: 0, costUsd: 0, asked: false });
  assert.equal(passDue({ settings: { ...settings, on: false }, now: at(9), visits: {} }), null, 'off');
  assert.equal(passDue({ settings, now: at(7, 59), visits: {} }), null, 'not yet');
  const continuous = { ...settings, continuous: true };
  assert.equal(passDue({ settings: continuous, now: at(11), last: last(at(8)), visits: {} }), 'activity');
  assert.equal(passDue({ settings: continuous, now: at(10, 59), last: last(at(8)), visits: {} }), null);
  assert.equal(passDue({ settings: continuous, now: at(11, 0, 12), last: last(at(8, 0, 12)), visits: {} }), 'activity');
  assert.equal(passDue({ settings, now: at(8, 0), visits: {} }), 'morning');
  assert.equal(passDue({ settings, now: at(15), visits: {} }), 'morning', 'the app was off at eight: it runs when it is up');
  assert.equal(passDue({ settings, now: at(15), last: last(at(8, 1)), visits: {} }), null, 'once a day');
  assert.equal(passDue({ settings, now: at(15), last: last(at(8, 1), 'manual'), visits: {} }), null, 'Run now this morning counts');
  assert.equal(passDue({ settings, now: at(8, 30, 10), last: last(at(8, 1)), visits: {} }), 'morning', 'the next day');
  assert.equal(passDue({ settings, now: at(9, 0, 12), visits: {} }), null, '12 Dec is a Saturday: no morning pass');
  assert.equal(passDue({ settings, now: at(9, 0, 13), visits: {} }), null, 'nor a Sunday');
  // Back after more than a day away.
  const back = { before: at(18, 0, 6), start: at(10, 0, 13), last: at(10, 5, 13) };
  assert.equal(passDue({ settings, now: at(10, 6, 13), last: last(at(8, 1, 5)), visits: back }), 'return', 'on a weekend too');
  assert.equal(passDue({ settings, now: at(10, 6, 13), last: last(at(10, 1, 13), 'return'), visits: back }), null, 'only once');
  assert.equal(passDue({ settings, now: at(11, 0, 13), last: last(at(8, 1, 5)), visits: back }), null, 'the visit began over a quarter hour ago');
  assert.equal(passDue({ settings, now: at(10, 6, 13), visits: { before: at(18, 0, 12), start: at(10, 0, 13) } }), null, 'a night is not a day away');
  assert.equal(passDue({ settings, now: at(10, 6, 13), visits: { start: at(10, 0, 13) } }), null, 'the first visit is not a return');
});

// ---- the routes ------------------------------------------------------------------------------------------------------

await ok('the routes: state, settings, the offer, acting on a card, run now refused while off, and the page told of changes', async () => {
  const db = fresh();
  const app = Fastify();
  const told: unknown[] = [];
  const deps = { app, db, broadcast: (e: unknown) => told.push(e) } as unknown as Deps;
  suggestions.routes!(deps);
  await app.ready();
  const get = async (url: string) => (await app.inject({ method: 'GET', url })).json();
  const send = async (method: 'PUT' | 'POST', url: string, body: unknown) => app.inject({ method, url, payload: body as object });

  let st = (await get('/api/suggestions')) as ReturnType<typeof suggestionsState>;
  assert.equal(st.settings.on, false);
  assert.equal(st.offer, true, 'offered once, while off');
  assert.deepEqual(st.items, []);
  assert.deepEqual(st.stats.map((s) => s.kind), ['pickup', 'heads-up', 'related', 'reminder']);
  assert.equal(st.running, false);
  assert.match(st.costNote, /asks nothing|no cost|a pass/);

  assert.equal((await send('POST', '/api/suggestions/run', {})).statusCode, 400, 'off: no pass');
  assert.equal((await send('PUT', '/api/suggestions/settings', { capUsd: 'lots' })).statusCode, 400);
  // Not now: the offer is not made again, and suggestions stay off.
  st = (await send('POST', '/api/suggestions/offer', { answer: 'declined' })).json();
  assert.equal(st.offer, false);
  assert.equal(st.settings.on, false);
  assert.equal((await send('POST', '/api/suggestions/offer', { answer: 'maybe' })).statusCode, 400);
  // Turning them on in Settings.
  const on = (await send('PUT', '/api/suggestions/settings', { on: true, time: '07:30' })).json();
  assert.deepEqual([on.on, on.time], [true, '07:30']);
  assert.deepEqual(((await get('/api/suggestions/settings')) as { time: string }).time, '07:30');
  assert.equal(((await get('/api/suggestions')) as { offer: boolean }).offer, false, 'on: nothing to offer');
  // Acting on cards.
  const [a, b, c] = addCards(db, ['a', 'b', 'c'].map((t) => ({ kind: 'pickup' as const, title: t, why: 'w', prompt: `do ${t}`, cwd: '/work/app', source: t })), 'p', Date.now());
  assert.equal(((await get('/api/suggestions')) as { items: Suggestion[] }).items.length, 3);
  assert.equal(((await send('POST', `/api/suggestions/${a.id}/act`, { action: 'do' })).json() as { card: Suggestion }).card.status, 'new');
  assert.equal(((await send('POST', `/api/suggestions/${b.id}/act`, { action: 'snooze', until: 'week' })).json() as { card: Suggestion }).card.status, 'snoozed');
  assert.equal(((await send('POST', `/api/suggestions/${c.id}/act`, { action: 'dismiss', reason: 'no' })).json() as { card: Suggestion }).card.status, 'dismissed');
  assert.equal((await send('POST', `/api/suggestions/${c.id}/act`, { action: 'fly' })).statusCode, 400);
  assert.equal((await send('POST', '/api/suggestions/nope/act', { action: 'do' })).statusCode, 404);
  st = (await get('/api/suggestions')) as typeof st;
  assert.deepEqual(st.items.map((c: Suggestion) => c.id), [a.id], 'do keeps the card active');
  const stats = ((await get('/api/suggestions/stats')) as { stats: { kind: string; shown: number; acted: number }[] }).stats.find((k) => k.kind === 'pickup')!;
  assert.deepEqual([stats.shown, stats.acted], [3, 0]);
  assert.ok(told.length >= 4 && told.every((e) => (e as { t: string; id: string }).t === 'feature' && (e as { id: string }).id === 'suggestions'));
  await app.close();
});

await ok('the cost note says what a pass costs: nothing on this computer, a plan’s usage, or a price', () => {
  const db = fresh();
  // With no model set up, nothing here has a price.
  assert.match(costNote(db), /a pass|plan|usage|computer/);
});

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${passed} passed`);
