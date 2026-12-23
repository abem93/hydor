// Apps: reusable tasks with a form, run from a gallery, the API, MCP or a public page. People see them
// as Templates. One agent does an app's task, or the app follows steps (flow.ts), keeps data between
// runs (data.ts) and, when it remembers, a memory of its own; an app travels as one file (package.ts).
//
//   /api/apps…                 the gallery (with the apps pinned to its top and those used lately), apps and
//                              their runs (and follow-ups to them), keys, runs over CSV rows, the data apps
//                              keep, installing from a file (signed in)
//   POST /api/apps/:slug/run   a program runs an app with its API key (Authorization: Bearer napp_…),
//                              waiting up to `wait` seconds: {status, result, reply, session, steps}
//   /a-api/:slug…              the public page's form and the visitor's own runs (public.ts)
//   submit_result              on each app run's own MCP server: the answer fields, checked
//   app_data                   on an app run's own MCP server: the records the app keeps
//   use_app                    on every other session's: the user's apps an agent may run for them (use.ts)
import fs from 'node:fs';
import path from 'node:path';
import type { FastifyRequest } from 'fastify';
import type { AppDef, AppRecipe, AppTemplate } from '../../shared/apps.ts';
import { answerSchema, APP_COLORS, APP_ICONS, checkAnswer, cleanRecipe, isActive, madeForSessions, PUBLIC_WEB_TOOLS, questionLine, setProgramDefault, toCsv } from '../../shared/apps.ts';
import { cardFieldProblems } from '../../shared/app-cards.ts';
import { checkFlow, cleanData, cleanExamples, cleanFlow, cleanFlows, cleanRequires, allSteps, DATA_LIMITS, STEP_ONLY_TOOLS, STEP_TOOLS } from '../../shared/app-manifest.ts';
import { cleanSecrets } from '../../shared/app-secrets.ts';
import { keyUses } from '../connections/cards.ts';
import { checkUi, cleanUi, pagesFor, type AppUi } from '../../shared/app-ui.ts';
import { ASSET_NAME, MEDIA_LIMITS, type AppAsset } from '../../shared/app-media.ts';
import { secretsLine } from '../../shared/app-secrets.ts';
import { builderTools } from './builder.ts';
import { initAppEdits, noteUserEdit, takeAppEdits } from './edits.ts';
import { spaceById } from '../spaces/index.ts';
import { readSourceFolder } from '../documents/folder.ts';
import { isInternal } from '../internal.ts';
import { checkRun, tryExamples } from './examples.ts';
import type { AgentModel } from '../../shared/types.ts';
import { HttpError } from '../auth.ts';
import { config } from '../config.ts';
import { runTools } from '../features/registry.ts';
import type { Deps, Feature, RunCtx, RunTool } from '../features/types.ts';
import type { AppRunEnd } from '../scheduler.ts';
import { AGENT_FILE } from '../models/config.ts';
import { noteUserMessage } from '../updates.ts';
import { checkDaily } from './api.ts';
import { answerRun } from './keyrun.ts';
import { keyRoutes, signedInPerson } from './keyroutes.ts';
import { batchCsv, MAX_ROWS, startBatch, startBatches, stopBatch } from './batch.ts';
import { addRecord, clearData, collectionsOf, dataOp, embedSoon, ensureDataTables, findRecords, removeRecords, searchRecords, updateRecords } from './data.ts';
import { ensureEnv, envLine, envOf, envVars } from './env.ts';
import { isFunctionTool, openAppOf, runFunctions } from './appfns.ts';
import { askOf, dataChanged, flowRunner, goOn, stepsOf } from './flow.ts';
import { installPackage, MAX_PACKAGE, packageJson, packageOf, previewOf, readPackage, zipPackage, type Catalog } from './package.ts';
import { changeScreen, makeScreen, removeScreen, removeScreens, screenHtml, screensOf } from './screens.ts';
import { draftFromSession } from './draft.ts';
import { publicRoutes } from './public.ts';
import { PUBLIC_RUN_ENV } from './publicRun.ts';
import { adviceOf } from './advice.ts';
import { defaultFolder, folderOf, folderSaved, initFolders, linkFolder, unlinkFolder, unwatch } from './folder.ts';
import { appSchema } from './schema.ts';
import { appChanged, askRun, onAppSaved, finish, followUpsOf, formOf, isFlowRun, markOf, noteAgentRun, noteChanged, onFinished, progressOf, runFolder, runInstructions, runOfCtx, saveResult, setDeps, startRun, startRuns, stopRun, uploadsDir, useFlows, waitFor, whyNoAsks, WORK_DIR } from './runs.ts';
import {
  createKey,
  dayStart,
  deleteApp,
  deleteRun,
  deleteRuns,
  ensureTables,
  examplesByVersion,
  getApp,
  getBatch,
  getRun,
  getVersion,
  getView,
  lastExampleRuns,
  listApps,
  listBatches,
  listKeys,
  listRuns,
  listVersions,
  revokeKey,
  runView,
  saveApp,
  setView,
  setAppFlags,
  updateRun,
  usageSince,
  type RunRecord,
} from './store.ts';
import { templateById } from './templates.ts';
import { cleanPick, isRunWith, pickOver, picksSomething, RUN_WITH, type AppPick, type SentPick } from '../../shared/app-run-with.ts';
import { isProgram, programUsable } from '../../shared/programs.ts';
import { defaultProgramNow, programRefusal, programStatus } from '../agents/programs.ts';
import { keepPick, lookAgain, readyPick, runsWithView, runWithSetting, setRunWith } from './runwith.ts';
import { agentsMay, builtinsOf, isInstalled, setAgents, setInstalled } from './builtins.ts';
import { allowApp, allowedApps } from './allowed.ts';
import { aboutMe, changeAboutMe, forgetAnswers, startsFor } from './me.ts';
import { FROM_FIELDS, fromField } from '../../shared/app-me.ts';
import { appHint, findAppsTool, tellAsker, usableApps, useAppTool, useNote } from './use.ts';
import { sessionExtra } from '../sessionExtra.ts';
import { setModelsHere } from './models.ts';
import { closeAllPluginServers, pluginNeeds } from './plugins.ts';
import { hasMedia, mediaRoutes, putAsset, takeInAnswer } from './media.ts';
import { missingSecrets, saveAppSecrets, secretsOf } from './secrets.ts';
import { dropDaily, homeOf, saveHome } from './home.ts';
import { pinsOf, recentApps, setPins, suggestedApps, unpin, useCounts } from './pins.ts';
import { WORK_LOG } from './worklog.ts';

/** The largest request that installs an app: its file, as base64. */
const INSTALL_BODY = Math.ceil(MAX_PACKAGE * 1.37) + (1 << 20);

/** An app by id or address, or a template run as it is ("tpl:<id>"). */
function recipeOf(db: Deps['db'], id: string): { app: AppDef | null; template: AppTemplate | null } {
  if (id.startsWith('tpl:')) {
    const template = templateById(id.slice(4));
    if (!template) throw new HttpError(404, 'No such app');
    return { app: null, template };
  }
  const app = getApp(db, id);
  if (!app) throw new HttpError(404, 'No such app');
  return { app, template: null };
}

/** A ready-made app by its id ("tpl:<id>", or the id alone). */
function builtinOf(id: string): AppTemplate {
  const t = templateById(id.startsWith('tpl:') ? id.slice(4) : id);
  if (!t) throw new HttpError(404, 'No such ready-made app');
  return t;
}

/** A ready-made app that was uninstalled does not run until it is installed again. */
function installedOr409(db: Deps['db'], t: AppTemplate | null) {
  if (t && !isInstalled(db, t.id)) throw new HttpError(409, `${t.name} is not installed: install it again on the Apps page`);
}

/**
 * The view a run's answer shows in: what a test tried; for other runs of the main flow, its app's (or ready-made
 * app's) view as it is now, so a better view shows earlier answers too. Runs of other flows, steps and
 * conversations show their plain answer.
 */
function viewOfRun(db: Deps['db'], r: RunRecord): AppUi | null {
  if (r.flow || r.source === 'step' || r.source === 'chat') return null;
  let ui: AppUi | undefined;
  if (r.source === 'test' || r.app === 'test') ui = r.recipe.ui;
  else if (r.app.startsWith('tpl:')) ui = templateById(r.app.slice(4))?.ui ?? r.recipe.ui;
  else {
    const a = getApp(db, r.app);
    ui = a ? a.ui : r.recipe.ui;
  }
  return ui && pagesFor(ui, 'run').length ? ui : null;
}

/** Custom's models, for the public page's runs. */
function customModels(): { id: string; label: string; provider: string }[] {
  try {
    return (JSON.parse(fs.readFileSync(AGENT_FILE, 'utf8')).models ?? []).map((m: AgentModel) => ({ id: m.id, label: m.label, provider: m.provider }));
  } catch {
    return [];
  }
}

/**
 * What is wrong with a recipe as sent (errors: it cannot be saved or run) and what may surprise
 * (warnings): its task or steps, its flow's values and rules, what it keeps, the templates it calls.
 */
export function problemsOf(db: Deps['db'], raw: any): { recipe: AppRecipe; errors: string[]; warnings: string[] } {
  const src = raw && typeof raw === 'object' ? raw : {};
  const recipe = cleanRecipe(src);
  const errors = [...cardFieldProblems(src.answer), ...cleanFlow(src.flow).errors, ...cleanFlows(src.flows).errors, ...cleanData(src.data).errors, ...cleanRequires(src.requires).errors, ...cleanSecrets(src.secrets).errors, ...cleanExamples(src.examples).errors, ...cleanUi(src.ui).errors];
  // Its files are kept here already (app_save's assets, or a page's upload, keeps a new one).
  for (const [name, a] of Object.entries(recipe.assets ?? {})) if (!hasMedia(db, a.sha)) errors.push(`Its file “${name}” is not kept here: add it again (assets)`);
  if (!recipe.prompt.trim() && !recipe.flow) errors.push('Write the prompt: it is what the agent is asked to do');
  for (const f of recipe.fields) if (f.type === 'choice' && !f.options?.length) errors.push(`${f.label}: give the choices`);
  // What a question starts from: a field of About you that is there, or the last answer; never for a file.
  for (const x of Array.isArray(src.fields) ? src.fields : []) {
    if (!x || typeof x !== 'object') continue;
    const name = String(x.label || x.id || 'A question');
    if (x.from !== undefined && x.from !== null && x.from !== '' && !fromField(x.from)) errors.push(`${name}: from names a field of About you: ${FROM_FIELDS.map((f) => `me.${f.id}`).join(', ')}`);
    if (x.type === 'file' && (x.from || x.remember)) errors.push(`${name}: a file question starts empty (no from or remember)`);
    else if (x.type === 'project' && x.from) errors.push(`${name}: About you has no project (remember: true starts it from the last answer)`);
    else if (fromField(x.from) && x.remember === true) errors.push(`${name}: from or remember, not both`);
  }
  const checked = checkFlow(recipe);
  errors.push(...checked.errors);
  const warnings = [...checked.warnings];
  // An icon or a colour it does not have is no mistake (it shows its usual one), but an agent that named it should hear
  // which there are: the App builder gave a sketch the icon "waves" and learned of it only from the card.
  const named = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 30) : '');
  if (named(src.icon) && !(APP_ICONS as readonly string[]).includes(named(src.icon))) warnings.push(`It has no icon “${named(src.icon)}”, so it shows “${recipe.icon}”: its icons are ${APP_ICONS.join(', ')}`);
  if (named(src.color) && !(named(src.color) in APP_COLORS)) warnings.push(`It has no colour “${named(src.color)}”, so it shows “${recipe.color}”: its colours are ${Object.keys(APP_COLORS).join(', ')}`);
  // Its view, against what its answer gives, its form asks, its flows and what it keeps.
  const viewed = checkUi(recipe);
  errors.push(...viewed.errors);
  warnings.push(...viewed.warnings);
  for (const f of [recipe.flow, ...Object.values(recipe.flows ?? {})]) for (const s of f ? allSteps(f.steps) : []) if (s.do === 'app' && !getApp(db, s.app)) warnings.push(`Step “${s.id}” calls the app “${s.app}”, which is not here`);
  // The plugins it needs that are not on here: it saves, but does not run until they are.
  for (const p of pluginNeeds(db, recipe)) if (p.state !== 'on') warnings.push(`It needs the ${p.title} plugin, which ${p.problem}: it does not run until then. ${p.fix}`);
  return { recipe, errors: [...new Set(errors)], warnings };
}

/** The app's settings from the builder: a recipe, and whether other agents and the public get it. */
function saveInput(db: Deps['db'], b: any, prev?: AppDef) {
  const sent = b?.recipe ?? b;
  // A change that names no program keeps the app's own.
  const { recipe, errors, warnings } = problemsOf(db, prev && sent && typeof sent === 'object' && sent.agent === undefined ? { ...sent, agent: prev.agent, acpAgent: prev.acpAgent } : sent);
  if (errors.length) throw new HttpError(400, errors.length === 1 ? errors[0] : `Fix these first: ${errors.join('; ')}`);
  const pub = b?.public && typeof b.public === 'object' ? b.public : undefined;
  if (pub?.on && !(pub.model ?? prev?.public.model)) throw new HttpError(400, 'Pick the model public runs use (one of Custom’s)');
  if (pub?.model && !customModels().some((m) => m.id === pub.model)) throw new HttpError(400, 'That model is not one of Custom’s: add it in Settings → Models');
  return { recipe, warnings, mcp: typeof b?.mcp === 'boolean' ? b.mcp : undefined, agents: typeof b?.agents === 'boolean' ? b.agents : undefined, public: pub, slug: typeof b?.slug === 'string' ? b.slug : undefined, template: typeof b?.template === 'string' ? b.template : undefined, why: typeof b?.why === 'string' ? b.why.slice(0, 300) : undefined };
}

/** A rough cost for a number of runs: from the app's own runs, else from the model's price. */
function estimate(db: Deps['db'], appId: string, recipe: AppRecipe, rows: number) {
  const costs = listRuns(db, { app: appId, status: ['done'], limit: 30 })
    .map((r) => r.costUsd)
    .filter((c): c is number => typeof c === 'number');
  let perRun: number | null = null;
  let basis: 'runs' | 'none' = 'none';
  if (costs.length) {
    const sorted = [...costs].sort((a, b) => a - b);
    perRun = sorted[Math.floor(sorted.length / 2)];
    basis = 'runs';
  }
  const cap = recipe.limits.capUsd;
  return { rows, perRun, basis, total: perRun === null ? null : perRun * rows, cap: cap ?? null, most: cap ? cap * rows : null, from: costs.length };
}

/** A run's end as the scheduled task that started it keeps it: how it went, and one line of what it gave back. */
function taskEnd(r: RunRecord): AppRunEnd {
  const first = r.recipe.answer.map((f) => r.result?.[f.id]).find((v) => (typeof v === 'string' ? v.trim() : typeof v === 'number' || typeof v === 'boolean'));
  const summary = r.status === 'done' ? (first !== undefined ? String(first) : (r.reply ?? '')) : (r.error ?? (r.status === 'stopped' ? 'Stopped' : 'It did not finish'));
  return { status: r.status === 'done' ? 'done' : r.status === 'stopped' ? 'stopped' : 'failed', summary, ...(r.costUsd !== undefined ? { costUsd: r.costUsd } : {}), url: `/apps/runs/${encodeURIComponent(r.id)}` };
}

/** A tool's inputs as the steps editor shows them: each name, its kind, whether it is needed, and its first sentence. */
function inputsOf(schema: Record<string, unknown>): { name: string; type?: string; required?: true; description?: string }[] {
  const props = (schema.properties ?? {}) as Record<string, { type?: unknown; description?: unknown }>;
  const needed = Array.isArray(schema.required) ? schema.required : [];
  return Object.entries(props).map(([name, p]) => ({
    name,
    ...(typeof p?.type === 'string' ? { type: p.type } : {}),
    ...(needed.includes(name) ? { required: true as const } : {}),
    ...(typeof p?.description === 'string' && p.description ? { description: p.description.split(/(?<=\.)\s/)[0].slice(0, 160) } : {}),
  }));
}

function routes(d: Deps) {
  // Whoever removes a key of the vault hears which apps need it.
  keyUses.set('apps', (name) => listApps(d.db).filter((a) => a.secrets?.some((s) => s.name === name)).map((a) => ({ kind: 'app' as const, id: a.id, name: a.name })));
  const { app, db, sessions } = d;
  // The models apps need from a provider are read from (and added to) Settings → Models.
  setModelsHere(d.models ?? null);
  // A recipe that names no program (a new app) runs with the first one signed in here.
  setProgramDefault(defaultProgramNow);
  ensureTables(db);
  ensureDataTables(db);
  // The pictures, videos and files apps show, at addresses a view's frame (and a public page) can reach.
  mediaRoutes(app, db);
  initAppEdits(db);
  // Templates with a folder of files keep in step with it: a change there is a version, a save here writes it.
  initFolders({
    db,
    check: (raw) => problemsOf(db, raw),
    changed: (a) => appChanged(a, 'folder'),
    told: (id, error) => d.broadcast({ t: 'feature', id: 'apps', data: { folder: { id, error: error ?? null } } }),
  });
  onAppSaved((id, by) => {
    const a = by === 'folder' ? null : getApp(db, id);
    if (a) folderSaved(db, a);
  });
  // Records kept before search by meaning was on (or while it was off) get their vectors when it answers.
  embedSoon(db, 20_000);
  setDeps(d);
  useFlows(flowRunner);
  // Scheduled tasks run templates too (Settings → Tasks): started here, and told when the run ends.
  d.scheduler?.useApps({
    id: (idOrSlug) => (idOrSlug.startsWith('tpl:') ? (templateById(idOrSlug.slice(4)) ? idOrSlug : undefined) : getApp(db, idOrSlug)?.id),
    name: (id) => (id.startsWith('tpl:') ? templateById(id.slice(4))?.name : getApp(db, id)?.name),
    start: async ({ app: id, inputs, test, outside, onStart }) => {
      // A ready-made app ("tpl:<id>"), as it is: Explore's Update automatically.
      if (id.startsWith('tpl:')) {
        const t = templateById(id.slice(4));
        if (!t) throw new HttpError(404, 'Its app is gone');
        installedOr409(db, t);
        await lookAgain(db, { app: id, recipe: t, source: 'task' });
        const r = startRun({ app: id, slug: t.id, recipe: t, source: 'task', inputs, outside, onStart });
        return { id: r.id, ...(r.key ? { key: r.key } : {}) };
      }
      const a = getApp(db, id);
      if (!a) throw new HttpError(404, 'Its app is gone');
      await lookAgain(db, { app: a.id, recipe: a, source: 'task' });
      if (!test) checkDaily(db, a);
      const r = startRun({ app: a.id, slug: a.slug, recipe: a, source: 'task', inputs, outside, onStart });
      return { id: r.id, ...(r.key ? { key: r.key } : {}) };
    },
    ended: (id) => {
      const r = getRun(db, id);
      return !r ? undefined : isActive(r.status) ? null : taskEnd(r);
    },
  });
  onFinished((r) => {
    if (r.source === 'task') d.scheduler?.appRunEnded(r.id, taskEnd(r));
    // A run an agent started in a session, ended after its call stopped waiting: the session hears of it.
    if (r.askedBy) void tellAsker(d, r).catch(() => {});
    // A run that tried an example: how its checks went.
    const checks = checkRun(db, r);
    if (checks) {
      updateRun(db, r.id, { checks });
      noteChanged(r.id);
    }
  });
  const link = (key: string) => `${d.publicBase()}/s/${encodeURIComponent(key)}`;
  /** The vault changed: its pages (Keys) hear of it. */
  const keysChanged = () => d.broadcast({ t: 'feature', id: 'connections', data: { changed: 'secrets' } });
  const P = (req: FastifyRequest) => req.params as Record<string, string>;

  // ---- the gallery and apps ----

  /** A day's usage as its pages show it: its runs, not its conversations (which count toward its limit all the same). */
  const usageShown = (id: string, since: number) => {
    const u = usageSince(db, id, since);
    return { ...u, runs: u.runs - usageSince(db, id, since, 'chat').runs };
  };

  app.get('/api/apps', async () => {
    const today = dayStart();
    // When each last ran (its runs, not its steps' or its conversations), and how often it ran all told (the page's Most used).
    const last = new Map((db.prepare("select app_id as id, max(created_at) as at from app_runs where source not in ('step', 'chat') group by app_id").all() as { id: string; at: number }[]).map((r) => [r.id, r.at]));
    const uses = useCounts(db);
    // A key it cannot run without that the vault does not have yet: its card says so (a mark that never keeps the page from loading).
    // The plugins it needs that are not on: its card names them.
    const keyed = (r: AppRecipe) => {
      let out: { needsKey?: true; needsPlugin?: string[] } = {};
      try {
        if (missingSecrets(db, r).length) out = { needsKey: true };
      } catch {}
      try {
        const off = pluginNeeds(db, r).filter((p) => p.state !== 'on');
        if (off.length) out.needsPlugin = off.map((p) => p.title);
      } catch {}
      return out;
    };
    const apps = listApps(db).map((a) => ({ ...a, usage: usageShown(a.id, today), ...(last.get(a.id) ? { lastRunAt: last.get(a.id) } : {}), ...(uses.get(a.id) ? { uses: uses.get(a.id) } : {}), ...keyed(a) }));
    // Not those of an app that opens on its own page (Explore): its page shows its latest, and its daily runs would crowd the rest out.
    const recent = listRuns(db, { limit: 30 })
      .filter((r) => r.source !== 'batch' && r.source !== 'public' && !pagesFor(r.recipe.ui, 'app').length)
      .slice(0, 6)
      .map(runView);
    // The ready-made apps, each installed or not, whether agents may run it, and when it last ran.
    const templates = builtinsOf(db).map((t) => ({ ...t, ...(last.get(`tpl:${t.id}`) ? { lastRunAt: last.get(`tpl:${t.id}`) } : {}), ...keyed(t) }));
    // At the top of the page: the apps pinned there, and the ones you ran lately (each once, with its latest run).
    return { apps, templates, recent, pins: pinsOf(db), used: recentApps(db) };
  });

  // The form needs only totals. Resolve the project here, never a path from the browser.
  app.get('/api/apps/podcast-sources', async (req) => {
    const { project } = req.query as { project?: string };
    const space = typeof project === 'string' && spaceById(db, project);
    if (!space || !space.folder || space.members) throw new HttpError(404, 'Choose a project with a folder.');
    const { files, characters } = await readSourceFolder(path.join(space.folder, 'podcast'), undefined, 'preview');
    return { files, characters };
  });

  /** The apps the start page suggests under its empty message box: those you run most, else ready-made ones that suit anyone. */
  app.get('/api/apps/suggested', async (req) => {
    const n = Math.round(Number((req.query as { n?: string }).n));
    return { apps: suggestedApps(db, Number.isFinite(n) && n >= 1 ? Math.min(n, 6) : 2) };
  });

  /** The apps pinned to the top of the Apps page, in their order: yours by id, ready-made ones as "tpl:<id>". */
  // About you: the record apps start their questions from and steps read ({{me.units}}), as set and with what is not set worked out.
  app.get('/api/apps/me', async () => aboutMe(db));
  /** A change to it: only the fields given; null or empty clears one. */
  app.put('/api/apps/me', async (req) => {
    const b = req.body;
    if (!b || typeof b !== 'object' || Array.isArray(b)) throw new HttpError(400, 'Send the fields to change, as { "units": "metric" }');
    return changeAboutMe(db, b);
  });

  // ---- which program runs the ready-made apps ----

  /** Settings → Apps → "Ready-made apps run with": its value, whether each choice is usable, and what Automatic takes now. */
  const runWithShown = async () => {
    const status = await programStatus();
    return {
      value: runWithSetting(db),
      options: RUN_WITH.map((o) => ({ ...o, usable: o.value === 'auto' || o.value === 'custom' || programUsable(status, o.value) })),
      automatic: defaultProgramNow().agent,
    };
  };
  app.get('/api/apps/run-with', async () => runWithShown());
  app.put('/api/apps/run-with', async (req) => {
    const value = (req.body as { value?: unknown } | undefined)?.value;
    if (!isRunWith(value)) throw new HttpError(400, `value: ${RUN_WITH.map((o) => o.value).join(', ')}`);
    const why = isProgram(value) && value !== runWithSetting(db) ? await programRefusal(value) : null;
    if (why) throw new HttpError(409, why);
    setRunWith(db, value);
    d.broadcast({ t: 'feature', id: 'apps', data: { runWith: value } });
    return runWithShown();
  });

  /** The choice kept for a ready-made app: its program, model, effort and mode, for every run of it that picks nothing itself. */
  const ready = (id: string): AppTemplate => {
    if (!id.startsWith('tpl:')) throw new HttpError(400, 'Only a ready-made app (tpl:<id>) keeps a choice: an app of your own saves its program in its recipe');
    return builtinOf(id);
  };
  app.put('/api/apps/:id/run-with', async (req) => {
    const t = ready((req.params as { id: string }).id);
    const b = (req.body ?? {}) as SentPick;
    if (b.agent !== 'claude' && b.agent !== 'codex' && b.agent !== 'acp') throw new HttpError(400, 'agent: claude, codex or acp (with acpAgent; "console" is Custom)');
    await programStatus();
    const pick: AppPick = cleanPick(pickOver(t, readyPick(db, t).pick, b))!;
    const why = await programRefusal(pick.agent);
    if (why) throw new HttpError(409, why);
    keepPick(db, t.id, pick);
    d.broadcast({ t: 'feature', id: 'apps', data: { runWith: `tpl:${t.id}` } });
    return { runsWith: runsWithView(db, t) };
  });
  app.delete('/api/apps/:id/run-with', async (req) => {
    const t = ready((req.params as { id: string }).id);
    keepPick(db, t.id, null);
    d.broadcast({ t: 'feature', id: 'apps', data: { runWith: `tpl:${t.id}` } });
    await programStatus();
    return { runsWith: runsWithView(db, t) };
  });

  app.get('/api/apps/pins', async () => ({ ids: pinsOf(db) }));

  /** Pins these apps to the top of the Apps page, in this order, in place of those pinned before (every device shows the same). */
  app.put('/api/apps/pins', async (req) => {
    const ids = setPins(db, (req.body as { ids?: unknown } | undefined)?.ids);
    d.broadcast({ t: 'feature', id: 'apps', data: { pins: ids } });
    return { ids };
  });
  /** An app gone, or uninstalled, leaves the pins: the pages hear of it. */
  const unpinned = (id: string) => unpin(db, id) && d.broadcast({ t: 'feature', id: 'apps', data: { pins: pinsOf(db) } });

  /** The apps agents run for you without asking first (Settings → Apps), and the other apps they may run, to add one. */
  const allowedView = () => {
    const ok = new Set(allowedApps(db));
    const ref = (u: ReturnType<typeof usableApps>[number]) => ({ id: u.app, name: u.recipe.name, icon: u.recipe.icon, color: u.recipe.color, own: u.own });
    const usable = usableApps(db);
    return { apps: usable.filter((u) => ok.has(u.app)).map(ref), others: usable.filter((u) => !ok.has(u.app)).map(ref) };
  };
  app.get('/api/apps/allowed', async () => allowedView());

  /** Allows an app to run without asking (allowed: true; it must be one agents can run) or asks again before it runs (false). */
  app.put('/api/apps/allowed/:id', async (req) => {
    const id = (req.params as { id: string }).id;
    const on = (req.body as { allowed?: unknown } | undefined)?.allowed;
    if (typeof on !== 'boolean') throw new HttpError(400, 'allowed: true or false');
    if (on && !usableApps(db).some((u) => u.app === id)) throw new HttpError(404, 'No such app agents can run');
    allowApp(db, id, on);
    return allowedView();
  });

  /** The tools of the app's own MCP server an app may allow (from every capability), for the builder. */
  app.get('/api/apps/tools', async () => {
    const ctx: RunCtx = { runId: 'apps-tools', key: 'acp:apps-tools-list', agent: 'acp', acpAgent: 'console', cwd: config.home, deps: d, step: true };
    const seen = new Set<string>();
    const tools = runTools(ctx)
      .filter((t) => t.name !== 'submit_result' && !seen.has(t.name) && seen.add(t.name))
      .map((t) => ({
        name: t.name,
        description: t.description.split(/(?<=\.)\s/)[0].slice(0, 200),
        web: PUBLIC_WEB_TOOLS.includes(t.name),
        ...(STEP_TOOLS.includes(t.name) ? { step: true, inputs: inputsOf(t.inputSchema) } : {}),
        // A tool only steps have: not one to allow an app's agents.
        ...(STEP_ONLY_TOOLS.includes(t.name) ? { stepOnly: true } : {}),
      }));
    return { tools };
  });

  app.get('/api/apps/models', async () => ({ models: customModels() }));

  app.post('/api/apps/draft', async (req) => {
    const b = (req.body ?? {}) as { key?: string; turn?: unknown };
    const key = String(b.key ?? '');
    if (!/^(claude|codex|acp):[A-Za-z0-9._-]{4,80}$/.test(key)) throw new HttpError(400, 'Bad session key');
    // The reply to draft from, by its place in the session (Do this again… under it); none: the latest.
    const turn = b.turn === undefined || b.turn === null || b.turn === '' ? undefined : Number(b.turn);
    if (turn !== undefined && !(Number.isInteger(turn) && turn >= 0)) throw new HttpError(400, 'Bad turn');
    return draftFromSession(d, key, turn);
  });

  // Screens are pages of the template's own, made and removed by their routes: a new template starts without
  // any (a copy makes its own), and saving a recipe keeps the ones it has, so no page of another becomes one.
  app.post('/api/apps', async (req) => {
    const { warnings, ...b } = saveInput(db, req.body);
    return { app: prepare(saveApp(db, { ...b, recipe: { ...b.recipe, screens: undefined }, by: isInternal(req) ? 'agent' : 'you' })), warnings };
  });

  /** A recipe checked without saving it: what must change, and what may surprise. */
  app.post('/api/apps/check', async (req) => {
    const b = (req.body ?? {}) as { recipe?: unknown };
    const { errors, warnings } = problemsOf(db, b.recipe ?? b);
    return { errors, warnings };
  });

  // ---- a template from a file ----

  /** The models Claude Code and Codex offer here, for matching what a template from a file asks for. */
  const catalog: Catalog = async (agent) => {
    try {
      return ((await sessions.catalog?.(agent))?.models ?? []).map((m) => ({ value: m.value, label: m.label }));
    } catch {
      return [];
    }
  };
  app.post('/api/apps/install/check', { bodyLimit: INSTALL_BODY }, async (req) => ({ preview: (await previewOf(db, readPackage((req.body ?? {}) as Record<string, any>), catalog)).preview }));

  app.post('/api/apps/install', { bodyLimit: INSTALL_BODY }, async (req) => {
    const b = (req.body ?? {}) as Record<string, any>;
    const out = await installPackage(db, readPackage(b), { models: b.models && typeof b.models === 'object' ? b.models : undefined, catalog, agents: typeof b.agents === 'boolean' ? b.agents : undefined });
    // The keys given on its card go to the vault (those of the apps that came with it too).
    if (b.secrets && typeof b.secrets === 'object') {
      const made = out.builtin ? [templateById(out.builtin)] : [out.app, ...out.bundled.map((x) => getApp(db, x.slug))];
      const saved = made.filter((x): x is AppDef | AppTemplate => !!x).flatMap((a) => saveAppSecrets(db, a, b.secrets, { allow: Array.isArray(b.allow) ? b.allow : [] }));
      if (saved.length) keysChanged();
    }
    return out;
  });

  app.get('/api/apps/:id', async (req) => {
    const { app: a, template } = recipeOf(db, P(req).id);
    // Its own page in its view: what that page keeps, and the answers it runs with from there (with Update automatically).
    // `latest`: when its latest run of its main flow ended well (the start page's Explore shows a dot for a new one).
    const ownPage = (id: string, r: AppRecipe) => {
      if (!pagesFor(r.ui, 'app').length) return {};
      const latest = listRuns(db, { app: id, limit: 20 }).find((x) => x.status === 'done' && !x.flow && !x.parent && x.source !== 'chat');
      return { view: getView(db, `app:${id}`), home: homeOf(db, d.scheduler, id, r), ...(latest ? { latest: latest.endedAt ?? latest.createdAt } : {}) };
    };
    // What its questions start from (About you, the last answers), for its form.
    const starts = (id: string, r: AppRecipe) => (r.fields.some((f) => f.from || f.remember) ? { starts: startsFor(db, r.fields, id) } : {});
    // The plugins it needs, and how each stands: its page says what is missing and adds or turns it on.
    const needs = (r: AppRecipe) => (r.requires?.plugins?.length ? { plugins: pluginNeeds(db, r) } : {});
    if (template) {
      // How it runs now (the choice kept for it, else the setting), with the sign-ins read.
      await programStatus();
      return { template, installed: isInstalled(db, template.id), agents: agentsMay(db, template.id), secrets: secretsOf(db, template), runsWith: runsWithView(db, template), ...needs(template), ...ownPage(`tpl:${template.id}`, template), ...starts(`tpl:${template.id}`, template) };
    }
    const today = dayStart();
    const own = ownPage(a!.id, a!);
    return { app: a, keys: listKeys(db, a!.id), usage: usageShown(a!.id, today), publicUsage: usageSince(db, a!.id, today, 'public'), workDir: WORK_DIR, env: envOf(a!, a!.slug), secrets: secretsOf(db, a!), ...needs(a!), ...own, ...starts(a!.id, a!) };
  });

  /** One value its own page's view keeps: null removes it. Gives all it keeps now. */
  app.put('/api/apps/:id/view', async (req) => {
    const { app: a, template } = recipeOf(db, P(req).id);
    const owner = template ? `tpl:${template.id}` : a!.id;
    if (!pagesFor((a ?? template)!.ui, 'app').length) throw new HttpError(400, 'Its view has no page of its own');
    const b = (req.body ?? {}) as { name?: unknown; value?: unknown };
    return { view: setView(db, `app:${owner}`, b.name, b.value ?? null) };
  });

  /**
   * An app that opens on its own page: the answers it runs with from there (its settings) and Update automatically (a
   * scheduled task at a time, every day or on some days). Body: { inputs?: { question: answer }, daily?: { on, time:
   * "HH:MM", days: [0–6] | null } }. Gives its settings now.
   */
  app.put('/api/apps/:id/home', async (req) => {
    const { app: a, template } = recipeOf(db, P(req).id);
    const r = (a ?? template)!;
    if (!pagesFor(r.ui, 'app').length) throw new HttpError(400, 'It does not open on a page of its own');
    installedOr409(db, template);
    const home = saveHome(db, d.scheduler, template ? `tpl:${template.id}` : a!.id, r, req.body);
    d.broadcast({ t: 'feature', id: 'apps', data: { home: { app: template ? `tpl:${template.id}` : a!.id } } });
    return { home };
  });

  app.put('/api/apps/:id', async (req) => {
    const prev = getApp(db, P(req).id);
    if (!prev) throw new HttpError(404, 'No such app');
    const { warnings, ...b } = saveInput(db, req.body, prev);
    const saved = prepare(saveApp(db, { ...b, recipe: { ...b.recipe, screens: prev.screens }, id: prev.id, by: isInternal(req) ? 'agent' : 'you' }));
    // A change made in its editor (not an agent's, through the API): the agents that built it hear of it.
    if (!isInternal(req)) noteUserEdit(db, saved.id, saved.name, cleanRecipe(prev), cleanRecipe(saved));
    appChanged(saved, isInternal(req) ? 'agent' : 'user');
    return { app: saved, warnings };
  });

  /** What a template needs on this computer: how its packages stand, and the commands that are missing. */
  app.get('/api/apps/:id/env', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    return { env: envOf(a, a.slug), requires: a.requires ?? null };
  });

  /** Installs a template's packages again (after a failure, or to start afresh). */
  app.post('/api/apps/:id/env', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    void ensureEnv(a, a.slug, { force: true }).catch(() => {});
    return { env: envOf(a, a.slug) };
  });

  app.delete('/api/apps/:id', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    if (a.webapp) throw new HttpError(409, `It is the flows half of the web app “${a.webapp.name}”: unlink it there first (DELETE /api/webapps/${a.webapp.id}/flows).`);
    for (const r of listRuns(db, { app: a.id, status: ['queued', 'starting', 'running', 'waiting'], steps: true })) await stopRun(r.id);
    removeScreens(db, a);
    unwatch(a.id);
    dropDaily(d.scheduler, a.id);
    deleteApp(db, a.id);
    deleteRuns(db, a.id);
    clearData(db, a.id);
    forgetAnswers(db, a.id);
    unpinned(a.id);
    return { ok: true };
  });

  // ---- ready-made apps installed or not, and whether agents in sessions may run an app ----

  /** A ready-made app ("tpl:<id>") installed again: back among your apps, and agents may run it unless you said no. */
  app.post('/api/apps/:id/install', async (req) => {
    const t = builtinOf(P(req).id);
    const b = (req.body ?? {}) as Record<string, unknown>;
    if (b.secrets && saveAppSecrets(db, t, b.secrets, { allow: Array.isArray(b.allow) ? (b.allow as string[]) : [] }).length) keysChanged();
    setInstalled(db, t.id, true);
    return { template: t, installed: true, agents: agentsMay(db, t.id) };
  });

  /** A ready-made app uninstalled: it leaves your apps and agents' tools, and waits under Ready-made apps to be installed again. Its runs stay. */
  app.post('/api/apps/:id/uninstall', async (req) => {
    const t = builtinOf(P(req).id);
    setInstalled(db, t.id, false);
    dropDaily(d.scheduler, `tpl:${t.id}`);
    unpinned(`tpl:${t.id}`);
    return { template: t, installed: false, agents: agentsMay(db, t.id) };
  });

  /** Whether agents in your sessions may run it for you: an app of yours, or a ready-made one ("tpl:<id>"). `made`: whether it is made for that at all. */
  app.put('/api/apps/:id/agents', async (req) => {
    const on = (req.body as { on?: unknown } | undefined)?.on;
    if (typeof on !== 'boolean') throw new HttpError(400, 'on: true or false');
    const id = P(req).id;
    if (id.startsWith('tpl:')) {
      const t = builtinOf(id);
      setAgents(db, t.id, on);
      return { agents: on, made: madeForSessions(t) };
    }
    const a = getApp(db, id);
    if (!a) throw new HttpError(404, 'No such app');
    const saved = setAppFlags(db, a.id, { agents: on })!;
    return { agents: saved.agents, made: madeForSessions(saved) };
  });

  // ---- the keys it needs, and its own files ----

  /** The keys it needs and how the vault has them; values given (by name) are saved there first. `allow`: names of keys the vault has that may now go to its hosts. */
  app.get('/api/apps/:id/secrets', async (req) => {
    const { app: a, template } = recipeOf(db, P(req).id);
    return { secrets: secretsOf(db, (a ?? template)!) };
  });
  app.post('/api/apps/:id/secrets', async (req) => {
    const { app: a, template } = recipeOf(db, P(req).id);
    const b = (req.body ?? {}) as Record<string, unknown>;
    if (saveAppSecrets(db, (a ?? template)!, b.values, { allow: Array.isArray(b.allow) ? (b.allow as string[]) : [] }).length) keysChanged();
    return { secrets: secretsOf(db, (a ?? template)!) };
  });

  /** Keeps a file for an app being edited: its entry for the app's assets, which its editor saves with it (nothing changes until then). */
  app.post('/api/apps/assets', { bodyLimit: Math.ceil(MEDIA_LIMITS.asset * 1.37) + (1 << 20) }, async (req) => {
    const b = (req.body ?? {}) as { name?: unknown; data?: unknown; url?: unknown; caption?: unknown };
    const name = String(b.name ?? '').trim();
    return { name, asset: await putAsset(db, name, typeof b.data === 'string' ? { data: Buffer.from(b.data, 'base64') } : { url: typeof b.url === 'string' ? b.url : undefined }, typeof b.caption === 'string' ? b.caption : undefined) };
  });

  /** Adds one of its files (a picture, a video, a sound, data its view shows as asset:<name>), or replaces the one by that name. */
  app.post('/api/apps/:id/assets', { bodyLimit: Math.ceil(MEDIA_LIMITS.asset * 1.37) + (1 << 20) }, async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    const b = (req.body ?? {}) as { name?: unknown; data?: unknown; url?: unknown; caption?: unknown };
    const name = String(b.name ?? '').trim();
    const assets: Record<string, AppAsset> = { ...(a.assets ?? {}) };
    if (!assets[name] && Object.keys(assets).length >= MEDIA_LIMITS.count) throw new HttpError(400, `An app has at most ${MEDIA_LIMITS.count} files`);
    assets[name] = await putAsset(db, name, typeof b.data === 'string' ? { data: Buffer.from(b.data, 'base64') } : { url: typeof b.url === 'string' ? b.url : undefined }, typeof b.caption === 'string' ? b.caption : undefined);
    if (Object.values(assets).reduce((n, x) => n + x.bytes, 0) > MEDIA_LIMITS.assets) throw new HttpError(413, `An app's files are at most ${MEDIA_LIMITS.assets >> 20} MB together`);
    const saved = saveApp(db, { id: a.id, recipe: { ...a, assets }, by: isInternal(req) ? 'agent' : 'you', why: `Added the file ${name}.` });
    appChanged(saved, isInternal(req) ? 'agent' : 'user');
    return { app: saved };
  });
  app.delete('/api/apps/:id/assets/:name', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    const name = P(req).name;
    if (!ASSET_NAME.test(name) || !a.assets?.[name]) throw new HttpError(404, 'It has no file by that name');
    const { [name]: _gone, ...rest } = a.assets;
    const saved = saveApp(db, { id: a.id, recipe: { ...a, assets: Object.keys(rest).length ? rest : undefined }, by: isInternal(req) ? 'agent' : 'you', why: `Removed the file ${name}.` });
    appChanged(saved, isInternal(req) ? 'agent' : 'user');
    return { app: saved };
  });

  // ---- its screens ----

  app.get('/api/apps/:id/screens', async (req) => ({ screens: screensOf(db, own(req)) }));
  app.get('/api/apps/:id/screens/:name', async (req) => ({ screen: screenHtml(db, own(req), P(req).name) }));
  /** A new screen: the HTML given (window.hydor.app and the App parts), or one made from the template's parts. */
  app.post('/api/apps/:id/screens', { bodyLimit: 4 * 1024 * 1024 }, async (req) => {
    const b = (req.body ?? {}) as Record<string, unknown>;
    return makeScreen(db, own(req), { name: b.name, title: b.title, html: b.html, by: b.html ? 'agent' : 'made' });
  });
  app.put('/api/apps/:id/screens/:name', { bodyLimit: 4 * 1024 * 1024 }, async (req) => {
    const b = (req.body ?? {}) as Record<string, unknown>;
    return { screen: changeScreen(db, own(req), P(req).name, { html: b.html, title: b.title }) };
  });
  app.delete('/api/apps/:id/screens/:name', async (req) => ({ app: removeScreen(db, own(req), P(req).name) }));

  /** A template as one file: .hydor-app (a zip, with the records it keeps when data=1) or .json. */
  app.get('/api/apps/:id/export', async (req, reply) => {
    const { app: a, template } = recipeOf(db, P(req).id);
    const q = req.query as Record<string, string>;
    const pkg = packageOf(db, a ?? template!, q.data === '1' || q.data === 'true');
    const name = (a?.slug ?? template!.id).replace(/[^\w-]/g, '');
    if (q.as === 'json') return reply.header('Content-Type', 'application/json; charset=utf-8').header('Content-Disposition', `attachment; filename="${name}.json"`).send(packageJson(pkg));
    return reply.header('Content-Type', 'application/zip').header('Content-Disposition', `attachment; filename="${name}.hydor-app"`).send(zipPackage(pkg));
  });

  // ---- runs ----

  app.post('/api/apps/:id/runs', { bodyLimit: 40 * 1024 * 1024 }, async (req) => {
    const id = P(req).id;
    const b = (req.body ?? {}) as Record<string, any>;
    // A test of a recipe not saved yet runs on its own ("test").
    const { app: a, template } = id === 'test' && b.recipe ? { app: null, template: null } : recipeOf(db, id);
    let recipe: AppRecipe = a ?? template ?? cleanRecipe(b.recipe);
    // A test from the builder runs the recipe as it is on screen.
    const onScreen = !!b.recipe && typeof b.recipe === 'object';
    if (onScreen) recipe = cleanRecipe(b.recipe);
    // A ready-made app as it is: what this run picks for itself (program, model, effort), if anything (runwith.ts).
    const pick = template && !onScreen && picksSomething(b) ? (b as SentPick) : undefined;
    if (onScreen) {
      const { errors } = problemsOf(db, b.recipe);
      if (errors.length) throw new HttpError(400, errors.length === 1 ? errors[0] : `Fix these first: ${errors.join('; ')}`);
    }
    if (!recipe.prompt.trim() && !recipe.flow) throw new HttpError(400, 'The prompt is empty');
    installedOr409(db, template);
    if (a) checkDaily(db, a);
    // Keys it needs, given on its form: to the vault first.
    if (b.secrets && typeof b.secrets === 'object' && saveAppSecrets(db, recipe, b.secrets, { allow: Array.isArray(b.allow) ? b.allow : [] }).length) keysChanged();
    const ran = {
      app: a?.id ?? (template ? `tpl:${template.id}` : 'test'),
      recipe,
      source: b.source === 'test' ? ('test' as const) : b.source === 'screen' ? ('screen' as const) : ('web' as const),
      flow: typeof b.flow === 'string' && b.flow && b.flow !== 'run' ? (b.flow as string) : undefined,
      pick,
      settled: onScreen,
    };
    await lookAgain(db, ran);
    const r = startRun({
      ...ran,
      slug: a?.slug ?? template?.id ?? 'test',
      inputs: b.inputs && typeof b.inputs === 'object' ? b.inputs : {},
      files: b.files && typeof b.files === 'object' ? b.files : undefined,
      // The language the page is in, which the run writes in.
      lang: typeof b.lang === 'string' ? b.lang : undefined,
      // The flows half of a web app: the person signed in to Hydor is who it acts for, as a proven person is recorded (not for a test of a recipe on screen, which acts for nobody).
      ...(a && b.source !== 'test' && signedInPerson(a) ? { person: signedInPerson(a)! } : {}),
      // A try in the graph: steps it pauses before, and steps frozen at what they gave in an earlier try of the same template.
      ...(b.source === 'test' ? triedIn(db, b, a?.id ?? (template ? `tpl:${template.id}` : 'test')) : {}),
    });
    return { run: runView(r) };
  });

  /** A test run paused in the graph goes on (step: one step, pausing before the next). */
  app.post('/api/apps/runs/:runId/go', async (req) => {
    const r = getRun(db, P(req).runId);
    if (!r) throw new HttpError(404, 'No such run');
    if (!goOn(r.id, (req.body as { step?: unknown } | undefined)?.step === true)) throw new HttpError(409, 'It is not paused');
    return { ok: true };
  });

  app.get('/api/apps/:id/runs', async (req) => {
    const q = req.query as Record<string, string>;
    const id = P(req).id;
    const a = id.startsWith('tpl:') ? null : getApp(db, id);
    return { runs: listRuns(db, { app: a?.id ?? id, limit: 50, before: Number(q.before) || undefined }).map(runView) };
  });

  /**
   * A new run of a run's app (as it is now; a test's recipe as it was tried) with the same answers but those
   * changed, as an event of its view asks: its files come along from the run's folder, as they were sent.
   */
  const againWith = (old: RunRecord, a: AppDef | null, changes: Record<string, unknown>): RunRecord => {
    if (old.flow) throw new HttpError(400, 'Only a run of its main flow runs again from its view');
    const template = old.app.startsWith('tpl:') ? templateById(old.app.slice(4)) : null;
    installedOr409(db, template);
    const test = old.source === 'test' || old.app === 'test';
    const o = old.recipe;
    const recipe: AppRecipe = test || (!a && !template) ? o : (a ?? cleanRecipe({ ...template!, agent: o.agent, acpAgent: o.acpAgent, model: o.model, tier: o.tier, mode: o.mode, effort: o.effort }));
    const slug = a?.slug ?? template?.id ?? 'test';
    const fields = formOf(recipe);
    const unknown = Object.keys(changes).filter((k) => !fields.some((f) => f.id === k));
    if (unknown.length) throw new HttpError(400, `Its form has no ${unknown.map((k) => `“${k}”`).join(', ')}`);
    const files: Record<string, { name: string; data: string }> = {};
    for (const f of fields) {
      if (f.type !== 'file' || f.id in changes || !old.inputs[f.id]) continue;
      const name = path.basename(String(old.inputs[f.id])).replace(/[^\w.\- ()]+/g, '_').replace(/^\.+/, '').slice(0, 120) || 'file';
      try {
        files[f.id] = { name: String(old.inputs[f.id]), data: fs.readFileSync(path.join(uploadsDir(old, slug), name)).toString('base64') };
      } catch {
        throw new HttpError(409, `Its file “${old.inputs[f.id]}” is gone: run it again from its form`);
      }
    }
    if (a && !test) checkDaily(db, a);
    return startRun({ app: old.app, slug, recipe, source: test ? 'test' : 'web', settled: true, inputs: { ...old.inputs, ...changes }, ...(Object.keys(files).length ? { files } : {}), ...(old.lang ? { lang: old.lang } : {}) });
  };

  app.get('/api/apps/runs/:runId', async (req) => {
    const r = getRun(db, P(req).runId);
    if (!r) throw new HttpError(404, 'No such run');
    const { name, icon, color, fields, answer, agent, acpAgent, model, tier } = r.recipe;
    const a = r.app.startsWith('tpl:') ? null : getApp(db, r.app);
    const s = r.key ? sessions.summary(r.key) : null;
    const ui = viewOfRun(db, r);
    // Its app's own files, as the app has them now (what asset:<name> in its view and answer shows).
    const assets = (a ? a.assets : r.app.startsWith('tpl:') ? templateById(r.app.slice(4))?.assets : undefined) ?? r.recipe.assets;
    return {
      run: runView(r),
      progress: isActive(r.status) ? await progressOf(r, false) : { steps: [] },
      recipe: { name, icon, color, fields, answer, agent, acpAgent, model, ...(tier ? { tier } : {}), ...(ui ? { ui } : {}), ...(assets ? { assets } : {}), ...(r.flow ? {} : { steps: !!r.recipe.flow }) },
      // What its view keeps for it (ticks, values its events kept).
      ...(ui ? { view: getView(db, `run:${r.id}`) } : {}),
      slug: a?.slug ?? null,
      // The app's own pages, when the app has them: where this run is shown in them (docs/guide/90-api.md).
      ...((x) => (x ? { openApp: x } : {}))(openAppOf(r)),
      ...(r.source === 'public' ? { asks: [] } : await followUpsOf(r)),
      ...(isFlowRun(r) ? { steps: stepsOf(r.id, { values: true }) } : {}),
      // An Ask a person step waiting for the answer, which the page asks for.
      ...(r.status === 'waiting' && isFlowRun(r) && askOf(r) ? { question: askOf(r) } : {}),
      // Follow-ups typed while the agent works wait their turn in the session's queue.
      queued: (s?.queue ?? []).map((m) => ({ id: m.id, text: m.text.slice(0, 4000), at: m.at })),
      noAsks: whyNoAsks(r),
    };
  });

  /** Tries a template's examples (or those named): a test run each, with the recipe sent (the builder's, unsaved) or as saved. */
  app.post('/api/apps/:id/examples/run', async (req) => {
    const id = P(req).id;
    const a = id === 'test' ? null : getApp(db, id);
    if (!a && id !== 'test') throw new HttpError(404, 'No such app');
    const b = (req.body ?? {}) as { recipe?: unknown; only?: unknown; trial?: unknown };
    let recipe: AppRecipe | null = a;
    if (b.recipe && typeof b.recipe === 'object') {
      const { errors } = problemsOf(db, b.recipe);
      if (errors.length) throw new HttpError(400, errors.length === 1 ? errors[0] : `Fix these first: ${errors.join('; ')}`);
      recipe = cleanRecipe(b.recipe);
    }
    if (!recipe?.examples?.length) throw new HttpError(400, 'It has no examples yet');
    const only = Array.isArray(b.only) ? b.only.filter((x): x is string => typeof x === 'string') : undefined;
    // A trial (a change tried before it is used, as Firm it up does) is not the examples' last try.
    const runs = tryExamples({ app: a, recipe, only, slug: a?.slug ?? 'test', trial: b.trial === true });
    return { runs: runs.map((x) => ({ example: x.example.id, ...(x.run ? { run: runView(x.run) } : {}), ...(x.error ? { error: x.error } : {}) })) };
  });

  /** The JSON Schema of a template's app.json, for an editor to complete and check it with. */
  app.get('/api/apps/schema.json', async () => appSchema());

  /** Its folder of files, if it has one (and the mistake in it), and where one would go. */
  app.get('/api/apps/:id/folder', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    return { folder: folderOf(a), suggested: defaultFolder(a.slug) };
  });

  /** Makes its folder (written out, then kept in step with it): an empty folder, or one of its own. */
  app.post('/api/apps/:id/folder', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    const want = (req.body as { path?: unknown } | undefined)?.path;
    try {
      const saved = linkFolder(db, a, typeof want === 'string' && want.trim() ? want.trim() : defaultFolder(a.slug));
      return { app: saved, folder: folderOf(saved) };
    } catch (e) {
      throw new HttpError(400, (e as Error).message);
    }
  });

  /** Stops keeping it and its folder in step; the files stay. */
  app.delete('/api/apps/:id/folder', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    return { app: unlinkFolder(db, a) };
  });

  /** Its versions, newest first: each save that changed what it is, who saved it and what changed, and how its examples went with it. */
  app.get('/api/apps/:id/versions', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    const tried = examplesByVersion(db, a.id);
    return { versions: listVersions(db, a.id).map((v) => ({ ...v, ...(tried.get(v.n) ? { examples: tried.get(v.n) } : {}) })) };
  });

  /** One version, with its recipe (to look at, or to bring back by saving it). */
  app.get('/api/apps/:id/versions/:n', async (req) => {
    const a = getApp(db, P(req).id);
    const v = a ? getVersion(db, a.id, Number(P(req).n)) : null;
    if (!v) throw new HttpError(404, 'No such version');
    const { recipe, ...version } = v;
    return { version, recipe: { ...recipe, screens: a!.screens } };
  });

  /** What its latest runs say about its steps: those an agent had to do the work of, and agent steps that fixed steps could do (Firm it up). */
  app.get('/api/apps/:id/advice', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    return adviceOf(d, a);
  });

  /** A saved template's examples, each with its last run: how it went, its checks, what it cost and how long it took. */
  app.get('/api/apps/:id/examples', async (req) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    const last = lastExampleRuns(db, a.id);
    return { examples: (a.examples ?? []).map((e) => ({ ...e, ...(last.has(e.id) ? { last: runView(last.get(e.id)!) } : {}) })) };
  });

  /** The person's answer to the run's Ask a person step: yes or no, or its form's values; the run goes on. */
  app.post('/api/apps/runs/:runId/answer', async (req) => {
    const r = getRun(db, P(req).runId);
    if (!r) throw new HttpError(404, 'No such run');
    answerRun(r, (req.body ?? {}) as { step?: unknown; yes?: unknown; values?: unknown });
    return { ok: true };
  });

  /**
   * Run again from a step: the same answers, the template as it is now (or the recipe sent, a test from the
   * builder), and the steps before that one giving what they gave in this run, without running again.
   */
  app.post('/api/apps/runs/:runId/again', async (req) => {
    const old = getRun(db, P(req).runId);
    if (!old || old.source === 'step' || old.source === 'app' || old.source === 'public') throw new HttpError(404, 'No such run');
    const b = (req.body ?? {}) as { from?: unknown; recipe?: unknown; inputs?: unknown };
    const a = old.app.startsWith('tpl:') || old.app === 'test' ? null : getApp(db, old.app);
    if (old.app.startsWith('tpl:')) installedOr409(db, templateById(old.app.slice(4)));
    // From its view: a new run with the same answers but those given, the app as it is now, its files along.
    if (b.inputs && typeof b.inputs === 'object' && !Array.isArray(b.inputs)) {
      await lookAgain(db, { app: old.app, recipe: a ?? old.recipe, source: 'web', settled: true });
      return { run: runView(againWith(old, a, b.inputs as Record<string, unknown>)) };
    }
    if (isActive(old.status)) throw new HttpError(409, 'It is still running');
    let recipe: AppRecipe = a ?? old.recipe;
    if (b.recipe && typeof b.recipe === 'object') {
      const { errors } = problemsOf(db, b.recipe);
      if (errors.length) throw new HttpError(400, errors.length === 1 ? errors[0] : `Fix these first: ${errors.join('; ')}`);
      recipe = cleanRecipe(b.recipe);
    }
    const flow = old.flow ? recipe.flows?.[old.flow] : recipe.flow;
    if (!flow) throw new HttpError(400, 'It has no steps to run again from');
    const from = typeof b.from === 'string' ? b.from : '';
    const k = from ? flow.steps.findIndex((s) => s.id === from) : 0;
    if (k < 0) throw new HttpError(400, `It has no step “${from}” now`);
    if (formOf(recipe, old.flow).some((f) => f.type === 'file' && old.inputs[f.id])) throw new HttpError(400, 'Its files do not come along: run it again from its form');
    const test = old.source === 'test' || !!b.recipe;
    if (a && !test) checkDaily(db, a);
    await lookAgain(db, { app: old.app, recipe, source: test ? 'test' : 'web', flow: old.flow ?? undefined, settled: true });
    const r = startRun({
      app: old.app,
      slug: a?.slug ?? (old.app.startsWith('tpl:') ? old.app.slice(4) : 'test'),
      recipe,
      source: test ? 'test' : 'web',
      settled: true,
      inputs: old.inputs,
      ...(old.flow ? { flow: old.flow } : {}),
      // In the language it wrote in.
      ...(old.lang ? { lang: old.lang } : {}),
      ...(a && !test && signedInPerson(a) ? { person: signedInPerson(a)! } : {}),
      reuse: { run: old.id, steps: flow.steps.slice(0, k).map((s) => s.id) },
    });
    return { run: runView(r) };
  });

  /** A follow-up from the run's page: it goes to the run's session (after the turn running now, if one is); a finished flow's first starts its session. */
  app.post('/api/apps/runs/:runId/ask', async (req) => {
    const r = getRun(db, P(req).runId);
    if (!r) throw new HttpError(404, 'No such run');
    const why = whyNoAsks(r);
    if (why) throw new HttpError(409, why);
    const text = String((req.body as { text?: unknown })?.text ?? '').trim();
    if (!text) throw new HttpError(400, 'Write what to change');
    if (text.length > 20_000) throw new HttpError(413, 'That is too long for a follow-up (at most 20,000 characters)');
    noteUserMessage();
    await askRun(r, text);
    return { run: runView(getRun(db, r.id)!) };
  });

  /** One value a run's view keeps (a tick, a value an event kept): null removes it. Gives all it keeps now. */
  app.put('/api/apps/runs/:runId/view', async (req) => {
    const r = getRun(db, P(req).runId);
    if (!r || r.source === 'public') throw new HttpError(404, 'No such run');
    const b = (req.body ?? {}) as { name?: unknown; value?: unknown };
    return { view: setView(db, `run:${r.id}`, b.name, b.value ?? null) };
  });

  app.post('/api/apps/runs/:runId/stop', async (req) => {
    await stopRun(P(req).runId);
    return { ok: true };
  });

  app.delete('/api/apps/runs/:runId', async (req) => {
    const r = getRun(db, P(req).runId);
    if (!r) return { ok: true };
    if (isActive(r.status)) throw new HttpError(409, 'Stop the run first');
    deleteRun(db, r.id);
    return { ok: true };
  });

  // ---- keys ----

  const own = (req: FastifyRequest) => {
    const a = getApp(db, P(req).id);
    if (!a) throw new HttpError(404, 'No such app');
    return a;
  };
  app.get('/api/apps/:id/keys', async (req) => ({ keys: listKeys(db, own(req).id) }));
  app.post('/api/apps/:id/keys', async (req) => createKey(db, own(req).id, String((req.body as { name?: string })?.name ?? '')));
  app.delete('/api/apps/:id/keys/:keyId', async (req) => {
    if (!revokeKey(db, own(req).id, P(req).keyId)) throw new HttpError(404, 'No such key');
    return { ok: true };
  });

  // ---- conversations on its screen ----

  /** A template's conversations with its agent (its screen's chat), newest first. */
  app.get('/api/apps/:id/chats', async (req) => {
    const a = own(req);
    return { chats: listRuns(db, { app: a.id, source: 'chat', limit: 20 }).map((r) => ({ id: r.id, at: r.createdAt, first: String(r.inputs.message ?? '').slice(0, 200), status: r.status })) };
  });

  /** Starts a conversation with the template's agent: a run of its own, whose later messages are its follow-ups. */
  app.post('/api/apps/:id/chats', async (req) => {
    const a = own(req);
    const text = String((req.body as { text?: unknown })?.text ?? '').trim();
    if (!text) throw new HttpError(400, 'Write a message');
    if (text.length > 20_000) throw new HttpError(413, 'That is too long (at most 20,000 characters)');
    checkDaily(db, a);
    noteUserMessage();
    return { run: runView(startRun({ app: a.id, slug: a.slug, recipe: chatRecipe(a), source: 'chat', inputs: { message: text } })) };
  });

  // ---- what an app keeps: yours, or a ready-made one's ("tpl:<id>", its records kept under that id) ----

  /**
   * An app that keeps records: one of yours, or a ready-made one that does (the Reading list, Paper radar), its records
   * under "tpl:<id>". Reading them needs no install: what was kept (a paper saved from the browser, or before the app was
   * uninstalled) stays yours to see. Changing them does.
   */
  const keeper = (req: FastifyRequest): { id: string; data: AppRecipe['data'] } => {
    const id = P(req).id;
    if (id.startsWith('tpl:')) {
      const t = builtinOf(id);
      if (req.method !== 'GET') installedOr409(db, t);
      if (!t.data) throw new HttpError(404, `${t.name} keeps no records`);
      return { id: `tpl:${t.id}`, data: t.data };
    }
    const a = own(req);
    return { id: a.id, data: a.data };
  };
  const kept = (req: FastifyRequest) => {
    const a = keeper(req);
    if (!a.data?.[P(req).collection] && P(req).collection) throw new HttpError(404, `The app keeps no collection “${P(req).collection}”`);
    return a;
  };
  app.get('/api/apps/:id/data', async (req) => {
    const a = keeper(req);
    return { collections: collectionsOf(db, a.id, a.data), limits: DATA_LIMITS };
  });
  app.get('/api/apps/:id/data/:collection', async (req, reply) => {
    const a = kept(req);
    const q = req.query as Record<string, string>;
    let where: Record<string, unknown> | undefined;
    if (q.where) {
      try {
        where = JSON.parse(q.where);
      } catch {
        throw new HttpError(400, 'where should be JSON, like {"read": false}');
      }
    }
    // A question: by words and by meaning, best first.
    if (q.ask) return searchRecords(db, a.id, a.data, P(req).collection, q.ask, { mode: q.mode === 'words' || q.mode === 'meaning' ? q.mode : 'auto', limit: Number(q.limit) || 10 });
    const found = findRecords(db, a.id, a.data, P(req).collection, { where, search: q.q || undefined, sort: q.sort || undefined, limit: Number(q.limit) || (q.format ? DATA_LIMITS.find : 100) });
    if (q.format !== 'csv' && q.format !== 'jsonl') return found;
    // As a file to download: the fields asked for (else the collection's own, in order), a row or a line each.
    const known = a.data?.[P(req).collection]?.fields?.map((f) => f.id);
    const cols = q.fields ? q.fields.split(',').map((f) => f.trim()).filter(Boolean).slice(0, 40) : (known ?? [...new Set(found.records.flatMap((r) => Object.keys(r)))].filter((k) => !['id', 'createdAt', 'updatedAt'].includes(k)));
    const name = String(q.name ?? '').replace(/[^\w.-]+/g, '-').replace(/^[-.]+|[-.]+$/g, '').slice(0, 80) || P(req).collection;
    reply.header('Content-Type', q.format === 'csv' ? 'text/csv; charset=utf-8' : 'application/x-ndjson; charset=utf-8');
    reply.header('Content-Disposition', `attachment; filename="${name}.${q.format}"`);
    if (q.format === 'csv') return toCsv([cols, ...found.records.map((r) => cols.map((c) => r[c] ?? ''))]);
    return found.records.map((r) => JSON.stringify(Object.fromEntries(cols.map((c) => [c, r[c] ?? null])))).join('\n') + (found.records.length ? '\n' : '');
  });
  app.post('/api/apps/:id/data/:collection', async (req) => {
    const a = kept(req);
    const b = (req.body ?? {}) as { record?: Record<string, unknown> };
    const record = addRecord(db, a.id, a.data, P(req).collection, b.record && typeof b.record === 'object' ? b.record : {});
    dataChanged(a.id, P(req).collection);
    return { record };
  });
  app.patch('/api/apps/:id/data/:collection/:recordId', async (req) => {
    const a = kept(req);
    const b = (req.body ?? {}) as { set?: Record<string, unknown> };
    const [record] = updateRecords(db, a.id, a.data, P(req).collection, { id: P(req).recordId }, b.set && typeof b.set === 'object' ? b.set : {});
    if (!record) throw new HttpError(404, 'No such record');
    dataChanged(a.id, P(req).collection);
    return { record };
  });
  app.delete('/api/apps/:id/data/:collection/:recordId', async (req) => {
    const a = kept(req);
    const n = removeRecords(db, a.id, a.data, P(req).collection, { id: P(req).recordId });
    if (n) dataChanged(a.id, P(req).collection);
    return { ok: true, removed: n };
  });
  app.delete('/api/apps/:id/data/:collection', async (req) => {
    const a = kept(req);
    const n = clearData(db, a.id, P(req).collection);
    if (n) dataChanged(a.id, P(req).collection);
    return { ok: true, removed: n };
  });

  // ---- runs over CSV rows ----

  app.get('/api/apps/:id/estimate', async (req) => {
    const { app: a, template } = recipeOf(db, P(req).id);
    const rows = Math.max(1, Math.min(Number((req.query as Record<string, string>).rows) || 1, MAX_ROWS));
    return estimate(db, a?.id ?? `tpl:${template!.id}`, a ?? template!, rows);
  });

  app.post('/api/apps/:id/batches', { bodyLimit: 20 * 1024 * 1024 }, async (req) => {
    const a = own(req);
    const b = (req.body ?? {}) as { rows?: unknown; concurrency?: number; name?: string };
    if (!Array.isArray(b.rows)) throw new HttpError(400, 'Send the rows');
    const max = a.limits.runsPerDay;
    if (max && usageSince(db, a.id, dayStart()).runs + b.rows.length > max) throw new HttpError(429, `That is more runs than the app’s limit of ${max} a day allows (Limits in its settings)`);
    await lookAgain(db, { app: a.id, recipe: a, source: 'batch' });
    return { batch: startBatch(db, { app: a.id, slug: a.slug, recipe: a, rows: b.rows as Record<string, unknown>[], concurrency: b.concurrency, name: b.name }) };
  });

  app.get('/api/apps/:id/batches', async (req) => ({ batches: listBatches(db, own(req).id) }));

  app.get('/api/apps/batches/:batchId', async (req) => {
    const batch = getBatch(db, P(req).batchId);
    if (!batch) throw new HttpError(404, 'No such run of rows');
    return { batch, runs: listRuns(db, { batch: batch.id, limit: MAX_ROWS + 10 }).map(runView) };
  });

  app.get('/api/apps/batches/:batchId/csv', async (req, reply) => {
    const batch = getBatch(db, P(req).batchId);
    if (!batch) throw new HttpError(404, 'No such run of rows');
    const first = listRuns(db, { batch: batch.id, limit: 1 })[0];
    const a = getApp(db, batch.app);
    const recipe = first?.recipe ?? a;
    if (!recipe) throw new HttpError(404, 'The app is gone');
    const name = `${(a?.slug ?? 'app').replace(/[^\w-]/g, '')}-results.csv`;
    return reply.header('Content-Type', 'text/csv; charset=utf-8').header('Content-Disposition', `attachment; filename="${name}"`).send(`﻿${batchCsv(db, batch.id, recipe, link)}`);
  });

  app.post('/api/apps/batches/:batchId/stop', async (req) => {
    await stopBatch(db, P(req).batchId);
    return { ok: true };
  });

  // ---- programs: an app's API key, or the sign-in (keyroutes.ts) ----

  keyRoutes(d, link);

  publicRoutes(d);
  // A session ended or gone takes its runs with it.
  sessions.on('sessions', (_up: unknown, removed: string[]) => {
    for (const key of removed ?? []) for (const r of listRuns(db, { status: ['starting', 'running', 'waiting'], limit: 500, steps: true })) if (r.key === key) finish(r.id, 'failed', 'The session was removed');
  });
}

/** The run a tool step of a flow calls tools for (its context is `flow-<run id>`, server/apps/flow.ts), or none. */
function runOfStep(ctx: Pick<RunCtx, 'runId' | 'deps'>): RunRecord | null {
  return ctx.runId.startsWith('flow-') ? getRun(ctx.deps.db, ctx.runId.slice(5)) : null;
}

// ---- the answer fields, on each app run's own MCP server ----

function submitTool(ctx: RunCtx): RunTool | null {
  const hit = runOfCtx(ctx);
  if (!hit || !hit.run.recipe.answer.length) return null;
  const answer = hit.run.recipe.answer;
  // Once it has a result, a change hands in only the fields that change.
  const had = !!hit.run.result;
  const schema = answerSchema(answer);
  return {
    name: 'submit_result',
    description: `Hand in the result of this run of the app "${hit.run.appName}": one object with the answer fields. The person sees it as a card or table. Call it when the work is done; if it answers with problems, fix them and call again. Once there is a result, a change needs only the fields that change (each one whole): those left out stay as they are.`,
    inputSchema: had ? { ...schema, required: [] } : schema,
    async run(args, c) {
      const now = runOfCtx(c);
      if (!now) return { text: 'This session was not started from an app, so there is nothing to hand in.', isError: true };
      let raw: unknown = args;
      // Some agents wrap the fields in one more object.
      const ids = new Set(answer.map((f) => f.id));
      const keys = Object.keys(args ?? {});
      if (keys.length === 1 && !ids.has(keys[0]) && args[keys[0]] && typeof args[keys[0]] === 'object') raw = args[keys[0]];
      // The fields it leaves out stay as they are (a change to a result hands in what changed); one sent empty is emptied.
      const before = getRun(c.deps.db, now.run.id)?.result;
      if (before && raw && typeof raw === 'object' && !Array.isArray(raw)) raw = { ...before, ...(raw as Record<string, unknown>) };
      // A public run's answer may only point at the web: nothing on this computer.
      const local = !(now.mark.public || now.run.source === 'public');
      const checked = checkAnswer(now.run.recipe.answer, raw, { local });
      if (!checked.ok) return { text: `The result does not fit the answer fields yet:\n${checked.errors.map((e) => `- ${e}`).join('\n')}\nFix these and call submit_result again${before ? '' : ' with all the fields'}.`, isError: true };
      // Files on this computer it points at (and pictures as data: addresses): a copy kept, shown by its address.
      const taken = await takeInAnswer(c.deps.db, now.run.recipe.answer, checked.value, { cwd: c.cwd, local });
      if (taken.errors.length) return { text: `Some of its files could not be kept:\n${taken.errors.map((e) => `- ${e}`).join('\n')}\nFix these (a path that is there, or an https:// address) and call submit_result again${before ? '' : ' with all the fields'}.`, isError: true };
      saveResult(now.run.id, taken.value);
      return 'Saved: the person sees this result now. Finish with a short reply (a sentence or two); no need to repeat the result.';
    },
  };
}

// ---- the data an app keeps, on its runs' own MCP server ----

/** The app a run belongs to, as it is now: a run of a step goes by its parent's. */
function appOfRun(db: Deps['db'], r: RunRecord): { data?: AppRecipe['data']; memory?: boolean; requires?: AppRecipe['requires']; secrets?: AppRecipe['secrets']; slug?: string } {
  const top = r.parent && r.source === 'step' ? (getRun(db, r.parent) ?? r) : r;
  const now = top.app.startsWith('tpl:') ? null : getApp(db, top.app);
  return { data: now?.data ?? top.recipe.data, memory: now?.memory ?? top.recipe.memory, requires: now?.requires ?? top.recipe.requires, secrets: now?.secrets ?? top.recipe.secrets, slug: now?.slug };
}

function dataTool(ctx: RunCtx): RunTool | null {
  const hit = runOfCtx(ctx);
  if (!hit || hit.mark.public || hit.run.source === 'public') return null;
  const { db } = ctx.deps;
  const data = appOfRun(db, hit.run).data;
  const names = Object.keys(data ?? {});
  if (!names.length) return null;
  const said = names.map((n) => `${n}${data![n].fields?.length ? ` (${data![n].fields!.map((f) => `${f.id}: ${f.type}`).join(', ')})` : ' (any fields)'}${data![n].description ? ` — ${data![n].description}` : ''}`).join('; ');
  return {
    name: 'app_data',
    description: `The records the app "${hit.run.appName}" keeps between its runs. op "find" lists records by their fields (where, search for words, sort, limit), "search" finds those that answer a question best, by words and by meaning (query), "get" one by its id, "add" one (record), "update" one by id or those that match where (set: the fields to change; null clears one), "remove" one by id or those that match where. Collections: ${said}.`,
    inputSchema: {
      type: 'object',
      properties: {
        op: { type: 'string', enum: ['find', 'search', 'get', 'add', 'update', 'remove'] },
        query: { type: 'string', description: 'search: the question, in words.' },
        collection: { type: 'string', enum: names },
        id: { type: 'string', description: 'One record, by its id (get, update, remove).' },
        record: { type: 'object', description: 'add: the new record’s fields.' },
        set: { type: 'object', description: 'update: the fields to change.' },
        where: { type: 'object', description: 'find, update, remove: fields to match, each a value or {"<": 10} (=, !=, <, >, <=, >=, contains, in, empty); {} for every record.' },
        search: { type: 'string', description: 'find: words to look for anywhere in a record.' },
        sort: { type: 'string', description: 'find: the field to sort by, "-field" for highest or latest first.' },
        limit: { type: 'number', description: 'find: at most this many (100 unless set).' },
      },
      required: ['op', 'collection'],
    },
    async run(a, c) {
      const now = runOfCtx(c);
      if (!now) return { text: 'This session was not started from an app, so it keeps no data.', isError: true };
      const appId = now.run.parent ? (getRun(db, now.run.parent)?.app ?? now.run.app) : now.run.app;
      return dataOp(db, appId, appOfRun(db, now.run).data, a, ['find', 'search', 'get', 'add', 'update', 'remove'], (coll) => dataChanged(appId, coll));
    },
  };
}

/** What a try in the graph asks of its run: steps to pause before, and steps frozen at what they gave in an earlier try of the same template. */
function triedIn(db: Deps['db'], b: Record<string, any>, app: string): { pause?: string[]; reuse?: { run: string; steps: string[] } } {
  const ids = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 60) : []);
  const pause = ids(b.pause);
  const frozen = b.freeze && typeof b.freeze === 'object' && typeof b.freeze.from === 'string' ? ids(b.freeze.steps) : [];
  const from = frozen.length ? getRun(db, b.freeze.from) : null;
  return { ...(pause.length ? { pause } : {}), ...(from && from.app === app ? { reuse: { run: from.id, steps: frozen } } : {}) };
}

/** What a conversation with a template's agent runs: its agent and settings, the first message as its task, nothing to hand in. */
function chatRecipe(a: AppDef): AppRecipe {
  return cleanRecipe({
    name: a.name,
    icon: a.icon,
    color: a.color,
    description: '',
    agent: a.agent,
    acpAgent: a.acpAgent,
    model: a.model,
    tier: a.tier,
    effort: a.effort,
    mode: a.mode,
    assistant: a.assistant,
    tools: a.tools,
    limits: a.limits,
    requires: a.requires,
    ...(a.memory ? { memory: true } : {}),
    ...(a.data ? { data: a.data } : {}),
    fields: [{ id: 'message', label: 'Message', type: 'long', required: true }],
    prompt: '{{message}}',
    answer: [],
  });
}

/** A conversation's agent runs the template's flows, and waits for what they give. */
function flowTool(ctx: RunCtx): RunTool | null {
  const hit = runOfCtx(ctx);
  if (!hit || hit.run.source !== 'chat') return null;
  const { db } = ctx.deps;
  const a = getApp(db, hit.run.app);
  if (!a) return null;
  const flows = [
    ...(a.flow || a.prompt.trim() ? [{ id: 'run', title: 'its main flow', inputs: a.fields }] : []),
    ...Object.entries(a.flows ?? {}).map(([id, f]) => ({ id, title: f.title ?? id, inputs: f.inputs ?? [] })),
  ];
  if (!flows.length) return null;
  return {
    name: 'app_run',
    description: `Runs one of the flows of the app "${a.name}" and waits for what it gives (at most wait seconds, 120 unless set): ${flows.map((f) => `${f.id} (${f.title}; inputs: ${f.inputs.map((i) => `${i.id}${i.required ? '' : '?'}: ${i.type}`).join(', ') || 'none'})`).join('; ')}.`,
    inputSchema: {
      type: 'object',
      properties: {
        flow: { type: 'string', description: 'Which flow ("run": the main one).' },
        inputs: { type: 'object', description: 'Its inputs, by name.' },
        wait: { type: 'number', description: 'Most seconds to wait for it (1 to 600).' },
      },
    },
    async run(args) {
      const now = getApp(db, a.id);
      if (!now) return { text: 'The app is gone.', isError: true };
      const flow = typeof args.flow === 'string' && args.flow && args.flow !== 'run' ? args.flow : undefined;
      try {
        checkDaily(db, now);
        const r = startRun({ app: now.id, slug: now.slug, recipe: now, source: 'screen', inputs: (args.inputs && typeof args.inputs === 'object' ? args.inputs : {}) as Record<string, string>, ...(flow ? { flow } : {}) });
        const done = (await waitFor(r.id, Math.max(1, Math.min(Number(args.wait) || 120, 600)) * 1000)) ?? r;
        return JSON.stringify({ run: done.id, status: done.status, ...(done.result ? { result: done.result } : {}), ...(done.reply ? { reply: done.reply.slice(0, 4000) } : {}), ...(done.error ? { error: done.error } : {}), link: `/apps/runs/${done.id}` });
      } catch (e) {
        return { text: (e as Error).message, isError: true };
      }
    },
  };
}

/** Packages a saved template needs start installing at once, so its first run need not wait. */
function prepare(a: AppDef): AppDef {
  void ensureEnv(a, a.slug).catch(() => {});
  return a;
}

/** What every session that is not a template's run is told of templates and their tools. */
const BUILDER_NOTE =
  "Apps (the Apps page in Hydor) are the user's own: a form, then one agent's task or steps (agents, quick model answers, tools, decisions, repeats, code, a person's answer), an answer, a view of it (pages of elements its answer fills, with maps, plots, pictures, videos and widgets of its own, and events for what a click does), files of its own, the keys it needs (by name: the user gives their values), the Hydor plugins it needs (requires.plugins), data it keeps, screens, and examples with checks. To make or change one, use app_get (the ready-made ones too, to build like them: ready, like, tpl:<id>), app_sketch (a new app's sketch for the user, before anything is made), app_save (its view is its ui) and app_try (try its examples before you hand it over, look: true to see its view, and say what a run costs), app_screen for a screen, app_data for the records it keeps, and app_services for free data services to call; app_guide's apps topic says what each part does, and its API topic gives the format (Apps: views). Agents run the user's apps for them in sessions (use_app) unless one's recipe says sessions: false (an app used on its own page). Code steps require a Linux backend with bubblewrap and are refused without strict isolation. Python code steps enforce a 2 GiB address-space limit.";

export const apps: Feature = {
  id: 'apps',
  routes,
  /** Templates' runs that wait for the person's answer (an Ask a person step), answered on the run's page. */
  inbox: (d) =>
    listRuns(d.db, { status: ['waiting'], limit: 100, steps: true }).flatMap((r) => {
      const q = isFlowRun(r) ? askOf(r) : null;
      return q ? [{ id: `app-ask:${r.id}:${q.step}`, kind: q.fields ? ('form' as const) : ('question' as const), title: questionLine(q.question), detail: r.appName, at: q.since, path: `/apps/runs/${encodeURIComponent(r.id)}` }] : [];
    }),
  tools(ctx) {
    // The functions of the web app this app is the flows half of, for the run's agents and tool steps (appfns.ts): only a run, and a tool step of one.
    const fnRun = runOfCtx(ctx)?.run ?? (ctx.step ? runOfStep(ctx) : null);
    const fns = fnRun && !fnRun.visitor && fnRun.source !== 'public' ? (runFunctions()?.tools(ctx, fnRun) ?? []) : [];
    // A template's run gets what it hands in with and what it keeps; any other session what templates are built with.
    if (runOfCtx(ctx)) return [submitTool(ctx), dataTool(ctx), flowTool(ctx), ...fns].filter((t): t is RunTool => !!t);
    // Any other session: what apps are built with, and the user's apps to run for them; a step also what the user did (work_log).
    return [...builderTools(ctx, { problemsOf: (raw) => problemsOf(ctx.deps.db, raw), prepare }), findAppsTool(ctx), useAppTool(ctx), ctx.step ? WORK_LOG : null, ...fns].filter((t): t is RunTool => !!t);
  },
  /** An app's run gets the tools its app allows; a public run only the answer and, if allowed, the web. */
  allowTool(name, ctx) {
    const hit = runOfCtx(ctx);
    // An app's function: only where the run's allow-list names it (never a public run, never a session that is no run's).
    if (isFunctionTool(name)) {
      const run = hit?.run ?? (ctx.step ? runOfStep(ctx) : null);
      return !!run && !hit?.mark.public && run.source !== 'public' && (runFunctions()?.allows(name, run) ?? false);
    }
    if (!hit) return true;
    if (name === 'submit_result' || name === 'app_data') return true;
    if (name === 'app_run') return hit.run.source === 'chat';
    if (hit.mark.public || hit.run.source === 'public') return !!hit.mark.web && PUBLIC_WEB_TOOLS.includes(name);
    const allowed = hit.run.recipe.tools;
    return allowed === null || allowed.includes(name);
  },
  spawn(s, d) {
    const mark = markOf(s.extra);
    // How to make apps and how to run the user's are about those tools alone (guides: Custom gets each while its tools are offered in full).
    if (!mark)
      return {
        guides: [
          { tools: ['app_get', 'app_sketch', 'app_save', 'app_try', 'app_screen', 'app_data', 'app_services'], text: BUILDER_NOTE },
          ...[useNote(d.db)].filter((x): x is string => !!x).map((text) => ({ tools: ['use_app', 'find_apps'], text })),
        ],
      };
    noteAgentRun(s.runId, mark);
    const hit = runOfCtx({ runId: s.runId, key: s.key ?? '' });
    if (!hit) return;
    // A public run is Custom with no shell, no files and none of the user's servers; what it needs to know comes with its message.
    if (mark.public) return { env: { [PUBLIC_RUN_ENV]: mark.web ? 'web' : '1' } };
    const own = appOfRun(d.db, hit.run);
    // Its template's packages, within reach: their commands first on PATH.
    const env = own.slug ? envVars(own, own.slug) : undefined;
    const line = own.slug ? envLine(own, own.slug) : null;
    // Its keys, by name: how to use each (never a value).
    const keys = secretsLine(secretsOf(d.db, own).filter((k) => !k.provider));
    // The plugins it needs: this agent gets their tools and skills (the plugins' part gives them to every agent).
    const plugins = pluginNeeds(d.db, own).filter((p) => p.state === 'on').map((p) => (p.title === p.name ? p.name : `${p.title} (${p.name})`));
    const needed = plugins.length ? `The app needs ${plugins.length === 1 ? 'the plugin' : 'the plugins'} ${plugins.join(', ')}: ${plugins.length === 1 ? 'its' : 'their'} tools and skills are among yours. Use them for what they are made for, as the task says.` : null;
    return { instructions: [[runInstructions({ ...hit.run, ...own }), needed, line, keys].filter(Boolean).join('\n')], ...(env ? { env } : {}) };
  },
  stop() {
    closeAllPluginServers();
  },
  // Templates the user changed in their editor, for the agents that built them, with the next message.
  beforeMessage: (key, d) => takeAppEdits(d.db, key),
  // A message one of the user's apps clearly does: the agent hears which, with it. Not in an app's own run, nor in
  // sessions another agent or the app started for a part of its work (a child, a research, an arena match), nor in
  // a confidential session, where apps are off.
  aboutMessage(text, key, d) {
    const x = sessionExtra(d.db, key);
    if (markOf(x) || x.parent || x.research || typeof x.arena === 'string' || x.swarm || x.confidential) return null;
    return appHint(d.db, text);
  },
  start(d) {
    startRuns(d);
    startBatches(d.db, (id) => getApp(d.db, id)?.slug);
  },
};

