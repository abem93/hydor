// One repository. Its picker, branch, sync actions, files and commit stay together in the sidebar.
// The address keeps the open view and file, commit or stash, including when the sidebar folds away.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useSearch } from 'wouter';
import { AlertTriangle, ArrowLeft, Check, ChevronRight, CircleAlert, Files, GitBranch, History, PackageOpen, PanelLeft, Sparkles, X } from 'lucide-react';
import type { GitActionResult, GitOperationKind, GitRepo, GitRepoDetail } from '@shared/types';
import { api, post } from '../../lib/api';
import { tr } from '../../i18n/runtime';
import { go } from '../../lib/nav';
import { toast, toastError } from '../../lib/store';
import { Button, cx, Empty, IconButton, Segmented, Throbber, useConfirm, useIsMobile } from '../../components/ui';
import { BranchSwitcher } from './BranchSwitcher';
import { BranchesTab } from './BranchesTab';
import { ChangesList, ChangesTab, useChanges } from './ChangesTab';
import { NavButton, PageHeader } from '../layout/PageHeader';
import { NavPane, useNavWidth } from '../layout/SideColumn';
import { WorkspaceSearch } from '../layout/WorkspaceBar';
import { HistoryTab } from './HistoryTab';
import { askAgent, FailureBox, filesN, repoUrl, TABS, useWidth, type Tab } from './parts';
import { RemotesDialog, RepoMenu, Standing, SyncButton, useSync } from './RepoHeader';
import { StashesTab } from './StashesTab';
import './git.css';

/** What each tab gets: the repository, and the ways to change it and to move around in it. */
export interface RepoCtx {
  repo: GitRepoDetail;
  /** Shows the repository after an action, and its failure explained; returns whether it went through. */
  apply: (r: GitActionResult, what: string, ok?: string) => boolean;
  reload: () => Promise<void>;
  /** Wide enough for a list and what is picked in it side by side. */
  wide: boolean;
  /** Repository controls are beside the diff, outside the full-width drawer. */
  docked: boolean;
  phone: boolean;
  sel: { file: string | null; c: string | null; stash: string | null };
  /** Opens a tab, or something in it; `push` adds a step to Back (a page of its own). */
  open: (o: { tab?: Tab; file?: string | null; c?: string | null; stash?: string | null }, push?: boolean) => void;
  confirm: ReturnType<typeof useConfirm>[0];
}

interface RepoProps {
  path: string;
  onChanged: (r: GitRepo) => void;
  onBack?: () => void;
  onRemoved: () => void;
  picker: ReactNode;
  actions: ReactNode;
}

export function RepoView({ path, onChanged, onBack, onRemoved, picker, actions }: RepoProps) {
  const phone = useIsMobile();
  const [showFiles, setShowFiles] = useState(false);
  const pathButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const params = new URLSearchParams(useSearch());
  const tabParam = params.get('tab') as Tab | null;
  const tab: Tab = tabParam && TABS.includes(tabParam) ? tabParam : 'changes';
  const sel = { file: params.get('file'), c: params.get('c'), stash: params.get('stash') };
  const [repo, setRepo] = useState<GitRepoDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [failure, setFailure] = useState<{ title: string; output: string } | null>(null);
  const [remotes, setRemotes] = useState(false);
  const [confirm, confirmNode] = useConfirm();
  const [box, width] = useWidth<HTMLDivElement>();
  const { width: navWidth } = useNavWidth();
  const docked = !phone && width >= 840;
  const wide = !phone && width - (docked ? navWidth : 0) >= 700;
  const sidebar = !docked && showFiles;
  const changes = useChanges(path, repo);
  useEffect(() => {
    if (docked || failure || repo?.op) setShowFiles(false);
  }, [docked, failure, repo?.op?.kind]);
  const wasOpen = useRef(false);
  useLayoutEffect(() => {
    if (sidebar) closeButton.current?.focus();
    else if (wasOpen.current) pathButton.current?.focus();
    wasOpen.current = sidebar;
  }, [sidebar]);
  const seq = useRef(0);
  const changed = useRef(onChanged);
  changed.current = onChanged;
  const busy = useRef(false);

  const load = useCallback(async () => {
    const n = ++seq.current;
    try {
      const r = await api<GitRepoDetail>(`/api/git/repo?path=${encodeURIComponent(path)}`);
      if (n !== seq.current) return;
      setRepo(r);
      setError(null);
      changed.current(r);
    } catch (e) {
      if (n === seq.current) setError((e as Error).message);
    }
  }, [path]);

  useEffect(() => {
    setRepo(null);
    setError(null);
    setFailure(null);
    void load();
  }, [load]);

  // Agents work in these repositories: look again every 15 seconds while the page shows, and on coming back to it.
  useEffect(() => {
    const again = () => document.visibilityState === 'visible' && !busy.current && void load();
    const t = window.setInterval(again, 15_000);
    document.addEventListener('visibilitychange', again);
    window.addEventListener('focus', again);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', again);
      window.removeEventListener('focus', again);
    };
  }, [load]);

  const apply = useCallback((r: GitActionResult, what: string, ok?: string) => {
    seq.current++;
    setRepo(r.repo);
    changed.current(r.repo);
    if (r.ok) {
      setFailure(null);
      if (ok) toast(ok, 'ok');
    } else if (r.repo.op) {
      // The banner says what stopped and what to do.
      setFailure(null);
      toast('Stopped on files that clash: settle them, then Continue', 'error');
    } else setFailure({ title: `${what} didn’t go through`, output: r.output });
    return r.ok;
  }, []);

  const open = (o: { tab?: Tab; file?: string | null; c?: string | null; stash?: string | null }, push = false) => {
    if (sidebar) setShowFiles(false);
    const t = o.tab ?? tab;
    const keep = t === tab;
    go(repoUrl(path, { tab: t, file: 'file' in o ? o.file : keep ? sel.file : null, c: 'c' in o ? o.c : keep ? sel.c : null, stash: 'stash' in o ? o.stash : keep ? sel.stash : null }), !push);
  };

  const sync = useSync(repo, apply, (v) => (busy.current = v));
  /** A repository opened by its address that isn't on the list yet: add it, and show it. */
  const addIt = async () => {
    try {
      const r = await post<{ repo?: GitRepo; notRepo?: boolean }>('/api/git/repos', { path });
      if (r.notRepo) setError('This folder isn’t a git repository.');
      else {
        if (r.repo) changed.current(r.repo);
        await load();
      }
    } catch (e) {
      toastError(e);
    }
  };

  // One element throughout, loading or not: its width decides the layout.
  const frame = (children: React.ReactNode) => (
    <div ref={box} className="git-workspace flex h-full min-h-0 min-w-0 flex-col">
      {confirmNode}
      {sync.node}
      {children}
    </div>
  );
  if (error && !repo)
    return frame(
      <>
        <PageHeader title="Git" actions={actions} back={onBack ? { label: 'All repositories', onClick: onBack } : undefined} />
        <div className="mx-auto mt-3 w-full max-w-sm px-3">{picker}</div>
        <Empty icon={<CircleAlert size={20} />} title="Could not open this repository">
          {error}
          {/Not a repository from your sessions/.test(error) && (
            <div className="mt-4">
              <Button size="sm" variant="secondary" onClick={() => void addIt()}>
                Add it to the list
              </Button>
            </div>
          )}
        </Empty>
      </>,
    );
  if (!repo)
    return frame(
      <>
        <PageHeader title="Git" actions={actions} />
        <div data-intro-loading className="flex flex-1 items-center justify-center text-fg-3">
          <Throbber size={34} />
        </div>
      </>,
    );

  const ctx: RepoCtx = { repo, apply, reload: load, wide, docked, phone, sel, open, confirm };
  const tabs = [
    { value: 'changes' as const, icon: <Files size={15} />, label: <span data-intro="git-changes">Changes</span>, title: 'Changes' },
    { value: 'history' as const, icon: <History size={15} />, label: <span data-intro="git-history">History</span>, title: 'History' },
    { value: 'branches' as const, icon: <GitBranch size={15} />, label: <span data-intro="git-branches">Branches</span>, title: 'Branches' },
    { value: 'stashes' as const, icon: <PackageOpen size={15} />, label: <span><span>Stashes</span>{repo.stashes.length > 0 && <span className="tnum ml-1 text-accent">{repo.stashes.length}</span>}</span>, title: 'Stashes' },
  ];
  // Keep all four controls together, even when they need their own line below the title.
  const stackActions = docked && navWidth < 268;
  const title = <h2 data-nav-title={docked || undefined} className={docked ? 'flex-1' : 'min-w-0 flex-1 truncate px-1.5 text-[13px] font-semibold'}>Repository</h2>;
  const navigation = (
    <aside
      aria-label="Repository"
      className={cx('min-h-0 shrink-0 flex-col overflow-y-auto', docked ? 'git-nav flex h-full w-full border-r border-line' : sidebar ? 'flex w-full bg-bg-1' : 'hidden')}
      onKeyDown={(e) => {
        if (sidebar && e.key === 'Escape' && e.currentTarget.contains(e.target as Node)) setShowFiles(false);
      }}
    >
      <div data-nav-head={(docked && !stackActions) || undefined}
        className={cx('shrink-0', !docked && 'flex min-h-[46px] items-center gap-0.5 px-2')}>
        {onBack && <IconButton label="All repositories" onClick={onBack}><ArrowLeft size={17} /></IconButton>}
        {stackActions ? <div data-nav-head>{title}</div> : title}
        {docked ? <div className={cx('flex shrink-0 items-center gap-1', stackActions && 'justify-between px-2.5 pt-2')}>{actions}</div> : actions}
        {sidebar && <WorkspaceSearch />}
        {sidebar && <IconButton ref={closeButton} label="Close" onClick={() => setShowFiles(false)}><X size={17} /></IconButton>}
      </div>
      <div className={cx('shrink-0 space-y-2 pb-2', docked ? 'px-2.5 pt-2' : 'px-3')}>
        {picker}
        <BranchSwitcher repo={repo} apply={apply} confirm={confirm} />
        <div data-intro="git-sync" className="flex flex-wrap items-center gap-1">
          <div className="min-w-28 flex-1"><Standing repo={repo} onRemotes={() => setRemotes(true)} /></div>
          <div className="git-sync-actions ml-auto flex items-center gap-1">
            <SyncButton repo={repo} sync={sync} />
            <RepoMenu repo={repo} apply={apply} sync={sync} confirm={confirm} onRemotes={() => setRemotes(true)} onRemoved={onRemoved} />
          </div>
        </div>
      </div>
      <ChangesList ctx={ctx} changes={changes} active={tab === 'changes'} />
    </aside>
  );
  return frame(
    <>
      <RemotesDialog repo={repo} apply={apply} open={remotes} onClose={() => setRemotes(false)} />
      <div className="flex min-h-0 flex-1 pt-[var(--safe-top)]">
        {docked ? <NavPane>{navigation}</NavPane> : navigation}
        <div className={cx('min-h-0 min-w-0 flex-1 flex-col', sidebar ? 'hidden' : 'flex')}>
          <header className="git-toolbar flex min-h-[46px] shrink-0 items-center gap-3 border-b border-line py-1 pr-3 pl-5 max-md:gap-1 max-md:px-2">
            <NavButton />
            <h1 className="mr-auto text-[17px] font-semibold tracking-tight">Git</h1>
            <Segmented size="sm" label="Git" value={tab} options={tabs} onChange={(t) => open({ tab: t })} />
            {!sidebar && <WorkspaceSearch />}
          </header>
          {!docked && (
            <button
              ref={pathButton}
              onClick={() => setShowFiles(true)}
              aria-label="Show sidebar"
              title="Show sidebar"
              className="mx-3 mt-2 flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-line bg-bg-1 px-2.5 text-[13px] hover:bg-bg-2"
            >
              <PanelLeft size={16} className="shrink-0 text-accent" />
              <span translate="no" className="truncate font-medium">{repo.name}</span>
              <ChevronRight size={13} className="shrink-0 text-fg-3" />
              <span translate="no" className="truncate text-fg-2">{repo.branch ?? 'detached'}</span>
              <span className="ml-auto shrink-0 text-[12px] text-fg-3">{filesN(repo.files.length)}</span>
            </button>
          )}
          {(failure || repo.error || repo.op) && (
            <div className="max-h-[45%] shrink-0 overflow-y-auto pb-2">
              {(failure || repo.error) && (
                <div className="px-5 pt-3 max-md:px-3">
                  {failure ? (
                    <FailureBox title={failure.title} output={failure.output} onClose={() => setFailure(null)} />
                  ) : (
                    <FailureBox title="Git couldn’t read this repository’s state" output={repo.error ?? ''} onClose={() => void load()} />
                  )}
                </div>
              )}
              {repo.op && <Operation ctx={ctx} />}
            </div>
          )}
          <div className="min-h-0 flex-1">
            {tab === 'changes' ? <ChangesTab ctx={ctx} changes={changes} /> : tab === 'history' ? <HistoryTab ctx={ctx} /> : tab === 'branches' ? <BranchesTab ctx={ctx} /> : <StashesTab ctx={ctx} />}
          </div>
        </div>
      </div>
    </>,
  );
}

/** Whole sentences for a stopped operation (the translations take each as one). */
function opWords(kind: GitOperationKind, onto: string, branch: string, subject: string, n: number, files: string) {
  const fix = 'Resolve them: keep what each side meant, remove the conflict markers, and check that it still works (build and tests, if the project has them).';
  if (kind === 'merge')
    return {
      title: !n ? `Merging ${onto} into ${branch} is waiting to be finished` : n === 1 ? `Merging ${onto} into ${branch} stopped: 1 file clashes` : `Merging ${onto} into ${branch} stopped: ${n} files clash`,
      stop: 'Stop the merge',
      ask: `A merge of ${onto} into ${branch} stopped on conflicts in ${files}. ${fix} Don’t continue or stop the merge: tell me what you chose, and I’ll finish it from the Git page.`,
      git: 'git merge --abort',
    };
  if (kind === 'rebase')
    return {
      title: !n ? `Putting your commits on top of ${onto} is waiting to be finished` : n === 1 ? `Putting your commits on top of ${onto} stopped: 1 file clashes` : `Putting your commits on top of ${onto} stopped: ${n} files clash`,
      stop: 'Stop putting them on top',
      ask: `A rebase onto ${onto} stopped on conflicts in ${files}, applying “${subject}”. ${fix} Don’t continue or stop the rebase: tell me what you chose, and I’ll finish it from the Git page.`,
      git: 'git rebase --abort',
    };
  if (kind === 'revert')
    return {
      title: !n ? `Reverting “${subject}” is waiting to be finished` : n === 1 ? `Reverting “${subject}” stopped: 1 file clashes` : `Reverting “${subject}” stopped: ${n} files clash`,
      stop: 'Stop the revert',
      ask: `A revert of “${subject}” stopped on conflicts in ${files}. ${fix} Don’t continue or stop the revert: tell me what you chose, and I’ll finish it from the Git page.`,
      git: 'git revert --abort',
    };
  return {
    title: !n ? `Copying “${subject}” is waiting to be finished` : n === 1 ? `Copying “${subject}” stopped: 1 file clashes` : `Copying “${subject}” stopped: ${n} files clash`,
    stop: 'Stop copying it',
    ask: `A cherry-pick of “${subject}” stopped on conflicts in ${files}. ${fix} Don’t continue or stop the cherry-pick: tell me what you chose, and I’ll finish it from the Git page.`,
    git: 'git cherry-pick --abort',
  };
}

const STOP_Q: Record<GitOperationKind, string> = { merge: 'Stop the merge?', rebase: 'Stop putting them on top?', revert: 'Stop the revert?', 'cherry-pick': 'Stop copying it?' };

/** A merge, rebase, revert or copy of a commit that stopped on files that clash: what it is, the files, and the ways on. */
function Operation({ ctx }: { ctx: RepoCtx }) {
  const { repo, apply, confirm, phone } = ctx;
  const op = repo.op!;
  const [busy, setBusy] = useState<'continue' | 'abort' | null>(null);
  const left = op.conflicts.filter((c) => !c.resolved);
  const n = op.conflicts.length;
  const words = opWords(op.kind, op.onto ?? 'the other branch', repo.branch ?? 'this branch', op.stoppedAt?.subject ?? '', n, op.conflicts.map((c) => c.path).join(', ') || 'some files');
  const act = async (a: 'continue' | 'abort') => {
    if (a === 'abort' && !(await confirm({ title: STOP_Q[op.kind], body: 'Everything goes back to how it was before it began. What you changed to settle the files is lost.', confirm: words.stop, danger: true })))
      return;
    setBusy(a);
    try {
      apply(await post<GitActionResult>(`/api/git/${a}`, { path: repo.path }), a === 'continue' ? 'Continue' : words.stop, a === 'continue' ? 'Done' : 'Stopped: back to how it was');
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(null);
    }
  };
  return (
    <div className={cx('shrink-0', phone ? 'px-3 pt-3' : 'px-6 pt-3')}>
      <div className="rounded-xl border border-warn/40 bg-warn/8 px-3.5 py-3">
        <div className="flex items-start gap-2.5">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-warn" />
          <div className="min-w-0 flex-1">
            <div className="text-[13.5px] font-medium">
              <span>{words.title}</span>
              {op.kind === 'rebase' && op.step && op.steps ? <span className="font-normal text-fg-3">{` · commit ${op.step} of ${op.steps}`}</span> : null}
            </div>
            <div className="mt-0.5 text-[12.5px] text-fg-2">
              {left.length
                ? 'Both sides changed the same lines. In each file, keep what should stay and remove the markers git added (<<<<<<<, =======, >>>>>>>), or ask an agent to.'
                : 'Every file is settled. Continue to finish.'}
            </div>
            {n > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {op.conflicts.map((c) => (
                  <button
                    key={c.path}
                    onClick={() => ctx.open({ tab: 'changes', file: c.path }, !ctx.wide)}
                    title={c.resolved ? 'Settled' : 'To settle'}
                    className={cx('inline-flex h-7 max-w-full items-center gap-1.5 rounded-lg px-2 text-[12.5px] transition-colors', c.resolved ? 'bg-ok/12 text-ok hover:bg-ok/20' : 'bg-bg-2 text-fg hover:bg-bg-3')}
                  >
                    {c.resolved ? <Check size={12} /> : <span className="size-1.5 shrink-0 rounded-full bg-err" />}
                    <span translate="no" className="truncate font-mono">
                      {c.path}
                    </span>
                  </button>
                ))}
              </div>
            )}
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {left.length > 0 && (
                <Button size="sm" variant="secondary" icon={<Sparkles size={13} />} onClick={() => askAgent(tr(words.ask), repo.path)}>
                  Ask an agent to resolve them
                </Button>
              )}
              <Button size="sm" variant={left.length ? 'secondary' : 'primary'} disabled={!!busy || left.length > 0} title={left.length ? 'Settle every file first' : undefined} onClick={() => act('continue')}>
                {busy === 'continue' ? 'Continuing…' : 'Continue'}
              </Button>
              <Button size="sm" variant="ghost" disabled={!!busy} title={words.git} onClick={() => act('abort')}>
                {busy === 'abort' ? 'Stopping…' : words.stop}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
