import { useEffect, useMemo, type ReactNode } from 'react';
import { Activity, ArrowUpRight, CircleAlert, CircleCheck, Files, FolderOpen, GitPullRequest, MessageSquare } from 'lucide-react';
import type { SessionSummary, TimelineItem } from '@shared/types';
import { isConfidential } from '@shared/confidential';
import { kindLabel } from '@shared/documents';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { Button, Empty, Throbber } from '../../components/ui';
import { enc } from '../../lib/api';
import { ago, basename, clockTime, dirname, duration, prettyPath } from '../../lib/format';
import { go, openFile } from '../../lib/nav';
import { useApp, useIsAdmin, useLive, useStops, useTimeline } from '../../lib/store';
import { stoppedTurn } from '../../lib/stopping';
import { presentedPaths } from '../documents/FileCards';
import { FileIcon, resolveIn } from '../documents/fileTypes';
import { useMedia } from '../media/state';
import { KIND } from '../pages/kept';
import { usePagesStore } from '../pages/state';
import { nagetTool } from '../registry';
import { useQuietWork } from '../webapps/simple/quiet';
import { ToolLine } from './items';
import { plainText } from './outline';
import { mergeOverlay } from './Timeline';

export type HistoryTab = 'output' | 'activity';

type HistoryProps = { s: SessionSummary; items: TimelineItem[]; quiet: boolean };

/** Only completed calls can contribute a file. Keep its latest path, with explicitly shared files first. */
function outputFiles(items: TimelineItem[], cwd?: string, home?: string) {
  const paths = new Map<string, 'shared' | 'New' | 'Updated'>();
  for (const it of items) {
    if (it.kind !== 'tool' || it.tool.status !== 'ok' || it.tool.misfit) continue;
    for (const f of it.tool.files ?? []) {
      const path = resolveIn(f.path, cwd, home);
      const note = paths.get(path) ?? (f.op === 'create' ? 'New' : 'Updated');
      paths.delete(path);
      if (f.op !== 'delete') paths.set(f.op === 'move' && f.movePath ? resolveIn(f.movePath, cwd, home) : path, note);
    }
    if (nagetTool(it.tool.name) === 'present_files') {
      // Newest calls first, but preserve the order within each group.
      for (const path of presentedPaths(it, cwd, home).reverse()) {
        paths.delete(path);
        paths.set(path, 'shared');
      }
    }
  }
  return [...paths].reverse().sort((a, b) => Number(b[1] === 'shared') - Number(a[1] === 'shared'));
}

const row = 'flex w-full min-w-0 items-center gap-3 rounded-xl border border-line bg-panel p-3 text-left hover:bg-bg-2';

function OutputRow({ icon, title, detail, onOpen }: { icon: ReactNode; title: string; detail: ReactNode; onOpen: () => void }) {
  return (
    <button type="button" className={row} title={title} onClick={onOpen}>
      {icon}
      <span className="min-w-0 flex-1">
        <span translate="no" className="block truncate text-[13.5px] font-medium text-fg">{title}</span>
        <span className="block truncate text-[12px] text-fg-3">{detail}</span>
      </span>
      <ArrowUpRight size={15} className="shrink-0 text-fg-3" />
    </button>
  );
}

function Output({ s, items, quiet, onActivity }: HistoryProps & { onActivity: () => void }) {
  const home = useApp((x) => x.boot?.home);
  const admin = useIsAdmin();
  const pages = usePagesStore((x) => x.pages);
  const media = useMedia((x) => x.items);
  useEffect(() => {
    if (!usePagesStore.getState().pages) usePagesStore.getState().loadPages().catch(() => {});
    if (admin) useMedia.getState().ensure();
  }, [admin]);
  const saved = useMemo(() => [
    ...(pages ?? []).filter((p) => p.sessionKey === s.key).map((p) => ({ ...p, href: `/pages/${enc(p.id)}`, type: KIND[p.kind ?? 'page'] })),
    ...(admin ? media ?? [] : []).filter((m) => m.sessionKey === s.key).map((m) => ({ ...m, href: `/media/${enc(m.id)}`, type: KIND[m.kind] })),
  ].sort((a, b) => b.updatedAt - a.updatedAt), [pages, media, s.key, admin]);
  const showFiles = !quiet && !s.extra?.browserOnly;
  const files = useMemo(() => showFiles ? outputFiles(items, s.cwd, home) : [], [showFiles, items, s.cwd, home]);
  const pr = !isConfidential(s.extra) && s.pr && /^https?:\/\//i.test(s.pr.url) ? s.pr : null;
  if (!files.length && !saved.length && !pr) {
    return (
      <Empty icon={<Files size={20} />} title="No output yet">
        Files and pages the agent shares will appear here.
        <div className="mt-3">
          {showFiles && s.cwd ? (
            <Button size="sm" icon={<FolderOpen size={14} />} onClick={() => openFile(s.cwd!)}>Open session folder</Button>
          ) : (
            <Button size="sm" icon={<Activity size={14} />} onClick={onActivity}>View activity</Button>
          )}
        </div>
      </Empty>
    );
  }
  return (
    <div className="space-y-2 p-4">
      {saved.map((p) => (
        <OutputRow key={p.href} title={p.title} detail={<>{p.type.label} · {ago(p.updatedAt)}</>} onOpen={() => go(p.href)}
          icon={<span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent [&>svg]:size-4">{p.type.icon}</span>} />
      ))}
      {pr && (
        <a className={row} href={pr.url} target="_blank" rel="noopener noreferrer">
          <GitPullRequest size={16} />
          <span translate="no" className="min-w-0 flex-1 truncate text-[13px]">#{pr.number} · {pr.title}</span>
          <ArrowUpRight size={15} />
        </a>
      )}
      {files.map(([path, note]) => {
        const rel = prettyPath(path, s.cwd, home);
        return (
          <OutputRow key={path} icon={<FileIcon path={path} size={36} />} title={basename(path)} onOpen={() => openFile(path)}
            detail={<>{note === 'shared' ? kindLabel(path) : note}{rel !== basename(path) && <span translate="no"> · {dirname(rel)}</span>}</>} />
        );
      })}
    </div>
  );
}

function RecentActivity({ s, items, quiet }: HistoryProps) {
  const events: ReactNode[] = [];
  for (let i = items.length - 1; i >= 0 && events.length < 30; i--) {
    const it = items[i];
    let icon: ReactNode;
    let label: ReactNode;
    let body: ReactNode;
    if (it.kind === 'user' && (!it.meta || it.meta === 'queued')) {
      icon = <MessageSquare size={15} />;
      label = it.peer && !it.peer.copy ? <span translate="no">{it.peer.name ?? 'Agent'}</span> : 'You';
      body = <span translate="no">{it.text.slice(0, 320)}</span>;
    } else if (it.kind === 'assistant' && it.text) {
      icon = <AgentIcon agent={s.agent} name={s.acpName} size={15} />;
      label = <span translate="no">{agentName(s.agent, s.acpName)}</span>;
      body = <span translate="no">{plainText(it.text.slice(0, 600))}</span>;
    } else if (it.kind === 'tool' && !quiet) {
      if (it.tool.status === 'ok' && nagetTool(it.tool.name) === 'present_files') {
        icon = <Files size={15} />;
        label = 'Shared files';
        body = <span translate="no">{presentedPaths(it).map(basename).join(', ')}</span>;
      } else {
        // The same step as in the conversation, with its own icon, result and elapsed time.
        events.push(
          <li key={it.id} className="relative flex min-w-0 items-center gap-2 overflow-hidden pb-4 pl-1 last:pb-0 [&>svg:first-child]:mr-2 [&>svg:first-child]:bg-bg">
            <ToolLine item={it} />
          </li>,
        );
        continue;
      }
    } else if (it.kind === 'turn') {
      const done = it.status === 'completed';
      icon = done ? <CircleCheck size={15} className="text-ok" /> : <CircleAlert size={15} className="text-warn" />;
      label = done ? 'Turn finished' : it.status === 'failed' ? 'Failed' : 'Stopped';
      body = duration(it.durationMs);
    } else if (it.kind === 'system' && it.level !== 'info') {
      icon = <CircleAlert size={15} className="text-warn" />;
      label = it.level === 'error' ? 'Error' : 'Warning';
      body = <span translate="no">{it.text.slice(0, 320)}</span>;
    } else continue;
    events.push(
      <li key={it.id} className="relative flex min-w-0 gap-2.5 pb-4 last:pb-0">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-bg-2 text-fg-3">{icon}</span>
        <div className="min-w-0 flex-1">
          <div className="flex min-h-6 items-center justify-between gap-2 text-[13px] font-medium">
            <span className="truncate">{label}</span>
            <span className="shrink-0 text-[11.5px] font-normal text-fg-3">{clockTime(it.ts)}</span>
          </div>
          {body && <p className="line-clamp-3 text-[13px] leading-relaxed break-words text-fg-2">{body}</p>}
        </div>
      </li>,
    );
  }
  if (!events.length) return <Empty icon={<Activity size={20} />} title="No activity yet" />;
  return <ol className="relative m-4 before:absolute before:inset-y-3 before:left-3 before:border-l before:border-line">{events}</ol>;
}

export function SessionHistory({ s, tab, onActivity }: { s: SessionSummary; tab: HistoryTab; onActivity: () => void }) {
  const tl = useTimeline((x) => x.byKey[s.key]);
  const overlay = useLive((x) => x.byKey[s.key]?.overlay);
  const stop = useStops((x) => x.byKey[s.key]);
  const quiet = useQuietWork(s.key);
  const items = useMemo(() => {
    const all = mergeOverlay(tl?.items ?? [], overlay);
    return stop?.turn ? stoppedTurn(all, stop) : all;
  }, [tl?.items, overlay, stop]);
  if (!tl || (tl.loading && !items.length)) return <div className="flex justify-center py-12 text-fg-3"><Throbber size={28} /></div>;
  if (tl.error) return <Empty title="Could not load the conversation"><Button size="sm" onClick={() => void useTimeline.getState().load(s.key)}>Try again</Button></Empty>;
  if (tab === 'activity') return <RecentActivity s={s} items={items} quiet={quiet} />;
  return (
    <>
      <Output s={s} items={items} quiet={quiet} onActivity={onActivity} />
      {tl.start > 0 && (
        <div className="flex justify-center pb-4">
          <Button variant="ghost" size="sm" disabled={tl.loadingEarlier} onClick={() => void useTimeline.getState().loadEarlier(s.key)}>Load earlier messages</Button>
        </div>
      )}
    </>
  );
}
