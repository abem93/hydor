# Search providers

How agents search the web, and how to add a search provider in one file. [Back to the README](../README.md).

Every agent the app runs (Claude Code, Codex, Custom and ACP agents) gets three tools on its session's own
MCP server: `web_search`, `read_page` and `find_media`.

## How a search is answered

A search goes to the providers in Settings → Search, in their order: the first one that is on answers, and when it can't
(no key, a limit reached, out of reach, a bot check), the next one does.

![Settings → Search: the providers in the order they are tried, each with its switch and its menu](guide/images/web-providers.webp)

```mermaid
flowchart TD
    A[An agent calls web_search] --> B[The first provider that is on]
    B -->|answers| C[Results, with the provider and the filters it could not keep to]
    B -->|cannot answer| D[The next provider]
    D -->|answers| C
    D -->|none left| E[Explain the failure and how to fix it]
```

- Agents and subagents use the order you set. Naget Search goes first by default. A tool call cannot change that order.
- Hydor disables native web search in Claude Code and Codex. It instructs external ACP agents to use `web_search` and declines native search requests that go through its permission checks. An external program can still make requests outside those checks.
- An empty result is a successful search. Invalid arguments go back to the agent for correction. A cancelled call stops.
- A provider that refuses searches because of a rate limit, exhausted allowance or missing credentials can rest until it accepts them again. A temporary outage affects only that search. A failed category lookup or page read never puts search on hold.
- The app can reuse results from the first provider for 10 minutes. It never caches a fallback response. The result names the provider, any earlier failures and any filters the provider could not apply.
- If every provider fails, the agent reports the problem. The next query follows the same order.

## The providers

| Provider | Key | Keeps a search to |
| --- | --- | --- |
| Naget Search (the default) | None needed: a free daily allowance; a key from naget.com gives more | Categories (papers, patents, filings, news, docs…), sites, dates, languages, PDFs, home pages, and the sentences of each page that answer the query |
| SearXNG | None: your instance's address | Sites, rough dates (the past day, week, month, year), a language, PDFs |
| Brave Search | Needed (there is a free plan) | Sites, dates, a language, PDFs |
| DuckDuckGo | None | Sites, rough dates, PDFs; a last resort, about 10 results a page |

When the agent sets no filter but the query's words state some, the app's helper model reads them first (`server/search/reader.ts`) and Naget Search searches the remaining words with them.

## The other two tools

### read_page

`read_page` reads a page through the app's safe fetch (public addresses only), in parts when it is long.

- Given a question, it returns only the parts of the page that answer it.
- That goes through Naget Search's context filter while Naget Search is on and has a key (unlike its searches, the filter takes no requests without one), else the paragraphs that share the most words with the question.
- A page's own picture (its `og:image`) comes at the end of its first part.

### find_media

`find_media` finds a picture, and a video when asked, for each of a list of things (or the rows of a table).

- **A picture:** the lead picture of the thing's own Wikipedia article when its title is the thing's name, else the `og:image` of its own page or of the first pages a search finds whose titles name it (never a site's logo, nor one picture for two things).
- **A video:** the first YouTube video a search of youtube.com finds whose title names it.
- Apps use it as a step, so their answers show pictures and trailers; the server keeps a copy of each picture when a run ends.

## Citations

Agents are asked to cite pages as `[1]` after what each backs and to end a reply with a `Sources:` list of just
those pages (`1. [Title](address)`). The pages (`shared/citations.ts`):

- take the list out of the text by the numbers the agent wrote;
- show each `[n]` as a chip with the site's icon (`GET /api/site-icon/:host`, fetched once from the site and kept);
- show the list as cards under the reply.

## Adding a provider

A provider is one file in `server/search/` that exports a `SearchProvider` (`server/search/types.ts`),
plus one line in `server/search/providers.ts`. Nothing else changes:

- Settings → Search shows it with a switch, its key or address field and a Test button.
- `web_search` lists it among the providers.
- The fallback order includes it.

1. Write the file, exporting a `SearchProvider`:

```ts
// server/search/example.ts
import { isoDay, plainText, request, SearchError, unsupported, withOperators, type SearchProvider, type SearchResult } from './types.ts';

export const example: SearchProvider = {
  id: 'example', // stable identifier used in Settings
  name: 'Example Search',
  description: 'One line for Settings: what it is and what it needs.',
  // What it can keep a search to; web_search tells the agent about the rest.
  caps: { maxK: 50, sites: true, excludeSites: true, categories: false, dates: true, languages: true, fileTypes: false, homepagesOnly: false, filteredSnippets: false },
  key: 'required', // or 'optional' (more with one) or 'none'
  keyUrl: 'https://example.com/api-keys',
  // url: { placeholder: 'https://search.example.org', required: true }, // for one the user runs
  enabledByDefault: false, // only providers that need nothing from the user start on
  async search(q, ctx) {
    if (!ctx.key) throw new SearchError('auth', 'Example Search needs a key (Settings → Search)');
    const p = new URLSearchParams({ q: withOperators(q), count: String(Math.min(q.k, 50)) });
    if (q.from) p.set('since', q.from);
    // request() turns a timeout, a 429 (with its Retry-After) and a 5xx into SearchErrors.
    const { data, res } = await request(ctx, 'Example Search', `https://api.example.com/search?${p}`, { headers: { authorization: `Bearer ${ctx.key}` } });
    if (res.status === 401 || res.status === 403) throw new SearchError('auth', 'Example Search did not accept the key', Date.now() + 10 * 60_000);
    if (!res.ok) throw new SearchError('unavailable', `Example Search answered ${res.status}`);
    const results: SearchResult[] = (data?.items ?? []).map((r: any) => ({ title: plainText(r.name), url: String(r.link), snippet: plainText(r.summary), date: isoDay(r.published) }));
    return { results, ignored: unsupported(q, this.caps) };
  },
};
```

2. Add it to the list in `server/search/providers.ts`:

```ts
// server/search/providers.ts
export const PROVIDERS: SearchProvider[] = [naget, searxng, brave, example, duckduckgo];
```

### What a provider gets and gives

**The query** (`SearchQuery`):

- the words, with `site:` and `filetype:` already read out of them;
- how many results (1 to 100);
- sites to keep to and to leave out;
- Naget's category ids;
- dates as `YYYY-MM-DD`;
- ISO language codes;
- file types (`html`, `pdf`);
- home pages only, and which snippets.

`withOperators(q)` writes sites and PDFs back as operators, for engines that take them in the query.

**Its settings** (`ProviderCtx`): the key and address from Settings, a signal to stop, and `fetch` (the tests pass their own).

- An optional `read?(q)` returns the query with the filters its words state (`null`: search it as written).
- It is given only to Naget Search's `search`, for `web_search`, and is implemented in `server/search/reader.ts` (the helper model, a few reads at a time, about 8 seconds, resting 10 minutes after two failures in a row).
- A query the agent already gave a filter is never read, and when the filters read find nothing (or Naget refuses them), Naget Search searches the query as written instead.

**Its answer** (`ProviderAnswer`): the results, the filters it `ignored`, and optionally `searched`: the query as the provider searched it, set when it read filters from the words. The tool shows those as the search's filter tags, with a note naming the words searched.

**Results** (`SearchResult`): title, address and snippet; a date, category, file type and language when it knows them. The tool numbers them for the agent to cite and marks them as outside data, so a provider never adds instructions of its own.

**Errors** (`SearchError`):

| Kind | Meaning | What happens |
| --- | --- | --- |
| `auth` | No key, a key refused | Passes the search on to the next provider |
| `credits` | An allowance used up | Passes it on |
| `limit` | Rate limited | Passes it on |
| `blocked` | A bot check | Passes it on |
| `unavailable` | Down, out of reach | Passes it on |
| `invalid` | The agent's arguments need fixing (an unknown category, say) | Goes back to the agent instead |

For a limit or refusal, give `retryAt` to let a provider rest until then.

## Testing it

1. Record a real answer (or write one from the provider's documentation) in `server/search/tests/fixtures/`.
2. Add a test beside the others in `server/search/search-test.ts` that feeds it through a fake `fetch` and checks the request and the normalized results.
3. Run the tests:

```bash
npm run check -- server/search/   # providers, fallback order, arguments, formats
node server/search/tests/live.ts                 # a few real calls (Naget Search, DuckDuckGo)
```
