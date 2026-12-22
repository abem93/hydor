// Only the shipped JavaScript programs and view templates. No agent, job or service runs.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { allSteps } from '../../shared/app-manifest.ts';
import { uiEngine } from '../../shared/app-ui.ts';
import { PAPER_VIEWS } from './views-papers.ts';
import { LAB_VIEWS } from './views-lab.ts';
import { LAB } from './templates-lab.ts';
import { PAPERS } from './templates-papers.ts';

const step = (app: string, id: string) => allSteps([...LAB, ...PAPERS].find((a) => a.id === app)!.flow!.steps).find((s) => s.id === id)!;
const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
async function program(app: string, id: string, input: Record<string, unknown>) {
  const s = step(app, id);
  assert.equal(s.do, 'code');
  return new AsyncFunction('input', s.code)(input);
}

const compare = (input: Record<string, unknown>) => program('reproduce-paper', 'compare', input);
const sweep = (id: string, input: Record<string, unknown>) => program('sweep-planner', id, input);

test('comparison distinguishes missing values from zero, checks before rounding, and respects the paper’s scale', async () => {
  for (const v of [null, undefined, '', '  ', false, [], 'NaN', Infinity]) {
    const out = await compare({ results: [{ paper: v, ours: 0 }, { paper: 0, ours: v }], verdict: 'Reproduced' });
    assert.equal(out.matched, false);
    assert.deepEqual(out.results.map((x: any) => [x.paper, x.ours, x.difference, x.close]), [[null, 0, null, false], [0, null, null, false]]);
    assert.doesNotMatch(out.verdict, /^Reproduced/);
  }
  const out = await compare({ results: [{ paper: '0', ours: 0 }, { paper: 1, ours: 1.2 }, { paper: 0.5, ours: 0.50501 }, { paper: 0.5, ours: 0.505 }] });
  assert.deepEqual(out.results.map((x: any) => x.close), [true, false, false, true]);
});

test('a reproduction must cover the planned cells and cannot replace a target, count a duplicate or fall back to setup results', async () => {
  const expected = [{ metric: 'Recall', setting: 'dev', value: 0.8, where: 'Table 1' }, { metric: 'Recall', setting: 'test', value: 0.7 }];
  const dev = { ...expected[0], paper: 0.8, ours: 0.8 };
  const other = { ...expected[1], paper: 0.7, ours: 0.7 };
  for (const results of [[dev], [dev, dev], [dev, { ...other, paper: 1, ours: 1 }]]) {
    const out = await compare({ expected, results, verdict: 'Reproduced' });
    assert.equal(out.matched, false);
    assert.equal(out.results[1].paper, 0.7);
    assert.doesNotMatch(out.verdict, /^Reproduced/);
  }
  assert.equal((await compare({ expected, after: [other, dev] })).matched, true);
  assert.equal((await compare({ expected, results: [dev, other], runs: ['id'], after: [] })).matched, false);
  assert.equal((await compare({ expected, after: [dev, other], runs: ['id'], waited: { runs: [{ id: 'id', status: 'failed' }] } })).matched, false);
  assert.equal(step('reproduce-paper', 'compare').failed, undefined);
});

const plan = { given: 'lr: 1,2,3\ndropout: 0,1', form: 'train', hours: 0.75, gpus: 2 };
test('no trial and no agent fallback when the sweep cannot fit the budget', async () => {
  for (const budget of ['0 runs', '-1', '0 GPU hours', '1.49 GPU hours', '.5h', 'oops']) await assert.rejects(sweep('plan', { ...plan, budget }), /budget/i);
  await assert.rejects(sweep('final', { params: { x: [1] }, most: 0, command: 'train' }), /budget/i);
  for (const id of ['ready', 'plan', 'check_plan', 'final']) assert.equal(step('sweep-planner', id).failed, undefined);
});

test('review removes dropped flags, preserves shell expansions, and rejects ambiguous placeholders', async () => {
  const p = await sweep('plan', { ...plan, budget: '3 GPU hours' });
  const final = await sweep('final', { ...p, changes: 'drop dropout' });
  assert.equal(final.command, 'train --lr {lr}');
  assert.deepEqual(final.params, { lr: [1, 2, 3] });
  assert.deepEqual([final.runs, final.hours, final.limit], [2, 3, 0.75]);
  const arg = await sweep('final', { ...p, changes: 'drop dropout', command: 'train $' + '{HOME} --dropout={dropout} --lr {lr}' });
  assert.equal(arg.command, 'train $' + '{HOME} --lr {lr}');
  for (const command of ['train path/{dropout}/model --lr {lr}', 'train {typo}']) await assert.rejects(sweep('final', { ...p, changes: 'drop dropout', command }), /placeholder/i);
  await assert.rejects(sweep('final', { ...p, changes: 'drop typo' }), /setting/i);
  await assert.rejects(sweep('final', { ...p, changes: 'dropout 0.1' }), /setting/i);
  for (const id of ['sweep_all', 'sweep_early']) {
    const launch = step('sweep-planner', id);
    assert.equal(launch.do, 'tool');
    assert.equal(launch.with?.hours, '{{final.limit}}');
  }
});

test('matrix cells in different scripts stay distinct and empty reviewer scores stay missing', async () => {
  const row = await program('literature-matrix', 'row', { got: { parts: ['body'] }, columns: ['数据', '方法'], cells: [{ column: '方法', answer: 'A' }] });
  assert.deepEqual(row.cells.map((cell: any) => cell.answer), ['Not stated', 'A']);
  const reviews = await program('reviewer-simulator', 'bundle', {
    reviewers: [{ n: 1 }], reviews: [{ summary: 'No score', scores: [{ id: 'quality', score: null }] }],
    scales: [{ id: 'quality', label: 'Quality', min: 1, max: 5 }], overall: 'quality',
  });
  assert.equal(reviews.average, null);
});

test('the sprint converts GPU hours to wall time and waits for approval', async () => {
  const fit = await program('research-sprint', 'fit', { budget: 3, runs: [{ command: 'train', hours: 3, gpus: 2 }] });
  assert.equal(fit.hours, 3);
  assert.equal(fit.runs[0].limit, 1.5);
  const launch = step('research-sprint', 'start');
  assert.equal(launch.do, 'tool');
  assert.equal(launch.with?.hours, '{{job.limit}}');
  assert.equal(step('research-sprint', 'approve').failed, undefined);
});

test('an empty week skips writing and a metric from a failed run cannot win', async () => {
  assert.ok(step('weekly-report', 'write').if);
  const report = await program('weekly-report', 'compose', { empty: true, week: 'this week' });
  assert.ok(report.summary);
  assert.deepEqual(report.next, []);
  const runs = ['failed', 'done'].map((status, i) => ({ id: status, status, params: { lr: i }, metrics: { last: { loss: i } } }));
  const result = await sweep('analyse', { waited: { runs }, metric: 'loss' });
  assert.equal(result.best_run, 'done');
  assert.deepEqual(result.mattered, []);
});

test('primary views expose actions only when the corresponding data exists, including older runs', () => {
  const engine = uiEngine();
  const draw = (app: string, el: string, result: Record<string, unknown> = {}) => {
    const ui = PAPER_VIEWS[app] ?? LAB_VIEWS[app];
    return engine.render(ui.elements![el].html, { root: { result, inputs: {}, state: {} }, stack: [{ v: result, item: true }], lang: 'en' });
  };
  assert.doesNotMatch(draw('literature-matrix', 'mx-hero'), /copy_table/);
  assert.match(draw('reading-list', 'rl-added', { title: 'Title', link: 'https://example.org' }), /reproduce/);
  assert.match(draw('reproduce-paper', 'rp-table', { results: [{ ours: 0.0007, paper: 0, difference: 0.0007 }] }), /\+0\.0007/);
  assert.match(draw('reviewer-simulator', 'rv-hero', { reviews_text: 'R' }), /answer_reviews/);
  assert.match(draw('rebuttal-workbench', 'rb-hero', { rebuttal: 'R' }), /copy_all/);
  assert.match(draw('paper-to-talk', 'tk-hero', { x: ['Post'] }), /copy_x/);
  assert.doesNotMatch(draw('figure-doctor', 'fg-hero'), /fit for print|copy_style/);
  assert.match(draw('annotation-workbench', 'set-head', { count: 3, total: 80, column: 'comment' }), /comment/);
  assert.match(draw('research-sprint', 'sprint-hero', { notebook: '/pages/id' }), /open_notebook/);
  assert.match(draw('sweep-planner', 'sweep-hero', { best_run: 'id', best_value: 0.0001 }), /0.0001[\s\S]*open_best/);
  assert.doesNotMatch(draw('weekly-report', 'report-head'), /copy_md|copy_email|data-event="save"/);
  assert.match(draw('lab-notebook', 'entry', { open: ['What next?'] }), /copy_open/);
});
