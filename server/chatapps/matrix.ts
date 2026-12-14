// Matrix (Settings → Chat apps → Matrix): your agents in a Matrix room, the way Telegram has them. A user of your own on
// your homeserver (Synapse or any other; its access token is kept in the vault as MATRIX_ACCESS_TOKEN, the homeserver's
// address beside it); only the people you link with a one-time code may use it, in a room the two of you share, or where
// it is mentioned in a bigger one. The app asks the homeserver for news itself (/sync, a request that waits for something
// to happen) and sends with the client API, so it needs no address on the internet. The bot joins a room it is invited to.
// Pictures, files and voice messages sent to it are fetched from the homeserver's media repository.
//
// Matrix has no buttons: what an agent asks comes with ✅ and ❌ (or the numbers 1️⃣ …) as reactions under the message,
// and pressing one means reacting with the same. Rooms with end-to-end encryption are not read (they would need keys and
// device verification) or sent anything. Element takes "/" for its own commands, so the chat's commands are typed
// after "!" here (!new, !stop …).
import crypto from 'node:crypto';
import { findAssistant } from '../assistants/store.ts';
import { HttpError } from '../auth.ts';
import { deleteSecret, readSecret, saveSecret, vaultTables } from '../connections/vault.ts';
import { kvGet, kvSet, type DB } from '../db.ts';
import type { Deps, Feature, TurnInfo } from '../features/types.ts';
import { chatApp, MAX_PARTS, tuning, type Incoming, type Rows, type Wire } from './core.ts';
import { download, TooBig, type ChatFile } from './files.ts';
import { chunks, MATRIX_CHARS, matrixHtml, matrixText } from './format.ts';

export const TOKEN_NAME = 'MATRIX_ACCESS_TOKEN';
const HOME_KEY = 'matrix.homeserver';
const SINCE_KEY = 'matrix.since';
const ENCRYPTED_KEY = 'matrix.encrypted';
/** Synapse lets 50 MB be uploaded by default. */
export const MATRIX_MAX = 50 * 1024 * 1024;
/** News older than this (a message sent while Hydor was off for long) is not acted on. */
const STALE_MS = 10 * 60_000;
/** How long one /sync request may wait for news. */
const LONG_POLL_MS = 30_000;

/** Answers that no waiting will mend: the person must give another token. */
const FATAL = new Set(['M_UNKNOWN_TOKEN', 'M_MISSING_TOKEN', 'M_USER_DEACTIVATED', 'M_USER_LOCKED', 'M_SOFT_LOGOUT']);

export class MatrixError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code = '',
  ) {
    super(message);
  }
}

/** The address of a homeserver as people type it ("matrix.example.com", with or without https:// and a slash), or null. */
export function homeserverOf(raw: unknown): string | null {
  let s = String(raw ?? '').trim();
  if (!s) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = `https://${s}`;
  try {
    const u = new URL(s);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    return `${u.origin}${u.pathname.replace(/\/+$/, '')}`;
  } catch {
    return null;
  }
}

// ---- Matrix's client API ---------------------------------------------------------------------------

async function call<T = any>(home: string, token: string, method: string, path: string, body?: unknown, o: { ms?: number; again?: boolean; signal?: AbortSignal; allow?: () => boolean } = {}): Promise<T> {
  if (o.allow && !o.allow()) throw new MatrixError('stopped', 0, 'stopped');
  const timeout = AbortSignal.timeout(o.ms ?? 20_000);
  const signal = o.signal ? AbortSignal.any([timeout, o.signal]) : timeout;
  let r: Response;
  try {
    r = await fetch(`${home}/_matrix/client/v3${path}`, {
      method,
      headers: { authorization: `Bearer ${token}`, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
      redirect: 'error',
    });
  } catch (e) {
    if (o.signal?.aborted) throw new MatrixError('stopped', 0, 'stopped');
    throw new MatrixError(timeout.aborted ? 'The homeserver did not answer in time' : `The homeserver could not be reached (${(e as Error).message})`, 0, 'unreachable');
  }
  const j = (await r.json().catch(() => ({}))) as { errcode?: string; error?: string; retry_after_ms?: number };
  // Too many calls at once: the homeserver says how long to wait.
  if (r.status === 429 && !o.again && (j.retry_after_ms ?? 99_000) <= 30_000) {
    await new Promise((resolve) => setTimeout(resolve, (j.retry_after_ms ?? 1000) + 50));
    return call<T>(home, token, method, path, body, { ...o, again: true });
  }
  if (!r.ok) throw new MatrixError(j.error ?? `The homeserver answered ${r.status}`, r.status, j.errcode ?? '');
  return j as T;
}

const enc = encodeURIComponent;
const homeOf = (d: Deps) => homeserverOf(kvGet(d.db, HOME_KEY));
const tokenOf = (d: Deps) => readSecret(d.db, TOKEN_NAME)?.value ?? null;
const connected = (d: Deps) => !!homeOf(d) && !!tokenOf(d);
/** The homeserver and token, for a call of the moment. */
const creds = (d: Deps) => ({ home: homeOf(d) ?? '', token: tokenOf(d) ?? '' });
const fatal = (e: unknown) => e instanceof MatrixError && (FATAL.has(e.code) || e.status === 401);

// ---- how Matrix shows what the app says ------------------------------------------------------------

const keycaps = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
/** Reactions compared without the variation selector some clients add. */
const plainKey = (k: string) => k.replace(/️/g, '');

/** What a reaction under a message does: the key reacted with, and the button (its id, as core.ts made it) it stands for. */
interface Pressable {
  chat: string;
  keys: Map<string, string>;
}
const pressable = new Map<string, Pressable>();

/**
 * Buttons as Matrix can show them: ✅ and ❌ for a yes and a no (what an agent asks), else numbers; each a line under the
 * words and a reaction put under the message. Links stay links.
 */
export function reactionButtons(rows: Rows): { lines: string[]; links: { text: string; url: string }[]; keys: [string, string][] } {
  const all = rows.flat();
  const presses = all.filter((b) => b.id);
  const links = all.filter((b): b is typeof b & { url: string } => !!b.url).map((b) => ({ text: b.text, url: b.url }));
  const yesNo = presses.length === 2 && presses[0].style === 'primary';
  const keys: [string, string][] = presses.slice(0, 10).map((b, i) => [yesNo ? (i === 0 ? '✅' : '❌') : keycaps[i], b.id!]);
  const lines = presses.slice(0, 10).map((b, i) => `${keys[i][0]} ${b.text}`);
  if (presses.length > 10) lines.push(`… ${presses.length - 10} more: use the commands instead.`);
  return { lines, links, keys };
}

/** Where the typing indicator is kept up for a chat. */
const typing = new Map<string, NodeJS.Timeout>();
function stopTyping(chat: string) {
  clearInterval(typing.get(chat));
  typing.delete(chat);
}

/** Commands are typed after "!" in Matrix (Element would take "/new" for one of its own). */
const bang = (text: string) => text.replace(/(^|[\s(])\/(new|as|agents|sessions|stop|status|help)\b/g, '$1!$2');

/**
 * The notice of a question says the command in its status and, whole, again as its detail: here it stands once, with
 * what it is (the status up to the command) above the command.
 */
export function onceOnly(status: string, detail: string): { status: string; detail: string } {
  const probe = detail.trim().split('\n')[0].slice(0, 24);
  const at = probe ? status.indexOf(probe) : -1;
  return at > 0 ? { status: status.slice(0, at).replace(/[\s:—-]+$/, ''), detail } : { status, detail };
}

interface Outgoing {
  txn: string;
  body: { msgtype: string; body: string; format?: string; formatted_body?: string };
  keys: [string, string][];
}

const canSend = (chat: string, signal: AbortSignal) => ready && !signal.aborted && joinedRooms.has(chat) && !encrypted.has(chat);

async function sendOutgoing(d: Deps, chat: string, out: Outgoing, signal: AbortSignal) {
  const allow = () => canSend(chat, signal);
  if (!allow() || out.body.msgtype !== 'm.text') return;
  const { home, token } = creds(d);
  const path = `/rooms/${enc(chat)}/send`;
  try {
    const r = await call<{ event_id: string }>(home, token, 'PUT', `${path}/m.room.message/${out.txn}`, out.body, { signal, allow });
    if (typeof r?.event_id !== 'string' || !r.event_id) throw new Error('Matrix did not return the sent event ID');
    if (!out.keys.length || !allow()) return;
    pressable.set(r.event_id, { chat, keys: new Map(out.keys.map(([k, id]) => [plainKey(k), id])) });
    if (pressable.size > 300) pressable.delete(pressable.keys().next().value!);
    for (const [index, [key]] of out.keys.entries()) {
      await call(home, token, 'PUT', `${path}/m.reaction/${out.txn}-${index}`, { 'm.relates_to': { rel_type: 'm.annotation', event_id: r.event_id, key } }, { signal, allow });
    }
  } catch (e) {
    if (!(e instanceof MatrixError) || e.code !== 'stopped') throw e;
  }
}

function wireOf(d: Deps, queue?: (chat: string, out: Outgoing) => void): Wire {
  const signal = connection.signal;
  const send = async (chat: string, body: string, html: string, rows: Rows = []) => {
    if (!queue && !canSend(chat, signal)) return;
    const { lines, links, keys } = reactionButtons(rows);
    const text = [body, ...lines, ...links.map((l) => `${l.text}: ${l.url}`)].filter(Boolean).join('\n');
    const formatted = [html, ...lines.map(matrixText), ...links.map((l) => `<a href="${l.url.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}">${matrixText(l.text)}</a>`)].filter(Boolean).join(lines.length || links.length ? '<br>' : '');
    const out = { txn: crypto.randomUUID(), keys, body: { msgtype: 'm.text', body: text, format: 'org.matrix.custom.html', formatted_body: formatted } };
    if (queue) queue(chat, out);
    else await sendOutgoing(d, chat, out, signal);
  };
  return {
    async say(chat, text, rows = []) {
      const words = bang(text);
      await send(chat, words, matrixText(words), rows);
    },
    async reply(chat, md, rows = []) {
      let parts = chunks(md, MATRIX_CHARS);
      if (parts.length > MAX_PARTS) parts = [...parts.slice(0, MAX_PARTS - 1), `${parts[MAX_PARTS - 1]}\n\n_The rest of this reply is in the session in Hydor._`];
      for (let i = 0; i < parts.length; i++) await send(chat, parts[i], matrixHtml(parts[i]), i === parts.length - 1 ? rows : []);
    },
    async notice(chat, n, rows) {
      const { status, detail } = onceOnly(n.status, n.detail);
      await send(chat, `${n.title}\n${status}${detail}`, `<strong>${matrixText(n.title)}</strong><br>${matrixText(`${status}${detail}`)}`, rows);
    },
    busy(chat, on) {
      if (signal.aborted) return;
      stopTyping(chat);
      const { home, token } = creds(d);
      const me = state.bot?.id;
      if (!me || !canSend(chat, signal)) return;
      const set = (typingNow: boolean) => call(home, token, 'PUT', `/rooms/${enc(chat)}/typing/${enc(me)}`, typingNow ? { typing: true, timeout: 30_000 } : { typing: false }, { signal, allow: () => canSend(chat, signal) }).catch(() => {});
      if (!on) {
        void set(false);
        return;
      }
      const began = Date.now();
      const tick = () => {
        if (signal.aborted) return;
        if (!canSend(chat, signal)) return stopTyping(chat);
        if (Date.now() - began > 20 * 60_000) return stopTyping(chat);
        void set(true);
      };
      tick();
      const t = setInterval(tick, 20_000);
      t.unref?.();
      typing.set(chat, t);
    },
  };
}

// ---- the app ---------------------------------------------------------------------------------------

const matrixApp = chatApp({
  id: 'matrix',
  label: 'Matrix',
  where: 'Settings → Chat apps → Matrix',
  wire: wireOf,
  connected,
  maxBytes: MATRIX_MAX,
  limitSays: 'Hydor takes files of up to 50 MB from a chat',
});

let state: { state: 'off' | 'connecting' | 'running' | 'error'; error?: string; bot?: { id: string } } = { state: 'off' };
let stopped = false;
let run: AbortController | null = null;
let connection = new AbortController();
let supervisor: Promise<void> | null = null;
let processing: Promise<void> | null = null;
let wakeUp: (() => void) | null = null;
let ready = false;
const encrypted = new Set<string>();
const joinedRooms = new Set<string>();

/** Joined members of each room the bot is in (a room of two is a direct chat). */
const sizes = new Map<string, number>();
const names = new Map<string, string>();

/** Whether a room is a direct chat: the bot and one person. */
async function isDirect(d: Deps, room: string): Promise<boolean> {
  let n = sizes.get(room);
  if (n === undefined) {
    const { home, token } = creds(d);
    const r = await call<{ joined: Record<string, unknown> }>(home, token, 'GET', `/rooms/${enc(room)}/joined_members`);
    if (!r.joined || typeof r.joined !== 'object' || Array.isArray(r.joined)) throw new Error('Invalid Matrix room membership');
    n = Object.keys(r.joined).length;
    sizes.set(room, n);
  }
  return n <= 2;
}

/** A person's name, for the chat list. */
async function nameOf(d: Deps, user: string): Promise<string> {
  const known = names.get(user);
  if (known) return known;
  try {
    const { home, token } = creds(d);
    const p = await call<{ displayname?: string }>(home, token, 'GET', `/profile/${enc(user)}`);
    const name = p.displayname || user;
    names.set(user, name);
    return name;
  } catch (e) {
    if (!(e instanceof MatrixError) || fatal(e) || e.status === 0 || e.status === 408 || e.status === 429 || e.status >= 500) throw e;
    return user;
  }
}

export interface MatrixEvent {
  type: string;
  event_id: string;
  sender: string;
  origin_server_ts?: number;
  content?: any;
}

/** What a message sent beside words is, to fetch from the homeserver's media repository (with the bot's token). */
function filesOf(d: Deps, c: any, failed: (e: unknown) => void): ChatFile[] {
  const mxc = /^mxc:\/\/([^/]+)\/([^/?#]+)$/.exec(String(c?.url ?? ''));
  if (!mxc || !['m.image', 'm.file', 'm.audio', 'm.video'].includes(c.msgtype)) return [];
  const voice = c.msgtype === 'm.audio' && (c['org.matrix.msc3245.voice'] !== undefined || c['m.voice'] !== undefined);
  return [
    {
      kind: voice ? 'voice' : c.msgtype === 'm.image' ? 'photo' : 'file',
      name: String(c.filename ?? c.body ?? '') || undefined,
      size: typeof c.info?.size === 'number' ? c.info.size : undefined,
      mime: typeof c.info?.mimetype === 'string' ? c.info.mimetype : undefined,
      async fetch(max: number) {
        const { home, token } = creds(d);
        const headers = { authorization: `Bearer ${token}` };
        const tail = `${enc(mxc[1])}/${enc(mxc[2])}`;
        try {
          // Homeservers that ask for a sign-in to fetch media have the newer address.
          try {
            return (await download(`${home}/_matrix/client/v1/media/download/${tail}`, { max, what: 'The homeserver', headers })).data;
          } catch (e) {
            if (!/answered (404|400|401|403)/.test((e as Error).message)) throw e;
            return (await download(`${home}/_matrix/media/v3/download/${tail}`, { max, what: 'The homeserver', headers })).data;
          }
        } catch (e) {
          if (!(e instanceof TooBig) && !/answered 4(?!08|29)\d{2}$/.test((e as Error).message)) failed(e);
          throw e;
        }
      },
    },
  ];
}

const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Whether a message addresses the bot: its user id or name in the words, or in the message's own list of who it mentions. */
function mentions(c: any, me: string): boolean {
  if ((c?.['m.mentions']?.user_ids ?? []).includes(me)) return true;
  const body = String(c?.body ?? '');
  const local = me.slice(1).split(':')[0];
  return body.includes(me) || new RegExp(`(^|\\s)@?${reEsc(local)}\\b`, 'i').test(body);
}

/** A message the bot was sent: in a room of two always, in a bigger room when it is mentioned. */
async function handleMessage(d: Deps, room: string, ev: MatrixEvent, w: Wire, failed: (e: unknown) => void) {
  const me = state.bot?.id;
  if (!me || ev.sender === me) return;
  const c = ev.content ?? {};
  // Edits, notices (other bots') and what is neither words nor a file are not for the agents.
  if (c['m.relates_to']?.rel_type === 'm.replace' || c.msgtype === 'm.notice') return;
  const files = filesOf(d, c, failed);
  // A file's "body" is its name unless a caption came with it (then `filename` is the name).
  let text = files.length ? (c.filename && c.body !== c.filename ? String(c.body ?? '') : '') : ['m.text', 'm.emote'].includes(c.msgtype) ? String(c.body ?? '') : '';
  if (!text && !files.length) return;
  const direct = await isDirect(d, room);
  if (!direct) {
    if (!mentions(c, me)) return;
    const local = me.slice(1).split(':')[0];
    // "@hydor:server: do this", "hydor, do this" and "do this @hydor" all come to "do this".
    text = text.replace(me, ' ').replace(new RegExp(`(^|\\s)@?${reEsc(local)}\\b`, 'i'), ' ').replace(/^[\s:,]+/, '').trim();
  }
  const name = matrixApp.isLinked(d.db, room, ev.sender) ? '' : await nameOf(d, ev.sender);
  const i: Incoming = { chat: room, user: ev.sender, name, text, direct, files };
  await matrixApp.incoming(d, w, i);
}

/** A reaction under one of the bot's messages with buttons: pressing the button it stands for. */
async function handleReaction(d: Deps, room: string, ev: MatrixEvent, w: Wire) {
  const rel = ev.content?.['m.relates_to'];
  if (!rel || rel.rel_type !== 'm.annotation' || ev.sender === state.bot?.id) return;
  const target = pressable.get(String(rel.event_id));
  const id = target?.chat === room ? target.keys.get(plainKey(String(rel.key ?? ''))) : undefined;
  // Someone else's reaction, or a person who is not linked: the bot says nothing.
  if (!id || !matrixApp.isLinked(d.db, room, ev.sender)) return;
  const r = await matrixApp.pressed(d, w, { chat: room, user: ev.sender, id });
  if (!r.ok) return w.say(room, r.text);
  if (r.kind === 'switch') return w.say(room, r.text);
  await w.say(room, `✓ ${r.label}`);
}

function retryableSessionError(e: unknown) {
  if (e instanceof HttpError) return e.status >= 500 || e.status === 408 || e.status === 429;
  return !(e instanceof Error && e.message === 'This request was already answered');
}

/** Let the shared chat handlers report permanent errors, while retrying transient failures here. */
function forEvent(d: Deps, ev: MatrixEvent, failed: (e: unknown) => void): Deps {
  const id = transactionId(d, 'start', ev.event_id);
  const sessions = d.sessions;
  const track = async <T>(call: () => Promise<T>) => {
    try {
      return await call();
    } catch (e) {
      if (retryableSessionError(e)) failed(e);
      throw e;
    }
  };
  const overrides = {
    create: (...args: Parameters<typeof sessions.create>) => track(() => sessions.startOnce(id, () => sessions.create(...args))),
    send: (...args: Parameters<typeof sessions.send>) => track(() => sessions.send(...args)),
    answer: (...args: Parameters<typeof sessions.answer>) => track(() => sessions.answer(...args)),
  } satisfies Partial<Deps['sessions']>;
  return {
    ...d,
    sessions: new Proxy(sessions, {
      get(target, key) {
        if (Object.hasOwn(overrides, key)) return overrides[key as keyof typeof overrides];
        const value: unknown = Reflect.get(target, key, target);
        return typeof value === 'function' ? value.bind(target) : value;
      },
    }),
  };
}

function transactionId(d: Deps, operation: string, id: string) {
  return 'matrix-' + crypto.createHash('sha256').update(JSON.stringify([homeOf(d), state.bot?.id, operation, id])).digest('hex');
}

async function dispatch(d: Deps, room: string, ev: MatrixEvent, signal: AbortSignal) {
  if (encrypted.has(room) || (ev.type !== 'm.room.message' && ev.type !== 'm.reaction')) return [];
  let failure: { error: unknown } | undefined;
  const failed = (error: unknown) => { failure ??= { error }; };
  const outgoing: Outgoing[] = [];
  const w = wireOf(d, (_chat, out) => {
    if (failure) throw failure.error;
    outgoing.push(out);
  });
  const scoped = forEvent(d, ev, failed);
  signal.throwIfAborted();
  if (ev.type === 'm.room.message') await handleMessage(scoped, room, ev, w, failed);
  else await handleReaction(scoped, room, ev, w);
  if (failure) throw failure.error;
  return outgoing;
}

/** A completed dispatch and its pending Matrix messages survive both sync replay and process restart. */
async function deliverEvent(d: Deps, room: string, ev: MatrixEvent, signal: AbortSignal) {
  if (d.db.prepare('select 1 from matrix_events where id = ?').get(ev.event_id)) return;
  const outgoing = await dispatch(d, room, ev, signal);
  d.db.prepare('insert into matrix_events (id, room, expires_at, outbox) values (?, ?, ?, ?)').run(
    ev.event_id, room, Date.now() + STALE_MS,
    outgoing.length ? JSON.stringify(outgoing) : null,
  );
  if (outgoing.length) await flushEvent(d, ev.event_id, room, outgoing, signal);
}

async function flushEvent(d: Deps, id: string, room: string, outgoing: Outgoing[], signal: AbortSignal) {
  for (const out of outgoing) {
    signal.throwIfAborted();
    await sendOutgoing(d, room, out, signal);
  }
  signal.throwIfAborted();
  d.db.prepare('update matrix_events set outbox = null where id = ?').run(id);
}

// ---- /sync ----------------------------------------------------------------------------------------

const EVENT_TYPES = ['m.room.message', 'm.reaction', 'm.room.encrypted', 'm.room.encryption'];
const FILTER = JSON.stringify({
  presence: { not_types: ['*'] },
  account_data: { not_types: ['*'] },
  room: {
    ephemeral: { not_types: ['*'] },
    account_data: { not_types: ['*'] },
    state: { types: ['m.room.encryption'] },
    timeline: { limit: 30, types: EVENT_TYPES },
  },
});

interface SyncResponse {
  next_batch: string;
  rooms?: {
    invite?: Record<string, unknown>;
    leave?: Record<string, unknown>;
    join?: Record<string, { state?: { events?: MatrixEvent[] }; timeline?: { events?: MatrixEvent[]; limited?: boolean; prev_batch?: string }; summary?: { 'm.joined_member_count'?: number } }>;
  };
}

function recordEncryption(db: DB, room: string, events: MatrixEvent[]) {
  if (encrypted.has(room) || !events.some((ev) => ev.type === 'm.room.encryption' || ev.type === 'm.room.encrypted')) return;
  ready = false;
  stopTyping(room);
  kvSet(db, ENCRYPTED_KEY, JSON.stringify([...encrypted, room]));
  encrypted.add(room);
}

async function fillGap(d: Deps, room: string, from: string, since: string, signal: AbortSignal) {
  const { home, token } = creds(d);
  const older: MatrixEvent[] = [];
  const visited = new Set<string>();
  while (from !== since) {
    if (visited.has(from)) throw new Error('Matrix pagination did not advance');
    visited.add(from);
    const q = new URLSearchParams({ from, to: since, dir: 'b', limit: '100', filter: JSON.stringify({ types: EVENT_TYPES }) });
    const page = await call<{ chunk: MatrixEvent[]; end?: string }>(home, token, 'GET', `/rooms/${enc(room)}/messages?${q}`, undefined, { signal });
    if (!Array.isArray(page.chunk) || (page.end !== undefined && (typeof page.end !== 'string' || !page.end))) throw new Error('Invalid Matrix messages page');
    recordEncryption(d.db, room, page.chunk);
    older.push(...page.chunk);
    // Follow the continuation even for an empty page. Event timestamps can be out of order, and older pages
    // can establish encryption for this room. Apply the stale cutoff only when dispatching the recovered events.
    if (!page.end) break;
    from = page.end;
  }
  return older.reverse();
}

async function handleSync(d: Deps, s: SyncResponse, signal: AbortSignal, since?: string) {
  signal.throwIfAborted();
  if (typeof s.next_batch !== 'string' || !s.next_batch) throw new Error('Matrix sync did not return a position');
  const { home, token } = creds(d);
  const rooms = Object.entries(s.rooms?.join ?? {});
  if (!ready) joinedRooms.clear();
  for (const room of Object.keys(s.rooms?.leave ?? {})) {
    joinedRooms.delete(room);
    sizes.delete(room);
    stopTyping(room);
  }
  const timelines = new Map<string, MatrixEvent[]>();
  // Check every room and all recovered pages before opening the wire or dispatching any event.
  for (const [room, r] of rooms) {
    joinedRooms.add(room);
    const timeline = r.timeline?.events ?? [];
    recordEncryption(d.db, room, r.state?.events ?? []);
    recordEncryption(d.db, room, timeline);
    const n = r.summary?.['m.joined_member_count'];
    if (typeof n === 'number') sizes.set(room, n);
    if (since && r.timeline?.limited) ready = false;
    timelines.set(room, timeline);
  }
  for (const [room, r] of rooms) {
    if (!since || !r.timeline?.limited) continue;
    const from = r.timeline.prev_batch;
    if (!from) throw new Error('Limited Matrix timeline has no pagination token');
    const older = await fillGap(d, room, from, since, signal);
    timelines.set(room, [...older, ...timelines.get(room)!]);
  }
  for (const room of Object.keys(s.rooms?.invite ?? {})) {
    try {
      const joined = await call<{ room_id: string }>(home, token, 'POST', `/join/${enc(room)}`, {}, { signal });
      if (joined?.room_id !== room) throw new Error('Matrix did not confirm the room join');
    } catch (e) {
      // The invitation can have been withdrawn since the sync.
      if (!(e instanceof MatrixError) || !['M_FORBIDDEN', 'M_NOT_FOUND'].includes(e.code)) throw e;
    }
  }
  signal.throwIfAborted();
  ready = true;
  // Resume a send before dispatching newer events, even if the homeserver returns a different timeline.
  const now = Date.now();
  const pending = d.db.prepare(
    'select id, room, outbox from matrix_events where outbox is not null order by rowid',
  ).all() as { id: string; room: string; outbox: string }[];
  for (const row of pending) await flushEvent(d, row.id, row.room, JSON.parse(row.outbox), signal);
  if (!since) return; // The first sync provides current room state. Its messages are history.
  const cutoff = now - STALE_MS;
  for (const [room, timeline] of timelines) {
    for (const ev of timeline) {
      signal.throwIfAborted();
      if (!ev.event_id || (typeof ev.origin_server_ts === 'number' && ev.origin_server_ts < cutoff)) continue;
      await deliverEvent(d, room, ev, signal);
    }
  }
}

function restart() {
  state = { state: 'off' };
  ready = false;
  connection.abort();
  connection = new AbortController();
  run?.abort();
  wakeUp?.();
  for (const chat of typing.keys()) stopTyping(chat);
}
const pause = (ms: number) =>
  new Promise<void>((resolve) => {
    const t = setTimeout(() => ((wakeUp = null), resolve()), ms);
    t.unref?.();
    wakeUp = () => (clearTimeout(t), (wakeUp = null), resolve());
  });

async function whoAmI(home: string, token: string, signal?: AbortSignal): Promise<string> {
  const r = await call<{ user_id?: string }>(home, token, 'GET', '/account/whoami', undefined, { signal });
  if (typeof r?.user_id !== 'string' || !/^@[^:\s]+:\S+$/.test(r.user_id)) throw new Error('The homeserver did not return a Matrix user ID');
  return r.user_id;
}

function savedSince(db: DB, home: string, bot: string): string | undefined {
  try {
    const kept = JSON.parse(kvGet(db, SINCE_KEY) ?? 'null') as { bot: string; home: string; since: string } | null;
    if (kept?.bot === bot && homeserverOf(kept.home) === home && typeof kept.since === 'string') return kept.since || undefined;
  } catch {}
}

/** Connects, and keeps /sync going; again after any trouble that waiting mends. */
async function supervise(d: Deps) {
  let wait = tuning.retryMs;
  while (!stopped) {
    if (!connected(d)) {
      state = { state: 'off' };
      await pause(10 * 60_000);
      continue;
    }
    const mine = (run = new AbortController());
    const { home, token } = creds(d);
    ready = false;
    try {
      const me = await whoAmI(home, token, mine.signal);
      mine.signal.throwIfAborted();
      const old = kvGet(d.db, 'matrix.bot');
      if (kvGet(d.db, 'matrix.unchecked') || old !== me) {
        d.db.transaction(() => {
          known(d, home, token, me);
          if (old && old !== me) clearStoredConnection(d);
        })();
        if (old && old !== me) clearRooms();
      }
      state = { state: 'connecting', bot: { id: me } };
      let since = savedSince(d.db, home, me);
      while (!stopped && !mine.signal.aborted) {
        const q = new URLSearchParams({ filter: FILTER, timeout: ready && since ? String(LONG_POLL_MS) : '0' });
        if (since) {
          q.set('since', since);
          if (!ready) q.set('full_state', 'true');
        }
        let s: SyncResponse;
        try {
          s = await call<SyncResponse>(home, token, 'GET', `/sync?${q}`, undefined, { ms: LONG_POLL_MS + 20_000, signal: mine.signal });
        } catch (e) {
          // A position the homeserver no longer knows: start from the present.
          if (since && e instanceof MatrixError && e.code === 'M_UNKNOWN_POS') {
            since = undefined;
            ready = false;
            continue;
          }
          throw e;
        }
        const work = (processing = handleSync(d, s, mine.signal, since));
        try {
          await work;
          mine.signal.throwIfAborted();
          d.db.transaction(() => {
            kvSet(d.db, SINCE_KEY, JSON.stringify({ bot: me, home, since: s.next_batch }));
            d.db.prepare('delete from matrix_events where outbox is null and expires_at < ?').run(Date.now());
          })();
          since = s.next_batch;
        } finally {
          processing = null;
        }
        if (state.state !== 'running') state = { state: 'running', bot: { id: me } };
        wait = tuning.retryMs;
      }
    } catch (e) {
      if (stopped || mine.signal.aborted) continue;
      ready = false;
      if (fatal(e)) {
        state = { state: 'error', error: `The homeserver did not take the access token: ${(e as Error).message}` };
        await pause(10 * 60_000);
        continue;
      }
      state = { state: 'connecting', error: (e as Error).message, bot: state.bot };
      await pause(wait);
      wait = Math.min(wait * 2, tuning.maxRetryMs);
    }
  }
}

/** For a clean exit (tests). */
export async function stopMatrix() {
  stopped = true;
  restart();
  await supervisor;
}

function clearRooms() {
  sizes.clear();
  joinedRooms.clear();
  names.clear();
  pressable.clear();
  encrypted.clear();
}

function clearStoredConnection(d: Deps) {
  kvSet(d.db, SINCE_KEY, '');
  kvSet(d.db, ENCRYPTED_KEY, '');
  kvSet(d.db, 'matrix.sessions', '{}');
  matrixApp.unlinkAll(d);
  d.db.prepare('delete from matrix_events').run();
}

/** What the homeserver tells once it has answered: whose token it is, kept with it. */
function known(d: Deps, home: string, token: string, user: string) {
  saveSecret(d.db, { name: TOKEN_NAME, value: token, domains: [new URL(home).hostname], note: `The Matrix user ${user} (Settings → Chat apps → Matrix)` });
  kvSet(d.db, HOME_KEY, home);
  kvSet(d.db, 'matrix.bot', user);
  kvSet(d.db, 'matrix.unchecked', '');
}

function keptIds(db: DB, key: string): string[] {
  try {
    const entries: unknown = JSON.parse(kvGet(db, key) || '[]');
    if (Array.isArray(entries)) return entries.filter((id): id is string => typeof id === 'string');
  } catch {}
  return [];
}

function view(d: Deps) {
  return {
    ...matrixApp.view(d),
    state: state.state,
    error: state.state === 'error' ? state.error : undefined,
    // Why the last try to connect failed, while it keeps trying.
    note: state.state === 'connecting' ? state.error : undefined,
    homeserver: homeOf(d) ?? undefined,
    bot: state.bot ? { username: state.bot.id } : undefined,
  };
}

export const matrix: Feature = {
  id: 'matrix',
  routes(d) {
    vaultTables(d.db);
    d.db.exec(`create table if not exists matrix_events (id text primary key, room text, expires_at integer, outbox text);
      create index if not exists matrix_events_expiry on matrix_events (expires_at);
      create index if not exists matrix_events_pending on matrix_events (expires_at) where outbox is not null;`);
    matrixApp.routes(d, {
      view: () => view(d),
      async connect(b) {
        if (b.token !== null && typeof b.homeserver !== 'string' && typeof b.token !== 'string') return;
        if (typeof b.as === 'string' && b.as && !findAssistant(d.db, b.as)) throw new HttpError(404, 'No such agent: the Agents page lists yours');
        const previous = connection;
        const old = creds(d);
        const home = typeof b.homeserver === 'string' ? homeserverOf(b.homeserver) : old.home;
        const token = typeof b.token === 'string' ? b.token.trim() : old.token;
        let user: string | undefined;
        if (b.token !== null) {
          if (typeof b.homeserver === 'string' && !home) throw new HttpError(400, 'That does not look like a homeserver address: it is like https://matrix.example.com.');
          if (!home || !token) throw new HttpError(400, 'Matrix needs both: the homeserver’s address (https://matrix.example.com) and the bot user’s access token.');
          if (/\s/.test(token)) throw new HttpError(400, 'That does not look like an access token: it is one word, without spaces.');
          if ((old.home || old.token) && home !== old.home && (typeof b.token !== 'string' || token === old.token)) throw new HttpError(400, 'A different homeserver needs a fresh access token.');
          try {
            user = await whoAmI(home, token);
          } catch (e) {
            if (fatal(e)) throw new HttpError(400, `The homeserver did not take the access token: ${(e as Error).message}`);
            throw new HttpError(400, `The homeserver could not be checked: ${(e as Error).message}`);
          }
        }

        // Finish any dispatch using the old credentials before unbinding its rooms and sessions.
        while (processing) await processing.catch(() => {});
        if (connection !== previous || old.home !== (homeOf(d) ?? '') || old.token !== (tokenOf(d) ?? '')) throw new HttpError(409, 'The Matrix connection changed while it was being checked');
        const oldBot = kvGet(d.db, 'matrix.bot');
        if (user && home === old.home && token === old.token && user === oldBot && state.state === 'running') return;
        const changed = !user || home !== old.home || (!!oldBot && user !== oldBot);
        d.db.transaction(() => {
          if (user) known(d, home!, token, user);
          else {
            deleteSecret(d.db, TOKEN_NAME);
            kvSet(d.db, HOME_KEY, '');
            kvSet(d.db, 'matrix.bot', '');
            kvSet(d.db, 'matrix.unchecked', '');
          }
          if (changed) clearStoredConnection(d);
        })();
        if (changed) clearRooms();
        restart();
        return user ? 'connected' : undefined;
      },
    });
  },
  start(d) {
    stopped = false;
    if (supervisor) return;
    clearRooms();
    for (const id of keptIds(d.db, ENCRYPTED_KEY)) encrypted.add(id);
    supervisor = supervise(d).finally(() => { supervisor = null; });
  },
  turnEnd: (t, d) => turnEnd(t, d),
  event(e, d) {
    if (e.t === 'notify') matrixApp.notice(d, e.n).catch((err) => console.warn(`[matrix] notice: ${(err as Error).message}`));
  },
};

/** What the agent wrote in its last turn (what the core sends back to the chat). */
async function wordsOf(d: Deps, key: string, skipQueued = false): Promise<string> {
  const items = (await d.sessions.timeline(key)).parser.items;
  const out: string[] = [];
  let i = items.length - 1;
  // A message queued meanwhile has already gone out when the turn ends: it is the last item, the reply is before it.
  if (skipQueued) while (i >= 0) {
      const it = items[i];
      if (it.kind !== 'user' || it.meta) break;
      i--;
    }
  for (; i >= 0; i--) {
    const it = items[i];
    if (it.kind === 'user' && !it.meta) break;
    if (it.kind === 'assistant' && it.text.trim()) out.unshift(it.text.trim());
  }
  return out.join('\n\n');
}

/** A turn that ended without a word from the agent (no model, signed out…) says so, where the core would say "Done.". */
async function turnEnd(t: TurnInfo, d: Deps) {
  if (t.external || t.status !== 'idle') return matrixApp.turnEnd(t, d);
  const chat = (JSON.parse(kvGet(d.db, 'matrix.sessions') ?? '{}') as Record<string, string>)[t.key];
  if (!chat || !connected(d) || !matrixApp.linked(d.db).some((c) => c.id === chat)) return matrixApp.turnEnd(t, d);
  const w = wireOf(d);
  const status = d.sessions.summary(t.key)?.live?.status;
  const last = await d.sessions.timeline(t.key).then((x) => x.parser.items.at(-1), () => undefined);
  if ((status === 'working' || status === 'waiting' || status === 'starting') && last?.kind === 'user' && !last.meta) {
    // A message queued meanwhile is already at work: what this turn wrote goes back now, and no "no answer" before the next one.
    const said = await wordsOf(d, t.key, true).catch(() => '');
    if (said) await w.reply(chat, said, [matrixApp.openButton(d, `/s/${encodeURIComponent(t.key)}`)]);
    return;
  }
  // When it cannot be read, the core decides.
  if (await wordsOf(d, t.key).then((x) => x, () => 'unknown')) return matrixApp.turnEnd(t, d);
  w.busy(chat, false);
  await w.say(chat, 'The agent finished without writing an answer. Open the session to see what it did, or why not.', [matrixApp.openButton(d, `/s/${encodeURIComponent(t.key)}`)]);
}

export const linkedChats = (d: Deps) => matrixApp.linked(d.db);
export const notice = matrixApp.notice;
