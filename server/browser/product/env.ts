// What a shopping check works with, as the app has it: the search service and the provider set in Settings, pages fetched
// by this server (public addresses only), Naget Search's context filter when there is a key for it, the US recall list,
// and the helper model.
import { countryName, languageName } from '../../../shared/app-me.ts';
import type { CheckSends } from '../../../shared/shop-check.ts';
import { aboutMe } from '../../apps/me.ts';
import type { DB } from '../../db.ts';
import { helper, helperName } from '../../helper.ts';
import { userLang } from '../../language/index.ts';
import { searchService } from '../../search/index.ts';
import { contextFilter } from '../../search/naget.ts';
import { nearest } from '../../search/page.ts';
import { missing } from '../../search/run.ts';
import type { SearchService } from '../../search/service.ts';
import { SearchError, type SearchQuery } from '../../search/types.ts';
import { loadFetched } from '../watch/load.ts';
import type { CheckEnv, CheckInput } from './check.ts';

const query = (text: string, categories: string[], k: number): SearchQuery => ({ text, k, sites: [], excludeSites: [], categories, languages: [], fileTypes: [], homepagesOnly: false, snippets: 'plain' });

const PASSAGE = 6000;

export function checkEnv(db: DB, service: () => SearchService | null = searchService): CheckEnv {
  const svc = () => {
    const s = service();
    if (!s) throw new Error('Search is not set up');
    return s;
  };
  return {
    async search(text, { categories, k, signal }) {
      const s = svc();
      const run = (cats: string[]) => s.searcher.search(query(text, cats, k), s.configured(), { signal: AbortSignal.any([signal, AbortSignal.timeout(60_000)]) });
      let out;
      try {
        out = await run(categories);
      } catch (e) {
        // A category the provider no longer takes: the words alone.
        if (!(e instanceof SearchError && e.kind === 'invalid' && categories.length)) throw e;
        out = await run([]);
      }
      if (out.failed.length) s.changed();
      return { results: out.results, ...(out.charged !== undefined ? { credits: out.charged } : {}) };
    },
    async categories() {
      const s = svc();
      // The live list, read once when it never was (it carries no word of any search).
      if (!s.categories.live) await s.refreshTaxonomy();
      return s.categories.live ? s.categoryIds() : [];
    },
    load: (url, signal) => loadFetched(url, { signal }),
    async passages(question, text, signal) {
      const s = service();
      const ctx = s?.naget().ctx;
      if (s && ctx) {
        try {
          const f = await contextFilter({ ...ctx, signal: AbortSignal.any([signal, AbortSignal.timeout(30_000)]) }, { query: question, text: text.slice(0, 200_000) });
          if (f.text) return f.text;
        } catch (e) {
          if (signal.aborted) throw e;
          if (e instanceof SearchError && e.kind !== 'invalid') s.searcher.noteError('naget', e);
        }
      }
      return nearest(text, question, PASSAGE);
    },
    async recalls(url, signal) {
      const r = await fetch(url, { signal, headers: { accept: 'application/json', 'user-agent': 'Hydor' } });
      if (!r.ok) throw new Error(`The recall list answered ${r.status}`);
      return r.json();
    },
    ask: (q) => helper(db, { system: q.system, prompt: q.prompt, maxTokens: q.maxTokens, timeoutMs: 120_000, task: 'checking a product', signal: q.signal }),
  };
}

/** The person's country, for the searches, and the language the points are written in. */
export function personOf(db: DB): Pick<CheckInput, 'country' | 'language'> {
  const { values } = aboutMe(db);
  const name = countryName(values.country);
  return { ...(values.country && name ? { country: { code: values.country, name } } : {}), language: languageName(values.language ?? userLang(db)) };
}

/** What a press sends where, as the line beside it says. */
export function sendsOf(db: DB, service: () => SearchService | null = searchService): CheckSends {
  const first = service()?.configured().find((c) => c.enabled && !missing(c));
  const { country } = personOf(db);
  return { search: first?.provider.name ?? 'your search provider', model: helperName(db), ...(country ? { country: country.name } : {}) };
}
