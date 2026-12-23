// OUTDIR=dist/dev node scripts/build-server.mjs web/src/features/apps/launch-test.ts && node dist/dev/launch-test.js
import assert from 'node:assert/strict';
import { TEMPLATES, templateById } from '../../../../server/apps/templates.ts';
import type { AppField } from '@shared/apps';
import { appDesign } from '@shared/app-design';
import { APP_MESSAGES } from '@shared/app-preflight';
import { checkForm, earlierInputs, fillStarter, launchFields, pairedFields, starters } from './launch';

const ids = (fields: AppField[]) => fields.map((f) => f.id);
for (const t of TEMPLATES) {
  const { main, more } = launchFields(t.fields, 'tpl:' + t.id);
  const expected = appDesign(t.id)?.primary;
  if (expected) assert.deepEqual(ids(main).slice(0, expected.length), expected, t.id);
  assert.ok(!more.some((f) => f.required), t.id);
  assert.deepEqual(ids([...main, ...more]).sort(), ids(t.fields).sort(), t.id);
  for (const { inputs } of starters(t)) {
    for (const f of t.fields) {
      if (['project', 'file', 'yesno'].includes(f.type) || ['command', 'project', 'projects', 'folder', 'repo', 'plots'].includes(f.id)) {
        assert.equal(inputs[f.id], undefined, t.id + ' · ' + f.id);
      }
    }
  }
}

const trip = templateById('trip-planner')!;
const { main } = launchFields(trip.fields, 'tpl:trip-planner');
assert.deepEqual([...pairedFields(main)], ['start', 'days', 'travelers', 'budget']);
const custom = launchFields([...trip.fields, { id: 'extra', label: 'Extra', type: 'file', required: true }]);
assert.ok(ids(custom.main).includes('extra'));
assert.ok(!custom.more.some((f) => f.required));
const [first] = starters(trip);
assert.equal(first.inputs.days, '4');
assert.deepEqual(fillStarter(trip.fields, { travelers: 'Three' }, { destination: '', days: '7' }, first.inputs), { start: first.inputs.start, interests: first.inputs.interests });
assert.deepEqual(fillStarter(trip.fields, { days: '4' }, {}, { days: '3' }), { days: '3' });
assert.deepEqual(starters({
  fields: [
    { id: 'runCommand', type: 'text', label: 'Evaluation' },
    { id: 'approve', type: 'choice', label: 'Okay?', options: ['Yes', 'No'] },
    { id: 'message', type: 'text', label: 'Message' },
  ],
  examples: [{ id: 'unsafe', inputs: { runCommand: 'echo hello', approve: 'Yes' } }, { id: 'other', flow: 'other', inputs: { message: 'Hello' } }],
}), []);

const earlier = { app: 'a', id: 'r', inputs: { name: 'Example', pdf: 'old.pdf', other: 'stale' } };
const fields: AppField[] = [{ id: 'title', label: 'Title', type: 'text', was: ['name'] }, { id: 'pdf', label: 'PDF', type: 'file', required: true }];
assert.deepEqual(earlierInputs('a', 'r', fields, earlier), { title: 'Example' });
assert.deepEqual(earlierInputs('a', 'r', fields, earlier, [{ id: 'name', type: 'file', label: 'Old' }]), {});
assert.equal(earlierInputs('a', 'r', fields, undefined), null);
assert.equal(earlierInputs('b', 'r', fields, earlier), null);
assert.equal(earlierInputs('a', 'rr', fields, earlier), null);
assert.equal(earlierInputs('a', 'r', fields, { ...earlier, flow: 'other' }), null);
assert.deepEqual(checkForm(fields, { pdf: 'old.pdf' }, {}).errors, { pdf: 'Choose a file' });

const check = (id: string, values: Record<string, string>, files = {}) => checkForm(templateById(id)!.fields, values, files, 'tpl:' + id);
assert.deepEqual(check('reviewer-simulator', {}, { upload: { name: 'paper.pdf' } }).errors, {});
assert.deepEqual(check('chart-my-data', {}, { file: { name: 'table.csv' } }).errors, {});
assert.deepEqual(check('chart-my-data', { data: '   ' }).errors, { file: APP_MESSAGES.data });
assert.deepEqual([...check('annotation-workbench', { labels: 'a, b' }).reveal].sort(), ['dataset', 'file', 'texts']);
assert.ok(check('paper-radar', { count: '$1,000' }).errors.count);
assert.deepEqual(check('paper-radar', { count: '1e1' }).errors, {});
assert.ok(check('trip-planner', { days: '3.5' }).errors.days);
assert.ok(check('trip-planner', { start: '2027-02-29' }).errors.start);
assert.ok(check('trip-planner', { pace: 'unknown' }).errors.pace);
assert.deepEqual(check('whats-on', { city: 'Athens', from: '2027-04-07', to: '2027-04-06' }).errors, { to: APP_MESSAGES.dates });
assert.deepEqual(checkForm([{ id: 'a', label: 'Where', type: 'text' }, { id: 'b', label: 'Where', type: 'number' }], { a: 'Athens', b: 'XX' }, {}).errors, { b: 'Where: should be a number' });
console.log('Launch form order, pairing, starters, reruns and validation passed.');
