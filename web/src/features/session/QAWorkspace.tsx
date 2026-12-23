import { useEffect, useState } from 'react';
import type { SessionSummary } from '@shared/types';
import { api, post } from '../../lib/api';
import { machineKey } from '../../lib/machine';
import { toastError, useCurrentUser } from '../../lib/store';
import { Button, cx } from '../../components/ui';
import { TerminalView, type TerminalInfo } from '../terminal/TerminalPanel';
import { AgentBody } from '../browser/AgentTabs';
import { AgentBar } from '../browser/AgentView';
import { browserCall, listenBrowser, loadBrowser, useBrowser } from '../browser/store';

type Tool = 'terminal' | 'browser' | null;
const saved = (key: string): Tool => {
  const value = localStorage.getItem(key);
  return value === 'terminal' || value === 'browser' ? value : null;
};

function SessionTerminal({ s }: { s: SessionSummary }) {
  const cwd = s.worktree?.path || s.cwd;
  const storage = machineKey(`wa.qa.terminal.${s.key}.${encodeURIComponent(cwd ?? '')}`);
  const [terminal, setTerminal] = useState<TerminalInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  useEffect(() => {
    let mounted = true;
    api<{ terminals: TerminalInfo[] }>('/api/terminals').then(({ terminals }) => {
      if (mounted) setTerminal(terminals.find(t => t.id === localStorage.getItem(storage) && t.cwd === cwd) ?? null);
    }).catch(toastError).finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [storage, cwd]);
  const start = async () => {
    if (!cwd || creating) return;
    setCreating(true);
    try {
      const t = await post<TerminalInfo>('/api/terminals', { cwd });
      localStorage.setItem(storage, t.id);
      setTerminal(t);
    } catch (e) { toastError(e); }
    finally { setCreating(false); }
  };
  return terminal ? <div className="flex h-full min-h-0 flex-col"><TerminalView key={terminal.id} id={terminal.id} /></div> : (
    <div className="flex flex-1 items-center justify-center p-4">
      <Button disabled={loading || creating || !cwd} onClick={() => void start()}>Open a terminal here</Button>
    </div>
  );
}

function SessionBrowser({ s }: { s: SessionSummary }) {
  const view = useBrowser(x => x.views[s.key]);
  const [opening, setOpening] = useState(false);
  const [address, setAddress] = useState('');
  const active = view?.tabs.find(t => t.active) ?? view?.tabs[0];
  useEffect(() => { listenBrowser(); void loadBrowser(s.key); }, [s.key]);
  useEffect(() => { if (active?.url && active.url !== 'about:blank') setAddress(active.url); }, [active?.url]);
  const driving = view?.driver === 'user';
  const navigate = async () => {
    if (opening || (view?.open && !driving)) return;
    setOpening(true);
    try { await browserCall(s.key, view?.open ? '/navigate' : '/open', { url: address }); }
    finally { setOpening(false); }
  };
  return <>
    <form className="flex items-center gap-1 border-b border-line p-2" onSubmit={e => { e.preventDefault(); void navigate(); }}>
      {view?.open && <>
        <Button type="button" size="sm" disabled={!driving} onClick={() => void browserCall(s.key, '/nav', { do: 'back' })}>Back</Button>
        <Button type="button" size="sm" disabled={!driving} onClick={() => void browserCall(s.key, '/nav', { do: 'forward' })}>Forward</Button>
        <Button type="button" size="sm" disabled={!driving} onClick={() => void browserCall(s.key, '/nav', { do: 'reload' })}>Reload</Button>
      </>}
      <input aria-label="Address" translate="no" value={address} onChange={e => setAddress(e.target.value)} disabled={!!view?.open && !driving} placeholder="https://" className="min-w-0 flex-1 rounded border border-line bg-bg-2 px-2 py-1 text-[13px]" />
      <Button type="submit" size="sm" disabled={opening || (!!view?.open && !driving)}>{view?.open ? 'Go' : 'Open a browser'}</Button>
    </form>
    {view?.open ? <>
      <div className="flex flex-wrap items-center gap-1 border-b border-line p-2"><AgentBar k={s.key} /></div>
      <div className="flex gap-1 overflow-x-auto border-b border-line px-2 py-1">
        {view.tabs.map(tab => <button type="button" key={tab.id} aria-pressed={tab.active} disabled={!driving} onClick={() => void browserCall(s.key, '/tab', { id: tab.id })} className={cx('max-w-[200px] shrink-0 truncate rounded px-2 py-1 text-[12px]', tab.active && 'bg-bg-3')} translate="no">{tab.title || tab.url}</button>)}
      </div>
      <AgentBody k={s.key} onBack={() => {}} />
    </> : <div className="flex-1" />}
  </>;
}

/** Key this component by session so pending requests cannot switch another session's pane. */
export function QAWorkspace({ s }: { s: SessionSummary }) {
  const user = useCurrentUser();
  const storage = machineKey(`wa.qa.tool.${s.key}`);
  const [tool, setTool] = useState<Tool>(() => saved(storage));
  const [width, setWidth] = useState(() => {
    const value = Number(localStorage.getItem(storage + '.width'));
    return Number.isFinite(value) && value >= 30 && value <= 70 ? value : 45;
  });
  const [height, setHeight] = useState(() => {
    const value = Number(localStorage.getItem(storage + '.height'));
    return Number.isFinite(value) && value >= 30 && value <= 70 ? value : 45;
  });
  const change = (next: Tool) => { setTool(next); if (next) localStorage.setItem(storage, next); else localStorage.removeItem(storage); };
  if (user && user.role !== 'admin') return null;
  return <aside aria-label="Session workspace" className={cx('flex min-h-0 shrink-0 flex-col border-t border-line bg-bg-1 lg:border-t-0 lg:border-l', tool ? 'h-[var(--workspace-height)] w-full min-h-[min(240px,40%)] max-h-[calc(100%_-_180px)] lg:h-auto lg:min-h-0 lg:max-h-none lg:w-[var(--workspace-width)] lg:min-w-[320px] lg:max-w-[70%]' : 'w-full lg:w-auto')} style={{ '--workspace-width': `${width}%`, '--workspace-height': `${height}%` } as import('react').CSSProperties}>
    <div className="flex flex-wrap items-center gap-1 border-b border-line p-2">
      <Button size="sm" variant={tool === 'terminal' ? 'primary' : 'ghost'} onClick={() => change(tool === 'terminal' ? null : 'terminal')}>Terminal</Button>
      {!s.extra?.confidential && <Button size="sm" variant={tool === 'browser' ? 'primary' : 'ghost'} onClick={() => change(tool === 'browser' ? null : 'browser')}>Browser</Button>}
    </div>
    {tool && <input type="range" min={30} max={70} value={height} aria-label="Workspace height" className="mx-3 my-1 block lg:hidden" onChange={e => {
      const value = Number(e.target.value); setHeight(value); localStorage.setItem(storage + '.height', String(value));
    }} />}
    {tool && <input type="range" min={30} max={70} value={width} aria-label="Workspace width" className="mx-3 my-1 hidden lg:block" onChange={e => {
      const value = Number(e.target.value); setWidth(value); localStorage.setItem(storage + '.width', String(value));
    }} />}
    {tool === 'terminal' && <SessionTerminal key={`${s.key}:${s.worktree?.path || s.cwd || ''}`} s={s} />}
    {tool === 'browser' && !s.extra?.confidential && <SessionBrowser key={s.key} s={s} />}
  </aside>;
}
