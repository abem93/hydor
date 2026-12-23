// Apps in the pages: what the server sends, where each page lives, and live news of runs.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { AppBatch, AppDef, AppField, AppRecipe, AppRun, AppTemplate, RunAsk, RunProgress, RunStepView } from '@shared/apps';
import type { EnvView } from '@shared/app-manifest';
import { withPick, type RunsWithView } from '@shared/app-run-with';
import type { PluginNeed } from '@shared/plugins';
import { isActive } from '@shared/apps';
import { api, enc, lostOnTheWay, post } from '../../lib/api';
import { tr } from '../../i18n/runtime';
import { onFeatureEvent } from '../../lib/featureEvents';
import type { KeyState } from './AppKeys';

export interface Usage {
  runs: number;
  spent: number;
}

/** A ready-made app as the Apps page lists it: installed (all are until you uninstall one), and whether agents may run it. */
export type ReadyApp = AppTemplate & { installed: boolean; agents: boolean; lastRunAt?: number; needsKey?: true; needsPlugin?: string[] };

/** One of the apps you ran lately: its id ("tpl:<id>" for a ready-made one) and its latest run. */
export interface UsedApp {
  app: string;
  run: AppRun;
}

export interface Gallery {
  /** Yours, each with today's use, when it last ran, how often it ran all told, and whether it lacks a key it cannot run without. */
  apps: (AppDef & { usage: Usage; lastRunAt?: number; uses?: number; needsKey?: true; needsPlugin?: string[] })[];
  templates: ReadyApp[];
  recent: AppRun[];
  /** The apps pinned to the top of the page, in their order. */
  pins?: string[];
  /** The apps you ran lately, newest first, each once. */
  used?: UsedApp[];
}

export interface AppKey {
  id: string;
  name: string;
  hint: string;
  createdAt: number;
  lastUsed?: number;
}

/** An app that opens on its own page: the answers it runs with from there, and whether (and when) it updates every day. */
export interface HomeSettings {
  inputs: Record<string, string>;
  /** The questions whose answer is what they start from (About you, the last answer), not one kept in its settings. */
  started?: string[];
  /** Update automatically: on or off, the time, and the days of the week (0 is Sunday; unset: every day). */
  daily: { on: boolean; time: string; days?: number[] };
}

export interface AppDetail {
  app?: AppDef;
  template?: AppTemplate;
  /** A ready-made app: installed, and whether agents in sessions may run it. */
  installed?: boolean;
  agents?: boolean;
  /** A ready-made app: what a run that picks nothing takes now (the choice kept for it, else the setting). */
  runsWith?: RunsWithView;
  keys?: AppKey[];
  usage?: Usage;
  publicUsage?: Usage;
  workDir?: string;
  /** How what it needs stands on this computer (its packages, commands). */
  env?: EnvView;
  /** What its own page's view keeps (an app whose view has pages for its own page). */
  view?: Record<string, unknown>;
  /** Such an app's settings there: the answers it runs with from its page, and Update automatically. */
  home?: HomeSettings;
  /** When its latest run of its main flow ended well. */
  latest?: number;
  /** The keys it needs, and how the vault has each (never a value). */
  secrets?: KeyState[];
  /** The plugins it needs, and how each stands on this computer. */
  plugins?: PluginNeed[];
  /** What its questions start from, by question: About you's field (from), the last answer (remember). */
  starts?: Record<string, string>;
}

/** What a run's page knows of its app: its face, form and answer, and the view its answer shows in (when it has one). */
export type RunRecipe = Pick<AppRecipe, 'name' | 'icon' | 'color' | 'fields' | 'answer' | 'agent' | 'acpAgent' | 'model' | 'tier' | 'ui' | 'assets'> & {
  /** Its main flow works in steps (its run takes follow-ups once it is done: the first starts a session for them). */
  steps?: boolean;
};

export interface RunDetail {
  run: AppRun;
  progress: RunProgress;
  recipe: RunRecipe;
  /** The app's address, while it exists. */
  slug: string | null;
  /** Follow-ups after the task, oldest first. */
  asks: RunAsk[];
  /** What the agent said back to the task itself (the run's reply is to the latest message). */
  first?: string;
  /** Follow-ups waiting for the turn running now to end. */
  queued: { id: string; text: string; at: number }[];
  /** Why it takes no follow-ups now (a public page's run, a run of another flow, one with steps not done yet, its session gone or open elsewhere). */
  noAsks?: string;
  /** A run with steps: each step and how it went. */
  steps?: RunStepView[];
  /** An Ask a person step waiting for the answer: where, what it asks, and its form (none: yes or no). */
  question?: { step: string; question: string; fields?: AppField[]; since: number };
  /** What its view keeps for it: ticks, values its events kept. */
  view?: Record<string, unknown>;
  /** Where its web app shows this run: the row it was kept as, else the app's home (an app with pages of its own). */
  openApp?: { id: string; name: string; path: string; row: boolean };
}

export interface BatchDetail {
  batch: AppBatch;
  runs: AppRun[];
}

export interface Estimate {
  rows: number;
  perRun: number | null;
  basis: 'runs' | 'none';
  total: number | null;
  cap: number | null;
  most: number | null;
  from: number;
}

/** The page of an app, or of a template ("tpl:<id>"). */
export const appPath = (id: string) => (id.startsWith('tpl:') ? `/apps/t/${encodeURIComponent(id.slice(4))}` : `/apps/${encodeURIComponent(id)}`);
export const runPath = (id: string) => `/apps/runs/${encodeURIComponent(id)}`;

export function fileToBase64(f: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(',')[1] ?? '');
    r.onerror = () => rej(r.error);
    r.readAsDataURL(f);
  });
}

/** Hears of every change to a run (its status, its result), from the server's live events. */
export function useRunEvents(fn: (run: AppRun) => void) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(
    () =>
      onFeatureEvent('apps', (e) => {
        const run = (e.data as { run?: AppRun } | null)?.run;
        if (run) ref.current(run);
      }),
    [],
  );
}

/** A run as its page shows it. Polls wait for the previous read to finish. A live event or an
 * explicit refresh supersedes that read, and a failed refresh leaves the last answer in place. */
export function useRunDetail(id: string) {
  const [state, setState] = useState<{ id: string; d: RunDetail | null; err: string; retrying: boolean }>();
  const request = useRef<AbortController | null>(null);
  const current = useRef<string | null>(null);
  const load = useCallback(async () => {
    if (current.current !== id) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    setState((s) => s?.err && s.id === id ? { ...s, retrying: true } : s);
    try {
      const d = await api<RunDetail>(`/api/apps/runs/${enc(id)}`, { signal: controller.signal });
      if (request.current !== controller) return;
      if (d?.run?.id !== id) throw new Error(tr('This run could not be opened'));
      setState({ id, d, err: '', retrying: false });
    } catch (e) {
      if (request.current !== controller) return;
      const err = controller.signal.aborted ? tr('The request timed out.') : (e as Error).message || tr('This run could not be opened');
      setState((s) => ({ id, d: s?.id === id ? s.d : null, err, retrying: false }));
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) request.current = null;
    }
  }, [id]);
  useLayoutEffect(() => {
    current.current = id;
    void load();
    return () => {
      current.current = null;
      request.current?.abort();
      request.current = null;
    };
  }, [id, load]);
  useRunEvents((run) => run.id === id && load());
  useEffect(() => {
    if (state?.id !== id || !state.d || state.retrying) return;
    if (!state.err && !isActive(state.d.run.status) && !state.d.queued.length) return;
    const t = window.setTimeout(() => {
      if (!request.current) void load();
    }, state.err ? 5000 : 2000);
    return () => window.clearTimeout(t);
  }, [state, id, load]);
  const shown = state?.id === id ? state : undefined;
  return { d: shown?.d ?? null, err: shown?.err ?? '', retrying: !!shown?.retrying, load };
}

// A view and its composer can both ask the same agent. Do not queue a second copy during a slow POST.
const sending = new Set<string>();
export async function askForChange(id: string, text: string) {
  const key = JSON.stringify([id, text.trim()]);
  if (sending.has(key)) throw new Error(tr('This change is already being sent.'));
  sending.add(key);
  try {
    const result = await post<{ run: AppRun }>(`/api/apps/runs/${enc(id)}/ask`, { text });
    if (result?.run?.id !== id) throw new Error(tr('Couldn’t confirm delivery. Check Follow-ups before sending again.'));
  } catch (e) {
    if (lostOnTheWay(e)) throw new Error(tr('Couldn’t confirm delivery. Check Follow-ups before sending again.'));
    throw e;
  } finally {
    sending.delete(key);
  }
}

export const money = (n?: number | null) => (n == null ? '' : n === 0 ? '$0' : n < 0.01 ? '<$0.01' : `$${n < 10 ? n.toFixed(2) : n.toFixed(0)}`);

export const SOURCE_LABEL: Record<AppRun['source'], string> = { web: 'From the form', test: 'Test run', api: 'From the API', mcp: 'From another agent', public: 'Public page', batch: 'Row', step: 'A step of another run', app: 'From another app', screen: 'From its screen', task: 'From a scheduled task', chat: 'A conversation on its screen', session: 'From a session' };

/** A ready-made app's recipe as a copy of it starts: with the program it runs with now (the choice kept for it, else the setting). */
export async function readyCopy(id: string): Promise<AppTemplate> {
  const r = await api<AppDetail>(`/api/apps/tpl:${enc(id)}`);
  return r.runsWith ? withPick(r.template!, r.runsWith.pick) : r.template!;
}
