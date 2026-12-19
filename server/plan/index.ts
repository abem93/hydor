// The session's plan, kept by the app (shared/plan.ts): steps with a state, notes and earlier versions. The agent's own
// to-do list (Claude Code's TodoWrite, plan updates from Codex and Antigravity CLI) is mirrored into it by itself; agents also have plan_get,
// plan_set, plan_step and plan_note (tools.ts). The person edits it above the conversation (routes below) and the agent
// hears of that with their next message (beforeMessage). After a compaction, and when a session starts again, it is
// given back to the agent in a short note; a fork copies it; a scheduled task's next run starts from the last run's plan
// (scheduler.ts); a goal's rounds are among its steps. Changes go to the pages showing the session as the feature
// event "plan" ({ plan }), and a session removed takes its plan along. The messages the person pins ride with it (routes
// below, store.ts): the same notes give them back after a compaction and when a session starts again, a pin made while the
// agent works reaches it with its next message, plan_get lists them, and a fork copies them.
import type { FastifyInstance } from 'fastify';
import { planOpen, type Plan } from '../../shared/plan.ts';
import type { ServerEvent, TimelineItem } from '../../shared/types.ts';
import { CONSOLE_ID } from '../agents/acp.ts';
import { HttpError } from '../auth.ts';
import { confidentialKey } from '../confidential/index.ts';
import type { Deps, Feature, ToolGuide } from '../features/types.ts';
import { isCompaction } from '../memory/given.ts';
import { roundSteps } from './goal.ts';
import { resumeNote, takeNote } from './notes.ts';
import { addNote, addPin, clear, copyPlan, drop, edit, getPlan, markLost, mirror, removePin, restore, seeEpoch, setRounds, versionOf, versions, type Edit } from './store.ts';
import { PLAN_TOOLS, told } from './tools.ts';

export { copyPlan, getPlan } from './store.ts';
export { handoverText } from './notes.ts';
export { lastPlanOfTask } from './store.ts';

const isCustom = (s: { agent?: string; acpAgent?: string } | null | undefined) => s?.agent === 'acp' && s.acpAgent === CONSOLE_ID;

/** What every agent is told of the plan, with its tools. */
export const PLAN_GUIDE =
  'The app keeps a plan for this session, outside your conversation, and shows it to the user above it, where they can add, reword, reorder and remove steps. For work of several steps, make the plan before you start (your to-do list is mirrored into it by itself, or write it with plan_set), keep each step’s state current as you go (plan_step), and put what the next turn, the next run or the user needs to know in plan_note. When the user changes the plan, you hear it with their next message: work from their version. After your conversation is compacted or the session starts again, the app gives you the plan back; plan_get reads it any time. The user can also pin messages (their own or your replies): the app keeps them with the plan, gives them back the same way under "Messages the user pinned in this session:", tells you when they pin one while you work, and plan_get lists them. They pinned them because they matter, so keep to what they say. You cannot pin.';

const GUIDE: ToolGuide = { tools: PLAN_TOOLS.map((t) => t.name), text: PLAN_GUIDE };

/** The pages showing a session get its plan (null once it is gone). */
function push(d: Pick<Deps, 'toSubscribers'> & { sessions?: Pick<Deps['sessions'], 'queueSummary'> }, key: string, plan: Plan | null) {
  d.toSubscribers(key, { t: 'feature', id: 'plan', key, data: { plan } });
  // The sidebar's hover names the step it is on.
  d.sessions?.queueSummary(key);
}

/** The latest to-do list in what changed: the tool items of a to-do kind (Claude Code's TodoWrite, Codex's plan, Antigravity CLI's update_steps). */
function lastTodos(items: readonly TimelineItem[]): { text: string; status: string }[] | null {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    if (it.kind === 'tool' && it.tool.category === 'todo' && it.tool.todos) return it.tool.todos;
  }
  return null;
}

/** Compactions already counted (by the item), so one that is sent to the pages again is not taken for another. */
const compacted = new Set<string>();

function onItems(d: Deps, key: string, items: readonly TimelineItem[]) {
  if (!items.length || confidentialKey(d.db, key)) return;
  for (const it of items)
    if (isCompaction(it) && !compacted.has(`${key}|${it.id}`)) {
      compacted.add(`${key}|${it.id}`);
      if (compacted.size > 2000) compacted.delete(compacted.values().next().value as string);
      markLost(d.db, key);
    }
  const todos = lastTodos(items);
  if (!todos) return;
  const p = mirror(d.db, key, todos);
  if (p) push(d, key, p);
}

function onGoal(d: Deps, key: string, goal: Parameters<typeof roundSteps>[0]) {
  if (confidentialKey(d.db, key)) return;
  const p = setRounds(d.db, key, roundSteps(goal));
  if (p) push(d, key, p);
}

function api(d: Deps, app: FastifyInstance) {
  const key = (req: { params: unknown }) => (req.params as { key: string }).key;
  const body = (req: { body: unknown }) => (req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {});
  const known = (k: string) => {
    if (!d.sessions.summary(k)) throw new HttpError(404, 'Unknown session');
  };
  const change = (k: string, e: Edit) => {
    known(k);
    try {
      const plan = edit(d.db, k, e);
      push(d, k, plan);
      return { plan };
    } catch (err) {
      throw new HttpError(400, (err as Error).message);
    }
  };
  app.get('/api/sessions/:key/plan', async (req) => {
    known(key(req));
    return { plan: getPlan(d.db, key(req)) };
  });
  app.post('/api/sessions/:key/plan/steps', async (req) => {
    const b = body(req);
    return change(key(req), { add: { text: String(b.text ?? ''), state: typeof b.state === 'string' ? b.state : undefined, at: typeof b.at === 'number' ? b.at : undefined } });
  });
  app.post('/api/sessions/:key/plan/steps/:id', async (req) => {
    const b = body(req);
    const id = (req.params as { id: string }).id;
    return change(key(req), { edit: { id, text: typeof b.text === 'string' ? b.text : undefined, state: typeof b.state === 'string' ? b.state : undefined, note: typeof b.note === 'string' ? b.note : undefined } });
  });
  app.delete('/api/sessions/:key/plan/steps/:id', async (req) => change(key(req), { remove: (req.params as { id: string }).id }));
  app.post('/api/sessions/:key/plan/steps/:id/move', async (req) => {
    const to = Number(body(req).to);
    if (!Number.isFinite(to)) throw new HttpError(400, 'Say where the step goes (to)');
    return change(key(req), { move: { id: (req.params as { id: string }).id, to } });
  });
  app.post('/api/sessions/:key/plan/notes', async (req) => change(key(req), { note: String(body(req).text ?? '') }));
  app.get('/api/sessions/:key/plan/versions', async (req) => {
    known(key(req));
    return { versions: versions(d.db, key(req)) };
  });
  app.get('/api/sessions/:key/plan/versions/:version', async (req) => {
    known(key(req));
    const v = versionOf(d.db, key(req), Number((req.params as { version: string }).version));
    if (!v) throw new HttpError(404, 'That version is not kept');
    return { version: v };
  });
  app.post('/api/sessions/:key/plan/restore', async (req) => {
    known(key(req));
    try {
      const plan = restore(d.db, key(req), Number(body(req).version));
      push(d, key(req), plan);
      return { plan };
    } catch (err) {
      throw new HttpError(400, (err as Error).message);
    }
  });
  app.delete('/api/sessions/:key/plan', async (req) => {
    known(key(req));
    clear(d.db, key(req));
    // The messages the person pinned stay: the plan the pages get is then one with only them.
    push(d, key(req), getPlan(d.db, key(req)));
    return { ok: true };
  });
  // Pinned messages: the person's (an agent does not pin), kept with the plan.
  const noPins = (k: string) => {
    if (confidentialKey(d.db, k)) throw new HttpError(400, 'Nothing is kept of a confidential session, so its messages cannot be pinned');
  };
  app.get('/api/sessions/:key/pins', async (req) => {
    known(key(req));
    return { pins: getPlan(d.db, key(req))?.pins ?? [] };
  });
  app.post('/api/sessions/:key/pins', async (req) => {
    const k = key(req);
    known(k);
    noPins(k);
    const b = body(req);
    try {
      const plan = addPin(d.db, k, { itemId: String(b.itemId ?? ''), role: String(b.role ?? ''), text: String(b.text ?? ''), seq: typeof b.seq === 'number' ? b.seq : undefined });
      push(d, k, plan);
      return { pins: plan.pins };
    } catch (err) {
      throw new HttpError(400, (err as Error).message);
    }
  });
  app.delete('/api/sessions/:key/pins/:id', async (req) => {
    const k = key(req);
    known(k);
    try {
      const plan = removePin(d.db, k, (req.params as { id: string }).id);
      push(d, k, plan);
      return { pins: plan?.pins ?? [] };
    } catch (err) {
      throw new HttpError(400, (err as Error).message);
    }
  });
}

export const plan: Feature = {
  id: 'plan',

  tools: () => PLAN_TOOLS,

  routes(d) {
    api(d, d.app);
  },

  // Everything an agent calls on the app's server may bring the plan back after a compaction, on the next of its calls.
  aroundTool(name, ctx) {
    if (name.startsWith('plan_') || confidentialKey(ctx.deps.db, ctx.key)) return null;
    const note = takeNote(ctx.deps.db, ctx.key);
    return note ? { note: `\n\n${note}` } : null;
  },

  spawn(s, d) {
    // Custom's guide and its note come with its turns (context, turnNotes).
    if (isCustom(s)) return { guides: [GUIDE] };
    const note = s.resume && s.key && !confidentialKey(d.db, s.key) ? resumeNote(d.db, s.key) : '';
    return { guides: [GUIDE], ...(note ? { notes: [note] } : {}) };
  },

  context(s, d) {
    // The conversation was condensed since the plan was last given: it is given again with the next message.
    if (!confidentialKey(d.db, s.key)) seeEpoch(d.db, s.key, s.epoch ?? 0);
    return PLAN_GUIDE;
  },

  turnNotes(s, d) {
    return confidentialKey(d.db, s.key) ? null : takeNote(d.db, s.key) || null;
  },

  beforeMessage(key, d) {
    // Custom hears it with its turn (turnNotes).
    if (isCustom(d.sessions.summary(key))) return null;
    return takeNote(d.db, key) || null;
  },

  event(e: ServerEvent, d) {
    // A goal changed: its rounds are steps of the plan.
    if (e.t === 'feature' && e.id === 'goal' && e.key) onGoal(d, e.key, (e.data as { goal?: Parameters<typeof roundSteps>[0] } | undefined)?.goal ?? null);
    // A session removed takes its plan along.
    if (e.t === 'sessions' && e.remove?.length) for (const k of e.remove) if (!d.sessions.summary(k)) drop(d.db, k);
  },

  start(d) {
    told.fn = (key) => push(d, key, getPlan(d.db, key));
    // What the agent writes: its to-do list in the transcript as it is read, and Codex's plan updates as they happen.
    d.sessions.on('items', (key: string, items: TimelineItem[], _total: number, _reset: boolean, initial?: boolean) => {
      if (initial) return;
      try {
        onItems(d, key, items);
      } catch (e) {
        console.warn(`[plan] ${key}: ${(e as Error).message}`);
      }
    });
    d.sessions.on('live', (key: string, _live: unknown, overlay?: { items?: TimelineItem[] }) => {
      const todos = overlay?.items?.length ? lastTodos(overlay.items) : null;
      if (!todos || confidentialKey(d.db, key)) return;
      try {
        const p = mirror(d.db, key, todos);
        if (p) push(d, key, p);
      } catch (e) {
        console.warn(`[plan] ${key}: ${(e as Error).message}`);
      }
    });
  },
};
