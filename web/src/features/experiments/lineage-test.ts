// Script tests for experiments built on one another (lineage.ts): nesting the list, and a signed difference. Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs web/src/features/experiments/lineage-test.ts && node dist/dev/lineage-test.js
import assert from 'node:assert/strict';
import { branch, nest, signed } from './lineage';

const e = (group: string, parent?: string) => ({ group, ...(parent ? { parent } : {}) });
const names = (l: { group: string }[]) => l.map((x) => x.group);
const tests: [string, () => void][] = [];
const test = (name: string, fn: () => void) => tests.push([name, fn]);

test('children go under their parent, in the list’s own order; the others stay at the top', () => {
  const list = [e('c', 'a'), e('x'), e('a'), e('b', 'a'), e('d', 'c')];
  const { tops, kids } = nest(list);
  assert.deepEqual(names(tops), ['x', 'a']);
  assert.deepEqual(names(kids.get('a')!), ['c', 'b']);
  assert.deepEqual(branch(tops[1], kids).map((x) => [x.e.group, x.depth]), [['a', 0], ['c', 1], ['d', 2], ['b', 1]]);
});

test('a child whose parent is not in the list (filtered out, or gone) stays at the top level', () => {
  const { tops, kids } = nest([e('c', 'a'), e('b')]);
  assert.deepEqual(names(tops), ['c', 'b']);
  assert.equal(kids.size, 0);
});

test('a loop of parents, or a parent that is itself, is read safely: nothing disappears', () => {
  const { tops } = nest([e('a', 'b'), e('b', 'a'), e('s', 's'), e('t', 'a')]);
  assert.deepEqual(names(tops).sort(), ['a', 'b', 's', 't']);
  const loop = nest([e('a', 'b'), e('b', 'a')]);
  assert.deepEqual(branch(loop.tops[0], loop.kids).length, 1);
});

test('the runs without an experiment are never a child', () => {
  const { tops } = nest([{ group: '', parent: 'a' }, e('a')]);
  assert.deepEqual(names(tops), ['', 'a']);
});

test('indentation stops growing but every descendant and sibling stays reachable', () => {
  const list = [e('a'), e('b', 'a'), e('c', 'b'), e('d', 'c'), e('e', 'd'), e('f', 'a'), e('g', 'f')];
  const { tops, kids } = nest(list);
  assert.deepEqual(branch(tops[0], kids, 2).map((x) => [x.e.group, x.depth]), [['a', 0], ['b', 1], ['c', 2], ['d', 2], ['e', 2], ['f', 1], ['g', 2]]);
});

test('a difference is signed', () => {
  const f = (v: number) => String(v);
  assert.deepEqual([signed(0.012, f), signed(-0.5, f), signed(0, f)], ['+0.012', '-0.5', '0']);
});

let failed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    console.log(`✓ ${name}`);
  } catch (err) {
    failed++;
    console.error(`✗ ${name}\n  ${(err as Error).stack ?? err}`);
  }
}
console.log(`\n${tests.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
