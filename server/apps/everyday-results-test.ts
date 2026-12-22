// Offline regression checks for the everyday apps. Run with scratch DATA_DIR and HYDOR_APPS_DIR.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { uiEngine } from '../../shared/app-ui.ts';
import { checkAnswer } from '../../shared/apps.ts';
import { runCode } from './code.ts';
import { MORE } from './templates-more.ts';
import { MORE_VIEWS } from './views-more.ts';

type Row = Record<string, unknown>;
const app = (id: string) => MORE.find((a) => a.id === id)!;
const rows = (v: unknown) => v as Row[];
async function program(slug: string, id: string, input: Row) {
  const step = app(slug).flow!.steps.find((s) => s.id === id);
  assert.ok(step?.do === 'code');
  return (await runCode({ slug, input, language: step.language, code: step.code, seconds: 10 })).values;
}
const engine = uiEngine();
const render = (id: string, element: string, result: Row, item?: Row, inputs: Row = {}) =>
  engine.render(MORE_VIEWS[id].elements![element].html, { root: { result, inputs, state: {} }, stack: item ? [{ v: item, item: true }] : [] });

test('Only confirmed dates in the window enter the schedule and its counts', async () => {
  const dates = { from: '2027-02-28', to: '2027-03-01' };
  const events = ['', 'soon', '2027-02-29', '2027-03-02', dates.to, dates.from].map((date, i) => ({ name: 'Event ' + i, date }));
  const out = await program('whats-on', 'final', { ...dates, events });
  assert.deepEqual(rows(out.events).map((e) => e.name), ['Event 5', 'Event 4']);
  assert.deepEqual(rows(out.days).map((d) => d.events), [1, 1]);
  assert.doesNotMatch(render('whats-on', 'wo-day', out, rows(out.days)[0]), /All day/);
  const empty = await program('whats-on', 'final', { ...dates, events: events.slice(0, 2) });
  assert.ok(checkAnswer(app('whats-on').answer, { ...empty, city: 'Bath', summary: 'No dates confirmed.' }).ok);
  assert.doesNotMatch(render('whats-on', 'wo-hero', empty), /data-event="copy"/);
});

test('Recipes with known short times come first and an unknown duration is neither short nor long', async () => {
  const recipes = ['Soup', 'Stew', 'Pasta', 'Rice'].map((name) => ({ name, uses: 2 }));
  const totals = [{ recipe: 'Stew', minutes: 50 }, { recipe: 'Pasta', minutes: 15 }, { recipe: 'Rice', minutes: 'unknown' }];
  const out = await program('fridge-recipes', 'assemble', { recipes, totals, time: 'Under 30 minutes' });
  const list = rows(out.recipes);
  assert.equal(list[0].name, 'Pasta');
  assert.equal(list[0].fits, true);
  for (const r of list.slice(1)) {
    assert.equal(r.fits, r.name === 'Stew' ? false : null);
    const card = render('fridge-recipes', 'fr-card', out, r);
    assert.equal(card.includes('longer than you have'), r.name === 'Stew');
    assert.equal(card.includes('Time unknown'), r.name !== 'Stew');
  }
});

test('A network alone cannot establish streaming availability or a service match', async () => {
  const picks = [{ title: 'News' }, { title: 'Drama' }];
  const look = [{ title: 'News', channel: 'Channel 1' }, { title: 'Drama', where: 'Streaming on Stream' }];
  const where = [{ title: 'Drama', where: 'Stream', on_yours: true }, { title: 'News', on_yours: true }];
  const out = await program('what-to-watch', 'final', { picks, look, where, services: 'Stream' });
  assert.deepEqual(rows(out.picks).map((p) => [p.title, p.where, p.on_yours]), [['Drama', 'Stream', true], ['News', '', null]]);
});

test('The place summary and copied list describe straight lines from the centre', async () => {
  const out = await program('place-explorer', 'route', { lat: 0, lng: 0, places: [{ name: 'Park', lat: 0.01, lng: 0 }], picks: [{ n: 1 }] });
  assert.equal(out.walk, 1.1);
  const copy = MORE_VIEWS['place-explorer'].events!.copy[0].text!;
  for (const text of [render('place-explorer', 'pl-hero', out), engine.fill(copy, { root: { result: out }, stack: [] })]) {
    assert.match(text, /straight.line/i);
    assert.doesNotMatch(text, /walk/i);
  }
});

test('Quoted separators, doubled quotes, embedded newlines and numeric TSV keys survive parsing', async () => {
  const parsed = await program('chart-my-data', 'parse', { pasted: '"Name; category; label",Amount\r\n"A, ""B""",1\r\n"C\nD","1,234.50"' });
  assert.deepEqual(rows(parsed.records), [{ 'Name; category; label': 'A, "B"', Amount: 1 }, { 'Name; category; label': 'C\nD', Amount: 1234.5 }]);
  assert.equal(String(parsed.preview).split('\n').length, 4);
  const tsv = await program('chart-my-data', 'parse', { pasted: 'ID\tValue\n1\t"12,5"\n2\t25' });
  assert.deepEqual(rows(tsv.records), [{ ID: 1, Value: 12.5 }, { ID: 2, Value: 25 }]);
});

test('Chart summaries disclose both the row cap and a partial file read', async () => {
  const pasted = 'Label,Value\n' + 'A,1\n'.repeat(2000);
  const full = await program('chart-my-data', 'parse', { pasted });
  assert.equal(full.truncated, false);
  const partial = await program('chart-my-data', 'parse', { pasted: pasted + 'B,100' });
  assert.equal(partial.truncated, true);
  assert.equal(partial.rows, 2000);
  assert.equal(rows(partial.columns)[1].total, 2000);
  assert.match(render('chart-my-data', 'ch-hero', partial), /Only the first/);
  const file = 'sales.csv · CSV · 1 sheets · lines 1–5 of 10\n\n  1\t## Sheet: sales.csv\n  2\t| | A | B |\n  3\t| --- | --- | --- |\n  4\t| 1 | Label | Value |\n  5\t| 2 | x | 3 |\n… (5 more lines: read on with offset=6)';
  const early = await program('chart-my-data', 'parse', { file });
  assert.equal(early.truncated, true);
  assert.deepEqual(early.records, [{ Label: 'x', Value: 3 }]);
});

test('Partial charts state the point limit, without reducing the totals for the data', async () => {
  const parsed = await program('chart-my-data', 'parse', { pasted: 'Key,Value\n' + Array.from({ length: 301 }, (_, i) => 'K' + i + ',2').join('\n') });
  const built = await program('chart-my-data', 'build', { ...parsed, charts: [{ kind: 'bar', x: 'Key', y: 'Value' }] });
  assert.equal(rows(parsed.columns)[1].total, 602);
  assert.equal(rows(built.points).length, 300);
  assert.match(render('chart-my-data', 'ch-chart', built, rows(built.charts)[0]), /first 300 points/);
});

test('Sparse views keep genuine zeroes, omit placeholders and hide irrelevant controls', () => {
  const weather = render('weather-outlook', 'wx-now', { now_temp: 0, unit: '°C', days: [{ date: '2026-12-01', high: null, rain: 0 }] });
  assert.match(weather, /0°C/);
  assert.doesNotMatch(weather, /warmest|dry days/);
  assert.doesNotMatch(render('quiz', 'qz-score', { questions: [] }), /calc\(|answered/);
  assert.doesNotMatch(render('team-tracker', 'tm-hero', { results: [] }), /drawn/);
  assert.doesNotMatch(render('gift-ideas', 'gf-card', {}, { idea: 'Painting' }), /over the budget/);
  assert.doesNotMatch(render('savings-plan', 'sv-hero', {}, undefined, { monthly: 20 }), /Save 50 less/);
  const book = render('book-finder', 'bk-card', {}, { title: 'Novel', why: 'Sharp dialogue' });
  assert.match(book, /Sharp dialogue/);
  assert.equal(book.match(/Novel/g)?.length, 1);
  for (const [id, element] of [['topic-timeline', 'tl-kinds'], ['gift-ideas', 'gf-kinds'], ['quiz', 'qz-end'], ['match-preview', 'mp-odds']]) {
    const rule = MORE_VIEWS[id].pages[0].blocks.find((b) => b.element === element)?.if;
    assert.ok(rule && !engine.test(rule, { root: { result: {} }, stack: [] }), element);
  }
});
