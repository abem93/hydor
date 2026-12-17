// Settings → General → Quick ask (the desktop app only): the system-wide shortcut that opens the small ask window over any
// app. This device keeps the shortcut (useUI.quickShortcut) and tells the app, which registers it with the system
// (features/quick/bridge.ts). The app says when another app has the keys, and offers a free shortcut; on Wayland, where the
// system may refuse system-wide shortcuts, it says so.
import { useEffect, useState } from 'react';
import { Keyboard } from 'lucide-react';
import { acceleratorFromKey, DEFAULT_QUICK_SHORTCUT, QUICK_OFF } from '@shared/quick';
import { Button, Kbd } from '../../components/ui';
import { desktopSystem } from '../../lib/notify';
import { useUI } from '../../lib/store';
import { canQuickAsk, quickBridge, useQuickShortcutState } from '../quick/bridge';
import { Row } from './kit';

/** The person's words for why the shortcut is not on. */
function Why({ why, shown, wayland }: { why?: string; shown: string; wayland: boolean }) {
  if (why === 'wayland')
    return (
      <>
        Your desktop (Wayland) did not give Hydor {shown} as a shortcut for every app: Wayland lets apps ask for system-wide shortcuts only when the desktop allows it. Try another shortcut, or open Quick ask from the Hydor icon in the system tray: Quick Ask.
      </>
    );
  if (why === 'taken') return <>{shown} is used by another app, so Quick ask has no shortcut right now.</>;
  if (why === 'error') return <>The system did not take {shown}. Try another shortcut.</>;
  return wayland ? <>Wayland may keep this shortcut from working while another app is in front. If it does not, open Quick ask from the Hydor icon in the system tray: Quick Ask.</> : null;
}

export function QuickAskSetting() {
  const setting = useUI((s) => s.quickShortcut);
  const [state, refresh] = useQuickShortcutState();
  const [recording, setRecording] = useState(false);
  const mac = desktopSystem === 'mac';
  const set = (value: string) => {
    useUI.getState().set({ quickShortcut: value });
    // The app answers with how it went: read it again once it has.
    window.setTimeout(refresh, 250);
  };

  useEffect(() => {
    if (!recording) return;
    const key = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape' && !e.ctrlKey && !e.metaKey && !e.altKey) return setRecording(false);
      const a = acceleratorFromKey(e, mac);
      if (!a) return;
      setRecording(false);
      set(a);
    };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [recording, mac]);

  if (!canQuickAsk()) return null;
  const off = setting === QUICK_OFF;
  const shown = state?.shown || state?.defaultShown || '';
  const problem = state && !off ? state.why : undefined;
  return (
    <Row
      icon={<Keyboard size={16} />}
      label="Quick ask shortcut"
      hint="A shortcut that works in any app opens a small window to ask an agent or the helper model, even with Hydor closed to the tray"
      info="Enter starts a session in the background and a notification tells you when it is done; Alt+Enter gives a quick answer in the window. The clipboard, a screenshot or a selected file can come along."
      control={
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {recording ? (
            <span className="rounded-md border border-accent px-2 py-1 text-[12.5px] text-fg-2">Press the keys, or Esc to cancel</span>
          ) : off ? (
            <span className="text-[12.5px] text-fg-3">Off</span>
          ) : (
            <Kbd>{shown}</Kbd>
          )}
          <Button size="sm" variant="secondary" onClick={() => setRecording((r) => !r)}>
            {recording ? 'Cancel' : 'Change shortcut'}
          </Button>
          {off ? (
            <Button size="sm" variant="ghost" onClick={() => set(DEFAULT_QUICK_SHORTCUT)}>
              Turn on
            </Button>
          ) : (
            <Button size="sm" variant="ghost" onClick={() => set(QUICK_OFF)}>
              Turn off
            </Button>
          )}
        </div>
      }
    >
      {!off && (problem || state?.wayland) && (
        <div className="mt-2 text-[12.5px] leading-snug text-warn">
          <Why why={problem} shown={shown} wayland={!!state?.wayland} />
        </div>
      )}
      {!off && problem && state?.suggest && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] text-fg-2">
          <span>{state.suggestShown} is free.</span>
          <Button size="sm" variant="secondary" onClick={() => set(state.suggest!)}>
            Use {state.suggestShown}
          </Button>
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        {setting !== DEFAULT_QUICK_SHORTCUT && !off && (
          <Button size="sm" variant="ghost" onClick={() => set(DEFAULT_QUICK_SHORTCUT)}>
            Use {state?.defaultShown || 'the default'}
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={() => void quickBridge()?.open()}>
          Try it now
        </Button>
      </div>
    </Row>
  );
}
