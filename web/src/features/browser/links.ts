// Pages other apps ask Hydor to open (a link in a mail, `open https://…`, an .html file) once Hydor is the default browser:
// the desktop app (desktop/main.cjs) brings its window forward and hands each address here, and the Browser page opens it in a
// new tab, as it does for its own ?url=. Only web addresses and local HTML files arrive (desktop/links.cjs); this checks again.
import { machineId } from '../../lib/machine';
import { go } from '../../lib/nav';
import { toastError } from '../../lib/store';
import { tr } from '../../i18n/runtime';
import { IncomingPages } from './incoming-pages';

let listening = false;

/** Opens each page the desktop app hands over in a new tab of the Browser page. Once; only on this computer's own pages. */
export function listenForLinks() {
  const bridge = (window as unknown as { hydorDesktop?: { onOpenLink?: (fn: (url: string) => void) => () => void } }).hydorDesktop;
  if (listening || machineId || typeof bridge?.onOpenLink !== 'function') return;
  listening = true;
  const pages = new IncomingPages(
    () => !machineId && typeof (window as unknown as {hydorDesktop?: {onOpenLink?: unknown}}).hydorDesktop?.onOpenLink === 'function',
    async url => (await import('./browsing')).openBrowsing(url),
    () => go('/browser'),
    toastError,
  );
  bridge.onOpenLink(url => {
    if (!pages.enqueue(url)) toastError(new Error(tr('Too many pages are waiting to open.')));
  });
}
