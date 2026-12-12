// Task suggestions and their evidence, kept in the Inbox after delegation.
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BellRing, ChevronDown, ChevronRight, Clock, Lightbulb, ListChecks, Newspaper, Play, ThumbsDown, X, type LucideIcon } from 'lucide-react';
import type { Suggestion, SuggestionKind } from '@shared/suggestions';
import { KIND_LABEL } from '@shared/suggestions';
import type { TimelineItem, TimelinePage } from '@shared/types';
import { Badge, Button, inputCls, MenuItem, Popover } from '../../components/ui';
import { api, post } from '../../lib/api';
import { ago } from '../../lib/format';
import { LOCALE } from '../../i18n/locale';
import { go, goFull } from '../../lib/nav';
import { toastError } from '../../lib/store';
import { openSuggestionDraft } from './draft';
import { answerSuggestion, useSuggestions } from './state';

const ICON: Record<SuggestionKind, LucideIcon> = {
  pickup: Play,
  'heads-up': BellRing,
  related: Newspaper,
  reminder: Clock,
};

function Thread({ session, active }: { session: string; active: boolean }) {
  const [messages, setMessages] = useState<TimelineItem[] | null>(null);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    let alive = true;
    setMessages(null);
    setMissing(false);
    const load = async () => {
      try {
        const page = await api<TimelinePage>(`/api/sessions/${encodeURIComponent(session)}/timeline?limit=200&whole=1`);
        if (alive) {
          setMessages(page.items.filter((item) => (item.kind === 'user' && item.meta !== 'note') || item.kind === 'assistant').slice(-5));
          setMissing(false);
        }
      } catch {
        if (alive) setMissing(true);
      }
    };
    void load();
    const timer = active
      ? setInterval(() => {
          if (document.visibilityState === 'visible') void load();
        }, 8000)
      : undefined;
    return () => {
      alive = false;
      if (timer) clearInterval(timer);
    };
  }, [session, active]);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-[12px] font-medium">Session thread</h4>
        <Button size="sm" variant="ghost" icon={<ArrowUpRight size={13} />} onClick={() => go(`/s/${encodeURIComponent(session)}`)}>
          Open session
        </Button>
      </div>
      {missing ? (
        <p className="text-[12px] text-fg-3">Session unavailable.</p>
      ) : !messages ? (
        <p className="text-[12px] text-fg-3">Loading…</p>
      ) : !messages.length ? (
        <p className="text-[12px] text-fg-3">No messages yet.</p>
      ) : (
        <div className="max-h-72 space-y-2 overflow-y-auto">
          {messages.map(
            (item) =>
              (item.kind === 'user' || item.kind === 'assistant') && (
                <div key={item.id} className="rounded-lg bg-bg-1 px-2.5 py-2 text-[12px]">
                  <div className="mb-1 text-fg-3">
                    {item.kind === 'user' ? 'You' : 'Agent'}
                    {item.ts ? ` · ${ago(item.ts)}` : ''}
                  </div>
                  <div translate="no" className="line-clamp-4 whitespace-pre-wrap break-words">
                    {item.text}
                  </div>
                </div>
              ),
          )}
        </div>
      )}
    </div>
  );
}

function Detail({ c, close }: { c: Suggestion; close: () => void }) {
  const [answers, setAnswers] = useState<string[]>([]);
  const snoozeRef = useRef<HTMLButtonElement>(null);
  const [snooze, setSnooze] = useState(false);
  const [why, setWhy] = useState<string | null>(null);
  useEffect(() => {
    setAnswers([]);
    setWhy(null);
    setSnooze(false);
  }, [c.id]);
  const open = () => {
    if (c.link) window.open(c.link, '_blank', 'noopener,noreferrer');
    else if (c.path) goFull(c.path);
  };
  return (
    <div className="min-w-0 rounded-xl border border-line bg-panel p-3.5 space-y-4">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div translate="no" className="text-[14px] font-medium break-words">
            {c.title}
          </div>
          <p translate="no" className="mt-1 text-[12.5px] text-fg-2 whitespace-pre-wrap break-words">
            {c.why}
          </p>
          <div className="mt-1 text-[12px] text-fg-3">{ago(c.at)}</div>
        </div>
        <button type="button" aria-label="Close details" className="text-fg-3 hover:text-fg" onClick={close}>
          <X size={16} />
        </button>
      </div>
      {c.attention && (
        <div className="rounded-lg border border-warn/45 p-2.5 text-[12.5px]">
          <div className="font-medium">Needs attention</div>
          <div className="mt-1 whitespace-pre-wrap break-words">
            {c.attention}
          </div>
        </div>
      )}
      {!!c.evidence?.length && (
        <div className="space-y-2">
          <h4 className="text-[12px] font-medium">Source evidence</h4>
          {c.evidence.map((e, i) => (
            <div key={i} className="text-[12px] text-fg-2">
              <div translate="no" className="whitespace-pre-wrap break-words">
                {e.text}
              </div>
              <div className="mt-0.5 flex flex-wrap gap-2 text-fg-3">
                <time dateTime={new Date(e.at).toISOString()} title={new Date(e.at).toLocaleString(LOCALE)}>
                  {ago(e.at)} · {new Date(e.at).toLocaleString(LOCALE)}
                </time>
                {e.link ? (
                  <a href={e.link} target="_blank" rel="noopener noreferrer" className="underline">
                    Open source
                  </a>
                ) : e.path ? (
                  <button type="button" className="underline" onClick={() => goFull(e.path!)}>
                    Open source
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
      {c.completion && (
        <div className="space-y-1 text-[12px]">
          <h4 className="font-medium">Completion evidence</h4>
          <p className="whitespace-pre-wrap break-words text-fg-2">
            {c.completion.text}
          </p>
          <div className="flex gap-2 text-fg-3">
            <time dateTime={new Date(c.completion.at).toISOString()} title={new Date(c.completion.at).toLocaleString(LOCALE)}>
              {ago(c.completion.at)} · {new Date(c.completion.at).toLocaleString(LOCALE)}
            </time>
            {c.completion.path && (
              <button type="button" className="underline" onClick={() => goFull(c.completion!.path!)}>
                Open evidence
              </button>
            )}
          </div>
        </div>
      )}
      {c.session && <Thread session={c.session} active={c.status === 'working' || c.status === 'attention'} />}
      {c.status === 'new' && c.prompt && !!c.questions?.length && (
        <div className="space-y-3">
          <h4 className="text-[12px] font-medium">Add details (optional)</h4>
          {c.questions.slice(0, 3).map((q, i) => (
            <div key={i} className="space-y-1.5">
              <label htmlFor={`suggestion-${c.id}-question-${i}`} translate="no" className="block text-[12px] text-fg-2">
                {q.text}
              </label>
              {!!q.options?.length && (
                <div className="flex flex-wrap gap-1">
                  {q.options.map((option) => (
                    <Button
                      key={option}
                      size="sm"
                      variant={answers[i] === option ? 'primary' : 'secondary'}
                      onClick={() =>
                        setAnswers((a) => {
                          const next = [...a];
                          next[i] = option;
                          return next;
                        })
                      }
                    >
                      <span translate="no">{option}</span>
                    </Button>
                  ))}
                </div>
              )}
              <input
                id={`suggestion-${c.id}-question-${i}`}
                value={answers[i] ?? ''}
                onChange={(e) =>
                  setAnswers((a) => {
                    const next = [...a];
                    next[i] = e.target.value;
                    return next;
                  })
                }
                placeholder="Your answer (optional)"
                className={`${inputCls} w-full`}
              />
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-1.5">
        {c.status === 'new' && c.prompt && (
          <Button
            size="sm"
            variant="primary"
            onClick={() =>
              openSuggestionDraft(
                c,
                Array.from({ length: Math.min(c.questions?.length ?? 0, 3) }, (_, i) => answers[i]?.trim() ?? ''),
              )
            }
          >
            {'Review & delegate'}
          </Button>
        )}
        {(c.path || c.link) && !c.evidence?.some((e) => (c.path && e.path === c.path) || (c.link && e.link === c.link)) && (
          <Button size="sm" variant="secondary" icon={<ArrowUpRight size={14} />} onClick={open}>
            Open
          </Button>
        )}
        {c.status === 'done' ? (
          <Button size="sm" variant="secondary" onClick={() => void answerSuggestion(c.id, { action: 'reopen' })}>
            Reopen
          </Button>
        ) : (
          <Button size="sm" variant="secondary" onClick={() => void answerSuggestion(c.id, { action: 'complete' })}>
            Mark done
          </Button>
        )}
        {c.status === 'new' && (
          <>
            <Button ref={snoozeRef} size="sm" variant="ghost" icon={<Clock size={13} />} onClick={() => setSnooze((v) => !v)}>
              Snooze
            </Button>
            <Popover anchor={snoozeRef} open={snooze} onClose={() => setSnooze(false)} width={200}>
              <MenuItem
                onClick={() => (
                  setSnooze(false),
                  void answerSuggestion(c.id, {
                    action: 'snooze',
                    until: 'tomorrow',
                  })
                )}
              >
                Until tomorrow
              </MenuItem>
              <MenuItem
                onClick={() => (
                  setSnooze(false),
                  void answerSuggestion(c.id, {
                    action: 'snooze',
                    until: 'week',
                  })
                )}
              >
                Until next week
              </MenuItem>
            </Popover>
            <Button size="sm" variant="ghost" icon={<ThumbsDown size={13} />} onClick={() => setWhy(why === null ? '' : null)}>
              Not useful
            </Button>
          </>
        )}
      </div>
      {why !== null && (
        <form
          className="flex gap-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            void answerSuggestion(c.id, {
              action: 'dismiss',
              reason: why.trim() || undefined,
            });
          }}
        >
          <input
            autoFocus
            value={why}
            onChange={(e) => setWhy(e.target.value)}
            maxLength={300}
            placeholder="Why? (optional)"
            aria-label="Why it is not useful"
            className={`${inputCls} min-w-0 flex-1`}
          />
          <Button size="sm" type="submit">
            Done
          </Button>
        </form>
      )}
    </div>
  );
}

/** Offered once, while suggestions are off: what they are, what they cost, and a way to say no for good. */
function Offer() {
  const s = useSuggestions((x) => x.state)!;
  const [busy, setBusy] = useState(false);
  const answer = async (a: 'accepted' | 'declined') => {
    setBusy(true);
    try {
      await post('/api/suggestions/offer', { answer: a });
    } catch (e) {
      toastError(e);
    }
    await useSuggestions.getState().load();
    setBusy(false);
  };
  return (
    <div className="rounded-xl border border-line bg-panel px-3.5 py-3">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0 text-fg-3">
          <Lightbulb size={16} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[13.5px] font-medium">Get a few suggestions each weekday morning?</div>
          <div className="mt-0.5 text-[12.5px] text-fg-2">
            Cards here on what to pick up, what changed, what is new that bears on your work, and what you said you would do, each with a message ready to send.
            They are worked out on this computer from your sessions, runs, jobs and memory; one question goes to the helper model. Nothing starts without you.
          </div>
          <div className="mt-1 text-[12px] text-fg-3">{s.costNote}</div>
          <div className="mt-2.5 flex items-center gap-1.5">
            <Button size="sm" disabled={busy} onClick={() => void answer('accepted')}>
              Turn on
            </Button>
            <Button size="sm" variant="ghost" disabled={busy} onClick={() => void answer('declined')}>
              Not now
            </Button>
            <span className="text-[12px] text-fg-3">You can change this in Settings → Inbox.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Suggestions are grouped by their current task state. */
export function SuggestionCards() {
  const s = useSuggestions((x) => x.state);
  const running = useSuggestions((x) => x.running);
  const [selected, setSelected] = useState<string | null>(null);
  const [doneOpen, setDoneOpen] = useState(false);
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    void useSuggestions.getState().load();
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible' && useSuggestions.getState().state?.items.some((c) => c.status === 'working' || c.status === 'attention'))
        void useSuggestions.getState().load();
    }, 8000);
    return () => clearInterval(timer);
  }, []);
  if (!s) return null;
  if (s.offer && !s.items.length) return <Offer />;
  if (!s.settings.on && !s.items.length) return null;
  const groups = [
    {
      label: 'Needs attention',
      items: s.items.filter((c) => c.status === 'attention'),
    },
    { label: 'To do', items: s.items.filter((c) => c.status === 'new') },
    { label: 'Working', items: s.items.filter((c) => c.status === 'working') },
    { label: 'Done', items: s.items.filter((c) => c.status === 'done') },
  ].filter((group) => group.items.length);
  const current = s.items.find((c) => c.id === selected);
  return (
    <section data-tip="suggestions" className="space-y-3">
      <h3 className="flex items-center gap-1.5 px-1 text-[13px] font-medium">
        <ListChecks size={14} className="text-fg-3" />
        Suggestions <span className="font-normal text-fg-3">{running ? '· looking through your work…' : ''}</span>
      </h3>
      {s.offer && <Offer />}
      {!s.items.length && !running && (
        <div className="rounded-xl border border-dashed border-line px-3.5 py-3 text-[12.5px] text-fg-3">
          {s.last?.note && s.last.made === 0 ? `${s.last.note} ` : 'No suggestions right now. '}
          {s.settings.on && !s.settings.continuous ? `The next pass runs on weekday mornings at ${s.settings.time}.` : ''}
        </div>
      )}
      <div className={current ? 'grid grid-cols-1 gap-3 md:grid-cols-2 md:items-start' : ''}>
        <div className="min-w-0 space-y-4">
          {groups.map((group) => (
            <div key={group.label} className="space-y-1.5">
              {group.label === 'Done' ? (
                <button
                  type="button"
                  onClick={() => { if (current?.status === 'done') setSelected(null); setDoneOpen((v) => !v); }}
                  aria-expanded={doneOpen}
                  className="flex w-full items-center gap-1 px-1 text-left text-[12px] font-medium text-fg-2"
                >
                  {doneOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  {group.label}
                  <span className="font-normal text-fg-3">{group.items.length}</span>
                </button>
              ) : (
                <h4 className="flex items-center gap-1.5 px-1 text-[12px] font-medium text-fg-2">
                  {group.label}
                  <span className="font-normal text-fg-3">{group.items.length}</span>
                </h4>
              )}
              {(group.label !== 'Done' || doneOpen) &&
                group.items.map((c) => {
                  const Icon = ICON[c.kind];
                  return (
                    <div key={c.id}>
                      <button
                        type="button"
                        aria-pressed={selected === c.id}
                        onClick={() => setSelected(selected === c.id ? null : c.id)}
                        className={`flex w-full min-w-0 items-start gap-2 rounded-xl border bg-panel px-3 py-2.5 text-left ${selected === c.id ? 'border-accent' : 'border-line hover:border-fg-3'}`}
                      >
                        <Icon size={15} className="mt-0.5 shrink-0 text-fg-3" />
                        <span className="min-w-0 flex-1">
                          <span translate="no" className="block break-words text-[13px] font-medium">
                            {c.title}
                          </span>
                          <span translate="no" className="mt-0.5 block truncate text-[12px] text-fg-2">
                            {c.why}
                          </span>
                          <span className="mt-1 flex flex-wrap items-center gap-1.5">
                            <Badge tone="neutral">{KIND_LABEL[c.kind]}</Badge>
                            <span className="text-[12px] text-fg-3">{ago(c.completedAt ?? c.at)}</span>
                          </span>
                        </span>
                        <ChevronRight size={15} className="mt-0.5 shrink-0 text-fg-3" />
                      </button>
                      {!wide && current?.id === c.id && (
                        <div className="mt-2 md:hidden">
                          <Detail key={c.id} c={c} close={() => setSelected(null)} />
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          ))}
        </div>
        {wide && current && (
          <div className="sticky top-3 min-w-0">
            <Detail key={current.id} c={current} close={() => setSelected(null)} />
          </div>
        )}
      </div>
    </section>
  );
}
