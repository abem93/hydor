// Web search for every agent: web_search, read_page and find_media on each session's own MCP server, Naget
// Search by default with other providers behind it (providers.ts), and Settings → Search. The pages a reply
// cites show as links in it and as cards under it (shared/citations.ts, in the pages).
import type { SearchTestResult } from '../../shared/search.ts';
import { HttpError } from '../auth.ts';
import { kvGet, kvSet } from '../db.ts';
import type { Feature, SpawnAdditions } from '../features/types.ts';
import { helper, helperParallel } from '../helper.ts';
import { browsingPrefs } from '../browser/browsing.ts';
import { blockedMatcher } from '../browser/serp.ts';
import { iconRoutes } from '../web/icons.ts';
import { SearchService, type SettingsPatch } from './service.ts';
import { INSTRUCTIONS, searchTools } from './tools.ts';

let svc: SearchService | null = null;

/** The app's search service, for what searches on the server besides the agents' tools (the shopping check). */
export const searchService = (): SearchService | null => svc;

export const search: Feature = {
  id: 'search',
  routes(d) {
    const s = (svc = new SearchService({
      kv: { get: (k) => kvGet(d.db, k), set: (k, v) => kvSet(d.db, k, v) },
      emit: (data) => d.broadcast({ t: 'feature', id: 'search', data }),
      // The helper model reads the filters a search's words state (search/reader.ts). Its answer is about 150
      // tokens; the room above that is for a helper that reasons first, which the reader's time limit still bounds.
      ask: (q) => helper(d.db, { system: q.system, prompt: q.prompt, timeoutMs: q.timeoutMs, signal: q.signal, maxTokens: 1000 }),
      parallel: () => helperParallel(d.db),
      // Sites the person chose to leave out of agents' searches (Browser settings → Search results): read inside the server, after a provider answers.
      leaveOut: () => (browsingPrefs(d.db).serp.agents ? blockedMatcher(d.db) : null),
    }));
    d.app.get('/api/search/settings', async () => s.view());
    d.app.put('/api/search/settings', async (req) => {
      try {
        return s.update((req.body ?? {}) as SettingsPatch);
      } catch (e) {
        throw new HttpError(400, (e as Error).message);
      }
    });
    // The icons of the sites a reply cites.
    iconRoutes(d.app);
    d.app.post('/api/search/test', async (req): Promise<SearchTestResult> => {
      const b = (req.body ?? {}) as { id?: string; key?: string; url?: string };
      return s.test(String(b.id ?? ''), { key: typeof b.key === 'string' ? b.key : undefined, url: typeof b.url === 'string' ? b.url : undefined });
    });
  },
  tools: () => (svc ? searchTools(svc) : []),
  // Apply to ordinary threads, resumes and children alike. Only Hydor can enforce provider order.
  spawn: ({ agent }) => ({
    guides: [{ tools: ['web_search', 'read_page', 'find_media'], text: INSTRUCTIONS }],
    ...(agent === 'claude' && { disallowedTools: ['WebSearch'] }),
    ...(agent === 'codex' && { codexConfig: { web_search: 'disabled' } }),
  }),
  async beforeSend(key, { sessions }) {
    // A server update reattaches running workers. Pick up the new launch flags at the next
    // idle turn only, without dropping work or restarting workers that already have them.
    const run = sessions.runOf(key);
    const live = run && sessions.adapterByRun(run);
    if (!live || live.state.status !== 'idle' || live.state.goal || live.state.backgroundTasks?.length) return;
    const { agent, opts } = live.runner.meta;
    if (!opts.pageServer || !opts.add) return;
    const add = opts.add as SpawnAdditions;
    if ((agent === 'codex' && add.codexConfig?.web_search !== 'disabled') ||
        (agent === 'claude' && !add.disallowedTools?.includes('WebSearch'))) {
      await sessions.recycle(key);
    }
  },
  start: () => svc?.start(),
};
