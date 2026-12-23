// The agent's side of the session's plan, on every session's own server: plan_get, plan_set, plan_step and plan_note. The
// plan is kept by the app (store.ts), shown above the conversation, and edited by the person too: what they change reaches
// the agent with their next message, and an agent that writes from an older picture of the plan is shown theirs first.
import { PLAN_MAX_STEPS, planCount, planText, pinsText, STATE_LABEL, STEP_STATES, type StepState } from '../../shared/plan.ts';
import type { RunCtx, RunTool } from '../features/types.ts';
import { PLAN_HOW } from './notes.ts';
import { addNote, changeStep, changedSince, getPlan, markPinsSeen, markSeen, metaOf, setSteps, versions } from './store.ts';

const STATE = { type: 'string', enum: [...STEP_STATES], description: 'todo, working (the one you are on), done, needs_you (waits for the user) or failed.' };

/** After the agent changed the plan: the pages are told (set by the feature). */
export const told: { fn: (key: string) => void } = { fn: () => {} };

const when = (at: number) => new Date(at).toISOString().replace('T', ' ').slice(0, 16);

/** What the person changed since the agent last looked, as a line for its answer; '' when nothing. */
function unseenLine(ctx: RunCtx): string {
  const p = getPlan(ctx.deps.db, ctx.key);
  const m = metaOf(ctx.deps.db, ctx.key);
  if (!p || !m || m.seen >= p.version) return '';
  const what = changedSince(ctx.deps.db, ctx.key, m.seen);
  return `The user changed the plan since you last looked${what ? `: ${what.charAt(0).toLowerCase()}${what.slice(1)}` : ''}.`;
}

const summaryLine = (key: string, ctx: RunCtx) => {
  const p = getPlan(ctx.deps.db, key);
  if (!p) return '';
  const { done, total } = planCount(p.steps);
  return `${done} of ${total} done (version ${p.version}).`;
};

const GET: RunTool = {
  name: 'plan_get',
  description:
    'Read this session’s plan: its steps with their states (to do, working, done, needs you, failed), their notes and the plan’s notes, as the app keeps them. The app keeps the plan outside your conversation, so it survives a compaction and a restart and is copied to a fork; the user sees it above the conversation and can add, reword, reorder and remove steps, and you hear of what they changed with their next message. Your own to-do list (Claude Code’s TodoWrite, plan updates from Codex and Antigravity CLI) is mirrored into it by itself, so you do not write it twice. With history: true, also the earlier versions (who changed what, when). It also lists the messages the user pinned in this session (theirs or your replies), in full: the app keeps them with the plan, so they survive a compaction too; the user pinned them because they matter, so keep to them.',
  inputSchema: { type: 'object', properties: { history: { type: 'boolean', description: 'Also list the earlier versions of the plan, newest first.' } } },
  annotations: { readOnlyHint: true },
  async run(a, ctx) {
    const db = ctx.deps.db;
    const p = getPlan(db, ctx.key);
    const pins = p?.pins ?? [];
    if (!p || (!p.steps.length && !p.notes.length)) {
      if (!pins.length) return 'There is no plan yet. Make one with plan_set (or with your to-do list): the user sees it above the conversation.';
      markPinsSeen(db, ctx.key);
      return ['There is no plan yet. Make one with plan_set (or with your to-do list): the user sees it above the conversation.', pinsText(pins, undefined, 4000)].join('\n\n');
    }
    const out = [`The plan, version ${p.version}:`, planText(p)];
    const un = unseenLine(ctx);
    if (un) out.splice(1, 0, un);
    if (pins.length) {
      out.push('', pinsText(pins, undefined, 4000));
      markPinsSeen(db, ctx.key);
    }
    if (a.history) {
      const v = versions(db, ctx.key).slice(0, 12);
      out.push('Earlier versions:', ...v.map((x) => `- v${x.version} ${when(x.at)} by ${x.by === 'you' ? 'the user' : x.by === 'goal' ? 'the goal' : 'you'}: ${x.summary}`));
    }
    markSeen(db, ctx.key);
    return out.join('\n');
  },
};

const SET: RunTool = {
  name: 'plan_set',
  description: `Write this session’s plan: the whole list of steps, in order, replacing your steps (a step with the same words as one before keeps its note). Make a plan before work of several steps and write it again when it changes; the app keeps it and shows it to the user above the conversation, folded to one line ("Plan · 3 of 7 done"). Claude Code, Codex and Antigravity CLI mirror their own to-do lists into it, so use this for a plan you want to state in words of your own, or with states the to-do list has none for (needs_you, failed). At most ${PLAN_MAX_STEPS} steps. If the user changed the plan since you last read it, nothing is written: their version comes back for you to write again on top of it.`,
  inputSchema: {
    type: 'object',
    properties: {
      steps: {
        type: 'array',
        items: { type: 'object', properties: { text: { type: 'string', description: 'What the step is, in a few words.' }, state: STATE, note: { type: 'string', description: 'A line about it: what you found, what it waits for.' } }, required: ['text'] },
        description: 'Every step of the plan, in order.',
      },
      note: { type: 'string', description: 'A note on the plan itself (why it is this way).' },
    },
    required: ['steps'],
  },
  async run(a, ctx) {
    const list = Array.isArray(a.steps) ? a.steps : [];
    if (!list.length) return { text: 'Give the steps of the plan (steps), each with its words.', isError: true };
    const r = setSteps(ctx.deps.db, ctx.key, list, { note: typeof a.note === 'string' ? a.note : undefined });
    if (r.stale) {
      told.fn(ctx.key);
      return `Not written: the user changed the plan since you last looked. It now reads, version ${r.stale.version}:\n${planText(r.stale)}\nWrite your steps again on top of it, with plan_set, or change one step with plan_step.`;
    }
    told.fn(ctx.key);
    return `The plan is set. ${summaryLine(ctx.key, ctx)}`;
  },
};

const STEP: RunTool = {
  name: 'plan_step',
  description:
    'Change one step of this session’s plan: its state (mark the step you start working, and the one you finish), its words or its note. `step` is its number in the plan (from 1) as plan_get shows it. The app keeps the plan and shows the change to the user at once; use it as you go so the plan says where you are. If the user changed the plan since you last looked, your answer says what they changed.',
  inputSchema: {
    type: 'object',
    properties: {
      step: { type: 'number', description: 'The step’s number, from 1.' },
      state: STATE,
      text: { type: 'string', description: 'New words for the step.' },
      note: { type: 'string', description: 'A line about it (replaces its note; an empty one takes it away).' },
    },
    required: ['step'],
  },
  async run(a, ctx) {
    const un = unseenLine(ctx);
    const r = changeStep(ctx.deps.db, ctx.key, typeof a.step === 'number' ? a.step : String(a.step ?? ''), { state: a.state, text: a.text, note: a.note });
    if (r.error) return { text: r.error, isError: true };
    markSeen(ctx.deps.db, ctx.key);
    told.fn(ctx.key);
    const p = getPlan(ctx.deps.db, ctx.key);
    const n = p ? p.steps.findIndex((x) => x.id === r.step?.id) + 1 : 0;
    const head = r.step ? `Step ${n} (${r.step.text}) is ${STATE_LABEL[r.step.state as StepState].toLowerCase()}. ${summaryLine(ctx.key, ctx)}` : 'Done.';
    return un && p ? `${un} It now reads:\n${planText(p)}\n${head}` : head;
  },
};

const NOTE: RunTool = {
  name: 'plan_note',
  description:
    'Add a note to this session’s plan: what you found, a decision and why, where you stopped, what the next turn or run must know. The app keeps the notes with the plan (the last 20), shows them to the user, gives them back to you after a compaction or when the session starts again, and gives them to a scheduled task’s next run, which picks up where this one left off.',
  inputSchema: { type: 'object', properties: { text: { type: 'string', description: 'The note, in a sentence or two.' } }, required: ['text'] },
  async run(a, ctx) {
    const text = typeof a.text === 'string' ? a.text.trim() : '';
    if (!text) return { text: 'Say what the note is (text).', isError: true };
    addNote(ctx.deps.db, ctx.key, text);
    told.fn(ctx.key);
    return `Noted. ${PLAN_HOW}`;
  },
};

export const PLAN_TOOLS: RunTool[] = [GET, SET, STEP, NOTE];
