// The Team and Plans pages read the same session summaries. No transcript or per-session plan fetch.
import assert from 'node:assert/strict';
import type { SessionSummary } from '@shared/types';
import { handoffs, sessionStatus } from './handoffs.ts';

const session = (key: string, extra: Partial<SessionSummary> = {}) => ({ key, title: key, ...extra }) as SessionSummary;
const lead = session('lead', {
  helpers: 1,
  workState: {
    kind: 'waiting-dependency',
    issues: ['cycle', 'missing'],
    dependencies: [
      { kind: 'session', id: 'child', target: 'child', condition: 'pending' },
      { kind: 'peer', id: 'message', target: 'child', condition: 'pending' },
      { kind: 'session', id: 'other', condition: 'missing' },
      { kind: 'job', id: 'job:j-7', condition: 'pending', href: '/jobs?job=j-7' },
    ],
  },
});
const child = session('child', {
  extra: { parent: 'lead' },
  workState: { kind: 'waiting-dependency', issues: ['cycle'], dependencies: [{ kind: 'session', id: 'lead', target: 'lead', condition: 'pending' }] },
});
const done = session('done', { extra: { parent: 'lead' }, workState: { kind: 'done' } });
assert.equal(sessionStatus(lead), 'waiting');
assert.equal(sessionStatus(session('stopping', { live: { status: 'stopping' } as SessionSummary['live'] })), 'stopping');
assert.equal(sessionStatus(done), 'ready');
const idle = { status: 'idle', startedAt: 0, pendingApprovals: 0 } as const;
assert.equal(sessionStatus({ ...done, live: { ...idle, openCommands: 1 } }), 'working');
assert.equal(sessionStatus({ ...done, live: idle, delivering: true }), 'working');
assert.equal(sessionStatus({ ...done, live: idle }), 'ready');
assert.equal(sessionStatus({ ...done, helpers: 1 }), 'working');
assert.equal(sessionStatus({ ...done, jobs: 1 }), 'working');
assert.equal(sessionStatus({ ...done, live: { status: 'idle', backgroundTasks: [{ kind: 'command' }] } as SessionSummary['live'] }), 'working');
assert.equal(sessionStatus(session('reply', { workState: { kind: 'waiting-person', person: { kind: 'queue' } } })), 'needs');
assert.equal(sessionStatus(session('error', { workState: { kind: 'failed' } })), 'failed');
assert.equal(sessionStatus(session('stop', { workState: { kind: 'stopped' } })), 'stopped');

for (const order of [[lead, child], [child, lead]]) {
  const flows = handoffs([...order, done, session('other')]);
  assert.equal(flows.length, 2, 'cycle has one diagram per lead');
  const sources = flows.find((f) => f.lead === lead)!.sources;
  assert.equal(sources.length, 5, 'merge a child and its wait, retain peer, job, missing and completed inputs');
  assert.equal(sources.find((s) => s.id === 'child')?.dependency?.condition, 'pending');
  assert.equal(sources.find((s) => s.dependency?.kind === 'peer')?.session, child);
  assert.equal(sources.find((s) => s.dependency?.condition === 'missing')?.session, undefined);
  assert.equal(sources.find((s) => s.dependency?.kind === 'job')?.dependency?.href, '/jobs?job=j-7');
}
const switched = handoffs([session('a', { handoffTo: 'b' }), session('b', { handoffFrom: 'a' })]);
assert.equal(switched.length, 1);
assert.equal(switched[0].sources.length, 1);
assert.equal(switched[0].sources[0].handedOff, true);
const step = { n: 2, of: 3, text: 'Check results' };
assert.deepEqual(handoffs([session('plain'), session('private', { step, extra: { confidential: true } })]), []);
assert.equal(handoffs([session('plan', { step })])[0].lead.step, step);
console.log('ok   Team status and Plans handoffs');
