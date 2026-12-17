// Selection is scoped to the visible rows. Group by stable owner ids, never by display
// name, and don't collapse repeated occurrences or lose banded runs from history.
import assert from 'node:assert/strict';
import type { TaskRun } from '../../../../shared/automations.ts';
import type { ScheduleWeek } from '../../../../shared/schedules.ts';
import type { SpaceView } from '../../../../shared/spaces.ts';
import { agendaRows, canCopy, groupSchedules, historyRows, inRange, matchesSource, scheduleProjects, selectedRow, type Schedule } from './scheduleRows.ts';

const schedule = (id: string, agent: string): Schedule => ({
  id, name: id, enabled: true, source: 'agent', agent: { id: agent, name: 'Scout' },
  kind: 'daily', when: 'Daily', edit: '/agents/' + agent, band: false, projects: [],
  task: { id, name: id, enabled: true, createdAt: 0, schedule: { kind: 'daily', time: '09:00' }, agent: 'codex', prompt: 'Read', cwd: '/work' },
});
const a = schedule('a', 'one');
const b = schedule('b', 'one');
const c = schedule('c', 'two');
b.kind = 'watch';
b.band = true;
c.enabled = false;
c.last = { at: 1, status: 'blocked' };
const items = new Map([a, b, c].map((it) => [it.id, it]));
assert.deepEqual([...groupSchedules([a, b, c]).values()], [[a, b], [c]]);
assert.ok(inRange(c, 'paused') && inRange(c, 'attention'));
assert.ok(inRange(b, 'triggers') && matchesSource(b, 'watch') && matchesSource(b, 'agent'));
assert.ok(!inRange(a, 'attention') && !matchesSource(c, 'webhook'));
assert.ok(inRange({ ...a, lastStatus: 'Could not start' }, 'attention'));
assert.ok(!canCopy({ ...a, task: { ...a.task, kind: 'message' } }));
assert.ok(!canCopy({ ...a, board: { id: 'board', name: 'board', card: 'Sales' } }));

const data: ScheduleWeek = {
  today: '2026-12-17', start: '2026-12-17', tz: 'UTC', now: 20,
  days: [{ date: '2026-12-17', from: 0, to: 100, wd: 4, runs: 3, planned: 2, by: {}, costUsd: 0 }],
  runs: [
    { id: 'first', task: 'a', at: 1, day: 0, min: 0, mins: 0, status: 'done', trigger: 'schedule' },
    { id: 'second', task: 'a', at: 8, day: 0, min: 0, mins: 0, status: 'running', trigger: 'manual' },
  ],
  next: [{ task: 'a', at: 80, day: 0, min: 0 }, { task: 'a', at: 42, day: 0, min: 0 }],
  bands: [{ task: 'b', day: 0, runs: 1, by: { done: 1 }, costUsd: 0, planned: 0 }],
  items: [...items.values()],
};
const rows = agendaRows(data, items);
assert.deepEqual(rows.map((row) => row.at), [1, 8, 42, 80, undefined]);
assert.equal(new Set(rows.map((row) => row.key)).size, 5);
assert.equal(selectedRow(rows, null, true)?.run?.id, 'second');
assert.equal(selectedRow(rows, rows[2].key, true)?.at, 42);
assert.equal(selectedRow(rows.filter((r) => r.run?.status !== 'running'), null, true)?.at, 42, 'start on the next occurrence');
assert.equal(selectedRow(rows, rows[0].key, true)?.at, 1, 'keep an explicit selection');
items.delete('a');
const remaining = agendaRows(data, items);
assert.equal(selectedRow(remaining, rows[2].key, true)?.item, b);
assert.equal(selectedRow([], rows[2].key, true), undefined);
const runs: TaskRun[] = [
  { id: 'old', taskId: 'b', startedAt: 10, trigger: 'watch', status: 'failed', hasInput: true, key: 'session-b' },
  { id: 'filtered', taskId: 'a', startedAt: 30, trigger: 'schedule', status: 'done', hasInput: false },
  { id: 'new', taskId: 'c', startedAt: 20, trigger: 'manual', status: 'done', hasInput: true },
];
assert.deepEqual(historyRows(runs, items, 'all').map((r) => r.run?.id), ['new', 'old']);
assert.equal(historyRows(runs, items, 'failed')[0].run?.key, 'session-b');
assert.deepEqual(historyRows(runs, items, 'running'), []);

const spaces = [{ id: 'x', folder: '/work' }, { id: 'y', folder: '/other' }] as SpaceView[];
assert.deepEqual(scheduleProjects({ ...a.task, extra: { space: 'y' } }, spaces), [spaces[1]]);
assert.deepEqual(scheduleProjects(a.task, spaces, ['y']), [spaces[0]]);
assert.deepEqual(scheduleProjects({ ...a.task, cwd: '/' }, spaces, ['x', 'y']), spaces);
console.log('schedule rows: ok');
