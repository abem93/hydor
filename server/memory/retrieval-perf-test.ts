// How long finding notes takes with the notes' keys: on a made-up store of 5,000 notes with 3 keys each, findNotes with
// every new key off (what it was) and with the shipped defaults, the query's vector given (no model). Prints both, and
// fails when the keys make it more than 1.5 times as slow. Build and run with a scratch data folder:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/memory/retrieval-perf-test.ts
//   DATA_DIR=/tmp/hydor-test-retrieval-perf node dist/dev/retrieval-perf-test.js
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { keysSchema } from './keys.ts';
import { checkRamNow, searchBudget } from './ram.ts';
import { findNotes, memoryTuning } from './search.ts';
import * as store from './store.ts';
import { fake, NOW, scratch, T0, useFakeEmbedder, useRealEmbedder } from './synthetic.ts';
import * as vec from './vectors.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const N = Number(process.env.PERF_NOTES) || 5000;
const KEYS = 3;
const ROUNDS = 150;
let seed = 7;
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
/** Words like a language's: letters only, 4 to 10 of them, so no word reads as a name and prefixes are not shared by many. */
const word = () => Array.from({ length: 4 + Math.floor(rnd() * 7) }, () => 'abcdefghijklmnopqrstuvwxyz'[Math.floor(rnd() * 26)]).join('');
const VOCAB = Array.from({ length: 1500 }, word);
const some = (n: number) => Array.from({ length: n }, () => VOCAB[Math.floor(rnd() * VOCAB.length)]).join(' ');

// Let the asynchronous macOS reading settle before the promise-only timing loop.
await checkRamNow();
console.log(`search cache budget: ${searchBudget()} bytes`);
useFakeEmbedder();
const s = scratch();
const { db } = s;
keysSchema(db);
const t0 = performance.now();
const ids: number[] = [];
db.transaction(() => {
  for (let i = 0; i < N; i++) ids.push(store.addEntry(db, { scope: 'repo', scopeKey: s.repo, text: `Note ${i}: ${some(14)}.`, type: 'fact' }, { source: 'user', at: T0 }).id);
})();
vec.setVectors(db, ids.map((id) => ({ id, vector: fake((db.prepare('select text from memory_entries where id = ?').get(id) as { text: string }).text) })));
const keyRows: { id: number; text: string }[] = [];
db.transaction(() => {
  const put = db.prepare("insert into memory_keys (entry, text, source, created_at) values (?, ?, 'helper', ?)");
  for (const id of ids) for (let k = 0; k < KEYS; k++) {
    const text = some(5);
    keyRows.push({ id: Number(put.run(id, text, T0).lastInsertRowid), text });
  }
})();
vec.setKeyVectors(db, keyRows.map((r) => ({ key: r.id, vector: fake(r.text) })));
console.log(`store: ${N} notes, ${N * KEYS} keys, made in ${Math.round(performance.now() - t0)} ms`);

const OFF = { pointers: false, keys: false, childPackage: false, gate: 'zmin', prior: 'boost', unusedOffset: 0, explore: 0 };
const ON = { ...memoryTuning };

/**
 * The fastest of `ROUNDS` runs of each setting, the two alternating run by run: what a busy machine adds comes in
 * turns to both, and the fastest run of each is the code's own time.
 */
async function time(query: string): Promise<{ off: number; on: number }> {
  const vector = fake(query);
  const run = () => findNotes(db, { places: [s.place], query, vector, now: NOW, unasked: true, limit: 20 });
  let off = Infinity;
  let on = Infinity;
  for (let i = -10; i < ROUNDS; i++) {
    Object.assign(memoryTuning, OFF);
    let a = performance.now();
    await run();
    if (i >= 0) off = Math.min(off, performance.now() - a);
    Object.assign(memoryTuning, ON);
    a = performance.now();
    await run();
    if (i >= 0) on = Math.min(on, performance.now() - a);
  }
  return { off, on };
}

// A busy machine can push one measurement over the bound; a real slowdown is over it every time: a query is measured again
// (up to three tries, each printed) and fails only when every try is over.
const TRIES = 3;
let ok = true;
for (const query of [`how do I ${some(3)} with ${some(2)} after ${some(2)}`, `now ${VOCAB[3]} it`]) {
  let within = false;
  for (let attempt = 1; attempt <= TRIES && !within; attempt++) {
    const { off, on } = await time(query);
    within = on / off <= 1.5;
    console.log(`findNotes, "${query.slice(0, 40)}"${attempt > 1 ? ` (try ${attempt})` : ''}: ${off.toFixed(2)} ms with every new key off, ${on.toFixed(2)} ms with the shipped defaults (keys on): ${(on / off).toFixed(2)} times${within ? '' : ' (over 1.5)'}`);
  }
  if (!within) ok = false;
}
assert.ok(ok, 'with keys, finding notes took more than 1.5 times as long');
// The keys change nothing of the notes' count: the bulk is that of the 5,000 notes, not of 20,000 rows.
const st = { n: 0, mean: 0, sd: 0 };
await findNotes(db, { places: [s.place], query: some(4), vector: fake(some(4)), now: NOW, stats: st });
assert.equal(st.n, N);
s.close();
useRealEmbedder();
console.log('ok   finding notes with keys stays within 1.5 times of what it was');
process.exit(0);
