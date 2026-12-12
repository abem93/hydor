// Settings → Capabilities → Inbox: suggestions in the Inbox: on or off, when the morning pass runs, which kinds, which model, what
// a pass may cost, a pass now, and how often each kind of card was used.
import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import type { SuggestionKind } from '@shared/suggestions';
import { KIND_LABEL } from '@shared/suggestions';
import { Button, inputCls, Switch, Throbber } from '../../components/ui';
import { api, post } from '../../lib/api';
import { LOCALE } from '../../i18n/locale';
import { timeAgo, usd } from '../../lib/format';
import { toast, toastError } from '../../lib/store';
import { Group, Row, Select, Stack } from '../settings/kit';
import { KINDS, saveSuggestionSettings, useSuggestions } from './state';

const CAPS = [0.05, 0.1, 0.25, 0.5, 1, 2];

interface Models {
  options: { value: string; label: string }[];
}

/** "3 of 8 used · 1 not useful", or that none was shown yet. */
const rateText = (s: { shown: number; acted: number; dismissed: number; rate: number | null }) =>
  s.rate === null ? 'No card yet' : `${s.acted} of ${s.shown} completed (${Math.round(s.rate * 100)}%)${s.dismissed ? ` · ${s.dismissed} marked not useful` : ''}`;

export function SuggestionsSettingsBody() {
  const st = useSuggestions((x) => x.state);
  const running = useSuggestions((x) => x.running);
  const [models, setModels] = useState<Models['options']>([]);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    void useSuggestions.getState().load();
    api<Models>('/api/helper')
      .then((m) => setModels(m.options.filter((o) => o.value !== 'auto')))
      .catch(() => {});
  }, []);
  if (!st) return <Throbber className="text-fg-3" />;
  const s = st.settings;
  const toggleKind = (k: SuggestionKind, on: boolean) => void saveSuggestionSettings({ kinds: on ? [...s.kinds, k] : s.kinds.filter((x) => x !== k) });
  const runNow = async () => {
    setBusy(true);
    try {
      const r = await post<{ info: { made: number; note?: string } }>('/api/suggestions/run', {});
      toast(r.info.made ? (r.info.made === 1 ? 'Made 1 suggestion' : `Made ${r.info.made} suggestions`) : (r.info.note ?? 'Nothing new to suggest'), 'ok');
    } catch (e) {
      toastError(e);
    }
    await useSuggestions.getState().load();
    setBusy(false);
  };
  const cap = CAPS.includes(s.capUsd) ? CAPS : [...CAPS, s.capUsd].sort((a, b) => a - b);
  const time = new Date(2024, 0, 1, Number(s.time.slice(0, 2)), Number(s.time.slice(3))).toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' });
  return (
    <Stack>
      <Group
        title="Suggestions"
        hint="A few cards a day in the Inbox: what to pick up, what changed, what is new that bears on your work, what you said you would do"
        info="The model gets a summary of recent work, completed suggestions and feedback. Confidential sessions and browsing are excluded. You can review the message and choose how to confirm completion before you start a session."
      >
        <Row label="Suggestions" hint={st.costNote} control={<Switch on={s.on} onChange={(on) => void saveSuggestionSettings({ on })} label="Suggestions" />} />
        <Row
          label="Morning pass"
          hint={`Weekdays at ${time}, and when you come back after more than a day away`}
          control={<input type="time" aria-label="Morning pass" value={s.time} disabled={!s.on} onChange={(e) => e.target.value && void saveSuggestionSettings({ time: e.target.value })} className={`${inputCls} w-32`} />}
        />
        <Row
          label="Check for new activity"
          hint="Look for new commitments and changes every three hours, including weekends. Each pass has its own cost cap."
          control={<Switch on={s.continuous} disabled={!s.on} onChange={(continuous) => void saveSuggestionSettings({ continuous })} label="Check for new activity" />}
        />
        <Row
          label="Mail, calendar and meeting notes"
          hint="Include recent excerpts from these sources in reminders. The suggestion model may receive them."
          control={<Switch on={s.connected} disabled={!s.on || !s.kinds.includes('reminder')} onChange={(connected) => void saveSuggestionSettings({ connected })} label="Mail, calendar and meeting notes" />}
        />
        <Row
          label="Suggestion model"
          hint="The model that writes the cards"
          control={
            <Select<string>
              label="Suggestion model"
              width={280}
              disabled={!s.on}
              value={s.model}
              options={[{ value: 'helper', label: 'The helper model', hint: 'Settings → Models → Helper model' }, ...models.map((m) => ({ value: m.value, label: m.label }))]}
              onChange={(model) => void saveSuggestionSettings({ model })}
            />
          }
        />
        <Row
          label="Most a pass may cost"
          hint="A pass cuts what it sends to stay under this, and skips the question when even a short one would not fit"
          control={<Select<string> label="Most a pass may cost" width={160} disabled={!s.on} value={String(s.capUsd)} options={cap.map((c) => ({ value: String(c), label: usd(c) }))} onChange={(v) => void saveSuggestionSettings({ capUsd: Number(v) })} />}
        />
        <Row
          label="Run now"
          hint={st.last ? `Last pass ${timeAgo(st.last.at)}: ${st.last.made ? (st.last.made === 1 ? 'made 1 card' : `made ${st.last.made} cards`) : (st.last.note ?? 'made no card')}${st.last.costUsd ? `, cost ${usd(st.last.costUsd)}` : ''}` : 'Looks through your recent work and makes the cards now'}
          control={
            <Button size="sm" icon={<Play size={13} />} disabled={!s.on || busy || running} onClick={() => void runNow()}>
              {busy || running ? 'Working…' : 'Run now'}
            </Button>
          }
        />
      </Group>
      <Group title="Kinds" hint="Turn a kind off and no card of it is made">
        {KINDS.map((k) => (
          <Row key={k.value} label={`${k.label} suggestions`} hint={k.hint} control={<Switch on={s.kinds.includes(k.value)} onChange={(on) => toggleKind(k.value, on)} label={`${k.label} suggestions`} />} />
        ))}
      </Group>
      <Group title="Acted on" hint="How often you finished a task out of all the suggestions of that kind. The next pass learns from completed work and what you mark not useful.">
        {st.stats.map((k) => (
          <Row key={k.kind} label={KIND_LABEL[k.kind]} control={<span className="text-[13px] text-fg-2">{rateText(k)}</span>} />
        ))}
      </Group>
    </Stack>
  );
}
