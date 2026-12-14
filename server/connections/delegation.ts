// A restriction is shared by the original child and every retry of its brief. The session
// keeps a reference even after expiry or revocation, so losing the record fails closed.
import { randomUUID } from 'node:crypto';
import type { SessionExtra } from '../../shared/features.ts';
import { kvGet, kvSet, type DB } from '../db.ts';
import type { Deps } from '../features/types.ts';
import { sessionExtra } from '../sessionExtra.ts';
import { isIsolatedKey } from '../users/agent-isolation.ts';
import { connection, isRemote, onFor, toolOn, type Conn } from './apps.ts';

const storeKey = (id: string) => `children.connectionDelegation:${id}`;
const unavailable = 'This subagent’s connected-tool delegation is unavailable.';
const denied = 'This subagent’s connected-tool delegation does not allow that connection or tool.';

interface DelegatedTool {
  connection: string;
  tool: string;
  authRevision: string;
}

interface Delegation {
  lead: string;
  expiresAt: number;
  tools: DelegatedTool[];
  dry?: true;
  revokedAt?: number;
}

export const delegationRef = (extra: SessionExtra) => extra.connectionDelegation;
export const delegationOf = (db: DB, key: string) => delegationRef(sessionExtra(db, key));

function load(db: DB, id: string): Delegation | null {
  try {
    return JSON.parse(kvGet(db, storeKey(id)) ?? 'null') as Delegation | null;
  } catch {
    return null;
  }
}

const activeConnection = (c: Conn, extra: SessionExtra) =>
  !extra.confidential && !extra.browserOnly && onFor(c, extra) && c.status !== 'signin' && (c.entry.auth.type === 'none' || c.hasCred);

const knownTool = (c: Conn, tool: string) => !!c.tools?.some((t) => t.name === tool) && toolOn(c, tool);

export function createDelegation(d: Deps, lead: string, value: unknown, o: { child?: SessionExtra; dry?: boolean } = {}): string {
  const input = value as { expires_in_seconds?: unknown; tools?: unknown } | null;
  const seconds = input?.expires_in_seconds;
  const expiresAt = typeof seconds === 'number' ? Date.now() + seconds * 1000 : NaN;
  if (typeof seconds !== 'number' || !Number.isSafeInteger(seconds) || seconds < 1 || expiresAt > 8.64e15)
    throw new Error('delegation.expires_in_seconds must be a positive whole number of seconds.');
  if (!Array.isArray(input?.tools)) throw new Error('delegation.tools must be a list of exact { connection, tool } pairs. Use [] to allow none.');
  const extra = sessionExtra(d.db, lead);
  const tools: DelegatedTool[] = [];
  for (const item of input.tools as Array<{ connection?: unknown; tool?: unknown } | null>) {
    const app = item?.connection;
    const tool = item?.tool;
    if (typeof app !== 'string' || !app || typeof tool !== 'string' || !tool)
      throw new Error('Each delegation.tools entry needs an exact connection id and tool name.');
    const c = connection(d.db, app);
    if (!c || !isRemote(c.entry) || !activeConnection(c, extra) || !activeConnection(c, o.child ?? {}) || isIsolatedKey(d.db, lead) || !knownTool(c, tool))
      throw new Error(`Cannot delegate ${app}/${tool}. It must be a known, enabled remote or built-in connected tool available both here and to a new subagent.`);
    if (!tools.some((t) => t.connection === app && t.tool === tool)) tools.push({ connection: app, tool, authRevision: c.authRevision });
  }
  const id = randomUUID();
  kvSet(d.db, storeKey(id), JSON.stringify({ lead, expiresAt, tools, ...(o.dry ? { dry: true } : {}) } satisfies Delegation));
  return id;
}

export function revokeDelegation(db: DB, lead: string, child: string): void {
  const extra = sessionExtra(db, child);
  if (extra.parent !== lead) throw new Error('That is not one of your Hydor subagents.');
  const id = delegationRef(extra);
  const record = id && load(db, id);
  if (!id || !record || record.lead !== lead) throw new Error('That subagent has no connected-tool delegation to revoke.');
  if (record.revokedAt === undefined) kvSet(db, storeKey(id), JSON.stringify({ ...record, revokedAt: Date.now() }));
}

export function describeDelegation(db: DB, id: string): string {
  const r = load(db, id);
  if (!r) return unavailable;
  if (r.revokedAt !== undefined) return 'Connected-tool delegation revoked.';
  if (Date.now() >= r.expiresAt) return 'Connected-tool delegation expired.';
  const pairs = r.tools.map((t) => `${t.connection}/${t.tool}`).join(', ');
  return `Connected-tool delegation expires at ${new Date(r.expiresAt).toISOString()}. Allowlist: ${pairs || 'empty'}.`;
}

/** Denied unless the same connection and tool still belong to both the child and its lead. */
export function delegatedAccess(d: Deps, extra: SessionExtra, c: Conn, tool?: string, discovering?: string): { lead: string; tools: string[]; dry: boolean } | { error: string } {
  // A client can discover tools while its process is booting, before create() has saved the child.
  // Only server-supplied run metadata can select the restriction in that interval.
  const id = delegationRef(extra) ?? discovering;
  const r = id && load(d.db, id);
  if (!r || (discovering === undefined && r.lead !== extra.parent)) return { error: unavailable };
  if (r.revokedAt !== undefined) return { error: 'This subagent’s connected-tool delegation was revoked.' };
  if (Date.now() >= r.expiresAt) return { error: 'This subagent’s connected-tool delegation has expired.' };
  const lead = d.sessions.summary(r.lead);
  if (!lead || lead.archived || isIsolatedKey(d.db, r.lead)) return { error: unavailable };
  if (
    !isRemote(c.entry) ||
    !activeConnection(c, extra) ||
    !activeConnection(c, sessionExtra(d.db, r.lead))
  ) return { error: denied };
  const tools = r.tools.filter((t) => t.connection === c.id && t.authRevision === c.authRevision && knownTool(c, t.tool)).map((t) => t.tool);
  if (tool === undefined ? !tools.length : !tools.includes(tool)) return { error: denied };
  return { lead: r.lead, tools, dry: r.dry === true };
}
