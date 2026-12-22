// Shared by the usual run form and the first run of an app that opens on its own page.
import { useMemo, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import type { AppField, AppRecipe } from '@shared/apps';
import { fromField } from '@shared/app-me';
import { cx } from '../../components/ui';
import { tr } from '../../i18n/runtime';
import { AppForm, FoldedLine, initialValues, type FileStatus, type FormFiles, type FormValues } from './Form';
import { checkForm, fillStarter, launchFields, starters } from './launch';
import type { HomeSettings } from './api';

function optionsLine(fields: AppField[], values: FormValues, files: FormFiles, template: boolean) {
  const words = (s: string) => template ? tr(s) : s;
  const picked = fields.flatMap((f) => {
    const v = f.type === 'file' ? files[f.id]?.name : values[f.id]?.trim();
    if (!v) return [];
    if (f.type === 'choice') return v.split('\n').map(words);
    if (f.type === 'project') return [words(f.label)];
    const value = f.type === 'yesno' ? tr(v) : v.length > 32 ? v.slice(0, 32) + '…' : v;
    return [`${words(f.label)} (${value})`];
  });
  return (picked.length ? picked : fields.map((f) => words(f.label))).join('  ·  ');
}

interface LaunchOptions {
  recipe: AppRecipe;
  templateId?: string;
  starts?: FormValues;
  given?: FormValues;
  earlier?: FormValues;
  home?: HomeSettings;
  disabled: boolean;
  below?: (field: AppField, values: FormValues) => ReactNode;
}

export function useLaunchForm({ recipe, templateId, starts = {}, given = {}, earlier, home, disabled, below }: LaunchOptions) {
  const { fields } = recipe;
  const { main, more } = useMemo(() => launchFields(fields, templateId), [fields, templateId]);
  const [expanded, setExpanded] = useState(() => more.some((f) => given[f.id] !== undefined));
  const [unfolded, setUnfolded] = useState(false);
  const [edits, setEdits] = useState<FormValues>({});
  const [files, setFiles] = useState<FormFiles>({});
  const [fileStatus, setFileStatus] = useState<Record<string, FileStatus>>({});
  const [checked, setChecked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const [keep, setKeep] = useState<Record<string, boolean>>({});
  // Layers instead of copying over the form: late settings and switching examples cannot overwrite
  // what has been typed, even if someone erased their answer. An example never writes About you.
  const initial = { ...initialValues(fields), ...(home?.inputs ?? starts), ...earlier, ...given };
  const examples = useMemo(() => starters(recipe), [recipe]);
  const [example, setExample] = useState<string>();
  const protectedValues = { ...starts, ...given, ...earlier, ...edits };
  const fills = (inputs: FormValues) => fillStarter(fields, initial, protectedValues, inputs);
  const selected = examples.find((e) => e.id === example);
  const applied = selected ? fills(selected.inputs) : {};
  const values = { ...initial, ...applied, ...edits };
  const choose = (e: typeof selected) => {
    setExample(e?.id);
    if (!e) return;
    const patch = fills(e.inputs);
    if (more.some((f) => patch[f.id] !== undefined)) setExpanded(true);
    setKeep((k) => ({ ...k, ...Object.fromEntries(Object.keys(patch).map((id) => [id, false])) }));
  };
  const fromAbout = (f: AppField) => !!f.from && (home ? home.started?.includes(f.id) : starts[f.id] !== undefined) && !!initial[f.id] && given[f.id] === undefined && !earlier;
  const folded = unfolded ? [] : more.filter(fromAbout);
  const secondary = more.filter((f) => !folded.includes(f));
  const remember = (f: AppField) => !home && !!fromField(f.from) && starts[f.id] === undefined && !!values[f.id]?.trim();
  const about = Object.fromEntries(fields.filter((f) => remember(f) && (keep[f.id] ?? !applied[f.id])).map((f) => [fromField(f.from)!, values[f.id]]));
  const check = () => checkForm(fields, values, files, templateId);
  const errors = checked ? check().errors : undefined;
  const blocked = Object.values(fileStatus).some(Boolean);
  const validate = () => {
    if (blocked) return false;
    const { errors, reveal } = check();
    setChecked(true);
    if (!Object.keys(errors).length) return true;
    if (folded.some((f) => reveal.has(f.id))) setUnfolded(true);
    if (more.some((f) => reveal.has(f.id))) setExpanded(true);
    requestAnimationFrame(() => {
      const first = root.current?.querySelector<HTMLElement>('[data-error]');
      first?.scrollIntoView({ block: 'center' });
      first?.querySelector<HTMLElement>('input:not([hidden]), textarea, select, button')?.focus({ preventScroll: true });
    });
    return false;
  };
  const common: Omit<ComponentProps<typeof AppForm>, 'fields'> = {
    values,
    files,
    errors,
    disabled,
    paired: true,
    own: !templateId,
    onChange: (k, v) => setEdits((x) => ({ ...x, [k]: v })),
    onFile: (k, v) => setFiles((x) => {
      const next = { ...x };
      if (v) next[k] = v;
      else delete next[k];
      return next;
    }),
    onFileStatus: (k, status) => setFileStatus((s) => ({ ...s, [k]: status })),
    below: (f) => {
      const extra = below?.(f, values);
      if (extra) return extra;
      if (fromAbout(f) && !Object.hasOwn(edits, f.id)) return <div className="mt-1 text-[12px] text-fg-3">From About you</div>;
      if (!remember(f)) return null;
      return (
        <label className="mt-1 inline-flex min-h-6 items-center gap-1.5 text-[12.5px] text-fg-3">
          <input type="checkbox" className="accent-[var(--accent)]" checked={keep[f.id] ?? !applied[f.id]} disabled={disabled} onChange={(e) => setKeep({ ...keep, [f.id]: e.target.checked })} />
          Remember for all apps
        </label>
      );
    },
  };
  const summary = optionsLine(secondary, values, files, !!templateId);
  const form = (
    <div ref={root} className="min-w-0 space-y-4">
      {!earlier && examples.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px]">
          <span className="mr-1 text-fg-3">Examples</span>
          {examples.length > 4 ? (
            <select aria-label="Use an example" value={example ?? ''} disabled={disabled} onChange={(e) => choose(examples.find((x) => x.id === e.target.value))} className="h-9 min-w-0 max-w-full rounded-lg border border-line-2 bg-bg-1 px-2 text-fg-2">
              <option value="">Choose an example</option>
              {examples.map((e) => <option key={e.id} value={e.id} translate="no">{e.name || Object.values(e.inputs)[0].slice(0, 60)}</option>)}
            </select>
          ) : examples.map((e) => (
            <button
              key={e.id}
              type="button"
              aria-pressed={e.id === example}
              disabled={disabled || (e.id !== example && !Object.keys(fills(e.inputs)).length)}
              onClick={() => choose(e.id === example ? undefined : e)}
              className={cx('min-h-7 rounded-lg px-2.5 py-1 text-left font-medium wrap-anywhere transition-colors disabled:opacity-50', e.id === example ? 'bg-accent-soft text-accent' : 'bg-bg-2 text-fg-2 hover:bg-bg-3 hover:text-fg')}
              translate={templateId && e.name ? undefined : 'no'}
            >
              {e.name || Object.values(e.inputs)[0].slice(0, 60)}
            </button>
          ))}
          {selected && (
            <div role="status" className="w-full pt-1 text-fg-3">
              Your edits and saved answers stay in place.{' '}
              <button type="button" disabled={disabled} className="font-medium text-accent hover:underline" onClick={() => choose(undefined)}>Clear example</button>
            </div>
          )}
        </div>
      )}
      {main.length > 0 ? <AppForm {...common} fields={main} /> : <p className="text-[14px] text-fg-2">Ready to run</p>}
      {folded.length > 0 && <FoldedLine fields={folded} values={values} onChange={() => { setUnfolded(true); setExpanded(true); }} />}
      {secondary.length > 0 && (
        <div className="border-t border-line pt-2">
          <button
            type="button"
            aria-expanded={expanded}
            className="flex min-h-10 w-full items-center gap-2 text-left text-fg-2 hover:text-fg"
            disabled={secondary.some((f) => !!fileStatus[f.id])}
            onClick={() => setExpanded(!expanded)}
          >
            <SlidersHorizontal size={15} className="shrink-0 text-fg-3" />
            <span className="text-[13.5px] font-medium">More options</span>
            <span className="min-w-0 flex-1 truncate text-[12.5px] text-fg-3" translate="no" title={summary}>{!expanded && summary}</span>
            <ChevronDown size={15} className={cx('shrink-0 text-fg-3', expanded && 'rotate-180')} />
          </button>
          {expanded && <div className="pt-2 pb-1"><AppForm {...common} fields={secondary} /></div>}
        </div>
      )}
    </div>
  );
  return { form, values, files, about, blocked, validate };
}
