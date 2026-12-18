// A tab of your own browsing for the reading features' tests: a page of a small local server in a real headless Chromium,
// with what the server side asks of a tab (evaluate in the page, its reader copy). Not a test itself.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import type { TabPaper, TabReading, TabTerms } from '../../../shared/reading.ts';
import type { TabTranslation } from '../../../shared/browser.ts';
import type { ReaderRaw } from '../../pages/reader.ts';
import { Cdp, CdpSession } from '../cdp.ts';
import { findChromes, launchChrome } from '../chrome.ts';
import { readerScript } from '../reader-script.ts';
import { Tab } from '../tab.ts';

/** What the test's server answers at a path: a page's HTML, or a function of the request. */
export type TestPage = string | ((req: http.IncomingMessage) => { status?: number; type?: string; body: string | Buffer; headers?: Record<string, string> });

export interface PageTab {
  targetId: string;
  session?: CdpSession;
  url: string;
  closed: boolean;
  navigating: boolean;
  loadedAt: number;
  incognito: boolean;
  lang: string | undefined;
  translation: TabTranslation | undefined;
  readerable: boolean;
  readerOn: boolean;
  reading: TabReading | undefined;
  terms: TabTerms | undefined;
  paper: TabPaper | undefined;
  title: string;
  owner: { changed(): void };
  evaluate<T>(expression: string): Promise<T>;
  /** As Tab's own: the page's readable text, and the bytes at an address read with the page's cookies. */
  readable(max?: number): Promise<string>;
  fetchBytes(url: string, max: number): Promise<Buffer | null>;
  reader(): Promise<ReaderRaw | null>;
  /** A CDP command to the page (to move the pointer or press keys as a person does). */
  send(method: string, params?: Record<string, unknown>): Promise<any>;
  on?(method: string, fn: (params: any) => void): () => void;
  /** Loads the page again, as new. */
  load(path?: string): Promise<void>;
}

/** Serves `pages` (by path), opens a headless Chromium and gives `run` a tab on the first; null when no Chromium is found. */
export async function withPage(name: string, pages: Record<string, TestPage>, run: (tab: PageTab) => Promise<void>): Promise<void | null> {
  const chrome = findChromes().find((c) => c.source !== 'desktop');
  if (!chrome) {
    console.log('skip the page code in a real Chromium: none found');
    return null;
  }
  const server = http.createServer((req, res) => {
    const page = pages[new URL(req.url ?? '/', 'http://x').pathname];
    const out = typeof page === 'function' ? page(req) : { status: page === undefined ? 404 : 200, body: page ?? 'nothing here' };
    res.writeHead(out.status ?? 200, { 'content-type': ('type' in out && out.type) || 'text/html; charset=utf-8', ...('headers' in out ? out.headers : {}) });
    res.end(out.body);
  });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), `hydor-${name}-`));
  const { proc, wsUrl } = await launchChrome(chrome, { userDataDir, headless: true });
  const cdp = await Cdp.connect(wsUrl);
  try {
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    const send = (m: string, p: Record<string, unknown> = {}) => cdp.send(m, p, sessionId);
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1000, height: 700, deviceScaleFactor: 1, mobile: false });
    await send('Emulation.setFocusEmulationEnabled', { enabled: true });
    const evaluate = async <T>(expression: string): Promise<T> => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value as T;
    };
    const first = Object.keys(pages)[0];
    const tab: PageTab = {
      targetId: 'tab1',
      session: new CdpSession(cdp, sessionId),
      url: `${base}${first}`,
      closed: false,
      navigating: false,
      loadedAt: 0,
      incognito: false,
      lang: undefined,
      translation: undefined,
      readerable: true,
      readerOn: false,
      reading: undefined,
      terms: undefined,
      paper: undefined,
      title: '',
      owner: { changed: () => {} },
      evaluate,
      readable: (max) => Tab.prototype.readable.call({ evaluate } as unknown as Tab, max),
      fetchBytes: async (url, max) => {
        const liveId = (await send('Page.getFrameTree')).frameTree.frame.id as string;
        const s = { send: (m: string, p: Record<string, unknown>, ms?: number) => cdp.send(m, p, sessionId, ms) };
        return Tab.prototype.fetchBytes.call({ s, liveId } as unknown as Tab, url, max);
      },
      reader: () => evaluate<ReaderRaw | null>(readerScript()),
      send,
      on: (method, fn) => cdp.on(method, fn, sessionId),
      load: async (p = first) => {
        const url = `${base}${p}`;
        await send('Page.navigate', { url: 'about:blank' });
        await send('Page.navigate', { url });
        for (let i = 0; ; i++) {
          if (await evaluate<boolean>(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`).catch(() => false)) break;
          assert.ok(i <= 200, 'the page did not load');
          await new Promise((r) => setTimeout(r, 25));
        }
        Object.assign(tab, { url, title: await evaluate<string>('document.title'), loadedAt: tab.loadedAt + 1, lang: undefined, translation: undefined, readerOn: false, reading: undefined, terms: undefined, paper: undefined });
      },
    };
    await tab.load();
    await run(tab);
  } finally {
    cdp.close();
    proc.kill('SIGKILL');
    await new Promise((r) => (proc.exitCode !== null || proc.signalCode ? r(null) : proc.once('exit', r)));
    server.closeAllConnections();
    server.close();
    // Chromium's other processes may still write there for a moment after it is gone.
    await new Promise((r) => setTimeout(r, 500));
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch {
      console.log(`left behind: ${userDataDir}`);
    }
  }
}
