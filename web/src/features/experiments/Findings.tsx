// On an experiment's page: what was found. The findings whose evidence names one of its runs or results tables, the
// newest three first, each with its verdict as the Memory tab shows it; a tap opens it in its project's Memory. With
// runs done and no finding yet, one quiet line offers to have an agent write it.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ExperimentFinding, RunRecord } from '@shared/experiments';
import { askedRunsLink } from '@shared/asked-runs';
import { findingRequest } from '@shared/finding-ask';
import { api, enc } from '../../lib/api';
import { useFeatureEvent } from '../../lib/featureEvents';
import { go, openProject } from '../../lib/nav';
import { Throbber } from '../../components/ui';
import { VerdictPill } from '../memory/Finding';
import { placeUrl } from '../memory/MemoryNotes';

/** Shown before "N more". */
const FIRST = 3;

/** The experiment's findings, read again when a finding or a run changes; null while they load. */
export function useFindings(group: string) {
  const [error, setError] = useState(false);
  const [v, setV] = useState<{ group: string; findings: ExperimentFinding[]; memory: boolean } | null>(null);
  const load = useCallback(() => {
    if (!group) return;
    setError(false);
    api<{ findings: ExperimentFinding[]; memory: boolean }>(`/api/experiments/findings?group=${enc(group)}`)
      .then((r) => setV({ group, ...r }))
      .catch(() => setError(true));
  }, [group]);
  useEffect(load, [load]);
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );
  const later = () => {
    if (timer.current) return;
    timer.current = window.setTimeout(() => {
      timer.current = null;
      load();
    }, 1500);
  };
  useFeatureEvent('memory', later);
  useFeatureEvent('experiments', later);
  return { data: v && v.group === group ? v : null, error, retry: load };
}

const open = (f: ExperimentFinding) => (f.project ? openProject(f.project, 'memory', { part: 'findings', note: f.id }) : go(placeUrl({ kind: 'repo', key: f.root })));

export function ExperimentFindings({ group, runs, result }: { group: string; runs: RunRecord[]; result: ReturnType<typeof useFindings> }) {
  const { data, error, retry } = result;
  const [all, setAll] = useState(false);
  if (!data) return error ? (
    <button type="button" onClick={retry} className="text-left text-[13px] text-accent hover:underline">Try again</button>
  ) : <Throbber />;
  const list = all ? data.findings : data.findings.slice(0, FIRST);
  const more = data.findings.length - list.length;
  if (!list.length) {
    const done = runs.filter((r) => r.status === 'done' && !r.archivedAt);
    const at = [...done].sort((a, b) => b.createdAt - a.createdAt).find((r) => !r.machine && (r.where ?? 'local') === 'local')?.cwd;
    return (
      <div className="space-y-2 rounded-xl border border-line bg-panel p-4 text-[13.5px] text-fg-2">
        <p>No finding says what this experiment showed yet</p>
        {done.length > 0 && data.memory && (
          <button type="button" onClick={() => go(askedRunsLink(findingRequest(group), at))} className="min-h-7 text-accent hover:underline">
            Ask an agent to write it
          </button>
        )}
      </div>
    );
  }
  return (
    <section className="min-w-0 max-w-[85ch]">
      <ul className="space-y-3">
        {list.map((f) => (
          <li key={f.id}>
            <button type="button" onClick={() => open(f)} className="block w-full rounded-xl border border-line bg-panel p-4 text-left hover:border-line-2 hover:bg-bg-1">
              <VerdictPill verdict={f.verdict} />
              <span translate="no" className="mt-2 block text-[15px] leading-relaxed font-medium [overflow-wrap:anywhere]">{f.statement}</span>
              {f.learned && <span translate="no" className="mt-1 block text-[13.5px] leading-relaxed whitespace-pre-line text-fg-2 [overflow-wrap:anywhere]">{f.learned}</span>}
            </button>
          </li>
        ))}
      </ul>
      {(more > 0 || all) && data.findings.length > FIRST && (
        <button type="button" onClick={() => setAll((a) => !a)} className="mt-2 min-h-8 text-[13px] text-accent hover:underline">
          {all ? 'Fewer' : `${more} more`}
        </button>
      )}
    </section>
  );
}
