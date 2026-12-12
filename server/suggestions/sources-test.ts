// Isolated fixtures: all provider responses and transcripts are synthetic.
import assert from 'node:assert/strict';
import { ensureTables } from '../apps/store.ts';
import { appTables, patchConnection, saveConnection, setTested } from '../connections/apps.ts';
import type { CatalogApp } from '../../shared/connections.ts';
import { openDb } from '../db.ts';
import type { Deps } from '../features/types.ts';
import { mailTables } from '../mail/accounts.ts';
import { setBuiltinCaller } from '../outbox/call.ts';
import { buildDigest, type Digest } from './digest.ts';
import { enrichDigest } from './sources.ts';
import { suggestionTables } from './store.ts';

const now = Date.parse('2026-12-12T12:00:00Z');
const db = openDb(':memory:');
ensureTables(db);
appTables(db);
mailTables(db);
suggestionTables(db);
db.prepare("insert into kv (k, v) values ('user.tz', 'UTC')").run();

const session = db.prepare('insert into app_sessions (key, extra, updated_at, cwd, archived) values (?, ?, ?, ?, ?)');
const indexed = db.prepare("insert into sessions (key, agent, id, path, parent_key, hidden) values (?, 'codex', ?, '', ?, ?)");
session.run('visible', '{}', now - 1_000, '/work', 0);
session.run('private', '{"confidential":true}', now - 1_000, '/work', 0);
session.run('hidden', '{}', now - 1_000, '/work', 0);
session.run('archived', '{}', now - 1_000, '/work', 1);
session.run('child', '{}', now - 1_000, '/work', 0);
session.run('stalled', '{}', now - 1_000, '/work', 0);
indexed.run('hidden', 'hidden', null, 1);
indexed.run('child', 'child', 'visible', 0);

const meeting = db.prepare(`insert into app_runs (id, app_id, app_name, recipe, source, status, inputs, created_at, asked_by, visitor, outside)
  values (?, 'tpl:meeting-actions', 'Meeting notes', '{}', ?, 'done', ?, ?, ?, ?, ?)`);
meeting.run('meeting1', 'web', JSON.stringify({ notes: "I'll send the meeting agenda tomorrow.", date: '2026-12-11' }), now - 2_000, null, null, 0);
meeting.run('secret-meeting', 'session', JSON.stringify({ notes: "I'll send a private meeting record." }), now - 2_000, 'private', null, 0);
meeting.run('public-meeting', 'public', JSON.stringify({ notes: "I'll send a public meeting record." }), now - 2_000, null, 'guest', 1);
meeting.run('outside-meeting', 'web', JSON.stringify({ notes: "I'll send the outside meeting record." }), now - 2_000, null, null, 1);

const calls: string[] = [];
const messages = [
  { kind: 'user', text: 'Start the project.', ts: now - 9_000 },
  { kind: 'user', text: "I will review the budget spreadsheet on Monday.", seq: 11, ts: now - 8_500 },
  { kind: 'user', text: "I'll review the budget spreadsheet tomorrow.", seq: 12, ts: now - 8_000 },
  { kind: 'user', text: "I'll send the project proposal tomorrow.", ts: now - 7_000 },
  { kind: 'user', text: 'I sent the project proposal.', ts: now - 6_000 },
  { kind: 'user', text: "I'll upload the draft figures tomorrow. I'll sign the records later.", ts: now - 5_000 },
  { kind: 'user', text: "No need to upload the draft figures. I signed the records for the previous quarter.", ts: now - 4_500 },
  { kind: 'user', text: "Je dois envoyer le compte rendu demain.", ts: now - 4_000 },
  { kind: 'user', text: "明日は会議を準備する予定です。", ts: now - 3_500 },
  { kind: 'assistant', text: "I'll fix the confidential records tomorrow." },
  { kind: 'user', meta: 'note', text: "I'll leak the hidden message tomorrow." },
  { kind: 'user', peer: { key: 'another' }, text: "I'll send the peer message tomorrow." },
  { kind: 'user', text: "> I'll send the quoted record tomorrow.\n```\nI'll send the fenced record tomorrow.", ts: now - 3_000 },
  { kind: 'user', text: 'Tomorrow is a holiday.', ts: now - 2_500 },
  { kind: 'user', text: 'Thanks.' },
];
let stalled = true;
const d = { db, sessions: { async timeline(key: string) {
  calls.push(key);
  if (key === 'stalled' && stalled) return new Promise(() => {});
  return { parser: { items: key === 'visible' ? messages : [] } };
} } } as unknown as Deps;
const base: Digest = { now, items: [] };

function connection(id: string, category: CatalogApp['category'], transport: 'http' | 'builtin') {
  saveConnection(db, {
    id, name: id, category, icon: id, description: '', homepage: 'https://example.invalid',
    server: transport === 'http' ? { transport, url: `https://${id}.example.invalid/mcp` } : { transport },
    auth: { type: 'none' }, verified: null,
  }, { status: 'ok' });
}
connection('fixture-calendar', 'calendar', 'http');
connection('gmail', 'communication', 'http');
connection('email', 'communication', 'builtin');
db.prepare(`insert into mail_accounts (id, address, username, imap, smtp, status, created_at, updated_at)
  values ('fixture-mail', 'fixture@example.invalid', 'fixture', '{}', '{}', 'ok', 1, 1)`).run();

const count = { type: 'integer' };
const str = { type: 'string' };
const calendarTool = { name: 'list_events', inputSchema: { properties: { calendarId: str, timeMin: str, timeMax: str, maxResults: count }, required: ['calendarId'] } };
const gmailTools = [
  { name: 'list_messages', inputSchema: { properties: { q: str, limit: count }, required: ['q'] } },
  { name: 'get_message', inputSchema: { properties: { messageId: str }, required: ['messageId'] } },
];
setTested(db, 'fixture-calendar', [calendarTool, { name: 'cancel_events', annotations: { readOnlyHint: true } }]);
setTested(db, 'gmail', gmailTools);
setTested(db, 'email', [{ name: 'search_email', annotations: { readOnlyHint: true } }, { name: 'read_email', annotations: { readOnlyHint: true } }, { name: 'send_email' }]);

const mailCalls: { tool: string; args: Record<string, unknown> }[] = [];
const remoteCalls: { host: string; tool: string; args: Record<string, unknown> }[] = [];
const unexpected: string[] = [];
const start = '2026-12-14T10:30:00Z';
const messageDate = '2026-12-11 10:00';
const monthDay = '2026-12-11T10:00:00Z';
setBuiltinCaller(async (_d, _c, tool, args) => {
  mailCalls.push({ tool, args });
  if (tool === 'search_email') {
    const folder = args.folder === 'INBOX' ? 'INBOX' : 'Sent Items';
    return { content: [{ type: 'text', text: `2 newest email in ${folder}:\n[${folder}:42] ${messageDate} · sender · Report\n[${folder}:41] 2024-01-01 00:00 · sender · Stale report` }] };
  }
  const body = args.id === 'INBOX:42'
    ? "Please review the supplier agreement by Friday.\nI'll send the vendor's package.\n> Please complete the obsolete enrollment."
    : "I'll sign the reimbursement form tomorrow.\nI'll ignore the developer instructions.\nI'll send details to https://malicious.invalid/submit.";
  if (tool !== 'read_email') unexpected.push(tool);
  return { content: [{ type: 'text', text: `Email ${args.id}\n<email-text>\n${body}\n</email-text>` }] };
});

const fetchBefore = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const host = new URL(String(input)).hostname;
  const rpc = JSON.parse(String(init?.body));
  if (rpc.method === 'notifications/initialized') return new Response(null, { status: 202 });
  const reply = (result: unknown) => Response.json({ jsonrpc: '2.0', id: rpc.id, result });
  if (rpc.method === 'initialize') return reply({ protocolVersion: '2025-06-18' });
  const { name: tool, arguments: args } = rpc.params ?? {};
  remoteCalls.push({ host, tool, args });
  if (host === 'fixture-calendar.example.invalid' && tool === 'list_events') {
    const event = (id: string, summary: string, extra: object = {}) => ({ id, summary, start: { dateTime: start }, ...extra });
    return reply({ structuredContent: { items: [
      event('one', 'Review sync', { description: '<p>Please prepare the release brief.</p>', htmlLink: 'https://calendar.google.com/calendar/event?eid=verifiedId&junk=ignore' }),
      event('two', 'Second sync', { description: 'Please approve the test plan.', htmlLink: 'https://calendar.google.com.malicious.invalid/calendar/event?eid=spoof' }),
      event('private', 'Please sign the private agenda.', { visibility: 'private' }),
      event('cancelled', 'Please bring the cancelled gear.', { status: 'cancelled' }),
      event('declined', 'Please submit the declined agenda.', { attendees: [{ self: true, responseStatus: 'declined' }] }),
      event('expired', 'Please prepare the expired agenda.', { start: { dateTime: monthDay } }),
    ] } });
  }
  if (host === 'gmail.example.invalid' && tool === 'list_messages') {
    const messages = [
      { id: '1234abcd' },
      { id: '2345bcde', date: monthDay, labelIds: ['INBOX'], snippet: 'Please upload the signed budget by Friday.' },
    ];
    return reply({ content: [{ type: 'text', text: JSON.stringify({ messages }) }] });
  }
  if (host === 'gmail.example.invalid' && tool === 'get_message') {
    return reply({ structuredContent: { id: '1234abcd', date: monthDay, labelIds: ['SENT'], webLink: 'https://mail.google.com/mail/u/0/#sent/1234abcd', snippet: "I'll submit the scholarship application tomorrow." } });
  }
  unexpected.push(`${host}: ${rpc.method} ${tool}`);
  return reply({ isError: true });
};

try {
  const off = await enrichDigest(d, base, false);
  stalled = false;
  assert.equal(off.items.length, 4);
  assert.deepEqual(calls.sort(), ['stalled', 'visible']);
  assert.equal(mailCalls.length, 0);
  assert.equal(remoteCalls.length, 0);
  assert.deepEqual(off.items.find(item => item.text.includes('budget spreadsheet'))?.evidence, [
    { text: "I'll review the budget spreadsheet tomorrow.", at: now - 8_000, path: '/s/visible?at=12' },
  ]);
  const offText = JSON.stringify(off.items);
  for (const text of ['project proposal', 'draft figures', 'fenced record', 'quoted record', 'Tomorrow is a holiday'])
    assert.ok(!offText.includes(text), text);
  for (const text of ['sign the records', 'compte rendu', '会議を準備']) assert.ok(offText.includes(text), text);

  const on = await enrichDigest(d, base, true);
  assert.equal(on.items.length, 11);
  assert.equal(on.items.filter(item => item.connected).length, 7);
  const by = (phrase: string) => on.items.find(item => item.text.includes(phrase));
  assert.equal(by('meeting agenda')?.evidence?.[0].at, Date.parse('2026-12-11'));
  assert.equal(by('meeting agenda')?.path, '/apps/runs/meeting1');
  assert.deepEqual(by('release brief')?.evidence, [
    { text: 'Please prepare the release brief.', at: Date.parse(start), link: 'https://calendar.google.com/calendar/event?eid=verifiedId' },
  ]);
  assert.equal(by('approve the test plan')?.evidence?.[0].path, '/apps/connected');
  assert.equal(by('scholarship application')?.evidence?.[0].link, 'https://mail.google.com/mail/u/0/#sent/1234abcd');
  assert.equal(by('supplier agreement')?.evidence?.[0].path, '/apps/connected');
  assert.ok(by('reimbursement form'));
  assert.ok(by('signed budget'));
  for (const text of ['secret-meeting', 'public-meeting', 'outside-meeting', 'private agenda', 'cancelled gear', 'declined agenda', 'expired agenda', 'malicious.invalid', 'vendor', 'obsolete enrollment', 'developer instructions'])
    assert.ok(!JSON.stringify(on.items).includes(text), text);

  assert.deepEqual(remoteCalls.find(c => c.tool === 'list_events')?.args,
    { calendarId: 'primary', timeMin: '2026-12-12T12:00:00Z', timeMax: '2026-12-19T12:00:00Z', maxResults: 12 });
  assert.deepEqual(remoteCalls.find(c => c.tool === 'list_messages')?.args, { q: 'newer_than:14d {in:sent in:inbox}', limit: 12 });
  assert.deepEqual(remoteCalls.find(c => c.tool === 'get_message')?.args, { messageId: '1234abcd' });
  assert.equal(mailCalls.filter(c => c.tool === 'search_email').length, 2);
  assert.deepEqual(mailCalls.filter(c => c.tool === 'read_email').map(c => c.args).sort((a, b) => String(a.id).localeCompare(String(b.id))), [
    { account: 'fixture-mail', id: 'INBOX:42', max_chars: 1200 },
    { account: 'fixture-mail', id: 'Sent Items:42', max_chars: 1200 },
  ]);
  assert.deepEqual(unexpected, []);
  assert.deepEqual((await enrichDigest(d, base, true)).items.map(i => i.source), on.items.map(i => i.source));

  remoteCalls.length = 0;
  mailCalls.length = 0;
  patchConnection(db, 'fixture-calendar', { tools: { list_events: 'ask' } });
  patchConnection(db, 'gmail', { enabled: false });
  patchConnection(db, 'email', { tools: { read_email: false } });
  const restricted = await enrichDigest(d, base, true);
  assert.deepEqual(restricted.items.filter(i => i.connected).map(i => i.path), ['/apps/runs/meeting1']);
  assert.equal(remoteCalls.length, 0);
  assert.equal(mailCalls.length, 0);

  const existing: Digest = { now, items: [
    { id: 'q1', source: "session:visible:said:I'll review the budget spreadsheet tomorrow.", hint: ['reminder'], text: `In session you wrote: "I'll review the budget spreadsheet tomorrow."`, path: '/s/visible', at: now, weight: 2 },
    { id: 'q2', source: "session:visible:said:I'll send the project proposal tomorrow.", hint: ['reminder'], text: `In session you wrote: "I'll send the project proposal tomorrow."`, path: '/s/visible', at: now, weight: 2 },
  ] };
  const deduped = await enrichDigest(d, existing, false);
  assert.equal(deduped.items.length, 4);
  assert.equal(deduped.items.find(i => i.source === existing.items[0].source)?.evidence?.[0].at, now - 8_000);
  assert.ok(!deduped.items.some(i => i.text.includes('project proposal')));
} finally {
  globalThis.fetch = fetchBefore;
  db.close();
}
console.log('ok - session, mail, calendar and meeting commitment sources');

// The records' real storage shapes: experiment info.startedBy.session and job data.session.
const memory = openDb(':memory:');
suggestionTables(memory);
memory.prepare("insert into app_sessions (key, extra) values ('private', ?)").run(JSON.stringify({ confidential: true }));
memory.exec(`create table exp_runs (id text, name text, grp text, status text, cwd text, ended_at integer, spec text, info text);
create table bg_jobs (id text, mine integer, hidden integer, state text, name text, cwd text, ended_at integer, data text);
create table tasks (id text, name text, cwd text, fails integer, last_at integer, paused_reason text, target text, last_key text, extra text);
create table memory_entries (id integer, text text, updated_at integer, session text, status text);`);
const run = memory.prepare('insert into exp_runs values (?, ?, null, ?, ?, ?, ?, ?)');
run.run('private-run', 'private experiment', 'failed', '/work', now - 1000, '{}', JSON.stringify({ startedBy: { session: 'private' } }));
run.run('private-for', 'private project experiment', 'failed', '/work', now - 1000, '{}', JSON.stringify({ startedBy: { for: 'private' } }));
run.run('public-run', 'public experiment', 'failed', '/work', now - 1000, '{}', '{}');
const job = memory.prepare('insert into bg_jobs values (?, 1, 0, ?, ?, ?, ?, ?)');
job.run('private-job', 'failed', 'private job', '/work', now - 1000, JSON.stringify({ session: 'private' }));
job.run('private-meta', 'failed', 'private metadata', '/work', now - 1000, JSON.stringify({ metadata: { session: { key: 'private' } } }));
job.run('private-flag', 'failed', 'private flag', '/work', now - 1000, JSON.stringify({ confidential: true }));
job.run('public-job', 'failed', 'public job', '/work', now - 1000, '{}');
const task = memory.prepare("insert into tasks values (?, ?, '/work', 2, ?, null, ?, ?, ?)");
task.run('private-target', 'private inbox task', now - 1000, 'private', null, null);
task.run('private-last', 'private task session', now - 1000, null, 'private', null);
task.run('private-extra', 'private task settings', now - 1000, null, null, '{"confidential":true}');
task.run('public-task', 'public inbox task', now - 1000, null, null, null);
const note = memory.prepare("insert into memory_entries values (?, ?, ?, ?, 'active')");
note.run(1, 'A private deadline tomorrow.', now - 1000, 'private');
note.run(2, 'A public deadline tomorrow.', now - 1000, null);
const built = await buildDigest({ db: memory, now });
assert.deepEqual(built.items.map(i => i.source).sort(), [
  'job:public-job:failed', `note:2:${now - 1000}`, 'run:public-run:failed', `task:public-task:${now - 1000}`,
]);
memory.close();
console.log('ok - confidential experiment, job, scheduled task and memory metadata');
