import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import type { SessionSummary, TimelineItem, ToolItem, UserItem } from '../../shared/types.ts';
import type { AuthStateUser } from '../../shared/users.ts';
import { FROM_LEAD } from '../children/family.ts';
import { openDb } from '../db.ts';
import { emptyStats } from '../history/common.ts';
import { addNote } from '../notes.ts';
import { setSessionExtra } from '../sessionExtra.ts';
import { addPost } from '../swarm/index.ts';
import type { Timeline } from '../timeline.ts';
import { OWNER_USER } from '../users/rbac.ts';
import { evaluateRoutePolicy } from '../users/route-policy.ts';
import { createUser, setGrant } from '../users/store.ts';
import { executionReplay, MAX_REPLAY_LANES } from './replay.ts';

const LEAD = 'claude:lead';
const CHILD = 'claude:child';
const NATIVE = 'codex:native';
const NESTED = 'acp:nested';
const UNKNOWN = 'claude:unknown';
const T = 1_700_000_000_000;

function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-replay-test-'));
  const db = openDb(path.join(dir, 'replay.db'));
  const summaries = new Map<string, SessionSummary>();
  const timelineByKey = new Map<string, TimelineItem[]>();
  const opened: string[] = [];
  const sessions = {
    summary: (key: string) => summaries.get(key) ?? null,
    subagentsOf: (key: string) => Array.from(summaries.values()).filter((s) => s.subagentOf === key),
    conversationKey: (key: string) => key === 'codex:alias' ? NATIVE : key,
    timeline: async (key: string) => {
      opened.push(key);
      const items = timelineByKey.get(key);
      if (!items) throw new Error('Missing transcript');
      return { page(_before: number | undefined, limit: number) {
        const start = Math.max(0, items.length - limit);
        return { items: items.slice(start), total: items.length, start };
      } } as Timeline;
    },
  };
  const add = (key: string, opts: Partial<SessionSummary> = {}) => {
    const [agent, id] = key.split(':') as [SessionSummary['agent'], string];
    const row = { key, title: id, agent, id, stats: emptyStats(), cwd: '/project', ...opts };
    summaries.set(key, row);
    setSessionExtra(db, key, { ...opts.extra });
    return row;
  };
  return { db, sessions, add, timelineByKey, opened, close() { db.close(); fs.rmSync(dir, { recursive: true, force: true }); } };
}

const prompt = (seq: number, at: number, text: string): UserItem => ({ kind: 'user', id: 'p' + seq, seq, ts: T + at, text });
const turn = (seq: number, at: number, durationMs: number): TimelineItem => ({
  kind: 'turn', id: 'turn' + seq, seq, ts: T + at, status: 'completed', durationMs,
  tokens: { input: 3, output: 4, cacheRead: 11 }, costUsd: 0.02,
});
const tool = (seq: number, at: number, values: Partial<ToolItem['tool']>): ToolItem => ({
  kind: 'tool', id: 'tool' + seq, seq, ts: T + at, tool: { name: 'Read', title: './src/file.ts', category: 'read', status: 'ok', ...values },
});
const edit = (seq: number, at: number) => tool(seq, at, {
  name: 'apply_patch', category: 'edit', files: [{ path: '/project/src/file.ts', op: 'edit', added: 1, removed: 1, diff: 'hidden diff' }],
});

test('joins dated history, delegations, agent messages, file overlaps, usage and campaign board sources', async (t) => {
  const f = fixture();
  t.after(f.close);
  const lead = f.add(LEAD, { extra: { swarm: 'campaign' } });
  f.add(CHILD, { extra: { parent: LEAD } });
  f.add(NATIVE, { subagentOf: LEAD, cwd: '/separate-worktree' });
  f.add(NESTED, { extra: { parent: CHILD } });

  addNote(f.db, { key: LEAD, kind: 'child', at: T + 10, anchor: 'p0', data: { child: CHILD, brief: 'A brief ' + 'x'.repeat(2000) } });
  const post = addPost(f.db, { swarm: LEAD, from: CHILD, to: NATIVE, kind: 'finding', text: 'Read the query', part: 'Search' });
  f.timelineByKey.set(LEAD, [
    prompt(0, 0, 'Work on the query'),
    tool(1, 12, { name: 'Agent', category: 'task', subagent: { key: 'codex:alias', state: 'done', title: 'Native helper' } }),
    edit(2, 55),
    prompt(3, 85, '[Reply from the Hydor subagent "child" (claude:child, Claude Code)]\n\nLooks good'),
    { kind: 'system', id: 'sys', seq: 4, ts: T + 88, level: 'info', text: 'Task finished', subagent: { id: 'native', key: NATIVE, title: 'Native helper', ended: 'replied', text: 'Checked a second worktree' } },
    turn(5, 100, 100),
  ]);
  f.timelineByKey.set(CHILD, [
    prompt(0, 10, 'Do your part'),
    prompt(1, 27, FROM_LEAD + '\n\nCheck this file as well'),
    tool(2, 60, { output: 'hidden file contents' }),
    tool(3, 61, { title: 'failed.ts', status: 'error' }),
    turn(4, 80, 70),
  ]);
  f.timelineByKey.set(NATIVE, [
    tool(0, 60, {}),
    { ...prompt(1, 65, 'Peer note'), kind: 'user', peer: { key: CHILD } },
    turn(2, 70, 50),
  ]);
  f.timelineByKey.set(NESTED, [
    prompt(0, -1, 'Timestamped later'),
    { kind: 'assistant', id: 'undated', seq: 1, text: 'No timestamp' },
    tool(2, 61, { name: 'read', title: 'Read the other file', subtitle: '/project/src/other  file.ts' }),
    tool(3, 62, { name: 'read', title: 'Unresolved prose read title' }),
  ]);

  const r = await executionReplay(f.db, f.sessions, lead, OWNER_USER);
  assert.deepEqual(r.lanes.map((l) => l.key), [LEAD, CHILD, NATIVE, NESTED]);
  assert.deepEqual(r.events.map((e) => e.at), r.events.map((e) => e.at).sort((a, b) => a - b));
  assert.deepEqual(r.events.find((e) => e.to === CHILD && e.kind === 'delegation')?.source, { key: LEAD, seq: 0 });
  assert.equal(r.events.find((e) => e.to === CHILD && e.kind === 'delegation')?.text?.length, 210);
  assert.ok(r.events.some((e) => e.kind === 'delegation' && e.to === NATIVE));
  assert.ok(r.events.some((e) => e.kind === 'report' && e.from === CHILD && e.to === LEAD));
  assert.ok(r.events.some((e) => e.kind === 'report' && e.from === NATIVE));
  assert.ok(r.events.some((e) => e.kind === 'message' && e.from === LEAD && e.to === CHILD));
  assert.ok(r.events.some((e) => e.kind === 'message' && e.from === CHILD && e.to === NATIVE));
  assert.deepEqual(r.events.find((e) => e.kind === 'board')?.source, { key: LEAD, post: post.id });
  assert.deepEqual(r.events.find((e) => e.kind === 'edit')?.overlaps, [CHILD]);
  assert.deepEqual(r.events.find((e) => e.kind === 'read' && e.lane === CHILD)?.overlaps, [LEAD]);
  assert.equal(r.events.find((e) => e.kind === 'read' && e.lane === NATIVE)?.overlaps, undefined);
  assert.deepEqual(r.events.filter((e) => e.kind === 'read' && e.lane === NESTED).map((e) => e.path), ['src/other  file.ts']);
  assert.equal(r.events.find((e) => e.kind === 'turn')?.tokens?.output, 4);
  assert.equal(r.events.find((e) => e.kind === 'turn')?.costUsd, 0.02);
  assert.doesNotMatch(JSON.stringify(r), /hidden (?:diff|file contents)|failed\.ts|No timestamp/);
  assert.equal(r.truncated, false);
});

test('requires the same view access as history for every lane and the usual access to the team board', async (t) => {
  const f = fixture();
  t.after(f.close);
  const lead = f.add(LEAD, { extra: { swarm: true } });
  f.add(CHILD, { extra: { parent: LEAD, confidential: true } });
  f.add(NATIVE, { subagentOf: LEAD });
  f.add(NESTED, { extra: { parent: CHILD } });
  addNote(f.db, { key: LEAD, kind: 'child', anchor: 'p0', data: { child: CHILD, brief: 'private brief' } });
  addPost(f.db, { swarm: LEAD, from: NATIVE, kind: 'finding', text: 'private board post' });
  f.timelineByKey.set(LEAD, [prompt(0, 1, '[Reply from the Hydor subagent "child" (claude:child, Claude Code)]\n\nprivate reply')]);
  f.timelineByKey.set(NATIVE, [prompt(0, 2, 'public activity in the native child')]);
  const account = await createUser(f.db, { username: 'replay-viewer', displayName: 'Viewer', password: 'replay-test-password', role: 'viewer' });
  const viewer: AuthStateUser = { ...account, isOwner: false };
  for (const key of [LEAD, CHILD, NATIVE, NESTED]) setGrant(f.db, { userId: viewer.id, resourceKind: 'session', resourceId: key, level: 'view', grantedBy: OWNER_USER.id });

  assert.equal(evaluateRoutePolicy(f.db, viewer, 'GET', '/api/sessions/:key/replay', { key: LEAD }, {}), 'allow');
  assert.equal(evaluateRoutePolicy(f.db, viewer, 'GET', '/api/sessions/:key/replay', { key: CHILD }, {}), 'deny');
  const r = await executionReplay(f.db, f.sessions, lead, viewer);
  assert.deepEqual(r.lanes.map((l) => l.key), [LEAD, NATIVE]);
  assert.deepEqual(f.opened, [LEAD, NATIVE]);
  assert.equal(r.events.length, 1);
  assert.doesNotMatch(JSON.stringify(r), /private|nested|claude:child/);
});

test('bounds history and lanes and handles unreadable history and undated events', async (t) => {
  const f = fixture();
  t.after(f.close);
  const lead = f.add(LEAD);
  f.add(UNKNOWN, { extra: { parent: LEAD } });
  f.add(CHILD, { extra: { parent: LEAD } });
  for (let i = 0; i < 32; i++) f.add('claude:z' + i, { extra: { parent: LEAD } });
  const items = Array.from({ length: 2200 }, (_, i) => prompt(i, i, 'x'.repeat(240)));
  f.timelineByKey.set(LEAD, items);
  f.timelineByKey.set(CHILD, [{ kind: 'user', id: 'undated', seq: 0, text: 'undated' }]);
  const r = await executionReplay(f.db, f.sessions, lead, OWNER_USER);
  assert.equal(r.lanes.length, MAX_REPLAY_LANES);
  assert.equal(f.opened.length, MAX_REPLAY_LANES);
  assert.ok(r.events.length <= 720);
  assert.equal(r.events.at(-1)?.at, T + 2199);
  assert.ok(r.events.every((e) => e.text?.length === 210 && e.lane === LEAD));
  assert.equal(r.lanes.find((l) => l.key === UNKNOWN)?.historyUnavailable, true);
  assert.equal(r.lanes.find((l) => l.key === CHILD)?.historyUnavailable, true);
  assert.ok(r.truncated);
  const solo = f.add('claude:solo');
  assert.deepEqual(await executionReplay(f.db, f.sessions, solo, OWNER_USER), { lanes: [], events: [], truncated: false });
});
