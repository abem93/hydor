// One inspector for the Jobs workspace and the full-height sheet used by narrower views.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Activity, ArrowDown, ChevronDown, CircleStop, Clock, Info, Pencil, SquareArrowOutUpRight, SquareTerminal, X } from 'lucide-react';
import type { JobEntry, JobLog } from '@shared/jobs';
import { api, enc } from '../../lib/api';
import { openProject, openSession } from '../../lib/nav';
import { CopyButton } from '../../components/Markdown';
import { Meter } from '../../components/charts';
import { Button, cx, IconButton, Sheet, Throbber } from '../../components/ui';
import { fullDate, JobDot, JobIcon, JobLinks, MOVE_HINT, openJob, openWords, toneState, useKindLabel } from './JobRow';
import { TagPills } from './TagPill';
import { projectOf } from './tags';
import { endedReason, progressText, percent, queuePlace, runClock, slurmWords, startsIn, stateWords, timeLeft, tookTime, unreachableWords, waitingWords } from './words';
import './JobPanel.css';

interface JobPanelProps {
  job: JobEntry;
  now: number;
  /** The jobs it waits for, or waited for. */
  waits: JobEntry[];
  /** The waiting jobs that wait for it. */
  then: JobEntry[];
  onShow: (id: string) => void;
  onTags: () => void;
  onStop: () => void;
  /** Move it under Servers (`true`) or back to Running. */
  onMove: (server: boolean) => void;
  onClose: () => void;
  inline?: boolean;
}

function Progress({ job, now }: Pick<JobPanelProps, 'job' | 'now'>) {
  const pct = percent(job);
  const progress = progressText(job);
  const left = timeLeft(job, now);
  if (pct == null && !progress && !left) return null;
  return (
    <div className="tnum space-y-2">
      {(pct != null || left) && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          {pct != null && <span className="text-[20px] leading-tight font-semibold tracking-tight">{pct}%</span>}
          {left && (
            <span className={cx('text-[14px] font-medium', left.over ? 'text-warn' : 'text-busy')}>
              <span>{left.text}</span>
              {left.guess && <span className="ml-1 text-[12px] font-normal text-fg-3">(a guess)</span>}
            </span>
          )}
        </div>
      )}
      {pct != null && (
        <div role="progressbar" aria-label="Progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <Meter percent={pct} height={7} color="var(--busy)" />
        </div>
      )}
      {(progress || left) && (
        <div>
          {progress && <p translate="no" className="text-fg-2">{progress}</p>}
          {left && <p className="text-[12px] text-fg-3">{left.source}</p>}
        </div>
      )}
    </div>
  );
}

function Dependencies({ label, jobs, onShow }: { label: string; jobs: JobEntry[]; onShow: JobPanelProps['onShow'] }) {
  return (
    <div className="job-dependencies flex flex-wrap items-baseline gap-x-1">
      <span className="mr-1 text-fg-3">{label}</span>
      <JobLinks jobs={jobs} onShow={onShow} />
    </div>
  );
}

function Waiting({ job, waits, onShow }: Pick<JobPanelProps, 'job' | 'waits' | 'onShow'>) {
  const place = queuePlace(job);
  const waiting = waitingWords(job, waits.length);
  return (
    <div className="space-y-1 text-fg-2">
      {place && <p>{place}</p>}
      {waiting && <p>{waiting}</p>}
      {waits.length > 0 && <Dependencies label="Waits for" jobs={waits} onShow={onShow} />}
    </div>
  );
}

function Disclosure({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <details>
      <summary>
        {icon}
        <span>{label}</span>
        <ChevronDown aria-hidden size={15} className="job-chevron ml-auto text-fg-3" />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}

/** Keep the command, times and other reference information available without pushing the log down. */
function Details({ job, waits, onShow }: Pick<JobPanelProps, 'job' | 'waits' | 'onShow'>) {
  const slurm = slurmWords(job);
  const waited = job.state !== 'queued' && waits.length > 0;
  const hasFacts = slurm || job.cwd || job.queue || job.queuedAt != null || job.startedAt != null || job.endedAt != null || job.exitCode != null;
  return (
    <>
      {job.command && (
        <Disclosure icon={<SquareTerminal aria-hidden size={16} />} label="Command">
          <div className="relative rounded-lg border border-line bg-[var(--code-bg)]">
            <pre translate="no" className="py-3 pr-10 pl-3 font-mono text-[12.5px] leading-relaxed whitespace-pre-wrap text-fg-2">{job.command}</pre>
            <CopyButton text={job.command} label="Copy the command" className="absolute top-2 right-2" />
          </div>
        </Disclosure>
      )}
      {(hasFacts || waited || job.found) && (
        <Disclosure icon={<Info aria-hidden size={16} />} label="Details">
          <div className="space-y-3">
            {job.found && <p className="text-fg-2">Found running on its own: its session’s agent left it running</p>}
            {hasFacts && (
              <dl className="job-facts tnum">
                {slurm && <><dt>Where</dt><dd>{slurm}</dd></>}
                {job.cwd && <><dt>Folder</dt><dd translate="no" className="font-mono text-[12px]">{job.cwd}</dd></>}
                {job.queue && <><dt>Queue</dt><dd translate="no">{job.queue}</dd></>}
                {job.queuedAt != null && <><dt>Queued</dt><dd translate="no">{fullDate(job.queuedAt)}</dd></>}
                {job.startedAt != null && <><dt>Started</dt><dd translate="no">{fullDate(job.startedAt)}</dd></>}
                {job.endedAt != null && <><dt>Ended</dt><dd translate="no">{fullDate(job.endedAt)}</dd></>}
                {job.exitCode != null && <><dt>Exit code</dt><dd translate="no">{job.exitCode}</dd></>}
              </dl>
            )}
            {waited && <Dependencies label="Waited for" jobs={waits} onShow={onShow} />}
          </div>
        </Disclosure>
      )}
    </>
  );
}

/** Fetch once more when a job ends. Keep following live output unless the reader scrolls up. */
function Output({ job }: { job: JobEntry }) {
  const [log, setLog] = useState<JobLog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [following, setFollowing] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const running = job.state === 'running';

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer = 0;
    const load = async () => {
      if (document.visibilityState === 'hidden') {
        document.addEventListener('visibilitychange', load, { once: true, signal });
        return;
      }
      try {
        const next = await api<JobLog>(`/api/jobs/${enc(job.id)}/log`, { signal });
        if (signal.aborted) return;
        setLog(next);
        setError(null);
      } catch (e) {
        if (!signal.aborted) setError((e as Error).message);
      }
      if (!signal.aborted && running) timer = window.setTimeout(load, 3000);
    };
    void load();
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [job.id, running, attempt]);

  useLayoutEffect(() => {
    const el = box.current;
    if (el && following) el.scrollTop = el.scrollHeight;
  }, [log, following]);

  const follow = () => {
    box.current?.focus({ preventScroll: true });
    setFollowing(true);
  };
  const retry = () => {
    setError(null);
    setAttempt((n) => n + 1);
  };

  return (
    <>
      <div className="mb-2 flex min-h-7 flex-wrap items-center gap-2">
        <h3 className="text-[14px] font-semibold">Output</h3>
        {running && log && !error && <span className="text-[12px] font-medium text-busy">Live</span>}
        {log?.truncated && <span className="text-[12px] text-fg-3">latest output</span>}
        {!following && (
          <IconButton label="Go to the end" size="sm" className="ml-auto" onClick={follow}>
            <ArrowDown size={15} />
          </IconButton>
        )}
      </div>
      {error && (
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <p role="alert" className="text-warn">{error}</p>
          <Button size="sm" variant="subtle" onClick={retry}>Retry</Button>
        </div>
      )}
      {!log ? (
        !error && (
          <div role="status" className="flex items-center gap-2 text-fg-3">
            <Throbber />
            <span>Loading…</span>
          </div>
        )
      ) : !log.text.trim() ? (
        <p className="text-fg-3">{running ? 'No output yet.' : 'This job has no output to show.'}</p>
      ) : (
        <div
          ref={box}
          role="region"
          aria-label="Output"
          tabIndex={0}
          className="term-out"
          onScroll={(e) => {
            const el = e.currentTarget;
            setFollowing(el.scrollHeight - el.scrollTop - el.clientHeight < 24);
          }}
        >
          <div translate="no">{log.text}</div>
        </div>
      )}
    </>
  );
}

export function JobPanel({ job, now, waits, then, onShow, onTags, onStop, onMove, onClose, inline }: JobPanelProps) {
  const kind = useKindLabel(job);
  const state = toneState(job);
  const tone = state === 'running' ? 'text-busy' : state === 'done' ? 'text-ok' : state === 'failed' ? 'text-err' : 'text-fg-2';
  const link = openJob(job);
  const { session, tags = [] } = job;
  const project = projectOf(job);
  const live = job.state === 'running' || job.state === 'queued';
  const started = job.state !== 'queued' && job.state !== 'cancelled';
  const away = unreachableWords(job);
  const reason = endedReason(job);
  const starts = startsIn(job, now);
  const content = (
    <>
      <div className="job-status">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
          <span role="status" className={cx('job-state', tone)}>
            <JobDot state={state} />
            <span>{stateWords(job)}</span>
          </span>
          {job.state === 'running' && job.startedAt != null && (
            <span className="tnum inline-flex items-center gap-1.5 text-fg-2" title={fullDate(job.startedAt)}>
              <Clock aria-hidden size={14} />
              <span className="sr-only">Running for</span>
              <span>{runClock(now - job.startedAt)}</span>
            </span>
          )}
          {starts && job.startsAt != null && <span className="tnum text-fg-2" title={fullDate(job.startsAt)}>{starts}</span>}
          {!live && started && job.startedAt != null && job.endedAt != null && (
            <span className="tnum text-fg-2">{`took ${tookTime(job.endedAt - job.startedAt)}`}</span>
          )}
        </div>
        <IconButton label="Close" autoFocus={!inline} onClick={onClose}>
          <X size={17} />
        </IconButton>
      </div>
      <div className="space-y-4 pb-4">
        <div>
          <h2 translate="no" className="text-[19px] leading-snug font-semibold tracking-tight">{job.name}</h2>
          <div className="job-tags mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-fg-3">
            <span className="inline-flex items-center gap-1.5">
              {job.kind === 'job' && job.state === 'running' ? <Activity aria-hidden size={15} /> : <JobIcon kind={job.kind} size={15} />}
              <span>{kind}</span>
            </span>
            {tags.length ? <TagPills tags={tags} /> : <span>No tags</span>}
            <IconButton size="sm" label="Edit tags" onClick={onTags}>
              <Pencil size={13} />
            </IconButton>
          </div>
        </div>
        {away && <p className="text-warn"><span>{away.what}</span> <span>{away.why}</span></p>}
        {reason && <p className={cx('whitespace-pre-wrap', state === 'failed' ? 'text-err' : 'text-fg-2')}>{reason}</p>}
        {state === 'failed' && !reason && job.lastLine && (
          <div>
            <span className="text-[12px] text-fg-3">latest output</span>
            <p translate="no" className="font-mono text-[12.5px]">{job.lastLine}</p>
          </div>
        )}
        {job.state === 'queued' && <Waiting job={job} waits={waits} onShow={onShow} />}
        {job.state === 'running' && <Progress job={job} now={now} />}
        {(link || job.movable || (live && job.stoppable)) && (
          <div className="job-actions flex flex-wrap items-center gap-1">
            {link && (
              <Button size="sm" icon={<SquareArrowOutUpRight size={14} />} onClick={link}>
                {openWords(job)}
              </Button>
            )}
            {live && job.stoppable && (
              <Button size="sm" variant="ghost" className="job-stop" icon={<CircleStop size={15} />} onClick={onStop}>
                Stop
              </Button>
            )}
            {job.movable && (
              <Button
                size="sm"
                variant="ghost"
                title={job.kind === 'server' ? undefined : MOVE_HINT}
                onClick={() => onMove(job.kind !== 'server')}
              >
                {job.kind === 'server' ? 'Move to Running' : 'Move to Servers'}
              </Button>
            )}
          </div>
        )}
        {(session || project) && (
          <dl className="job-facts">
            {session && (
              <>
                <dt>Session</dt>
                <dd>
                  <button type="button" onClick={() => openSession(session.key)}>
                    {session.title ? <span translate="no">{session.title}</span> : <span>Session</span>}
                  </button>
                </dd>
              </>
            )}
            {project && (
              <>
                <dt>Project</dt>
                <dd><button type="button" translate="no" onClick={() => openProject(project.id)}>{project.name}</button></dd>
              </>
            )}
          </dl>
        )}
        {then.length > 0 && <Dependencies label="Then" jobs={then} onShow={onShow} />}
      </div>
      <div className="border-t border-line pt-3 pb-4">
        {!started ? (
          <p className="text-fg-3">It has not started, so it has no output yet.</p>
        ) : job.output ? (
          <Output key={job.id} job={job} />
        ) : (
          <p className="text-fg-3">This job has no output to show.</p>
        )}
      </div>
      <Details job={job} waits={waits} onShow={onShow} />
    </>
  );

  return inline ? (
    <aside aria-label="Job details" data-job-inspector data-i18n="jobs" className="job-panel">
      {content}
    </aside>
  ) : (
    <Sheet open onClose={onClose} label="Job details" width={640}>
      <div data-i18n="jobs" className="job-panel">{content}</div>
    </Sheet>
  );
}
