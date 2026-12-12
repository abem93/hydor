// Agents that speak the Agent Client Protocol (agentclientprotocol.com): Gemini CLI, Antigravity CLI, OpenCode, Grok Build,
// Qwen Code, Goose and others, each started as `<command> <args>` and driven over JSON-RPC on stdio.
//
// The app is the ACP client. It opens a session (session/new, or session/load to continue one when the
// agent can), sends prompts (session/prompt, which returns when the turn ends), answers permission
// requests from the approval cards (or itself, in a mode of its own: acp-modes.ts), and reads and writes
// files for the agent when asked. Every update the agent sends goes into the session's transcript
// (server/history/acp.ts reads it back), since ACP agents keep none the app can read.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { acpAccountAgent } from '../../shared/account-agents.ts';
import { signedOutText } from '../signin.ts';
import { CONTEXT_PARTS, type AcpAgentDef, type ApprovalOption, type LiveState, type ModelOption } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import { APP_ROOT, config } from '../config.ts';
import { STORE_ENV, storeFile } from '../mcpservers/store.ts';
import { AGENT_FILE, MODELS_DIR } from '../models/config.ts';
import { kvGet, kvSet, type DB } from '../db.ts';
import type { Verdict } from '../agent/review.ts';
import type { StepInfo } from '../custom/review.ts';
import type { GivenAdditions } from '../features/types.ts';
import { PAGE_SERVER } from '../mcp.ts';
import { acpBriefing, acpDiffs, acpText, AGY_LIMIT, agyLimitNotice, ownToolOf } from '../history/acp.ts';
import type { Runner } from '../runner/client.ts';
import { appMode, autoRules, DEFAULT_MODE, goAhead, modeMenu, modeName, reviewInfo, stepCard, type AcpMode, type Answers, type AppMode } from './acp-modes.ts';
import { LiveAdapter, type ApprovalAnswer, type ImageInput, type LiveConfig, type ModelCall } from './live.ts';
import { RpcPeer, RpcError } from './rpc.ts';
import { acpCalls } from '../rules/calls.ts';
import { slimCalls } from '../rules/enforce.ts';
import type { RuleVerdict } from '../../shared/rules.ts';
import { which, WIN } from '../platform.ts';

type Json = Record<string, any>;

export const ACP_DIR = path.join(config.dataDir, 'acp');

/** Agents known to speak ACP, as they are usually installed; any of them can be changed, others added. */
export const ACP_PRESETS: AcpAgentDef[] = [
  // Gemini CLI serves a Gemini API key or a Gemini Code Assist Standard or Enterprise licence (Google AI Pro and Ultra moved to
  // Antigravity CLI). It takes --acp; --experimental-acp still works in 0.70, deprecated.
  { id: 'gemini', name: 'Gemini CLI', command: 'gemini', args: ['--acp'], hint: 'npm install -g @google/gemini-cli' },
  // Antigravity CLI (Google's `agy`) runs a Google AI Plus, Pro or Ultra plan, or Antigravity's free one. You install it with
  // Google's installer (the app does not); it signs in from Settings → Agents → Accounts (server/agents/antigravity.ts). It runs
  // in sessions a person starts and as a Hydor subagent, never by itself, which server/sessions.ts keeps to.
  { id: 'antigravity', name: 'Antigravity CLI', command: 'agy', args: ['acp'], hint: 'curl -fsSL https://antigravity.google/cli/install.sh | bash' },
  { id: 'opencode', name: 'OpenCode', command: 'opencode', args: ['acp'], hint: 'npm install -g opencode-ai' },
  // Grok Build (xAI) signs in with a Grok subscription (Settings → Agents → Accounts) or an xAI API key (XAI_API_KEY).
  // --no-leader: each session runs its own agent rather than joining a shared Grok leader, so it keeps its account's GROK_HOME.
  { id: 'grok', name: 'Grok Build', command: 'grok', args: ['agent', '--no-leader', 'stdio'], hint: 'npm install -g @xai-official/grok' },
  { id: 'qwen', name: 'Qwen Code', command: 'qwen', args: ['--experimental-acp'], hint: 'npm install -g @qwen-code/qwen-code' },
  { id: 'goose', name: 'Goose', command: 'goose', args: ['acp'], hint: 'block.github.io/goose' },
  { id: 'kimi', name: 'Kimi CLI', command: 'kimi', args: ['--acp'], hint: 'github.com/MoonshotAI/kimi-cli' },
  { id: 'auggie', name: 'Auggie', command: 'auggie', args: ['--acp'], hint: 'npm install -g @augmentcode/auggie' },
  // Hermes Agent (Nous Research) speaks ACP itself; its installer is a shell script, so the app only shows the command.
  { id: 'hermes', name: 'Hermes Agent', command: 'hermes', args: ['acp'], hint: 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash' },
  // Pi has no ACP of its own: pi-acp (installed by the app with pi itself) runs it.
  { id: 'pi', name: 'Pi', command: 'pi-acp', args: [], hint: 'npm install -g @earendil-works/pi-coding-agent pi-acp' },
  // OpenClaw's ACP bridge talks to its Gateway, which has to be set up (openclaw onboard) and running.
  { id: 'openclaw', name: 'OpenClaw', command: 'openclaw', args: ['acp'], hint: 'curl -fsSL https://openclaw.ai/install.sh | bash' },
];

/** Where an agent's own sign-in is, when its ACP command is not it (Pi's adapter is pi-acp; Hermes signs in with its model setup). */
const SIGN_IN: Record<string, string> = { pi: 'pi (then /login)', hermes: 'hermes model' };

/**
 * Sign-ins an agent may be asked to use when it says it needs one, as it offers them: those that need nobody at a
 * browser (Grok Build's saved sign-in, then its xAI API key when XAI_API_KEY is set for it). Others are never chosen.
 */
const HEADLESS_AUTH = ['cached_token', 'xai.api_key'];

// ---- models and their efforts ---------------------------------------------------------------------

/** The session's thought-level option (ACP config options, category `thought_level`): its id, the values it takes, the one set. */
export function thoughtOption(configOptions: unknown): { id: string; options: string[]; current?: string } | null {
  if (!Array.isArray(configOptions)) return null;
  // Antigravity CLI's is `thinking_level`.
  const o = configOptions.find((c: Json) => c?.category === 'thought_level' || c?.id === 'reasoning_effort' || c?.id === 'thinking_level');
  if (!o || !Array.isArray(o.options)) return null;
  // Options may come in groups ({ group, options }).
  const flat: Json[] = o.options.flatMap((x: Json) => (Array.isArray(x?.options) ? x.options : [x]));
  const options = flat.map((x) => String(x?.value ?? x?.id ?? '')).filter(Boolean);
  return options.length ? { id: String(o.id), options, current: o.currentValue != null ? String(o.currentValue) : undefined } : null;
}

/**
 * A session option of the newer ACP kind (config options) that stands for a picker the protocol also has of its own: the
 * model (category or id `model`) or the mode (`mode`), for an agent that offers it this way rather than as `models` or
 * `modes` (Antigravity CLI): its id, its values and the one set.
 */
export function selectOption(configOptions: unknown, kind: 'model' | 'mode'): { id: string; values: { value: string; name: string; description?: string }[]; current?: string } | null {
  if (!Array.isArray(configOptions)) return null;
  const o = configOptions.find((c: Json) => c?.category === kind || c?.id === kind);
  if (!o || !Array.isArray(o.options)) return null;
  const flat: Json[] = o.options.flatMap((x: Json) => (Array.isArray(x?.options) ? x.options : [x]));
  const values = flat
    .map((x) => ({ value: String(x?.value ?? x?.id ?? ''), name: String(x?.name ?? x?.label ?? x?.value ?? x?.id ?? ''), description: x?.description ? String(x.description) : undefined }))
    .filter((v) => v.value);
  return values.length ? { id: String(o.id), values, current: o.currentValue != null ? String(o.currentValue) : undefined } : null;
}

/**
 * The models an ACP agent offers (a session's `models`, or Grok Build's `_meta.modelState`), each with the reasoning efforts
 * it takes: the model's own list (Grok Build sends one per model in `_meta.reasoningEfforts`), else the session's
 * thought-level option, which applies to every model.
 */
export function acpModelOptions(state: Json | null | undefined, thought?: { options: string[]; current?: string } | null): ModelOption[] {
  const list: Json[] = Array.isArray(state?.availableModels) ? state!.availableModels : [];
  return list
    .filter((m) => m?.modelId != null)
    .map((m) => {
      const own: Json[] = Array.isArray(m._meta?.reasoningEfforts) ? m._meta.reasoningEfforts : [];
      const efforts = own.length ? own.map((e) => String(e?.value ?? e?.id ?? '')).filter(Boolean) : (thought?.options ?? []);
      const marked = own.find((e) => e?.default);
      const def = String((own.length ? (marked?.value ?? marked?.id ?? m._meta?.reasoningEffort) : thought?.current) ?? '');
      return {
        value: String(m.modelId),
        label: String(m.name ?? m.modelId),
        description: m.description ?? undefined,
        efforts,
        defaultEffort: def && efforts.includes(def) ? def : undefined,
        isDefault: state?.currentModelId != null && String(state.currentModelId) === String(m.modelId) ? true : undefined,
        // How much a model takes in, where its agent says (Grok Build does): Custom's plan models use it.
        ...(typeof m._meta?.totalContextTokens === 'number' && m._meta.totalContextTokens > 0 ? { contextLength: m._meta.totalContextTokens } : {}),
      };
    });
}

// ---- the list of agents ---------------------------------------------------------------------------

/** Custom, the app's own agent (server/agent; its id stays 'console'): any model from Settings → Models. */
export const CONSOLE_ID = 'console';
const consoleDef = (): AcpAgentDef => ({
  id: CONSOLE_ID,
  name: 'Custom',
  command: process.execPath,
  args: [path.join(APP_ROOT, 'dist/server/agent.js')],
  env: { HYDOR_MODELS: AGENT_FILE, HYDOR_STATE: path.join(MODELS_DIR, 'sessions'), [STORE_ENV]: storeFile(config.dataDir) },
  hint: 'Built in: models from OpenRouter, Ollama and vLLM, in Settings → Models',
  builtin: true,
});

export function acpAgents(db: DB): AcpAgentDef[] {
  let mine: AcpAgentDef[] = [];
  try {
    mine = JSON.parse(kvGet(db, 'acp_agents') ?? '[]');
  } catch {}
  return [consoleDef(), ...mine.filter((a) => a.id !== CONSOLE_ID)];
}

const ownAgents = (db: DB) => acpAgents(db).filter((a) => !a.builtin);

export function acpAgent(db: DB, id: string | undefined): AcpAgentDef {
  const a = acpAgents(db).find((x) => x.id === id);
  if (!a) throw new HttpError(404, 'That agent is not in Settings → More agents');
  return a;
}

/** Adds or replaces an agent (by id; a new id from the name when none is given). */
export function saveAcpAgent(db: DB, d: Partial<AcpAgentDef>): AcpAgentDef {
  const name = String(d.name ?? '').trim().slice(0, 40);
  const command = String(d.command ?? '').trim();
  if (!name || !command) throw new HttpError(400, 'Give the agent a name and the command that starts it');
  const args = Array.isArray(d.args) ? d.args.map(String).filter((a) => a.length) : [];
  const env = d.env && typeof d.env === 'object' ? Object.fromEntries(Object.entries(d.env).filter(([k]) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(k)).map(([k, v]) => [k, String(v)])) : undefined;
  const id = d.id && /^[a-z0-9-]{1,40}$/.test(d.id) ? d.id : `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'agent'}-${crypto.randomBytes(2).toString('hex')}`;
  if (id === CONSOLE_ID) throw new HttpError(400, 'Custom is built in');
  const def: AcpAgentDef = { id, name, command, args, env };
  kvSet(db, 'acp_agents', JSON.stringify([...ownAgents(db).filter((a) => a.id !== id), def]));
  return def;
}

export function removeAcpAgent(db: DB, id: string) {
  if (id === CONSOLE_ID) throw new HttpError(400, 'Custom is built in');
  kvSet(db, 'acp_agents', JSON.stringify(ownAgents(db).filter((a) => a.id !== id)));
}

/** The command's full path when it is installed (on PATH or given as a path). */
export function findCommand(cmd: string, env: Record<string, string> = process.env as Record<string, string>): string | null {
  if (!WIN && cmd.includes('/')) return fs.existsSync(cmd) ? cmd : null;
  // On Windows with its ending: gemini is gemini.cmd (the runner starts it through Node.js).
  return which(cmd, env);
}

export const acpTranscriptPath = (id: string) => path.join(ACP_DIR, `${id}.jsonl`);

/** The agent's own id for a session, from its transcript (to continue it). */
export function acpSessionOf(file: string): string | undefined {
  try {
    let found: string | undefined;
    for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
      if (!line.includes('"acpSession"')) continue;
      try {
        found = JSON.parse(line).acpSession ?? found;
      } catch {}
    }
    return found;
  } catch {
    return undefined;
  }
}

/** The ACP session that last had the app's instructions, from the transcript. */
function briefedSession(file: string): string | undefined {
  try {
    let found: string | undefined;
    for (const line of fs.readFileSync(file, 'utf8').split('\n')) if (line.startsWith('{"t":"briefed"')) found = /"of":"([^"]*)"/.exec(line)?.[1] ?? found;
    return found;
  } catch {
    return undefined;
  }
}

/** The running totals an ACP session last reported, from the transcript. */
function lastUsage(file: string, of: string): { of: string; in: number; out: number; cached: number; usd?: number } | undefined {
  let session = '';
  let found: { of: string; in: number; out: number; cached: number; usd?: number } | undefined;
  try {
    for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
      if (line.includes('"acpSession"') && /^\{"t":"(session|meta)"/.test(line)) session = /"acpSession":"([^"]*)"/.exec(line)?.[1] ?? session;
      if (session !== of || !line.includes('"usage_update"')) continue;
      try {
        const u = JSON.parse(line).u ?? {};
        const n = u._meta?.hydor ?? u._meta?.naget ?? {};
        found = { of, in: n.tokensIn ?? found?.in ?? 0, out: n.tokensOut ?? found?.out ?? 0, cached: n.tokensCached ?? found?.cached ?? 0, usd: typeof u.cost?.amount === 'number' ? u.cost.amount : found?.usd };
      } catch {}
    }
  } catch {}
  return found;
}

// ---- a running session ----------------------------------------------------------------------------

export interface AcpOpts {
  cwd: string;
  /** The app's id for the session (its transcript is <id>.jsonl). */
  id: string;
  def: AcpAgentDef;
  /** Continue this ACP session (session/load), when the agent can. */
  acpSession?: string;
  transcript: string;
  mode?: string;
  model?: string;
  /** The reasoning effort to set, when the agent takes one (Grok Build). */
  effort?: string;
  /** The added account it runs as (its environment is set for it); none for the program's own sign-in. */
  account?: string;
  /** This app's MCP address for the session (show_html), for agents that take HTTP MCP servers. */
  pageServer?: string;
  /** What the app's capabilities add: instructions, MCP servers (server/features). */
  add?: GivenAdditions;
}

/**
 * Whether a Grok Build turn stopped on the plan's usage limit (not a short throttle). Its error kinds `usage_limit_reached` and
 * `usage_pool_exhausted` and its sentences ("You hit your weekly limit.", "You've hit the credit limit for your plan.", "run out of
 * credits", HTTP 402) say so; `rate_limited`, `global_rate_limit` and `concurrency_limit` are throttles that pass by themselves.
 */
const PLAN_KINDS = /usage_limit_reached|usage_pool_exhausted/i;
const PLAN_SENTENCE = /\bhit (?:your|the) (?:(?:weekly|daily|monthly|hourly|session|free|usage|credit|spending|plan)\s+)*(?:limit|cap)\b|\brun out of credits\b|\bstatus (?:code )?:?\s*402\b/i;
/** A turn's whole answer that is only that sentence (a short text, at most a few plain words before it). */
const PLAN_ANSWER = /^[\w' ]{0,20}?(?:\bhit (?:your|the) (?:(?:weekly|daily|monthly|hourly|session|free|usage|credit|spending|plan)\s+)*(?:limit|cap)\b|\brun out of credits\b)/i;

export function planLimitHit(turn: { error?: string; code?: number; data?: unknown; text?: string; tools?: number }): boolean {
  if (turn.error != null) {
    let data = '';
    try {
      data = turn.data == null ? '' : JSON.stringify(turn.data).slice(0, 2000);
    } catch {}
    const said = `${turn.error} ${data}`;
    return turn.code === 402 || PLAN_KINDS.test(said) || PLAN_SENTENCE.test(said);
  }
  // No error: the agent's own words, when they are all it said in the turn.
  const text = (turn.text ?? '').trim();
  return !turn.tools && text.length > 0 && text.length <= 160 && PLAN_ANSWER.test(text);
}

/** "143h57m55s", "2h 39m", "1d2h", "45s": a duration in ms, or null. */
export function durationMs(t: string): number | null {
  let ms = 0;
  let any = false;
  for (const [, n, u] of t.matchAll(/(\d+)\s*([dhms])/gi)) {
    any = true;
    ms += Number(n) * { d: 86_400_000, h: 3_600_000, m: 60_000, s: 1000 }[u.toLowerCase() as 'd' | 'h' | 'm' | 's'];
  }
  return any ? ms : null;
}

/**
 * Whether an Antigravity CLI turn stopped on the plan's quota, which limit, and when it lifts. Its error (in an API error too:
 * "RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets
 * in 2h39m52s.") or, with none, the agent's whole short answer or the ⚠ notice that ends its reply says so; a weekly quota error, or "Your AI credits balance is
 * too low to continue." Short rate limits agy waits out by itself (up to four minutes) and never shows; a refusal that only
 * says RESOURCE_EXHAUSTED or 429 may be one of those, or Google turning the client away, and is not taken for the plan's.
 */
export function antigravityLimit(turn: { error?: string; data?: unknown; text?: string; tools?: number }, now = Date.now()): { label: string; resetsAt: number | null } | null {
  let said = '';
  if (turn.error != null) {
    let data = '';
    try {
      data = turn.data == null ? '' : JSON.stringify(turn.data).slice(0, 2000);
    } catch {}
    said = `${turn.error} ${data}`;
  } else {
    const text = (turn.text ?? '').trim();
    // Or its notice at the end of what it said, after work too ("… ⚠ Individual quota reached. … Resets in 2h37m15s.").
    if (!turn.tools && text.length <= 400) said = text;
    else said = agyLimitNotice(text)?.notice ?? '';
  }
  if (!said || !AGY_LIMIT.test(said)) return null;
  const left = /\bresets? in\s+((?:\d+\s*[dhms]\s*)+)/i.exec(said);
  const ms = left ? durationMs(left[1]) : null;
  const label = /credits balance/i.test(said) ? 'AI credits' : /\bweek/i.test(said) ? 'Weekly limit' : /five[- ]hour|5[- ]hour/i.test(said) ? 'Five-hour limit' : 'Usage limit';
  return { label, resetsAt: ms != null ? now + ms : null };
}

/**
 * Whether Google wants the account verified before Antigravity CLI works again. Over ACP its sessions still open, and each
 * prompt ends as if answered, with nothing but "⚠ Verification Required" as the reply (agy 1.5.23): no error, no link
 * (Google's page is in the error of `agy -p /usage`, agyVerifyUrl). An error that says so counts too.
 */
export function agyVerifyNeeded(turn: { text?: string; error?: string; tools?: number }): boolean {
  if (turn.error && /verify your account|verification required/i.test(turn.error)) return true;
  const text = (turn.text ?? '').replace(/[⚠️]/g, '').trim();
  return !turn.tools && /^verification required\.?$/i.test(text);
}

/** Whether a Grok Build or Antigravity CLI turn's error is about its sign-in: its words (Grok Build's in `data` too), or ACP's "authentication required" code. */
function signInRefused(agent: 'grok' | 'antigravity', error: string, why?: { code?: number; data?: unknown }): boolean {
  if (why?.code === -32000 && agent === 'grok') return true;
  const detail = agent === 'grok' && typeof why?.data === 'string' ? why.data : '';
  return signedOutText(agent, `${error} ${detail} ${why?.code === -32000 ? 'authentication required' : ''}`);
}

/** What a turn used: tokens (fresh, out, read from cache), and dollars when its agent says. */
export interface TurnUse {
  in: number;
  out: number;
  cached: number;
  usd?: number;
}

/**
 * What a turn used, as the answer to its prompt says: Grok Build in `_meta.usage` (every call of the turn; its fields beside that
 * are the last call's alone), Antigravity CLI in `usage`. Grok Build's input holds what came from the cache, Antigravity CLI's does
 * not, as their totals show. Grok Build prices it too (`costUsdTicks`, 10^10 to a dollar), unless it knows only a part of it.
 */
export function turnUse(r: Json | null | undefined): TurnUse | null {
  const grok = r?._meta?.usage;
  const u: Json | undefined = grok && typeof grok === 'object' ? grok : r?.usage && typeof r.usage === 'object' ? r.usage : undefined;
  if (!u) return null;
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : 0);
  const [input, out, cached, total] = [num(u.inputTokens), num(u.outputTokens), num(u.cachedReadTokens), num(u.totalTokens)];
  if (!input && !out && !cached) return null;
  const fresh = cached && total && total < input + out + cached ? Math.max(0, input - cached) : input;
  const usd = !u.costIsPartial && !u.usageIsIncomplete && typeof u.costUsdTicks === 'number' && u.costUsdTicks > 0 ? u.costUsdTicks / 1e10 : undefined;
  return { in: fresh, out, cached, ...(usd !== undefined ? { usd } : {}) };
}

/** A request to go ahead the agent waits on: its call, the answers it takes, and the step. */
interface Asked {
  rpcId: string | number;
  options: Json[];
  tc: Json;
}

/** Why a turn ended when a restart of the app cut its agent's model call (its lead does not run it again a tier up for that). */
export const CUT_BY_RESTART = 'The app restarted while this turn was waiting for its model, so the turn stopped there: send a message to carry on';

/** Temporary refusal by an ACP agent while a turn waits for a permission/question or is being cancelled. */
function isTempSteerRefusal(e: unknown): boolean {
  const msg = String((e as Error)?.message ?? e ?? '');
  return /waiting for a permission|question answer|being cancelled/i.test(msg);
}

/** How long a concurrent session/prompt probe waits for an immediate rejection before treating it as accepted. */
const CONCURRENT_PROBE_MS = 60;

export class AcpLive extends LiveAdapter {
  readonly agent = 'acp' as const;
  rpc: RpcPeer;
  private acpSession?: string;
  private caps: Json = {};
  private loading = false;
  /** Open session/prompt RPC calls started in this run (steering agents can have more than one in flight). */
  private activePrompts = new Set<string>();
  /** Open session/prompt RPC ids from before a restart (or '*' for legacy transcripts without rpc ids). */
  private restoredPrompts = new Set<string>();
  /** Whether a logical turn is currently open in the transcript (remains open across cancel-and-reprompt steering). */
  private turnOpen = false;
  /** Waiters notified when activePrompts and restoredPrompts both empty. */
  private promptWaiters: (() => void)[] = [];
  /** Last settled prompt outcome held while a concurrently probed second prompt is still checking acceptance. */
  private deferredEnd: { r: { stopReason?: string; error?: string }; why?: { code?: number; data?: unknown; result?: Json } } | null = null;
  /** True while cancelling the current prompt to immediately continue with a follow-up (cancel-and-reprompt fallback). */
  private steeringCancel = false;
  /** True when interrupt() was called by the user, aborting any pending cancel-and-reprompt. */
  private userInterrupted = false;
  /** Usage accumulated across superseded/cancelled prompts within the same logical turn. */
  private turnUsage: TurnUse | null = null;
  private permissions = new Map<string, Asked>();
  /** The ACP session has had the app's instructions (they go with its first message), by its id. */
  private briefed?: string;
  /** The running totals the agent last reported (for its ACP session), to tell what each model call used. */
  private usage?: { of: string; in: number; out: number; cached: number; usd?: number };
  private calls = 0;
  /** What the turn running now has said and done, to tell a plan limit that stopped it (Grok Build). */
  private turn = { text: '', tools: 0 };
  /** Lines the agent printed in this run so far; each transcript entry notes how many were handled. */
  private ln = 0;
  /** After a restart: how far the replayed output was handled, the agent's requests answered, open turn prompt calls, and the mode of the program's and the model last set. */
  private caught: { handled: number; answered: Set<string>; prompts: Set<string>; own?: string; model?: string } | null = null;
  /** What the agent offers, for the pickers (its modes with the app's own beside them). */
  modes: AcpMode[] = [];
  models: ModelOption[] = [];
  /** Which of the agents with accounts this is: Antigravity CLI and Grok Build have modes of the app's own. */
  private readonly acct: 'grok' | 'antigravity' | null;
  /** The modes the program offers and the one it is in, and the app's mode on top of it, when the person picked one. */
  private offered: AcpMode[] = [];
  private own?: string;
  private app?: AppMode;
  /** The mode the program is being set to, until it has answered. */
  private going?: string;
  /** Reconnected after a restart of the app: until then nothing is said of the requests the replay asks again (what answers them is not set yet). */
  private back = false;
  /** The modes picked so far, set one after the other, so that the last one picked is the one that stays. */
  private picks = 0;
  private picking: Promise<unknown> = Promise.resolve();
  /** Auto's check of a step its rules say nothing of (the helper model's; set by the session manager), and its decisions in this turn. */
  review?: (step: StepInfo) => Promise<Verdict>;
  private verdicts = new Map<string, Promise<Verdict>>();
  /** The agent's thought-level option (Grok Build's `reasoning_effort`), when it has one: the values it takes and the one set. */
  private thought: { id: string; options: string[]; current?: string } | null = null;
  /** The config options that stand for the model and the mode, for an agent that offers them that way (Antigravity CLI). */
  private modelOption?: string;
  private modeOption?: string;
  /** The app's own tools this session has, by name (set by the session manager): its agent uses them without asking, as Claude Code and Codex do. */
  ownTools?: () => Set<string>;
  /** What to set once the running turn ends (configureNext), and its setting then, which the next message waits for. */
  private next: LiveConfig | null = null;
  private setting?: Promise<unknown>;
  /** True once boot() or restored() has opened the ACP session and read its offered modes/models. */
  private ready = false;
  /** Messages sent while boot() is still setting the mode, model and effort wait here, so they go with those set. */
  private readyWaiters: (() => void)[] = [];

  private untilReady(timeoutMs = 60_000): Promise<void> {
    if (this.ready || this.exited) return Promise.resolve();
    return new Promise((resolve) => {
      const t = setTimeout(done, timeoutMs);
      t.unref?.();
      function done() {
        clearTimeout(t);
        resolve();
      }
      this.readyWaiters.push(done);
    });
  }

  private nowReady() {
    this.ready = true;
    for (const fn of this.readyWaiters.splice(0)) fn();
  }

  constructor(
    runner: Runner,
    private o: AcpOpts,
  ) {
    super(runner);
    this.sessionId = o.id;
    this.transcriptPath = o.transcript;
    this.acct = acpAccountAgent(o.def);
    this.acpSession = o.acpSession;
    this.state.model = o.model;
    this.state.mode = o.mode;
    this.rpc = new RpcPeer((m) => runner.writeLine(m), `ac-${crypto.randomBytes(3).toString('hex')}`);
    runner.on('line', (line: string, replay: boolean) => this.onLine(line, replay));
    this.on('exit', () => {
      for (const fn of this.readyWaiters.splice(0)) fn();
    });
  }

  private record(e: Json) {
    fs.appendFileSync(this.o.transcript, JSON.stringify({ ...e, ts: Date.now(), ln: this.ln }) + '\n');
    this.touch();
    this.emit('activity');
  }

  /** A line of the app's own in the session (shown to the person, never sent to the agent). */
  note(text: string) {
    this.record({ t: 'note', text });
  }

  /** Starts the protocol and opens the session: a new one, or the old one again when the agent can load it. */
  async boot(resume: boolean): Promise<void> {
    this.record({ t: 'run', run: this.runner.meta.runId });
    const init = await this.rpc.call(
      'initialize',
      { protocolVersion: 1, clientCapabilities: { fs: { readTextFile: true, writeTextFile: true }, terminal: false }, clientInfo: { name: 'hydor', title: 'Hydor', version: config.version } },
      60_000,
    );
    this.caps = init?.agentCapabilities ?? {};
    const offered = new Set<string>(Array.isArray(init?.authMethods) ? init.authMethods.map((m: Json) => String(m?.id ?? '')) : []);
    // The app's own server and the capabilities' servers: by address for agents that take HTTP, else commands.
    const http = !!this.caps.mcpCapabilities?.http;
    this.state.offers = { images: !!this.caps.promptCapabilities?.image, reopen: !!this.caps.loadSession, toolsByAddress: http };
    const pairs = (o?: Record<string, string>) => Object.entries(o ?? {}).map(([name, value]) => ({ name, value }));
    // An agent that takes servers only as commands (stdio is the one every ACP agent must take) gets the HTTP ones through a bridge.
    // The address goes in the bridge's environment, never on its command line, which anyone on the computer can list:
    // the app's own carries the run's token.
    const bridged = (name: string, url: string, headers?: Record<string, string>) => ({
      name,
      command: process.execPath,
      args: [path.join(APP_ROOT, 'dist/server/mcpbridge.js')],
      env: pairs({ HYDOR_MCP_URL: url, ...(headers && Object.keys(headers).length ? { HYDOR_MCP_HEADERS: JSON.stringify(headers) } : {}) }),
    });
    const mcpServers: unknown[] = Object.entries(this.o.add?.mcpServers ?? {}).flatMap(([name, d]): unknown[] =>
      d.type === 'http' ? (http ? [{ type: 'http', name, url: d.url, headers: pairs(d.headers) }] : [bridged(name, d.url, d.headers)]) : [{ name, command: d.command, args: d.args ?? [], env: pairs(d.env) }],
    );
    if (this.o.pageServer) mcpServers.push(http ? { type: 'http', name: PAGE_SERVER, url: this.o.pageServer, headers: [] } : bridged(PAGE_SERVER, this.o.pageServer));
    // Google's account check is no sign-out (its words hold a link with "/auth/" in it): the account is signed in.
    const unsigned = (e: unknown) => !/verify your account|verification required|eligib/i.test((e as Error).message) && (/auth/i.test((e as Error).message) || (e as { code?: number }).code === -32000);
    const auth = (e: unknown) => {
      if (!unsigned(e)) throw e;
      // Grok Build and Antigravity CLI sign in here, in Settings → Agents → Accounts; other agents in their own CLI (in a
      // terminal), once. Not a 401: the page takes that for its own sign-in to Hydor having ended. `signIn` says which
      // account to sign in to, and the page offers it (the start page then starts the session).
      const acct = acpAccountAgent(this.o.def);
      if (acct)
        throw new HttpError(409, `${this.o.def.name} is not signed in: sign in with your ${acct === 'grok' ? 'Grok' : 'Google'} account in Settings → Agents → Accounts, then try again.`, {
          signIn: { agent: acct, ...(this.o.account ? { account: this.o.account } : {}) },
        });
      throw new HttpError(409, `${this.o.def.name} is not signed in. Run ${SIGN_IN[this.o.def.id] ?? this.o.def.command} once in a terminal and sign in there, then try again.`);
    };
    // An agent that wants a sign-in named first (Grok Build) is asked to use one it offers that needs nobody at a browser, once.
    let asked = false;
    const signedIn = async (go: () => Promise<Json>): Promise<Json> => {
      try {
        return await go();
      } catch (e) {
        const methodId = !asked && unsigned(e) ? HEADLESS_AUTH.find((m) => offered.has(m)) : undefined;
        if (!methodId) throw e;
        asked = true;
        await this.rpc.call('authenticate', { methodId, _meta: { headless: true } }, 60_000);
        return go();
      }
    };
    // An agent that refuses MCP servers in the session's request (OpenClaw's bridge does) is asked again without them.
    let noted = false;
    const open = (method: string, params: Json) =>
      this.rpc.call(method, { ...params, mcpServers }, 120_000).catch((e: Error) => {
        if (!mcpServers.length || !/mcp/i.test(e.message)) throw e;
        if (!noted) this.record({ t: 'note', text: `${this.o.def.name} does not take MCP servers from the app: its own tools only.` });
        noted = true;
        return this.rpc.call(method, { ...params, mcpServers: [] }, 120_000);
      });
    let loaded = false;
    if (resume && this.acpSession && this.caps.loadSession) {
      // The agent replays the conversation as updates: the transcript has it already.
      this.loading = true;
      try {
        const r = await signedIn(() => open('session/load', { sessionId: this.acpSession, cwd: this.o.cwd })).catch(auth);
        this.offers(r);
        loaded = true;
      } catch (e) {
        // Not signed in is said as it is; an agent that no longer has the session (its folder gone) starts a new one.
        if (e instanceof HttpError) throw e;
        this.record({ t: 'note', text: `${this.o.def.name} could not reopen this session (${(e as Error).message.slice(0, 200)}): it starts afresh here, without the conversation above.` });
      } finally {
        this.loading = false;
      }
    }
    if (!loaded) {
      if (resume && this.acpSession && !this.caps.loadSession) this.record({ t: 'note', text: `${this.o.def.name} cannot reopen earlier sessions: it starts afresh here, without the conversation above.` });
      const r = await signedIn(() => open('session/new', { cwd: this.o.cwd })).catch(auth);
      this.acpSession = String(r?.sessionId ?? '');
      if (!this.acpSession) throw new Error('The agent did not open a session');
      this.record({ t: 'session', acpSession: this.acpSession });
      this.offers(r);
    }
    // The mode asked for, when it is one it can be in; else the one it is in.
    if (this.acct) this.state.mode = this.own ?? DEFAULT_MODE;
    let appliedMode: string | undefined;
    if (this.o.mode && this.modes.some((m) => m.id === this.o.mode)) {
      appliedMode = this.o.mode;
      await this.setMode(appliedMode, true).catch(() => {});
    }
    if (this.o.model && this.models.some((m) => m.value === this.o.model)) await this.setModel(this.o.model).catch(() => {});
    // The effort too, when the agent takes it for the model now set (it is skipped when the model does not take it).
    if (this.o.effort && this.takesEffort(this.o.effort)) await this.setEffort(this.o.effort).catch(() => {});
    // A permission switch that arrived while boot() was running takes effect before the first turn starts.
    while (this.o.mode && this.o.mode !== appliedMode && this.modes.some((m) => m.id === this.o.mode)) {
      appliedMode = this.o.mode;
      await this.setMode(appliedMode, true).catch(() => {});
    }
    this.nowReady();
    // A turn a message opened while this ran (one sent as soon as the session was open) keeps showing as working.
    this.state.status = this.approvals.size ? 'waiting' : this.turnOpen ? 'working' : 'idle';
    this.changed();
  }

  private get prompting(): boolean {
    return this.activePrompts.size > 0 || this.restoredPrompts.size > 0;
  }

  private wakePromptWaiters() {
    if (this.prompting) return;
    for (const fn of this.promptWaiters.splice(0)) fn();
  }

  private waitPromptIdle(timeoutMs = 5_000): Promise<boolean> {
    if (!this.prompting) return Promise.resolve(true);
    return new Promise((resolve) => {
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        const i = this.promptWaiters.indexOf(onIdle);
        if (i >= 0) this.promptWaiters.splice(i, 1);
        resolve(ok);
      };
      const onIdle = () => finish(true);
      const timer = setTimeout(() => finish(!this.prompting), timeoutMs);
      timer.unref?.();
      this.promptWaiters.push(onIdle);
    });
  }

  /** Reconnected after the server restarted: the session is open; a turn still going shows as working until it ends. */
  restored() {
    this.catchUp();
    // Requests asked again during the replay: answered as the mode says, else they keep it waiting for you.
    this.nowReady();
    this.back = true;
    this.reconsider();
    this.state.status = this.approvals.size ? 'waiting' : this.prompting ? 'working' : 'idle';
    this.changed();
  }

  /**
   * After a restart the runner replays all the agent printed in this run. The transcript says how far
   * that was handled (and which of the agent's requests were answered), whether a turn is open, and the
   * mode and the model the session was last set to.
   */
  private catchUp() {
    if (this.caught) return this.caught;
    const run = `{"t":"run","run":${JSON.stringify(this.runner.meta.runId)}`;
    let prompted = 0;
    let ended = 0;
    let openRpcs = new Set<string>();
    let inRun = false;
    let handled = 0;
    let model: string | undefined;
    let picked: { mode: string; app?: Answers } | undefined;
    let own: string | undefined;
    let answered = new Set<string>();
    let all = new Set<string>();
    try {
      fs.readFileSync(this.o.transcript, 'utf8')
        .split('\n')
        .forEach((l, i) => {
          if (l.startsWith('{"t":"prompt"')) {
            prompted = i + 1;
            const rpc = /"rpc":"([^"]*)"/.exec(l)?.[1];
            if (rpc) openRpcs.add(rpc);
          } else if (l.startsWith('{"t":"end"')) {
            ended = i + 1;
            openRpcs = new Set();
          } else if (l.startsWith('{"t":"run"')) {
            inRun = l.startsWith(run);
            if (inRun) answered = new Set();
            openRpcs = new Set();
          } else if (l.startsWith('{"t":"rpc"')) {
            const id = /"id":"([^"]*)"/.exec(l)?.[1];
            if (id != null) (inRun ? answered : all).add(id);
          } else if (inRun && l.startsWith('{"t":"mode"')) {
            const m: Json = JSON.parse(l);
            picked = { mode: String(m.mode), ...(m.app ? { app: m.app as Answers } : {}) };
            own = m.own ?? own;
          } else if (inRun && l.startsWith('{"t":"model"')) model = JSON.parse(l).model;
          else if (inRun && l.startsWith('{"t":"update"') && l.includes('"current_mode_update"')) {
            const u: Json = JSON.parse(l).u;
            if (u?.sessionUpdate === 'current_mode_update' && u.currentModeId) own = String(u.currentModeId);
          }
          if (inRun) handled = Math.max(handled, Number(/"ln":(\d+)\}$/.exec(l)?.[1] ?? 0));
        });
    } catch {}
    const open = prompted > ended;
    this.turnOpen = open;
    const prompts = open ? (openRpcs.size ? openRpcs : new Set(['*'])) : new Set<string>();
    this.restoredPrompts = new Set(prompts);
    // A transcript from before runs were noted: take all of it as handled.
    this.caught = { ...(handled || answered.size ? { handled, answered } : { handled: Infinity, answered: all }), prompts, own, model };
    // The mode as it was left: a session taken out of Bypass, say, does not come back in the one it started with.
    this.own = own ?? this.own;
    if (picked?.app) this.app = { id: picked.mode, answers: picked.app, own: own ?? '' };
    if (model) this.state.model = model;
    this.showMode(picked?.mode);
    return this.caught;
  }

  /** What a line handled before the restart said of what the agent offers (its modes, models and options), for the pickers. */
  private recall(m: Json) {
    const u: Json | undefined = m.method === 'session/update' ? m.params?.update : undefined;
    const r: Json | undefined = m.id != null && !m.method && m.result && typeof m.result === 'object' ? m.result : undefined;
    if (r?.agentCapabilities && typeof r.agentCapabilities === 'object') this.caps = r.agentCapabilities;
    if (r?.agentCapabilities && typeof r.agentCapabilities === 'object') this.state.offers = { images: !!this.caps.promptCapabilities?.image, reopen: !!this.caps.loadSession, toolsByAddress: !!this.caps.mcpCapabilities?.http };
    const options = u?.sessionUpdate === 'config_option_update' ? u.configOptions : r && !r.modes && !r.models ? r.configOptions : undefined;
    if (r && (r.modes || r.models)) this.offers(r);
    else if (Array.isArray(options)) this.optionsChanged(options);
    else return;
    // The transcript says which mode and model were set since; those among the agent's options say it there.
    if (!this.modeOption && this.caught?.own !== undefined) this.own = this.caught.own;
    this.showMode();
    if (!this.modelOption && this.caught?.model) this.state.model = this.caught.model;
  }

  /** The modes the menu lists, and the one the session is in: the app's on top of the program's, unless that went into its Plan by itself. */
  private showMode(otherwise?: string) {
    this.modes = modeMenu(this.acct, this.offered);
    const mode = this.app && this.own !== 'plan' ? this.app.id : (this.own ?? otherwise);
    if (mode) this.state.mode = mode;
  }

  /** Modes and models the agent offers for the session (as `modes` and `models`, or as config options), and its plan. */
  private offers(r: Json | null | undefined) {
    if (Array.isArray(r?.modes?.availableModes)) {
      this.offered = r!.modes.availableModes.map((m: Json) => ({ id: String(m.id), name: String(m.name ?? m.id), description: m.description ?? undefined }));
      if (r!.modes.currentModeId) this.own = String(r!.modes.currentModeId);
    }
    this.thought = thoughtOption(r?.configOptions);
    const listed: Json[] | null = Array.isArray(r?.models?.availableModels) ? r!.models.availableModels : null;
    // Antigravity CLI offers its models both ways: as options, where the model and its thinking level are two choices, and as a
    // list with an entry for each pair of them. The options it is, unless the list's models say their own efforts (Grok Build's).
    const paired = !!listed && !!this.thought && !!selectOption(r?.configOptions, 'model') && !listed.some((m) => Array.isArray(m?._meta?.reasoningEfforts));
    if (listed && !paired) {
      this.models = acpModelOptions(r!.models, this.thought);
      if (r!.models.currentModelId) this.state.model = String(r!.models.currentModelId);
    }
    this.pickersFrom(r?.configOptions, !listed || paired, !Array.isArray(r?.modes?.availableModes));
    this.showMode();
    if (this.thought?.current) this.state.effort = this.thought.current;
    // Antigravity CLI names the account's plan (its tier) when a session opens.
    const tier = r?._meta?.antigravity?.tier;
    if (tier != null && tier !== '') this.emit('tier', tier);
  }

  /** The model and mode pickers from config options, for an agent that offers them only that way (Antigravity CLI). */
  private pickersFrom(configOptions: unknown, models: boolean, modes: boolean) {
    const m = models || this.modelOption ? selectOption(configOptions, 'model') : null;
    if (m) {
      this.modelOption = m.id;
      this.models = m.values.map((v) => ({ value: v.value, label: v.name, description: v.description, efforts: this.thought?.options ?? [], isDefault: v.value === m.current ? true : undefined }));
      if (m.current) this.state.model = m.current;
    }
    const o = modes || this.modeOption ? selectOption(configOptions, 'mode') : null;
    if (o) {
      this.modeOption = o.id;
      this.offered = o.values.map((v) => ({ id: v.value, name: v.name, description: v.description }));
      if (o.current) this.own = o.current;
      this.showMode();
    }
  }

  /** The agent's own change to its options (after a model switch, say): the thought level, and the efforts the current model takes. */
  private optionsChanged(configOptions: unknown) {
    if (this.modelOption || this.modeOption) {
      this.pickersFrom(configOptions, false, false);
      this.changed();
    }
    const thought = thoughtOption(configOptions);
    if (!thought) {
      // Its options come whole: the model picked has no thinking levels (Antigravity CLI's Orchestrators).
      if (this.modelOption && Array.isArray(configOptions)) {
        this.thought = null;
        this.state.effort = undefined;
        this.models = this.models.map((m) => (m.value === this.state.model ? { ...m, efforts: [] } : m));
        this.changed();
      }
      return;
    }
    const was = this.thought?.options ?? [];
    this.thought = thought;
    if (thought.current) this.state.effort = thought.current;
    // A model that takes the session's thought levels (it has no list of its own) takes the new ones; Grok Build's own lists stay.
    this.models = this.models.map((m) => (m.value === this.state.model && (!m.efforts.length || m.efforts.join() === was.join()) ? { ...m, efforts: thought.options } : m));
    this.changed();
  }

  /** Whether the current model takes this effort. */
  private takesEffort(effort: string) {
    if (!this.thought) return false;
    const m = this.models.find((x) => x.value === this.state.model);
    return m ? m.efforts.includes(effort) : this.thought.options.includes(effort);
  }

  private async setEffort(effort: string) {
    if (!this.thought) throw new Error('This agent has no effort to set');
    await this.rpc.call('session/set_config_option', { sessionId: this.acpSession, configId: this.thought.id, value: effort }, 15_000);
    this.state.effort = effort;
  }

  private onLine(line: string, replay: boolean) {
    this.ln++;
    let m: Json;
    try {
      m = JSON.parse(line);
    } catch {
      return;
    }
    // Replayed lines the app handled before the restart are skipped, except the agent's requests it had
    // not answered yet: those are asked again. Lines printed while the server was down are new.
    if (replay) {
      const c = this.catchUp();
      if (this.ln <= c.handled) {
        if (m.id != null && m.method && !c.answered.has(String(m.id))) this.onRequest(m, replay);
        else this.recall(m);
        return;
      }
    }
    this.touch();
    if (this.rpc.settle(m)) return;
    if (m.id != null && m.method) return void this.onRequest(m, replay);
    if (m.method === 'session/update') {
      const u = m.params?.update;
      if (!u || this.loading) return;
      if (u.sessionUpdate === 'usage_update') this.callFrom(u);
      if (this.prompting) {
        if (u.sessionUpdate === 'agent_message_chunk' && typeof u.content?.text === 'string') this.turn.text = (this.turn.text + u.content.text).slice(-2000);
        else if (u.sessionUpdate === 'tool_call' || u.sessionUpdate === 'tool_call_update') this.turn.tools++;
      }
      // Its word that it took up the mode it was just set to is no news.
      if (u.sessionUpdate !== 'current_mode_update' || (u.currentModeId !== this.own && u.currentModeId !== this.going)) this.record({ t: 'update', u });
      if (u.sessionUpdate === 'current_mode_update' && u.currentModeId) {
        this.own = String(u.currentModeId);
        this.showMode();
        this.changed();
        this.reconsider();
      }
      if (u.sessionUpdate === 'config_option_update') this.optionsChanged(u.configOptions);
      return;
    }
    // Custom settled an open permission card on its own after a permission mode switch.
    if (m.method === '_hydor/permission_settled') {
      const id = m.params?.id != null ? String(m.params.id) : '';
      if (id && this.permissions.has(id)) {
        this.permissions.delete(id);
        this.record({ t: 'rpc', id });
        if (this.approvals.delete(id)) {
          if (this.state.status === 'waiting' && !this.approvals.size) this.state.status = 'working';
          this.changed();
        }
      }
      return;
    }
    // The answer to a prompt sent before the server restarted (its call is gone): the turn ended, as the agent says, or
    // with what went wrong. Its model call cut by the restart (Custom's on a plan's model asks through the app) says so.
    if (m.id != null && this.restoredPrompts.size > 0 && this.answersOpenPrompt(String(m.id), m)) {
      const id = String(m.id);
      if (this.restoredPrompts.has(id)) this.restoredPrompts.delete(id);
      else this.restoredPrompts.delete('*');
      if (!m.error) return void this.promptSettled(id, { stopReason: m.result.stopReason ?? 'end_turn' }, { result: m.result });
      const said = String(m.error.message ?? 'The turn failed');
      this.promptSettled(id, { error: /^(terminated|fetch failed)$|ECONNRESET|ECONNREFUSED|socket hang up|other side closed/i.test(said) ? CUT_BY_RESTART : said }, { code: m.error.code, data: m.error.data });
    }
  }

  /** Whether an answer no call of this server waits for is the one to an open turn's prompt, sent before a restart. */
  private answersOpenPrompt(id: string, m: Json): boolean {
    const ended = !!m.result && typeof m.result === 'object' && 'stopReason' in m.result;
    if (this.restoredPrompts.has(id)) return ended || !!m.error;
    // A transcript from before prompts noted their call: a turn's end from any call, or an error to an earlier server's call.
    return this.restoredPrompts.has('*') && (ended || (!!m.error && !this.rpc.owns(id)));
  }

  /**
   * A model call's use, from how the agent's running totals grew (Custom sends them after each call, with
   * the cost when it knows the price; another agent may send the cost alone). The totals before the first
   * report in this run come from the transcript, so a reopened session's history is not counted again.
   */
  private callFrom(u: Json) {
    const of = this.acpSession ?? '';
    const n = u._meta?.hydor ?? u._meta?.naget ?? {};
    const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : undefined);
    // How full the model's context is (ACP's used and size), and where it goes by part when Custom says so.
    if (num(u.used) && num(u.size)) {
      this.state.contextTokens = u.used;
      this.state.contextWindow = u.size;
      const parts = n.context && typeof n.context === 'object' ? Object.entries(n.context as Record<string, unknown>).filter(([k, v]) => (CONTEXT_PARTS as readonly string[]).includes(k) && num(v)) : [];
      this.state.contextParts = parts.length ? (Object.fromEntries(parts) as LiveState['contextParts']) : undefined;
      this.changed();
    }
    const usd = num(u.cost?.amount) !== undefined && (u.cost.currency ?? 'USD') === 'USD' ? u.cost.amount : undefined;
    const was = this.usage?.of === of ? this.usage : lastUsage(this.o.transcript, of);
    const now = { of, in: num(n.tokensIn) ?? was?.in ?? 0, out: num(n.tokensOut) ?? was?.out ?? 0, cached: num(n.tokensCached) ?? was?.cached ?? 0, usd: usd ?? was?.usd };
    this.usage = now;
    const tokens = { in: Math.max(0, now.in - (was?.in ?? 0)), cached: Math.max(0, now.cached - (was?.cached ?? 0)), out: Math.max(0, now.out - (was?.out ?? 0)) };
    const dUsd = usd !== undefined ? Math.max(0, usd - (was?.usd ?? 0)) : undefined;
    if (!tokens.in && !tokens.out && !tokens.cached && !dUsd) return;
    const call: ModelCall = { id: `acp-${this.runner.meta.runId}-${++this.calls}`, model: typeof n.model === 'string' ? n.model : this.state.model, tokens, usd: dUsd };
    this.emit('call', call);
  }

  /** Answers a request from the agent, and notes that it was answered (for a restart). */
  private reply(id: string | number, result: unknown, error?: string, code = -32002) {
    if (error) this.rpc.respondError(id, code, error);
    else this.rpc.respond(id, result);
    this.record({ t: 'rpc', id: String(id) });
  }

  private onRequest(m: Json, replay = false) {
    const p: Json = m.params ?? {};
    switch (m.method) {
      case 'session/request_permission': {
        const tc: Json = p.toolCall ?? {};
        const id = String(m.id);
        const options: Json[] = Array.isArray(p.options) ? p.options : [];
        this.permissions.set(id, { rpcId: m.id, options, tc });
        if (!replay || this.back) this.consider(id);
        return;
      }
      case 'fs/read_text_file': {
        try {
          let text = fs.readFileSync(String(p.path), 'utf8');
          if (p.line || p.limit) {
            const lines = text.split('\n');
            const from = Math.max(0, (Number(p.line) || 1) - 1);
            text = lines.slice(from, p.limit ? from + Number(p.limit) : undefined).join('\n');
          }
          this.reply(m.id, { content: text });
        } catch (e) {
          this.reply(m.id, null, (e as Error).message);
        }
        return;
      }
      case 'fs/write_text_file': {
        try {
          fs.mkdirSync(path.dirname(String(p.path)), { recursive: true });
          fs.writeFileSync(String(p.path), String(p.content ?? ''));
          this.reply(m.id, null);
        } catch (e) {
          this.reply(m.id, null, (e as Error).message);
        }
        return;
      }
      default:
        this.reply(m.id, null, `${m.method} is not supported by this client`, -32601);
    }
  }

  /** What the app answers for the agent now: in a mode of its own, while the program has not gone into its Plan by itself. */
  private get answers(): Answers | undefined {
    return this.app && this.own !== 'plan' ? this.app.answers : undefined;
  }

  /** What becomes of a step the agent asks about: the app's answer, when it has one for it, else a card for the person. */
  private consider(id: string, again = false) {
    const p = this.permissions.get(id);
    if (!p) return;
    // An ACP agent may ask before every MCP tool (Antigravity CLI and Grok Build do). The app's own are no different
    // there than in Claude Code and Codex: used without asking, those that need the person's word asking for it themselves.
    const own = this.isOwnTool(p.tc) ? p.options.find((o) => o?.kind === 'allow_once' && o.optionId != null) : undefined;
    if (own) return this.allow(id, own.optionId);
    // ACP has no common switch for native search. Reject it when a client asks for permission,
    // including in Full access. Never classify a file search by its generic "search" kind.
    const name = p.tc.name || p.tc.title;
    const tool = name === 'use_tool' ? p.tc.rawInput?.tool_name : name;
    if (this.o.pageServer && this.o.def.id !== CONSOLE_ID && /^(?:Run )?(?:web[_ -]?search|search[_ -]?web|google[_ -]?(?:web[_ -]?)?search|internet[_ -]?search)$/i.test(tool ?? '')) {
      const deny = p.options.find((o) => o?.kind === 'reject_once' && o.optionId != null);
      if (deny) return this.allow(id, deny.optionId);
      this.reply(p.rpcId, { outcome: { outcome: 'cancelled' } });
      this.permissions.delete(id);
      return;
    }
    const yes = goAhead(p.tc, p.options);
    // The person's rules (server/rules): a Block refuses the step, an Allow lets it through, and an Ask shows its card in
    // every mode. Custom checks its steps against them itself, before it asks (server/agent/main.ts).
    const v = this.o.def.id !== CONSOLE_ID && this.rules ? this.ruleOf(p, again) : null;
    if (v?.action === 'block') {
      const no = p.options.find((o) => String(o?.kind ?? '').startsWith('reject') && o.optionId != null);
      if (no) return this.allow(id, no.optionId);
    }
    if (v?.action === 'allow' && yes !== undefined) return this.allow(id, yes);
    if (v?.action === 'ask' || v?.action === 'block') return this.card(id, p, undefined, v);
    const answers = yes !== undefined ? this.answers : undefined;
    if (answers === 'bypass') this.allow(id, yes!);
    else if (answers) void this.check(id, p, answers, yes!);
    else this.card(id, p);
  }

  /** The steps still open, after a change of mode: the app's answers where it has them now, else their cards. */
  private reconsider() {
    for (const id of [...this.permissions.keys()]) {
      // Switching Antigravity CLI into its native Accept edits also lets an already-open folder edit card go ahead.
      const p = this.permissions.get(id);
      if (p && !this.app && this.acct === 'antigravity' && this.state.mode === 'accept-edits' && this.own === 'accept-edits' && this.approvals.has(id)) {
        const yes = goAhead(p.tc, p.options);
        if (yes !== undefined && p.tc.kind === 'edit' && autoRules(p.tc, this.o.cwd)?.decision === 'allow') {
          this.allow(id, yes);
          continue;
        }
      }
      this.consider(id, true);
    }
  }

  /** The rules' verdict for a step this agent asks about. */
  private ruleOf(p: Asked, quiet: boolean): RuleVerdict | null {
    const calls = acpCalls(p.tc, this.o.cwd);
    return calls.length ? this.rules!.check(calls, { via: this.o.def.name, quiet }) : null;
  }

  /** Auto's check of a step (or, in Accept edits, whether it is an edit in the folder): it goes ahead, or the person is asked. */
  private async check(id: string, p: Asked, answers: Answers, yes: string) {
    const v = answers === 'auto' ? await this.verdict(p.tc) : p.tc.kind === 'edit' ? autoRules(p.tc, this.o.cwd) : null;
    // Answered meanwhile, ended with its turn, or under another mode now (which considered it again).
    if (this.permissions.get(id) !== p || this.answers !== answers) return;
    if (v?.decision !== 'allow') return this.card(id, p, answers === 'auto' ? v?.reason : undefined);
    // The step says why it went ahead, as Custom's do.
    if (answers === 'auto' && p.tc.toolCallId) this.record({ t: 'update', u: { sessionUpdate: 'tool_call_update', toolCallId: p.tc.toolCallId, _meta: { auto: `Auto: ${v.reason}` } } });
    this.allow(id, yes);
  }

  /** What Auto decides of a step: by its rules, else by the check, whose answer holds for the turn. */
  private verdict(tc: Json): Promise<Verdict> | Verdict {
    const said = autoRules(tc, this.o.cwd);
    if (said) return said;
    const none: Verdict = { decision: 'ask', reason: 'there is no reviewer to check it' };
    if (!this.review) return none;
    const step = reviewInfo(tc, this.o.cwd);
    const sig = JSON.stringify(step);
    let v = this.verdicts.get(sig);
    if (!v) this.verdicts.set(sig, (v = this.review(step).catch(() => none)));
    return v;
  }

  /** The app lets a step go ahead, this once. */
  private allow(id: string, optionId: string) {
    const p = this.permissions.get(id);
    if (!p) return;
    this.reply(p.rpcId, { outcome: { outcome: 'selected', optionId } });
    this.permissions.delete(id);
    if (!this.approvals.delete(id)) return;
    if (this.state.status === 'waiting' && !this.approvals.size) this.state.status = 'working';
    this.changed();
  }

  /** Asks the person about a step; `why`: what Auto's check said of it; `ruled`: the rule that asks about it. */
  private card(id: string, p: Asked, why?: string, ruled?: RuleVerdict) {
    if (this.approvals.has(id)) return;
    const { title, ...shown } = stepCard(p.tc, acpText(p.tc.content), acpDiffs(p.tc.content));
    const calls = acpCalls(p.tc, this.o.cwd);
    this.approvals.set(id, {
      id,
      itemId: p.tc.toolCallId,
      ...shown,
      ...(calls.length ? { calls: slimCalls(calls) } : {}),
      ...(ruled?.rule ? { rule: { ...ruled.rule, ...(ruled.unsure ? { unsure: true } : {}) } } : {}),
      title: why ? `Auto: ${why} · ${title}` : title,
      options: p.options.map(
        (o): ApprovalOption => ({ id: String(o.optionId), label: String(o.name ?? o.optionId), style: String(o.kind).startsWith('reject') || /^(no|deny|decline|cancel|reject)\b/i.test(String(o.name ?? '')) ? 'danger' : o.kind === 'allow_once' ? 'primary' : 'default' }),
      ),
      createdAt: Date.now(),
    });
    this.state.status = 'waiting';
    this.changed();
  }

  /** Whether a step the agent asks about is one of the app's own tools, as its program names it, and one this session has. */
  private isOwnTool(tc: Json): boolean {
    if (this.o.def.id === CONSOLE_ID || !this.o.pageServer || ['execute', 'edit', 'delete', 'move'].includes(tc.kind)) return false;
    const own = ownToolOf(tc);
    try {
      return !!own && !!this.ownTools?.().has(own);
    } catch {
      return false;
    }
  }

  /**
   * The app's instructions, once per ACP session, for an agent other than Custom (which reads them before
   * each turn): before the first message of a new session, or of one opened before they were sent.
   */
  private briefing(): Json[] {
    const instructions = this.o.def.id === CONSOLE_ID ? [] : (this.o.add?.instructions ?? []).filter((t) => t.trim());
    if (!instructions.length || !this.acpSession) return [];
    this.briefed ??= briefedSession(this.o.transcript) ?? '';
    if (this.briefed === this.acpSession) return [];
    this.briefed = this.acpSession;
    this.record({ t: 'briefed', of: this.acpSession });
    return [{ type: 'text', text: acpBriefing(instructions) }];
  }

  /** Starts a session/prompt call (either opening a fresh turn or continuing one after cancel-and-reprompt). */
  private startPrompt(id: string, text: string, images: ImageInput[], prompt: Json[], joined = false) {
    const rpcId = this.rpc.nextId();
    // With the id of the call that carries it, so its answer is known for the turn's end after a restart.
    this.record({ t: 'prompt', id, text, images: images.length || undefined, ...(joined ? { joined: true } : {}), rpc: rpcId });
    const opening = !this.turnOpen;
    this.turnOpen = true;
    this.activePrompts.add(rpcId);
    if (opening) {
      this.limitStopped = false;
      this.signedOut = false;
      this.userInterrupted = false;
      this.verdicts.clear();
      this.turn = { text: '', tools: 0 };
      this.turnUsage = null;
      this.state.status = 'working';
      this.state.turnStartedAt = Date.now();
      this.state.error = undefined;
      this.changed();
    }
    // The call returns when the turn ends, however long that takes.
    this.rpc
      // Custom keeps the prompt's id with the turn: forks and "Edit from here" cut its conversation by it.
      .call('session/prompt', { sessionId: this.acpSession, prompt, ...(this.o.def.id === CONSOLE_ID ? { _meta: { promptId: id } } : {}) }, 7 * 24 * 3600_000)
      .then((r) => this.promptSettled(rpcId, { stopReason: r?.stopReason ?? 'end_turn' }, { result: r }))
      .catch((e) => this.promptSettled(rpcId, { error: (e as Error).message }, e instanceof RpcError ? { code: e.code, data: e.data } : undefined));
  }

  /**
   * Sends a concurrent session/prompt into an already-running turn (supported natively by Antigravity CLI 1.5+,
   * Hermes, and ACP v2 agents). Waits briefly for an immediate rejection so callers can fall back cleanly without
   * recording a rejected prompt or ending the running turn.
   */
  private async sendConcurrentPrompt(id: string, text: string, images: ImageInput[], prompt: Json[]): Promise<void> {
    const rpcId = this.rpc.nextId();
    this.activePrompts.add(rpcId);
    let recorded = false;
    const ensureRecorded = () => {
      if (recorded) return;
      recorded = true;
      this.record({ t: 'prompt', id, text, images: images.length || undefined, joined: true, rpc: rpcId });
    };
    const probe: { settled: { ok: true } | { ok: false; error: unknown } | null } = { settled: null };
    let notifyProbe: (() => void) | null = null;
    const call = this.rpc.call('session/prompt', { sessionId: this.acpSession, prompt }, 7 * 24 * 3600_000);
    call.then(
      (r) => {
        ensureRecorded();
        probe.settled = { ok: true };
        notifyProbe?.();
        this.promptSettled(rpcId, { stopReason: r?.stopReason ?? 'end_turn' }, { result: r });
      },
      (e) => {
        const duringProbe = !recorded;
        probe.settled = { ok: false, error: e };
        notifyProbe?.();
        if (duringProbe) {
          this.activePrompts.delete(rpcId);
          if (!this.prompting) {
            const deferred = this.deferredEnd;
            this.deferredEnd = null;
            this.wakePromptWaiters();
            if (deferred && !this.steeringCancel) this.turnEnded(deferred.r, deferred.why);
          }
          return;
        }
        this.promptSettled(rpcId, { error: (e as Error).message }, e instanceof RpcError ? { code: e.code, data: e.data } : undefined);
      },
    );
    await new Promise<void>((resolve) => {
      if (probe.settled) return resolve();
      const t = setTimeout(resolve, CONCURRENT_PROBE_MS);
      t.unref?.();
      notifyProbe = () => {
        clearTimeout(t);
        resolve();
      };
    });
    notifyProbe = null;
    if (probe.settled && !probe.settled.ok) throw probe.settled.error;
    ensureRecorded();
  }

  /**
   * Fallback for ACP agents that reject a second concurrent session/prompt: cancel the running step while keeping
   * the turn open, then immediately continue on the same session with the user's new prompt.
   */
  private async steerByCancel(id: string, text: string, images: ImageInput[], prompt: Json[]): Promise<void> {
    this.steeringCancel = true;
    this.userInterrupted = false;
    try {
      this.rpc.notify('session/cancel', { sessionId: this.acpSession });
      for (const [pid, p] of this.permissions) {
        this.reply(p.rpcId, { outcome: { outcome: 'cancelled' } });
        this.approvals.delete(pid);
      }
      this.permissions.clear();
      if (this.state.status === 'waiting') this.state.status = 'working';
      this.changed();
      const idle = await this.waitPromptIdle(5_000);
      if (this.exited) throw new HttpError(409, 'The agent stopped');
      if (this.userInterrupted) return;
      if (!idle) throw new HttpError(409, 'The agent did not stop its current step in time: try again in a moment');
    } finally {
      this.steeringCancel = false;
    }
    this.startPrompt(id, text, images, prompt, this.turnOpen);
  }

  async sendMessage(text: string, images: ImageInput[]): Promise<void> {
    if (!this.acpSession) throw new HttpError(409, 'The agent is still starting');
    // The session is open but its mode, model and effort are still being set: the message waits for them.
    if (!this.ready) await this.untilReady();
    if (this.exited) throw new HttpError(409, 'The agent stopped');
    // What was to be set between its turns (configureNext) is set first.
    if (this.setting) await this.setting;
    const id = `u${Date.now().toString(36)}${crypto.randomBytes(2).toString('hex')}`;
    const prompt: Json[] = this.briefing();
    if (text) prompt.push({ type: 'text', text });
    if (this.caps.promptCapabilities?.image) for (const img of images) prompt.push({ type: 'image', mimeType: img.mediaType, data: img.data });

    if (this.prompting) {
      // 1. Custom: consumes follow-ups between model steps, after all tool results are in place.
      if (this.o.def.id === CONSOLE_ID) {
        const r = await this.rpc.call('_hydor/message', { sessionId: this.acpSession, prompt, promptId: id });
        if (!r?.accepted) {
          await this.waitPromptIdle(5_000);
          if (!this.prompting) return this.startPrompt(id, text, images, prompt);
          throw new HttpError(409, 'The agent could not take that message right now: try again in a moment');
        }
        this.record({ t: 'prompt', id, text, images: images.length || undefined, joined: true });
        return;
      }

      // 2. Grok Build: native mid-turn interjection via `_x.ai/interject`.
      if (this.acct === 'grok' && !this.cannotJoin) {
        try {
          await this.rpc.call('_x.ai/interject', { sessionId: this.acpSession, text, interjectionId: id, content: prompt });
          this.record({ t: 'prompt', id, text, images: images.length || undefined, joined: true });
          return;
        } catch (e) {
          if (!(e instanceof RpcError) || e.code !== -32601) throw e;
          this.cannotJoin = true;
          // Older Grok Build without _x.ai/interject: fall through below.
        }
      }

      // 3. Antigravity CLI rejects concurrent prompts while blocked on a permission/question card.
      if (this.acct === 'antigravity' && this.permissions.size > 0) {
        throw new HttpError(409, 'Answer the pending request first, or stop the turn, then send your message', { permissionWait: true });
      }

      // 4. Concurrent session/prompt (native steering in Antigravity CLI 1.5+, Hermes, ACP v2 agents).
      if (!this.rejectsConcurrentPrompt) {
        try {
          await this.sendConcurrentPrompt(id, text, images, prompt);
          return;
        } catch (e) {
          if (this.exited) throw e;
          if (!this.prompting) return this.startPrompt(id, text, images, prompt);
          if (this.acct === 'antigravity' && isTempSteerRefusal(e)) {
            throw new HttpError(409, (e as Error).message || 'Answer the pending request first, or stop the turn, then send your message', { permissionWait: true });
          }
          // Agent rejects concurrent session/prompt: remember and fall back to cancel-and-reprompt.
          this.rejectsConcurrentPrompt = true;
        }
      }

      // 5. Cancel-and-reprompt fallback for ACP agents that only allow one prompt at a time.
      if (this.prompting) return this.steerByCancel(id, text, images, prompt);
    }

    this.startPrompt(id, text, images, prompt);
  }

  /** A Custom or Grok process from before its update (or an older ACP agent) takes no message into a running turn. */
  private cannotJoin = false;
  /** True once an ACP agent rejected a concurrent session/prompt (falls back to cancel-and-reprompt for user follow-ups). */
  private rejectsConcurrentPrompt = false;

  /** ACP agents known to steer natively (without cancelling) on a second concurrent session/prompt. */
  private nativeConcurrent(): boolean {
    return this.acct === 'antigravity' || this.o.def.id === 'hermes';
  }

  /** Agents that accept non-cancelling mid-turn messages: Custom, Grok Build, Antigravity CLI and Hermes. */
  canJoin(): boolean {
    if (!this.prompting || this.exited || this.cannotJoin) return false;
    if (this.o.def.id === CONSOLE_ID || this.acct === 'grok') return true;
    return this.nativeConcurrent() && !this.rejectsConcurrentPrompt && this.permissions.size === 0;
  }

  /** Hands over a message into the running turn without cancelling it (subagents' replies). */
  async join(id: string, text: string): Promise<boolean> {
    if (!this.canJoin()) return false;
    this.joining.set(id, text);
    if (this.o.def.id === CONSOLE_ID) {
      try {
        const r = await this.rpc.call('_hydor/message', { sessionId: this.acpSession, prompt: [{ type: 'text', text }], promptId: id });
        if (!r?.accepted) return (this.joining.delete(id), false);
      } catch (e) {
        this.joining.delete(id);
        if (e instanceof RpcError && e.code === -32601) this.cannotJoin = true;
        return false;
      }
      this.record({ t: 'prompt', id, text, joined: true });
      this.tookIn(id);
      return true;
    }
    if (this.acct === 'grok') {
      try {
        await this.rpc.call('_x.ai/interject', { sessionId: this.acpSession, text, interjectionId: id, content: [{ type: 'text', text }] });
      } catch (e) {
        this.joining.delete(id);
        if (e instanceof RpcError && e.code === -32601) this.cannotJoin = true;
        return false;
      }
      this.record({ t: 'prompt', id, text, joined: true });
      this.tookIn(id);
      return true;
    }
    if (this.nativeConcurrent()) {
      try {
        await this.sendConcurrentPrompt(id, text, [], [{ type: 'text', text }]);
      } catch (e) {
        this.joining.delete(id);
        if (!this.exited && !isTempSteerRefusal(e)) {
          this.rejectsConcurrentPrompt = true;
          this.cannotJoin = true;
        }
        return false;
      }
      this.tookIn(id);
      return true;
    }
    this.joining.delete(id);
    return false;
  }

  /** Records a prompt's usage immediately (for spending caps) and accumulates it for the turn's end line. */
  private addTurnUse(r: Json | undefined) {
    const u = this.acct ? turnUse(r) : null;
    if (!u) return;
    this.emit('call', { id: `acp-${this.runner.meta.runId}-${++this.calls}`, model: this.state.model, tokens: { in: u.in, cached: u.cached, out: u.out }, usd: u.usd } satisfies ModelCall);
    if (!this.turnUsage) this.turnUsage = { ...u };
    else {
      this.turnUsage.in += u.in;
      this.turnUsage.out += u.out;
      this.turnUsage.cached += u.cached;
      if (u.usd !== undefined) this.turnUsage.usd = (this.turnUsage.usd ?? 0) + u.usd;
    }
  }

  /** One in-flight session/prompt settled: ends the turn only once the last open prompt settles (and not during cancel-and-reprompt). */
  private promptSettled(rpcId: string, r: { stopReason?: string; error?: string }, why?: { code?: number; data?: unknown; result?: Json }) {
    this.activePrompts.delete(rpcId);
    this.restoredPrompts.delete(rpcId);
    if (this.prompting) {
      // Another prompt in the same turn is still running (superseded prompt settled, or steer returned early).
      this.addTurnUse(why?.result);
      this.deferredEnd = { r, why };
      return;
    }
    this.deferredEnd = null;
    this.wakePromptWaiters();
    if (this.steeringCancel) {
      this.addTurnUse(why?.result);
      return;
    }
    this.turnEnded(r, why);
  }

  private turnEnded(r: { stopReason?: string; error?: string }, why?: { code?: number; data?: unknown; result?: Json }) {
    if (!this.turnOpen) return;
    this.turnOpen = false;
    // Requests the agent left open end with the turn.
    for (const p of this.permissions.values()) this.reply(p.rpcId, { outcome: { outcome: 'cancelled' } });
    const acct = this.acct;
    // Grok Build and Antigravity CLI say what a turn used as it ends (Custom after each model call, in its updates).
    this.addTurnUse(why?.result);
    const used = this.turnUsage;
    this.turnUsage = null;
    this.record({ t: 'end', ...r, ...(used ? { used } : {}) });
    this.approvals.clear();
    this.permissions.clear();
    // An agent that stopped keeps its exited state (and why).
    if (!this.exited) {
      this.state.status = 'idle';
      if (r.error) this.state.error = r.error;
    }
    if (this.next && !this.exited) {
      const cfg = this.next;
      this.next = null;
      const setting: Promise<unknown> = this.configure(cfg)
        .catch((e) => this.record({ t: 'note', text: `${this.o.def.name} did not take the change: ${(e as Error).message.slice(0, 200)}` }))
        .finally(() => this.setting === setting && (this.setting = undefined));
      this.setting = setting;
    }
    this.changed();
    // A Grok Build or Antigravity CLI turn the plan's usage limit stopped: said before its result, as the other agents do
    // (Antigravity's says when it lifts).
    const turn = { error: r.error, code: why?.code, data: why?.data, text: this.turn.text, tools: this.turn.tools };
    const hit = acct === 'grok' ? (planLimitHit(turn) ? {} : null) : acct === 'antigravity' ? antigravityLimit(turn) : null;
    if (hit) {
      this.limitStopped = true;
      this.emit('limithit', hit);
    } else if (acct === 'antigravity' && agyVerifyNeeded(turn)) {
      // Google wants the account verified: nothing was done, and the next message would be turned away too.
      this.signedOut = true;
      this.emit('verifyneeded');
    } else if (acct && r.error && signInRefused(acct, r.error, why)) {
      // Its sign-in ended mid-session ("Authentication expired. Please log back in."): the account shows signed out.
      this.signedOut = true;
      this.emit('signedout');
    }
    this.emit('result');
  }

  /**
   * Cancels the turn. Custom (Hydor's own agent, server/agent) kills the turn's foreground command when it is cancelled
   * (killTree on abort) and keeps the ones it started in the background; other ACP agents do as their program does.
   */
  async interrupt(): Promise<void> {
    if (!this.acpSession) return;
    this.userInterrupted = true;
    this.steeringCancel = false;
    this.rpc.notify('session/cancel', { sessionId: this.acpSession });
    // Open permission requests end as cancelled, as the protocol asks.
    for (const [id, p] of this.permissions) {
      this.reply(p.rpcId, { outcome: { outcome: 'cancelled' } });
      this.approvals.delete(id);
    }
    this.permissions.clear();
    this.changed();
  }

  async answer(approvalId: string, a: ApprovalAnswer): Promise<void> {
    const p = this.permissions.get(approvalId);
    if (!p) throw new HttpError(404, 'This request was already answered');
    const pick = p.options.find((o) => String(o.optionId) === a.decision);
    this.reply(p.rpcId, pick ? { outcome: { outcome: 'selected', optionId: pick.optionId } } : { outcome: { outcome: 'cancelled' } });
    this.permissions.delete(approvalId);
    this.approvals.delete(approvalId);
    if (this.state.status === 'waiting' && !this.approvals.size) this.state.status = 'working';
    this.changed();
  }

  /**
   * Sets the session's mode: the program's own, or one of the app's, for which the program goes into the mode it runs in
   * meanwhile. `starting`: as the session opens, which is no change to tell of.
   */
  private setMode(id: string, starting = false): Promise<void> {
    const n = ++this.picks;
    const p = this.picking
      .then(() => this.setModeNow(id, starting, n))
      // What came meanwhile was left to the change, taken or refused; with another one picked by now, to that one.
      .finally(() => n === this.picks && this.reconsider());
    this.picking = p.catch(() => {});
    return p;
  }

  private async setModeNow(id: string, starting: boolean, n: number) {
    if (this.acct && !this.modes.some((m) => m.id === id)) throw new Error(`${this.o.def.name} has no such mode`);
    const app = appMode(this.acct, id, this.offered);
    const was = this.app;
    const shown = this.state.mode;
    // From here on the app answers no more than both modes let it: the change is the person's word, the program's is still to come.
    if (app?.answers !== was?.answers) this.app = undefined;
    const own = app ? app.own : id;
    // Grok Build lists no modes (its Plan it goes into by itself), so it is only set back to the usual one out of that.
    const set = this.acct === 'grok' ? this.own !== undefined && this.own !== own : !app || own !== this.own;
    try {
      if (set) await this.setOwn(own);
    } catch (e) {
      // A mode of the app's does not hang on the program's, unless that is its Plan.
      if (!app || this.own === 'plan') {
        this.app = was;
        this.state.mode = shown;
        this.showMode();
        throw e;
      }
    }
    this.app = app;
    this.state.mode = id;
    this.record({ t: 'mode', mode: id, ...(app ? { app: app.answers } : {}), ...(this.own !== undefined ? { own: this.own } : {}) });
    if (!starting && shown !== id && n === this.picks && this.o.def.id !== CONSOLE_ID) this.note(`Permissions: ${modeName(this.modes, id)}`);
  }

  /** Sets the program's own mode. */
  private async setOwn(modeId: string) {
    this.going = modeId;
    try {
      if (this.modeOption) await this.setOption(this.modeOption, modeId);
      else await this.rpc.call('session/set_mode', { sessionId: this.acpSession, modeId }, 15_000);
      this.own = modeId;
    } finally {
      this.going = undefined;
    }
  }

  private async setModel(modelId: string) {
    if (this.modelOption) await this.setOption(this.modelOption, modelId);
    else await this.rpc.call('session/set_model', { sessionId: this.acpSession, modelId }, 15_000);
    this.state.model = modelId;
    this.record({ t: 'model', model: modelId });
  }

  /** Sets a config option; the agent answers with them all, which may change the others (a model's own thought levels). */
  private async setOption(configId: string, value: string) {
    const r = await this.rpc.call('session/set_config_option', { sessionId: this.acpSession, configId, value }, 15_000);
    if (Array.isArray(r?.configOptions)) this.optionsChanged(r.configOptions);
  }

  async configure(cfg: LiveConfig): Promise<void> {
    if (!this.ready) {
      if (cfg.mode) {
        this.o.mode = cfg.mode;
        this.state.mode = cfg.mode;
      }
      if (cfg.model) {
        this.o.model = cfg.model;
        this.state.model = cfg.model;
      }
      if (cfg.effort !== undefined) {
        this.o.effort = cfg.effort || undefined;
        this.state.effort = cfg.effort || undefined;
      }
      this.changed();
      return;
    }
    if (cfg.mode) await this.setMode(cfg.mode).catch((e) => Promise.reject(new HttpError(400, (e as Error).message)));
    if (cfg.model) await this.setModel(cfg.model).catch((e) => Promise.reject(new HttpError(400, (e as Error).message)));
    // A new model that does not take the effort set keeps the agent's own choice (its update says which).
    if (cfg.effort) await this.setEffort(cfg.effort).catch((e) => Promise.reject(new HttpError(400, (e as Error).message)));
    // Default (null) goes back to the model's own effort, for an agent whose thought level offers "default" (Custom).
    else if (cfg.effort === null && this.thought?.options.includes('default')) await this.setEffort('default').catch((e) => Promise.reject(new HttpError(400, (e as Error).message)));
    this.changed();
  }

  /**
   * Sets a model or an effort for the agent's next turn: an agent other than Custom (which takes one at its next model call)
   * may be in the turn that asks for it, and need not take it up there, so it is set when that turn ends.
   */
  async configureNext(cfg: LiveConfig): Promise<void> {
    if (this.o.def.id === CONSOLE_ID || !this.prompting) return this.configure(cfg);
    this.next = { ...this.next, ...cfg };
  }

  async stopTask(): Promise<void> {}

  async rename(title: string): Promise<void> {
    this.record({ t: 'title', title });
  }

  protected onExited() {
    this.steeringCancel = false;
    this.userInterrupted = true;
    this.activePrompts.clear();
    this.restoredPrompts.clear();
    this.deferredEnd = null;
    this.wakePromptWaiters();
    this.rpc.failAll('The agent stopped');
    // A turn whose call was lost to a restart ends here too.
    this.turnEnded({ error: 'The agent stopped' });
  }
}
