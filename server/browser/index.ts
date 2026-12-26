// A web browser agents drive, with a live view the user can watch and take over: a real Chromium over
// CDP, one browser context per session, pages read as numbered outlines (and screenshots for models
// that see images), and the user's say on logins, payments, dialogs and this machine's own addresses.
import type { Feature } from '../features/types.ts';
import { readingOffered, readingSearchTool } from './ai-sites/tool.ts';
import { findChromes, pickChrome } from './chrome.ts';
import { forgetSession } from './ops.ts';
import { bookmarkRoutes } from './bookmarks.ts';
import { historyImportRoutes } from './history-import.ts';
import { browsingRoutes } from './browsing.ts';
import { extensionRoutes } from './extensions.ts';
import { grabRoutes } from './grab-routes.ts';
import { laterRoutes } from './later.ts';
import { passwordRoutes } from './logins.ts';
import { setUpWatches, startWatches, stopWatches, watchInbox } from './watch/index.ts';
import { onProductForgotten, watchRoutes } from './watch/routes.ts';
import { overviewRoutes } from './overview.ts';
import { shopCheckRoutes } from './product/routes.ts';
import { startBrowserVectors } from './meaning.ts';
import { browserRoutes } from './routes.ts';
import { closeAll, closeBrowser, killAll, openBrowsers, reapStale, setBrowserDeps, sweepIdle, turnEndedFor } from './session.ts';
import { browserSettings } from './settings.ts';
import { dropSteps, pruneSteps } from './steps.ts';
import { BROWSER_INSTRUCTIONS, browserTools } from './tools.ts';
import type { DB } from '../db.ts';

/** A site's name for people: the address's host without "www.". */
function hostOf(url: string | undefined): string {
  try {
    return url ? new URL(url).hostname.replace(/^www\./, '') : '';
  } catch {
    return '';
  }
}

/** On, and a Chromium to run. */
const usable = (db: DB) => {
  const s = browserSettings(db);
  return s.enabled && !!pickChrome(s.chrome);
};

export const browser: Feature = {
  id: 'browser',
  routes(d) {
    setBrowserDeps(d);
    browserRoutes(d);
    // Your own browsing's bookmarks and extensions (the Browser page).
    bookmarkRoutes(d);
    historyImportRoutes(d);
    extensionRoutes(d);
    browsingRoutes(d);
    laterRoutes(d);
    watchRoutes(d, setUpWatches(d));
    // The honest shopping check of a product page (product/).
    const checks = shopCheckRoutes(d);
    onProductForgotten((key) => checks.forget(key));
    // Download everything: a page's files, listed and downloaded as one job.
    grabRoutes(d);
    overviewRoutes(d);
    // Your saved sign-ins (Passwords): their values only over the desktop app's own channel.
    passwordRoutes(d);
  },
  // reading_search is apart from the browser agents drive: it reads the AI chats the person kept, in their own browsing.
  tools: (ctx) => [...(usable(ctx.deps.db) ? browserTools(ctx) : []), ...(readingOffered(ctx.deps.db) ? [readingSearchTool(ctx.deps.db)] : [])],
  spawn: (_s, d) => (usable(d.db) ? { guides: [{ tools: ['browser_open', 'browser_act', 'browser_read', 'browser_tabs', 'browser_upload', 'browser_ask_user'], text: BROWSER_INSTRUCTIONS }] } : undefined),
  // A session's browser waiting on the user (to log in, before paying, or to open a local address), and the watches of
  // your own browsing that fired (yours alone: agents are not shown them).
  inbox: (d) => [
    ...watchInbox(d.db),
    ...openBrowsers()
      .filter((b) => !b.ownBrowser)
      .flatMap((b) => {
        const s = d.sessions.summary(b.key);
        return b.asks.map((a) => ({
          id: `browser:${b.key}:${a.id}`,
          kind: 'browser' as const,
          title:
            a.kind === 'local'
              ? `Wants to open ${a.text}, on this machine or its network`
              : a.kind === 'payment'
                ? `Stopped before paying or ordering: ${a.text}`
                : a.kind === 'confirm'
                  ? `Wants to press “${a.text}”${hostOf(a.url) ? ` on ${hostOf(a.url)}` : ''}`
                  : `Needs you in the browser: ${a.text}`,
          detail: a.title ?? a.url,
          key: b.key,
          session: s?.title,
          agent: s?.agent,
          at: a.at,
          path: `/s/${encodeURIComponent(b.key)}`,
        }));
      }),
  ],
  // An agent's turn ended: its browser closes a little later unless it is used again, watched, or waits for you.
  turnEnd: (t) => turnEndedFor(t.key, t.endedAt),
  start(d) {
    setBrowserDeps(d);
    // Your watches (Tell me when…) check pages on their schedule while the server runs.
    startWatches(d);
    // Your history, bookmarks and downloads get their vectors in the background, once search by meaning is on.
    startBrowserVectors(d.db);
    reapStale();
    // Reads the browsers' versions now, for Settings → Browser.
    findChromes();
    pruneSteps();
    setInterval(sweepIdle, 60_000).unref();
    process.once('exit', killAll);
    // A session's browser ends with its agent, and goes (with its step pictures) when the session is removed.
    d.sessions.on('live', (key: string, live: unknown) => {
      if (!live) void closeBrowser(key, 'the session ended');
    });
    d.sessions.on('sessions', (_upsert: unknown, removed: string[] = []) => {
      for (const key of removed) {
        void closeBrowser(key, 'the session was removed');
        dropSteps(key);
        forgetSession(key);
      }
    });
  },
  async stop() {
    try {await stopWatches();} finally {await closeAll();}
  },
};
