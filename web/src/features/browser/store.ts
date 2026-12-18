// A session's browser as the pages know it: its state from the server's news, the latest frame of its
// live view and what the agent's pointer does in it, and the user's input on its way to the page while
// they drive.
import { create } from 'zustand';
import { browserFrames, type BrowserFrame } from './frame-store';
import { BrowserInputQueue } from './input-relay';
import type { BrowserEvent, BrowserView, ChromeDownload, SessionBrowserOptions } from '@shared/browser';
import type { AgentPointer } from '@shared/pointer';
import { api, enc, post } from '../../lib/api';
import { onFeatureEvent } from '../../lib/featureEvents';
import { toastError } from '../../lib/store';

export const useBrowser = create<{
  views: Record<string, BrowserView>;
  options: Record<string, SessionBrowserOptions>;
  download: ChromeDownload | null;
}>(() => ({ views: {}, options: {}, download: null }));

/** Legacy thumbnails follow the active tab; panes select an exact tab. */
export const frames = browserFrames.latest;
export const frameFor = (key: string, tab?: string) => browserFrames.get(key, tab);
export const onFrame = (key: string, fn: (frame: BrowserFrame) => void, tab?: string) => browserFrames.on(key, fn, tab);

/** Pointer events follow the same tab identity as each picture. */
export const onPointer = (key: string, fn: (pointer: AgentPointer) => void, tab?: string) => browserFrames.onPointer(key, fn, tab);

let listening = false;
/** Hears the server's browser news, once for the whole app. */
export function listenBrowser() {
  if (listening) return;
  listening = true;
  onFeatureEvent('browser', (e) => {
    const d = e.data as BrowserEvent;
    if (d.type === 'download') return useBrowser.setState({ download: d.download });
    if (!e.key) return;
    const key = e.key;
    if (d.type === 'state') {
      useBrowser.setState((s) => ({ views: { ...s.views, [key]: d.view } }));
      if (!d.view.open) browserFrames.clear(key);
      else browserFrames.retain(key, d.view.tabs.filter(tab => !tab.asleep).map(tab => tab.id));
    } else if (d.type === 'frame' || d.type === 'tab-frame') {
      const f = { data: d.data, w: d.w, h: d.h, tab: d.tab };
      browserFrames.put(key, f, d.type === 'tab-frame');
    } else if (d.type === 'pointer') {
      browserFrames.point(key, d.tab, d.pointer);
    }
  });
}

export const bpath = (key: string, rest = '') => `/api/browser/sessions/${enc(key)}${rest}`;

export async function loadBrowser(key: string) {
  try {
    const r = await api<{ view: BrowserView; options: SessionBrowserOptions }>(bpath(key));
    useBrowser.setState((s) => ({ views: { ...s.views, [key]: r.view }, options: { ...s.options, [key]: r.options } }));
  } catch {}
}

/** Calls the browser's API for a session and takes the new state it answers with. */
export async function browserCall(key: string, rest: string, body: unknown = {}): Promise<BrowserView | null> {
  try {
    const r = await post<{ view?: BrowserView }>(bpath(key, rest), body);
    if (r.view) useBrowser.setState((s) => ({ views: { ...s.views, [key]: r.view! } }));
    return r.view ?? null;
  } catch (e) {
    toastError(e);
    return null;
  }
}

/** The user's input, sent in order: moves merge, wheel turns add up, one request at a time. */
export class InputRelay extends BrowserInputQueue {
  constructor(key: string, target?: string) {
    super(events => post(bpath(key, '/input'), { events, ...(target ? { target } : {}) }));
  }
}

export const hostOf = (url: string) => {
  try {
    const u = new URL(url);
    return u.protocol === 'about:' ? '' : u.host.replace(/^www\./, '');
  } catch {
    return '';
  }
};
