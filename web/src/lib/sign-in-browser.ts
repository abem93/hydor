import { tr } from '../i18n/runtime';

export const FLOW_KEY = 'naget-connections-flow';

/** Choose the browser while still in the person's click; Tauri keeps its own window in the app. */
export function signInBrowser(mobile: boolean) {
  const native = (window as unknown as { hydorDesktop?: { openExternal?: (url: string) => Promise<boolean> } }).hydorDesktop?.openExternal;
  const popup = !native && !mobile ? window.open('about:blank', 'naget-sign-in', 'popup,width=520,height=720') : null;
  return {
    popup,
    returnToApp: !!native,
    close: () => popup?.close(),
    /** True: keep polling here. False: this tab navigates and picks up its recorded flow on return. */
    async open(url: string, flow: string): Promise<boolean> {
      if (native) {
        if (!(await native(url))) throw new Error(tr('Could not open the sign-in page in your browser.'));
        return true;
      }
      if (popup) {
        popup.location.href = url;
        return true;
      }
      sessionStorage.setItem(FLOW_KEY, flow);
      location.href = url;
      return false;
    },
  };
}
