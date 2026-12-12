// Naget Search: Naget's own Web Index (pages, papers, patents, filings, reference records), each
// document with a category, so a search can keep to papers, patents, news or people's home pages.
// No key is needed: anonymous searches draw on a free daily allowance per network, and a key from
// naget.com gives more. Searches go to POST /v1/search (mode "search", which Naget logs): the answer
// comes at once (200) or, when the search runs longer than the server's inline window, as a record to
// poll (202, then GET /v1/search/<id> and its /results). A server without that API (404/405, or 401/403
// to a search without a key) is searched the old way, POST /v1/web-index/search, remembered for an hour.
// Also here: the taxonomy (which categories exist, for the tool's description) and the context filter
// (the sentences of a page that answer a question, for read_page).
import type { NagetCredits } from '../../shared/search.ts';
import { request, isoDay, plainText, SearchError, type ProviderCtx, type SearchProvider, type SearchQuery, type SearchResult } from './types.ts';

export const NAGET_URL = 'https://naget.com';

/** The API's origin from what Settings holds: "https://naget.com", also given as ".../v1/". */
export const nagetBase = (url?: string) => (url?.trim() || NAGET_URL).replace(/\/+$/, '').replace(/\/v1$/, '');

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : typeof v === 'string' && v.trim() && Number.isFinite(+v) ? +v : undefined);
const str = (v: unknown) => (typeof v === 'string' && v ? v : undefined);

/**
 * What is left of the allowance, from an answer's `credits` object. Read loosely: the anonymous
 * allowance is new, so its exact fields may differ from a signed-in account's receipt.
 */
export function readCredits(c: unknown, at = Date.now()): NagetCredits | null {
  if (!c || typeof c !== 'object') return null;
  const o = c as Record<string, any>;
  const free = (o.free_usage ?? o.free ?? o.allowance ?? {}) as Record<string, any>;
  const remaining =
    num(o.remaining) ?? num(o.remaining_credits) ?? num(free.available_credits) ?? num(free.remaining) ?? num(o.free_available_credits) ?? num(o.available_credits) ?? num(o.remaining_balance_credits);
  const limit = num(o.limit) ?? num(o.daily_credits) ?? num(free.daily_credits) ?? num(free.limit) ?? num(o.daily_limit);
  if (remaining === undefined && limit === undefined) return null;
  const resetAt = str(o.reset_at) ?? str(o.resets_at) ?? str(o.quota_reset_at) ?? str(free.reset_at);
  return { remaining, limit, resetAt, at, exhausted: remaining !== undefined && remaining <= 0 };
}

/** A SearchError that also says which HTTP status it came from, so a caller can tell an old server from a refused key. */
type NagetError = SearchError & { status?: number };
const fail = (status: number, e: SearchError): NagetError => Object.assign(e, { status });

/** One call to Naget's API, its errors in plain words (and whether to stop asking for a while). */
async function call(ctx: ProviderCtx, path: string, body: unknown | null, timeoutMs: number, answered?: (res: Response) => void): Promise<any> {
  const headers: Record<string, string> = { accept: 'application/json', 'user-agent': 'Hydor' };
  if (body) headers['content-type'] = 'application/json';
  if (ctx.key) headers.authorization = `Bearer ${ctx.key}`;
  const { data, res } = await request(ctx, 'Naget Search', nagetBase(ctx.url) + path, { method: body ? 'POST' : 'GET', headers, body: body ? JSON.stringify(body) : undefined, timeoutMs });
  const credits = readCredits(data?.credits);
  if (res.ok) {
    if (credits) ctx.credits?.(credits);
    answered?.(res);
    return data;
  }
  const code = String(data?.error?.code ?? '');
  const message = String(data?.error?.message ?? '').trim();
  if (res.status === 402) {
    const resetAt = credits?.resetAt ?? str(data?.error?.details?.reset_at);
    ctx.credits?.({ ...credits, remaining: 0, resetAt, exhausted: true, at: Date.now() });
    const until = resetAt ? Date.parse(resetAt) : NaN;
    throw fail(402, new SearchError('credits', `Naget Search’s free allowance for today is used up${ctx.key ? '' : ' (a key from naget.com gives more)'}`, Number.isFinite(until) ? until : Date.now() + 3600_000));
  }
  if (res.status === 401 || res.status === 403) {
    if (!ctx.key) throw fail(res.status, new SearchError('auth', 'Naget Search needs a key for now: add one in Settings → Search', Date.now() + 10 * 60_000));
    const why = code === 'early_access_required' ? 'its account has no early access yet' : message || `${res.status}`;
    throw fail(res.status, new SearchError('auth', `Naget Search did not accept the key: ${why}`, Date.now() + 10 * 60_000));
  }
  if (res.status === 400 || res.status === 413 || res.status === 422) {
    const e = fail(res.status, new SearchError('invalid', `Naget Search: ${message || 'it could not take that request'}`));
    e.code = code;
    throw e;
  }
  throw fail(res.status, new SearchError('unavailable', `Naget Search answered ${res.status}${message ? `: ${message}` : ''}`, Date.now() + 30_000));
}

function scope(q: SearchQuery): Record<string, unknown> {
  const s: Record<string, unknown> = {};
  if (q.categories.length) s.categories = q.categories;
  if (q.sites.length) s.include_domains = q.sites;
  if (q.excludeSites.length) s.exclude_domains = q.excludeSites;
  if (q.from) s.start_date = q.from;
  if (q.to) s.end_date = q.to;
  if (q.homepagesOnly) s.homepages_only = true;
  if (q.languages.length) s.languages = q.languages;
  if (q.fileTypes.length === 1) s.file_types = q.fileTypes;
  return s;
}

/**
 * The body for POST /v1/search: the query as `input`, mode "search", and the options (how many results, the scope
 * under web_index, the page's filtered snippets when asked for). Naget does not read the filters a query's words
 * state (there is no parse_query): the app's helper model does, before the search (reader.ts).
 */
export function nagetSearchRequest(q: SearchQuery): Record<string, unknown> {
  const web_index = scope(q);
  const options: Record<string, unknown> = { search_depth: Math.max(1, Math.min(100, q.k)) };
  if (Object.keys(web_index).length) options.web_index = web_index;
  if (q.snippets === 'filtered') options.result_fields = ['filtered_snippet'];
  return { input: q.text, mode: 'search', options };
}

/**
 * The body for the old POST /v1/web-index/search, which only a server without POST /v1/search still answers (see
 * `search` below). Same scope as nagetSearchRequest, laid out the old way.
 */
export function nagetRequest(q: SearchQuery): Record<string, unknown> {
  const web_index = scope(q);
  const body: Record<string, unknown> = { query: q.text, k: Math.max(1, Math.min(100, q.k)) };
  if (Object.keys(web_index).length) body.web_index = web_index;
  if (q.snippets === 'filtered') body.result_fields = ['filtered_snippet'];
  return body;
}

// ---- searching: POST /v1/search, polled when it runs long, the old endpoint for an old server --------------

/** Servers (by address) that have no POST /v1/search yet, until when to search them the old way. */
const legacy = new Map<string, number>();
const LEGACY_FOR = 60 * 60_000;
/** Forget which servers are searched the old way (for the tests). */
export const forgetNagetLegacy = () => legacy.clear();

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    const t = setTimeout(() => (signal.removeEventListener('abort', onAbort), resolve()), ms);
    const onAbort = () => (clearTimeout(t), reject(signal.reason));
    signal.addEventListener('abort', onAbort, { once: true });
  });

/** A search's rows and the receipt that came with them (the one that says what it charged, else any). */
interface Found {
  data: unknown[];
  credits?: Record<string, any>;
  /** What the receipt belongs to: its operation, else the search's record. */
  receipt?: string;
}

function rows(data: any): unknown[] {
  if (!Array.isArray(data?.data)) throw new SearchError('unavailable', 'Naget Search sent no result list');
  return data.data;
}
const objectOf = (v: unknown): Record<string, any> | undefined => (v && typeof v === 'object' ? (v as Record<string, any>) : undefined);
const receiptOf = (data: any): string | undefined => str(data?.credits?.operation_id) ?? str(data?.id);

/** A search that ended in "failed", in plain words. */
const failed = (data: any) => {
  const why = typeof data?.error === 'string' ? data.error : str(data?.error?.message);
  return new SearchError('unavailable', `Naget Search could not finish the search${why ? `: ${why.trim()}` : ''}`, Date.now() + 30_000);
};

/** A Retry-After header in milliseconds (at most 10 s), when it has one. */
const retryAfter = (res: Response) => {
  const h = res.headers.get('retry-after');
  const v = h === null || h.trim() === '' ? NaN : Number(h);
  return Number.isFinite(v) && v >= 0 ? Math.min(v * 1000, 10_000) : undefined;
};

/** Whether an answer to the first call says the server has no POST /v1/search yet. */
const oldServer = (e: unknown, ctx: ProviderCtx) => {
  const status = (e as NagetError)?.status;
  return e instanceof SearchError && (status === 404 || status === 405 || (!ctx.key && (status === 401 || status === 403)));
};

/**
 * POST /v1/search: its rows at once (200), or, when the search is still running (202), after polling its record
 * until it has succeeded or failed and reading its results. Null when the server does not have this API.
 */
async function searchNew(ctx: ProviderCtx, q: SearchQuery, timeoutMs: number): Promise<Found | null> {
  const deadline = Date.now() + timeoutMs;
  const left = () => {
    const ms = deadline - Date.now();
    if (ms <= 0) throw new SearchError('unavailable', 'Naget Search did not answer in time');
    return ms;
  };
  let status = 0;
  let wait: number | undefined;
  let first: any;
  try {
    first = await call(ctx, '/v1/search', nagetSearchRequest(q), timeoutMs, (res) => ((status = res.status), (wait = retryAfter(res))));
  } catch (e) {
    if (oldServer(e, ctx)) return null;
    throw e;
  }
  let credits = objectOf(first?.credits);
  const state = String(first?.status ?? '');
  if (state === 'failed') throw failed(first);
  if (status !== 202 && state !== 'queued' && state !== 'running') return { data: rows(first), credits, receipt: receiptOf(first) };
  const id = str(first?.id);
  if (!id) throw new SearchError('unavailable', 'Naget Search answered without a search to wait for', Date.now() + 30_000);
  const at = `/v1/search/${encodeURIComponent(id)}`;
  // Poll as the server asks (Retry-After), else a second, then a little longer each time.
  wait ??= 1000;
  for (;;) {
    await sleep(Math.min(wait, left()), ctx.signal);
    let again: number | undefined;
    const record = await call(ctx, at, null, Math.min(20_000, left()), (res) => (again = retryAfter(res)));
    credits = { ...credits, ...objectOf(record?.credits) };
    const s = String(record?.status ?? '');
    if (s === 'failed') throw failed(record);
    if (s === 'succeeded') break;
    wait = again ?? Math.min(Math.max(wait * 1.5, 1000), 5000);
  }
  const results = await call(ctx, `${at}/results?limit=${Math.max(1, Math.min(100, q.k))}`, null, Math.min(30_000, left()));
  credits = { ...credits, ...objectOf(results?.credits) };
  return { data: rows(results), credits, receipt: str(credits?.operation_id) ?? id };
}

/** POST /v1/web-index/search: what servers without POST /v1/search answer. */
async function searchOld(ctx: ProviderCtx, q: SearchQuery, timeoutMs: number): Promise<Found> {
  const data = await call(ctx, '/v1/web-index/search', nagetRequest(q), timeoutMs);
  return { data: rows(data), credits: objectOf(data?.credits), receipt: receiptOf(data) };
}

/**
 * One search. A server that has no POST /v1/search (404 or 405, or, to a search without a key, 401 or 403: the old
 * server asked for a key there) is searched the old way, and asked for the new API again after an hour. With a key,
 * 401 and 403 stay what they are: the key was refused.
 */
async function search(ctx: ProviderCtx, q: SearchQuery, timeoutMs: number): Promise<Found> {
  const base = nagetBase(ctx.url);
  if ((legacy.get(base) ?? 0) > Date.now()) return searchOld(ctx, q, timeoutMs);
  const found = await searchNew(ctx, q, timeoutMs);
  if (found) return found;
  // Only remembered once the old endpoint has answered: a key that is needed there too says nothing about this server.
  const old = await searchOld(ctx, q, timeoutMs);
  legacy.set(base, Date.now() + LEGACY_FOR);
  return old;
}

/** One of Naget's results, normalized. A category comes as "tier2/pubmed": its last part is the id. */
export function nagetResult(r: any): SearchResult | null {
  const url = str(r?.url);
  if (!url) return null;
  const filtered = typeof r.filtered_snippet === 'string' ? r.filtered_snippet.trim() : undefined;
  return {
    title: plainText(r.title) || url,
    url,
    snippet: plainText(r.snippet),
    filtered,
    date: isoDay(r.date),
    category: str(r.category)?.split('/').pop(),
    fileType: r.file_type === 'pdf' || r.file_type === 'html' ? r.file_type : undefined,
    language: str(r.language),
  };
}

export const naget: SearchProvider = {
  id: 'naget',
  name: 'Naget Search',
  description: 'Naget’s own index of the web, papers, patents and filings. Free daily searches without a key; a key gives more.',
  caps: { maxK: 100, sites: true, excludeSites: true, categories: true, dates: true, languages: true, fileTypes: true, homepagesOnly: true, filteredSnippets: true },
  key: 'optional',
  keyUrl: 'https://naget.com',
  url: { placeholder: NAGET_URL, required: false, default: NAGET_URL },
  enabledByDefault: true,
  async search(q, ctx) {
    // Reading each page for filtered snippets takes a while.
    const timeout = q.snippets === 'filtered' ? 120_000 : 45_000;
    // What the searches took of the allowance, as each one's receipt says: a receipt counts once, however many of a
    // search's answers (the first, the polls, the results) carried it.
    let charged: number | undefined;
    const receipts = new Set<string>();
    const results = (found: Found) => {
      const c = num(found.credits?.charged_credits);
      if (c !== undefined && !(found.receipt && receipts.has(found.receipt))) {
        if (found.receipt) receipts.add(found.receipt);
        charged = (charged ?? 0) + c;
      }
      return found.data.map(nagetResult).filter((r): r is SearchResult => !!r);
    };
    const read = ctx.read ? await ctx.read(q).catch(() => null) : null;
    if (read) {
      try {
        const found = results(await search(ctx, read, timeout));
        // Filters read from the words can rule everything out ("PDF annual reports" as SEC filings, which are not
        // PDFs): then the words as written answer instead.
        if (found.length) return { results: found, searched: read, charged };
      } catch (e) {
        // Naget refused the filters that were read: search the words as written instead.
        if (!(e instanceof SearchError && e.kind === 'invalid')) throw e;
      }
    }
    const found = results(await search(ctx, q, timeout));
    return { results: found, charged };
  },
};

// ---- the taxonomy: which categories exist ------------------------------------------------------------

export interface NagetCategory {
  id: string;
  label: string;
  group: 'collection' | 'page_type' | string;
  description?: string;
}

export interface Taxonomy {
  categories: NagetCategory[];
  languages: { id: string; label: string }[];
  /** Read from Naget (else the list below, from its documentation). */
  live: boolean;
  at: number;
}

/** What the API reference lists, for when the taxonomy cannot be read (no key yet, offline). */
export const FALLBACK_TAXONOMY: Taxonomy = {
  live: false,
  at: 0,
  languages: [],
  categories: [
    ['academic', 'Scholarly papers', 'page_type', 'all the scholarly collections: Semantic Scholar, OpenAlex, PubMed, Europe PMC, S2ORC, arXiv, ACL Anthology, DBLP'],
    ['news', 'News', 'page_type'],
    ['docs', 'Documentation', 'page_type'],
    ['howto', 'How-to guides', 'page_type'],
    ['discussion', 'Discussions', 'page_type', 'forums and Q&A, Stack Exchange and Reddit included'],
    ['reference', 'Reference', 'page_type', 'encyclopedias, Wikipedia included'],
    ['data', 'Data', 'page_type', 'datasets'],
    ['article', 'Articles', 'page_type'],
    ['arxiv', 'arXiv', 'collection', 'preprints'],
    ['pubmed', 'PubMed', 'collection', 'biomedical papers'],
    ['europepmc', 'Europe PMC', 'collection'],
    ['semantic-scholar', 'Semantic Scholar', 'collection'],
    ['openalex', 'OpenAlex', 'collection'],
    ['acl-anthology', 'ACL Anthology', 'collection'],
    ['dblp', 'DBLP', 'collection'],
    ['uspto', 'US patents', 'collection'],
    ['sec-filings', 'SEC filings', 'collection', 'company filings'],
    ['wikipedia', 'Wikipedia', 'collection'],
    ['stackexchange', 'Stack Exchange', 'collection'],
    ['reddit', 'Reddit', 'collection'],
    ['wikihow', 'wikiHow', 'collection'],
    ['datasets', 'Datasets', 'collection'],
  ].map(([id, label, group, description]) => ({ id, label, group, description })),
};

export async function fetchTaxonomy(ctx: ProviderCtx): Promise<Taxonomy> {
  const data = await call(ctx, '/v1/web-index/taxonomy', null, 20_000);
  const categories: NagetCategory[] = (Array.isArray(data?.categories) ? data.categories : [])
    .filter((c: any) => str(c?.id))
    .map((c: any) => ({ id: String(c.id), label: str(c.label) ?? String(c.id), group: str(c.group) ?? 'page_type', description: str(c.description) }));
  if (!categories.length) throw new SearchError('unavailable', 'Naget Search sent no categories');
  const languages = (Array.isArray(data?.languages) ? data.languages : []).filter((l: any) => str(l?.id)).map((l: any) => ({ id: String(l.id), label: str(l.label) ?? String(l.id) }));
  return { categories, languages, live: true, at: Date.now() };
}

// ---- the context filter: the parts of a page that answer a question -----------------------------------

export interface Filtered {
  text: string;
  title?: string;
  url?: string;
  inputWords?: number;
  keptWords?: number;
}

/** The sentences of a page (by its address, or its text) that answer `query`. */
export async function contextFilter(ctx: ProviderCtx, body: { query: string; url: string } | { query: string; text: string }): Promise<Filtered> {
  const data = await call(ctx, '/v1/context-filter', body, 90_000);
  return { text: String(data?.filtered_snippet ?? '').trim(), title: str(data?.title), url: str(data?.url), inputWords: num(data?.input_words), keptWords: num(data?.kept_words) };
}
