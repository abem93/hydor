// The desktop app's Quick ask bridge (desktop/preload.cjs `quick`), typed, and the keeping of the shortcut: this device's
// setting (useUI.quickShortcut) is told to the app when the app starts and whenever it changes, so the app registers it
// with the system (and keeps it for the next start, before any page has loaded).
import { useEffect, useState } from 'react';
import { machineId } from '../../lib/machine';
import { inDesktopApp } from '../../lib/notify';
import { useUI } from '../../lib/store';

/** The shortcut's state, as the app reports it (desktop/quick-window.cjs state). */
export interface QuickShortcutState {
  /** What was asked for: an accelerator, or 'off'. */
  setting: string;
  /** Native setting restored before this WebKit profile was created. */
  restoreDeviceSetting?: boolean;
  /** What is registered, or was tried ('' when off). */
  accelerator: string;
  on: boolean;
  /** Why it is not on: another app has it, the system refused it on Wayland, or something else. */
  why?: 'taken' | 'wayland' | 'error';
  /** A free shortcut to offer instead. */
  suggest?: string;
  wayland: boolean;
  platform: 'mac' | 'windows' | 'linux';
  /** The shortcut as this system writes it: ⇧⌘Space, Ctrl+Shift+Space. */
  shown: string;
  suggestShown: string;
  defaultShown: string;
}

export interface QuickOpened {
  clipboard: { text: string; cut: boolean; image: boolean };
  platform: 'mac' | 'windows' | 'linux';
  shortcut: string;
  at: number;
}
export interface QuickFile {
  path: string;
  name: string;
  dir: boolean;
}
export interface QuickScreen {
  id: string;
  name: string;
  kind: 'screen' | 'window';
  thumb: string;
}
export interface QuickBridge {
  state(): Promise<QuickShortcutState | null>;
  set(value: string): Promise<QuickShortcutState | null>;
  open(): Promise<boolean | null>;
  ready(): Promise<QuickOpened | null>;
  onShow(fn: (o: QuickOpened) => void): () => void;
  onHide?(fn: () => void): () => void;
  clipboard(): Promise<{ text: string; image: string | null } | null>;
  files(): Promise<{ files: QuickFile[]; how: 'finder' | 'explorer' | 'copied'; more?: number; error?: 'permission' | 'failed' } | null>;
  chooseFile(): Promise<{ files: QuickFile[] } | null>;
  screens(): Promise<{ choices: QuickScreen[]; error?: 'permission' | 'failed'; message?: string } | null>;
  capture(id: string): Promise<{ data?: string; name?: string; width?: number; height?: number; error?: 'permission' | 'gone' | 'failed'; message?: string } | null>;
  /** Native title-strip dragging; Electron uses its existing app-region handling. */
  drag?(): Promise<boolean | null>;
  resize(height: number): Promise<boolean | null>;
  hide(): Promise<boolean | null>;
  again(): Promise<boolean | null>;
  failed(why: string): Promise<boolean | null>;
  openSession(at: string): Promise<boolean | null>;
}

/** The bridge, in the desktop app's own pages (not another machine's, not a browser). */
export const quickBridge = (): QuickBridge | undefined => (machineId ? undefined : (window as unknown as { hydorDesktop?: { quick?: QuickBridge } }).hydorDesktop?.quick);

/** Whether this page can set the shortcut: the desktop app's own pages. */
export const canQuickAsk = (): boolean => inDesktopApp && !!quickBridge();

let started = false;

/** Tells the app this device's shortcut now and whenever it changes (the app registers it; once for all of the app's pages). */
export function startQuickShortcut() {
  const b = quickBridge();
  if (started || !b || !inDesktopApp) return;
  started = true;
  let sent: string | null = null;
  const initialShortcut = useUI.getState().quickShortcut;
  let revision = 0;
  const send = (value: string) => {
    if (value === sent) return;
    sent = value;
    const ticket = ++revision;
    void b.set(value).then((state) => {
      if (ticket !== revision) return;
      if (state && state.setting !== value && useUI.getState().quickShortcut === value) {
        sent = state.setting;
        useUI.getState().set({ quickShortcut: state.setting });
      }
      window.dispatchEvent(new CustomEvent('hydor:quick-state'));
    }, () => {});
  };
  // At the start the app may already hold it (it kept the last one): nothing is registered again then.
  void b.state().then((s) => {
    if (s?.restoreDeviceSetting && sent === null && useUI.getState().quickShortcut === initialShortcut) {
      sent = s.setting;
      useUI.getState().set({ quickShortcut: s.setting });
      return;
    }
    const want = useUI.getState().quickShortcut;
    if (s && s.setting === want) sent = want;
    else send(want);
  }, () => {});
  useUI.subscribe((s, prev) => {
    if (s.quickShortcut !== prev.quickShortcut) send(s.quickShortcut);
  });
}

/** The shortcut's state while a page shows it, read again when something sets it and when the window comes back. */
export function useQuickShortcutState(): [QuickShortcutState | null, () => void] {
  const [state, setState] = useState<QuickShortcutState | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const b = quickBridge();
    if (!b) return;
    let live = true;
    void b.state().then((s) => live && setState(s), () => {});
    return () => {
      live = false;
    };
  }, [n]);
  useEffect(() => {
    const again = () => setN((x) => x + 1);
    window.addEventListener('hydor:quick-state', again);
    window.addEventListener('focus', again);
    return () => {
      window.removeEventListener('hydor:quick-state', again);
      window.removeEventListener('focus', again);
    };
  }, []);
  return [state, () => setN((x) => x + 1)];
}
