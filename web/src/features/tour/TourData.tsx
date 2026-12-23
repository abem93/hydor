// Keep setup reads alive across steps, including Back. Dispose of them with this tour.
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import type { AccountAgent, AccountStatus, AcpAgentDef, ClientInfo, ModelsState, OpenRouterModel } from '@shared/types';
import type { LocalPickView } from '@shared/model-picks';
import { api } from '../../lib/api';
import { pushState, systemNotices, systemNoticesState, type PushState } from '../../lib/notify';
import { live } from '../../lib/ws';
import { Button } from '../../components/ui';
import { useTourMedia } from './tourMedia';
import type { Use } from './scenes';

export const PLAN_AGENT: Partial<Record<Use, AccountAgent>> = { claude: 'claude', codex: 'codex', grok: 'grok', google: 'antigravity' };
type Accounts = Partial<Record<AccountAgent, AccountStatus>>;
export type AgentDef = AcpAgentDef & { installed: boolean };

function useRead<T>(path: string | null, revision: number | string = 0) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [attempt, retry] = useReducer((n: number) => n + 1, 0);
  const pending = useRef<AbortController | null>(null);
  // A live update supersedes any slower initial response.
  const replace = useCallback((value: T) => {
    pending.current?.abort();
    setError(null);
    setData(value);
  }, []);
  useEffect(() => {
    if (!path) return;
    const request = new AbortController();
    pending.current = request;
    setError(null);
    api<T>(path, { signal: request.signal }).then(
      (value) => {
        if (!request.signal.aborted) setData(value);
      },
      (e) => {
        if (!request.signal.aborted) setError(e);
      },
    );
    return () => request.abort();
  }, [path, revision, attempt]);
  return { data, error, retry, replace };
}

function useSetup(uses: Use[], accountsRev: number, step: string) {
  const accounts = useRead<Accounts & { extra?: { agent: AccountAgent; status: AccountStatus }[] }>('/api/accounts', accountsRev);
  const clients = useRead<{ clients: ClientInfo[] }>(uses.some((u) => PLAN_AGENT[u]) ? '/api/clients' : null, accountsRev);
  const agents = useRead<{ agents: AgentDef[]; presets: AgentDef[] }>(uses.includes('agents') ? '/api/acp-agents' : null);
  const models = useRead<ModelsState>('/api/models');
  const st = models.data;
  const media = useTourMedia(step, !!st?.openrouter.keyHint);
  const router = useRead<{ models: (OpenRouterModel & { note: string })[] }>(uses.includes('openrouter') && st?.openrouter.keyHint ? '/api/models/openrouter/picks' : null);
  // Only changes that affect the suggestions, never each download progress tick.
  const sig = st && [st.local.map((m) => m.id).join(), st.downloads.map((d) => `${d.key}:${d.status}`).join(), st.vllm.path, st.ollama.version].join('|');
  const local = useRead<{ picks: LocalPickView[] }>(uses.includes('local') && st ? '/api/models/picks' : null, sig ?? '');
  const { replace } = models;
  const { retry } = agents;
  useEffect(
    () =>
      live.on((event) => {
        if (event.t === 'models') replace(event.state);
        if (event.t === 'acpAgents') retry();
      }),
    [replace, retry],
  );
  const signedIn = useMemo(() => {
    if (!accounts.data) return null;
    const { extra, ...own } = accounts.data;
    for (const x of extra ?? []) if (x.status.loggedIn && !own[x.agent]?.loggedIn) own[x.agent] = x.status;
    return own;
  }, [accounts.data]);
  // Read permission one step early. Asking for it still requires a click.
  const [push, setPush] = useState<PushState | null>(null);
  const checkPush = step === 'apps' || step === 'notify';
  useEffect(() => {
    if (!checkPush) return;
    let active = true;
    const read = systemNotices ? systemNoticesState().then((state): PushState => (state?.shows ? 'on' : 'off')) : pushState();
    read
      .catch((): PushState => 'unsupported')
      .then((value) => {
        if (active) setPush(value);
      });
    return () => {
      active = false;
    };
  }, [checkPush]);
  return { accounts, signedIn, clients, agents, models, router, local, media, push, setPush };
}

const Setup = createContext<ReturnType<typeof useSetup> | null>(null);
export const useTourData = () => useContext(Setup)!;

export function TourData({ uses, accountsRev, step, children }: { uses: Use[]; accountsRev: number; step: string; children: ReactNode }) {
  const value = useSetup(uses, accountsRev, step);
  return <Setup.Provider value={value}>{children}</Setup.Provider>;
}

export function Pending({ read, label, rows = 2 }: { read: { error: Error | null; retry: () => void }; label: string; rows?: number }) {
  if (read.error)
    return (
      <div className="tour-error" role="alert">
        <span translate="no">{read.error.message}</span>
        <Button size="sm" variant="secondary" onClick={read.retry}>
          Retry
        </Button>
      </div>
    );
  return (
    <div className="tour-list" role="status">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="tour-placeholder" aria-hidden />
      ))}
    </div>
  );
}
