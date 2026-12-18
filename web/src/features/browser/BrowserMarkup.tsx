// Mark up in the desktop app's Browser page, on one of your own tabs: the page is taken away under a picture of it as it was when Mark up
// was pressed (the page stays alive under it, and is asked what is at a point), and the layer lies over that picture in a floating layer of
// the app's own, over the page's place. Send goes to the conversation in the Ask column beside the page, or a new one.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { BrowserTab } from '@shared/browser';
import { tr } from '../../i18n/runtime';
import { toast, toastError } from '../../lib/store';
import { useAskRun } from '../guide/ask';
import { MarkupLayer } from '../markup/MarkupLayer';
import { sendToSession, startWithMarkup, WORDS } from '../markup/send';
import type { MarkupSurface, MarkupTarget } from '../markup/surface';
import { useBrowserAsk } from './BrowserAsk';
import { desktopBrowser } from './PageView';
import { streamedBrowserHere } from './browsing';
import {post,enc} from '../../lib/api';

/** Whether this window can mark up one of your own tabs (the desktop app that has the bridge for it). */
export const canMarkUp = () => !!desktopBrowser()?.markupBegin || streamedBrowserHere();

interface Begun {
  token?: string;
  picture: string;
  w: number;
  h: number;
  url: string;
  title: string;
  scrollY: number;
}

function Layer({ tab, begun, area, onClose, onSent }: { tab: Pick<BrowserTab, 'id' | 'title' | 'url'>; begun: Begun; area: HTMLElement; onClose: () => void; onSent: (key: string) => void }) {
  const run = useAskRun();
  const at = useBrowserAsk((s) => s.byTab[tab.id]);
  const asked = at?.key ?? null;
  const surface = useMemo<MarkupSurface>(() => {
    const bridge = desktopBrowser();
    return {
      size: { w: begun.w, h: begun.h },
      backdrop: begun.picture,
      pick: async (x, y, level) => begun.token ? (await post<{part:import('@shared/markup').MarkPart|null}>(`/api/browser/browsing/tabs/${enc(tab.id)}/markup`,{op:'pick',token:begun.token,x,y,level})).part : ((await bridge?.markupPick?.(tab.id, x, y, level)) as import('@shared/markup').MarkPart | null) ?? null,
      picture: async () => begun.picture,
      page: async () => ({ url: begun.url, title: begun.title, scrollY: begun.scrollY }),
    };
  }, [begun, tab.id]);
  // Where the layer lies: over the page's place, wherever it is now.
  const [rect, setRect] = useState(() => area.getBoundingClientRect());
  useLayoutEffect(() => {
    const read = () => setRect(area.getBoundingClientRect());
    const ro = new ResizeObserver(read);
    ro.observe(area);
    window.addEventListener('resize', read);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', read);
    };
  }, [area]);
  const fresh: MarkupTarget = {
    id: 'new',
    label: asked ? WORDS.fresh() : tr('Send to the agent'),
    send: async (m) => {
      const key = await startWithMarkup(run, m);
      useBrowserAsk.setState((s) => ({ byTab: { ...s.byTab, [tab.id]: { key, title: tab.title || tab.url } } }));
      onSent(key);
    },
  };
  const here: MarkupTarget = {
    id: 'here',
    label: WORDS.here(),
    send: async (m) => {
      await sendToSession(asked!, m);
      onSent(asked!);
    },
  };
  return createPortal(
    <div style={{ position: 'fixed', left: rect.left, top: rect.top, width: rect.width, height: rect.height }} className="z-40 overflow-hidden bg-bg-1">
      <MarkupLayer surface={surface} targets={asked ? [here, fresh] : [fresh]} onClose={onClose} />
    </div>,
    document.body,
  );
}

/** Marks up the tab: shows nothing until the page has been photographed, and leaves by itself when the tab moves on. */
export function BrowserMarkup({ tab, area, onClose, onSent }: { tab: Pick<BrowserTab, 'id' | 'title' | 'url'>; area: HTMLElement | null; onClose: () => void; onSent: (key: string) => void }) {
  const [begun, setBegun] = useState<Begun | null>(null);
  const capture = useRef<{tab:string;request:Promise<Begun|null>}|null>(null);
  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        if (!capture.current || capture.current.tab !== tab.id) {
          capture.current = {tab:tab.id,request:Promise.resolve().then(() => streamedBrowserHere()
            ? post<Begun>(`/api/browser/browsing/tabs/${enc(tab.id)}/markup`,{op:'begin'})
            : desktopBrowser()?.markupBegin?.(tab.id) ?? null)};
        }
        const r = await capture.current.request;
        if (!alive) return;
        if (!r) {
          toast(tr('This page cannot be marked up here. Open a web page of your own tabs.'));
          return onClose();
        }
        setBegun(r);
      } catch (e) {
        if (alive) {
          toastError(e);
          onClose();
        }
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab.id]);
  // The tab went to another page, or another tab was picked: what was marked is not there any more.
  useEffect(() => {
    if (begun && tab.url !== begun.url) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab.url, begun]);
  if (!begun || !area) return null;
  return <Layer tab={tab} begun={begun} area={area} onClose={onClose} onSent={onSent} />;
}
