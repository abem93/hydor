import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Activity, ChevronRight, Globe, MessagesSquare, MonitorSmartphone, Plus, Search, SquareTerminal, X } from 'lucide-react';
import { useMonitorData } from './readings';
import { ago, basename, bytes, pct, tildify } from '../../lib/format';
import { machineId } from '../../lib/machine';
import { go, sessionPath } from '../../lib/nav';
import { toastError, useApp, useSessions } from '../../lib/store';
import { AgentIcon, agentName } from '../../components/AgentIcon';
import { useInterval } from '../../components/charts';
import { Button, Throbber } from '../../components/ui';
import { loadTerms, newTerminal, useTerms } from '../terminal/TerminalPanel';
import { SystemHeader } from './SystemHeader';
import { SystemResources } from './SystemResources';
import { useSessionResources } from './sessionUse';
import './SystemOverview.css';

interface DevServer {
  port: number;
  program: string;
  command: string;
  cwd?: string;
  web?: boolean;
  title?: string;
  project?: string;
  framework?: string;
}

function ActivityList({ title, icon, href, rows, empty, limit = 4 }: {
  title: string; icon: ReactNode; href: string; rows: ReactNode[]; empty?: ReactNode; limit?: number;
}) {
  const [all, setAll] = useState(false);
  if (!rows.length && !empty) return null;
  return (
    <section className="sys-list">
      <h3>
        <button type="button" onClick={() => go(href)}>
          {icon}<span>{title}</span>
          {rows.length > 0 && <b>{rows.length}</b>}
          <ChevronRight size={16} aria-hidden />
        </button>
      </h3>
      {rows.length ? (all ? rows : rows.slice(0, limit)) : <div className="sys-empty">{empty}</div>}
      {rows.length > limit && (
        <button type="button" className="sys-more" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? 'Show less' : 'Show all'}
        </button>
      )}
    </section>
  );
}

function ActivityLists() {
  const home = useApp((s) => s.boot?.home) ?? '/';
  const summaries = useSessions((s) => s.byKey);
  const resources = useSessionResources();
  const terms = useTerms((s) => s.list);
  const loaded = useTerms((s) => s.loaded);
  const [termError, setTermError] = useState(false);
  const [starting, setStarting] = useState(false);
  const { data, failed: previewError, retry: refreshPreviews } = useMonitorData<{ servers: DevServer[] }>(machineId ? null : '/api/preview', 15_000);
  const servers = data?.servers.filter((s) => s.web !== false);
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);

  const refreshTerms = () => loadTerms().then((list) => setTermError(!list && !useTerms.getState().loaded));
  useEffect(() => { void refreshTerms(); }, []);
  useInterval(refreshTerms, 15_000);

  async function start() {
    setStarting(true);
    try {
      await newTerminal();
      go('/terminal');
    } catch (e) {
      toastError(e);
    } finally {
      setStarting(false);
    }
  }

  const q = query.trim().toLocaleLowerCase();
  const matches = (...parts: (string | undefined)[]) => !q || parts.some((v) => v?.toLocaleLowerCase().includes(q));
  const sessions = (resources?.measured ? resources.sessions : []).flatMap((s) => {
    const summary = summaries[s.key];
    const name = s.agent && agentName(s.agent, summary?.acpName);
    if (!matches(s.title, name, summary?.cwd)) return [];
    return (
      <button type="button" key={s.key} className="sys-entry" data-type="session" onClick={() => go(sessionPath(s.key))}>
        <span className="sys-mark">{s.agent ? <AgentIcon agent={s.agent} name={summary?.acpName} size={17} /> : <MessagesSquare size={17} />}</span>
        <span className="sys-name">
          <span translate="no" title={s.title}>{s.title}</span>
          <small>
            {name && <span translate="no">{name}</span>}
            {!!s.stopped && <span className="text-warn">{s.stopped === 1 ? 'one stopped at its limit' : `${s.stopped} stopped at its limit`}</span>}
          </small>
        </span>
        <span className="sys-values" title="100% CPU means one core is fully in use.">
          <span>{bytes(s.memory)} <span className="sr-only">Memory</span></span>
          <small>CPU {s.cpu === null ? '—' : pct(s.cpu)}</small>
        </span>
      </button>
    );
  });
  const terminals = terms.filter((t) => matches(t.name, t.cwd, tildify(t.cwd, home), t.command)).map((t) => (
    <button key={t.id} type="button" className="sys-entry" data-type="terminal" onClick={() => {
      useTerms.setState({ active: t.id });
      go('/terminal');
    }}>
      <span className="sys-mark"><SquareTerminal size={16} /></span>
      <span className="sys-name" translate="no" title={t.cwd}>
        <span>{t.name || basename(t.cwd) || t.command}</span>
        <small>{tildify(t.cwd, home)}</small>
      </span>
      <small>{ago(t.createdAt)}</small>
    </button>
  ));
  const previews = (servers ?? []).filter((s) => matches(s.title, s.project, s.program, s.framework, s.cwd, ':' + s.port, s.command)).map((s) => (
    <button key={s.port} type="button" className="sys-entry" data-type="preview" onClick={() => go(`/preview?port=${s.port}`)}>
      <span className="sys-mark"><Globe size={16} /></span>
      <span className="sys-name" translate="no" title={s.cwd || s.command}>
        <span>{s.title || s.project || s.program}</span>
        <small>{[s.framework, s.cwd && tildify(s.cwd, home)].filter(Boolean).join(' · ') || s.command}</small>
      </span>
      <code translate="no">:{s.port}</code>
    </button>
  ));
  const loading = (!loaded && !termError) || (!machineId && !servers && !previewError);
  const noMatches = q && !terminals.length && !sessions.length && !previews.length;
  return (
    <section className="sys-activity">
      <header>
        <h2>Running now</h2>
        <button type="button" className="sys-processes" onClick={() => go('/system/monitor?section=processes')}>
          <Activity size={15} /><span>Processes</span><ChevronRight size={14} />
        </button>
        <div className="sys-filter">
          <Search size={15} aria-hidden />
          <input ref={search} type="search" placeholder="Name, folder or port" aria-label="Filter running items" value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" aria-label="Clear search" onClick={() => {
            setQuery('');
            search.current?.focus();
          }}><X size={15} /></button>}
        </div>
        <Button onClick={start} disabled={starting} size="sm" icon={starting ? <Throbber /> : <Plus size={15} />}>New terminal</Button>
      </header>
      {previewError && <div role="status" className="flex items-center gap-2 py-2 text-[13px] text-warn">
        <span>Could not load previews.</span><Button size="sm" onClick={refreshPreviews}>Retry</Button>
      </div>}
      {noMatches && <div role="status" className="sys-empty">{loading ? <Throbber /> : 'No results'}</div>}
      <div className="sys-groups">
        <ActivityList title="Sessions" icon={<MessagesSquare size={16} />} href="/system/monitor?section=sessions" rows={sessions} limit={7} />
        <div className="sys-tools">
          <ActivityList title="Terminals" icon={<SquareTerminal size={16} />} href="/terminal" rows={terminals}
            empty={!q && (termError ? <Button size="sm" onClick={refreshTerms}>Try again</Button> : !loaded ? <Throbber /> : 'No terminals running.')} />
          {!machineId && <ActivityList title="Preview" icon={<MonitorSmartphone size={16} />} href="/preview" rows={previews}
            empty={!q && !previewError && (!servers ? <Throbber /> : 'Web apps running on this computer appear here.')} />}
        </div>
      </div>
    </section>
  );
}

export function SystemOverview() {
  return (
    <div className="sys-overview flex h-full min-h-0 flex-col" data-i18n="system">
      <SystemHeader tab="overview" />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="sys-content">
          <SystemResources />
          <ActivityLists />
        </div>
      </div>
    </div>
  );
}
