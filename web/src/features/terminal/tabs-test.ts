import assert from 'node:assert/strict';
import { selectedTerminal, tabDestination } from './tabs.ts';

const [a, b, c, d] = ['a', 'b', 'c', 'd'].map((id) => ({ id }));
const list = [a, b, c, d];
assert.equal(selectedTerminal([], list, null), 'd');
assert.equal(selectedTerminal([], list, 'b'), 'b', 'restore this machine’s selection when reloading');
assert.equal(selectedTerminal(list, [b, d], 'b'), 'b', 'closing other tabs keeps the selection');
assert.equal(selectedTerminal(list, [a, c, d], 'b'), 'c', 'closing the selected tab picks the next one');
assert.equal(selectedTerminal(list, [a, d], 'b'), 'd', 'skip neighbours that also exited');
assert.equal(selectedTerminal(list, [a, b], 'd'), 'b');
assert.equal(selectedTerminal(list, [], 'b'), null);

assert.equal(tabDestination('Home', 2, 4), 0);
assert.equal(tabDestination('End', 0, 4), 3);
assert.equal(tabDestination('ArrowLeft', 0, 4), 3);
assert.equal(tabDestination('ArrowRight', 3, 4), 0);
assert.equal(tabDestination('ArrowLeft', 0, 1), 0);
assert.equal(tabDestination('ArrowRight', 0, 0), undefined);
assert.equal(tabDestination('ArrowDown', 2, 4), undefined);
assert.equal(tabDestination('Tab', 2, 4), undefined);
console.log('Terminal tab selection and keyboard navigation passed');
