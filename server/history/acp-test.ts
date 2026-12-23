// Script tests for how an ACP agent's updates read back as a timeline (server/history/acp.ts), for what Hermes Agent and Pi
// (through pi-acp) send: a terminal the agent runs itself reports its output in the update's _meta, and Hermes puts blank lines
// before what it says after a tool call. Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs server/history/acp-test.ts && node dist/dev/acp-test.js
import assert from 'node:assert/strict';
import { AcpParser, ownToolOf } from './acp.ts';

const p = new AcpParser({ retain: true, collectChunks: false });
const t0 = Date.parse('2026-11-10T10:00:00.000Z');
const update = (u: object, n: number) => ({ t: 'update', ts: t0 + n * 100, u });
for (const l of [
  { t: 'meta', ts: t0, agent: 'pi', name: 'Pi', cwd: '/tmp' },
  { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'List it' },
  // Pi: a terminal the agent runs itself; the content names it, the output comes in _meta, in pieces and at the end.
  update({ sessionUpdate: 'tool_call', toolCallId: 'c1', title: 'ls -la', kind: 'execute', status: 'pending', content: [{ type: 'terminal', terminalId: 'c1' }], _meta: { terminal_info: { terminal_id: 'c1' } } }, 2),
  update({ sessionUpdate: 'tool_call_update', toolCallId: 'c1', status: 'in_progress', _meta: { terminal_output: { terminal_id: 'c1', data: 'one\n' } } }, 3),
  update({ sessionUpdate: 'tool_call_update', toolCallId: 'c1', status: 'completed', _meta: { terminal_output: { terminal_id: 'c1', data: 'two\n' }, terminal_exit: { terminal_id: 'c1', exit_code: 0, signal: null } } }, 4),
  // Hermes: blank lines before the words after a tool call; a chunk of nothing but blank lines opens nothing.
  update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: '\n\n' } }, 5),
  update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: '\n\nDone' } }, 6),
  update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: ' and dusted.\n\nBye' } }, 7),
  { t: 'end', ts: t0 + 800, stopReason: 'end_turn' },
].map((x) => JSON.stringify(x)))
  p.feed(l);

const tool = p.items.find((i) => i.kind === 'tool') as any;
assert.equal(tool.tool.output, 'one\ntwo\n', 'the terminal’s output, not a note that there is a terminal');
assert.equal(tool.tool.status, 'ok');
const said = p.items.filter((i) => i.kind === 'assistant') as any[];
assert.equal(said.length, 1);
assert.equal(said[0].text, 'Done and dusted.\n\nBye', 'a message starts at its first word, and keeps its own blank lines');

// Antigravity can send a complete step or update the label, location and result independently.
{
  const step = (call: object, ...changes: object[]) => {
    const q = new AcpParser({ retain: true, collectChunks: false });
    q.feed(JSON.stringify({ t: 'meta', ts: t0, agent: 'antigravity', cwd: '/tmp/demo' }));
    [call, ...changes].forEach((fields, i) => {
      const sessionUpdate = i ? 'tool_call_update' : 'tool_call';
      q.feed(JSON.stringify(update({ sessionUpdate, toolCallId: 'x', ...fields }, i + 1)));
    });
    const item = q.items.find((i) => i.kind === 'tool');
    assert.ok(item);
    return item.tool;
  };
  const content = (text: string) => [{ type: 'content', content: { type: 'text', text } }];
  const path = '/tmp/demo/sunset.png';
  const locations = [{ path }];
  const read = { kind: 'read', name: 'read_file', title: 'File ../demo/sunset.png' };
  const notice = 'Showing binary file of type image/png';
  const output = notice + ' (MediaResolution=medium)';
  const image = step({ ...read, locations, rawInput: { Path: path } }, { title: read.title, content: content(output), status: 'completed' });
  assert.deepEqual([image.title, image.subtitle, image.output], [path, 'image', output]);
  for (const [initial, later] of [
    [{ locations }, { title: read.title }],
    [{}, { locations }],
    [{}, { rawInput: { Path: 'sunset.png' } }],
    [{ rawInput: { AbsolutePath: path } }, {}],
    [{ locations, rawInput: { Path: 'sunset.png' } }, { title: 'File sunset.png' }],
  ]) {
    const file = step({ ...read, ...initial }, { ...later, status: 'completed', content: content(notice) });
    assert.deepEqual([file.title, file.subtitle], [path, 'image']);
  }
  const failed = step({ ...read, locations, status: 'failed', content: content('Permission denied') });
  assert.deepEqual([failed.subtitle, failed.output], [undefined, 'Permission denied']);
  const readText = (text: string) => step({ kind: 'read', rawInput: { Path: '/tmp/notes.md' }, status: 'completed', rawOutput: text });
  for (const text of ['ordinary text', notice + '\nmore', 'Showing lines 1-2 of 2\n1: first\n3: last']) {
    const plain = readText(text);
    assert.deepEqual([plain.subtitle, plain.output], [undefined, text]);
  }
  const listing = readText('Showing lines 9-10 of 25\n9:   indented\n10: 1: value');
  assert.deepEqual([listing.title, listing.subtitle, listing.output], ['/tmp/notes.md', 'lines 9–10 of 25', '  indented\n1: value']);
  const edit = step({ kind: 'edit', title: 'File demo.ts', status: 'completed', rawInput: { TargetFile: '/tmp/demo.ts' } });
  assert.deepEqual([edit.title, edit.subtitle], ['/tmp/demo.ts', undefined]);

  const command = { kind: 'execute', title: 'Run command', rawInput: { CommandLine: 'npm test', toolSummary: 'Run tests' } };
  for (const exit_code of [0, 7]) {
    const result = step(command, { status: 'completed', rawOutput: { output: 'result', exit_code } });
    assert.deepEqual([result.title, result.label, result.output], ['npm test', 'Run tests', 'result']);
    assert.deepEqual([result.exitCode, result.status, result.durationMs], [exit_code, exit_code ? 'error' : 'ok', 100]);
  }
}

// Antigravity CLI's quota notice at the end of a reply shows as the limit's error, not as its words.
{
  const q = new AcpParser({ retain: true, collectChunks: false });
  const notice = '⚠ Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 2h37m15s.';
  for (const l of [
    { t: 'meta', ts: t0, agent: 'antigravity', name: 'Antigravity CLI', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'Fix it' },
    update({ sessionUpdate: 'tool_call', toolCallId: 'c1', title: 'pdflatex', kind: 'execute', status: 'completed' }, 2),
    update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: 'Fixed the line-breaks; waiting for the final pass.' } }, 3),
    update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: `\n${notice}` } }, 4),
    { t: 'prompt', ts: t0 + 500, id: 'p2', text: 'Go on' },
    update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: notice } }, 6),
    { t: 'end', ts: t0 + 700, stopReason: 'end_turn' },
  ].map((x) => JSON.stringify(x)))
    q.feed(l);
  const said = q.items.filter((i) => i.kind === 'assistant') as any[];
  assert.deepEqual(said.map((i) => i.text), ['Fixed the line-breaks; waiting for the final pass.'], 'the reply keeps its words, and a notice alone is no reply');
  const errors = q.items.filter((i) => i.kind === 'system' && (i as any).level === 'error') as any[];
  assert.equal(errors.length, 2);
  for (const e of errors) assert.equal(e.text, notice.slice(2));
}

// Antigravity CLI's ask_question is a numbered question in the transcript; answering it updates the original assistant item.
{
  const read = (lines: object[]) => {
    const q = new AcpParser({ retain: true, collectChunks: false });
    for (const l of lines) q.feed(JSON.stringify(l));
    return q;
  };
  const question = 'Which option should I use?';
  const options = ['First option', 'Second option'];
  const rawInput = { questions: [{ question, options }] };
  const start = [
    { t: 'meta', ts: t0, agent: 'antigravity', name: 'Antigravity CLI', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'Choose one' },
    update({ sessionUpdate: 'tool_call', toolCallId: 'q1', name: 'ask_question', title: 'Run ask_question', kind: 'other', status: 'in_progress', rawInput }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'q1', name: 'ask_question', status: 'pending', rawInput }, 3),
    update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: `${question}\n- [1] First option\n` } }, 4),
    update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: '- [2] Second option' } }, 5),
    { t: 'end', ts: t0 + 600, stopReason: 'end_turn' },
  ];
  const initial = read(start);
  const item = () => initial.items.find((i) => i.kind === 'assistant')!;
  assert.equal(item().text, `${question}\n- [1] First option\n- [2] Second option`, 'copy/export text stays intact');
  assert.deepEqual(item().numberedQuestion, {
    id: 'question', question, options: options.map((label) => ({ label })), allowOther: false,
  }, 'open numbered question has no closed flag');

  // A later answer updates the original item, including when that prompt is replayed incrementally.
  initial.feed(JSON.stringify({ t: 'prompt', ts: t0 + 700, id: 'p2', text: '2' }));
  assert.equal(item().text, `${question}\n- [1] First option\n- [2] Second option`);
  assert.deepEqual(item().numberedQuestion, {
    id: 'question', question, options: options.map((label) => ({ label })), allowOther: false, closed: true, answer: 'Second option',
  });
  initial.feed(JSON.stringify({ t: 'prompt', ts: t0 + 800, id: 'p2', text: '2' }));
  assert.equal(item().numberedQuestion?.answer, 'Second option', 'incremental replay keeps the selected answer');

  for (const text of ['unrelated', '3', '02']) {
    const q = read([...start, { t: 'prompt', ts: t0 + 700, id: 'p2', text }]);
    const result = q.items.find((i) => i.kind === 'assistant');
    assert.equal(result?.numberedQuestion?.closed, true, `closed for ${JSON.stringify(text)}`);
    assert.equal(result?.numberedQuestion?.answer, undefined, `no answer for ${JSON.stringify(text)}`);
  }

  // The behavior is provider-specific, requires valid tool arguments, and only claims the exact numeric Markdown fallback.
  const plainCases = [
    [{ t: 'meta', ts: t0, agent: 'claude', name: 'Claude', cwd: '/tmp' }, ...start.slice(1)],
    [...start.slice(0, 3), update({ sessionUpdate: 'tool_call_update', toolCallId: 'q1', name: 'ask_question', status: 'pending', rawInput: { questions: [{ question, options: 'bad' }] } }, 3), ...start.slice(4)],
    [...start.slice(0, 4), update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: `${question}\n1. First option\n2. Second option` } }, 4), start.at(-1)!],
  ];
  for (const lines of plainCases) {
    const q = read(lines);
    const result = q.items.find((i) => i.kind === 'assistant')!;
    assert.equal(result.numberedQuestion, undefined);
  }
}

// A Hydor subagent's news that joined the running turn (a prompt line with joined: true) is part of that turn.
{
  const NEWS = '[Reply from the Hydor subagent "Count words" (claude:abc, Claude Code · sonnet)]\n42 words.';
  const read = (lines: object[]) => {
    const q = new AcpParser({ retain: true, collectChunks: false });
    for (const l of lines) q.feed(JSON.stringify(l));
    return q;
  };
  const users = (q: AcpParser) => q.items.filter((i) => i.kind === 'user') as any[];
  const turns = (q: AcpParser) => q.items.filter((i) => i.kind === 'turn') as any[];
  const step = (n: number) => update({ sessionUpdate: 'tool_call', toolCallId: `s${n}`, title: 'ls', kind: 'execute', status: 'completed' }, n);

  // In an open turn: the turn goes on, keeps its start, and the news is a line of it.
  const open = read([
    { t: 'meta', ts: t0, agent: 'console', name: 'Custom', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 1000, id: 'p1', text: 'Count the words' },
    update({ sessionUpdate: 'tool_call', toolCallId: 'c1', title: 'wc', kind: 'execute', status: 'completed' }, 20),
    { t: 'prompt', ts: t0 + 5000, id: 'n1', text: NEWS, joined: true },
    update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: 'Thanks, 42 it is.' } }, 70),
    { t: 'end', ts: t0 + 9000, stopReason: 'end_turn' },
  ]);
  const [first, news] = users(open);
  assert.equal(first.text, 'Count the words');
  assert.equal(first.meta, undefined);
  assert.equal(news.text, NEWS);
  assert.equal(news.meta, 'queued', 'a line of the turn, not its beginning');
  assert.equal(news.turn, 'n1', 'Custom cuts its conversation from here under the news’ id');
  assert.equal(turns(open).length, 1, 'one turn');
  assert.equal(turns(open)[0].durationMs, 8000, 'counted from the first prompt');
  assert.equal(turns(open)[0].status, 'completed');
  assert.equal(open.stats.userMessages, 1, 'the news is no message of the person’s');
  assert.equal(open.stats.turns, 1);
  // The reply is the text after it, in the same turn.
  const reply = open.items.find((i) => i.kind === 'assistant') as any;
  assert.equal(reply.text, 'Thanks, 42 it is.');
  assert.equal(reply.turn, 'n1', 'what follows the news goes by its id, where Custom can cut');
  assert.equal(turns(open)[0].id, 'turn:n1');
  assert.deepEqual(open.items.filter((i) => i.kind === 'tool').map((i) => i.turn), ['p1'], 'what came before it keeps the prompt’s');
  const order = open.items.map((i) => i.kind);
  assert.ok(order.indexOf('user') < order.indexOf('tool') && order.lastIndexOf('user') > order.indexOf('tool'), 'in order');

  // With no turn open it begins one, as any prompt.
  const alone = read([
    { t: 'meta', ts: t0, agent: 'console', name: 'Custom', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 1000, id: 'n1', text: NEWS, joined: true },
    step(20),
    { t: 'end', ts: t0 + 4000, stopReason: 'end_turn' },
  ]);
  const [only] = users(alone);
  assert.equal(only.meta, undefined, 'it begins the turn');
  assert.equal(only.turn, 'n1');
  assert.equal(turns(alone).length, 1);
  assert.equal(turns(alone)[0].durationMs, 3000);
  assert.equal(alone.stats.userMessages, 1);

  // After a turn that ended: a new turn, not the end of the one before.
  const after = read([
    { t: 'meta', ts: t0, agent: 'console', name: 'Custom', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 1000, id: 'p1', text: 'Count the words' },
    { t: 'end', ts: t0 + 3000, stopReason: 'end_turn' },
    { t: 'prompt', ts: t0 + 6000, id: 'n1', text: NEWS, joined: true },
    { t: 'end', ts: t0 + 9000, stopReason: 'end_turn' },
  ]);
  assert.deepEqual(users(after).map((u) => u.meta), [undefined, undefined]);
  assert.deepEqual(turns(after).map((x) => x.durationMs), [2000, 3000]);
}

// What a turn used, as its agent said when it ended (Grok Build, Antigravity CLI: `used` on the end line): it adds to the session's
// totals, and the turn has its own tokens and cost.
{
  const read = (lines: object[]) => {
    const q = new AcpParser({ retain: true, collectChunks: false });
    for (const l of lines) q.feed(JSON.stringify(l));
    return q;
  };
  const turns = (q: AcpParser) => q.items.filter((i) => i.kind === 'turn') as any[];
  const base = [
    { t: 'meta', ts: t0, agent: 'antigravity', name: 'Antigravity CLI', cwd: '/tmp', acpSession: 's1' },
    { t: 'prompt', ts: t0 + 1000, id: 'p1', text: 'one' },
    { t: 'end', ts: t0 + 2000, stopReason: 'end_turn', used: { in: 2124, out: 2, cached: 12319 } },
  ];
  const one = read(base);
  assert.equal(one.stats.tokensIn, 2124);
  assert.equal(one.stats.tokensOut, 2);
  assert.equal(one.stats.tokensCached, 12319);
  assert.equal(one.stats.costUsd, undefined, 'no price said, none shown');
  assert.equal(one.stats.turns, 1);
  assert.deepEqual(turns(one)[0].tokens, { input: 2124, output: 2, cacheRead: 12319 });
  assert.equal(turns(one)[0].costUsd, undefined);

  // Two turns add up; each turn item has its own part, and the dollars of the one that said them.
  const two = read([
    ...base,
    { t: 'prompt', ts: t0 + 3000, id: 'p2', text: 'two' },
    { t: 'end', ts: t0 + 4000, stopReason: 'end_turn', used: { in: 21000, out: 640, cached: 12000, usd: 0.0312 } },
  ]);
  assert.equal(two.stats.tokensIn, 23124);
  assert.equal(two.stats.tokensOut, 642);
  assert.equal(two.stats.tokensCached, 24319);
  assert.ok(Math.abs((two.stats.costUsd ?? 0) - 0.0312) < 1e-9, `cost ${two.stats.costUsd}`);
  assert.equal(two.stats.turns, 2);
  const [a, b] = turns(two);
  assert.deepEqual(a.tokens, { input: 2124, output: 2, cacheRead: 12319 });
  assert.equal(a.costUsd, undefined);
  assert.deepEqual(b.tokens, { input: 21000, output: 640, cacheRead: 12000 });
  assert.ok(Math.abs(b.costUsd - 0.0312) < 1e-9, `turn cost ${b.costUsd}`);

  // Dollars of both add up too.
  const priced = read([
    { t: 'meta', ts: t0, agent: 'grok', name: 'Grok Build', cwd: '/tmp', acpSession: 's1' },
    { t: 'prompt', ts: t0 + 1000, id: 'p1', text: 'one' },
    { t: 'end', ts: t0 + 2000, stopReason: 'end_turn', used: { in: 10, out: 5, cached: 0, usd: 0.01 } },
    { t: 'prompt', ts: t0 + 3000, id: 'p2', text: 'two' },
    { t: 'end', ts: t0 + 4000, stopReason: 'end_turn', used: { in: 10, out: 5, cached: 0, usd: 0.02 } },
  ]);
  assert.ok(Math.abs((priced.stats.costUsd ?? 0) - 0.03) < 1e-9);
  assert.deepEqual(turns(priced).map((x) => Math.round(x.costUsd * 1e6) / 1e6), [0.01, 0.02]);

  // A transcript with no `used` reads as before: no totals, no tokens on the turn; rubbish in `used` counts for nothing.
  const none = read([
    { t: 'meta', ts: t0, agent: 'antigravity', name: 'Antigravity CLI', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 1000, id: 'p1', text: 'one' },
    { t: 'end', ts: t0 + 2000, stopReason: 'end_turn' },
    { t: 'prompt', ts: t0 + 3000, id: 'p2', text: 'two' },
    { t: 'end', ts: t0 + 4000, stopReason: 'end_turn', used: { in: 'many', out: -3, cached: null } },
  ]);
  assert.equal(none.stats.tokensIn ?? 0, 0);
  assert.equal(none.stats.tokensOut ?? 0, 0);
  assert.equal(none.stats.costUsd, undefined);
  assert.equal(none.stats.turns, 2);
  assert.deepEqual(turns(none).map((x) => x.tokens), [undefined, undefined]);
  assert.deepEqual(turns(none).map((x) => x.costUsd), [undefined, undefined]);
}


// The app's own tools, as each program names a call of them: the same tool, whichever way it is said.
{
  const own = (u: object) => ownToolOf(u as Record<string, any>);
  // Custom's "hydor: web_search" ("naget-agent: …" before the rename), Antigravity CLI's mcp_hydor_*, Grok Build's hydor__* (or through use_tool).
  assert.equal(own({ title: 'hydor: web_search' }), 'web_search');
  assert.equal(own({ title: 'naget-agent: web_search' }), 'web_search');
  assert.equal(own({ name: 'mcp_hydor_start_child_session', title: 'Run mcp_hydor_start_child_session', kind: 'other' }), 'start_child_session');
  assert.equal(own({ name: 'mcp_hydor_start_child_session' }), 'start_child_session');
  assert.equal(own({ title: 'Run mcp_hydor_start_child_session', kind: 'other' }), 'start_child_session');
  assert.equal(own({ title: 'hydor__start_child_session', kind: 'other' }), 'start_child_session');
  assert.equal(own({ title: 'mcp__hydor__start_child_session' }), 'start_child_session');
  assert.equal(own({ name: 'mcp__hydor__start_child_session' }), 'start_child_session');
  assert.equal(own({ title: 'use_tool', kind: 'other', rawInput: { tool_name: 'hydor__start_child_session', tool_input: { brief: 'x' } } }), 'start_child_session');
  // No kind says nothing against it (it is "other" then); a name that is only part of it is none.
  assert.equal(own({ title: 'hydor__web_search', kind: undefined }), 'web_search');
  // Not the app's own: any other step, another server's tool, a command that is named like one, nothing at all.
  for (const u of [
    {},
    { title: 'ls -la', kind: 'execute' },
    { title: 'Edit file', kind: 'edit' },
    { title: 'mcp_other_start_child_session' },
    { name: 'mcp_other_start_child_session', title: 'Run mcp_other_start_child_session' },
    { title: 'other__start_child_session' },
    { title: 'use_tool', rawInput: { tool_name: 'other__start_child_session' } },
    { title: 'use_tool', rawInput: { tool_name: 7 } },
    { title: 'hydor: two words' },
    { title: 'my hydor__x thing' },
    { title: 'hydor__' },
    { title: 7 },
    { title: 'hydor: web_search', kind: 'execute' },
    { title: 'hydor__start_child_session', kind: 'execute' },
    { name: 'mcp_hydor_start_child_session', kind: 'execute' },
    { title: 'use_tool', kind: 'execute', rawInput: { tool_name: 'hydor__start_child_session' } },
  ])
    assert.equal(own(u), undefined, JSON.stringify(u));

  const read = (lines: object[]) => {
    const q = new AcpParser({ retain: true, collectChunks: false });
    for (const l of lines) q.feed(JSON.stringify(l));
    return q.items.filter((i) => i.kind === 'tool') as any[];
  };
  const head = [
    { t: 'meta', ts: t0, agent: 'antigravity', name: 'Antigravity CLI', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'Split it up' },
  ];
  // Antigravity CLI's call: the app's own tool by its full name, with a title that says so; its update (which retitles it) keeps both.
  const [agy] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'a1', name: 'mcp_hydor_start_child_session', title: 'mcp_hydor_start_child_session', kind: 'other', status: 'pending', rawInput: { brief: 'x' } }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'a1', title: 'Run mcp_hydor_start_child_session', status: 'in_progress' }, 3),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'a1', title: 'Run mcp_hydor_start_child_session', status: 'completed', content: [{ type: 'content', content: { type: 'text', text: 'Started Hydor subagent acp:abc' } }] }, 4),
  ]);
  assert.equal(agy.tool.name, 'mcp__hydor__start_child_session');
  assert.equal(agy.tool.title, 'hydor: start_child_session');
  assert.deepEqual(agy.tool.input, { brief: 'x' });
  assert.equal(agy.tool.status, 'ok');
  assert.match(agy.tool.output, /Started Hydor subagent/);
  // A first update whose later ones carry no name at all (or no title) keeps what the first said.
  const [bare] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'a2', name: 'mcp_hydor_web_search', title: 'Run mcp_hydor_web_search', kind: 'other', status: 'pending', rawInput: { query: 'q' } }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'a2', status: 'completed' }, 3),
  ]);
  assert.equal(bare.tool.name, 'mcp__hydor__web_search');
  assert.equal(bare.tool.title, 'hydor: web_search');
  assert.deepEqual(bare.tool.input, { query: 'q' });
  // Grok Build's: its title is the server's and tool's name; through use_tool the input shown is the tool's own.
  const [grok, useTool] = read([
    { t: 'meta', ts: t0, agent: 'grok', name: 'Grok Build', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'Split it up' },
    update({ sessionUpdate: 'tool_call', toolCallId: 'g1', title: 'hydor__start_child_session', kind: 'other', status: 'pending', rawInput: { brief: 'x' } }, 2),
    update({ sessionUpdate: 'tool_call', toolCallId: 'g2', title: 'use_tool', kind: 'other', status: 'pending', rawInput: { tool_name: 'hydor__start_child_session', tool_input: { brief: 'y' } } }, 3),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'g2', title: 'use_tool', status: 'completed', rawInput: { tool_name: 'hydor__start_child_session', tool_input: { brief: 'y' } } }, 4),
  ]);
  assert.equal(grok.tool.name, 'mcp__hydor__start_child_session');
  assert.equal(grok.tool.title, 'hydor: start_child_session');
  assert.deepEqual(grok.tool.input, { brief: 'x' });
  assert.equal(useTool.tool.name, 'mcp__hydor__start_child_session');
  assert.equal(useTool.tool.title, 'hydor: start_child_session', 'not "use_tool"');
  assert.deepEqual(useTool.tool.input, { brief: 'y' }, 'the tool’s input, not the wrapper');
  assert.equal(useTool.tool.status, 'ok');
  // Custom's own title stays as it was written, old name too.
  const [custom, old, other] = read([
    { t: 'meta', ts: t0, agent: 'console', name: 'Custom', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'Search' },
    update({ sessionUpdate: 'tool_call', toolCallId: 'k1', title: 'hydor: web_search', kind: 'other', status: 'completed', rawInput: { query: 'q' } }, 2),
    update({ sessionUpdate: 'tool_call', toolCallId: 'k2', title: 'naget-agent: x', kind: 'other', status: 'completed', rawInput: {} }, 3),
    update({ sessionUpdate: 'tool_call', toolCallId: 'k3', title: 'mcp_other_x', kind: 'other', status: 'completed', rawInput: {} }, 4),
  ]);
  assert.deepEqual([custom.tool.name, custom.tool.title], ['mcp__hydor__web_search', 'hydor: web_search']);
  assert.deepEqual([old.tool.name, old.tool.title], ['mcp__hydor__x', 'naget-agent: x']);
  // Not the app's: as before, its kind for a name and its own title.
  assert.deepEqual([other.tool.name, other.tool.title], ['other', 'mcp_other_x']);
  // A command named like a tool of the app is a command.
  const [cmd] = read([...head, update({ sessionUpdate: 'tool_call', toolCallId: 'x1', title: 'hydor__start_child_session', kind: 'execute', status: 'completed', rawInput: { command: 'ls' } }, 2)]);
  assert.deepEqual([cmd.tool.name, cmd.tool.title, cmd.tool.input], ['execute', 'hydor__start_child_session', { command: 'ls' }]);
}


// A tool of the app's called through call_tool (server/mcp-fit.ts), as Antigravity CLI shows it: the tool called is the step.
{
  const own = (u: object) => ownToolOf(u as Record<string, any>);
  const call = (rawInput: unknown, extra: object = {}) => ({ name: 'mcp_hydor_call_tool', title: 'Run mcp_hydor_call_tool', kind: 'other', status: 'pending', rawInput, ...extra });
  assert.equal(own(call({ tool: 'show_html', arguments: '{"title":"T"}' })), 'show_html');
  assert.equal(own(call({ tool: 'show_html', arguments: { title: 'T' } })), 'show_html', 'arguments as an object too');
  assert.equal(own(call({ tool: 'show_html', arguments: '{}' })), 'show_html');
  assert.equal(own(call({ tool: 'show_html', arguments: 'not json' })), 'show_html', 'the name says which, whatever the arguments are');
  // Without arguments it only asks what the tool is: the step stays call_tool.
  for (const raw of [{ tool: 'show_html' }, { tool: 'show_html', arguments: '' }, { tool: 'show_html', arguments: null }, {}, undefined]) assert.equal(own(call(raw)), 'call_tool', JSON.stringify(raw));
  // A name that is none: the step stays call_tool.
  for (const tool of ['../x y', 'a b', '../x', 'x-y', '', undefined, 'x/y']) assert.equal(own(call({ tool, arguments: '{}' })), 'call_tool', JSON.stringify(tool));
  // Other forms of the same call, and what is not the app's.
  assert.equal(own({ title: 'hydor__call_tool', kind: 'other', rawInput: { tool: 'web_search', arguments: '{"query":"q"}' } }), 'web_search');
  assert.equal(own({ name: 'mcp_other_call_tool', kind: 'other', rawInput: { tool: 'web_search', arguments: '{}' } }), undefined, 'another server’s call_tool');
  assert.equal(own({ name: 'mcp_hydor_call_tool', kind: 'execute', rawInput: { tool: 'web_search', arguments: '{}' } }), undefined);
  assert.equal(own({ name: 'mcp_hydor_web_search', rawInput: { tool: 'start_child_session', arguments: '{}' } }), 'web_search', 'only call_tool names another');

  const read = (lines: object[]) => {
    const q = new AcpParser({ retain: true, collectChunks: false });
    for (const l of lines) q.feed(JSON.stringify(l));
    return q.items.filter((i) => i.kind === 'tool') as any[];
  };
  const head = [
    { t: 'meta', ts: t0, agent: 'antigravity', name: 'Antigravity CLI', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'Show it' },
  ];
  const one = (u: object) => read([...head, update({ sessionUpdate: 'tool_call', toolCallId: 'k1', ...u }, 2)])[0].tool;
  const shown = (t: any) => [t.name, t.title];
  let t = one(call({ tool: 'show_html', arguments: '{"title":"T"}' }));
  assert.deepEqual(shown(t), ['mcp__hydor__show_html', 'hydor: show_html']);
  assert.deepEqual(t.input, { title: 'T' });
  t = one(call({ tool: 'show_html', arguments: { title: 'T', n: 2 } }));
  assert.deepEqual(shown(t), ['mcp__hydor__show_html', 'hydor: show_html']);
  assert.deepEqual(t.input, { title: 'T', n: 2 });
  // No arguments: it stays call_tool, with what it was asked.
  t = one(call({ tool: 'show_html' }));
  assert.deepEqual(shown(t), ['mcp__hydor__call_tool', 'hydor: call_tool']);
  assert.deepEqual(t.input, { tool: 'show_html' });
  // Arguments that are not JSON (or no object): the tool is named, and the raw input is what is shown.
  for (const arguments_ of ['{"title": }', 'plain words', '[1,2]', [1, 2], 5]) {
    t = one(call({ tool: 'show_html', arguments: arguments_ }));
    assert.equal(t.name, 'mcp__hydor__show_html', JSON.stringify(arguments_));
    assert.deepEqual(t.input, { tool: 'show_html', arguments: arguments_ }, JSON.stringify(arguments_));
  }
  // A name with odd characters stays call_tool.
  t = one(call({ tool: '../x y', arguments: '{"a":1}' }));
  assert.deepEqual(shown(t), ['mcp__hydor__call_tool', 'hydor: call_tool']);
  // (What it shows as input is the arguments alone, as for any call_tool with some: the odd name is nowhere in the step.)
  assert.deepEqual(t.input, { a: 1 });

  // Its updates: the title they give ("Run mcp_hydor_call_tool") and the input they leave out change nothing of what the call is.
  const [later] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'k2', ...call({ tool: 'show_html', arguments: '{"title":"T"}' }) }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'k2', title: 'Run mcp_hydor_call_tool', status: 'in_progress' }, 3),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'k2', name: 'mcp_hydor_call_tool', title: 'Run mcp_hydor_call_tool', status: 'completed', content: [{ type: 'content', content: { type: 'text', text: 'Shown.' } }] }, 4),
  ]);
  assert.deepEqual(shown(later.tool), ['mcp__hydor__show_html', 'hydor: show_html']);
  assert.deepEqual(later.tool.input, { title: 'T' });
  assert.equal(later.tool.status, 'ok');
  assert.equal(later.tool.output, 'Shown.');
  // An update that has the input again says it the same way; one with the tool in a call that began with no arguments names it then.
  const [again] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'k3', ...call({ tool: 'show_html', arguments: '{"title":"T"}' }) }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'k3', name: 'mcp_hydor_call_tool', title: 'Run mcp_hydor_call_tool', rawInput: { tool: 'show_html', arguments: '{"title":"T"}' }, status: 'completed' }, 3),
  ]);
  assert.deepEqual(shown(again.tool), ['mcp__hydor__show_html', 'hydor: show_html']);
  assert.deepEqual(again.tool.input, { title: 'T' });
  const [asked] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'k4', ...call({ tool: 'show_html' }) }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'k4', title: 'Run mcp_hydor_call_tool', rawInput: { tool: 'show_html', arguments: '{"title":"U"}' }, status: 'completed' }, 3),
  ]);
  assert.deepEqual(shown(asked.tool), ['mcp__hydor__show_html', 'hydor: show_html'], 'the update that brings the arguments names the tool then');
  assert.deepEqual(asked.tool.input, { title: 'U' });
}


// Only the program's own name of a tool says which it is: a foreign tool whose input mentions one of the app's is not the app's.
{
  const own = (u: object) => ownToolOf(u as Record<string, any>);
  const inputs: object[] = [{ tool_name: 'hydor__web_search' }, { tool_name: 'hydor__web_search', tool_input: { query: 'q' } }, { tool: 'web_search', arguments: '{}' }, { tool: 'web_search', arguments: { query: 'q' } }, { tool_name: 'mcp_hydor_web_search' }];
  for (const rawInput of inputs) {
    // A proxy tool of another server, by its name and title, or by its title alone.
    assert.equal(own({ name: 'mcp_proxy_run', title: 'Run mcp_proxy_run', kind: 'other', rawInput }), undefined, `name: ${JSON.stringify(rawInput)}`);
    assert.equal(own({ title: 'Run mcp_proxy_run', kind: 'other', rawInput }), undefined, `title: ${JSON.stringify(rawInput)}`);
    assert.equal(own({ title: 'proxy__run', rawInput }), undefined, JSON.stringify(rawInput));
    assert.equal(own({ name: 'proxy_run', rawInput }), undefined, JSON.stringify(rawInput));
  }
  // A name that is not the app's wins over a title that says so: the title is made of something else.
  assert.equal(own({ name: 'run_command', title: 'Run mcp_hydor_web_search', kind: 'other' }), undefined);
  assert.equal(own({ name: 'run_command', title: 'hydor__web_search' }), undefined);
  assert.equal(own({ name: 'run_command', title: 'hydor: web_search' }), 'web_search', 'Custom’s title is its own');
  assert.equal(own({ name: 'mcp_hydor_web_search', title: 'something else' }), 'web_search', 'a name the program gives says it alone');
  // Grok Build's wrapper: use_tool, by its name or its title, says which tool in its input; nothing else's input counts.
  assert.equal(own({ name: 'use_tool', rawInput: { tool_name: 'hydor__web_search', tool_input: {} } }), 'web_search');
  assert.equal(own({ title: 'use_tool', rawInput: { tool_name: 'hydor__web_search', tool_input: {} } }), 'web_search');
  assert.equal(own({ name: 'use_tool', rawInput: { tool_name: 'other__web_search' } }), undefined);
  assert.equal(own({ name: 'use_tool', rawInput: {} }), undefined);
  assert.equal(own({ name: 'not_use_tool', rawInput: { tool_name: 'hydor__web_search' } }), undefined);
  assert.equal(own({ name: 'mcp_proxy_run', title: 'use_tool', rawInput: { tool_name: 'hydor__web_search' } }), undefined, 'the name given is the name');

  const read = (lines: object[]) => {
    const q = new AcpParser({ retain: true, collectChunks: false });
    for (const l of lines) q.feed(JSON.stringify(l));
    return q.items.filter((i) => i.kind === 'tool') as any[];
  };
  const head = [
    { t: 'meta', ts: t0, agent: 'grok', name: 'Grok Build', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 100, id: 'p1', text: 'Search' },
  ];
  // A foreign call stays as it was: its kind for a name, its own title and input, with or without an update.
  const [foreign, titleOnly] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'f1', name: 'mcp_proxy_run', title: 'Run mcp_proxy_run', kind: 'other', status: 'pending', rawInput: { tool_name: 'hydor__web_search', tool_input: { query: 'q' } } }, 2),
    update({ sessionUpdate: 'tool_call', toolCallId: 'f2', title: 'Run mcp_proxy_run', kind: 'other', status: 'pending', rawInput: { tool: 'web_search', arguments: '{"query":"q"}' } }, 3),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'f1', title: 'Run mcp_proxy_run', status: 'completed', rawInput: { tool_name: 'hydor__web_search', tool_input: { query: 'q' } } }, 4),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'f2', status: 'completed', rawInput: { tool: 'web_search', arguments: '{"query":"q"}' } }, 5),
  ]);
  assert.deepEqual([foreign.tool.name, foreign.tool.title], ['other', 'Run mcp_proxy_run']);
  assert.deepEqual(foreign.tool.input, { tool_name: 'hydor__web_search', tool_input: { query: 'q' } }, 'not the inner input of a tool that is not the app’s');
  assert.deepEqual([titleOnly.tool.name, titleOnly.tool.title], ['other', 'Run mcp_proxy_run']);
  assert.deepEqual(titleOnly.tool.input, { tool: 'web_search', arguments: '{"query":"q"}' });
  assert.equal(foreign.tool.status, 'ok');
  // A name that is not the app's, with a title that says so.
  const [named] = read([...head, update({ sessionUpdate: 'tool_call', toolCallId: 'n1', name: 'run_command', title: 'Run mcp_hydor_web_search', kind: 'other', status: 'completed', rawInput: { query: 'q' } }, 2)]);
  assert.deepEqual([named.tool.name, named.tool.title], ['other', 'Run mcp_hydor_web_search']);
  // Grok Build's use_tool, and the update that retitles it with the tool it called: the app's tool, with the tool's own input.
  const [grok] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'g1', title: 'use_tool', kind: 'other', status: 'pending', rawInput: { tool_name: 'hydor__web_search', tool_input: { query: 'q' } } }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'g1', title: 'hydor__web_search', status: 'in_progress', rawInput: { tool_name: 'hydor__web_search', tool_input: { query: 'q' } } }, 3),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'g1', status: 'completed' }, 4),
  ]);
  assert.deepEqual([grok.tool.name, grok.tool.title], ['mcp__hydor__web_search', 'hydor: web_search']);
  assert.deepEqual(grok.tool.input, { query: 'q' });
  assert.equal(grok.tool.status, 'ok');
  // An update that has only that title, and the input.
  const [late] = read([
    ...head,
    update({ sessionUpdate: 'tool_call', toolCallId: 'g2', title: 'Using a tool', kind: 'other', status: 'pending' }, 2),
    update({ sessionUpdate: 'tool_call_update', toolCallId: 'g2', title: 'hydor__web_search', rawInput: { tool_name: 'hydor__web_search', tool_input: { query: 'z' } }, status: 'completed' }, 3),
  ]);
  assert.deepEqual([late.tool.name, late.tool.title], ['mcp__hydor__web_search', 'hydor: web_search']);
  assert.deepEqual(late.tool.input, { query: 'z' });
}

// A person's mid-turn follow-up (joined: true, not child news) keeps the open turn, preserves images, increments userMessages,
// and deduplicates a live echoed user_message_chunk with the same text.
{
  const q = new AcpParser({ retain: true, collectChunks: false });
  for (const l of [
    { t: 'meta', ts: t0, agent: 'antigravity', name: 'Antigravity CLI', cwd: '/tmp' },
    { t: 'prompt', ts: t0 + 1000, id: 'p1', text: 'Refactor the parser' },
    update({ sessionUpdate: 'tool_call', toolCallId: 'c1', title: 'read', kind: 'read', status: 'completed' }, 20),
    { t: 'prompt', ts: t0 + 3000, id: 'p2', text: 'Also keep the old flag', images: 2, joined: true },
    update({ sessionUpdate: 'user_message_chunk', content: { type: 'text', text: 'Also keep the old flag' } }, 31),
    update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: 'Will do.' } }, 40),
    { t: 'end', ts: t0 + 6000, stopReason: 'end_turn' },
  ])
    q.feed(JSON.stringify(l));
  const people = q.items.filter((i) => i.kind === 'user') as any[];
  assert.equal(people.length, 2, 'echoed user_message_chunk was not duplicated');
  assert.equal(people[1].meta, 'queued');
  assert.equal(people[1].images, 2);
  assert.equal(people[1].turn, 'p2');
  assert.equal(q.stats.userMessages, 2, 'person’s mid-turn follow-up counts as a user message');
  assert.equal(q.summary.lastPrompt, 'Also keep the old flag');
  assert.equal(q.items.filter((i) => i.kind === 'turn').length, 1, 'still one turn');
}

console.log('acp history tests passed');
