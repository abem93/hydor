// use_app: an agent in one of the user's sessions runs one of their apps for them (the Trip planner when they ask
// for a trip), in the conversation. What the request said goes in as the answers to the app's form; what the app
// needs and the request left out, the user fills in on the app's own card (the optional questions may stay empty),
// then it runs. Unless the user chose to always run that app (allowed.ts), the card asks first, with what the app does,
// and the app runs only when they say so (a scheduled task's own session runs it without asking: nobody is there to
// answer). Its card in the conversation (an "app-run" note, AppRunNote in the pages) follows the run and shows
// its answer as the app shows it. The call waits for the answer; a longer run carries on, and its answer comes to
// the session as a message when it ends. Which apps: those installed whose page lets agents use them, made for it.
// There may be very many: agents are told of the few the user pinned to the top of the Apps page or runs most, and
// find the others with find_apps (search.ts: the best twenty for a few words on what the user wants, by words and by
// meaning; pins.ts: the pinned ones first, then those used lately). A change the user then asks of what an app gave
// (another order, shorter, one thing for another) goes to that run (use_app with run and change), whose card updates.
import { appIssues } from '../../shared/app-preflight.ts';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AppField, AppRecipe } from '../../shared/apps.ts';
import { checkInputs, isActive, madeForSessions } from '../../shared/apps.ts';
import { titleOf } from '../../shared/app-manifest.ts';
import { cardsAsText } from '../../shared/app-cards.ts';
import type { ApprovalRequest } from '../../shared/types.ts';
import type { ApprovalAnswer } from '../agents/live.ts';
import type { DB } from '../db.ts';
import type { Deps, RunCtx, RunTool } from '../features/types.ts';
import { openRunIn } from '../automations/runs.ts';
import { addNote, notesOf, removeNote, updateNote } from '../notes.ts';
import { opensTurn } from '../opinion/turns.ts';
import { allowApp, allowedApps } from './allowed.ts';
import { checkDaily } from './api.ts';
import { builtinsForAgents } from './builtins.ts';
import { askRun, startRun, waitFor, whyNoAsks } from './runs.ts';
import { lookAgain, settle } from './runwith.ts';
import { byWords, FIND_K, FIND_MAX, findApps } from './search.ts';
import { words } from '../memory/store.ts';
import { getApp, getRun, listApps, updateRun, type RunRecord } from './store.ts';
import { missingSecrets } from './secrets.ts';
import { missingPlugins, pluginsError } from './plugins.ts';
import { allSpaces } from '../spaces/index.ts';
import { startsFor } from './me.ts';
import { pinsOf, theirsFirst } from './pins.ts';

/** One app agents may run: the name they give it by, its run's app ("tpl:<id>" for a ready-made one), and what it is. */
export interface Usable {
  ref: string;
  app: string;
  slug: string;
  recipe: AppRecipe;
  own: boolean;
}

/** The apps agents in sessions may run now: yours first (by their address), then the ready-made ones installed. */
export function usableApps(db: DB): Usable[] {
  const own = listApps(db).filter((a) => a.agents && madeForSessions(a));
  const taken = new Set(own.map((a) => a.slug));
  return [
    ...own.map((a) => ({ ref: a.slug, app: a.id, slug: a.slug, recipe: a as AppRecipe, own: true })),
    ...builtinsForAgents(db).map((t) => ({ ref: taken.has(t.id) ? `tpl:${t.id}` : t.id, app: `tpl:${t.id}`, slug: t.id, recipe: t as AppRecipe, own: false })),
  ];
}

function findApp(list: Usable[], want: string): Usable | null {
  const w = want.trim();
  const low = w.toLowerCase();
  return list.find((u) => u.ref === w) ?? list.find((u) => u.app === w || u.slug === low || `tpl:${u.slug}` === low) ?? list.find((u) => u.recipe.name.toLowerCase() === low) ?? null;
}

const typeWord = (f: AppField) => (f.type === 'choice' ? (f.options ?? []).join(' | ') : f.type === 'yesno' ? 'yes/no' : f.type === 'long' ? 'long text' : f.type === 'file' ? 'a file’s path' : f.type === 'project' ? 'a project’s name' : f.type);
const clipLine = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : s);

/** One app, for the tools and the notes: how to name it, what it does, and what its form asks; `marks`: what else to say of it (pinned, used lately). */
function appText(u: Usable, asks: boolean, marks: string[] = []): string {
  const tags = [...(u.own ? [] : ['ready-made']), ...marks];
  const head = `"${u.ref}": ${u.recipe.name}${tags.length ? ` (${tags.join(', ')})` : ''}${u.recipe.description ? ` — ${clipLine(u.recipe.description, 150)}` : ''}`;
  const form = asks && u.recipe.fields.length ? ` Asks ${u.recipe.fields.map((f) => `${f.id}${f.required && !f.default ? '' : '?'}: ${typeWord(f)}`).join(', ')}.` : '';
  return `${head}${form && !/[.!?…]$/.test(head) ? '.' : ''}${form}`;
}

/** One app in a line of a list. */
const appLine = (u: Usable, asks: boolean, marks: string[] = []) => `- ${appText(u, asks, marks)}`;

/** Up to this many apps, the start-up note names them all with what each does; past it, the ones run most lately. */
const NAMED = 10;
/** Up to this many, the others are named too (by name alone); past it, find_apps finds them. */
const LISTED = 40;

/** The apps by when they last ran (the user's own first among those never run), those pinned to the top of the Apps page before all, as they are pinned. */
function byUse(db: DB, list: Usable[]): Usable[] {
  let last = new Map<string, number>();
  try {
    last = new Map((db.prepare("select app_id as id, max(created_at) as at from app_runs where source not in ('step', 'chat') group by app_id").all() as { id: string; at: number }[]).map((r) => [r.id, r.at]));
  } catch {}
  const pins = pinsOf(db);
  const pinned = (u: Usable) => (pins.includes(u.app) ? pins.indexOf(u.app) : pins.length);
  return [...list].sort((a, b) => pinned(a) - pinned(b) || (last.get(b.app) ?? 0) - (last.get(a.app) ?? 0) || Number(b.own) - Number(a.own));
}

/** What every session (not an app's own run) is told of the apps it may run, when there are some. */
export function useNote(db: DB): string | null {
  const list = usableApps(db);
  if (!list.length) return null;
  const head =
    "The user's apps (the Apps page) do jobs for them: small tools that look things up, work them out and show the answer in a view of their own (a forecast, a trip plan, a comparison, a quiz…). When the user asks for something an app does, run it with use_app instead of doing that work yourself: the app's own card asks them first (unless they chose to always run it) and for missing answers or corrections, then shows its answer in the conversation as the app shows it. Prefer their own apps to the ready-made ones that do the same. When they then ask to change what an app gave (another order, shorter, one thing for another, a column more), ask the app for it with use_app's run and change, so its card updates, rather than answering beside it; a new question (another place, other dates) is a new run.";
  if (list.length <= NAMED) return [head, ...list.map((u) => appLine(u, false))].join('\n');
  const used = byUse(db, list);
  // Those they pinned to the top of their Apps page come first, and say so.
  const pins = pinsOf(db);
  const top = used.slice(0, 6).map((u) => appLine(u, false, pins.includes(u.app) ? ['pinned'] : []));
  const most = used.slice(0, 6).some((u) => pins.includes(u.app)) ? 'Those they pinned, then those they run most:' : 'Those they run most:';
  // Not too many: the others by name too, so a request one of them does is not missed for want of a search.
  if (list.length <= LISTED)
    return [
      `${head} Before you look something up, pick, plan or compare for them yourself, see whether one of their ${list.length} apps does it; find_apps gives each one's form. ${most}`,
      ...top,
      `The others: ${used
        .slice(6)
        .map((u) => `"${u.ref}" (${u.recipe.name})`)
        .join(', ')}.`,
    ].join('\n');
  return [`${head} There are ${list.length}: when a request might be one of their jobs, call find_apps with a few words on what the user wants to get the best fits (with their forms), then pick one. ${most}`, ...top].join('\n');
}

// ---- the app a message asks for -----------------------------------------------------------------------------------

/** A message of fewer words than this ("thanks", "go on") gets no word on an app. */
const HINT_WORDS = 3;
/** How surely its words must point at one app: a score this high (BM25), and this many times the next one's. */
const HINT_SCORE = 5;
const HINT_LEAD = 1.8;

/**
 * The one app a message clearly asks for, by its words: the agent hears of it with the message, so a job an app does
 * is not done by hand for want of a search (a session on "best upcoming games for switch 2" answered it itself).
 * Only a clear lead counts: words alone take "weather this week" for the Weekly news digest, a close second.
 */
export function appForMessage(db: DB, text: string): Usable | null {
  const t = text.trim();
  if (!t || t.startsWith('/') || words(t).length < HINT_WORDS) return null;
  const list = usableApps(db);
  if (!list.length) return null;
  const [a, b] = byWords(list, t.slice(0, 2000));
  return a && a.score >= HINT_SCORE && (!b || a.score >= HINT_LEAD * b.score) ? a.u : null;
}

/** What the agent hears ahead of a message that one of the user's apps clearly does. */
export function appHint(db: DB, text: string): string | null {
  const u = appForMessage(db, text);
  if (!u) return null;
  return `This message looks like a job for one of the user's apps: ${appText(u, true)} If it does what they ask, run it with use_app (the answers the message gives go in; the user fills in the rest on its card) instead of doing the work yourself; if it does not, carry on.`;
}

// ---- the answers the agent gives ------------------------------------------------------------------------------

type Sent = { name: string; data: string };

/** A file for a file question, by its path (from the session's folder, or ~): read whole, 25 MB at most. */
function fileAt(v: string, cwd: string): Sent | null {
  const p = path.resolve(cwd, v.trim().replace(/^~(?=\/|$)/, os.homedir()));
  try {
    const st = fs.statSync(p);
    if (st.isFile() && st.size <= 25 << 20) return { name: path.basename(p), data: fs.readFileSync(p).toString('base64') };
  } catch {}
  return null;
}

const looksLikePath = (v: string) => !v.includes('\n') && v.length < 400 && (/^(~|\.{0,2})\//.test(v.trim()) || /^[\w.\- ]+\.[A-Za-z0-9]{1,6}$/.test(v.trim()));

/**
 * What the agent gave, as the form takes it: text for each question, yes or no, a choice as the form writes it, a
 * file read from its path (or a text given for it, as a file). `unread`: file questions whose path is not a file.
 */
export function intake(fields: AppField[], raw: Record<string, unknown>, cwd: string): { values: Record<string, string>; files: Record<string, Sent>; unknown: string[]; unread: string[] } {
  const values: Record<string, string> = {};
  const files: Record<string, Sent> = {};
  const unread: string[] = [];
  const byId = new Map(fields.map((f) => [f.id.toLowerCase(), f]));
  const unknown: string[] = [];
  const given: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw ?? {})) {
    const f = byId.get(k.toLowerCase()) ?? fields.find((x) => x.label.toLowerCase() === k.toLowerCase());
    if (f) given[f.id] = v;
    else unknown.push(k);
  }
  for (const f of fields) {
    const v = given[f.id];
    if (v === undefined || v === null || (typeof v === 'string' && !v.trim())) continue;
    if (f.type === 'yesno') values[f.id] = v === true || /^(yes|y|true|1|on)$/i.test(String(v)) ? 'Yes' : v === false || /^(no|n|false|0|off)$/i.test(String(v)) ? 'No' : String(v);
    else if (f.type === 'choice') {
      const s = Array.isArray(v) ? String(v[0] ?? '') : String(v);
      values[f.id] = (f.options ?? []).find((o) => o.toLowerCase() === s.trim().toLowerCase()) ?? s.trim();
    } else if (f.type === 'file') {
      const s = String(v);
      const file = looksLikePath(s) ? fileAt(s, cwd) : { name: `${f.id}.txt`, data: Buffer.from(s, 'utf8').toString('base64') };
      if (file) {
        files[f.id] = file;
        values[f.id] = file.name;
      } else unread.push(f.id);
    } else values[f.id] = typeof v === 'object' ? JSON.stringify(v) : String(v);
  }
  return { values, files, unknown, unread };
}

/** Whether a question's answer is fine as given (a file question by its file). */
function fine(f: AppField, values: Record<string, string>, files: Record<string, Sent>): boolean {
  if (f.type === 'file') return !!files[f.id] || (!f.required && !values[f.id]);
  return !checkInputs([f], values[f.id] === undefined ? {} : { [f.id]: values[f.id] }).errors.length;
}

// ---- the card that asks -----------------------------------------------------------------------------------------

/** How long the card waits for the user, and the whole call for its answer (under Codex's ten minutes for a tool call). */
const CALL_MS = 540_000;

/** The item that began the session's turn now, which its card shows under. */
async function turnAnchor(d: Deps, key: string): Promise<string | undefined> {
  try {
    const items = (await d.sessions.timeline(key)).parser.items;
    for (let i = items.length - 1; i >= 0; i--) if (opensTurn(items[i])) return items[i].id;
  } catch {}
  return undefined;
}

/** A value as the card shows what the request said (a project by its name). */
const shown = (db: DB, f: AppField, v: string) => (f.type === 'file' ? path.basename(v) : clipLine((f.type === 'project' ? (allSpaces(db).find((s) => s.id === v)?.name ?? v) : v).replace(/\s+/g, ' '), 120));

/**
 * Project questions answered by a project's name (or id): its id, as the form takes it. A name that is no project is
 * left out, so the card asks; `unknown`: there was one.
 */
function projectAnswers(db: DB, fields: AppField[], values: Record<string, string>): { unknown: boolean } {
  let unknown = false;
  for (const f of fields) {
    const v = f.type === 'project' ? values[f.id]?.trim() : undefined;
    if (!v) continue;
    const spaces = allSpaces(db);
    const s = spaces.find((x) => x.id === v) ?? spaces.find((x) => x.name.trim().toLowerCase() === v.toLowerCase());
    if (s) values[f.id] = s.id;
    else {
      delete values[f.id];
      unknown = true;
    }
  }
  return { unknown };
}

/** Whether the session is running a scheduled task now (the user set it up, and nobody is there to answer a card). */
function inTaskRun(db: DB, key: string): boolean {
  try {
    return !!openRunIn(db, key);
  } catch {
    return false;
  }
}

/** An app's page in the app: its address for the user's own, "t/<id>" for a ready-made one. */
const pageOf = (u: Usable) => (u.own ? `/apps/${encodeURIComponent(u.slug)}` : `/apps/t/${encodeURIComponent(u.slug)}`);

/** What the card shows of an app it asks to run: what it does, its steps in order, how its last run went, and where its page is. */
function overview(db: DB, u: Usable) {
  const steps = (u.recipe.flow?.steps ?? []).map((s) => ({ title: titleOf(s), kind: s.do }));
  let last: { ms: number; usd?: number } | undefined;
  try {
    const r = db.prepare("select created_at, started_at, ended_at, cost_usd from app_runs where app_id = ? and status = 'done' and ended_at is not null order by ended_at desc limit 1").get(u.app) as { created_at: number; started_at: number | null; ended_at: number; cost_usd: number | null } | undefined;
    if (r) last = { ms: Math.max(0, r.ended_at - (r.started_at ?? r.created_at)), ...(r.cost_usd != null ? { usd: r.cost_usd } : {}) };
  } catch {}
  return { approve: true, ...(u.recipe.description?.trim() ? { about: u.recipe.description.trim() } : {}), ...(steps.length ? { steps } : {}), ...(last ? { lastRun: last } : {}), link: pageOf(u) };
}

/** Whether the app needs a key the vault does not have. */
const keysLack = (ctx: RunCtx, u: Usable) => missingSecrets(ctx.deps.db, u.recipe).length > 0;

/**
 * The app's card with the questions left: those it needs that the request did not answer (or answered in a way the
 * form does not take) and the optional ones it left out, each filled in as far as it can be. Gives the answers
 * merged into the request's, or why there are none. `approve`: the card asks whether to run the app at all, with an overview of it, even when nothing is missing.
 */
async function askUser(ctx: RunCtx, u: Usable, got: ReturnType<typeof intake>, raw: Record<string, unknown>, ms: number, approve: boolean, starts: Record<string, string> = {}): Promise<{ values: Record<string, string>; files: Record<string, Sent> } | { why: 'nobody' | 'declined' | 'timeout' }> {
  const adapter = ctx.deps.sessions.adapterByRun(ctx.runId);
  if (!adapter) return { why: 'nobody' };
  const fields = u.recipe.fields;
  const issues = appIssues(u.app, checkInputs(fields, got.values, { starts }).values);
  const revise = new Set(issues.flatMap((i) => [i.field, ...(i.related ?? [])]));
  const asked = fields.filter((f) => revise.has(f.id) || !(f.id in got.values || f.id in got.files) || !fine(f, got.values, got.files));
  // Answered with what they start from (About you, the last answer): enough to run without asking.
  const started = { ...starts, ...got.values };
  if (!approve && !issues.length && !keysLack(ctx, u) && fields.every((f) => fine(f, started, got.files))) return { values: started, files: got.files };
  // Keys it needs that the vault does not have: the card asks for them too (they go straight to the vault).
  const keys = missingSecrets(ctx.deps.db, u.recipe);
  const given = fields.filter((f) => !asked.includes(f));
  const card: ApprovalRequest = {
    id: `app-${crypto.randomBytes(6).toString('hex')}`,
    kind: 'other',
    // The pages say what the card is for (an app's card, in the app's language).
    title: u.recipe.name,
    options: approve
      ? [
          { id: 'accept', label: 'Run it', style: 'primary' },
          { id: 'always', label: 'Always run it' },
          { id: 'decline', label: 'Don’t run' },
        ]
      : [
          { id: 'accept', label: 'Run it', style: 'primary' },
          { id: 'decline', label: 'Not now' },
        ],
    form: {
      fields: asked.map((f) => {
        const said = got.values[f.id] ?? (raw[f.id] !== undefined && raw[f.id] !== null ? String(raw[f.id]) : '');
        // (A project's name that was not found stays in `raw` alone.)
        const keep = said && f.type !== 'file' && (f.type !== 'project' || got.values[f.id] !== undefined) && fine(f, { [f.id]: said }, {});
        // What the request said that the form does not take ("in May" for a date) shows under the question.
        const note = issues.find((i) => i.field === f.id)?.message || (said && !keep && f.type !== 'file' ? `From your message: “${clipLine(said, 80)}”` : got.unread.includes(f.id) ? `“${clipLine(String(raw[f.id] ?? ''), 80)}” is not a file here: pick it` : '');
        // Nothing said for it: filled in with what it starts from (About you, the last answer), to change.
        const start = !said && starts[f.id] !== undefined ? starts[f.id] : undefined;
        // The pages list the projects themselves; a terminal picks among these names.
        const options = f.type === 'project' ? { options: allSpaces(ctx.deps.db).map((s) => s.name) } : {};
        return { ...f, ...options, ...(keep ? { default: checkInputs([f], { [f.id]: said }).values[f.id] } : start !== undefined ? { default: start } : {}), ...(note ? { help: [note, f.help].filter(Boolean).join(' · ') } : {}) };
      }),
    },
    app: {
      id: u.app,
      name: u.recipe.name,
      icon: u.recipe.icon,
      color: u.recipe.color,
      given: given.map((f) => ({ label: f.label, value: shown(ctx.deps.db, f, got.values[f.id] ?? '') })).filter((g) => g.value),
      ...(approve ? overview(ctx.deps.db, u) : {}),
      ...(keys.length ? { secrets: keys.map(({ name, label, help, url }) => ({ name, label, ...(help ? { help } : {}), ...(url ? { url } : {}) })) } : {}),
    },
    createdAt: Date.now(),
  };
  const merged = (a: ApprovalAnswer) => {
    const values = { ...got.values };
    const files = { ...got.files };
    for (const f of asked) {
      const v = String(a.form?.[f.id] ?? '').trim();
      delete values[f.id];
      delete files[f.id];
      // One that started filled in and was cleared on the card stays empty (the run would fill it again).
      if (!v && starts[f.id] !== undefined) values[f.id] = '';
      if (!v) continue;
      if (f.type === 'file') {
        // A file picked on the card was saved ahead of the answer (POST /api/uploads): its path.
        const file = fileAt(v, ctx.cwd);
        if (file) {
          files[f.id] = file;
          values[f.id] = file.name;
        }
      } else values[f.id] = v;
    }
    return { values, files };
  };
  const check = (a: ApprovalAnswer) => {
    if (a.decision !== 'accept' && a.decision !== 'always') return null;
    // The card saves the keys to the vault before it answers.
    const still = missingSecrets(ctx.deps.db, u.recipe);
    if (still.length) return `${still[0].label}: needed`;
    const m = merged(a);
    const wrong = fields.find((f) => !fine(f, m.values, m.files));
    if (!wrong) return appIssues(u.app, checkInputs(fields, m.values, { starts }).values)[0]?.message ?? null;
    if (wrong.type === 'file') return `${wrong.label}: pick the file`;
    return checkInputs([wrong], { [wrong.id]: m.values[wrong.id] ?? '' }).errors[0] ?? `${wrong.label}: needed`;
  };
  const limit = AbortSignal.timeout(Math.max(30_000, ms));
  const answer = await adapter.ask(card, { signal: ctx.signal ? AbortSignal.any([ctx.signal, limit]) : limit, check });
  if (!answer) return { why: limit.aborted ? 'timeout' : 'nobody' };
  if (answer.decision !== 'accept' && answer.decision !== 'always') return { why: 'declined' };
  if (answer.decision === 'always') allowApp(ctx.deps.db, u.app, true);
  return merged(answer);
}

// ---- what the agent hears -------------------------------------------------------------------------------------

/** A value made short enough to read: long texts by their start, long lists by their first items. */
function clip(v: unknown, depth = 0): unknown {
  if (typeof v === 'string') return v.length > 1500 ? `${v.slice(0, 1500)}… (${v.length.toLocaleString('en-US')} characters)` : v;
  if (Array.isArray(v)) return [...v.slice(0, 30).map((x) => clip(x, depth + 1)), ...(v.length > 30 ? [`… and ${v.length - 30} more`] : [])];
  if (v && typeof v === 'object') return depth > 6 ? '…' : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clip(x, depth + 1)]));
  return v;
}

/** What the run could not have, as one line the agent can pass on to the person ('' when nothing was missed). */
export function missLine(r: Pick<RunRecord, 'misses'>): string {
  const list = r.misses ?? [];
  if (!list.length) return '';
  const n = list.reduce((a, m) => a + (m.times ?? 1), 0);
  const named = list.slice(0, 3).map((m) => `${m.step}${m.what ? ` (${m.what})` : ''}: ${m.why}`);
  const more = list.length > 3 ? `; and ${list.length - 3} more` : '';
  return `It could not have ${n === 1 ? 'one thing' : `${n} things`} (its page lists them): ${named.join('; ')}${more}. Say so to the user in a few words.`;
}

/** A run as the agent reads it: how it went, what it gave (shortened), and its page; then what it could not have. */
function runText(r: RunRecord): string {
  const missed = missLine(r);
  return `${runJson(r)}${missed ? `\n\n${missed}` : ''}`;
}

function runJson(r: RunRecord): string {
  return JSON.stringify(
    {
      app: r.appName,
      run: r.id,
      status: r.status,
      // Its cards as Markdown: the agent reads them, the card under its reply draws them.
      ...(r.result ? { result: clip(cardsAsText(r.recipe.answer, r.result)) } : {}),
      ...(r.reply && !r.result ? { reply: clip(r.reply) } : {}),
      ...(r.error ? { error: r.error } : {}),
      ...(r.costUsd !== undefined ? { costUsd: r.costUsd } : {}),
      link: `/apps/runs/${r.id}`,
    },
    null,
    1,
  );
}

/** What the agent does when an app's answer misses what the user asked: not a second answer beside it. */
const MISFIT = 'If its answer misses what the user asked, do not add a second answer beside it: either remove its card (use_app with run and remove: true) and answer yourself, or say in a sentence what it lacks and offer to look further.';

/** What the call answers once the run ended, or while it goes on. */
function endText(r: RunRecord): string {
  if (r.status === 'done') return `${r.appName} is done. Its card, with the answer as the app shows it, shows right under your reply: reply in a sentence or two (what came of it, what to look at or decide next) without repeating it, and if you point to the card, it is below, not above. ${MISFIT} If the user then asks to change what it gave, call use_app with run "${r.id}" and change.\n\n${runText(r)}`;
  if (r.status === 'stopped') return `${r.appName} was stopped before it finished.\n\n${runText(r)}`;
  if (r.status === 'failed') return `${r.appName} failed: ${r.error ?? 'it did not finish'}. Its card, under your reply, says so. Tell the user, and offer what could help (a detail it lacked, trying again).\n\n${runText(r)}`;
  const waiting = r.status === 'waiting' ? ' It waits for the user’s answer to one of its questions, on its card.' : '';
  return `${r.appName} is still running (run ${r.id}); its card here shows it working.${waiting} Its answer comes to you as a message when it ends: end your turn now (say it is on its way), or call use_app with run "${r.id}" to wait for it.`;
}

/** Runs a use_app call is waiting for now: those it answers itself. */
const watching = new Set<string>();

/** A run an agent started for a session ended after its call stopped waiting: the session hears how it went. */
export async function tellAsker(d: Deps, r: RunRecord) {
  if (!r.askedBy || r.told || watching.has(r.id) || isActive(r.status)) return;
  updateRun(d.db, r.id, { told: true });
  // A change it asked of the run (use_app with change), which its card keeps until it is told.
  const card = notesOf(d.db, r.askedBy, 'app-run').find((n) => (n.data as { run?: string } | null)?.run === r.id);
  const change = (card?.data as { change?: string } | null)?.change;
  if (card && change) {
    const { change: _c, ...data } = card.data as Record<string, unknown>;
    updateNote(d.db, card.id, data);
  }
  const head = change
    ? r.status === 'done'
      ? `[${r.appName} changed] The change you asked of it for the user (“${clipLine(change, 200)}”) is done; its card with the new answer shows right under your reply. Say in a sentence or two what changed, without repeating it; if its answer did not change, its agent's words say why (another question is a new run).${r.reply ? `\n\nWhat its agent said: ${clip(r.reply)}` : ''}`
      : `[${r.appName} ${r.status === 'stopped' ? 'was stopped' : 'failed'}] The change you asked of it for the user (“${clipLine(change, 200)}”) did not finish${r.error ? `: ${r.error}` : ''}.`
    : r.status === 'done'
      ? `[${r.appName} finished] The run you started for the user is done; its card with the answer shows right under your reply. Reply in a sentence or two (what came of it, what to look at), without repeating it; if you point to the card, it is below, not above. ${MISFIT}`
      : `[${r.appName} ${r.status === 'stopped' ? 'was stopped' : 'failed'}] The run you started for the user did not finish${r.error ? `: ${r.error}` : ''}.`;
  try {
    await d.sessions.deliverOrQueue(r.askedBy, `${head}\n\n${runText(r)}`);
  } catch {
    try {
      d.sessions.enqueue(r.askedBy, `${head}\n\n${runText(r)}`);
    } catch {}
  }
}

/** Waits for a run, at most `ms` (or until the agent gives up on the call), and says how it stands. */
async function waitAndSay(ctx: RunCtx, id: string, ms: number): Promise<string> {
  const { db } = ctx.deps;
  watching.add(id);
  try {
    let left = ms;
    let r = getRun(db, id);
    while (r && isActive(r.status) && left > 0 && !ctx.signal?.aborted) {
      const step = Math.min(left, 5_000);
      r = await waitFor(id, step);
      left -= step;
    }
  } finally {
    watching.delete(id);
  }
  // Read once no longer watched: a run that ends from here on is told by message (tellAsker), one ended before by this answer.
  const r = getRun(db, id);
  if (!r) return 'That run is gone.';
  if (!isActive(r.status)) updateRun(db, id, { told: true });
  return endText(r);
}

// ---- a change asked of what a run gave ------------------------------------------------------------------------

/**
 * A change the user asks of what a run gave (use_app with run and change): it goes to the run as a follow-up from its
 * page would (a run with steps gets its session for changes with the first), the run's card moves under this turn,
 * and the call waits for that turn to end, then gives back the updated answer.
 */
async function changeRun(c: RunCtx, r: RunRecord, text: string, ms: number): Promise<string | { text: string; isError: true }> {
  const { db } = c.deps;
  if (isActive(r.status)) return { text: `${r.appName} is still at work on that run: wait for it first (use_app with run "${r.id}"), then ask for the change.`, isError: true };
  const why = whyNoAsks(r);
  if (why) return { text: `${r.appName} cannot change what that run gave: ${why}`, isError: true };
  if (text.length > 20_000) return { text: 'That change is too long (at most 20,000 characters).', isError: true };
  const sent = Date.now();
  const before = JSON.stringify(r.result ?? null);
  let card: ReturnType<typeof addNote> | null = null;
  watching.add(r.id);
  try {
    // This session hears how it went by a message if it ends after the call stops waiting.
    updateRun(db, r.id, { told: false });
    try {
      await askRun(r, text);
    } catch (e) {
      updateRun(db, r.id, { told: true });
      return { text: `The change could not be sent: ${(e as Error).message}`, isError: true };
    }
    // Its card shows under this turn now, where its answer changes, and keeps the change until this session hears how it went.
    const note = notesOf(db, c.key, 'app-run').find((n) => (n.data as { run?: string } | null)?.run === r.id);
    if (note) {
      removeNote(db, note.id);
      card = addNote(db, { key: c.key, kind: 'app-run', anchor: await turnAnchor(c.deps, c.key), data: { ...(note.data as Record<string, unknown>), change: text.slice(0, 2000) } });
    }
    // Until that turn has ended (the run opens again when its agent goes to work).
    for (let left = ms; left > 0 && !c.signal?.aborted; ) {
      const now = getRun(db, r.id);
      if (!now || (!isActive(now.status) && (now.endedAt ?? 0) >= sent)) break;
      const step = Math.min(left, isActive(now.status) ? 5_000 : 400);
      if (isActive(now.status)) await waitFor(r.id, step);
      else await new Promise((ok) => setTimeout(ok, step));
      left -= step;
    }
  } finally {
    watching.delete(r.id);
  }
  const now = getRun(db, r.id);
  if (!now) return 'That run is gone.';
  if (isActive(now.status) || (now.endedAt ?? 0) < sent)
    return `${now.appName} is still making the change (run ${now.id}); its card here shows it at work. Its new answer comes to you as a message when it is done: end your turn now (say it is on its way), or call use_app with run "${now.id}" to wait for it.`;
  updateRun(db, now.id, { told: true });
  // Told here: its card no longer waits to tell it.
  if (card) {
    const { change: _c, ...data } = card.data as Record<string, unknown>;
    updateNote(db, card.id, data);
  }
  const said = now.reply ? `\n\nWhat its agent said: ${clip(now.reply)}` : '';
  if (now.status !== 'done') return `${now.appName} could not make the change: ${now.error ?? 'it did not finish'}.${said}\n\n${runText(now)}`;
  if (JSON.stringify(now.result ?? null) === before && now.result)
    return `${now.appName} did not change its answer (its agent's words say why: another question is a new run, with use_app and the new answers). Tell the user in a sentence.${said}\n\n${runText(now)}`;
  return `${now.appName} changed its answer as asked. Its card, under your reply, shows the new one: say in a sentence or two what changed, without repeating it.${said}\n\n${runText(now)}`;
}

// ---- the tool -------------------------------------------------------------------------------------------------

/**
 * find_apps: the apps most likely to do what the user asks, with their forms, for use_app: the best fits, those the user
 * pinned to the top of their Apps page first, then those they used lately, then the others, best first.
 */
export function findAppsTool(ctx: RunCtx): RunTool | null {
  const { db } = ctx.deps;
  if (!usableApps(db).length) return null;
  return {
    name: 'find_apps',
    annotations: { readOnlyHint: true },
    description: [
      "Finds the user's apps that may do what they ask (a weather outlook, a recipe from what is in the fridge, a trip plan, a comparison, a quiz…), each with what its form asks, so you can run the best fit with use_app.",
      `Give query: what the user wants, in a few words with a synonym or two, in English (the ready-made apps' language) and in the user's own words too if they wrote in another language ("weather forecast rain this weekend Lisbon"). It searches by words and, when search by meaning is on, by meaning; you get the best ${FIND_K} (k for more or fewer). If none fits, do the work yourself.`,
      'Of those, the ones the user pinned to the top of their Apps page come first (as they pinned them), then the ones they used lately (newest first), each marked so, then the others, best first: when a pinned or recent one does the job as well, run that one.',
    ].join(' '),
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What the user wants, in a few words.' },
        k: { type: 'number', description: `How many to get (1 to ${FIND_MAX}; ${FIND_K} unless set).` },
      },
      required: ['query'],
    },
    async run(args) {
      const list = usableApps(db);
      const query = String(args.query ?? '').trim();
      if (!query) return { text: 'Give query: what the user wants, in a few words.', isError: true };
      const want = Math.max(1, Math.min(FIND_MAX, Math.round(Number(args.k)) || FIND_K));
      const { found, matched } = await findApps(db, list, query, want);
      if (!found.length) return 'The user has no apps agents can run.';
      // The best fits, those the user pinned first, then those they used lately; nothing matched: all of theirs so.
      const theirs = theirsFirst(db, matched ? found.map((f) => f.u) : byUse(db, list), (u) => u.app);
      const shown = theirs.list.slice(0, want);
      const lines = shown.map((u) => appLine(u, true, theirs.pinned.has(u.app) ? ['pinned'] : theirs.used.has(u.app) ? ['used lately'] : []));
      const head = matched
        ? `The apps that may do it (${shown.length} of ${list.length}; ? marks a question an app can do without): those the user pinned first, then those they used lately, then the others, best first. Run the one that fits with use_app; if none does, do the work yourself.`
        : `No app's words or meaning matched “${query}”. The user's apps, those they pinned first, then the ones run lately (${shown.length} of ${list.length}): run one with use_app only if it does what they asked; otherwise do the work yourself.`;
      return [head, ...lines].join('\n');
    },
  };
}

export function useAppTool(ctx: RunCtx): RunTool | null {
  const { db } = ctx.deps;
  const list = usableApps(db);
  if (!list.length) return null;
  const many = list.length > NAMED;
  return {
    name: 'use_app',
    description: [
      "Runs one of the user's apps for them, here in the conversation: use it when they ask for what one of their apps does, instead of doing that work yourself.",
      'Give app and inputs, the answers to its form: only what the user said or clearly meant (dates as YYYY-MM-DD, numbers, true or false for yes/no, a choice word for word, a file by its path). Leave out what they did not say: the user fills in what the app needs on its card here, and may leave its optional questions empty. Where the app accepts alternative sources, such as a paper reference or an uploaded PDF, supply whichever the user gave. Questions about them that they keep in About you (their units, currency, country, diet…) are filled in from it when you leave them out. ask: true shows the card even when nothing it needs is missing, to let them add the optional details.',
      'Give language: the language the user writes to you in, as a tag (el, de, ja…), so the app answers in it.',
      'Unless the user chose to always run that app, its card first asks them whether to run it, showing what it does. If they say no, do the job another way (or ask them in words); do not call it again for the same request.',
      'It runs once they have, and its answer shows in the conversation as the app shows it. The call waits for that answer (wait, in seconds: 300 unless set); a longer run comes back still running, and its answer comes to you as a message when it ends. Then reply in a sentence or two: the user sees the answer itself in its card, which shows under your reply (below it, not above).',
      'If an app’s answer turns out not to fit what the user asked and you answer yourself instead, call use_app with run (the run’s id) and remove: true: its card leaves the conversation, so it shows one answer, not two. The run stays in the app’s history.',
      'When the user asks to change what an app gave here (another order, shorter or warmer, one thing swapped for another, a column more), call use_app with run (the run’s id) and change (what they want, in their words): the app’s own agent changes its answer, its card moves under your reply with the new answer, and the call waits for it as for a run. Use it for a change to that answer, not for a new question (another place, other dates): that is a new run.',
      many
        ? `The user has ${list.length} apps: find the one to run with find_apps, which gives each one's name to use here and what its form asks.`
        : `The apps (? marks a question it can do without):\n${list.map((u) => appLine(u, true)).join('\n')}`,
    ].join('\n\n'),
    inputSchema: {
      type: 'object',
      properties: {
        app: { type: 'string', ...(many ? {} : { enum: list.map((u) => u.ref) }), description: many ? 'Which app, by the name find_apps gives it (in quotes there).' : 'Which app, as listed.' },
        inputs: { type: 'object', description: 'The answers to its form that the user gave, by the names listed.' },
        ask: { type: 'boolean', description: 'Show its card even when nothing it needs is missing.' },
        language: { type: 'string', description: 'The language the user writes to you in, as a tag: el, de, ja, en…' },
        wait: { type: 'number', description: 'Most seconds to wait for its answer (1 to 540; 300 unless set).' },
        run: { type: 'string', description: 'A run started here before that was still running: waits for its answer. With remove: true, the run whose card to take out.' },
        remove: { type: 'boolean', description: 'With run: takes that run’s card out of this conversation (its answer did not fit and you answer yourself). The run stays in the app’s history.' },
        change: { type: 'string', description: 'With run: a change the user asks of what that run gave (“swap days 2 and 3”, “shorter, and warmer”), sent to the app; its card updates. Not for a new question.' },
      },
    },
    async run(args, c) {
      const started = Date.now();
      const wait = Math.max(1, Math.min(Number(args.wait) || 300, CALL_MS / 1000)) * 1000;
      // Waiting for a run this session started before.
      if (typeof args.run === 'string' && args.run.trim()) {
        const r = getRun(db, args.run.trim());
        if (!r || r.askedBy !== c.key) return { text: 'No run with that id was started from this session.', isError: true };
        if (args.remove === true) {
          const note = notesOf(db, c.key, 'app-run').find((n) => (n.data as { run?: string } | null)?.run === r.id);
          if (note) removeNote(db, note.id);
          return note ? `Removed ${r.appName}'s card; the run stays in the app's history.` : `${r.appName}'s card is not in this conversation (it may be gone already); the run stays in the app's history.`;
        }
        if (typeof args.change === 'string' && args.change.trim()) return changeRun(c, r, args.change.trim(), Math.min(wait, CALL_MS));
        return waitAndSay(c, r.id, wait);
      }
      const now = usableApps(db);
      const u = findApp(now, String(args.app ?? ''));
      if (!u) {
        // Too many to list: the nearest by name, and find_apps for the rest.
        const near = now.length > NAMED ? (await findApps(db, now, String(args.app ?? ''), 8)).found.map((f) => f.u) : now;
        return { text: `There is no app “${String(args.app ?? '')}” for agents to run here. ${now.length > NAMED ? 'Some with names like it' : 'The apps'}: ${near.map((x) => `"${x.ref}" (${x.recipe.name})`).join(', ') || 'none'}.${now.length > NAMED ? ' find_apps finds the others.' : ''}`, isError: true };
      }
      // A program that is not signed in: said before the card asks the user anything.
      const asked = { app: u.app, recipe: u.recipe, source: 'session' as const };
      await lookAgain(db, asked);
      const { recipe: settled, why } = settle(db, asked);
      if (why) return { text: `${u.recipe.name} could not start: ${why}`, isError: true };
      const raw = args.inputs && typeof args.inputs === 'object' && !Array.isArray(args.inputs) ? (args.inputs as Record<string, unknown>) : {};
      // A plugin it needs that is not on: said before anything is asked.
      const lacking = missingPlugins(db, settled);
      if (lacking.length) return { text: `${u.recipe.name} could not start: ${pluginsError(lacking)} Tell the user: the app's page (${pageOf(u)}) says it too, with a button to add or turn on a plugin.`, isError: true };
      let got = intake(u.recipe.fields, raw, c.cwd);
      const projects = projectAnswers(db, u.recipe.fields, got.values);
      // What the questions it left out start from: About you, the user's last answers.
      const given = (f: AppField) => got.values[f.id] !== undefined || !!got.files[f.id];
      const starts = Object.fromEntries(Object.entries(startsFor(db, u.recipe.fields, u.app)).filter(([id]) => !given(u.recipe.fields.find((f) => f.id === id)!)));
      const withStarts = { ...starts, ...got.values };
      // What it needs and lacks (or the user may add to, when asked): the app's card.
      // Asked first unless the user chose to always run it, or a scheduled task runs in this session (the user set it up and nobody is there to answer).
      const approve = !allowedApps(db).includes(u.app) && !inTaskRun(db, c.key);
      if (approve || projects.unknown || appIssues(u.app, checkInputs(u.recipe.fields, withStarts).values).length || u.recipe.fields.some((f) => !fine(f, withStarts, got.files)) || args.ask === true || missingSecrets(db, u.recipe).length) {
        const a = await askUser(c, u, got, raw, CALL_MS - 60_000, approve, starts);
        if ('why' in a) {
          if (a.why === 'declined' && approve) return `The user chose not to run ${u.recipe.name}. Don't run it again for this request: do what they asked another way, or ask them in words.`;
          if (a.why === 'declined') return `The user closed ${u.recipe.name}'s card without running it. Ask in words if you still need it, or go on without it.`;
          if (a.why === 'timeout') return { text: `The user did not fill in ${u.recipe.name}'s card in time, so it was withdrawn. Ask for what it needs in your reply instead.`, isError: true };
          return { text: `Nobody can fill in ${u.recipe.name}'s card now (this session is not running in the app): ask for what it needs in your reply instead.`, isError: true };
        }
        got = { ...got, values: a.values, files: a.files, unread: [] };
      }
      let r: RunRecord;
      try {
        if (u.own) {
          const a = getApp(db, u.app);
          if (!a) return { text: 'That app is gone.', isError: true };
          checkDaily(db, a);
        }
        r = startRun({ app: u.app, slug: u.slug, recipe: u.recipe, source: 'session', inputs: got.values, ...(Object.keys(got.files).length ? { files: got.files } : {}), askedBy: c.key, ...(typeof args.language === 'string' ? { lang: args.language } : {}) });
      } catch (e) {
        return { text: `${u.recipe.name} could not start: ${(e as Error).message}`, isError: true };
      }
      addNote(db, { key: c.key, kind: 'app-run', anchor: await turnAnchor(c.deps, c.key), data: { run: r.id, app: u.app, name: u.recipe.name, icon: u.recipe.icon, color: u.recipe.color } });
      const extra = got.unknown.length ? `\n(Its form has no ${got.unknown.map((k) => `“${k}”`).join(', ')}: left out.)` : '';
      return (await waitAndSay(c, r.id, Math.min(wait, CALL_MS - (Date.now() - started)))) + extra;
    },
  };
}
