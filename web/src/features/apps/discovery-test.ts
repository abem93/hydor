// OUTDIR=dist/dev node scripts/build-server.mjs web/src/features/apps/discovery-test.ts && node dist/dev/discovery-test.js
import assert from 'node:assert/strict';
import { TEMPLATES } from '../../../../server/apps/templates.ts';
import { appDesign } from '@shared/app-design';
import { byTask, outputPages, searchText } from './discovery';
import { findWords, fitOf } from './find';

const apps = TEMPLATES.filter((a) => !a.block).map((a) => ({ ...a, installed: true, agents: true }));
const trip = apps.find((t) => t.id === 'trip-planner')!;
const ids = (list: typeof apps) => list.map((t) => t.id).sort();
const groups = byTask(apps);
assert.deepEqual(ids(groups.flatMap((g) => g.apps)), ids(apps));
assert.deepEqual(byTask([]), []);
const remaining = [...apps.slice(4), { ...trip, id: 'new-template' }];
assert.deepEqual(ids(byTask(remaining).flatMap((g) => g.apps)), ids(remaining));

const fixture = {
  ...trip,
  description: 'Pick a route',
  fields: [{ id: 'start', label: 'Departure', type: 'text' as const }],
  answer: [{ id: 'fare', label: 'Fare', type: 'number' as const }],
  ui: {
    pages: [
      { id: 'a', title: 'Itinerary', blocks: [] },
      { id: 'b', title: 'Details', tab: false, blocks: [] },
      { id: 'c', title: 'Itinerary', on: 'app' as const, blocks: [] },
    ],
  },
};
assert.deepEqual(outputPages(fixture), ['Itinerary']);
const tr = (s: string) => s === 'Itinerary' ? 'Διαδρομή' : s;
const text = searchText(fixture, tr);
for (const q of ['trip departure', 'departure fare', 'itinerary', 'διαδρομη', 'route']) {
  assert.ok(fitOf(findWords(q), text), q);
}
assert.equal(fitOf(findWords('details'), text), 0);
const { installed, ...own } = fixture;
const custom = searchText(own, tr);
assert.equal(fitOf(findWords('διαδρομη'), custom), 0);
const summary = appDesign(trip.id)!.summary;
assert.ok(text.about.includes(summary));
assert.ok(!custom.about.includes(summary));
console.log('Task groups, discoverability, output pages and multilingual search passed.');
