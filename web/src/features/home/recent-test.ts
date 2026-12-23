import assert from 'node:assert/strict';
import type { SessionSummary } from '@shared/types';
import { recentRoots } from './recent';

const session = (key: string, more: Partial<SessionSummary> = {}): SessionSummary => ({
  key, id: key, agent: 'claude', title: key, cwd: '/tmp/generated-home', updatedAt: 1,
  stats: { linesAdded: 0, linesRemoved: 0 } as SessionSummary['stats'], ...more,
});
const roots = (sessions: SessionSummary[], order = sessions.map(s => s.key)) => {
  const byKey = Object.fromEntries(sessions.map(s => [s.key, s]));
  const before = JSON.stringify(byKey);
  const result = recentRoots(byKey, order).map(s => s.key);
  assert.equal(JSON.stringify(byKey), before, 'Display selection must not change session metadata');
  return result;
};

const parent = session('parent');
const manual = session('manual', { pinned: true });
assert.deepEqual(roots([
  session('review', { extra: { parent: 'parent', sidebarRole: 'internal' } }),
  session('command', { extra: { parent: 'parent', command: true } }),
  session('native', { subagentOf: 'parent' }),
  session('child', { extra: { parent: 'parent', sidebarRole: 'task' } }),
  session('desktop-child', { claudeDesktopParent: 'parent' }), parent, manual,
]), ['parent', 'manual'], 'Helpers and children must not displace their parent and manual conversation');

assert.deepEqual(roots([
  session('helper-alone', { extra: { sidebarRole: 'internal' } }),
  session('orphan', { extra: { parent: 'missing', sidebarRole: 'task' } }),
  session('archived', { archived: true }), manual,
], ['missing', 'helper-alone', 'orphan', 'archived', 'manual']), ['manual'], 'Stale order entries and missing parents must not promote helpers or children');

assert.deepEqual(roots([
  session('companion', { agent: 'codex', source: 'vscode', title: 'Codex Companion Task: review' }),
  session('guardian', { agent: 'codex', source: 'subagent', model: 'codex-auto-review', title: 'Guardian review' }),
  session('same-title-manual', { agent: 'codex', title: 'Guardian review' }),
  session('explicit-task', { agent: 'codex', source: 'subagent', model: 'codex-auto-review', title: 'Guardian review', extra: { sidebarRole: 'task' } }),
  session('scheduled', { agent: 'codex', source: 'subagent', model: 'codex-auto-review', title: 'Guardian review', extra: { automations: { task: 'generated-task' } } }),
]), ['same-title-manual', 'explicit-task', 'scheduled'], 'Classify by metadata, preserve explicit tasks and keep scheduled history outside the Active-only filter');
console.log('recent conversations: parent, helper, manual and scheduled rules passed');
