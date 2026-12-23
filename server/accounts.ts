// More than one account per agent: a work and a personal Claude plan, say. One is the program's own sign-in (~/.claude,
// ~/.codex), which its terminal uses too; each added one lives in a folder of its own under the app's data
// (CLAUDE_CONFIG_DIR / CODEX_HOME / GROK_HOME), with its own sign-in and history. Settings, instructions, skills
// and plugins are linked in from the program's own folder, so only the sign-in differs, and no account comes before
// another: a session runs on one that is signed in and has usage left (sessions.ts accountToStart). Antigravity CLI has
// its own sign-in only: Google does not support several accounts on one computer or switching between them, so none are
// added for it.
import crypto from 'node:crypto';
import { linkPath } from './platform.ts';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AccountAgent, Agent, AgentAccount, AgentUsage } from '../shared/types.ts';
import { ACCOUNT_AGENT_NAMES, OWN_ACCOUNT, takesAddedAccounts } from '../shared/account-agents.ts';
import { HttpError } from './auth.ts';
import { agentRoots, config } from './config.ts';
import { agentBaseEnv } from './env.ts';
import { kvGet, kvSet, type DB } from './db.ts';
import { claudeTranscriptPath, findClaudeTranscript } from './timeline.ts';
import { deleteSecret, readSecret, saveSecret, secretView } from './connections/vault.ts';
import { hasProxyVars, withLocalNoProxy } from './net/proxy.ts';

interface Stored {
  id: string;
  agent: AccountAgent;
  name: string;
  dir: string;
  createdAt: number;
}

const ROOT = path.join(config.dataDir, 'accounts');
const CLAUDE_HOME = path.dirname(config.claudeProjectsDir);

// What an added account shares with the program's own folder (linked, so changes apply to both).
/**
 * Grok Build's own folder: GROK_HOME, else ~/.grok, as grok gets them (the app's own GROK_HOME, which the agents get too, else
 * the agents' environment). It holds the sign-in, the settings, the sessions and the logs.
 */
export const grokHome = () => {
  if (process.env.GROK_HOME) return process.env.GROK_HOME;
  const env = agentBaseEnv();
  return env.GROK_HOME || path.join(env.HOME || os.homedir(), '.grok');
};

const SHARED: Record<Exclude<AccountAgent, 'antigravity'>, { from: string; names: string[] }> = {
  claude: { from: CLAUDE_HOME, names: ['settings.json', 'CLAUDE.md', 'skills', 'agents', 'commands', 'output-styles', 'plugins', 'rules'] },
  codex: { from: config.codexHome, names: ['config.toml', 'AGENTS.md', 'AGENTS.override.md', 'prompts', 'rules', 'skills'] },
  // Never the sign-in (auth.json), the sessions, the logs, agent_id, lock files or sockets.
  grok: {
    get from() {
      return grokHome();
    },
    names: [
      'config.toml',
      'requirements.toml',
      'managed_config.toml',
      'sandbox.toml',
      'trusted_folders.toml',
      'AGENTS.md',
      'AGENT.md',
      'Agents.md',
      'CLAUDE.md',
      'rules',
      'hooks',
      'hooks-paths',
      'skills',
      'plugins',
      'installed-plugins',
      'personas',
      'agents',
      'mcp_credentials.json',
    ],
  },
};

let cache: Stored[] | null = null;

function stored(db: DB): Stored[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(kvGet(db, 'agent_accounts') ?? '[]');
  } catch {
    cache = [];
  }
  return cache!;
}

function save(db: DB, list: Stored[]) {
  cache = list;
  kvSet(db, 'agent_accounts', JSON.stringify(list));
  syncRoots(db);
}

/** Puts every account's history folders in the lists the indexer and the transcript lookups read. */
export function syncRoots(db: DB) {
  const extra = stored(db);
  agentRoots.claudeProjects = [config.claudeProjectsDir, ...extra.filter((a) => a.agent === 'claude').map((a) => path.join(a.dir, 'projects'))];
  agentRoots.codexHomes = [config.codexHome, ...extra.filter((a) => a.agent === 'codex').map((a) => a.dir)];
}

export function addedAccounts(db: DB): AgentAccount[] {
  return stored(db).map(({ id, agent, name }) => ({ id, agent, name }));
}

/**
 * What the Accounts page can draw at once, before any program is asked for its sign-in: the added accounts without a status,
 * which Claude Code and Codex accounts hold an API key, and every account's environment variables. It reads the database and
 * the vault only: no control process is started and no agent program runs (they do for the sign-in status, which can take a
 * minute behind a proxy), so a proxy can be set before anything has connected.
 */
export interface AccountList {
  extra: AgentAccount[];
  apiKeys: Record<string, boolean>;
  env: Record<string, Record<string, string>>;
}

export function accountList(db: DB): AccountList {
  const extra = addedAccounts(db);
  // Keep the original name for Claude's own account. Added IDs are unique across programs.
  const apiKeys: Record<string, boolean> = { [OWN_ACCOUNT]: hasApiKey(db, undefined), 'codex:own': hasApiKey(db, undefined, 'codex') };
  for (const a of extra) if (a.agent === 'claude' || a.agent === 'codex') apiKeys[a.id] = hasApiKey(db, a.id, a.agent);
  return { extra, apiKeys, env: accountEnvVars(db) };
}

export function accountById(db: DB, id: string | null | undefined): Stored | null {
  return id ? (stored(db).find((a) => a.id === id) ?? null) : null;
}

// ---- environment variables per account ------------------------------------------------------------------------------
// What an account's programs start with besides the login shell's environment: a proxy for Codex behind one, say. Kept for the
// program's own sign-in too (key `<agent>:own`), and for each added account by its id (`<agent>:<id>`).

const ENV_KEY = 'agent_account_env';
export const MAX_ENV_VARS = 50;
export const MAX_ENV_VALUE = 4096;
/** Names the app sets itself, or that point a program at an account's folder: not for you to set here (compared without case). */
const RESERVED_ENV = new Set(['PATH', 'HOME', 'USER', 'SHELL', 'CODEX_HOME', 'CLAUDE_CONFIG_DIR', 'GROK_HOME', 'CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING', 'ANTHROPIC_API_KEY']);

/** The names an account's variables may not take. */
export const reservedEnvName = (name: string): boolean => RESERVED_ENV.has(name.toUpperCase()) || name.toUpperCase().startsWith('HYDOR_');

/** The checked variables of an account, or an HttpError that says what is wrong with them. */
export function parseAccountEnv(input: unknown): Record<string, string> {
  if (input == null) return {};
  if (typeof input !== 'object' || Array.isArray(input)) throw new HttpError(400, 'Environment variables are NAME: value pairs');
  const entries = Object.entries(input as Record<string, unknown>);
  if (entries.length > MAX_ENV_VARS) throw new HttpError(400, `At most ${MAX_ENV_VARS} environment variables per account`);
  const out: Record<string, string> = {};
  for (const [name, value] of entries) {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) throw new HttpError(400, `“${name.slice(0, 60)}” is not a variable name (letters, digits and _, not starting with a digit)`);
    if (reservedEnvName(name)) throw new HttpError(400, `${name} is set by the app and cannot be changed here`);
    if (typeof value !== 'string') throw new HttpError(400, `${name}: the value must be text`);
    if (value.length > MAX_ENV_VALUE) throw new HttpError(400, `${name}: the value is longer than ${MAX_ENV_VALUE} characters`);
    if (/[\0\r\n]/.test(value)) throw new HttpError(400, `${name}: the value cannot hold a line break`);
    out[name] = value;
  }
  return out;
}

const envKey = (agent: AccountAgent, id: string | null | undefined) => `${agent}:${id && id !== OWN_ACCOUNT ? id : OWN_ACCOUNT}`;

function allEnv(db: DB): Record<string, Record<string, string>> {
  try {
    const v = JSON.parse(kvGet(db, ENV_KEY) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

/** Every account's variables, by `<agent>:<own or id>`, for the Accounts page. */
export function accountEnvVars(db: DB): Record<string, Record<string, string>> {
  const added = new Set(stored(db).map((a) => `${a.agent}:${a.id}`));
  return Object.fromEntries(Object.entries(allEnv(db)).filter(([k, v]) => v && Object.keys(v).length && (k.endsWith(`:${OWN_ACCOUNT}`) || added.has(k))));
}

/** What the person set for an account (the program's own: undefined or "own"); nothing for one that does not exist. */
export function accountUserEnv(db: DB, agent: AccountAgent, id: string | null | undefined): Record<string, string> {
  const v = allEnv(db)[envKey(agent, id)];
  return v && typeof v === 'object' ? { ...v } : {};
}

/** Sets an account's variables ({} clears them), after checking the account is one of the agent's. */
export function setAccountUserEnv(db: DB, agent: AccountAgent, id: string | null | undefined, env: unknown): Record<string, string> {
  const own = !id || id === OWN_ACCOUNT;
  if (!own) {
    const a = accountById(db, id);
    if (!a) throw new HttpError(404, 'That account was removed');
    if (a.agent !== agent) throw new HttpError(400, `That is a ${ACCOUNT_AGENT_NAMES[a.agent]} account`);
  }
  const clean = parseAccountEnv(env);
  const all = allEnv(db);
  if (Object.keys(clean).length) all[envKey(agent, id)] = clean;
  else delete all[envKey(agent, id)];
  kvSet(db, ENV_KEY, JSON.stringify(all));
  return clean;
}

/** An account's variables go with it. */
function forgetAccountEnv(db: DB, agent: AccountAgent, id: string) {
  const all = allEnv(db);
  if (!(envKey(agent, id) in all)) return;
  delete all[envKey(agent, id)];
  kvSet(db, ENV_KEY, JSON.stringify(all));
}

/**
 * The environment an agent's CLI starts with on an account, on top of the login shell's (agentBaseEnv): the variables you set
 * for the account (also for the program's own sign-in), and the one that points the CLI at an added account's folder
 * (CODEX_HOME…), which wins. With a proxy named anywhere in the end result, `no_proxy` also says this computer's addresses
 * stay direct: the agents reach the app's own tools on localhost.
 */
export function accountEnv(db: DB, agent: AccountAgent, id: string | null | undefined): Record<string, string> {
  const a = accountById(db, id);
  let folder: Record<string, string> = {};
  if (!a) {
    if (id && id !== OWN_ACCOUNT) throw new HttpError(404, 'That account was removed');
  } else {
    if (a.agent !== agent) throw new HttpError(400, `That is a ${ACCOUNT_AGENT_NAMES[a.agent]} account`);
    if (a.agent === 'claude') folder = { CLAUDE_CONFIG_DIR: a.dir };
    else if (a.agent === 'codex') folder = { CODEX_HOME: a.dir };
    else if (a.agent === 'grok') folder = { GROK_HOME: a.dir };
    else throw new HttpError(400, `${ACCOUNT_AGENT_NAMES[a.agent]} has its own sign-in only`);
  }
  const mine = { ...accountUserEnv(db, agent, a ? a.id : OWN_ACCOUNT), ...folder };
  const full = { ...agentBaseEnv(), ...mine };
  return hasProxyVars(full) ? { ...mine, ...withLocalNoProxy(full) } : mine;
}

/** Claude Code's own settings: ~/.claude.json, or .claude.json in CLAUDE_CONFIG_DIR. */
const ownClaudeJson = () => (process.env.CLAUDE_CONFIG_DIR ? path.join(process.env.CLAUDE_CONFIG_DIR, '.claude.json') : path.join(os.homedir(), '.claude.json'));

/**
 * Claude Code leaves out a folder's own permission rules (its .claude/settings.json) until the folder is trusted,
 * and each account keeps its own list of trusted folders. Before a session starts in `cwd` as an added account,
 * a folder trusted with the program's own (`cwd` or one it is in) is trusted with this one too, as the person
 * already said. Nothing changes for a folder that is not trusted there, or an account not signed in.
 */
export function shareTrust(accountDir: string, cwd: string, from = ownClaudeJson()) {
  const read = (f: string): Record<string, any> | null => {
    try {
      return JSON.parse(fs.readFileSync(f, 'utf8'));
    } catch {
      return null;
    }
  };
  // The folder (`cwd` or one it is in) a settings file trusts, by its key there (Windows keys may use / or \).
  const trusted = (cfg: Record<string, any> | null): string | null => {
    const keys = new Map(Object.entries(cfg?.projects ?? {}).flatMap(([k, v]) => ((v as any)?.hasTrustDialogAccepted === true ? [[k.replace(/\\/g, '/'), k] as const] : [])));
    for (let d = path.resolve(cwd); ; d = path.dirname(d)) {
      const k = keys.get(d.replace(/\\/g, '/'));
      if (k) return k;
      if (path.dirname(d) === d) return null;
    }
  };
  const folder = trusted(read(from));
  if (!folder) return;
  const own = path.join(accountDir, '.claude.json');
  if (!fs.existsSync(own) || fs.lstatSync(own).isSymbolicLink()) return;
  const cfg = read(own);
  if (!cfg || trusted(cfg)) return;
  cfg.projects = { ...cfg.projects, [folder]: { ...cfg.projects?.[folder], hasTrustDialogAccepted: true } };
  // Whole, or not at all: Claude Code reads this file at any moment.
  const tmp = `${own}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(cfg, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, own);
}

/**
 * The MCP servers you added to Claude Code for all your work and for this folder (`claude mcp add`, Settings → MCP servers),
 * by name, as Claude Code keeps them in its own settings, which an added account does not read: its sessions get them from
 * the app, so they have the same tools whichever account runs them. Not those switched off for the folder, nor any the
 * account has by the same name.
 */
export function ownMcpServers(accountDir: string, cwd: string, from = ownClaudeJson()): Record<string, unknown> {
  const read = (f: string): Record<string, any> => {
    try {
      return JSON.parse(fs.readFileSync(f, 'utf8')) ?? {};
    } catch {
      return {};
    }
  };
  // A folder's own settings, by its key (Windows keys may use / or \).
  const here = (cfg: Record<string, any>) => Object.entries(cfg.projects ?? {}).find(([k]) => k.replace(/\\/g, '/') === path.resolve(cwd).replace(/\\/g, '/'))?.[1] as Record<string, any> | undefined;
  const servers = (cfg: Record<string, any>): Record<string, unknown> => ({ ...cfg.mcpServers, ...here(cfg)?.mcpServers });
  const own = read(from);
  const off = new Set<string>(here(own)?.disabledMcpServers ?? []);
  const has = servers(read(path.join(accountDir, '.claude.json')));
  return Object.fromEntries(Object.entries(servers(own)).filter(([n, d]) => d && typeof d === 'object' && !off.has(n) && !(n in has)));
}

/** The added account whose folder holds a transcript, by its path. */
export function accountOfPath(db: DB, file: string | null | undefined): string | null {
  if (!file || !file.startsWith(ROOT + path.sep)) return null;
  return stored(db).find((a) => file.startsWith(a.dir + path.sep))?.id ?? null;
}

/** Where a Claude account keeps its transcripts. */
export function claudeProjectsOf(db: DB, id: string | null | undefined): string {
  const a = accountById(db, id);
  return a?.agent === 'claude' ? path.join(a.dir, 'projects') : config.claudeProjectsDir;
}

/**
 * A Claude session's transcript: where it is, or, before the CLI has written it (a session just started),
 * where it will be, in the folder of the account the session runs as.
 */
export function claudeTranscriptOf(db: DB, sessionId: string, cwd: string | undefined, account: string | null | undefined): string | null {
  return findClaudeTranscript(sessionId) ?? (cwd ? claudeTranscriptPath(cwd, sessionId, claudeProjectsOf(db, account)) : null);
}

/** A Codex account's CODEX_HOME. */
function codexHomeOf(db: DB, id: string | null | undefined): string {
  const a = accountById(db, id);
  return a?.agent === 'codex' ? a.dir : config.codexHome;
}

/** A Grok Build account's GROK_HOME: the added account's folder, else the program's own. */
export function grokHomeOf(db: DB, id: string | null | undefined): string {
  const a = accountById(db, id);
  return a?.agent === 'grok' ? a.dir : grokHome();
}

/**
 * Where a Grok Build session's own copy of its conversation goes when it moves between accounts (from → to): its folder
 * sessions/<folder named for the cwd>/<session id>, found by scanning for the id so how Grok names the cwd's folder does not
 * matter, and put in the same place under the other home. Null when there is no such folder (nothing to move). The index
 * (session_search.sqlite) stays where it is.
 */
export function grokSessionMove(db: DB, grokSessionId: string, from: string | undefined, to: string | undefined): [string, string] | null {
  if (!/^[\w.-]{1,100}$/.test(grokSessionId)) return null;
  const [a, b] = [grokHomeOf(db, from), grokHomeOf(db, to)];
  const root = path.join(a, 'sessions');
  let src: string | null = null;
  try {
    for (const d of fs.readdirSync(root, { withFileTypes: true })) {
      const f = path.join(root, d.name, grokSessionId);
      if (d.isDirectory() && fs.existsSync(f)) {
        src = f;
        break;
      }
    }
  } catch {
    return null;
  }
  if (!src) return null;
  const dst = path.join(b, 'sessions', path.relative(root, src));
  if (fs.existsSync(dst)) throw new HttpError(409, `The other account already has ${dst}`);
  return [src, dst];
}

/** Switch accounts at a limit: on until you turn it off. */
export function autoSwitchOn(db: DB): boolean {
  return kvGet(db, 'auto_switch') !== '0';
}

/** Use API credit at a limit: off until you turn it on. */
export function apiCreditOn(db: DB): boolean {
  return kvGet(db, 'api_credit') === '1';
}

/**
 * The vault name of the account's API key, used for its program's sessions when
 * every account is at its limit (undefined: the program's own account).
 */
export function apiKeyName(id: string | undefined, agent: 'claude' | 'codex' = 'claude') {
  const prefix = agent === 'codex' ? 'HYDOR_CODEX_API_KEY' : 'CLAUDE_API_KEY';
  return id ? `${prefix}_${id.replace(/[^A-Za-z0-9]/g, '_').toUpperCase()}` : prefix;
}

export function hasApiKey(db: DB, id: string | undefined, agent: 'claude' | 'codex' = 'claude'): boolean {
  try {
    return !!secretView(db, apiKeyName(id, agent));
  } catch {
    return false;
  }
}

export function apiKeyOf(db: DB, id: string | undefined, agent: 'claude' | 'codex' = 'claude'): string | null {
  try {
    return readSecret(db, apiKeyName(id, agent))?.value ?? null;
  } catch {
    return null;
  }
}

/** Keeps the account's API key in the vault (an empty one removes it). */
export function setApiKey(db: DB, id: string | undefined, key: string | null, label: string, agent: 'claude' | 'codex' = 'claude') {
  if (!key) return deleteSecret(db, apiKeyName(id, agent));
  saveSecret(db, { name: apiKeyName(id, agent), value: key, domains: [agent === 'codex' ? 'api.openai.com' : 'api.anthropic.com'], note: `API credit for the ${agent === 'codex' ? 'Codex' : 'Claude Code'} account ${label}, used when every account is at its usage limit` });
}

// ---- Claude subscriptions Claude Code refused ---------------------------------------------------------------------------
// "Claude Code can't use your Claude subscription, usually because a payment is past due": the account is signed in, and its
// usage reads as room (Claude Code reports no limits for it, so it has none of its plan's windows), yet every request on it
// is turned away. It is kept here, not in memory alone, so a restart does not send sessions back to it.

/** How long a refused subscription is passed over when nothing shows it works again: its usage, read while refused, showed its plan's windows (or none was read yet). */
export const REFUSED_RETRY_MS = 6 * 3600_000;
/** The same, when its usage read while refused had none of its plan's windows and still has none: a day, then it is tried once more. */
export const REFUSED_NO_PLAN_RETRY_MS = 24 * 3600_000;
const REFUSED_KEY = 'claude_refused';
/** When the subscription was refused, and whether the first reading of its usage after that showed its plan's windows. */
type Refusal = { at: number; windows?: boolean };

function refusals(db: DB): Record<string, Refusal> {
  try {
    const v = JSON.parse(kvGet(db, REFUSED_KEY) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

const saveRefusals = (db: DB, all: Record<string, Refusal>) => kvSet(db, REFUSED_KEY, JSON.stringify(all));

/** Claude Code refused the subscription of a Claude account (undefined: the program's own) at `at`. */
export function noteRefused(db: DB, account: string | undefined, at = Date.now()) {
  const all = refusals(db);
  all[account ?? ''] = { at };
  saveRefusals(db, all);
}

/** The account's subscription works again (a turn on it got an answer, it was signed in again, or you picked it): no longer passed over. */
export function clearRefused(db: DB, account: string | undefined) {
  const all = refusals(db);
  if (!((account ?? '') in all)) return;
  delete all[account ?? ''];
  saveRefusals(db, all);
}

/**
 * Whether Claude Code refused the account's subscription and nothing since shows it works again, given its usage as last
 * read. The reading alone never tells: a refused subscription's reads as room. The first reading after the refusal says how
 * it looks while refused; when that had none of the plan's windows and a later one has them, the plan is back (paid or
 * renewed). Else it is tried again after REFUSED_RETRY_MS, or REFUSED_NO_PLAN_RETRY_MS while it still shows no windows.
 */
export function subscriptionRefused(db: DB, account: string | undefined, usage: AgentUsage | null | undefined, now = Date.now()): boolean {
  const all = refusals(db);
  const k = account ?? '';
  const r = all[k];
  if (!r) return false;
  let back = false;
  if (usage?.ok && usage.fetchedAt > r.at) {
    const shows = usage.windows.some((w) => w.usedPercent != null);
    if (r.windows === undefined) {
      r.windows = shows;
      saveRefusals(db, all);
    } else back = !r.windows && shows;
  }
  back ||= now - r.at >= (r.windows === false ? REFUSED_NO_PLAN_RETRY_MS : REFUSED_RETRY_MS);
  if (back) {
    delete all[k];
    saveRefusals(db, all);
  }
  return !back;
}

/** Every account an agent can run as: the program's own (undefined), then the added ones. The order ranks nothing. */
export function accountPool(db: DB, agent: AccountAgent): (string | undefined)[] {
  return [undefined, ...stored(db).filter((a) => a.agent === agent).map((a) => a.id)];
}

/**
 * What moves when a session goes to another account (from → to, sources that exist): a Claude
 * transcript, its folder (subagents, tool output) and its file checkpoints; a Codex rollout. Both CLIs
 * find a session by its id in their own folder, so it resumes there with all its history.
 */
export function historyMoves(db: DB, agent: Agent, sessionId: string, file: string, from: string | undefined, to: string | undefined): [string, string][] {
  const [a, b] = agent === 'claude' ? [claudeProjectsOf(db, from), claudeProjectsOf(db, to)] : [codexHomeOf(db, from), codexHomeOf(db, to)];
  // The index may know the session by a copy of its history in the other account's folder (one an earlier move left
  // behind): what moves is what its own account's folder holds.
  const under = [a, b].find((r) => file.startsWith(r + path.sep));
  if (!under) throw new HttpError(409, 'Its history is not in its account’s folder');
  const rel = path.relative(under, file);
  const moves: [string, string][] = [[path.join(a, rel), path.join(b, rel)]];
  if (agent === 'claude') {
    moves.push([path.join(a, rel.replace(/\.jsonl$/, '')), path.join(b, rel.replace(/\.jsonl$/, ''))]);
    moves.push([path.join(path.dirname(a), 'file-history', sessionId), path.join(path.dirname(b), 'file-history', sessionId)]);
  }
  return moves.filter(([src]) => fs.existsSync(src));
}

/**
 * Makes room in the other account's folder for history that moves there, where a copy of it already is: one an earlier
 * move left behind, or one the indexer put back from the app's own link (indexer/copies.ts). The history that moves is
 * the one its agent writes, so it takes the place: a copy that is only other names for the same files goes, and
 * anything else there is set aside (`aside`: to the app's Trash), not lost.
 */
export async function clearWay(src: string, dst: string, aside: (p: string) => Promise<unknown>): Promise<void> {
  if (!fs.lstatSync(dst, { throwIfNoEntry: false })) return;
  if (sameFiles(src, dst)) fs.rmSync(dst, { recursive: true, force: true });
  else await aside(dst);
}

/** Whether every file under `dst` is the very file (a hard link) at the same place under `src`. */
function sameFiles(src: string, dst: string): boolean {
  const a = fs.lstatSync(src, { throwIfNoEntry: false });
  const b = fs.lstatSync(dst, { throwIfNoEntry: false });
  if (!a || !b) return false;
  if (b.isDirectory()) return a.isDirectory() && fs.readdirSync(dst).every((n) => sameFiles(path.join(src, n), path.join(dst, n)));
  return a.isFile() && b.isFile() && a.dev === b.dev && a.ino === b.ino;
}

/** Moves a file or folder, copying when the two places are on different disks. */
export function moveAcross(src: string, dst: string) {
  fs.mkdirSync(path.dirname(dst), { recursive: true, mode: 0o700 });
  try {
    fs.renameSync(src, dst);
    // Already two names of one file: the rename leaves both, so the old one goes here.
    if (sameFiles(dst, src)) fs.rmSync(src, { force: true });
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'EXDEV') throw e;
    fs.cpSync(src, dst, { recursive: true, preserveTimestamps: true });
    fs.rmSync(src, { recursive: true, force: true });
  }
}

export function addAccount(db: DB, agent: AccountAgent, name: string): AgentAccount {
  if (agent === 'antigravity' || (agent && !takesAddedAccounts(agent))) throw new HttpError(400, 'Antigravity CLI has its own sign-in only: Google does not support switching between accounts');
  if (agent !== 'claude' && agent !== 'codex' && agent !== 'grok') throw new HttpError(400, 'Pick Claude Code, Codex or Grok Build');
  const n = name.replace(/\s+/g, ' ').trim().slice(0, 40);
  if (!n) throw new HttpError(400, 'Name the account (Work, Personal…)');
  const list = stored(db);
  if (list.some((a) => a.agent === agent && a.name.toLowerCase() === n.toLowerCase())) throw new HttpError(409, `There is already an account called ${n}`);
  const id = crypto.randomBytes(4).toString('hex');
  const dir = path.join(ROOT, `${agent}-${id}`);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const shared = SHARED[agent];
  for (const f of shared.names) {
    const src = path.join(shared.from, f);
    if (fs.existsSync(src)) {
      try {
        linkPath(src, path.join(dir, f));
      } catch {}
    }
  }
  save(db, [...list, { id, agent, name: n, dir, createdAt: Date.now() }]);
  return { id, agent, name: n };
}

export function renameAccount(db: DB, id: string, name: string) {
  const n = name.replace(/\s+/g, ' ').trim().slice(0, 40);
  if (!n) throw new HttpError(400, 'Name the account');
  save(
    db,
    stored(db).map((a) => (a.id === id ? { ...a, name: n } : a)),
  );
}

/** Forgets an account; `wipe` also deletes its folder: its sign-in and the history of its sessions. */
export function removeAccount(db: DB, id: string, wipe: boolean) {
  const a = accountById(db, id);
  if (!a) return;
  if (a.agent === 'claude' || a.agent === 'codex') {
    try {
      deleteSecret(db, apiKeyName(id, a.agent));
    } catch {}
  }
  clearRefused(db, id);
  forgetAccountEnv(db, a.agent, id);
  save(
    db,
    stored(db).filter((x) => x.id !== id),
  );
  if (wipe && a.dir.startsWith(ROOT + path.sep)) fs.rmSync(a.dir, { recursive: true, force: true });
}
