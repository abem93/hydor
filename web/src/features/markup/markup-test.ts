// Mark up: the marks, their numbering and undo, the shapes, and the message an agent gets. Run:
//   OUTDIR=dist/dev node scripts/build-server.mjs web/src/features/markup/markup-test.ts && DATA_DIR=<scratch> node dist/dev/markup-test.js
import assert from 'node:assert/strict';
import { cleanMarks, cleanPart, markupFileName, markupMessage, MARKS_MAX, type Mark, type MarkPart } from '../../../../shared/markup.ts';
import { arrowHead, noteLines, notePlace, rectBetween, simplify, toPage } from './geometry.ts';
import { marksReducer, newMark, type NewMark } from './state.ts';
import { constrain, fitImage, imageMessage, imageUnits, zoomAt } from './image.ts';

const part: MarkPart = { selector: 'main > form button.primary', tag: 'button', text: 'Save', html: '<button class="primary" type="submit">Save</button>', rect: { x: 420, y: 380, w: 96, h: 36 } };
const page = { url: 'http://localhost:5173/customers?page=2#top', title: 'Customers', w: 1280, h: 800 };

// A picture keeps its proportions when fitted and when assigned drawing units.
assert.deepEqual(fitImage({ w: 1600, h: 900 }, { w: 816, h: 616 }), { w: 800, h: 450 });
assert.deepEqual(fitImage({ w: 900, h: 1600 }, { w: 616, h: 816 }), { w: 450, h: 800 });
assert.deepEqual(imageUnits(1600, 900), { w: 960, h: 540 });
assert.deepEqual(imageUnits(900, 1600), { w: 450, h: 800 });
// Zoom retains the point beneath the pointer, including when a pinch midpoint moves.
assert.deepEqual(zoomAt({ x: 10, y: -20, zoom: 1 }, 2, { x: 5, y: 15 }), { x: 15, y: -55, zoom: 2 });
assert.deepEqual(zoomAt({ x: 10, y: -20, zoom: 1 }, 2, { x: 5, y: 15 }, { x: 8, y: 12 }), { x: 18, y: -58, zoom: 2 });
assert.deepEqual(constrain({ x: 500, y: -500, zoom: 2 }, { w: 400, h: 300 }, { w: 600, h: 500 }), { x: 100, y: -50, zoom: 2 });
assert.deepEqual(constrain({ x: 500, y: -500, zoom: 2 }, { w: 200, h: 100 }, { w: 600, h: 500 }), { x: 0, y: 0, zoom: 2 });

// The message: the page, each mark by its number, picked parts with all they have, the note of each.
const marks: Mark[] = [
  { id: 'm1', kind: 'pick', part: { ...part, source: { file: 'src/components/Form.tsx', line: 42, col: 7 } }, note: 'make this green' },
  { id: 'm2', kind: 'box', rect: { x: 100, y: 200, w: 300, h: 80 }, note: 'too much space' },
  { id: 'm3', kind: 'arrow', from: { x: 10, y: 20 }, to: { x: 300, y: 400 }, note: '' },
  { id: 'm4', kind: 'draw', points: [{ x: 50, y: 60 }, { x: 200, y: 120 }, { x: 120, y: 90 }], note: 'this whole row' },
];
assert.equal(imageMessage('Markup', marks, '  Please fix it.  '), 'Markup\nPlease fix it.\n1. make this green\n2. too much space\n4. this whole row');
assert.equal(imageMessage('Markup', marks.slice(2, 3), ''), 'Markup');
const text = markupMessage({ page, marks, say: 'Please fix the form.' });
assert.ok(text.startsWith('Please fix the form.\n\nI marked up a page.'));
assert.ok(text.includes('Page: Customers · http://localhost:5173/customers?page=2'), 'the address, with no fragment');
assert.ok(!text.includes('#top'));
assert.ok(text.includes('Picture: 1280 × 800 px'));
assert.ok(text.includes('1. Picked part: <button> “Save”\n   Selector: main > form button.primary\n   HTML: <button class="primary" type="submit">Save</button>\n   Size and place: 96 × 36 px at 420, 380\n   Source: src/components/Form.tsx:42:7\n   Note: make this green'));
assert.ok(text.includes('2. Box: 300 × 80 px at 100, 200\n   Note: too much space'));
assert.ok(text.includes('3. Arrow: from 10, 20 to 300, 400 (the head is at the end)\n   Note: (none)'));
assert.ok(text.includes('4. Freehand line: 150 × 60 px at 50, 60\n   Note: this whole row'));
// A source with only a file (a framework that names no line).
assert.ok(markupMessage({ page, marks: [{ id: 'a', kind: 'pick', part: { ...part, source: { file: 'src/App.vue', line: 0 } }, note: '' }] }).includes('   Source: src/App.vue\n'));
// Scrolled, no marks, one mark.
assert.ok(markupMessage({ page: { ...page, scrollY: 640 }, marks: [] }).includes('scrolled down 640 px'));
assert.ok(markupMessage({ page, marks: [] }).includes('There are no marks'));
assert.ok(markupMessage({ page, marks: marks.slice(0, 1) }).includes('with the mark drawn'));

// What the pages send is cleaned: bad kinds and numbers go, words are cut to one line, a source may not leave the folder.
const dirty = cleanMarks([
  { id: 'a', kind: 'box', rect: { x: 1.4, y: 'x', w: -5, h: 10 }, note: 'a\nb\u0000c' },
  { id: 'b', kind: 'rm -rf' },
  { id: 'c', kind: 'draw', points: [] },
  { id: 'd', kind: 'pick', part: { selector: '', tag: 'a' }, note: '' },
  null,
]);
assert.equal(dirty.length, 1);
assert.deepEqual(dirty[0], { id: 'a', kind: 'box', rect: { x: 1, y: 0, w: 0, h: 10 }, note: 'a b c' });
assert.equal(cleanMarks(Array.from({ length: 40 }, (_, i) => ({ id: `x${i}`, kind: 'box', rect: { x: 0, y: 0, w: 5, h: 5 }, note: '' }))).length, MARKS_MAX);
const cut = cleanPart({ selector: 'a', tag: '<script>', text: 'x'.repeat(500), html: 'y'.repeat(900), rect: { x: 1, y: 2, w: 3, h: 4 }, frames: Array.from({ length: 12 }, () => ({ url: '/src/a.tsx', line: 3, col: 4 })), source: { file: '../../etc/passwd', line: 1 } });
assert.equal(cut?.tag, 'div');
assert.equal(cut?.text.length, 160);
assert.equal(cut?.html.length, 400);
assert.equal(cut?.frames?.length, 6);
assert.equal(cut?.source, undefined, 'a path that leaves the folder is dropped');
assert.equal(cleanPart({ selector: 'a', source: { file: '/abs/path.ts', line: 1 } })?.source, undefined);
assert.deepEqual(cleanPart({ selector: 'a', source: { file: 'src/a.ts', line: 3 } })?.source, { file: 'src/a.ts', line: 3 });
assert.equal(cleanPart({ selector: '' }), null);
assert.equal(cleanPart('x'), null);

// The picture's name.
assert.equal(markupFileName(page, new Date('2026-12-08T10:30:00Z')), 'marked-up-localhost-5173-2026-12-08-10-30.png');

// Numbering and undo: a mark is numbered by its place; removing one renumbers; undo takes the last; at most MARKS_MAX.
let list: Mark[] = [];
const box = (): NewMark => ({ kind: 'box', rect: { x: 0, y: 0, w: 10, h: 10 }, note: '' });
list = marksReducer(list, { type: 'add', mark: newMark(list, box()) });
list = marksReducer(list, { type: 'add', mark: newMark(list, box()) });
list = marksReducer(list, { type: 'add', mark: newMark(list, box()) });
assert.deepEqual(list.map((m) => m.id), ['m1', 'm2', 'm3']);
list = marksReducer(list, { type: 'remove', id: 'm2' });
list = marksReducer(list, { type: 'add', mark: newMark(list, box()) });
assert.deepEqual(list.map((m) => m.id), ['m1', 'm3', 'm4'], 'a new mark never takes the id of one that is there');
list = marksReducer(list, { type: 'note', id: 'm3', note: 'x'.repeat(900) });
assert.equal(list[1].note.length, 600);
list = marksReducer(list, { type: 'undo' });
assert.deepEqual(list.map((m) => m.id), ['m1', 'm3']);
for (let i = 0; i < 40; i++) list = marksReducer(list, { type: 'add', mark: newMark(list, box()) });
assert.equal(list.length, MARKS_MAX);
assert.deepEqual(marksReducer(list, { type: 'clear' }), []);

// The shapes.
assert.deepEqual(rectBetween({ x: 50, y: 40 }, { x: 10, y: 90 }), { x: 10, y: 40, w: 40, h: 50 });
const head = arrowHead({ x: 0, y: 0 }, { x: 100, y: 0 }, 16);
assert.deepEqual(head[0], { x: 100, y: 0 });
assert.ok(head[1].x < 100 && head[2].x < 100 && Math.abs(head[1].y + head[2].y) < 1e-9, 'the head is behind the tip and symmetric');
const wiggle = Array.from({ length: 50 }, (_, i) => ({ x: i * 4, y: i % 2 ? 0.4 : 0 }));
const lighter = simplify(wiggle, 1.5);
assert.deepEqual(lighter, [wiggle[0], wiggle[49]], 'a nearly straight line is its two ends');
const corner = simplify([{ x: 0, y: 0 }, { x: 50, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 50 }, { x: 100, y: 100 }], 1.5);
assert.deepEqual(corner, [{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 100 }]);
// A pointer on a layer shown at half size is twice as far along the page, and never outside it.
assert.deepEqual(toPage({ x: 150, y: 120 }, { left: 100, top: 100, width: 640, height: 400 }, { w: 1280, h: 800 }), { x: 100, y: 40 });
assert.deepEqual(toPage({ x: -50, y: 9999 }, { left: 0, top: 0, width: 640, height: 400 }, { w: 1280, h: 800 }), { x: 0, y: 800 });
// The note of a mark at the top edge goes below it; at the right edge it stays inside.
const top = notePlace({ id: 'a', kind: 'box', rect: { x: 10, y: 2, w: 50, h: 50 }, note: '' }, { w: 1280, h: 800 }, 150);
assert.ok(top.y > 2);
const right = notePlace({ id: 'a', kind: 'box', rect: { x: 1270, y: 300, w: 5, h: 5 }, note: '' }, { w: 1280, h: 800 }, 150);
assert.ok(right.x + 150 <= 1280);
assert.deepEqual(noteLines('make this button green and a bit larger please, it is too small', 20, 2).length, 2);
assert.ok(noteLines('x '.repeat(200), 20, 3).at(-1)!.endsWith('…'));

console.log('markup ok');
