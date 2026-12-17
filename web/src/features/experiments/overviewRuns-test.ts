// The Experiments overview works from the runs left after folding attempts and hiding archives.
import assert from 'node:assert/strict';
import type { RunRecord, RunStatus } from '@shared/experiments';
import { overviewRuns, runScope, type Scope } from './overviewRuns.ts';

const run = (id: string, status: RunStatus, extra: Partial<RunRecord> = {}): RunRecord => ({
  id, status, createdAt: 1, command: 'train.py', cwd: '/work', ...extra,
});
const projects = new Map([['a', 'Alpine'], ['b', 'Birch'], ['z', 'Zinc'], ['unused', 'Empty']]);
const titles = new Map([['retrieval', 'Dense ranking']]);
const placeOf = (r: RunRecord) => ({ name: r.machine?.name ?? 'This computer' });
const view = (runs: RunRecord[], project = '', query = '', scope: Scope = 'all') =>
  overviewRuns(runs, projects, titles, placeOf, project, query, scope);
const ids = (runs: RunRecord[]) => runs.map((r) => r.id);
const tests: [string, () => void][] = [];
const test = (name: string, fn: () => void) => tests.push([name, fn]);

test('only a wait for the user joins failed and lost runs under issues', () => {
  const held = 'Waits for you: agents have used their GPU hours';
  const runs = [
    run('a', 'waiting', { why: held }), run('b', 'waiting'), run('c', 'waiting', { why: 'Waiting for a GPU' }),
    run('d', 'queued', { why: held }), run('e', 'waiting', { why: 'Was: ' + held }),
    run('f', 'failed'), run('g', 'lost'), run('h', 'stopped'), run('i', 'done'), run('j', 'starting'), run('k', 'running'),
  ];
  assert.deepEqual(runs.map(runScope), ['issue', 'queued', 'queued', 'queued', 'queued', 'issue', 'issue', 'done', 'done', 'running', 'running']);
});

test('all runs come in status order, preserving the given order in each section and leaving the input alone', () => {
  const runs = [
    run('z', 'stopped'), run('y', 'waiting'), run('x', 'lost'), run('w', 'starting'),
    run('d', 'done'), run('c', 'queued'), run('b', 'failed'), run('a', 'running'),
  ];
  const before = structuredClone(runs);
  const { rows, counts } = view(runs, '', '  \t ');
  assert.deepEqual(ids(rows), ['w', 'a', 'x', 'b', 'y', 'c', 'z', 'd']);
  assert.deepEqual(counts, { all: 8, running: 2, issue: 2, queued: 2, done: 2 });
  assert.deepEqual(ids(view(runs, '', '', 'running').rows), ['w', 'a']);
  assert.deepEqual(ids(view(runs, '', '', 'queued').rows), ['y', 'c']);
  assert.deepEqual(runs, before);
});

test('projects count every run, counts follow project and search, and only rows follow the selected status', () => {
  const runs = [
    run('one', 'starting', { project: 'z', name: 'Rank' }), run('two', 'running', { project: 'z' }),
    run('three', 'failed', { project: 'z', note: 'rank' }), run('four', 'running', { project: 'b', name: 'rank' }),
    run('five', 'queued', { project: 'a' }), run('six', 'done', { project: 'Missing' }),
    run('seven', 'running'), run('eight', 'stopped', { project: '' }),
  ];
  const result = view(runs, 'z', 'rANK', 'issue');
  assert.deepEqual(result.projects, [
    { id: 'b', name: 'Birch', running: 1, total: 1 },
    { id: 'z', name: 'Zinc', running: 2, total: 3 },
    { id: 'a', name: 'Alpine', running: 0, total: 1 },
    { id: 'Missing', name: 'Missing', running: 0, total: 1 },
    { id: '*', name: 'No project', running: 1, total: 2 },
  ]);
  assert.deepEqual(result.counts, { all: 2, running: 1, issue: 1, queued: 0, done: 0 });
  assert.deepEqual(ids(result.rows), ['three']);
  assert.deepEqual(ids(view(runs, '*').rows), ['seven', 'eight']);
  assert.deepEqual(ids(view(runs, 'Missing', 'missing').rows), ['six']);
  assert.deepEqual(view(runs, 'z', 'rank', 'done').rows, []);
});

test('every search word must match the same run, across its fields, metric names, device and place', () => {
  const runs = [
    run('job-xyz', 'failed', {
      name: 'Ablation', note: 'Robustness', group: 'retrieval', tags: ['dev', 'baseline'], project: 'a',
      why: 'Timeout', metrics: { last: { ndcg: 0.723 } }, machine: { id: 'm', name: 'Lab' },
      gpuIds: [0, 3], environment: { GPU: 'NVIDIA L4' },
    }),
    run('local', 'running', { gpus: 0 }),
    run('hosted', 'queued', { gpus: 1, flavor: 't4-small' }),
  ];
  const query = '  NDCG   Lab\tGpu 0 3 l4 ALPINE dense Retrieval job-xyz blation Robust train.py DEV baseline failed Timeout ';
  assert.deepEqual(ids(view(runs, '', query).rows), ['job-xyz']);
  assert.deepEqual(view(runs, '', 'local ndcg').rows, []);
  assert.deepEqual(view(runs, '', '0.723').rows, []);
  assert.deepEqual(ids(view(runs, '', 'CPU computer').rows), ['local']);
  assert.deepEqual(ids(view(runs, '', 'GPU t4').rows), ['hosted']);
});

test('no runs means no projects, no rows and zero counts in every scope', () => {
  assert.deepEqual(view([]), { projects: [], counts: { all: 0, running: 0, issue: 0, queued: 0, done: 0 }, rows: [] });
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
