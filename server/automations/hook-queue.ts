// Keyed deliveries keep only the filled prompt or app answers while waiting. The activity log
// keeps dispositions, and task_runs owns the subject from launch until the run ends.
import type { WebhookActivity } from '../../shared/automations.ts';
import type { DB } from '../db.ts';

export const MAX_HOOK_PENDING = 50;
export const MAX_HOOK_INPUT_BYTES = 256 * 1024;

export interface HookInput {
  input: string;
  answers?: Record<string, string>;
}

export interface PendingHook {
  id: number;
  subject: string;
  input: string;
}

export function migrateHookQueue(db: DB) {
  db.exec(`create table if not exists hook_activity (
    id integer primary key autoincrement, task_id text not null references tasks(id) on delete cascade,
    subject text, input text, disposition text not null, run_id text, at integer not null
  );
  create index if not exists hook_activity_task on hook_activity(task_id, id);
  create index if not exists hook_activity_pending on hook_activity(task_id, subject, id) where disposition = 'queued';
  create table if not exists hook_starts (task_id text not null references tasks(id) on delete cascade, at integer not null);
  create index if not exists hook_starts_task on hook_starts(task_id, at);
  create index if not exists hook_starts_at on hook_starts(at);`);
}

export function pendingCount(db: DB, taskId: string): number {
  return (db.prepare("select count(*) as n from hook_activity where task_id = ? and disposition = 'queued'").get(taskId) as { n: number }).n;
}

export function pendingSubject(db: DB, taskId: string, subject: string): boolean {
  return !!db.prepare("select 1 from hook_activity where task_id = ? and subject = ? and disposition = 'queued' limit 1").get(taskId, subject);
}

export function replacePending(db: DB, taskId: string, subject: string) {
  db.prepare("update hook_activity set disposition = 'replaced', input = null where task_id = ? and subject = ? and disposition = 'queued'").run(taskId, subject);
}

export function cancelPending(db: DB, taskId: string) {
  db.prepare("update hook_activity set disposition = 'cancelled', input = null where task_id = ? and disposition = 'queued'").run(taskId);
}

export function recordHook(db: DB, taskId: string, disposition: WebhookActivity['disposition'], subject?: string, input?: string): number {
  const { lastInsertRowid } = db.prepare('insert into hook_activity (task_id, disposition, subject, input, at) values (?, ?, ?, ?, ?)').run(taskId, disposition, subject ?? null, input ?? null, Date.now());
  db.prepare(`delete from hook_activity where task_id = ? and disposition != 'queued' and id < coalesce(
    (select id from hook_activity where task_id = ? and disposition != 'queued' order by id desc limit 1 offset 99), 0)`).run(taskId, taskId);
  return Number(lastInsertRowid);
}

export function readyHooks(db: DB, taskId: string): PendingHook[] {
  return db.prepare(`select h.id, h.subject, h.input from hook_activity h where h.task_id = ? and h.disposition = 'queued'
    and not exists (select 1 from task_runs r where r.task_id = h.task_id and r.hook_subject = h.subject and r.status = 'running')
    and not exists (select 1 from hook_activity earlier where earlier.task_id = h.task_id and earlier.subject = h.subject
      and earlier.disposition = 'queued' and earlier.id < h.id)
    order by h.id`).all(taskId) as PendingHook[];
}

export function recentHookActivity(db: DB, taskId: string) {
  const recent = db.prepare('select id, at, disposition, run_id as runId from hook_activity where task_id = ? order by id desc limit 20').all(taskId) as (Omit<WebhookActivity, 'runId'> & { runId: string | null })[];
  return { pending: pendingCount(db, taskId), recent: recent.map(({ runId, ...entry }) => ({ ...entry, ...(runId ? { runId } : {}) })) };
}
