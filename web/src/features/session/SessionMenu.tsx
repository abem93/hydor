// A session's menu (the … in its header). What you do most is on its main list; the rest is in submenus that open
// in its place: Export, Folder and code, Session settings and More. Features add their items through the registry,
// each saying which part they go in. The conversation's Zoom has a row of its own (ZoomControls.tsx).
import { useState, type ReactNode, type RefObject } from 'react';
import { AlarmClock, Archive, Bell, BellMinus, BellOff, ArrowRightLeft, CheckCheck, CircleEllipsis, Copy, FileDiff, FileDown, FileText, FolderCode, FolderOpen, GitBranch, GitFork, GitPullRequest, Link2, ListVideo, Pencil, Pin, Shrink, SlidersHorizontal, Square, SquareTerminal, Target, Trash2 } from 'lucide-react';
import type { SessionSummary } from '@shared/types';
import { isConfidential } from '@shared/confidential';
import { enc, post } from '../../lib/api';
import { activityOf, isBusy } from '../../lib/activity';
import { deleteSession, setFlags, settle, subagentSessionCount } from '../../lib/flags';
import { go } from '../../lib/nav';
import { canReveal, reveal, revealLabel } from '../../lib/reveal';
import { toast, toastError, useApp, useSessions, useUI } from '../../lib/store';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { sameProgram, sessionPrograms, useCatalog } from '../../components/AgentPickers';
import { MenuBack, MenuItem, MenuSep, Popover, useConfirm } from '../../components/ui';
import { FeatureMenuItems } from '../registry';
import { deleteDialog } from '../sessions/SessionList';
import { SnoozeItems } from '../sessions/SnoozeMenu';
import { NotifyItems, setSessionNotify } from '../sessions/NotifyMenu';
import { openTerminalAt } from '../terminal/TerminalPanel';
import { continueIn, handoffName } from './Composer';
import { copyMarkdown, downloadMarkdown, saveToLibrary } from './exportSession';
import { canSetGoal } from '../goal/can';
import { SetGoal } from '../goal/SetGoal';
import { ShareDialog } from './ShareDialog';
import { WorktreeDialog } from './WorktreeDialog';
import { ZoomRow } from './ZoomControls';
import { useNotes } from '../../lib/notes';
import { ReplayDialog } from '../replay/ReplayDialog';

type Submenu = 'snooze' | 'notify' | 'continue' | 'export' | 'code' | 'settings' | 'more';
type Shown = 'worktree' | 'goal' | 'share' | 'replay';

interface Actions {
  anchor: RefObject<HTMLElement | null>;
  close: () => void;
  /** Opens one of the dialogs the menu keeps (they stay after it closes). */
  show: (d: Shown) => void;
  confirm: ReturnType<typeof useConfirm>[0];
  onRename: () => void;
  onFork: () => void;
  onPullRequest: () => void;
  /** Custom has a model to run (Settings → Models), so a conversation can continue there. */
  customReady: boolean;
  hasChildren: boolean;
}

export function useReplayChildren(s: SessionSummary): boolean {
  const hasChildNote = useNotes((state) => state.byKey[s.key]?.some((note) => note.kind === 'child'));
  const hasChildSession = useSessions((state) => Object.values(state.byKey).some((child) => child.extra?.parent === s.key));
  return !!(s.programSubagents || s.helpers || hasChildNote || hasChildSession);
}

export function SessionMenu({ s, anchor, open, hasChildren, onClose, onRename, onFork, onPullRequest }: { s: SessionSummary; anchor: RefObject<HTMLElement | null>; open: boolean; hasChildren: boolean; onClose: () => void; onRename: () => void; onFork: () => void; onPullRequest: () => void }) {
  const [shown, setShown] = useState<Shown | null>(null);
  const [confirm, confirmNode] = useConfirm();
  const hide = () => setShown(null);
  // Known before the menu opens, so its items don't shift as it loads.
  const customReady = !!useCatalog('acp', 'console')?.models.length;
  return (
    <>
      {open && <MenuBody s={s} anchor={anchor} close={onClose} show={setShown} confirm={confirm} onRename={onRename} onFork={onFork} onPullRequest={onPullRequest} customReady={customReady} hasChildren={hasChildren} />}
      {confirmNode}
      {s.worktree && <WorktreeDialog s={s} open={shown === 'worktree'} onClose={hide} />}
      <SetGoal s={s} open={shown === 'goal'} onClose={hide} />
      <ShareDialog s={s} open={shown === 'share'} onClose={hide} />
      {shown === 'replay' && <ReplayDialog key={s.key} sessionKey={s.key} title={s.title} onClose={hide} />}
    </>
  );
}

/** There only while the menu is open, so it opens at its main list each time. */
function MenuBody({ s, anchor, close, show, confirm, onRename, onFork, onPullRequest, customReady, hasChildren }: { s: SessionSummary } & Actions) {
  // A submenu in the main list's place; coming back slides the other way.
  const [at, setAt] = useState<{ sub: Submenu | null; back?: boolean }>({ sub: null });
  const enter = (sub: Submenu) => setAt({ sub });
  const back = () => setAt({ sub: null, back: true });
  const running = !!s.live && s.live.status !== 'exited';
  const working = running && isBusy(activityOf(s));
  // Custom (the app's own agent) forks like Claude Code and Codex; other ACP agents do not. Every agent can have a goal: the app's own loop drives it.
  const custom = s.agent === 'acp' && s.acpAgent === 'console';
  // A confidential or browser-only session stays with its agent: no read-only link, no pull request, no other agent.
  const closed = isConfidential(s.extra);
  const browserOnly = s.extra?.browserOnly === true;
  // Any non-confidential, non-browser-only session can hand off to another usable program (a Codex session open
  // elsewhere is read-only here).
  const handsOff = !closed && !browserOnly && !s.subagentOf && !(s.agent === 'codex' && !running && s.external);
  const programs = useApp((x) => x.boot?.programs);
  const acpList = useApp((x) => x.boot?.acpAgents);
  const currentProgram = { agent: s.agent, acp: s.acpAgent, acpName: s.acpName };
  const targets = handsOff
    ? sessionPrograms(programs, acpList, currentProgram).filter(
        (p) => !sameProgram(p, currentProgram) && !(p.agent === 'acp' && p.acp === 'console' && !customReady),
      )
    : [];
  const resumeCmd = s.agent === 'claude' ? `cd ${s.cwd ?? '~'} && claude --resume ${s.id}` : `codex resume ${s.id}`;

  const replay = hasChildren && (
    <MenuItem icon={<ListVideo size={15} />} onClick={() => (close(), show('replay'))}>
      Execution replay
    </MenuItem>
  );
  if (s.subagentOf) return <Popover anchor={anchor} open onClose={close} align="end" width={260}>{replay}</Popover>;

  let items: ReactNode;
  if (at.sub === 'snooze')
    items = (
      <>
        <MenuBack onClick={back}>Snooze until later</MenuBack>
        <SnoozeItems s={s} heading={false} onDone={close} />
      </>
    );
  else if (at.sub === 'notify')
    items = (
      <NotifyItems
        now={s.notify}
        onBack={back}
        onPick={(c) => {
          void setSessionNotify(s, c);
          close();
        }}
      />
    );
  else if (at.sub === 'continue')
    items = (
      <>
        <MenuBack onClick={back}>Continue in</MenuBack>
        {targets.map((t) => (
          <MenuItem key={`${t.agent}:${t.acp ?? ''}`} icon={<AgentIcon agent={t.agent} name={t.name} size={15} />} onClick={() => (close(), continueIn(s.key, t.agent, t.acp))}>
            {handoffName(t.agent, t.name)}
          </MenuItem>
        ))}
      </>
    );
  else if (at.sub === 'export')
    // The conversation out of the chat: a confidential session's too (its document stays kept on this computer).
    items = (
      <>
        <MenuBack onClick={back}>Export</MenuBack>
        <MenuItem icon={<FileDown size={15} />} onClick={() => (close(), downloadMarkdown(s.key))}>
          Export as Markdown
        </MenuItem>
        <MenuItem icon={<Copy size={15} />} onClick={() => (close(), copyMarkdown(s.key))}>
          Copy as Markdown
        </MenuItem>
        <MenuItem icon={<FileText size={15} />} onClick={() => (close(), saveToLibrary(s.key))}>
          Keep as a document
        </MenuItem>
      </>
    );
  else if (at.sub === 'code')
    items = (
      <>
        <MenuBack onClick={back}>Folder and code</MenuBack>
        {s.cwd && (
          <>
            <MenuItem icon={<FileDiff size={15} />} onClick={() => (close(), go(`/review/${enc(s.key)}`))}>
              Review the changes
            </MenuItem>
            {(!closed || s.pr) && (
              <MenuItem icon={<GitPullRequest size={15} />} onClick={() => (close(), onPullRequest())}>
                {s.pr ? `Pull request #${s.pr.number}` : 'Open a pull request'}
              </MenuItem>
            )}
          </>
        )}
        {s.worktree && (
          <MenuItem icon={<GitBranch size={15} />} onClick={() => (close(), show('worktree'))}>
            Worktree: <span translate="no">{s.worktree.branch}</span>
          </MenuItem>
        )}
        {s.cwd && (
          <>
            <MenuSep />
            <MenuItem icon={<FolderOpen size={15} />} onClick={() => (close(), useUI.getState().set({ explorerRoot: s.cwd! }), go('/files'))}>
              Browse the folder
            </MenuItem>
            {canReveal() && (
              <MenuItem icon={<FolderOpen size={15} />} onClick={() => (close(), reveal(s.cwd!))}>
                {revealLabel()}
              </MenuItem>
            )}
            <MenuItem icon={<SquareTerminal size={15} />} onClick={() => (close(), openTerminalAt(s.worktree?.path || s.cwd!))}>
              Open a terminal here
            </MenuItem>
          </>
        )}
      </>
    );
  else if (at.sub === 'settings')
    items = (
      <>
        <MenuBack onClick={back}>Session settings</MenuBack>
        <FeatureMenuItems s={s} close={close} part="settings" />
      </>
    );
  else if (at.sub === 'more')
    items = (
      <>
        <MenuBack onClick={back}>More</MenuBack>
        <FeatureMenuItems s={s} close={close} part="more" />
        <MenuSep />
        {!s.external && s.agent !== 'acp' && (
          <MenuItem
            icon={<Shrink size={15} />}
            onClick={async () => {
              close();
              const ok = await confirm({ title: 'Compact the conversation?', body: <>{agentName(s.agent)} replaces the history so far with a summary, which frees context for what comes next.</>, confirm: 'Compact' });
              if (ok) post(`/api/sessions/${enc(s.key)}/compact`).then(() => toast('Compacting the conversation…'), toastError);
            }}
          >
            Compact the conversation
          </MenuItem>
        )}
        <MenuItem
          icon={<Copy size={15} />}
          onClick={() => {
            close();
            navigator.clipboard.writeText(resumeCmd).then(() => toast('Copied the resume command', 'ok'));
          }}
        >
          Copy the CLI resume command
        </MenuItem>
        {running && !working && (
          <MenuItem icon={<Square size={13} />} onClick={() => (close(), post(`/api/sessions/${enc(s.key)}/stop`).catch(toastError))}>
            Stop the agent process
          </MenuItem>
        )}
      </>
    );
  else
    items = (
      <>
        <MenuItem icon={<Pencil size={15} />} onClick={() => (close(), onRename())}>
          Rename
        </MenuItem>
        <MenuItem icon={<Pin size={15} />} onClick={() => (close(), setFlags(s, { pinned: !s.pinned }))}>
          {s.pinned ? 'Unpin' : 'Pin to the top'}
        </MenuItem>
        {s.snoozedUntil ? (
          <SnoozeItems s={s} onDone={close} />
        ) : (
          <MenuItem icon={<AlarmClock size={15} />} submenu onClick={() => enter('snooze')}>
            Snooze
          </MenuItem>
        )}
        <MenuItem icon={s.notify?.level === 'none' ? <BellOff size={15} /> : s.notify ? <BellMinus size={15} /> : <Bell size={15} />} submenu onClick={() => enter('notify')}>
          Notifications
        </MenuItem>
        {!working && (
          <MenuItem
            icon={<CheckCheck size={15} />}
            onClick={async () => {
              close();
              await settle(s);
              // Finished work in a worktree: offer to clear the folder away too.
              if (s.worktree) show('worktree');
            }}
          >
            Settle: done for now
          </MenuItem>
        )}
        <MenuSep />
        {!s.external && (s.agent !== 'acp' || custom) && (
          <MenuItem icon={<GitFork size={15} />} onClick={() => (close(), onFork())}>
            Fork
          </MenuItem>
        )}
        {replay}
        {targets.length > 2 ? (
          <MenuItem icon={<ArrowRightLeft size={15} />} submenu onClick={() => enter('continue')}>
            Continue in
          </MenuItem>
        ) : (
          targets.map((t) => (
            <MenuItem key={`${t.agent}:${t.acp ?? ''}`} icon={<ArrowRightLeft size={15} />} onClick={() => (close(), continueIn(s.key, t.agent, t.acp))}>
              Continue in {handoffName(t.agent, t.name)}
            </MenuItem>
          ))
        )}
        {canSetGoal(s) && (
          <MenuItem icon={<Target size={15} />} onClick={() => (close(), show('goal'))}>
            Set a goal
          </MenuItem>
        )}
        <FeatureMenuItems s={s} close={close} part="main" />
        {!closed && (
          <MenuItem icon={<Link2 size={15} />} onClick={() => (close(), show('share'))}>
            Share a read-only link
          </MenuItem>
        )}
        <MenuItem icon={<FileDown size={15} />} submenu onClick={() => enter('export')}>
          Export
        </MenuItem>
        <MenuSep />
        {(s.cwd || s.worktree) && (
          <MenuItem icon={<FolderCode size={15} />} submenu onClick={() => enter('code')}>
            Folder and code
          </MenuItem>
        )}
        <MenuItem icon={<SlidersHorizontal size={15} />} submenu onClick={() => enter('settings')}>
          Session settings
        </MenuItem>
        <MenuItem icon={<CircleEllipsis size={15} />} submenu onClick={() => enter('more')}>
          More
        </MenuItem>
        <MenuSep />
        <ZoomRow />
        <MenuSep />
        <MenuItem icon={<Archive size={15} />} onClick={() => (close(), setFlags(s, { archived: !s.archived }))}>
          {s.archived ? 'Unarchive' : 'Archive'}
        </MenuItem>
        <MenuItem
          danger
          icon={<Trash2 size={15} />}
          onClick={async () => {
            close();
            if (!(await confirm(deleteDialog(s, await subagentSessionCount(s.key))))) return;
            go('/');
            deleteSession(s.key).catch(toastError);
          }}
        >
          Delete session
        </MenuItem>
      </>
    );
  // Wider for the snooze times, as in the sidebar's menu, and for Export's longer items.
  return (
    <Popover anchor={anchor} open onClose={close} align="end" width={at.sub === 'snooze' ? 290 : at.sub === 'export' ? 300 : 260}>
      <div key={at.sub ?? 'main'}>
        {items}
      </div>
    </Popover>
  );
}
