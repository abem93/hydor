// One run's page: where it stands (live), its result as a card or table, the agent's reply, what was
// asked, the follow-ups that refined it and a box for the next one, and a link to the full session.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUp, Check, ChevronRight, MessageSquareText, RefreshCw, RotateCcw, Square, Trash2 } from 'lucide-react';
import { inputsLine, isActive } from '@shared/apps';
import { del, enc, post } from '../../lib/api';
import { ago } from '../../lib/format';
import { go, openSession } from '../../lib/nav';
import { toast, toastError } from '../../lib/store';
import { Markdown } from '../../components/Markdown';
import { Button, cx, Empty, IconButton, Throbber, useConfirm } from '../../components/ui';
import { PageHeader } from '../layout/PageHeader';
import { useSessionShow } from '../session/show';
import { appPath, runPath, SOURCE_LABEL, useRunDetail, type RunDetail } from './api';
import { AppIcon } from './AppIcon';
import { RunsWith } from './AppPage';
import { AskBox, FollowUps } from './FollowUps';
import { AppForm, formErrors, initialValues, type FormValues } from './Form';
import { RunBody } from './Result';
import { RunSteps } from './Steps';
import { AppView, type ViewCan } from './View';

function Asked({ d }: { d: RunDetail }) {
  const [open, setOpen] = useState(false);
  const fields = d.recipe.fields.filter((f) => (d.run.inputs[f.id] ?? '').trim());
  if (!fields.length) return null;
  return (
    <section className="rounded-2xl border border-line bg-panel px-4 pt-3 pb-3">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 text-left">
        <ChevronRight size={15} className={cx('shrink-0 text-fg-3 transition-transform', open && 'rotate-90')} />
        <h3 className="flex-1 text-[13.5px] font-semibold">What was asked</h3>
      </button>
      {open && (
        <dl className="mt-2 space-y-2">
          {fields.map((f) => (
            <div key={f.id}>
              <dt className="text-[12px] text-fg-3">{f.label}</dt>
              <dd translate="no" className="text-[13.5px] break-words whitespace-pre-wrap">{f.type === 'file' ? d.run.inputs[f.id].split('/').pop() : f.type === 'project' && d.run.project ? d.run.project.name : d.run.inputs[f.id]}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

/** An Ask a person step waiting: its question, and yes or no or its form, answered here (the run goes on). */
type QuestionProps = { runId: string; q: NonNullable<RunDetail['question']>; onAnswered?: () => void };

export function AnswerCard(props: QuestionProps) {
  return <Question key={`${props.runId}:${props.q.step}:${props.q.since}`} {...props} />;
}

function Question({ runId, q, onAnswered }: QuestionProps) {
  const [values, setValues] = useState<FormValues>(() => initialValues(q.fields ?? []));
  const sending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [answered, setAnswered] = useState(false);
  const send = async (body: Record<string, unknown>) => {
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    try {
      await post(`/api/apps/runs/${enc(runId)}/answer`, { step: q.step, ...body });
      setAnswered(true);
      onAnswered?.();
    } catch (e) {
      sending.current = false;
      setBusy(false);
      toastError(e);
    }
  };
  if (answered) return <div role="status" className="flex items-center gap-2 text-[13px] text-ok"><Check size={15} /> Answer sent</div>;
  return (
    <section className="rounded-2xl border border-warn/40 bg-warn/5 px-4 py-3">
      <div className="text-[12px] font-medium text-warn">Needs your answer</div>
      {/* Its values come in as Markdown (a table of rows, a list of lines), so it is read as such; a header's
          first letter in capitals, as a table of a step's rows is headed by its fields' ids ("product"); a table
          as wide as the card, its text wrapped in it, so the form under it stays near. */}
      <div translate="no">
        <Markdown text={q.question} breaks className="mt-1 text-[14px] leading-relaxed md-fit [&_th_.md-cell]:first-letter:uppercase" />
      </div>
      {q.fields ? (
        <div className="mt-3 space-y-3">
          <AppForm fields={q.fields} values={values} files={{}} onChange={(k, v) => setValues((x) => ({ ...x, [k]: v }))} onFile={() => {}} />
          <Button
            variant="primary"
            disabled={busy}
            onClick={() => {
              const errs = formErrors(q.fields!, values, {});
              if (Object.keys(errs).length) return toast(Object.values(errs)[0], 'error');
              void send({ values });
            }}
          >
            Send the answer
          </Button>
        </div>
      ) : (
        <div className="mt-3 flex gap-2">
          <Button variant="primary" disabled={busy} onClick={() => void send({ yes: true })}>
            Yes
          </Button>
          <Button variant="secondary" disabled={busy} onClick={() => void send({ yes: false })}>
            No
          </Button>
        </div>
      )}
    </section>
  );
}

/** What a run's view may ask of its app, on its owner's pages: everything that fits the run (a ready-made app's records too: an earlier Paper radar's Save). */
export function viewCan(d: RunDetail): ViewCan[] {
  const r = d.run;
  // What it keeps: an app of yours, or a ready-made one (the records of its own, as an Annotation workbench's items).
  const own = r.app !== 'test';
  return [
    'keep',
    'run',
    ...(r.source !== 'test' ? (['again', 'start', 'experiments'] as const) : []),
    ...(own ? (['data'] as const) : []),
    // Its agent takes follow-ups (a finished run with steps starts its session for them with the first).
    ...(canAsk(d) ? (['ask'] as const) : []),
  ];
}

/** Whether the run takes a follow-up now: one with a session, or a finished run with steps (its first starts one). */
export const canAsk = (d: RunDetail) => !d.noAsks && (!!d.run.key || !!d.recipe.steps);

function showConversation(key: string) {
  useSessionShow.getState().show(key, 'conversation');
  openSession(key);
}

/** Visible even while scrolled to a follow-up. A retry only fetches the run, never repeats it. */
export function RunLoadError({ error, retrying, retry, initial, children }: { error: string; retrying: boolean; retry: () => void; initial?: boolean; children?: ReactNode }) {
  const action = (
    <Button size="sm" disabled={retrying} onClick={retry} icon={retrying ? <Throbber /> : <RefreshCw size={14} />}>
      Retry
    </Button>
  );
  if (initial) return (
    <Empty title="This run could not be opened">
      <div role="alert" className="[overflow-wrap:anywhere]">{error}</div>
      <div className="mt-3 flex flex-wrap justify-center gap-2">{action}{children}</div>
    </Empty>
  );
  return (
    <div className="max-h-[25vh] shrink-0 overflow-y-auto border-b border-warn/30 bg-warn/5">
      <div className="mx-auto flex max-w-[860px] items-center gap-3 px-3 py-2 text-[13px] sm:px-6">
        <div role="alert" className="min-w-0 flex-1 [overflow-wrap:anywhere]">
          <span className="font-medium text-warn">Couldn’t refresh this run.</span>{' '}
          <span className="text-fg-2">{error}</span>
        </div>
        {action}
      </div>
    </div>
  );
}

/** Scroll to new follow-ups only after they actually appear, whether sent here or in the session. */
export function useFollowUpScroll(d: RunDetail | null) {
  const scroller = useRef<HTMLDivElement>(null);
  const seen = useRef<{ id?: string; count: number }>({ count: 0 });
  const count = d ? d.asks.length + d.queued.length : 0;
  const id = d?.run.id;
  useEffect(() => {
    const previous = seen.current;
    seen.current = { id, count };
    if (previous.id !== id || count <= previous.count) return;
    const frame = requestAnimationFrame(() => scroller.current?.scrollTo({ top: scroller.current.scrollHeight }));
    return () => cancelAnimationFrame(frame);
  }, [id, count]);
  return scroller;
}

/** A run as its person sees it, on its page and in its session: the result, what was asked, the follow-ups. */
export function RunView({ d, statusExtra, onAsked, attention }: { d: RunDetail; statusExtra?: ReactNode; onAsked?: () => void; attention?: ReactNode }) {
  const r = d.run;
  const top = useRef<HTMLDivElement>(null);
  const restarting = useRef(false);
  const [restartingStep, setRestartingStep] = useState(false);
  const again = d.slug || r.app.startsWith('tpl:') ? `${appPath(r.app)}?again=${enc(r.id)}` : null;
  const failed = r.status === 'failed' || r.status === 'stopped';
  const hasFollowUps = d.asks.length > 0 || d.queued.length > 0;
  const restart = async (step: string) => {
    if (restarting.current) return;
    restarting.current = true;
    setRestartingStep(true);
    try {
      const x = await post<{ run: { id: string } }>(`/api/apps/runs/${enc(r.id)}/again`, { from: step });
      if (top.current) go(runPath(x.run.id));
    } catch (e) {
      toastError(e);
    } finally {
      restarting.current = false;
      setRestartingStep(false);
    }
  };
  const waitingSession = r.status === 'waiting' && !d.question && !d.progress.paused?.length
    ? d.steps?.find((s) => s.status === 'waiting' && s.session)?.session ?? r.key
    : undefined;
  return (
    <>
      <div ref={top} className="min-w-0">
        <RunBody
          assets={d.recipe.assets}
          run={r}
          progress={d.progress}
          answer={d.recipe.answer}
          name={d.recipe.name}
          statusExtra={statusExtra}
          attention={
            <>
              {d.question && <AnswerCard runId={r.id} q={d.question} onAnswered={onAsked} />}
              {attention}
              {waitingSession && !attention && (
                <Button size="sm" variant="primary" icon={<MessageSquareText size={14} />} onClick={() => showConversation(waitingSession)}>
                  Open the session
                </Button>
              )}
              {failed && again && (
                <Button variant="primary" className="max-w-full !whitespace-normal" icon={<RotateCcw size={14} />} onClick={() => go(again)}>
                  Run again with these answers
                </Button>
              )}
            </>
          }
          reply={d.asks.length ? (d.first ?? '') : undefined}
          followUp={d.asks.at(-1) && { updated: d.asks.at(-1)!.updated && d.recipe.answer.length > 0 }}
          view={
            d.recipe.ui ? (
              <AppView ui={d.recipe.ui} name={d.recipe.name} appId={r.app} run={r} answer={d.recipe.answer} view={d.view} can={viewCan(d)} translate={r.app.startsWith('tpl:')} onAsked={onAsked} assets={d.recipe.assets} />
            ) : undefined
          }
        />
      </div>
      {d.steps && (
        <RunSteps
          steps={d.steps}
          misses={r.misses}
          onAgain={!restartingStep && !isActive(r.status) && r.source !== 'public' && r.source !== 'step' && r.source !== 'app' ? restart : undefined}
        />
      )}
      {restartingStep && <div role="status" className="flex items-center gap-2 text-[13px] text-fg-2"><Throbber /> Starting…</div>}
      <Asked d={d} />
      <FollowUps d={d} />
      {((r.status === 'done' && again) || hasFollowUps) && (
        <div className="flex flex-wrap justify-center gap-2">
          {hasFollowUps && (
            <Button variant="ghost" icon={<ArrowUp size={14} />} onClick={() => top.current?.scrollIntoView({ block: 'start' })}>
              Back to result
            </Button>
          )}
          {r.status === 'done' && again && (
            <Button variant="ghost" className="max-w-full !whitespace-normal" icon={<RotateCcw size={14} />} onClick={() => go(again)}>
              Run again with these answers
            </Button>
          )}
        </div>
      )}
    </>
  );
}

export function RunPage({ id }: { id: string }) {
  const { d, err, load, retrying } = useRunDetail(id);
  const [ask, confirmNode] = useConfirm();
  const [stopping, setStopping] = useState(false);
  const scroller = useFollowUpScroll(d);
  const r = d?.run;
  const active = r && isActive(r.status);
  const back = d && (d.slug || d.run.app.startsWith('tpl:')) ? appPath(d.run.app) : '/apps';
  const summary = d && inputsLine(d.recipe.fields, d.run.inputs, 70, d.run.project);
  const stop = async () => {
    if (stopping) return;
    setStopping(true);
    try {
      await post(`/api/apps/runs/${enc(id)}/stop`);
      await load();
    } catch (e) {
      toastError(e);
    } finally {
      setStopping(false);
    }
  };
  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-col">
      <PageHeader
        back={{ label: 'Back to the app', onClick: () => go(back) }}
        title={
          <span className="flex min-w-0 items-center gap-2.5">
            {d && <AppIcon icon={d.recipe.icon} color={d.recipe.color} size={26} />}
            <span className="truncate" translate={!r || r.app.startsWith('tpl:') ? undefined : 'no'}>{d?.recipe.name ?? 'Run'}</span>
          </span>
        }
        sub={
          r ? (
            <span className="flex min-w-0 items-center gap-1.5">
              {summary && (
                <>
                  <span className="truncate text-fg-2" translate="no">{summary}</span>
                  <span className="shrink-0 max-sm:hidden">·</span>
                </>
              )}
              <span className={cx('truncate', summary && 'max-sm:hidden')}>{`${SOURCE_LABEL[r.source]}${r.row ? ` ${r.row}` : ''} · started ${ago(r.createdAt)}`}</span>
              {(r.person || r.flow) && (
                <>
                  <span className="shrink-0">·</span>
                  <span className="truncate text-fg-2" translate="no">
                    {[r.flow, r.person && `${r.person.name} (${r.person.role})`].filter(Boolean).join(' · ')}
                  </span>
                </>
              )}
            </span>
          ) : undefined
        }
        actions={
          r && (
            <>
              {r.key && (
                <Button size="sm" aria-label="Open the session" className="max-sm:!px-2" icon={<MessageSquareText size={15} />} onClick={() => showConversation(r.key!)}>
                  <span className="max-sm:hidden">Open the session</span>
                </Button>
              )}
              {!active && back !== '/apps' && r.source !== 'public' && (
                <Button size="sm" variant="ghost" aria-label="Run again" className="max-sm:!px-2" icon={<RotateCcw size={15} />} onClick={() => go(`${back}?again=${enc(r.id)}`)}>
                  <span className="max-sm:hidden">Run again</span>
                </Button>
              )}
              {active ? (
                <Button size="sm" variant="ghost" disabled={stopping} icon={stopping ? <Throbber /> : <Square size={12} />} onClick={stop}>
                  Stop
                </Button>
              ) : (
                <IconButton
                  label="Remove from the list"
                  onClick={async () => {
                    if (!(await ask({ title: 'Remove this run?', body: 'It leaves the app’s list of runs. The session stays.', confirm: 'Remove', danger: true }))) return;
                    del(`/api/apps/runs/${enc(id)}`).then(() => go(back), toastError);
                  }}
                >
                  <Trash2 size={15} />
                </IconButton>
              )}
            </>
          )
        }
      />
      {err && d && <RunLoadError error={err} retrying={retrying} retry={load} />}
      <div ref={scroller} className="min-h-0 w-full min-w-0 flex-1 overflow-y-auto overscroll-contain">
        {d ? (
          <div className="mx-auto w-full min-w-0 max-w-[860px] space-y-3 px-3 pt-2 pb-5 [overflow-wrap:anywhere] sm:px-6 sm:pt-3">
            <RunView
              key={id}
              d={d}
              onAsked={load}
              statusExtra={d.steps ? undefined : (
                <span className="inline-flex min-w-0 max-w-[45%] max-sm:hidden">
                  <RunsWith agent={d.recipe.agent} acpAgent={d.recipe.acpAgent} model={d.recipe.model} tier={d.recipe.tier} />
                </span>
              )}
            />
            {d.noAsks && <p className="pt-1 text-center text-[12.5px] text-fg-3">{d.noAsks}</p>}
          </div>
        ) : err ? (
          <RunLoadError error={err} retrying={retrying} retry={load} initial />
        ) : (
          <div className="flex justify-center py-20 text-fg-3">
            <Throbber size={28} />
          </div>
        )}
      </div>
      {d && canAsk(d) && <AskBox key={id} d={d} onSent={load} />}
      {confirmNode}
    </div>
  );
}
