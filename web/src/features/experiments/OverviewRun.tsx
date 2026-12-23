import { useId } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import type { MetricSeries, RunRecord } from '@shared/experiments';
import { Meter } from '../../components/charts';
import { LOCALE } from '../../i18n/locale';
import { ago } from '../../lib/format';
import { runKey } from './analysis';
import { endedWords, gpuWords, keyMetrics, leftWords, num, progressOf, statusWords, took, waitKind } from './api';
import { Sparkline } from './Charts';
import { saidByStatus } from './nightWords';
import './OverviewRun.css';

interface Props {
  run: RunRecord;
  projectName: string;
  experiment: string;
  byProject: boolean;
  series?: MetricSeries;
  place: string;
  selected: boolean;
  onPick: () => void;
  onOpen: () => void;
  onStar: () => void;
  onExperiment: () => void;
}

export function deviceOf(run: RunRecord) {
  if (run.gpuIds?.length) return gpuWords(run.gpuIds);
  const flavor = run.hf?.flavor ?? run.flavor;
  if (flavor) return flavor;
  if (run.gpus) return run.gpus === 1 ? '1 GPU' : `${run.gpus} GPUs`;
  if (!run.where?.startsWith('hf:')) return 'CPU';
}

export function rowWords(run: RunRecord, now: number) {
  const state = endedWords(run, now);
  const why = run.why?.trim();
  if (run.status === 'waiting' || run.status === 'queued') {
    // The queue includes its forecast in the reason. A night wait already says when.
    if (!why || saidByStatus(why) || why === state) {
      const starts = run.startsAbout;
      return { state, reason: starts && starts > now && !why ? `in about ${took(starts - now)}` : undefined };
    }
    const kind = waitKind(run);
    if (kind === 'you') return { state, reason: why.replace(/^Waits for you: (.)/, (_, first: string) => first.toUpperCase()) };
    if (kind === 'gpu' || kind === 'slot' || kind === 'cluster') return { state: 'Waiting', reason: why, explainsWait: true };
    return { state, reason: why };
  }
  if (run.status === 'failed' || run.status === 'lost') {
    // A log exception explains more than the command's exit code.
    const error = run.firstError?.text;
    if (why && why !== statusWords(run) && !(error && /^Its command ended with exit code /.test(why))) return { state, reason: why };
    if (error) return { state, error };
    if (run.status === 'failed' && run.exitCode != null) return { state: `Failed with exit code ${run.exitCode}` };
  }
  if (run.status === 'stopped' && why) {
    if (why === 'Stopped by you') return { state: why, reason: ago(run.endedAt, now) };
    if (why !== statusWords(run)) return { state, reason: why };
  }
  return { state, reason: run.status === 'done' ? ago(run.endedAt, now) : undefined };
}

export function OverviewRun({ run, projectName, experiment, byProject, series, place, selected, onPick, onOpen, onStar, onExperiment }: Props) {
  // Sweep names often repeat the group key directly above the experiment link.
  const prefix = run.group && run.group + ' · ';
  const name = prefix && run.name?.startsWith(prefix) ? run.name.slice(prefix.length) : run.name;
  const id = useId();
  const { state, reason, error, explainsWait } = rowWords(run, Date.now());
  const status = <span className="xpr-state">{state}</span>;
  const progress = run.stopping ? null : progressOf(run);
  // A rounded 0% or 100% would say the phase hadn't begun or had finished.
  const counts = progress && (progress.pct === 0 || progress.pct === 100) ? run.metrics?.progress : undefined;
  const step = run.status === 'running' && !run.stopping ? run.metrics?.step : undefined;
  const metric = keyMetrics(run, 1)[0];
  const value = metric ? run.metrics?.last?.[metric] : undefined;
  const points = series?.[metric];
  const device = deviceOf(run);
  const remote = run.machine || (run.where && run.where !== 'local');
  const starLabel = run.starredAt ? 'Take the star off this run' : 'Star this run';

  return (
    <div className="xpr-row" data-overview-run={runKey(run)} data-status={run.status} data-selected={selected}>
      <div className="xpr-grid">
        <label className="xpr-pick" title="Pick this run">
          <input type="checkbox" checked={selected} onChange={onPick} aria-label="Pick this run" aria-describedby={id} />
        </label>
        <div className="xpr-heading">
          <button type="button" className="xpr-open" onClick={onOpen} aria-describedby={`${id}-subtitle ${id}-details`}>
            <span className="sr-only">Open run </span>
            <span id={id} translate="no" title={run.name}>{name || run.name || run.id}</span>
          </button>
          <div className="xpr-subtitle" id={`${id}-subtitle`}>
            {byProject ? status : (
              <>
                {projectName && projectName !== experiment && (
                  <span className="xpr-project" translate={run.project ? 'no' : undefined}>{projectName}</span>
                )}
                <button type="button" className="xpr-experiment" onClick={onExperiment} translate={run.group ? 'no' : undefined}>
                  {experiment || run.group || 'Runs without an experiment'}
                </button>
              </>
            )}
          </div>
        </div>
        <div className="xpr-details" id={`${id}-details`}>
          <div className="xpr-info">
            {progress ? (
              <div className="xpr-progress">
                <div>
                  <strong>{counts ? `${counts.done.toLocaleString(LOCALE)} of ${counts.total.toLocaleString(LOCALE)}` : `${progress.pct}%`}</strong>
                  {progress.left !== undefined && <span>{leftWords(progress.left)}</span>}
                </div>
                <Meter percent={counts ? (counts.done / counts.total) * 100 : progress.pct} height={5} color="var(--accent)" />
              </div>
            ) : (
              <>
                {!byProject && !explainsWait && status}
                {step != null && <span>{`Step ${step.toLocaleString(LOCALE)}`}</span>}
                {reason && <span>{reason}</span>}
                {error && <span translate="no">{error}</span>}
              </>
            )}
          </div>
          {metric && value != null && (
            <div className="xpr-metric" translate="no">
              {points && points.length > 1 && <Sparkline className="xpr-curve" color="var(--accent)" points={points} />}
              <span><strong>{num(value)}</strong>{metric}</span>
            </div>
          )}
          <div className="xpr-device">
            {device && <span translate={run.hf?.flavor || run.flavor ? 'no' : undefined}>{device}</span>}
            {remote && place && place !== device && <span translate="no">{place}</span>}
            {progress && !byProject && <span>{state}</span>}
          </div>
        </div>
        <button type="button" className="xpr-star" onClick={onStar} title={starLabel} aria-label={starLabel} aria-describedby={id} aria-pressed={!!run.starredAt}>
          <Star size={16} fill={run.starredAt ? 'currentColor' : 'none'} aria-hidden />
        </button>
        <ChevronRight className="xpr-chevron" size={16} aria-hidden />
      </div>
    </div>
  );
}
