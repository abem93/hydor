// Script tests for Matrix (Settings → Chat apps → Matrix): Markdown as the HTML of a Matrix message, the buttons as reactions,
// the homeserver and access token checked and kept (the token in the vault), /sync (invitations joined, history left
// alone, news handled once and in order, a position the homeserver forgot, a refused token, a homeserver that is down),
// a room linking with its code, a message starting a session or going on with one, the reply when the turn ends, what an
// agent asks answered with a reaction, commands typed after "!", rooms of more than two needing a mention, encrypted rooms
// told once, files (the newer and the older media address), and disconnecting; against a stand-in for a homeserver's
// client API and for the session manager, all in this script.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/chatapps/matrix-test.ts && DATA_DIR=/tmp/hydor-test-matrix node dist/dev/matrix-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import Fastify from 'fastify';
import { matrixLoginCommand } from '../../shared/chat-apps.ts';
import type { NotifyEvent, SessionSummary, TimelineItem } from '../../shared/types.ts';
import type { ImageInput } from '../agents/live.ts';
import { readSecret } from '../connections/vault.ts';
import { kvGet, kvSet, openDb } from '../db.ts';
import type { Deps } from '../features/types.ts';
import { tuning } from './core.ts';
import { chunks, matrixHtml, matrixText } from './format.ts';
import { homeserverOf, linkedChats, matrix, notice, onceOnly, reactionButtons, stopMatrix, TOKEN_NAME } from './matrix.ts';

const tmp = fs.mkdtempSync(path.join(process.env.DATA_DIR ?? '/tmp', 'matrix-'));
const db = openDb(path.join(tmp, 'test.db'));
kvSet(db, 'assistants.taskRoot', path.join(tmp, 'tasks'));
tuning.retryMs = 30;
let passed = 0;
const tests: [string, () => void | Promise<void>][] = [];
const test = (name: string, fn: () => void | Promise<void>) => tests.push([name, fn]);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function until(what: string, ok: () => boolean, ms = 5000) {
  for (let t = 0; t < ms && !ok(); t += 20) await sleep(20);
  assert.ok(ok(), `waited for ${what}`);
}
async function viewUntil(what: string, ok: (v: any) => boolean, ms = 6000) {
  let v: any;
  for (let t = 0; t < ms; t += 25) {
    v = (await app.inject({ method: 'GET', url: '/api/matrix' })).json();
    if (ok(v)) return v;
    await sleep(25);
  }
  assert.fail(`waited for ${what}: ${JSON.stringify(v)}`);
}
const readBody = (req: http.IncomingMessage) =>
  new Promise<any>((resolve) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => resolve(raw ? JSON.parse(raw) : {}));
  });
const json = (res: http.ServerResponse, status: number, o: unknown) => (res.writeHead(status, { 'content-type': 'application/json' }), res.end(JSON.stringify(o)));

// ---- a stand-in for the sessions ------------------------------------------------------------------
const did: { what: string; key?: string; text?: string; a?: unknown }[] = [];
const summaries = new Map<string, SessionSummary>();
const items = new Map<string, TimelineItem[]>();
const started: Record<string, string[]> = {};
let made = 0;
const sessions = {
  async create(o: { prompt?: string; cwd: string; paths?: string[] }) {
    const key = `claude:made-${++made}`;
    did.push({ what: 'create', key, text: o.prompt });
    if (o.paths) started[key] = o.paths;
    summaries.set(key, { key, agent: 'claude', cwd: o.cwd, title: o.prompt ?? '', live: { status: 'working' } } as unknown as SessionSummary);
    return key;
  },
  summary: (key: string) => summaries.get(key) ?? null,
  async send(key: string, text: string, _images: ImageInput[] = []) {
    did.push({ what: 'send', key, text });
  },
  enqueue(key: string, text: string) {
    did.push({ what: 'enqueue', key, text });
  },
  async interrupt(key: string) {
    did.push({ what: 'interrupt', key });
  },
  async answer(key: string, id: string, a: unknown) {
    did.push({ what: 'answer', key, text: id, a });
  },
  list: () => ({ sessions: [...summaries.values()], total: summaries.size }),
  timeline: async (key: string) => ({ parser: { items: items.get(key) ?? [] } }),
};
const app = Fastify();
const d = { app, db, sessions, scheduler: {}, models: {}, broadcast() {}, toSubscribers() {}, publicBase: () => 'https://hydor.example.com' } as unknown as Deps;
matrix.routes!(d);
await app.ready();
const put = (payload: unknown) => app.inject({ method: 'PUT', url: '/api/matrix', payload: payload as object });
const turn = (key: string) => ({ key, agent: 'claude' as const, status: 'idle' as const, startedAt: 0, endedAt: 1, external: false });

// ---- formats --------------------------------------------------------------------------------------

test('Markdown as a Matrix message’s HTML: headings, bold, italic, code, links, quotes, lists, code blocks and tables; markup in the words is escaped', () => {
  const h = matrixHtml('# Plan\n\nSome **bold**, *italic*, ~~gone~~ and `a < b` with a [link](https://example.com?a=1&b=2) <script>x</script>.\nA second line.\n\n- one\n- two\n\n1. first\n2. second\n\n> quoted\n\n---\n\n```ts\nif (a && b) {}\n```\n\n| a | b |\n|---|---|\n| 1 | 2 |');
  assert.ok(h.startsWith('<h1>Plan</h1>'), h);
  assert.ok(h.includes('<strong>bold</strong>') && h.includes('<em>italic</em>') && h.includes('<del>gone</del>') && h.includes('<code>a &lt; b</code>'), h);
  assert.ok(h.includes('<a href="https://example.com?a=1&amp;b=2">link</a>'), h);
  assert.ok(h.includes('&lt;script&gt;x&lt;/script&gt;') && !h.includes('<script>'), 'no markup of its own');
  assert.ok(h.includes('Some') && h.includes('.<br>A second line.'), 'a line break inside a paragraph');
  assert.ok(h.includes('<ul><li>one</li><li>two</li></ul>') && h.includes('<ol><li>first</li><li>second</li></ol>'), h);
  assert.ok(h.includes('<blockquote>quoted</blockquote>') && h.includes('<hr>'), h);
  assert.ok(h.includes('<pre><code class="language-ts">if (a &amp;&amp; b) {}</code></pre>'), h);
  assert.ok(h.includes('<pre><code>| a | b |\n| 1 | 2 |</code></pre>'), 'a table in a code block, without its line of dashes');
  assert.equal(matrixText('a < b\nc'), 'a &lt; b<br>c');
});

test('a long reply in parts that fit a Matrix message, a code block never cut open', () => {
  const code = '```py\n' + Array.from({ length: 3000 }, (_, i) => `print(${i})`).join('\n') + '\n```';
  const parts = chunks(`${'word '.repeat(2500)}\n\n${code}`, 8000).map(matrixHtml);
  assert.ok(parts.length > 3);
  for (const p of parts) assert.equal((p.match(/<pre>/g) ?? []).length, (p.match(/<\/pre>/g) ?? []).length, 'each part’s code block whole');
});

test('the homeserver’s address as people type it, and the command that gets an access token', () => {
  assert.equal(homeserverOf('matrix.example.com'), 'https://matrix.example.com');
  assert.equal(homeserverOf(' https://matrix.example.com/ '), 'https://matrix.example.com');
  assert.equal(homeserverOf('http://192.168.1.5:8008'), 'http://192.168.1.5:8008');
  assert.equal(homeserverOf('ftp://x.example.com'), null);
  assert.equal(homeserverOf(''), null);
  const c = matrixLoginCommand('https://matrix.example.com/');
  assert.ok(c.includes("'https://matrix.example.com/_matrix/client/v3/login'") && c.includes('m.login.password') && c.includes('PASSWORD'));
  assert.ok(matrixLoginCommand('').includes('https://matrix.example.com/_matrix'));
});

test('buttons as reactions: ✅ and ❌ for a yes and a no, else numbers (ten at most); links stay links', () => {
  const yn = reactionButtons([[{ text: 'Allow', id: 'a', style: 'primary' }, { text: 'Deny', id: 'b' }], [{ text: 'Open in Hydor', url: 'https://h.example.com/s/1' }]]);
  assert.deepEqual(yn.keys, [['✅', 'a'], ['❌', 'b']]);
  assert.deepEqual(yn.lines, ['✅ Allow', '❌ Deny']);
  assert.deepEqual(yn.links, [{ text: 'Open in Hydor', url: 'https://h.example.com/s/1' }]);
  const many = reactionButtons([Array.from({ length: 12 }, (_, i) => ({ text: `Agent ${i}`, id: `x${i}` }))]);
  assert.equal(many.keys.length, 10);
  assert.deepEqual(many.keys[0], ['1️⃣', 'x0']);
  assert.deepEqual(many.keys[9], ['🔟', 'x9']);
  assert.match(many.lines.at(-1)!, /2 more/);
});

// ---- a stand-in for a homeserver ----------------------------------------------------------------
const TOKEN = 'syt_fake_test_access_token';
const BOT = '@hydor:test.local';
const ADA = '@ada:test.local';
const DM = '!dm:test.local';
const GROUP = '!group:test.local';
const CRYPT = '!crypt:test.local';
interface Sent {
  room: string;
  type: string;
  body: any;
  id: string;
}
const sent: Sent[] = [];
const joined: string[] = [];
const typingLog: { room: string; body: any }[] = [];
const files = new Map<string, Buffer>();
const members: Record<string, string[]> = { [DM]: [BOT, ADA], [GROUP]: [BOT, ADA, '@bob:test.local'], [CRYPT]: [BOT, ADA] };
/** News the next /sync brings (the first ever one gets `first` instead). */
let queue: { rooms?: any }[] = [];
let first: any = {
  invite: { '!invited:test.local': {} },
  join: {
    [DM]: { summary: { 'm.joined_member_count': 2 }, timeline: { events: [{ type: 'm.room.message', event_id: '$old', sender: ADA, origin_server_ts: Date.now(), content: { msgtype: 'm.text', body: 'history: not acted on' } }] } },
    [GROUP]: { summary: { 'm.joined_member_count': 3 } },
    [CRYPT]: { summary: { 'm.joined_member_count': 2 } },
  },
};
const syncs: { since: string | null }[] = [];
const hs = { mode: '' as '' | '502' | 'unknown_token' | 'unknown_pos' | 'drop', whoamis: 0, v1: true, count: 0, limited: 0 };
let batch = 0;
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://x');
  const body = await readBody(req);
  const p = decodeURIComponent(url.pathname);
  const auth = req.headers.authorization;
  if (hs.mode === 'drop') return req.socket.destroy();
  if (hs.mode === '502') return (res.writeHead(502, { 'content-type': 'text/html' }), res.end('Bad Gateway'));
  if (auth !== `Bearer ${TOKEN}`) return json(res, 401, { errcode: 'M_UNKNOWN_TOKEN', error: 'Unrecognised access token.' });
  if (p.endsWith('/account/whoami')) {
    hs.whoamis++;
    return json(res, 200, { user_id: BOT, device_id: 'DEV' });
  }
  if (p.endsWith('/sync')) {
    if (hs.mode === 'unknown_token') return json(res, 401, { errcode: 'M_UNKNOWN_TOKEN', error: 'Access token has expired.' });
    syncs.push({ since: url.searchParams.get('since') });
    assert.ok(JSON.parse(url.searchParams.get('filter') ?? '{}').room, 'a filter is sent');
    if (hs.mode === 'unknown_pos' && url.searchParams.get('since')) {
      hs.mode = '';
      return json(res, 400, { errcode: 'M_UNKNOWN_POS', error: 'Unknown position' });
    }
    if (!url.searchParams.get('since')) return json(res, 200, { next_batch: `s${++batch}`, rooms: first });
    for (let t = 0; t < 400 && !queue.length; t += 20) await sleep(20);
    const next = queue.shift();
    return json(res, 200, { next_batch: `s${++batch}`, rooms: next?.rooms });
  }
  let m: RegExpExecArray | null;
  if ((m = /\/join\/(.+)$/.exec(p))) return (joined.push(m[1]), json(res, 200, { room_id: m[1] }));
  if ((m = /\/rooms\/([^/]+)\/send\/([^/]+)\/[^/]+$/.exec(p))) {
    const s = { room: m[1], type: m[2], body, id: `$sent${sent.length + 1}` };
    sent.push(s);
    return json(res, 200, { event_id: s.id });
  }
  if ((m = /\/rooms\/([^/]+)\/typing\//.exec(p))) return (typingLog.push({ room: m[1], body }), json(res, 200, {}));
  if ((m = /\/rooms\/([^/]+)\/joined_members$/.exec(p))) return json(res, 200, { joined: Object.fromEntries((members[m[1]] ?? [BOT, ADA]).map((u) => [u, {}])) });
  if ((m = /\/profile\/(.+)$/.exec(p))) return json(res, 200, { displayname: m[1] === ADA ? 'Ada Lovelace' : m[1] });
  if ((m = /\/_matrix\/(client\/v1|media\/v3)\/download\/([^/]+)\/(.+)$/.exec(p))) {
    if (m[1] === 'client/v1' && !hs.v1) return json(res, 404, { errcode: 'M_UNRECOGNIZED', error: 'Unrecognized request' });
    const data = files.get(m[3]);
    if (!data) return json(res, 404, { errcode: 'M_NOT_FOUND', error: 'Not found' });
    return (res.writeHead(200, { 'content-type': 'application/octet-stream' }), res.end(data));
  }
  json(res, 404, { errcode: 'M_UNRECOGNIZED', error: 'Unrecognized request' });
});
await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
const HOME = `http://127.0.0.1:${(server.address() as { port: number }).port}`;

let n = 0;
/** News from a room, brought by the next sync. */
const news = (room: string, events: object[]) =>
  queue.push({
    rooms: { join: { [room]: { timeline: { events: events.map((e: any) => ({ event_id: `$e${++n}`, origin_server_ts: Date.now(), sender: ADA, ...e })) } } } },
  });
const say = (text: string, o: { room?: string; sender?: string; content?: object; ts?: number; id?: string } = {}) =>
  news(o.room ?? DM, [{ type: 'm.room.message', sender: o.sender ?? ADA, ...(o.ts ? { origin_server_ts: o.ts } : {}), ...(o.id ? { event_id: o.id } : {}), content: { msgtype: 'm.text', body: text, ...(o.content ?? {}) } }]);
const react = (event: string, key: string, o: { room?: string; sender?: string } = {}) => news(o.room ?? DM, [{ type: 'm.reaction', sender: o.sender ?? ADA, content: { 'm.relates_to': { rel_type: 'm.annotation', event_id: event, key } } }]);
const messages = (room?: string) => sent.filter((s) => s.type === 'm.room.message' && (!room || s.room === room));
const last = (room = DM) => messages(room).at(-1)!;
const reactions = () => sent.filter((s) => s.type === 'm.reaction');

// ---- connecting -----------------------------------------------------------------------------------

test('Matrix: the homeserver and the token are checked with the homeserver; the token is kept in the vault, never given back', async () => {
  assert.equal((await put({ token: TOKEN })).statusCode, 400, 'both are needed');
  assert.equal((await put({ homeserver: HOME })).statusCode, 400, 'both are needed');
  assert.match((await put({ homeserver: 'ftp://x', token: TOKEN })).json().message, /homeserver address/);
  assert.match((await put({ homeserver: HOME, token: 'two words' })).json().message, /access token/);
  const wrong = await put({ homeserver: HOME, token: 'syt_wrong_token' });
  assert.equal(wrong.statusCode, 400);
  assert.match(wrong.json().message, /did not take the access token/);
  assert.equal((await app.inject({ method: 'POST', url: '/api/matrix/pair' })).statusCode, 400, 'no bot yet');
  const ok = (await put({ homeserver: HOME, token: TOKEN })).json();
  assert.equal(ok.connected, true);
  assert.equal(ok.homeserver, HOME);
  assert.ok(!JSON.stringify(ok).includes(TOKEN), 'the token never comes back');
  assert.equal(readSecret(db, TOKEN_NAME)?.value, TOKEN);
  assert.equal(kvGet(db, 'matrix.bot'), BOT);
});

test('Matrix /sync: an invitation is joined, what was said before is left alone, and the bot is known', async () => {
  matrix.start!(d);
  const v = await viewUntil('running', (x) => x.state === 'running');
  assert.equal(v.bot.username, BOT);
  assert.deepEqual(joined, ['!invited:test.local']);
  await sleep(100);
  assert.equal(messages().length, 0, 'the history in the first sync gets no answer');
  assert.equal(syncs[0].since, null);
  await until('the next sync from where the last ended', () => syncs.length > 1 && syncs[1].since === 's1');
});

// ---- a chat ---------------------------------------------------------------------------------------

test('Matrix: only a room linked with its code is heard; a wrong code, and a stranger, are told whose bot this is, once', async () => {
  say('hello');
  await until('told', () => messages().length === 1);
  assert.match(last().body.body, /someone’s own Hydor.*Settings → Chat apps → Matrix → Link a chat/);
  say('hello again');
  await sleep(150);
  assert.equal(messages().length, 1, 'told once');
  const pair = (await app.inject({ method: 'POST', url: '/api/matrix/pair' })).json();
  assert.match(pair.pairing.code, /^[A-Z2-9]{8}$/);
  say('WRONG123');
  await sleep(100);
  assert.equal(linkedChats(d).length, 0);
  say(`!start ${pair.pairing.code}`);
  await until('linked', () => linkedChats(d).length === 1);
  assert.deepEqual(
    linkedChats(d).map((c) => [c.id, c.user, c.name, c.kind]),
    [[DM, ADA, 'Ada Lovelace', 'dm']],
  );
  await until('a welcome', () => /^Linked to Hydor/.test(last().body.body));
  assert.ok(last().body.body.includes('!help'), 'its commands are typed after “!”');
  assert.equal((await app.inject({ method: 'GET', url: '/api/matrix' })).json().pairing, undefined, 'a code links once');
});

test('Matrix: a message starts a session in a task folder; the reply comes as HTML when the turn ends, with a link to the session', async () => {
  say('Plan a weekend in Rome');
  await until('the session', () => did.some((x) => x.what === 'create'));
  assert.deepEqual(did.at(-1), { what: 'create', key: 'claude:made-1', text: 'Plan a weekend in Rome' });
  await until('typing', () => typingLog.some((t) => t.body.typing === true));
  await until('On it', () => /^On it/.test(last().body.body));
  assert.ok(last().body.body.includes('Open in Hydor: https://hydor.example.com/s/claude%3Amade-1'));
  assert.ok(last().body.formatted_body.includes('<a href="https://hydor.example.com/s/claude%3Amade-1">Open in Hydor</a>'));
  items.set('claude:made-1', [
    { kind: 'user', id: 'u1', text: 'Plan a weekend in Rome' } as TimelineItem,
    { kind: 'assistant', id: 'a1', text: '## Saturday\n\n- **Colosseum** at 9 & [map](https://example.com)' } as TimelineItem,
  ]);
  await matrix.turnEnd!(turn('claude:made-1'), d);
  const r = last().body;
  assert.equal(r.msgtype, 'm.text');
  assert.equal(r.format, 'org.matrix.custom.html');
  assert.ok(r.formatted_body.startsWith('<h2>Saturday</h2><ul><li><strong>Colosseum</strong> at 9 &amp; <a href="https://example.com">map</a></li></ul>'), r.formatted_body);
  assert.ok(r.body.startsWith('## Saturday'), 'the Markdown is the plain text');
  await until('typing stopped', () => typingLog.at(-1)?.body.typing === false);
});

test('Matrix: the next message goes on with the session, or waits in its queue while it works; edits, notices, the bot’s own words and old news are not heard', async () => {
  say('Add a museum');
  await until('queued', () => did.at(-1)?.what === 'enqueue');
  assert.deepEqual(did.at(-1), { what: 'enqueue', key: 'claude:made-1', text: 'Add a museum' });
  summaries.get('claude:made-1')!.live = { status: 'idle' } as never;
  say('And a restaurant');
  await until('sent', () => did.at(-1)?.what === 'send');
  assert.deepEqual(did.at(-1), { what: 'send', key: 'claude:made-1', text: 'And a restaurant' });
  const count = did.length;
  say('* an edit', { content: { 'm.new_content': { msgtype: 'm.text', body: 'an edit' }, 'm.relates_to': { rel_type: 'm.replace', event_id: '$x' } } });
  say('a notice', { content: { msgtype: 'm.notice' } });
  say('my own words', { sender: BOT });
  say('stale', { ts: Date.now() - 3_600_000 });
  say('twice', { id: '$same' });
  say('twice', { id: '$same' });
  await until('the one that counts', () => did.at(-1)?.text === 'twice');
  await sleep(150);
  assert.equal(did.length, count + 1, 'one message, once');
});

test('Matrix: in a room of more than two only a mention is heard, and only from the person who linked it', async () => {
  say('chatter', { room: GROUP });
  await sleep(150);
  assert.equal(messages(GROUP).length, 0, 'not addressed: not heard');
  const code = (await app.inject({ method: 'POST', url: '/api/matrix/pair' })).json().pairing.code;
  say(`hydor: ${code}`, { room: GROUP });
  await until('linked in the room', () => linkedChats(d).some((c) => c.id === GROUP));
  assert.equal(linkedChats(d).find((c) => c.id === GROUP)!.kind, 'channel');
  const before = did.length;
  say('let me in', { room: GROUP, sender: '@bob:test.local', content: { 'm.mentions': { user_ids: [BOT] } } });
  await until('told', () => messages(GROUP).some((m) => /someone’s own Hydor/.test(m.body.body)));
  assert.equal(did.length, before, 'no session for a stranger');
  say('Fix the login page', { room: GROUP, content: { 'm.mentions': { user_ids: [BOT] } } });
  await until('a session', () => did.length === before + 1);
  assert.deepEqual(did.at(-1), { what: 'create', key: 'claude:made-2', text: 'Fix the login page' });
  say(`${BOT}: And the logout`, { room: GROUP });
  await until('named in the words', () => did.length === before + 2 || did.at(-1)?.text === 'And the logout');
  assert.equal(did.at(-1)!.text, 'And the logout', 'the mention taken out of the words');
});

test('Matrix: what an agent asks comes with ✅ and ❌ under it; reacting with one answers it once, and only for the person who linked the chat', async () => {
  const ev: NotifyEvent = {
    key: 'claude:made-1',
    kind: 'waiting',
    title: 'Plan a weekend in Rome',
    body: 'Needs your approval',
    agent: 'claude',
    at: Date.now(),
    approval: { id: 'ap1', title: 'Run a command', detail: 'rm -rf build', approve: { id: 'allow', label: 'Allow' }, deny: { id: 'deny', label: 'Deny' } },
  };
  const was = reactions().length;
  await notice(d, ev);
  const m = last();
  assert.equal(m.room, DM);
  assert.ok(m.body.body.startsWith('Plan a weekend in Rome\nNeeds your approval\nrm -rf build\n✅ Allow\n❌ Deny\n'), m.body.body);
  assert.ok(m.body.formatted_body.startsWith('<strong>Plan a weekend in Rome</strong><br>'));
  await until('the reactions to press', () => reactions().length === was + 2);
  assert.deepEqual(
    reactions().slice(was).map((r) => [r.body['m.relates_to'].event_id, r.body['m.relates_to'].key]),
    [[m.id, '✅'], [m.id, '❌']],
  );
  const answers = did.filter((x) => x.what === 'answer').length;
  react(m.id, '✅', { sender: '@bob:test.local' });
  react('$unknown', '✅');
  await sleep(150);
  assert.equal(did.filter((x) => x.what === 'answer').length, answers, 'a stranger’s reaction, or one under something else, does nothing');
  react(m.id, '✅️');
  await until('answered', () => did.at(-1)?.what === 'answer');
  assert.deepEqual(did.at(-1), { what: 'answer', key: 'claude:made-1', text: 'ap1', a: { decision: 'allow' } });
  await until('what was pressed, said', () => last().body.body === '✓ Allow');
  react(m.id, '✅');
  await until('told it is answered', () => /already answered/.test(last().body.body));
  assert.equal(did.filter((x) => x.what === 'answer').length, answers + 1, 'once');
  // Another session’s notices come only with Notify on.
  await put({ notify: false });
  const before = messages().length;
  await notice(d, { ...ev, key: 'codex:other', kind: 'done', body: 'All set', approval: undefined });
  assert.equal(messages().length, before);
  await put({ notify: true });
  await notice(d, { ...ev, key: 'codex:other', kind: 'done', body: 'All set', approval: undefined });
  assert.match(last().body.body, /Finished\nAll set/);
});

test('Matrix: a command shows once in the question, and a turn without a word from the agent says so instead of “Done.”', async () => {
  assert.deepEqual(onceOnly('Run a command: ls -lh voice.ogg; file voice', '\nls -lh voice.ogg; file voice.ogg; which whisper'), { status: 'Run a command', detail: '\nls -lh voice.ogg; file voice.ogg; which whisper' });
  assert.deepEqual(onceOnly('Needs your approval', '\nrm -rf build'), { status: 'Needs your approval', detail: '\nrm -rf build' }, 'what is not in the status stays as it is');
  assert.deepEqual(onceOnly('Needs your approval', ''), { status: 'Needs your approval', detail: '' });
  await notice(d, {
    key: 'claude:made-1',
    kind: 'waiting',
    title: 'Clean up',
    body: 'Run a command: rm -rf build',
    agent: 'claude',
    at: Date.now(),
    approval: { id: 'ap9', title: 'Run a command', detail: 'rm -rf build', approve: { id: 'allow', label: 'Allow' }, deny: { id: 'deny', label: 'Deny' } },
  });
  assert.ok(last().body.body.startsWith('Clean up\nRun a command\nrm -rf build\n✅ Allow'), last().body.body);
  assert.equal(last().body.body.split('rm -rf build').length, 2, 'once');
  items.set('claude:made-1', [{ kind: 'user', id: 'u9', text: 'Listen to this' } as TimelineItem]);
  await matrix.turnEnd!(turn('claude:made-1'), d);
  assert.match(last().body.body, /^The agent finished without writing an answer\./);
  assert.ok(last().body.body.includes('/s/claude%3Amade-1'));
  assert.ok(!/Done\./.test(last().body.body));
  items.set('claude:made-1', [
    { kind: 'user', id: 'u10', text: 'Listen to this' } as TimelineItem,
    { kind: 'assistant', id: 'a10', text: 'Done.' } as TimelineItem,
  ]);
  await matrix.turnEnd!(turn('claude:made-1'), d);
  assert.match(last().body.body, /^Done\./, 'an answer of the agent’s own, even this one, is sent as it is');
  // A message queued meanwhile has gone out already: the reply before it is sent, and nothing says “no answer”.
  items.set('claude:made-1', [
    { kind: 'user', id: 'u11', text: 'Read the PDF' } as TimelineItem,
    { kind: 'assistant', id: 'a11', text: 'It says Bernsteinfalke.' } as TimelineItem,
    { kind: 'user', id: 'u12', text: 'What is the secret word?' } as TimelineItem,
  ]);
  summaries.set('claude:made-1', { key: 'claude:made-1', agent: 'claude', title: 'x', live: { status: 'working' } } as unknown as SessionSummary);
  await matrix.turnEnd!(turn('claude:made-1'), d);
  assert.match(last().body.body, /^It says Bernsteinfalke\./);
  const count = messages().length;
  items.set('claude:made-1', [{ kind: 'user', id: 'u13', text: 'Read the PDF' } as TimelineItem]);
  await matrix.turnEnd!(turn('claude:made-1'), d);
  assert.equal(messages().length, count, 'the next turn answers, nothing is said in between');
  summaries.delete('claude:made-1');
});

test('Matrix: commands are typed after “!”: sessions to pick with numbers, status, stop, new, help; what the app says shows them with “!”', async () => {
  summaries.set('codex:other', { key: 'codex:other', agent: 'codex', title: 'Review the pull request', live: { status: 'working' } } as unknown as SessionSummary);
  say('!sessions');
  await until('the list', () => /^Go on with:/.test(last().body.body));
  const list = last();
  assert.ok(/1️⃣ .*\n2️⃣ /.test(list.body.body) && list.body.body.includes('Review the pull request'), list.body.body);
  const pick = Number(/(\d)️⃣ [^\n]*Review the pull request/.exec(list.body.body)![1]);
  const keycap = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'][pick - 1];
  await until('its reactions', () => reactions().some((r) => r.body['m.relates_to'].event_id === list.id && r.body['m.relates_to'].key === keycap));
  react(list.id, keycap);
  await until('moved', () => /“Review the pull request” now/.test(last().body.body));
  say('!status');
  await until('status', () => /^Review the pull request: working\./.test(last().body.body));
  say('!stop');
  await until('stopped', () => did.at(-1)?.what === 'interrupt');
  assert.deepEqual(did.at(-1), { what: 'interrupt', key: 'codex:other' });
  say('!new Write a haiku');
  await until('a new session', () => did.at(-1)?.what === 'create' && did.at(-1)?.text === 'Write a haiku');
  say('!help');
  await until('help', () => /^Send what you want done/.test(last().body.body));
  assert.ok(last().body.body.includes('!new:') && last().body.body.includes('!as and an agent’s name') && !/(^|\s)\/new/.test(last().body.body), last().body.body);
});

test('Matrix: an encrypted room is told once that it cannot be read', async () => {
  const creates = did.filter((x) => x.what === 'create').length;
  news(CRYPT, [{ type: 'm.room.encrypted', content: { algorithm: 'm.megolm.v1.aes-sha2', ciphertext: 'x' } }]);
  await until('told', () => messages(CRYPT).length === 1);
  assert.match(last(CRYPT).body.body, /encrypted.*without encryption/s);
  news(CRYPT, [{ type: 'm.room.encrypted', content: { algorithm: 'm.megolm.v1.aes-sha2', ciphertext: 'y' } }]);
  await sleep(150);
  assert.equal(messages(CRYPT).length, 1, 'once');
  assert.equal(did.filter((x) => x.what === 'create').length, creates, 'nothing reached an agent');
});

test('Matrix: pictures, files and voice messages come with the message, from the media address that needs a sign-in or, failing that, the older one; a caption is the words', async () => {
  const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 5, 6, 7]);
  files.set('abc123', JPEG);
  files.set('pdf456', Buffer.from('%PDF'));
  files.set('voice789', Buffer.from('ogg'));
  say('!new');
  await until('asked', () => last().body.body === 'Send what the new session should do.');
  say('', { content: { msgtype: 'm.image', body: 'receipt.jpg', url: 'mxc://test.local/abc123', info: { size: JPEG.length, mimetype: 'image/jpeg' } } });
  await until('a session from the picture alone', () => did.at(-1)?.what === 'create' && did.at(-1)?.text !== 'Write a haiku');
  const key = did.at(-1)!.key!;
  assert.deepEqual(started[key].map((p) => path.basename(p)), ['receipt.jpg']);
  assert.ok(!did.at(-1)!.text!.includes('receipt.jpg') || did.at(-1)!.text!.includes('/'), 'the file’s name is not taken for words');
  summaries.get(key)!.live = { status: 'idle' } as never;
  hs.v1 = false;
  say('', { content: { msgtype: 'm.file', body: 'Add to expenses', filename: 'letter.pdf', url: 'mxc://test.local/pdf456', info: { size: 4, mimetype: 'application/pdf' } } });
  await until('sent with the caption', () => did.at(-1)?.what === 'send' && /^Add to expenses/.test(did.at(-1)!.text!));
  assert.ok(fs.readdirSync(summaries.get(key)!.cwd!).includes('letter.pdf'), 'fetched from the older address');
  hs.v1 = true;
  const { hearing } = await import('./files.ts');
  hearing.transcribe = async () => 'And the parking ticket';
  say('', { content: { msgtype: 'm.audio', body: 'Voice message', url: 'mxc://test.local/voice789', 'org.matrix.msc3245.voice': {}, info: { size: 3, mimetype: 'audio/ogg' } } });
  await until('the voice message’s words', () => did.at(-1)?.what === 'send' && /^And the parking ticket/.test(did.at(-1)!.text!));
  say('', { content: { msgtype: 'm.file', body: 'gone.bin', url: 'mxc://test.local/missing', info: { size: 4 } } });
  await until('told it did not come through', () => /“gone.bin” did not come through/.test(last().body.body));
});

// ---- the connection itself ------------------------------------------------------------------------

test('Matrix: a position the homeserver forgot starts from the present; a homeserver that is down is waited for, and heard again when it is back', async () => {
  const opens = syncs.length;
  hs.mode = 'unknown_pos';
  say('after the forgetting');
  await until('a sync without a position', () => syncs.slice(opens).some((s) => s.since === null), 8000);
  await viewUntil('running again', (x) => x.state === 'running');
  hs.mode = '502';
  const down = await viewUntil('connecting with a note', (x) => x.state === 'connecting' && /answered 502/.test(x.note ?? ''), 8000);
  assert.equal(down.connected, true, 'the token is kept');
  hs.mode = '';
  await viewUntil('running once it answers', (x) => x.state === 'running' && x.note === undefined, 8000);
  const count = did.length;
  say('Back again');
  await until('heard', () => did.length > count);
});

test('Matrix: a token the homeserver no longer takes is an error that says so, not a retry', async () => {
  hs.mode = 'unknown_token';
  const v = await viewUntil('an error', (x) => x.state === 'error', 8000);
  assert.match(v.error, /did not take the access token/);
  hs.mode = '';
});

test('Matrix: disconnecting removes the token and unlinks every chat; unlinking one chat leaves the rest', async () => {
  const back = (await put({ homeserver: HOME, token: TOKEN })).json();
  assert.equal(back.connected, true);
  const gone = (await app.inject({ method: 'DELETE', url: `/api/matrix/chats/${encodeURIComponent(GROUP)}` })).json();
  assert.ok(!gone.chats.some((c: any) => c.id === GROUP) && gone.chats.some((c: any) => c.id === DM));
  const off = (await put({ token: null })).json();
  assert.equal(off.connected, false);
  assert.equal(linkedChats(d).length, 0, 'every chat unlinked');
  assert.equal(readSecret(db, TOKEN_NAME), null);
  assert.equal(kvGet(db, 'matrix.bot'), '');
  assert.equal((await app.inject({ method: 'POST', url: '/api/matrix/pair' })).statusCode, 400);
});

for (const [name, fn] of tests) {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.error(`FAIL ${name}\n`, e);
    process.exitCode = 1;
  }
}
stopMatrix();
server.close();
server.closeAllConnections();
await app.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${passed}/${tests.length} passed`);
process.exit(process.exitCode ?? 0);
