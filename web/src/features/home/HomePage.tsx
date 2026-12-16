import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearch } from 'wouter';
import { ArrowUp, ChevronRight, CircleHelp, Folder, GitBranch, MonitorUp, Paperclip, SlidersHorizontal, X } from 'lucide-react';
import { startTour } from '../tour/Tour';
import { clearSuggestionDraft, suggestionDraft } from '../suggestions/draft';
import type { CompletionRule } from '@shared/suggestions';
import type { Agent, StartPlace, StartRun, StartSettings } from '@shared/types';
import type { SessionExtra } from '@shared/features';
import { usd } from '@shared/budget';
import { arenaOf } from '@shared/arena';
import { isConfidential } from '@shared/confidential';
import { placeKey } from '@shared/start';
import { accountAgentOf } from '@shared/account-agents';
import { AUTO_MODEL } from '@shared/tiers';
import { PROGRAM_LABEL, isProgram, programUsable } from '@shared/programs';
import { api } from '../../lib/api';
import { activityOf } from '../../lib/activity';
import { attachmentPayload, canCaptureScreen, captureScreen, readAttachments, releaseAttachments, type Attachment } from '../../lib/attachments';
import { keepStartDraft, startDraft } from '../../lib/drafts';
import { timeAgo } from '../../lib/format';
import { go, openSession } from '../../lib/nav';
import { startSession, warmMemory } from '../../lib/starting';
import { useTextareaSuggest } from '../suggest/useTextareaSuggest';
import { agentKey, lastAgent, parseAgentKey, picksAt, placePicks, placeRecord, saveStart, startSettings } from '../../lib/start';
import { isAdminNow, toast, toastError, useApp, useAppSettings, useIsAdmin, useSessions, useUI } from '../../lib/store';
import { AgentIcon } from '../../components/AgentIcon';
import { EffortPicker, findModel, ModelPicker, ModePicker, nextMode, useCatalog } from '../../components/AgentPickers';
import { AttachmentList } from '../../components/Attachments';
import { cx, IconButton, Popover, SettingChip, SettingLayout, SheetsOnPhone, Switch, useIsMobile } from '../../components/ui';
import { NavButton } from '../layout/PageHeader';
import { ActivityText, folderName, sortActive } from '../sessions/SessionList';
import { TodayStrip } from '../stats/StatsPage';
import { LimitBanner } from '../usage/LimitReset';
import { useComposerMenu } from '../../components/ComposerMenu';
import { useAccounts } from '../accounts/useAccounts';
import { AccountPicker } from './AccountPicker';
import { AgentPicker } from './AgentPicker';
import { ExploreButton } from './ExploreButton';
import { Starters } from './Starters';
import { Away } from './Away';
import { machineId } from '../../lib/machine';
import { FeatureComposerButtons, FeatureStartOptions } from '../registry';
import { taskFolderFor, useAssistantDefaults, useTaskFolder, WorkFolderChip } from '../assistants/start';
import { useAutoModel } from '../assistants/autoModel';
import { assistantIn, useAssistants } from '../assistants/state';
import { NewSpaceDialog } from '../spaces/parts';
import { useSessionFolderStore, useSessionFolders } from '../sessions/folders';
import { tr } from '../../i18n/runtime';
import type { NewKind } from '../pages/NewDialog';
import { useSpaces, useSpacesStore } from '../spaces/state';
import type { Space } from '@shared/spaces';
import { doneStartFiles, startSessionWith, waitingStartFiles } from '../../lib/startFiles';
import { boxOf, SHARE_TROUBLE, type Shared } from '@shared/share-target';
import { useConfidentialInfo } from '../confidential/state';
import { useCloudStart } from '../cloud/CloudStart';

/** Custom, the app's own agent (its ACP id is still "console"): the one a confidential session runs on. */
const CUSTOM = 'console';

// The New dialog (a page, slides, a document…), opened by /?new=<kind>; loaded when it is first asked for.
const NewPageDialog = lazy(() => import('../pages/NewDialog').then((m) => ({ default: m.NewPageDialog })));
const NEW_KINDS = ['page', 'design', 'slides', 'doc', 'sheet', 'tex', 'notebook', 'diagram', 'board', 'picture'];

/** Starts a session: pick the agent and folder, type the task, press Enter. */
/** A prompt link (/?prompt=…&agent=…&model=…&cwd=…&confidential=1) fills the box; it never starts anything by itself. */
function fromLink(search: string): { prompt?: string; agent?: Agent; model?: string; assistant?: string; confidential?: boolean; stripped: boolean } {
  const q = new URLSearchParams(search);
  const raw = suggestionDraft(search)?.prompt ?? q.get('prompt') ?? undefined;
  // Zero-width and direction-control characters can hide text from you but not from the agent.
  const prompt = raw?.replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g, '');
  const agent = q.get('agent');
  // An assistant to start as, by its id (the App builder, for Describe it on the New template page).
  const assistant = q.get('assistant');
  return {
    prompt,
    agent: agent === 'claude' || agent === 'codex' ? agent : undefined,
    model: q.get('model') ?? undefined,
    ...(assistant && /^[\w-]{1,80}$/.test(assistant) ? { assistant } : {}),
    ...(q.get('confidential') === '1' ? { confidential: true } : {}),
    stripped: !!raw && raw !== prompt,
  };
}

/** The start options kept as picks for next time (lib/start.ts); the others are this task's alone, kept with what is written. */
const PICKS = new Set(['assistant', 'connections', 'memory', 'capUsd', 'space', 'confidential']);
const ownOptions = (x: SessionExtra): SessionExtra => Object.fromEntries(Object.entries(x).filter(([k]) => !PICKS.has(k)));

/**
 * The box opening again in another place: what a link set for this task and is still set (its words, its agent,
 * Confidential); `placed`: false when the place was chosen by an agent picked, not picked itself; `suggest`: that
 * agent's suggestions (program, model, permissions) apply there.
 */
type Reopen = { link: ReturnType<typeof fromLink>; placed: boolean; suggest: boolean; folder?: string };

/** The same folder, however its end is written. */
const sameDir = (a: string, b: string) => a.replace(/[\\/]+$/, '') === b.replace(/[\\/]+$/, '');

/** The folder picked last, as one value: its path, a new task folder, the space. */
const folderOf = (s: StartSettings) => JSON.stringify([s.cwd ?? null, s.task ?? null, s.space ?? null]);

/** The start page's quieter settings, behind one chip that names those changed ("Max effort · Plan"), else "Options". */
function MoreOptions({ changed, title, children }: { changed: string[]; title: string; children: ReactNode }) {
  const mobile = useIsMobile();
  const ref = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <SettingChip
        ref={ref}
        label="Options"
        className="border border-line-2 bg-panel max-md:min-h-10 max-md:gap-1 max-md:px-1.5 max-md:[&>svg]:hidden"
        icon={<SlidersHorizontal size={14} />}
        value={changed.length ? changed.join(' · ') : 'Options'}
        title={title}
        open={open}
        onClick={() => setOpen((o) => !o)}
      />
      <Popover anchor={ref} open={open} onClose={() => setOpen(false)} width={290} align="end" title="Options">
        <SettingLayout.Provider value="row">{children}</SettingLayout.Provider>
        {!mobile && <div className="mx-1.5 mt-1 border-t border-line px-1 pt-2 pb-1 text-[11.5px] text-fg-3">Shift+Tab in the message box switches permissions</div>}
      </Popover>
    </>
  );
}

/**
 * The start page's message box. It opens in the place picked last (a project, a folder or a new task folder), with
 * what was picked there last time (kept on the server, so on any device): the program with its model, effort and
 * permissions, the agent, memory, a spending cap, Confidential and the worktree switch; a place where nothing was
 * picked yet opens with the defaults (lib/start.ts placePicks). Picking another place opens the box again there
 * (`onPlace`: it starts over, with what was written). One row under the box shows who does the work, where and as
 * which agent; the rest wait under Options, whose chip names any of them set away from the usual. What is written,
 * attached and set for this task alone waits in the box while you are on other pages (lib/drafts.ts).
 */
function StartComposer({
  initialCwd,
  initialFolder,
  link,
  from,
  placed,
  suggest,
  onPlace,
}: {
  initialCwd?: string;
  /** A folder you made (/?folder=<id>) the session starts in: it shows as a chip while it applies, and is for this start alone. */
  initialFolder?: string;
  link?: ReturnType<typeof fromLink>;
  from: string;
  /** Opened again for a place picked in it (or elsewhere): a folder was picked. */
  placed?: boolean;
  /** Opened again for an agent picked in it that chose this place: what the agent suggests applies. */
  suggest?: boolean;
  onPlace?: (o: Reopen) => void;
}) {
  const mobile = useIsMobile();
  const [saved] = useState(() => startSettings());
  // The box as it was left. A link's prompt takes its place, unless it was written from that link.
  const [{ draft, held }] = useState(() => {
    const d = startDraft();
    const ok = !!d && (!link?.prompt || d.from === from);
    return { draft: ok ? d : null, held: !!d && !ok };
  });
  // The folder a link opened the box in (?cwd=), or the draft's from one, while the folder picked last is the one it stood over.
  const [linkCwd, setLinkCwd] = useState(() => initialCwd ?? (draft?.folder?.over === folderOf(saved) ? draft.folder.cwd : undefined));
  const [linkOver] = useState(() => (initialCwd ? folderOf(saved) : (draft?.folder?.over ?? '')));
  // The picks of the place the box opens in (a link's folder, else the place picked last; a project's own folder is the
  // project, when the projects are known): as last used there (a project: else in its folder before), else the
  // defaults. `recorded`: something was picked or started there before.
  const [{ src, recorded, ownSpace }] = useState(() => {
    const dir = linkCwd ?? (saved.task || saved.space ? undefined : saved.cwd);
    const own = dir ? useSpacesStore.getState().list?.find((s) => sameDir(s.folder, dir)) : undefined;
    const k = linkCwd ? placeKey({ space: own?.id, cwd: linkCwd }) : placeKey({ ...saved, space: saved.space ?? own?.id });
    const also = own ? placeKey({ cwd: own.folder }) : null;
    return { src: picksAt(saved, k, also), recorded: !!placeRecord(saved, k, also), ownSpace: own?.id };
  });
  const [first] = useState(() => (link?.agent ? { agent: link.agent, acp: null } : lastAgent(src)));
  const [agent, setAgent] = useState<Agent>(first.agent);
  // An ACP agent (Settings → More agents) when agent is 'acp'.
  const [acpId, setAcpId] = useState<string | null>(first.acp);
  const acpList = useApp((s) => s.boot?.acpAgents);
  // Whether Claude Code and Codex are signed in here: one that is not cannot start (a pick of it stays, and says so).
  const programs = useApp((s) => s.boot?.programs);
  const home = useApp((s) => s.boot?.home) ?? '';
  const cat = useCatalog(agent, acpId ?? undefined);
  const [cwd, setCwd] = useState(() => linkCwd ?? saved.cwd ?? useUI.getState().explorerRoot ?? useApp.getState().boot?.defaultCwd ?? '');
  // Settings for the new session from the capabilities' start options (an agent, memory off…). The agent is the
  // place's (or the link's); with none, the picker settles on the default (the project's own, else General).
  const [extra, setExtra] = useState<SessionExtra>(() => ({
    ...draft?.extra,
    ...(src.memory === false ? { memory: false } : {}),
    ...(src.capUsd ? { capUsd: src.capUsd } : {}),
    ...(src.confidential || link?.confidential ? { confidential: true as const } : {}),
    // The space picked last, while the folder is still its own; or the project the folder is the folder of.
    ...(saved.space && !linkCwd ? { space: saved.space } : ownSpace ? { space: ownSpace } : {}),
    ...(link?.assistant ? { assistant: link.assistant } : src.assistant ? { assistant: src.assistant } : {}),
  }));
  // Spaces: picked by name in the folder chip, each with its folder, assistant and guidelines.
  const spaces = useSpaces();
  const space = spaces?.find((s) => s.id === extra.space) ?? null;
  const [newSpace, setNewSpace] = useState(false);
  // The folder you made that the session starts in: one of the project picked (or at the top, with none), until the place changes.
  const [boxFolder, setBoxFolder] = useState<string | undefined>(initialFolder);
  const madeFolders = useSessionFolderStore((x) => x.list);
  useSessionFolders();
  const inFolder = boxFolder ? madeFolders?.find((f) => f.id === boxFolder) : undefined;
  const folderFits = !!inFolder && (inFolder.space ?? null) === (typeof extra.space === 'string' ? extra.space : null);
  useEffect(() => {
    // Gone, or the place changed so that it cannot apply: it is dropped for good, and nothing is sent.
    if (boxFolder && madeFolders && spaces && !folderFits) setBoxFolder(undefined);
  }, [boxFolder, madeFolders, spaces, folderFits]);
  useEffect(() => {
    // A space deleted since it was picked: the folder stays, the space goes.
    if (spaces && extra.space && !space) setExtra((x) => ({ ...x, space: undefined }));
  }, [spaces, extra.space, space]);
  // A new task folder (Settings → Assistants) or the folder shown: as picked here, else as the assistant prefers (Coder works in projects).
  const [taskPick, setTaskPick] = useState<boolean | null>(() => (linkCwd ? false : (saved.task ?? null)));
  const folderPicked = useRef(!!linkCwd || !!placed);
  const task = useTaskFolder(typeof extra.assistant === 'string' ? extra.assistant : undefined, taskPick);
  // Where the session will work, by the name its picks are kept under (shared/start.ts).
  const place = placeKey({ task, space: typeof extra.space === 'string' ? extra.space : null, cwd });
  const placeNow = useRef(place);
  placeNow.current = place;
  // A project's own folder is the project: picked as a folder (before the folder menu showed it only as the project, or
  // by a link's ?cwd=), the session starts in the project. Its agent stays as picked.
  useEffect(() => {
    if (!spaces || extra.space || task || !cwd) return;
    const own = spaces.find((s) => sameDir(s.folder, cwd));
    if (!own) return;
    // With nothing picked here yet, the box opens again as the project, with its picks (a link's folder stays as is).
    if (!touched.current && !linkCwd && onPlace) enterPlace({ cwd: own.folder, task: false, space: own.id });
    else setExtra((x) => ({ ...x, space: own.id }));
  }, [spaces, extra.space, task, cwd]);
  const [review, setReview] = useState(() => suggestionDraft(from || draft?.from || ''));
  const [rule, setRule] = useState<CompletionRule>('manual');
  const [text, setText] = useState(() => (draft ? draft.text : (link?.prompt ?? '')));
  const [model, setModel] = useState<string | null>(null);
  const [effort, setEffort] = useState<string | null>(null);
  const [mode, setMode] = useState<string | null>(null);
  const [atts, setAtts] = useState<Attachment[]>(() => draft?.files ?? []);

  // Kept as it changes, until the session starts. A link's prompt doesn't replace a draft written
  // elsewhere until something here changes.
  const own = JSON.stringify(ownOptions(extra));
  const opened = useRef(held ? { text, atts, own, linkCwd } : null);
  const sent = useRef(false);
  useEffect(() => {
    const o = opened.current;
    if (sent.current || (o && o.text === text && o.atts === atts && o.own === own && o.linkCwd === linkCwd)) return;
    opened.current = null;
    keepStartDraft({ text, files: atts, extra: JSON.parse(own), folder: linkCwd ? { cwd: linkCwd, over: linkOver } : undefined, from });
  }, [text, atts, own, linkCwd]);
  // In a git repository the session can get a worktree of its own: a branch and folder for this task.
  const [repo, setRepo] = useState<{ repo: string; branch: string } | null>(null);
  const [worktree, setWorktree] = useState(!!src.worktree);
  // The agent's accounts (Settings → Accounts), all equal: its own sign-in and the added ones. Nothing picked ('') is Automatic.
  // Grok Build and Antigravity CLI, ACP agents, have them too (Antigravity CLI only its own sign-in); the other ACP agents have none.
  const acpDef = agent === 'acp' ? acpList?.find((a) => a.id === acpId) : undefined;
  const accountAgent = accountAgentOf(agent, acpDef);
  const accounts = useAccounts(accountAgent);
  // '' (Automatic), 'own' or an added account's id, as remembered.
  const [account, setAccount] = useState('');
  // Without Switch accounts at a limit there is no Automatic: not loaded yet counts as on.
  const autoSwitch = useAppSettings((s) => s.autoSwitch);
  useEffect(() => void useAppSettings.getState().load(), []);
  const key = agentKey(agent, acpId);
  // Picks that land after the agent changes (an assistant's model and mode) belong to the new one.
  const keyNow = useRef(key);
  keyNow.current = key;
  const keepRun = (r: StartRun) => saveStart({ runs: { [keyNow.current]: r } });
  // Something was picked here: from now on what the box shows is kept as this place's picks (below). The defaults
  // it opened with, and what settles by itself, are not kept until then.
  const touched = useRef(false);
  const touch = () => void (touched.current = true);
  // The agent was picked in this place (else the place keeps the one it had, if any), or the box set it by itself
  // (the place's default, or the project's own once that is made).
  const agentPicked = useRef(false);
  const agentAuto = useRef(false);

  // `keep`: false for the program Confidential needs, which is not the one to use elsewhere.
  const chooseAgent = (a: Agent, id: string | null, keep = true) => {
    setAcpId(id);
    setAgent(a);
    if (keep) saveStart({ agent: agentKey(a, id) });
  };
  // Nothing picked anywhere: the first signed in of Claude Code and Codex (else Custom), also when that is heard late.
  useEffect(() => {
    if (startSettings().agent || link?.agent || isConfidential(extra) || programUsable(programs, agent)) return;
    const next = lastAgent();
    chooseAgent(next.agent, next.acp, false);
  }, [programs]);
  // The tour sets the agent to one of those picked there.
  useEffect(() => {
    const pick = (e: Event) => {
      const v = parseAgentKey(String((e as CustomEvent<string>).detail ?? ''));
      if (v) (touch(), chooseAgent(v.agent, v.acp));
    };
    window.addEventListener('wa:agent', pick);
    return () => window.removeEventListener('wa:agent', pick);
  }, []);
  useEffect(() => {
    setRepo(null);
    if (!cwd) return;
    let alive = true;
    api<{ info: { repo: string; branch: string } | null }>(`/api/git/repo-info?path=${encodeURIComponent(cwd)}`)
      .then((r) => alive && setRepo(r.info))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [cwd]);
  const ta = useRef<HTMLTextAreaElement>(null);
  const menu = useComposerMenu({ ta, setText, root: cwd || undefined, commands: cat?.commands });
  // Grey word suggestions after the caret; a new session has no reply to answer.
  const words = useTextareaSuggest(ta, { place: 'chat', value: text });
  const fileRef = useRef<HTMLInputElement>(null);
  // Text from the capabilities' buttons (dictation) joins what is being written.
  const insertText = (t: string) => {
    if (!t) return;
    setText((cur) => (cur.trim() ? `${cur.replace(/\s*$/, '')} ${t}` : t));
    ta.current?.focus();
  };

  // Automatic: the tiers pick the model (Best's, and Max's if its agent steps up). Offered where the team is on and the
  // program has tiers (Custom once its Best names a model); a confidential session picks among this computer's models.
  const auto = useAutoModel({ agent, acpId, cat, confidential: isConfidential(extra) });
  const autoOn = auto.on;
  // Each program starts from what it last ran with in this place (else its own default model, effort and permissions),
  // or from a link's model. The account is the one picked for every place (else its last session's). Before the box
  // first shows, so a place's model shows from the start.
  const linked = useRef<{ agent: Agent; model: string } | null>(link?.model ? { agent: first.agent, model: link.model } : null);
  useLayoutEffect(() => {
    const now = startSettings();
    const r = (placeNow.current ? now.places?.[placeNow.current]?.runs?.[key] : undefined) ?? src.runs?.[key] ?? {};
    const p = cat?.prefs ?? {};
    const pick = linked.current?.agent === agent ? linked.current : null;
    if (pick && cat) linked.current = null;
    const last = pick ? pick.model : r.model;
    // No model picked (or the program's own default): Automatic where it is offered. Automatic kept from when it was: the default.
    const m = autoOn ? (last ?? AUTO_MODEL) : last === AUTO_MODEL ? null : last;
    // Codex's default must be named: unnamed, Codex takes config.toml's model, which a ChatGPT sign-in may not allow.
    setModel(m ?? (agent === 'codex' ? (cat?.models.find((x) => x.isDefault)?.value ?? null) : null));
    setEffort(r.effort ?? null);
    const md = r.mode ?? null;
    setMode(md && (!cat || cat.modes.some((x) => x.value === md)) ? md : cat?.defaultMode || null);
    const acc = now.runs?.[key]?.account;
    setAccount((acc !== undefined ? acc : p.account) ?? '');
  }, [agent, acpId, cat, autoOn]);
  // Confidential: Custom, with the best model on this computer (or the one picked, when it is one of them).
  const confidential = isConfidential(extra);
  const local = useConfidentialInfo();
  useEffect(() => {
    if (confidential && !(agent === 'acp' && acpId === CUSTOM)) chooseAgent('acp', CUSTOM, false);
  }, [confidential, agent, acpId]);
  useEffect(() => {
    if (!confidential || agent !== 'acp' || acpId !== CUSTOM || !cat || !local) return;
    const here = new Set(cat.models.filter((m) => m.local).map((m) => m.value));
    if (model && here.has(model)) return;
    const best = local.models.find((id) => here.has(id));
    if (best) (setModel(best), keepRun({ model: best }));
  }, [confidential, agent, acpId, cat, local, model]);
  // Picking an assistant sets the agent, model and mode it suggests (after the above, which it overrides); in a place
  // where nothing was picked yet, so does the agent it opens with (the project's own), and so does an agent picked
  // elsewhere that chose this place (`suggest`) or that a link names (New app's Describe it to an agent opens the App
  // builder, which thinks with Best), unless the link names a model. What an agent the box set by itself suggests
  // never undoes a pick.
  const pendingAcp = useRef<string | null>(null);
  const quiet = () => agentAuto.current && touched.current;
  useAssistantDefaults(typeof extra.assistant === 'string' ? extra.assistant : undefined, {
    agent,
    acpId,
    cat,
    setAgent: (a) => void (quiet() || chooseAgent(a, a === 'acp' ? pendingAcp.current : null)),
    setAcpId: (id) => void (pendingAcp.current = id),
    setModel: (m) => void (quiet() || (setModel(m), keepRun({ model: m }))),
    setEffort: (e) => void (quiet() || (setEffort(e), keepRun({ effort: e }))),
    setMode: (m) => void (quiet() || (setMode(m), keepRun({ mode: m }))),
    applyFirst: !!suggest || (!!link?.assistant && !link?.agent && !link?.model) || (!recorded && !link?.agent && !link?.model),
  });

  /** What the box shows, as this place's picks (with what each other program last ran with here; its agent if picked). */
  const shownRecord = (k: string): StartPlace => {
    const prev = startSettings().places?.[k];
    const who = agentPicked.current ? extra.assistant : prev?.assistant;
    return {
      agent: key,
      runs: { ...prev?.runs, [key]: { model, effort: sentEffort, mode } },
      ...(typeof who === 'string' ? { assistant: who } : {}),
      ...(worktree ? { worktree: true } : {}),
      ...(extra.memory === false ? { memory: false } : {}),
      ...(typeof extra.capUsd === 'number' ? { capUsd: extra.capUsd } : {}),
      ...(confidential ? { confidential: true } : {}),
      at: Date.now(),
    };
  };
  const shown = JSON.stringify([key, model, effort, mode, extra.assistant, worktree, extra.memory, extra.capUsd, confidential]);
  useEffect(() => {
    if (touched.current && place) saveStart({ places: { [place]: shownRecord(place) } });
  }, [shown, place]);

  useLayoutEffect(() => {
    const el = ta.current;
    if (!el) return;
    el.style.height = '0px';
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 84), Math.round(window.innerHeight * 0.4))}px`;
  }, [text]);
  // What waited in the box (or a link's prompt) goes on from its end.
  useLayoutEffect(() => {
    const el = ta.current;
    if (el && document.activeElement === el) el.setSelectionRange(el.value.length, el.value.length);
  }, []);

  const attach = async (files: FileList | File[]) => {
    const list = await readAttachments(files, atts);
    if (list.length) setAtts((l) => [...l, ...list]);
  };
  // Files picked for a new session elsewhere (Files, a file's window, an agent's file card) join the box.
  useEffect(() => {
    const waiting = waitingStartFiles();
    if (!waiting.length) return;
    doneStartFiles();
    setAtts((l) => [...l, ...waiting.filter((w) => !l.some((a) => a.path === w.path))]);
    ta.current?.focus();
  }, []);

  // The pick, when it is still an account (one that is gone, or the own one left out while signed out, counts as none); what
  // shows as picked is that, else Automatic, or with the switch off the first account that is signed in.
  const picked = accounts.some((a) => a.id === account) ? account : '';
  const acct = picked || (autoSwitch === false ? (accounts.find((a) => !a.u?.signedOut)?.id ?? '') : '');
  // The program picked is not signed in here: nothing starts on it, and the box says why.
  const notSetUp = isProgram(agent) && !programUsable(programs, agent) ? PROGRAM_LABEL[agent] : null;
  // Custom with no model at all (none added, no plan signed in): nothing could answer, so the box says what to do.
  const noModel = agent === 'acp' && acpId === CUSTOM && !isConfidential(extra) && !!cat && !cat.models.length;
  // The session's page opens at once, with your message, while the server starts the agent (lib/starting.ts).
  const starting = useRef(false);
  // Runs on → In the cloud: on this machine's own pages, for its owner, never for a confidential session.
  const admin = useIsAdmin();
  const cloud = useCloudStart(!machineId && !confidential && admin);
  const start = () => {
    if (starting.current || !cwd || notSetUp || noModel || (confidential && local && !local.models.length)) return;
    // A cloud box: the dialog shows its price, what goes there and how it comes back, and starts nothing until asked.
    if (cloud.on) {
      const prompt = text.trim();
      if (!prompt) return;
      cloud.begin({
        agent,
        ...(agent === 'acp' && acpId ? { acpAgent: acpId } : {}),
        prompt,
        ...(model ? { model } : {}),
        ...(sentEffort ? { effort: sentEffort } : {}),
        ...(mode ? { mode } : {}),
        ...(!task && cwd ? { cwd } : {}),
        attachments: atts.length,
        onStarted: () => {
          sent.current = true;
          keepStartDraft(null, false);
          setText('');
        },
      });
      return;
    }
    starting.current = true;
    // Kept as it was used, the whole of it, for the next start, and as the picks of the place it starts in.
    saveStart(
      {
        agent: key,
        runs: { [key]: { model, effort: sentEffort, mode, account: picked } },
        assistant: typeof extra.assistant === 'string' ? extra.assistant : undefined,
        task,
        cwd,
        space: space?.id ?? null,
        worktree,
        memory: extra.memory === false ? false : null,
        capUsd: typeof extra.capUsd === 'number' ? extra.capUsd : null,
        confidential: confidential ? true : null,
        ...(place ? { places: { [place]: shownRecord(place) } } : {}),
      },
      true,
    );
    const prompt = text.trim();
    const body = {
      agent,
      acpAgent: agent === 'acp' ? acpId : undefined,
      prompt,
      // The arena sets named models against each other: Automatic goes in as the model it would start on.
      model: model === AUTO_MODEL && arenaOf(extra) ? bestModel : model,
      effort: sentEffort,
      mode,
      account: picked || undefined,
      worktree: !task && !!repo && worktree,
      ...(Object.keys(extra).length || folderFits ? { extra: { ...extra, ...(folderFits ? { folder: inFolder!.id } : {}) } } : {}),
      // A person starting it: in a project with no wiki memory, the session may first ask to build it.
      askMemory: true,
      ...(review && !confidential ? { suggestion: { id: review.id, rule } } : {}),
      ...attachmentPayload(atts),
    };
    const inTask = task;
    // The box as it was sent: it gets it back should the session not start.
    const draft = { text, files: atts, extra: JSON.parse(own) as SessionExtra, folder: linkCwd ? { cwd: linkCwd, over: linkOver } : undefined, from };
    // What was written went with the session (its pictures with it, still shown in your message).
    sent.current = true;
    keepStartDraft(null, false);
    startSession(
      {
        agent,
        acpName: agent === 'acp' ? acpList?.find((a) => a.id === acpId)?.name : undefined,
        title: prompt.slice(0, 300) || 'New session',
        text: prompt,
        atts,
        cwd: inTask ? '' : cwd,
      },
      async () => ({ ...body, cwd: inTask ? await taskFolderFor(prompt) : cwd }),
      draft,
    );
  };

  /**
   * A place picked in the folder menu: a project (its folder, and its guidelines for the session, which the server
   * adds), a folder (a project's own folder is the project) or a new task folder. Another place than the one shown
   * opens the box again there, as it was last used there or with the defaults; what is written and attached stays.
   */
  const enterPlace = (to: { cwd?: string; task: boolean; space: string | null }, agentHere?: string) => {
    if (!agentHere) folderPicked.current = true;
    // A project's own folder is the project (its picks before it was one: its folder's).
    const dir = to.task || to.space ? undefined : (to.cwd ?? cwd);
    const own = dir ? spaces?.find((s) => sameDir(s.folder, dir)) : undefined;
    if (own) to = { cwd: own.folder, task: false, space: own.id };
    const where = { ...(to.cwd ? { cwd: to.cwd } : {}), task: to.task, space: to.space };
    const k = placeKey({ ...where, cwd: to.cwd ?? cwd });
    const also = to.space ? placeKey({ cwd: to.cwd ?? spaces?.find((s) => s.id === to.space)?.folder }) : null;
    if (onPlace && k && k !== place) {
      folderOnPlace.current = inFolder && (inFolder.space ?? null) === to.space ? inFolder.id : undefined;
      const s = startSettings();
      saveStart({
        ...where,
        ...placePicks(s, k, also),
        // An agent picked, which chose this place: it is this place's pick.
        ...(agentHere ? { assistant: agentHere, places: { [k]: { ...placeRecord(s, k, also), assistant: agentHere, at: Date.now() } } } : {}),
      });
      reopen({ placed: !agentHere, suggest: !!agentHere }, agentHere);
      return;
    }
    setLinkCwd(undefined);
    if (to.cwd) setCwd(to.cwd);
    setTaskPick(to.task);
    setExtra((x) => ({ ...x, space: to.space ?? undefined }));
    saveStart(where);
  };
  const pickSpace = (sp: Space) => enterPlace({ cwd: sp.folder, task: false, space: sp.id });
  /**
   * The box opens again (in the place saved as picked): what is written and attached stays (unless it holds a draft
   * from elsewhere, untouched here), and so do the link's agent (unless another is picked: `agentNow`) and
   * Confidential while they are still set.
   */
  const folderOnPlace = useRef<string | undefined>(undefined);
  const reopen = (o: Omit<Reopen, 'link'>, agentNow = extra.assistant) => {
    if (!sent.current && !opened.current) keepStartDraft({ text, files: atts, extra: JSON.parse(own), from });
    const keep = {
      prompt: link?.prompt,
      ...(link?.assistant && agentNow === link.assistant ? { assistant: link.assistant } : {}),
      ...(link?.confidential && confidential ? { confidential: true } : {}),
      stripped: false,
    };
    onPlace?.({ ...o, ...(o.folder ? {} : folderOnPlace.current ? { folder: folderOnPlace.current } : {}), link: keep });
    folderOnPlace.current = undefined;
  };
  // A project picked elsewhere while the box shows (the sidebar): it opens there (startInSpace saved it as picked).
  const reopenHere = useRef(reopen);
  reopenHere.current = reopen;
  useEffect(() => {
    const f = (e: Event) => reopenHere.current({ placed: true, suggest: false, folder: (e as CustomEvent<{ folder?: string } | undefined>).detail?.folder });
    window.addEventListener('wa:place', f);
    return () => window.removeEventListener('wa:place', f);
  }, []);

  // A capability's start option changed (the agent, memory, a spending cap, Confidential): kept for next time, and as
  // this place's. One that set itself (`how.auto`: the agent the place opens with) is no pick.
  const onExtra = (o: Partial<SessionExtra>, how?: { auto?: boolean }) => {
    const before = extra.assistant;
    // Swarm, deep research and the arena reach the web or other models: turning one on turns Confidential off.
    const p = (o.swarm || o.research || arenaOf(o as SessionExtra)) && confidential ? { ...o, confidential: undefined } : o;
    setExtra((x) => ({ ...x, ...p }));
    const changed = typeof p.assistant === 'string' && p.assistant !== before;
    if (how?.auto) {
      if (changed) {
        agentAuto.current = true;
        agentPicked.current = false;
      }
      return;
    }
    // A place keeps these; Swarm, deep research and the like are this task's alone.
    if (['memory', 'capUsd', 'confidential', 'assistant'].some((k) => k in p)) touch();
    if ('memory' in p) saveStart({ memory: p.memory === false ? false : null });
    if ('capUsd' in p) saveStart({ capUsd: typeof p.capUsd === 'number' ? p.capUsd : null });
    if ('confidential' in p) saveStart({ confidential: p.confidential ? true : null });
    if (typeof p.assistant === 'string' && changed) {
      agentPicked.current = true;
      agentAuto.current = false;
      saveStart({ assistant: p.assistant });
      // Its kind of folder too (a new task folder, or the folder shown), unless a place was picked here or the box is
      // in a project: the box opens there, with this agent.
      const a = assistantIn(useAssistants.getState().state, p.assistant);
      const t = a ? a.folder !== 'project' : null;
      if (!folderPicked.current && typeof extra.space !== 'string' && t !== null && t !== task) enterPlace({ task: t, space: null }, p.assistant);
    }
  };

  // On Automatic the effort is the Best model's to pick from; what Automatic comes to, for its line in the model menu.
  const bestModel = auto.bestModel;
  const effortModel = model === AUTO_MODEL ? bestModel : model;
  const autoHint = auto.hint;
  // What the Options chip names: the settings under it that are not as usual.
  const levels = findModel(cat, effortModel)?.efforts ?? [];
  // An ACP agent takes an effort only when the model offers it (Grok Build does; most others do not).
  const sentEffort = agent === 'acp' ? (effort && levels.includes(effort) ? effort : undefined) : effort;
  const effortOn = sentEffort && (!cat || levels.length > 0) ? sentEffort[0].toUpperCase() + sentEffort.slice(1) : null;
  const modeOn = cat && mode && mode !== cat.defaultMode ? (cat.modes.find((m) => m.value === mode)?.label ?? null) : null;
  const acctOn = picked ? (accounts.find((a) => a.id === picked)?.name ?? null) : null;
  const capOn = typeof extra.capUsd === 'number' ? usd(extra.capUsd) : null;
  const changed = [confidential ? 'Confidential' : null, extra.swarm === true ? 'Swarm' : extra.swarm === 'campaign' ? 'Campaign' : null, extra.research ? 'Deep research' : null, arenaOf(extra) ? 'Arena' : null, extra.goal ? 'Goal mode' : null, effortOn && `${effortOn} effort`, modeOn, acctOn, extra.memory === false ? 'No memory' : null, capOn && `${capOn} cap`].filter((x): x is string => !!x);
  const modeNow = cat?.modes.find((m) => m.value === (mode ?? cat.defaultMode))?.label;
  // Whole lines where a word is a setting's state ("Memory: on"), so each translates as one.
  const optionsTitle = [
    confidential ? 'Confidential: on' : 'Confidential: off',
    (agent !== 'acp' || levels.length > 0) && (effortOn ? `Effort: ${effortOn}` : 'Effort: default'),
    modeNow && `Permissions: ${modeNow}`,
    acctOn && `Account: ${acctOn}`,
    extra.memory === false ? 'Memory: off' : 'Memory: on',
    capOn ? `Spending cap: ${capOn}` : 'Spending cap: none',
    extra.swarm === true ? 'Swarm: on' : extra.swarm === 'campaign' ? 'Swarm: campaign' : 'Swarm: off',
    extra.research ? 'Deep research: on' : 'Deep research: off',
    arenaOf(extra) ? 'Arena: on' : 'Arena: off',
    extra.goal ? 'Goal: on' : 'Goal: off',
  ]
    .filter(Boolean)
    .join('\n');

  // A starter picked: its words in the box, to change and send; the "…" left for your own words is selected.
  const startersOn = useApp((x) => x.boot?.start?.starters !== false);
  const fill = (t: string) => {
    setText(t);
    requestAnimationFrame(() => {
      const el = ta.current;
      if (!el) return;
      el.focus();
      const end = el.value.length;
      el.setSelectionRange(el.value.endsWith('…') ? end - 1 : end, end);
    });
  };
  // Confidential with no model on this computer can't start: its option says how to get one.
  const ready = !!cwd && !notSetUp && !noModel && !(confidential && local && !local.models.length);
  const iconBtn = 'press grid size-10 shrink-0 place-items-center rounded-[9px] text-fg-2 hover:bg-bg-2 hover:text-fg md:size-8';
  // On phones leave two rows for the four choosers and put Options beside Start.
  const options = (
    <SettingLayout.Provider value="bare">
      <SheetsOnPhone.Provider value>
        <span data-tour="pickers" className="ml-auto flex max-w-[min(100%,18rem)] min-w-0">
          <MoreOptions changed={changed} title={optionsTitle}>
            <EffortPicker label="Effort" agent={agent} acp={acpId ?? undefined} model={effortModel} value={effort} onChange={(v) => (touch(), setEffort(v), keepRun({ effort: v }))} />
            <ModePicker label="Permissions" agent={agent} acp={acpId ?? undefined} value={mode} onChange={(v) => (touch(), setMode(v), keepRun({ mode: v }))} />
            {accounts.length > 1 && <AccountPicker accounts={accounts} value={acct} automatic={autoSwitch !== false} onChange={(id) => (setAccount(id), keepRun({ account: id }))} />}
            <FeatureStartOptions part="rest" value={extra} cwd={cwd} onChange={onExtra} />
          </MoreOptions>
        </span>
      </SheetsOnPhone.Provider>
    </SettingLayout.Provider>
  );
  return (
    <div>
      <NewSpaceDialog open={newSpace} onClose={() => setNewSpace(false)} onMade={pickSpace} />
      {cloud.dialogs}
      {review && (
        <div className="relative mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2.5 pr-10 text-[13px]">
          <div className="min-w-0 flex-1 basis-44">
            <div className="text-xs text-fg-3">Inbox task</div>
            <div className="break-words font-medium" translate="no">{review.title}</div>
          </div>
          {confidential || cloud.on ? (
            <span className="text-fg-2">This session will stay separate from your Inbox.</span>
          ) : (
            <label className="flex min-w-0 max-w-full flex-col gap-1 text-xs text-fg-2">
              Mark done
              <select className="max-w-full rounded-lg border border-line bg-panel p-1.5 text-[13px] text-fg" value={rule} onChange={(e) => setRule(e.target.value as CompletionRule)}>
                <option value="manual">After I review the result</option>
                <option value="mail">When an Outbox email is sent</option>
                <option value="merge">When the pull request merges</option>
                <option value="run">When an experiment succeeds</option>
                <option value="job">When a background job succeeds</option>
              </select>
            </label>
          )}
          <div className="absolute right-1.5 top-1.5"><IconButton label="Unlink Inbox task" onClick={() => { clearSuggestionDraft(); setReview(undefined); }}><X size={14} /></IconButton></div>
        </div>
      )}
      {accountAgent && <LimitBanner agent={accountAgent} account={acct} className="mb-3" />}
      <div
        data-tour="composer"
        className={cx(
          'relative rounded-2xl border bg-panel shadow-[0_4px_19px_rgb(0_0_0/0.06)] focus-within:ring-3 md:rounded-[18px]',
          '[html:not([data-motion=off])_&]:transition-[border-color,box-shadow] [html:not([data-motion=off])_&]:duration-200',
          // Confidential: a calm tint, as in its session.
          confidential ? 'border-ok/50 focus-within:border-ok focus-within:ring-ok/10' : 'border-line-2 focus-within:border-accent focus-within:ring-accent/12',
        )}
        onDragOver={(e) => e.dataTransfer.types.includes('Files') && e.preventDefault()}
        onDrop={(e) => {
          if (!e.dataTransfer.files.length) return;
          e.preventDefault();
          attach(e.dataTransfer.files);
        }}
      >
        {menu.node}
        <AttachmentList
          items={atts}
          onRemove={(a) => {
            releaseAttachments([a]);
            setAtts((l) => l.filter((x) => x !== a));
          }}
          className="px-4 pt-4"
        />
        <textarea
          ref={ta}
          value={text}
          autoFocus={!mobile}
          autoComplete="off"
          data-1p-ignore=""
          data-lpignore="true"
          onFocus={warmMemory}
          onChange={(e) => {
            setText(e.target.value);
            menu.update();
            warmMemory();
          }}
          onClick={menu.update}
          onKeyUp={(e) => (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') && menu.update()}
          onKeyDown={(e) => {
            if (menu.onKeyDown(e)) return;
            if (words.onKeyDown(e)) return;
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && (!mobile || e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              start();
            } else if (e.key === 'Tab' && e.shiftKey) {
              e.preventDefault();
              const m = nextMode(cat, mode);
              if (m) (touch(), setMode(m), keepRun({ mode: m }));
            }
          }}
          onPaste={(e) => {
            const files = Array.from(e.clipboardData.files);
            if (!files.length) return;
            e.preventDefault();
            attach(files);
          }}
          placeholder="Describe a task or ask a question"
          aria-label="Describe a task or ask a question"
          className="block w-full resize-none bg-transparent px-4 pt-4 pb-2 text-base leading-relaxed caret-accent outline-none placeholder:text-fg-3 focus-visible:outline-none md:px-5 md:text-[15px]"
        />
        {words.overlay}
        <div className="flex items-center gap-1 px-2.5 pb-2.5 md:px-3 md:pb-3 max-md:[&>button]:min-h-10 max-md:[&>button]:min-w-10">
          <button className={cx(iconBtn, 'border border-line-2')} onClick={() => fileRef.current?.click()} title="Attach files" aria-label="Attach files">
            <Paperclip size={17} />
          </button>
          {canCaptureScreen() && (
            <button
              className={iconBtn}
              onClick={async () => {
                const f = await captureScreen();
                if (f) attach([f]);
              }}
              title="Attach a screenshot of a screen, window or tab"
              aria-label="Attach a screenshot"
            >
              <MonitorUp size={17} />
            </button>
          )}
          <FeatureComposerButtons insert={insertText} confidential={confidential} />
          <input
            ref={fileRef}
            type="file"
            multiple
            hidden
            onChange={async (e) => {
              if (e.target.files) await attach(e.target.files);
              e.target.value = '';
            }}
          />
          {mobile ? options : <span className="flex-1" />}
          <button
            onClick={start}
            disabled={!ready}
            title="Start (Enter)"
            aria-label="Start"
            className={cx(
              'group press inline-flex h-9 shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-[10px] px-3.5 text-[13.5px] font-semibold max-md:ml-1 max-md:size-11 max-md:px-0',
              ready ? 'bg-accent bg-linear-to-br from-white/10 to-transparent text-accent-fg shadow-sm hover:brightness-105' : 'bg-bg-3 text-fg-3',
            )}
          >
            <span className="max-md:hidden">Start</span>
            <span className={cx('ico', ready && 'ico-rise')}>
              <ArrowUp size={16} strokeWidth={2.4} />
            </span>
          </button>
        </div>
        {/* Who does the work, where and as which assistant; the rest under Options. Each opens from the bottom on a phone. */}
        <SettingLayout.Provider value="bare">
          <SheetsOnPhone.Provider value>
            <div
              data-tour="start-bar"
              className={cx(
                'items-center gap-1 rounded-b-[15px] border-t border-line bg-bg-1/70 p-2 md:rounded-b-[17px] md:px-2.5',
                mobile
                  ? 'grid grid-cols-2 [&>button]:min-h-10 [&>button]:justify-start [&>button]:text-left [&>button>.truncate]:line-clamp-2 [&>button>.truncate]:leading-4 [&>button>.truncate]:whitespace-normal'
                  : 'flex flex-wrap',
              )}
            >
              <AgentPicker label="Runs on" agent={agent} acpId={acpId} acpList={acpList ?? []} onPick={(a, id) => (touch(), chooseAgent(a, id))} localOnly={confidential} badge={cloud.badge} more={cloud.more} />
              <ModelPicker label="Model" agent={agent} acp={acpId ?? undefined} value={model} onChange={(v) => (touch(), setModel(v), keepRun({ model: v }))} localOnly={confidential} auto={autoHint} />
              <WorkFolderChip
                value={cwd}
                task={task}
                note={!task && repo && worktree ? 'new worktree' : undefined}
                onFolder={(p) => enterPlace({ cwd: p, task: false, space: null })}
                onTask={() => enterPlace({ task: true, space: null })}
                space={space}
                spaces={spaces}
                onSpace={pickSpace}
                onNewSpace={() => setNewSpace(true)}
              >
                {!task && repo && (
                  <label
                    title={`A branch and folder of its own, from ${repo.branch}`}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 hover:bg-bg-2 max-sm:py-2.5"
                  >
                    <GitBranch size={15} className="shrink-0 text-fg-3" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] text-fg">
                        New worktree{' '}
                        <span className="text-[12px] text-fg-3">
                          from <span translate="no">{repo.branch}</span>
                        </span>
                      </span>
                      <span className="block truncate text-[11.5px] text-fg-3">{`A new branch, in a copy of ${folderName(repo.repo, home)}`}</span>
                    </span>
                    <Switch on={worktree} label="Work in a new worktree" onChange={(v) => (touch(), setWorktree(v), saveStart({ worktree: v }))} />
                  </label>
                )}
              </WorkFolderChip>
              {folderFits && (
                <span title="The session starts in this folder of the sidebar" className="inline-flex h-8 max-w-[min(100%,18rem)] min-w-0 shrink-0 items-center gap-1.5 rounded-lg bg-bg-2 pr-1 pl-2 text-[13px] text-fg-2">
                  <Folder size={14} className="shrink-0 text-fg-3" />
                  <span className="truncate" translate="no">
                    {tr(`In folder ${inFolder!.name}`)}
                  </span>
                  <button type="button" aria-label="Don’t start in the folder" title="Don’t start in the folder" onClick={() => setBoxFolder(undefined)} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-3 hover:bg-fg/10 hover:text-fg">
                    <X size={13} />
                  </button>
                </span>
              )}
              <FeatureStartOptions part="lead" value={extra} cwd={cwd} onChange={onExtra} />
              {!mobile && options}
            </div>
          </SheetsOnPhone.Provider>
        </SettingLayout.Provider>
      </div>
      {notSetUp && (
        <div role="status" className="mt-2.5 px-1 text-center text-[12.5px] leading-snug text-fg-2">
          {`${notSetUp} is not set up here: pick another agent under Runs on, or sign in to it.`}{' '}
          <button type="button" onClick={() => go('/settings?s=accounts')} className="font-medium text-accent hover:underline">
            Set up
          </button>
        </div>
      )}
      {noModel && (
        <div role="status" className="mt-2.5 px-1 text-center text-[12.5px] leading-snug text-fg-2">
          Custom has no model yet: add one, or set up Claude Code or Codex.{' '}
          <button type="button" onClick={() => go('/settings?s=models')} className="font-medium text-accent hover:underline">
            Add a model
          </button>
          {' · '}
          <button type="button" onClick={() => go('/settings?s=accounts')} className="font-medium text-accent hover:underline">
            Set up Claude Code or Codex
          </button>
        </div>
      )}
      {!mobile && (
        <div data-tour="home-hint" className="mt-2.5 text-center text-[12px] text-fg-3">
          Enter to start · Shift+Enter for a new line
        </div>
      )}
      {/* What happened since your last visit: folded to a line, open when something waits on you; gone when there is nothing. */}
      <Away />
      {/* Examples, your apps and an automation while the box is empty (until hidden), leaning towards code in a code folder. */}
      {startersOn && !text.trim() && !atts.length && <Starters place={!task && repo ? 'code' : space ? 'project' : 'any'} onFill={fill} />}
    </div>
  );
}

/** Phones have no sidebar on screen: the latest sessions sit under the composer. */
function RecentSessions() {
  const mobile = useIsMobile();
  const { byKey, order } = useSessions();
  const home = useApp((s) => s.boot?.home);
  const all = order.map((k) => byKey[k]).filter((s) => s && !s.archived && !s.subagentOf);
  const list = [...sortActive(all.filter((s) => activityOf(s))), ...all.filter((s) => !activityOf(s))].slice(0, 6);
  if (!list.length) return null;
  return (
    <div data-tour="recent" className="mt-6">
      <div className="mb-2 flex items-center justify-between px-1">
        <h2 className="text-[13px] font-semibold text-fg-2">Recent</h2>
        <button className="press flex min-h-9 items-center gap-0.5 text-[13px] text-fg-2 hover:text-fg" onClick={() => useUI.getState().set(mobile ? { drawerOpen: true } : { sideOpen: true })}>
          All sessions <ChevronRight size={14} />
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-panel">
        {list.map((s) => (
          <button key={s.key} onClick={() => openSession(s.key)} className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left last:border-0 active:bg-bg-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-bg-2 inset-ring inset-ring-line">
              <AgentIcon agent={s.agent} name={s.acpName} size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span translate="no" className="block truncate text-[14px] font-medium">
                {s.title}
              </span>
              <span className="mt-0.5 flex text-[12.5px] text-fg-3">
                {activityOf(s) ? <ActivityText s={s} /> : <span className="truncate"><span translate="no">{folderName(s.cwd, home)}</span> · {timeAgo(s.updatedAt)}</span>}
              </span>
            </span>
            <ChevronRight size={16} className="shrink-0 text-fg-3" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function HomePage() {
  const mobile = useIsMobile();
  const booted = useApp((s) => !!s.boot);
  const host = useApp((s) => s.boot?.host);
  const search = useSearch();
  const initialCwd = suggestionDraft(search)?.cwd ?? new URLSearchParams(search).get('cwd') ?? undefined;
  const initialFolder = new URLSearchParams(search).get('folder') ?? undefined;
  const link = useMemo(() => fromLink(search), [search]);
  useEffect(() => {
    if (link.stripped) toast('Invisible characters were removed from the linked prompt', 'error');
  }, [link]);
  // Share to Hydor: opened by a share from another app (/?share=<id>), the box gets its words, link and files, in place
  // of the share's address (Back does not open it again).
  const shareId = new URLSearchParams(search).get('share');
  useEffect(() => {
    if (!shareId) return;
    if (SHARE_TROUBLE[shareId]) {
      toast(SHARE_TROUBLE[shareId], 'error');
      go('/', true);
      return;
    }
    api<Shared>(`/api/share/${encodeURIComponent(shareId)}`).then(
      (s) => {
        const box = boxOf(s);
        startSessionWith(box.files, box.prompt ? `/?prompt=${encodeURIComponent(box.prompt)}` : '/', true);
      },
      (e) => (toastError(e), go('/', true)),
    );
  }, [shareId]);
  // /?new=<kind> (a page, a design, slides, a document…; 1 is a page) opens the New dialog,
  // in the project the address names (&space=<id>) or the box has picked (if any); the address drops it, so going back or reloading does not open it again.
  const spaces = useSpaces();
  const [making, setMaking] = useState<{ kind: NewKind; space: string | null } | null>(null);
  const newParam = new URLSearchParams(search).get('new');
  useEffect(() => {
    if (!newParam || !booted) return;
    const q = new URLSearchParams(search);
    const asked = q.get('space');
    q.delete('new');
    q.delete('space');
    go(`/${q.size ? `?${q}` : ''}`, true);
    const kind = newParam === '1' ? 'page' : NEW_KINDS.includes(newParam) ? (newParam as NewKind) : null;
    if (!kind) return;
    const saved = startSettings();
    const own = !saved.task && !saved.space && saved.cwd ? spaces?.find((x) => sameDir(x.folder, saved.cwd!)) : undefined;
    const picked = asked || (saved.space ?? own?.id) || null;
    setMaking({ kind, space: picked && (!spaces || spaces.some((x) => x.id === picked)) ? picked : null });
  }, [newParam, booted]); // eslint-disable-line react-hooks/exhaustive-deps
  // A place picked in the box, or a project picked elsewhere while this page shows (the sidebar), opens the box again
  // there: round n of this page's box. Only the first takes a link's folder, program and model; the box carries on
  // what else the link set while it is still set.
  const [round, setRound] = useState<{ search: string; n: number } & Partial<Reopen>>({ search, n: 0 });
  const cur = round.search === search ? round : { search, n: 0 };
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div data-tour="home-top" className="flex h-14 shrink-0 items-center gap-1.5 px-3 pt-[var(--safe-top)] sm:px-6">
        <NavButton />
        <span className="flex-1" />
        {/* Explore: the magazine made for you, one click away. */}
        <ExploreButton />
        {/* Desktop has the ? in the bottom-right corner. */}
        {mobile && isAdminNow() && (
          <IconButton label="Take the tour" onClick={() => startTour()}>
            <CircleHelp size={19} />
          </IconButton>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[848px] px-4 pb-[max(32px,var(--safe-bottom))] sm:px-6">
          {/* The tour's parts (data-tour) sit inside these, which have an entrance of their own. */}
          <div className="pt-3 text-balance [html[data-motion=full]_&]:animate-[rise-in_200ms_var(--ease-app)_both] max-md:text-center md:pt-[clamp(12px,calc(18dvh-100px),112px)]">
            <div data-tour="home-title">
              <h1 className="text-[23px] leading-tight font-semibold tracking-[-0.035em] md:text-[28px]">What should we work on?</h1>
              <p className="mt-2 text-[13.5px] leading-snug wrap-anywhere text-fg-3 md:text-[14px]">
                {machineId ? `Ask for anything, on ${host ?? 'this machine'}: research, documents, plans, code.` : 'Ask for anything: research, documents, plans, code.'}
              </p>
            </div>
          </div>
          <div className="mt-5 md:mt-6">
            {/* It opens with the last picks, which come with the bootstrap. */}
            {booted ? (
              <StartComposer
                key={`${search}#${cur.n}`}
                initialCwd={cur.n ? undefined : initialCwd}
                initialFolder={cur.n ? cur.folder : initialFolder}
                link={cur.n ? cur.link : link}
                from={search}
                placed={cur.n > 0 && cur.placed !== false}
                suggest={cur.n > 0 && !!cur.suggest}
                onPlace={(o) => setRound({ search, n: cur.n + 1, ...o })}
              />
            ) : (
              <div className="h-[200px]" />
            )}
          </div>
          <div className="mt-3 flex justify-center">
            <div data-tour="today">
              <TodayStrip />
            </div>
          </div>
          {mobile && <RecentSessions />}
        </div>
      </div>
      {making && (
        <Suspense fallback={null}>
          <NewPageDialog open kind={making.kind} space={making.space} onClose={() => setMaking(null)} />
        </Suspense>
      )}
    </div>
  );
}
