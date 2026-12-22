// An app's form: each field as the right control (text, a long text that grows, number, date, a choice
// as chips or a list, yes/no, a file), with its help line and what to fix under it. Used by the app's
// page, the builder's test run and the public page.
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Check, FileUp, LoaderCircle, X } from 'lucide-react';
import { foldedParts } from '@shared/app-me';
import type { AppField } from '@shared/apps';
import { bytes } from '../../lib/format';
import { cx, inputCls, Switch } from '../../components/ui';
import { useSpaces } from '../spaces/state';
import { fileToBase64 } from './api';
import { checkForm, pairedFields } from './launch';

export interface FileValue {
  name: string;
  size: number;
  data: string;
}

export type FormValues = Record<string, string>;
export type FormFiles = Record<string, FileValue>;
export type FileStatus = 'reading' | 'failed' | undefined;

/** What the form starts with: each field's default. */
export const initialValues = (fields: AppField[]): FormValues => Object.fromEntries(fields.map((f) => [f.id, f.default ?? (f.type === 'yesno' ? 'No' : '')]));

function Grow(props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = '0px';
    el.style.height = `${Math.min(Math.max(el.scrollHeight + 2, 92), 420)}px`;
  }, [props.value]);
  return <textarea ref={ref} rows={3} {...props} className={cx(inputCls, 'block h-auto resize-none py-2 leading-relaxed', props.className)} />;
}

interface FilePickProps {
  id: string;
  value?: FileValue;
  onPick: (f: FileValue | null) => void;
  onStatus?: (status: FileStatus) => void;
  disabled?: boolean;
  maxMb: number;
  hint?: string;
}

function FilePick({ id, value, onPick, onStatus, disabled, maxMb, hint }: FilePickProps) {
  const ref = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const [over, setOver] = useState(false);
  const [reading, setReading] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => () => { request.current++; }, []);
  const clearError = () => {
    setErr('');
    onStatus?.(undefined);
  };
  const take = async (files: FileList) => {
    if (disabled) return;
    const n = ++request.current;
    const fail = (message: string) => {
      setReading(false);
      setErr(message);
      onStatus?.('failed');
    };
    if (files.length !== 1) return fail('Choose one file at a time.');
    const f = files[0];
    if (f.size > maxMb * 1024 * 1024) return fail(`${f.name} is too big: at most ${maxMb} MB`);
    if (!f.size) return fail('This file is empty. Choose another file.');
    setErr('');
    setReading(true);
    onStatus?.('reading');
    try {
      const data = await fileToBase64(f);
      if (n !== request.current) return;
      if (!data) return fail('Could not read this file. Choose it again.');
      onPick({ name: f.name, size: f.size, data });
      setReading(false);
      onStatus?.(undefined);
    } catch {
      if (n === request.current) fail('Could not read this file. Choose it again.');
    }
  };
  return (
    <div>
      <div
        role="group"
        aria-labelledby={`${id}-label`}
        aria-describedby={hint}
        aria-busy={reading}
        onDragOver={(e) => (e.preventDefault(), !disabled && setOver(true))}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          e.stopPropagation();
          void take(e.dataTransfer.files);
        }}
        className={cx('flex min-h-11 items-center gap-3 rounded-[10px] border border-dashed px-3 py-2 transition-colors', over ? 'border-accent bg-accent-soft' : 'border-line-2 bg-bg-1')}
      >
        {reading ? <LoaderCircle size={17} className="shrink-0 text-accent motion-safe:animate-spin" /> : <FileUp size={17} className="shrink-0 text-fg-3" />}
        {reading ? (
          <span role="status" className="text-[13.5px] text-fg-2">Reading file…</span>
        ) : value ? (
          <>
            <span className="min-w-0 flex-1 truncate text-[13.5px]" title={value.name} translate="no">{value.name}</span>
            <span className="tnum shrink-0 text-[12px] text-fg-3">{bytes(value.size)}</span>
            <button type="button" disabled={disabled} onClick={() => { onPick(null); clearError(); }} className="shrink-0 rounded-md p-1.5 text-fg-3 hover:bg-bg-2 hover:text-fg" aria-label="Remove the file">
              <X size={15} />
            </button>
          </>
        ) : (
          <span className="flex-1 text-[13.5px] text-fg-3">
            <button id={id} type="button" disabled={disabled} onClick={() => ref.current?.click()} className="min-h-7 font-medium text-accent hover:underline">
              Choose a file
            </button>{' '}
            <span className="max-sm:hidden">or drop it here</span>
          </span>
        )}
        <input
          ref={ref}
          type="file"
          disabled={disabled}
          hidden
          onChange={(e) => {
            if (e.target.files?.length) void take(e.target.files);
            e.target.value = '';
          }}
        />
      </div>
      {err && (
        <div role="alert" className="mt-1 flex items-start gap-2 text-[12.5px] text-err">
          <span className="min-w-0 flex-1 wrap-anywhere">{err}</span>
          <button type="button" disabled={disabled} className="min-h-6 text-fg-2 underline" onClick={clearError}>Dismiss</button>
        </div>
      )}
    </div>
  );
}

/** A project question: your projects by name; its value is the project's id (a name given is taken as its project). */
export function ProjectSelect({ id, value, onChange, required, disabled, className, hint, invalid }: { id?: string; value: string; onChange: (v: string) => void; required?: boolean; disabled?: boolean; className?: string; hint?: string; invalid?: boolean }) {
  const spaces = useSpaces();
  const picked = spaces?.find((s) => s.id === value || s.name === value);
  // A project that is gone (a remembered answer, an old run's) is no answer.
  useEffect(() => {
    if (value && spaces && !picked) onChange('');
  }, [value, spaces, picked]);
  return (
    <select id={id} aria-required={required} aria-describedby={hint} aria-invalid={invalid} className={cx(inputCls, 'max-w-[360px] pr-8', className)} value={picked?.id ?? ''} disabled={disabled || !spaces} onChange={(e) => onChange(e.target.value)}>
      <option value="">{required ? 'Pick a project…' : 'None'}</option>
      {(spaces ?? []).map((s) => (
        <option key={s.id} value={s.id} translate="no">
          {s.name}
        </option>
      ))}
    </select>
  );
}

interface FieldInputProps {
  f: AppField;
  id?: string;
  value: string;
  onChange: (v: string) => void;
  file?: FileValue;
  onFile?: (v: FileValue | null) => void;
  onFileStatus?: (status: FileStatus) => void;
  disabled?: boolean;
  maxMb?: number;
  invalid?: boolean;
}

export function FieldInput({ f, id = `fld-${f.id}`, value, onChange, file, onFile, onFileStatus, disabled, maxMb = 25, invalid }: FieldInputProps) {
  const a11y = { 'aria-invalid': invalid || undefined, 'aria-describedby': invalid || f.help ? `${id}-hint` : undefined, 'aria-required': f.required };
  switch (f.type) {
    case 'long':
      return <Grow id={id} {...a11y} value={value} disabled={disabled} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />;
    case 'number':
      return <input id={id} {...a11y} className={inputCls} type="text" inputMode="decimal" value={value} disabled={disabled} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />;
    case 'date':
      return <input id={id} {...a11y} className={cx(inputCls, 'max-w-[240px]')} type="date" value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />;
    case 'choice': {
      const opts = f.options ?? [];
      if (f.multi) {
        // Several at once (an MCP server's form, an Ask a person step): the value has one per line.
        const picked = value.split('\n').filter(Boolean);
        const flip = (o: string) => onChange((picked.includes(o) ? picked.filter((x) => x !== o) : opts.filter((x) => x === o || picked.includes(x))).join('\n'));
        return (
          <div role="group" aria-invalid={invalid} aria-describedby={a11y['aria-describedby']} aria-labelledby={`${id}-label`} className="flex flex-wrap gap-1.5">
            {opts.map((o) => (
              <button
                key={o}
                type="button"
                role="checkbox"
                aria-checked={picked.includes(o)}
                disabled={disabled}
                onClick={() => flip(o)}
                className={cx(
                  'inline-flex min-h-8.5 max-w-full items-center gap-1.5 rounded-full px-3.5 py-1 text-[13.5px] wrap-anywhere ring-1 transition-colors ring-inset',
                  picked.includes(o) ? 'bg-accent-soft font-medium text-accent ring-accent/40' : 'bg-bg-1 text-fg-2 ring-line-2 hover:bg-bg-2 hover:text-fg',
                )}
              >
                {picked.includes(o) && <Check size={14} aria-hidden className="shrink-0" />}
                {o}
              </button>
            ))}
          </div>
        );
      }
      // A few short options read best as chips; many as a list.
      if (opts.length <= 5 && opts.join('').length <= 60)
        return (
          <div role="radiogroup" {...a11y} aria-labelledby={`${id}-label`} className="flex flex-wrap gap-1.5">
            {opts.map((o) => (
              <button
                key={o}
                type="button"
                role="radio"
                aria-checked={value === o}
                disabled={disabled}
                onClick={() => onChange(value === o && !f.required ? '' : o)}
                className={cx(
                  'min-h-8.5 max-w-full rounded-full px-3.5 py-1 text-[13.5px] wrap-anywhere ring-1 transition-colors ring-inset',
                  value === o ? 'bg-accent-soft font-medium text-accent ring-accent/40' : 'bg-bg-1 text-fg-2 ring-line-2 hover:bg-bg-2 hover:text-fg',
                )}
              >
                {o}
              </button>
            ))}
          </div>
        );
      return (
        <select id={id} {...a11y} className={cx(inputCls, 'pr-8')} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
          <option value="">{f.required ? 'Pick one…' : 'None'}</option>
          {opts.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      );
    }
    case 'yesno':
      return (
        <div className="flex h-9 items-center gap-2.5">
          <Switch on={value === 'Yes'} onChange={(on) => onChange(on ? 'Yes' : 'No')} label={f.label} disabled={disabled} />
          <span className="text-[13.5px] text-fg-2">{value === 'Yes' ? 'Yes' : 'No'}</span>
        </div>
      );
    case 'file':
      return <FilePick id={id} hint={a11y['aria-describedby']} value={file} onPick={(v) => onFile?.(v)} onStatus={onFileStatus} disabled={disabled} maxMb={maxMb} />;
    case 'project':
      return <ProjectSelect id={id} hint={a11y['aria-describedby']} invalid={invalid} value={value} onChange={onChange} required={f.required} disabled={disabled} />;
    default:
      return <input id={id} {...a11y} className={inputCls} value={value} disabled={disabled} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} autoComplete="off" />;
  }
}

export function AppForm({
  fields,
  idPrefix = 'fld',
  values,
  files,
  onChange,
  onFile,
  onFileStatus,
  paired,
  own,
  errors,
  disabled,
  maxMb,
  below,
}: {
  fields: AppField[];
  idPrefix?: string;
  values: FormValues;
  files: FormFiles;
  onChange: (id: string, v: string) => void;
  onFile: (id: string, v: FileValue | null) => void;
  onFileStatus?: (id: string, status: FileStatus) => void;
  paired?: boolean;
  own?: boolean;
  errors?: Record<string, string>;
  disabled?: boolean;
  maxMb?: number;
  /** What shows under a question besides its help (the app's page: Remember for all apps). */
  below?: (f: AppField) => ReactNode;
}) {
  if (!fields.length) return <div className="text-[13.5px] text-fg-3">No questions to answer: press Run.</div>;
  const half = paired && pairedFields(fields);
  return (
    <div className={paired ? '@container/fields' : undefined}>
      <div className={paired ? 'grid grid-cols-1 gap-4 @[480px]/fields:grid-cols-2' : 'space-y-4.5'}>
        {fields.map((f) => (
          <div
            key={f.id}
            data-error={errors?.[f.id] ? true : undefined}
            className={cx(
              'min-w-0 wrap-anywhere',
              half && !half.has(f.id) && 'col-span-full',
              paired && '[&_input]:min-w-0 [&_input[type=date]]:max-w-full [&_select]:max-w-full max-sm:[&_input]:text-[16px] max-sm:[&_textarea]:text-[16px] max-sm:[&_select]:text-[16px]',
            )}
          >
            <label htmlFor={`${idPrefix}-${f.id}`} id={`${idPrefix}-${f.id}-label`} className="mb-1.5 flex items-baseline gap-1 text-[13.5px] font-medium" translate={own ? 'no' : undefined}>
              {f.label}
              {f.required && (
                <span className="text-err" aria-label="needed">
                  *
                </span>
              )}
            </label>
            <FieldInput
              f={f}
              id={`${idPrefix}-${f.id}`}
              invalid={!!errors?.[f.id]}
              value={values[f.id] ?? ''}
              onChange={(v) => onChange(f.id, v)}
              file={files[f.id]}
              onFile={(v) => onFile(f.id, v)}
              onFileStatus={(s) => onFileStatus?.(f.id, s)}
              disabled={disabled}
              maxMb={maxMb}
            />
            {errors?.[f.id] ? (
              <div id={`${idPrefix}-${f.id}-hint`} role="alert" className="mt-1 text-[12.5px] text-err">{errors[f.id]}</div>
            ) : f.help && (
              <div id={`${idPrefix}-${f.id}-hint`} className="mt-1 text-[12.5px] leading-snug text-fg-3" translate={own ? 'no' : undefined}>{f.help}</div>
            )}
            {below?.(f)}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * The questions filled in from About you that are folded away, in one quiet line of at most two lines, with Change: a
 * short fact as it is ("For Thessaloniki · metric · EUR"), a free text by its question and its start ("The compute you
 * have: A laptop and one 24 GB…"). What people wrote stays as written (translate="no").
 */
export function FoldedLine({ fields, values, onChange, className }: { fields: AppField[]; values: FormValues; onChange: () => void; className?: string }) {
  const { facts, texts } = foldedParts(fields, values);
  if (!facts.length && !texts.length) return null;
  return (
    <div className={cx('flex min-w-0 items-start gap-2 text-[12.5px] leading-snug text-fg-3', className)}>
      <span className="line-clamp-2 min-w-0">
        {facts.length > 0 && (
          <>
            For <span translate="no">{facts.join(' · ')}</span>
          </>
        )}
        {texts.map((t, i) => (
          <Fragment key={t.label}>
            {facts.length > 0 || i > 0 ? ' · ' : ''}
            {t.label}: <span translate="no">{t.value}</span>
          </Fragment>
        ))}
      </span>
      <button type="button" onClick={onChange} className="shrink-0 font-medium text-accent hover:underline">
        Change
      </button>
    </div>
  );
}

/** Share the launch form's parsing with tests, approval cards, and the public form. */
export function formErrors(fields: AppField[], values: FormValues, files: FormFiles, app?: string): Record<string, string> {
  return checkForm(fields, values, files, app).errors;
}
