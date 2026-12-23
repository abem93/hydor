// Run on normalized answers (including starts and defaults), before starting any work.
// Use the same checks in the form, the agent's approval card and the run dispatcher.
// A recipe copied into a user's own app can change freely and does not inherit these limits.
export interface AppIssue {
  field: string;
  message: string;
  /** Show these questions as well so there is a way to correct a group of answers. */
  related?: string[];
}

type Range = [field: string, min: number, max?: number, fractional?: true];
const ranges: Record<string, Range[]> = {
  'trip-planner': [['days', 1, 21]],
  'lesson-plan': [['minutes', 1]],
  'paper-radar': [['count', 5, 40]],
  'new-model-watch': [['days', 0, 60], ['downloads', 0]],
  'living-related-work': [['most', 10, 150]],
  'gap-finder': [['ideas', 2, 8]],
  'reviewer-simulator': [['reviewers', 1, 5]],
  'paper-to-talk': [['minutes', 1]],
  'meal-planner': [['days', 1, 14], ['people', 1]],
  'annotation-workbench': [['size', 1, 1000]],
  'research-sprint': [['count', 1, 5], ['budget', 0.5, 1000, true]],
  'podcast-studio': [['liveliness', 0, 10, true]],
};

export const APP_MESSAGES = {
  whole: 'Enter a whole number.',
  minimum: 'Enter at least {0}.',
  range: 'Enter a number from {0} to {1}.',
  contract: 'Upload a contract or paste its text.',
  data: 'Upload a spreadsheet or paste the data.',
  examples: 'Choose a file, name a dataset or paste examples.',
  paper: 'Give a paper reference or upload its PDF.',
  dates: 'Choose an end date on or after the start date.',
  positive: 'Enter a value greater than zero.',
  nonnegative: 'Enter zero or more.',
};

export function appIssues(app: string | undefined, v: Record<string, string>): AppIssue[] {
  if (!app?.startsWith('tpl:')) return [];
  const id = app.slice(4);
  const issues: AppIssue[] = [];
  const add = (field: string, message: string, ...related: string[]) => issues.push({ field, message, related });
  for (const [field, min, max, fractional] of Object.hasOwn(ranges, id) ? ranges[id] : []) {
    if (!v[field]) continue;
    const n = Number(v[field]);
    if (!Number.isFinite(n)) continue; // checkInputs reports malformed numbers.
    if (!fractional && !Number.isInteger(n)) add(field, APP_MESSAGES.whole);
    else if (n < min || (max !== undefined && n > max)) {
      const message = max === undefined ? APP_MESSAGES.minimum : APP_MESSAGES.range.replace('{1}', String(max));
      add(field, message.replace('{0}', String(min)));
    }
  }
  switch (id) {
    case 'explain-contract':
      if (!v.contract && !v.text) add('contract', APP_MESSAGES.contract, 'text');
      break;
    case 'chart-my-data':
      if (!v.file && !v.data) add('file', APP_MESSAGES.data, 'data');
      break;
    case 'annotation-workbench':
      if (!v.file && !v.dataset && !v.texts) add('file', APP_MESSAGES.examples, 'dataset', 'texts');
      break;
    case 'reproduce-paper':
    case 'reviewer-simulator':
    case 'paper-to-talk':
      if (!v.paper && !v.upload) add('paper', APP_MESSAGES.paper, 'upload');
      break;
    case 'whats-on':
      if (v.from && v.to && v.to < v.from) add('to', APP_MESSAGES.dates, 'from');
      break;
    case 'figure-doctor':
      if (v.inches && Number(v.inches) <= 0) add('inches', APP_MESSAGES.positive);
      break;
    case 'savings-plan':
      if (v.target && Number(v.target) <= 0) add('target', APP_MESSAGES.positive);
      for (const field of ['monthly', 'rate']) if (Number(v[field]) < 0) add(field, APP_MESSAGES.nonnegative);
      break;
  }
  return issues;
}
