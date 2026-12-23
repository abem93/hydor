import assert from 'node:assert/strict';
import type { JobEntry, JobsList } from '@shared/jobs';
import { jobCounts, jobsForScope, type Scope } from './scope';
import { filterList } from './tags';

const job = (id: string, state: JobEntry['state'], tags: string[] = []): JobEntry => ({
  id, state, tags, kind: 'job', name: id,
});
const list: JobsList = {
  at: 1,
  running: [job('index', 'running', ['builds'])],
  queued: [job('evaluate', 'queued')],
  servers: [{ ...job('preview', 'running'), kind: 'server' }],
  ended: [job('report', 'done'), job('index tests', 'failed', ['tests']), job('interrupted', 'stopped')],
};
const snapshot = structuredClone(list);
const counts = jobCounts(list);
assert.deepEqual(counts, { active: 3, running: 1, queued: 1, servers: 1, finished: 3, failed: 1, all: 6 });
for (const scope of Object.keys(counts) as Scope[]) {
  const rows = jobsForScope(list, scope);
  assert.equal(jobCounts(rows).all, counts[scope], scope);
}
assert.deepEqual(jobsForScope(list, 'active').ended, []);
assert.deepEqual(jobsForScope(list, 'running').servers, []);
assert.deepEqual(jobsForScope(list, 'servers').servers, list.servers);
assert.deepEqual(jobsForScope(list, 'failed').ended.map(j => j.id), ['index tests']);
const found = filterList(list, { query: 'index' });
assert.equal(jobCounts(found).all, 2);
assert.equal(jobCounts(found).failed, 1);
assert.equal(jobCounts(filterList(found, { tag: 'builds' })).failed, 0);
assert.equal(jobCounts(filterList(list, { query: 'unmatched' })).all, 0);
assert.equal(jobCounts({ ...list, servers: [] }).active, 2);
assert.deepEqual(list, snapshot);
