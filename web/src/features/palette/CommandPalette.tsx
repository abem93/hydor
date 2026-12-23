// Ctrl+K, or Search in the top bar: one box to find anything, like Spotlight. As you type it shows at once, by
// their words, the app's places and actions, every setting, themes and the sessions you have, with apps, tasks,
// assistants, skills, pages and connections (fetched when it opens); then what the server adds: sessions about
// the same thing in other words, messages that hold the words, memory notes, and files. With search by meaning
// on (Settings → Memory) things also match what they mean. The best match comes first, and among what matches
// what you use comes up: what you picked here before (most for what you typed the same) and the places you
// visit (usage.ts). A preview beside the list says more about the one picked, and opening it goes there: a
// setting opens its section and points at it, a message opens its session where it was said. Search in, beside
// the field, looks only in the places picked (scope.ts, kept for every device); with nothing typed, it lists
// what those places hold.
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { create } from 'zustand';
import { ArrowUpRight, BookOpen, Bot, BotMessageSquare, Boxes, Brain, Cable, CalendarClock, Check, ChevronDown, Clock, Compass, CornerDownLeft, Download, FileText, Globe, LayoutGrid, Layers, Library, LibraryBig, ListFilter, MessageSquareText, MessagesSquare, Search, Settings, Sparkles, Star, X } from 'lucide-react';
import { kindLabel } from '@shared/documents';
import { FIND_PLACES, matchItem, matchStrength, queryAffinity, queryWords, usageBoost, type FindPlace, type FindResponse, type FindUsage, type FoundBrowsing } from '@shared/find';
import { DEFAULT_ASSISTANT } from '@shared/assistants';
import type { SessionSummary } from '@shared/types';
import { api } from '../../lib/api';
import { MOD, ago, basename, bytes, dirname, markRuns, tildify, timeAgo } from '../../lib/format';
import { go, openFile, sessionPath } from '../../lib/nav';
import { isAdminUser, useApp, useSessions, useUI } from '../../lib/store';
import { AgentIcon } from '../../components/AgentIcon';
import { Button, cx, Kbd, MenuLabel, MenuSep, Popover, SheetsOnPhone, Throbber, useIsMobile, useSheets } from '../../components/ui';
import { ownBrowserHere, showDownload } from '../browser/browsing';
import { FileIcon } from '../documents/fileTypes';
import { folderName } from '../sessions/SessionList';
import { useAssistants, useAssistantsState } from '../assistants/state';
import { liveEntries, staticEntries, type Entry, type Group } from './catalog';
import { loadScope, setScope, useFindScope } from './scope';
import { loadUsage, notePick, useFindUsage } from './usage';
import { BigVisual, hasBigVisual, Thumb } from './visuals';

export const usePalette = create<{ open: boolean }>(() => ({ open: false }));
export const openPalette = () => usePalette.setState({ open: true });

// Sessions opened used to be counted in this browser alone; the server counts every visit now (usage.ts).
try {
  localStorage.removeItem('wa.frecency');
} catch {}

// ---- ranking ------------------------------------------------------------------------------------

/** One thing found, as the list shows it. */
interface Hit {
  entry: Entry;
  score: number;
  /** How strongly it matches (0 to 1, matchStrength): what use adds counts as much. */
  strength?: number;
  /** Parts of the title to mark. */
  marks?: [number, number][];
  /** Instead of the title, for a message (its words marked). */
  label?: ReactNode;
  sub?: string;
}

/** How much each kind counts against the others, for the best match and the order of the groups. */
const WEIGHT: Record<Group, number> = {
  Settings: 1,
  'Go to': 1,
  Actions: 0.95,
  Sessions: 0.95,
  Projects: 0.9,
  Guide: 0.9,
  Apps: 0.9,
  'Scheduled tasks': 0.9,
  Agents: 0.9,
  Skills: 0.85,
  Plugins: 0.85,
  Connections: 0.85,
  Pages: 0.85,
  'Images, videos and audio': 0.85,
  Themes: 0.8,
  Memory: 0.75,
  Files: 0.7,
  History: 0.7,
  Bookmarks: 0.85,
  Downloads: 0.7,
  'AI chats': 0.7,
  'Pages you read': 0.65,
  'In messages': 0.6,
};
/** Rows a group shows before "more". */
const SHOWN = 4;
/** With nothing typed and several places picked, rows each place lists before "more". */
const LISTED = 6;
/** Most rows a group shows. */
const MOST = 30;

/** The places Search in can look in (shared/find.ts), as its menu shows them, with the groups of results each holds. */
const PLACES: Record<FindPlace, { label: string; icon: ReactNode; groups: Group[] }> = {
  sessions: { label: 'Sessions', icon: <MessagesSquare size={15} />, groups: ['Sessions'] },
  messages: { label: 'Messages', icon: <MessageSquareText size={15} />, groups: ['In messages'] },
  spaces: { label: 'Projects', icon: <Boxes size={15} />, groups: ['Projects'] },
  // What was made and kept (pages, slides, documents, pictures…): in its project's Files, or with its conversation. It kept the id "pages", so a saved choice still works.
  pages: { label: 'Kept files', icon: <LibraryBig size={15} />, groups: ['Pages', 'Images, videos and audio'] },
  templates: { label: 'Apps', icon: <LayoutGrid size={15} />, groups: ['Apps'] },
  files: { label: 'Files', icon: <FileText size={15} />, groups: ['Files'] },
  memory: { label: 'Memory', icon: <Brain size={15} />, groups: ['Memory'] },
  tasks: { label: 'Scheduled tasks', icon: <CalendarClock size={15} />, groups: ['Scheduled tasks'] },
  assistants: { label: 'Agents', icon: <Bot size={15} />, groups: ['Agents'] },
  skills: { label: 'Skills', icon: <Library size={15} />, groups: ['Skills', 'Plugins'] },
  connections: { label: 'Connections', icon: <Cable size={15} />, groups: ['Connections'] },
  settings: { label: 'Settings', icon: <Settings size={15} />, groups: ['Settings', 'Themes'] },
  actions: { label: 'Go to and actions', icon: <Compass size={15} />, groups: ['Go to', 'Actions'] },
  guide: { label: 'Guide', icon: <BookOpen size={15} />, groups: ['Guide'] },
  // Your own browser, in the desktop app.
  browsing: { label: 'Browser', icon: <Globe size={15} />, groups: ['History', 'Bookmarks', 'Downloads', 'AI chats', 'Pages you read'] },
};
/** Your browsing's groups: what is found there is never counted as picked (nothing typed is kept for it). */
const BROWSING_GROUPS = new Set<Group>(['History', 'Bookmarks', 'Downloads', 'AI chats', 'Pages you read']);
const PLACE_OF = Object.fromEntries(FIND_PLACES.flatMap((p) => PLACES[p].groups.map((g) => [g, p]))) as Record<Group, FindPlace>;

/** Whether results of a group show, with these places picked (none: everywhere). */
const shows = (places: FindPlace[], g: Group) => !places.length || places.includes(PLACE_OF[g]);

/** Rank fusion: a list's first counts 1/8, its tenth 1/17. */
const rrf = (rank: number) => 1 / (8 + rank);
/** Picked for what was typed at least this much before: it shows even before it matches otherwise. */
const RECALL = 1;

function marked(title: string, marks?: [number, number][]): ReactNode {
  if (!marks?.length) return title;
  const out: ReactNode[] = [];
  let at = 0;
  marks.forEach(([a, b], i) => {
    if (a > at) out.push(title.slice(at, a));
    out.push(
      <mark key={i} className="rounded-[3px] bg-accent/25 text-fg">
        {title.slice(a, b)}
      </mark>,
    );
    at = b;
  });
  if (at < title.length) out.push(title.slice(at));
  return out;
}

function snippet(s: string): ReactNode {
  return markRuns(s).map((r, i) =>
    r.hit ? (
      <mark key={i} className="rounded-[3px] bg-accent/25 text-fg">
        {r.text}
      </mark>
    ) : (
      <span key={i}>{r.text}</span>
    ),
  );
}

/**
 * The agent a session started as (General, Researcher, one of yours), by name, while the app still has it; `usual`
 * for General, which most sessions are, so its name finds nothing by itself (Researcher's finds Researcher's sessions).
 */
function agentOf(s: { key: string; extra?: SessionSummary['extra'] }): { name: string; usual: boolean } | undefined {
  const id = (s.extra ?? useSessions.getState().byKey[s.key]?.extra)?.assistant;
  const a = typeof id === 'string' ? useAssistants.getState().state?.assistants.find((x) => x.id === id) : undefined;
  return a ? { name: a.name, usual: a.id === DEFAULT_ASSISTANT } : undefined;
}

function sessionEntry(s: { key: string; agent: SessionSummary['agent']; acpName?: string; title: string; cwd?: string; updatedAt?: number; firstPrompt?: string; archived?: boolean; extra?: SessionSummary['extra'] }, home?: string, find?: string): Entry {
  const agent = agentOf(s);
  return {
    id: `s:${s.key}${find ? `:${find}` : ''}`,
    group: 'Sessions',
    own: !!s.title,
    icon: <AgentIcon agent={s.agent} name={s.acpName} size={15} />,
    title: s.title || 'Untitled',
    where: [folderName(s.cwd, home), agent && !agent.usual ? agent.name : null].filter(Boolean).join(' · '),
    // An archived session is out of the sidebar's list, so the search box is where it is found again: said so.
    hint: s.archived ? 'Archived' : s.updatedAt ? timeAgo(s.updatedAt) : undefined,
    body: s.firstPrompt && s.firstPrompt !== s.title ? s.firstPrompt : undefined,
    facts: [
      ...(agent ? [['Agent', agent.name] as [string, string]] : []),
      ['Folder', tildify(s.cwd, home)],
      ['Last active', s.updatedAt ? timeAgo(s.updatedAt) : ''],
    ],
    opens: find ? 'Opens the session where it was said' : 'Opens the session',
    run: () => go(`${sessionPath(s.key)}${find ? `?find=${encodeURIComponent(find)}` : ''}`),
  };
}

/** A site as people read it: no scheme, no www.; a file's address is its path. */
const siteOf = (url: string) => url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^www\./i, '').replace(/[/?#].*$/s, '');
const plainAddress = (url: string) => url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');

/** A page of your history, a bookmark, a download or an AI chat the server found, as the list shows it. Opening one is never counted (see BROWSING_GROUPS). */
function browsingEntry(b: FoundBrowsing, home?: string): Entry {
  const at = timeAgo(b.at);
  const open = (url: string) => () => go(`/browser?url=${encodeURIComponent(url)}`);
  if (b.kind === 'chat')
    return {
      id: `chat:${b.id}`,
      group: 'AI chats',
      own: true,
      icon: <BotMessageSquare size={15} />,
      title: b.title,
      where: b.site,
      hint: at,
      body: b.line,
      facts: [
        ['Site', b.site ?? ''],
        ['Last changed', at],
      ],
      opens: 'Opens the chat in your browser’s AI chats',
      run: () => go(`/browser?panel=chats&chat=${encodeURIComponent(b.id)}`),
    };
  if (b.kind === 'page')
    return {
      id: `read:${b.id}`,
      group: 'Pages you read',
      own: true,
      icon: <FileText size={15} />,
      title: b.title,
      where: siteOf(b.url ?? ''),
      hint: at,
      body: b.line,
      facts: [
        ['Read', ago(b.at)],
        ['Address', plainAddress(b.url ?? '')],
      ],
      opens: 'Opens the page in a new tab of your browser',
      run: open(b.url ?? ''),
    };
  if (b.kind === 'history')
    return {
      id: `hist:${b.id}`,
      group: 'History',
      own: true,
      icon: <Clock size={15} />,
      title: b.title,
      where: siteOf(b.url ?? ''),
      hint: at,
      body: plainAddress(b.url ?? ''),
      facts: [
        ['Last visited', at],
        ['Visits', String(b.visits ?? 1)],
      ],
      opens: 'Opens the page in a new tab of your browser',
      run: open(b.url ?? ''),
    };
  if (b.kind === 'bookmark')
    return {
      id: `bm:${b.id}`,
      group: 'Bookmarks',
      own: true,
      icon: <Star size={15} />,
      title: b.title,
      where: b.folder || siteOf(b.url ?? ''),
      hint: at,
      body: plainAddress(b.url ?? ''),
      facts: [
        ['Folder', b.folder ?? ''],
        ['Added', at],
      ],
      opens: 'Opens the page in a new tab of your browser',
      run: open(b.url ?? ''),
    };
  const folder = b.path ? tildify(dirname(b.path), home) : '';
  return {
    id: `dl:${b.id}`,
    group: 'Downloads',
    own: true,
    icon: <Download size={15} />,
    title: b.title,
    where: folder || (b.url ? siteOf(b.url) : undefined),
    hint: at,
    meta: b.failed ? ['Did not finish'] : undefined,
    body: b.url ? plainAddress(b.url) : undefined,
    facts: [
      ['Folder', folder],
      ['Downloaded', at],
    ],
    opens: b.path ? 'Shows the file in its folder' : b.url ? 'Opens the page it came from, in a new tab of your browser' : 'Nothing to open: the download did not finish',
    unavailable: !b.path && !b.url,
    run: () => (b.path ? showDownload(b.path) : b.url ? open(b.url)() : undefined),
  };
}

/** Shown in Pages you read while Remember what pages say is off. */
const readsOffEntry = (): Entry => ({
  id: 'reads:off',
  group: 'Pages you read',
  icon: <FileText size={15} />,
  title: 'Remember what pages say is off',
  hint: 'Off',
  body: 'Turn it on and Hydor keeps the words of the pages you read, on this computer, so you can find a page by what it said.',
  opens: 'Opens Browser settings, where you can turn it on',
  run: () => go('/browser?panel=settings'),
});

interface Found {
  top: Hit | null;
  groups: { group: Group; hits: Hit[] }[];
}

function rank(q: string, all: Entry[], sessions: SessionSummary[], server: FindResponse | null, files: string[], fileInfo: Record<string, { size: number; mtime: number }>, usage: FindUsage | null, places: FindPlace[], home?: string): Found {
  const words = queryWords(q);
  const affinity = queryAffinity(usage, q);
  // Only the places picked (the server looked only there too).
  const entries = all.filter((e) => shows(places, e.group));
  if (!shows(places, 'Sessions')) sessions = [];
  const hits = new Map<string, Hit>();
  const add = (h: Hit) => {
    const was = hits.get(h.entry.id);
    if (!was) return void hits.set(h.entry.id, h);
    was.score += h.score;
    was.strength = Math.max(was.strength ?? 0, h.strength ?? 0);
  };
  // The page's own entries: by their words now, and by meaning once the server says.
  const byWords = entries
    .map((e) => ({ e, m: matchItem(e, words, q) }))
    .filter((x) => x.m.score > 0)
    .sort((a, b) => b.m.score - a.m.score);
  byWords.forEach(({ e, m }, i) => add({ entry: e, score: rrf(i) + (m.score >= 60 ? 0.15 : m.score >= 40 ? 0.07 : 0), marks: m.marks, strength: matchStrength(m.score) }));
  const known = new Map(entries.map((e) => [e.id, e]));
  // Alike in meaning holds about as well as a good match by words.
  server?.alike.forEach((c, i) => {
    const e = known.get(c.id);
    if (e) add({ entry: e, score: 0.8 * rrf(i), strength: 0.6 });
  });
  // Sessions: their titles and folders here, and what the server finds by title or meaning. Archived ones too (the
  // sidebar's list leaves them out, and this is where they are found), a little after the others.
  // The agent it started as counts as a word of its own (Tutor finds the sessions started as Tutor); General, which most are, does not.
  const agentWord = (s: SessionSummary) => {
    const a = agentOf(s);
    return a && !a.usual ? ` ${a.name}` : '';
  };
  sessions
    .map((s) => ({ s, m: matchItem({ title: s.title ?? '', keywords: `${folderName(s.cwd, home)} ${s.gitBranch ?? ''}${agentWord(s)}`, text: s.firstPrompt }, words, q) }))
    .filter((x) => x.m.score > 0)
    .sort((a, b) => Number(!!a.s.archived) - Number(!!b.s.archived) || b.m.score - a.m.score)
    .slice(0, 30)
    .forEach(({ s, m }, i) => add({ entry: sessionEntry(s, home), score: rrf(i) * (s.archived ? 0.6 : 1), marks: m.marks, strength: matchStrength(m.score) }));
  server?.sessions.forEach((s, i) => add({ entry: sessionEntry(s, home), score: 0.8 * rrf(i), strength: 0.6 }));
  server?.messages.forEach((m, i) => {
    const e = sessionEntry({ key: m.key, agent: m.agent, title: m.title, cwd: m.cwd, updatedAt: m.updatedAt }, home, q.trim());
    add({ entry: { ...e, id: `m:${m.key}:${m.ts ?? i}`, group: 'In messages', icon: <MessageSquareText size={15} />, body: m.snippet.replace(/[\u0001\u0002]/g, ''), hint: m.ts ? timeAgo(m.ts) : e.hint }, score: rrf(i), label: snippet(m.snippet), sub: m.title });
  });
  server?.notes.forEach((n, i) => {
    // Your profile has a section of its own in Settings → Memory, pointed at by its title.
    const profile = n.scope === 'global' && n.kind === 'profile';
    const where = profile ? 'Your profile' : n.scope === 'global' ? 'About you' : n.scope === 'repo' ? `Project · ${folderName(n.scopeKey, home)}` : 'A session';
    add({
      entry: {
        id: `note:${n.id}`,
        group: 'Memory',
        own: true,
        icon: <Brain size={15} />,
        title: n.text,
        where: `Memory › ${where}`,
        hint: timeAgo(n.updatedAt),
        body: n.text,
        facts: [['Kept', where]],
        opens: 'Opens Settings → Memory, at this note',
        run: () => go(`/settings?s=memory&find=${encodeURIComponent(profile ? 'Your profile' : n.text)}`),
      },
      score: rrf(i),
    });
  });
  // Your own browsing: each kind in the order the server gave it (words and meaning fused there).
  const seen: Record<string, number> = {};
  for (const b of server?.browsing ?? []) {
    const i = (seen[b.kind] = (seen[b.kind] ?? -1) + 1);
    add({ entry: browsingEntry(b, home), score: rrf(i), marks: matchItem({ title: b.title }, words, q).marks, strength: 0.6 });
  }
  files.forEach((p, i) => {
    const info = fileInfo[p];
    const folder = tildify(dirname(p), home);
    const kind = kindLabel(p);
    add({
      entry: {
        id: `f:${p}`,
        group: 'Files',
        icon: <FileIcon path={p} size={16} />,
        mark: <FileIcon path={p} size={40} />,
        title: basename(p),
        where: folder,
        hint: info ? timeAgo(info.mtime) : undefined,
        meta: [kind, ...(info ? [bytes(info.size)] : [])],
        place: [folder],
        visual: { type: 'file', path: p, size: info?.size },
        facts: [
          ['Kind', kind],
          ['Size', info ? bytes(info.size) : ''],
          ['Changed', info ? timeAgo(info.mtime) : ''],
          ['Folder', folder],
        ],
        opens: 'Opens the file',
        run: () => openFile(p),
      },
      score: rrf(i),
      marks: matchItem({ title: basename(p) }, words, q).marks,
    });
  });
  // What was picked for this query before shows at once, even before it matches by words or meaning.
  const byKey = new Map(sessions.map((s) => [`s:${s.key}`, s]));
  for (const [id, a] of affinity) {
    if (a < RECALL || hits.has(id)) continue;
    const e = known.get(id);
    const s = byKey.get(id);
    if (e) add({ entry: e, score: rrf(10) });
    else if (s && !s.archived) add({ entry: sessionEntry(s, home), score: rrf(10) });
  }
  // Then what is used comes up among what matches.
  const ranked = [...hits.values()]
    .filter((h) => shows(places, h.entry.group))
    .map((h) => ({ ...h, score: (h.score + usageBoost(usage, affinity, h.entry.id, h.entry.within, h.strength ?? 0.5)) * WEIGHT[h.entry.group] }))
    .sort((a, b) => b.score - a.score);
  const top = ranked[0] ?? null;
  const groups = new Map<Group, Hit[]>();
  for (const h of ranked.slice(1)) groups.set(h.entry.group, [...(groups.get(h.entry.group) ?? []), h]);
  // Remember what pages say is off: say so under the Browser's own results, with the way to turn it on.
  if (server?.readsOn === false && shows(places, 'Pages you read') && (places.includes('browsing') || groups.has('History') || ranked[0]?.entry.group === 'History')) groups.set('Pages you read', [{ entry: readsOffEntry(), score: 0 }]);
  return { top, groups: [...groups.entries()].map(([group, hits]) => ({ group, hits })) };
}

/** Suggested with nothing typed until use says otherwise. */
const SUGGEST = ['go:new', 'go:settings', 'sec:memory', 'go:usage', 'go:search-files'];

/** Listed with nothing typed when its place is picked: Settings' sections (not each option) and the guide's topics (not each section). */
const listed = (e: Entry) => (e.group === 'Settings' ? e.id.startsWith('sec:') : e.group === 'Guide' ? !e.id.includes('#') : true);

/**
 * With nothing typed: the sessions used last, and the places used most (a few suggestions before there are any).
 * With only some places picked: what each of them holds, the most used first (messages, memory and files wait for words).
 */
function start(sessions: SessionSummary[], entries: Entry[], usage: FindUsage | null, places: FindPlace[], home?: string): Found {
  const v = usage?.visits ?? {};
  const recent = sessions
    .filter((s) => !s.archived)
    .map((s) => {
      const u = v[`s:${s.key}`];
      return { s, t: Math.max(u?.at ?? 0, s.updatedAt ?? 0) + (u ? Math.log2(1 + u.n) * 3600_000 : 0) };
    })
    .sort((a, b) => b.t - a.t)
    .slice(0, places.length ? MOST : 5)
    .map(({ s }) => ({ entry: sessionEntry(s, home), score: 0 }));
  const use = (e: Entry) => (usage?.picks[e.id] ?? 0) + (v[e.id]?.n ?? 0);
  if (places.length) {
    const groups = new Map<Group, Hit[]>();
    if (places.includes('sessions') && recent.length) groups.set('Sessions', recent);
    const mine = entries
      .filter((e) => e.group !== 'Sessions' && shows(places, e.group) && listed(e))
      .map((entry, i) => ({ entry, i, n: use(entry) }))
      .sort((a, b) => b.n - a.n || a.i - b.i);
    for (const { entry } of mine) groups.set(entry.group, [...(groups.get(entry.group) ?? []), { entry, score: 0 }]);
    const order = (g: Group) => FIND_PLACES.indexOf(PLACE_OF[g]);
    return {
      top: null,
      groups: [...groups.entries()].sort((a, b) => order(a[0]) - order(b[0])).map(([group, hits]) => ({ group, hits: hits.slice(0, MOST) })),
    };
  }
  const used = entries
    .filter((e) => e.group !== 'Sessions' && use(e) >= 1)
    .sort((a, b) => use(b) - use(a))
    .slice(0, 5);
  const suggested = [...used, ...SUGGEST.map((id) => entries.find((e) => e.id === id)).filter((e): e is Entry => !!e && !used.includes(e))].slice(0, 5);
  return { top: null, groups: [...(recent.length ? [{ group: 'Sessions' as Group, hits: recent }] : []), { group: 'Go to' as Group, hits: suggested.map((entry) => ({ entry, score: 0 })) }] };
}

// ---- the box ------------------------------------------------------------------------------------

export function CommandPalette() {
  const open = usePalette((s) => s.open);
  const mobile = useIsMobile();
  const sessions = useSessions((s) => s.byKey);
  // The agents, which sessions are found by and named with (loaded once, kept current).
  const agents = useAssistantsState();
  const home = useApp((s) => s.boot?.home);
  const root = useUI((s) => s.explorerRoot);
  const defaultCwd = useApp((s) => s.boot?.defaultCwd);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [live, setLive] = useState<Entry[]>([]);
  const [server, setServer] = useState<FindResponse | null>(null);
  const [files, setFiles] = useState<string[]>([]);
  const [fileInfo, setFileInfo] = useState<Record<string, { size: number; mtime: number }>>({});
  const [busy, setBusy] = useState(false);
  const [more, setMore] = useState<Set<Group>>(new Set());
  const usage = useFindUsage((s) => s.usage);
  const places = useFindScope((s) => s.places);
  const scope = places.join(',');
  const [picking, setPicking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const close = () => usePalette.setState({ open: false });
  // Where it looks, as kept on the server, from the start (the box opens that way at once).
  useEffect(() => loadScope(), []);
  // Another place picked: the list starts again from its top.
  useEffect(() => {
    setSel(0);
    setMore(new Set());
  }, [scope]);
  const donePicking = useCallback(() => {
    setPicking(false);
    if (!mobile) inputRef.current?.focus();
  }, [mobile]);

  // Opening starts afresh, and fetches what changes.
  const base = useMemo(() => (open ? staticEntries() : []), [open]);
  useEffect(() => {
    if (!open) return;
    setQ('');
    setSel(0);
    setServer(null);
    setFiles([]);
    setFileInfo({});
    setMore(new Set());
    setPicking(false);
    let alive = true;
    liveEntries().then((l) => alive && setLive(l));
    void loadUsage();
    return () => {
      alive = false;
    };
  }, [open, base]);
  const entries = useMemo(() => [...base, ...live], [base, live]);

  // What the server adds, a moment after typing stops.
  useEffect(() => {
    const term = q.trim();
    if (!open || !term) {
      setServer(null);
      setFiles([]);
      setFileInfo({});
      setBusy(false);
      return;
    }
    const ctl = new AbortController();
    setBusy(true);
    const t = setTimeout(() => {
      const dir = root || defaultCwd;
      Promise.all([
        // The search of sessions, memory and pages is the owner's: a non-admin account's box shows its files only.
        isAdminUser(useApp.getState().authInfo) ? api<FindResponse>(`/api/find?q=${encodeURIComponent(term)}${scope ? `&in=${scope}` : ''}${ownBrowserHere() ? '&browsing=1' : ''}`, { signal: ctl.signal }).catch(() => null) : Promise.resolve(null),
        term.length >= 2 && dir && shows(places, 'Files')
          ? api<{ files: string[] }>(`/api/fs/find?root=${encodeURIComponent(dir)}&q=${encodeURIComponent(term)}`, { signal: ctl.signal }).catch(() => null)
          : Promise.resolve(null),
      ]).then(([r, f]) => {
        if (ctl.signal.aborted) return;
        setServer(r);
        const found = (f?.files ?? []).slice(0, 5);
        setFiles(found);
        setBusy(false);
        // The files show at once; their sizes and times join them when they arrive.
        void Promise.all(found.map((p) => api<{ exists: boolean; size?: number; mtime?: number; dir?: boolean }>(`/api/fs/stat?path=${encodeURIComponent(p)}`, { signal: ctl.signal }).then((st) => [p, st] as const).catch(() => null))).then((all) => {
          if (ctl.signal.aborted) return;
          const info: Record<string, { size: number; mtime: number }> = {};
          for (const x of all) if (x?.[1].exists && x[1].size != null && x[1].mtime != null) info[x[0]] = { size: x[1].size, mtime: x[1].mtime };
          setFileInfo(info);
        });
      });
    }, 140);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [q, open, scope]); // eslint-disable-line react-hooks/exhaustive-deps

  const found = useMemo<Found>(() => {
    if (!open) return { top: null, groups: [] };
    // A program's own subagents show in their lead, not on their own.
    const list = Object.values(sessions).filter((s) => !s.subagentOf);
    return q.trim() ? rank(q, entries, list, server, files, fileInfo, usage, places, home) : start(list, entries, usage, places, home);
  }, [open, q, entries, sessions, agents, server, files, fileInfo, usage, places, home]);

  // The rows, in order, for the keys: the best match, then each group's (and its "more"). With nothing typed a
  // group lists everything, or with several places picked, a few of each.
  type Row = { kind: 'hit'; hit: Hit; group?: Group; first?: boolean } | { kind: 'more'; group: Group; n: number };
  const rows = useMemo<Row[]>(() => {
    const out: Row[] = [];
    if (found.top) out.push({ kind: 'hit', hit: found.top });
    const limit = q.trim() ? SHOWN : places.length > 1 ? LISTED : MOST;
    for (const g of found.groups) {
      const all = more.has(g.group);
      const shown = g.hits.slice(0, all ? MOST : limit);
      shown.forEach((hit, i) => out.push({ kind: 'hit', hit, group: g.group, first: i === 0 }));
      if (!all && g.hits.length > limit) out.push({ kind: 'more', group: g.group, n: g.hits.length - limit });
    }
    return out;
  }, [found, more, q, places]);

  useEffect(() => setSel((v) => Math.min(v, Math.max(0, rows.length - 1))), [rows.length]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  if (!open) return null;
  const pick = (i: number) => {
    const r = rows[i];
    if (!r) return;
    if (r.kind === 'more') return setMore((m) => new Set(m).add(r.group));
    close();
    // Nothing is kept of what was typed to find your browsing.
    if (!BROWSING_GROUPS.has(r.hit.entry.group)) notePick(r.hit.entry.id, q);
    r.hit.entry.run();
  };
  const current = rows[sel];

  return createPortal(
    <div
      className="scrim holds fixed inset-0 z-[55] flex items-center justify-center [--scrim:0.45] md:p-4"
      onPointerDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-label="Search"
        // Escape from inside the preview (its video player) closes the box too; the field handles its own.
        onKeyDown={(e) => e.key === 'Escape' && !e.defaultPrevented && !picking && close()}
        className={cx(
          'anim-modal-soft flex w-full flex-col overflow-hidden bg-bg-1 shadow-2xl',
          mobile ? 'h-full pt-[var(--safe-top)]' : 'h-[min(570px,89dvh)] max-w-[840px] rounded-[18px] border border-line-2',
        )}
      >
        <div className="flex shrink-0 items-center gap-2 border-b border-line bg-panel pr-2 pl-3 md:pr-3 md:pl-4">
          <Search size={19} className="shrink-0 text-fg-3" />
          <input
            ref={inputRef}
            autoFocus
            role="combobox"
            aria-label="Search"
            aria-expanded
            aria-controls="find-list"
            aria-activedescendant={current ? `find-${sel}` : undefined}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
              setMore(new Set());
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                // The Search in menu closes first (it closes itself on Escape too).
                if (picking) setPicking(false);
                else if (q) setQ('');
                else close();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (rows.length) setSel((v) => Math.min(v + 1, rows.length - 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSel((v) => Math.max(v - 1, 0));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                pick(sel);
              }
            }}
            placeholder={mobile || places.length ? 'Search…' : 'Search settings, sessions, apps, notes, files…'}
            enterKeyHint="go"
            className="h-14 min-w-0 flex-1 bg-transparent px-0.5 text-base caret-accent outline-none placeholder:text-fg-3 focus-visible:outline-none md:h-[58px]"
          />
          {busy && <Throbber className="text-fg-3" />}
          <SearchIn places={places} open={picking} onOpen={() => setPicking((o) => !o)} onClose={donePicking} mobile={mobile} />
          {mobile ? (
            <button onClick={close} className="press h-11 shrink-0 px-1 text-[15px] text-accent">
              Cancel
            </button>
          ) : (
            <button
              onClick={() => {
                if (!q) return close();
                setQ('');
                setSel(0);
                inputRef.current?.focus();
              }}
              aria-label={q ? 'Clear' : 'Close'}
              className="press grid size-8 shrink-0 place-items-center rounded-lg text-fg-3 hover:bg-bg-2 hover:text-fg"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <div className="flex min-h-0 flex-1">
          <div
            ref={listRef}
            id="find-list"
            role="listbox"
            aria-label="Search"
            className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain px-[7px] pt-1 pb-[max(12px,var(--safe-bottom))]"
          >
            {!rows.length && (
              <div role="status" className="px-3 py-12 text-center text-[13.5px] wrap-anywhere text-fg-3">
                <div>{busy ? 'Looking…' : q.trim() ? `Nothing found for “${q.trim()}”` : places.length ? 'Type to search' : 'Type to search everything'}</div>
                {!busy && q.trim() && places.length > 0 && (
                  <Button size="sm" variant="secondary" icon={<Layers size={14} />} onClick={() => setScope([])} className="mt-3">
                    Search everywhere
                  </Button>
                )}
              </div>
            )}
            {rows.map((r, i) => {
              const head =
                r.kind === 'hit' &&
                (i === 0 && !r.group ? 'Best match' : r.first ? (!q.trim() && r.group === 'Sessions' ? 'Recent sessions' : !q.trim() && !places.length && r.group === 'Go to' ? 'Suggestions' : r.group) : null);
              return (
                <div key={r.kind === 'hit' ? `${r.group ?? 'top'}:${r.hit.entry.id}` : `more:${r.group}`}>
                  {head && <div className="px-2.5 pt-2 pb-1 text-[11.5px] font-medium text-fg-3">{head}</div>}
                  <button
                    id={`find-${i}`}
                    role="option"
                    aria-selected={i === sel}
                    data-i={i}
                    onMouseMove={() => sel !== i && setSel(i)}
                    onClick={() => pick(i)}
                    className={cx(
                      'flex min-h-11 w-full items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-left focus-visible:-outline-offset-2 md:min-h-[34px]',
                      i === sel && 'bg-accent-soft inset-ring inset-ring-accent/15',
                    )}
                  >
                    {r.kind === 'hit' ? (
                      <Result hit={r.hit} />
                    ) : (
                      <span className="flex items-center gap-2.5 text-[12.5px] font-medium text-accent">
                        <ChevronDown size={14} className="w-4 shrink-0" />
                        {r.n} more in {r.group}
                      </span>
                    )}
                    {i === sel && <CornerDownLeft size={12} className="shrink-0 text-fg-3 max-md:hidden" />}
                  </button>
                </div>
              );
            })}
          </div>
          {!mobile && current && (
            <div
              key={current.kind === 'hit' ? current.hit.entry.id : current.group}
              className={cx(
                'flex w-[45%] min-w-0 flex-col overflow-y-auto overscroll-contain border-l border-line bg-sidebar p-5 pb-2 wrap-anywhere [&>*]:shrink-0',
                current.kind === 'hit' && current.hit.entry.visual ? 'gap-2' : 'gap-3',
              )}
            >
              {current.kind === 'hit' ? (
                <Preview hit={current.hit} onOpen={() => pick(sel)} />
              ) : (
                <button onClick={() => pick(sel)} className="flex items-center gap-2 self-start rounded-lg p-2 text-[13px] font-medium text-accent hover:bg-bg-2">
                  <ChevronDown size={14} />
                  {current.n} more in {current.group}
                </button>
              )}
            </div>
          )}
        </div>
        {!mobile && (
          <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-line px-4 py-2 text-[11px] text-fg-3">
            <span className="flex items-center gap-1">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> to move
            </span>
            <span className="flex items-center gap-1">
              <Kbd>↵</Kbd> to open
            </span>
            <span className="flex items-center gap-1">
              <Kbd>esc</Kbd> to close
            </span>
            <span className="flex-1" />
            <span
              className="flex items-center gap-1"
              title={server?.meaning ? 'Things also match what they mean, in other words' : 'Turn on search by meaning in Settings → Memory to also find things by what they mean'}
            >
              <Sparkles size={12} className={server?.meaning ? 'text-accent' : undefined} />
              {server?.meaning ? 'Words and meaning' : 'Words'}
            </span>
            <span className="flex items-center gap-1">
              <Kbd>{MOD}K</Kbd>
            </span>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/** Search in, beside the field: everywhere, or only the places picked, and the menu to pick them. */
function SearchIn({ places, open, onOpen, onClose, mobile }: { places: FindPlace[]; open: boolean; onOpen: () => void; onClose: () => void; mobile: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={ref}
        type="button"
        onClick={onOpen}
        // A click here leaves the typing where it was.
        onMouseDown={(e) => e.preventDefault()}
        aria-expanded={open}
        aria-haspopup="dialog"
        title={places.length ? `Search in: ${places.map((p) => PLACES[p].label).join(', ')}` : 'Search in: everywhere'}
        className={cx(
          'press flex h-10 min-w-10 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2 text-[12px] md:h-8',
          mobile ? 'max-w-[34%]' : 'max-w-[45%]',
          places.length ? 'bg-accent-soft text-accent' : 'bg-bg-2 text-fg-2 hover:text-fg',
          open ? 'inset-ring inset-ring-accent/50' : 'hover:bg-bg-3',
        )}
      >
        <ListFilter size={15} className="shrink-0" />
        <span className="sr-only">Search in</span>
        {(places.length > 0 || !mobile) && <ScopeName places={places} />}
        {!mobile && <ChevronDown size={12} className={cx('shrink-0 opacity-60 transition-transform duration-200', open && 'rotate-180')} />}
      </button>
      <SheetsOnPhone.Provider value>
        {/* As wide as its longest name needs (a language's names may be longer), two by two. */}
        <Popover anchor={ref} open={open} onClose={onClose} align="end" z={56} title="Search in" className="md:min-w-[410px] md:p-2">
          <ScopeMenu places={places} />
        </Popover>
      </SheetsOnPhone.Provider>
    </>
  );
}

/** What Search in is set to: Everywhere, a place or two by name, or how many. */
function ScopeName({ places }: { places: FindPlace[] }) {
  if (!places.length) return <span className="truncate">Everywhere</span>;
  if (places.length > 2) return <span className="truncate">{`${places.length} places`}</span>;
  return (
    <span className="flex min-w-0 items-center">
      {places.map((p, i) => (
        <Fragment key={p}>
          {i > 0 && <span className="shrink-0">,&nbsp;</span>}
          <span className="truncate">{PLACES[p].label}</span>
        </Fragment>
      ))}
    </span>
  );
}

/** The places, two by two: tick some to look only there, none (Everywhere) to look in all of them. */
function ScopeMenu({ places }: { places: FindPlace[] }) {
  const sheet = useSheets();
  // Your own browser is in the desktop app: elsewhere every other place picked is everywhere.
  const flip = (p: FindPlace) => {
    const next = places.includes(p) ? places.filter((x) => x !== p) : [...places, p];
    const rest = FIND_PLACES.filter((x) => x !== 'browsing');
    setScope(!ownBrowserHere() && rest.every((x) => next.includes(x)) ? [] : next);
  };
  return (
    // A click here leaves the typing where it was.
    <div onMouseDown={(e) => e.preventDefault()}>
      {!sheet && <MenuLabel>Search in</MenuLabel>}
      <PlaceRow icon={<Layers size={15} />} label="Everywhere" on={!places.length} onClick={() => setScope([])} />
      <MenuSep />
      <div className="grid grid-cols-2 gap-x-1 max-[320px]:grid-cols-1">
        {FIND_PLACES.filter((p) => p !== 'browsing' || ownBrowserHere() || places.includes(p)).map((p) => (
          <PlaceRow key={p} icon={PLACES[p].icon} label={PLACES[p].label} on={places.includes(p)} onClick={() => flip(p)} />
        ))}
      </div>
      <div className="px-2.5 pt-1.5 pb-1 text-[11.5px] text-fg-3">{places.length ? 'Kept for your next searches, on every device' : 'Pick places to search only those'}</div>
    </div>
  );
}

/**
 * A place in the menu, ticked when it is looked in: its tick keeps its room either way, so ticking moves nothing,
 * and a long name takes a second line where the menu is narrow (a phone) rather than being cut.
 */
function PlaceRow({ icon, label, on, onClick }: { icon: ReactNode; label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cx(
        'press flex min-h-11 w-full items-center gap-1.5 rounded-lg px-2 py-1 text-left text-[13px] md:min-h-9 md:gap-2.5 md:px-2.5 md:text-[13.5px]',
        on ? 'bg-accent-soft font-medium text-accent' : 'text-fg hover:bg-bg-2',
      )}
    >
      <span className={cx('flex w-4 shrink-0 items-center justify-center', !on && 'text-fg-3')}>{icon}</span>
      <span className="min-w-0 flex-1 leading-tight wrap-anywhere">{label}</span>
      <Check size={14} strokeWidth={2.5} className={cx('shrink-0', !on && 'invisible')} />
    </button>
  );
}

/** Facts whose values are names people gave or paths (a project, a folder, a model): never translated. */
const OWN_FACTS = new Set(['Folder', 'Project', 'Made with', 'Agent']);

/** Parts side by side with a mark between them, each its own text (translated alone, or not at all). */
const joinParts = (parts: ReactNode[], mark: string) =>
  parts.map((p, k) => (
    <Fragment key={k}>
      {k > 0 && <span aria-hidden="true">{mark}</span>}
      {p}
    </Fragment>
  ));

/** A session's folder and agent, a message's session title and browsing addresses keep their original names. */
const ownPlace = (e: Entry) => e.group === 'Sessions' || e.group === 'In messages' || BROWSING_GROUPS.has(e.group);

/** Keep the whole row width for the title, with its folder or other context on the next line. */
function Result({ hit }: { hit: Hit }) {
  const e = hit.entry;
  const sub = hit.sub ?? e.where;
  return (
    <>
      {e.visual ? <Thumb v={e.visual} size={38} /> : <span className="grid w-4 shrink-0 place-items-center text-fg-3">{e.icon}</span>}
      <span className="min-w-0 flex-1">
        <span translate={e.visual || e.own ? 'no' : undefined} className="block truncate text-[14px] leading-5 font-medium text-fg md:text-[13.5px] md:leading-[18px]">
          {hit.label ?? marked(e.title, hit.marks)}
        </span>
        {e.visual ? (
          <MetaLine e={e} />
        ) : sub && sub !== e.group ? (
          <span translate={ownPlace(e) ? 'no' : undefined} className="block truncate text-[12px] leading-4 text-fg-3 md:text-[11.5px]">{sub}</span>
        ) : null}
      </span>
      {e.hint && <span className="max-w-[28%] shrink-0 truncate text-[11.5px] text-fg-3">{e.hint}</span>}
    </>
  );
}

/** A result's line of facts under its title: the app's words (translated), then where it is kept and its description, as people wrote them. */
function MetaLine({ e }: { e: Entry }) {
  const parts: ReactNode[] = [
    ...(e.meta ?? []).map((m) => <span>{m}</span>),
    ...(e.place ?? []).map((p) => <span translate="no">{p}</span>),
    ...(e.note ? [<span translate="no" className="opacity-80">{e.note}</span>] : []),
  ];
  return parts.length ? <span className="mt-0.5 block truncate text-[12px] text-fg-3">{joinParts(parts, ' · ')}</span> : null;
}

/** Where a picture, a page or a file is: Files, then its project and folder (a file: its folder), as people named them. */
function WhereLine({ e }: { e: Entry }) {
  const parts: ReactNode[] = [...(e.visual?.type === 'file' ? [] : [<span>Files</span>]), ...(e.place ?? []).map((p) => <span translate="no">{p}</span>)];
  return parts.length ? <div className="mt-0.5 text-[12px] break-words text-fg-3">{joinParts(parts, ' › ')}</div> : null;
}

/** More about the one picked: where it is, what it says, and where opening it goes. */
function Preview({ hit, onOpen }: { hit: Hit; onOpen: () => void }) {
  const e = hit.entry;
  const facts = (e.facts ?? []).filter(([, v]) => v);
  return (
    <>
      {e.visual && hasBigVisual(e.visual) ? (
        <BigVisual v={e.visual} title={e.title} onOpen={onOpen} />
      ) : (
        <div className="flex items-center gap-2 text-[12px] font-medium text-fg-3">
          {e.mark ?? e.icon}
          {e.group}
        </div>
      )}
      <div>
        <h2 translate={e.visual || e.own ? 'no' : undefined} className="text-base leading-snug font-semibold tracking-tight text-fg">
          {e.group === 'In messages' ? hit.sub : marked(e.title, hit.marks)}
        </h2>
        {e.visual ? <WhereLine e={e} /> : e.where && e.where !== e.group && <div translate={ownPlace(e) ? 'no' : undefined} className="mt-1 text-[12px] text-fg-3">{e.where}</div>}
      </div>
      {e.group === 'In messages' ? (
        <div translate="no" className="rounded-xl bg-bg-2 px-3 py-2.5 text-[13px] leading-relaxed text-fg-2">{hit.label}</div>
      ) : (
        e.body && e.body !== e.title && (
          <div translate={e.own || e.note || e.visual?.type === 'media' ? 'no' : undefined} className="line-clamp-[12] text-[13px] leading-relaxed whitespace-pre-wrap text-fg-2">
            {e.body}
          </div>
        )
      )}
      {facts.length > 0 && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[12px]">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-fg-3">{k}</dt>
              <dd translate={OWN_FACTS.has(k) ? 'no' : undefined} className="min-w-0 text-fg-2">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {e.unavailable ? (
        <div role="status" className="text-[12px] text-fg-3">{e.opens}</div>
      ) : (
        <button onClick={onOpen} className="press -ml-2 flex items-center gap-2 self-start rounded-lg px-2 py-1 text-left text-[12.5px] font-medium text-accent hover:bg-bg-2">
          {e.opens ?? e.title}
          <ArrowUpRight size={14} className="shrink-0" />
        </button>
      )}
    </>
  );
}
