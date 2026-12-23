// The session's plan above its conversation (shared/plan.ts, server/plan/): folded to one line ("Plan · 3 of 7 done") and
// opened to its steps. The person adds, rewords, reorders and removes steps and sets their states; the agent hears of it
// with their next message. A goal's rounds are steps the goal keeps.
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, ChevronDown, CircleAlert, Ellipsis, History, ListChecks, Pencil, Plus, StickyNote, Target, Trash2, X } from 'lucide-react';
import { currentStep, planCount, planLine, STEP_STATES, type Plan, type PlanStep, type PlanVersion, type StepState } from '@shared/plan';
import type { SessionSummary } from '@shared/types';
import { LOCALE } from '../../i18n/locale';
import { ago } from '../../lib/format';
import { cx, IconButton, inputCls, MenuItem, Popover, useConfirm } from '../../components/ui';
import { planApi, usePlan, usePlanUi } from './state';

/** The states in words, as the dictionaries have them. */
const STATE_LABEL: Record<StepState, string> = { todo: 'To do', working: 'Working', done: 'Done', needs_you: 'Needs you', failed: 'Failed' };

/** The round mark of a state: the same circle as the to-do cards in the conversation, with a glyph for the states they lack. */
function Mark({ state }: { state: StepState }) {
  return (
    <span
      className={cx(
        'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
        state === 'done' && 'border-ok bg-ok text-bg',
        state === 'working' && 'border-busy',
        state === 'todo' && 'border-line-2',
        state === 'needs_you' && 'border-warn bg-warn/15 text-warn',
        state === 'failed' && 'border-err bg-err/15 text-err',
      )}
    >
      {state === 'done' && <Check size={10} strokeWidth={3.5} />}
      {state === 'working' && <span className="h-1.5 w-1.5 rounded-full bg-busy" />}
      {state === 'needs_you' && <CircleAlert size={10} strokeWidth={3} />}
      {state === 'failed' && <X size={10} strokeWidth={3.5} />}
    </span>
  );
}

/** A step's state: its mark, and a list of the five states over it (a native one, so a phone picks as it picks anything). */
function StateSelect({ step, onPick, disabled }: { step: PlanStep; onPick: (s: StepState) => void; disabled?: boolean }) {
  return (
    <span className="relative mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full focus-within:ring-2 focus-within:ring-accent">
      <Mark state={step.state} />
      {!disabled && (
        <select
          aria-label={`State of the step ${step.text}`}
          title={STATE_LABEL[step.state]}
          value={step.state}
          onChange={(e) => onPick(e.target.value as StepState)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        >
          {STEP_STATES.map((s) => (
            <option key={s} value={s}>
              {STATE_LABEL[s]}
            </option>
          ))}
        </select>
      )}
    </span>
  );
}

function StepRow({ k, step, plan, showOrder }: { k: string; step: PlanStep; plan: Plan; showOrder: () => void }) {
  const [menu, setMenu] = useState(false);
  const more = useRef<HTMLButtonElement>(null);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(step.text);
  const [note, setNote] = useState(false);
  const goal = step.round != null;
  const own = plan.steps.filter((x) => x.round == null);
  const at = own.findIndex((x) => x.id === step.id);
  const move = (to: number) => {
    setMenu(false);
    showOrder();
    void planApi.move(k, step.id, to).then(() => requestAnimationFrame(() => more.current?.scrollIntoView({ block: 'nearest' })));
  };
  const commit = () => {
    setEditing(false);
    const t = text.trim();
    if (t && t !== step.text) void planApi.edit(k, step.id, { text: t });
    else setText(step.text);
  };
  return (
    <li className={cx('flex items-start gap-2 rounded-lg p-1.5 focus-within:bg-bg-2/60', step.state === 'working' && 'bg-accent-soft', step.state === 'needs_you' && 'bg-warn/10', step.state === 'failed' && 'bg-err/10')}>
      <StateSelect step={step} disabled={goal} onPick={(s) => void planApi.edit(k, step.id, { state: s })} />
      <div className="min-w-0 flex-1 py-1 text-[13.5px] leading-snug [overflow-wrap:anywhere]">
        {step.state !== 'done' && step.state !== 'todo' && (
          <div className={cx('mb-0.5 text-xs font-semibold', step.state === 'working' ? 'text-accent' : step.state === 'failed' ? 'text-err' : 'text-warn')}>{STATE_LABEL[step.state]}</div>
        )}
        {editing ? (
          <input
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur();
              if (e.key === 'Escape') (setText(step.text), setEditing(false));
            }}
            className={cx(inputCls, 'h-7 px-2 text-[13.5px]')}
            aria-label="The step"
          />
        ) : (
          <button
            type="button"
            translate="no"
            disabled={goal}
            onClick={() => (setText(step.text), setEditing(true))}
            title={goal ? 'A round of the goal: the goal keeps it' : 'Click to reword'}
            className={cx('block w-full cursor-text text-left disabled:cursor-default', step.state === 'done' && 'text-fg-2', step.state === 'working' && 'font-medium')}
          >
            {step.text}
          </button>
        )}
        {(step.note || note) && !editing && (
          <div className="mt-0.5 text-[12.5px] text-fg-3">
            {note ? (
              <input
                autoFocus
                defaultValue={step.note ?? ''}
                placeholder="A note on this step"
                aria-label="A note on this step"
                onBlur={(e) => {
                  setNote(false);
                  if (e.target.value.trim() !== (step.note ?? '')) void planApi.edit(k, step.id, { note: e.target.value.trim() });
                }}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing) return;
                  if (e.key === 'Enter') e.currentTarget.blur();
                  if (e.key === 'Escape') { e.currentTarget.value = step.note ?? ''; e.currentTarget.blur(); }
                }}
                className={cx(inputCls, 'h-7 px-2 text-[12.5px]')}
              />
            ) : (
              <span translate="no">{step.note}</span>
            )}
          </div>
        )}
      </div>
      {goal ? (
        <span className="mt-0.5 flex shrink-0 items-center gap-1 text-[11.5px] text-fg-3" title="A round of the goal: the goal keeps it">
          <Target size={12} /> Goal
        </span>
      ) : (
        <>
          <IconButton ref={more} size="sm" label="More actions" aria-expanded={menu} onClick={() => setMenu(!menu)}><Ellipsis size={16} /></IconButton>
          <Popover open={menu} anchor={more} align="end" width={228} title="More actions" onClose={() => setMenu(false)}>
            <MenuItem icon={<Pencil size={14} />} onClick={() => { setMenu(false); setNote(true); }}>{step.note ? 'Edit note' : 'Add a note to this step'}</MenuItem>
            <MenuItem icon={<ArrowUp size={14} />} disabled={at <= 0} onClick={() => move(at - 1)}>Move up</MenuItem>
            <MenuItem icon={<ArrowDown size={14} />} disabled={at >= own.length - 1} onClick={() => move(at + 1)}>Move down</MenuItem>
            <MenuItem icon={<Trash2 size={14} />} danger onClick={() => { setMenu(false); void planApi.remove(k, step.id); }}>Remove this step</MenuItem>
          </Popover>
        </>
      )}
    </li>
  );
}

const when = (at: number) => new Date(at).toLocaleString(LOCALE, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const who: Record<string, string> = { you: 'You', agent: 'The agent', goal: 'The goal' };

/** The plan's earlier versions: who changed what, and a button to put one back. */
function Versions({ k, plan, anchor, onClose }: { k: string; plan: Plan; anchor: React.RefObject<HTMLElement | null>; onClose: () => void }) {
  const [list, setList] = useState<Omit<PlanVersion, 'steps' | 'notes'>[] | null>(null);
  useEffect(() => {
    let live = true;
    planApi
      .versions(k)
      .then((v) => live && setList(v))
      .catch(() => live && setList([]));
    return () => {
      live = false;
    };
  }, [k, plan.version]);
  return (
    <Popover anchor={anchor} open onClose={onClose} width={360} title="Earlier versions" align="end">
      <div className="max-h-[320px] overflow-y-auto p-1">
        {list == null ? (
          <div className="px-3 py-3 text-[13px] text-fg-3">Loading…</div>
        ) : (
          list.map((v) => (
            <div key={v.version} className="flex items-start gap-2 rounded-lg px-2.5 py-2 text-[13px] hover:bg-bg-2">
              <div className="min-w-0 flex-1">
                <div translate="no" className="leading-snug">
                  {v.summary}
                </div>
                <div className="mt-0.5 text-[11.5px] text-fg-3">
                  {who[v.by]} · {when(v.at)}
                </div>
              </div>
              {v.version === plan.version ? (
                <span className="mt-0.5 shrink-0 text-[11.5px] text-fg-3">Now</span>
              ) : (
                <button
                  type="button"
                  className="mt-0.5 shrink-0 text-[12px] font-medium text-accent hover:underline"
                  onClick={async () => {
                    await planApi.restore(k, v.version);
                    onClose();
                  }}
                >
                  Go back to it
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </Popover>
  );
}

export function PlanDock({ s }: { s: SessionSummary }) {
  const k = s.key;
  const plan = usePlan(k, s.live?.status);
  const open = usePlanUi((x) => !!x.open[k]);
  const starting = usePlanUi((x) => !!x.starting[k]);
  const toggle = usePlanUi((x) => x.toggle);
  const done = usePlanUi((x) => x.done);
  const [draft, setDraft] = useState('');
  const [adding, setAdding] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [notes, setNotes] = useState(false);
  const [versions, setVersions] = useState(false);
  const versionsBtn = useRef<HTMLButtonElement>(null);
  const addRef = useRef<HTMLInputElement>(null);
  const [confirm, confirmNode] = useConfirm();
  const has = !!plan && (plan.steps.length > 0 || plan.notes.length > 0);
  useEffect(() => {
    if (open && starting) addRef.current?.focus();
  }, [open, starting]);
  if (!has && !starting) return null;
  const steps = plan?.steps ?? [];
  const { done: n, total } = planCount(steps);
  const now = currentStep(steps) ?? steps.find((x) => x.state === 'failed');
  // Reordering always uses the original full list. The shorter view puts active work before the queue.
  const visible = completed ? steps : [
    ...steps.filter((x) => x.state !== 'todo' && x.state !== 'done'),
    ...steps.filter((x) => x.state === 'todo'),
  ];
  const add = async () => {
    const t = draft.trim();
    if (!t || adding) return;
    setAdding(true);
    const saved = await planApi.add(k, t);
    setAdding(false);
    if (saved) {
      setDraft((value) => value === draft ? '' : value);
      done(k);
    }
    addRef.current?.focus();
  };
  return (
    <div data-tip="plan" className="mx-3 mt-2 shrink-0 sm:mx-auto sm:w-[calc(100%-48px)] sm:max-w-[800px]">
      <div className="rounded-xl border border-line bg-bg-1 text-[13px]">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => { toggle(k); setCompleted(false); setNotes(false); }}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-1.5 text-left hover:bg-bg-2/50"
        >
          <ListChecks size={14} className="shrink-0 text-fg-3" />
          <span className="shrink-0 font-medium text-fg-2">{planLine(steps)}</span>
          {total > 0 && (
            <span className={cx('h-1.5 overflow-hidden rounded-full bg-bg-3', open ? 'mx-1 flex-1' : 'w-12 shrink-0 max-sm:hidden')} aria-hidden>
              <span className="block h-full rounded-full bg-ok transition-[width] duration-500" style={{ width: `${(n / total) * 100}%` }} />
            </span>
          )}
          {!open && now && (
            <span translate="no" className="min-w-0 flex-1 truncate text-fg-3">
              · {now.text}
            </span>
          )}
          {open && plan && plan.updated > 0 && <span className="text-xs text-fg-3 max-sm:hidden">Changed {ago(plan.updated)}</span>}
          {plan?.unseen && !open && <span className="shrink-0 text-[11.5px] text-warn max-sm:hidden">Your changes reach the agent with your next message</span>}
          <ChevronDown size={14} className={cx('shrink-0 text-fg-3 transition-transform', open && 'rotate-180')} />
        </button>
        {open && (
          <div className="anim-expand border-t border-line px-2 pt-1.5 pb-2">
            <div className="max-h-[min(35dvh,340px)] overflow-y-auto overscroll-contain">
              {plan && (n > 0 || plan.notes.length > 0) && (
                <div className="sticky top-0 z-[1] flex flex-wrap items-center gap-x-2 bg-bg-1 pb-1 text-xs text-fg-3">
                  {n > 0 && (
                    <button type="button" aria-expanded={completed} onClick={() => setCompleted(!completed)} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-bg-2 hover:text-fg">
                      <Check className="text-ok" size={14} /><span>Completed</span><span className="tnum">{n}</span><ChevronDown size={13} className={cx(completed && 'rotate-180')} />
                    </button>
                  )}
                  {plan.notes.length > 0 && (
                    <button type="button" aria-expanded={notes} onClick={() => setNotes(!notes)} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-bg-2 hover:text-fg">
                      <StickyNote size={13} /><span>Notes</span><span className="tnum">{plan.notes.length}</span><ChevronDown size={13} className={cx(notes && 'rotate-180')} />
                    </button>
                  )}
                </div>
              )}
              {notes && plan && [...plan.notes].reverse().map((x, i) => (
                <div key={x.at + '-' + i} className="mx-2 mb-2 border-l-2 border-line-2 px-3 py-1 text-[13px]">
                  <div className="mb-0.5 text-xs text-fg-3">{who[x.by]} · {when(x.at)}</div>
                  <div translate="no" className="whitespace-pre-wrap [overflow-wrap:anywhere]">{x.text}</div>
                </div>
              ))}
              {plan && visible.length > 0 && (
                <ul className="space-y-0.5">
                  {visible.map((x) => <StepRow key={x.id} k={k} step={x} plan={plan} showOrder={() => setCompleted(true)} />)}
                </ul>
              )}
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 px-1">
              <input
                ref={addRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.nativeEvent.isComposing && void add()}
                placeholder={steps.length ? 'Add a step' : 'Add the first step of the plan'}
                aria-label="Add a step"
                className={cx(inputCls, 'h-8 min-w-0 flex-1 text-[13.5px]')}
              />
              <IconButton label="Add a step" size="sm" disabled={adding || !draft.trim()} onClick={() => void add()}>
                <Plus size={15} />
              </IconButton>
              {has && (
                <>
                  <IconButton ref={versionsBtn} label="Earlier versions" size="sm" active={versions} onClick={() => setVersions((v) => !v)}>
                    <History size={14} />
                  </IconButton>
                  <IconButton
                    label="Clear the plan"
                    size="sm"
                    onClick={async () => {
                      if (await confirm({ title: 'Clear the plan?', body: 'Its steps, notes and earlier versions are removed. The agent’s own to-do list in the conversation stays.', confirm: 'Clear', danger: true })) void planApi.clear(k);
                    }}
                  >
                    <Trash2 size={14} />
                  </IconButton>
                </>
              )}
            </div>
            {plan?.unseen && <div className="mt-1.5 px-2 text-[12px] text-warn">Your changes reach the agent with your next message.</div>}
          </div>
        )}
        {versions && plan && <Versions k={k} plan={plan} anchor={versionsBtn} onClose={() => setVersions(false)} />}
      </div>
      {confirmNode}
    </div>
  );
}
