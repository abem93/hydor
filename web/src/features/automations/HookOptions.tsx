// A webhook task's signature, payload filter, and optional per-subject delivery policy.
import { useEffect, useState } from 'react';
import { KeyRound } from 'lucide-react';
import { WEBHOOK_DISPOSITION_TEXT, webhookSubjectField, type TaskSchedule, type WebhookActivity } from '@shared/automations';
import { api, enc } from '../../lib/api';
import { Button, cx } from '../../components/ui';
import { boxCls, Field, localTime } from './parts';

type Hook = Extract<TaskSchedule, { kind: 'webhook' }>;

const small = cx(boxCls, 'h-8.5 text-[13px]');

function randomSecret(): string {
  const b = crypto.getRandomValues(new Uint8Array(24));
  return btoa(String.fromCharCode(...b))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export function HookOptions({ value, onChange, taskId, postsIntoSession }: { value: Hook; onChange: (s: Hook) => void; taskId?: string; postsIntoSession?: boolean }) {
  const f = value.filter;
  const concurrency = value.concurrency;
  const invalidKey = !!concurrency && !webhookSubjectField(concurrency.key, value.secret ? value.header : undefined);
  const [activity, setActivity] = useState<{ pending: number; recent: WebhookActivity[] }>();
  useEffect(() => {
    setActivity(undefined);
    if (!taskId) return;
    let current = true;
    const load = () => api<{ pending: number; recent: WebhookActivity[] }>(`/api/automations/tasks/${enc(taskId)}/webhook-deliveries`)
      .then((next) => { if (current) setActivity(next); }, () => {});
    void load();
    window.addEventListener('wa:tasks', load);
    return () => {
      current = false;
      window.removeEventListener('wa:tasks', load);
    };
  }, [taskId]);
  const setFilter = (p: Partial<NonNullable<Hook['filter']>>) => {
    const next = { path: '', value: '', ...f, ...p };
    onChange({ ...value, filter: next.path || next.value ? next : undefined });
  };
  return (
    <div className="space-y-3 rounded-xl border border-line-2 p-3">
      <Field label="Signing secret (optional)" hint="Calls must then carry an HMAC-SHA256 signature of their body made with it, as GitHub, Gitea and others send (GitLab’s token header works too). Unsigned calls are refused.">
        <div className="flex gap-2">
          <input value={value.secret ?? ''} onChange={(e) => onChange({ ...value, secret: e.target.value || undefined })} placeholder="None" className={cx(small, 'min-w-0 flex-1 font-mono')} autoComplete="off" spellCheck={false} />
          <Button size="sm" icon={<KeyRound size={13} />} onClick={() => onChange({ ...value, secret: randomSecret() })}>
            Generate
          </Button>
        </div>
      </Field>
      {value.secret && (
        <Field label="Signature header" hint="Leave empty for the usual ones: X-Hub-Signature-256, X-Gitea-Signature, X-Signature-256…">
          <input value={value.header ?? ''} onChange={(e) => onChange({ ...value, header: e.target.value || undefined })} placeholder="Any of the usual" className={cx(small, 'w-full font-mono')} />
        </Field>
      )}
      <Field label="Filter (optional)" hint="A path into the call: body.action, headers.x-github-event, query.kind. A call the filter leaves out is answered and starts nothing.">
        <div className="flex flex-wrap items-center gap-2">
          <select value={f?.skip ? 'skip' : 'only'} onChange={(e) => setFilter({ skip: e.target.value === 'skip' || undefined })} className={cx(small, 'w-auto')}>
            <option value="only">Run only when</option>
            <option value="skip">Skip when</option>
          </select>
          <input value={f?.path ?? ''} onChange={(e) => setFilter({ path: e.target.value })} placeholder="body.action" className={cx(small, 'w-40 min-w-0 flex-1 font-mono')} />
          <span className="text-[13px] text-fg-3">is</span>
          <input value={f?.value ?? ''} onChange={(e) => setFilter({ value: e.target.value })} placeholder="opened" className={cx(small, 'w-32 min-w-0 flex-1')} />
        </div>
      </Field>
      {f?.and?.length ? <p className="text-[12px] leading-relaxed text-fg-3">The example this task came from added more conditions to the filter (a label, for instance). They stay as they are.</p> : null}
      <Field label="Webhook concurrency" hint={concurrency ? 'Different subjects can run at the same time. This choice applies to calls for the same subject.' : undefined}>
        <select
          value={concurrency?.policy ?? ''}
          onChange={(e) => {
            const policy = e.target.value as NonNullable<Hook['concurrency']>['policy'] | '';
            onChange({ ...value, concurrency: policy ? { policy, key: concurrency?.key ?? '' } : undefined });
          }}
          className={cx(small, 'w-full')}
        >
          <option value="">Default (no subject key)</option>
          <option value="queue">Queue in order</option>
          <option value="coalesce-latest">Keep only the latest waiting call</option>
          <option value="skip-busy">Skip while busy</option>
        </select>
      </Field>
      {concurrency && (
        <Field label="Subject key" hint={invalidKey ? 'Enter one subject field, such as {{body.pull_request.number}}' : undefined}>
          <input
            value={concurrency.key}
            onChange={(e) => onChange({ ...value, concurrency: { ...concurrency, key: e.target.value } })}
            placeholder="{{body.pull_request.number}}"
            maxLength={256}
            aria-invalid={invalidKey}
            className={cx(small, 'w-full font-mono')}
            spellCheck={false}
          />
        </Field>
      )}
      {concurrency && postsIntoSession && <p role="alert" className="text-[12px] text-err">A webhook with subject concurrency needs a new session or an app</p>}
      {!!activity?.recent.length && (
        <details className="text-[12px] text-fg-2">
          <summary className="cursor-pointer">
            {`Webhook deliveries · ${activity.pending} pending`}
          </summary>
          <ul className="mt-2 space-y-1">
            {activity.recent.map((entry) => (
              <li key={entry.id} className="flex flex-wrap justify-between gap-x-2">
                <span>{WEBHOOK_DISPOSITION_TEXT[entry.disposition]}</span>
                <time dateTime={new Date(entry.at).toISOString()}>{localTime(entry.at)}</time>
              </li>
            ))}
          </ul>
        </details>
      )}
      <p className="text-[12px] leading-relaxed text-fg-3">
        A delivery sent again with the same <code className="font-mono">Idempotency-Key</code> or delivery id runs once. Add <code className="font-mono">?wait=60</code> to the address to get the agent’s reply in the response (up to 300 seconds); a run still going then answers 202 with a link to it.
      </p>
    </div>
  );
}
