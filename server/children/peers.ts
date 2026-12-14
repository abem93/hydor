// message_session: one session's agent writes to another session of the person's, whatever program either runs on
// (Claude Code, Codex, Custom, Antigravity CLI and other ACP agents). Claude Code's own peer messaging reaches only
// Claude Code sessions, and app_api leaves a session's queue to its own page, so before this an agent that had changed
// what another session relied on (a refactor under a Codex session's running jobs) could only ask the person to pass it on.
//
// The message goes as the app's own guidelines say messages to another session go: on a card each time (Full access
// asks nothing), into the session's queue while it works, marked as from the sending session (shared/peer-message.ts),
// so the receiving agent knows it is not the person, and the page shows it as "From <session>".
import { doingWords } from '../../shared/doing.ts';
import { newPeerId, PEER_CHAIN_LIMIT, PEER_CHAIN_REFUSAL, PEER_HOURLY, PEER_ID } from '../../shared/peer-marks.ts';
import { peerMessageText } from '../../shared/peer-message.ts';
import type { SessionSummary } from '../../shared/types.ts';
import type { DB } from '../db.ts';
import { confirmChange } from '../guide/api.ts';
import { projectOfSession, targetsFor } from '../memory/across.ts';
import { getSessionOwner } from '../users/store.ts';
import type { Deps, RunCtx, RunTool } from '../features/types.ts';
import { childKeys, parentOf } from './family.ts';
import { PeerLog } from './peer-log.ts';

// Two agents that keep answering each other stop at the chain limit (PEER_CHAIN_LIMIT messages in a row between two sessions
// until the person writes in one of them); PEER_HOURLY is a backstop beside it.
export { PEER_CHAIN_LIMIT, PEER_HOURLY };

/** The record of messages between sessions, made when first asked for and handed to the session manager, which tells it how each turn goes. */
export function peerLogOf(d: Deps): PeerLog {
  const s = d.sessions;
  if (s.peerLog) return s.peerLog;
  const log = new PeerLog(d.db, {
    doing: (k) => doingWords(s.summary(k)?.live?.doing),
    status: (k) => s.programStatus(k),
    error: (k) => s.summary(k)?.live?.error,
    limitPending: (k) => s.limitPending(k),
    limitUntil: (k) => s.limitUntil(k),
    titleOf: (k) => s.summary(k)?.title,
    tell: (k, text) => s.deliverOrQueue(k, text),
    changed: (m) => {
      s.queueSummary?.(m.from);
      d.toSubscribers(m.from, { t: 'feature', id: 'peer-messages', key: m.from, data: { message: m } });
    },
  });
  s.peerLog = log;
  return log;
}

/** The key in what an agent was given: a key, or a link to the session's page (…/s/claude%3A…). */
export function keyFrom(v: unknown): string {
  const s = String(v ?? '').trim();
  const m = /\/s\/([^/?#\s]+)/.exec(s);
  if (!m) return s;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return m[1];
  }
}

const ago = (ts?: number) => {
  if (!ts) return 'never';
  const m = Math.round((Date.now() - ts) / 60_000);
  return m < 1 ? 'just now' : m < 90 ? `${m} min ago` : m < 48 * 60 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`;
};

const programOf = (s: SessionSummary) => s.acpName ?? (s.agent === 'claude' ? 'Claude Code' : s.agent === 'codex' ? 'Codex' : s.agent);
const sessionStatus = (s: SessionSummary) => s.live?.status ?? s.external?.status ?? 'idle';

/**
 * Why a session (`me`: its key and folder) may not write to `s`; null when it may. The same rules for its agent's
 * message_session and for the person's & in its message box (`person`: worded for them).
 */
export function refusal(me: { db: DB; key: string; cwd: string }, s: SessionSummary, person = false): string | null {
  const ctx = me;
  const db = me.db;
  if (s.key === ctx.key) return person ? 'That is this session.' : 'That is this session: just answer here.';
  if (getSessionOwner(db, s.key) !== getSessionOwner(db, ctx.key)) return 'That session is not one of this person’s.';
  if (s.archived) return person ? 'That session is archived: bring it back first.' : 'That session is archived. Ask the user whether to bring it back first.';
  if (s.subagentOf) return `That is a subagent its program runs inside the session ${s.subagentOf}: write to that session instead.`;
  const lead = parentOf(db, s.key);
  if (lead === ctx.key) return person ? 'That is one of this session’s Hydor subagents.' : 'That is one of your Hydor subagents: use message_child.';
  if (lead) return `That is a Hydor subagent of the session ${lead}: write to that session, which leads it.`;
  if (s.external) return 'That session is open in another program (VS Code or a terminal), not run by the app: the user writes to it there.';
  // A project that keeps itself to itself takes no messages from other projects' sessions (as they cannot read it); its
  // own sessions may still write out, as they may still look into other projects.
  const { list } = targetsFor(db, ctx.key, ctx.cwd);
  const theirs = projectOfSession(db, list, s.key, s.cwd);
  if (theirs?.shut && projectOfSession(db, list, ctx.key, ctx.cwd)?.id !== theirs.id)
    return `“${theirs.name}” keeps itself to itself: its sessions take no messages from other projects’ sessions.`;
  return null;
}

const whoOf = (ctx: RunCtx) => ({ db: ctx.deps.db, key: ctx.key, cwd: ctx.cwd });

/** The person's sessions this one may write to, the latest first. */
function others(ctx: RunCtx): string {
  const list = ctx.deps.sessions
    .list({ limit: 80 })
    .sessions.filter((s) => !refusal(whoOf(ctx), s))
    .slice(0, 25);
  if (!list.length) return 'There are no other sessions you can write to.';
  return [
    'Sessions you can write to, the latest first (message_session with a key and text writes to one; sessions_at_work ranks those at work by how much they bear on yours; search_sessions finds older ones):',
    ...list.map((s) => `- ${s.key} · "${s.title}" · ${programOf(s)} · ${sessionStatus(s)} · last active ${ago(s.updatedAt)}${s.cwd ? ` · ${s.cwd}` : ''}`),
  ].join('\n');
}

export const MESSAGE_SESSION: RunTool = {
  name: 'message_session',
  description:
    'Write to another of the user’s sessions, whatever agent it runs (Claude Code, Codex, Custom, another ACP agent): to tell it something it needs (a change under its work, a finding it relies on) or to ask it something. key: its key, or the link to its page; leave key and text out to list the sessions you can write to. The user allows each message on a card (Full access asks nothing). A session at work gets it when its turn ends. It shows there as from this session, not from the user, and its agent may answer with message_session too: an answer comes to you as a message. The answer names the message’s id; the user sees how it fares under your step (queued, delivered, working, answered, done with no reply, stopped on an error, held by a usage limit), and you are told when it stops on an error or a usage limit. status: a message’s id, or a session’s key or link, returns how the messages you sent have fared. Between two sessions at most six messages go in a row, either way, until the user writes in one of them: past that, tell the user what is left to say. A message the user addressed to other sessions with & in their own box is theirs, not yours: those sessions get it as the user’s request, and their last replies come back to you as messages. Not for your Hydor subagents (message_child).',
  inputSchema: {
    type: 'object',
    properties: {
      key: { type: 'string', description: 'The session’s key (claude:…, codex:…, acp:…) or the link to its page.' },
      text: { type: 'string', description: 'The message: self-contained, as the other agent knows nothing of this conversation.' },
      status: { type: 'string', description: 'A message id (pm-…) or a session’s key or link: how the messages you sent have fared (queued, delivered, working, answered, done, stopped, usage limit). Instead of key and text.' },
    },
  },
  async run(a, ctx) {
    const d = ctx.deps;
    const log = peerLogOf(d);
    const status = String(a.status ?? '').trim();
    if (status) return statusOf(log, ctx, status);
    const key = keyFrom(a.key);
    const text = String(a.text ?? '').trim();
    if (!key && !text) return others(ctx);
    if (!key) throw new Error('Give the session’s key or the link to its page (leave both key and text out to list the sessions you can write to).');
    if (!text) throw new Error('The text is empty.');
    const s = d.sessions.summary(key);
    if (!s) throw new Error('No session with that key. message_session with no key lists the sessions you can write to; search_sessions finds older ones.');
    const no = refusal(whoOf(ctx), s);
    if (no) throw new Error(no);
    if (childKeys(d.db, ctx.key).includes(s.key)) throw new Error('That is one of your Hydor subagents: use message_child.');
    if (log.chain(ctx.key, s.key) >= PEER_CHAIN_LIMIT) throw new Error(PEER_CHAIN_REFUSAL);
    if (log.lastHour(ctx.key) >= PEER_HOURLY) throw new Error(`This session has written to other sessions ${PEER_HOURLY} times in the last hour, the most it may. Tell the user what is left to say instead.`);
    const me = d.sessions.summary(ctx.key);
    const title = me?.title?.trim() || 'Untitled session';
    const declined = await confirmChange(ctx, {
      title: `Send a message to the session “${s.title}”?`,
      detail: `It goes to **${s.title}** (${programOf(s)}${sessionStatus(s) === 'working' ? ', at work now: it gets it when its turn ends' : ''}) as a message from this session, not from you, and its agent may answer.\n\n${text.length > 1500 ? `${text.slice(0, 1500)}…` : text}`,
      level: 'always',
      label: 'Send',
    });
    if (declined) return declined;
    const busy = ['working', 'waiting', 'starting'].includes(sessionStatus(s));
    const id = newPeerId();
    log.record({ id, from: ctx.key, to: s.key, text });
    await d.sessions.deliverOrQueue(s.key, peerMessageText({ from: ctx.key, title, text, id }));
    log.afterSend(id);
    const link = `${d.publicBase()}/s/${encodeURIComponent(s.key)}`;
    // The app starts no turn of its own on Antigravity CLI: the message waits in that session for the person to send.
    if (d.sessions.acpAccountAgentOf?.(s.key) === 'antigravity')
      return `Not sent to its agent: Hydor starts no turns of its own on Antigravity CLI, so the message shows in "${s.title}" for the user to pass on (${link}). Tell them it waits there. (message ${id})`;
    return `${busy ? 'Queued: it goes to' : 'Sent to'} "${s.title}" (${s.key}${busy ? ') when its current turn ends' : ')'}. An answer, if its agent writes one, comes to you as a message. The user can open it at ${link}. (message ${id}; message_session with status "${id}" says how it fares)`;
  },
};

/** How the messages this session sent have fared: one by its id, or the latest to a session. */
function statusOf(log: PeerLog, ctx: RunCtx, what: string): string {
  const now = Date.now();
  const line = (m: ReturnType<PeerLog['get']> & object) => `- ${m.id} to “${m.toTitle ?? m.to}” (${m.to}), sent ${ago(m.sentAt)}: ${PeerLog.words(m, now)}`;
  if (PEER_ID.test(what)) {
    const m = log.get(what);
    if (!m || m.from !== ctx.key) throw new Error('No message of yours with that id.');
    return line(m);
  }
  const key = keyFrom(what);
  const list = log.sentBy(ctx.key, 10, /^(all|recent)$/i.test(key) ? undefined : key);
  if (!list.length) return 'You have sent no messages to other sessions' + (/^(all|recent)$/i.test(key) ? '.' : ' to that one.');
  return ['The messages you sent, the latest first:', ...list.map(line)].join('\n');
}
