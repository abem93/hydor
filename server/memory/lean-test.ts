// Checks for the leaner store: note types, the archived status, remember's near-notes check and event notes, and the
// tidy-up's steps that type notes, archive events, dissolve small topics and give notes an area
// (the helper is a stub, the embedder a made-up one). Build and run with a scratch data folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/memory/lean-test.ts
//   DATA_DIR=/tmp/hydor-test-lean node dist/dev/lean-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { MemoryChange, MemoryEntry } from '../../shared/memory.ts';
import Fastify from 'fastify';
import { openDb } from '../db.ts';
import type { Deps, RunCtx } from '../features/types.ts';
import { memoryRoutes } from './routes.ts';
import { backfill, setEmbedderForTests } from './embed.ts';
import { areaOf } from './inject.ts';
import { archiveEvents, dissolveTopics, giveAreas, typeNotes, TYPE_ASKS, TYPE_BATCH, type WikiAreas } from './lean.ts';
import { memoryParts } from './inject.ts';
import * as store from './store.ts';
import { tidy, undoTidy, type Ask } from './tidy.ts';
import { memoryTools, NEAR } from './tools.ts';
import * as vec from './vectors.ts';
import { findNotes } from './search.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-lean-test-'));
const db = openDb(path.join(tmp, 'test.db'));
const repo = path.join(tmp, 'shop');
fs.mkdirSync(path.join(repo, '.git'), { recursive: true });
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);
const DAY = 86400_000;

const G = { scope: 'global' as const, scopeKey: '' };
const R = { scope: 'repo' as const, scopeKey: repo };
const add = (place: store.Place, text: string, o: { at?: number; type?: MemoryEntry['type']; expiresAt?: number; basis?: 'user' | 'checked' | 'inferred' } = {}) =>
  store.addEntry(db, { ...place, text, type: o.type, expiresAt: o.expiresAt, basis: o.basis }, { source: 'agent', at: o.at });

// A made-up embedder: each word a fixed random direction, a text the sum of its words'.
const directions = new Map<string, Float32Array>();
function direction(w: string): Float32Array {
  let v = directions.get(w);
  if (v) return v;
  let s = 0;
  for (const ch of w) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = (i: number) => {
    let h = (s ^ Math.imul(i + 1, 0x9e3779b9)) >>> 0;
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32 - 0.5;
  };
  v = new Float32Array(vec.DIM).map((_, i) => rnd(3 * i) + rnd(3 * i + 1) + rnd(3 * i + 2));
  directions.set(w, v);
  return v;
}
function fake(text: string): Float32Array {
  const v = new Float32Array(vec.DIM);
  for (const w of store.words(text)) {
    const d = direction(w);
    for (let i = 0; i < vec.DIM; i++) v[i] += d[i];
  }
  const n = Math.hypot(...v) || 1;
  return v.map((x) => x / n);
}
const useFakeEmbedder = () => setEmbedderForTests(async (texts) => texts.map(fake));

const toolCtx = (key: string, cwd: string): RunCtx => ({ runId: 'r', key, agent: 'claude', cwd, deps: { db, broadcast() {}, sessions: { summary: () => null, timeline: async () => ({ parser: { items: [{ kind: 'user', id: 'u1', text: 'Please carry on with the task.' }] } }) } } as unknown as RunCtx['deps'] });
const remember = (ctx: RunCtx, a: Record<string, unknown>) => memoryTools(ctx).find((t) => t.name === 'remember')!.run(a, ctx).then(String);
const forgetTool = (ctx: RunCtx, a: Record<string, unknown>) => memoryTools(ctx).find((t) => t.name === 'forget')!.run(a, ctx).then(String);

// ---- the store -------------------------------------------------------------------------------------------

test('an older database gets the type and area columns; a note keeps its type and area', () => {
  const file = path.join(tmp, 'old.db');
  const old = new (db.constructor as typeof import('better-sqlite3'))(file);
  old.exec(`create table memory_entries (id integer primary key autoincrement, scope text not null, scope_key text not null default '', text text not null,
    status text not null default 'active', created_at integer not null, updated_at integer not null, session text, turn text, source text not null default 'auto');
    insert into memory_entries (scope, text, created_at, updated_at) values ('global', 'Prefers metric units.', 1, 1);`);
  old.close();
  const up = openDb(file);
  const e = store.entries(up)[0];
  assert.equal(e.type, undefined);
  assert.equal(e.area, undefined);
  const n = store.addEntry(up, { scope: 'global', scopeKey: '', text: 'Never push on Fridays.', type: 'rule', area: 'Shipping' }, { source: 'agent' });
  assert.deepEqual([n.type, n.area], ['rule', 'Shipping']);
  assert.equal(store.addEntry(up, { scope: 'global', scopeKey: '', text: 'Another.', type: 'nonsense' as never }, { source: 'agent' }).type, undefined, 'an unknown type is none');
  up.close();
});

test('archived: kept for good, out of what agents get, the index and the search; restorable; the sweep keeps it; an event note is archived when its end passes', async () => {
  useFakeEmbedder();
  const now = Date.now();
  const rule = add(R, 'Never run the build in the live checkout of the shop.', { type: 'rule' });
  const ev = add(R, 'The shop 2.0 release shipped yesterday.', { type: 'event', expiresAt: now + 1000 });
  const plain = add(R, 'The shop shows a banner until the sale ends.', { type: 'fact', expiresAt: now + 1000 });
  await backfill(db);
  assert.equal(store.expireDue(db, now + 5000), 2);
  assert.equal(store.getEntry(db, ev.id)!.status, 'archived', 'an event is archived at its end date');
  assert.equal(store.history(db, ev.id)[0].why, store.EVENT_WHY);
  assert.equal(store.getEntry(db, plain.id)!.status, 'deleted', 'anything else is deleted as before');
  assert.deepEqual(store.entries(db, { scope: 'repo', scopeKey: repo }).map((e) => e.id), [rule.id], 'not in the active list');
  assert.deepEqual(store.entries(db, { status: 'archived' }).map((e) => e.id), [ev.id]);
  assert.equal(store.memoryCounts(db).repo, 1);
  assert.equal((await findNotes(db, { places: [R], query: 'shop release shipped', limit: 10 })).some((f) => f.entry.id === ev.id), false, 'not found as an active note');
  assert.ok(!(await memoryParts(db, { cwd: repo, session: false, now })).stable.includes('2.0 release'), 'not in the instructions');
  // The sweep keeps it for good (a deleted one goes after 30 days).
  store.sweep(db, now + 400 * DAY);
  assert.equal(store.getEntry(db, ev.id)?.status, 'archived');
  assert.equal(store.getEntry(db, plain.id), null);
  // Restoring brings it back without its passed end date.
  assert.equal(store.restoreEntry(db, ev.id, { source: 'user', at: now + 6000 }), true);
  const back = store.getEntry(db, ev.id)!;
  assert.deepEqual([back.status, back.expiresAt], ['active', undefined]);
  assert.equal(store.archiveEntry(db, ev.id, { source: 'user' }), true);
  assert.equal(store.archiveEntry(db, ev.id, { source: 'user' }), false, 'already archived');
});

// ---- remember --------------------------------------------------------------------------------------------

test('remember: a type for the note (fact by default), an event note ends in 14 days, a wrong type is an error', async () => {
  const ctx = toolCtx('claude:lean-type', repo);
  const tool = memoryTools(ctx).find((t) => t.name === 'remember')!;
  const props = (tool.inputSchema as { properties: Record<string, unknown> }).properties;
  assert.ok(props.type && !props.distinct, 'type is a parameter, distinct is not');
  assert.match(tool.description, /"type"/);
  const a = await remember(ctx, { text: 'Deploys of the shop go out on Thursdays.', scope: 'repo' });
  assert.match(a, /^Remembered as #\d+ \(this project\)\.$/);
  assert.equal(store.entries(db, { scope: 'repo' })[0].type, 'fact', 'missing means fact');
  const before = Date.now();
  const e = await remember(ctx, { text: 'The shop 2.1 release went out today, so the old checkout is gone.', scope: 'repo', type: 'event' });
  const id = Number(/#(\d+)/.exec(e)![1]);
  const got = store.getEntry(db, id)!;
  assert.equal(got.type, 'event');
  assert.ok(got.expiresAt! >= before + 14 * DAY - 1000 && got.expiresAt! <= Date.now() + 14 * DAY + 1000, 'ends in 14 days');
  assert.match(e, /until \d{4}-\d\d-\d\d/);
  assert.match(e, /event note is kept 14 days, then archived.*rule or pitfall/);
  const d30 = new Date(Date.now() + 30 * DAY);
  const until = `${d30.getFullYear()}-${String(d30.getMonth() + 1).padStart(2, '0')}-${String(d30.getDate()).padStart(2, '0')}`;
  const given = await remember(ctx, { text: 'The Black Friday freeze starts next month.', scope: 'repo', type: 'event', until });
  assert.ok(!/kept 14 days/.test(given), 'with its own end date: nothing said of the 14 days');
  assert.match(given, new RegExp(`until ${until}`));
  await assert.rejects(remember(ctx, { text: 'Something.', scope: 'repo', type: 'story' }), /type should be one of/);
  // A session's own notes go with the session: an event there has no 14 days.
  await remember(ctx, { text: 'The run finished its first build.', scope: 'session', type: 'event' });
  assert.equal(store.entries(db, { scope: 'session', scopeKey: 'claude:lean-type' })[0].expiresAt, undefined);
});

test('remember: the note is saved at once, and the notes of its place that say nearly the same are shown with the answer (up to 3, 120 characters each); findings count; without meaning no check', async () => {
  useFakeEmbedder();
  const ctx = toolCtx('claude:lean-near', repo);
  const first = await remember(ctx, { text: 'Always run the unit tests of the shop checkout before committing the changes and lint.', scope: 'repo', type: 'rule' });
  const id = Number(/#(\d+)/.exec(first)![1]);
  assert.ok(!/says nearly the same|keeps notes/.test(first), 'nothing near: nothing added');
  await backfill(db);
  const near = await remember(ctx, { text: 'Always run the unit tests of the shop checkout before pushing the changes and lint.', scope: 'repo', type: 'rule' });
  const newId = Number(/^Remembered as #(\d+)/.exec(near)![1]);
  assert.equal(store.getEntry(db, newId)!.status, 'active', 'saved');
  assert.equal(store.entries(db, { scope: 'repo' }).length, 2);
  assert.match(near, /\nMemory also keeps notes here that say nearly the same:\n#\d+: Always run the unit tests/);
  assert.ok(near.includes(`#${id}: Always run the unit tests`) && !near.includes(`#${newId}: `), 'the older one, not itself');
  assert.ok(near.endsWith(`If yours repeats or corrects one of these, keep one: call remember with replaces: <that number> and the merged text, then forget #${newId}.`));
  assert.ok(!/distinct/.test(near));
  const props = (memoryTools(ctx).find((t) => t.name === 'remember')!.inputSchema as { properties: Record<string, unknown> }).properties;
  assert.equal(props.distinct, undefined, 'no distinct parameter');
  // Unrelated notes get no list.
  assert.ok(!/nearly the same/.test(await remember(ctx, { text: 'The catalogue photos are taken in the studio on Fridays.', scope: 'repo' })));
  // At most three, each cut at 120 characters.
  const long = 'Always run the unit tests of the shop checkout before committing the changes and lint, and read the output of the linter closely for warnings that are about the checkout itself';
  for (const w of ['pushing', 'merging', 'tagging']) await remember(ctx, { text: `${long} ${w}.`, scope: 'repo' });
  await backfill(db);
  const many = await remember(ctx, { text: `${long} releasing.`, scope: 'repo' });
  const listed = many.split('\n').filter((l) => /^#\d+: /.test(l));
  assert.equal(listed.length, 3);
  assert.ok(listed.every((l) => l.replace(/^#\d+: /, '').length <= 120));
  // A finding of the place counts too.
  store.addEntry(db, { scope: 'repo', scopeKey: repo, text: '', finding: { verdict: 'worked', statement: 'Caching the catalogue pages at the edge cut load times in half.', evidence: [] } as never }, { source: 'agent' });
  await backfill(db);
  const f = await remember(ctx, { text: 'Caching the catalogue pages at the edge cut the load times in half.', scope: 'repo' });
  assert.match(f, /^Remembered as/);
  assert.match(f, /\(a finding\)/);
  // Replacing a note, as the line says, and forgetting the new one.
  assert.match(await remember(ctx, { text: 'Always run the unit tests of the shop checkout before committing the changes, and the lint.', replaces: id }), /^Updated #/);
  assert.match(await forgetTool(ctx, { id: newId }), /^Forgot #/);
  // Without search by meaning there is nothing to compare.
  setEmbedderForTests(null);
  const plain = await remember(ctx, { text: 'Always run the unit tests of the shop checkout before committing the changes, and the lint, again.', scope: 'repo' });
  assert.match(plain, /^Remembered as #\d+ \(this project\)\.$/);
  assert.ok(NEAR === 0.8);
});

test('remember and forget reach an archived note by its number: a correction brings it back, forget deletes it', async () => {
  const ctx = toolCtx('claude:lean-arch', repo);
  const e = add(R, 'The shop 1.9 release went out.', { type: 'event' });
  store.archiveEntry(db, e.id, { source: 'auto' });
  await memoryTools(ctx).find((t) => t.name === 'recall')!.run({ query: `#${e.id}` }, ctx);
  assert.match(await remember(ctx, { text: 'The shop 1.9 release went out and its migration is done.', replaces: e.id }), /^Updated #/);
  assert.equal(store.getEntry(db, e.id)!.status, 'active', 'wanted again');
  store.archiveEntry(db, e.id, { source: 'auto' });
  assert.match(await forgetTool(ctx, { id: e.id }), /^Forgot #/);
  assert.equal(store.getEntry(db, e.id)!.status, 'deleted');
});

// ---- the routes ------------------------------------------------------------------------------------------

test('the routes: archived notes are listed (and searched) apart from the active ones, and restored; deleting one works', async () => {
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) => reply.code((error as { status?: number }).status ?? 500).send({ error: (error as Error).message }));
  memoryRoutes({ app, db, broadcast() {}, sessions: { summary: () => null } } as unknown as Deps);
  await app.ready();
  const live = add(R, 'The shop uses Stripe for payments.', { type: 'fact' });
  const old = add(R, 'The shop 1.0 release went out with Stripe.', { type: 'event' });
  const other = add(R, 'The shop 1.1 release went out.', { type: 'event' });
  store.archiveEntry(db, old.id, { source: 'auto' });
  store.archiveEntry(db, other.id, { source: 'auto' });
  const get = async (q: string) => ((await app.inject({ method: 'GET', url: `/api/memory/entries?scope=repo&key=${encodeURIComponent(repo)}${q}` })).json().entries as MemoryEntry[]).map((e) => e.id);
  assert.deepEqual(await get(''), [live.id]);
  assert.deepEqual((await get('&status=archived')).sort(), [old.id, other.id].sort());
  assert.deepEqual(await get('&status=archived&q=stripe'), [old.id], 'a search of the archive');
  assert.deepEqual(await get('&q=release'), [], 'the active search leaves them out');
  const entry = (await app.inject({ method: 'GET', url: `/api/memory/entries?ids=${old.id}` })).json().entries[0] as MemoryEntry;
  assert.deepEqual([entry.status, entry.type], ['archived', 'event']);
  const r = await app.inject({ method: 'POST', url: `/api/memory/entries/${old.id}/restore` });
  assert.equal(r.statusCode, 200, r.body);
  assert.deepEqual([store.getEntry(db, old.id)!.status, store.history(db, old.id)[0].action], ['active', 'restored']);
  assert.equal((await app.inject({ method: 'POST', url: `/api/memory/entries/${old.id}/restore` })).statusCode, 404, 'not archived any more');
  assert.equal((await app.inject({ method: 'DELETE', url: `/api/memory/entries/${other.id}` })).statusCode, 200);
  assert.equal(store.getEntry(db, other.id)!.status, 'deleted');
  await app.close();
});

// ---- the tidy-up's steps ---------------------------------------------------------------------------------

test('types: untyped notes are classified 60 to a question, at most 3 questions; wrong answers are ignored; undo', async () => {
  const now = Date.now();
  const notes = Array.from({ length: 200 }, (_, i) => add(R, `Note number ${i} about the shop.`, { at: now - i * 1000 }));
  add(R, 'Already typed.', { type: 'rule' });
  const asked: number[] = [];
  const ask: Ask = async ({ prompt }) => {
    const ids = [...prompt.matchAll(/^\[(\d+)\]/gm)].map((m) => Number(m[1]));
    asked.push(ids.length);
    return { types: [...ids.map((id, i) => ({ id, type: i % 2 ? 'event' : 'rule' })), { id: 99999, type: 'rule' }, { id: ids[0], type: 'story' }] };
  };
  const changes = await typeNotes(db, ask, now);
  assert.deepEqual(asked, [TYPE_BATCH, TYPE_BATCH, TYPE_BATCH]);
  assert.equal(TYPE_ASKS, 3);
  assert.equal(changes.length, 3 * TYPE_BATCH, 'an unknown id, and a second answer with a wrong type, are ignored');
  assert.ok(changes.every((c) => c.action === 'typed'));
  const typed = store.entries(db, { scope: 'repo' }).filter((e) => e.type);
  assert.equal(typed.length, changes.length + 1);
  assert.equal(store.entries(db, { scope: 'repo' }).filter((e) => !e.type).length, 200 - changes.length, 'the rest wait for the next tidy-up');
  assert.equal(store.getEntry(db, notes[0].id)!.updatedAt, now, 'typing does not change a note’s date');
  // A failing question: the ones before it stay.
  let n = 0;
  const flaky: Ask = async (q) => {
    if (++n === 2) throw new Error('down');
    return ask(q);
  };
  assert.ok((await typeNotes(db, flaky, now)).length > 0);
  const none: Ask = async () => {
    throw new Error('down');
  };
  add(R, 'A fresh untyped note.');
  await assert.rejects(typeNotes(db, none, now), /down/);
});

test('events: an event note older than 14 days with no end date is archived, not the younger ones or those with an end date', () => {
  const now = Date.now();
  const old = add(R, 'The shop 1.0 release went out.', { type: 'event', at: now - 15 * DAY });
  const young = add(R, 'The shop 1.1 release went out.', { type: 'event', at: now - 10 * DAY });
  const dated = add(R, 'The sale freeze is until the end of the month.', { type: 'event', at: now - 20 * DAY, expiresAt: now + DAY });
  const rule = add(R, 'Never deploy on Fridays.', { type: 'rule', at: now - 90 * DAY });
  const session = store.addEntry(db, { scope: 'session', scopeKey: 'claude:s', text: 'An old session event.', type: 'event' }, { source: 'agent', at: now - 30 * DAY });
  const changes = archiveEvents(db, now);
  assert.deepEqual(changes.map((c) => [c.action, c.entry, c.why]), [['archived', old.id, 'An event older than 14 days']]);
  assert.deepEqual([old, young, dated, rule, session].map((e) => store.getEntry(db, e.id)!.status), ['archived', 'active', 'active', 'active', 'active']);
  // A restored one gets its two weeks again.
  store.restoreEntry(db, old.id, { source: 'user' }, undefined);
  assert.equal(archiveEvents(db, now).length, 0);
});

test('topics: one that sums up fewer than three active notes is dissolved', () => {
  const now = Date.now();
  const mk = (n: number) => Array.from({ length: n }, (_, i) => add(R, `A note ${Math.random()} ${i}`));
  const big = store.addEntry(db, { ...R, kind: 'topic', text: 'Big topic' }, { source: 'auto' });
  store.setLinks(db, big.id, mk(4).map((e) => e.id));
  const small = store.addEntry(db, { ...R, kind: 'topic', text: 'Small topic' }, { source: 'auto' });
  const kids = mk(3);
  store.setLinks(db, small.id, kids.map((e) => e.id));
  assert.equal(dissolveTopics(db, now).length, 0, 'three are enough');
  store.archiveEntry(db, kids[0].id, { source: 'auto' });
  const changes = dissolveTopics(db, now);
  assert.deepEqual(changes.map((c) => [c.action, c.entry, c.why]), [['deleted', small.id, 'Fewer than three notes left']]);
  assert.equal(store.getEntry(db, big.id)!.status, 'active');
  assert.equal(store.getEntry(db, small.id)!.status, 'deleted');
  const profile = store.addEntry(db, { ...R, kind: 'profile', text: 'A profile' }, { source: 'auto' });
  assert.equal(dissolveTopics(db, now).length, 0, 'a profile stays');
  assert.equal(store.getEntry(db, profile.id)!.status, 'active');
});

// ---- areas -----------------------------------------------------------------------------------------------

test('areas: the first folders of the files a note names, else none; the wiki area whose hub reads most like the note; worked out again when the areas change', async () => {
  useFakeEmbedder();
  const now = Date.now();
  const a = add(R, 'The store module keeps the entries in SQLite.');
  const b = add(R, 'Translations live in the web dictionaries.');
  const c = add(R, 'A note with no files named.');
  db.prepare('insert into memory_anchors (entry, path) values (?, ?)').run(a.id, 'server/memory/store.ts');
  db.prepare('insert into memory_anchors (entry, path) values (?, ?)').run(b.id, 'web/src/i18n/de.json');
  await giveAreas(db, now, { wiki: () => null });
  assert.deepEqual([a, b, c].map((e) => store.getEntry(db, e.id)!.area), ['server/memory', 'web/src', undefined]);
  assert.equal(areaOf('web/src/i18n/de.json'), 'web/src');
  // With a wiki: the area whose hub's passages are most alike (at least 0.30), else the folders.
  const wikiNote = add(R, 'Sessions and their processes keep running after the server restarts, with their terminals attached.');
  const stray = add(R, 'Zebras graze quietly beside the lake.');
  await backfill(db);
  let wiki: WikiAreas | null = {
    sig: 'one',
    areas: [
      { name: 'Sessions and their processes', passages: ['Sessions and their processes keep running after the server restarts, with their terminals attached.'] },
      { name: 'Search and ranking', passages: ['Ranking of results by words and by meaning fused by rank.'] },
    ],
  };
  await giveAreas(db, now, { wiki: () => wiki });
  assert.equal(store.getEntry(db, wikiNote.id)!.area, 'Sessions and their processes');
  assert.equal(store.getEntry(db, stray.id)!.area, undefined, 'no hub alike enough: no area');
  assert.equal(store.getEntry(db, a.id)!.area, 'server/memory', 'no hub alike enough: the folders of its file');
  // The same areas again: only notes without one are looked at.
  store.setAreas(db, [{ id: b.id, area: 'Chosen by hand' }]);
  await giveAreas(db, now, { wiki: () => wiki });
  assert.equal(store.getEntry(db, b.id)!.area, 'Chosen by hand');
  // The wiki's areas changed: every note's area is worked out again.
  wiki = { sig: 'two', areas: [{ name: 'Elsewhere', passages: ['Something about elsewhere entirely different.'] }] };
  await giveAreas(db, now, { wiki: () => wiki });
  assert.equal(store.getEntry(db, b.id)!.area, 'web/src');
  assert.equal(store.getEntry(db, wikiNote.id)!.area, undefined);
});

// ---- the whole tidy-up ----------------------------------------------------------------------------------

test('tidy-up: types, then archives old events, dissolves, gives areas; every change can be undone; a failing step leaves the others', async () => {
  useFakeEmbedder();
  const now = Date.now();
  const ev = add(R, 'The shop 0.9 release went out.', { at: now - 30 * DAY });
  const g = [add(R, 'Ship the shop with the deploy script.'), add(R, 'Ship the shop on Thursdays only.')];
  store.setLinks(db, store.addEntry(db, { ...R, kind: 'topic', text: 'Dead topic' }, { source: 'auto' }).id, [g[0].id, g[1].id]);
  await backfill(db);
  const ask: Ask = async ({ system, prompt }) => {
    if (system.startsWith('You sort the notes')) return { types: [...prompt.matchAll(/^\[(\d+)\] .*?(release|ship)/gim)].map((m) => ({ id: Number(m[1]), type: /release/i.test(m[2]) ? 'event' : 'rule' })) };
    return {};
  };
  const r = await tidy(db, ask, now);
  assert.equal(r.error, undefined);
  assert.equal(r.upkeepError, undefined, r.upkeepError);
  assert.equal(store.getEntry(db, ev.id)!.status, 'archived', 'typed as an event, then archived: it is old');
  assert.ok(g.every((e) => store.getEntry(db, e.id)!.status === 'active'));
  assert.equal(store.entries(db, { kinds: ['topic'] }).length, 0, 'the topic with two notes left is gone');
  assert.ok(r.changes.some((c) => c.action === 'deleted' && c.why === 'Fewer than three notes left'));
  // Undo each kind.
  const idx = (f: (c: MemoryChange) => boolean | undefined) => r.changes.findIndex((c) => !!f(c));
  undoTidy(db, idx((c) => c.action === 'archived' && c.entry === ev.id));
  assert.equal(store.getEntry(db, ev.id)!.status, 'active');
  undoTidy(db, idx((c) => c.action === 'typed' && c.entry === ev.id));
  assert.equal(store.getEntry(db, ev.id)!.type, undefined);
  undoTidy(db, idx((c) => c.action === 'deleted' && c.why === 'Fewer than three notes left'));
  assert.equal(store.entries(db, { kinds: ['topic'] }).length, 1);
  // A step that fails does not stop the others.
  const broken: Ask = async ({ system }) => {
    if (system.startsWith('You sort the notes')) throw new Error('no answer');
    return {};
  };
  const r2 = await tidy(db, broken, now + 1000);
  assert.match(r2.upkeepError ?? '', /typing notes: no answer/);
  assert.equal(r2.error, undefined);
});

test('remember: an until date is reported and recalled on its local calendar day in several time zones', async () => {
  const original = process.env.TZ;
  try {
    for (const zone of ['UTC', 'America/Chicago', 'Asia/Tokyo']) {
      process.env.TZ = zone;
      store.clearAll(db);
      const date = new Date(Date.now() + 30 * DAY);
      const until = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      const ctx = toolCtx('claude:local-calendar', repo);
      const result = await remember(ctx, { text: 'The temporary office closes after the planned deadline.', scope: 'session', until });
      assert.match(result, new RegExp(`until ${until}`), zone);
      const entry = store.entries(db, { scope: 'session', scopeKey: ctx.key })[0];
      const end = new Date(entry.expiresAt!);
      assert.equal(end.getDate(), date.getDate(), zone);
      assert.equal(end.getHours(), 23, zone);
      assert.equal(end.getMinutes(), 59, zone);
      const recall = memoryTools(ctx).find(t => t.name === 'recall')!;
      assert.match(String(await recall.run({ scope: 'session' }, ctx)), new RegExp(`true until ${until}`), zone);
    }
  } finally {
    if (original === undefined) delete process.env.TZ; else process.env.TZ = original;
  }
});

// ---- run -------------------------------------------------------------------------------------------------

for (const [name, fn] of tests) {
  store.clearAll(db);
  setEmbedderForTests(null);
  vec.dropVectorCache(db);
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}\n     ${(e as Error).stack?.split('\n').slice(0, 5).join('\n     ')}`);
  }
}
setEmbedderForTests(null);
db.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${passed}/${tests.length} passed`);
process.exit(passed === tests.length ? 0 : 1);
