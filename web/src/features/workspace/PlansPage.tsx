import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ChevronRight, Folder, FolderOpen, ListChecks, MessageSquare, MessagesSquare, RefreshCw, Workflow } from 'lucide-react';
import { isConfidential } from '@shared/confidential';
import { planCount, STATE_LABEL, type Plan, type StepState } from '@shared/plan';
import type { SpaceView } from '@shared/spaces';
import type { SessionSummary } from '@shared/types';
import { Button, Throbber } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { api, enc } from '../../lib/api';
import { useFeatureEvent } from '../../lib/featureEvents';
import { ago } from '../../lib/format';
import { go, openProject, openSession } from '../../lib/nav';
import { waitLabel } from '../children/WaitReasons';
import { usePlanUi } from '../plan/state';
import { handoffs, sessionStatus, type Handoff, type Source, type Status } from './handoffs';
import { Identity, projectStyle, StatusMark, useWorkspace, Workspace } from './parts';

function showPlan(s: SessionSummary, start = false) {
  if (start) usePlanUi.getState().start(s.key);
  else usePlanUi.getState().toggle(s.key, true);
  openSession(s.key);
}

function SessionNode({ s, relation }: { s: SessionSummary; relation?: string }) {
  const status = sessionStatus(s);
  return (
    <button type="button" className="ws-node" data-status={status} onClick={() => openSession(s.key)}>
      <span className="ws-step flex min-w-0 items-center justify-between gap-1.5">
        <Identity s={s} />
        <StatusMark status={status}>{s.workState?.kind === 'done' ? tr('Done') : undefined}</StatusMark>
      </span>
      <span className="mt-1.5 flex min-w-0 items-center gap-1.5 text-[12.5px] text-fg-2">
        <span className="min-w-0 flex-1 truncate" translate="no" title={s.title}>{s.title}</span>
        <ChevronRight size={14} className="shrink-0 text-fg-3" aria-hidden />
      </span>
      {relation && <span className="mt-1 block text-[11.5px] text-fg-3">{relation}</span>}
    </button>
  );
}

function Input({ source }: { source: Source }) {
  const { session, dependency: d } = source;
  const label = d?.kind === 'job' ? tr('Job') : d?.kind === 'peer' ? tr('Peer reply') : source.handedOff ? tr('Handoff') : session?.extra?.parent || session?.subagentOf ? tr('Subagent') : tr('Session');
  if (session && d?.kind !== 'peer') return <SessionNode s={session} relation={label} />;
  if (!d) return null;
  const state = d.condition === 'failed' ? tr('Failed') : d.condition === 'missing' ? tr('Missing dependency') : d.condition === 'stale' ? tr('Stale dependency') : d.needsPerson ? tr('Needs you') : tr('Pending');
  const status = d.condition !== 'pending' ? 'failed' : d.needsPerson ? 'needs' : 'waiting';
  const info = (
    <>
      <span className="flex flex-wrap items-center justify-between gap-1">
        <span className="text-[13px] font-semibold">{label}</span>
        <StatusMark status={status}>{state}</StatusMark>
      </span>
      <span className="mt-2 block truncate text-[12.5px] text-fg-2" translate="no" title={d.title ?? d.id}>{d.title ?? d.id}</span>
    </>
  );
  const href = d.href;
  return href ? <button type="button" className="ws-node" data-status={status} onClick={() => go(href)}>{info}</button>
    : <div className="ws-node" data-status={status}>{info}</div>;
}

/** Sources have equal height and a 12px gap. The SVG extends half a gap at either end to line up the ports. */
function Wires({ sources }: { sources: Source[] }) {
  return (
    <div className="ws-wires" aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <g>
          {sources.map(({ id, session, dependency }, i) => {
            const y = (i + 0.5) * 100 / sources.length;
            const status = dependency?.needsPerson ? 'needs' : dependency && dependency.condition !== 'pending' ? 'failed' : session ? sessionStatus(session) : 'waiting';
            return <path key={id} data-status={status} d={`M0 ${y} H16 C50 ${y} 35 50 68 50`} />;
          })}
          <path d="M68 50 H99" />
        </g>
      </svg>
      <ChevronRight size={14} />
    </div>
  );
}

function Flow({ flow, project }: { flow: Handoff; project?: SpaceView }) {
  const { lead, sources } = flow;
  const step = !isConfidential(lead.extra) && lead.step;
  const waiting = lead.workState?.kind === 'waiting-dependency' ? lead.workState : null;
  const done = sources.filter((x) => !x.dependency && x.session?.workState?.kind === 'done').length;
  const counts = !!sources.length && sources.every((x) => !x.handedOff && x.session && x.dependency?.kind !== 'peer');
  return (
    <section className="ws-flow" style={projectStyle(project)}>
      <header className="ws-flowtop flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="flex min-w-0 items-center gap-2 text-base font-semibold tracking-tight">
          <Folder size={17} className="shrink-0" style={{ color: 'var(--ws-project)' }} aria-hidden />
          {project ? <button type="button" className="truncate hover:text-accent" translate="no" onClick={() => openProject(project.id)}>{project.name}</button> : 'No project'}
        </h2>
        {counts && <span className="flex items-center gap-1.5 text-xs text-fg-3">
          <span className="ws-ring" style={{ '--done': `${100 * done / sources.length}%` } as CSSProperties} aria-hidden />
          <span>{done} of {sources.length}</span> <span>inputs ready</span>
        </span>}
        {waiting && (!counts || !!waiting.issues.length) && <span className={waiting.issues.length ? 'text-xs text-warn' : 'text-xs text-fg-3'}>{waitLabel(waiting)}</span>}
        <button type="button" className="ml-auto flex min-h-8 max-w-full min-w-0 items-center gap-1.5 rounded-lg px-2 text-xs text-fg-2 hover:bg-bg-2 hover:text-fg" onClick={() => openSession(lead.key)} aria-label={`Open session · ${lead.title}`}>
          <MessageSquare size={14} className="shrink-0" aria-hidden /><span className="truncate" translate="no">{lead.title}</span>
        </button>
      </header>
      <div className="ws-diagram" data-inputs={sources.length} data-output={!!(project || step)}>
        {!!sources.length && (
          <>
            <div className="ws-sources">{sources.map((source) => <Input key={source.id} source={source} />)}</div>
            <Wires sources={sources} />
          </>
        )}
        <SessionNode s={lead} />
        {(project || step) && <span className="ws-connector" aria-hidden><ChevronRight size={14} /></span>}
        {step ? (
          <button type="button" className="ws-output" onClick={() => showPlan(lead)}>
            <ListChecks size={18} aria-hidden />
            <span className="font-semibold text-fg">{tr(`Step ${step.n} of ${step.of}`)}</span>
            <span translate="no" className="line-clamp-2" title={step.text}>{step.text}</span>
          </button>
        ) : project && (
          <button type="button" className="ws-output" onClick={() => openProject(project.id, 'files')}>
            <FolderOpen size={18} aria-hidden />
            <span className="font-semibold text-fg">Project files</span>
          </button>
        )}
      </div>
    </section>
  );
}

const stepStatus: Record<StepState, Status> = { working: 'working', done: 'ready', needs_you: 'needs', failed: 'failed', todo: 'waiting' };

/** The index has only the current step. Read the full plan for one explicitly chosen session.
 * Unlike the conversation's folded dock, distinguish an empty plan from a request in flight or an error. */
function SelectedPlan({ s, project }: { s: SessionSummary; project?: SpaceView }) {
  const [plan, setPlan] = useState<Plan | null>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    api<{ plan: Plan | null }>(`/api/sessions/${enc(s.key)}/plan`, { signal: controller.signal })
      .then((r) => {
        if (!controller.signal.aborted) setPlan((current) => current && r.plan && current.updated > r.plan.updated ? current : r.plan);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [s.key, s.live?.status, s.step?.n, s.step?.of, s.step?.text, retry]);
  useFeatureEvent('plan', (e) => {
    if (e.key === s.key) setPlan((e.data as { plan: Plan | null }).plan);
  });
  const { done, total } = planCount(plan?.steps ?? []);
  const empty = !total && !plan?.notes.length;
  return (
    <section className="ws-flow" style={projectStyle(project)}>
      <header className="ws-flowtop flex flex-wrap items-center gap-x-3 gap-y-1">
        <ListChecks size={17} style={{ color: 'var(--ws-project)' }} aria-hidden />
        <h2 translate="no" className="min-w-0 truncate text-[15px] font-semibold">{s.title}</h2>
        {!!total && <span className="text-xs text-fg-3">{done} of {total} done</span>}
        {plan !== undefined && <Button size="sm" variant="ghost" className="ml-auto" onClick={() => showPlan(s, empty)}>{empty ? 'Add a plan' : 'Show the plan'}</Button>}
      </header>
      {failed ? <div className="flex items-center gap-2 px-4 pb-4 text-sm text-warn" role="alert">
        Couldn’t load the plan. <Button size="sm" icon={<RefreshCw size={13} />} onClick={() => setRetry(retry + 1)}>Retry</Button>
      </div> : plan === undefined ? <Throbber className="mx-auto mb-4" size={22} /> : total ? (
        <ol className="ws-plan">
          {plan?.steps.map((step, i) => (
            <li key={step.id}>
              <button type="button" className="ws-node" data-status={stepStatus[step.state]} onClick={() => showPlan(s)}>
                <span className="flex items-center justify-between gap-1">
                  <span className="text-xs text-fg-3">{tr(`Step ${i + 1}`)}</span>
                  <StatusMark status={stepStatus[step.state]}>{STATE_LABEL[step.state]}</StatusMark>
                </span>
                <span className="mt-1 block text-[13px] font-medium" translate="no">{step.text}</span>
                {step.note && <span className="mt-1 block text-xs text-fg-2" translate="no">{step.note}</span>}
              </button>
            </li>
          ))}
        </ol>
      ) : <p className="px-5 pb-4 text-[13px] text-fg-2">No steps yet.</p>}
      {!!plan?.notes.length && (
        <details className="mb-4 border-t border-line pt-3 text-[13px]">
          <summary className="cursor-pointer font-medium">Notes ({plan.notes.length})</summary>
          {plan.notes.map((note, i) => (
            <p key={i} className="mt-2 max-w-prose text-fg-2">
              <span className="mr-2 text-xs text-fg-3">{ago(note.at)}</span>
              <span translate="no" className="whitespace-pre-wrap">{note.text}</span>
            </p>
          ))}
        </details>
      )}
    </section>
  );
}

export function PlansPage() {
  const { loaded, sessions, projects } = useWorkspace();
  const [key, setKey] = useState('');
  const [limit, setLimit] = useState(12);
  const flows = useMemo(() => handoffs(sessions), [sessions]);
  const choices = sessions.filter((s) => !s.subagentOf && !s.extra?.parent && !isConfidential(s.extra));
  const selected = choices.find((s) => s.key === key);
  const count = new Set(flows.map((f) => f.lead.extra?.space).filter(Boolean)).size;
  return (
    <Workspace title={tr('Handoffs')} sub={count ? (count === 1 ? '1 project' : `${count} projects`) : null} loading={!loaded} actions={
      !!choices.length && (
        <select aria-label="Session plan" value={selected?.key ?? ''} className="ws-picker" onChange={(e) => setKey(e.target.value)}>
          <option value="">Session plan</option>
          {choices.map((s) => <option key={s.key} value={s.key} translate="no">{s.title}</option>)}
        </select>
      )
    }>
      <div className="flex flex-col gap-4">
        {selected && <SelectedPlan key={selected.key} s={selected} project={projects.get(selected.extra?.space ?? '')} />}
        {flows.slice(0, limit).map((f) => <Flow key={f.lead.key} flow={f} project={projects.get(f.lead.extra?.space ?? '')} />)}
        {flows.length > limit && <Button className="self-start" size="sm" onClick={() => setLimit(limit + 12)}>Show more</Button>}
        {!flows.length && !selected && (
          <div className="ws-empty">
            <Workflow size={27} className="text-accent" aria-hidden />
            <h2 className="text-base font-semibold tracking-tight">No handoffs yet</h2>
            <p className="max-w-[46ch] text-[13px] text-fg-2">When a session delegates work or waits for a reply, you’ll see how the sessions connect here.</p>
            {!!choices.length && <p className="text-[13px] text-fg-2">Choose a session above to see its plan or add steps.</p>}
            <Button size="sm" icon={<MessagesSquare size={15} />} onClick={() => go('/team')}>Team</Button>
          </div>
        )}
      </div>
    </Workspace>
  );
}
