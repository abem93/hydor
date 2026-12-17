// Script tests for a session's timeline following its transcript: a Claude transcript that turns up somewhere
// else than where it was expected (another account's folder) is found and read there, so the session's steps
// end as done rather than showing running forever; background tasks begun before a restart get their start from it.
// Build and run with scratch folders:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/timeline-test.ts
//   DATA_DIR=/tmp/hydor-test-timeline CLAUDE_CONFIG_DIR=/tmp/hydor-test-timeline/claude node dist/dev/timeline-test.js
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { agentRoots, config } from './config.ts';
import { ClaudeLive } from './agents/claude.ts';
import type { ClaudeParser } from './history/claude.ts';
import { imagesIn, readLineAt } from './retention.ts';
import { Timeline } from './timeline.ts';

if (!config.dataDir.startsWith('/tmp/') || !config.claudeProjectsDir.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… and CLAUDE_CONFIG_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-timeline-test-'));
const account = path.join(tmp, 'account', 'projects');
agentRoots.claudeProjects = [config.claudeProjectsDir, account];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const transcript = (id: string) =>
  [
    { type: 'user', uuid: 'u1', timestamp: '2026-11-02T19:00:00.000Z', sessionId: id, message: { role: 'user', content: 'List the files' } },
    {
      type: 'assistant',
      uuid: 'a1',
      timestamp: '2026-11-02T19:00:01.000Z',
      message: { id: 'msg_1', role: 'assistant', model: 'claude-opus-5-5', content: [{ type: 'tool_use', id: 'toolu_1', name: 'Bash', input: { command: 'ls' } }], usage: { input_tokens: 10, output_tokens: 5 } },
    },
    {
      type: 'user',
      uuid: 'u2',
      timestamp: '2026-11-02T19:00:02.000Z',
      message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'toolu_1', content: 'a\nb' }] },
      toolUseResult: { stdout: 'a\nb', stderr: '' },
    },
  ]
    .map((m) => JSON.stringify(m) + '\n')
    .join('');

// A session just started: its transcript is expected in one folder, and the CLI writes it in another.
const id = crypto.randomUUID();
const expected = path.join(config.claudeProjectsDir, '-home-u-proj', `${id}.jsonl`);
const written = path.join(account, '-home-u-proj', `${id}.jsonl`);
const tl = new Timeline(`claude:${id}`, 'claude', expected);
await tl.load(true);
assert.equal(tl.total, 0, 'nothing written yet');
fs.mkdirSync(path.dirname(written), { recursive: true });
fs.writeFileSync(written, transcript(id));
await wait(1100);
await tl.readMore();
assert.equal(tl.filePath, written, 'followed where the CLI wrote it');
const step = tl.item('toolu_1');
assert.equal(step?.kind === 'tool' && step.tool.status, 'ok', 'the command ran and ended');
tl.dispose();

// A fast turn can end before the CLI's transcript appears in its actual project folder.
{
  const sid = crypto.randomUUID();
  const expectedLate = path.join(config.claudeProjectsDir, '-expected-late', `${sid}.jsonl`);
  const writtenLate = path.join(account, '-actual-late', `${sid}.jsonl`);
  const late = new Timeline(`claude:${sid}`, 'claude', expectedLate);
  try {
    await late.load(true);
    late.endTurn();
    fs.mkdirSync(path.dirname(writtenLate), { recursive: true });
    fs.writeFileSync(writtenLate, transcript(sid));
    await wait(1100);
    await late.readMore();
    assert.equal(late.filePath, writtenLate);
    assert.equal(late.parser.items.filter(x => x.kind === 'turn').length, 1, 'A completed turn remains closed when its transcript arrives late');
    await late.readMore();
    assert.equal(late.parser.items.filter(x => x.kind === 'turn').length, 1, 'Repeated reads do not duplicate the completed turn');
    late.reopen();
    fs.appendFileSync(writtenLate, [
      { type: 'user', uuid: 'late-next-user', timestamp: '2026-11-02T19:01:00.000Z', message: { role: 'user', content: 'Next generated turn' } },
      { type: 'assistant', uuid: 'late-next-answer', timestamp: '2026-11-02T19:01:01.000Z', message: { id: 'late-next-message', role: 'assistant', content: [{ type: 'text', text: 'Still running' }] } },
    ].map(x => JSON.stringify(x) + '\n').join(''));
    await late.readMore();
    assert.equal(late.parser.items.filter(x => x.kind === 'turn').length, 1, 'New activity clears the old completion before reading another turn');
    late.endTurn();
    assert.equal(late.parser.items.filter(x => x.kind === 'turn').length, 2, 'The next turn closes only on its own completion');
  } finally { late.dispose(); }
}

// A closed session can also be opened before its final transcript has arrived.
{
  const sid = crypto.randomUUID();
  const expectedClosed = path.join(config.claudeProjectsDir, '-expected-closed', `${sid}.jsonl`);
  const writtenClosed = path.join(account, '-actual-closed', `${sid}.jsonl`);
  const closed = new Timeline(`claude:${sid}`, 'claude', expectedClosed);
  try {
    await closed.load(false);
    fs.mkdirSync(path.dirname(writtenClosed), { recursive: true });
    fs.writeFileSync(writtenClosed, transcript(sid));
    await wait(1100);
    await closed.readMore();
    assert.equal(closed.parser.items.filter(x => x.kind === 'turn').length, 1, 'An already closed session finalizes its late transcript');
  } finally { closed.dispose(); }
}

// A transcript not written yet under its own name is waited for: another session's file is not taken for it.
const next = crypto.randomUUID();
const waiting = path.join(config.claudeProjectsDir, '-home-u-proj', `${next}.jsonl`);
const tl2 = new Timeline(`claude:${id}`, 'claude', waiting);
await tl2.load(true);
await wait(1100);
await tl2.readMore();
assert.equal(tl2.filePath, waiting);
assert.equal(tl2.total, 0);
tl2.dispose();

// Background tasks begun before the app restarted: the agent's output, read again, says they run but not since
// when; the transcript tells it (the call that started each), so they show how long they have been working.
{
  const sid = crypto.randomUUID();
  const at = (s: string) => `2026-11-05T05:${s}.000Z`;
  const lines = [
    { type: 'user', uuid: 'v1', timestamp: at('48:00'), sessionId: sid, message: { role: 'user', content: 'Upgrade the editors' } },
    {
      type: 'assistant',
      uuid: 'v2',
      timestamp: at('48:42'),
      message: { id: 'msg_a', role: 'assistant', content: [{ type: 'tool_use', id: 'toolu_agent', name: 'Agent', input: { description: 'Documents editor upgrade', prompt: 'Upgrade it', run_in_background: true } }] },
    },
    {
      type: 'user',
      uuid: 'v3',
      timestamp: at('48:43'),
      message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'toolu_agent', content: 'Launched' }] },
      toolUseResult: { isAsync: true, status: 'async_launched', agentId: 'a0566', description: 'Documents editor upgrade' },
    },
    {
      type: 'assistant',
      uuid: 'v4',
      timestamp: at('50:10'),
      message: { id: 'msg_b', role: 'assistant', content: [{ type: 'tool_use', id: 'toolu_cmd', name: 'Bash', input: { command: 'npm run dev', run_in_background: true } }] },
    },
    {
      type: 'user',
      uuid: 'v5',
      timestamp: at('50:11'),
      message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'toolu_cmd', content: 'Running in the background' }] },
      toolUseResult: { stdout: '', stderr: '', backgroundTaskId: 'b3jx9' },
    },
  ];
  const file = path.join(config.claudeProjectsDir, '-home-u-proj', `${sid}.jsonl`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, lines.map((m) => JSON.stringify(m) + '\n').join(''));
  const tl3 = new Timeline(`claude:${sid}`, 'claude', file);
  await tl3.load(true);
  const parser = tl3.parser as ClaudeParser;

  // The output read again after a restart, as the CLI wrote it: one task started, one known from the list alone.
  const runner = Object.assign(new EventEmitter(), { writeLine: () => {} });
  const agent = new ClaudeLive(runner as any, { sessionId: sid } as any);
  const out = (m: object) => runner.emit('line', JSON.stringify(m), true);
  out({ type: 'system', subtype: 'task_started', task_id: 'a0566', tool_use_id: 'toolu_agent', description: 'Documents editor upgrade', task_type: 'local_agent' });
  out({ type: 'system', subtype: 'background_tasks_changed', tasks: [{ task_id: 'a0566', task_type: 'local_agent', description: 'Documents editor upgrade' }, { task_id: 'b3jx9', task_type: 'local_bash', description: 'npm run dev' }] });
  const [docs, cmd] = agent.state.backgroundTasks ?? [];
  assert.equal(docs?.startedAt, undefined, 'read again: not started now');
  assert.equal(cmd?.startedAt, undefined);
  assert.equal(parser.taskStart(docs.id, docs.toolUseId), Date.parse(at('48:42')), 'the agent: when it was called');
  assert.equal(parser.taskStart(cmd.id, cmd.toolUseId), Date.parse(at('50:10')), 'the command, by its id alone: when it was called');
  assert.equal(parser.taskStart('unknown'), undefined, 'a task the transcript does not have');

  // A subagent in the foreground is never on the background list: a command ending there must not end it, its call's result does.
  out({ type: 'system', subtype: 'task_started', task_id: 'a77', tool_use_id: 'toolu_fg', description: 'Build the harness', task_type: 'local_agent' });
  out({ type: 'system', subtype: 'background_tasks_changed', tasks: [{ task_id: 'a0566', task_type: 'local_agent', description: 'Documents editor upgrade' }] });
  const running = () => (agent.state.backgroundTasks ?? []).map((t) => t.id).sort();
  assert.deepEqual(running(), ['a0566', 'a77'], 'the command ended; the foreground subagent still runs');
  out({ type: 'user', message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'toolu_bg2', content: 'Async agent launched successfully.' }] } });
  out({ type: 'system', subtype: 'task_started', task_id: 'a88', tool_use_id: 'toolu_bg2', description: 'Later', task_type: 'local_agent' });
  out({ type: 'user', message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'toolu_fg', content: 'The harness is built.' }] } });
  assert.deepEqual(running(), ['a0566', 'a88'], 'its result ends the foreground subagent, not one launched in the background');
  tl3.dispose();
}

// A page of whole turns reaches back to the message that began the turn: not stopping at a Hydor subagent's news that
// joined it, which is a line of the turn, but at a person's message queued in one, which is a message of theirs.
{
  const sid = crypto.randomUUID();
  const NEWS = '[Reply from the Hydor subagent "Count words" (claude:abc, Claude Code · sonnet)]\n42 words.';
  const at = (sec: number) => new Date(Date.parse('2026-12-01T10:00:00.000Z') + sec * 1000).toISOString();
  const prompt = (id: string, sec: number, text: string) => ({ type: 'user', uuid: id, timestamp: at(sec), sessionId: sid, message: { role: 'user', content: text } });
  const queued = (id: string, sec: number, text: string) => ({ type: 'attachment', uuid: id, timestamp: at(sec), attachment: { type: 'queued_command', commandMode: 'prompt', prompt: text } });
  const said = (id: string, sec: number, text: string) => ({ type: 'assistant', uuid: id, timestamp: at(sec), message: { id: `msg_${id}`, role: 'assistant', model: 'claude-opus-5-5', content: [{ type: 'text', text }], usage: { input_tokens: 1, output_tokens: 1 } } });
  const bash = (id: string, sec: number) => [
    { type: 'assistant', uuid: `c-${id}`, timestamp: at(sec), message: { id: `msg_${id}`, role: 'assistant', model: 'claude-opus-5-5', content: [{ type: 'tool_use', id, name: 'Bash', input: { command: 'sleep 1' } }], usage: { input_tokens: 1, output_tokens: 1 } } },
    { type: 'user', uuid: `r-${id}`, timestamp: at(sec + 1), message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: id, content: 'ok' }] }, toolUseResult: { stdout: 'ok', stderr: '' } },
  ];
  const lines = [
    prompt('p0', 0, 'First request'),
    said('s0', 1, 'Done.'),
    prompt('p1', 10, 'Count the words'),
    ...bash('b1', 11),
    queued('n1', 12, NEWS),
    ...bash('b2', 20),
    said('s1', 30, 'Thanks, 42 it is.'),
    prompt('p2', 40, 'Count the lines'),
    ...bash('b3', 41),
    queued('q1', 42, 'And the words too'),
    said('s2', 50, 'Both counted.'),
  ];
  const file = path.join(config.claudeProjectsDir, '-home-u-proj', `${sid}.jsonl`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, lines.map((m) => JSON.stringify(m) + '\n').join(''));
  const tl4 = new Timeline(`claude:${sid}`, 'claude', file);
  await tl4.load(true);
  const all = tl4.page(undefined, 1000).items;
  const where = (text: string) => all.findIndex((i) => i.kind === 'user' && i.text === text);
  assert.ok(where(NEWS) > where('Count the words') && where(NEWS) < where('Count the lines'), 'the news is in the first turn’s own items');

  // The page ends in the first turn's reply, one item long: it reaches back over the news, to the message that began the turn.
  const upTo = all.findIndex((i) => i.kind === 'assistant' && i.text.startsWith('Thanks'));
  const page = tl4.page(upTo + 1, 1, true);
  assert.equal(page.items[0].kind, 'user');
  assert.equal((page.items[0] as { text: string }).text, 'Count the words', 'the news is not where a turn begins');
  assert.equal(page.start, where('Count the words'));
  assert.ok(page.items.some((i) => i.kind === 'user' && i.text === NEWS), 'and it is in the page');
  // A page of a few items that starts after the news: also back to the turn's message.
  const after = tl4.page(upTo + 1, 2, true);
  assert.equal(after.start, where('Count the words'));
  // Without whole turns, the page is where its length says.
  assert.equal(tl4.page(upTo + 1, 1, false).start, upTo);

  // A person's message queued in a turn is one of theirs: a page stops at it.
  const last = tl4.page(undefined, 1, true);
  assert.equal(last.start, where('And the words too'));
  assert.equal((last.items[0] as { text: string }).text, 'And the words too');
  tl4.dispose();
}

// An item keeps its published ID when its transcript moves from active to closed, even after several switches.
{
  const old = path.join(tmp, 'old.jsonl');
  const active = path.join(tmp, 'active.jsonl');
  const newest = path.join(tmp, 'newest.jsonl');
  fs.writeFileSync(old, transcript('old'));
  fs.writeFileSync(active, transcript('active'));
  const key = 'claude:old';
  const first = new Timeline(key, 'claude', old);
  await first.load(false);
  const identities = (tl: Timeline) => tl.items.map(({ id, seq }) => ({ id, seq }));
  const original = identities(first);
  assert.ok(original.some(({ id }) => id === 'turn:u1'), 'the last Claude turn is closed');
  first.dispose();

  const oldPart = { key, agent: 'claude', path: old } as const;
  const segmented = new Timeline(key, 'claude', active, [oldPart]);
  try {
    await segmented.load(true);
    const items = segmented.items;
    assert.deepEqual(identities(segmented).slice(0, original.length), original);
    assert.deepEqual(items.map((i) => i.seq), items.map((_, i) => i));
    assert.equal(new Set(items.map((i) => i.id)).size, items.length);
    const before = original.length + 1;
    assert.deepEqual(segmented.page(before, 2).items.map((i) => i.id), items.slice(before - 2, before).map((i) => i.id));
    assert.equal(segmented.itemLocation('u1')?.path, old);
    const activePrompt = items[original.length];
    assert.equal(segmented.itemLocation(activePrompt.id)?.path, active);
    assert.equal(segmented.itemLocation(activePrompt.id)?.originalId, 'u1');
    assert.equal(segmented.activeItems, segmented.parser.items);
    assert.deepEqual(segmented.activeItems.map(({ id, seq }) => ({ id, seq })), [{ id: 'u1', seq: 0 }, { id: 'toolu_1', seq: 1 }]);
    assert.equal(segmented.activeItemId('u1'), activePrompt.id);
    assert.equal(segmented.has('u1'), true);
    assert.equal(segmented.has(activePrompt.id), false);

    const changes: { seq: number; id: string }[] = [];
    segmented.on('items', (dirty) => changes.push(...dirty));
    fs.appendFileSync(active, JSON.stringify({ type: 'user', uuid: 'u3', message: { role: 'user', content: 'Next' } }) + '\n');
    await segmented.readMore();
    const nextItem = segmented.item('u3');
    assert.ok(nextItem && nextItem.seq >= items.length, 'a unique ID stays native in a later part');
    assert.ok(changes.some((item) => item.id === nextItem.id && item.seq === nextItem.seq));
    segmented.finish();
    const beforeSwitch = identities(segmented);
    fs.writeFileSync(newest, transcript('newest'));
    const switched = new Timeline(key, 'claude', newest, [oldPart, { key: 'claude:active', agent: 'claude', path: active }]);
    try {
      await switched.load(true);
      assert.deepEqual(identities(switched).slice(0, beforeSwitch.length), beforeSwitch);
      assert.equal(new Set(switched.items.map((i) => i.id)).size, switched.total);
      assert.equal(switched.itemLocation(activePrompt.id)?.key, 'claude:active');
      assert.equal(switched.itemLocation(activePrompt.id)?.originalId, 'u1');
      assert.equal(switched.has('u3'), false, 'pruning consults only the active native parser');
      assert.deepEqual(switched.userTexts(0), ['List the files']);
    } finally {
      switched.dispose();
    }
  } finally {
    segmented.dispose();
  }
}

// A relocated Claude part keeps its image byte offsets when followed by an ACP part.
{
  const snapshot = crypto.randomUUID();
  const oldPath = path.join(account, '-home-u-proj', `${snapshot}.jsonl`);
  const expectedPath = path.join(config.claudeProjectsDir, '-home-u-proj', `${snapshot}.jsonl`);
  const activePath = path.join(tmp, 'mixed-acp.jsonl');
  const jsonl = (...rows: object[]) => rows.map((row) => JSON.stringify(row) + '\n').join('');
  const prior = transcript(snapshot) + jsonl({
    type: 'user',
    uuid: 'u0',
    message: {
      role: 'user',
      content: [
        { type: 'text', text: 'Earlier image' },
        { type: 'image', source: { type: 'base64', media_type: 'image/png', data: 'aW1hZ2U=' } },
      ],
    },
  });
  fs.writeFileSync(oldPath, prior);
  fs.writeFileSync(activePath, jsonl(
    { t: 'prompt', text: 'ACP prompt' },
    { t: 'update', u: { sessionUpdate: 'tool_call', toolCallId: 'toolu_1', kind: 'execute', status: 'pending' } },
  ));
  const mixed = new Timeline('acp:active', 'acp', activePath, [
    { key: 'codex:missing', agent: 'codex', path: null },
    { key: `claude:${snapshot}`, agent: 'claude', path: expectedPath },
  ]);
  try {
    // A second request can call readMore while the older parts are loading.
    const initial: { items: { seq: number; id: string }[]; loading: boolean }[] = [];
    mixed.on('items', (items, loading) => initial.push({ items, loading }));
    await Promise.all([mixed.load(true), mixed.readMore()]);
    const image = mixed.itemLocation('u0');
    assert.equal(image?.path, oldPath);
    assert.equal(image.agent, 'claude');
    assert.equal(image.active, false);
    assert.ok(image.item.kind === 'user' && image.item.imageAt === Buffer.byteLength(transcript(snapshot)));
    const line = await readLineAt(image.path, image.item.imageAt);
    assert.equal(imagesIn(JSON.parse(line!))[0].data?.toString(), 'image');
    const activePrompt = mixed.items.at(-2)!;
    const activeTool = mixed.items.at(-1)!;
    assert.equal(mixed.itemLocation(activePrompt.id)?.agent, 'acp');
    assert.equal(mixed.itemLocation(activePrompt.id)?.active, true);
    assert.equal(mixed.itemLocation(activePrompt.id)?.originalId, 'u0');
    assert.deepEqual(initial.map(({ items, loading }) => ({ ids: items.map(({ id }) => id), loading })), [
      { ids: [activePrompt.id, activeTool.id], loading: true },
    ]);
    assert.equal(fs.readFileSync(oldPath, 'utf8'), prior);

    fs.appendFileSync(activePath, jsonl({ t: 'update', u: { sessionUpdate: 'tool_call_update', toolCallId: 'toolu_1', status: 'failed' } }));
    await mixed.readMore();
    const dirty = initial.at(-1);
    assert.equal(dirty?.loading, false);
    assert.deepEqual(dirty.items, [mixed.item(activeTool.id)]);
    assert.equal(dirty.items[0].seq, activeTool.seq);
    const activeResult = mixed.item(activeTool.id);
    const olderResult = mixed.item('toolu_1');
    assert.equal(activeResult?.kind === 'tool' && activeResult.tool.status, 'error');
    assert.equal(olderResult?.kind === 'tool' && olderResult.tool.status, 'ok');

    // Even a native ID that looks like a displayed alias can arrive later without displacing its owner.
    const nextId = mixed.activeItemId(activePrompt.id);
    assert.notEqual(nextId, activePrompt.id);
    fs.appendFileSync(activePath, jsonl({ t: 'prompt', id: activePrompt.id, text: 'Another ACP prompt' }));
    await mixed.readMore();
    assert.equal(mixed.items.at(-1)?.id, nextId);
    assert.equal(mixed.itemLocation(nextId)?.originalId, activePrompt.id);
    assert.equal(mixed.item(activePrompt.id)?.seq, activePrompt.seq);

    const closed = mixed.items.slice(0, activePrompt.seq);
    fs.appendFileSync(oldPath, jsonl({ type: 'user', uuid: 'ignored', message: { role: 'user', content: 'Late append to old file' } }));
    fs.truncateSync(activePath, 0);
    await mixed.readMore();
    assert.deepEqual(mixed.items, closed, 'rereading a truncated active file leaves the closed snapshot intact');
    assert.equal(mixed.item(nextId), undefined);
    assert.equal(mixed.has('u0'), false);
    assert.equal(mixed.activeItemId('u0'), activePrompt.id);
  } finally {
    mixed.dispose();
  }
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log('timeline-test: all passed');
