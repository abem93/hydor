// What the launch form shows, fills and checks. Keep this independent of React so the same rules
// cover a regular form, an earlier run and the first edition of an app with its own page.
import { appDesign } from '@shared/app-design';
import { appIssues } from '@shared/app-preflight';
import { answerOf, checkInputs, type AppField, type AppRecipe, type AppRun } from '@shared/apps';

type Values = Record<string, string>;
type Files = Record<string, { name: string }>;

export function launchFields(fields: AppField[], templateId?: string) {
  const order = templateId && appDesign(templateId)?.primary;
  // Short custom forms fit as they are. Give longer ones a starting point even with no required fields.
  const main = order ? order.flatMap((id) => fields.filter((f) => f.id === id)) : fields.slice(0, fields.length <= 4 ? fields.length : 2);
  for (const f of fields) if (f.required && !main.includes(f)) main.push(f);
  if (!main.length && fields.length) main.push(fields[0]);
  return { main, more: fields.filter((f) => !main.includes(f)) };
}

/** Keep related short fields together, especially paired dates, quantities and switches. */
export function pairedFields(fields: AppField[]): Set<string> {
  const paired = new Set<string>();
  const compact = (f: AppField) => {
    if (f.type === 'choice') {
      const opts = f.options ?? [];
      return !f.multi && (opts.length > 5 || opts.join('').length > 60 || opts.join('').length <= 22);
    }
    return f.type === 'date' || f.type === 'number' || f.type === 'text' || f.type === 'yesno';
  };
  const numeric = (f?: AppField) => f?.type === 'number' || f?.type === 'date';
  for (let i = 0; i < fields.length - 1; i++) {
    const a = fields[i], b = fields[i + 1], next = fields[i + 2];
    if (!compact(a) || !compact(b)) continue;
    if (a.type !== b.type && (a.type === 'yesno' || b.type === 'yesno')) continue;
    if (!numeric(a) && numeric(b) && numeric(next)) continue;
    if (a.type !== b.type && b.type === next?.type) continue;
    paired.add(a.id);
    paired.add(b.id);
    i++;
  }
  return paired;
}

// A project can also be a plain text question. Leave locations, commands and permissions to the
// person, even on apps where the example happens to include them. Never invent missing inputs.
function mayStart(f: AppField) {
  if (f.type === 'file' || f.type === 'project' || f.type === 'yesno') return false;
  const words = (f.id + ' ' + f.label).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ');
  return !/\b(commands?|cmd|shell|script|code|files?|projects?|folder|directory|path|repo|repository|approv\w*|allow|permissions?|consent)\b/i.test(words);
}

export function starters(recipe: Pick<AppRecipe, 'fields' | 'examples'>) {
  return (recipe.examples ?? []).flatMap((e) => {
    if (e.flow && e.flow !== 'run') return [];
    const inputs: Values = {};
    for (const f of recipe.fields) {
      if (!mayStart(f) || answerOf(f, e.inputs) == null) continue;
      const { values, errors } = checkInputs([f], e.inputs);
      const v = values[f.id];
      if (!errors.length && v && !/^(?:~?\/|[A-Za-z]:[\\/]|file:)/i.test(v)) inputs[f.id] = v;
    }
    return Object.keys(inputs).length ? [{ id: e.id, name: e.name, inputs }] : [];
  });
}

/** Keep edits (including deliberate blanks) and prefilled answers when changing or clearing examples. */
export function fillStarter(fields: AppField[], initial: Values, edited: Values, inputs: Values) {
  const applied: Values = {};
  for (const f of fields) {
    const k = f.id;
    if (Object.hasOwn(edited, k) || !Object.hasOwn(inputs, k)) continue;
    if (initial[k] && initial[k] !== f.default) continue;
    applied[k] = inputs[k];
  }
  return applied;
}

/** A rerun must be from this app and its main flow. File names in a run are never attachments. */
export function earlierInputs(id: string, again: string, fields: AppField[], run?: Pick<AppRun, 'app' | 'id' | 'flow' | 'inputs'>, oldFields?: AppField[]) {
  if (run?.id !== again || run.app !== id || run.flow || !run.inputs || typeof run.inputs !== 'object' || Array.isArray(run.inputs)) return null;
  const inputs: Values = {};
  for (const f of fields) {
    const old = oldFields?.find((q) => q.id === f.id || f.was?.includes(q.id));
    if (old?.type === 'file') continue;
    const v = answerOf(f, run.inputs);
    if (f.type !== 'file' && typeof v === 'string') inputs[f.id] = v;
  }
  return inputs;
}

/**
 * checkInputs gives messages by label, which need not be unique. Check each question separately
 * so errors always attach to the correct control. Then pass the normalized set to cross-field checks.
 */
export function checkForm(fields: AppField[], raw: Values, files: Files, templateId?: string) {
  const values: Values = {};
  const errors: Values = {};
  const reveal = new Set<string>();
  for (const f of fields) {
    const input = f.type === 'file' ? { [f.id]: files[f.id]?.name ?? '' } : raw;
    const checked = checkInputs([f], input);
    values[f.id] = checked.values[f.id] ?? '';
    if (!checked.errors.length) continue;
    errors[f.id] = checked.errors[0] === `${f.label}: needed` ? (f.type === 'file' ? 'Choose a file' : 'Needed') : checked.errors[0];
    reveal.add(f.id);
  }
  if (templateId) {
    for (const issue of appIssues(templateId, values)) {
      errors[issue.field] ??= issue.message;
      reveal.add(issue.field);
      for (const id of issue.related ?? []) reveal.add(id);
    }
  }
  return { errors, reveal };
}
