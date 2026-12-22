// The same ready-made app can sit beside different categories when they help with the same task.
// Keep the sidebar and category links on the original categories, including ones people make.
import { appDesign } from '@shared/app-design';
import type { AppRecipe } from '@shared/apps';
import type { ReadyApp } from './api';
import type { Findable } from './find';

const TASKS = [
  { label: 'Plan a trip or a day out', ids: ['trip-planner', 'weather-outlook', 'place-explorer', 'whats-on', 'best-time-to-visit'] },
  { label: 'Work with documents and data', ids: ['document-qa', 'meeting-actions', 'chart-my-data', 'explain-contract', 'weekly-report', 'cover-letter'] },
  { label: 'Plan meals, shopping and savings', ids: ['fridge-recipes', 'meal-planner', 'compare-products', 'gift-ideas', 'savings-plan'] },
  { label: 'Find something to watch, read or play', ids: ['what-to-watch', 'book-finder', 'game-finder', 'team-tracker', 'match-preview'] },
  { label: 'Explore a topic', ids: ['deep-research', 'news-digest', 'explore', 'topic-timeline', 'quiz', 'lesson-plan'] },
  { label: 'Follow and compare research', ids: ['paper-radar', 'reading-list', 'literature-matrix', 'citation-alerts', 'new-model-watch', 'living-related-work'] },
  { label: 'Plan and run experiments', ids: ['gap-finder', 'research-sprint', 'sweep-planner', 'lab-notebook', 'annotation-workbench', 'reproduce-paper'] },
  { label: 'Prepare a paper for publication', ids: ['deadline-radar', 'figure-doctor', 'reviewer-simulator', 'rebuttal-workbench'] },
  { label: 'Make a talk, podcast or web app', ids: ['paper-to-talk', 'podcast-studio', 'small-web-app'] },
];

export function byTask(available: ReadyApp[]) {
  const left = new Map(available.map((t) => [t.id, t]));
  const groups = TASKS.map(({ label, ids }) => {
    const apps: ReadyApp[] = [];
    for (const id of ids) {
      const t = left.get(id);
      if (t) apps.push(t);
      left.delete(id);
    }
    return { label, apps };
  });
  // A new template is discoverable even before it has been placed in a group.
  if (left.size) groups.push({ label: 'More ready-made apps', apps: [...left.values()] });
  return groups.filter((group) => group.apps.length);
}

/** Only destinations shown as tabs. A saved and a newly run view can share titles. */
export function outputPages(a: AppRecipe): string[] {
  return [...new Set(a.ui?.pages.filter((p) => p.tab !== false).map((p) => p.title).filter(Boolean))];
}

/** Index both the concise tile text and the full description. Keep a user's own words literal. */
export function searchText(a: AppRecipe & { id: string }, tr: (s: string) => string): Findable {
  const builtIn = 'installed' in a;
  const texts = (...values: string[]) => {
    const words = values.filter(Boolean);
    return builtIn ? [...new Set([...words, ...words.map((s) => tr(s))])] : words;
  };
  return {
    name: texts(a.name),
    kind: texts(a.category ?? 'Other'),
    about: texts(
      a.description,
      builtIn ? appDesign(a.id)?.summary ?? '' : '',
      ...outputPages(a),
      ...a.fields.map((f) => f.label),
      ...a.answer.map((f) => f.label),
    ),
  };
}
