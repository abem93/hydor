// Account-level operations: plan usage, model catalogs, sign-in, and thread maintenance.
import { spawn, execFile, type ChildProcess } from 'node:child_process';
import crypto from 'node:crypto';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import * as pty from 'node-pty';
import type { AccountStatus, AgentUsage, LoginFlow, ModelOption, UsageWindow } from '../../shared/types.ts';
import { config, paths } from '../config.ts';
import { agentBaseEnv } from '../env.ts';
import { LineSplitter } from '../runner/frames.ts';
import { claudeModels } from './claude.ts';
import { ensureClaude } from '../clients.ts';
import { claimClaudeReset, claudeOauthAccount, claudeResets, keepResets, keptResets, resetReads } from './claudeResets.ts';
import { codexEnv, codexModels } from './codex.ts';
import { RpcPeer } from './rpc.ts';
import { execProgram, launch, spawnProgram } from '../platform.ts';

type Json = Record<string, any>;

const ANSI = /\x1b\[[0-?]*[ -/]*[@-~]|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b[@-Z\\-_]/g;

function execJson(cmd: string, args: string[], env: Record<string, string>, timeoutMs = 20_000): Promise<{ out: string; code: number; timedOut: boolean }> {
  return new Promise((resolve) => {
    execProgram(cmd, args, { env, cwd: paths.probe, timeout: timeoutMs, maxBuffer: 4 << 20 }, (err, stdout) => {
      resolve({ out: stdout, code: err ? ((err as any).code ?? 1) : 0, timedOut: !!(err && (err as any).killed) });
    });
  });
}

function windowLabel(mins: number | null | undefined): string {
  if (!mins) return 'Usage';
  if (mins === 300) return '5-hour window';
  if (mins === 10080) return 'Weekly';
  if (mins >= 40000 && mins <= 46000) return 'Monthly (30 days)';
  if (mins % 1440 === 0) return `${mins / 1440}-day window`;
  if (mins % 60 === 0) return `${mins / 60}-hour window`;
  return `${mins}-minute window`;
}

const toMs = (v: unknown): number | null => {
  if (typeof v === 'number') return v > 1e12 ? v : v * 1000;
  if (typeof v === 'string') {
    const t = Date.parse(v);
    return Number.isNaN(t) ? null : t;
  }
  return null;
};

/** Used up: usage comes back when the last full window resets. */
function usedUp(windows: UsageWindow[]): AgentUsage['limited'] {
  const full = windows.filter((w) => (w.usedPercent ?? 0) >= 100);
  if (!full.length) return null;
  // A limit of the whole account says more than one of a model alone, which holds back only sessions on that model.
  const whole = full.filter((w) => !w.model);
  const w = (whole.length ? whole : full).reduce((a, b) => ((b.resetsAt ?? 0) > (a.resetsAt ?? 0) ? b : a));
  return { label: w.label, resetsAt: w.resetsAt ?? null, ...(w.model ? { model: w.model } : {}) };
}

/**
 * Whether a reading said a limit holds until a time that has come since the reading was taken: it no longer tells how the
 * account stands, so it is read again before anything is decided on it (a session moving to the account, or not).
 */
export function pastItsReset(u: AgentUsage, now = Date.now()): boolean {
  const times = [u.limited?.resetsAt, ...u.windows.filter((w) => (w.usedPercent ?? 0) >= 100).map((w) => w.resetsAt)];
  return times.some((t) => typeof t === 'number' && t > u.fetchedAt && t <= now);
}

/**
 * Of two readings of one account, the newer: what its sessions heard from the provider since the last full reading (a
 * limit a session just hit), or a full reading (or why it failed) since then.
 */
export function newerUsage(a: AgentUsage | null | undefined, b: AgentUsage | null | undefined): AgentUsage | null {
  if (!a || !b) return a ?? b ?? null;
  return b.fetchedAt > a.fetchedAt ? b : a;
}

/**
 * The family of a Claude model, as a limit of one model alone names it: "fable" for claude-fable-5-2, fable, fable[1m]
 * or Fable 5.2. Null when it is not known which model runs: the default one (whichever the plan gives), or opusplan
 * (Opus to plan, Sonnet otherwise).
 */
export function claudeFamily(model: string | null | undefined): string | null {
  const word = String(model ?? '')
    .toLowerCase()
    .split(/[^a-z]+/)
    .find((w) => w && w !== 'claude');
  return !word || word === 'default' || word === 'opusplan' ? null : word;
}

/** Whether a limit of `scope` (a model family; none: the whole account) holds back a session on `family` (null: not known, so every limit does). */
export const limitHolds = (scope: string | null | undefined, family: string | null | undefined): boolean => !scope || !family || family.startsWith(scope);

/** How long an account that turned a model away for its plan is passed over for that model, unless its plan or extra usage changes first. */
const REFUSED_MS = 24 * 60 * 60_000;

/** What a reading of an account that is not signed in says (AgentUsage.signedOut). */
const NOT_SIGNED_IN = 'Not signed in';

/** Whether Codex's answer about its account says it is not signed in (a model provider of its own may need no sign-in). */
const codexSignedOut = (r: Json | null | undefined): boolean => !!r && !r.account && r.requiresOpenaiAuth !== false;

export interface ResetOutcome {
  outcome: string;
  message: string;
}

const CODEX_OUTCOMES: Record<string, ResetOutcome> = {
  reset: { outcome: 'reset', message: 'Codex usage limits are reset.' },
  nothingToReset: { outcome: 'nothing_to_reset', message: 'Codex is not at a usage limit right now, so nothing was reset.' },
  noCredit: { outcome: 'no_credit', message: 'No limit resets are left.' },
  alreadyRedeemed: { outcome: 'already_used', message: 'That reset was already used.' },
};

// ---- Codex ---------------------------------------------------------------

/** A long-lived `codex app-server` for account and catalog calls (not tied to a thread). */
export class CodexControl extends EventEmitter {
  /**
   * `envSource` is the environment the account's programs start with (server/accounts.ts accountEnv): CODEX_HOME for an added account,
   * and the variables you set for it (a proxy, say). A function is asked at each start, so a change reaches the next one.
   */
  constructor(private envSource: Record<string, string> | (() => Record<string, string>) = {}) {
    super();
  }
  private get extraEnv(): Record<string, string> {
    return typeof this.envSource === 'function' ? this.envSource() : this.envSource;
  }
  private proc: ChildProcess | null = null;
  private rpc: RpcPeer | null = null;
  private ready: Promise<void> | null = null;
  private modelsCache: { at: number; models: Promise<ModelOption[]> } | null = null;
  flows = new Map<string, LoginFlow & { loginId?: string }>();
  lastUsage: AgentUsage | null = null;

  private ensure(): Promise<void> {
    if (this.ready) return this.ready;
    this.ready = new Promise<void>((resolve, reject) => {
      const proc = spawnProgram(config.codexBin, ['app-server'], { cwd: paths.probe, env: codexEnv({ ...agentBaseEnv(), ...this.extraEnv }), stdio: ['pipe', 'pipe', 'pipe'] });
      this.proc = proc;
      const rpc = new RpcPeer((o) => proc.stdin.write(JSON.stringify(o) + '\n'), `ctl-${crypto.randomBytes(3).toString('hex')}`);
      this.rpc = rpc;
      const lines = new LineSplitter();
      proc.stdout.on('data', (buf: Buffer) =>
        lines.push(buf, (line) => {
          let m: Json;
          try {
            m = JSON.parse(line);
          } catch {
            return;
          }
          if (rpc.settle(m)) return;
          if (m.id != null && m.method) rpc.respondError(m.id, -32601, 'not supported');
          else if (m.method) this.onNotification(m.method, m.params ?? {});
        }),
      );
      proc.stderr.on('data', () => {});
      proc.stdin.on('error', () => {});
      proc.on('exit', () => {
        rpc.failAll('codex app-server exited');
        // Only if it is still the current one: a restart has already put a new start in its place.
        if (this.proc !== proc) return;
        this.proc = null;
        this.rpc = null;
        this.ready = null;
      });
      proc.on('error', (e) => reject(e));
      rpc
        .call('initialize', { clientInfo: { name: 'web_agent_control', title: 'Web Agent', version: config.version }, capabilities: { experimentalApi: true, requestAttestation: false } }, 60_000)
        .then(() => {
          rpc.notify('initialized');
          resolve();
        })
        .catch((e) => {
          if (this.proc === proc) this.ready = null;
          proc.kill();
          reject(e);
        });
    });
    return this.ready;
  }

  async call<T = any>(method: string, params: unknown, timeoutMs = 60_000): Promise<T> {
    await this.ensure();
    return this.rpc!.call<T>(method, params, timeoutMs);
  }

  private onNotification(method: string, p: Json) {
    if (method === 'account/login/completed') {
      for (const f of this.flows.values()) {
        if (f.loginId && (!p.loginId || p.loginId === f.loginId) && (f.state === 'waiting' || f.state === 'verifying')) {
          f.state = p.success ? 'done' : 'failed';
          f.error = p.success ? undefined : p.error ?? 'Sign-in failed';
          f.message = p.success ? 'Signed in to ChatGPT' : undefined;
          this.emit('flow', f);
        }
      }
      // What was read while it was signed out no longer holds.
      if (p.success) {
        this.modelsCache = null;
        if (this.lastUsage?.signedOut) this.lastUsage = null;
      }
      this.emit('account');
    } else if (method === 'account/rateLimits/updated') {
      this.emit('ratelimit', p.rateLimits);
    } else if (method === 'account/updated') {
      this.modelsCache = null;
      this.emit('account');
    }
  }

  /**
   * The ChatGPT token Codex signs in with (Codex refreshes it first when asked, and keeps its own copy current), and how
   * it signs in: Custom's models of your ChatGPT plan are asked with it (server/models/subscription.ts).
   */
  async authToken(refresh = false): Promise<{ token: string | null; method: string | null }> {
    const r = await this.call('getAuthStatus', { includeToken: true, refreshToken: refresh });
    return { token: typeof r?.authToken === 'string' && r.authToken ? r.authToken : null, method: typeof r?.authMethod === 'string' ? r.authMethod : null };
  }

  async models(force = false): Promise<ModelOption[]> {
    if (!force && this.modelsCache && Date.now() - this.modelsCache.at < 10 * 60_000) return this.modelsCache.models;
    // Cache the request itself so a reply from before an account change cannot refill the cache.
    const models = this.call('model/list', { includeHidden: false }).then((r) => codexModels(r?.data));
    this.modelsCache = { at: Date.now(), models };
    try {
      return await models;
    } catch (e) {
      if (this.modelsCache?.models === models) this.modelsCache = null;
      throw e;
    }
  }

  // Codex's saved sign-in can lag a subscription change. Reuse the plan from limits
  // only while the email and the plan on that sign-in still match the last reading.
  private lastSignInPlan?: string;
  private accountPlan(a: Json): string | undefined {
    const last = this.lastUsage;
    if (a.email && last?.ok && last.account?.email === a.email && this.lastSignInPlan === a.planType && last.account?.plan) return last.account.plan;
    return a.planType ?? a.type;
  }

  async account(): Promise<AccountStatus> {
    try {
      const r = await this.call('account/read', {});
      const a = r?.account;
      this.emit('signin', !codexSignedOut(r), a?.email ?? undefined);
      // A model provider of its own that asks for no OpenAI sign-in (config.toml) works with none.
      if (!a) return { agent: 'codex', loggedIn: false, detail: r?.requiresOpenaiAuth ? 'Not signed in' : undefined, ...(r?.requiresOpenaiAuth === false ? { noSignInNeeded: true } : {}) };
      return { agent: 'codex', loggedIn: true, email: a.email ?? undefined, plan: this.accountPlan(a), method: a.type === 'chatgpt' ? 'ChatGPT' : a.type };
    } catch (e) {
      return { agent: 'codex', loggedIn: false, error: (e as Error).message };
    }
  }

  // Keep the previous windows for display on a network error, but never use them
  // to decide to start billing to an OpenAI API key.
  limitsUnavailable = false;

  async usage(): Promise<AgentUsage> {
    const fetchedAt = Date.now();
    try {
      const [acct, limits, usage] = await Promise.all([
        this.call('account/read', {}),
        this.call('account/rateLimits/read', null).catch(() => null),
        this.call('account/usage/read', null).catch(() => null),
      ]);
      this.limitsUnavailable = !limits;
      const out = codexSignedOut(acct);
      this.emit('signin', !out, acct?.account?.email ?? undefined);
      // Its usage has no limits then, which must not read as none used. Its email stays, to name the account by.
      if (out) return (this.lastUsage = { agent: 'codex', ok: false, signedOut: true, error: NOT_SIGNED_IN, fetchedAt, ...(this.lastUsage?.account ? { account: this.lastUsage.account } : {}), windows: [] });
      const u: AgentUsage = {
        agent: 'codex',
        ok: true,
        fetchedAt,
        account: acct?.account ? { email: acct.account.email ?? undefined, plan: this.accountPlan(acct.account) } : undefined,
        windows: [],
      };
      this.lastSignInPlan = acct?.account?.planType;
      applyCodexLimits(u, limits);
      // The limits did not come this time (a moment's network trouble, say): the same account's last ones stand, resets
      // and all, rather than none ("No usage limits reported").
      const last = this.lastUsage;
      if (!limits && last?.ok && last.account?.email === u.account?.email) Object.assign(u, { windows: last.windows, limited: last.limited, resetCredits: last.resetCredits, credits: last.credits });
      if (usage?.dailyUsageBuckets) u.daily = (usage.dailyUsageBuckets as Json[]).slice(-60).map((b) => ({ date: b.startDate, tokens: b.tokens }));
      if (usage?.summary?.lifetimeTokens) u.lifetimeTokens = usage.summary.lifetimeTokens;
      this.lastUsage = u;
      return u;
    } catch (e) {
      return { agent: 'codex', ok: false, error: (e as Error).message, fetchedAt, windows: [] };
    }
  }

  /** Spends a reset credit (the given one, or the backend's pick) to clear the usage limits now. */
  async useReset(creditId?: string): Promise<ResetOutcome> {
    const r = await this.call('account/rateLimitResetCredit/consume', { idempotencyKey: crypto.randomUUID(), creditId: creditId ?? null });
    return CODEX_OUTCOMES[String(r?.outcome)] ?? { outcome: 'error', message: 'Codex could not use the reset.' };
  }

  async startLogin(method: 'device' | 'browser'): Promise<LoginFlow> {
    const id = crypto.randomBytes(8).toString('hex');
    const flow: LoginFlow & { loginId?: string } = { id, agent: 'codex', method, state: 'starting' };
    this.flows.set(id, flow);
    const r = await this.call('account/login/start', method === 'device' ? { type: 'chatgptDeviceCode' } : { type: 'chatgpt' });
    flow.loginId = r.loginId;
    flow.state = 'waiting';
    if (r.type === 'chatgptDeviceCode') {
      flow.url = r.verificationUrl;
      flow.code = r.userCode;
      flow.message = 'Open the link, sign in, and enter the code.';
    } else {
      flow.url = r.authUrl;
      flow.needsInput = 'url';
      flow.message = 'Open the link and sign in. Your browser then fails to load a localhost page: copy that page’s full address and paste it here.';
    }
    return flow;
  }

  /** Browser flow: replay the localhost redirect the user's browser could not reach. */
  async submitRedirect(flowId: string, url: string): Promise<LoginFlow> {
    const flow = this.flows.get(flowId);
    if (!flow) throw new Error('Unknown sign-in');
    let u: URL;
    try {
      u = new URL(url.trim());
    } catch {
      throw new Error('That is not a URL');
    }
    if (!['localhost', '127.0.0.1'].includes(u.hostname) || u.protocol !== 'http:') throw new Error('Paste the http://localhost:… address your browser tried to open');
    flow.state = 'verifying';
    const target = `http://127.0.0.1:${u.port || 80}${u.pathname}${u.search}`;
    const res = await fetch(target, { redirect: 'manual' }).catch((e) => {
      throw new Error(`The local sign-in server did not answer (${(e as Error).message})`);
    });
    if (res.status >= 400) {
      flow.state = 'waiting';
      throw new Error(`Sign-in server answered ${res.status}`);
    }
    return flow;
  }

  async cancelLogin(flowId: string) {
    const flow = this.flows.get(flowId);
    if (!flow) return;
    if (flow.loginId) await this.call('account/login/cancel', { loginId: flow.loginId }).catch(() => {});
    flow.state = 'cancelled';
    this.emit('flow', flow);
  }

  async logout() {
    await this.call('account/logout', {});
    this.modelsCache = null;
    this.emit('signin', false);
    this.emit('account');
  }

  async deleteThread(threadId: string) {
    await this.call('thread/delete', { threadId });
  }

  async setThreadName(threadId: string, name: string) {
    await this.call('thread/name/set', { threadId, name });
  }

  shutdown() {
    this.proc?.kill();
  }

  /** A new Codex: the next call starts it (not while a sign-in waits on this one). */
  restart() {
    this.modelsCache = null;
    if ([...this.flows.values()].some((f) => f.state === 'waiting' || f.state === 'verifying')) return;
    // Let go of the old one at once, not when it has exited: a status read right after this (the Accounts page reads it
    // again as soon as the variables are saved) starts a new one with the new environment, and a status read still waiting
    // on the old one (a proxy it could not reach, up to a minute) ends now instead of holding it up.
    const { proc, rpc } = this;
    this.proc = null;
    this.rpc = null;
    this.ready = null;
    rpc?.failAll('codex app-server restarted');
    proc?.kill();
  }
}

export function applyCodexLimits(u: AgentUsage, limits: Json | null) {
  if (!limits) return;
  const snaps: Json[] = limits.rateLimitsByLimitId ? Object.values(limits.rateLimitsByLimitId) : limits.rateLimits ? [limits.rateLimits] : [];
  const windows: UsageWindow[] = [];
  // The primary snapshot may carry the plan even when windows are grouped by limit ID.
  const plan = [limits.rateLimits, limits.rateLimitsByLimitId?.codex, ...snaps]
    .map((s) => s?.planType)
    .find((p) => typeof p === 'string' && p && p !== 'unknown');
  if (plan && u.account) u.account = { ...u.account, plan };
  const multi = snaps.length > 1;
  for (const s of snaps) {
    const prefix = multi ? `${s.limitName ?? s.limitId ?? 'Codex'} · ` : '';
    for (const [k, w] of [
      ['primary', s.primary],
      ['secondary', s.secondary],
    ] as const) {
      if (!w) continue;
      windows.push({
        id: `${s.limitId ?? 'codex'}:${k}`,
        label: prefix + windowLabel(w.windowDurationMins),
        usedPercent: typeof w.usedPercent === 'number' ? w.usedPercent : null,
        resetsAt: toMs(w.resetsAt),
        windowMinutes: w.windowDurationMins ?? null,
        severity: s.rateLimitReachedType ? 'critical' : undefined,
      });
    }
    if (s.credits && !u.credits) u.credits = { balance: s.credits.balance ?? undefined, unlimited: !!s.credits.unlimited, hasCredits: !!s.credits.hasCredits };
  }
  u.windows = windows;
  // The backend says when usage is used up; percentages alone can lag.
  const reached = snaps.some((s) => s.rateLimitReachedType) || limits.ordinaryUsageAllowed === false;
  u.limited = usedUp(windows) ?? (reached ? { label: windows[0]?.label ?? 'Usage', resetsAt: windows.reduce((t, w) => Math.max(t, w.resetsAt ?? 0), 0) || null } : null);
  const rc = limits.rateLimitResetCredits;
  if (rc) {
    const items = ((rc.credits ?? []) as Json[])
      .filter((c) => c.status === 'available')
      .map((c) => ({ id: String(c.id), title: c.title ?? 'Limit reset', detail: c.description ?? undefined, expiresAt: toMs(c.expiresAt) ?? undefined, usableNow: true }))
      .sort((a, b) => (a.expiresAt ?? Infinity) - (b.expiresAt ?? Infinity));
    u.resetCredits = { available: Number(rc.availableCount ?? items.length), items };
  }
}

/** Merges a live `account/rateLimits/updated` snapshot into the last usage report; null when there is none to merge into (none read yet, or signed out then). */
export function mergeCodexSnapshot(u: AgentUsage | null, snap: Json): AgentUsage | null {
  if (!u || u.signedOut) return null;
  const next: AgentUsage = { ...u, fetchedAt: Date.now() };
  const byId: Json = {};
  for (const w of u.windows) byId[w.id] = w;
  applyCodexLimits(next, { rateLimitsByLimitId: { [snap.limitId ?? 'codex']: snap }, rateLimitResetCredits: null });
  next.resetCredits = u.resetCredits;
  // Keep windows of other limits the snapshot did not mention.
  const seen = new Set(next.windows.map((w) => w.id));
  next.windows = [...next.windows, ...u.windows.filter((w) => !seen.has(w.id))];
  next.limited = next.limited ?? usedUp(next.windows);
  return next;
}

// ---- Claude --------------------------------------------------------------

export class ClaudeControl extends EventEmitter {
  /** `envSource` is the environment the account's programs start with: CLAUDE_CONFIG_DIR for an added account, and the variables you set for it. A function is asked at each use. */
  constructor(private envSource: Record<string, string> | (() => Record<string, string>) = {}) {
    super();
  }
  private get extraEnv(): Record<string, string> {
    return typeof this.envSource === 'function' ? this.envSource() : this.envSource;
  }
  private env = () => ({ ...agentBaseEnv(), ...this.extraEnv });
  private initCache: { at: number; init: Json } | null = null;
  private usageCache: AgentUsage | null = null;
  /** When the resets may be read again (resetReads), and how long the wait after the next refusal is. */
  private resetsNext = 0;
  private resetsWait = resetReads.every;
  /**
   * The limit the last read of the resets found the account at (Anthropic's at_limit), kept on the usage reports after
   * it that do not show it themselves, and until when: that limit's own reset time, or, when it is not known which limit
   * it was, the time the next read is due. Never longer: the read is up to ten minutes old (more after a refusal), and
   * an account whose limit has lifted would still look used up, so sessions would not switch to it.
   */
  private limitHold: { limited: NonNullable<AgentUsage['limited']>; until: number } | null = null;
  private inflight: Promise<{ init: Json | null; usage: Json | null }> | null = null;
  /** Why the last probe got no answer, in Claude Code's own words (EACCES: permission denied, mkdir …). */
  private probeError: string | null = null;
  flows = new Map<string, LoginFlow & { term?: pty.IPty; buf?: string }>();

  /** Runs a throwaway stream-json CLI: initialize (models, account) then get_usage. No model turn. */
  private probe(): Promise<{ init: Json | null; usage: Json | null }> {
    if (this.inflight) return this.inflight;
    this.inflight = new Promise((resolve) => {
      const proc = spawnProgram(
        config.claudeBin,
        ['--output-format', 'stream-json', '--verbose', '--input-format', 'stream-json', '--strict-mcp-config', '--permission-prompt-tool', 'stdio'],
        { cwd: paths.probe, env: this.env(), stdio: ['pipe', 'pipe', 'pipe'] },
      );
      let init: Json | null = null;
      let usage: Json | null = null;
      let err = '';
      let settled = false;
      const done = (why?: string) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          proc.stdin.end();
        } catch {}
        setTimeout(() => proc.kill('SIGTERM'), 1500);
        this.inflight = null;
        this.probeError = init ? null : (why ?? (err.trim().split('\n').slice(-2).join(' ').slice(0, 300) || 'it stopped without answering'));
        resolve({ init, usage });
      };
      const timer = setTimeout(() => done('it did not answer within 45 seconds'), 45_000);
      // Its last words say why it stopped.
      proc.stderr.on('data', (buf: Buffer) => (err = (err + buf.toString('utf8')).slice(-16_384)));
      const lines = new LineSplitter();
      proc.stdout.on('data', (buf: Buffer) =>
        lines.push(buf, (line) => {
          let m: Json;
          try {
            m = JSON.parse(line);
          } catch {
            return;
          }
          if (m.type !== 'control_response') return;
          const r = m.response ?? {};
          if (r.request_id === 'init') {
            init = r.subtype === 'success' ? r.response : null;
            if (!init) err = `${r.error ?? 'it refused to start'}\n`;
            proc.stdin.write(JSON.stringify({ type: 'control_request', request_id: 'usage', request: { subtype: 'get_usage', skip_behaviors: true } }) + '\n');
          } else if (r.request_id === 'usage') {
            usage = r.subtype === 'success' ? r.response : null;
            done();
          }
        }),
      );
      proc.stdin.on('error', () => {});
      proc.on('error', (e) => done(e.message));
      // Settled once all it printed is in; a moment after it ends at most (something it started may hold its output open).
      proc.on('close', () => done());
      proc.on('exit', () => setTimeout(() => done(), 500));
      proc.stdin.write(JSON.stringify({ type: 'control_request', request_id: 'init', request: { subtype: 'initialize' } }) + '\n');
    });
    return this.inflight;
  }

  /** A new Claude Code: its models and commands are read again from the next probe. */
  restart() {
    this.initCache = null;
  }

  /** Slash commands and skills, from the same initialize reply as the models. */
  async commands(): Promise<{ name: string; description?: string; argumentHint?: string }[]> {
    await this.models();
    const list: Json[] = Array.isArray(this.initCache?.init?.commands) ? this.initCache!.init.commands : [];
    return list.map((c) => ({ name: String(c.name), description: c.description ? String(c.description) : undefined, argumentHint: c.argumentHint ? String(c.argumentHint) : undefined }));
  }

  async models(): Promise<ModelOption[]> {
    if (!this.initCache || Date.now() - this.initCache.at > 60 * 60_000) {
      const { init, usage } = await this.probe();
      if (init) this.initCache = { at: Date.now(), init };
      if (usage) this.keep(this.report(usage));
    }
    return claudeModels(this.initCache?.init);
  }

  /** Why its models aren't known: Claude Code did not start when last asked (null once it has answered). */
  get modelsError(): string | null {
    return this.initCache ? null : this.probeError;
  }

  /** A usage report from fresh numbers; resets and the account carry over from the last one. */
  private report(raw: Json): AgentUsage {
    const prev = this.usageCache;
    const u = claudeUsage(raw, this.initCache?.init ?? null);
    if (!u.account?.email) {
      const a = claudeOauthAccount(this.extraEnv.CLAUDE_CONFIG_DIR);
      u.account = { ...u.account, email: a?.emailAddress ?? prev?.account?.email, org: u.account?.org ?? a?.organizationName ?? prev?.account?.org };
    }
    // Not signed in: nothing of the sign-in before it holds (its email stays, to name the account by).
    if (!u.signedOut) u.resetCredits = prev?.resetCredits;
    return u;
  }

  /** The reading stands from now on; whoever follows the accounts' sign-ins hears what it says of this one's. */
  private keep(u: AgentUsage): AgentUsage {
    this.usageCache = u;
    this.emit('signin', !u.signedOut, u.signedOut ? undefined : u.account?.email);
    return u;
  }

  /**
   * Whether a live session's usage and what the program said of the account earlier disagree on there being a plan: it was
   * signed in or out since, so the program is asked again.
   */
  private signInChanged(raw: Json): boolean {
    return !!this.initCache && !!raw.subscription_type !== !!this.initCache.init.account?.subscriptionType;
  }

  /** Usage from a live session (cheaper) or a probe. */
  async usage(fromLive?: () => Promise<Json | null>): Promise<AgentUsage> {
    const fetchedAt = Date.now();
    try {
      let raw = fromLive ? await fromLive().catch(() => null) : null;
      // Live usage carries an internal plan id (for example "max"); initialize supplies
      // its display name. Load it even when a running session can give us fresh usage.
      const changed = !!raw && this.signInChanged(raw);
      if (!raw || !this.initCache || Date.now() - this.initCache.at > 60 * 60_000 || changed) {
        const { init, usage } = await this.probe();
        if (init) this.initCache = { at: Date.now(), init };
        raw = changed ? (usage ?? raw) : (raw ?? usage);
      }
      if (!raw && this.probeError) throw new Error(`Claude Code did not start: ${this.probeError}`);
      if (!raw) throw new Error('Claude Code did not report usage (signed out?)');
      const prev = this.usageCache;
      const dir = this.extraEnv.CLAUDE_CONFIG_DIR;
      const u = this.report(raw);
      if (u.signedOut) {
        this.limitHold = null;
        return this.keep(u);
      }
      // Until the first read since the app started, the ones kept from before.
      u.resetCredits ??= keptResets(dir);
      if (Date.now() >= this.resetsNext) {
        try {
          const r = await claudeResets(() => this.probe(), dir, this.env());
          this.resetsNext = Date.now() + resetReads.every;
          this.resetsWait = resetReads.every;
          // Which limit it is: a full window now, or one a live session was refused at (its reset time not passed yet).
          const known =
            u.limited ??
            (prev?.limited?.resetsAt && prev.limited.resetsAt > Date.now()
              ? prev.limited
              : this.limitHold && this.limitHold.until > Date.now()
                ? this.limitHold.limited
                : null);
          this.limitHold = !r?.atLimit ? null : known?.resetsAt ? { limited: known, until: known.resetsAt } : { limited: known ?? { label: 'Usage limit', resetsAt: null }, until: this.resetsNext };
          // No claude.ai sign-in to read them with just now: the resets from the last read stand (report() kept them).
          if (r) {
            u.resetCredits = { available: r.available, items: r.items, nextAvailableAt: r.nextAvailableAt, cooldownUntil: r.cooldownUntil };
            keepResets(dir, u.resetCredits);
          }
        } catch {
          // Refused (HTTP 429: asked too often) or out of reach: the last ones stand, and each try after waits longer.
          this.resetsNext = Date.now() + this.resetsWait;
          this.resetsWait = Math.min(this.resetsWait * 2, resetReads.longest);
        }
      }
      // At a limit by the last read of the resets, until that limit resets (or the next read is due).
      if (this.limitHold && this.limitHold.until <= Date.now()) this.limitHold = null;
      if (this.limitHold && !u.limited) u.limited = this.limitHold.limited;
      return this.keep(u);
    } catch (e) {
      return { agent: 'claude', ok: false, error: (e as Error).message, fetchedAt, windows: this.usageCache?.windows ?? [] };
    }
  }

  get lastUsage() {
    return this.usageCache;
  }

  /**
   * Model families this account turned away because its plan does not include them (Claude Code's "Fable 5.2 requires
   * usage credits"), with when, its plan then and whether extra usage was on. Sessions on such a model pass the account
   * over (SessionManager.freeAccount) until its plan changes, extra usage is turned on, or a day has gone by.
   */
  private refused = new Map<string, { at: number; plan?: string; extra: boolean }>();

  /** The account turned a model family away for its plan at `at`. */
  noteRefused(family: string, at = Date.now()) {
    if ((this.refused.get(family)?.at ?? -1) >= at || Date.now() - at > REFUSED_MS) return;
    this.refused.set(family, { at, plan: this.usageCache?.account?.plan, extra: !!this.usageCache?.extra?.enabled });
  }

  /** Whether the account turned that model family away for its plan lately (noteRefused), with nothing since saying it would take it now. */
  refuses(family: string | null | undefined): boolean {
    const r = family ? this.refused.get(family) : undefined;
    if (!family || !r) return false;
    const u = this.usageCache;
    if (Date.now() - r.at > REFUSED_MS || (r.plan && u?.account?.plan && u.account.plan !== r.plan) || (!r.extra && u?.extra?.enabled)) {
      this.refused.delete(family);
      return false;
    }
    return true;
  }

  /** Applies a live `rate_limit_event` to the cached report. */
  applyRateLimit(info: Json): AgentUsage | null {
    const u = this.usageCache;
    // Signed out when last read, or nothing to apply: read again (the caller does).
    if (!info || u?.signedOut) return null;
    // A model the plan does not include ("Fable 5.2 requires usage credits"): no limit of the account, whose other models
    // still run. The session manager passes the account over for that model (noteRefused).
    if (info.status === 'rejected' && info.errorCode === 'credits_required') return u;
    // A weekly limit of one model alone (seven_day_opus) holds back only the sessions on that model.
    const model = /^seven_day_([a-z]+)$/.exec(String(info.rateLimitType ?? ''))?.[1];
    if (info.status === 'rejected') {
      const limited = {
        label: RATE_LIMIT_LABELS[info.rateLimitType] ?? u?.windows.find((w) => model && w.model === model)?.label ?? 'Usage limit',
        resetsAt: toMs(info.resetsAt),
        ...(model ? { model } : {}),
      };
      // Hold this live rejection across lagging get_usage reads until its reset (or the next resets check), also when
      // usageCache is not populated yet so the first usage() read preserves it.
      this.limitHold = { limited, until: limited.resetsAt ?? Date.now() + resetReads.every };
      if (!u) return null;
      const win = info.unifiedWindows ?? {};
      const windows = u.windows.map((w) => {
        const src = w.id === 'session' ? win.five_hour : w.id === 'weekly_all' ? win.seven_day : undefined;
        if (!src || typeof src.utilization !== 'number') return w;
        return { ...w, usedPercent: Math.round(src.utilization * 1000) / 10, resetsAt: toMs(src.resetsAt) ?? w.resetsAt };
      });
      this.usageCache = { ...u, windows, limited, fetchedAt: Date.now() };
      return this.usageCache;
    }
    if (info.status === 'allowed' || info.status === 'allowed_warning') {
      // A request got through: a held rejection for that scope is no longer active.
      if (this.limitHold && (!this.limitHold.limited.model || this.limitHold.limited.model === model)) this.limitHold = null;
    }
    // Nothing read yet: read again (the caller does).
    if (!u) return null;
    const win = info.unifiedWindows ?? {};
    const windows = u.windows.map((w) => {
      const src = w.id === 'session' ? win.five_hour : w.id === 'weekly_all' ? win.seven_day : undefined;
      if (!src || typeof src.utilization !== 'number') return w;
      return { ...w, usedPercent: Math.round(src.utilization * 1000) / 10, resetsAt: toMs(src.resetsAt) ?? w.resetsAt };
    });
    const limited = info.status === 'allowed' || info.status === 'allowed_warning' ? usedUp(windows) : u.limited;
    this.usageCache = { ...u, windows, limited, fetchedAt: Date.now() };
    return this.usageCache;
  }

  /** Claims a reset grant (the CLI's /rate-limit-options). */
  async useReset(id: string): Promise<ResetOutcome> {
    const r = await claimClaudeReset(id, () => this.probe(), this.extraEnv.CLAUDE_CONFIG_DIR, this.env());
    // The list has changed: the next usage read asks for it again, and meanwhile the one used is gone from it.
    this.resetsNext = 0;
    this.resetsWait = resetReads.every;
    const rc = this.usageCache?.resetCredits;
    if (rc && (r.outcome === 'reset' || r.outcome === 'already_used')) {
      if (r.outcome === 'reset') this.limitHold = null;
      const items = rc.items.flatMap((i) => (i.id !== id ? [i] : (i.left ?? 1) > 1 ? [{ ...i, left: (i.left ?? 1) - 1 }] : []));
      this.usageCache!.resetCredits = { ...rc, items, available: items.reduce((n, i) => n + (i.left ?? 1), 0) };
      keepResets(this.extraEnv.CLAUDE_CONFIG_DIR, this.usageCache!.resetCredits);
    }
    return r;
  }

  async account(): Promise<AccountStatus> {
    const { out, timedOut } = await execJson(config.claudeBin, ['auth', 'status'], this.env());
    // No answer in 20 seconds is what a computer that reaches the internet only through a proxy gets from it.
    if (timedOut && !out.trim()) return { agent: 'claude', loggedIn: false, error: 'Claude Code did not answer in time (timed out)' };
    try {
      const j = JSON.parse(out);
      this.emit('signin', !!j.loggedIn, j.email ?? undefined);
      return {
        agent: 'claude',
        loggedIn: !!j.loggedIn,
        email: j.email ?? undefined,
        plan: j.subscriptionType ?? undefined,
        method: j.authMethod ?? undefined,
        detail: j.orgName ?? undefined,
      };
    } catch {
      return { agent: 'claude', loggedIn: false, error: out.trim().slice(0, 300) || 'Could not read Claude Code sign-in status' };
    }
  }

  /** `claude auth login` in a pseudo-terminal: show its URL, then type the code the user pastes. */
  async startLogin(method: 'claudeai' | 'console'): Promise<LoginFlow> {
    // Signing in needs Claude Code: installed now when it is not here.
    await ensureClaude();
    for (const f of this.flows.values()) if (f.term && (f.state === 'waiting' || f.state === 'starting')) this.cancelLogin(f.id);
    const id = crypto.randomBytes(8).toString('hex');
    const flow: LoginFlow & { term?: pty.IPty; buf?: string } = { id, agent: 'claude', method, state: 'starting', buf: '' };
    this.flows.set(id, flow);
    const env = { ...this.env(), BROWSER: 'true' };
    const login = launch(config.claudeBin, ['auth', 'login', method === 'console' ? '--console' : '--claudeai'], env);
    const term = pty.spawn(login.cmd, login.args, { name: 'xterm-256color', cols: 400, rows: 40, cwd: paths.probe, env });
    flow.term = term;
    term.onData((d) => {
      flow.buf = (flow.buf ?? '') + d;
      if (flow.buf.length > 200_000) flow.buf = flow.buf.slice(-100_000);
      if (!flow.url) {
        const osc = flow.buf.match(/\x1b\]8;;(https:\/\/[^\x07\x1b]+)/);
        const plain = flow.buf.replace(ANSI, '').match(/https:\/\/\S*oauth\/authorize\S*/);
        const url = osc?.[1] ?? plain?.[0];
        if (url) {
          flow.url = url;
          flow.state = 'waiting';
          flow.needsInput = 'code';
          flow.message = 'Open the link, approve access, then paste the code shown on the page.';
          this.emit('flow', flow);
        }
      }
      const text = flow.buf.replace(ANSI, '');
      if (flow.state === 'verifying' && /(invalid|expired|error|failed)/i.test(text.slice(-400)) && !/success/i.test(text.slice(-400))) {
        flow.error = text.slice(-300).trim().split('\n').pop();
      }
    });
    term.onExit(({ exitCode }) => {
      flow.term = undefined;
      if (flow.state === 'cancelled') return;
      flow.state = exitCode === 0 ? 'done' : 'failed';
      if (exitCode === 0) flow.message = 'Signed in to Claude';
      else flow.error = flow.error ?? (flow.buf ?? '').replace(ANSI, '').trim().split('\n').slice(-3).join(' ').slice(0, 300);
      this.initCache = null;
      this.usageCache = null;
      this.refused.clear();
      this.emit('flow', flow);
      this.emit('account');
    });
    // Wait briefly for the URL so the first response already has it.
    for (let i = 0; i < 60 && !flow.url && flow.term; i++) await new Promise((r) => setTimeout(r, 100));
    return flow;
  }

  submitCode(flowId: string, code: string): LoginFlow {
    const flow = this.flows.get(flowId);
    if (!flow?.term) throw new Error('This sign-in is no longer running');
    const clean = code.trim();
    if (!clean || clean.length > 2000) throw new Error('Paste the code from the page');
    flow.state = 'verifying';
    flow.needsInput = undefined;
    flow.term.write(clean + '\r');
    this.emit('flow', flow);
    return flow;
  }

  cancelLogin(flowId: string) {
    const flow = this.flows.get(flowId);
    if (!flow) return;
    flow.state = 'cancelled';
    flow.term?.kill();
    flow.term = undefined;
    this.emit('flow', flow);
  }

  async logout() {
    await execJson(config.claudeBin, ['auth', 'logout'], this.env());
    this.initCache = null;
    this.usageCache = null;
    this.refused.clear();
    this.emit('signin', false);
    this.emit('account');
  }
}

export function publicFlow(f: LoginFlow): LoginFlow {
  const { id, agent, method, state, url, code, installing, needsInput, message, error } = f;
  return { id, agent, method, state, url, code, installing, needsInput, message, error };
}

const LIMIT_LABELS: Record<string, string> = {
  session: 'Current session (5 h)',
  weekly_all: 'Weekly · all models',
};

const RATE_LIMIT_LABELS: Record<string, string> = {
  five_hour: LIMIT_LABELS.session,
  seven_day: LIMIT_LABELS.weekly_all,
  seven_day_opus: 'Weekly · Opus',
  seven_day_sonnet: 'Weekly · Sonnet',
};

/**
 * Whether Claude Code says it is not signed in (its usage then has no limits at all, which must not read as none used): no
 * claude.ai or Console sign-in, no token or API key in its place, and not another provider's (Bedrock…), as its first
 * answer names them.
 */
export function claudeSignedOut(raw: Json, init: Json | null): boolean {
  const a = init?.account;
  if (!a || raw.subscription_type || raw.rate_limits_available) return false;
  const none = (v: unknown) => !v || v === 'none';
  return a.tokenSource === 'none' && none(a.apiKeySource) && none(a.email) && (!a.apiProvider || a.apiProvider === 'firstParty');
}

export function claudeUsage(raw: Json, init: Json | null): AgentUsage {
  const out = claudeSignedOut(raw, init);
  const rl: Json = raw.rate_limits ?? {};
  const windows: UsageWindow[] = [];
  if (Array.isArray(rl.limits) && rl.limits.length) {
    for (const l of rl.limits as Json[]) {
      const scope = l.scope?.model?.display_name ?? l.scope?.surface?.display_name;
      // A limit of one model alone (Weekly · Fable only) holds back only the sessions on that model.
      const model = l.kind === 'weekly_scoped' && l.scope?.model?.display_name ? claudeFamily(String(l.scope.model.display_name)) : null;
      windows.push({
        id: l.kind === 'weekly_scoped' ? `weekly_${String(scope ?? 'scoped').toLowerCase()}` : String(l.kind),
        label: LIMIT_LABELS[l.kind] ?? (l.kind === 'weekly_scoped' ? `Weekly · ${scope ?? 'model'} only` : String(l.kind).replace(/_/g, ' ')),
        usedPercent: typeof l.percent === 'number' ? l.percent : null,
        resetsAt: toMs(l.resets_at),
        severity: l.severity,
        active: !!l.is_active,
        windowMinutes: l.group === 'session' ? 300 : l.group === 'weekly' ? 10080 : null,
        ...(model ? { model } : {}),
      });
    }
  } else {
    const add = (id: string, label: string, w: Json | null | undefined, mins: number, model?: string) => {
      if (w && typeof w.utilization === 'number') windows.push({ id, label, usedPercent: w.utilization, resetsAt: toMs(w.resets_at), windowMinutes: mins, ...(model ? { model } : {}) });
    };
    add('session', LIMIT_LABELS.session, rl.five_hour, 300);
    add('weekly_all', LIMIT_LABELS.weekly_all, rl.seven_day, 10080);
    add('weekly_opus', 'Weekly · Opus only', rl.seven_day_opus, 10080, 'opus');
    add('weekly_sonnet', 'Weekly · Sonnet only', rl.seven_day_sonnet, 10080, 'sonnet');
  }
  const ex: Json | null = rl.extra_usage ?? null;
  const acct = init?.account ?? {};
  return {
    agent: 'claude',
    ok: !out,
    ...(out ? { signedOut: true, error: NOT_SIGNED_IN } : {}),
    fetchedAt: Date.now(),
    account: { email: acct.email, plan: acct.subscriptionType ?? raw.subscription_type ?? undefined, org: acct.organization },
    windows,
    extra: ex
      ? {
          enabled: !!ex.is_enabled,
          monthlyLimit: ex.monthly_limit ?? null,
          used: ex.used_credits ?? null,
          utilization: ex.utilization ?? null,
          currency: ex.currency ?? null,
          note: ex.is_enabled ? undefined : ex.user_disabled ? 'Extra usage is turned off' : ex.disabled_reason ?? 'Extra usage is not enabled',
        }
      : null,
    breakdown: Array.isArray(rl.seven_day_breakdown?.rows) ? rl.seven_day_breakdown.rows.map((r: Json) => ({ label: r.display_name, percent: r.percent })) : undefined,
    limited: usedUp(windows),
  };
}

export function ensureProbeDir() {
  fs.mkdirSync(paths.probe, { recursive: true });
}
