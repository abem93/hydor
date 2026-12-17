// Hydor subagents (child sessions in the code): an agent hands a self-contained part of its job to a new session (Custom with any of
// its models, Claude Code, Codex or another ACP agent) that works on it in parallel. When the child's turn
// ends, its reply comes back to the parent as a message and the parent goes on. One level only, a few
// at a time, never in a freer mode than the parent, and within a share of the parent's spending cap.
// It is all tools on the app's own MCP server, so any agent can delegate to any other. Each child gets a tier for
// its part, never above its parent's own (Standard when none is asked for, in a team): the parent leads, the
// subagents do the well-defined parts for less (team.ts says what the parent is told).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { MAX_RUNNING_DEFAULT, MAX_RUNNING_LIMIT, SWARM_SIZE_DEFAULT, SWARM_SIZE_LIMIT, type ChildNote, type ChildSettings } from '../../shared/children.ts';
import { dependencyStateWords } from '../../shared/session-dependencies.ts';
import { researchOf } from '../../shared/research.ts';
import { isSubscription, type Agent, type AgentModel, type SessionSummary } from '../../shared/types.ts';
import { acpAgents, CONSOLE_ID, CUT_BY_RESTART } from '../agents/acp.ts';
import { defaultProgram, programRefusal, programsNow } from '../agents/programs.ts';
import { acpAccountAgent, ANTIGRAVITY_ID } from '../../shared/account-agents.ts';
import { PROGRAM_IDS, PROGRAM_LABEL, programUsable, type Program } from '../../shared/programs.ts';
import { HttpError } from '../auth.ts';
import { getRequestUser } from '../users/request.ts';
import { assertSessionAccess } from '../users/agent-isolation.ts';
import { capReached, childShare, spending } from '../budget/index.ts';
import { confidentialKey, confidentialRun, privateHelper } from '../confidential/index.ts';
import { sessionChoices } from '../connections/apps.ts';
import { createDelegation, delegationOf, describeDelegation, revokeDelegation } from '../connections/delegation.ts';
import { kvGet, kvSet, type DB } from '../db.ts';
import { parseExtra, sessionExtra, setSessionExtra } from '../sessionExtra.ts';
import type { Deps, Feature, RunCtx, RunTool, SpawnAdditions, SpawnInfo, TurnInfo } from '../features/types.ts';
import type { LimitAfter } from '../sessions.ts';
import { helper, helperJson } from '../helper.ts';
import { AGENT_FILE } from '../models/config.ts';
import { addNote } from '../notes.ts';
import { isDry } from '../outbox/index.ts';
import { lastTurn, opensTurn, turnAt, turnsOf, type Turn } from '../opinion/turns.ts';
import { childKeys, FROM_LEAD, holdsNewsFor, parentOf, reportBegins, reportEnds, stillAtWork, stillRunning, unreportedTurn } from './family.ts';
import { effectiveChildMode, modeFamily } from './modes.ts';
import { MESSAGE_SESSION, peerLogOf } from './peers.ts';
import { mentionable, sendAnswersBack } from './mentions.ts';
import { roleOf } from '../swarm/roles.ts';
import { agentMode, assistantExtra, inScope, mayAsk, type Assistant } from '../../shared/assistants.ts';
import { clampTier, isTier, lowerTier, nextTier, tierLabel, tierProgram, tierRank, TIERS, type Tier } from '../../shared/tiers.ts';
import { allAssistants, findAssistant } from '../assistants/store.ts';
import { thinksWith } from '../assistants/auto.ts';
import { modelName, seenModels, teamOf, tierPick } from '../assistants/tiers.ts';
import { leadTier, stepUpSelf, teamNote } from './team.ts';
import { sendToInbox, standingKey } from '../assistants/inbox.ts';
import { mayRunOn, otherProgramRefusal, programName, sameProgram, type RunsOn } from './asked.ts';
import { jobsRunOf } from '../jobs/auth.ts';
import type { CreateOpts } from '../sessions.ts';

export { childKeys, parentOf } from './family.ts';

const SETTING = 'children.maxRunning';
const SWARM_SETTING = 'children.swarmSize';

/** How many children of one session may work at the same time (Settings → Child sessions). */
export function maxRunning(db: DB): number {
  const n = Number(kvGet(db, SETTING));
  return Number.isInteger(n) && n >= 1 ? Math.min(n, MAX_RUNNING_LIMIT) : MAX_RUNNING_DEFAULT;
}

/** How many members of a swarm may work at the same time (Settings → Child sessions). */
export function swarmSize(db: DB): number {
  const n = Number(kvGet(db, SWARM_SETTING));
  return Number.isInteger(n) && n >= 1 ? Math.min(n, SWARM_SIZE_LIMIT) : SWARM_SIZE_DEFAULT;
}

/** How many of a session's children may work at once: a swarm's size for a swarm's lead, a deep research's breadth for its lead. */
export const maxFor = (db: DB, ctx: { runId?: string; key: string }): number =>
  roleOf(db, ctx)?.role === 'lead' ? swarmSize(db) : (researchOf(sessionExtra(db, ctx.key))?.breadth ?? maxRunning(db));

/** A reply longer than this comes back as a summary, with the way to read it whole. */
export const LONG_REPLY = 4000;

const BUSY = new Set(['starting', 'working', 'waiting']);
const busy = (s?: SessionSummary | null) => !!s?.live && BUSY.has(s.live.status);

/** Children being created right now, per parent: a burst of calls counts them before they show as running. */
const starting = new Map<string, number>();
/** Turns already reported, so one is never sent twice. */
const reported = new Set<string>();
/** A final reply can arrive while the same child's progress report is being summarized. Deliver them in order. */
const reportQueue = new Map<string, Promise<void>>();

const ONE_LEVEL = 'This is a Hydor subagent: it cannot start Hydor subagents of its own (one level only). Do this part yourself, and say in your reply what else is needed.';

/** What a child is told, beside its brief. */
export const CHILD_INSTRUCTIONS = [
  'This is a Hydor subagent: another session started it to do one part of a bigger job, and the first message is its brief.',
  'Nobody watches it as it works, so decide small questions yourself (and say what you decided); stop to ask only when you cannot go on.',
  'Your reply at the end of each turn goes back to the session that started you, as a message: make it a complete, short report of what you did',
  'and found, the files you changed or made (with their paths), and anything left open. Put long material in a file and give its path.',
  'You cannot start Hydor subagents yourself.',
].join(' ');

/** What a program whose own subagents Hydor cannot switch off is told instead (ownSubagentsOff). */
export const OWN_SUBAGENTS_NOTE =
  'Subagents here are Hydor’s alone: hand a part of the job to another agent only with start_child_session (when you have it), never with a subagent, task or delegation tool of your own program, and never through a cloud or remote agent service.';

/**
 * Subagents are Hydor's alone (start_child_session): each program's own is switched off in the sessions Hydor runs, so
 * every part of a job shows, costs and stops as a Hydor subagent does. Claude Code: its Agent tool (Task, its old name),
 * its workflows, and the cloud agents RemoteTrigger starts; Codex: spawn_agent and its kin. Its models since GPT-5.6 bring
 * those with them whatever the multi_agent flags say: [agents] enabled takes them away (Codex 0.145 on; codexSettings
 * leaves it out before), unless multi_agent_v2 is on. A thread keeps what it was started with, also resumed or forked.
 * Another program is told (OWN_SUBAGENTS_NOTE), since no switch for its own is known; Custom has none.
 */
export function ownSubagentsOff(s: Pick<SpawnInfo, 'agent' | 'acpAgent'>): SpawnAdditions {
  if (s.agent === 'claude') return { disallowedTools: ['Agent', 'Task', 'Workflow', 'RemoteTrigger'], env: { CLAUDE_CODE_DISABLE_WORKFLOWS: '1' } };
  if (s.agent === 'codex') return { codexConfig: { agents: { enabled: false }, features: { multi_agent: false, multi_agent_v2: false } } };
  return s.acpAgent === CONSOLE_ID ? {} : { instructions: [OWN_SUBAGENTS_NOTE] };
}

// ---- which agent and model -----------------------------------------------------------------------

interface Target {
  agent: Agent;
  acpAgent?: string;
  model?: string;
  /** "Custom · Qwen3 Coder", "Claude Code", "Gemini CLI". */
  label: string;
}

/** Custom's models (Settings → Models), as its agent process reads them. */
function customModels(): AgentModel[] {
  try {
    return JSON.parse(fs.readFileSync(AGENT_FILE, 'utf8')).models ?? [];
  } catch {
    return [];
  }
}

/** One of Custom's models by its id, or by a name only it has. */
export function findModel(models: AgentModel[], q: string): AgentModel | undefined {
  const w = q.trim().toLowerCase();
  if (!w) return undefined;
  const exact = models.find((m) => m.id.toLowerCase() === w);
  if (exact) return exact;
  const one = (list: AgentModel[]) => (list.length === 1 ? list[0] : undefined);
  return one(models.filter((m) => m.model.toLowerCase() === w)) ?? one(models.filter((m) => m.label.toLowerCase() === w)) ?? one(models.filter((m) => m.id.toLowerCase().endsWith(`/${w}`)));
}

const modelList = (models: AgentModel[]) => models.map((m) => `${m.id} (${m.label})`).join(', ');

/**
 * The Custom model a child asked for by model alone (no agent named) is, when that makes it a Custom session: by its
 * exact id, or by a name no program of its parent's own serves. Custom's models of your plans carry Claude Code's,
 * Codex's and Grok Build's own plain names (opus, sonnet, a Codex model's, grok-4.7): a Claude Code, Codex or Grok Build parent's subagent asked for one, as
 * its tier asks (Standard is sonnet for Claude Code), stays with its parent's program, with that program's own tools. So does
 * one asked for a model its parent's program itself lists (`own`: Antigravity CLI's gemini-4-neon, which OpenRouter has too).
 */
function customModelFor(models: AgentModel[], model: string, parent: Agent, parentAcp?: string, own: { value: string }[] = []): AgentModel | undefined {
  const m = model ? findModel(models, model) : undefined;
  if (!m || m.id.toLowerCase() === model.trim().toLowerCase()) return m;
  if (parent === 'acp' && parentAcp !== CONSOLE_ID && own.some((x) => x.value.toLowerCase() === model.trim().toLowerCase())) return undefined;
  // Grok Build is an ACP agent of its own: a model of the Grok plan named plainly stays with a Grok Build parent too.
  const program = parent === 'acp' && parentAcp === 'grok' ? 'grok' : parent;
  return isSubscription(m.provider) && m.provider === program ? undefined : m;
}

/** The agent and model a child runs with, from the tool's arguments; the same agent as the parent by default. */
export function pickAgent(d: Deps, ctx: Pick<RunCtx, 'agent' | 'acpAgent' | 'key'>, agentArg: unknown, modelArg: unknown): Target {
  const models = customModels();
  const model = String(modelArg ?? '').trim();
  let want = String(agentArg ?? '').trim().toLowerCase();
  if (!want) want = customModelFor(models, model, ctx.agent, ctx.acpAgent, ownModels(d, ctx)) ? 'custom' : ctx.agent === 'acp' ? (ctx.acpAgent === CONSOLE_ID ? 'custom' : (ctx.acpAgent ?? 'custom')) : ctx.agent;
  if (want === 'custom' || want === CONSOLE_ID) {
    if (!models.length) throw new Error('Custom has no models yet: the user adds them in Settings → Models.');
    // A Custom parent's own model by default; from another agent, the model has to be named.
    const own = ctx.agent === 'acp' && ctx.acpAgent === CONSOLE_ID ? d.sessions.summary(ctx.key)?.live?.model : undefined;
    const m = model ? findModel(models, model) : own ? findModel(models, own) : undefined;
    if (!m) throw new Error(`${model ? `Custom has no model "${model}".` : 'Name the model for Custom.'} Its models: ${modelList(models)}.`);
    return { agent: 'acp', acpAgent: CONSOLE_ID, model: m.id, label: `Custom · ${m.label}` };
  }
  if (want === 'claude' || want === 'claude code' || want === 'claude-code') return { agent: 'claude', model: model || undefined, label: `Claude Code${model ? ` · ${model}` : ''}` };
  if (want === 'codex') return { agent: 'codex', model: model || undefined, label: `Codex${model ? ` · ${model}` : ''}` };
  const others = acpAgents(d.db).filter((a) => a.id !== CONSOLE_ID);
  const a = others.find((x) => x.id.toLowerCase() === want || x.name.toLowerCase() === want);
  if (!a) throw new Error(`There is no agent "${String(agentArg)}". Pick custom (with a model), claude, codex${others.length ? `, or one of ${others.map((x) => x.id).join(', ')}` : ''}.`);
  return { agent: 'acp', acpAgent: a.id, model: model || undefined, label: [a.name, model && modelName(d.db, 'acp', a.id, model)].filter(Boolean).join(' · ') };
}

/** The models a parent's program listed itself (Grok Build's, Antigravity CLI's). */
const ownModels = (d: Deps, ctx: Pick<RunCtx, 'agent' | 'acpAgent'>) => {
  const p = tierProgram(ctx.agent, ctx.acpAgent);
  return (p && seenModels(d.db)[p]) || [];
};

/** The program a child will run (for its tier's model), as pickAgent would choose it from the same arguments. */
function programOf(d: Deps, ctx: Pick<RunCtx, 'agent' | 'acpAgent'>, agentArg: string, modelArg: string, models: AgentModel[]): { agent: Agent; acpAgent?: string } {
  let want = agentArg.trim().toLowerCase();
  if (!want) want = customModelFor(models, modelArg, ctx.agent, ctx.acpAgent, ownModels(d, ctx)) ? 'custom' : ctx.agent === 'acp' ? (ctx.acpAgent === CONSOLE_ID ? 'custom' : (ctx.acpAgent ?? 'custom')) : ctx.agent;
  if (want === 'custom' || want === CONSOLE_ID) return { agent: 'acp', acpAgent: CONSOLE_ID };
  if (want === 'claude' || want === 'claude code' || want === 'claude-code') return { agent: 'claude' };
  if (want === 'codex') return { agent: 'codex' };
  return { agent: 'acp', acpAgent: want };
}

/**
 * Why a subagent may not run on `agent`, a Claude Code or Codex not signed in here, or nothing; `named` when it was one of
 * the user's agents. `custom`: Custom is offered instead (the session runs on it, or the user asked for it).
 */
async function refuseSignedOut(agent: Agent, named?: string, custom = false): Promise<void> {
  if (agent !== 'claude' && agent !== 'codex') return;
  if (!(await programRefusal(agent))) return;
  const instead = !custom
    ? ''
    : customModels().length
      ? ' agent: "custom" works (name one of its models).'
      : ' agent: "custom" works once Custom has a model, which the user adds in Settings → Models.';
  throw new Error(
    `${named ? `${named} runs on ${PROGRAM_LABEL[agent]}, which` : PROGRAM_LABEL[agent]} is not signed in here, so no Hydor subagent can run on it.${instead} The user signs in to ${PROGRAM_LABEL[agent]} in Settings → Agents → Accounts.`,
  );
}

/** The program one of the user's agents names, as start_child_session's agent argument; empty when it names none. */
const agentArgOf = (a: Assistant): string => (!a.agent ? '' : a.agent === 'acp' ? (a.acpAgent === CONSOLE_ID ? 'custom' : (a.acpAgent ?? '')) : a.agent);

/** The user's agents a session may hand work to: in its project, and allowed by the agent it works as. */
function namedFor(d: Deps, key: string): Assistant[] {
  const x = sessionExtra(d.db, key);
  const lead = findAssistant(d.db, x.assistant);
  return allAssistants(d.db).filter((a) => inScope(a, typeof x.space === 'string' ? x.space : null) && mayAsk(lead, a));
}

/** The folder a child works in: the parent's, or one it names (relative to the parent's). */
function folder(arg: unknown, cwd: string): string {
  const p = String(arg ?? '').trim();
  if (!p) return cwd;
  const dir = path.resolve(cwd, p.replace(/^~(?=[\\/]|$)/, os.homedir()));
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) throw new Error(`There is no folder ${dir}.`);
  return dir;
}

/** The message that began the parent's current turn: the child's card goes under that turn. */
async function currentPrompt(d: Deps, key: string): Promise<string | undefined> {
  try {
    const items = (await d.sessions.timeline(key)).parser.items;
    for (let i = items.length - 1; i >= 0; i--) if (opensTurn(items[i])) return items[i].id;
  } catch {}
  return undefined;
}

const firstLine = (s: string, n: number) => {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : t;
};

// ---- the tools -----------------------------------------------------------------------------------

/** The highest tier a session's subagents may have: never above its own, nor above what the agent it works as allows. */
function ceilingOf(d: Deps, ctx: { key: string; agent: Agent; acpAgent?: string }, lead: Assistant | null): Tier {
  return lowerTier(leadTier(d, ctx), lead?.helperMax)!;
}

const orList = (xs: string[]) => (xs.length < 2 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} or ${xs[xs.length - 1]}`);

/** How a child's reply reaches its lead, as the lead is told (server/sessions.ts joinNews): some programs take it in as they work, the others between turns. */
const comesAs = (db: DB, lead: RunsOn) => {
  const joins =
    lead.agent !== 'acp' ||
    lead.acpAgent === CONSOLE_ID ||
    lead.acpAgent === 'hermes' ||
    !!acpAccountAgent(acpAgents(db).find((a) => a.id === lead.acpAgent));
  return joins ? 'between two of your steps while you work, or waking you once you have ended your turn' : 'waking you once you have ended your turn';
};

/** What each tier is for, as a lead reads it when it picks one for a child. */
const TIER_FOR: Record<Tier, string> = {
  quick: 'quick (the cheapest: a small, very clear job whose result can be checked, such as a targeted edit in files you name, pulling out facts, sorting, formatting or a short summary)',
  standard: 'standard (a clear task of medium size: a change you have spelled out, tests, research on a set question, a draft to an outline)',
  best: 'best (a hard, open-ended part that stands on its own)',
  max: 'max (only the hardest part of a hard problem)',
};

/**
 * `local`: the parent is confidential, so its children run on Custom with a model on this computer (server/confidential).
 * `named`: the user's agents it may hand work to (by name, with their own instructions, tools and tier); `top`: the
 * highest tier its subagents may have (its own, or lower when the agent it works as says so); `team`: a child asked for
 * with no tier gets Standard. `lead`: the program the session runs on, which its subagents run on unless the user asks
 * for another by name (asked.ts).
 */
function startTool(d: Deps, max: number, local = false, named: Assistant[] = [], top: Tier = 'best', team = false, lead: RunsOn = { agent: 'claude' }): RunTool {
  const models = customModels().filter((m) => !local || m.local);
  const agents = local ? [] : named;
  const offered = TIERS.map((t) => t.id).filter((t) => tierRank(t) <= tierRank(top));
  // Claude Code and Codex only when they are signed in here (as last read, when the session's tools are made).
  const signedIn = programsNow();
  const programs: Program[] = PROGRAM_IDS.filter((p) => programUsable(signedIn, p));
  const out = PROGRAM_IDS.filter((p) => !programs.includes(p)).map((p) => PROGRAM_LABEL[p]);
  const forModel = programs.length ? `For ${orList(programs)}, a model name (default: the agent’s own).` : 'For another agent, a model name (default: its own).';
  const own = programName(d.db, lead);
  // Antigravity CLI's plan is not waited out by the app: a subagent its limit stopped has to be given its work again.
  const lifts = sameProgram(lead, { agent: 'acp', acpAgent: ANTIGRAVITY_ID }) ? 'a Hydor subagent the limit stopped gets its work again from you then, with message_child' : 'a Hydor subagent the limit stopped carries on then';
  const others = [
    ...programs.filter((p) => !sameProgram(lead, { agent: p })).map((p) => PROGRAM_LABEL[p]),
    ...(sameProgram(lead, { agent: 'acp', acpAgent: CONSOLE_ID }) ? [] : ['one of Custom’s models']),
    'another agent of this app',
  ];
  return {
    name: 'start_child_session',
    description: [
      'Hand a self-contained part of the job to a Hydor subagent: a new session of its own that works on it in parallel.',
      local
        ? 'This session is confidential, so a Hydor subagent runs here too: on custom, with one of the models on this computer, and confidential like this one.'
        : `It runs on ${own}, the program the user picked for this session, with its tier’s model. Another program (${orList(others)}) only when the user asks for it by name in this conversation ("let Codex write the tests", "use Custom subagents"): never by your own choice, and never because a usage limit stops ${own} (wait for it to lift: ${lifts}). When they have, set agent (for custom, also model, or let its tier pick) on every subagent they meant it for, a swarm's or campaign's members included, and keep the rest on ${own}.`,
      !local && out.length ? `${out.join(' and ')} ${out.length > 1 ? 'are' : 'is'} not signed in here: do not ask for ${out.length > 1 ? 'them' : 'it'}.` : '',
      `It starts at once and returns its key; when its turn ends, its reply comes to you as a message by itself, ${comesAs(d.db, lead)} (so never wait for it with a command, nor by asking child_sessions again and again).`,
      'A Hydor subagent sees nothing of this conversation: put everything it needs in the brief (the goal, the facts and files it needs, what to hand back).',
      local ? '' : 'Use delegation to limit the subagent to exact Hydor connected-account tools for a fixed time. Use list_connections for names and an empty tools list to allow none. Rules and Ask first still apply. Use revoke_child_delegation to end that access early. This only covers the Hydor connected-account tools and their Outbox calls.',
      `Use it for parts that can be handed over whole, not for single steps you can take yourself. A Hydor subagent cannot start Hydor subagents; at most ${max} of yours run at once.`,
      local
        ? ''
        : `Give each Hydor subagent the lowest tier that can do its part well: ${orList(offered.map((t) => TIER_FOR[t]))}.${team ? ` With no tier a Hydor subagent gets ${tierLabel(clampTier('standard', top)).toLowerCase()}.` : ''} A Hydor subagent never thinks with a tier above ${tierLabel(top).toLowerCase()}.`,
      local
        ? ''
        : 'A Hydor subagent on a tier whose reply to its brief does not pass a quick check runs again one tier up by itself (never above the highest allowed); its later replies, to your messages, are not checked. step_up_child does that when you judge a result not good enough.',
      agents.length
        ? `You can also hand a part to one of the user's agents, by its name in as; it works with its own instructions, tools and tier (one that runs on another program than ${own} only when the user asks for it, or its program, by name): ${agents
            .slice(0, 40)
            .map((a) => `${a.name} (${a.description || 'no description'}${a.tier ? `; ${tierLabel(a.tier)}` : ''})`)
            .join('; ')}${agents.length > 40 ? `; and ${agents.length - 40} more` : ''}.`
        : '',
      'The user can open every child from its card in this conversation or the tray above the message box. Internal support work (including adversarial reviews) stays out of the sidebar. Use sidebar_role: task only for a separately tracked task the user asked you to create; it appears under this parent. This display choice never changes permissions or approval rules. Subagents here are Hydor’s alone: this is the only way to start one.',
    ]
      .filter(Boolean)
      .join(' '),
    inputSchema: {
      type: 'object',
      properties: {
        sidebar_role: { type: 'string', enum: ['task', 'internal'], description: 'Default internal: support work such as an adversarial review stays in the parent conversation and tray, not a separate sidebar task. Use task only for a separately tracked task the user explicitly asked you to create; it appears nested under this parent.' },
        brief: { type: 'string', description: 'Everything the Hydor subagent needs: the goal, context, files, limits, and what its reply should contain.' },
        agent: {
          type: 'string',
          description: `Leave it out to run on your program (${own}). Set it when the user asked for another by name in this conversation, and only then: custom (the app’s own agent: name the model, or let its tier pick), ${programs.map((p) => `${p}, `).join('')}or another agent’s id.`,
        },
        model: {
          type: 'string',
          description: models.length ? `For custom, one of: ${models.map((m) => m.id).join(', ')}. ${forModel}` : forModel,
        },
        cwd: { type: 'string', description: 'The folder to work in (default: yours).' },
        worktree: { type: 'boolean', description: 'Work on a branch of its own in a new worktree of the folder’s git repository, so its changes do not mix with others’ (a campaign’s members always do).' },
        title: { type: 'string', description: 'A short name for it, shown to the user.' },
        ...(local
          ? {}
          : {
              delegation: {
                type: 'object',
                properties: {
                  expires_in_seconds: { type: 'integer', minimum: 1, description: 'Seconds from creation until the allowlist expires. Resuming or stepping up keeps that deadline.' },
                  tools: {
                    type: 'array',
                    description: 'Exact remote or built-in connected-account tool pairs, or [] to allow none. Omit delegation entirely for the existing access behavior.',
                    items: {
                      type: 'object',
                      properties: { connection: { type: 'string', description: 'Exact connected account id, e.g. hugging-face.' }, tool: { type: 'string', description: 'Exact tool name as listed by the connection, without an MCP prefix.' } },
                      required: ['connection', 'tool'],
                    },
                  },
                },
                required: ['expires_in_seconds', 'tools'],
              },
              tier: {
                type: 'string',
                enum: offered,
                description: `The tier for its part: quick for a small, very clear job; standard for a clear task of medium size${tierRank(top) >= tierRank('best') ? '; best for a hard part that stands on its own' : ''}. Used when no model is named; a named agent keeps its own.`,
              },
            }),
        ...(agents.length ? { as: { type: 'string', description: `One of the user's agents to hand this part to, by name: ${agents.map((a) => a.name).join(', ')}.` } } : {}),
      },
      required: ['brief'],
    },
    async run(a, ctx) {
      return startChild(d, ctx, a, { max, local, models });
    },
  };
}


/** What a child on a tier keeps, to run again one tier up when it fails a check (or its lead asks). */
interface StepUp {
  tier: Tier;
  /** The highest tier its lead may give a subagent: its own, or lower when the agent it works as says so. */
  max: Tier;
  brief: string;
  agent?: string;
  as?: string;
  cwd: string;
  worktree?: boolean;
  title: string;
}

type StartCtx = Pick<RunCtx, 'key' | 'agent' | 'acpAgent' | 'cwd'> & { runId?: string };

/**
 * Starts a child session for a parent (start_child_session, and a step up): the agent and model (a named agent's own, or
 * a tier's), the mode no freer than the parent's, a share of its cap, and a card in its turn. `tierOverride` runs it on
 * that tier whatever was asked (a step up), `baseBrief` is the brief before the note a step up adds, `stepFrom` the child
 * it takes over from, with the same delegation reference when it had one.
 */
async function startChild(
  d: Deps,
  ctx: StartCtx,
  a: Record<string, unknown>,
  o: {
    max: number;
    local: boolean;
    models: AgentModel[];
    tierOverride?: Tier;
    baseBrief?: string;
    stepFrom?: ChildNote['steppedFrom'];
    inheritedDelegation?: { id: string; connections: Record<string, boolean> };
  },
): Promise<string> {
  const { max, local, models } = o;
  if (a.sidebar_role !== undefined && a.sidebar_role !== 'task' && a.sidebar_role !== 'internal') throw new Error('sidebar_role must be task or internal');
  const brief = String(a.brief ?? '').trim();
  if (!brief) throw new Error('The brief is empty. Write a self-contained brief: the Hydor subagent sees nothing of this conversation.');
  if (parentOf(d.db, ctx.key)) throw new Error(ONE_LEVEL);
  if (local && a.delegation !== undefined) throw new Error('Confidential sessions already have no access to connected-account tools.');
  const own = sessionExtra(d.db, ctx.key);
  const leadAgent = findAssistant(d.db, own.assistant);
  // One of the user's agents, by name: in this session's project, and allowed by the agent this session works as.
  let named: Assistant | null = null;
  const asArg = String(a.as ?? '').trim();
  if (asArg) {
    if (local) throw new Error('This session is confidential: its Hydor subagents cannot work as other agents.');
    const w = asArg.toLowerCase();
    const all = allAssistants(d.db);
    named = all.find((x) => x.id.toLowerCase() === w) ?? all.find((x) => x.name.toLowerCase() === w) ?? null;
    const offer = namedFor(d, ctx.key);
    if (!named) throw new Error(`The user has no agent "${asArg}".${offer.length ? ` Those you can hand work to: ${offer.map((x) => x.name).join(', ')}.` : ''}`);
    if (!inScope(named, typeof own.space === 'string' ? own.space : null)) throw new Error(`${named.name} works only in its own projects, not here.`);
    if (!mayAsk(leadAgent, named))
      throw new Error(
        named.askable === false
          ? `${named.name} does not take work from other agents.`
          : named.id === leadAgent?.id
            ? `You are ${named.name}: do this part yourself, or start a plain Hydor subagent for it.`
            : `${leadAgent!.name} may not hand work to ${named.name}: the user can allow it in ${leadAgent!.name}'s settings (Team).`,
      );
  }
  // An agent that keeps a conversation of its own takes the brief in its inbox; its answer comes back as a message.
  if (named?.standing) {
    if (a.delegation !== undefined || o.inheritedDelegation !== undefined)
      throw new Error('A connected-tool delegation requires a new child session. This agent takes work in its existing inbox.');
    // Its own conversation's program, or the one it would start on: another than this session's only when the user asked.
    const kept = standingKey(d.db, named.id);
    const keptOn = kept ? d.sessions.summary(kept) : null;
    const on: RunsOn = keptOn ? { agent: keptOn.agent, acpAgent: keptOn.acpAgent } : named.agent ? { agent: named.agent, acpAgent: named.acpAgent } : await defaultProgram();
    if (!mayRunOn(d.db, ctx.key, ctx, on, named)) throw new Error(otherProgramRefusal(d.db, ctx, programName(d.db, on), named));
    await refuseSignedOut(on.agent, named.name, mayRunOn(d.db, ctx.key, ctx, { agent: 'acp', acpAgent: CONSOLE_ID }));
    const leadName = leadAgent?.name ?? d.sessions.summary(ctx.key)?.title ?? 'another session';
    const item = sendToInbox(d, named, { text: brief, from: { kind: 'agent', key: ctx.key, name: leadName }, replyTo: ctx.key });
    return `Put in ${named.name}'s inbox (message ${item.id.slice(0, 6)}): it keeps one conversation of its own and takes messages in turn. Its answer comes to you as a message; go on with other work, or end your turn to wait for it.`;
  }
  const agentArg = String(a.agent ?? '').trim() || (named ? agentArgOf(named) : '');
  let modelArg = String(a.model ?? '').trim();
  // A named agent on its own program keeps its own model, unless it thinks with a tier.
  if (!modelArg && named && !String(a.agent ?? '').trim() && named.model && !named.tier && !o.tierOverride) modelArg = named.model;
  // A swarm's members take on hard problems: they run with the lead's own model and effort unless it names others.
  const role = roleOf(d.db, ctx);
  // The tier: a named agent's own; else the one asked for, never above the lead's own tier nor what its agent allows. With none
  // asked for: Standard in a team (the lead leads, subagents do the clear parts for less), else the highest its agent allows.
  const ceiling = ceilingOf(d, ctx, leadAgent);
  const unasked = teamOf(d.db).on && role?.role !== 'lead' && !local ? clampTier('standard', ceiling) : leadAgent?.helperMax;
  const asked = isTier(a.tier) ? clampTier(a.tier, ceiling) : unasked;
  let tier: Tier | undefined = o.tierOverride ?? (named ? named.tier : modelArg ? undefined : asked);
  let tierEffort: string | undefined;
  /** The program the tier's model was picked for, which the child then runs. */
  let tierAgent = '';
  if (tier && !modelArg) {
    const prog = programOf(d, ctx, agentArg, modelArg, models);
    const pick = tierPick(d.db, tier, prog.agent, prog.acpAgent);
    // Custom's tier names one of its models; one that is gone is passed over.
    if (pick?.model && (prog.acpAgent !== CONSOLE_ID || findModel(models, pick.model))) {
      modelArg = pick.model;
      tierAgent = prog.agent === 'acp' ? (prog.acpAgent === CONSOLE_ID ? 'custom' : (prog.acpAgent ?? 'custom')) : prog.agent;
    }
    tierEffort = pick?.effort;
    // A tier that says nothing for the child's program (Custom before its tiers are set, another ACP agent) is no tier:
    // the child runs as it would have, with no tier to its name and none to step up to.
    if (!pick?.model && !pick?.effort && !o.tierOverride) tier = undefined;
  }
  const target = pickAgent(d, ctx, agentArg || tierAgent, modelArg);
  // The session's own program; another only when the user asked for it by name (a step up stays where its first try ran).
  if (!local && !o.stepFrom && !mayRunOn(d.db, ctx.key, ctx, target, named))
    throw new Error(otherProgramRefusal(d.db, ctx, target.label, named && !String(a.agent ?? '').trim() && named.agent ? named : null));
  await refuseSignedOut(target.agent, named && !String(a.agent ?? '').trim() && named.agent ? named.name : undefined, mayRunOn(d.db, ctx.key, ctx, { agent: 'acp', acpAgent: CONSOLE_ID }));
  const lead = role?.role === 'lead' ? d.sessions.summary(ctx.key) : null;
  // A campaign's members each change their part on a branch of their own.
  const worktree = !!a.worktree || (role?.role === 'lead' && role.mode === 'campaign');
  const same = !!lead && target.agent === ctx.agent && target.agent !== 'acp' && !modelArg && !tier;
  if (same && lead?.prefs?.model) {
    target.model = lead.prefs.model;
    target.label = `${target.label} · ${lead.prefs.model}`;
  }
  const effort = tierEffort ?? (same ? lead?.prefs?.effort : undefined);
  if (named) target.label = `${named.name} · ${target.label}`;
  if (tier) target.label = `${target.label} · ${tierLabel(tier)}`;
  const running = childKeys(d.db, ctx.key).filter((k) => busy(d.sessions.summary(k))).length + (starting.get(ctx.key) ?? 0);
  if (running >= max) throw new Error(`${running} of your Hydor subagents are working already, the most at once. Wait for one to finish (its reply comes to you as a message), then start the next; or do this part yourself.`);
  const capUsd = childShare(d.db, ctx.key, max);
  const cwd = folder(a.cwd, ctx.cwd);
  const parent = d.sessions.summary(ctx.key);
  const mode = effectiveChildMode(
    { family: modeFamily(ctx.agent, ctx.acpAgent), mode: parent?.live?.mode ?? parent?.prefs?.mode },
    { agent: target.agent, acpAgent: target.acpAgent, namedMode: named?.mode },
  );
  const title = firstLine(String(a.title ?? '') || brief, 70);
  // A child on a tier below the highest its lead allows can run again one tier up: by itself when it fails a check (as far as Best), or when its lead asks.
  const stepRec: StepUp | undefined =
    tier && !local && tierRank(tier) < tierRank(ceiling)
      ? { tier, max: ceiling, brief: (o.baseBrief ?? brief).slice(0, 20_000), ...(agentArg ? { agent: agentArg } : {}), ...(named ? { as: named.id } : {}), cwd, ...(worktree ? { worktree } : {}), title }
      : undefined;
  const childExtra = { ...(named ? assistantExtra(named) : {}), ...(o.inheritedDelegation ? { connections: o.inheritedDelegation.connections } : {}) };
  let connectionDelegation = o.inheritedDelegation?.id;
  if (!o.stepFrom && a.delegation !== undefined) connectionDelegation = createDelegation(d, ctx.key, a.delegation, { child: childExtra, dry: isDry(d.db, ctx.key) });
  starting.set(ctx.key, (starting.get(ctx.key) ?? 0) + 1);
  let key: string;
  try {
    key = await d.sessions.create({
      agent: target.agent,
      acpAgent: target.acpAgent,
      cwd,
      prompt: brief,
      model: target.model,
      effort,
      mode,
      worktree,
      title,
      remember: false,
      subagent: true,
      // On Automatic, as a session of its own: the account with the most usage left. One picked for its lead is its own too.
      account: target.agent === ctx.agent && target.acpAgent === ctx.acpAgent ? d.sessions.pickedAccount(ctx.key) : undefined,
      extra: { parent: ctx.key, sidebarRole: a.sidebar_role === 'task' ? 'task' : 'internal', ...(capUsd != null ? { capUsd } : {}), ...childExtra, ...(stepRec ? { stepUp: stepRec } : {}), ...(connectionDelegation !== undefined ? { connectionDelegation } : {}) },
    });
  } finally {
    const n = (starting.get(ctx.key) ?? 1) - 1;
    if (n > 0) starting.set(ctx.key, n);
    else starting.delete(ctx.key);
  }
  const s = d.sessions.summary(key);
  const note: ChildNote = {
    child: key,
    agent: target.agent,
    acpAgent: target.acpAgent,
    acpName: s?.acpName,
    model: target.model,
    label: target.label,
    title,
    brief: firstLine(brief, 300),
    cwd: s?.cwd ?? cwd,
    worktree: !!s?.worktree || undefined,
    capUsd,
    ...(named ? { as: named.name, asId: named.id } : {}),
    ...(tier ? { tier } : {}),
    ...(o.stepFrom ? { steppedFrom: o.stepFrom } : {}),
    startedAt: Date.now(),
  };
  addNote(d.db, { key: ctx.key, kind: 'child', anchor: await currentPrompt(d, ctx.key), data: note });
  return [
    `Started Hydor subagent ${key}: "${title}" (${target.label}${mode ? `, mode ${mode}` : ''}${s?.worktree ? `, on branch ${s.worktree.branch}` : ''}${capUsd != null ? `, spending cap $${capUsd.toFixed(2)}` : ''}).`,
    ...(connectionDelegation === undefined ? [] : [describeDelegation(d.db, connectionDelegation)]),
    `It works on its own now. When its turn ends, its reply comes to you as a message, ${comesAs(d.db, ctx)}: go on with other work, or end your turn to wait for it.`,
    'child_sessions shows how your Hydor subagents are doing; message_child sends one more to do.',
  ].join('\n');
}

/**
 * A session `hydor run` (or `hydor`) starts from inside an agent's session, which the command names by its run's signed
 * token (HYDOR_JOBS_TOKEN in the agent's commands): made that session's Hydor subagent, as start_child_session makes one. It
 * shows under its lead and goes with it (archived, deleted), works in its lead's mode (create and propagateMode see to that),
 * gets a share of its lead's spending cap (or its own, when lower), and leaves the remembered start settings alone. The
 * command prints its first reply, so that one is not sent to the lead again (reportNow), and no card of it goes in the
 * lead's conversation, where the command shows already (a card owes its reply to whoever follows the lead, as the terminal
 * does). The lead, or null when the token names no session here, or a confidential one (its subagents stay confidential).
 * Throws when the lead's spending cap is reached.
 */
export function commandSubagent(d: Pick<Deps, 'db' | 'sessions'>, token: unknown, o: CreateOpts): string | null {
  const runId = typeof token === 'string' ? jobsRunOf(token) : null;
  const lead = runId ? d.sessions.liveByRun(runId)?.key : undefined;
  if (!lead || !d.sessions.summary(lead) || confidentialKey(d.db, lead)) return null;
  const share = childShare(d.db, lead, maxFor(d.db, { key: lead }));
  const own = o.extra?.capUsd;
  const capUsd = share == null ? own : own == null ? share : Math.min(own, share);
  o.extra = { ...o.extra, parent: lead, sidebarRole: o.extra?.sidebarRole === 'task' ? 'task' : 'internal', command: true, ...(capUsd != null ? { capUsd } : {}) };
  o.remember = false;
  o.subagent = true;
  return lead;
}

function statusOf(s: SessionSummary | null): string {
  if (s?.workState) return dependencyStateWords(s.workState);
  if (!s) return 'removed';
  const st = s.live?.status;
  if (st === 'working' || st === 'starting') return 'working';
  if (st === 'waiting') return 'waiting for the user (an approval or a question)';
  if (st === 'error' || s.live?.error) return `stopped with an error${s.live?.error ? `: ${firstLine(s.live.error, 160)}` : ''}`;
  // Between turns with background tasks or subagents of its own still running: not finished, their end wakes it.
  const still = stillRunning(s);
  if (still) return `still working: its turn ended, but ${still}`;
  return st === 'idle' ? 'finished its turn' : 'not running';
}

const ago = (ts?: number) => {
  if (!ts) return 'never';
  const m = Math.round((Date.now() - ts) / 60_000);
  return m < 1 ? 'just now' : m < 90 ? `${m} min ago` : `${Math.round(m / 60)} h ago`;
};

const LIST: RunTool = {
  name: 'child_sessions',
  description:
    'Your Hydor subagents: what each is doing or waiting on, including dependency issues, its agent and model, when it last did something, what it has spent, any connected-tool delegation, and the start of its latest reply. With key, the whole latest reply of that Hydor subagent.',
  inputSchema: { type: 'object', properties: { key: { type: 'string', description: 'One Hydor subagent’s key: its whole latest reply.' } } },
  annotations: { readOnlyHint: true },
  async run(a, ctx) {
    const d = ctx.deps;
    const keys = childKeys(d.db, ctx.key);
    const want = String(a.key ?? '').trim();
    if (want) {
      if (!keys.includes(want)) throw new Error('That is not one of your Hydor subagents.');
      const turns = turnsOf((await d.sessions.timeline(want)).parser.items).filter((t) => t.prompt);
      // At work on a turn that has not ended: its latest reply is the turn's before (a report points here for the whole of
      // that one, and the message that waited for it may have begun the next as it ended).
      const working = busy(d.sessions.summary(want)) && !turns.at(-1)?.status && turns.length > 1;
      const t = working ? turns.at(-2) : turns.at(-1);
      return t?.reply ? `Latest reply of ${want}${working ? ' (it is at work on its next turn now)' : ''}:\n\n${t.reply}` : 'It has not replied yet.';
    }
    if (!keys.length) return 'You have no Hydor subagents yet. start_child_session starts one.';
    const lines: string[] = [];
    for (const k of keys) {
      const s = d.sessions.summary(k);
      const reply = s ? lastTurn((await d.sessions.timeline(k)).parser.items)?.reply : '';
      const spent = spending(d.db, k).ownUsd;
      const cap = typeof s?.extra?.capUsd === 'number' ? ` of $${s.extra.capUsd.toFixed(2)}` : '';
      const grant = delegationOf(d.db, k);
      lines.push(
        `- ${k} · "${s?.title ?? '?'}" · ${s?.acpName ?? s?.agent ?? '?'}${s?.model ? ` · ${s.model}` : ''} · ${statusOf(s)} · last active ${ago(s?.updatedAt)} · spent $${spent.toFixed(2)}${cap}` +
          (grant === undefined ? '' : `\n  ${describeDelegation(d.db, grant)}`) +
          (reply ? `\n  latest reply: ${firstLine(reply, 240)}` : ''),
      );
    }
    return lines.join('\n');
  },
};

const MESSAGE: RunTool = {
  name: 'message_child',
  description:
    'Send one of your Hydor subagents a message: more to do, a correction, an answer to its question. If it is working, the message waits for its turn to end. Its reply comes back to you as a message, like its first one.',
  inputSchema: { type: 'object', properties: { key: { type: 'string', description: 'The Hydor subagent’s key.' }, text: { type: 'string' } }, required: ['key', 'text'] },
  async run(a, ctx) {
    const d = ctx.deps;
    const key = String(a.key ?? '').trim();
    const text = String(a.text ?? '').trim();
    if (!text) throw new Error('The text is empty.');
    if (!childKeys(d.db, ctx.key).includes(key)) throw new Error('That is not one of your Hydor subagents: child_sessions lists them.');
    const queued = busy(d.sessions.summary(key));
    await d.sessions.deliverOrQueue(key, `${FROM_LEAD}\n\n${text}`, { lead: true });
    return queued ? 'Queued: it goes to the Hydor subagent when its current turn ends. Its reply comes to you as a message.' : 'Sent. Its reply comes to you as a message when its turn ends.';
  },
};

const REVOKE_DELEGATION: RunTool = {
  name: 'revoke_child_delegation',
  description: 'End the connected-tool delegation of one of your Hydor subagents. It also ends access for retries of that delegation and prevents pending Outbox calls from being sent. It does not cancel calls already sent.',
  inputSchema: {
    type: 'object',
    properties: { key: { type: 'string', description: 'Your Hydor subagent’s session key.' } },
    required: ['key'],
  },
  async run(a, ctx) {
    revokeDelegation(ctx.deps.db, ctx.key, String(a.key ?? '').trim());
    return 'Connected-tool delegation revoked for this subagent and its retries.';
  },
};

// ---- results flow back ---------------------------------------------------------------------------

/**
 * What the parent is told when a child's turn ends; `summary` stands in for a long reply. A turn its plan's usage limit
 * stopped, after which the child carries on (`after`: with another account, on API credit, or once the limit lifts),
 * says so instead of an error: its reply comes when it finishes, so the parent neither starts the work again nor waits
 * for nothing. `still`: what it started that still runs ("1 background task it started is still running"), so the
 * parent knows it is not finished. `goneOn`: it is at its next turn already (a message that waited for this one went
 * out as it ended), so the parent knows a reply to that comes too.
 */
export function resultMessage(o: { key: string; title: string; label: string; link: string; turn: Turn; error?: string; stopped?: string; summary?: string; after?: LimitAfter; still?: string; waitingOn?: string; goneOn?: boolean }, now = Date.now()): string {
  const who = `Hydor subagent "${o.title}" (${o.key}, ${o.label})`;
  if (o.after) {
    const account = o.after.goes === 'account' ? o.after : null;
    const refused = o.after.goes !== 'on' && !!o.after.subscriptionRefused;
    const why = refused ? 'could not use its Claude subscription' : account?.signedOut ? 'found its account signed out' : 'reached a usage limit';
    return `[The ${who} ${why} and carries on${goesOn(o.after, now)}.]\n(Its reply comes when it finishes, so there is no need to start its work again. child_sessions shows how it stands; the user can open it at ${o.link}.)`;
  }
  const reply = o.turn.reply.trim();
  const head =
    o.turn.status === 'interrupted'
      ? `[The ${who} was stopped before it finished${o.stopped ? `: ${o.stopped}` : ''}.${reply ? ' What it wrote is below.' : ''}]`
      : o.error
        ? `[The ${who} stopped with an error: ${firstLine(o.error, 300)}]`
        : `[Reply from the ${who}]`;
  const more = o.waitingOn
    ? `\n(Its turn ended and it is ${o.waitingOn}. session_dependencies shows how the team stands.)`
    : o.still
      ? `\n(It is still working: ${o.still}; it goes on afterwards, and its next reply comes to you too.)`
      : o.goneOn
        ? '\n(It is at work again, on the next message it was sent; its reply to that comes to you too.)'
        : '';
  if (!reply) return `${head}${more}\n(It wrote no reply. child_sessions shows how it stands; the user can open it at ${o.link}.)`;
  if (o.summary) return `${head}${more}\nIts reply is long (${reply.length.toLocaleString('en-US')} characters), so here is a summary. child_sessions with key "${o.key}" gives the whole of it; the user can open it at ${o.link}.\n\n${o.summary.trim()}`;
  return `${head}${more}\n\n${reply}`;
}

/** How a child that reached a usage limit carries on, to follow "carries on". */
function goesOn(a: LimitAfter, now: number): string {
  if (a.goes === 'account') return a.signedOut ? ` with ${a.to}, another account` : ` with ${a.to}, an account with usage left`;
  if (a.goes === 'credit') return a.subscriptionRefused ? ' with API credit, as no other account has usage left' : ' with API credit, as every account is at its limit';
  if (a.goes === 'resume') return a.subscriptionRefused ? ` by itself on another account with usage left, ${liftsAt(a.at, now)}` : ` by itself when the limit lifts, ${liftsAt(a.at, now)}`;
  return '';
}

/** When a limit lifts, for an agent to pass on: "at 09:00 UTC on 18 November (in about 6 hours)". */
export function liftsAt(at: number, now = Date.now()): string {
  const d = new Date(at);
  const day = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const mins = Math.max(1, Math.round((at - now) / 60_000));
  const hours = Math.round(mins / 60);
  const away = mins < 60 ? `${mins} minute${mins === 1 ? '' : 's'}` : mins < 36 * 60 ? `${hours} hour${hours === 1 ? '' : 's'}` : `${Math.round(mins / 1440)} days`;
  return `at ${d.toISOString().slice(11, 16)} UTC on ${day} (in about ${away})`;
}

/** How long a report waits to learn how a child its plan's usage limit stopped carries on. */
const LIMIT_WAIT = 5 * 60_000;

/**
 * How a child whose turn (begun at `since`) its plan's usage limit stopped carries on, once the session manager has
 * settled it (a move may first wait up to two minutes for the child's own subagents); null when it stays stopped, when
 * no limit stopped the turn, or when that takes too long.
 */
async function limitAfter(d: Deps, key: string, since: number, wait = LIMIT_WAIT): Promise<LimitAfter | null> {
  const after = d.sessions.afterLimit?.(key, since);
  if (!after) return null;
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([after, new Promise<null>((r) => (timer = setTimeout(() => r(null), wait)))]);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * A long reply in a few lines, by the helper model; its start when that fails. A confidential child's (`key`) only by
 * a model on this computer, else its start.
 */
async function summarize(d: Deps, reply: string, key?: string): Promise<string> {
  const model = key && confidentialKey(d.db, key) ? privateHelper(d, key) : undefined;
  if (model !== null)
    try {
      const s = await helper(d.db, {
        system: 'You summarize a report one AI agent wrote for another. Keep every finding, number, decision, file path and open question; drop the narration. Plain text, at most 200 words, beginning with the first finding: no title or preamble.',
        prompt: reply.slice(0, 60_000),
        maxTokens: 600,
        timeoutMs: 60_000,
        ...(model ? { model } : {}),
      });
      if (s.trim()) return s.trim();
    } catch {}
  return `${reply.slice(0, 1500).trimEnd()}…`;
}

/** Sends the parent news of its subagents: now when it is free, else after its turn; refused (its cap), it waits in its queue. False when neither took it. */
async function tell(d: Deps, parent: string, text: string): Promise<boolean> {
  try {
    await d.sessions.deliverOrQueue(parent, text, { news: true });
    return true;
  } catch {
    try {
      d.sessions.enqueue(parent, text);
      return true;
    } catch {
      return false;
    }
  }
}

/** Whether a stop-all marked the session (`stoppedAll`, `stoppedWithParent`) at or after `since`, a turn's start. */
const markedSince = (d: Deps, key: string, field: 'stoppedAll' | 'stoppedWithParent', since: number) => {
  const at = sessionExtra(d.db, key)[field];
  return typeof at === 'number' && at > 0 && at >= since;
};

/**
 * A child's report to its parent. When the parent was stopped (Stop all) at or after the turn began, the report waits in
 * its held queue, so it does not wake the parent that was just stopped; the user sees it there and resumes it.
 */
async function tellParent(d: Deps, parent: string, startedAt: number, text: string): Promise<boolean> {
  // Stopped since the turn began, or its goal paused or at its limit since (holdsNewsFor): held, not waking it.
  if (holdsNewsFor(d.db, parent, startedAt)) {
    try {
      d.sessions.enqueue(parent, text, [], [], true);
      return true;
    } catch {
      return false;
    }
  }
  return tell(d, parent, text);
}

/**
 * Turns of children that ended while the app was down (or were missed) and were never reported: after a
 * start, each recent child that is not working and whose latest finished turn is not yet reported is.
 * Not one another app runs (a terminal, VS Code, another copy of Hydor on this computer): its turns are that app's to
 * report, and one still going there reads as ended here. On 2026-11-19 a copy of the app tried out on a copy of its
 * sessions judged a subagent's running turn this way, and ran it again on Best beside the one at work.
 */
export async function catchUp(d: Deps) {
  const rows = d.db.prepare(`select key, extra from app_sessions where instr(extra, '"parent":') > 0`).all() as { key: string; extra: string }[];
  for (const r of rows) {
    const x = parseExtra(r.extra);
    const s = d.sessions.summary(r.key);
    if (typeof x.parent !== 'string' || !s || busy(s) || s.external || !d.sessions.summary(x.parent) || (s.updatedAt ?? 0) < Date.now() - 24 * 3600_000) continue;
    try {
      const turn = lastTurn((await d.sessions.timeline(r.key)).parser.items);
      if (turn?.prompt && turn.status && unreportedTurn(turn, x)) await reportTurn(d, { key: r.key, startedAt: turn.prompt.ts ?? 0, external: false });
    } catch {}
  }
}

/**
 * A child's turn ended: its reply goes to the parent. `endedAt` (when the app saw it end) picks that turn out: without it
 * (a turn that ended while the app was down, catchUp), the latest.
 */
export async function reportTurn(d: Deps, t: Pick<TurnInfo, 'key' | 'startedAt' | 'external'> & { endedAt?: number }) {
  if (t.external) return;
  // On its way until it is sent: the round of its lead's goal (server/goals) is not over while its report is.
  reportBegins(t.key);
  const previous = reportQueue.get(t.key);
  const send = () => reportNow(d, t);
  const current = previous ? previous.then(send, send) : send();
  reportQueue.set(t.key, current);
  try {
    await current;
  } finally {
    if (reportQueue.get(t.key) === current) reportQueue.delete(t.key);
    reportEnds(t.key);
  }
}

async function reportNow(d: Deps, t: Pick<TurnInfo, 'key' | 'startedAt' | 'external'> & { endedAt?: number }) {
  const parent = parentOf(d.db, t.key);
  if (!parent || !d.sessions.summary(parent)) return;
  // A confidential child's words go to a confidential parent only (server/confidential).
  if (confidentialKey(d.db, t.key) && !confidentialKey(d.db, parent)) return;
  const tl = await d.sessions.timeline(t.key);
  // The turn that ended, not the latest one: a message queued for after it (its lead's message_child) goes out as it ends,
  // so its transcript may already hold the next turn, begun after endedAt. Taking that one sent the lead its first words
  // or "It wrote no reply" and marked it reported, so its own reply was dropped as already sent when it ended: on
  // 2026-11-21 a lead waited for a subagent that had finished long before.
  let turn = turnAt(tl.parser.items, t.endedAt);
  // The transcript's last lines may land a moment late.
  for (let i = 0; i < 3 && (!turn || (turn.prompt?.ts ?? 0) < t.startedAt - 15_000 || (!turn.status && !turn.reply)); i++) {
    await new Promise((r) => setTimeout(r, 1500));
    await tl.readMore().catch(() => {});
    turn = turnAt(tl.parser.items, t.endedAt);
  }
  const extra = sessionExtra(d.db, t.key);
  turn = turn && unreportedTurn(turn, extra);
  if (!turn?.prompt) return;
  // A later turn already going: the message that waited for this one went out as it ended.
  const latest = lastTurn(tl.parser.items);
  const prompt = turn.prompt.id;
  const goneOn = !!latest?.prompt && latest.prompt.id !== prompt;
  // A late end event during a switch to API credit can already see the resume prompt. Reporting it while
  // it is still running would send "It wrote no reply", or even start a second copy of the same work.
  if (!goneOn && (!turn.status || extra.reported === prompt) && busy(d.sessions.summary(t.key))) return;
  const through = t.key.startsWith('claude:') ? turn.items.findLast((it) => it.kind === 'assistant')?.id ?? prompt : undefined;
  const id = `${t.key}|${prompt}|${through ?? ''}`;
  if (reported.has(id)) return;
  // Started by `hydor run` in its lead's session: the command printed this first reply (commandSubagent).
  if (extra.command && turnsOf(tl.parser.items).find((x) => x.prompt)?.prompt?.id === prompt) {
    setSessionExtra(d.db, t.key, { reported: prompt, reportedThrough: null });
    return;
  }
  reported.add(id);
  if (reported.size > 2000) reported.delete(reported.values().next().value!);
  // A turn its plan's usage limit stopped: first, how the child carries on is settled (with another account, on API
  // credit, or once the limit lifts), and the parent hears that instead of an error. One that stays stopped is
  // reported as any other turn.
  // Marked reported (kept with the child) only once the report was handed over (to the parent's turn, or its queue): a
  // restart before that finds the turn not reported and reports it again (catchUp), and until then the gate of its
  // lead's goal counts it as on its way (server/goals reportsPending). A rare report twice is better than one lost. One
  // that could not be handed over at all is let go here too, for a later catchUp to try.
  const sent = (ok = true) => {
    if (ok) setSessionExtra(d.db, t.key, { reported: prompt, reportedThrough: through });
    else reported.delete(id);
  };
  const after = await limitAfter(d, t.key, t.startedAt);
  // A swarm member its lead or the user stopped: nobody needs the turn that was cut short.
  if (turn.status === 'interrupted' && sessionExtra(d.db, t.key).swarmStopped) return sent();
  // A child stopped with its parent (Stop all): the stop was the parent's own doing, so it is not told of it.
  if (turn.status === 'interrupted' && markedSince(d, t.key, 'stoppedWithParent', t.startedAt)) return sent();
  // A long reply is summed up while it is checked, so that it reaches its parent sooner.
  const summary = !after && turn.reply.length > LONG_REPLY ? summarize(d, turn.reply, t.key).catch(() => undefined) : undefined;
  // A child on a tier whose turn did not pass a check runs again one tier up (never above its lead's highest). Not when
  // its news is held for its parent (stopped, its goal paused or at its limit since the turn began: R3): a new child
  // would start, unmarked, and spend after the stop; the reply goes as it is, held.
  // S3: and looked at again once its check returns (a judge may take 45 s): a stop meanwhile starts nothing either.
  const state = !goneOn && turn.status === 'completed' ? d.sessions.summary(t.key)?.workState : undefined;
  const waitingOn = state?.kind === 'waiting-dependency' ? dependencyStateWords(state) : undefined;
  const up = after || waitingOn || extra.reported === prompt || holdsNewsFor(d.db, parent, t.startedAt) ? null : await stepUpCheck(d, t.key, turn, t.startedAt);
  if (up && !holdsNewsFor(d.db, parent, t.startedAt)) {
    try {
      sent(await tellParent(d, parent, t.startedAt, await stepUpChild(d, parent, t.key, up.next, up.why)));
      return;
    } catch {
      // It could not start again (the most at once, an agent gone): its reply goes as it is.
    }
  }
  const s = d.sessions.summary(t.key);
  const cap = capReached(d.db, t.key);
  // Custom's models by their names, as Grok Build's and Antigravity CLI's, the others' as the agent gives them.
  const model = !s?.model || s.agent !== 'acp' ? s?.model : s.acpAgent === CONSOLE_ID ? (customModels().find((m) => m.id === s.model)?.label ?? s.model) : modelName(d.db, s.agent, s.acpAgent, s.model);
  const msg = resultMessage({
    key: t.key,
    title: s?.title ?? 'child',
    label: [s?.acpName ?? (s?.agent === 'claude' ? 'Claude Code' : s?.agent === 'codex' ? 'Codex' : 'agent'), model].filter(Boolean).join(' · '),
    link: `${d.publicBase()}/s/${encodeURIComponent(t.key)}`,
    turn,
    // An error the agent got past (it still replied) is not how the turn ended.
    error: turn.status === 'failed' || (turn.error && !turn.reply) ? (turn.error ?? s?.live?.error ?? 'it failed') : undefined,
    stopped: cap ? 'its spending cap was reached' : undefined,
    summary: await summary,
    after: after ?? undefined,
    still: (s && stillRunning(s)) || undefined,
    waitingOn,
    goneOn,
  });
  sent(await tellParent(d, parent, t.startedAt, msg));
}

// ---- stepping up ---------------------------------------------------------------------------------

/** What an agent's program says when its plan's usage ran out, should the session manager not have seen it (a turn read back after a restart). */
const LIMIT = /\b(hit|reached) (your|its|the)\b.{0,24}\blimit\b|\busage limit\b/i;

const JUDGE = [
  'You check the work a subagent did for the agent that gave it the job. Answer with one JSON object and nothing else:',
  '{"pass": true or false, "why": "one short sentence"}. Fail it only when its reply plainly does not do the job: it says a part of the',
  'job was not done, could not be done or was given up, it does another job, or it is plainly wrong. A reply is a report of work done in',
  'files: a part it does not mention is no failure, since it has not thereby left it undone. Pass anything that does the job, even briefly.',
].join(' ');

/** Why a subagent's reply fails its brief, by the helper model; empty when it does the job, or when the helper model cannot say. */
async function judge(d: Deps, brief: string, reply: string): Promise<string> {
  try {
    const r = await helperJson<{ pass?: unknown; why?: unknown }>(
      d.db,
      { system: JUDGE, prompt: `The job (its brief):\n${brief.slice(0, 6000)}\n\nThe subagent's reply:\n${reply.slice(0, 12_000)}`, maxTokens: 200, timeoutMs: 45_000 },
      'a check',
    );
    return r.pass === false ? firstLine(String(r.why ?? 'its reply does not do the job'), 200) : '';
  } catch {
    return '';
  }
}

/**
 * Whether a child's turn calls for running it again one tier up: it was started on a tier below the highest allowed (and
 * below Best), its lead's agent steps up, and its turn stopped with an error, wrote nothing, or does not do its brief (the
 * helper model's check). Never for a turn someone stopped or its plan's usage limit did, nor once its spending cap is
 * reached.
 */
async function stepUpCheck(d: Deps, key: string, turn: Turn, startedAt = 0): Promise<{ next: Tier; why: string } | null> {
  const x = sessionExtra(d.db, key).stepUp as StepUp | undefined;
  if (!x || !isTier(x.tier)) return null;
  // A turn its plan's usage limit stopped is no failure of the tier: another account takes it over, or it waits for the reset.
  if (d.sessions.stoppedAtLimit?.(key, startedAt) || LIMIT.test(turn.error ?? '')) return null;
  // Nor is a turn a restart of the app cut short. It still was the turn that answers the brief: the turns after it answer
  // messages (the lead's "carry on", a change of plan) and are not judged against the brief, which would run all the
  // work again a tier up (seen 2026-11-18: a gold-set subagent told to wait was stepped up to Best on the whole brief).
  if ((turn.error ?? '').startsWith(CUT_BY_RESTART)) {
    if (!sessionExtra(d.db, key).stepJudged && turn.prompt?.id) setSessionExtra(d.db, key, { stepJudged: turn.prompt.id });
    return null;
  }
  const next = nextTier(x.tier);
  // By itself a subagent goes no higher than Best: Max is for its lead to ask for.
  if (!next || tierRank(next) > tierRank(lowerTier(x.max, 'best')!)) return null;
  if (turn.status === 'interrupted' || capReached(d.db, key)) return null;
  const parent = parentOf(d.db, key);
  if (parent && findAssistant(d.db, sessionExtra(d.db, parent).assistant)?.stepUp === false) return null;
  // A turn that ends while the subagent has work of its own running (its program's subagents, background commands: "the
  // translations are still running, I will check them when they finish") is not an answer to judge: running the brief
  // again beside the first, still at work in the same folder, was seen twice. It counts as the judged turn, so no later
  // turn is judged against the brief either; its lead can still step it up (step_up_child).
  const s = d.sessions.summary(key);
  const work = s ? stillAtWork(s) : null;
  if (work && work.subagents + work.background > 0) {
    if (!sessionExtra(d.db, key).stepJudged && turn.prompt?.id) setSessionExtra(d.db, key, { stepJudged: turn.prompt.id });
    return null;
  }
  // Only the turn that answers the brief is checked against it: a later turn answers a message (its lead's or the
  // user's: open the page, one more fix), and judging that by the whole brief would run all the work again.
  const judged = sessionExtra(d.db, key).stepJudged;
  if (judged && judged !== turn.prompt?.id) return null;
  if (!judged && turn.prompt?.id) setSessionExtra(d.db, key, { stepJudged: turn.prompt.id });
  if (turn.status === 'failed' || (turn.error && !turn.reply)) return { next, why: `it stopped with an error (${firstLine(turn.error ?? 'failed', 140)})` };
  if (!turn.reply.trim()) return { next, why: 'it wrote no reply' };
  const why = await judge(d, x.brief, turn.reply);
  return why ? { next, why } : null;
}

/** Runs a child's brief again on `tier`, as a new child of the same parent, told why the try before fell short; what the parent hears. */
async function stepUpChild(d: Deps, parent: string, key: string, tier: Tier, why: string): Promise<string> {
  const extra = sessionExtra(d.db, key);
  const { stepUp, connectionDelegation } = extra;
  const x = stepUp as StepUp;
  const p = d.sessions.summary(parent);
  if (!p) throw new Error('Its parent session is gone');
  const brief = `${x.brief}\n\n(A try on ${tierLabel(x.tier)} fell short: ${why}. Do the whole job, and check your result before you reply.)`;
  const started = await startChild(
    d,
    { key: parent, agent: p.agent, acpAgent: p.acpAgent, cwd: p.cwd ?? x.cwd },
    { brief, agent: x.agent, as: x.as, cwd: x.cwd, worktree: x.worktree, title: x.title, sidebar_role: extra.sidebarRole === 'task' ? 'task' : 'internal' },
    {
      max: maxFor(d.db, { key: parent }), local: false, models: customModels(), tierOverride: tier, baseBrief: x.brief,
      stepFrom: { key, tier: x.tier, why },
      ...(connectionDelegation === undefined ? {} : { inheritedDelegation: { id: connectionDelegation, connections: sessionChoices(extra) } }),
    },
  );
  return `[The Hydor subagent "${x.title}" (${key}) on ${tierLabel(x.tier)} fell short: ${why}. It runs again on ${tierLabel(tier)}.]\n${started}`;
}

const STEP_UP: RunTool = {
  name: 'step_up_child',
  description:
    'Run a Hydor subagent’s brief again one tier up when its result was not good enough: a new Hydor subagent on the next tier (never above your own, nor the highest your agent allows) gets the same brief and why the first one fell short. Only for a Hydor subagent started on a tier that has finished its turn.',
  inputSchema: {
    type: 'object',
    properties: { key: { type: 'string', description: 'The Hydor subagent’s key.' }, why: { type: 'string', description: 'What was wrong with its result, for the new Hydor subagent.' } },
    required: ['key', 'why'],
  },
  async run(a, ctx) {
    const d = ctx.deps;
    const key = String(a.key ?? '');
    if (!childKeys(d.db, ctx.key).includes(key)) throw new Error('That is not one of your Hydor subagents.');
    const x = sessionExtra(d.db, key).stepUp as StepUp | undefined;
    if (!x) throw new Error('It was started without a tier, or on the highest a subagent of yours may have: do the part yourself, or start a Hydor subagent with another model.');
    if (busy(d.sessions.summary(key))) throw new Error('It is still working: wait for its reply, or message_child it.');
    const next = nextTier(x.tier);
    if (!next || tierRank(next) > tierRank(x.max)) throw new Error(`It is on ${tierLabel(x.tier)}, the highest a subagent of yours may have.`);
    return stepUpChild(d, ctx.key, key, next, String(a.why ?? '').trim() || 'its result was not good enough');
  },
};

/** The session's own step up: it carries on with Max's model when its problem proves harder than it looked. */
const STEP_UP_SELF: RunTool = {
  name: 'step_up_session',
  description:
    'Carry on with the strongest model (the Max tier) when the problem proves harder than it looked: a fix that has failed twice, a cause you cannot find, constraints that pull against each other, a proof. You keep the whole conversation and go on from where you are. Say why in a line: the user sees it. Not for work that is merely long: hand that to subagents.',
  inputSchema: { type: 'object', properties: { why: { type: 'string', description: 'What makes the problem hard, in a line.' } }, required: ['why'] },
  async run(a, ctx) {
    const d = ctx.deps;
    if (parentOf(d.db, ctx.key)) throw new Error('A Hydor subagent cannot step itself up: say in your reply that this part needs a stronger model.');
    const own = sessionExtra(d.db, ctx.key);
    const can = stepUpSelf(d, { agent: ctx.agent, acpAgent: ctx.acpAgent, key: ctx.key, assistant: own.assistant, auto: own.auto });
    if ('no' in can) throw new Error(can.no);
    const why = firstLine(String(a.why ?? ''), 200) || 'the problem is harder than it looked';
    const now = d.sessions.summary(ctx.key)?.live?.model;
    await d.sessions.moveToTier(ctx.key, 'max', can.max, { event: 'stepUp', why });
    // Where Max is the model it has at more effort (a plan of few models), that is what is new.
    const name = thinksWith(d.db, { agent: ctx.agent, acpAgent: ctx.acpAgent, model: can.max.model ?? now, effort: (can.max.model ?? now) === now ? can.max.effort : undefined }) || 'the Max tier';
    // Codex, Grok Build and Antigravity CLI take a new model with their next turn: it ends this one, and is woken at once to carry on.
    if (ctx.agent === 'codex' || (ctx.agent === 'acp' && ctx.acpAgent !== CONSOLE_ID)) {
      await tell(d, ctx.key, `[You now think with ${name}. Carry on with the task from where you stopped.]`);
      return `From your next turn you think with ${name}. End this turn now with one line on where you are: you are woken at once to carry on.`;
    }
    return `You now think with ${name}. Carry on from where you are.`;
  },
};

// ---- the capability ------------------------------------------------------------------------------

export const children: Feature = {
  id: 'children',

  tools(ctx) {
    const d = ctx.deps;
    // A child gets none: one level only.
    if (parentOf(d.db, ctx.key) || roleOf(d.db, ctx)?.role === 'member') return [];
    const x = sessionExtra(d.db, ctx.key);
    const lead = findAssistant(d.db, x.assistant);
    const local = confidentialRun(ctx);
    // A swarm's lead picked its model for a hard problem already, and its members think with it.
    const swarm = roleOf(d.db, ctx)?.role === 'lead';
    const start = startTool(d, maxFor(d.db, ctx), local, namedFor(d, ctx.key), ceilingOf(d, ctx, lead), teamOf(d.db).on && !swarm, { agent: ctx.agent, acpAgent: ctx.acpAgent });
    // Its own step up to Max: for a session on Automatic, where Max is another model than Best and its agent names no tier of its own.
    const self = !local && !swarm && tierProgram(ctx.agent, ctx.acpAgent) && !('no' in stepUpSelf(d, { agent: ctx.agent, acpAgent: ctx.acpAgent, key: ctx.key, assistant: x.assistant, auto: x.auto }));
    return [start, LIST, MESSAGE, STEP_UP, ...(!local ? [REVOKE_DELEGATION] : []), ...(self ? [STEP_UP_SELF] : []), MESSAGE_SESSION];
  },

  spawn(s, d) {
    // Every session, a subagent's too: its program's own subagents are off.
    const off = ownSubagentsOff(s);
    if (s.extra?.parent) return { ...off, instructions: [CHILD_INSTRUCTIONS, ...(off.instructions ?? [])] };
    // The main agent of a session leads subagents on cheaper tiers (Settings → Models → Tiers).
    const team = teamNote(d, s);
    return { ...off, instructions: [...(team ? [team] : []), ...(off.instructions ?? [])] };
  },

  turnEnd(t, d) {
    // The copies a person addressed to this session with &: its last reply goes back to the session they wrote in.
    void sendAnswersBack(d, t).catch(() => {});
    return reportTurn(d, t);
  },

  start(d) {
    peerLogOf(d);
    // Once the agents are reattached and their transcripts read.
    setTimeout(() => void catchUp(d).catch(() => {}), 20_000).unref();
  },

  routes(d) {
    peerLogOf(d);
    // The messages this session's agent (or its person, with &) sent other sessions and how each fared: the marks under them.
    d.app.get('/api/sessions/:key/peer-messages', async (req) => ({ messages: peerLogOf(d).sentBy(decodeURIComponent((req.params as { key: string }).key), 200) }));
    // What & offers in a session's message box: the sessions and agents the person may address from it, the best first.
    d.app.get('/api/sessions/:key/mentions', async (req) => {
      const key = decodeURIComponent((req.params as { key: string }).key);
      if (!d.sessions.summary(key)) throw new HttpError(404, 'No such session');
      assertSessionAccess(d.db, getRequestUser(req), key, 'edit');
      return { options: mentionable(d, key, String((req.query as { q?: string }).q ?? '').slice(0, 80)) };
    });
    const settings = (): ChildSettings => ({ maxRunning: maxRunning(d.db), swarmSize: swarmSize(d.db) });
    d.app.get('/api/children/settings', async (): Promise<ChildSettings> => settings());
    d.app.put('/api/children/settings', async (req): Promise<ChildSettings> => {
      const b = (req.body ?? {}) as { maxRunning?: unknown; swarmSize?: unknown };
      const set = (v: unknown, key: string, limit: number) => {
        const n = Number(v);
        if (!Number.isInteger(n) || n < 1 || n > limit) throw new HttpError(400, `Pick a number from 1 to ${limit}`);
        kvSet(d.db, key, String(n));
      };
      if (b.maxRunning !== undefined) set(b.maxRunning, SETTING, MAX_RUNNING_LIMIT);
      if (b.swarmSize !== undefined) set(b.swarmSize, SWARM_SETTING, SWARM_SIZE_LIMIT);
      return settings();
    });
  },
};
