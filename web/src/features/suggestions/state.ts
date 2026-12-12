// Suggestions in the Inbox (shared/suggestions.ts): the cards, the settings and how each kind did, from this machine's
// server, kept up to date by its 'suggestions' news (a pass ended, a card answered on another device).
import { create } from 'zustand';
import type { SuggestionKind, SuggestionSettings, SuggestionsState } from '@shared/suggestions';
import { api, post, put } from '../../lib/api';
import { onFeatureEvent } from '../../lib/featureEvents';
import { toastError } from '../../lib/store';

interface Store {
  state: SuggestionsState | null;
  /** A pass started from here is running (the server says when any is). */
  running: boolean;
  load: () => Promise<void>;
}

export const useSuggestions = create<Store>((set) => ({
  state: null,
  running: false,
  load: async () => {
    try {
      const state = await api<SuggestionsState>('/api/suggestions');
      set({ state, running: state.running });
    } catch {}
  },
}));

onFeatureEvent('suggestions', (e) => {
  const d = e.data as { running?: boolean; changed?: boolean } | null;
  if (typeof d?.running === 'boolean') useSuggestions.setState({ running: d.running });
  if (d?.changed || d?.running === false) void useSuggestions.getState().load();
});

/** Changes settings; the page shows what the server kept (a refused change is a toast). */
export async function saveSuggestionSettings(patch: Partial<SuggestionSettings>) {
  try {
    await put<SuggestionSettings>('/api/suggestions/settings', patch);
    await useSuggestions.getState().load();
  } catch (e) {
    toastError(e);
  }
}

/** What the person did with a card. */
export async function answerSuggestion(id: string, body: { action: 'do' | 'open' | 'snooze' | 'dismiss' | 'complete' | 'reopen'; until?: 'tomorrow' | 'week'; reason?: string }) {
  try {
    await post(`/api/suggestions/${encodeURIComponent(id)}/act`, body);
  } catch (e) {
    toastError(e);
  }
  await useSuggestions.getState().load();
}

export const KINDS: { value: SuggestionKind; label: string; hint: string }[] = [
  { value: 'pickup', label: 'Pick up', hint: 'Unfinished work: a session that ended on a question or failed, a to-do left, a branch with no pull request' },
  { value: 'heads-up', label: 'Heads-up', hint: 'A run or job that ended, a scheduled task that failed twice, a pull request whose checks fail, a usage limit that resets' },
  { value: 'related', label: 'Related', hint: 'Something new on the web that bears on a project, found with the app’s own search' },
  { value: 'reminder', label: 'Reminder', hint: 'What you said you would do, and plans with a date in your memory notes' },
];
