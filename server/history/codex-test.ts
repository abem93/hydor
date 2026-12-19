// Codex rollouts as the app reads them: the app's own MCP tools under their whole names, whichever way Codex wrote the call.
// Run: OUTDIR=dist/dev node scripts/build-server.mjs server/history/codex-test.ts && node dist/dev/codex-test.js
import assert from 'node:assert/strict';
import type { TimelineItem, ToolItem } from '../../shared/types.ts';
import { CodexParser } from './codex.ts';

let passed = 0;
const test = (name: string, fn: () => void) => {
  try {
    fn();
    passed++;
  } catch (e) {
    console.error(`FAIL ${name}`);
    throw e;
  }
};

let clock = Date.parse('2026-11-28T23:00:00.000Z');
const at = () => new Date((clock += 1000)).toISOString();
const rec = (type: string, payload: object) => ({ timestamp: at(), type, payload });
const parse = (lines: object[]) => {
  const p = new CodexParser({ retain: true, collectChunks: false });
  for (const l of lines) p.feed(JSON.stringify(l));
  p.finish();
  return p;
};
const tools = (p: { items: TimelineItem[] }) => p.items.filter((i): i is ToolItem => i.kind === 'tool');

const SHOT = 'Computer step 1: Looked at the screen.\nThe screen: the main display, 1280×800 pixels in this picture.';
// Codex 0.161: the call names the server apart ({ namespace, name }), and its output starts with Codex's own line.
const call = (id: string, name: string, args: object, namespace = 'mcp__hydor') => rec('response_item', { type: 'function_call', name, namespace, arguments: JSON.stringify(args), call_id: id });
const output = (id: string, text: string) =>
  rec('response_item', {
    type: 'function_call_output',
    call_id: id,
    output: [{ type: 'input_text', text: 'Wall time: 8.0454 seconds\nOutput:' }, { type: 'input_text', text }, { type: 'input_image', image_url: 'data:image/jpeg;base64,/9j/AA' }],
  });
const mcpDone = (id: string, tool: string, args: object, text: string) =>
  rec('event_msg', {
    type: 'item_completed',
    turn_id: 't1',
    item: { type: 'McpToolCall', id, server: 'hydor', tool, arguments: args, status: 'completed', result: { content: [{ type: 'text', text }, { type: 'image', data: '/9j/AA', mimeType: 'image/jpeg' }] } },
  });
const start = [rec('session_meta', { id: 'th', cwd: '/tmp/x', cli_version: '0.161.0' }), rec('event_msg', { type: 'task_started', turn_id: 't1' })];
const asked = rec('event_msg', { type: 'item_completed', turn_id: 't1', item: { type: 'UserMessage', id: 'um1', content: [{ type: 'text', text: 'Press the button' }] } });

test('codex: a namespaced call to the app’s tool shows as its structured record, under its whole name', () => {
  const p = parse([...start, asked, call('call_2', 'computer_screenshot', {}), mcpDone('call_2', 'computer_screenshot', {}, SHOT), output('call_2', SHOT)]);
  const [t] = tools(p);
  assert.equal(tools(p).length, 1);
  assert.equal(t.id, 'call_2');
  assert.equal(t.tool.name, 'mcp__hydor__computer_screenshot');
  assert.equal(t.tool.category, 'mcp');
  assert.equal(t.tool.status, 'ok');
  // The tool's own answer (the computer step's view finds its number there), not Codex's "Wall time" line.
  assert.match(t.tool.output ?? '', /^Computer step 1: Looked at the screen\./);
  assert.match(t.tool.output ?? '', /\[image\]/);
});

test('codex: a namespaced call in a turn without structured records keeps its whole name', () => {
  const p = parse([...start, call('call_3', 'computer_act', { action: 'left_click', coordinate: [220, 200] }), output('call_3', 'Computer step 2:\n1. Clicked at (220, 200).')]);
  const [t] = tools(p);
  assert.equal(t.tool.name, 'mcp__hydor__computer_act');
  assert.equal(t.tool.category, 'mcp');
  assert.deepEqual(t.tool.input, { action: 'left_click', coordinate: [220, 200] });
  assert.match(t.tool.output ?? '', /Computer step 2:\n1\. Clicked at \(220, 200\)\./);
});

test('codex: a namespace written with its trailing underscores, and Codex’s own namespaces, read right', () => {
  assert.equal(tools(parse([...start, call('c1', 'show_html', { html: '<p>hi</p>' }, 'mcp__hydor__'), output('c1', 'Shown.')]))[0].tool.name, 'mcp__hydor__show_html');
  // Codex's built-in tools keep their names (the subagent tools' own handling depends on them).
  const own = tools(parse([...start, call('c2', 'list_agents', {}, 'collaboration'), output('c2', '[]')]))[0];
  assert.equal(own.tool.name, 'list_agents');
  assert.equal(own.tool.category, 'task');
  // Calls without a namespace (older Codex) are as before.
  assert.equal(tools(parse([...start, rec('response_item', { type: 'function_call', name: 'mcp__hydor__web_search', arguments: '{}', call_id: 'c3' }), output('c3', 'Results')]))[0].tool.name, 'mcp__hydor__web_search');
});

// A Hydor subagent's news that was steered into a turn (a second UserMessage item in it) is a line of that turn.
const NEWS = '[Reply from the Hydor subagent "Count words" (claude:abc, Claude Code · sonnet)]\n42 words.';
const said = (id: string, text: string) => rec('event_msg', { type: 'item_completed', turn_id: 't1', item: { type: 'UserMessage', id, content: [{ type: 'text', text }] } });

test('codex: accepting an async question leaves a single answerable card until its reply', () => {
  const questions = [{ title: 'Where?', options: ['Here', 'There'] }, { title: 'Why?', options: null }];
  const id = 'question-1';
  const delivery = rec('event_msg', {
    type: 'item_completed', turn_id: 't1',
    item: { type: 'AgentMessage', id, delivery: 'async', questions, content: [{ type: 'Text', text: 'Where? Why?' }] },
  });
  const lines = [
    ...start,
    call(id, 'request_user_input_async', { questions }, ''),
    delivery,
    rec('response_item', { type: 'function_call_output', call_id: id, output: '{"accepted":true}' }),
  ];
  for (const input of [lines, [...start, delivery]]) {
    const p = parse([...input, said('other', 'Keep working')]);
    assert.equal(tools(p).length, 1);
    assert.ok(!p.items.some(i => i.kind === 'assistant' && i.id === id));
    const t = tools(p)[0].tool;
    assert.equal(t.status, 'waiting');
    assert.equal(t.questions?.[0].question, 'Where?');
    assert.deepEqual(t.questions?.[0].options.map(o => o.label), ['Here', 'There']);
    const answered = tools(parse([...input, said('reply', 'Where?\n→ Here\n\nWhy?\n→ Shorter trip')]))[0].tool;
    assert.equal(answered.status, 'ok');
    assert.deepEqual(answered.answers, { 0: 'Here', 1: 'Shorter trip' });
  }
});

const users = (p: { items: TimelineItem[] }) => p.items.filter((i) => i.kind === 'user') as { id: string; text: string; meta?: string; turn?: string }[];
const ended = rec('event_msg', { type: 'task_complete', turn_id: 't1' });

test('codex: a second message in a turn that is a subagent’s news is a line of the turn (queued); the one that begins it is not', () => {
  const p = parse([...start, said('um1', 'Count the words'), call('c1', 'exec_command', { cmd: 'wc' }), output('c1', '42'), said('um2', NEWS), ended]);
  const [first, news] = users(p);
  assert.equal(first.meta, undefined);
  assert.equal(news.text, NEWS);
  assert.equal(news.meta, 'queued');
  assert.equal(news.turn, 't1', 'the same turn');
  assert.equal(p.items.filter((i) => i.kind === 'turn').length, 1);
});

test('codex: news that begins a turn is none of its steps', () => {
  const p = parse([...start, said('um1', NEWS), ended]);
  assert.equal(users(p)[0].meta, undefined);
  // Nor is news in the turn after one that had a message of its own.
  const two = parse([
    ...start,
    said('um1', 'Count the words'),
    ended,
    rec('event_msg', { type: 'task_started', turn_id: 't2' }),
    rec('event_msg', { type: 'item_completed', turn_id: 't2', item: { type: 'UserMessage', id: 'um2', content: [{ type: 'text', text: NEWS }] } }),
  ]);
  assert.deepEqual(users(two).map((u) => u.meta), [undefined, undefined]);
});

test('codex: a person’s second message in a turn is not marked, and news after it is', () => {
  const p = parse([...start, said('um1', 'Count the words'), said('um2', 'And the lines too'), said('um3', NEWS), ended]);
  assert.deepEqual(users(p).map((u) => u.meta), [undefined, undefined, 'queued']);
  assert.deepEqual(users(p).map((u) => u.turn), ['t1', 't1', 't1']);
});

test('codex: several of the subagent’s news in a turn are all lines of it', () => {
  const p = parse([...start, said('um1', 'Count the words'), said('um2', NEWS), said('um3', NEWS.replace('Count words', 'Count lines')), ended]);
  assert.deepEqual(users(p).map((u) => u.meta), [undefined, 'queued', 'queued']);
});

console.log(`${passed} passed`);
