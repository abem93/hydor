// The full catalogue uses the same entry points in the browser and on the server.
import assert from 'node:assert/strict';
import { APP_DESIGNS, appDesign } from '../../shared/app-design.ts';
import { appIssues } from '../../shared/app-preflight.ts';
import { checkInputs } from '../../shared/apps.ts';
import { TEMPLATES } from './templates.ts';

const apps = TEMPLATES.filter((app) => !app.block);
assert.deepEqual(Object.keys(APP_DESIGNS).sort(), apps.map((a) => a.id).sort());
assert.equal(appDesign('constructor'), undefined);
let examples = 0;
for (const t of apps) {
  const id = 'tpl:' + t.id;
  const d = appDesign(id)!;
  assert.equal(d, appDesign(t.id));
  assert.ok(d.summary && d.followUp, id);
  assert.ok(d.primary.length && new Set(d.primary).size === d.primary.length, id);
  for (const field of d.primary) assert.ok(t.fields.some((f) => f.id === field), id + ' has no ' + field);
  for (const field of t.fields.filter((f) => f.required)) assert.ok(d.primary.includes(field.id), id + ' hides ' + field.id);
  for (const e of t.examples ?? []) {
    if (e.flow) continue;
    const { values, errors } = checkInputs(t.fields, e.inputs);
    assert.deepEqual(errors, [], id + '/' + e.id);
    assert.deepEqual(appIssues(id, values), [], id + '/' + e.id);
    examples++;
  }
}
function issues(id: string, raw: Record<string, string>) {
  const { values, errors } = checkInputs(apps.find((x) => x.id === id)!.fields, raw);
  assert.deepEqual(errors, [], id);
  return appIssues('tpl:' + id, values).map((i) => i.field);
}
for (const id of ['reviewer-simulator', 'reproduce-paper', 'paper-to-talk']) {
  const other = id === 'reproduce-paper' ? { target: 'Table 2' } : { target: '' };
  assert.deepEqual(issues(id, other), ['paper']);
  assert.deepEqual(issues(id, { ...other, paper: '1706.03762' }), []);
  assert.deepEqual(issues(id, { ...other, upload: 'paper.pdf' }), []);
}
assert.deepEqual(issues('chart-my-data', {}), ['file']);
assert.deepEqual(issues('chart-my-data', { data: 'x,y\n1,2' }), []);
assert.deepEqual(issues('explain-contract', { text: '  ' }), ['contract']);
assert.deepEqual(issues('explain-contract', { contract: 'lease.pdf' }), []);
assert.deepEqual(issues('annotation-workbench', { labels: 'yes,no' }), ['file']);
assert.deepEqual(issues('annotation-workbench', { labels: 'yes,no', dataset: 'test' }), []);
assert.deepEqual(issues('whats-on', { city: 'Athens', from: '2027-01-02', to: '2027-01-01' }), ['to']);
assert.deepEqual(issues('meal-planner', { days: '14', people: '2' }), []);
assert.deepEqual(issues('meal-planner', { days: '15', people: '1.2' }), ['days', 'people']);
assert.deepEqual(issues('research-sprint', { question: 'A?', repo: '.', budget: '0.5' }), []);
assert.deepEqual(appIssues('chart-my-data', {}), [], 'a user app with the same slug has its own schema');
console.log(`Checked ${apps.length} app designs, ${examples} main-flow examples and preflight edge cases`);
