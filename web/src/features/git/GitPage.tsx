// The repository picker keeps the same list and status marks on every screen. On phones the list
// also has its own address, so Back from the first repository returns to it.
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, CloudDownload, FolderGit2, GitBranch, Search, TriangleAlert } from 'lucide-react';
import type { GitRepo } from '@shared/types';
import { api, post } from '../../lib/api';
import { basename, timeAgo, tildify } from '../../lib/format';
import { go } from '../../lib/nav';
import { toast, toastError, useApp } from '../../lib/store';
import { RefreshIcon } from '../../components/RefreshIcon';
import { cx, Empty, IconButton, Popover, SheetsOnPhone, Throbber, useIsMobile } from '../../components/ui';
import { PageHeader } from '../layout/PageHeader';
import { PageTour, TourButton } from '../tips/PageTour';
import { AddRepo } from './AddRepo';
import { repoUrl } from './parts';
import { RepoView } from './RepoView';
import { GIT_TOUR } from './tour';

/** What the list keeps of a repository (a detail has much more). */
const summary = (r: GitRepo): GitRepo => ({
  path: r.path,
  name: r.name,
  branch: r.branch,
  upstream: r.upstream,
  ahead: r.ahead,
  behind: r.behind,
  changed: r.changed,
  remote: r.remote,
  lastCommit: r.lastCommit,
  fetchedAt: r.fetchedAt,
  sessions: r.sessions,
  lastUsed: r.lastUsed,
  manual: r.manual,
  upstreamGone: r.upstreamGone,
  operation: r.operation,
  error: r.error,
});

function RepoRow({ r, active, onPick }: { r: GitRepo; active: boolean; onPick: () => void }) {
  return (
    <button
      onClick={onPick}
      title={r.path}
      aria-current={active ? 'page' : undefined}
      className={cx('flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors max-md:py-3', active ? 'bg-bg-3' : 'hover:bg-bg-2 max-md:active:bg-bg-2')}
    >
      <span className="min-w-0 flex-1">
        <span className="flex min-w-0 items-center gap-1.5">
          <span translate="no" className="truncate text-[13.5px] font-medium max-md:text-[15px]">
            {r.name}
          </span>
          {r.operation && (
            <span className="shrink-0 rounded bg-err/15 px-1 text-[10.5px] font-medium text-err" title="A merge or rebase stopped on files that clash">
              {r.operation === 'rebase' ? 'Rebasing' : r.operation === 'merge' ? 'Merging' : 'Stopped'}
            </span>
          )}
          {r.error && <TriangleAlert size={12} className="shrink-0 text-err" aria-label="Git couldn’t read it" />}
        </span>
        <span className="mt-0.5 flex min-w-0 items-center gap-1.5 text-[12px] text-fg-3">
          <GitBranch size={11} className="shrink-0" />
          <span translate="no" className="truncate">
            {r.branch ?? 'detached'}
          </span>
          {r.changed > 0 && (
            <span className="tnum flex shrink-0 items-center gap-1 text-warn" title={r.changed === 1 ? '1 file changed' : `${r.changed} files changed`}>
              <span className="size-1.5 rounded-full bg-warn" />
              {r.changed}
            </span>
          )}
          {r.ahead > 0 && (
            <span className="tnum flex shrink-0 items-center text-accent" title={r.ahead === 1 ? '1 commit to push' : `${r.ahead} commits to push`}>
              <ArrowUp size={11} />
              {r.ahead}
            </span>
          )}
          {r.behind > 0 && (
            <span className="tnum flex shrink-0 items-center text-warn" title={r.behind === 1 ? '1 commit to pull' : `${r.behind} commits to pull`}>
              <ArrowDown size={11} />
              {r.behind}
            </span>
          )}
        </span>
      </span>
      {r.lastCommit && (
        <span className="tnum shrink-0 self-start pt-0.5 text-[11.5px] text-fg-3" title="The last commit">
          {timeAgo(r.lastCommit.ts)}
        </span>
      )}
    </button>
  );
}

/** The repositories, with a field to find one in the picker or when there are many. */
function RepoList({ repos, selected, onPick, find }: { repos: GitRepo[]; selected: string | null; onPick: (p: string) => void; find?: boolean }) {
  const home = useApp((s) => s.boot?.home);
  const [q, setQ] = useState('');
  const text = q.trim().toLowerCase();
  const found = text ? repos.filter((r) => r.name.toLowerCase().includes(text) || tildify(r.path, home).toLowerCase().includes(text)) : repos;
  return (
    <div data-intro="git-repos" className="p-2">
      {(find || repos.length > 6) && (
        <div className="relative mb-1.5">
          <Search size={14} className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-fg-3" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && found[0] && onPick(found[0].path)}
            autoFocus={find}
            placeholder="Find a repository"
            aria-label="Find a repository"
            spellCheck={false}
            className="h-8.5 w-full rounded-lg bg-bg-2 pr-2.5 pl-8 text-[13px] placeholder:text-fg-3 max-md:h-10 max-md:text-[16px]"
          />
        </div>
      )}
      <div className="space-y-px">
        {found.map((r) => (
          <RepoRow key={r.path} r={r} active={r.path === selected} onPick={() => onPick(r.path)} />
        ))}
      </div>
      {text && !found.length && <div className="px-2.5 py-2 text-[12.5px] text-fg-3">No repository by that name</div>}
    </div>
  );
}

/** Repositories your sessions worked in and those you added, how each stands against its remote, and working on them. */
export function GitPage({ selected }: { selected: string | null }) {
  const mobile = useIsMobile();
  const [repos, setRepos] = useState<GitRepo[] | null>(null);
  const [busy, setBusy] = useState<'refresh' | 'fetch' | null>(null);
  const home = useApp((s) => s.boot?.home);
  const [picker, setPicker] = useState(false);
  const titleRef = useRef<HTMLButtonElement>(null);

  const load = async (refresh = false) => {
    if (refresh) setBusy('refresh');
    try {
      setRepos((await api<{ repos: GitRepo[] }>(`/api/git/repos${refresh ? '?refresh=1' : ''}`)).repos);
    } catch (e) {
      toastError(e);
      setRepos((l) => l ?? []);
    } finally {
      setBusy(null);
    }
  };
  useEffect(() => {
    void load();
  }, []);
  // On a computer the most recently used repository opens when none is picked (its History with Find what broke it
  // open, when the search box asked for that: ?bisect=1).
  useEffect(() => {
    if (!mobile && !selected && repos?.length) go(new URLSearchParams(location.search).has('bisect') ? `${repoUrl(repos[0].path, { tab: 'history' })}&bisect=1` : repoUrl(repos[0].path), true);
  }, [mobile, selected, repos]);

  const fetchAll = async () => {
    setBusy('fetch');
    try {
      setRepos((await post<{ repos: GitRepo[] }>('/api/git/fetch-all')).repos);
      toast('Fetched every remote', 'ok');
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(null);
    }
  };
  const onChanged = (r: GitRepo) => setRepos((l) => (l ? (l.some((x) => x.path === r.path) ? l.map((x) => (x.path === r.path ? summary(r) : x)) : [summary(r), ...l]) : l));
  const onAdded = (r: GitRepo) => {
    setRepos((l) => [summary(r), ...(l ?? []).filter((x) => x.path !== r.path)]);
    go(repoUrl(r.path));
  };
  const onRemoved = (p: string) => {
    toast('Removed from the list', 'ok');
    const rest = (repos ?? []).filter((x) => x.path !== p);
    setRepos(rest);
    go(!mobile && rest.length ? repoUrl(rest[0].path) : '/git', true);
  };
  const pick = (p: string) => {
    setPicker(false);
    go(repoUrl(p));
  };
  const actions = (
    <>
      <span data-intro="git-add" className="flex">
        <AddRepo onAdded={onAdded} compact={!!selected || mobile} />
      </span>
      <IconButton label="Fetch every repository’s remote" onClick={fetchAll} disabled={!!busy}>
        {busy === 'fetch' ? <Throbber /> : <CloudDownload size={16} />}
      </IconButton>
      <IconButton label="Refresh" onClick={() => load(true)} disabled={!!busy}>
        <RefreshIcon size={15} busy={busy === 'refresh'} />
      </IconButton>
      <TourButton id="git" />
    </>
  );
  const tour = <PageTour id="git" steps={GIT_TOUR} ready={!!repos} />;
  const empty = (
    <Empty icon={<GitBranch size={20} />} title="No repositories yet">
      Repositories show up here once a session works in one. Or add one yourself:
      <div className="mt-4">
        <AddRepo onAdded={onAdded} buttons />
      </div>
    </Empty>
  );
  const list = !repos ? (
    <div data-intro-loading className="flex justify-center py-16 text-fg-3">
      <Throbber size={28} />
    </div>
  ) : !repos.length ? (
    empty
  ) : (
    <RepoList repos={repos} selected={selected} onPick={pick} />
  );

  const current = repos?.find((r) => r.path === selected);
  const switcher = selected && (
    <>
      <button
        type="button"
        ref={titleRef}
        data-intro="git-repos"
        aria-label="Repositories"
        aria-haspopup="dialog"
        aria-expanded={picker}
        onClick={() => setPicker(!picker)}
        className="flex min-h-10 w-full items-center gap-2 rounded-lg border border-line bg-bg px-2.5 py-1.5 text-left hover:border-line-2 max-md:min-h-11"
      >
        <FolderGit2 size={16} className="shrink-0 text-accent" />
        <span translate="no" className="min-w-0 flex-1" title={selected}>
          <span className="block truncate text-[13px] font-semibold">{current?.name ?? basename(selected)}</span>
          <span className="block truncate font-mono text-[11px] text-fg-3">{tildify(selected, home)}</span>
        </span>
        <ChevronDown size={14} className="shrink-0 text-fg-3" />
      </button>
      <Popover anchor={titleRef} open={picker} onClose={() => setPicker(false)} width={340} title="Repositories">
        {repos ? <RepoList repos={repos} selected={selected} onPick={pick} find /> : list}
      </Popover>
    </>
  );

  return (
    <SheetsOnPhone.Provider value={mobile}>
      {selected ? (
        <RepoView
          key={selected}
          path={selected}
          onChanged={onChanged}
          onBack={mobile ? () => go('/git') : undefined}
          onRemoved={() => onRemoved(selected)}
          picker={switcher}
          actions={actions}
        />
      ) : (
        <div className="flex h-full min-h-0 flex-col">
          <PageHeader title="Git" actions={actions} />
          <div className="min-h-0 flex-1 overflow-y-auto">{list}</div>
        </div>
      )}
      {tour}
    </SheetsOnPhone.Provider>
  );
}
