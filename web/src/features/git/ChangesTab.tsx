// The sidebar keeps a per-repository selection of whole files for Hydor's next commit.
// Selecting a file here never writes to Git's index. The main pane shows the selected diff.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, CheckCircle2, ChevronLeft, ChevronRight, Code2, Ellipsis, EyeOff, FileText, FolderOpen, PackageOpen, Plus, Sparkles, Undo2 } from 'lucide-react';
import type { GitActionResult, GitFileStatus, GitRepoDetail } from '@shared/types';
import { api, post } from '../../lib/api';
import { tr } from '../../i18n/runtime';
import { dirname, timeAgo } from '../../lib/format';
import { openFile } from '../../lib/nav';
import { canReveal, reveal, revealLabel } from '../../lib/reveal';
import { toastError } from '../../lib/store';
import { DiffStat } from '../../components/DiffView';
import { Button, cx, Empty, IconButton, MenuItem, MenuSep, Popover, Throbber } from '../../components/ui';
import { goFolder } from '../files/actions';
import type { RepoCtx } from './RepoView';
import { DiffLayoutSwitch, FileName, filesN, GitDiff, Letter, SPLIT_MIN, statusOf, useDiffLayout, useWidth } from './parts';
import { StashDialog } from './StashesTab';

// What you were writing and leaving out, per repository, kept while you look at other tabs.
const drafts = new Map<string, { summary: string; body: string; amend: boolean; filled?: string }>();
const skipped = new Map<string, Set<string>>();

/** The paths a change touches (a rename: both). */
const pathsOf = (f: GitFileStatus) => (f.from ? [f.from, f.path] : [f.path]);
const isNew = (f: GitFileStatus) => f.code === '??' || f.code[0] === 'A';

export function useChanges(path: string, repo: GitRepoDetail | null) {
  const [skip, setSkipState] = useState<Set<string>>(() => skipped.get(path) ?? new Set());
  const setSkip = (s: Set<string>) => {
    skipped.set(path, s);
    setSkipState(s);
  };
  const files = useMemo(() => [...(repo?.files ?? [])].sort((a, b) => Number(!!b.conflict) - Number(!!a.conflict)), [repo?.files]);
  const picked = files.filter((f) => !skip.has(f.path));
  const left = files.filter((f) => skip.has(f.path));
  const toggle = (f: GitFileStatus) => {
    const next = new Set(skip);
    if (next.has(f.path)) next.delete(f.path);
    else next.add(f.path);
    setSkip(next);
  };
  return { files, picked, left, toggle, setSkip };
}

type Changes = ReturnType<typeof useChanges>;

export function ChangesList({ ctx, changes, active }: { ctx: RepoCtx; changes: Changes; active: boolean }) {
  const { repo, sel, open } = ctx;
  const { files, picked, left, setSkip, toggle } = changes;
  const [stashing, setStashing] = useState(false);
  const current = files.find((f) => f.path === sel.file) ?? files[0];
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (active) list.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active, current?.path]);
  if (!files.length && active) return null;
  if (!files.length)
    return (
      <div className={cx('flex items-center text-fg-3', ctx.docked ? 'gap-2.5 px-5 py-2 text-[13.5px]' : 'mx-3 gap-2 border-t border-line py-4 text-[13px]')}>
        <CheckCircle2 data-nav-icon={ctx.docked || undefined} size={15} className="text-ok" />
        Nothing to commit
      </div>
    );
  const group = (items: GitFileStatus[], included: boolean) => (
    <FileGroup
      ctx={ctx}
      items={items}
      included={included}
      current={active ? current?.path : undefined}
      onFile={(f) => open({ tab: 'changes', file: f.path }, !ctx.wide)}
      onToggle={toggle}
      onAll={() => setSkip(included ? new Set(files.map((f) => f.path)) : new Set())}
    />
  );
  return (
    <>
      <div
        ref={list}
        data-nav-list={ctx.docked || undefined}
        className={cx('min-h-36 flex-1 overflow-y-auto', ctx.docked ? 'space-y-4' : 'px-2.5 pb-2')}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
          const links = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[data-git-file]')];
          const i = links.indexOf(e.target as HTMLButtonElement);
          if (i < 0) return;
          e.preventDefault();
          const next = links[(i + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length];
          next.focus();
          if (!ctx.phone && active) next.click();
        }}
      >
        {group(repo.op ? files : picked, true)}
        {!repo.op && group(left, false)}
      </div>
      {!repo.op && (
        <>
          <CommitBox ctx={ctx} picked={picked} onStash={() => setStashing(true)} />
          <StashDialog ctx={ctx} open={stashing} onClose={() => setStashing(false)} />
        </>
      )}
    </>
  );
}

function FileGroup({ ctx, items, included, current, onFile, onToggle, onAll }: {
  ctx: RepoCtx;
  items: GitFileStatus[];
  included: boolean;
  current?: string;
  onFile: (f: GitFileStatus) => void;
  onToggle: (f: GitFileStatus) => void;
  onAll: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [all, setAll] = useState(false);
  const docked = ctx.docked || undefined;
  const shown = all ? items : items.slice(0, 200);
  // A deep link or the diff arrows can land beyond the first page.
  const extra = !all && items.length > 200 ? items.slice(200).find((f) => f.path === current) : undefined;
  if (extra) shown.push(extra);
  return (
    <section className={docked ? 'space-y-0.5' : 'border-t border-line py-1.5'}>
      <div className={cx('flex flex-wrap items-center justify-between gap-x-1', docked && !collapsed && 'pb-0.5')}>
        <button data-nav-group={docked} onClick={() => setCollapsed(!collapsed)} aria-expanded={!collapsed}
          className={cx('flex min-h-8 items-center gap-1 rounded-md hover:bg-bg-2 max-md:min-h-10', docked ? 'min-w-0 px-2.5 text-left wrap-anywhere' : 'px-1 text-[12.5px] font-semibold')}>
          <ChevronRight size={13} className={cx('text-fg-3', !collapsed && 'rotate-90')} />
          {ctx.repo.op ? 'Changes' : included ? 'In the commit' : 'Left out'}
          <span data-nav-count={docked} className={docked ? 'shrink-0' : 'tnum ml-0.5 rounded-md bg-bg-2 px-1.5 text-[11.5px] font-medium text-fg-2'}>{items.length}</span>
        </button>
        {!ctx.repo.op && items.length > 0 && (
          <button onClick={onAll} className="min-h-8 rounded-md px-1.5 text-[12px] font-medium text-accent hover:bg-bg-2 max-md:min-h-10">
            {included ? 'Deselect all' : 'Select all'}
          </button>
        )}
      </div>
      {!collapsed && (
        <>
          {!items.length && <div className="px-5 py-1 text-[12px] text-fg-3">None</div>}
          {shown.map((f) => (
            <div
              key={f.path}
              data-nav-row={docked}
              data-nav-active={(docked && current === f.path) || undefined}
              className={cx('group flex items-center', !docked && ['gap-1 rounded-lg pr-0.5 pl-1 text-[13px]', current === f.path ? 'bg-bg-3' : 'hover:bg-bg-2'])}
            >
              {!ctx.repo.op && (
                <label className={cx('grid size-7 shrink-0 cursor-pointer place-items-center max-md:size-10', docked && '-mx-1.5')}>
                  <input
                    type="checkbox"
                    checked={included}
                    onChange={() => onToggle(f)}
                    className="size-4 cursor-pointer accent-[var(--accent)] max-md:size-5"
                    aria-label={`Put ${f.path} in the commit`}
                  />
                </label>
              )}
              <button
                type="button"
                data-git-file
                aria-current={current === f.path || undefined}
                aria-keyshortcuts="ArrowUp ArrowDown"
                onClick={() => onFile(f)}
                className={cx('flex min-h-10 min-w-0 flex-1 items-center gap-1.5 text-left max-md:min-h-11', docked && '-my-1.5 py-1')}
              >
                <Letter s={statusOf(f)} />
                <FileName path={f.path} from={f.from} className="flex-1" nav={docked} />
                {f.binary ? <span className="text-[11.5px] text-fg-3">binary</span> : <DiffStat added={f.added ?? 0} removed={f.removed ?? 0} compact />}
              </button>
              <FileMenu ctx={ctx} f={f} />
            </div>
          ))}
          {items.length > shown.length && (
            <button data-nav-row={docked} onClick={() => setAll(true)} className={docked ? 'text-left' : 'w-full rounded-lg px-3 py-2 text-left text-[12.5px] text-fg-3 hover:bg-bg-2 hover:text-fg-2'}>
              {`Show all ${items.length.toLocaleString()} files`}
            </button>
          )}
        </>
      )}
    </section>
  );
}

export function ChangesTab({ ctx, changes }: { ctx: RepoCtx; changes: Changes }) {
  const { files, left, toggle } = changes;
  const [layout, setLayout] = useDiffLayout();
  const [pane, paneWidth] = useWidth<HTMLDivElement>();
  const roomy = paneWidth >= SPLIT_MIN;
  const index = Math.max(0, files.findIndex((f) => f.path === ctx.sel.file));
  const file = files[index];
  const included = !left.includes(file);
  const step = (by: number) => ctx.open({ file: files[(index + by + files.length) % files.length].path });
  return (
    <div className="mx-auto flex h-full max-w-[1420px] flex-col px-5 pb-3 max-md:px-3">
      <div ref={pane} className="flex min-h-0 flex-1 flex-col">
        {!file ? <Clean ctx={ctx} /> : (
          <>
            <div className="flex min-h-15 shrink-0 flex-wrap items-center justify-between gap-2 py-2 max-md:min-h-12">
              <h2 className="flex items-center gap-3 text-[14px] font-semibold max-md:text-[13px]">
                {files.length === 1 ? '1 file changed' : `${files.length} files changed`}
                <DiffStat added={files.reduce((n, f) => n + (f.added ?? 0), 0)} removed={files.reduce((n, f) => n + (f.removed ?? 0), 0)} compact />
              </h2>
              {roomy && <DiffLayoutSwitch value={layout} onChange={setLayout} />}
            </div>
            <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-line">
              <FileDiff key={file.path} ctx={ctx} f={file} split={layout === 'split' && roomy} included={included} onToggle={() => toggle(file)} />
            </section>
            <footer
              className="mt-2 flex shrink-0 items-center gap-1 text-[12px] text-fg-3"
              onKeyDown={(e) => {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                step(e.key === 'ArrowLeft' ? -1 : 1);
              }}
            >
              <span aria-live="polite" className="mr-auto flex flex-wrap items-center gap-1.5">
                {!ctx.repo.op && <><span>{included ? 'In the commit' : 'Left out'}</span>·</>}
                <span className="tnum">{`${index + 1} of ${files.length}`}</span>
              </span>
              <IconButton label="Previous file" aria-keyshortcuts="ArrowLeft" disabled={files.length < 2} onClick={() => step(-1)}><ChevronLeft size={16} /></IconButton>
              <IconButton label="Next file" aria-keyshortcuts="ArrowRight" disabled={files.length < 2} onClick={() => step(1)}><ChevronRight size={16} /></IconButton>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}

/** Every change committed: a calm word, and the last commit. */
function Clean({ ctx }: { ctx: RepoCtx }) {
  const c = ctx.repo.lastCommit;
  return (
    <div className="h-full overflow-y-auto">
      <Empty icon={<CheckCircle2 size={20} />} title="Nothing to commit">
        <p>Every change is committed.</p>
        {c && (
          <button onClick={() => ctx.open({ tab: 'history', c: c.hash })} className="mt-3 flex w-full items-center gap-2 rounded-xl border border-line px-3 py-2 text-left hover:bg-bg-2">
            <span className="min-w-0 flex-1">
              <span className="block text-[11.5px] text-fg-3">The last commit</span>
              <span translate="no" className="block truncate text-[13.5px] text-fg">
                {c.subject}
              </span>
            </span>
            <span className="shrink-0 text-[12px] text-fg-3">{timeAgo(c.ts)}</span>
          </button>
        )}
      </Empty>
    </div>
  );
}

/** A file's ⋯: open it, show it in Files, put it back, or have git ignore it. */
function FileMenu({ ctx, f, always }: { ctx: RepoCtx; f: GitFileStatus; always?: boolean }) {
  const { repo, apply, confirm } = ctx;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const abs = `${repo.path}/${f.path.replace(/\/$/, '')}`;
  const fresh = isNew(f);
  const close = () => setOpen(false);
  const discard = async () => {
    close();
    const ok = await confirm({
      title: fresh ? `Delete ${f.path}?` : `Discard the changes to ${f.path}?`,
      body: fresh ? 'The new file is deleted. This can’t be undone.' : 'It goes back to how it was in the last commit. This can’t be undone.',
      confirm: fresh ? 'Delete' : 'Discard',
      danger: true,
    });
    if (!ok) return;
    try {
      apply(await post<GitActionResult>('/api/git/discard', { path: repo.path, files: pathsOf(f) }), 'Discard', fresh ? `Deleted ${f.path}` : `Discarded the changes to ${f.path}`);
    } catch (e) {
      toastError(e);
    }
  };
  const ignore = async () => {
    close();
    const tracked = f.code !== '??';
    if (tracked && !(await confirm({ title: `Stop tracking ${f.path}?`, body: 'Git stops keeping it (the next commit takes it out of the repository) and ignores it from now on. The file stays on this computer.', confirm: 'Stop tracking' }))) return;
    try {
      apply(await post<GitActionResult>('/api/git/ignore', { path: repo.path, file: f.path }), 'Ignore', tracked ? `Git stopped tracking ${f.path}` : `Git ignores ${f.path} now`);
    } catch (e) {
      toastError(e);
    }
  };
  return (
    <>
      <IconButton
        ref={ref}
        label={`More for “${f.path}”`}
        size="sm"
        active={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className={cx(ctx.docked && !always && '-mx-1.5', !always && !open && 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 max-md:opacity-100')}
      >
        <Ellipsis size={15} />
      </IconButton>
      <Popover anchor={ref} open={open} onClose={close} align="end" width={250} title={f.path}>
        <div onClick={(e) => e.stopPropagation()}>
          {f.code[0] !== 'D' && f.code[1] !== 'D' && (
            <MenuItem icon={<FileText size={14} />} onClick={() => (close(), openFile(abs))}>
              Open the file
            </MenuItem>
          )}
          <MenuItem icon={<FolderOpen size={14} />} onClick={() => (close(), goFolder(dirname(abs), abs))}>
            Show in Files
          </MenuItem>
          {canReveal() && f.code[0] !== 'D' && f.code[1] !== 'D' && (
            <MenuItem icon={<FolderOpen size={14} />} onClick={() => (close(), reveal(abs))}>
              {revealLabel()}
            </MenuItem>
          )}
          {!repo.op && (
            <>
              <MenuSep />
              <MenuItem icon={<Undo2 size={14} />} onClick={discard}>
                {fresh ? 'Delete the new file' : 'Discard the changes'}
              </MenuItem>
              <MenuItem icon={<EyeOff size={14} />} onClick={ignore}>
                {f.code === '??' ? 'Ignore it' : 'Stop tracking and ignore'}
              </MenuItem>
            </>
          )}
        </div>
      </Popover>
    </>
  );
}

/** The picked file's changes, unified or side by side; each part can be put back alone. */
function FileDiff({ ctx, f, split, included, onToggle }: { ctx: RepoCtx; f: GitFileStatus; split: boolean; included: boolean; onToggle: () => void }) {
  const { repo, apply, confirm } = ctx;
  const [diff, setDiff] = useState<string | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  // Looked at again when the file changes (its line counts) or a commit is made.
  const stamp = `${f.code}:${f.added}:${f.removed}:${repo.head}`;
  useEffect(() => {
    let alive = true;
    const from = f.from ? `&from=${encodeURIComponent(f.from)}` : '';
    api<{ diff: string }>(`/api/git/diff?path=${encodeURIComponent(repo.path)}&file=${encodeURIComponent(f.path)}${from}`).then(
      (r) => alive && setDiff(r.diff),
      (e) => alive && setDiff(`(${(e as Error).message})`),
    );
    return () => {
      alive = false;
    };
  }, [repo.path, f.path, f.from, stamp]);
  const hunks = useMemo(() => {
    if (!diff) return [];
    const at = diff.search(/^@@ /m);
    return at < 0 ? [] : diff.slice(at).split(/^(?=@@ )/m);
  }, [diff]);
  const canPart = !isNew(f) && !repo.op && hunks.length > 1;
  const putBack = async (i: number) => {
    const ok = await confirm({ title: 'Discard this part of the changes?', body: 'These lines go back to how they were in the last commit; the rest of the file’s changes stay. This can’t be undone.', confirm: 'Discard', danger: true });
    if (!ok) return;
    setBusy(i);
    try {
      apply(await post<GitActionResult>('/api/git/discard-hunk', { path: repo.path, file: f.path, hunk: hunks[i] }), 'Discard', 'Discarded that part');
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(null);
    }
  };
  const abs = `${repo.path}/${f.path}`;
  const slash = f.path.lastIndexOf('/', f.path.length - 2) + 1;
  return (
    <>
      <header className="flex min-h-13 shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-line bg-bg-1 px-3 py-2 text-[13.5px] max-md:px-2 max-md:text-[13px]">
        <Code2 size={16} className="shrink-0 text-accent max-md:hidden" />
        <div translate="no" className="flex min-w-0 flex-1 basis-16 items-center" title={f.from ? `${f.from} → ${f.path}` : f.path}>
          <span className="truncate text-fg-3 max-sm:hidden">{f.path.slice(0, slash)}</span>
          <span className="max-w-full shrink-0 truncate font-semibold">{f.path.slice(slash)}</span>
        </div>
        {!f.binary && <DiffStat added={f.added ?? 0} removed={f.removed ?? 0} compact />}
        <div className="ml-auto flex items-center gap-1">
          {!repo.op && (
            <Button variant="secondary" size="sm" onClick={onToggle} icon={included ? <Undo2 size={13} /> : <Plus size={13} />}>
              {included ? 'Leave out' : 'Include'}
            </Button>
          )}
          {f.code[0] !== 'D' && f.code[1] !== 'D' && (
            <IconButton label="Open the file" onClick={() => openFile(abs)}>
              <FileText size={15} />
            </IconButton>
          )}
          <FileMenu ctx={ctx} f={f} always />
        </div>
      </header>
      <div className="min-h-0 overflow-auto">
        {f.conflict && (
          <div className="mx-3 mt-2.5 rounded-lg bg-err/8 px-3 py-2 text-[12.5px] text-fg-2">
            Both sides changed this file. Open it, keep what should stay between the markers (&lt;&lt;&lt;&lt;&lt;&lt;&lt; yours, ======= and &gt;&gt;&gt;&gt;&gt;&gt;&gt; theirs), and delete the markers.
          </div>
        )}
        {diff == null ? (
          <div className="flex justify-center py-6 text-fg-3">
            <Throbber />
          </div>
        ) : f.binary ? (
          <div className="px-4 py-3 text-[12.5px] text-fg-3">A binary file: no lines to show.</div>
        ) : f.path.endsWith('/') ? (
          <div className="px-4 py-3 text-[12.5px] text-fg-3">A new folder: open it to see its files.</div>
        ) : (
          <GitDiff
            diff={diff}
            split={split}
            className="text-[12px]"
            hunkAction={
              canPart
                ? (i) => (
                    <button
                      onClick={() => putBack(i)}
                      disabled={busy != null}
                      className="inline-flex h-5.5 items-center gap-1 rounded-md bg-bg-1 px-1.5 text-[11.5px] text-fg-3 ring-1 ring-line hover:text-fg disabled:opacity-50"
                    >
                      {busy === i ? <Throbber /> : <Undo2 size={11} />}
                      <span>{tr('Discard this part')}</span>
                    </button>
                  )
                : undefined
            }
          />
        )}
      </div>
    </>
  );
}

/** The commit: a summary line, a description if wanted, a draft from the changes, Commit or Commit & push. */
function CommitBox({ ctx, picked, onStash }: { ctx: RepoCtx; picked: GitFileStatus[]; onStash: () => void }) {
  const { repo, apply } = ctx;
  const saved = drafts.get(repo.path);
  const [summary, setSummary] = useState(saved?.summary ?? '');
  const [body, setBody] = useState(saved?.body ?? '');
  const [amend, setAmend] = useState(saved?.amend ?? false);
  const filled = useRef(saved?.filled);
  const [busy, setBusy] = useState<'message' | 'commit' | 'push' | null>(null);
  const canAmend = !!repo.head && !repo.headPushed;
  const amending = amend && canAmend;
  useEffect(() => {
    drafts.set(repo.path, { summary, body, amend, filled: filled.current });
  }, [repo.path, summary, body, amend]);
  const message = body.trim() ? `${summary.trim()}\n\n${body.trim()}` : summary.trim();
  const chosen = picked.flatMap(pathsOf);
  const setMessage = (m: string) => {
    const [first, ...rest] = m.split('\n');
    setSummary(first.trim());
    setBody(rest.join('\n').trim());
  };
  const draft = async () => {
    setBusy('message');
    try {
      setMessage((await post<{ message: string }>('/api/git/message', { path: repo.path, files: chosen })).message);
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(null);
    }
  };
  // Amending starts from the last commit's message, when nothing is written yet.
  const toggleAmend = async (on: boolean) => {
    setAmend(on);
    if (on && !summary.trim() && !body.trim() && repo.head) {
      try {
        const d = await api<{ message: string }>(`/api/git/show?path=${encodeURIComponent(repo.path)}&hash=${repo.head}`);
        filled.current = d.message;
        setMessage(d.message);
      } catch {}
    } else if (!on && filled.current && message === filled.current.trim()) {
      filled.current = undefined;
      setSummary('');
      setBody('');
    }
  };
  const commit = async (push: boolean) => {
    setBusy(push ? 'push' : 'commit');
    try {
      const r = await post<GitActionResult>('/api/git/commit', { path: repo.path, files: chosen, message, push, amend: amending });
      const which = picked.length === 1 ? picked[0].path : filesN(picked.length);
      const ok = amending ? (push ? 'Amended the last commit and pushed' : 'Amended the last commit') : push ? `Committed ${which} and pushed` : `Committed ${which}`;
      if (apply(r, push ? 'Commit and push' : 'Commit', ok)) {
        setSummary('');
        setBody('');
        setAmend(false);
        filled.current = undefined;
      }
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(null);
    }
  };
  const ready = !busy && !!summary.trim() && (picked.length > 0 || amending);
  const onKey = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (ready && !e.repeat) void commit(false);
    }
  };
  return (
    <div data-intro="git-commit" className={cx('shrink-0 space-y-2 border-t border-line pt-3 pb-[max(12px,var(--safe-bottom))]', ctx.docked ? 'px-2.5' : 'bg-bg-1 px-3')}>
      <div className="flex flex-wrap items-center justify-between gap-1">
        <label htmlFor="git-summary" data-nav-group={ctx.docked || undefined} className={ctx.docked ? 'pl-2.5' : 'text-[12.5px] font-semibold'}>Commit message</label>
        <div className="flex items-center gap-0.5">
          <button className="flex min-h-8 items-center gap-1 rounded-lg px-1 text-[12px] font-medium text-fg-2 hover:bg-bg-2 hover:text-fg disabled:opacity-45" disabled={!!busy || !picked.length} onClick={draft} title="Draft a message from the changes picked">
            {busy === 'message' ? <Throbber /> : <Sparkles size={13} />}
            <span>Write message</span>
          </button>
          <IconButton label="Put the changes aside (stash)" size="sm" onClick={onStash}>
            <PackageOpen size={15} />
          </IconButton>
        </div>
      </div>
      <input
        id="git-summary"
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        onKeyDown={onKey}
        placeholder={amending ? 'Summary of the last commit' : 'Summary of the change'}
        aria-label="Summary"
        maxLength={300}
        className="h-9 w-full rounded-lg border border-line-2 bg-bg px-2.5 text-[13.5px] outline-none placeholder:text-fg-3 focus:border-accent/60 max-md:h-11 max-md:text-[16px]"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        onKeyDown={onKey}
        placeholder="Description (if it needs one)"
        aria-label="Description"
        rows={body.split('\n').length > 2 ? 4 : 2}
        className="block w-full resize-none rounded-lg border border-line-2 bg-bg px-2.5 py-1.5 text-[13px] outline-none placeholder:text-fg-3 focus:border-accent/60 max-md:text-[16px]"
      />
      {canAmend && (
        <label className="flex cursor-pointer items-center gap-1.5 text-[12.5px] text-fg-2" title="Change the last commit instead of making a new one (no remote has it yet)">
          <input type="checkbox" checked={amend} onChange={(e) => void toggleAmend(e.target.checked)} className="size-3.5 accent-[var(--accent)]" />
          Amend the last commit
        </label>
      )}
      <div className="git-commit-actions flex flex-wrap gap-2">
        <Button size="sm" variant="primary" className="flex-1 max-md:h-11" icon={<Check size={14} />} aria-keyshortcuts="Control+Enter Meta+Enter" disabled={!ready} onClick={() => commit(false)} title={`${picked.length === 1 ? '1 file' : filesN(picked.length)} (Ctrl+Enter)`}>
          {busy === 'commit' ? (amending ? 'Amending…' : 'Committing…') : amending ? 'Amend' : 'Commit'}
          {!busy && <span className="tnum rounded bg-accent-fg/15 px-1 text-[11px]" title={`${picked.length} of ${repo.files.length} in the commit`}>{picked.length}</span>}
        </Button>
        {repo.remote && repo.branch && (
          <Button size="sm" variant="secondary" className="flex-1 max-md:h-11" disabled={!ready} onClick={() => commit(true)} title={repo.upstream ? `Then push to ${repo.upstream}` : `Then publish ${repo.branch} to ${repo.remote}`}>
            {busy === 'push' ? 'Pushing…' : amending ? 'Amend & push' : 'Commit & push'}
          </Button>
        )}
      </div>
    </div>
  );
}

