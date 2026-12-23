// A section can be visited in any order. Show the actual contents, including defaults,
// rather than treating an optional form, view or example as an unfinished step.
import { useId, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ClipboardList, FileOutput, FlaskConical, Palette, Settings2, Workflow } from 'lucide-react';
import type { AppRecipe } from '@shared/apps';
import { allSteps } from '@shared/app-manifest';
import { tr, trWith } from '../../i18n/runtime';
import { cx } from '../../components/ui';

const PARTS = [
  { value: 'does', label: 'What it does', icon: Workflow },
  { value: 'form', label: 'Form', icon: ClipboardList },
  { value: 'answer', label: 'Answer', icon: FileOutput },
  { value: 'design', label: 'Design', icon: Palette },
  { value: 'examples', label: 'Examples', icon: FlaskConical },
  { value: 'settings', label: 'Settings', icon: Settings2 },
] as const;

export type Part = typeof PARTS[number]['value'];

function summaries(recipe: AppRecipe, agent: string): Record<Part, string> {
  const steps = recipe.flow ? allSteps(recipe.flow.steps).length : 0;
  const questions = recipe.fields.length;
  const fields = recipe.answer.length;
  const pages = recipe.ui?.pages.length ?? 0;
  const examples = recipe.examples?.length ?? 0;
  return {
    does: recipe.flow ? steps === 1 ? tr('1 step') : trWith('{0} steps', steps) : recipe.prompt.trim() ? tr('One task') : tr('Write a task'),
    form: !questions ? tr('No questions') : questions === 1 ? tr('1 question') : trWith('{0} questions', questions),
    answer: !fields ? tr('Agent reply') : fields === 1 ? tr('1 field') : trWith('{0} fields', fields),
    design: !pages ? tr('Default view') : pages === 1 ? tr('1 page') : trWith('{0} pages', pages),
    examples: !examples ? tr('None yet') : examples === 1 ? tr('1 example') : trWith('{0} examples', examples),
    settings: agent,
  };
}

export function BuilderParts({ value, recipe, agent, onChange, children }: {
  value: Part;
  recipe: AppRecipe;
  agent: string;
  onChange: (part: Part) => void;
  children: ReactNode;
}) {
  const id = useId();
  const nav = useRef<HTMLElement>(null);
  const state = summaries(recipe, agent);
  const index = PARTS.findIndex((p) => p.value === value);
  const previous = PARTS[index - 1];
  const next = PARTS[index + 1];
  const change = (part: Part) => {
    onChange(part);
    nav.current?.querySelector<HTMLButtonElement>(`[data-part="${part}"]`)?.focus({ preventScroll: true });
  };
  return (
    <div className="grid min-w-0 items-start gap-3 @[66rem]:grid-cols-[188px_minmax(0,1fr)] @[66rem]:gap-5">
      <nav
        ref={nav}
        aria-label="Parts of the app"
        className="z-10 grid grid-cols-3 gap-1 rounded-2xl border border-line bg-panel p-1 @2xl:sticky @2xl:top-2 @2xl:grid-cols-6 @[66rem]:top-4 @[66rem]:grid-cols-1 @[66rem]:p-1.5"
      >
        {PARTS.map(({ value: v, label, icon: Icon }) => (
          <button
            key={v}
            type="button"
            data-part={v}
            aria-current={v === value ? 'step' : undefined}
            aria-controls={id}
            onClick={() => onChange(v)}
            className={cx(
              'flex min-w-0 items-center justify-center gap-2 rounded-xl px-1 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-accent @[66rem]:justify-start @[66rem]:gap-3 @[66rem]:px-3 @[66rem]:py-2.5 @[66rem]:text-left',
              value === v ? 'bg-accent-soft text-accent ring-1 ring-accent/30 ring-inset' : 'text-fg-2 hover:bg-bg-2 hover:text-fg',
            )}
          >
            <Icon aria-hidden size={17} className="hidden shrink-0 @[66rem]:block" />
            <span className="min-w-0">
              <span className="block text-[12.5px] leading-tight font-semibold wrap-anywhere @2xl:text-[13px]">{label}</span>
              <span translate="no" title={state[v]} className="mt-0.5 block truncate text-[11.5px] leading-tight text-fg-3 @[66rem]:text-[12px]">{state[v]}</span>
            </span>
          </button>
        ))}
      </nav>
      <div id={id} className="@container min-w-0 space-y-4">
        {children}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium">
          {previous && (
            <button type="button" onClick={() => change(previous.value)} className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-fg-2 hover:bg-bg-2 hover:text-fg">
              <ArrowLeft size={15} aria-hidden />
              {previous.label}
            </button>
          )}
          {next && (
            <button type="button" onClick={() => change(next.value)} className="ml-auto inline-flex min-h-10 items-center gap-2 rounded-lg bg-accent-soft px-3 text-accent hover:bg-accent/20">
              {next.label}
              <ArrowRight size={15} aria-hidden />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
