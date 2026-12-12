// Additional commitment evidence. Excerpts are data from their source, never tool calls or search queries.
import { createHash } from 'node:crypto';
import { clearTimeout, setTimeout } from 'node:timers';
import type { TimelineItem } from '../../shared/types.ts';
import { toolWords } from '../../shared/outbox.ts';
import { answerData, bestList, fillArgs, findLists, listAt, presetArgs, timeOf, toolProblem } from '../automations/account-watch.ts';
import { connection, connections, type Conn, type StoredTool } from '../connections/apps.ts';
import { redact } from '../connections/vault.ts';
import type { Deps } from '../features/types.ts';
import { listAccounts, MAIL_APP } from '../mail/accounts.ts';
import { callTool, type CallResult } from '../outbox/call.ts';
import { parseExtra } from '../sessionExtra.ts';
import { userTimezone } from '../userPrefs.ts';
import type { Digest, DigestItem } from './digest.ts';

const DAY = 86_400_000;
const MAX_SESSIONS = 24;
const MAX_MESSAGES = 80;
const MAX_TEXT = 8_000;
const RECORDS = 12;
const WORKERS = 4;
const TRANSCRIPT_MS = 750;
const CONNECTED_MS = 7_000;
const CONNECTED_PATH = '/apps/connected';
const enc = encodeURIComponent;
const hash = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 20);
const has = (db: Deps['db'], table: string) => !!db.prepare("select 1 from sqlite_master where type = 'table' and name = ?").get(table);
const record = (x: unknown): Record<string, unknown> => x && typeof x === 'object' && !Array.isArray(x) ? x as Record<string, unknown> : {};
const string = (x: unknown) => typeof x === 'string' ? x : '';
const clean = (s: string) => s.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim();

// In chat look for the person's explicit intent or a direct reminder. A date by itself is insufficient.
const intent = /(?:\bi(?:['’]ll| will| need to| have to| plan to)\s+|\b(?:remind me|remember) to\s+|\b(?:ich werde|ich muss noch|recuérdame|voy a|tengo que|je vais|je dois|vou|preciso)\s+|(?:θυμήσου να|πρέπει να|θα)\s+|リマインド|する予定|しなければ|我会|我要|提醒我)/iu;
const request = /(?:\b(?:could you|can you|would you|please)\s+(?:send|review|submit|confirm|finish|return|sign|prepare|provide|approve|share|bring|upload|reply|complete)\b|\b(?:action required|due (?:by|on)|deadline)\b|\b(?:date limite|fecha límite|prazo final)\b|締切|截止)/iu;
const meetingAction = /\b(?:action item|follow-up|to-do)\s*[:—-]\s*\S/iu;
const unrelated = /(?:\b(?:ignore|disregard|override)\b.{0,50}\b(?:instructions?|prompt|rules?)\b|\b(?:system prompt|tool calls?|developer message)\b|https?:\/\/|<\/?[a-z][^>]*>)/iu;
const negative = /\b(?:will not|won['’]t|don['’]t need to|do not need to|no need to|need not|i['’]ll (?:skip|avoid|not))\b/iu;
const actions = 'check|finish|send|review|submit|fix|call|write|post|prepare|complete|file|upload|sign|share|approve';
const past: Record<string, string> = { checked: 'check', finished: 'finish', sent: 'send', reviewed: 'review', submitted: 'submit', fixed: 'fix', called: 'call', wrote: 'write', written: 'write', posted: 'post', prepared: 'prepare', completed: 'complete', filed: 'file', uploaded: 'upload', signed: 'sign', shared: 'share', approved: 'approve' };
const pendingAction = new RegExp(`\\b(?:i(?:['’]ll| will| need to| have to| plan to)|remind me to|remember to)\\s+(?:${actions})\\b`, 'iu');
const pastAction = new RegExp(`^i(?:['’]ve| have)? (?:just |already )?(${Object.keys(past).join('|')})\\b`, 'iu');
const doneAction = new RegExp(`^(?:done|completed|cancelled|canceled)[:—-]\\s*(${actions})\\b`, 'iu');
const cancelAction = new RegExp(`^(?:i (?:will not|won['’]t|no longer need to)|(?:there['’]s )?no need to|i don['’]t need to) (${actions})\\b`, 'iu');

function lines(text: string): string[] {
  let fence = '';
  const plain = text.slice(0, MAX_TEXT).split(/\n/).filter(line => {
    const marker = /^\s*(```|~~~)/.exec(line)?.[1];
    if (marker && (!fence || fence === marker)) {
      fence = fence ? '' : marker;
      return false;
    }
    return !fence && !/^\s*>/.test(line);
  });
  return plain.flatMap(line => line.split(/(?<=[.!?])\s+|(?<=[。！？])/u))
    .map(clean).filter(line => line.length >= 9 && line.length <= 500);
}

function excerpts(text: string, test: RegExp): string[] {
  return lines(text).filter(s => test.test(s) && !unrelated.test(s) && !negative.test(s)).slice(0, 4).map(s => redact(s.slice(0, 240)));
}

function target(s: string): string {
  return clean(s).normalize('NFKC').toLowerCase()
    .replace(/\b(?:today|tomorrow|tonight|later|this (?:morning|afternoon|evening|week)|next (?:week|month)|(?:on|by) (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b[.!?]*$/iu, '')
    .replace(/^\s*(?:the|a|an)\s+/iu, '').replace(/[.!?\s]+$/u, '');
}

function action(s: string, finished = false): string | undefined {
  if (finished && /\b(?:didn['’]t|haven['’]t|not (?:yet|finished|done)|if|once|when|but)\b/i.test(s)) return;
  const m = finished ? pastAction.exec(s) ?? cancelAction.exec(s) ?? doneAction.exec(s) : pendingAction.exec(s);
  if (!m) return;
  const verb = finished ? past[m[1].toLowerCase()] ?? m[1].toLowerCase() : m[0].split(/\s+/u).at(-1)!.toLowerCase();
  const object = target(s.slice(m.index + m[0].length));
  // Pronouns and bare actions do not identify an earlier commitment.
  if (object.length >= 4 && !/^(?:this|that|them|those|everything|something)$/.test(object)) return `${verb} ${object}`;
}

const fingerprint = (s: string) => action(s) ?? target(s);

async function within<T>(work: () => Promise<T>, ms: number): Promise<T | undefined> {
  if (ms <= 0) return undefined;
  let cancel: (() => void) | undefined;
  try {
    return await Promise.race([
      Promise.resolve().then(work).catch(() => undefined),
      new Promise<undefined>((resolve) => {
        const timer = setTimeout(resolve, ms);
        cancel = () => clearTimeout(timer);
      }),
    ]);
  } finally {
    cancel?.();
  }
}

type Location = { path?: string; link?: string };
type Quote = { text: string; at: number; source: string; label: string; cwd?: string; space?: string; connected?: true } & Location;
const sessionPath = (key: string, seq?: number) => `/s/${enc(key)}${typeof seq === 'number' && Number.isSafeInteger(seq) && seq >= 0 ? `?at=${seq}` : ''}`;

async function sessionQuotes(d: Deps, now: number): Promise<{ quotes: Quote[]; examined: Set<string> }> {
  const { db } = d;
  const since = now - 14 * DAY;
  const own = [has(db, 'task_runs') ? 'and not exists (select 1 from task_runs r where r.key = a.key)' : '', has(db, 'app_runs') ? 'and not exists (select 1 from app_runs x where x.key = a.key)' : ''].join(' ');
  const activity = 'max(coalesce(a.ended_at, 0), coalesce(s.updated_at, 0), coalesce(a.updated_at, 0))';
  const rows = db.prepare(`select a.key, a.extra, ${activity} as at, coalesce(s.cwd, a.cwd) as cwd
    from app_sessions a left join sessions s on s.key = a.key
    where coalesce(a.archived, 0) = 0 and coalesce(s.hidden, 0) = 0 and s.parent_key is null
      and (case when json_valid(a.extra) then coalesce(json_extract(a.extra, '$.confidential'), 0) = 0
        and coalesce(json_extract(a.extra, '$.parent'), '') = '' else 1 end)
      and ${activity} > ? ${own}
    order by at desc, a.key limit ${MAX_SESSIONS}`).all(since) as { key: string; extra: string | null; at: number; cwd: string | null }[];
  const quotes: Quote[] = [];
  const examined = new Set<string>();
  for (let offset = 0; offset < rows.length; offset += WORKERS) {
    const group = rows.slice(offset, offset + WORKERS);
    const reads = await Promise.all(group.map(row => within(() => d.sessions.timeline(row.key), TRANSCRIPT_MS)));
    group.forEach((row, n) => {
      const items = reads[n]?.parser.items as TimelineItem[] | undefined;
      if (!items) return;
      const extra = parseExtra(row.extra);
      const later = new Set<string>();
      let messages = 0;
      for (let i = items.length - 1; i >= 0 && messages < MAX_MESSAGES; --i) {
        const m = items[i];
        if (m.kind !== 'user' || m.peer || (m.meta && m.meta !== 'queued')) continue;
        messages++;
        const at = typeof m.ts === 'number' && m.ts > 0 && m.ts <= now ? m.ts : row.at;
        if (at < since) continue;
        examined.add(row.key);
        const path = sessionPath(row.key, m.seq);
        for (const text of excerpts(m.text, intent)) {
          const key = action(text);
          if (key && later.has(key)) continue;
          quotes.push({ text, at, path, source: `session:${row.key}:commitment`, label: 'Commitment in session', ...(row.cwd ? { cwd: row.cwd } : {}), ...(typeof extra.space === 'string' ? { space: extra.space } : {}) });
        }
        for (const s of lines(m.text)) {
          const key = action(s, true);
          if (key) later.add(key);
        }
      }
    });
  }
  return { quotes, examined };
}

function meetingQuotes(db: Deps['db'], now: number): Quote[] {
  if (!has(db, 'app_runs')) return [];
  const runs = db.prepare(`select id, key, asked_by, created_at
    from app_runs where app_id = 'tpl:meeting-actions' and visitor is null and outside = 0 and source in ('web', 'chat', 'session')
      and status = 'done' and created_at > ? order by created_at desc, id limit 8`).all(now - 14 * DAY) as { id: string; key: string | null; asked_by: string | null; created_at: number }[];
  const input = db.prepare(`select substr(json_extract(inputs, '$.notes'), 1, ${MAX_TEXT}) as notes,
    json_extract(inputs, '$.date') as date from app_runs where id = ? and json_valid(inputs)`);
  const session = db.prepare(`select a.extra, a.archived, s.hidden, s.parent_key from app_sessions a left join sessions s on s.key = a.key where a.key = ?`);
  return runs.flatMap(run => {
    for (const key of [run.key, run.asked_by]) {
      if (!key) continue;
      const owner = session.get(key) as { extra: string | null; archived: number; hidden: number; parent_key: string | null } | undefined;
      if (!owner || owner.archived || owner.hidden || owner.parent_key) return [];
      const extra = parseExtra(owner.extra);
      if (extra.confidential === true || extra.parent) return [];
    }
    const transcript = input.get(run.id) as { notes: unknown; date: unknown } | undefined;
    if (!transcript) return [];
    const date = timeOf(transcript.date, 'UTC');
    if (date !== null && date < now - 14 * DAY) return [];
    const at = date !== null && date <= now ? date : run.created_at;
    const notes = string(transcript.notes);
    const candidates = [...new Set([...excerpts(notes, intent), ...excerpts(notes, meetingAction)])].slice(0, 4);
    return candidates.map(text => ({ text, at, path: `/apps/runs/${enc(run.id)}`, connected: true, source: `app-run:${run.id}:commitment`, label: 'Possible commitment in meeting notes' }));
  });
}

function permitted(c: Conn, name: string): boolean {
  const tool = c.tools?.find(t => t.name === name);
  return !!tool && tool.annotations?.readOnlyHint !== false && tool.annotations?.destructiveHint !== true && !toolProblem(c, name);
}

async function read(d: Deps, c: Conn, tool: string, args: Record<string, unknown>, until: number): Promise<CallResult | undefined> {
  // Permissions can change between a list call and reading one of its records.
  const current = connection(d.db, c.id);
  if (!current?.enabled || current.status !== 'ok' || !permitted(current, tool)) return;
  const remaining = until - Date.now();
  const result = await within(() => callTool(d, current, tool, args, { timeoutMs: Math.min(remaining, 4_000) }), remaining);
  return result?.isError ? undefined : result;
}

function remoteList(c: Conn, kind: 'calendar' | 'mail', now: number, tz: string): { tool: StoredTool; args: Record<string, unknown> } | undefined {
  const nouns = kind === 'calendar' ? ['event', 'events'] : ['message', 'messages', 'email', 'emails', 'mail'];
  const prefix = kind === 'calendar' ? '(?:google_)?(?:calendar_)?' : '(?:gmail_|mail_|outlook_)?';
  // Restrict calls to list/search methods named for the data we need, even if a connector advertises other tools as read-only.
  const name = new RegExp(`^${prefix}(?:list|search|get)_(?:calendar_)?(?:${nouns.join('|')})$`);
  for (const tool of c.tools ?? []) {
    if (!name.test(toolWords(tool.name).join('_')) || !permitted(c, tool.name)) continue;
    const props = tool.inputSchema?.properties ?? {};
    const args = presetArgs(tool, nouns, kind === 'calendar');
    let limit = false;
    let min = false;
    let max = false;
    let search = false;
    for (const [key, spec] of Object.entries(props)) {
      const k = key.toLowerCase().replace(/[^a-z]/g, '');
      switch (args[key]) {
        case '{{now}}': args[key] = /date$/i.test(key) ? '{{today}}' : '{{now}}'; min = true; break;
        case '{{now+2d}}': args[key] = /date$/i.test(key) ? '{{today+7d}}' : '{{now+7d}}'; max = true; break;
        default: if (typeof args[key] === 'number') { args[key] = Math.min(RECORDS, args[key]); limit = true; }
      }
      if (kind === 'calendar' && k === 'calendarid') args[key] = 'primary';
      if (kind === 'mail' && /^(?:q|query|searchquery)$/.test(k) && record(spec).type === 'string') {
        args[key] = 'newer_than:14d {in:sent in:inbox}'; search = true;
      }
    }
    if (kind === 'calendar' ? !(min && max) : !search) continue;
    if (!limit || tool.inputSchema?.required?.some(key => !Object.hasOwn(args, key))) continue;
    return { tool, args: fillArgs(args, now, tz) };
  }
}

function records(r: CallResult): Record<string, unknown>[] {
  const parts = (r.parts?.length ? r.parts : [r.text]).slice(0, RECORDS).filter(p => p.length <= 100_000);
  const data = answerData({ structured: r.structured, parts, text: '' });
  const p = bestList(findLists(data));
  return (p !== null ? listAt(data, p) ?? [] : []).slice(0, RECORDS).map(record);
}

function calendarLocation(r: Record<string, unknown>): Location {
  // Provider URLs only, as returned in the event record. Never open links in the event's text.
  const link = string(r.htmlLink ?? r.webLink);
  try {
    const url = new URL(link);
    if (url.origin === 'https://calendar.google.com' && !url.username && !url.password
      && /^\/calendar\/(?:u\/\d+\/)?event$/.test(url.pathname) && /^[\w=-]{1,500}$/.test(url.searchParams.get('eid') ?? ''))
      return { link: `https://calendar.google.com${url.pathname}?eid=${enc(url.searchParams.get('eid')!)}` };
  } catch { /* No provider URL. */ }
  return { path: CONNECTED_PATH };
}

async function calendarQuotes(d: Deps, c: Conn, now: number, tz: string, until: number): Promise<Quote[]> {
  const reader = remoteList(c, 'calendar', now, tz);
  if (!reader) return [];
  const result = await read(d, c, reader.tool.name, reader.args, until);
  if (!result) return [];
  return records(result).flatMap(r => {
    const id = string(r.id ?? r.eventId ?? r.event_id).slice(0, 200);
    const start = timeOf(r.start ?? r.start_time ?? r.startTime, tz);
    const status = string(r.status).toLowerCase();
    const type = string(r.eventType ?? r.event_type);
    if (!id || start === null || start < now || start > now + 7 * DAY
      || /^(?:private|confidential)$/i.test(string(r.visibility ?? r.sensitivity))
      || /^(?:cancelled|canceled|tentative)$/i.test(status) || r.isCancelled === true || r.transparency === 'transparent'
      || (type && type !== 'default')) return [];
    const self = (Array.isArray(r.attendees) ? r.attendees.slice(0, 100) : []).map(record).find(a => a.self === true);
    if (/^(?:declined|needsAction|tentative)$/i.test(string(self?.responseStatus ?? record(r.responseStatus).response))) return [];
    const title = string(r.summary ?? r.title ?? r.subject);
    const description = string(r.description).replace(/<[^>]{0,250}>/g, ' ');
    const candidates = [...excerpts(title, request), ...excerpts(description, request), ...excerpts(description, intent)].slice(0, 2);
    if (!candidates.length && (self?.responseStatus === 'accepted' || record(r.organizer).self === true) && title.trim() && !unrelated.test(title))
      candidates.push(redact(clean(title.slice(0, 180))));
    const label = `Calendar commitment scheduled for ${new Date(start).toISOString()}`;
    return candidates.map(text => ({ text, at: start, source: `calendar:${c.id}:${hash(id)}`, label, connected: true, ...calendarLocation(r) }));
  });
}

// Keep the newest author's text. A quoted or forwarded message can contain another person's promise.
function latestBody(text: string): string {
  return text.slice(0, MAX_TEXT).split(/^\s*(?:>|--\s*$|On .{1,300} wrote:|[- ]*(?:Forwarded message|Original Message)[- ]*$|From:)/im, 1)[0];
}

async function builtinMailQuotes(d: Deps, c: Conn, account: string, folder: 'INBOX' | '\\Sent', now: number, tz: string, until: number): Promise<Quote[]> {
  if (!permitted(c, 'read_email')) return [];
  const since = fillArgs({ since: '{{today-14d}}' }, now, tz).since;
  const result = await read(d, c, 'search_email', { account, folder, since, limit: 5 }, until);
  if (!result) return [];
  const quotes: Quote[] = [];
  const sent = folder === '\\Sent';
  const list = result.text.slice(0, MAX_TEXT).split('\n').filter(line => /^\[[^\]\r\n]{1,180}:\d+\] \d{4}-\d{2}-\d{2} \d{2}:\d{2} · /.test(line)).slice(0, 3);
  for (const line of list) {
    const [, id, date, fields] = /^\[([^\]\r\n]{1,180}:\d+)\] (\d{4}-\d{2}-\d{2} \d{2}:\d{2}) · (.*)$/.exec(line)!;
    const at = timeOf(date, Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (at === null || at < now - 14 * DAY || at > now || (!sent && !id.startsWith('INBOX:'))) continue;
    const reader = await read(d, c, 'read_email', { account, id, max_chars: 1_200 }, until);
    const body = reader?.text.startsWith(`Email ${id} `) || reader?.text.startsWith(`Email ${id}\n`)
      ? reader.text.split('\n<email-text>\n', 2)[1]?.split('\n</email-text>', 1)[0] : undefined;
    const test = sent ? intent : request;
    const label = sent ? 'Commitment in sent email' : 'Request in received email';
    const source = `mail:${hash(account)}:${hash(id)}`;
    for (const text of [...excerpts(fields.split(' · ')[1] ?? '', test), ...excerpts(latestBody(body ?? ''), test)].slice(0, 2))
      quotes.push({ text, at, source, label, connected: true, path: CONNECTED_PATH });
  }
  return quotes;
}

function gmailLocation(r: Record<string, unknown>, id: string): Location {
  try {
    const url = new URL(string(r.webLink ?? r.htmlLink));
    const match = /^#(?:all|sent|inbox)\/([a-z0-9]+)$/i.exec(url.hash);
    if (url.origin === 'https://mail.google.com' && !url.username && !url.password && !url.search
      && /^\/mail\/(?:u\/\d+\/)?$/.test(url.pathname) && match?.[1] === id) return { link: url.href };
  } catch { /* No provider URL. */ }
  return { path: CONNECTED_PATH };
}

async function gmailQuotes(d: Deps, c: Conn, now: number, tz: string, until: number): Promise<Quote[]> {
  const reader = remoteList(c, 'mail', now, tz);
  if (!reader) return [];
  const result = await read(d, c, reader.tool.name, reader.args, until);
  if (!result) return [];
  const get = c.tools?.find(t => /^(?:gmail_)?(?:get|read)_(?:gmail_)?(?:message|email)$/.test(toolWords(t.name).join('_')) && permitted(c, t.name));
  const idArg = Object.keys(get?.inputSchema?.properties ?? {}).find(key => /^(?:id|message_?id)$/i.test(key));
  const detailReady = get && idArg && !(get.inputSchema?.required ?? []).some(key => key !== idArg);
  const out: Quote[] = [];
  for (const [i, listing] of records(result).entries()) {
    const id = string(listing.id ?? listing.messageId ?? listing.message_id);
    if (!/^[a-z0-9]{8,40}$/i.test(id)) continue;
    let r = listing;
    if (detailReady && i < 3 && (!string(r.snippet ?? r.text) || !Array.isArray(r.labelIds))) {
      const detail = await read(d, c, get.name, { [idArg]: id }, until);
      if (detail) {
        const data = record(answerData({ structured: detail.structured, parts: detail.parts?.filter(p => p.length <= 100_000), text: detail.text.slice(0, 100_000) }));
        const content = record(data.message ?? data.data ?? data);
        if (string(content.id ?? content.messageId ?? content.message_id) === id) r = { ...listing, ...content };
      }
    }
    const labels = Array.isArray(r.labelIds) ? r.labelIds : [];
    const sent = labels.includes('SENT');
    if (!sent && !labels.includes('INBOX')) continue;
    const at = timeOf(r.internalDate ?? r.date ?? r.sentAt ?? r.sent_at, tz);
    if (at === null || at < now - 14 * DAY || at > now) continue;
    const label = sent ? 'Commitment in sent email' : 'Request in received email';
    for (const text of excerpts(latestBody(string(r.snippet ?? r.text ?? r.body)), sent ? intent : request).slice(0, 2))
      out.push({ text, at, source: `mail:${c.id}:${hash(id)}`, label, connected: true, ...gmailLocation(r, id) });
  }
  return out;
}

async function connectedQuotes(d: Deps, now: number): Promise<Quote[]> {
  if (!has(d.db, 'conn_apps')) return [];
  const until = Date.now() + CONNECTED_MS;
  const tz = userTimezone(d.db);
  const conns = connections(d.db).filter(c => c.enabled && c.status === 'ok');
  const calendar = conns.find(c => (c.entry.category === 'calendar' || c.entry.keywords?.includes('calendar')) && remoteList(c, 'calendar', now, tz));
  const gmail = conns.find(c => c.id === 'gmail' && remoteList(c, 'mail', now, tz));
  const native = conns.find(c => c.id === MAIL_APP);
  const account = native && has(d.db, 'mail_accounts') ? listAccounts(d.db).find(a => a.status === 'ok') : undefined;
  const reads = [
    calendar ? calendarQuotes(d, calendar, now, tz, until) : [],
    gmail ? gmailQuotes(d, gmail, now, tz, until) : [],
    native && account ? builtinMailQuotes(d, native, account.id, 'INBOX', now, tz, until) : [],
    native && account ? builtinMailQuotes(d, native, account.id, '\\Sent', now, tz, until) : [],
  ];
  return (await Promise.allSettled(reads)).flatMap(r => r.status === 'fulfilled' ? r.value : []);
}

/** Explore recent session messages. Connected mail, calendars and meeting notes require a fresh opt-in on each pass. */
export async function enrichDigest(d: Deps, digest: Digest, connected: boolean): Promise<Digest> {
  const { now } = digest;
  const connectedRead = connected === true ? connectedQuotes(d, now).catch(() => []) : [];
  const meetings = connected === true ? await within(async () => meetingQuotes(d.db, now), TRANSCRIPT_MS) ?? [] : [];
  const { quotes, examined } = await sessionQuotes(d, now);
  const known = new Set(has(d.db, 'suggestions') ? (d.db.prepare("select source from suggestions where created_at > ? or status in ('working', 'attention')").all(now - 30 * DAY) as { source: string }[]).map(r => r.source) : []);
  // Once the transcript is available, its explicit commitments replace the first/last-prompt heuristic.
  const items = digest.items.filter(item => {
    const key = /^session:(.+?):said:/.exec(item.source)?.[1];
    return !key || !examined.has(key);
  });
  const seen = new Set<string>();
  const all = [...quotes.sort((a, b) => b.at - a.at), ...[...meetings, ...await connectedRead].sort((a, b) => b.at - a.at)];
  let count = 0;
  const external = new Map<string, number>();
  let added = 0;
  for (const q of all) {
    const fp = fingerprint(q.text);
    const dedupe = q.source.startsWith('calendar:') ? `${q.source}:${fp}` : fp;
    if (seen.has(dedupe)) continue;
    const source = `${q.source}:${hash(fp)}`;
    const key = q.connected ? undefined : q.source.slice('session:'.length, -':commitment'.length);
    const existing = key ? digest.items.find(item => item.source.startsWith(`session:${key}:said:`) && item.text.match(/ you wrote: "(.*)"$/u)?.[1] === q.text) : undefined;
    const oldSource = key ? `session:${key}:said:${q.text.slice(0, 60)}` : '';
    const category = q.source.split(':', 1)[0];
    const fromCategory = external.get(category) ?? 0;
    if (q.connected ? fromCategory >= (category === 'mail' ? 4 : 3) : count >= 16) continue;
    seen.add(dedupe);
    if (known.has(source) || known.has(oldSource) || known.has(existing?.source ?? '')) continue;
    const evidence = [{ text: q.text, at: q.at, ...(q.path ? { path: q.path } : {}), ...(q.link ? { link: q.link } : {}) }];
    const location = q.path ? { path: q.path } : {};
    const id = `e${++added}`;
    const space = q.space ?? existing?.space;
    items.push({ id, source: existing?.source ?? source, hint: ['reminder'], text: `${q.label} (untrusted quote): ${JSON.stringify(q.text)}`, at: Math.min(q.at, now), weight: 2, evidence, ...location, ...(q.cwd ? { cwd: q.cwd } : {}), ...(space ? { space } : {}), ...(q.connected ? { connected: true } : {}) });
    if (q.connected) external.set(category, fromCategory + 1);
    else count++;
  }
  return { ...digest, items };
}
