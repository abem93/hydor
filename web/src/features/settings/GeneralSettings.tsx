// Settings → General: theme, language, how sessions behave, starting and updating the app, Lean (the proof checker),
// the tour and tips, and what version this is.
import { useEffect, useState, type ReactNode } from 'react';
import { CircleHelp, Keyboard, Link2 } from 'lucide-react';
import { isLang, LANGS } from '@shared/i18n';
import { MAX_TITLE_RULES } from '@shared/spaces';
import type { KeepAwakeMode, KeepAwakeState, RetentionSettings, StartupState, UpdateState } from '@shared/types';
import { api, post, put } from '../../lib/api';
import { deviceNews } from '../../lib/notify';
import { ago, MOD } from '../../lib/format';
import { go, goApp } from '../../lib/nav';
import { toast, toastError, useApp, useUI, type Motion, type TextSize } from '../../lib/store';
import { Button, cx, inputCls, Throbber, Segmented, Switch } from '../../components/ui';
import { currentLang, setLang } from '../../i18n';
import { LOCALE } from '../../i18n/locale';
import { holdDownloadNote, restartToUpdate, updateLater } from '../../components/UpdateNotice';
import { DownloadBar } from '../../components/DownloadBar';
import { beforeRewrite, cannotUpdate, downloadOf, mb, stepWords, UPDATE_PHASE as PHASE, useUpdateProgress } from '../../lib/updates';
import { machineId } from '../../lib/machine';
import { useMachines } from '../../lib/machines';
import { BeforeRewrite } from '../machines/BeforeRewrite';
import { followUpPref, type FollowUp } from '../session/Composer';
import { startTour } from '../tour/Tour';
import { setTipsOn, useTips } from '../tips/state';
import { saveStart } from '../../lib/start';
import { ThemeMode, ThemePicker } from './Themes';
import { CPU_CHOICES, MEMORY_CHOICES, type SessionLimits, type SessionResources } from '../system/sessionUse';
import { openReleaseNotes } from './Releases';
import { LeanSetting } from '../lean/LeanSetting';
import { canQuickAsk } from '../quick/bridge';
import { Group, Row, Select, Stack } from './kit';
import { QuickAskSetting } from './QuickAskSetting';

export function GeneralSettings() {
  const termSuggest = useUI((s) => s.termSuggest);
  const hideScheduled = useUI((s) => s.hideScheduledRunsInActive);
  const technical = useUI((s) => s.technicalDetails);
  const [follow, setFollow] = useState<FollowUp>(followUpPref);
  return (
    <Stack>
      <Group title="Appearance" actions={<ThemeMode />} bare>
        <ThemePicker />
      </Group>
      <Group title="Preferences">
        <Row label="Language" hint="Shown in the app; agents write to you in it too" control={<LanguageSelect />} />
        <MotionSetting />
        <TextSizeSetting />
      </Group>
      <Group title="Quick links">
        <Row icon={<Keyboard size={17} />} label="Keyboard shortcuts" onClick={() => goApp('/guide/start#keyboard-shortcuts')} />
        <Row icon={<Link2 size={17} />} label="Connected apps" onClick={() => go('/apps/connected')} />
      </Group>
      <Group title="Sessions">
        <Row
          label="Sending while an agent works"
          hint={follow === 'steer' ? `Enter joins the running turn; ${MOD}Enter waits for it to end` : `Enter waits for the turn to end; ${MOD}Enter joins it`}
          control={
            <Segmented<FollowUp>
              label="Sending while an agent works"
              size="sm"
              value={follow}
              onChange={(x) => {
                setFollow(x);
                try {
                  localStorage.setItem('wa.followUp', x);
                } catch {}
                deviceNews();
              }}
              options={[
                { value: 'steer', label: 'Join the turn' },
                { value: 'queue', label: 'Wait for it' },
              ]}
            />
          }
        />
        <Row
          label="Hide scheduled runs in Active"
          hint="Scheduled runs stay in their project or date group. Each browser remembers this choice."
          control={<Switch on={hideScheduled} label="Hide scheduled runs in Active" onChange={(on) => useUI.getState().set({ hideScheduledRunsInActive: on })} />}
        />
        <AutoResumeSetting />
        <TitleRulesSetting />
        <DeleteInactiveSetting />
        <SessionLimitsSetting />
      </Group>
      <Group title="Terminals">
        <Row
          label="Terminal suggestions"
          hint="Grey text after the cursor with the likeliest rest of the command"
          info="→ takes the suggestion. Ctrl+Space lists more either way."
          control={<Switch on={termSuggest} label="Terminal suggestions" onChange={(v) => useUI.getState().set({ termSuggest: v })} />}
        />
      </Group>
      <Group title="Web apps">
        <Row
          label="Technical details"
          hint="Show files, commands and logs when you make and run web apps"
          info="Off: plain words, one step at a time. Your agent speaks the same way."
          control={<Switch on={technical} label="Technical details" onChange={(v) => useUI.getState().set({ technicalDetails: v })} />}
        />
      </Group>
      {canQuickAsk() && (
        <Group title="Quick ask">
          <QuickAskSetting />
        </Group>
      )}
      <Group title="Startup and updates">
        <StartupSetting />
        <KeepAwakeSetting />
        <AutoUpdateSetting />
        <VersionRow />
      </Group>
      <Group title="Proofs">
        <LeanSetting />
      </Group>
      <Group title="Help">
        <Row
          label="Welcome tour"
          hint="Connect your subscriptions and see what each part does"
          control={
            <Button size="sm" variant="secondary" icon={<CircleHelp size={14} />} onClick={() => startTour()}>
              Take the tour
            </Button>
          }
        />
        <TipsSetting />
        <StartersSetting />
      </Group>
    </Stack>
  );
}

/** How much moves on this device: Full, Calm (nothing slides or fades as you open a page or a window), or Off. */
function MotionSetting() {
  const motion = useUI((s) => s.motion);
  return (
    <Row
      label="Motion"
      hint="Full, Calm (nothing slides or fades as you open a page or a window) or Off. Your device's Reduce motion setting always wins"
      control={
        // "Full" here is how much moves (its own entry in the dictionaries: "motion::Full").
        <span data-i18n="motion">
          <Segmented<Motion>
            label="Motion"
            size="sm"
            value={motion}
            onChange={(m) => useUI.getState().set({ motion: m })}
            options={[
              { value: 'full', label: 'Full' },
              { value: 'calm', label: 'Calm' },
              { value: 'off', label: 'Off' },
            ]}
          />
        </span>
      }
    />
  );
}

/** How big reading text is on this device: messages, the Help pages and the message box. Menus and editors keep their size. */
function TextSizeSetting() {
  const textSize = useUI((s) => s.textSize);
  return (
    <Row
      label="Text size"
      hint="Messages, Help pages and the box you type in, on this device"
      control={
        // The sizes are their own entries in the dictionaries ("textsize::Default": not the default of a setting).
        <span data-i18n="textsize">
          <Segmented<TextSize>
            label="Text size"
            size="sm"
            value={textSize}
            onChange={(t) => useUI.getState().set({ textSize: t })}
            options={[
              { value: 'default', label: 'Default' },
              { value: 'large', label: 'Large' },
              { value: 'larger', label: 'Larger' },
            ]}
          />
        </span>
      }
    />
  );
}

/** Each language by its own name, never translated. */
function LanguageSelect() {
  return (
    <Select
      label="Language"
      width={220}
      value={currentLang()}
      options={LANGS.map((l) => ({ value: l.id, label: <span translate="no">{l.name}</span> }))}
      onChange={(v) => isLang(v) && setLang(v)}
    />
  );
}

/**
 * Which version this is, and what the updates say: whether a newer one is out (for copies installed from git, and the
 * desktop apps), updating to it, restarting into a downloaded one, and how the last update went.
 */
function VersionRow() {
  const version = useApp((s) => s.boot?.version);
  const name = useMachines((s) => s.list.find((m) => m.id === machineId)?.name);
  const update = useApp((s) => s.boot?.update);
  // A copy from git updating: how far it has got, drawn again each second.
  const g = useUpdateProgress(update);
  const [busy, setBusy] = useState(false);
  const [acting, setActing] = useState(false);
  // The corner card of a download stays away while this row shows it.
  useEffect(() => holdDownloadNote(), []);
  const check = async () => {
    setBusy(true);
    try {
      const r = await post<{ update: UpdateState | null }>('/api/update-check');
      const boot = useApp.getState().boot;
      if (boot) useApp.getState().set({ boot: { ...boot, update: r.update ?? undefined } });
      if (!r.update) toast('This copy was not installed from git with an upstream, so it cannot check', 'info');
      else if (r.update.kind === 'app' && !r.update.error && !(r.update.behind > 0)) toast('You have the newest version', 'info');
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  const updateNow = async () => {
    // This tab reloads into the new version once the server is back with it.
    try {
      sessionStorage.setItem('wa.updating', '1');
    } catch {}
    try {
      await post('/api/update');
    } catch (e) {
      try {
        sessionStorage.removeItem('wa.updating');
      } catch {}
      toastError(e);
    }
  };
  const act = async (fn: () => Promise<void>) => {
    setActing(true);
    await fn();
    setActing(false);
  };
  const at = (ms: number) => new Date(ms).toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' });
  const checkButton = (
    <Button size="sm" variant="secondary" disabled={busy} onClick={check}>
      {busy ? 'Checking…' : 'Check now'}
    </Button>
  );
  const notes = (
    <Button size="sm" variant="ghost" onClick={() => openReleaseNotes(version)}>
      Release notes
    </Button>
  );
  const last = update && update.last && !update.running && Date.now() - update.last.at < 7 * 86_400_000 ? update.last : undefined;
  const about = (
    <p>
      Sessions run as your user through the installed Claude Code and Codex. History comes from <span className="font-mono text-[12px]">~/.claude/projects</span> and <span className="font-mono text-[12px]">~/.codex/sessions</span>. Terminals live in
      a private tmux server and survive reloads.
    </p>
  );

  let hint: ReactNode;
  let control: ReactNode;
  let detail: string | undefined;
  let progress: ReactNode;
  const d = downloadOf(update);
  if (update?.channel === 'fork-review') {
    hint = 'Updates come from reviewed fork builds';
    detail = 'Upstream changes are reviewed and tested in the fork before a Tauri build is installed.';
    control = notes;
  } else if (!update) {
    hint = 'Updates are checked daily for copies installed from git';
    control = (
      <>
        {checkButton}
        {notes}
      </>
    );
  } else if (update.running && d && !d.checking) {
    hint = (
      <span className="inline-flex items-center gap-2 text-fg-2">
        <span>{d.to ? `Downloading Hydor ${d.to}` : 'Downloading the new version'}</span>
        <span className="tnum text-fg-3">{`${Math.round(d.share * 100)}%`}</span>
      </span>
    );
    progress = (
      <div className="space-y-1.5">
        <DownloadBar share={d.share} className="max-w-[360px]" />
        <p className="tnum">{`${mb(d.done)} of ${mb(d.total)} MB`}</p>
      </div>
    );
    control = notes;
  } else if (update.running && d) {
    hint = (
      <span className="inline-flex items-center gap-2 text-fg-2">
        <Throbber className="text-fg-3" /> Checking the new version…
      </span>
    );
    control = notes;
  } else if (update.running && g) {
    hint = (
      <span className="inline-flex items-center gap-2 text-fg-2">
        <span>{PHASE[update.running.phase]}</span>
        <span className="tnum text-fg-3">{`${Math.round(g.share * 100)}%`}</span>
      </span>
    );
    progress = (
      <div className="space-y-1.5">
        <DownloadBar share={g.share} label="Update" className="max-w-[360px]" />
        {stepWords(g) && <p className="tnum">{stepWords(g)}</p>}
      </div>
    );
    control = notes;
  } else if (update.running) {
    hint = (
      <span className="inline-flex items-center gap-2 text-fg-2">
        <Throbber className="text-fg-3" /> {update.kind === 'app' && update.running.phase === 'restart' ? 'Opening the new version, this page reconnects by itself' : PHASE[update.running.phase]}…
      </span>
    );
    control = notes;
  } else if (update.ready) {
    const ready = update.ready;
    hint = <span className="font-medium text-fg">{`Version ${ready.version} is ready to install`}</span>;
    detail =
      ready.installIn != null ? 'It restarts into it within a minute; running agents carry on.' : ready.later ? `It asks again at ${at(ready.later)}; running agents carry on through the restart.` : 'Running agents carry on through the restart.';
    control = (
      <>
        <Button size="sm" variant="primary" disabled={acting} onClick={() => act(restartToUpdate)}>
          Restart now
        </Button>
        {ready.installIn != null && (
          <Button size="sm" variant="secondary" disabled={acting} onClick={() => act(updateLater)}>
            Later
          </Button>
        )}
        {notes}
      </>
    );
  } else if (update.behind > 0) {
    hint =
      update.kind === 'app' ? (
        <span className="font-medium text-fg">{`Version ${update.latest} is out`}</span>
      ) : (
        <>
          <span className="font-medium text-fg">
            {update.behind} update{update.behind === 1 ? '' : 's'} out
          </span>
          {update.latest && <span> · latest: {update.latest}</span>}
        </>
      );
    detail =
      update.kind === 'app'
        ? update.canRestart
          ? update.format === 'deb'
            ? 'It downloads the new version and installs it once you give your password; running agents carry on.'
            : 'It downloads the new version and opens it in place of this one; running agents carry on.'
          : cannotUpdate(update)
        : update.canRestart
          ? 'It pulls, builds and restarts; running agents carry on.'
          : 'It pulls and builds; restart the server afterwards to use it.';
    control = (
      <>
        <Button size="sm" variant="primary" onClick={updateNow}>
          Update now
        </Button>
        {notes}
      </>
    );
  } else {
    hint = <span className={cx(update.error && 'text-warn')}>{update.error ? `Could not check for updates: ${update.error}` : `Up to date · checked ${ago(update.checkedAt)}`}</span>;
    control = (
      <>
        {checkButton}
        {notes}
      </>
    );
  }
  return (
    <Row label={`Hydor ${version ?? ''}`.trim()} hint={hint} info={about} control={control}>
      {(progress || detail || last) && (
        <div className="space-y-1 text-[12.5px] leading-snug text-fg-3">
          {progress}
          {detail && <p>{detail}</p>}
          {last && (
            <p className={cx(!last.ok && 'text-warn')}>
              {!last.ok
                ? `The ${last.auto ? 'automatic ' : ''}update ${ago(last.at)} failed: ${last.error}`
                : last.from && last.from === last.to
                  ? `Already up to date when it last tried, ${ago(last.at)}`
                  : `Updated${last.auto ? ' by itself' : ''} ${ago(last.at)}${last.from && last.to ? ` (${last.from} → ${last.to})` : ''}${last.needsRestart ? ': restart the server to use it' : ''}`}
            </p>
          )}
          {last && !last.ok && beforeRewrite(version, last.error) && <BeforeRewrite name={name ?? 'that machine'} className="space-y-1.5 pt-1 text-fg-2" />}
        </div>
      )}
    </Row>
  );
}

/**
 * Starter ideas under the start page's empty message box: on until hidden there or here, the same on every device
 * (kept with the start page's picks).
 */
function StartersSetting() {
  const on = useApp((s) => s.boot?.start?.starters !== false);
  return (
    <Row
      label="Starter ideas"
      hint="Examples, your apps and an automation under the empty message box"
      control={<Switch on={on} label="Starter ideas" onChange={(v) => saveStart({ starters: v ? null : false }, true)} />}
    />
  );
}

/** Tips after the tour (features/tips): on until skipped, the same on every device. */
function TipsSetting() {
  const on = useTips((s) => s.on);
  return <Row label="Tips" hint="Points out a part of the app the first time you come to it" control={<Switch on={on} label="Tips" onChange={setTipsOn} />} />;
}

/**
 * New versions install themselves, for a copy that can restart itself: from git while you are away; the Mac app as
 * soon as one is out, after a minute's notice.
 */
function AutoUpdateSetting() {
  const update = useApp((s) => s.boot?.update);
  if (!update) return null;
  const forkReview = update.channel === 'fork-review';
  const hint = forkReview ? 'Managed by the fork release process' : update.canRestart ? (update.kind === 'app' ? 'Downloads new versions as soon as they are out' : 'After 5 hours without a message from you, at most once a day') : update.kind === 'app' ? 'Not possible where it is now' : 'This server cannot restart itself';
  const info = forkReview ? 'Upstream changes are reviewed and tested in the fork before a Tauri build is installed.' : update.canRestart
    ? update.kind === 'app'
      ? update.format === 'deb'
        ? 'Downloads a new version as soon as it is out; Restart to Update installs it, once you give your password. Running agents carry on.'
        : 'Downloads a new version as soon as it is out, says so, and restarts into it a minute later (Later puts it off). Running agents carry on.'
      : 'After 5 hours without a message from you, at most once a day. Running agents carry on.'
    : update.kind === 'app'
      ? cannotUpdate(update)
      : 'This server cannot restart itself. Run it as a service (install.sh) or with Docker to update automatically.';
  return (
    <Row
      label="Update automatically"
      hint={hint}
      info={info}
      control={<Switch on={update.auto && update.canRestart} disabled={!update.canRestart} label="Update automatically" onChange={(on) => put('/api/update/auto', { on }).catch(toastError)} />}
    />
  );
}

/** The app comes back after this computer restarts (on by default): a service of your user, a system
 * service, or Docker's restart policy; whichever runs it says what can change. */
function StartupSetting() {
  // undefined while it loads; null when the server could not say (the row stays out).
  const [st, setSt] = useState<StartupState | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api<StartupState>('/api/startup')
      .then(setSt)
      .catch(() => setSt(null));
  }, []);
  if (st === null) return null;
  let hint: string | undefined;
  let info: string | undefined;
  if (st) {
    if (st.how === 'login-item') {
      const where = st.platform === 'windows' ? 'you sign in to Windows' : st.platform === 'linux' ? 'you log in' : 'you log in to this Mac';
      const tray = st.platform === 'windows' ? 'in the notification area of the taskbar' : st.platform === 'linux' ? 'in the system tray' : 'from your menu bar';
      hint = st.on ? 'Opens in the background when you log in' : 'Does not open by itself when you log in';
      info = st.on ? `Opens in the background when ${where}, ${tray}.` : `Does not open by itself when ${where}.`;
    } else if (st.how === 'docker') {
      hint = 'Docker’s restart policy brings it back';
      info = 'In Docker its restart policy brings it back: restart: unless-stopped in compose.yaml.';
    } else if (st.how === 'system-service') {
      hint = `${st.unit} ${st.on ? 'starts it at boot' : 'is off: it does not start at boot'}`;
      info = `The system service ${st.unit} ${st.on ? 'starts it at boot' : 'is off: it does not start at boot'}. Changing it needs root on this computer.`;
    } else if (st.how === 'user-service') {
      hint = st.on ? (st.linger ? 'A service of your user, even before anyone logs in' : 'A service of your user, once you log in') : 'Set up, but does not start at boot';
      info = st.on
        ? st.linger
          ? `As ${st.unit}, a service of your user, even before anyone logs in. It also comes back if it stops.`
          : `As ${st.unit}, a service of your user, once you log in. To start it before anyone logs in: sudo loginctl enable-linger ${'$'}USER`
        : `${st.unit} is set up but does not start at boot.`;
    } else if (st.can) {
      hint = 'Sets it up as a service of your user';
      info = 'Sets it up as a service of your user that starts at boot and comes back if it stops.';
    } else {
      hint = 'Not available here';
      info = 'Not available here (no systemd for your user): start it with your system’s own tools, or run it in Docker.';
    }
  }
  return (
    <Row
      label="Start when this computer starts"
      hint={hint}
      info={info}
      control={
        !st || busy ? (
          <Throbber className="text-fg-3" />
        ) : (
          <Switch
            on={st.on}
            disabled={!st.can}
            label="Start when this computer starts"
            onChange={async (on) => {
              setBusy(true);
              try {
                setSt(await put<StartupState>('/api/startup', { on }));
              } catch (e) {
                toastError(e);
              } finally {
                setBusy(false);
              }
            }}
          />
        )
      }
    />
  );
}

/**
 * The desktop apps keep the computer from going to sleep by itself while agents work and, by default, from a few minutes
 * before a scheduled run until it starts (the server decides, the app holds the system's blocker). Only where the server
 * runs inside a desktop app: the row stays out elsewhere.
 */
function KeepAwakeSetting() {
  const [st, setSt] = useState<KeepAwakeState | null>(null);
  useEffect(() => {
    api<KeepAwakeState>('/api/keep-awake').then(setSt, () => setSt(null));
  }, []);
  if (!st?.available) return null;
  const save = (mode: KeepAwakeMode) => {
    const was = st;
    setSt({ ...st, mode });
    put<KeepAwakeState>('/api/keep-awake', { mode }).then(setSt, (e) => (setSt(was), toastError(e)));
  };
  const at = st.next ? new Date(st.next.at).toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' }) : '';
  const hint = !st.awake
    ? 'The screen can still turn off; closing a laptop’s lid still puts it to sleep'
    : st.working > 0
      ? 'Awake now: agents are working'
      : st.next
        ? `Awake now: a scheduled task is due at ${at}`
        : 'Awake now';
  const guide = '/guide/devices#use-other-machines-from-one-app';
  return (
    <Row
      label="Keep the computer awake"
      hint={hint}
      info={
        <>
          <p>It does not go to sleep by itself while an agent works (scheduled runs, app runs, subagents and experiments too), nor from a few minutes before a scheduled task is due until its run starts. Watchers that look every few minutes do not keep it awake on their own.</p>
          <p>The screen can still turn off. Closing a laptop’s lid still puts it to sleep: your computer’s system decides that, not the app. For work that must run at any hour, use a computer that stays on, such as a desktop or a server, and reach it from here.</p>
          <p>
            <a
              href={guide}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                go(guide);
              }}
              className="text-fg underline decoration-fg-3/40 underline-offset-2 hover:decoration-fg/60"
            >
              Other machines and remote access
            </a>
          </p>
        </>
      }
      control={
        <Select<KeepAwakeMode>
          label="Keep the computer awake"
          wide
          width={320}
          value={st.mode}
          onChange={save}
          options={[
            { value: 'tasks', label: 'While agents work and before scheduled tasks', hint: 'From a few minutes before a task is due until its run starts' },
            { value: 'working', label: 'While agents work', hint: 'Scheduled tasks run when the computer is awake' },
            { value: 'never', label: 'Never', hint: 'The computer sleeps as its own settings say' },
          ]}
        />
      }
    />
  );
}

/** Sessions stopped by a plan's usage limit continue by themselves once it lifts. Kept on the server. */
function AutoResumeSetting() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    api<{ autoResume: boolean }>('/api/app-settings')
      .then((r) => setOn(r.autoResume))
      .catch(() => setOn(false));
  }, []);
  return (
    <Row
      label="Resume after usage limits"
      hint="Continues a minute after a plan’s limit resets"
      info="When a turn stops because a plan's usage ran out, the session continues by itself a minute after the limit resets."
      control={
        on === null ? (
          <Throbber className="text-fg-3" />
        ) : (
          <Switch
            on={on}
            label="Resume after usage limits"
            onChange={(v) => {
              setOn(v);
              put('/api/app-settings', { autoResume: v }).catch((e) => (setOn(!v), toastError(e)));
            }}
          />
        )
      }
    />
  );
}

/**
 * Rules in words for the titles of new sessions (a date in front, a ticket number, a language), added to the prompt that names
 * them. A project can add its own (its Settings tab). Kept on the server; saved when the box loses focus.
 */
function TitleRulesSetting() {
  const [saved, setSaved] = useState<string | null>(null);
  const [text, setText] = useState('');
  useEffect(() => {
    api<{ titleRules?: string }>('/api/app-settings')
      .then((r) => (setSaved(r.titleRules ?? ''), setText(r.titleRules ?? '')))
      .catch(() => setSaved(''));
  }, []);
  const save = () => {
    const next = text.trim();
    if (saved === null || next === saved) return;
    put<{ titleRules?: string }>('/api/app-settings', { titleRules: next }).then((r) => (setSaved(r.titleRules ?? ''), setText(r.titleRules ?? '')), toastError);
  };
  return (
    <Row
      label="Title rules"
      hint="How new sessions are named, in your words"
      info="Rules added to the prompt that names a new session: a date in front, a ticket number, a language. A session that starts with a vague message (a link, “hi”, “continue”, a pasted error, fewer than four words) is named again once after the agent’s first reply, with these rules too: one more short question to the helper model. A name you or the agent gave is never replaced. A project can add rules of its own."
    >
      {saved === null ? (
        <Throbber className="text-fg-3" />
      ) : (
        <textarea
          rows={2}
          maxLength={MAX_TITLE_RULES}
          className={cx(inputCls, 'h-auto w-full resize-y py-2 leading-relaxed')}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={save}
          placeholder="e.g. Start with today’s date, like 2026-12-08. Write titles in Greek."
          aria-label="Title rules"
        />
      )}
    </Row>
  );
}

/** How long a session may stay inactive before the app deletes it. */
const AGES: [number, string][] = [
  [90, '3 months'],
  [182, '6 months'],
  [365, '1 year'],
  [730, '2 years'],
  [1825, '5 years'],
];

/**
 * The most memory and processors one session (its agent and everything it runs) may use, from its agent's next start:
 * a systemd scope of its own (Linux, with the user's systemd; server/resources.ts). Elsewhere the menus are off, saying why.
 */
function SessionLimitsSetting() {
  const [r, setR] = useState<{ limits: SessionLimits; support: { ok: boolean; why?: string } } | null>(null);
  useEffect(() => {
    api<SessionResources>('/api/sessions/resources').then((x) => setR({ limits: x.limits, support: x.support }), () => {});
  }, []);
  const save = (p: { memoryMb?: number | null; cpus?: number | null }) => put<{ limits: SessionLimits; support: { ok: boolean; why?: string } }>('/api/sessions/limits', p).then(setR, toastError);
  const off = !r?.support.ok;
  return (
    <Row
      label="Limit each session"
      hint={r && off ? 'Not available on this computer' : 'The most memory and processors one session may use'}
      info={
        r && off
          ? `${r.support.why} What each session uses still shows in System → Monitor.`
          : 'The most memory and processors one session (its agent and everything it runs) may use, from the next time its agent starts. Over its memory, the program that asked for more is stopped, not the app or another session.'
      }
      control={
        !r ? (
          <Throbber className="text-fg-3" />
        ) : (
          <>
            {/* Distinguish the session RAM limit from the agent memory feature. */}
            <Select
              label="Memory (RAM)"
              disabled={off}
              value={String(r.limits.memoryMb ?? 0)}
              onChange={(v) => save({ memoryMb: Number(v) || null })}
              options={[{ value: '0', label: 'No memory limit' }, ...MEMORY_CHOICES.map((m) => ({ value: String(m), label: `${m / 1024} GB of memory` }))]}
            />
            <Select
              label="Processors"
              disabled={off}
              value={String(r.limits.cpus ?? 0)}
              onChange={(v) => save({ cpus: Number(v) || null })}
              options={[{ value: '0', label: 'No processor limit' }, ...CPU_CHOICES.map((n) => ({ value: String(n), label: n === 1 ? '1 processor' : `${n} processors` }))]}
            />
          </>
        )
      }
    />
  );
}

/**
 * Sessions nobody used for a while are deleted, a year by default; their numbers stay in Activity. Until
 * then the app keeps every conversation, whatever the agent's own program deletes. Kept on the server.
 */
function DeleteInactiveSetting() {
  const [r, setR] = useState<RetentionSettings | null>(null);
  useEffect(() => {
    api<RetentionSettings>('/api/retention').then(setR, () => {});
  }, []);
  const save = (p: Partial<RetentionSettings>) => {
    const was = r;
    setR({ ...r!, ...p });
    put<RetentionSettings>('/api/retention', p).then(setR, (e) => (setR(was), toastError(e)));
  };
  const ages = r && !AGES.some(([d]) => d === r.days) ? [...AGES, [r.days, `${r.days} days`] as [number, string]] : AGES;
  return (
    <Row
      label="Delete inactive sessions"
      hint="Sessions nobody used for this long are deleted"
      info="Pinned sessions, and ones at work or waiting, stay. Their numbers stay in Activity. Until then every conversation is kept, whatever the agent’s own program deletes."
      control={
        !r ? (
          <Throbber className="text-fg-3" />
        ) : (
          <>
            <Select label="After how long" disabled={!r.on} value={String(r.days)} onChange={(v) => save({ days: Number(v) })} options={ages.map(([d, label]) => ({ value: String(d), label: `After ${label}` }))} />
            <Switch on={r.on} label="Delete inactive sessions" onChange={(v) => save({ on: v })} />
          </>
        )
      }
    />
  );
}
