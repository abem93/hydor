import assert from 'node:assert/strict';
import { encounter, finite, frameStats, levelRows, sheetCell, sheetLayout, strokeCells } from './game-model.ts';

assert.equal(finite(0, 100), 0);
assert.equal(finite(Infinity, 1), 1);
assert.deepEqual(sheetLayout(4, 3, 10), { columns: 4, rows: 3, count: 10 });
assert.equal(sheetLayout(4, 3, 100).count, 12);
assert.equal(sheetLayout(1000, 1000, undefined).count, 512);
assert.deepEqual(sheetCell(5, 4, 3, 80, 30), { x: 20, y: 10, w: 20, h: 10 });
assert.deepEqual(encounter(3, 100, 20, 5, 2), { damage: 19, turns: 6 });
assert.deepEqual(encounter(1, 10, 0, 5, 2), { damage: 0, turns: null });
assert.deepEqual(encounter(1, 0, 0, 5, 2), { damage: 0, turns: 0 });
assert.deepEqual(frameStats([20, 10, 25, 25], 20), { worst: 2, p95: 25, over: 2 });
assert.equal(
  frameStats(
    Array.from({ length: 20 }, (_, i) => i + 1),
    16,
  )?.p95,
  19,
);
assert.equal(frameStats([], 15), null);
assert.deepEqual(levelRows(['🌊.', '#'], '.'), [
  ['🌊', '.'],
  ['#', '.'],
]);
assert.deepEqual(levelRows(['', null], '.'), []);
assert.deepEqual(strokeCells(3, 12, 4), [3, 6, 9, 12]);
assert.deepEqual(strokeCells(8, 11, 4), [8, 9, 10, 11]);
assert.deepEqual(strokeCells(6, 6, 4), [6]);
console.log('Game card model checks passed.');
