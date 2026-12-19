// What the stats and the projects' work need of every session, the ones whose transcript is gone (deleted, or cleaned
// up as inactive: the `retired` table) too: its folder and its model (a session that changed models has its latest).
// A module of its own, so that server/stats.ts and server/spaces/activity.ts share it without importing each other.
import type { DB } from './db.ts';

/** The app record names only the last program in a conversation. Match it to that transcript alone
 * when an older index has no program from the header yet. */
export const ACTIVE_ACP = `
  select coalesce((select key from session_agent_parts where session_key = a.key order by position desc limit 1), a.key) as key, a.acp_agent
  from app_sessions a where a.acp_agent is not null and a.acp_agent <> ''`;

/** Keep the same attribution whether a transcript disappears or Hydor cleans up the conversation. */
export const RETIRE_SESSION = `
  insert or replace into retired (key, cwd, model, acp_agent)
  select s.key, s.cwd, s.model, case when s.agent = 'acp' then
    coalesce(s.acp_agent, (select acp_agent from (${ACTIVE_ACP}) where key = s.key)) end
  from sessions s where s.key = ?`;

/** Each session's folder and model, by its key. */
export function sessionFacts(db: DB): { cwdOf: Map<string, string>; modelOf: Map<string, string> } {
  const cwdOf = new Map<string, string>();
  const modelOf = new Map<string, string>();
  for (const table of ['retired', 'sessions']) {
    for (const r of db.prepare(`select key, cwd, model from ${table}`).all() as { key: string; cwd: string | null; model: string | null }[]) {
      if (r.cwd) cwdOf.set(r.key, r.cwd);
      // Each session's model prices its tokens (a session that changed models is priced at its latest one).
      if (r.model) modelOf.set(r.key, r.model);
    }
  }
  return { cwdOf, modelOf };
}
