// Suggestions in the Inbox (server/suggestions): a few cards a day that say what you may want to do next, worked out
// from what the app keeps (sessions, runs, jobs, scheduled tasks, pull requests, memory) with one helper-model call. The
// types the server and the Inbox page share.

/** What a card is about: unfinished work, news on work in progress, something new that bears on it, or something you said you would do. */
export type SuggestionKind = 'pickup' | 'heads-up' | 'related' | 'reminder';
export const SUGGESTION_KINDS: SuggestionKind[] = ['pickup', 'heads-up', 'related', 'reminder'];
export const isSuggestionKind = (k: unknown): k is SuggestionKind => SUGGESTION_KINDS.includes(k as SuggestionKind);

/** The words each kind goes by on the cards and in Settings. */
export const KIND_LABEL: Record<SuggestionKind, string> = { pickup: 'Pick up', 'heads-up': 'Heads-up', related: 'Related', reminder: 'Reminder' };

/** Working and attention are linked to an actual session. Opening a draft never changes the status. */
export type SuggestionStatus = 'new' | 'working' | 'attention' | 'done' | 'snoozed' | 'dismissed' | 'faded';

export interface SuggestionEvidence {
  text: string;
  at: number;
  path?: string;
  link?: string;
}

/** Only the person choosing how to finish the task can opt into automatic checks. */
export const COMPLETION_RULES = ['manual', 'mail', 'merge', 'run', 'job'] as const;
export type CompletionRule = (typeof COMPLETION_RULES)[number];

export interface Suggestion {
  id: string;
  kind: SuggestionKind;
  /** The card's headline, in a line. */
  title: string;
  /** Why now, in a sentence or two. */
  why: string;
  /** The editable draft for a new session. A purely informational card has none. */
  prompt?: string;
  /** The folder a delegated session starts in, and the project it belongs to. */
  cwd?: string;
  space?: string;
  /** Where Open goes in the app (a session, a run, a page). */
  path?: string;
  /** A page outside the app (a Related card's link). */
  link?: string;
  /** The session, run or job it is about. */
  about?: string;
  status: SuggestionStatus;
  evidence?: SuggestionEvidence[];
  questions?: { text: string; options?: string[] }[];
  session?: string;
  rule?: CompletionRule;
  attention?: string;
  completion?: SuggestionEvidence;
  completedAt?: number;
  /** When it was made, and when it comes back if snoozed. */
  at: number;
  snoozeUntil?: number;
}

/** The share of cards of this kind that were completed. */
export interface KindStats {
  kind: SuggestionKind;
  shown: number;
  acted: number;
  dismissed: number;
  /** acted / shown, 0 to 1; null before any card of the kind was shown. */
  rate: number | null;
}

/** What the last pass did. */
export interface PassInfo {
  id: string;
  at: number;
  /** How it started: the morning's time, the person's return after a day or more, or Run now. */
  trigger: 'morning' | 'return' | 'manual' | 'activity';
  /** Cards it made. */
  made: number;
  /** What the model call cost, in US dollars (0: none was made, or it is not priced). */
  costUsd: number;
  /** Whether a model was asked (a quiet day has nothing to ask about). */
  asked: boolean;
  /** In a line: what happened when no card came of it ("Nothing new to suggest", "Left out: over the cost cap"). */
  note?: string;
}

export interface SuggestionSettings {
  on: boolean;
  continuous: boolean;
  connected: boolean;
  /** Local time of the morning pass, "HH:MM". */
  time: string;
  kinds: SuggestionKind[];
  /** The Custom model that writes the cards, by its id; "helper" is Settings → Models → Helper model. */
  model: string;
  /** The most one pass may cost, in US dollars. */
  capUsd: number;
}

export const DEFAULT_SUGGESTION_SETTINGS: SuggestionSettings = { on: false, continuous: false, connected: false, time: '08:00', kinds: [...SUGGESTION_KINDS], model: 'helper', capUsd: 0.25 };

/** The most cards a pass makes, and how long an unanswered card stays. */
export const MOST_PER_PASS = 5;
export const FADE_AFTER_MS = 7 * 24 * 60 * 60 * 1000;

/** What GET /api/suggestions says. */
export interface SuggestionsState {
  settings: SuggestionSettings;
  items: Suggestion[];
  stats: KindStats[];
  last?: PassInfo;
  /** Suggestions are off and the person was not asked yet: the Inbox offers them once. */
  offer: boolean;
  /** A pass is running now. */
  running: boolean;
  /** What a pass at most costs with the model chosen, from the cap: shown beside the switch. */
  costNote: string;
}

/** "08:00" as minutes after midnight, or null for anything else. */
export function minutesOf(time: string): number | null {
  const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(time.trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/** Minutes after midnight as "HH:MM". */
export const timeOf = (minutes: number): string => `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
