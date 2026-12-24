import assert from 'node:assert/strict';
import type { SessionSummary } from '@shared/types';
import { projectSessionTree } from './projectSessionTree';

const session = (key: string, extra: SessionSummary['extra'] = {}, more: Partial<SessionSummary> = {}): SessionSummary => ({
  key, id: key, agent: 'claude', title: key, cwd: '/tmp/generated-project', updatedAt: 1,
  stats: { linesAdded: 0, linesRemoved: 0 } as SessionSummary['stats'], extra, ...more,
});
const sessions = [
  session('review', { parent: 'parent', sidebarRole: 'internal' }),
  session('command', { parent: 'parent', command: true }),
  session('native', {}, { subagentOf: 'parent' }),
  session('child', { parent: 'parent', sidebarRole: 'task' }),
  session('grandchild', { parent: 'child', sidebarRole: 'task' }),
  session('desktop-child', {}, { claudeDesktopParent: 'parent' }),
  session('parent'), session('manual'),
  session('scheduled', { automations: { task: 'generated-schedule' } }),
];
const before = JSON.stringify(sessions);
const tree = projectSessionTree(sessions);
assert.deepEqual(tree.roots.map(s => s.key), ['parent', 'manual', 'scheduled']);
assert.deepEqual(tree.byParent.get('parent')?.map(s => s.key), ['child', 'desktop-child']);
assert.deepEqual(tree.byParent.get('child')?.map(s => s.key), ['grandchild']);
assert.equal(tree.count, 6, 'Visible conversation count includes nested manual tasks, not helpers');
assert.deepEqual(tree.roots.slice(0, 1).map(s => s.key), ['parent'], 'Limit roots after grouping the complete collection');
assert.equal(JSON.stringify(sessions), before, 'Display grouping must leave session metadata unchanged');
assert.deepEqual(projectSessionTree([
  session('orphan', { parent: 'missing', sidebarRole: 'task' }),
  session('helper-alone', { sidebarRole: 'internal' }),
  session('archived-parent', {}, { archived: true }),
  session('archived-child', { parent: 'archived-parent', sidebarRole: 'task' }, { archived: true }),
]).roots.map(s => s.key), ['archived-parent'], 'Project history retains archived conversations without promoting orphans');
assert.equal(projectSessionTree([session('orphan', { parent: 'missing', sidebarRole: 'task' }), session('orphan-child', { parent: 'orphan', sidebarRole: 'task' })]).count, 0, 'Descendants of an unavailable parent do not inflate visible counts');
const cycle = projectSessionTree([session('a', { parent: 'b', sidebarRole: 'task' }), session('b', { parent: 'a', sidebarRole: 'task' })]);
assert.equal(cycle.roots.length, 1, 'Broken parent cycles remain traversable');
assert.deepEqual(projectSessionTree([
  session('review-name-manual', {}, { agent: 'codex', title: 'Guardian review' }),
  session('scheduled-review', { automations: { task: 'generated-schedule' } }, { agent: 'codex', source: 'subagent', model: 'codex-auto-review', title: 'Guardian review' }),
]).roots.map(s => s.key), ['review-name-manual', 'scheduled-review'], 'Manual names and scheduled review history stay eligible');
console.log('Project sessions: roots, nested tasks, helpers, scheduled history, limits and cycles passed');
