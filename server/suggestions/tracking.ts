// A suggestion belongs to a session only after the user has reviewed the message and started it.
// A model's reply or a turn ending is never a completion signal.
import { COMPLETION_RULES, type CompletionRule, type SuggestionEvidence } from '../../shared/suggestions.ts';
import { HttpError } from '../auth.ts';
import type { Deps } from '../features/types.ts';
import { cardById, finishCard, suggestionTables } from './store.ts';

const starting = new Set<string>();
export const isDelegating = (id: string) => starting.has(id);

export async function delegate(d: Deps, id: string, rule: unknown, start: () => Promise<string>, now = Date.now()): Promise<string> {
  if (!COMPLETION_RULES.includes(rule as CompletionRule)) throw new HttpError(400, 'Choose how to finish this task.');
  const card = cardById(d.db, id);
  if (!card) throw new HttpError(404, 'No such suggestion');
  if (card.status !== 'new' || starting.has(id)) throw new HttpError(409, 'This suggestion changed. Open your Inbox to check it.');
  // Concurrent presses from different devices cannot launch two sessions. A failed start leaves no stale claim.
  starting.add(id);
  try {
    const key = await start();
    d.db.prepare(`update suggestions set session = ?, rule = ?, status = 'working', action = 'delegate', acted_at = ? where id = ?`).run(key, rule, now, id);
    d.broadcast({ t: 'feature', id: 'suggestions', data: { changed: true } });
    return key;
  } finally {
    starting.delete(id);
  }
}

interface Work {
  id: string;
  session: string;
  status: 'working' | 'attention';
  rule: CompletionRule;
  acted_at: number;
  attention: string | null;
}

function evidence(d: Deps, task: Work): SuggestionEvidence | undefined {
  const { db } = d;
  const { session, rule, acted_at: since } = task;
  const path = `/s/${encodeURIComponent(session)}`;
  if (rule === 'mail') {
    const mail = db.prepare(`select app_name, decided_at from outbox_calls where key = ? and at >= ? and status = 'sent'
      and shape = 'email' and tool in ('send_email','send_mail','send_message') and decided_at >= at order by decided_at limit 1`)
      .get(session, since) as { app_name: string; decided_at: number } | undefined;
    if (mail) return { text: `Email sent from the Outbox · ${mail.app_name}`, at: mail.decided_at, path };
  } else if (rule === 'merge') {
    const pr = d.sessions.summary(session)?.pr;
    if (pr?.state === 'merged' && pr.mergedAt != null && pr.mergedAt >= since) {
      return { text: `Merged pull request #${pr.number} · ${pr.repo}`, at: pr.mergedAt, path };
    }
  } else if (rule === 'run') {
    const run = db.prepare(`select id, name, ended_at from exp_runs where status = 'done' and created_at >= ? and ended_at >= created_at
      and json_valid(info) and json_extract(info, '$.startedBy.session') = ? order by ended_at limit 1`)
      .get(since, session) as { id: string; name: string | null; ended_at: number } | undefined;
    if (run) return { text: `Experiment finished · ${run.name || run.id}`, at: run.ended_at, path: `/experiments/${encodeURIComponent(run.id)}` };
  } else if (rule === 'job') {
    const job = db.prepare(`select name, ended_at from bg_jobs where mine = 1 and state = 'done' and queued_at >= ? and ended_at >= queued_at
      and json_valid(data) and json_extract(data, '$.session') = ? order by ended_at limit 1`)
      .get(since, session) as { name: string; ended_at: number } | undefined;
    if (job) return { text: `Job finished · ${job.name}`, at: job.ended_at, path: '/jobs' };
  }
}

/** Reconcile after restart, on the clock and when opening the Inbox. Only writes on a transition. */
export function refreshTasks(d: Deps, now = Date.now()): boolean {
  suggestionTables(d.db);
  const tasks = d.db.prepare(`select id, session, status, rule, acted_at, attention from suggestions where status in ('working','attention') and session is not null`).all() as Work[];
  let changed = false;
  for (const task of tasks) {
    const s = d.sessions.summary(task.session);
    const available = s && !s.extra?.confidential;
    const proof = available ? evidence(d, task) : undefined;
    if (proof) {
      finishCard(d.db, task.id, proof, now);
      changed = true;
      continue;
    }
    let attention: string | null = null;
    if (!available) attention = 'Session unavailable. Check this task yourself.';
    else if (s.live?.status === 'waiting' || s.live?.pendingApprovals) attention = 'Waiting for your answer';
    else if (s.live?.status === 'error') attention = 'The session stopped with an error.';
    else if (!d.sessions.atWork(task.session) && !['starting', 'working', 'stopping'].includes(s.live?.status ?? '')) {
      attention = task.rule === 'manual' ? 'Check the result and mark it done.' : 'No confirmation yet. Check the result or continue the session.';
    }
    const status = attention ? 'attention' : 'working';
    if (status !== task.status || attention !== task.attention) {
      d.db.prepare('update suggestions set status = ?, attention = ? where id = ?').run(status, attention, task.id);
      changed = true;
    }
  }
  return changed;
}
