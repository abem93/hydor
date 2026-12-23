// Types shared by the server and the web client.
import type { ScheduledMessage } from './automations.ts';
import type { CheckKind } from './checks.ts';
import type { Doing, DoingAlert, DoingStep, Need, SessionWork } from './doing.ts';
import type { SessionExtra, SessionNote } from './features.ts';
import type { SessionState } from './session-dependencies.ts';
import type { ApprovalForm } from './forms.ts';
import type { GoalStatus } from './goals.ts';
import type { QuickAnswer } from './inbox.ts';
import type { NotifyState } from './notify-level.ts';
import type { AppTheme } from './themes.ts';
import type { SignatureCard } from './signatures.ts';
import type { ProgramStatus } from './programs.ts';
import type { WebAppChoose, WebKinds } from './webapps.ts';
import type { RuleCall, RuleOffer, RuleRef } from './rules.ts';

/** Claude Code, Codex, or an agent that speaks the Agent Client Protocol (Gemini CLI, OpenCode…). */
export type Agent = 'claude' | 'codex' | 'acp';

/**
 * A program whose sign-ins the app manages as accounts (Settings → Agents → Accounts): Claude Code, Codex, Grok Build and
 * Antigravity CLI (the last two ACP agents, the `grok` and `agy` programs: shared/account-agents.ts tells them apart).
 */
export type AccountAgent = 'claude' | 'codex' | 'grok' | 'antigravity';

/** An ACP agent the app can start (Settings → More agents). */
export interface AcpAgentDef {
  id: string;
  name: string;
  command: string;
  args: string[];
  env?: Record<string, string>;
  /** How to install it (presets). */
  hint?: string;
  /** Console, the app's own agent: always there, not removable. */
  builtin?: boolean;
}

export type ItemStatus = 'pending' | 'running' | 'ok' | 'error' | 'declined' | 'interrupted' | 'waiting';

export interface FileChange {
  path: string;
  op: 'edit' | 'create' | 'write' | 'delete' | 'move';
  movePath?: string;
  added: number;
  removed: number;
  /** Unified-diff hunks (no file headers). */
  diff?: string;
  diffTruncated?: boolean;
}

export interface TodoEntry {
  text: string;
  status: 'pending' | 'in_progress' | 'completed' | string;
}

export interface QuestionOption {
  label: string;
  description?: string;
}

export interface Question {
  id: string;
  header?: string;
  question: string;
  multiSelect?: boolean;
  options: QuestionOption[];
  allowOther?: boolean;
}

export interface ApprovalOption {
  id: string;
  label: string;
  style?: 'primary' | 'danger' | 'default';
}

export interface ApprovalRequest {
  id: string;
  /** What is being approved, shown as the card title. */
  title: string;
  detail?: string;
  /** The tool_use / item this approval belongs to, when known. */
  itemId?: string;
  /** The agent's own words on what the request is for (a command's description, Codex's reason): a plain view shows them, with the request behind a button. */
  say?: string;
  kind: 'tool' | 'command' | 'file' | 'permissions' | 'question' | 'plan' | 'other';
  options: ApprovalOption[];
  questions?: Question[];
  /** A form to fill in (an MCP server asks, mid-call): its fields, answered with the "accept" option. */
  form?: ApprovalForm;
  /** Asked by a connected app rather than the agent: its name. */
  from?: string;
  /** The detail is plain words in Markdown (a change to the app, ask_form's message), not a command's output. */
  prose?: boolean;
  /** A command card whose long lines wrap: it says something at their end that must be read (what a run may cost). */
  wrap?: boolean;
  /**
   * One of the user's apps an agent runs for them (use_app), asking for what the request left out: the card shows
   * as the app (its icon and name), with what the request said already; its form's fields are the questions left.
   */
  app?: {
    id: string;
    name: string;
    icon: string;
    color: string;
    given: { label: string; value: string }[];
    /** Keys it needs that the vault does not have yet: the card saves them there (POST /api/apps/:id/secrets) before it answers. */
    secrets?: { name: string; label: string; help?: string; url?: string }[];
    /** The card asks whether to run the app at all (the user has not chosen to always run it), not only for what the request left out. */
    approve?: boolean;
    /** What the app does: its description. */
    about?: string;
    /** Its steps in order: each step's title and its kind (the step's `do`). */
    steps?: { title: string; kind: string }[];
    /** Its latest finished run on this computer: how long it took (ms) and what it cost. */
    lastRun?: { ms: number; usd?: number };
    /** Its page in the app: `/apps/<slug>` for the user's own, `/apps/t/<template id>` for a ready-made one. */
    link?: string;
  };
  /**
   * A signature: a pad to draw one an agent asked for (kept by the card itself, POST /api/signatures, before it answers
   * with the saved one's id alone), or where an agent would place one, to allow or deny.
   */
  signature?: SignatureCard;
  /**
   * Real options for the maker of a web app to pick from (the webapp_choose tool): designs to compare, or one of a few.
   * Answered with "accept" and form.answer, the answer as JSON (ChooseAnswer in shared/webapps.ts).
   */
  choose?: WebAppChoose;
  /**
   * The kinds of web app to pick from (the webapp_kinds tool): the same cards as the Apps page's "What do you want to make?". Answered
   * with "accept" and form.kind: the idea's id, or "other".
   */
  kinds?: WebKinds & { suggest?: string[] };
  /**
   * What a change would be given, as labels and values (a function's inputs, read from its input schema), with the input as it was sent
   * (`raw`) for whoever wants to read that form.
   */
  facts?: { label: string; value: string; long?: boolean }[];
  raw?: string;
  /**
   * The question a new session in a project with no wiki memory asks first (build it, then start the agent), and, once
   * answered, the build's progress: answered by its own options (build, start, never, now, stop, retry).
   */
  memory?: MemoryAsk;
  /** A rule of the person's asks first about this step (Settings → Capabilities → Rules): its words and layer; `unsure`, it may apply. */
  rule?: RuleRef & { unsure?: boolean };
  /** What the step does as the rules read it: counted when the person allows it, for the offer to make it a rule. */
  calls?: RuleCall[];
  /** The person has allowed this kind of step three times: the Allow rule the card offers to make. */
  offer?: RuleOffer;
  createdAt: number;
}

/** What the card of "Build the project's memory first?" shows (server/wiki/ask.ts). */
export interface MemoryAsk {
  /** asking: the question; building: its progress, the agent not started yet; failed: the build ended before the essentials were read. */
  state: 'asking' | 'building' | 'failed';
  /** The project's id and name. */
  project: string;
  name: string;
  /** What it will read: counts, and the files found (README.md, docs/…). */
  counts: { sessions: number; commits: number; documents: number; notes: number; files: string[] };
  /** About how many minutes until the agent starts, and what the helper model costs (priced: its dollars; else it uses the plan). */
  minutes: number;
  helper: { label: string; priced: boolean; usd?: number };
  error?: string;
  /** state failed: the agent could not be started for the message (it ended before it had one), not the build. */
  startFailed?: true;
}

export type ToolCategory =
  | 'command'
  | 'edit'
  | 'read'
  | 'search'
  | 'web'
  | 'task'
  | 'todo'
  | 'mcp'
  | 'question'
  | 'plan'
  | 'message'
  | 'other';

export interface ToolInfo {
  /** Raw tool name, e.g. Bash, Edit, exec_command, apply_patch, mcp__server__tool. */
  name: string;
  category: ToolCategory;
  /** One-line summary: the command, the path, the query. */
  title: string;
  subtitle?: string;
  /** What the step is for, in the agent's own words (Claude's command descriptions). */
  label?: string;
  status: ItemStatus;
  input?: unknown;
  output?: string;
  /** Full output size in bytes when `output` was shortened. */
  outputBytes?: number;
  truncated?: boolean;
  exitCode?: number | null;
  durationMs?: number;
  background?: boolean;
  taskId?: string;
  cwd?: string;
  files?: FileChange[];
  todos?: TodoEntry[];
  questions?: Question[];
  answers?: Record<string, string>;
  agentId?: string;
  error?: string;
  /** A call of one of the app's own tools whose arguments it could not use (server/agent/calls.ts): the agent was told what it takes and nothing was done, so it is only ever a step of the work. */
  misfit?: boolean;
  /** The agent's own guard refused the command (auto-mode classifier / built-in safety check): the reason it gave. */
  blocked?: string;
  /** Custom's Auto mode decided this step without asking: "Auto: routine command", or why it stopped it. */
  auto?: string;
  /** Live-only: output streamed while running. */
  liveOutput?: string;
  /** Live-only: the agent asked for this step but it waits its turn, behind a step the agent runs on its own. */
  queued?: boolean;
  /** Live-only: when the step really started (ms since 1970), when that was later than the agent asked for it. */
  startedAt?: number;
  /** The call started a subagent of the session's own program (Claude Code's Agent tool, Codex's spawn_agent). */
  subagent?: ToolSubagent;
}

/**
 * A subagent the session's own program ran (a "Claude Code subagent", a "Codex subagent"), as the call that started it
 * and the transcript after it tell. It shows as a Hydor subagent does: a card under its turn, a row in the work tray,
 * folded under its lead in the sidebar, its own conversation (read from its own transcript) when opened.
 */
export interface ToolSubagent {
  /** Its own conversation's key, once its id is known: claude:agent-<agent id>, codex:<thread id>. */
  key?: string;
  /** Its id with its program: Claude Code's agent id (also its task's id), Codex's thread id. */
  id?: string;
  /** What it was asked to do, in a few words: the call's description (Claude Code), its task's name (Codex). */
  title: string;
  /** Its kind among its program's agents: "Explore", "general-purpose", a Codex role or nickname. */
  type?: string;
  /** The model it runs on, when the call or its result says ("sonnet", "claude-sonnet-5-5"). */
  model?: string;
  /** It works while its lead goes on (in the background); otherwise its lead waits for its reply. */
  background?: boolean;
  /** How it stands as the transcript tells: running until its reply, its end or its stop is written there. */
  state: 'running' | 'done' | 'failed' | 'stopped';
  /** When the transcript says it ended (ms since 1970). */
  endedAt?: number;
}

/**
 * A subagent of the session's own program ended a stretch of work and its lead heard of it (Claude Code's task
 * notification, Codex's subagent activity): shown as a Hydor subagent's reply is, "Reply from …".
 */
export interface SubagentReply {
  /** Its own conversation's key: claude:agent-<agent id>, codex:<thread id>. */
  key?: string;
  /** Its id with its program (Claude Code's agent and task id, Codex's thread id). */
  id: string;
  title: string;
  type?: string;
  ended: 'replied' | 'stopped' | 'failed';
  /** What it wrote back, clipped; empty when the transcript does not carry it (Codex): its own conversation has it. */
  text: string;
  /** Why it stopped or failed, when that is said. */
  why?: string;
}

interface BaseItem {
  id: string;
  seq: number;
  ts?: number;
  turn?: string;
}

export type UserItem = BaseItem & {
  kind: 'user';
  text: string;
  images?: number;
  /** queued: typed while the agent was busy; slash: a slash command; note: injected by the harness. */
  meta?: 'queued' | 'slash' | 'note' | 'command-output' | 'held';
  /** Set when the text is a message delivered from another Claude session (on the user's behalf). */
  peer?: PeerFrom;
  /** The message opened with a conversation carried over from another agent's session; `text` is the request after it. */
  handoff?: HandoffInfo;
  /** Byte offset of the transcript line that holds the message's images (they are read from there to show). */
  imageAt?: number;
  /** Page-only: a message this page is sending, shown until the session's own copy takes its place (web/src/lib/outgoing.ts). */
  sending?: boolean;
};

/** A conversation carried over from a session of another agent (see server/handoff.ts). */
export interface HandoffInfo {
  agent: Agent;
  /** The ACP agent's display name (Custom, Antigravity CLI, Grok Build…), when `agent` is 'acp'. */
  acpName?: string;
  key?: string;
  title?: string;
  /** Messages carried over, and those left out to fit. */
  messages: number;
  omitted: number;
  context: string;
}

/** Who an incoming cross-session message came from. */
export interface PeerFrom {
  name?: string;
  mode?: string;
  address?: string;
  /** A Hydor session's key, when one of its agents sent it (message_session): the page links to it. */
  key?: string;
  /** The id the app gave the message (shared/peer-marks.ts), for the mark under it and a link to it from the answer's mark. */
  messageId?: string;
  /** The person's own message, addressed to this session from another with & (shared/mentions.ts): shown as from them, in that session. */
  copy?: true;
}
/** `entry`: the agent-specific transcript or turn identifier used as a fork boundary. */
export type AssistantItem = BaseItem & {
  kind: 'assistant';
  text: string;
  phase?: string;
  streaming?: boolean;
  entry?: string;
  /** A native question whose choice is sent as its number in the next message. */
  numberedQuestion?: Question & { closed?: true; answer?: string };
};
export type ThinkingItem = BaseItem & { kind: 'thinking'; text: string; durationMs?: number; streaming?: boolean };
export type ToolItem = BaseItem & { kind: 'tool'; tool: ToolInfo };
export type SystemItem = BaseItem & {
  kind: 'system';
  level: 'info' | 'warn' | 'error';
  text: string;
  detail?: string;
  /** A cross-session notice (a peer went idle, or a message was/wasn't delivered). */
  peer?: boolean;
  /** The notice is a subagent of the session's own program coming back to its lead: shown as a subagent's reply. */
  subagent?: SubagentReply;
};
export type TurnItem = BaseItem & {
  kind: 'turn';
  status: 'completed' | 'interrupted' | 'failed' | string;
  durationMs?: number;
  /** The model's own time in it: from the prompt and each step's result to its next reply (Claude Code). */
  modelMs?: number;
  /** From the prompt to the first reply or step (Claude Code). */
  firstMs?: number;
  tokens?: TokenUsage;
  costUsd?: number;
  model?: string;
};

export type TimelineItem = UserItem | AssistantItem | ThinkingItem | ToolItem | SystemItem | TurnItem;

export interface TokenUsage {
  /** Read fresh, with those written to the cache (cacheWrite) among them. */
  input: number;
  output: number;
  cacheRead?: number;
  /** Of input, those written to the provider's cache. */
  cacheWrite?: number;
  reasoning?: number;
}

export interface SessionStats {
  userMessages: number;
  assistantMessages: number;
  toolCalls: number;
  commands: number;
  backgroundCommands: number;
  filesChanged: number;
  linesAdded: number;
  linesRemoved: number;
  turns: number;
  tokensIn: number;
  tokensOut: number;
  tokensCached: number;
  /** Claude Code: the highest total its `cost-state` lines have given so far (they can go down). */
  costUsd?: number;
  /** Claude Code: the tokens counted (tokensIn, tokensCached, tokensOut) when that highest total was set; what came after is not in it yet. */
  costTokens?: { tokensIn: number; tokensCached: number; tokensOut: number };
  /** Claude Code: when that highest total was saved (ms; the last timestamp in the transcript before its line). Unset: unknown. */
  costAt?: number;
  /** Active generation time (ms): summed TTFT+decode per assistant reply, excluding tool runs and idle. Output throughput = tokensOut / genMs. */
  genMs?: number;
  /** Time spent working (ms): the finished turns' lengths added up, each from its message to the agent's last step. */
  workMs?: number;
}

export interface BackgroundTask {
  id: string;
  description: string;
  kind?: string;
  status: 'running' | 'completed' | 'failed' | 'stopped' | string;
  startedAt?: number;
  /** When it was seen to end (not set while it runs). */
  endedAt?: number;
  toolUseId?: string;
}

/** One step of a background agent: a tool it ran, or something it said. */
export interface TaskLogEntry {
  ts?: number;
  tool?: string;
  text: string;
  failed?: boolean;
}

/** The latest output of a background task. */
export interface TaskLog {
  /** output: a command's or monitor's stdout and stderr; agent: what the agent did. */
  kind: 'output' | 'agent';
  text?: string;
  entries?: TaskLogEntry[];
  /** Size of the whole output; `text` is its end when `truncated`. */
  size?: number;
  truncated?: boolean;
  updatedAt: number;
}

export type LiveStatus = 'starting' | 'idle' | 'working' | 'waiting' | 'stopping' | 'exited' | 'error';

/**
 * The parts of what an agent sends its model, for the breakdown of its context (Custom's): its own rules, the
 * project's instructions, memory, what the app's features say, skills, the tools, and the conversation.
 */
export const CONTEXT_PARTS = ['instructions', 'project', 'memory', 'features', 'skills', 'tools', 'conversation'] as const;
export type ContextPart = (typeof CONTEXT_PARTS)[number];

export interface LiveState {
  status: LiveStatus;
  startedAt: number;
  pid?: number;
  model?: string;
  effort?: string;
  mode?: string;
  turnStartedAt?: number;
  pendingApprovals: number;
  error?: string;
  contextTokens?: number;
  contextWindow?: number;
  /** Where the context in use goes, in tokens by part (Custom says so): estimated from the text, scaled to the model's own count. */
  contextParts?: Partial<Record<ContextPart, number>>;
  backgroundTasks?: BackgroundTask[];
  /**
   * How many commands the agent started are still running (Codex: its command items started and not completed). Codex
   * keeps a command of a turn that was interrupted running until it ends by itself, so this can stay above zero after the
   * turn; the goal loop waits on it (server/goals). Not set for Claude Code and Custom, which stop their own foreground
   * commands when a turn is interrupted (their background ones are background tasks).
   */
  openCommands?: number;
  /** Background tasks that ended in this run of the session (done, failed or stopped), newest first, a few: the work tray lists them under the running ones. */
  endedTasks?: BackgroundTask[];
  /** Output decode speed of the last reply, tokens/sec (Claude: measured from the stream; Codex: per turn). */
  tokPerSec?: number;
  /** Prompt cache (Claude): when the last request refreshed the cache, and its TTL, so the UI can count down to expiry. */
  cacheAt?: number;
  cacheTtlMs?: number;
  /** The goal the agent is working towards, while one is set (`/goal`). */
  goal?: GoalInfo;
  /** A new session in a project with no wiki memory first asks to build it (asking, failed: it needs you) and waits for it (building): the agent has not got its first message yet. */
  memory?: 'asking' | 'building' | 'failed';
  /**
   * What an ACP agent said it can do when it started (agentCapabilities): whether it takes pictures with a message, can reopen
   * an earlier session, and takes the app's tools by address (else through a bridge). Agent checks read it to tell a program
   * that cannot from one that failed (server/agentchecks).
   */
  offers?: { images: boolean; reopen: boolean; toolsByAddress: boolean };
  /** While a turn runs: what the session is doing now, from its running step (shared/doing.ts), held a moment so the list does not flicker. */
  doing?: Doing;
  /** While it waits for you: what for (the first open card). */
  need?: Need;
  /** A running command that went quiet, or one that keeps failing: the turn may be stuck (it is still working, not waiting). */
  alert?: DoingAlert;
}

/** A session running in another client (VS Code, a terminal), detected on this machine. */
export interface ExternalState {
  status: 'working' | 'waiting' | 'idle';
  /** Where it runs: "VS Code", "terminal", … */
  client: string;
  pid: number;
  detail?: string;
  since?: number;
  /** When its process started: tasks from an earlier run of the session died with that run. */
  startedAt?: number;
  /** Background commands, agents and monitors still running (from the transcript). */
  backgroundTasks?: BackgroundTask[];
}

export interface SessionSummary {
  /** Current work, including a Hydor dependency or a reason a person needs to act. */
  workState?: SessionState;
  key: string;
  agent: Agent;
  id: string;
  title: string;
  /** Settings beyond the agent's own: memory on or off, its assistant, a spending cap… */
  extra?: SessionExtra;
  /** Manual position in its sidebar group (Active, Pinned), set by drag and drop; unset ones sort first. */
  order?: number;
  external?: ExternalState | null;
  firstPrompt?: string;
  lastPrompt?: string;
  cwd?: string;
  gitBranch?: string;
  model?: string;
  source?: string;
  createdAt?: number;
  updatedAt?: number;
  sizeBytes?: number;
  stats: SessionStats;
  live?: LiveState | null;
  /**
   * How many of its child sessions are running (starting, working or waiting for you, or kept working by background tasks
   * or helpers of their own). Set even when the session's own process has stopped between turns: it is not done while they run.
   */
  helpers?: number;
  /**
   * Work it left running in the Jobs section that is not one of its own background tasks: `job` commands it started that
   * are queued or running (detached, adopted, or outliving its agent's process), and runs of Experiments it started that
   * wait or run. It is not done while they run either.
   */
  jobs?: number;
  /** The jobs and runs it has going, for the list's line: how many, how far the last to end is, a run's metric. */
  work?: SessionWork;
  /** The step of its plan it is working on, while a turn runs (for the list's hover). */
  step?: DoingStep;
  archived?: boolean;
  pinned?: boolean;
  createdByApp?: boolean;
  /** Settings last used from this app for the session. */
  prefs?: SessionPrefs;
  /** The conversation moved here from that session, or moved on from here to it (another agent). */
  handoffFrom?: string;
  handoffTo?: string;
  /** A fork of that session (Codex forks show only what came after; the rest is there). */
  forkFrom?: string;
  /** That session's title, as a page's list of sessions leaves it out once it is archived. */
  forkFromTitle?: string;
  /** When a turn last finished, and when the session was last looked at: newer `doneAt` means unread. */
  doneAt?: number;
  seenAt?: number;
  /**
   * When its latest turn ended, however it ended (failed or quick ones too, which `doneAt` leaves out): looking at the
   * session after that marks it seen, so the start page's "While you were away" does not list it.
   */
  endedAt?: number;
  /** A message is on its way to the agent, possibly already off the queue but still starting the next turn. */
  delivering?: boolean;
  /** Messages waiting for the running turn to end; `queueHeld` after you stopped the agent (or a restart). */
  queue?: QueuedMessage[];
  queueHeld?: boolean;
  /** Messages the person set to send later (Send later in the message box), soonest first. */
  scheduled?: ScheduledMessage[];
  /** Out of the list until then (it comes back by itself, or when it needs you). */
  snoozedUntil?: number;
  /** Its notifications are on Only when it needs me or on None, by its own choice or its project's (shared/notify-level.ts); absent: All. */
  notify?: NotifyState;
  /** The session works in a worktree of its own, on its own branch. */
  worktree?: WorktreeInfo;
  /** The pull request made from the session's branch. */
  pr?: PullRequestInfo;
  /** A goal the agent keeps working towards across turns (`/goal`). */
  goal?: GoalInfo;
  /** When "Resume at reset" will continue it (after a usage limit). */
  resumeAt?: number;
  /**
   * While it waits out a usage limit: another account with usage left that it does not move to by itself, kept for the
   * sessions that moved there just before (by name, and how many), so they have room to work.
   */
  limitKept?: { name: string; sessions: number };
  /** The added account it runs as (Settings → Accounts); missing for the program's own. */
  account?: string;
  /** Running on API credit for this program (Claude Code or Codex) after a plan limit. */
  apiCredit?: boolean;
  /** For an ACP session: which agent (its id in Settings → More agents) and its name. */
  acpAgent?: string;
  acpName?: string;
  /**
   * A subagent of its program's own (a Claude Code or Codex subagent) that ran inside that session, its lead: its
   * conversation is read from its own transcript, and it is never resumed or sent messages here. `live` is set (working)
   * while it runs.
   */
  subagentOf?: string;
  /** Claude Desktop's parent conversation, used only to group rows in the sidebar. */
  claudeDesktopParent?: string;
  /** Such a subagent's kind among its program's agents ("Explore", a Codex role or nickname). */
  subagentType?: string;
  /** How many subagents of its program's own the session ran (as indexed so far): they fold under it in the sidebar. */
  programSubagents?: number;
  /** What its latest turn left: files changed, checks run, where they stand in git (server/receipt). */
  receipt?: TurnReceipt;
}

/** What a check that ran in a turn said, as the receipt keeps it (shared/checks.ts has the whole result, with what failed). */
export interface CheckLite {
  kind: CheckKind;
  ok: boolean;
  passed?: number;
  failed?: number;
  errors?: number;
}

/**
 * What the session's latest turn left, read from what ran and from git, kept when the turn ends (server/receipt): the
 * files it changed, the last result of each check it ran after its last edit, and where its changes stand in git. The
 * sidebar tells it under "Done", and the conversation under the turn's reply.
 */
export interface TurnReceipt {
  /** When the turn ended. */
  at: number;
  /** New files it made, and files it changed that were there before. */
  made: number;
  changed: number;
  checks: CheckLite[];
  /** It edited files after the last check it ran (or after every one of them): no result is for what it left. */
  stale?: boolean;
  /** Only for a session in a git work tree whose turn changed files or ran `git commit`. */
  git?: {
    /** Of the files the turn changed, how many git still shows as changed. */
    uncommitted: number;
    /** Commits made while the turn ran. */
    commits: number;
    /** HEAD is on its upstream; unset when the branch has none (or git could not say). */
    pushed?: boolean;
  };
}

export interface WorktreeInfo {
  path: string;
  branch: string;
  /** The branch it was made from, and is compared and merged against. */
  base: string;
  /** The main checkout it belongs to. */
  repo: string;
}

export interface PullRequestInfo {
  provider: 'github' | 'gitea';
  url: string;
  number: number;
  title: string;
  state: 'open' | 'closed' | 'merged' | 'draft';
  /** Combined status of its checks, when the host reports them. */
  checks?: 'pending' | 'success' | 'failure';
  /** The repository on the host, "owner/name". */
  repo: string;
  updatedAt?: number;
  /** When it was opened, merged and closed without merging (ms), as its host says; the Activity page's pull request figures use them. */
  createdAt?: number;
  mergedAt?: number;
  closedAt?: number;
}

/** An account added for an agent, beside the CLI's own (Settings → Accounts). */
export interface AgentAccount {
  id: string;
  agent: AccountAgent;
  name: string;
}

export interface GoalInfo {
  objective: string;
  /** active: being worked on. paused: waiting for Resume (Codex). blocked, limited: stopped by the agent, a usage limit or its token budget (Codex). */
  status: 'active' | 'paused' | 'blocked' | 'limited';
  /** Times it was checked and found not met yet (Claude). */
  turns?: number;
  /** Why the last check found it not met (Claude). */
  reason?: string;
  tokensUsed?: number;
  tokenBudget?: number;
  /** Time spent on it, in seconds (Codex). */
  seconds?: number;
  /**
   * Set for a goal the app's own loop drives (shared/goals.ts): where it stands, for the sidebar and the goal bar before the
   * whole goal is loaded. round: the one in progress; rounds: the most it may take; holds of: checks holding where the files stand.
   */
  app?: { state: GoalStatus; round?: number; rounds: number; holds: number; of: number };
}

/** Scheduled tasks and their schedules live with the rest of the automations (shared/automations.ts). */
export type { ScheduledMessage, ScheduledTask, TaskSchedule } from './automations.ts';

export interface QueuedMessage {
  id: string;
  text: string;
  at: number;
  /** Handed to the agent already: it goes into the running turn at the agent's next step, and leaves the queue then. */
  joins?: boolean;
  images?: number;
  files?: number;
  /** What is attached, to show and to edit. */
  att?: QueuedAttachment[];
}

export interface QueuedAttachment {
  /** `img:<n>` or `file:<n>`: which one, to show it and to keep it when the message is edited. */
  ref: string;
  name: string;
  image: boolean;
}

/** A session finished, failed or needs you: shown on open pages and pushed to subscribed devices. */
export interface NotifyEvent {
  /** About this application rather than a session or agent. */
  system?: true;
  key: string;
  /** `study`: cards are waiting (server/study/remind.ts): not a session's notice, it is sent to phones and the desktop app only. */
  kind: 'done' | 'waiting' | 'failed' | 'study';
  title: string;
  body: string;
  agent: Agent;
  at: number;
  /** Set when the session is on another machine (Settings → Machines). */
  machine?: { id: string; name: string };
  /** Waiting on an approval that is a plain yes or no: a notification's Approve and Deny buttons answer it. */
  approval?: QuickAnswer;
  /** Where it opens, when that is not its session (a template's run, which may have none). */
  url?: string;
  /** Its title and body are the app's own words, not an agent's: a system notification translates them. */
  ownWords?: boolean;
  /** A watch of your own browsing fired: no agent's notice. */
  watch?: boolean;
  /**
   * Its session's or project's Notifications leave this one out (Only when it needs me, None): no push, desktop notice,
   * toast or chime, and the chat apps tell only the chat that runs the session (server/notify-level.ts).
   */
  quiet?: true;
}

/** Another machine running Hydor that this one uses (Settings → Machines); its token stays on the server. */
export interface MachineView {
  /** Its pages are /m/<id>/… */
  id: string;
  name: string;
  /**
   * How this server reaches it: by its address, over SSH, or `back`: it reaches this server itself (it uses this one) and
   * lets this one open it, through connections it opens here when asked (server/machines.ts, the back tunnel).
   */
  via: 'url' | 'ssh' | 'back';
  url?: string;
  /** SSH host (from ~/.ssh/config, or user@host) and the port Hydor listens on there. */
  ssh?: string;
  port?: number;
  /** For `back`: its ref among the machines that use this one ('c:' and its own id, as ClientView.ref). */
  client?: string;
  /** For a machine this one reaches (`url`, `ssh`): this machine lets it open this one (PUT /api/machines/:id/lend). */
  lends?: boolean;
  /**
   * For a machine this one reaches (`url`, `ssh`) that does not open this one yet: it asked to (**Ask to open it** in its own
   * Settings → Machines), when (ms). It waits for the answer here: `PUT /api/machines/:id/lend` { on: true } lets it,
   * `DELETE /api/machines/:id/ask` says not now. Gone once answered either way.
   */
  asks?: number;
  /** A cloud box Hydor started for a session (Settings → Cloud): removed with the box. */
  box?: { id: string; provider: string };
  status: MachineStatus;
}

/**
 * A machine that uses this one (this server is in its Settings → Machines, with an access token made here) and is
 * connected now. This server cannot reach it, but it listens on the socket it keeps open here, so a project can be sent
 * to it from this server's own pages: it runs the sending itself (shared/transfer.ts, isClientRef).
 */
export interface ClientView {
  /** How the hub names it: 'c:' and its own id (GET /api/machine there), or 'c:token-' and the token's id for an older Hydor that does not say. */
  ref: string;
  /** Its access token's name here (Settings → Machines → Access from other machines). */
  name: string;
  /** Its host name and Hydor version, as it says (missing from an older Hydor). */
  host?: string;
  version?: string;
  /** It takes projects sent from here (a Hydor that says so when it connects). */
  takes: boolean;
  /** When it connected. */
  since: number;
  /** It lets this machine open it (it is in Settings → Machines here as a `back` machine). */
  lends?: boolean;
  /** It can be asked from here to let this machine open it (a Hydor new enough to say so when it connects: `can` has 'ask'). */
  askable?: boolean;
  /**
   * This machine asked it to let this one open it (`POST /api/machines/clients/:id/ask`): when (ms), and when it answered Not
   * now, if it did. Gone once it lets this machine open it.
   */
  ask?: { at: number; notNow?: number };
  /** The machine in Settings → Machines here that is this same machine, when there is one: pages list it once, as that machine. */
  machine?: string;
}

export interface MachineStatus {
  state: 'connecting' | 'online' | 'offline';
  /** Its hostname and Hydor version, once reached. */
  host?: string;
  version?: string;
  /** Its own id (GET /api/machine there), once reached. */
  id?: string;
  error?: string;
  /** Sessions there that need you, and that are working. */
  waiting: number;
  working: number;
  /**
   * Sessions there that finished (or failed) since you last looked at that machine, and the newest of them (at most 5).
   * Missing from an older server.
   */
  finished?: number;
  news?: MachineNews[];
  since?: number;
  /** An update of it is running (the step, and how far it is, 0 to 1, when it says). */
  update?: { phase: string; share?: number };
  /** It went away while it was restarting into an update: it is expected back within a couple of minutes. */
  restarting?: boolean;
}

/** One session that finished on a machine since you last looked at it. */
export interface MachineNews {
  key: string;
  title: string;
  /** When it finished. */
  at: number;
  failed?: boolean;
}

/** What a machine's sessions come to, for the machine switcher (a machine's own status, and this server's for pages of another machine). */
export type MachineCounts = Pick<MachineStatus, 'waiting' | 'working' | 'finished' | 'news'>;

export interface SessionPrefs {
  model?: string;
  effort?: string;
  mode?: string;
  /** The account picked for new sessions: an added one's id, or OWN_ACCOUNT ('' or missing: Automatic). */
  account?: string;
}

/** An agent's model, effort and mode on the start page; null is the agent's own default. */
export interface StartRun {
  model?: string | null;
  effort?: string | null;
  mode?: string | null;
  /** The account picked: an added one's id, or OWN_ACCOUNT for the program's own ('': Automatic). */
  account?: string;
}

/**
 * What the start page had picked last, so it opens that way again: kept on the server, the same on
 * every device. Anything missing falls back to the start page's own defaults.
 */
export interface StartSettings {
  /** 'claude', 'codex' or 'acp:<id>'. */
  agent?: string;
  /** Each agent's last model, effort, mode and account, by the same names as `agent`. */
  runs?: Record<string, StartRun>;
  /** The assistant (General, Researcher…). */
  assistant?: string;
  /** The space picked last (its folder is `cwd`). */
  space?: string;
  /** A new task folder, or the folder in `cwd`. */
  task?: boolean;
  /** The folder picked last (also kept while a new task folder is the pick). */
  cwd?: string;
  /** A worktree of its own, when the folder is a git repository. */
  worktree?: boolean;
  /** false: without memory. */
  memory?: boolean;
  /** A spending cap in US dollars. */
  capUsd?: number;
  /** Confidential: local models only, nothing leaves this computer. */
  confidential?: boolean;
  /** false: no starters (examples, your apps, an automation) under the empty message box (Hide, or Settings → General). */
  starters?: boolean;
  /**
   * What was picked in each place, by its name (placeKey in shared/start.ts: a project, a new task folder or a
   * folder), so the start page opens that way there again; a place without one opens with the defaults.
   */
  places?: Record<string, StartPlace>;
}

/** The start page's picks in one place: as last used there. Missing fields are the defaults. */
export interface StartPlace {
  /** 'claude', 'codex' or 'acp:<id>'. */
  agent?: string;
  /** Each program's model, effort and mode there (the account is the same everywhere: StartSettings.runs). */
  runs?: Record<string, Omit<StartRun, 'account'>>;
  /** The agent (General, Researcher…) the session starts as. */
  assistant?: string;
  worktree?: boolean;
  /** false: without memory. */
  memory?: boolean;
  capUsd?: number;
  confidential?: boolean;
  /** When something was last picked or started there: the latest places are kept. */
  at: number;
}

/** Live additions layered over the persisted timeline. */
export interface LiveOverlay {
  /** Items not yet written to the transcript (streaming text, starting tools). */
  items: TimelineItem[];
  /** Patches for persisted items, keyed by item id. */
  patches: Record<string, Partial<ToolInfo>>;
  approvals: ApprovalRequest[];
}

export interface TimelinePage {
  items: TimelineItem[];
  total: number;
  start: number;
}

export interface SearchHit {
  key: string;
  agent: Agent;
  title: string;
  cwd?: string;
  updatedAt?: number;
  kind: string;
  /** Snippet with \u0001 … \u0002 around matches. */
  snippet: string;
  ts?: number;
}

export interface ModelOption {
  value: string;
  label: string;
  /** The concrete model id an alias maps to (Claude: opus -> claude-opus-5-5). */
  resolved?: string;
  description?: string;
  efforts: string[];
  defaultEffort?: string;
  isDefault?: boolean;
  /** Kept out of the model menus: only named, where a session runs on it or a pick of it is kept (Antigravity CLI's Orchestrators). */
  hidden?: boolean;
  /** Custom's: it runs on this computer or your private network, so a confidential session may use it. */
  local?: boolean;
  /** Custom's: how it is paid for and where it runs (a plan through Claude Code, Codex or Grok Build, this computer, or the cloud). */
  source?: ModelSource;
  /** Custom's: what it comes through, in a few words ("Claude Code", "Codex", "Grok Build", "OpenRouter", "Ollama", "vLLM", an endpoint's name). */
  via?: string;
  /** How many tokens of conversation the model takes, when its program says (Grok Build does). */
  contextLength?: number;
}

export interface ModeOption {
  value: string;
  label: string;
  description: string;
}

export interface AgentCatalog {
  models: ModelOption[];
  modes: ModeOption[];
  defaultMode: string;
  /** Slash commands and skills the agent takes as messages (Claude: from its initialize reply). */
  commands?: { name: string; description?: string; argumentHint?: string }[];
  /** Something to know when picking a mode here (Codex inside a container: no sandbox). */
  modeNote?: string;
  /** Why there are no models to pick: the agent did not start when asked, in its own words. */
  modelsError?: string;
}

export interface UsageWindow {
  id: string;
  label: string;
  usedPercent: number | null;
  resetsAt?: number | null;
  windowMinutes?: number | null;
  severity?: string;
  active?: boolean;
  detail?: string;
  /** The model family a limit of one model alone holds back ("fable" for Weekly · Fable only); none for one of the whole account. */
  model?: string;
}

export interface AgentUsage {
  agent: AccountAgent;
  ok: boolean;
  error?: string;
  /** The account is not signed in (`ok` is false then): there is no usage to read, and no session runs on it. */
  signedOut?: boolean;
  fetchedAt: number;
  account?: { email?: string; plan?: string; org?: string };
  windows: UsageWindow[];
  /** A plain line for when there are no windows to draw (Grok Build: "Usage limits are managed by your team."). */
  note?: string;
  /** The maker's page for verifying the account, which the program waits for before it works again (Antigravity CLI: Google's account check). */
  verifyUrl?: string;
  credits?: { balance?: string; unlimited?: boolean; hasCredits?: boolean } | null;
  /** Limit resets the account holds: Codex reset credits, Claude reset grants. */
  resetCredits?: { available: number; items: LimitReset[]; nextAvailableAt?: number; cooldownUntil?: number } | null;
  /** Set while the usage is used up: which limit, and when it lifts; `model` when it is a limit of that model family alone. */
  limited?: { label: string; resetsAt?: number | null; model?: string } | null;
  extra?: {
    enabled: boolean;
    monthlyLimit?: number | null;
    used?: number | null;
    utilization?: number | null;
    currency?: string | null;
    note?: string;
  } | null;
  breakdown?: { label: string; percent: number }[];
  daily?: { date: string; tokens: number }[];
  lifetimeTokens?: number;
}

/** One limit reset: using it clears the plan's usage limits now instead of waiting for them to lift. */
export interface LimitReset {
  id: string;
  title: string;
  detail?: string;
  expiresAt?: number;
  /** Uses left on it (a Claude grant can hold several). */
  left?: number;
  /** Some only work once a limit is hit. */
  usableNow: boolean;
  /** Why it cannot be used now. */
  note?: string;
  /** When the limit holding it back lifts. */
  usableAt?: number;
}

export interface LimitResetResult {
  ok: boolean;
  /** reset, nothing_to_reset, no_credit, already_used, cooldown, unavailable, error */
  outcome: string;
  message: string;
  usage: AgentUsage;
}

export interface AccountStatus {
  agent: AccountAgent;
  loggedIn: boolean;
  email?: string;
  plan?: string;
  method?: string;
  detail?: string;
  error?: string;
  /** Codex set to a model provider that asks for no OpenAI sign-in: it works signed out. */
  noSignInNeeded?: boolean;
  /** Grok Build or Antigravity CLI that is not set up here yet (no agent of it in Settings → More agents, no added account): signing in sets it up. */
  notSetUp?: boolean;
  /** Its program is not on this computer and comes from its maker's own installer, which signing in runs (Antigravity CLI). */
  install?: ProgramInstall;
}

/** An agent's program comes from its maker's own installer, which signing in runs when the program is not here. */
export interface ProgramInstall {
  /** What runs it, to run by hand on the computer Hydor runs on when it does not finish. */
  command: string;
  /** The maker's page on installing it. */
  url: string;
}

/**
 * An account the app needed and found signed out, when nothing else could do the work (no other account of the
 * program, and for background work none of Custom's models either): the prompt to sign in to it again, on every page
 * and in a session it stopped (server/signin.ts).
 */
export interface SignInNeed {
  agent: AccountAgent;
  /** An added account's id; none for the program's own sign-in. */
  account?: string;
  /** The account as people know it: an added one's name, the program's own by its email when known. */
  name: string;
  /** Background work needed it (the helper model on Automatic: titles, memory, your profile…). */
  background: boolean;
  /** What that background work was, when it said ("shortening your profile"). */
  task?: string;
  /** Sessions it stopped: they continue by themselves once it is signed in again. */
  sessions: string[];
  /** When it was last needed. */
  at: number;
  /** Not now: the prompt on every page stays hidden until then (a session it stops shows it again). */
  hiddenUntil?: number;
  /** Its program was never signed in here: asked to sign in, not to sign in "again". */
  first?: boolean;
  /** The maker's page: the account is signed in but must be verified there before its program works again (Google's account check). */
  verify?: string;
}

export interface LoginFlow {
  id: string;
  agent: AccountAgent;
  method: string;
  state: 'starting' | 'waiting' | 'verifying' | 'done' | 'failed' | 'cancelled';
  url?: string;
  code?: string;
  /** Its program is being installed first (Grok Build and Antigravity CLI, the first time): the sign-in starts by itself after that. With `failed`: that is what failed. */
  installing?: boolean;
  /** The flow needs the user to paste a code (Claude) or the final redirect URL (Codex browser). */
  needsInput?: 'code' | 'url';
  message?: string;
  error?: string;
}

export interface DirEntry {
  name: string;
  path: string;
  git?: boolean;
}

// ---- activity stats ----

export type StatsGranularity = 'day' | 'week' | 'month' | 'year';

export interface ActivityCounters {
  prompts: number;
  turns: number;
  messages: number;
  toolCalls: number;
  commands: number;
  fileEdits: number;
  linesAdded: number;
  linesRemoved: number;
  /** Input tokens not served from cache (Claude: input + cache writes). */
  tokensIn: number;
  tokensCached: number;
  tokensOut: number;
  /** Active reply-generation time (ms) in the bucket. Output throughput = tokensOut / (genMs/1000). */
  genMs: number;
  /**
   * Agent time (ms): the time the agents worked, from each turn's first event to its last, summed over every session
   * (agents at work together add up). Counted from when the app first read it; see StatsResponse.workFrom.
   */
  workMs: number;
  /** The messages the person typed (`prompts` also counts what the app and programs sent a session: a run's task, a subagent's reply). */
  typed: number;
}

/** Deleting sessions nobody used for a while (Settings → General → Delete inactive sessions). */
export interface RetentionSettings {
  on: boolean;
  /** How long a session may stay inactive, in days. */
  days: number;
}

/** Estimated API cost in dollars, for priced models (subscriptions are flat-rate). */
export type StatsTotals = ActivityCounters & { sessions: number; cost?: number };

/** A model's price in dollars per million tokens. */
export interface ModelPrice {
  input: number;
  output: number;
  /** Cached input; the input price when unset. */
  cacheRead?: number;
}

/** Tokens and estimated cost of one model over the window shown. */
export interface ModelUsage {
  model: string;
  /** Sessions and prompts with this model, in the window. */
  sessions?: number;
  prompts?: number;
  tokensIn: number;
  tokensCached: number;
  tokensOut: number;
  /** Null: no price known for this model (set one in Model prices). */
  cost: number | null;
  price: (ModelPrice & { source: 'custom' | 'table' }) | null;
}

/**
 * One project's work over what the totals cover (GET /api/stats byProject): its counts, tokens and estimated API cost,
 * with each model's part. A session counts for the project its own record names, else its lead's (a subagent's).
 */
export interface ProjectUsage extends StatsTotals {
  /** The project's id; null for the sessions in no project (and in a project deleted since). */
  id: string | null;
  /** The project's name; none for the sessions in no project. */
  name?: string;
  /** Each model its sessions used, as byModel has them: the costliest first. */
  models: ModelUsage[];
}

/** Usage grouped by local date, program, model and project. The last 24 hours are kept separate within their dates. */
export interface StatsUsageRow {
  day: string;
  /** Start (epoch ms) of one of the last 24 hourly buckets, including the current one. Absent on older rows. */
  hour?: number;
  agent: string;
  model: string;
  project: string | null;
  prompts: number;
  tokensIn: number;
  tokensCached: number;
  tokensOut: number;
  /** Null when the model has no known price. Zero is a known price. */
  cost: number | null;
}

export interface StatsBucket extends StatsTotals {
  key: string;
  label: string;
  /** Bucket start, ms since epoch. */
  start: number;
}

/** Pull requests opened from sessions (server/pullrequests.ts) over what the totals cover. */
export interface PullRequestStats {
  /** Opened in it, merged in it, closed without merging in it. */
  opened: number;
  merged: number;
  closed: number;
  /** Of those closed in it (merged or not), the share that was merged (0-1); null when none was closed. */
  mergedShare: number | null;
  /** The median time from opened to merged, for those merged in it (ms); null when none was. */
  medianMergeMs: number | null;
}

export interface StatsResponse {
  /** When the history starts, overall and per agent (ms). */
  firstAt?: number;
  firstByAgent?: Partial<Record<Agent, number>>;
  /**
   * When agent time (workMs) and typed messages start to be known (ms): older history was read before the app kept them, and
   * counts as zero. Undefined when there is no history yet.
   */
  workFrom?: number;
  /** Pull requests in what the totals cover and in what `previous` covers; absent when the app knows of none. */
  pullRequests?: { totals: PullRequestStats; previous: PullRequestStats };
  granularity: StatsGranularity;
  tz: string;
  /** The agent shown: all, one of the three kinds, or one ACP agent ("acp:console" is Custom). */
  agent: string;
  /** The one model shown, when the page asked for one. */
  model?: string;
  /** The one project shown, when the page asked for one: its id, or "none" for the sessions in no project. */
  project?: string;
  /**
   * The one period the totals, `previous` and the breakdowns cover, when one was asked for (the page asks for the
   * current one: today, this week, this month, this year). `current`: it holds now, so it is counted so far.
   */
  period?: { key: string; label: string; start: number; current: boolean };
  /** The whole window's totals, when the rest covers one period. */
  window?: StatsTotals;
  buckets: StatsBucket[];
  /** Whole daily windows of 2–30 days. The current hour starts at currentHour (epoch ms), even with no activity. */
  usage?: { currentHour: number; rows: StatsUsageRow[] };
  /** The window's totals, or the one period's. */
  totals: StatsTotals;
  /** The same number of buckets just before the window; for one period, the period before it, up to the same point while the period runs. */
  previous: StatsTotals;
  byAgent: Record<Agent, StatsTotals>;
  /** Each agent with activity in the window (or the one period), by name: Claude Code, Codex, then each ACP agent (Custom…). */
  agents: (StatsTotals & { id: string; name: string })[];
  /** Each agent with activity in the whole window, in the same order: what the page's agent filter offers. */
  windowAgents?: { id: string; name: string }[];
  projects: (StatsTotals & { cwd: string })[];
  byModel: ModelUsage[];
  /** Each project with work in what the totals cover, with its models: the costliest first, the sessions in no project last. */
  byProject: ProjectUsage[];
}

// ---- system monitor ----

export interface GpuSample {
  index: number;
  name: string;
  util: number;
  memUtil: number;
  memUsed: number;
  memTotal: number;
  temp: number;
  power: number;
  powerLimit: number;
  fan: number | null;
  clock: number;
  pstate: string;
}

export interface SystemSample {
  t: number;
  cpu: number;
  cores: number[];
  load: [number, number, number];
  mem: { total: number; used: number; available: number; cached: number; buffers: number };
  swap: { total: number; used: number };
  gpus: GpuSample[];
  net: { rx: number; tx: number; ifaces: Record<string, { rx: number; tx: number }> };
  disk: { read: number; write: number };
  temps: { label: string; value: number }[];
}

export interface ProcInfo {
  pid: number;
  name: string;
  cmd: string;
  user: string;
  cpu: number;
  rss: number;
  gpuMem?: number;
}

export interface SystemInfo {
  hostname: string;
  os: string;
  kernel: string;
  uptime: number;
  cpuModel: string;
  cores: number;
  mounts: { mount: string; device: string; fstype: string; size: number; used: number; avail: number }[];
  processes: { byCpu: ProcInfo[]; byMem: ProcInfo[]; gpu: ProcInfo[] };
}

export type ServerEvent =
  | { t: 'hello'; version: string; build?: string }
  /** A note the app added to a session's conversation, changed, or removed. */
  | { t: 'note'; key: string; note: SessionNote; removed?: boolean }
  /** A capability's own news (a browser's frame, a memory update…): for one session's pages when `key` is set. */
  | { t: 'feature'; id: string; key?: string; data: unknown }
  | { t: 'update'; update: UpdateState | null }
  | { t: 'models'; state: ModelsState }
  | { t: 'sessions'; upsert: SessionSummary[]; remove?: string[] }
  | { t: 'items'; key: string; items: TimelineItem[]; total: number; reset?: boolean }
  | { t: 'live'; key: string; live: LiveState | null; overlay: LiveOverlay }
  | { t: 'usage'; claude?: AgentUsage; codex?: AgentUsage; grok?: AgentUsage; antigravity?: AgentUsage; accounts?: Record<string, AgentUsage> }
  | { t: 'accounts'; accounts: AgentAccount[] }
  | { t: 'acpAgents'; agents: AcpAgentDef[] }
  | { t: 'login'; flow: LoginFlow }
  /** The accounts to sign in to again (server/signin.ts), all of them each time. */
  | { t: 'signin'; needs: SignInNeed[] }
  /** Whether Claude Code and Codex are signed in here, when that changes (server/agents/programs.ts). */
  | { t: 'programs'; programs: ProgramStatus }
  | { t: 'index'; done: number; total: number; running: boolean }
  | { t: 'system'; sample: SystemSample }
  | { t: 'toast'; level: 'info' | 'error'; text: string }
  | { t: 'kernel'; id: string; e: KernelOp }
  | { t: 'notify'; n: NotifyEvent }
  | { t: 'machines' }
  | { t: 'tasks' }
  /** How many background jobs run and wait now (shared/jobs.ts JobCounts), when that changes. */
  | { t: 'jobs'; running: number; queued: number }
  | { t: 'themes'; themes: AppTheme[] };

/** `device`: the settings this page's browser keeps (theme, language, sound…), sent when it connects and when one changes (shared/device.ts). */
export type ClientEvent = { t: 'sub'; key: string } | { t: 'unsub'; key: string } | { t: 'ping' } | { t: 'device'; device: unknown };

// ---- notebooks ----------------------------------------------------------------------

/** One output of a code cell in nbformat shape, with multi-line strings joined. */
export interface NbOutput {
  output_type: 'stream' | 'display_data' | 'execute_result' | 'error';
  name?: 'stdout' | 'stderr';
  text?: string;
  data?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  execution_count?: number | null;
  ename?: string;
  evalue?: string;
  traceback?: string[];
  /** Live outputs only, never saved: the id that update_display_data replaces. */
  transient?: { display_id?: string };
}

export type RunState = 'queued' | 'running' | 'ok' | 'error' | 'aborted';

/** The latest run of one cell in a kernel. `seq` grows with each run, so stale messages can be told apart. */
export interface CellRun {
  cellId: string;
  seq: number;
  state: RunState;
  count: number | null;
  outputs: NbOutput[];
  startedAt?: number;
  endedAt?: number;
  /** The kernel is waiting for typed input (Python's input()). */
  input?: { prompt: string; password: boolean };
}

export type KernelStatus = 'starting' | 'idle' | 'busy' | 'restarting' | 'dead';

export interface KernelInfo {
  id: string;
  /** The notebook the kernel belongs to; it runs in that notebook's folder. */
  notebook: string;
  env: string;
  envName: string;
  language?: string;
  status: KernelStatus;
  pid: number;
  startedAt: number;
  lastActivity: number;
  /** Resident memory of the kernel process, in bytes (listings only). */
  rss?: number;
  /** Why it stopped or could not start. */
  error?: string;
}

/** A Python environment (or a registered Jupyter kernel) a notebook can run in. */
export interface KernelEnv {
  id: string;
  name: string;
  /** Where it lives, for telling similar names apart. */
  detail: string;
  kind: 'venv' | 'conda' | 'system' | 'spec';
  language: string;
  version?: string;
  /** It can start a kernel now; a Python environment needs ipykernel installed. */
  ready: boolean;
}

/** Live kernel changes, sent to pages subscribed to `kernel:<id>`. */
export type KernelOp =
  | { op: 'kernel'; kernel: KernelInfo }
  | { op: 'gone' }
  | { op: 'snapshot'; kernel: KernelInfo; runs: CellRun[] }
  /** A run's state changed; a higher `seq` than the page has means a new run with no outputs yet. */
  | { op: 'run'; run: Omit<CellRun, 'outputs'> }
  | { op: 'out'; cellId: string; seq: number; output: NbOutput }
  | { op: 'clear'; cellId: string; seq: number }
  | { op: 'replace'; cellId: string; seq: number; index: number; output: NbOutput };

// ---- git ----------------------------------------------------------------------------

export interface GitCommit {
  hash: string;
  subject: string;
  author: string;
  ts: number;
}

/** A branch or tag on a commit, as the history shows it. */
export interface GitRef {
  /** "main", "origin/main" (a remote branch), "v1.2". */
  name: string;
  kind: 'branch' | 'remote' | 'tag';
  /** The branch checked out. */
  current?: boolean;
}

/** A commit in the history: its parents (to draw the graph from) and the branches and tags on it. */
export interface GitLogCommit extends GitCommit {
  parents: string[];
  refs: GitRef[];
  email?: string;
  /** HEAD points at it. */
  head?: boolean;
}

export interface GitFileStatus {
  path: string;
  /** Porcelain XY: "M.", ".M", "A.", "D.", "R.", "??", "UU"… */
  code: string;
  from?: string;
  /** Both sides changed it (a merge or rebase that stopped): to settle. */
  conflict?: boolean;
  /** Lines added and removed against the last commit (a new file: all its lines). */
  added?: number;
  removed?: number;
  binary?: boolean;
}

export type GitOperationKind = 'merge' | 'rebase' | 'cherry-pick' | 'revert';

/** A merge, rebase, revert or cherry-pick that stopped on conflicts, waiting to be continued or stopped. */
export interface GitOperation {
  kind: GitOperationKind;
  /** What is merged in, or rebased onto ("origin/main"). */
  onto?: string;
  /** A rebase's commit being put on top when it stopped; a revert's or cherry-pick's commit. */
  stoppedAt?: GitCommit;
  /** A rebase's progress: commit `step` of `steps`. */
  step?: number;
  steps?: number;
  /** The files that clash, and whether each is settled (no conflict markers left in it). */
  conflicts: { path: string; resolved: boolean }[];
}

/** A repository a session worked in, or one added on the Git page, against its upstream. */
export interface GitRepo {
  path: string;
  name: string;
  /** null when HEAD is detached. */
  branch: string | null;
  upstream: string | null;
  ahead: number;
  behind: number;
  /** Changed and untracked files; -1 when status took too long. */
  changed: number;
  remote: string | null;
  lastCommit?: GitCommit;
  /** When the remote was last fetched (FETCH_HEAD), ms. */
  fetchedAt?: number;
  sessions: number;
  lastUsed?: number;
  /** Added on the Git page (a folder, or a clone), not found through a session. */
  manual?: boolean;
  /** The branch tracks one the remote doesn't have (deleted there, or never pushed): it can be published again. */
  upstreamGone?: boolean;
  /** A merge, rebase, revert or cherry-pick is under way. */
  operation?: GitOperationKind;
  error?: string;
}

export interface GitRepoDetail extends GitRepo {
  remotes: { name: string; url: string }[];
  toPush: GitCommit[];
  toPull: GitCommit[];
  files: GitFileStatus[];
  stashes: GitStash[];
  /** The commit checked out; null before the first commit. */
  head: string | null;
  /** A remote has HEAD already, so it can't be amended or undone without rewriting what others have. */
  headPushed: boolean;
  op: GitOperation | null;
  /** How many tags the repository has. */
  tags: number;
}

export interface GitStash {
  /** stash@{0} */
  ref: string;
  message: string;
  /** The branch it was made on. */
  branch?: string;
  ts: number;
  /** Files it holds, new ones included. */
  files?: number;
}

export interface GitBranch {
  name: string;
  ts: number;
  upstream?: string;
  /** "ahead 2, behind 1", or "gone" when its upstream was deleted. */
  track?: string;
  ahead?: number;
  behind?: number;
  /** Its upstream was deleted on the remote. */
  gone?: boolean;
  subject: string;
  hash?: string;
  author?: string;
  /** In the current branch already: safe to delete. */
  merged: boolean;
  /** A remote branch ("origin/name"). */
  remote?: boolean;
  /** A remote branch's local branch, if one tracks it or has its name. */
  local?: string;
}

/** A file a commit or stash changed, with its diff. */
export interface GitChangedFile {
  path: string;
  added: number;
  removed: number;
  binary?: boolean;
  /** A added, M modified, D deleted, R renamed, C copied. */
  status?: string;
  from?: string;
  diff: string;
}

/** One commit: its message, where it sits, the files it changed and their diffs. */
export interface GitCommitDetail {
  hash: string;
  author: string;
  email?: string;
  ts: number;
  message: string;
  parents: string[];
  refs: GitRef[];
  /** It is HEAD. */
  head: boolean;
  /** A remote branch has it. */
  pushed: boolean;
  files: GitChangedFile[];
}

export interface GitStashDetail {
  ref: string;
  files: GitChangedFile[];
}

export interface GitActionResult {
  ok: boolean;
  output: string;
  repo: GitRepoDetail;
}

/** What Sync (or Pull) did, or why it stopped. */
export interface GitSyncResult extends GitActionResult {
  /** The branch and its remote both moved on: nothing changed; ask how to put them together. */
  diverged?: { ahead: number; behind: number };
  /** The step that failed. */
  failed?: 'fetch' | 'pull' | 'push';
  /** Bringing in the remote's commits stopped on conflicts (a merge or rebase is under way). */
  conflicts?: boolean;
  pulled?: number;
  pushed?: number;
  published?: boolean;
}

/** A clone from a link, running in the background. */
export interface GitCloneJob {
  id: string;
  /** The address, a password in it hidden. */
  url: string;
  dest: string;
  state: 'running' | 'done' | 'failed';
  /** What git is doing ("Receiving objects") and how far it got. */
  phase?: string;
  percent?: number;
  output?: string;
  repo?: GitRepo;
}

// ---- agent setup: MCP servers, skills, plugins, instruction files ----

export type McpScope = 'user' | 'project' | 'local';
export type McpTransport = 'stdio' | 'http' | 'sse';

/** Whose MCP server it is: Claude Code's or Codex's settings, or Custom's, which Hydor keeps. */
export type McpTarget = 'claude' | 'codex' | 'custom';

/** Where a server Custom reads from elsewhere was set up (`project` is a folder's .mcp.json). */
export type McpFrom = 'claude' | 'project' | 'codex';

/** A configured MCP server. Env and header values never leave the server: only their names. */
export interface McpEntry {
  agent: McpTarget;
  name: string;
  scope: McpScope;
  transport: McpTransport;
  command?: string;
  args?: string[];
  url?: string;
  envKeys?: string[];
  headerKeys?: string[];
  bearerEnv?: string;
  enabled?: boolean;
  /** Custom's list: a server it reads from a program's settings or a .mcp.json (not one of its own). */
  from?: McpFrom;
  /** Custom is signed in to it through Hydor; `again`: the sign-in could not be renewed. */
  signedIn?: boolean;
  again?: boolean;
}

export interface McpSpec {
  agents: McpTarget[];
  name: string;
  transport: McpTransport;
  command?: string;
  args?: string[];
  url?: string;
  env?: Record<string, string>;
  headers?: Record<string, string>;
  bearerEnv?: string;
  /** Claude only (Codex keeps one global list). */
  scope?: McpScope;
  cwd?: string;
}

/** A server's state as a new session sees it: `auth` needs a sign-in, `pending` was still connecting. */
export interface McpStatus {
  name: string;
  state: 'connected' | 'failed' | 'auth' | 'pending' | 'off';
  error?: string;
  tools?: number;
  /** Custom's: where a server it reads from elsewhere was set up, its type and address, and its sign-in. */
  from?: McpFrom;
  transport?: McpTransport;
  url?: string;
  signedIn?: boolean;
  again?: boolean;
}

export interface SkillEntry {
  agent: Agent;
  name: string;
  description: string;
  /** The SKILL.md file. */
  path: string;
  scope: 'user' | 'project' | 'repo' | 'system' | 'admin' | 'plugin';
  enabled: boolean;
  plugin?: string;
  /** User and project skills can be deleted; system and plugin ones are managed elsewhere. */
  deletable: boolean;
}

export interface PluginEntry {
  id: string;
  name: string;
  description?: string;
  marketplace?: string;
  installCount?: number;
  version?: string;
  scope?: string;
  enabled?: boolean;
  installed: boolean;
}

export interface MarketplaceEntry {
  name: string;
  source?: string;
  repo?: string;
  url?: string;
}

/** CLAUDE.md / AGENTS.md and the like that an agent reads for a folder, in load order. */
export interface InstructionFile {
  path: string;
  scope: 'user' | 'parent' | 'project' | 'local' | 'rules';
  exists: boolean;
  size?: number;
  /** Shown even when missing, so it can be created. */
  primary?: boolean;
}

export interface SetupResult {
  ok: boolean;
  output: string;
}

/** An agent's own program (Claude Code, Codex, Gemini CLI…): yours, installed by the app, bundled with it, or missing. */
export interface ClientInfo {
  id: string;
  name: string;
  source: 'yours' | 'app' | 'bundled' | 'missing';
  /** The version the sessions run. */
  version?: string;
  path?: string;
  installing?: boolean;
  /** A newer version is out (as last looked up). */
  latest?: string;
  /** A newer version that did not work here, so the sessions keep running `version`. */
  failed?: string;
  /** Your own copy, when the sessions run another one (Codex: the one your terminal runs). */
  yours?: { version?: string; path: string };
}

/** One program a run of the agent programs' updates brought up to date, or tried to. */
export interface ClientUpdateItem {
  id: string;
  name: string;
  /** Your own copy, which the sessions do not run (Codex: the one your terminal runs). */
  yours?: boolean;
  from?: string;
  to?: string;
  ok: boolean;
  /** Why it failed. */
  error?: string;
  /** The new version did not work, so this one stays in use. */
  kept?: string;
}

/** Keeping the agents' programs current: once a day by itself, or now (Settings → Accounts → Agent programs). */
export interface ClientUpdates {
  /** Update automatically (on unless turned off). */
  auto: boolean;
  /** When the newest versions were last looked up. */
  checkedAt?: number;
  /** The lookup failed (offline, npm's registry unreachable). */
  error?: string;
  /** Looking for new versions, or updating (`current`: the program it is at). */
  running?: 'check' | 'update';
  current?: string;
  /** The last run that updated something or tried to. */
  last?: { at: number; auto: boolean; items: ClientUpdateItem[] };
}

/** How the last update went. */
export interface UpdateResult {
  ok: boolean;
  at: number;
  /** Installed by itself, not from "Update now". */
  auto: boolean;
  /** Short commits before and after (the Mac app: versions). */
  from?: string;
  to?: string;
  /** Built, but this server cannot restart itself: it runs the new version after a restart. */
  needsRestart?: boolean;
  error?: string;
}

/** A newer version, and updating to it, for a copy installed from git with an upstream, or for the Mac app. */
export interface UpdateState {
  /** A source-reviewed workstation fork never consumes stock app or Git update feeds. */
  channel?: 'fork-review';
  /** How this copy updates: from git, commit by commit, or a desktop app, release by release. */
  kind?: 'git' | 'app';
  /** A desktop app's system, and how it was installed (server/desktop.ts): what Settings says about updating it. */
  platform?: 'mac' | 'windows' | 'linux';
  format?: 'app' | 'nsis' | 'appimage' | 'deb' | 'dir' | 'dev';
  /** Commits behind the upstream at the last check (the Mac app: 1 when a newer release is out). */
  behind: number;
  /** The newest upstream commit's subject (the Mac app: the newest version). */
  latest?: string;
  checkedAt: number;
  /** Why the upstream could not be reached (the counts are then from the last time it could). */
  error?: string;
  /**
   * Updates install themselves: from git, after 5 hours without a message from you, at most once a day; the Mac app
   * downloads a new version as soon as it is out, says so, and restarts into it a minute later.
   */
  auto: boolean;
  /** The server comes back by itself after it exits, its agents left running (the installer's service, the Docker image, the Mac app in a folder it may replace itself in). */
  canRestart: boolean;
  /**
   * download: the Mac app getting and checking a new version; restart: installing it (the app closes and opens again).
   * The desktop apps also say which version (`to`) and, while downloading, how many bytes have come of how many (`done`
   * reaches `total`, then it is checked and, on a Mac, unpacked).
   * A copy from git also says how far it has got (shared/update-progress.ts), as of its latest word: `share` of the whole
   * update (0 to 1, never going back), the `step` it is on (1-based) of `steps`, about how long is `left` (ms; absent
   * while it is `slow`: a step with nothing to measure it by has taken over 1.5 times as long as last time). A copy
   * from before this leaves them out, and the pages estimate them from the phase and `since`.
   */
  running?: {
    phase: 'pull' | 'download' | 'install' | 'build' | 'restart';
    since: number;
    auto: boolean;
    to?: string;
    done?: number;
    total?: number;
    share?: number;
    step?: number;
    steps?: number;
    left?: number;
    slow?: boolean;
  };
  /** The Mac app: a new version downloaded and checked, waiting to be installed. */
  ready?: UpdateReady;
  last?: UpdateResult;
}

/** A new version of the Mac app, downloaded and checked, waiting for the app to restart into it. */
export interface UpdateReady {
  version: string;
  /** When it was ready. */
  at: number;
  /** Milliseconds until it installs by itself (the notice in the pages counts down); absent when it does not now. */
  installIn?: number;
  /** Put off with Later: when it asks again (ms since 1970). Absent with installIn, and when automatic updates are off. */
  later?: number;
}

// ---- models for Console, the app's own agent ---------------------------------------------------------

/**
 * Where a model of Custom's comes from. claude, codex and grok: a model of your Claude, ChatGPT or Grok plan, reached through
 * the Claude Code, Codex or Grok Build sign-in on this computer (server/models/subscription.ts), so it uses the plan's usage.
 */
export type ModelProvider = 'openrouter' | 'ollama' | 'vllm' | 'endpoint' | 'claude' | 'codex' | 'grok';

/** The programs whose sign-in lends Custom their plan's models. */
export type SubscriptionProvider = 'claude' | 'codex' | 'grok';

/**
 * How a model of Custom's is paid for and where it runs, as the pickers group them: subscription (your Claude or
 * ChatGPT or Grok plan, through Claude Code's, Codex's or Grok Build's sign-in), local (this computer or your network) or cloud (OpenRouter,
 * an endpoint elsewhere, Ollama's cloud models: billed by the provider).
 */
export type ModelSource = 'subscription' | 'local' | 'cloud';

export const isSubscription = (provider: ModelProvider | string | undefined): provider is SubscriptionProvider => provider === 'claude' || provider === 'codex' || provider === 'grok';

export const modelSource = (m: { provider: ModelProvider | string; local?: boolean }): ModelSource => (isSubscription(m.provider) ? 'subscription' : m.local ? 'local' : 'cloud');

/** A model Console can run, as its agent process reads it (models/agent.json, on the server only). */
export interface AgentModel {
  id: string;
  label: string;
  provider: ModelProvider;
  /** An OpenAI-compatible API ("…/v1"); empty for a vLLM model whose server is not up yet. */
  baseUrl: string;
  apiKey?: string;
  /** An http:// or https:// proxy the requests to this API go through (an endpoint's, Settings → Agents → Models). */
  proxy?: string;
  /** The name that API takes. */
  model: string;
  contextLength?: number;
  /**
   * native: the server returns tool_calls. template: the model's chat template shows it the tools (sent
   * with tool_choice "none") and its calls are read from the reply's text. text: tools are described in
   * the prompt, calls read from the text.
   */
  tools: 'native' | 'template' | 'text';
  vision?: boolean;
  headers?: Record<string, string>;
  /** A server that starts when the model is used (vLLM). */
  start?: boolean;
  /** It can think before it answers (OpenRouter's catalog says so): Custom asks for a reasoning effort. */
  reasoning?: boolean;
  /** The longest reply it gives, in tokens, when known. */
  maxOutput?: number;
  /** It runs on this computer or your private network (Ollama, vLLM, a local endpoint): a confidential session may use it. */
  local?: boolean;
  /**
   * The reasoning efforts it takes: a plan's model (provider claude or codex) as its program lists them, OpenRouter's as
   * its catalog does (absent: it offers no choice), an endpoint's as set for it (low, medium and high until then).
   */
  efforts?: string[];
  /** OpenRouter's: the effort it runs with when none is picked, where that is one of its efforts. */
  defaultEffort?: string;
}

export interface ModelEntry {
  id: string;
  label: string;
  provider: ModelProvider;
  contextLength?: number;
  vision?: boolean;
  tools?: 'native' | 'template' | 'text';
  detail?: string;
}

/** A model in OpenRouter's catalog, with what the search shows about it. */
export interface OpenRouterModel extends ModelEntry {
  /** Dollars per million tokens, in and out. */
  price?: ModelPrice;
  /** When OpenRouter listed it (ms). */
  created?: number;
  /** What its maker says it is for, as plain text. */
  description?: string;
  /** The longest reply it gives, in tokens. */
  maxOutput?: number;
  /** It can think before it answers. */
  reasoning?: boolean;
  /** The reasoning efforts it takes, as OpenRouter lists them; absent: it offers no choice of effort. */
  efforts?: string[];
  /** The effort OpenRouter uses for it when a request names none. */
  defaultEffort?: string;
  /** Its maker, as OpenRouter names it ("DeepSeek"). */
  org?: string;
}

/** How the OpenRouter search orders what it finds. */
export type OpenRouterSort = 'match' | 'new' | 'price' | 'context';

/** A model found on Hugging Face, with a first guess of how it would run here (Check tells exactly). */
export interface HfModel {
  /** org/name */
  id: string;
  downloads?: number;
  likes?: number;
  /** Last changed and first published (ms). */
  updated?: number;
  created?: number;
  pipeline?: string;
  params?: number;
  /** GGUF weights run with Ollama, safetensors with vLLM. */
  kind: 'gguf' | 'safetensors' | 'other';
  vision?: boolean;
  gated?: boolean;
  contextLength?: number;
  /** Judged by its size alone: GGUF at 4-bit, safetensors as stored (for vLLM). */
  fit?: ModelFit;
  /** For safetensors: the same model at 4-bit as GGUF, with Ollama (often there as its -GGUF repository). */
  fitGguf?: ModelFit;
}

/** How the Hugging Face search orders what it finds. */
export type HfSort = 'downloads' | 'trending' | 'likes' | 'new';

/** Whether the app starts again when this computer starts, and what does it. */
export interface StartupState {
  on: boolean;
  how: 'user-service' | 'system-service' | 'docker' | 'login-item' | 'none';
  unit?: string;
  /** A user service starts at boot only while the user lingers; otherwise once they log in. */
  linger?: boolean;
  /** Whether it can be changed from here. */
  can: boolean;
  /** A desktop app's login item: on which system (what Settings calls it). */
  platform?: 'mac' | 'windows' | 'linux';
}

/**
 * Settings → General → Keep the computer awake, in the desktop apps: while agents work and from a few minutes before a
 * scheduled run (`tasks`, the default), only while agents work, or never.
 */
export type KeepAwakeMode = 'tasks' | 'working' | 'never';

export interface KeepAwakeState {
  /** Whether it does anything here: the server runs inside a desktop app (nothing changes for the Linux service). */
  available: boolean;
  /** The desktop app's system, where it is one. */
  platform?: 'mac' | 'windows' | 'linux';
  mode: KeepAwakeMode;
  /** The app keeps the computer from going to sleep by itself now. */
  awake: boolean;
  /** What works here now: agent sessions at work, app runs, experiments. */
  working: number;
  /** The next scheduled run (watchers left out), when the choice is `tasks`: its task's name and when it is due. */
  next?: { name: string; at: number };
}

export interface MachineInfo {
  /** NVIDIA graphics cards (nvidia-smi). */
  gpus: { index: number; name: string; totalBytes: number; freeBytes: number }[];
  ramBytes: number;
  ramFreeBytes: number;
  diskFreeBytes: number;
  cpus: number;
  /** A Mac with Apple silicon: its chip ("Apple M3 Max"), whose graphics share the memory (ramBytes). */
  apple?: { chip: string };
}

/** Whether a model runs well here: where, the memory it needs, roughly how fast. */
export interface ModelFit {
  verdict: 'good' | 'slow' | 'tight' | 'no';
  /** 'gpu' is an NVIDIA card, or a Mac's Apple silicon graphics. */
  where: 'gpu' | 'cpu' | 'none';
  gpu?: number;
  /** Split across these NVIDIA cards (vLLM's tensor parallelism), when one alone has too little memory. */
  gpus?: number[];
  /** Stored at 8-bit as vLLM loads it (FP8), a 16-bit model that does not fit as it is. */
  fp8?: boolean;
  needBytes: number;
  tokensPerSec?: number;
  downloadBytes: number;
  params?: number;
  notes: string[];
}

/** One quantization of a GGUF repository, as Ollama pulls it. */
export interface HfQuant {
  tag: string;
  sizeBytes: number;
  ollamaName: string;
  fit: ModelFit;
}

/** What a Hugging Face repository holds, and how it would install and run here. */
export interface HfInspect {
  repo: string;
  gated?: string;
  pipeline?: string;
  arch?: string;
  modelType?: string;
  contextLength?: number;
  params?: number;
  vision?: boolean;
  customCode?: boolean;
  kind: 'safetensors' | 'gguf' | 'other';
  quants: HfQuant[];
  downloadBytes: number;
  vllm?: { supported: boolean | null; reason?: string; fit: ModelFit };
  /** The same model as GGUF, for Ollama. */
  ggufRepo?: string;
}

export interface VllmServer {
  repo: string;
  port: number;
  pid: number;
  /** The card it runs on (the first, when split); -1 on a Mac, whose graphics have no number. */
  gpu: number;
  /** Every card it is split across (tensor parallelism), when more than one. */
  gpus?: number[];
  util: number;
  maxLen: number;
  parser?: string;
  startedAt: number;
  log: string;
  state: 'starting' | 'ready' | 'failed';
  error?: string;
}

/** A model on this machine: downloaded for vLLM, or in Ollama. */
export interface LocalModel {
  id: string;
  repo: string;
  runtime: 'vllm' | 'ollama';
  sizeBytes: number;
  arch?: string;
  detail?: string;
  vision?: boolean;
  supported?: boolean | null;
  reason?: string;
  server?: Pick<VllmServer, 'state' | 'port' | 'gpu' | 'gpus' | 'error' | 'startedAt' | 'util' | 'maxLen'>;
  installedAt?: number;
}

export interface ModelDownload {
  key: string;
  name: string;
  target: 'vllm' | 'ollama';
  doneBytes: number;
  totalBytes: number;
  status: 'running' | 'done' | 'failed' | 'cancelled';
  error?: string;
  detail?: string;
  startedAt: number;
}

/** A program whose sign-in lends Custom its plan's models (Settings → Models shows each). */
export interface SubscriptionModels {
  provider: SubscriptionProvider;
  /** "Claude Code", "Codex", "Grok Build". */
  program: string;
  /** Whether the program is here and answered when asked for its models. */
  installed: boolean;
  /** At least one of its accounts is signed in (none found signed out lately). */
  signedIn: boolean;
  /** Grok Build only: it is not linked yet (no agent of it in Settings → More agents, no added account), and signing in sets it up. */
  notSetUp?: boolean;
  /** Custom's ids and names for the models it lends ("claude/sonnet", "Sonnet"). */
  models: { id: string; label: string }[];
}

/** What an endpoint's model can do: what Custom uses (the person's setting, else what the endpoint says, else no), and where each comes from. */
export interface EndpointModelCaps {
  /** Custom sends it images as images (else it gets a description of them). */
  vision: boolean;
  /** Custom offers it a reasoning effort and sends the one chosen. */
  reasoning: boolean;
  /** The levels offered when it reasons: the person's list, else low, medium and high. */
  efforts: string[];
  /** What the endpoint says (absent: it does not say). */
  endpoint: { vision?: boolean; reasoning?: boolean };
  /** The person's setting (absent: Automatic, what the endpoint says; for the levels, low, medium and high). */
  set: { vision?: boolean; reasoning?: boolean; efforts?: string[] };
}

export interface ModelsState {
  /** The plans' models Custom can use through Claude Code's and Codex's sign-ins. */
  subscriptions: SubscriptionModels[];
  openrouter: { keyHint?: string; pinned: OpenRouterModel[] };
  ollama: { url: string; version?: string };
  vllm: { command?: string; path?: string; version?: string };
  endpoints: { id: string; name: string; baseUrl: string; keyHint?: string; /** Its proxy, with any password hidden. */ proxy?: string; models: string[]; modelCaps: Record<string, EndpointModelCaps> }[];
  hfTokenHint?: string;
  local: LocalModel[];
  downloads: ModelDownload[];
  machine: MachineInfo;
  storage: { usedBytes: number; freeBytes: number };
}
