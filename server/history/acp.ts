// Sessions of agents that speak the Agent Client Protocol (Gemini CLI, OpenCode, Goose…) → timeline
// items. ACP agents keep no transcript the app can read, so the app writes one per session under
// DATA_DIR/acp/<id>.jsonl (server/agents/acp.ts): a header, the user's prompts, the agent's
// `session/update` notifications as they came, and the end of each turn.
//
//   {"t":"meta","ts":…,"agent":"gemini","name":"Gemini CLI","cwd":"…","acpSession":"…"}
//   {"t":"prompt","ts":…,"id":"u…","text":"…","images":0}
//   {"t":"update","ts":…,"u":{"sessionUpdate":"agent_message_chunk","content":{"type":"text","text":"…"}}}
//   {"t":"end","ts":…,"stopReason":"end_turn","used":{"in":…,"out":…,"cached":…,"usd":…}}
//   {"t":"title","title":"…"}
//   {"t":"mode","mode":"bypass","app":"bypass","own":"accept-edits"}   the mode the session was set to (read again after a restart;
//                                                                     `app`: one of the app's own, server/agents/acp-modes.ts)
//   {"t":"goal","ts":…,"goal":{…}|null,"note":{"text":"…"},"step":"…"}   Custom's /goal before the app's own goal loop
//                                                                     (server/goals): still read, so old transcripts keep their notes
//
// Custom adds a usage_update after each model call: its running totals for the ACP session (tokens in
// `_meta.hydor`, or `_meta.naget` from before the rename, the cost when it knows it). Another ACP agent may send the cost alone.
// Grok Build and Antigravity CLI say what a turn used as it ends (`used`, server/agents/acp.ts turnUse).
import path from 'node:path';
import { isChildNews } from '../../shared/children.ts';
import type { FileChange, GoalInfo, Question, SessionStats, TimelineItem, TodoEntry, ToolCategory, ToolInfo, ToolItem } from '../../shared/types.ts';
import { ActivityLog, clip, emptyStats, failedAnswer, firstLine, isTypedPrompt, snippetDiff, stripWrappers, wholeFileDiff, type Chunk } from './common.ts';
import { asCalled } from '../features/registry.ts';
import { splitHandoff } from '../handoff.ts';
import { argumentsOf, CALL_TOOL } from '../mcp-fit.ts';
import type { ParserOptions, SummaryData } from './claude.ts';

type Json = Record<string, any>;

const MAX_OUTPUT = 64 * 1024;

/** An ACP session's running totals: tokens (fresh, out, read from cache) and dollars, when any were priced. */
interface Spend {
  in: number;
  out: number;
  cached: number;
  usd: number;
  priced: boolean;
}

export interface AcpSummary extends SummaryData {
  /** Which ACP agent (its id in the app's list) and its name. */
  acpAgent?: string;
  acpName?: string;
  /** The agent's own id for the session (for session/load). */
  acpSession?: string;
}

const KIND: Record<string, ToolCategory> = {
  read: 'read',
  edit: 'edit',
  delete: 'edit',
  move: 'edit',
  search: 'search',
  execute: 'command',
  fetch: 'web',
  think: 'other',
  switch_mode: 'plan',
  other: 'other',
};

const STATUS: Record<string, ToolInfo['status']> = { pending: 'running', in_progress: 'running', completed: 'ok', failed: 'error' };

/** Antigravity CLI's native single question, answered by sending an option number as the next prompt. */
function agyQuestion(input: Json | undefined): Question | undefined {
  if (!Array.isArray(input?.questions) || input.questions.length !== 1) return;
  const { question, options } = input.questions[0] ?? {};
  if (typeof question !== 'string' || !question.trim() || !Array.isArray(options) || options.length < 2) return;
  if (options.some((option) => typeof option !== 'string' || !option.trim()) || new Set(options).size !== options.length) return;
  return { id: 'question', question, options: options.map((label: string) => ({ label })), allowOther: false };
}

/** What a call has answered: a failed one's as people see it. */
const answered = (name: string, status: ToolInfo['status'], text: string): { text: string; misfit?: true } => (status === 'error' && text ? failedAnswer(name, text) : { text });

/** Antigravity's native tools use display titles ("File ../…") where the timeline needs the actual path
 * or command. Apply the same rules to a complete call and to the merged result of a later update. */
function agyTool(tool: ToolInfo, u: Json, cwd?: string, prev?: ToolInfo) {
  if (tool.name.startsWith('mcp__') || (typeof u.name === 'string' && u.name.startsWith('mcp_'))) return;
  const input = tool.input as Json | undefined;
  if (tool.category === 'read' || tool.category === 'edit') {
    const file = [u.locations?.[0]?.path, input?.Path, input?.AbsolutePath, input?.TargetFile, tool.files?.[0]?.path].find((p) => typeof p === 'string' && p);
    const paths = cwd?.startsWith('/') ? path.posix : path.win32;
    if (file) tool.title = cwd && !paths.isAbsolute(file) && !file.startsWith('~/') ? paths.resolve(cwd, file) : file;
    else if (prev && (paths.isAbsolute(prev.title) || prev.title.startsWith('~/'))) tool.title = prev.title;
    tool.subtitle = undefined;
    if (tool.category !== 'read' || tool.status !== 'ok' || !tool.output) return;
    if (prev?.status === 'ok' && prev.output === tool.output) {
      tool.subtitle = prev.subtitle;
      return;
    }
    // The notice is all the CLI records for an image. Keep it as a fallback if the file is gone.
    if (/^Showing binary file of type image\/[\w.+-]+(?: \(MediaResolution=\w+\))?$/.test(tool.output.trim())) {
      tool.subtitle = 'image';
      return;
    }
    // Remove only a complete, consecutively numbered listing. Leave partial byte ranges and warnings intact.
    const range = /^Showing lines (\d+)-(\d+) of (\d+)\n/.exec(tool.output);
    if (!range || tool.truncated) return;
    const [, start, end, total] = range;
    const lines = tool.output.slice(range[0].length).split('\n');
    if (lines.length !== Number(end) - Number(start) + 1 || !lines.every((line, i) => line.startsWith(`${Number(start) + i}: `))) return;
    tool.subtitle = `lines ${start}–${end} of ${total}`;
    tool.output = lines.map((line) => line.slice(line.indexOf(': ') + 2)).join('\n');
  } else if (tool.category === 'command') {
    if (typeof input?.CommandLine === 'string' && input.CommandLine) tool.title = input.CommandLine;
    if (typeof input?.toolSummary === 'string') tool.label = input.toolSummary.trim().slice(0, 300);
    if (typeof input?.Cwd === 'string' && input.Cwd) tool.cwd = input.Cwd;
    const code = u.rawOutput?.exit_code;
    if (Number.isInteger(code)) tool.exitCode = code;
    // "completed" can mean the shell finished with a nonzero exit.
    if (tool.status === 'ok' && tool.exitCode) tool.status = 'error';
  } else if (u.name === 'update_steps' || tool.name === 'update_steps') {
    // Remember the native name across an update carrying just the status. Only mirror an accepted list.
    tool.name = 'update_steps';
    const steps = input?.steps;
    if (tool.status !== 'ok' || !Array.isArray(steps) || !steps.length) return;
    if (steps.some((s) => typeof s?.title !== 'string' || !s.title.trim() || !['pending', 'in_progress', 'done', 'failed'].includes(s.status))) return;
    tool.category = 'todo';
    tool.title = 'Plan';
    tool.todos = steps.map((s) => ({ text: s.title, status: s.status === 'done' ? 'completed' : s.status }));
  }
}

/** How Custom titles a call of the app's own tools ("naget-agent: …" before the rename). */
const CUSTOM_OWN = /^(?:hydor|naget-agent): (\w+)$/;

/**
 * Which of the app's own tools (its MCP server, "hydor") a step is, by the names its agents give such a call: Custom's
 * "hydor: web_search", Antigravity CLI's mcp_hydor_web_search ("Run mcp_hydor_web_search"), Grok Build's hydor__web_search
 * (or in `tool_name`, when it calls it through its use_tool); the tool itself, of one called through the app's call_tool
 * (server/mcp-fit.ts). Undefined for any other step, a command among them.
 */
export function ownToolOf(u: Json): string | undefined {
  const own = ownName(u);
  const inner = own === CALL_TOOL && u.rawInput?.arguments ? String(u.rawInput.tool ?? '') : '';
  return /^\w+$/.test(inner) ? inner : own;
}

/** What a step of the app's own tools was called with: those of the tool itself, when it was called through another. */
function ownInput(u: Json): unknown {
  const r = u.rawInput;
  if (r?.tool_input) return r.tool_input;
  if (ownName(u) !== CALL_TOOL || !r?.arguments) return r;
  try {
    return argumentsOf(r.arguments);
  } catch {
    return r;
  }
}

function ownName(u: Json): string | undefined {
  if (u.kind === 'execute') return undefined;
  const custom = CUSTOM_OWN.exec(String(u.title ?? ''));
  if (custom) return custom[1];
  // The program's own name of the tool, where it gives one, says it alone: never a title it made of something else. What
  // Grok Build's use_tool calls is said in its input, which counts for no other tool (it is the model's own writing).
  const named = typeof u.name === 'string' && u.name ? u.name : String(u.title ?? '');
  const said = named === 'use_tool' ? u.rawInput?.tool_name : named;
  return typeof said === 'string' ? /^(?:Run )?(?:mcp_hydor_|(?:mcp__)?hydor__)(\w+)$/.exec(said)?.[1] : undefined;
}

const ownTitle = (u: Json, own: string) => (CUSTOM_OWN.test(String(u.title ?? '')) ? String(u.title) : `hydor: ${own}`);

/**
 * The app's instructions for an ACP agent other than Custom (memory, the assistant, the tone, when to use
 * which tool): ACP has no place for them when a session opens, so they go with its first message, in
 * this block, before the user's words. The transcript keeps the user's words alone.
 */
export function acpBriefing(instructions: string[]): string {
  return [
    BRIEF_OPEN,
    'Standing instructions from Hydor, the app this session runs in. They hold for the whole session, beside your own; follow them without mentioning them. The user’s message follows this block.',
    '',
    instructions.join('\n\n'),
    BRIEF_CLOSE,
  ].join('\n');
}

const BRIEF_OPEN = '<naget-instructions>';
const BRIEF_CLOSE = '</naget-instructions>';

/** A user message without the app's block, should an agent echo it back. */
export const withoutBriefing = (text: string) => (text.startsWith(BRIEF_OPEN) && text.includes(BRIEF_CLOSE) ? text.slice(text.indexOf(BRIEF_CLOSE) + BRIEF_CLOSE.length).trimStart() : text);

/** The text of ACP content blocks (text, resources, links), joined. */
/** The plan's quota as Antigravity CLI words it ("Individual quota reached", a weekly quota, AI credits too low). */
export const AGY_LIMIT = /individual quota reached|quota (?:reached|exhausted)|\b(?:weekly|five[- ]hour|5[- ]hour) (?:quota|limit)\b[^.]{0,40}\b(?:reached|hit|exceeded|exhausted)|ai credits balance is too low/i;

/**
 * Antigravity CLI's quota notice at the end of a reply: after work it adds "⚠ Individual quota reached. Please upgrade your
 * subscription to increase your limits. Resets in 2h37m15s." to what it was saying, as text. With its ⚠ and as the last line
 * or sentence only, so a reply that talks about quotas is not one: the words before it, and the notice.
 */
export function agyLimitNotice(text: string): { before: string; notice: string } | null {
  const m = /(?:^|\n|(?<=[.!?:])[ \t]+)(⚠\uFE0F?[ \t]*[^\n⚠]*)\s*$/.exec(text);
  if (!m || !AGY_LIMIT.test(m[1])) return null;
  return { before: text.slice(0, m.index).trimEnd(), notice: m[1].replace(/^⚠\uFE0F?[ \t]*/, '').trim() };
}

export function acpText(content: unknown): string {
  const list = Array.isArray(content) ? content : content ? [content] : [];
  const out: string[] = [];
  for (const c of list as Json[]) {
    if (!c) continue;
    if (c.type === 'text' && typeof c.text === 'string') out.push(c.text);
    else if (c.type === 'content') out.push(acpText(c.content));
    else if (c.type === 'resource' && typeof c.resource?.text === 'string') out.push(c.resource.text);
    else if (c.type === 'resource_link' && c.uri) out.push(String(c.name ?? c.uri));
    // A terminal the agent runs itself (Pi's, through pi-acp) has no text here: its output comes in the update's _meta (terminalOutput).
  }
  return out.join('\n');
}

/** The output an agent that runs its own terminal reports in an update's `_meta.terminal_output` (Zed's extension, which pi-acp uses). */
const terminalOutput = (u: Json): string => (typeof u?._meta?.terminal_output?.data === 'string' ? u._meta.terminal_output.data : '');

/** File changes in a tool call's content: ACP sends whole old and new texts per file. */
export function acpDiffs(content: unknown): FileChange[] {
  const out: FileChange[] = [];
  for (const c of (Array.isArray(content) ? content : []) as Json[]) {
    if (c?.type !== 'diff' || typeof c.path !== 'string') continue;
    const oldText = typeof c.oldText === 'string' ? c.oldText : null;
    const newText = String(c.newText ?? '');
    const diff = oldText == null ? wholeFileDiff(newText, '+') : snippetDiff(oldText, newText);
    const lines = diff.split('\n');
    out.push({
      path: c.path,
      op: oldText == null ? 'create' : 'edit',
      added: lines.filter((l) => l.startsWith('+')).length,
      removed: lines.filter((l) => l.startsWith('-')).length,
      diff,
    });
  }
  return out;
}

export class AcpParser {
  items: TimelineItem[] = [];
  private index = new Map<string, number>();
  private dirty = new Set<string>();
  stats: SessionStats = emptyStats();
  summary: AcpSummary = {};
  chunks: Chunk[] = [];
  act: ActivityLog | null;
  private seq = 0;
  /** The item agent text and thoughts go on appending to, while nothing else came between. */
  private open: { kind: 'assistant' | 'thinking'; id: string } | null = null;
  private turn: { id: string; start: number; tools: number } | null = null;
  /** Custom's goal from before the app's own loop (server/goals), as its latest "goal" line says; nothing shows it now. */
  goal: GoalInfo | null = null;
  /** The message the goal loop sends next: its note says it, so it does not show as yours. */
  private goalStep: string | null = null;
  /** Running totals per ACP session (a session that could not be reopened starts its own), and the turn's start. */
  private spend = new Map<string, Spend>();
  private acpSession = '';
  private turnBase: Spend | null = null;
  /** The last prompt recorded in the open turn, so a live user_message_chunk echo does not duplicate it. */
  private lastPromptText?: string;
  private asking?: { toolId: string; question: Question };
  private openNumberedQuestion?: string;

  constructor(private opts: ParserOptions) {
    this.act = opts.collectActivity ? new ActivityLog() : null;
  }

  title(): string | undefined {
    return this.summary.customTitle;
  }

  takeDirty(): TimelineItem[] {
    const out: TimelineItem[] = [];
    for (const id of this.dirty) {
      const i = this.index.get(id);
      if (i != null) out.push(this.items[i]);
    }
    this.dirty.clear();
    return out;
  }

  has(id: string) {
    return this.index.has(id);
  }

  /** The whole file is read again each time (transcripts are small), so there is nothing to keep. */
  toState() {
    return {};
  }

  finish() {}

  endTurn() {}

  /** Counts a message as one the person typed, unless a program wrote it. */
  private countTyped(text: string, ts?: number) {
    if (!isTypedPrompt(text) || (this.opts.programStarted && this.stats.userMessages <= 1)) return;
    this.act?.bump(ts, 'typed');
  }

  private upsert(item: TimelineItem) {
    if (!this.opts.retain) return;
    const i = this.index.get(item.id);
    if (i == null) {
      item.seq = this.items.length;
      this.index.set(item.id, this.items.length);
      this.items.push(item);
    } else {
      item.seq = i;
      this.items[i] = item;
    }
    this.dirty.add(item.id);
  }

  private get(id: string): TimelineItem | undefined {
    const i = this.index.get(id);
    return i == null ? undefined : this.items[i];
  }

  private showNumberedQuestion() {
    const asking = this.asking;
    const reply = this.open?.kind === 'assistant' ? this.get(this.open.id) : undefined;
    if (!asking || reply?.kind !== 'assistant') return;
    const { question, options } = asking.question;
    const fallback = [question, ...options.map(({ label }, index) => `- [${index + 1}] ${label}`)].join('\n');
    // Match the CLI's own numbered fallback exactly. Other replies keep their text and formatting.
    if (reply.text.replace(/\r\n/g, '\n').trim() !== fallback.replace(/\r\n/g, '\n').trim()) return;
    this.upsert({ ...reply, numberedQuestion: asking.question });
    this.openNumberedQuestion = reply.id;
  }

  private closeNumberedQuestion(text: string) {
    if (!this.openNumberedQuestion) return;
    const reply = this.get(this.openNumberedQuestion);
    this.openNumberedQuestion = undefined;
    if (reply?.kind !== 'assistant' || !reply.numberedQuestion) return;
    const question = reply.numberedQuestion;
    const pick = text.trim();
    const answer = /^[1-9]\d*$/.test(pick) ? question.options[Number(pick) - 1]?.label : undefined;
    this.upsert({ ...reply, numberedQuestion: { ...question, closed: true, ...(answer ? { answer } : {}) } });
  }

  /**
   * Antigravity CLI's quota notice at the end of a reply shows as the limit's error, as an agent's limit does, not as its words:
   * the reply keeps what came before it (a reply that was only the notice becomes the error), and what comes after starts anew.
   */
  private limitNotice(id: string, ts?: number) {
    const it = this.get(id);
    if (it?.kind !== 'assistant') return;
    const cut = agyLimitNotice(it.text);
    if (!cut) return;
    const error = { kind: 'system' as const, seq: 0, ts, level: 'error' as const, text: firstLine(cut.notice, 300), detail: cut.notice };
    if (cut.before) {
      this.upsert({ ...it, text: cut.before });
      this.upsert({ ...error, id: `${id}:limit` });
    } else this.upsert({ ...error, id });
    this.open = null;
  }

  private chunk(kind: Chunk['kind'], text: string | undefined, ts?: number) {
    if (!this.opts.collectChunks || !text) return;
    const t = text.trim();
    if (t) this.chunks.push({ kind, ts, text: t.length > 4000 ? t.slice(0, 4000) : t });
  }

  feed(line: string) {
    if (line.length < 2) return;
    let m: Json;
    try {
      m = JSON.parse(line);
    } catch {
      return;
    }
    const ts = typeof m.ts === 'number' ? m.ts : undefined;
    if (ts) {
      if (!this.summary.createdAt || ts < this.summary.createdAt) this.summary.createdAt = ts;
      if (!this.summary.updatedAt || ts > this.summary.updatedAt) this.summary.updatedAt = ts;
    }
    switch (m.t) {
      case 'meta':
        this.summary.acpAgent = m.agent;
        this.summary.acpName = m.name;
        this.summary.cwd = m.cwd ?? this.summary.cwd;
        this.summary.source = 'acp';
        if (m.acpSession) this.summary.acpSession = this.acpSession = String(m.acpSession);
        if (m.model) this.summary.model = m.model;
        break;
      case 'session':
        if (m.acpSession) this.summary.acpSession = this.acpSession = String(m.acpSession);
        break;
      case 'title':
        if (m.title) this.summary.customTitle = String(m.title);
        break;
      case 'model':
        if (m.model) this.summary.model = String(m.model);
        break;
      case 'note':
        this.open = null;
        if (m.text) this.upsert({ kind: 'system', id: `note${this.seq++}`, seq: 0, ts, level: 'info', text: String(m.text) });
        break;
      case 'goal':
        this.open = null;
        this.goal = m.goal && typeof m.goal.objective === 'string' ? (m.goal as GoalInfo) : null;
        this.goalStep = typeof m.step === 'string' ? m.step : null;
        if (m.note?.text)
          this.upsert({ kind: 'system', id: `goal${this.seq++}`, seq: 0, ts, level: m.note.level === 'warn' ? 'warn' : 'info', text: String(m.note.text), detail: m.note.detail ? String(m.note.detail) : undefined });
        break;
      case 'prompt': {
        // What the app added for the agent alone (<system-reminder>) is not the user's.
        const said = stripWrappers(String(m.text ?? '')).text;
        // A conversation carried over from another agent: the request is what follows its context.
        const ho = splitHandoff(said);
        const text = ho ? ho.request : said;
        this.closeNumberedQuestion(text);
        this.asking = undefined;
        const id = String(m.id ?? `u${this.seq++}`);
        this.open = null;
        this.lastPromptText = text;
        // A message that joined the running turn (a person's follow-up, or a Hydor subagent's news) stays part of it,
        // under its id, where Custom too cuts its conversation from here (forks, "Edit from here").
        if (m.joined && this.turn) {
          this.turn = { ...this.turn, id };
          if (!isChildNews(text)) {
            this.stats.userMessages++;
            this.act?.bump(ts, 'prompts');
            this.countTyped(text, ts);
            if (!this.summary.firstPrompt && text) this.summary.firstPrompt = firstLine(text, 300);
            if (text) this.summary.lastPrompt = firstLine(text, 300);
          }
          this.chunk('user', text, ts);
          this.upsert({ kind: 'user', id, seq: 0, ts, text, images: m.images || undefined, turn: id, meta: 'queued' });
          break;
        }
        this.turn = { id, start: ts ?? Date.now(), tools: 0 };
        this.turnBase = this.spent();
        if (this.goalStep !== null && text === this.goalStep) {
          // The goal loop's next step: the note before it shows it; the turn is the agent's.
          this.goalStep = null;
          break;
        }
        this.stats.userMessages++;
        this.act?.bump(ts, 'prompts');
        this.countTyped(text, ts);
        if (!this.summary.firstPrompt && text) this.summary.firstPrompt = firstLine(text, 300);
        if (text) this.summary.lastPrompt = firstLine(text, 300);
        this.chunk('user', text, ts);
        this.upsert({ kind: 'user', id, seq: 0, ts, text, images: m.images || undefined, turn: id, handoff: ho?.handoff });
        break;
      }
      case 'update':
        this.onUpdate(m.u ?? {}, ts);
        break;
      case 'end': {
        if (m.stopReason === 'end_turn') this.showNumberedQuestion();
        this.asking = undefined;
        this.open = null;
        this.lastPromptText = undefined;
        const t = this.turn;
        this.turn = null;
        if (m.used && typeof m.used === 'object') this.turnUsed(ts, m.used);
        this.stats.turns++;
        this.act?.bump(ts, 'turns');
        if (t && ts && ts > t.start) {
          this.stats.workMs = (this.stats.workMs ?? 0) + (ts - t.start);
          this.act?.span(t.start, ts);
        }
        const status = m.stopReason === 'cancelled' ? 'interrupted' : m.stopReason === 'end_turn' || m.stopReason === 'max_turn_requests' ? 'completed' : m.error ? 'failed' : 'completed';
        if (m.error) this.upsert({ kind: 'system', id: `err:${t?.id ?? this.seq++}`, seq: 0, ts, level: 'error', text: firstLine(String(m.error), 300), detail: String(m.error) });
        else if (m.stopReason && !['end_turn', 'cancelled'].includes(m.stopReason))
          this.upsert({ kind: 'system', id: `stop:${t?.id ?? this.seq++}`, seq: 0, ts, level: 'warn', text: STOP_TEXT[m.stopReason] ?? `Stopped (${m.stopReason})` });
        // What the turn's model calls used and cost, when the agent said.
        const now = this.spent();
        const base = this.turnBase;
        this.turnBase = null;
        const used = base && now.in + now.out + now.cached > base.in + base.out + base.cached;
        const tokens = used ? { input: now.in - base.in, output: now.out - base.out, cacheRead: now.cached - base.cached } : undefined;
        const costUsd = used && now.priced ? Math.max(0, now.usd - base.usd) || undefined : undefined;
        this.upsert({ kind: 'turn', id: `turn:${t?.id ?? this.seq++}`, seq: 0, ts, status, durationMs: t && ts ? ts - t.start : undefined, turn: t?.id, tokens, costUsd });
        break;
      }
    }
  }

  /** Prefer the content meant for display. Fall back to Antigravity's raw result when it stands alone. */
  private toolText(u: Json, category: ToolCategory): string {
    const text = acpText(u.content);
    if (text || this.summary.acpAgent !== 'antigravity') return text;
    if (category === 'command' && typeof u.rawOutput?.output === 'string') return u.rawOutput.output;
    return category === 'read' && typeof u.rawOutput === 'string' ? u.rawOutput : '';
  }

  private onUpdate(u: Json, ts?: number) {
    const turn = this.turn?.id;
    if (this.opts.retain && this.summary.acpAgent === 'antigravity' && (u.sessionUpdate === 'tool_call' || u.sessionUpdate === 'tool_call_update')) {
      if (u.status === 'pending' && u.name === 'ask_question' && typeof u.toolCallId === 'string') {
        const question = agyQuestion(u.rawInput);
        this.asking = question && { toolId: u.toolCallId, question };
      } else if (u.toolCallId === this.asking?.toolId && (u.status === 'completed' || u.status === 'failed')) {
        this.asking = undefined;
      }
    }
    switch (u.sessionUpdate) {
      case 'agent_message_chunk':
      case 'agent_thought_chunk': {
        const text = acpText(u.content);
        if (!text) return;
        const kind = u.sessionUpdate === 'agent_message_chunk' ? 'assistant' : 'thinking';
        if (this.open?.kind === kind) {
          const it = this.get(this.open.id) as (TimelineItem & { text: string }) | undefined;
          if (it) {
            this.upsert({ ...it, text: it.text + text } as TimelineItem);
            if (kind === 'assistant') {
              this.chunk('assistant', text, ts);
              this.limitNotice(this.open.id, ts);
            }
            return;
          }
        }
        // A message starts at its first word: Hermes puts blank lines before what it says after a tool call.
        const first = text.trimStart();
        if (!first) return;
        const id = `${kind === 'assistant' ? 'a' : 'th'}${this.seq++}`;
        this.open = { kind, id };
        if (kind === 'assistant') {
          this.stats.assistantMessages++;
          this.act?.bump(ts, 'messages');
          this.chunk('assistant', first, ts);
          // A Custom reply can be forked from: up to the end of its turn.
          this.upsert({ kind: 'assistant', id, seq: 0, ts, text: first, turn, entry: this.summary.acpAgent === 'console' ? turn : undefined });
          this.limitNotice(id, ts);
        } else this.upsert({ kind: 'thinking', id, seq: 0, ts, text: first, turn });
        return;
      }
      case 'user_message_chunk': {
        // Replayed history (session/load): the user's own words. Skip a live echo of a prompt we just recorded.
        const text = stripWrappers(withoutBriefing(acpText(u.content))).text;
        if (text && !(this.turn && this.lastPromptText && text.trim() === this.lastPromptText.trim())) {
          this.closeNumberedQuestion(text);
          this.upsert({ kind: 'user', id: `ur${this.seq++}`, seq: 0, ts, text });
        }
        this.open = null;
        return;
      }
      case 'tool_call': {
        this.open = null;
        const id = String(u.toolCallId ?? `t${this.seq++}`);
        const category = KIND[u.kind] ?? 'other';
        const files = acpDiffs(u.content);
        // The app's own tools by their full name, which lets their views show.
        const own = ownToolOf(u);
        const name = own ? `mcp__hydor__${own}` : String(u.kind ?? 'tool');
        const status = STATUS[u.status] ?? 'running';
        const said = answered(name, status, this.toolText(u, category) || terminalOutput(u));
        const out = clip(said.text, MAX_OUTPUT);
        const tool: ToolInfo = {
          name,
          category,
          title: own ? ownTitle(u, own) : String(u.title ?? u.kind ?? 'Tool'),
          status,
          ...(said.misfit ? { misfit: true } : {}),
          input: own ? asCalled(name, ownInput(u)) : u.rawInput,
          output: out.text || undefined,
          truncated: out.truncated || undefined,
          files: files.length ? files : undefined,
          subtitle: Array.isArray(u.locations) && u.locations[0]?.path ? String(u.locations[0].path) : undefined,
          auto: typeof u._meta?.auto === 'string' ? u._meta.auto : undefined,
        };
        if (this.summary.acpAgent === 'antigravity') agyTool(tool, u, this.summary.cwd);
        this.stats.toolCalls++;
        this.act?.bump(ts, 'toolCalls');
        if (category === 'command') {
          this.stats.commands++;
          this.act?.bump(ts, 'commands');
          this.chunk('command', tool.title, ts);
        }
        this.countFiles(files, ts);
        this.upsert({ kind: 'tool', id, seq: 0, ts, tool, turn });
        return;
      }
      case 'tool_call_update': {
        const id = String(u.toolCallId ?? '');
        const prev = this.get(id) as ToolItem | undefined;
        if (!prev) return;
        const files = u.content ? acpDiffs(u.content) : [];
        // Terminal output arrives in pieces to append (Zed's extension); other output replaces what was shown.
        const piece = terminalOutput(u);
        const own = ownToolOf(u);
        // Which tool call_tool calls is said where its arguments are, which an update may leave out.
        const named = own === CALL_TOOL ? undefined : own;
        const name = named ? `mcp__hydor__${named}` : prev.tool.name;
        const status = u.status ? (STATUS[u.status] ?? prev.tool.status) : prev.tool.status;
        // The answer may come before the word that it failed.
        const category = u.kind ? (KIND[u.kind] ?? prev.tool.category) : prev.tool.category;
        const said = answered(name, status, this.toolText(u, category) || (piece ? (prev.tool.output ?? '') + piece : '') || (status === 'error' ? (prev.tool.output ?? '') : ''));
        const out = said.text ? clip(said.text, MAX_OUTPUT) : null;
        const tool: ToolInfo = {
          ...prev.tool,
          name,
          title: named ? ownTitle(u, named) : u.title && !own ? String(u.title) : prev.tool.title,
          status,
          ...(said.misfit ? { misfit: true } : {}),
          output: out ? out.text || undefined : prev.tool.output,
          truncated: out ? out.truncated || undefined : prev.tool.truncated,
          files: files.length ? files : prev.tool.files,
          input: own && u.rawInput ? asCalled(name, ownInput(u)) : (u.rawInput ?? prev.tool.input),
          category,
          auto: typeof u._meta?.auto === 'string' ? u._meta.auto : prev.tool.auto,
        };
        if (this.summary.acpAgent === 'antigravity') {
          agyTool(tool, u, this.summary.cwd, prev.tool);
          if (tool.durationMs == null && prev.ts && ts && ts >= prev.ts && (status === 'ok' || status === 'error')) tool.durationMs = ts - prev.ts;
        }
        if (files.length && !prev.tool.files) this.countFiles(files, prev.ts);
        this.upsert({ ...prev, tool });
        return;
      }
      case 'plan': {
        this.open = null;
        const todos: TodoEntry[] = (Array.isArray(u.entries) ? u.entries : []).map((e: Json) => ({ text: String(e.content ?? ''), status: String(e.status ?? 'pending') }));
        // One plan per turn, updated in place as the agent works through it.
        const id = `plan:${turn ?? this.seq++}`;
        this.upsert({ kind: 'tool', id, seq: 0, ts, tool: { name: 'plan', category: 'todo', title: 'Plan', status: 'ok', todos }, turn });
        return;
      }
      case 'usage_update': {
        const n = u._meta?.hydor ?? u._meta?.naget ?? {};
        const prev = this.spend.get(this.acpSession) ?? { in: 0, out: 0, cached: 0, usd: 0, priced: false };
        const count = (v: unknown, was: number) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : was);
        const cost = typeof u.cost?.amount === 'number' && Number.isFinite(u.cost.amount) && (u.cost.currency ?? 'USD') === 'USD' ? u.cost.amount : undefined;
        const cur: Spend = { in: count(n.tokensIn, prev.in), out: count(n.tokensOut, prev.out), cached: count(n.tokensCached, prev.cached), usd: cost ?? prev.usd, priced: cost !== undefined || prev.priced };
        this.act?.bump(ts, 'tokensIn', Math.max(0, cur.in - prev.in));
        this.act?.bump(ts, 'tokensOut', Math.max(0, cur.out - prev.out));
        this.act?.bump(ts, 'tokensCached', Math.max(0, cur.cached - prev.cached));
        this.spend.set(this.acpSession, cur);
        this.totals();
        if (typeof n.model === 'string' && n.model) this.summary.model = n.model;
        return;
      }
      case 'current_mode_update':
        if (u.currentModeId) this.upsert({ kind: 'system', id: `mode${this.seq++}`, seq: 0, ts, level: 'info', text: `Mode: ${u.currentModeId}` });
        return;
    }
  }

  /** Adds what a turn used, as its agent said when it ended. */
  private turnUsed(ts: number | undefined, u: Json) {
    const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : 0);
    const prev = this.spend.get(this.acpSession) ?? { in: 0, out: 0, cached: 0, usd: 0, priced: false };
    this.act?.bump(ts, 'tokensIn', num(u.in));
    this.act?.bump(ts, 'tokensOut', num(u.out));
    this.act?.bump(ts, 'tokensCached', num(u.cached));
    this.spend.set(this.acpSession, { in: prev.in + num(u.in), out: prev.out + num(u.out), cached: prev.cached + num(u.cached), usd: prev.usd + num(u.usd), priced: prev.priced || num(u.usd) > 0 });
    this.totals();
  }

  /** The session's totals, from those of its ACP sessions. */
  private totals() {
    const all = this.spent();
    this.stats.tokensIn = all.in;
    this.stats.tokensOut = all.out;
    this.stats.tokensCached = all.cached;
    this.stats.costUsd = all.priced ? all.usd : undefined;
  }

  /** The totals of every ACP session in this transcript. */
  private spent(): Spend {
    const t: Spend = { in: 0, out: 0, cached: 0, usd: 0, priced: false };
    for (const v of this.spend.values()) {
      t.in += v.in;
      t.out += v.out;
      t.cached += v.cached;
      t.usd += v.usd;
      t.priced ||= v.priced;
    }
    return t;
  }

  private countFiles(files: FileChange[], ts?: number) {
    if (!files.length) return;
    this.stats.filesChanged += files.length;
    for (const f of files) {
      this.stats.linesAdded += f.added;
      this.stats.linesRemoved += f.removed;
    }
    this.act?.files(ts, files);
  }
}

const STOP_TEXT: Record<string, string> = {
  max_tokens: 'Stopped: the reply reached its length limit',
  refusal: 'The agent declined to go on',
};
