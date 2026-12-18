// Script tests for the two halves of "Keep in sync" that make a change on either machine reach the other within seconds
// (peer-watch.ts, and hub.ts's syncChanged): the machine that does NOT keep a link watches its copy's folder and tells the keeper
// ({ t: 'sync-changed', link }, to client ref c:<keeper's machine id>) a second after a change; a change while a round writes
// into the project (syncPush, syncApply) or just after is held and told once, when that window ends; nothing for projects it keeps itself, for what the keeper's own watch
// leaves out (.git, node_modules, temporary names), and while the keeper is not connected; it follows marks being set, changed and
// cleared; and the keeper starts a round soon after the word of the machine its link points at, and of no other. Folders are real
// and watched with fs.watch. Build and run:
//   OUTDIR=dist/dev-hub node scripts/build-server.mjs server/spaces/transfer/peer-watch-test.ts
//   HOME=/tmp/peer-home DATA_DIR=/tmp/peer-data node dist/dev-hub/peer-watch-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDb } from '../../db.ts';
import type { Deps } from '../../features/types.ts';
import { createSpace } from '../index.ts';
import { syncChanged, WATCH_MS, type PokeTarget } from './hub.ts';
import { createPeerWatch, ignoredChange, peerRefresh, startPeerWatch, PEER_DEBOUNCE_MS, PEER_QUIET_MS } from './peer-watch.ts';
import { bundleStream } from './stream.ts';
import { setSyncMark, syncApply, syncPush } from './sync-endpoint.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/') || !process.env.HOME?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… and HOME=/tmp/… so nothing touches real data.');
  process.exit(2);
}
fs.rmSync(process.env.DATA_DIR, { recursive: true, force: true });
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });

const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-peerwatch-test-')));
const db = openDb(path.join(tmp, 'test.db'));
const d = { db, broadcast: () => {} } as unknown as Deps;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const until = async (what: string, fn: () => unknown, ms = 5000) => {
  const end = Date.now() + ms;
  while (!fn()) {
    if (Date.now() > end) throw new Error(`timed out: ${what}`);
    await sleep(20);
  }
};

let passed = 0;
const tests: [string, () => Promise<void>][] = [];
const test = (name: string, fn: () => Promise<void>) => tests.push([name, fn]);

const SELF = 'aaaaaaaaaaaaaaaa';
const KEEPER = 'bbbbbbbbbbbbbbbb';
const mark = (link: string, by = KEEPER) => ({ link, by: { id: by, name: 'Keeper' }, peer: { name: 'Here', project: 'p', projectName: 'P' }, state: 'ok' as const });
let folderNo = 0;
/** A project with its own folder (and files in it), marked as kept by `by` when given. */
const project = (by?: string, link = `link${folderNo + 1}`) => {
  const folder = path.join(tmp, `proj${++folderNo}`);
  fs.mkdirSync(path.join(folder, 'src'), { recursive: true });
  fs.writeFileSync(path.join(folder, 'a.txt'), 'a');
  fs.writeFileSync(path.join(folder, 'src/b.txt'), 'b');
  const s = createSpace(db, { name: `P${folderNo}`, folder, wikiMemory: false });
  if (by) setSyncMark(d, s.id, mark(link, by));
  return { id: s.id, folder, link };
};

type Told = { ref: string; frame: any; at: number };
/** A watcher over the fixture projects. Scenarios reset setup notifications before their explicit writes: macOS may report initial FSEvents. */
const watcher = (o: { debounceMs?: number; quietMs?: number; minGapMs?: number; online?: boolean } = {}) => {
  const told: Told[] = [];
  let online = o.online ?? true;
  const stop = startPeerWatch({
    db,
    self: () => SELF,
    tell: (ref, frame) => {
      if (!online) return false;
      told.push({ ref, frame, at: Date.now() });
      return true;
    },
    debounceMs: o.debounceMs ?? 150,
    quietMs: o.quietMs ?? 600,
    minGapMs: o.minGapMs ?? 0,
    reconcileMs: 60_000,
  });
  return { told, stop, setOnline: (v: boolean) => (online = v) };
};

/** A bundle with one folder file, as the keeper's pull sends it. */
const bundle = (name: string, text: string) => {
  const src = path.join(tmp, `src-${name.replace(/\W/g, '_')}-${Date.now()}`);
  fs.mkdirSync(src, { recursive: true });
  fs.writeFileSync(path.join(src, 'f'), text);
  return bundleStream(async (w) => {
    await w.file('folder', name, path.join(src, 'f'), { expect: null });
  });
};

test('ignored changes: .git, node_modules and a round\'s temporary names are the keeper\'s own rules too', async () => {
  for (const n of ['.git/index', '.git', 'sub/.git/HEAD', 'node_modules/x/y.js', 'a/node_modules/x', '.hydor-sync-123.tmp', 'src/.hydor-arriving-9']) assert.ok(ignoredChange(n), n);
  for (const n of ['a.txt', 'src/b.ts', '.gitignore', 'my.git.md', 'docs/node_modules.md']) assert.ok(!ignoredChange(n), n);
});

test('a file written in a project kept by another machine tells that machine within about 2 s (the real times)', async () => {
  const p = project(KEEPER);
  const w = startPeerWatch({ db, self: () => SELF, tell: (ref, frame) => (told.push({ ref, frame, at: Date.now() }), true) });
  const told: Told[] = [];
  try {
    peerRefresh();
    await sleep(300);
    const t0 = Date.now();
    fs.writeFileSync(path.join(p.folder, 'src/new.txt'), 'hello');
    await until('told', () => told.length > 0, 4000);
    assert.deepEqual(told[0].frame, { t: 'sync-changed', link: p.link });
    assert.equal(told[0].ref, `c:${KEEPER}`);
    const took = told[0].at - t0;
    assert.ok(took >= PEER_DEBOUNCE_MS - 100 && took <= 2000, `took ${took} ms`);
    // A burst of writes makes one word.
    for (let i = 0; i < 5; i++) {
      fs.writeFileSync(path.join(p.folder, `burst${i}.txt`), String(i));
      await sleep(50);
    }
    // It comes once the gap since the last word is over (3 s), and only one.
    await until('the burst\'s word', () => told.length === 2, 6000);
    await sleep(PEER_DEBOUNCE_MS + 500);
    assert.equal(told.length, 2, JSON.stringify(told.map((x) => x.frame)));
  } finally {
    w();
  }
});

test('nothing for a project this machine keeps itself, nor one with no mark', async () => {
  const mine = project(SELF);
  const plain = project();
  const w = watcher();
  try {
    await sleep(300);
    w.told.length = 0;
    fs.writeFileSync(path.join(mine.folder, 'x.txt'), 'x');
    fs.writeFileSync(path.join(plain.folder, 'x.txt'), 'x');
    await sleep(700);
    assert.equal(w.told.length, 0);
  } finally {
    w.stop();
  }
});

test('a project whose folder is shared is not watched at all (no file of it is copied), until its link is an ordinary one', async () => {
  const p = project();
  setSyncMark(d, p.id, { ...mark('shared1'), shared: true });
  const w = watcher();
  try {
    await sleep(300);
    w.told.length = 0;
    fs.writeFileSync(path.join(p.folder, 'a.txt'), 'changed');
    await sleep(600);
    assert.equal(w.told.length, 0);
    setSyncMark(d, p.id, mark('ordinary1'));
    await sleep(300);
    fs.writeFileSync(path.join(p.folder, 'a.txt'), 'changed again');
    await sleep(700);
    assert.deepEqual(w.told.map((t) => t.frame), [{ t: 'sync-changed', link: 'ordinary1' }]);
  } finally {
    w.stop();
    setSyncMark(d, p.id, null);
  }
});

test('nothing for what the keeper\'s own watch leaves out', async () => {
  const p = project(KEEPER);
  fs.mkdirSync(path.join(p.folder, '.git'));
  fs.mkdirSync(path.join(p.folder, 'node_modules/dep'), { recursive: true });
  const w = watcher();
  try {
    await sleep(300);
    w.told.length = 0;
    fs.writeFileSync(path.join(p.folder, '.git/index'), 'x');
    fs.writeFileSync(path.join(p.folder, 'node_modules/dep/i.js'), 'x');
    fs.writeFileSync(path.join(p.folder, '.hydor-sync-abc.tmp'), 'x');
    await sleep(700);
    assert.equal(w.told.length, 0);
    fs.writeFileSync(path.join(p.folder, 'real.txt'), 'x');
    await until('told for the real file', () => w.told.length === 1);
  } finally {
    w.stop();
  }
});

test('the watcher follows marks: set, changed to another keeper or link, cleared; and a project deleted or its mark that no longer names it', async () => {
  const p = project();
  const w = watcher();
  try {
    await sleep(200);
    fs.writeFileSync(path.join(p.folder, 'one.txt'), '1');
    await sleep(500);
    assert.equal(w.told.length, 0, 'no mark: nothing');
    // Set by X.
    setSyncMark(d, p.id, mark('L1', 'cccccccccccccc01'));
    await sleep(300);
    fs.writeFileSync(path.join(p.folder, 'two.txt'), '2');
    await until('told X', () => w.told.length === 1);
    assert.equal(w.told[0].ref, 'c:cccccccccccccc01');
    assert.equal(w.told[0].frame.link, 'L1');
    // The same project, a new link kept by Y: the word goes to Y with the new link, none to X.
    setSyncMark(d, p.id, mark('L2', 'cccccccccccccc02'));
    await sleep(300);
    fs.writeFileSync(path.join(p.folder, 'three.txt'), '3');
    await until('told Y', () => w.told.length === 2);
    assert.equal(w.told[1].ref, 'c:cccccccccccccc02');
    assert.equal(w.told[1].frame.link, 'L2');
    // The state of a mark changing (every round does it) keeps the watch as it is: the same watcher, no second word for one change.
    setSyncMark(d, p.id, { ...mark('L2', 'cccccccccccccc02'), state: 'syncing' });
    setSyncMark(d, p.id, { ...mark('L2', 'cccccccccccccc02'), at: Date.now() });
    await sleep(300);
    fs.writeFileSync(path.join(p.folder, 'four.txt'), '4');
    await sleep(700);
    assert.equal(w.told.length, 3);
    // Cleared: nothing more.
    setSyncMark(d, p.id, null);
    await sleep(300);
    fs.writeFileSync(path.join(p.folder, 'five.txt'), '5');
    await sleep(700);
    assert.equal(w.told.length, 3);
    // Kept by this machine itself now: nothing either.
    setSyncMark(d, p.id, mark('L3', SELF));
    await sleep(300);
    fs.writeFileSync(path.join(p.folder, 'six.txt'), '6');
    await sleep(700);
    assert.equal(w.told.length, 3);
  } finally {
    w.stop();
  }
});

test('the set of watched projects: made at start, rebuilt when a project goes (the reconcile), nothing after stop', async () => {
  const a = project(KEEPER);
  const b = project(KEEPER);
  const own = project(SELF);
  const told: Told[] = [];
  const gone = new Set<string>();
  const watched = createPeerWatch({
    list: () => [a, b, own].filter((x) => !gone.has(x.id)).map((x) => ({ id: x.id, folder: x.folder, sync: x.id === own.id ? mark('Lo', SELF) : mark(x.link, KEEPER) })),
    self: () => SELF,
    tell: (ref, frame) => (told.push({ ref, frame, at: Date.now() }), true),
    debounceMs: 100,
    quietMs: 300,
    minGapMs: 0,
    reconcileMs: 150,
  });
  try {
    await watched.ready();
    assert.deepEqual(watched.watching().sort(), [a.id, b.id].sort());
    gone.add(b.id);
    await until('b dropped by the reconcile', () => watched.watching().join() === a.id);
    // Only notifications after reconciliation test whether the removed watch is closed.
    told.length = 0;
    fs.writeFileSync(path.join(b.folder, 'x.txt'), 'x');
    fs.writeFileSync(path.join(a.folder, 'x.txt'), 'x');
    await until('told for a', () => told.length === 1);
    await sleep(400);
    assert.deepEqual(told.map((x) => x.frame.link), [a.link]);
  } finally {
    watched.stop();
  }
  assert.deepEqual(watched.watching(), []);
  fs.writeFileSync(path.join(a.folder, 'y.txt'), 'y');
  await sleep(400);
  assert.equal(told.length, 1);
});

test('a change while a round writes here (syncPush, syncApply) or just after is held and told exactly once, after the window ends, never before', async () => {
  const p = project(KEEPER);
  const w = watcher({ debounceMs: 150, quietMs: 800 });
  try {
    await sleep(300);
    w.told.length = 0;
    // syncPush: the file the keeper pulled lands in the folder.
    await syncPush(d, p.id, bundle('pushed.txt', 'from the keeper'));
    assert.equal(fs.readFileSync(path.join(p.folder, 'pushed.txt'), 'utf8'), 'from the keeper');
    // The window is still on a moment later, past the debounce.
    await sleep(500);
    assert.equal(w.told.length, 0, 'the echo of syncPush is held');
    // syncApply: a removal (to the Trash); it opens a window of its own.
    const st = fs.statSync(path.join(p.folder, 'a.txt'));
    const rm = await syncApply(d, p.id, { remove: [{ area: 'folder', path: 'a.txt', expect: { size: st.size, mtime: Math.round(st.mtimeMs) } }] });
    const applied = Date.now();
    assert.ok(rm.results[0].ok, JSON.stringify(rm));
    assert.ok(!fs.existsSync(path.join(p.folder, 'a.txt')));
    await sleep(500);
    assert.equal(w.told.length, 0, 'the echo of syncApply is held');
    // A person's own change inside the window is held too (it would otherwise wait for the keeper's timed round).
    fs.writeFileSync(path.join(p.folder, 'mine-in-window.txt'), 'typed while the round ended');
    // Told once when the window is over, and not before.
    await until('told after the window', () => w.told.length === 1);
    assert.ok(w.told[0].at >= applied + 700, `told ${w.told[0].at - applied} ms after the round ended`);
    assert.equal(w.told[0].ref, `c:${KEEPER}`);
    assert.equal(w.told[0].frame.link, p.link);
    await sleep(1200);
    assert.equal(w.told.length, 1, 'once for all of it');
    // And a change after it is told as usual.
    fs.writeFileSync(path.join(p.folder, 'mine.txt'), 'typed here');
    await until('told for the later change', () => w.told.length === 2);
  } finally {
    w.stop();
  }
});

test('one burst of changes during a long write gives one tell, after the round and its window', async () => {
  const p = project(KEEPER);
  const w = watcher({ debounceMs: 100, quietMs: 300 });
  try {
    await sleep(300);
    w.told.length = 0;
    // A person's change just before the round starts: its word is due 100 ms later, in the middle of the round.
    fs.writeFileSync(path.join(p.folder, 'before.txt'), 'x');
    await sleep(20);
    let release!: () => void;
    const slow = new Promise<void>((r) => (release = r));
    const src = path.join(tmp, `slow-${Date.now()}`);
    fs.mkdirSync(src);
    fs.writeFileSync(path.join(src, 'f'), 'slow');
    const pushing = syncPush(
      d,
      p.id,
      bundleStream(async (bw) => {
        await bw.file('folder', 'slow.txt', path.join(src, 'f'), { expect: null });
        await slow;
      }),
    );
    // A burst of changes while it is still writing, for longer than the window and the debounce put together.
    for (let i = 0; i < 12; i++) {
      fs.writeFileSync(path.join(p.folder, `during${i}.txt`), String(i));
      await sleep(80);
    }
    assert.equal(w.told.length, 0, 'nothing while the round is on');
    const released = Date.now();
    release();
    await pushing;
    const ended = Date.now();
    await sleep(150);
    assert.equal(w.told.length, 0, 'nothing right after it ends, inside the window');
    await until('told once the window is over', () => w.told.length === 1);
    assert.ok(w.told[0].at >= ended + 250, `told ${w.told[0].at - ended} ms after the round ended`);
    void released;
    await sleep(1000);
    assert.equal(w.told.length, 1, 'one tell for the burst');
  } finally {
    w.stop();
  }
});

test('a project with another round on the way: the window ends when the last one does, and the held change is told once then', async () => {
  const p = project(KEEPER);
  const w = watcher({ debounceMs: 100, quietMs: 400 });
  try {
    await sleep(300);
    w.told.length = 0;
    await Promise.all([syncPush(d, p.id, bundle('one.txt', '1')), syncPush(d, p.id, bundle('two.txt', '2'))]);
    const ended = Date.now();
    await sleep(250);
    assert.equal(w.told.length, 0);
    await until('told', () => w.told.length === 1);
    assert.ok(w.told[0].at >= ended + 350, `${w.told[0].at - ended} ms`);
    await sleep(800);
    assert.equal(w.told.length, 1);
    fs.writeFileSync(path.join(p.folder, 'later.txt'), 'x');
    await until('told later', () => w.told.length === 2);
  } finally {
    w.stop();
  }
});

test('held changes are still subject to the gap between words', async () => {
  const p = project(KEEPER);
  const w = watcher({ debounceMs: 50, quietMs: 200, minGapMs: 900 });
  try {
    await sleep(300);
    w.told.length = 0;
    fs.writeFileSync(path.join(p.folder, 'first.txt'), '1');
    await until('first word', () => w.told.length === 1);
    await syncPush(d, p.id, bundle('echo.txt', 'e'));
    const ended = Date.now();
    await until('second word', () => w.told.length === 2, 3000);
    assert.ok(w.told[1].at - w.told[0].at >= 850, `${w.told[1].at - w.told[0].at} ms apart`);
    assert.ok(w.told[1].at >= ended + 150);
    await sleep(600);
    assert.equal(w.told.length, 2);
  } finally {
    w.stop();
  }
});

test('the keeper is not connected: nothing is kept for later, and the next change tells again once it is', async () => {
  const p = project(KEEPER);
  const w = watcher({ online: false });
  try {
    await sleep(300);
    w.told.length = 0;
    fs.writeFileSync(path.join(p.folder, 'offline.txt'), 'x');
    await sleep(600);
    assert.equal(w.told.length, 0);
    w.setOnline(true);
    await sleep(600);
    assert.deepEqual(w.told, [], 'no catching up: the keeper\'s timed rounds do that');
    fs.writeFileSync(path.join(p.folder, 'online.txt'), 'x');
    await until('told', () => w.told.length === 1);
  } finally {
    w.stop();
  }
});

test('words to one project are at least a gap apart: a file written all the time does not keep the keeper busy', async () => {
  const p = project(KEEPER);
  const w = watcher({ debounceMs: 50, minGapMs: 700 });
  try {
    await sleep(300);
    w.told.length = 0;
    fs.writeFileSync(path.join(p.folder, 'log.txt'), '1');
    await until('first', () => w.told.length === 1);
    // Changes at 200 ms steps (past the debounce): the second word comes only once the gap is over, and only one.
    for (let i = 0; i < 3; i++) {
      await sleep(200);
      fs.writeFileSync(path.join(p.folder, 'log.txt'), String(i + 2));
    }
    await until('second', () => w.told.length === 2, 3000);
    assert.ok(w.told[1].at - w.told[0].at >= 650, `${w.told[1].at - w.told[0].at} ms apart`);
    await sleep(900);
    assert.equal(w.told.length, 2);
  } finally {
    w.stop();
  }
});

test('a folder with more folders than the limit is not watched', async () => {
  const p = project(KEEPER);
  for (let i = 0; i < 6; i++) {
    fs.mkdirSync(path.join(p.folder, `d${i}`));
    fs.writeFileSync(path.join(p.folder, `d${i}/f.txt`), 'x');
  }
  const told: Told[] = [];
  const watched = createPeerWatch({ list: () => [{ id: p.id, folder: p.folder, sync: mark(p.link) }], self: () => SELF, tell: (r, f) => (told.push({ ref: r, frame: f, at: 0 }), true), maxDirs: 4, debounceMs: 50 });
  try {
    await watched.ready();
    assert.deepEqual(watched.watching(), []);
    fs.writeFileSync(path.join(p.folder, 'x.txt'), 'x');
    await sleep(300);
    assert.equal(told.length, 0);
  } finally {
    watched.stop();
  }
});

// ---- the keeper ----------------------------------------------------------------------------------------------------

const target = (machine: string): PokeTarget => ({ row: { machine } as PokeTarget['row'], dead: false });

test('keeper: the word of the machine a link points at starts a round soon (once for a burst); a word from another machine, for an ended link or an unknown one starts none', async () => {
  const started: string[] = [];
  const live = target('m-gpu');
  const dead = { ...target('m-gpu'), dead: true };
  const links = new Map<string, PokeTarget>([
    ['L1', live],
    ['L2', target('m-other')],
    ['L3', dead],
  ]);
  const seam = { links, start: (l: PokeTarget) => started.push(l.row.machine), ms: 80 };
  syncChanged('m-other', 'L1', seam);
  syncChanged('m-gpu', 'L2', seam);
  syncChanged('m-gpu', 'L3', seam);
  syncChanged('m-gpu', 'nothing', seam);
  syncChanged('', 'L1', seam);
  await sleep(250);
  assert.deepEqual(started, [], 'none of those');
  assert.equal(live.poke, undefined);
  // The right machine: after the delay, not before; a burst of words makes one round.
  syncChanged('m-gpu', 'L1', seam);
  assert.deepEqual(started, []);
  for (let i = 0; i < 4; i++) {
    await sleep(30);
    syncChanged('m-gpu', 'L1', seam);
  }
  await sleep(250);
  assert.deepEqual(started, ['m-gpu']);
  assert.equal(live.poke, undefined);
  // Again later: another one.
  syncChanged('m-gpu', 'L1', seam);
  await sleep(250);
  assert.equal(started.length, 2);
});

test('keeper: the real delay is half a second, the hub\'s own folder watch waits a second and a half, a quiet window is two seconds', async () => {
  const started: number[] = [];
  const t0 = Date.now();
  const live = target('m-gpu');
  syncChanged('m-gpu', 'L1', { links: new Map([['L1', live]]), start: () => started.push(Date.now() - t0) });
  await until('started', () => started.length === 1, 2000);
  assert.ok(started[0] >= 450 && started[0] < 900, `${started[0]} ms`);
  clearTimeout(live.poke);
  assert.equal(WATCH_MS, 1500);
  assert.ok(PEER_QUIET_MS === 2000);
});

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}\n`, e);
    process.exit(1);
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${passed}/${tests.length} peer-watch tests passed`);
process.exit(0);
