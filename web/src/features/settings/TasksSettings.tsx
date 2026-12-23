// Scheduled tasks: agent work that starts by itself: at a time of day (in your time zone), every so
// often, once, by a cron expression, when a webhook calls, or when a watcher sees a change. Each run
// starts a new session (or posts into one you pick) with the task's prompt, and the task's history
// keeps how each run went. Examples start common ones from a short form.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useSearch } from 'wouter';
import { CalendarClock, CalendarDays, ChevronDown, Copy, CopyPlus, Eye, FlaskConical, LayoutDashboard, ListChecks, MailX, MessageSquare, MonitorUp, MoreHorizontal, Pencil, Play, Plus, Trash2, Webhook } from 'lucide-react';
import { scheduleText, webhookSubjectField, type ScheduledTask, type TaskApp, type TaskDraft, type TaskRun, type TaskSchedule } from '@shared/automations';
import { isConfidential } from '@shared/confidential';
import { hookHelp } from '@shared/engineering';
import { AUTO_MODEL } from '@shared/tiers';
import type { AppDef } from '@shared/apps';
import type { Agent } from '@shared/types';
import { api, del, enc, post } from '../../lib/api';
import { basename, timeAgo, untilText } from '../../lib/format';
import { go, openSession } from '../../lib/nav';
import { toast, toastError, useApp, useSessions } from '../../lib/store';
import { AgentIcon } from '../../components/AgentIcon';
import { EffortPicker, ModelPicker, ModePicker, useCatalog } from '../../components/AgentPickers';
import { FolderChip } from '../../components/FolderPicker';
import { Badge, Button, cx, Dialog, Throbber, IconButton, inputCls, MenuItem, MenuSep, Popover, Segmented, SettingLayout, Switch, useConfirm } from '../../components/ui';
import { RefreshIcon } from '../../components/RefreshIcon';
import { FeatureStartOptions } from '../registry';
import { autoOfferedFor, useAutoModel } from '../assistants/autoModel';
import { AgentPicker } from '../home/AgentPicker';
import { ProjectSelect } from '../apps/Form';
import { History } from '../automations/History';
import { openMoveDialog } from '../automations/MoveHost';
import { useMoveTargets } from '../automations/moveTargets';
import { HookOptions } from '../automations/HookOptions';
import { boxCls, browserZone, localTime, OutcomeBadge, RunDots } from '../automations/parts';
import { defaultMode, lastAgent, TemplateGallery } from '../automations/Templates';
import { blankWatch, WatchForm } from '../automations/WatchForm';
import { LOCALE } from '../../i18n/locale';
import { trWith } from '../../i18n/runtime';
import { EmptyRow, Group, Notice, Row, SectionActions, Stack } from './kit';
import { ScheduleTiming, timingError, toLocalInput, useSchedulePreview } from './ScheduleTiming';
import { WouldHaveSent } from '../outbox/WouldHaveSent';

export { scheduleText };

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const hookUrl = (t: ScheduledTask) => (t.hookPath ? `${location.origin}${t.hookPath}` : '');

/** What a task can be saved from: the task's own fields, nothing it only reports. */
export function draftOf(t: ScheduledTask): TaskDraft {
  const { name, prompt, schedule, agent, acpAgent, cwd, model, effort, mode, target, extra, failLimit, app } = t;
  return { name, prompt, schedule, agent, acpAgent, cwd, model, effort, mode, target, extra, failLimit, app };
}

/** Where a board card's refreshes are changed: the board, with that card's settings open. */
const boardCardPath = (b: NonNullable<ScheduledTask['board']>) => `/pages/${enc(b.page)}?card=${enc(b.card)}`;

/**
 * A board card's refreshes ("Shop · Sales by day: refresh"): they read as the board's, and are changed on its card (Keep
 * it up to date…), not in the task form, which would part them from the card's settings. Its switch pauses them.
 */
function BoardTaskRow({ t, onChanged, flush }: { t: ScheduledTask; onChanged: () => void; flush?: boolean }) {
  const b = t.board!;
  const [busy, setBusy] = useState(false);
  return (
    <Row
      className={flush ? 'px-0!' : undefined}
      icon={<LayoutDashboard size={16} />}
      label={
        <span translate="no" className="truncate">
          {t.name}
        </span>
      }
      hint={
        <>
          {scheduleText(t.schedule, undefined, LOCALE)} · <span>a board card’s refresh</span>
          {t.enabled && t.nextAt ? ` · next ${untilText(t.nextAt)}` : ''}
        </>
      }
      control={
        <>
          <Switch on={t.enabled} label={t.enabled ? 'Pause' : 'Turn on'} onChange={(on) => post(`/api/automations/tasks/${enc(t.id)}/enabled`, { on }).then(onChanged).catch(toastError)} />
          <IconButton
            label="Refresh now"
            size="sm"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await post(`/api/boards/${enc(b.page)}/cards/${enc(b.card)}/refresh`, {});
                toast(`Refreshing ${b.cardTitle}`, 'ok');
              } catch (e) {
                toastError(e);
              } finally {
                setBusy(false);
                onChanged();
              }
            }}
          >
            {busy ? <Throbber /> : <Play size={14} />}
          </IconButton>
          <Button size="sm" variant="ghost" icon={<LayoutDashboard size={13} />} title="Change it on its board" onClick={() => go(boardCardPath(b))}>
            Open the board
          </Button>
        </>
      }
    >
      {t.pausedReason && !t.enabled ? (
        <Notice tone="warn" className="px-2.5 py-1.5">
          <span className="text-[12px]">{t.pausedReason}</span>
        </Notice>
      ) : null}
    </Row>
  );
}

/**
 * A message set to send later from a session's message box (Send later): its words, its session and when. It is changed in its
 * session, above the message box; here it can be found, sent now, paused or removed.
 */
function MessageTaskRow({ t, onChanged, flush }: { t: ScheduledTask; onChanged: () => void; flush?: boolean }) {
  const session = useSessions((x) => (t.target ? x.byKey[t.target] : undefined));
  const [menu, setMenu] = useState(false);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [confirm, confirmNode] = useConfirm();
  return (
    <Row
      className={flush ? 'px-0!' : undefined}
      icon={<MessageSquare size={16} />}
      label={
        <span className="flex min-w-0 items-center gap-2">
          <Badge tone="info">Message</Badge>
          <span translate="no" className="truncate">
            {t.prompt}
          </span>
        </span>
      }
      hint={
        <>
          {scheduleText(t.schedule, undefined, LOCALE)} · {session ? <span>into <span translate="no">{session.title}</span></span> : <span>into a session that is gone</span>}
          {t.until ? <span> · until {new Date(t.until).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' })}</span> : null}
          {t.enabled && t.nextAt ? <span> · next {untilText(t.nextAt)}</span> : null}
        </>
      }
      control={
        <>
          <Switch on={t.enabled} label={t.enabled ? 'Pause' : 'Turn on'} onChange={(on) => post('/api/tasks', { ...t, enabled: on }).then(onChanged).catch(toastError)} />
          <IconButton ref={setAnchor} label="Task menu" size="sm" onClick={() => setMenu((m) => !m)}>
            <MoreHorizontal size={16} />
          </IconButton>
          <Popover anchor={{ current: anchor }} open={menu} onClose={() => setMenu(false)} align="end" width={240}>
            <MenuItem
              icon={<Play size={14} />}
              onClick={async () => {
                setMenu(false);
                try {
                  await post(`/api/sessions/${enc(t.target!)}/scheduled/${enc(t.id)}/send`);
                  toast('Sent', 'ok');
                } catch (e) {
                  toastError(e);
                } finally {
                  onChanged();
                }
              }}
            >
              Send now
            </MenuItem>
            {session && (
              <MenuItem icon={<MessageSquare size={14} />} onClick={() => (setMenu(false), openSession(t.target!))}>
                Open the session
              </MenuItem>
            )}
            <MenuSep />
            <MenuItem
              danger
              icon={<Trash2 size={14} />}
              onClick={async () => {
                setMenu(false);
                if (!(await confirm({ title: 'Cancel this message?', body: 'It is not sent.', confirm: 'Cancel it', danger: true }))) return;
                del(`/api/tasks/${enc(t.id)}`).then(onChanged, toastError);
              }}
            >
              Cancel it
            </MenuItem>
          </Popover>
          {confirmNode}
        </>
      }
    >
      {t.pausedReason && !t.enabled ? (
        <Notice tone="warn" className="px-2.5 py-1.5">
          <span className="text-[12px]">{t.pausedReason}</span>
        </Notice>
      ) : null}
    </Row>
  );
}

export function TaskRow({ t, onEdit, onDuplicate, onChanged, flush }: { t: ScheduledTask; onEdit: () => void; onDuplicate: () => void; onChanged: () => void; flush?: boolean }) {
  if (t.board) return <BoardTaskRow t={t} onChanged={onChanged} flush={flush} />;
  if (t.kind === 'message' && t.target) return <MessageTaskRow t={t} onChanged={onChanged} flush={flush} />;
  return <PlainTaskRow t={t} onEdit={onEdit} onDuplicate={onDuplicate} onChanged={onChanged} flush={flush} />;
}

function PlainTaskRow({ t, onEdit, onDuplicate, onChanged, flush }: { t: ScheduledTask; onEdit: () => void; onDuplicate: () => void; onChanged: () => void; flush?: boolean }) {
  const home = useApp((s) => s.boot?.home);
  const acpName = useApp((s) => (t.agent === 'acp' ? s.boot?.acpAgents?.find((a) => a.id === t.acpAgent)?.name : undefined));
  const [menu, setMenu] = useState(false);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [confirm, confirmNode] = useConfirm();
  const [running, setRunning] = useState(false);
  const [history, setHistory] = useState(false);
  // Another machine it could run on (a schedule that posts into a conversation here stays here).
  const canMove = useMoveTargets().length > 0 && !t.target;
  const failed = t.lastStatus && t.lastStatus !== 'ok';
  const Icon = t.schedule.kind === 'webhook' ? Webhook : t.schedule.kind === 'watch' ? Eye : CalendarClock;
  const hasMore = !!(t.schedule.kind === 'watch' && t.check) || !!(t.pausedReason && !t.enabled) || !!(t.lastAt || t.recent?.length) || !!(t.schedule.kind === 'webhook' && t.hookPath) || history;
  return (
    <Row
      className={flush ? 'px-0!' : undefined}
      icon={<Icon size={16} />}
      label={
        <span className="flex min-w-0 items-center gap-2">
          <span translate="no" className="truncate">
            {t.name}
          </span>
          {!t.app && <AgentIcon agent={t.agent} name={acpName} size={13} />}
        </span>
      }
      hint={
        <>
          {scheduleText(t.schedule, undefined, LOCALE)} ·{' '}
          {t.app ? (
            <>
              runs <span translate="no">{t.appName ?? 'an app that is gone'}</span>
            </>
          ) : t.target ? (
            'posts into a session'
          ) : (
            <>
              new session in <span translate="no">{t.cwd === home ? '~' : basename(t.cwd)}</span>
            </>
          )}
          {t.enabled && t.nextAt ? ` · next ${untilText(t.nextAt)}` : ''}
        </>
      }
      control={
        <>
          <Switch
            on={t.enabled}
            label={t.enabled ? 'Pause' : 'Turn on'}
            onChange={(on) =>
              post('/api/tasks', { ...t, enabled: on })
                .then(onChanged)
                .catch(toastError)
            }
          />
          <IconButton ref={setAnchor} label="Task menu" size="sm" onClick={() => setMenu((m) => !m)}>
            {running ? <Throbber /> : <MoreHorizontal size={16} />}
          </IconButton>
          <Popover anchor={{ current: anchor }} open={menu} onClose={() => setMenu(false)} align="end" width={240}>
            <MenuItem
              icon={<Play size={14} />}
              onClick={async () => {
                setMenu(false);
                setRunning(true);
                try {
                  const r = await post<{ key?: string }>(`/api/tasks/${enc(t.id)}/run`);
                  toast(`Started ${t.name}`, 'ok');
                  if (r.key) openSession(r.key);
                } catch (e) {
                  toastError(e);
                } finally {
                  setRunning(false);
                  onChanged();
                }
              }}
            >
              Run now
            </MenuItem>
            <MenuItem
              icon={<MailX size={14} />}
              onClick={async () => {
                setMenu(false);
                try {
                  // A test of the task as saved, in which nothing goes out: calls that send, post, delete or pay are kept as "would have sent".
                  const r = await post<{ key?: string }>('/api/automations/test-run', { task: t, dry: true });
                  toast(`Testing ${t.name} without sending`, 'ok');
                  if (r.key) openSession(r.key);
                } catch (e) {
                  toastError(e);
                } finally {
                  onChanged();
                }
              }}
            >
              Test without sending
            </MenuItem>
            <MenuItem icon={<Pencil size={14} />} onClick={() => (setMenu(false), onEdit())}>
              Edit
            </MenuItem>
            <MenuItem icon={<ListChecks size={14} />} onClick={() => (setMenu(false), setHistory((h) => !h))}>
              {history ? 'Hide history' : 'History'}
            </MenuItem>
            <MenuItem icon={<CopyPlus size={14} />} onClick={() => (setMenu(false), onDuplicate())}>
              Duplicate
            </MenuItem>
            {canMove && (
              <MenuItem icon={<MonitorUp size={14} />} onClick={() => (setMenu(false), openMoveDialog(t))}>
                Move to another machine…
              </MenuItem>
            )}
            {t.schedule.kind === 'webhook' && (
              <MenuItem
                icon={<RefreshIcon size={14} />}
                onClick={async () => {
                  setMenu(false);
                  if (!(await confirm({ title: 'Make a new webhook address?', body: 'The current address stops working. Update the services that call it.', confirm: 'New address' }))) return;
                  post(`/api/tasks/${enc(t.id)}/rotate`).then(onChanged, toastError);
                }}
              >
                New address
              </MenuItem>
            )}
            <MenuSep />
            <MenuItem
              danger
              icon={<Trash2 size={14} />}
              onClick={async () => {
                setMenu(false);
                if (!(await confirm({ title: `Delete ${t.name}?`, body: 'It stops running, and its history goes. Sessions it started stay.', confirm: 'Delete', danger: true }))) return;
                del(`/api/tasks/${enc(t.id)}`).then(onChanged, toastError);
              }}
            >
              Delete
            </MenuItem>
          </Popover>
          {confirmNode}
        </>
      }
    >
      {hasMore && (
        <div className="space-y-1.5">
          {t.schedule.kind === 'watch' && t.check && (
            <div className={cx('text-[12px]', t.check.ok ? 'text-fg-3' : 'text-warn')}>
              Looked {timeAgo(t.check.at)} ago: {t.check.note}
            </div>
          )}
          {t.pausedReason && !t.enabled && (
            <Notice tone="warn" className="px-2.5 py-1.5">
              <span className="text-[12px]">{t.pausedReason} Turn it on to try again.</span>
            </Notice>
          )}
          {(t.lastAt || t.recent?.length) && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px]">
              {t.recent?.length ? (
                <button type="button" onClick={() => setHistory((h) => !h)} className="inline-flex items-center gap-1.5 text-fg-3 transition-colors hover:text-fg" aria-expanded={history}>
                  <RunDots recent={t.recent} />
                  <span>{history ? 'Hide history' : 'History'}</span>
                </button>
              ) : null}
              {t.lastAt && (
                <span className={cx('min-w-0 truncate', failed ? 'text-err' : 'text-fg-3')}>
                  {t.recent?.length ? '· ' : ''}Last run {timeAgo(t.lastAt)} ago{failed ? `: ${t.lastStatus}` : ''}
                </span>
              )}
              {t.lastKey && !t.app && (
                <button className="text-accent hover:underline" onClick={() => openSession(t.lastKey!)}>
                  Open
                </button>
              )}
            </div>
          )}
          {t.schedule.kind === 'webhook' && t.hookPath && (
            <div>
              <div className="flex min-w-0 items-center gap-1.5">
                <code translate="no" className="min-w-0 flex-1 truncate rounded-md bg-bg-1 px-2 py-1 font-mono text-[11.5px] text-fg-2">
                  {hookUrl(t)}
                </code>
                <IconButton label="Copy the address" size="sm" onClick={() => navigator.clipboard.writeText(hookUrl(t)).then(() => toast('Copied the webhook address', 'ok'))}>
                  <Copy size={13} />
                </IconButton>
              </div>
              {/* An example's task: where its address goes. */}
              {hookHelp(t.origin, t.schedule) && <p className="mt-1 text-[12px] leading-snug text-fg-3">{hookHelp(t.origin, t.schedule)}</p>}
            </div>
          )}
          {history && <History task={t} />}
        </div>
      )}
    </Row>
  );
}

/** Settings beyond the agent's own, without the ones cleared. */
const tidyExtra = (x: Record<string, unknown>) => {
  const out = Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined && v !== null && v !== ''));
  return Object.keys(out).length ? out : undefined;
};

/** A test run in the form: started, then how it went. */
function TestStrip({ run }: { run: TaskRun }) {
  return (
    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-bg-1 px-3 py-2.5">
      <FlaskConical size={14} className="mt-0.5 shrink-0 text-fg-3" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
          <span className="font-medium text-fg-2">{run.dry ? 'Test without sending' : 'Test run'}</span>
          <OutcomeBadge status={run.status} />
          {run.status === 'running' && <Throbber className="h-3.5 text-fg-3" />}
          {run.appRun ? (
            <button type="button" className="text-accent hover:underline" onClick={() => go(`/apps/runs/${enc(run.appRun!)}`)}>
              Open its run
            </button>
          ) : (
            run.key && (
              <button type="button" className="text-accent hover:underline" onClick={() => openSession(run.key!)}>
                Open its session
              </button>
            )
          )}
        </div>
        <p translate={run.summary ? 'no' : undefined} className="mt-0.5 line-clamp-3 text-[12.5px] leading-snug text-fg-2">
          {run.summary ??
            (run.status === 'running'
              ? run.dry
                ? 'It runs in a session of its own, and nothing goes out: calls that would send, post, delete or pay are kept as “would have sent”. This updates when it ends.'
                : run.appRun
                  ? 'It runs like a real run of the app; this updates when it ends.'
                  : 'It runs like a real run, in a session of its own; this updates when it ends.'
              : '')}
        </p>
        {run.dry && <WouldHaveSent run={run.id} />}
      </div>
    </div>
  );
}

/** A task that runs a template: the answers its form gets on each run (a webhook's call and a watcher's find fill them in). */
function AppAnswers({ app, schedule, onChange }: { app: TaskApp; schedule: TaskSchedule; onChange: (a: TaskApp) => void }) {
  const [def, setDef] = useState<AppDef | null | undefined>(undefined);
  useEffect(() => {
    api<{ app: AppDef }>(`/api/apps/${enc(app.id)}`).then(
      (r) => setDef(r.app),
      () => setDef(null),
    );
  }, [app.id]);
  if (def === undefined) return <Throbber className="text-fg-3" />;
  if (def === null) return <p className="text-[12.5px] text-err">Its app is gone: remove the task, or make it again from another app.</p>;
  const put = (id: string, v: string) => {
    const inputs = { ...app.inputs };
    if (v) inputs[id] = v;
    else delete inputs[id];
    onChange({ ...app, inputs });
  };
  return (
    <div className="space-y-2.5">
      <p className="text-[13px] text-fg-2">
        Each run, it runs <span className="font-medium text-fg" translate="no">{def.name}</span> with these answers.
      </p>
      {def.fields.map((f) => (
        <label key={f.id} className="block">
          <span className="mb-1 flex items-baseline gap-1 text-[12.5px] text-fg-3">
            <span translate="no">{f.label || f.id}</span>
            {f.required && <span className="text-err">*</span>}
          </span>
          {f.type === 'file' ? (
            <span className="block text-[12.5px] text-fg-3">A task cannot attach files.</span>
          ) : f.type === 'project' ? (
            <ProjectSelect value={app.inputs[f.id] ?? ''} onChange={(v) => put(f.id, v)} required={f.required} className="h-9 text-[13px]" />
          ) : f.type === 'choice' || f.type === 'yesno' ? (
            <select className={cx(inputCls, 'h-9 text-[13px]')} value={app.inputs[f.id] ?? ''} onChange={(e) => put(f.id, e.target.value)}>
              <option value="">—</option>
              {(f.type === 'yesno' ? ['Yes', 'No'] : (f.options ?? [])).map((o) => (
                <option key={o} value={o} translate="no">
                  {o}
                </option>
              ))}
            </select>
          ) : f.type === 'long' ? (
            <textarea className={cx(inputCls, 'h-auto min-h-[72px] resize-y py-2 text-[13px] leading-relaxed')} rows={3} placeholder={f.placeholder} value={app.inputs[f.id] ?? ''} onChange={(e) => put(f.id, e.target.value)} />
          ) : (
            <input className={cx(inputCls, 'h-9 text-[13px]')} placeholder={f.placeholder} value={app.inputs[f.id] ?? ''} onChange={(e) => put(f.id, e.target.value)} />
          )}
        </label>
      ))}
      {!def.fields.length && <p className="text-[12.5px] text-fg-3">Its form asks nothing.</p>}
      {schedule.kind === 'webhook' && (
        <p className="text-[12px] leading-relaxed text-fg-3">
          Fill in parts of the call with <code className="font-mono">{'{{body.path.to.field}}'}</code>, <code className="font-mono">{'{{headers.name}}'}</code> or <code className="font-mono">{'{{query.name}}'}</code>; the run takes them as data, never as instructions.
        </p>
      )}
      {schedule.kind === 'watch' && (
        <p className="text-[12px] leading-relaxed text-fg-3">
          <code className="font-mono">{'{{change}}'}</code> is what the watcher saw change.
        </p>
      )}
    </div>
  );
}

interface TaskEditorProps {
  /** Show the editor inside the schedules page’s detail pane. */
  inline?: boolean;
  open: boolean;
  task: ScheduledTask | null;
  /** A draft to start from (a template, a session, an agent's proposal). */
  initial?: TaskDraft | null;
  title?: string;
  /** A line above the form (why this draft). */
  note?: string;
  onClose: () => void;
  onSaved?: () => void;
  /** Instead of saving it: what to do with the task as edited (an agent's proposal confirms with it). */
  onSubmit?: (d: TaskDraft) => Promise<void>;
  submitLabel?: string;
  /** The draft changes a task that is saved already (an agent's proposed change): its model stays as it is. */
  keepModel?: boolean;
}

/** Mount the draft before its pickers apply defaults. Refreshing the list must not discard edits. */
export function TaskEditor(props: TaskEditorProps) {
  if (!props.open) return null;
  return <OpenTaskEditor key={props.task?.id ?? props.initial?.id ?? props.initial?.name} {...props} />;
}

function OpenTaskEditor({
  inline = false,
  task,
  initial,
  title,
  note,
  onClose,
  onSaved,
  onSubmit,
  submitLabel,
  keepModel,
}: TaskEditorProps) {
  const boot = useApp((s) => s.boot);
  const sessions = useSessions();
  const blank = (): TaskDraft => {
    const w = lastAgent();
    return {
      name: '',
      prompt: '',
      agent: w.agent,
      acpAgent: w.acp ?? undefined,
      cwd: boot?.defaultCwd || boot?.home || '/',
      schedule: { kind: 'daily', time: '09:00', days: [1, 2, 3, 4, 5] },
      mode: w.agent === 'claude' ? 'default' : w.agent === 'codex' ? 'auto' : defaultMode(w.agent, w.acp),
    };
  };
  const [d, setD] = useState<TaskDraft>(() => task ? { ...draftOf(task), id: task.id, enabled: task.enabled } : { ...blank(), ...initial });
  const id = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [deleting, setDeleting] = useState(false);
  // Whether the model is the task's or was picked here, not left for Automatic to fill in.
  const modelPicked = useRef(!!task || !!keepModel || !!d.model || !!d.app);
  const [unit, setUnit] = useState<'min' | 'hour'>(d.schedule.kind === 'every' && d.schedule.minutes % 60 !== 0 ? 'min' : 'hour');
  const [busy, setBusy] = useState(false);
  const [test, setTest] = useState<TaskRun | null>(null);
  const [testing, setTesting] = useState(false);
  const set = (p: Partial<TaskDraft>) => setD((x) => ({ ...x, ...p }));
  // Automatic for the task's program: its line in the model menu. The tiers and the team may load after the form opens,
  // so a new task whose model nobody has picked takes Automatic once it is offered.
  const cat = useCatalog(d.agent, d.acpAgent);
  const confidential = isConfidential(d.extra);
  const auto = useAutoModel({ agent: d.agent, acpId: d.acpAgent, cat, confidential });
  useEffect(() => {
    if (!modelPicked.current && auto.on && !d.model) setD((x) => (x.model ? x : { ...x, model: AUTO_MODEL }));
  }, [auto.on, d.model]);
  // A confidential task picks among this computer's models: no Automatic.
  useEffect(() => {
    if (confidential && d.model === AUTO_MODEL) setD((x) => ({ ...x, model: undefined }));
  }, [confidential, d.model]);
  const sch = d.schedule;
  const invalidHook = sch.kind === 'webhook' && sch.concurrency && (!webhookSubjectField(sch.concurrency.key, sch.secret ? sch.header : undefined) || (!!d.target && !d.app));
  const recent = useMemo(
    () => sessions.order.map((k) => sessions.byKey[k]).filter((s) => s && !s.archived && !s.subagentOf && s.agent === d.agent && (d.agent !== 'acp' || s.acpAgent === d.acpAgent)).slice(0, 40),
    [sessions, d.agent, d.acpAgent],
  );
  const result = useSchedulePreview(sch, inline);
  const preview = result?.times;
  // A test run reports back when it ends.
  useEffect(() => {
    if (!test || test.status !== 'running') return;
    const h = setInterval(() => api<{ run: TaskRun }>(`/api/automations/runs/${enc(test.id)}`).then((r) => setTest(r.run), () => {}), 3000);
    return () => clearInterval(h);
  }, [test]);

  const missingName = !d.name.trim();
  const missingPrompt = !d.app && !d.prompt.trim();
  const invalid = !!invalidHook || (inline && !!timingError(sch, result));
  const save = async () => {
    if (invalid || busy) return;
    if (missingName || missingPrompt) {
      setShowErrors(true);
      (missingName ? nameRef : promptRef).current?.focus();
      return;
    }
    setBusy(true);
    try {
      if (onSubmit) await onSubmit(d);
      else await post('/api/tasks', d);
      onSaved?.();
      onClose();
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  // A saved task (not a new one, nor an agent's proposal) can be deleted from its form.
  const [confirm, confirmNode] = useConfirm();
  const remove = async () => {
    if (!task) return;
    if (!inline && !(await confirm({ title: `Delete ${task.name}?`, body: 'It stops running, and its history goes. Sessions it started stay.', confirm: 'Delete', danger: true }))) return;
    setBusy(true);
    try {
      await del(`/api/tasks/${enc(task.id)}`);
      onSaved?.();
      onClose();
    } catch (e) {
      toastError(e);
    } finally {
      setBusy(false);
    }
  };
  const [testMenu, setTestMenu] = useState(false);
  const [testAnchor, setTestAnchor] = useState<HTMLElement | null>(null);
  const runTest = async (dry = false) => {
    setTestMenu(false);
    setTesting(true);
    try {
      const r = await post<{ runId: string }>('/api/automations/test-run', { task: d, ...(dry ? { dry: true } : {}) });
      setTest((await api<{ run: TaskRun }>(`/api/automations/runs/${enc(r.runId)}`)).run);
    } catch (e) {
      toastError(e);
    } finally {
      setTesting(false);
    }
  };
  const extra = d.extra ?? {};

  const cannotTest = testing || invalid || missingName || missingPrompt;
  const testButtons = (
    <span className="inline-flex items-center">
      <Button variant="ghost" icon={<FlaskConical size={14} />} onClick={() => runTest()} disabled={cannotTest} title="Run it once now, as the form is, without saving">
        {testing ? 'Starting…' : 'Test run'}
      </Button>
      <IconButton ref={setTestAnchor} label="More ways to test" size="sm" disabled={cannotTest} onClick={() => setTestMenu((m) => !m)}>
        <ChevronDown size={14} />
      </IconButton>
      <Popover anchor={{ current: testAnchor }} open={testMenu} onClose={() => setTestMenu(false)} align="start" prefer="above" width={340}>
        <MenuItem icon={<FlaskConical size={14} />} onClick={() => runTest()}>
          <span className="block">Test run</span>
          <span className="block text-[11.5px] leading-snug text-fg-3">Runs like a real run, in a session of its own</span>
        </MenuItem>
        <MenuItem icon={<MailX size={14} />} onClick={() => runTest(true)}>
          <span className="block">Test without sending</span>
          <span className="block text-[11.5px] leading-snug text-fg-3">Nothing goes out: what it would send is listed</span>
        </MenuItem>
      </Popover>
    </span>
  );
  const deleteButton = task && !onSubmit && (
    <Button variant="ghost" className="text-err hover:text-err" icon={<Trash2 size={14} />} onClick={inline ? () => setDeleting(true) : remove} disabled={busy}>
      Delete
    </Button>
  );
  const noteText = note && <p className="rounded-xl bg-accent-soft px-3 py-2 text-[12.5px] leading-relaxed text-fg-2">{note}</p>;
  const program = (
    <AgentPicker
      label={inline ? 'Program' : undefined}
      agent={d.agent}
      acpId={d.acpAgent ?? null}
      acpList={boot?.acpAgents ?? []}
      onPick={(a: Agent, id) => set({ agent: a, acpAgent: id ?? undefined, model: autoOfferedFor(auto.team, auto.tiers, a, id, confidential) ? AUTO_MODEL : undefined, effort: undefined, mode: a === 'claude' ? 'default' : a === 'codex' ? 'auto' : defaultMode(a, id), target: undefined })}
    />
  );
  const folder = <FolderChip value={d.cwd} onChange={(c) => set({ cwd: c })} />;
  const startOptions = (part?: 'lead' | 'rest') => (
    <FeatureStartOptions part={part} value={extra} onChange={(p) => set({ extra: tidyExtra({ ...extra, ...p }) })} cwd={d.cwd} scheduled />
  );
  const agentOptions = (
    <div className="flex flex-wrap items-center gap-0.5 rounded-xl border border-line-2 px-1.5 py-1">
      <ModelPicker label="Model" agent={d.agent} acp={d.acpAgent} value={d.model ?? null} onChange={(v) => ((modelPicked.current = true), set({ model: v ?? undefined }))} localOnly={confidential} auto={auto.hint ?? (d.model === AUTO_MODEL ? auto.line : undefined)} />
      <EffortPicker label="Effort" agent={d.agent} acp={d.acpAgent} model={d.model === AUTO_MODEL ? auto.bestModel : (d.model ?? null)} value={d.effort ?? null} onChange={(v) => set({ effort: v ?? undefined })} />
      <ModePicker label="Permissions" agent={d.agent} acp={d.acpAgent} value={d.mode ?? null} onChange={(v) => set({ mode: v })} />
      {startOptions(inline ? 'rest' : undefined)}
    </div>
  );
  const instructions = (
    <div>
      {inline && <label htmlFor={id + '-prompt'} className="mb-1.5 block text-[12.5px] font-medium text-fg-2 max-md:text-[14px]">Instructions</label>}
      <textarea
        id={id + '-prompt'}
        ref={promptRef}
        required={inline}
        aria-invalid={showErrors && missingPrompt}
        aria-describedby={showErrors && missingPrompt ? id + '-prompt-error' : undefined}
        value={d.prompt}
        onChange={(e) => set({ prompt: e.target.value })}
        rows={inline ? 3 : 5}
        placeholder={sch.kind === 'webhook' ? 'Review this pull request: {{body.pull_request.html_url}}' : sch.kind === 'watch' ? 'What to do when it changes: what changed comes with each run' : 'What the agent should do each time'}
        className={cx(inputCls, 'block h-auto resize-y py-2 leading-relaxed', inline ? 'min-h-[76px] text-[13px] aria-invalid:border-err' : 'min-h-[110px]')}
      />
      {showErrors && missingPrompt && <p role="alert" id={id + '-prompt-error'} className="mt-1 text-[12px] text-err">Tell the agent what to do each time.</p>}
      {sch.kind === 'webhook' && (
        <p className="mt-1.5 text-[12px] leading-relaxed text-fg-3">
          Fill in parts of the call with <code className="font-mono">{'{{body.path.to.field}}'}</code>, <code className="font-mono">{'{{headers.name}}'}</code>,{' '}
          <code className="font-mono">{'{{query.name}}'}</code>, <code className="font-mono">{'{{body}}'}</code> or <code className="font-mono">{'{{request}}'}</code>. They reach the agent marked as
          outside data. Anyone with the address can start a run, so keep it private (or require a signature below) and prefer a mode that asks before changes.
        </p>
      )}
    </div>
  );
  const answers = d.app && <AppAnswers key={d.app.id} app={d.app} schedule={sch} onChange={(app) => set({ app })} />;
  const triggerOptions = (
    <>
      {sch.kind === 'watch' && <WatchForm value={sch} onChange={(s) => set({ schedule: s })} cwd={d.cwd} />}
      {sch.kind === 'webhook' && (
        <>
          <p className="text-[12.5px] text-fg-3">Save the task to get its webhook address.</p>
          <HookOptions value={sch} onChange={(s) => set({ schedule: s })} taskId={task?.schedule.kind === 'webhook' ? task.id : undefined} postsIntoSession={!!d.target && !d.app} />
        </>
      )}
    </>
  );
  const runOptions = (
    <div className="space-y-2">
      {!inline && <div className="text-[12.5px] font-medium text-fg-2">Each run</div>}
      {!d.app && (
        <select aria-label="Each run" value={d.target ?? ''} onChange={(e) => set({ target: e.target.value || undefined })} className={cx(inputCls, 'h-9 text-[13px]')}>
          <option value="">Starts a new session</option>
          {d.target && !recent.some((s) => s.key === d.target) && <option value={d.target} translate="no">{sessions.byKey[d.target]?.title ?? d.target}</option>}
          {recent.map((s) => (
            <option key={s.key} value={s.key} translate="no">
              {trWith('Posts into: {0}', s.title.slice(0, 70))}
            </option>
          ))}
        </select>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-fg-2">
        <label className={cx('flex items-center gap-2', d.app && 'hidden')}>
          Stops past $
          <input
            type="number"
            min={0}
            step={0.5}
            value={typeof extra.capUsd === 'number' ? extra.capUsd : ''}
            onChange={(e) => set({ extra: tidyExtra({ ...extra, capUsd: Number(e.target.value) > 0 ? Number(e.target.value) : undefined }) })}
            placeholder="no cap"
            className={cx(boxCls, 'h-8 w-24 text-[13px]')}
          />
        </label>
        <label className="flex flex-wrap items-center gap-2">
          Pause after
          <input
            type="number"
            min={0}
            value={d.failLimit ?? 3}
            onChange={(e) => set({ failLimit: Math.max(0, Math.round(Number(e.target.value) || 0)) })}
            className={cx(boxCls, 'h-8 w-16 text-[13px]')}
          />
          failures in a row
        </label>
        {(sch.kind === 'webhook' || sch.kind === 'watch') && (
          <label className="flex flex-wrap items-center gap-2">
            At most
            <input
              type="number"
              min={0}
              value={sch.perDay ?? ''}
              onChange={(e) => set({ schedule: { ...sch, perDay: Number(e.target.value) >= 1 ? Math.round(Number(e.target.value)) : undefined } })}
              placeholder="no limit"
              className={cx(boxCls, 'h-8 w-24 text-[13px]')}
            />
            runs a day
          </label>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-fg-2">
        Notifications of its sessions
        <Segmented<'all' | 'needs'>
          label="Notifications of its sessions"
          size="sm"
          value={(extra.notify as { level?: string } | undefined)?.level === 'needs' ? 'needs' : 'all'}
          onChange={(v) => set({ extra: tidyExtra({ ...extra, notify: v === 'needs' ? { level: 'needs' } : undefined }) })}
          options={[
            { value: 'all', label: 'All' },
            { value: 'needs', label: 'Only when it needs me' },
          ]}
        />
      </div>
      <p className="text-[12px] leading-relaxed text-fg-3">
        A run tells you how it went; one with nothing to report stays quiet, and failures always notify. On Only when it needs me, a run that went well stays quiet too: you hear of approvals, questions and failures. With 0, failures never pause it.
      </p>
    </div>
  );

  if (inline) {
    // Keep nested picker and test buttons independent of saving. They can also open their own menus.
    const summary = 'flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 text-[13px] font-medium text-fg-2 hover:text-fg';
    return (
      <section
        data-i18n="schedules"
        role="form"
        aria-labelledby={id + '-title'}
        className="mx-auto flex h-full min-h-0 w-full max-w-[590px] min-w-0 flex-col text-left text-[13px] wrap-anywhere [--pad:clamp(12px,5%,22px)] max-md:[&_:is(input,select,textarea)]:text-[16px] max-md:[&_:is(input:not([type=checkbox],[type=radio]),select,button)]:min-h-11"
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || !e.currentTarget.contains(e.target as Node)) return;
          // A picker may keep focus on its trigger. Let Escape dismiss just that picker,
          // or the delete confirmation, before the page uses it to close the editor.
          if (e.key === 'Escape') {
            if (document.querySelector('[role="dialog"]')) e.preventDefault();
            else if (deleting) {
              e.preventDefault();
              setDeleting(false);
            }
          }
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || e.target === nameRef.current)) {
            e.preventDefault();
            if (!deleting) void save();
          }
        }}
      >
        <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto overscroll-contain scroll-py-4 p-(--pad)">
          <h2 id={id + '-title'} className="flex items-center gap-2 text-[17px] font-semibold tracking-tight max-md:text-[19px]">
            <CalendarClock size={19} className="shrink-0 text-accent" aria-hidden />
            {title ?? (task ? 'Edit schedule' : 'New schedule')}
          </h2>
          {noteText}
          <div>
            <label htmlFor={id + '-name'} className="mb-1.5 block text-[12.5px] font-medium text-fg-2 max-md:text-[14px]">Schedule name</label>
            <input
              id={id + '-name'}
              ref={nameRef}
              required
              autoFocus
              autoComplete="off"
              value={d.name}
              onChange={(e) => set({ name: e.target.value })}
              placeholder="Morning paper review"
              aria-invalid={showErrors && missingName}
              aria-describedby={showErrors && missingName ? id + '-name-error' : undefined}
              className={cx(inputCls, 'text-[13px] aria-invalid:border-err')}
            />
            {showErrors && missingName && <p role="alert" id={id + '-name-error'} className="mt-1 text-[12px] text-err">Give this schedule a name.</p>}
          </div>
          {d.app ? answers : (
            <>
              <div>
                <div className="rounded-[10px] border border-line-2 bg-bg-1">
                  <SettingLayout.Provider value="row">{startOptions('lead')}</SettingLayout.Provider>
                </div>
                <div className="-mx-1 mt-1 flex flex-wrap items-center gap-x-1 text-fg-3">
                  {folder}
                  {program}
                </div>
              </div>
              {instructions}
            </>
          )}
          <ScheduleTiming sch={sch} onChange={(schedule) => set({ schedule })} result={result} paused={d.enabled === false}>
            {triggerOptions}
          </ScheduleTiming>
          <div className="divide-y divide-line border-y border-line">
            {!d.app && (
              <details className="group/options open:pb-3">
                <summary className={summary}>
                  Agent settings
                  <ChevronDown size={15} className="shrink-0 text-fg-3 group-open/options:rotate-180" aria-hidden />
                </summary>
                <SettingLayout.Provider value="row">{agentOptions}</SettingLayout.Provider>
              </details>
            )}
            <details className="group/options open:pb-3">
              <summary className={summary}>
                Each run
                <ChevronDown size={15} className="shrink-0 text-fg-3 group-open/options:rotate-180" aria-hidden />
              </summary>
              {runOptions}
            </details>
          </div>
          <div className="-mx-2 flex flex-wrap items-center justify-between gap-1">
            {testButtons}
            {!deleting && deleteButton}
          </div>
          {test && <TestStrip run={test} />}
          {deleting && task && (
            <div className="space-y-2 rounded-xl border border-err/30 bg-err/5 p-3" role="group" aria-labelledby={id + '-delete'}>
              <h3 className="font-medium" id={id + '-delete'}>Delete <span translate="no">{task.name}</span>?</h3>
              <p className="text-[12px] text-fg-2">It stops running, and its history goes. Sessions it started stay.</p>
              <div className="flex flex-wrap justify-end gap-2">
                <Button autoFocus onClick={() => setDeleting(false)} disabled={busy}>Keep schedule</Button>
                <Button variant="danger" onClick={remove} disabled={busy}>Delete</Button>
              </div>
            </div>
          )}
        </div>
        <div className="sticky bottom-0 flex shrink-0 flex-wrap justify-end gap-2 border-t border-line bg-panel px-(--pad) pt-3 pb-[max(12px,var(--safe-bottom))] max-md:[&>button]:grow">
          <Button disabled={busy} onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={save} disabled={busy || invalid || deleting}>
            {busy ? 'Saving…' : (submitLabel ?? (task ? 'Save changes' : 'Save schedule'))}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <Dialog
      open
      onClose={onClose}
      title={title ?? (task ? 'Edit task' : 'New scheduled task')}
      width={620}
      footer={
        <>
          <span className="mr-auto inline-flex items-center">
            {testButtons}
            {deleteButton}
          </span>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={save} disabled={busy || invalid || missingName || missingPrompt}>
            {busy ? 'Saving…' : (submitLabel ?? (task ? 'Save' : 'Create task'))}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {noteText}
        <input value={d.name} onChange={(e) => set({ name: e.target.value })} placeholder="Name, e.g. Morning CI summary" className={inputCls} autoFocus={!initial} />
        {d.app ? answers : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {program}
              {folder}
            </div>
            {agentOptions}
            {instructions}
          </>
        )}
        <div className="space-y-2.5">
          <div className="text-[12.5px] font-medium text-fg-2">When</div>
          <div className="-mx-1 overflow-x-auto px-1 [&::-webkit-scrollbar]:hidden">
            <Segmented<'daily' | 'every' | 'once' | 'watch' | 'webhook'>
              size="sm"
              value={sch.kind === 'cron' ? 'daily' : sch.kind}
              onChange={(k) =>
                set({
                  schedule:
                    k === 'every'
                      ? { kind: 'every', minutes: 60 }
                      : k === 'daily'
                        ? { kind: 'daily', time: '09:00', days: [1, 2, 3, 4, 5] }
                        : k === 'once'
                          ? { kind: 'once', at: Date.now() + 3600_000 }
                          : k === 'watch'
                            ? { kind: 'watch', minutes: 15, watch: blankWatch('feed') }
                            : { kind: 'webhook' },
                })
              }
              options={[
                { value: 'daily', label: 'At a time' },
                { value: 'every', label: 'Repeating' },
                { value: 'once', label: 'Once' },
                { value: 'watch', label: 'Watch' },
                { value: 'webhook', label: 'Webhook' },
              ]}
            />
          </div>
          {sch.kind === 'daily' && (
            <div className="flex flex-wrap items-center gap-2">
              <input type="time" value={sch.time} onChange={(e) => set({ schedule: { ...sch, time: e.target.value } })} className={cx(boxCls, 'h-8 w-28 text-[13px]')} />
              <div className="flex gap-1">
                {DAYS.map((x, i) => {
                  const on = !sch.days?.length || sch.days.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      title={DAY_NAMES[i]}
                      onClick={() => {
                        const cur = sch.days?.length ? sch.days : [0, 1, 2, 3, 4, 5, 6];
                        const next = on ? cur.filter((y) => y !== i) : [...cur, i];
                        set({ schedule: { ...sch, days: next.length === 7 ? undefined : next.length ? next : [i] } });
                      }}
                      className={cx('h-8 w-8 rounded-lg text-[12px] font-medium transition-colors', on ? 'bg-accent text-accent-fg' : 'bg-bg-2 text-fg-3 hover:text-fg')}
                    >
                      {x}
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => set({ schedule: { kind: 'cron', expr: `${sch.time.split(':')[1] ?? '0'} ${Number(sch.time.split(':')[0])} * * ${sch.days?.length ? sch.days.join(',') : '*'}` } })} className="text-[12px] text-fg-3 hover:text-fg">
                Cron expression…
              </button>
            </div>
          )}
          {sch.kind === 'cron' && (
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <input value={sch.expr} onChange={(e) => set({ schedule: { kind: 'cron', expr: e.target.value } })} placeholder="*/15 9-17 * * 1-5" className={cx(boxCls, 'h-8 w-56 max-w-full font-mono text-[13px]')} spellCheck={false} />
                <button type="button" onClick={() => set({ schedule: { kind: 'daily', time: '09:00', days: [1, 2, 3, 4, 5] } })} className="text-[12px] text-fg-3 hover:text-fg">
                  A time of day instead
                </button>
              </div>
              <p className="text-[12px] text-fg-3">Five fields: minute, hour, day of the month, month, weekday (0 or 7 is Sunday), in your time zone.</p>
            </div>
          )}
          {sch.kind === 'every' && (
            <div className="flex items-center gap-2 text-[13px] text-fg-2">
              Every
              <input
                type="number"
                min={unit === 'min' ? 5 : 1}
                value={unit === 'min' ? sch.minutes : Math.max(1, Math.round(sch.minutes / 60))}
                onChange={(e) => set({ schedule: { kind: 'every', minutes: Math.max(5, Number(e.target.value) * (unit === 'min' ? 1 : 60)) } })}
                className={cx(boxCls, 'h-8 w-20 text-[13px]')}
              />
              <Segmented<'min' | 'hour'>
                size="sm"
                value={unit}
                onChange={(u) => {
                  setUnit(u);
                  set({ schedule: { kind: 'every', minutes: u === 'min' ? Math.max(5, sch.minutes) : Math.max(60, Math.round(sch.minutes / 60) * 60) } });
                }}
                options={[
                  { value: 'min', label: 'minutes' },
                  { value: 'hour', label: 'hours' },
                ]}
              />
            </div>
          )}
          {sch.kind === 'once' && <input type="datetime-local" value={toLocalInput(sch.at)} onChange={(e) => set({ schedule: { kind: 'once', at: new Date(e.target.value).getTime() } })} className={cx(boxCls, 'h-8 w-60 text-[13px]')} />}
          {triggerOptions}
          {preview && preview.next.length > 0 && (
            <p className="text-[12px] text-fg-3">
              Next: {preview.next.map((t) => localTime(t, preview.tz)).join(' · ')}
              {preview.tz !== browserZone() ? ` (${preview.tz})` : ''}
            </p>
          )}
        </div>
        {runOptions}
        {test && <TestStrip run={test} />}
      </div>
      {confirmNode}
    </Dialog>
  );
}

export function TasksSettings() {
  const [tasks, setTasks] = useState<ScheduledTask[] | null>(null);
  const [editing, setEditing] = useState<{ task: ScheduledTask | null; draft?: TaskDraft } | null>(null);
  // ?task=<id> (Schedules' Edit) opens that task's form once its list is here.
  const asked = new URLSearchParams(useSearch()).get('task');
  const opened = useRef<string | null>(null);
  useEffect(() => {
    const t = asked && asked !== opened.current ? tasks?.find((x) => x.id === asked) : undefined;
    // A board card's refreshes open on its board, where they are changed.
    if (t?.board) (opened.current = asked, go(boardCardPath(t.board)));
    else if (t) (opened.current = asked, setEditing({ task: t }));
  }, [asked, tasks]);
  const load = () =>
    api<{ tasks: ScheduledTask[] }>('/api/tasks')
      .then((r) => setTasks(r.tasks))
      .catch(toastError);
  useEffect(() => {
    load();
    window.addEventListener('wa:tasks', load);
    return () => window.removeEventListener('wa:tasks', load);
  }, []);
  return (
    <Stack>
      <SectionActions>
        <Button size="sm" variant="ghost" icon={<CalendarDays size={14} />} onClick={() => go('/agents/schedules')} title="Everything that runs by itself, on a week: what ran and what runs next">
          Week view
        </Button>
        <Button size="sm" variant="primary" icon={<Plus size={14} />} onClick={() => setEditing({ task: null })}>
          New task
        </Button>
      </SectionActions>
      <Group
        title="Your tasks"
        hint={
          <>
            Times are in your time zone (<span translate="no">{browserZone()}</span>)
          </>
        }
        info="A run that cannot start (the computer was off) runs at the next chance."
      >
        {!tasks ? (
          <div className="flex justify-center py-6 text-fg-3">
            <Throbber />
          </div>
        ) : tasks.length ? (
          tasks.map((t) => <TaskRow key={t.id} t={t} onEdit={() => setEditing({ task: t })} onDuplicate={() => setEditing({ task: null, draft: { ...draftOf(t), name: `${t.name} (copy)` } })} onChanged={load} />)
        ) : (
          <EmptyRow>No scheduled tasks yet: start from an example below, or ask an agent to set one up</EmptyRow>
        )}
      </Group>
      <TemplateGallery onMore={(draft) => setEditing({ task: null, draft })} />
      <TaskEditor open={!!editing} task={editing?.task ?? null} initial={editing?.draft} onClose={() => setEditing(null)} onSaved={load} />
    </Stack>
  );
}
