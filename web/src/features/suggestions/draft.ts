// Keep answers and source text out of URLs, browser history and server logs.
// Only a draft opened from this tab's Inbox can attach a session to a suggestion.
import type { Suggestion } from '@shared/suggestions';
import { go } from '../../lib/nav';
import { machineKey } from '../../lib/machine';

interface Review {
  id: string;
  title: string;
  prompt: string;
  cwd?: string;
  nonce: string;
}

const key = machineKey('wa.inboxReview');
let pending: Review | undefined;

export function openSuggestionDraft(card: Suggestion, answers: string[]) {
  const details = card.questions?.flatMap((q, i) => answers[i]?.trim() ? [q.text + '\n' + answers[i].trim()] : []) ?? [];
  const source = card.evidence?.[0]?.path ?? card.path;
  const reference = source && /^\/(s|experiments|apps\/runs)\//.test(source) ? [source] : [];
  const prompt = [card.prompt || card.title, ...details, ...reference].join('\n\n');
  const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
  pending = { id: card.id, title: card.title, prompt, cwd: card.cwd, nonce };
  try {
    sessionStorage.setItem(key, JSON.stringify(pending));
  } catch {}
  go('/?review=' + nonce);
}

export function clearSuggestionDraft(search?: string) {
  if (search && !suggestionDraft(search)) return;
  pending = undefined;
  try {
    sessionStorage.removeItem(key);
  } catch {}
}

export function suggestionDraft(search: string): Review | undefined {
  const nonce = new URLSearchParams(search).get('review');
  if (!nonce) return;
  try {
    pending ??= JSON.parse(sessionStorage.getItem(key) || 'null');
  } catch {}
  return pending?.nonce === nonce ? pending : undefined;
}
