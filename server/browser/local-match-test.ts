// Script tests for the matcher over your own things (local-match.ts), the parts You've seen this before added to what Fill this
// form and Add what Hydor knows use: notes in every project with their place, documents (with saved pages) and wiki articles
// apart, highlights, each by meaning with its cosine and how far it stands out from the rest of its source; what is left out
// (refs, the page's own saved copy and highlights); a note matched is not a note used, and nothing writes anywhere.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/browser/local-match-test.ts
//   DATA_DIR=/tmp/hydor-test-local-match node dist/dev/local-match-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { kvSet, openDb, type DB } from '../db.ts';
import { fillVectors } from '../knowledge/indexer.ts';
import { createBase, saveDoc } from '../knowledge/store.ts';
import { setEmbedderForTests } from '../memory/embed.ts';
import { addEntry, words } from '../memory/store.ts';
import * as vec from '../memory/vectors.ts';
import { createSpace } from '../spaces/index.ts';
import { ensureWikiKnowledge } from '../wiki/knowledge/bindings.ts';
import { addHighlight } from './highlights.ts';
import { matchLocal } from './local-match.ts';
import { fillBrowserVectors } from './meaning.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}
process.env.HYDOR_EMBED = 'off';
let fetched = 0;
globalThis.fetch = (async () => {
  fetched++;
  throw new Error('no network in the matcher');
}) as typeof fetch;

const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-local-match-test-')));
const db: DB = openDb(path.join(home, 'test.db'));
kvSet(db, 'memory.meaning', '1');
const by = { source: 'user' } as const;

function direction(w: string): Float32Array {
  let s = 0;
  for (const ch of w) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  const v = new Float32Array(vec.DIM);
  for (let i = 0; i < vec.DIM; i++) {
    let h = (s ^ Math.imul(i + 1, 0x9e3779b9)) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 0x85ebca6b) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
    v[i] = (h / 0xffffffff) * 2 - 1;
  }
  return v;
}
const fake = (text: string): Float32Array => {
  const v = new Float32Array(vec.DIM);
  for (const w of words(text)) {
    const d = direction(w);
    for (let i = 0; i < vec.DIM; i++) v[i] += d[i];
  }
  const len = Math.hypot(...v) || 1;
  return v.map((x) => x / len);
};
vec.setCodebookForTests(new Float32Array(vec.DIM * 16).map((_, i) => -0.12 + ((i % 16) * 0.24) / 15));
setEmbedderForTests(async (texts) => texts.map(fake));

const TOPIC = 'Tidal harmonics of the Thessaloniki harbour: the semidiurnal constituent dominates, the amplitude is under thirty centimetres';
const PAGE = 'Tidal harmonics of the Thessaloniki harbour\nThe semidiurnal constituent dominates the harbour, with an amplitude under thirty centimetres.';
const noise = (kind: string, i: number) => `${kind} ${i}: ${['obsidian', 'tamarind', 'cumulus', 'bagpipe', 'fresco', 'gazelle'].map((w, j) => `${w}${i * 6 + j}`).join(' ')}`;
const NOISE = 60;

let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);

const project = path.join(home, 'harbour-survey');
const ids: Record<string, number> = {};
let wikiBase = '';
let docBase = '';

test('set up: notes in two places, documents and a saved page, a wiki, highlights, all with vectors', async () => {
  ids.global = addEntry(db, { scope: 'global', scopeKey: '', text: TOPIC, title: 'Tides' }, by).id;
  ids.repo = addEntry(db, { scope: 'repo', scopeKey: project, text: `${TOPIC}, measured at the pier`, title: 'Pier tides' }, by).id;
  const rows = [ids.global, ids.repo];
  const texts = [TOPIC, `${TOPIC}, measured at the pier`];
  for (let i = 0; i < NOISE; i++) {
    const t = noise('Note', i);
    rows.push(addEntry(db, { scope: i % 2 ? 'global' : 'repo', scopeKey: i % 2 ? '' : project, text: t }, by).id);
    texts.push(t);
  }
  vec.setVectors(db, rows.map((id, i) => ({ id, vector: fake(texts[i]) })));
  fs.mkdirSync(path.join(home, 'space'), { recursive: true });
  const space = createSpace(db, { name: 'Survey', folder: path.join(home, 'space'), wikiMemory: true });
  const docs = createBase(db, { name: 'Survey papers', space: space.id });
  docBase = docs.id;
  const doc = (p: string, title: string, text: string, base = docs.id, source = 'src') => saveDoc(db, { base, source, path: p, title, format: 'md', size: text.length, mtime: 1, status: 'indexed', chunks: [{ text }] });
  doc('papers/tides.md', 'Harbour tides', 'The tidal harmonics of the Thessaloniki harbour: the semidiurnal constituent dominates and the amplitude is under thirty centimetres.');
  doc('pages/saved.md', 'Tidal harmonics page', '# Tidal harmonics page\n\nSaved from https://tides.example/harbour on 2026-12-03\n\nThe semidiurnal constituent dominates the harbour.');
  for (let i = 0; i < NOISE; i++) doc(`papers/n${i}.md`, `Paper ${i}`, noise('Paper', i));
  // A wiki of the project, apart from its documents.
  const root = path.join(home, 'wiki');
  fs.mkdirSync(root, { recursive: true });
  const bound = ensureWikiKnowledge(db, { root, space: space.id });
  wikiBase = bound.base;
  const article = (p: string, title: string, text: string) => {
    fs.writeFileSync(path.join(root, p), `# ${title}\n\n${text}\n`);
    doc(path.join(root, p), title, text, bound.base, bound.source);
  };
  article('tides.md', 'Tides of the harbour', 'Semidiurnal tidal harmonics dominate the Thessaloniki harbour, the amplitude under thirty centimetres.');
  for (let i = 0; i < NOISE; i++) article(`n${i}.md`, `Article ${i}`, noise('Article', i));
  await fillVectors(db);
  addHighlight(db, { url: 'https://tides.example/harbour', title: 'Harbour', text: 'the semidiurnal constituent dominates the harbour with an amplitude under thirty centimetres' });
  addHighlight(db, { url: 'https://else.example/a', title: 'Elsewhere', text: 'the semidiurnal constituent dominates the Thessaloniki harbour, amplitude under thirty centimetres' });
  for (let i = 0; i < NOISE; i++) addHighlight(db, { url: `https://n${i}.example/p`, title: `P${i}`, text: noise('Highlight', i) });
  while ((await fillBrowserVectors(db, { limit: 64 })) > 0);
});

const near = async (o: Parameters<typeof matchLocal>[2]) => matchLocal(db, PAGE, { vector: fake(PAGE), ...o });

test('notes: every note about you and in every project, each with its place, its cosine and how far it stands out', async () => {
  const got = await near({ sources: ['notes'], allNotes: true, unasked: true });
  const byTitle = new Map(got.map((g) => [g.title, g]));
  assert.equal(byTitle.get('Tides')?.place, 'Notes');
  assert.equal(byTitle.get('Pier tides')?.place, 'harbour-survey', 'a project’s note names the project');
  for (const g of got) {
    assert.ok(g.cosine !== undefined && g.cosine > 0.4, 'found by meaning: a cosine');
    assert.ok((g.n ?? 0) >= 60, `the bulk it stands out from: ${g.n}`);
    assert.ok(g.stand !== null && g.stand > 4, `${g.title} ${g.stand}`);
  }
  // Without allNotes only the notes about you (and a project's when named): no second copy of what Fill this form does.
  const plain = await near({ sources: ['notes'] });
  assert.deepEqual(plain.map((g) => g.title), ['Tides']);
  const mine = await near({ sources: ['notes'], project });
  assert.deepEqual(mine.map((g) => g.title).sort(), ['Pier tides', 'Tides']);
});

test('the refs left out stay out; without a vector a note is found by its words and has no cosine', async () => {
  const got = await near({ sources: ['notes'], allNotes: true, exclude: new Set([String(ids.global)]) });
  assert.ok(!got.some((g) => g.title === 'Tides') && got.some((g) => g.title === 'Pier tides'));
  const words = await matchLocal(db, 'tidal harmonics harbour semidiurnal', { sources: ['notes'], allNotes: true, vector: null });
  assert.ok(words.length > 0 && words.every((g) => g.cosine === undefined && g.stand === null), 'by words alone: nothing to hold to a bar');
});

test('documents and wiki apart: one match a document, the saved page says where it came from, the wiki is not a document', async () => {
  const docs = await near({ sources: ['docs'], alike: true });
  assert.deepEqual(docs.map((d) => d.title).sort(), ['Harbour tides', 'Tidal harmonics page']);
  const saved = docs.find((d) => d.title === 'Tidal harmonics page')!;
  assert.equal(saved.url, 'https://tides.example/harbour');
  assert.equal(docs.find((d) => d.title === 'Harbour tides')!.url, undefined, 'a paper is not a saved page');
  assert.ok(docs.every((d) => d.place === 'Survey papers' && d.n! > 60 && d.stand! > 4 && d.path && d.ref.startsWith('kb:')));
  const wiki = await near({ sources: ['wiki'], alike: true });
  assert.deepEqual(wiki.map((d) => d.title), ['Tides of the harbour']);
  assert.ok(wiki[0].stand! > 4);
  // The page's own saved copy would only say "you have this".
  const own = await near({ sources: ['docs'], alike: true, page: 'https://www.tides.example/harbour#top' });
  assert.deepEqual(own.map((d) => d.title), ['Harbour tides']);
  // Fill this form's way is as it was: the passages of the bases named, ranked by words and meaning, no cosine.
  const form = await matchLocal(db, 'amplitude of the tidal harmonics', { sources: ['docs'], bases: [docBase], limit: 2 });
  assert.ok(form.length > 0 && form.every((d) => d.cosine === undefined));
  assert.ok(!(await matchLocal(db, 'tidal harmonics', { sources: ['docs'] })).length, 'documents without bases named: none, as before');
  assert.ok(wikiBase);
});

test('highlights: by meaning, the page’s own left out, with the address of the page each is on', async () => {
  const all = await near({ sources: ['highlights'] });
  assert.deepEqual(all.map((h) => h.page).sort(), ['https://else.example/a', 'https://tides.example/harbour']);
  const g = all.find((h) => h.page === 'https://else.example/a')!;
  assert.ok(g.cosine! > 0.5 && g.stand! > 4 && g.n === NOISE + 2, `${g.cosine} ${g.stand} ${g.n}`);
  const other = await near({ sources: ['highlights'], page: 'https://tides.example/harbour' });
  assert.deepEqual(other.map((h) => h.page), ['https://else.example/a']);
});

test('a match is not a use: no note, no given row and no database row changes, and nothing is asked of the network or the model', async () => {
  const state = () => JSON.stringify([db.prepare('select * from memory_entries order by id').all(), db.prepare('select * from memory_given').all(), db.prepare('select * from kb_chunks order by id').all().length, db.prepare('select * from browser_highlights order by id').all()]);
  const before = state();
  let embedded = 0;
  setEmbedderForTests(async (texts) => (embedded++, texts.map(fake)));
  await near({ sources: ['notes', 'docs', 'wiki', 'highlights'], allNotes: true, unasked: true, alike: true });
  assert.equal(embedded, 0, 'the vector was given: nothing was embedded');
  assert.equal(state(), before);
  setEmbedderForTests(async (texts) => texts.map(fake));
  assert.equal(fetched, 0);
});

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}`);
    throw e;
  }
}
setEmbedderForTests(null);
fs.rmSync(home, { recursive: true, force: true });
console.log(`ok ${passed} tests`);
process.exit(0);
