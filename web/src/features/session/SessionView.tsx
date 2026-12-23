import { QAWorkspace } from './QAWorkspace';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronRight, FilePen, FilePlus2, FolderOpen, GitBranch, GitFork, MessagesSquare, MoreHorizontal, PanelRight, Play, Square, SquareTerminal, UserRound, X } from 'lucide-react';
import type { FileChange, SessionSummary, ToolItem } from '@shared/types';
import { api, enc, post } from '../../lib/api';
import { activityLabel, activityOf, backgroundLine, canTakeOver, confirmResume, inBackground, isBusy, isWorking, takeoverDialog } from '../../lib/activity';
import { ago, basename, bytes, compact, dirname, money, prettyPath, tildify } from '../../lib/format';
import { limitsText, useSessionResources } from '../system/sessionUse';
import { useSearch } from 'wouter';
import { go, openFile, openSession, sessionPath } from '../../lib/nav';
import { stopSession, toastError, useApp, useLive, useSessions, useTimeline, useUI, type DetailsTab } from '../../lib/store';
import { useQuietWork } from '../webapps/simple/quiet';
import { live as socket } from '../../lib/ws';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { modelLabel, useCatalog } from '../../components/AgentPickers';
import { DiffStat, DiffView } from '../../components/DiffView';
import { CopyButton } from '../../components/Markdown';
import { Badge, Button, cx, Dialog, Throbber, Empty, IconButton, inputCls, Segmented, Tabs, useConfirm, useIsMobile, useMediaQuery } from '../../components/ui';
import { NavButton } from '../layout/PageHeader';
import { WorkspaceSearch } from '../layout/WorkspaceBar';
import { Composer, handoffName } from './Composer';
import { WikiCheckpoint } from './WikiCheckpoint';
import { SessionCtx, ToolRow } from './items';
import { useTaskPanel } from './TaskLog';
import { TaskItem } from './WorkRow';
import { Timeline } from './Timeline';
import { SessionHistory, type HistoryTab } from './SessionHistory';
import { PrBadge, PullRequestDialog } from './PullRequest';
import { SessionMenu, useReplayChildren } from './SessionMenu';
import { useConvZoomInput, ZoomPill } from './ZoomControls';
import { useConvZoom } from '../../lib/convZoom';
import { waitLabel } from '../children/WaitReasons';
import { ProgramDock, ProgramStop } from '../children/program';
import { FindBar, showSeq } from './FindBar';
import { FeatureDock, FeatureTop, sessionPaneOf, useSessionSide, type SessionPane } from '../registry';
import { ConfidentialLock } from '../confidential/feature';
import { OfflineFrames } from '../pages/frame';
import { isConfidential } from '@shared/confidential';
import { useSessionShow, type SessionShow } from './show';
import { LOCALE } from '../../i18n/locale';
import { startedIn } from '../../lib/origin';
import { OWN_ACCOUNT, accountAgentOf } from '@shared/account-agents';
import { useAccounts } from '../accounts/useAccounts';
import { endingLabel, sessionEnd, type SessionEnd } from './ending';

/**
 * How the session's work ended while nothing runs (Done, Stopped, Failed), from its timeline; undefined until that is
 * loaded. With earlier turns not loaded, its files are the session's own count of those it changed, all told.
 */
function useSessionEnd(s: SessionSummary): SessionEnd | null | undefined {
  const tl = useTimeline((x) => x.byKey[s.key]);
  const all = s.stats?.filesChanged ?? 0;
  return useMemo(() => {
    if (!tl || (tl.loading && !tl.items.length)) return undefined;
    const end = sessionEnd(tl.items);
    return end && tl.start > 0 ? { ...end, made: 0, changed: Math.max(all, end.made + end.changed) } : end;
  }, [tl?.items, tl?.loading, tl?.start, all]);
}

/** What a session's status says while nothing runs, and its hover: as its work ended, else (nothing to tell) "Stopped". */
function endedText(end: SessionEnd | null | undefined, program?: boolean): { label: string; hint: string } {
  if (!end) return { label: 'Stopped', hint: 'Not running' };
  // A program's own subagent takes no messages and does not resume: what it did is all there is to say.
  if (program) return { label: endingLabel(end), hint: end.ended === 'done' ? 'It finished its work' : end.ended === 'failed' ? 'It ended with an error' : 'It stopped before it finished' };
  if (end.ended === 'done') return { label: endingLabel(end), hint: 'Its last turn finished. A message in the box continues it.' };
  if (end.ended === 'failed') return { label: endingLabel(end), hint: 'It ended with an error. Resume, or send a message, to try again.' };
  return { label: endingLabel(end), hint: 'Stopped before it finished. Resume, or send a message, to go on.' };
}

function StatusPill({ s, end }: { s: SessionSummary; end: SessionEnd | null | undefined }) {
  const a = activityOf(s);
  const wait = s.workState && (s.workState.kind === 'waiting-dependency' || (s.workState.kind === 'waiting-person' && !a)) ? waitLabel(s.workState) : null;
  // Until the timeline is read, a persisted wait is the only status of a session without activity.
  if (!a && !wait && end === undefined) return null;
  const ended = endedText(end, !!s.subagentOf);
  let label = ended.label;
  let tone = end?.ended === 'done' ? 'text-fg-2' : end?.ended === 'failed' ? 'text-err' : 'text-fg-3';
  let dot = end?.ended === 'done' ? 'bg-ok/70' : end?.ended === 'failed' ? 'bg-err' : 'bg-fg-3/60';
  if (a) {
    const where = a.kind === 'external' ? ` in ${a.client}` : '';
    if (isBusy(a)) [label, tone, dot] = [a.memory ? 'Building memory' : a.status === 'starting' ? 'Starting' : `Working${where}`, 'text-busy', 'bg-busy'];
    else if (a.status === 'waiting') [label, tone, dot] = [`Needs you${where}`, 'text-warn', 'bg-warn'];
    else if (a.status === 'stopping') [label, tone, dot] = ['Stopping', 'text-fg-3', 'bg-fg-3'];
    else if (inBackground(a)) [label, tone, dot] = [backgroundLine(a), 'text-busy', 'bg-busy'];
    else [label, tone, dot] = a.kind === 'external' ? [`Open${where}`, 'text-fg-2', 'bg-fg-3'] : ['Ready', 'text-ok', 'bg-ok'];
  }
  if (wait && a?.status !== 'stopping') [label, tone, dot] = [wait, 'text-warn', 'bg-warn'];
  return (
    <span title={wait ?? (a ? activityLabel(a) : ended.hint)} className={cx('inline-flex h-5.5 max-w-[60%] min-w-0 shrink-0 items-center gap-1.5 rounded-full bg-bg-2 px-2 text-[12px] font-medium', tone)}>
      {!wait && !a && end?.ended === 'done' ? <Check size={12} strokeWidth={2.6} className="shrink-0 text-ok" /> : <span className={cx('h-1.5 w-1.5 shrink-0 rounded-full', dot, !wait && isWorking(a) && 'breathe')} />}
      <span className="truncate">{label}</span>
    </span>
  );
}

function Header({ s, detailsOpen, onDetails, onFork, conversation }: { s: SessionSummary; detailsOpen: boolean; onDetails: () => void; onFork: () => void; conversation: boolean }) {
  const end = useSessionEnd(s);
  const home = useApp((x) => x.boot?.home);
  const cat = useCatalog(s.agent, s.acpAgent);
  const mobile = useIsMobile();
  const [menu, setMenu] = useState(false);
  const hasReplayChildren = useReplayChildren(s);
  // The account it runs as (Settings → Accounts), by name, once its program has more than one.
  const acpDef = useApp((x) => (s.agent === 'acp' ? x.boot?.acpAgents?.find((a) => a.id === s.acpAgent) : undefined));
  const accountAgent = accountAgentOf(s.agent, acpDef);
  const accountList = useAccounts(accountAgent, { keepOwn: !s.account });
  const accountName = accountList.length > 1 ? accountList.find((a) => a.id === (s.account ?? OWN_ACCOUNT))?.name : undefined;
  const [prOpen, setPrOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [title, setTitle] = useState(s.title);
  const menuRef = useRef<HTMLButtonElement>(null);
  const [confirm, confirmNode] = useConfirm();
  const a = activityOf(s);
  const running = !!s.live && s.live.status !== 'exited';
  const working = running && isBusy(a);
  const elsewhere = a?.kind === 'external';
  const st = s.stats;

  const rename = async () => {
    setRenaming(false);
    if (title.trim() && title.trim() !== s.title) await post(`/api/sessions/${enc(s.key)}/rename`, { title: title.trim() }).catch(toastError);
  };
  const model = s.live?.model ?? s.model;

  // A program's own subagent (one of Claude Code's or Codex's) is read-only: it is not resumed or renamed here, and only
  // Claude Code's stops from here, while it works, as a task of its lead.
  const program = !!s.subagentOf;
  const quiet = useQuietWork(s.key);
  let action: ReactNode = null;
  if (program) {
    action = <ProgramStop s={s} />;
  } else if (elsewhere) {
    if (canTakeOver(s))
      action = (
        <Button size="sm" variant="secondary" icon={<Play size={14} />} title={`End it in ${s.external?.client} and continue here`} onClick={async () => (await confirm(takeoverDialog(s))) && post(`/api/sessions/${enc(s.key)}/takeover`).catch(toastError)}>
          <span className="hidden sm:inline">Continue here</span>
        </Button>
      );
  } else if (working && !s.live?.memory) {
    // Waiting on the memory question or its build, the card has the controls (Start now, Stop building).
    action = (
      <Button size="sm" variant="secondary" icon={<Square size={11} fill="currentColor" strokeWidth={0} />} onClick={() => void stopSession(s.key, 'turn')} title="Stop the current turn (Esc)">
        <span className="hidden sm:inline">Stop</span>
      </Button>
    );
  } else if (!running) {
    // Done: a message in the box goes on from here (it starts the agent again), so Resume steps back; after a stop or a
    // failure it stays to hand.
    const done = end?.ended === 'done';
    action = (
      <Button
        size="sm"
        variant={done ? 'ghost' : 'secondary'}
        className={cx(done && 'text-fg-3')}
        icon={<Play size={done ? 13 : 14} />}
        title={done ? 'Start its agent again now; sending a message does this too' : 'Start its agent again, with the whole conversation'}
        onClick={async () => (await confirmResume(s)) && post(`/api/sessions/${enc(s.key)}/start`).catch(toastError)}
      >
        <span className="hidden sm:inline">Resume</span>
      </Button>
    );
  }

  return (
    <header className="@container shrink-0 border-b border-line pt-[var(--safe-top)]">
      <div className="flex min-h-14 items-center gap-2 px-3 py-2 sm:px-5 md:pr-3 @max-[761px]:flex-wrap @max-[761px]:gap-y-1 @max-[761px]:py-1.5">
        <NavButton />
        <div className="min-w-0 flex-1 @max-[761px]:contents @min-[761px]:flex @min-[761px]:flex-col @min-[761px]:gap-1">
          <div className="flex min-w-0 items-center gap-2 @max-[761px]:flex-1">
            {renaming ? (
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={rename}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') rename();
                  if (e.key === 'Escape') setRenaming(false);
                }}
                className="h-7 min-w-0 flex-1 rounded-lg border border-accent/60 bg-bg-1 px-2 text-[15px] font-semibold outline-none"
              />
            ) : (
              <button translate="no" onDoubleClick={program ? undefined : () => (setTitle(s.title), setRenaming(true))} className="min-w-0 truncate text-left text-[15px] font-semibold tracking-tight" title={program ? s.title : `${s.title} (double-click to rename)`}>
                {s.title}
              </button>
            )}
            <ConfidentialLock s={s} />
            <span className="hidden @min-[761px]:contents"><StatusPill s={s} end={end} /></span>
          </div>
          <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto text-[12.5px] @min-[761px]:gap-4 text-fg-3 [scrollbar-width:none] @max-[761px]:order-last @max-[761px]:w-full">
            <span className="contents @min-[761px]:hidden"><StatusPill s={s} end={end} /></span>
            <span translate="no" className="flex max-w-[36%] shrink-0 items-center gap-1.5 font-medium text-fg-2">
              <AgentIcon agent={s.agent} name={s.acpName} size={14} />
              <span className="truncate">{agentName(s.agent, s.acpName)}</span>
              {!mobile && model && <span className="truncate font-normal text-fg-3" title={modelLabel(cat, model)}>{modelLabel(cat, model)}</span>}
            </span>
            {!quiet && s.cwd && (
              <button translate="no" className="flex min-w-0 items-center gap-1.5 hover:text-fg hover:underline @max-[761px]:shrink-0" onClick={() => (useUI.getState().set({ explorerRoot: s.cwd! }), go('/files'))} title={s.cwd}>
                <FolderOpen size={13} className="hidden shrink-0 @min-[761px]:block" />
                <span className="truncate">{tildify(s.cwd, home)}</span>
              </button>
            )}
            {!quiet && !mobile && s.gitBranch && s.gitBranch !== 'HEAD' && (
              <span className="flex max-w-[24%] shrink-0 items-center gap-1">
                <GitBranch size={13} className="shrink-0" /> <span translate="no" className="truncate" title={s.gitBranch}>{s.gitBranch}</span>
              </span>
            )}
            {s.pr && <PrBadge pr={s.pr} onClick={() => setPrOpen(true)} />}
            {accountName && <span className="flex min-w-0 items-center gap-1 whitespace-nowrap @max-[761px]:shrink-0"><UserRound size={13} className="shrink-0" /> <span translate="no" className="truncate" title={accountName}>{accountName}</span></span>}
            {s.apiCredit && (
              <span className="shrink-0" title="This session is billed through a saved API key after reaching a subscription usage limit.">
                <Badge tone="warn">API credit</Badge>
              </span>
            )}
          </div>
        </div>
        {conversation && <ZoomPill />}
        {action}
        <Button
          size="sm"
          variant="ghost"
          className={cx('px-2.5', detailsOpen && 'bg-bg-2 text-fg')}
          onClick={onDetails}
          data-tip="details"
          aria-label="Details"
          aria-expanded={detailsOpen}
          title="Output, activity, changes, commands and session info"
          icon={<PanelRight size={16} />}
        >
          {!mobile && (!quiet && (st.linesAdded || st.linesRemoved) ? <DiffStat added={st.linesAdded} removed={st.linesRemoved} compact className="text-[12px]" /> : <span>Details</span>)}
        </Button>
        {/* A program's own subagent gets a read-only menu if it has children to replay. */}
        {(!program || hasReplayChildren) && (
          <>
            <IconButton ref={menuRef} data-tip="session-menu" label="Session menu" onClick={() => setMenu((m) => !m)}>
              <MoreHorizontal size={18} />
            </IconButton>
            <SessionMenu
              s={s}
              anchor={menuRef}
              open={menu}
              hasChildren={hasReplayChildren}
              onClose={() => setMenu(false)}
              onRename={() => (setTitle(s.title), setRenaming(true))}
              onFork={onFork}
              onPullRequest={() => setPrOpen(true)}
            />
          </>
        )}
        <WorkspaceSearch />
      </div>
      {confirmNode}
      {s.cwd && <PullRequestDialog s={s} open={prOpen} onClose={() => setPrOpen(false)} />}
    </header>
  );
}

/** Branches the conversation: a new session with the history (all of it, or up to one reply) and a new message. */
function ForkDialog({ s, at, onClose }: { s: SessionSummary; at: { at?: string } | null; onClose: () => void }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => setText(''), [at]);
  const go = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    try {
      const r = await post<{ key: string }>(`/api/sessions/${enc(s.key)}/fork`, { text, at: at?.at });
      onClose();
      openSession(r.key);
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Dialog
      open={!!at}
      onClose={onClose}
      title={at?.at ? 'Fork from this reply' : 'Fork this session'}
      width={520}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" icon={<GitFork size={14} />} onClick={go} disabled={!text.trim() || busy}>
            {busy ? <Throbber /> : 'Fork'}
          </Button>
        </>
      }
    >
      <p className="mb-3 text-[13px] leading-relaxed text-fg-3">
        A new {agentName(s.agent, s.acpName)} session starts with this conversation{at?.at ? ' up to that reply' : ''}, then the message below. This session stays as it is.
      </p>
      <textarea
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            go();
          }
        }}
        placeholder="What should the fork try instead?"
        className={cx(inputCls, 'h-28 resize-y py-2')}
      />
    </Dialog>
  );
}

/** A fork links back to where it branched off (a Codex fork shows only what came after). */
function ForkedFrom({ s }: { s: SessionSummary }) {
  const parent = useSessions((x) => (s.forkFrom ? x.byKey[s.forkFrom] : undefined));
  if (!s.forkFrom) return null;
  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-line px-4 py-1.5 text-[12.5px] text-fg-3 sm:px-6">
      <GitFork size={13} className="shrink-0" />
      <span className="min-w-0 flex-1 truncate">
        Forked from <span className="text-fg-2">{parent?.title ?? s.forkFromTitle ?? 'another session'}</span>
        {s.agent === 'codex' && ', where the earlier conversation is'}
      </span>
      <button onClick={() => go(sessionPath(s.forkFrom!))} className="shrink-0 text-accent hover:underline">
        Open
      </button>
    </div>
  );
}

/** The conversation went on in another agent's session. */
function MovedOn({ s }: { s: SessionSummary }) {
  const next = useSessions((x) => (s.handoffTo ? x.byKey[s.handoffTo] : undefined));
  if (!s.handoffTo) return null;
  const agent = s.handoffTo.startsWith('codex:') ? 'codex' : s.handoffTo.startsWith('acp:') ? 'acp' : 'claude';
  const acpName = next?.acpName;
  return (
    <div className="mx-3 mb-2 flex items-center gap-2 rounded-xl border border-line bg-bg-1 px-3 py-2 text-[12.5px] sm:mx-auto sm:w-[calc(100%-48px)] sm:max-w-[800px]">
      <AgentIcon agent={agent} name={acpName} size={14} />
      <span className="min-w-0 flex-1 truncate text-fg-2">
        This conversation continued in {handoffName(agent, acpName)}
        {next?.title ? <span className="text-fg"> · {next.title}</span> : null}
      </span>
      <button onClick={() => go(sessionPath(s.handoffTo!))} className="shrink-0 text-accent hover:underline">
        Open
      </button>
    </div>
  );
}

/** A session a capability shows its own way (an app's run as its result): that view, or the conversation. */
function PaneSwitch({ pane, show, onChange }: { pane: SessionPane; show: SessionShow; onChange: (v: SessionShow) => void }) {
  return (
    <div data-tip="pane" className="flex shrink-0 justify-center border-b border-line px-3 py-1.5">
      <Segmented
        size="sm"
        value={show}
        onChange={onChange}
        options={[
          { value: 'pane', label: pane.label, icon: pane.icon },
          { value: 'conversation', label: 'Conversation', icon: <MessagesSquare size={13} /> },
        ]}
      />
    </div>
  );
}

// ---- details panel ---------------------------------------------------------------------

interface FileGroup {
  path: string;
  added: number;
  removed: number;
  edits: { itemId: string; ts?: number; change: FileChange }[];
}

function ChangesList({ s, version }: { s: SessionSummary; version: number }) {
  const home = useApp((x) => x.boot?.home);
  const [files, setFiles] = useState<FileGroup[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const focus = useUI((x) => x.detailsFocus);
  // A file chip under a reply opens its diff here.
  useEffect(() => {
    if (!focus || !files) return;
    setOpen(focus);
    useUI.getState().set({ detailsFocus: null });
    requestAnimationFrame(() => document.getElementById(`chg-${focus}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }, [focus, files]);
  useEffect(() => {
    api<{ files: FileGroup[] }>(`/api/sessions/${enc(s.key)}/changes`)
      .then((r) => setFiles(r.files))
      .catch(toastError);
  }, [s.key, version]);
  if (!files) return <div className="flex justify-center py-12 text-fg-3"><Throbber size={28} /></div>;
  if (!files.length) return <Empty icon={<FilePen size={20} />} title="No file changes">Files the agent edits show up here with their diffs.</Empty>;
  const total = files.reduce((a, f) => [a[0] + f.added, a[1] + f.removed], [0, 0]);
  return (
    <div className="p-3">
      <div className="mb-2 flex items-center gap-2 px-1 text-[13px] text-fg-3">
        {files.length} file{files.length > 1 ? 's' : ''} changed
        <DiffStat added={total[0]} removed={total[1]} compact />
      </div>
      <div className="space-y-1">
        {files.map((f) => {
          const rel = prettyPath(f.path, s.cwd, home);
          const created = f.edits[0]?.change.op === 'create';
          return (
            <div key={f.path} id={`chg-${f.path}`} className={cx('rounded-xl transition-colors', open === f.path && 'bg-bg-1 ring-1 ring-line')}>
              <button onClick={() => setOpen((o) => (o === f.path ? null : f.path))} className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left hover:bg-bg-2" title={f.path}>
                {created ? <FilePlus2 size={15} className="shrink-0 text-add" /> : <FilePen size={15} className="shrink-0 text-fg-3" />}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] text-fg">{basename(f.path)}</span>
                  <span className="block truncate text-[12px] text-fg-3">{dirname(rel) === '.' || !rel.includes('/') ? 'in the session folder' : dirname(rel)}</span>
                </span>
                <DiffStat added={f.added} removed={f.removed} compact />
                <ChevronRight size={14} className={cx('shrink-0 text-fg-3 transition-transform duration-200', open === f.path && 'rotate-90')} />
              </button>
              {open === f.path && (
                <div className="space-y-2 px-2.5 pb-3">
                  <div className="flex items-center gap-2 pt-1 text-[12px] text-fg-3">
                    {f.edits.length} edit{f.edits.length > 1 ? 's' : ''}
                    <span className="flex-1" />
                    <Button size="sm" variant="ghost" icon={<FolderOpen size={14} />} onClick={() => openFile(f.path)}>
                      Open
                    </Button>
                  </div>
                  {f.edits.map((e, i) => (
                    <div key={i} className="overflow-hidden rounded-lg border border-line bg-bg">
                      {f.edits.length > 1 && (
                        <div className="flex items-center gap-2 border-b border-line px-2.5 py-1 text-[11.5px] text-fg-3">
                          Edit {i + 1}
                          <span className="flex-1" />
                          <DiffStat added={e.change.added} removed={e.change.removed} />
                        </div>
                      )}
                      <DiffView diff={e.change.diff ?? ''} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CommandsList({ s, version }: { s: SessionSummary; version: number }) {
  const [list, setList] = useState<ToolItem[] | null>(null);
  const [filter, setFilter] = useState<'all' | 'failed' | 'bg'>('all');
  useEffect(() => {
    api<{ commands: ToolItem[] }>(`/api/sessions/${enc(s.key)}/commands`)
      .then((r) => setList(r.commands))
      .catch(toastError);
  }, [s.key, version]);
  if (!list) return <div className="flex justify-center py-12 text-fg-3"><Throbber size={28} /></div>;
  if (!list.length) return <Empty icon={<SquareTerminal size={20} />} title="No commands">Shell commands the agent runs show up here with their output.</Empty>;
  const failed = list.filter((c) => c.tool.status === 'error').length;
  const bg = list.filter((c) => c.tool.background).length;
  const shown = list.filter((c) => (filter === 'failed' ? c.tool.status === 'error' : filter === 'bg' ? c.tool.background : true));
  return (
    <div className="p-3">
      <div className="mb-2 px-1">
        <Segmented
          size="sm"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: `All ${list.length}` },
            { value: 'failed', label: `Failed ${failed}` },
            { value: 'bg', label: `Background ${bg}` },
          ]}
        />
      </div>
      <div className="space-y-0.5">
        {[...shown].reverse().map((c) => (
          <ToolRow key={c.id} item={c} sessionKey={s.key} />
        ))}
      </div>
    </div>
  );
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 py-2 text-[13px]">
      <dt className="w-28 shrink-0 text-fg-3">{label}</dt>
      <dd className="min-w-0 flex-1 break-words text-fg">{children}</dd>
    </div>
  );
}

function InfoPanel({ s }: { s: SessionSummary }) {
  const home = useApp((x) => x.boot?.home);
  const cat = useCatalog(s.agent, s.acpAgent);
  const lv = useLive((x) => x.byKey[s.key]?.live) ?? s.live;
  const st = s.stats;
  const a = activityOf(s);
  const end = useSessionEnd(s);
  // Tasks of a session open elsewhere are listed, not stoppable from here.
  const here = !!lv && lv.status !== 'exited';
  const tasks = (here ? [...(lv.backgroundTasks ?? []), ...(lv.endedTasks ?? [])] : s.external?.backgroundTasks) ?? [];
  const panel = useTaskPanel(s.key, here, tasks);
  const ctx = lv?.contextTokens && lv?.contextWindow ? Math.round((lv.contextTokens / lv.contextWindow) * 100) : null;
  // What its programs use now, while its agent runs here.
  const use = useSessionResources(!!lv && lv.status !== 'exited')?.sessions.find((x) => x.key === s.key);
  const resumeCmd = s.agent === 'claude' ? `cd ${s.cwd ?? '~'} && claude --resume ${s.id}` : `codex resume ${s.id}`;
  return (
    <div className="px-5 py-3">
      <dl className="divide-y divide-line">
        <InfoRow label="Agent">{agentName(s.agent, s.acpName)}</InfoRow>
        <InfoRow label="Status">{a ? activityLabel(a) : endedText(end, !!s.subagentOf).label}</InfoRow>
        {s.cwd && (
          <InfoRow label="Folder">
            <button className="text-left font-mono text-[12.5px] hover:text-accent" onClick={() => (useUI.getState().set({ explorerRoot: s.cwd! }), go('/files'))}>
              {tildify(s.cwd, home)}
            </button>
          </InfoRow>
        )}
        {s.gitBranch && s.gitBranch !== 'HEAD' && <InfoRow label="Branch">
          <span translate="no">{s.gitBranch}</span>
        </InfoRow>}
        <InfoRow label="Model">
          {modelLabel(cat, lv?.model ?? s.model)}
          {(lv?.effort ?? s.prefs?.effort) && <span className="text-fg-3"> · {lv?.effort ?? s.prefs?.effort} effort</span>}
        </InfoRow>
        {ctx != null && <InfoRow label="Context">{ctx}% of {compact(lv!.contextWindow)} tokens</InfoRow>}
        <WikiCheckpoint sessionKey={s.key} codex={s.agent === 'codex'} />
        <InfoRow label="Started">{s.createdAt ? new Date(s.createdAt).toLocaleString(LOCALE) : '—'}</InfoRow>
        <InfoRow label="Last active">{ago(s.updatedAt) || '—'}</InfoRow>
        <InfoRow label="Activity">
          {st.userMessages} prompts · {st.turns} turns · {st.toolCalls.toLocaleString()} tool calls · {st.commands.toLocaleString()} commands
        </InfoRow>
        <InfoRow label="Tokens">
          <span title={`${st.tokensIn.toLocaleString()} fresh input · ${st.tokensCached.toLocaleString()} cached · ${st.tokensOut.toLocaleString()} output`}>
            {compact(st.tokensIn + st.tokensCached)} in ({compact(st.tokensCached)} cached) · {compact(st.tokensOut)} out
          </span>
        </InfoRow>
        {st.costUsd != null ? <InfoRow label="API cost">{money(st.costUsd)}</InfoRow> : null}
        {st.genMs && st.genMs > 0 ? (
          <InfoRow label="Output speed">
            <span title={`${st.tokensOut.toLocaleString()} output tokens over ${Math.round(st.genMs / 1000).toLocaleString()} s of reply generation${s.agent === 'codex' ? ' (per turn, includes tool runs)' : ''}`}>
              {Math.round(st.tokensOut / (st.genMs / 1000)).toLocaleString()} tok/s avg
            </span>
          </InfoRow>
        ) : null}
        {startedIn(s) && <InfoRow label="Started from">{startedIn(s)}</InfoRow>}
        {use && (
          <InfoRow label="Its programs">
            <span title="The agent's program and everything it runs (commands, servers it started), on this computer now">
              {use.cpu != null && `${use.cpu.toFixed(use.cpu < 10 ? 1 : 0)}% CPU · `}
              {bytes(use.memory)} · {use.procs === 1 ? '1 program' : `${use.procs} programs`}
            </span>
            {use.limits && <span className="text-fg-3"> · {limitsText(use.limits)}</span>}
            {!!use.stopped && <span className="text-warn"> · {use.stopped === 1 ? 'one stopped at its memory limit' : `${use.stopped} stopped at its memory limit`}</span>}
          </InfoRow>
        )}
      </dl>
      {tasks.length > 0 && (
        <div className="mt-4">
          <div className="mb-1.5 text-[12.5px] font-medium text-fg-3">Background tasks</div>
          <div className="divide-y divide-line overflow-hidden rounded-xl bg-bg-1">
            {tasks.map((t) => (
              <TaskItem key={t.id} t={t} onOpen={() => panel.open(t)} onStop={here && t.status === 'running' ? () => panel.stop(t) : undefined} />
            ))}
          </div>
          {panel.node}
        </div>
      )}
      <div className="mt-4">
        {/* A program's own subagent has no session of its own to resume in a terminal. */}
        {!s.subagentOf && (
          <>
            <div className="mb-1.5 text-[12.5px] font-medium text-fg-3">Continue in a terminal</div>
            <div className="flex items-center gap-2 rounded-xl bg-bg-1 px-3 py-2">
              <code className="min-w-0 flex-1 truncate font-mono text-[12px]" title={resumeCmd}>
                {resumeCmd}
              </code>
              <CopyButton text={resumeCmd} />
            </div>
          </>
        )}
        <div className="mt-2 flex items-center gap-2 px-1 text-[11.5px] text-fg-3">
          <span className="truncate font-mono">{s.id}</span>
          <CopyButton text={s.id} label="Copy session id" />
        </div>
      </div>
    </div>
  );
}

function Details({ s, version, history, onHistory, onClose }: {
  s: SessionSummary;
  version: number;
  history: HistoryTab | null;
  onHistory: (tab: HistoryTab | null) => void;
  onClose: () => void;
}) {
  const savedTab = useUI((x) => x.detailsTab);
  const tab = history ?? savedTab;
  return (
    <div className="flex h-full min-h-0 flex-col bg-bg">
      <div className="flex h-14 shrink-0 items-end gap-1 border-b border-line pt-[var(--safe-top)] pr-2 pl-2">
        <Tabs<DetailsTab | HistoryTab>
          dense
          fold
          className="min-w-0 flex-1"
          value={tab}
          onChange={(t) => {
            if (t === 'output' || t === 'activity') return onHistory(t);
            onHistory(null);
            useUI.getState().set({ detailsTab: t });
          }}
          options={[
            { value: 'output', label: 'Output' },
            { value: 'activity', label: 'Activity' },
            { value: 'changes', label: 'Changes', count: s.stats.filesChanged },
            { value: 'commands', label: 'Commands', count: s.stats.commands },
            { value: 'info', label: 'Info' },
          ]}
        />
        <IconButton label="Close" className="mb-2" onClick={onClose}>
          <X size={17} />
        </IconButton>
      </div>
      <div key={tab} className="min-h-0 flex-1 overflow-y-auto">
        {history && <SessionHistory s={s} tab={history} onActivity={() => onHistory('activity')} />}
        {tab === 'changes' && <ChangesList s={s} version={version} />}
        {tab === 'commands' && <CommandsList s={s} version={version} />}
        {tab === 'info' && <InfoPanel s={s} />}
      </div>
    </div>
  );
}

export function SessionView({ sessionKey }: { sessionKey: string }) {
  const s = useSessions((x) => x.byKey[sessionKey]);
  const lv = useLive((x) => x.byKey[sessionKey]);
  const tl = useTimeline((x) => x.byKey[sessionKey]);
  const savedDetails = useUI((x) => x.detailsOpen);
  const wide = useMediaQuery('(min-width: 1280px)');
  // A page being written or changed shows beside the conversation, in the details' place.
  const side = useSessionSide(sessionKey);
  const mobile = useIsMobile();
  // Desktop remembers the panel; on a phone it opens only when asked.
  const [phoneDetails, setPhoneDetails] = useState(false);
  // Output and Activity stay local to this view. A link to a diff returns to the shared Details selection.
  const [history, setHistory] = useState<HistoryTab | null>('output');
  const detailsOpen = mobile ? phoneDetails : savedDetails;
  const setDetails = (v: boolean) => (mobile ? setPhoneDetails(v) : useUI.getState().set({ detailsOpen: v }));
  const [missing, setMissing] = useState(false);
  // A capability's view of the session (an app's run as its result) opens first, until you pick the conversation.
  const chosen = useSessionShow((x) => x.byKey[sessionKey]);

  useEffect(() => {
    setMissing(false);
    api<{ summary: SessionSummary | null; live: any; overlay: any }>(`/api/sessions/${enc(sessionKey)}`)
      .then((r) => {
        if (r.summary) useSessions.getState().upsert([r.summary]);
        useLive.getState().set(sessionKey, r.live, r.overlay);
      })
      .catch(() => setMissing(true));
    useTimeline.getState().load(sessionKey);
    const unsub = socket.sub(sessionKey);
    // After a reconnect, refetch what was missed.
    const off = socket.onStatus((up) => up && useTimeline.getState().load(sessionKey));
    return () => {
      unsub();
      off();
    };
  }, [sessionKey]);

  const summary = useMemo(() => {
    if (!s) return null;
    const liveState = lv?.live ?? s.live ?? null;
    return liveState !== s.live ? { ...s, live: liveState } : s;
  }, [s, lv?.live]);

  const [forking, setForking] = useState<{ at?: string } | null>(null);

  // The conversation's zoom (this device's): its keys, the wheel and pinches, while the conversation is what shows.
  const zoom = useConvZoom();
  const [column, setColumn] = useState<HTMLDivElement | null>(null);
  useConvZoomInput(column, !!summary && (!sessionPaneOf(summary) || chosen === 'conversation'));

  // Ctrl+F finds in this session's messages (editors and terminals keep their own); the search box opens a
  // session with `find=<words>` to show where they are.
  const [finding, setFinding] = useState(false);
  const [findFirst, setFindFirst] = useState<string>();
  const findWords = new URLSearchParams(useSearch()).get('find');
  useEffect(() => {
    setFinding(false);
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'f' && !(e.target as HTMLElement)?.closest?.('.cm-editor, .xterm')) {
        e.preventDefault();
        setFinding(true);
      }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [sessionKey]);
  // A board's card opens the conversation it was pinned from at its reply (`at=<seq>`): that reply, in view.
  const atAsked = new URLSearchParams(useSearch()).get('at');
  const atSeq = atAsked && /^\d+$/.test(atAsked) ? Number(atAsked) : null;
  useEffect(() => {
    if (atSeq === null || findWords) return;
    useSessionShow.getState().show(sessionKey, 'conversation');
    void showSeq(sessionKey, atSeq);
    go(sessionPath(sessionKey), true);
  }, [atSeq, sessionKey]);
  // After the reset above, so a session opened from the search box keeps its find bar.
  useEffect(() => {
    if (!findWords) return;
    setFindFirst(findWords);
    setFinding(true);
    go(sessionPath(sessionKey), true);
  }, [findWords, sessionKey]);
  // Finding looks through the conversation, so that is what shows.
  useEffect(() => {
    if (finding) useSessionShow.getState().show(sessionKey, 'conversation');
  }, [finding, sessionKey]);

  // Looking at a session that finished since you last did marks it read (on every device); one whose turn ended another
  // way (it failed, or was quick) is marked seen too, for the start page's "While you were away".
  const unread = !!summary && !summary.subagentOf && Math.max(summary.doneAt ?? 0, summary.endedAt ?? 0) > (summary.seenAt ?? 0);
  useEffect(() => {
    if (!unread) return;
    const mark = () => document.visibilityState === 'visible' && post(`/api/sessions/${enc(sessionKey)}/seen`).catch(() => {});
    mark();
    document.addEventListener('visibilitychange', mark);
    return () => document.removeEventListener('visibilitychange', mark);
  }, [unread, sessionKey]);

  // Read by the items of every turn: the same value from one render to the next, as a new one drew every turn again with
  // each update of the live one. What it does is looked up when it is used.
  const ctxNow = useRef({ side, setDetails });
  ctxNow.current = { side, setDetails };
  const sessionCtx = useMemo(
    () => ({
      sessionKey,
      cwd: summary?.cwd,
      openChanges: (path?: string) => {
        setHistory(null);
        useUI.getState().set({ detailsTab: 'changes', detailsFocus: path ?? null });
        ctxNow.current.side?.close(sessionKey);
        ctxNow.current.setDetails(true);
      },
      fork: summary?.external || summary?.subagentOf ? undefined : (at?: string) => setForking({ at }),
    }),
    [sessionKey, summary?.cwd, summary?.external, summary?.subagentOf],
  );

  if (missing && !s) return <Empty title="Session not found">It may have been deleted.</Empty>;
  if (!summary) return <div className="flex h-full items-center justify-center text-fg-3"><Throbber size={34} /></div>;
  const close = () => setDetails(false);
  const details = <Details key={sessionKey} s={summary} version={tl?.total ?? 0} history={history} onHistory={setHistory} onClose={close} />;
  const pane = sessionPaneOf(summary);
  const show: SessionShow = pane ? (chosen ?? 'pane') : 'conversation';

  const view = (
    <SessionCtx.Provider value={sessionCtx}>
      <div className="flex h-full min-h-0 flex-col lg:flex-row">
        <div ref={setColumn} data-session-canvas className="flex min-h-0 min-w-0 flex-1 flex-col">
          <Header
            s={summary}
            conversation={show === 'conversation'}
            detailsOpen={detailsOpen && !side}
            onDetails={() => {
              if (side) {
                side.close(sessionKey);
                setDetails(true);
              } else setDetails(!detailsOpen);
            }}
            onFork={() => setForking({})}
          />
          <ForkedFrom s={summary} />
          {pane && <PaneSwitch pane={pane} show={show} onChange={(v) => useSessionShow.getState().show(sessionKey, v)} />}
          {!(pane && show === 'pane') && <FeatureTop s={summary} />}
          <div className="relative flex min-h-0 flex-1 flex-col">
            {finding && <FindBar sessionKey={sessionKey} first={findFirst} onClose={() => (setFinding(false), setFindFirst(undefined))} />}
            {pane && show === 'pane' ? (
              <pane.Body s={summary} />
            ) : (
              <Timeline sessionKey={sessionKey} agent={summary.agent} live={summary.live ?? null} overlay={lv?.overlay} external={summary.external} zoom={zoom} />
            )}
          </div>
          <MovedOn s={summary} />
          {summary.subagentOf ? (
            // A program's own subagent is read-only: a line saying whose it is, in place of the message box.
            <ProgramDock s={summary} />
          ) : (
            <>
              <FeatureDock s={summary} />
              <Composer s={summary} hint={pane && show === 'pane' ? pane.placeholder : undefined} />
            </>
          )}
          <ForkDialog s={summary} at={forking} onClose={() => setForking(null)} />
        </div>
        <QAWorkspace key={sessionKey} s={summary} />
        {side ? (
          <side.Panel s={summary} />
        ) : (
          detailsOpen &&
          (wide ? (
            <aside className="w-[400px] shrink-0 border-l border-line">
              {details}
            </aside>
          ) : (
            // Over the whole app, so the sidebar dims with the rest and its group headings stay behind.
            createPortal(
              <div className="scrim holds fixed inset-0 z-40 flex justify-end [--scrim:0.26]" onPointerDown={(e) => e.target === e.currentTarget && close()}>
                <div className="anim-modal-side h-full w-full max-w-[440px] border-l border-line shadow-lg">
                  {details}
                </div>
              </div>,
              document.body,
            )
          ))
        )}
      </div>
    </SessionCtx.Provider>
  );
  // A confidential session's pages load nothing from anywhere.
  return <OfflineFrames.Provider value={isConfidential(summary.extra)}>{view}</OfflineFrames.Provider>;
}
