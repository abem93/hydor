// Script tests for clean search results (shared/serp.ts, server/browser/serp.ts, serp-routes.ts): the match patterns and the lists'
// lookups (a site covers its subdomains, the most specific entry wins, uBlacklist patterns are read as sites), the redirect links of
// each engine, the desktop app's twin of those lookups (desktop/serp-core.cjs) giving the same answers, the layouts shipped with the
// app (valid, one for each engine, Google's other tabs excluded), each layout read against a hand-built results page in a real headless
// Chromium (the same code the frame preload uses to read a result's address), Hide AI overviews' `udm=14`, the two lists in the database
// (cap, a site in one list at most, export), the layouts' fetching with a made-up network (a higher version wins, ETag, the last good
// copy stays, a page that is not a layout is refused, nothing of yours in the request), what tells the desktop app, and that agents are
// refused every route.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/browser/serp-test.ts
//   DATA_DIR=/tmp/hydor-test-serp node dist/dev/serp-test.js
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import type { BrowsingPrefs } from '../../shared/browser.ts';
import { layoutProblems, matchesAny, modeFor, normalizeSite, parseSiteLines, patternRegex, SERP_DEFAULTS, SERP_ENGINES, SERP_MAX_SITES, siteOfAddress, unwrapAddress, type SerpLayout, type SerpMode } from '../../shared/serp.ts';
import { HttpError } from '../auth.ts';
import { openDb } from '../db.ts';
import type { Deps } from '../features/types.ts';
import { ruleFor } from '../guide/api.ts';
import { pickRunnableChrome } from './chrome.ts';
import { withoutAiOverview } from './browsing.ts';
import { blockedMatcher, exportSites, LAYOUT_URL, listSites, putSites, removeSite, SerpLayouts, SHIPPED_DIR, sitesMap } from './serp.ts';
import { serpRoutes, TweaksHub } from './serp-routes.ts';
import { buildIndex } from './tweaks-index.ts';

if (!process.env.DATA_DIR?.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

let passed = 0;
let failed = 0;
const check = async (name: string, fn: () => Promise<void> | void) => {
  try {
    await fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}\n     ${(e as Error).message.split('\n').join('\n     ')}`);
    process.exitCode = 1;
  }
};

const dir = process.env.DATA_DIR!;
fs.mkdirSync(dir, { recursive: true });
let n = 0;
const fresh = () => openDb(path.join(dir, `serp-${++n}-${process.pid}.db`), { cacheMb: 8 });
const require = createRequire(import.meta.url);
const core = require(path.join(APP(), 'desktop', 'serp-core.cjs')) as {
  patternRegex(p: string): RegExp | null;
  matchesAny(r: RegExp[], u: string): boolean;
  normalizeSite(s: string): string;
  siteOfAddress(u: string): string;
  modeFor(h: string, m: Map<string, SerpMode>): SerpMode | null;
  unwrapAddress(h: string, u?: unknown): string;
};
function APP() {
  // dist/dev/serp-test.js runs from a built copy: the app's folder is where catalog/ is.
  let d = path.dirname(new URL(import.meta.url).pathname);
  for (let i = 0; i < 6; i++) {
    if (fs.existsSync(path.join(d, 'catalog', 'search-layouts'))) return d;
    d = path.dirname(d);
  }
  return process.cwd();
}

const layoutFile = (e: string) => JSON.parse(fs.readFileSync(path.join(SHIPPED_DIR, `${e}.json`), 'utf8')) as SerpLayout;
const b64url = (s: string) => Buffer.from(s).toString('base64url');

async function main() {
  // ---- match patterns ----
  await check('match patterns: a star in the host is a first label or all of it, a star elsewhere is any text, an address without its #fragment', () => {
    assert.ok(matchesAny(['https://www.google.com/search?*'], 'https://www.google.com/search?q=a+b#x'));
    assert.ok(!matchesAny(['https://www.google.com/search?*'], 'https://www.google.com.evil.example/search?q=a'));
    assert.ok(!matchesAny(['https://www.google.com/search?*'], 'https://google.com/search?q=a'));
    assert.ok(matchesAny(['https://*.startpage.com/do/*'], 'https://www.startpage.com/do/search?q=a'));
    assert.ok(matchesAny(['*://*.example.com/*'], 'http://example.com/x'), 'a leading "*." takes the bare host too');
    assert.ok(matchesAny(['https://www.google.*/search?*'], 'https://www.google.co.uk/search?q=a'));
    assert.equal(patternRegex('https://ex*mple.com/'), null, 'a star in the middle of a host is not a pattern');
    assert.equal(patternRegex('not a pattern'), null);
  });

  // ---- sites and the lists' lookups ----
  await check('sites: www. is not part of one, an address names its host, anything else is not a site', () => {
    assert.equal(normalizeSite(' WWW.Example.COM. '), 'example.com');
    assert.equal(normalizeSite('example'), '');
    assert.equal(normalizeSite('exa mple.com'), '');
    assert.equal(normalizeSite('http://example.com'), '');
    assert.equal(siteOfAddress('https://www.example.com/a?b=c'), 'example.com');
    assert.equal(siteOfAddress('ftp://example.com/'), '');
    assert.equal(siteOfAddress('not an address'), '');
  });

  await check('lookups: a site covers its subdomains and the most specific entry wins', () => {
    const m = new Map<string, SerpMode>([
      ['example.com', 'never'],
      ['docs.example.com', 'first'],
    ]);
    assert.equal(modeFor('example.com', m), 'never');
    assert.equal(modeFor('www.example.com', m), 'never');
    assert.equal(modeFor('blog.example.com', m), 'never');
    assert.equal(modeFor('docs.example.com', m), 'first', 'docs. beats example.com');
    assert.equal(modeFor('api.docs.example.com', m), 'first', 'and covers its own subdomains');
    assert.equal(modeFor('notexample.com', m), null, 'a longer name is not a subdomain');
    assert.equal(modeFor('example.org', m), null);
  });

  await check('import: sites, *.sites and uBlacklist match patterns are read as sites; paths, regular expressions and comments are not', () => {
    const r = parseSiteLines(
      ['# my list', '', 'example.com', '*.spam.example', '*://*.pinterest.com/*', 'https://quora.com/*', '// another comment', '*://example.org/path/*', '/regex.*/', 'not a site', 'EXAMPLE.com'].join('\n'),
    );
    assert.deepEqual(r.sites, ['example.com', 'spam.example', 'pinterest.com', 'quora.com']);
    assert.equal(r.skipped, 3, 'a path, a regular expression and words');
    assert.deepEqual(parseSiteLines('').sites, []);
  });

  // ---- redirect links ----
  await check('redirect links: Bing (a1 + base64url), DuckDuckGo (uddg), Google (q or url); a link that is not one stays', () => {
    const real = 'https://blocked.example/post?x=1&y=é';
    const bing = layoutFile('bing').pages[0].results[0].unwrap!;
    assert.equal(unwrapAddress(`https://www.bing.com/ck/a?!&&p=abc&u=a1${b64url(real)}&ntb=1`, bing), real);
    assert.equal(unwrapAddress('https://www.bing.com/ck/a?!&&p=abc&u=a1bm90IGEgdXJs&ntb=1', bing), 'https://www.bing.com/ck/a?!&&p=abc&u=a1bm90IGEgdXJs&ntb=1', 'what does not decode to an address stays');
    assert.equal(unwrapAddress('https://example.org/a', bing), 'https://example.org/a', 'a direct link is the address');
    const ddg = layoutFile('duckduckgo').pages[0].results[0].unwrap!;
    assert.equal(unwrapAddress(`//duckduckgo.com/l/?uddg=${encodeURIComponent(real)}&rut=1`, ddg), real);
    const goog = layoutFile('google').pages[0].results[0].unwrap!;
    assert.equal(unwrapAddress(`/url?sa=t&q=${encodeURIComponent(real)}&ved=x`, goog), real, 'a relative /url link too');
    assert.equal(unwrapAddress(`https://www.google.com/url?q=${encodeURIComponent(real)}`, goog), real);
    assert.equal(unwrapAddress('https://www.google.com/url?q=javascript:alert(1)', goog), 'https://www.google.com/url?q=javascript:alert(1)', 'only web addresses count');
  });

  await check('the desktop app’s twin of the lookups answers as shared/serp.ts does', () => {
    const sites = ['example.com', 'www.Example.com', 'a.b.c.example', 'xn--nxasmq6b.example', '.', '', 'localhost', 'a_b.example', ' spaced.example ', 'x'.repeat(260) + '.com'];
    for (const s of sites) assert.equal(core.normalizeSite(s), normalizeSite(s), `normalizeSite(${JSON.stringify(s)})`);
    for (const u of ['https://www.example.com/a', 'http://a.b/c', 'ftp://x.example/', 'nope', 'https://127.0.0.1/', 'file:///x']) assert.equal(core.siteOfAddress(u), siteOfAddress(u), `siteOfAddress(${u})`);
    const map = new Map<string, SerpMode>([['example.com', 'never'], ['docs.example.com', 'first']]);
    for (const h of ['example.com', 'www.example.com', 'docs.example.com', 'x.docs.example.com', 'other.org', 'EXAMPLE.com.']) assert.equal(core.modeFor(h, map), modeFor(h, map), `modeFor(${h})`);
    const pats = ['https://www.google.com/search?*', '*://*.example.com/*', 'https://*.startpage.com/do/*', 'https://www.google.*/search?*', 'https://html.duckduckgo.com/html/', 'bad', 'https://a*b.com/'];
    const urls = ['https://www.google.com/search?q=a#x', 'http://example.com/x', 'https://www.startpage.com/do/search?q=a', 'https://www.google.de/search?q=a', 'https://html.duckduckgo.com/html/', 'https://html.duckduckgo.com/html/?q=a', 'https://evil.example/https://www.google.com/search?q=a'];
    for (const u of urls) assert.equal(core.matchesAny(pats.map((p) => core.patternRegex(p)).filter((r): r is RegExp => !!r), u), matchesAny(pats, u), `matchesAny(${u})`);
    const un = { match: '^https?://[^/]*bing\\.com/ck/', param: 'u', encoding: 'base64url', skip: 2 };
    const href = `https://www.bing.com/ck/a?u=a1${b64url('https://x.example/ü')}`;
    assert.equal(core.unwrapAddress(href, un), unwrapAddress(href, un as never));
    assert.equal(core.unwrapAddress(href, un), 'https://x.example/ü', 'the twin decodes UTF-8 too');
  });

  // ---- the shipped layouts ----
  await check('the layouts that ship: one for each engine, valid, named after it, and every selector is safe', () => {
    const files = fs.readdirSync(SHIPPED_DIR).filter((f) => f.endsWith('.json') && f !== 'schema.json').sort();
    assert.deepEqual(files, SERP_ENGINES.map((e) => `${e}.json`).sort());
    for (const f of files) {
      const l = JSON.parse(fs.readFileSync(path.join(SHIPPED_DIR, f), 'utf8'));
      assert.deepEqual(layoutProblems(l), [], f);
      assert.equal(l.engine, path.basename(f, '.json'));
    }
    assert.ok(fs.existsSync(path.join(SHIPPED_DIR, 'schema.json')), 'the schema is beside them');
  });

  await check('layoutProblems refuses what could break a style sheet or the page: braces, @rules, comments, unknown fields, bad patterns', () => {
    const ok = layoutFile('brave');
    assert.deepEqual(layoutProblems(ok), []);
    const bad = (mut: (l: SerpLayout & Record<string, any>) => void) => {
      const l = JSON.parse(JSON.stringify(ok));
      mut(l);
      return layoutProblems(l);
    };
    assert.ok(bad((l) => (l.pages[0].ai = ['a { color: red }'])).length);
    assert.ok(bad((l) => (l.pages[0].sponsored = ['@import url(x)'])).length);
    assert.ok(bad((l) => (l.pages[0].results[0].root = '.a /* x */')).length);
    assert.ok(bad((l) => (l.extra = 1)).length);
    assert.ok(bad((l) => (l.pages[0].matches = ['nonsense'])).length);
    assert.ok(bad((l) => (l.version = 0)).length);
    assert.ok(bad((l) => (l.pages[0].exclude = '(')).length);
    assert.ok(bad((l) => (l.pages[0].results[0].unwrap = { match: '(', param: 'u' })).length);
    assert.ok(bad((l) => (l.pages = [])).length);
    assert.ok(layoutProblems(null).length && layoutProblems([]).length && layoutProblems('x').length);
  });

  await check('Google’s layout covers its country addresses and leaves out its other tabs (images, news, videos), but not the Web filter', () => {
    const l = layoutFile('google');
    const pg = l.pages[0];
    assert.ok(pg.matches.length > 150, `${pg.matches.length} country addresses`);
    const page = (u: string) => matchesAny(pg.matches, u) && !(pg.exclude && new RegExp(pg.exclude).test(u));
    assert.ok(page('https://www.google.com/search?q=a'));
    assert.ok(page('https://www.google.co.uk/search?q=a'));
    assert.ok(page('https://www.google.com/search?q=a&udm=14'), 'the Web filter is the plain results');
    assert.ok(!page('https://www.google.com/search?q=a&udm=2'), 'images');
    assert.ok(!page('https://www.google.com/search?q=a&tbm=isch'));
    assert.ok(!page('https://www.google.com/search?tbm=nws&q=a'));
    assert.ok(!page('https://www.google.com/maps/search/a'));
  });

  // ---- each layout against a results page, in a real browser ----
  const fixtureDir = path.join(APP(), 'server', 'browser', 'fixtures', 'serp');
  const chrome = pickRunnableChrome('');
  if (!chrome) console.log('skip the layouts against a real browser: no Chromium found');
  else
    await check('each layout reads its hand-built results page in a real browser: four results in order, their sites (a redirect link and a line of text too), the AI box and the ads found', () => {
      const index = JSON.parse(fs.readFileSync(path.join(fixtureDir, 'index.json'), 'utf8')) as Record<string, string>;
      const coreText = fs.readFileSync(path.join(APP(), 'desktop', 'serp-core.cjs'), 'utf8');
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-serp-chrome-'));
      try {
        for (const [name, address] of Object.entries(index)) {
          const engine = name.replace(/-html$/, '');
          const layout = layoutFile(engine);
          const page = layout.pages.find((p) => matchesAny(p.matches, address) && !(p.exclude && new RegExp(p.exclude).test(address)));
          assert.ok(page, `${name}: ${address} belongs to a page of the layout`);
          const own = new URL(address).hostname;
          const script = `<script>const module={exports:{}};${coreText}\nconst core=module.exports;const page=${JSON.stringify(page)};
const out={sites:[],ai:0,sponsored:0};
for(const rule of page.results){for(const el of document.querySelectorAll(rule.root)){const a=core.addressOf(el,rule,${JSON.stringify(own)},${JSON.stringify(address)});out.sites.push(a?a.site:null);}}
for(const s of page.ai)if(document.querySelector(s))out.ai++;
for(const s of page.sponsored)if(document.querySelector(s))out.sponsored++;
document.documentElement.setAttribute('data-out',JSON.stringify(out));</script>`;
          const file = path.join(tmp, `${name}.html`);
          fs.writeFileSync(file, fs.readFileSync(path.join(fixtureDir, `${name}.html`), 'utf8').replace('</body>', () => `${script}</body>`));
          const r = spawnSync(chrome.path, ['--headless', '--no-sandbox', '--disable-gpu', '--disable-software-rasterizer', '--password-store=basic', '--use-mock-keychain', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${path.join(tmp, 'profile')}`, '--dump-dom', `file://${file}`], { encoding: 'utf8', timeout: 40_000 });
          const m = /data-out='([^']*)'|data-out="([^"]*)"/.exec(r.stdout ?? '');
          assert.ok(m, `${name}: the page ran (${(r.stderr ?? '').slice(0, 200)})`);
          const out = JSON.parse((m[1] ?? m[2]).replace(/&quot;/g, '"').replace(/&amp;/g, '&')) as { sites: (string | null)[]; ai: number; sponsored: number };
          assert.deepEqual(out.sites, ['example.org', 'blocked.example', 'docs.example.com', 'news.example.net'], `${name}: the results, in order`);
          assert.ok(out.sponsored >= 1, `${name}: its ads are found`);
          if (page.ai.length) assert.ok(out.ai >= 1, `${name}: its AI box is found`);
        }
      } finally {
        fs.rmSync(tmp, { recursive: true, force: true });
      }
    });

  // ---- Hide AI overviews: Google's Web filter ----
  await check('Hide AI overviews: Google’s own searches get udm=14; another engine, another path or a udm already there stays', () => {
    assert.equal(withoutAiOverview('https://www.google.com/search?q=a+b'), 'https://www.google.com/search?q=a+b&udm=14');
    assert.equal(withoutAiOverview('https://www.google.co.uk/search?q=a'), 'https://www.google.co.uk/search?q=a&udm=14');
    assert.equal(withoutAiOverview('https://www.google.com/search?q=a&udm=2'), 'https://www.google.com/search?q=a&udm=2');
    assert.equal(withoutAiOverview('https://www.bing.com/search?q=a'), 'https://www.bing.com/search?q=a');
    assert.equal(withoutAiOverview('https://www.google.com/maps?q=a'), 'https://www.google.com/maps?q=a');
    assert.equal(withoutAiOverview('https://evil.example/www.google.com/search?q=a'), 'https://evil.example/www.google.com/search?q=a');
    assert.equal(withoutAiOverview('nonsense'), 'nonsense');
  });

  // ---- the two lists in the database ----
  await check('the lists: a site is in one list at most (adding moves it), www. and case do not matter, a list exports as lines, removing says whether it was there', () => {
    const db = fresh();
    assert.equal(putSites(db, ['Example.com', 'www.example.com', 'spam.example'], 'never'), 2, 'the same site twice is one');
    assert.equal(putSites(db, ['example.com'], 'never'), 0, 'already there');
    assert.equal(putSites(db, ['example.com', 'docs.example.com'], 'first'), 2);
    assert.deepEqual(listSites(db), { never: ['spam.example'], first: ['docs.example.com', 'example.com'] });
    assert.equal(exportSites(db, 'first'), 'docs.example.com\nexample.com');
    assert.equal(removeSite(db, 'WWW.spam.example'), true);
    assert.equal(removeSite(db, 'spam.example'), false);
    assert.equal(removeSite(db, 'not a site'), false);
    assert.deepEqual([...sitesMap(db)].sort(), [['docs.example.com', 'first'], ['example.com', 'first']]);
    assert.throws(() => putSites(db, ['a.example'], 'bad' as never), HttpError);
  });

  await check('the lists hold at most 5 000 sites, and a bigger import is refused whole, with the number', () => {
    const db = fresh();
    const many = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => `site${from + i}.example`);
    assert.equal(putSites(db, many(0, SERP_MAX_SITES), 'never'), SERP_MAX_SITES);
    assert.throws(() => putSites(db, ['one-more.example'], 'never'), /5,000/);
    assert.equal(listSites(db).never.length, SERP_MAX_SITES, 'nothing was added');
    assert.equal(putSites(db, ['site1.example'], 'first'), 1, 'moving one needs no room');
  });

  await check('blockedMatcher: only Never show, subdomains too, only web addresses; none when the list has none', () => {
    const db = fresh();
    assert.equal(blockedMatcher(db), null);
    putSites(db, ['example.com'], 'never');
    putSites(db, ['docs.example.com'], 'first');
    const m = blockedMatcher(db)!;
    assert.equal(m('https://www.example.com/a'), true);
    assert.equal(m('https://blog.example.com/a'), true);
    assert.equal(m('https://docs.example.com/a'), false, 'Show first is more specific');
    assert.equal(m('https://example.org/'), false);
    assert.equal(m('mailto:a@example.com'), false);
    assert.equal(m('nonsense'), false);
  });

  // ---- the layouts, fetched ----
  const bump = (e: string, v: number, mut?: (l: SerpLayout) => void): string => {
    const l = layoutFile(e);
    l.version = v;
    mut?.(l);
    return JSON.stringify(l);
  };
  const net = (answer: (url: string, init: RequestInit, n: number) => Response) => {
    const calls: { url: string; init: RequestInit }[] = [];
    const f = (async (url: string | URL | Request, init: RequestInit = {}) => {
      calls.push({ url: String(url), init });
      return answer(String(url), init, calls.length - 1);
    }) as typeof fetch;
    return { f, calls };
  };
  const layoutsIn = (d: string, f: typeof fetch, now = () => 1_000_000_000_000) => new SerpLayouts({ dir: d, fetch: f, now });
  const version = (l: SerpLayouts, e: string) => l.infos().find((i) => i.engine === e)?.version;

  await check('layouts: the app’s own are used with no network; a fetched one with a higher version wins, a lower one is ignored; the request carries nothing of yours', async () => {
    const d = fs.mkdtempSync(path.join(dir, 'layouts-'));
    const own = layoutFile('bing').version;
    const { f, calls } = net((url) => (url === LAYOUT_URL('bing') ? new Response(bump('bing', own + 1), { status: 200, headers: { etag: '"v2"' } }) : url === LAYOUT_URL('brave') ? new Response(bump('brave', 0.5 as never), { status: 200 }) : new Response('', { status: 404 })));
    const l = layoutsIn(d, f);
    assert.equal(version(l, 'bing'), own);
    assert.equal(l.infos().find((i) => i.engine === 'bing')?.source, 'app');
    const r = await l.update({ force: true });
    assert.deepEqual(r.fetched, ['bing']);
    assert.ok(r.failed.includes('google'), 'a 404 is a failure, and what is in use stays');
    assert.equal(version(l, 'bing'), own + 1);
    assert.equal(l.infos().find((i) => i.engine === 'bing')?.source, 'fetched');
    assert.equal(version(l, 'brave'), layoutFile('brave').version, 'a layout that is not valid is no answer');
    for (const c of calls) {
      assert.match(c.url, /^https:\/\/raw\.githubusercontent\.com\/algoprog\/hydor\/main\/catalog\/search-layouts\/[a-z-]+\.json$/, 'no query, no path of yours');
      const h = new Headers(c.init.headers);
      assert.deepEqual([...h.keys()].sort().filter((k) => k !== 'if-none-match'), ['accept'], 'no cookie, no identity');
    }
    // A new run of the app finds what was kept.
    assert.equal(version(layoutsIn(d, net(() => new Response('', { status: 500 })).f), 'bing'), own + 1);
  });

  await check('layouts: the ETag is sent back and a 304 keeps the copy; a failure keeps the last good one and is tried again in an hour; four days between looks', async () => {
    const d = fs.mkdtempSync(path.join(dir, 'layouts-'));
    const own = layoutFile('bing').version;
    let clock = 1_000_000_000_000;
    let mode: 'ok' | '304' | 'down' = 'ok';
    const { f, calls } = net((url, init) => {
      if (!url.endsWith('/bing.json')) return new Response('', { status: 404 });
      if (mode === 'down') return new Response('nope', { status: 503 });
      if (mode === '304') return new Response(null, { status: 304 });
      return new Response(bump('bing', own + 5), { status: 200, headers: { etag: '"abc"' } });
    });
    const l = layoutsIn(d, f, () => clock);
    await l.update({ force: true });
    assert.equal(version(l, 'bing'), own + 5);
    mode = '304';
    clock += 5 * 86_400_000;
    const before = calls.length;
    await l.update();
    const bingCalls = calls.slice(before).filter((c) => c.url.endsWith('/bing.json'));
    assert.equal(bingCalls.length, 1, 'due after four days');
    assert.equal(new Headers(bingCalls[0].init.headers).get('if-none-match'), '"abc"');
    assert.equal(version(l, 'bing'), own + 5);
    const n1 = calls.length;
    await l.update();
    assert.equal(calls.length, n1, 'not due again at once');
    mode = 'down';
    clock += 5 * 86_400_000;
    await l.update();
    assert.equal(version(l, 'bing'), own + 5, 'the last good copy stays');
    const n2 = calls.length;
    clock += 30 * 60_000;
    await l.update();
    assert.equal(calls.length, n2, 'a failure is not tried again within the hour');
    clock += 40 * 60_000;
    mode = 'ok';
    await l.update();
    assert.ok(calls.length > n2, 'but after it');
  });

  await check('layouts: a page that is not a layout, one of another engine or an oversize one is no answer', async () => {
    const d = fs.mkdtempSync(path.join(dir, 'layouts-'));
    const answers: Record<string, string> = {
      'google.json': '<html>captive portal</html>',
      'bing.json': bump('google', 99),
      'brave.json': 'x'.repeat(300_000),
      'ecosia.json': bump('ecosia', 50, (l) => (l.pages[0].ai = ['a{b}'])),
    };
    const l = layoutsIn(d, net((url) => new Response(answers[url.split('/').pop()!] ?? '', { status: answers[url.split('/').pop()!] ? 200 : 404 })).f);
    const r = await l.update({ force: true });
    assert.deepEqual(r.fetched, []);
    for (const e of ['google', 'bing', 'brave', 'ecosia']) assert.equal(version(l, e), layoutFile(e).version, e);
  });

  await check('layouts: the app tells the desktop app when what is in use changes, and the index carries the layouts and both lists', async () => {
    const d = fs.mkdtempSync(path.join(dir, 'layouts-'));
    const db = fresh();
    putSites(db, ['spam.example'], 'never');
    putSites(db, ['docs.example.com'], 'first');
    const sent: any[] = [];
    const prefs = { siteTweaks: true, tweaksOffSites: ['Off.Example.com'], serp: { ...SERP_DEFAULTS, hideAi: true } } as BrowsingPrefs;
    const own = layoutFile('bing').version;
    const hub = new TweaksHub(db, () => prefs, (m) => (sent.push(m), true), { dir: d, fetch: net((u) => (u.endsWith('/bing.json') ? new Response(bump('bing', own + 1), { status: 200 }) : new Response('', { status: 404 }))).f });
    hub.push();
    const m = sent[0];
    assert.equal(m.type, 'browser-tweaks');
    assert.equal(m.on, true);
    assert.deepEqual(m.offSites, ['off.example.com']);
    assert.deepEqual(m.serp.never, ['spam.example']);
    assert.deepEqual(m.serp.first, ['docs.example.com']);
    assert.equal(m.serp.hideAi, true);
    assert.equal(m.serp.hideSponsored, true);
    assert.equal(m.serp.layouts.length, 6);
    await hub.layouts.update({ force: true });
    assert.equal(sent.length, 2, 'a newer layout is pushed');
    assert.equal(sent[1].serp.layouts.find((l: SerpLayout) => l.engine === 'bing').version, own + 1);
    // Without a layout there is nothing for a page to be matched against.
    assert.equal(buildIndex({ prefs, layouts: [], sites: new Map() }).serp, null);
    hub.stop();
  });

  // ---- the routes ----
  await check('routes: switches and lists change and the app is told each time; mistakes are refused in plain words; agents are refused every one', async () => {
    const db = fresh();
    const sent: any[] = [];
    let prefs = { siteTweaks: true, tweaksOffSites: [], serp: { ...SERP_DEFAULTS } } as unknown as BrowsingPrefs;
    const setPrefs = (_: unknown, p: Record<string, unknown>) => (prefs = { ...prefs, serp: { ...prefs.serp, ...(p.serp as object) } } as BrowsingPrefs);
    const app = Fastify();
    app.setErrorHandler((err: Error, _req, reply) => void reply.code(err instanceof HttpError ? err.status : 500).send({ error: err.message }));
    const hub = new TweaksHub(db, () => prefs, (m) => (sent.push(m), true), { dir: fs.mkdtempSync(path.join(dir, 'layouts-')), fetch: net(() => new Response('', { status: 404 })).f });
    serpRoutes({ app, db } as unknown as Deps, hub, () => prefs, setPrefs as never);
    const call = async (method: 'GET' | 'POST' | 'PUT' | 'DELETE', url: string, payload?: object) => {
      const r = await app.inject({ method, url, ...(payload ? { payload } : {}) });
      return { status: r.statusCode, body: r.body ? JSON.parse(r.body) : {} };
    };
    const base = '/api/browser/browsing/serp';
    assert.deepEqual((await call('GET', base)).body.settings, SERP_DEFAULTS);
    const put = await call('PUT', base, { hideAi: true });
    assert.equal(put.body.settings.hideAi, true);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].serp.hideAi, true);
    assert.equal((await call('PUT', base, { nonsense: true })).status, 400);
    const add = await call('POST', `${base}/sites`, { mode: 'never', site: 'https://www.Spam.example/some/path?x' });
    assert.equal(add.body.added, 1);
    assert.deepEqual(add.body.never, ['spam.example']);
    assert.equal((await call('POST', `${base}/sites`, { mode: 'never', site: 'nonsense' })).status, 400);
    assert.equal((await call('POST', `${base}/sites`, { mode: 'sideways', site: 'a.example' })).status, 400);
    const imp = await call('POST', `${base}/sites`, { mode: 'first', text: '*://*.docs.example/*\n# c\nregex.*\nnews.example' });
    assert.deepEqual([imp.body.added, imp.body.skipped], [2, 1]);
    assert.equal((await call('POST', `${base}/sites`, { mode: 'first', text: '/a/\nb c' })).status, 400, 'nothing in it is a site');
    assert.deepEqual((await call('GET', `${base}/export?mode=first`)).body, { text: 'docs.example\nnews.example' });
    assert.equal((await call('GET', `${base}/export`)).status, 400);
    const gone = await call('DELETE', `${base}/sites/${encodeURIComponent('spam.example')}`);
    assert.equal(gone.body.removed, true);
    assert.equal((await call('DELETE', `${base}/sites/spam.example`)).body.removed, false);
    assert.equal(sent.length, 4, 'told after each change, not after a change that did nothing');
    assert.equal((await call('GET', `${base}/layouts`)).body.layouts.length, 6);
    assert.equal((await call('GET', '/api/browser/browsing/tweaks?host=www.example.com')).body.on, true);
    // The padlock's switch: clean search results counts as a tweak of the engines' sites, and of no other.
    const ids = async (host: string) => (await call('GET', `/api/browser/browsing/tweaks?host=${encodeURIComponent(host)}`)).body.tweaks.map((t: { id: string }) => t.id);
    assert.deepEqual(await ids('google.com'), ['serp:google']);
    assert.deepEqual(await ids('www.bing.com'), ['serp:bing']);
    assert.deepEqual(await ids('html.duckduckgo.com'), ['serp:duckduckgo']);
    for (const other of ['example.com', 'news.google.com', 'localhost:3000']) assert.deepEqual(await ids(other), [], other);
    assert.equal((await call('GET', '/api/browser/browsing/tweaks')).body.tweaks.length, 6);
    assert.equal((await call('POST', '/api/browser/browsing/tweaks/health', { reports: 'x' })).status, 400);
    await app.close();
    for (const [m, u] of [['GET', base], ['PUT', base], ['POST', `${base}/sites`], ['DELETE', `${base}/sites/a.example`], ['GET', `${base}/export?mode=never`], ['GET', `${base}/layouts`], ['POST', `${base}/layouts/update`], ['GET', '/api/browser/browsing/tweaks'], ['POST', '/api/browser/browsing/tweaks/health']] as const)
      assert.equal(ruleFor(m, u).level, 'refuse', `${m} ${u}`);
  });

  console.log(`\n${passed} passed, ${failed} failed`);
}

main().then(
  () => process.exit(failed ? 1 : 0),
  (e) => {
    console.error(e);
    process.exit(1);
  },
);
