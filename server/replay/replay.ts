// A projection of the same histories the conversation and team board already display.
import path from 'node:path';
import { childRepliesOf, isChildNews, type ChildNote } from '../../shared/children.ts';
import type { ExecutionReplay, ReplayEvent } from '../../shared/replay.ts';
import type { SessionSummary, TimelineItem, ToolInfo } from '../../shared/types.ts';
import { hasLevel, type AuthStateUser } from '../../shared/users.ts';
import { FROM_BOARD, FROM_LEAD, childKeys } from '../children/family.ts';
import type { DB } from '../db.ts';
import { notesOf } from '../notes.ts';
import type { SessionManager } from '../sessions.ts';
import { postsOf } from '../swarm/index.ts';
import { evaluateRoutePolicy } from '../users/route-policy.ts';
import { sessionPermission } from '../users/rbac.ts';

export const MAX_REPLAY_LANES = 24;
const MAX_EVENTS = 720;
const MAX_LANE_EVENTS = 150;
const MAX_HISTORY = 2000;
const MAX_CHILD_NOTES = 96;
const MAX_BOARD_POSTS = 60;
const MAX_FILES_PER_TOOL = 8;
const MAX_JOINED_REPORTS = 16;

const timestamp = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n > 0 && n <= 8.64e15;

function excerpt(text: string | undefined, limit = 210): string | undefined {
  if (typeof text !== 'string' || !text) return;
  const sample = text.slice(0, limit + 1).replace(/\s+/g, ' ').trim();
  return sample ? (text.length > limit ? sample.slice(0, limit - 1).trimEnd() + '…' : sample) : undefined;
}

const childrenIn = (db: DB, key: string) => notesOf(db, key, 'child', MAX_CHILD_NOTES + 1);
type ChildNotes = ReturnType<typeof childrenIn>;
type ReplaySessions = Pick<SessionManager, 'summary' | 'subagentsOf' | 'timeline' | 'conversationKey'>;
type Candidate = ReplayEvent & { file?: string };

function recordedCost(value: number | undefined): number | undefined {
  return value !== undefined && Number.isFinite(value) && value >= 0 ? value : undefined;
}

function turnEvent(base: Candidate, it: Extract<TimelineItem, { kind: 'turn' }>): Candidate {
  const start = base.at - (it.durationMs ?? 0);
  const t = it.tokens;
  return {
    ...base,
    ...(timestamp(start) && start < base.at ? { startedAt: start } : {}),
    status: it.status === 'completed' || it.status === 'failed' || it.status === 'interrupted' ? it.status : undefined,
    tokens: t && (t.input > 0 || t.output > 0 || (t.cacheRead ?? 0) > 0 || (t.reasoning ?? 0) > 0) ? t : undefined,
    costUsd: recordedCost(it.costUsd),
  };
}

function fileCandidate(base: Candidate, value: string, cwd?: string): Candidate | undefined {
  if (!value || value.includes('\0')) return;
  const file = path.isAbsolute(value) ? path.normalize(value) : cwd && path.isAbsolute(cwd) ? path.resolve(cwd, value) : undefined;
  const display = file && cwd && file.startsWith(cwd + path.sep) ? path.relative(cwd, file) : value;
  return { ...base, path: display.length > 400 ? display.slice(0, 399) + '…' : display, file };
}

function fileEvents(base: Candidate, tool: ToolInfo, s: SessionSummary): Candidate[] {
  if (tool.status !== 'ok') return [];
  const files = tool.files?.slice(0, MAX_FILES_PER_TOOL).flatMap((f) => [f.path, ...(f.movePath ? [f.movePath] : [])]) ?? [];
  if (!files.length && tool.category === 'read') {
    // ACP keeps its reported file location separately from the tool's prose title.
    const p = s.agent === 'acp' ? tool.subtitle ?? (path.isAbsolute(tool.title) ? tool.title : undefined) : tool.title;
    const read = p ? fileCandidate(base, p, tool.cwd ?? s.cwd) : undefined;
    return read ? [read] : [];
  }
  return Array.from(new Set(files)).flatMap((p) => fileCandidate({ ...base, kind: 'edit' }, p, tool.cwd ?? s.cwd) ?? []);
}

function messageText(value: unknown): string | undefined {
  if (typeof value === 'string') return excerpt(value);
  if (Array.isArray(value)) return excerpt(value.find((p) => p?.type === 'text' && typeof p.text === 'string')?.text);
}

function itemEvents(it: TimelineItem, s: SessionSummary, member: (key: string) => string | undefined): Candidate[] {
  if (!timestamp(it.ts)) return [];
  const lane = s.key;
  const base = { at: it.ts, lane, source: { key: lane, seq: it.seq } };
  switch (it.kind) {
    case 'assistant':
      return it.text.trim() ? [{ ...base, kind: 'reply', text: excerpt(it.text) }] : [];
    case 'user': {
      if (it.meta === 'note' || it.meta === 'command-output' || it.text.startsWith(FROM_BOARD)) return [];
      if (isChildNews(it.text)) {
        return (childRepliesOf(it.text.slice(0, 24_000)) ?? []).slice(0, MAX_JOINED_REPORTS).flatMap((r) => {
          const from = member(r.key);
          return from ? [{ ...base, kind: 'report', from, to: lane, text: excerpt(r.text || r.why) }] : [];
        });
      }
      if (it.text.startsWith(FROM_LEAD + '\n')) {
        const from = s.extra?.parent ? member(s.extra.parent) : undefined;
        return [{ ...base, kind: 'message', from, to: from ? lane : undefined, text: excerpt(it.text.slice(FROM_LEAD.length)) }];
      }
      if (it.peer) {
        const from = it.peer.key && !it.peer.copy ? member(it.peer.key) : undefined;
        return [{ ...base, kind: it.peer.copy ? 'prompt' : 'message', from, to: from ? lane : undefined, text: excerpt(it.text) }];
      }
      return [{ ...base, kind: 'prompt', text: excerpt(it.text) }];
    }
    case 'system': {
      const r = it.subagent;
      const from = r?.key ? member(r.key) : undefined;
      return from ? [{ ...base, kind: 'report', from, to: lane, text: excerpt(r?.text || r?.why) }] : [];
    }
    case 'turn':
      return [turnEvent({ ...base, kind: 'turn' }, it)];
    case 'tool': {
      const tool = it.tool;
      const sub = tool.subagent;
      if (sub) {
        const to = sub.key && member(sub.key);
        return to ? [{ ...base, kind: 'delegation', from: lane, to, text: excerpt(sub.title) }] : [];
      }
      if (s.agent === 'codex' && ['send_message', 'send_input', 'followup_task'].includes(tool.name) && tool.status === 'ok') {
        const input = tool.input as { target?: unknown; id?: unknown; agent?: unknown; message?: unknown } | undefined;
        const target = input?.target ?? input?.id ?? input?.agent;
        const key = typeof target === 'string' ? (target.startsWith('codex:') ? target : 'codex:' + target) : '';
        const to = key && member(key);
        return to ? [{ ...base, kind: 'message', from: lane, to, text: messageText(input?.message) }] : [];
      }
      return fileEvents({ ...base, kind: 'read' }, tool, s);
    }
    default:
      return [];
  }
}

interface Span { start: number; end: number }

/** Use documented turn durations. An unclosed turn or a path with no known working directory cannot establish overlap. */
function markOverlaps(events: Candidate[], spans: Map<string, Span[]>) {
  const byFile = new Map<string, Array<{ event: Candidate; span: Span }>>();
  for (const event of events) {
    if (!event.file) continue;
    const span = spans.get(event.lane)?.find((s) => event.at >= s.start && event.at <= s.end);
    if (!span) continue;
    const entries = byFile.get(event.file) ?? [];
    for (const other of entries) {
      if (other.event.lane === event.lane || (event.kind !== 'edit' && other.event.kind !== 'edit')) continue;
      const start = Math.max(other.span.start, span.start);
      const end = Math.min(other.span.end, span.end);
      if (end <= start || Math.min(event.at, other.event.at) < start || Math.max(event.at, other.event.at) > end) continue;
      event.overlaps = [...new Set([...(event.overlaps ?? []), other.event.lane])];
      other.event.overlaps = [...new Set([...(other.event.overlaps ?? []), event.lane])];
    }
    entries.push({ event, span });
    byFile.set(event.file, entries);
  }
}

export async function executionReplay(db: DB, sessions: ReplaySessions, root: SessionSummary, user: AuthStateUser): Promise<ExecutionReplay> {
  const team = [root];
  const notes = new Map<string, ChildNotes>();
  const seen = new Set([root.key]);
  let truncated = false;
  // Walk both kinds of subagents. Check access before using any of a child's metadata or opening its history.
  for (const s of team) {
    const saved = childrenIn(db, s.key);
    notes.set(s.key, saved.slice(-MAX_CHILD_NOTES));
    if (saved.length > MAX_CHILD_NOTES) truncated = true;
    const programs = sessions.subagentsOf(s.key);
    for (const candidate of [...childKeys(db, s.key), ...programs.map((p) => p.key)]) {
      const key = sessions.conversationKey(candidate);
      if (seen.has(key) || !hasLevel(sessionPermission(db, user, key), 'view')) continue;
      seen.add(key);
      const child = sessions.summary(key);
      if (!child) continue;
      if (team.length >= MAX_REPLAY_LANES) {
        truncated = true;
        break;
      }
      team.push(child);
    }
  }

  if (team.length < 2) return { lanes: [], events: [], truncated: false };

  const lanes: ExecutionReplay['lanes'] = [];
  const events: Candidate[] = [];
  const spans = new Map<string, Span[]>();
  const keys = new Set(team.map((s) => s.key));
  const member = (ref: string) => {
    if (keys.has(ref)) return ref;
    const key = sessions.conversationKey(ref);
    return keys.has(key) ? key : undefined;
  };
  const limit = Math.min(MAX_LANE_EVENTS, Math.floor(MAX_EVENTS / team.length));
  const boardByLane = new Map<string, Candidate[]>();

  // The board can outlive its mode setting. Check for an existing board before using the board reader.
  const hasBoards = db.prepare("select 1 from sqlite_master where type = 'table' and name = 'swarm_posts'").get();
  for (const s of team) {
    if (!hasBoards) break;
    if (evaluateRoutePolicy(db, user, 'GET', '/api/swarm/:key', { key: s.key }, {}) === 'deny') continue;
    const posts = postsOf(db, s.key, { limit: MAX_BOARD_POSTS + 1 });
    if (posts.length > MAX_BOARD_POSTS) truncated = true;
    for (const p of posts.slice(-MAX_BOARD_POSTS)) {
      const from = member(p.from);
      const to = p.to ? member(p.to) : undefined;
      if (!timestamp(p.at) || !from || (p.to && !to)) continue;
      const list = boardByLane.get(from) ?? [];
      list.push({
        kind: 'board', at: p.at, lane: from,
        from: to ? from : undefined, to, text: excerpt([p.part, p.text, ...(p.parts?.slice(0, 4) ?? [])].filter(Boolean).join(' · ')),
        source: s.extra?.swarm ? { key: s.key, post: p.id } : undefined,
      });
      boardByLane.set(from, list);
    }
  }

  // Use the normal history loader in sequence so opening a replay doesn't fan out transcript reads.
  for (const s of team) {
    const lane: ExecutionReplay['lanes'][number] = { key: s.key, title: excerpt(s.title, 150) ?? s.key, agent: s.agent, acpName: excerpt(s.acpName, 80), costUsd: recordedCost(s.stats.costUsd) };
    lanes.push(lane);
    const found = boardByLane.get(s.key) ?? [];
    let items: TimelineItem[] = [];
    try {
      const tl = await sessions.timeline(s.key);
      const page = tl.page(undefined, MAX_HISTORY);
      items = page.items;
      if (page.start > 0) truncated = true;
    } catch {
      lane.historyUnavailable = true;
    }
    if (!items.some((i) => timestamp(i.ts))) lane.historyUnavailable = true;
    const times: Span[] = [];
    for (const it of items) {
      if (it.kind === 'tool' && (it.tool.files?.length ?? 0) > MAX_FILES_PER_TOOL) truncated = true;
      for (const event of itemEvents(it, s, member)) {
        if (event.startedAt !== undefined) times.push({ start: event.startedAt, end: event.at });
        found.push(event);
      }
    }
    spans.set(s.key, times.reverse());

    const anchors = new Map(items.map((i) => [i.id, i.seq]));
    for (const note of notes.get(s.key) ?? []) {
      const child = note.data as Partial<ChildNote> | null;
      const to = typeof child?.child === 'string' ? member(child.child) : undefined;
      if (!to || !timestamp(note.at)) continue;
      const seq = note.anchor ? anchors.get(note.anchor) : undefined;
      found.push({
        kind: 'delegation', lane: s.key, from: s.key, to, at: note.at, text: excerpt(child?.brief),
        source: seq === undefined ? undefined : { key: s.key, seq },
      });
    }

    found.sort((a, b) => a.at - b.at);
    if (found.length > limit) truncated = true;
    events.push(...found.slice(-limit));
  }

  events.sort((a, b) => a.at - b.at);
  markOverlaps(events, spans);
  return { lanes, events: events.map(({ file, ...event }) => event), truncated };
}
