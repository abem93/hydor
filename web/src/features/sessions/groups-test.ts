// Script tests for the sidebar's groups (groups.ts): a space's sessions in its group from the first, a folder's
// once two sessions work in it, never the folders no one picked, a worktree's under its main checkout, and the
// groups in their order. Build and run:
//   OUTDIR=dist/dev node scripts/build-server.mjs web/src/features/sessions/groups-test.ts && node dist/dev/groups-test.js
import assert from 'node:assert/strict';
import type { FolderOrigin, SessionFolder } from '@shared/sidebar';
import type { SpaceView } from '@shared/spaces';
import type { SessionSummary } from '@shared/types';
import { ACTIVE_MS, FOLDER_MIN, groupCount, groupItems, groupSessions, isFolded, sessionFolderId, unpickedFolders, type SessionGroup } from './groups';

const HOME = '/home/alex';
const now = new Date(2026, 10, 2, 15, 0);
const H = 3600_000;
let n = 0;
/** A session last at work `ago` before now, in `cwd`. */
const ses = (cwd: string | undefined, ago: number, more: Partial<SessionSummary> = {}): SessionSummary => ({
  key: `claude:${++n}`,
  agent: 'claude',
  id: String(n),
  title: `Session ${n}`,
  cwd,
  updatedAt: now.getTime() - ago,
  stats: { linesAdded: 0, linesRemoved: 0 } as SessionSummary['stats'],
  ...more,
});
const space = (id: string, name: string): SpaceView => ({ id, name, color: 'blue', folder: `${HOME}/Naget/Spaces/${id}`, createdAt: 0, sessions: 0, docs: 0, skills: 0 }) as SpaceView;
const unpicked = unpickedFolders(HOME, HOME, [`${HOME}/Naget`, `${HOME}/naget-apps`, `${HOME}/.naget-agent/worktrees`, `${HOME}/.naget-agent`, '/tmp']);
/** The list as the sidebar has it: newest first. */
const group = (list: SessionSummary[], o: { byFolder?: boolean; spaces?: SpaceView[]; origins?: Record<string, FolderOrigin[]>; folders?: SessionFolder[] } = {}) =>
  groupSessions(
    [...list].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0)),
    { now, byFolder: o.byFolder ?? true, spaces: o.spaces ?? [], unpicked, origins: o.origins, folders: o.folders },
  );
/** A folder you made. */
const box = (id: string, name: string, sp?: string): SessionFolder => ({ id, name, ...(sp ? { space: sp } : {}), createdAt: 0 });
/** A session put in a folder, in a project, or both. */
const inBox = (cwd: string | undefined, ago: number, folder?: string, sp?: string, more: Partial<SessionSummary> = {}) =>
  ses(cwd, ago, { ...more, extra: { ...(folder ? { folder } : {}), ...(sp ? { space: sp } : {}) } });
const shape = (gs: SessionGroup[]) => gs.map((g) => `${g.label}: ${g.items.map((s) => s.title).join(', ')}`);

let passed = 0;
const tests: [string, () => void][] = [];
const test = (name: string, fn: () => void) => tests.push([name, fn]);

test('a folder you picked gets a group once two sessions work in it; one session alone goes by day', () => {
  n = 0;
  const gs = group([ses(`${HOME}/code/shop`, 1 * H), ses(`${HOME}/code/shop`, 30 * H), ses(`${HOME}/code/blog`, 2 * H)]);
  assert.deepEqual(shape(gs), ['shop: Session 1, Session 2', 'Today: Session 3']);
  const shop = gs[0];
  assert.equal(shop.kind, 'folder');
  assert.equal(shop.id, `dir:${HOME}/code/shop`);
  assert.equal(shop.path, `${HOME}/code/shop`);
});

test('folders no one picked get none: home, the default folder, task folders, apps, worktrees, temporary ones', () => {
  n = 0;
  const dirs = [HOME, `${HOME}/Naget/2026-11-01-trip`, `${HOME}/naget-apps/trip/run-1`, `${HOME}/.naget-agent/worktrees/x`, '/tmp/scratch', '/'];
  const gs = group(dirs.flatMap((d, i) => [ses(d, (i + 1) * H + 1), ses(d, (i + 1) * H + 2)]));
  assert.deepEqual(
    gs.map((g) => g.kind),
    ['day'],
  );
  assert.equal(gs[0].items.length, 12);
  // Inside the home folder, a folder of your own is yours.
  assert.equal(unpicked(`${HOME}/code`), false);
  assert.equal(unpicked(`${HOME}/Naget`), true);
  assert.equal(unpicked(`${HOME}/Nagetful`), false, 'a folder that only starts with the same letters');
  assert.equal(unpicked(`${HOME}/code/`), false, 'a slash at the end');
});

test('a server too old to say which folders it makes: the usual places', () => {
  const old = unpickedFolders(HOME, '/srv/default', undefined);
  for (const d of [HOME, '/srv/default', `${HOME}/Naget/2026-11-01-x`, `${HOME}/naget-apps/a`, `${HOME}/.web-agent/worktrees/w`, '/tmp/t']) assert.equal(old(d), true, d);
  assert.equal(old(`${HOME}/code/shop`), false);
});

test('a space’s sessions are in its group from the first, whatever their folder; a deleted space’s go by folder', () => {
  n = 0;
  const thesis = space('sp1', 'Thesis');
  const gs = group(
    [
      ses(`${HOME}/Naget/Spaces/sp1`, 1 * H, { extra: { space: 'sp1' } }),
      ses(`${HOME}/code/shop`, 2 * H, { extra: { space: 'gone' } }),
      ses(`${HOME}/code/shop`, 3 * H),
    ],
    { spaces: [thesis] },
  );
  assert.deepEqual(shape(gs), ['Thesis: Session 1', 'shop: Session 2, Session 3']);
  assert.equal(gs[0].kind, 'space');
  assert.equal(gs[0].space, thesis);
  // Spaces not known yet (still loading): their sessions wait by day.
  assert.deepEqual(
    groupSessions([ses(`${HOME}/Naget/Spaces/sp1`, H, { extra: { space: 'sp1' } })], { now, byFolder: true, spaces: null, unpicked }).map((g) => g.kind),
    ['day'],
  );
});

test('a found project’s group says where its sessions came from; a project you made gets none', () => {
  n = 0;
  const found = { ...space('sp2', 'Found'), found: ['claude' as const] } as SpaceView;
  const made = space('sp3', 'Made');
  const gs = group(
    [
      ses(`${HOME}/code/found`, 1 * H, { source: 'vscode', extra: { space: 'sp2' } }),
      ses(`${HOME}/code/found`, 2 * H, { source: 'cli', extra: { space: 'sp2' } }),
      ses(`${HOME}/code/made`, 3 * H, { source: 'vscode', extra: { space: 'sp3' } }),
    ],
    { spaces: [found, made] },
  );
  assert.deepEqual(gs.map((g) => g.label), ['Found', 'Made']);
  assert.deepEqual(gs[0].from?.map((x) => x.agent), ['claude']);
  assert.equal(gs[1].from, undefined);
});

test('a session in a worktree counts for the checkout it was made from', () => {
  n = 0;
  const wt = { path: `${HOME}/.naget-agent/worktrees/shop-x`, branch: 'fix-x', base: 'main', repo: `${HOME}/code/shop` };
  const gs = group([ses(wt.path, 1 * H, { worktree: wt }), ses(`${HOME}/code/shop`, 2 * H)]);
  assert.deepEqual(shape(gs), ['shop: Session 1, Session 2']);
});

test('active, pinned and snoozed sessions keep their groups, and still count for their folder (an active one is in its folder too)', () => {
  n = 0;
  const live = { status: 'idle' } as unknown as SessionSummary['live'];
  const gs = group([
    ses(`${HOME}/code/shop`, 60_000, { live }),
    ses(`${HOME}/code/shop`, 2 * H),
    ses(`${HOME}/code/blog`, 3 * H, { pinned: true }),
    ses(`${HOME}/code/blog`, 4 * H),
    ses(`${HOME}/code/blog`, 5 * H, { snoozedUntil: now.getTime() + H }),
  ]);
  assert.deepEqual(shape(gs), ['Pinned: Session 3', 'Active: Session 1', 'shop: Session 1, Session 2', 'blog: Session 4', 'Snoozed: Session 5']);
});

test('Active includes recent finished sessions but excludes stale agents, even working or waiting ones', () => {
  n = 0;
  const recent = ses(HOME, ACTIVE_MS - 1);
  const boundary = ses(HOME, ACTIVE_MS);
  const stale = ['idle', 'working', 'waiting'].map((status) => ses(HOME, H, { live: { status, startedAt: now.getTime() - H, pendingApprovals: 0 } as SessionSummary['live'] }));
  const external = ses(HOME, H, { external: { status: 'idle', client: 'VS Code', pid: 1, since: now.getTime() - H } });
  const gs = group([recent, boundary, ...stale, external]);
  assert.deepEqual(gs.find((g) => g.kind === 'active')?.items.map((s) => s.key), [recent.key]);
  const expired = groupSessions([recent], { now: new Date(now.getTime() + 1), byFolder: false, spaces: [], unpicked });
  assert.equal(expired.some((g) => g.kind === 'active'), false);
});

test('sessions awaiting auto-resume stay Active beyond five minutes, until the scheduled resume is cleared', () => {
  const pending = ses(HOME, 2 * H, { resumeAt: now.getTime() + H });
  const overdue = ses(HOME, 3 * H, { resumeAt: now.getTime() - H, pinned: true });
  const stopped = ses(HOME, 2 * H, { live: { status: 'exited', startedAt: now.getTime() - 2 * H, pendingApprovals: 0 } });
  const gs = group([pending, overdue, stopped]);
  assert.deepEqual(gs.find((g) => g.kind === 'active')?.items.map((s) => s.key), [pending.key, overdue.key]);
  const cleared = group([{ ...pending, resumeAt: undefined }, { ...overdue, resumeAt: undefined }, stopped]);
  assert.equal(cleared.some((g) => g.kind === 'active'), false);
  assert.equal(cleared.find((g) => g.kind === 'pinned')?.items[0].key, overdue.key);
});

test('sessions with background agents or commands still running stay Active, here or elsewhere, until they end', () => {
  n = 0;
  const task = { id: 't1', description: 'Review the change', kind: 'local_agent', status: 'running' } as const;
  const live = (backgroundTasks: (typeof task)[], status = 'idle') =>
    ({ status, startedAt: now.getTime() - 2 * H, pendingApprovals: 0, backgroundTasks }) as unknown as SessionSummary['live'];
  const here = ses(HOME, H, { live: live([task]) });
  const elsewhere = ses(HOME, H, { external: { status: 'idle', client: 'VS Code', pid: 1, since: now.getTime() - 2 * H, backgroundTasks: [task] } as SessionSummary['external'] });
  const done = ses(HOME, H, { live: live([]) });
  const exited = ses(HOME, H, { live: live([task], 'exited') });
  const gs = group([here, elsewhere, done, exited]);
  assert.deepEqual(gs.find((g) => g.kind === 'active')?.items.map((s) => s.key), [here.key, elsewhere.key]);
});

test('a session whose child sessions still run stays Active, also when its own process has stopped', () => {
  n = 0;
  const led = ses(HOME, H, { helpers: 2 });
  const stopped = ses(HOME, H, { live: { status: 'idle', startedAt: now.getTime() - 2 * H, pendingApprovals: 0 } as SessionSummary['live'], helpers: 1 });
  const done = ses(HOME, H, { helpers: undefined });
  const gs = group([led, stopped, done]);
  assert.deepEqual(gs.find((g) => g.kind === 'active')?.items.map((s) => s.key), [led.key, stopped.key]);
});

test('recent starts, turns, completions and external activity count; seen sessions do not', () => {
  const ts = now.getTime() - 1000;
  const live = { status: 'idle', startedAt: now.getTime() - H, pendingApprovals: 0 } as const;
  const recent = [
    ses(HOME, H, { live: { ...live, startedAt: ts } }),
    ses(HOME, H, { live: { ...live, turnStartedAt: ts } }),
    ses(HOME, H, { doneAt: ts }),
    ses(HOME, H, { external: { status: 'waiting', client: 'terminal', pid: 1, since: ts } }),
    ses(HOME, H, { updatedAt: undefined, createdAt: ts }),
  ];
  const gs = group([...recent, ses(HOME, H, { seenAt: ts }), ses(HOME, H, { updatedAt: undefined })]);
  assert.equal(gs.find((g) => g.kind === 'active')?.items.length, recent.length);
});

test('recent pinned sessions are in Active and Pinned, and in Pinned alone after five minutes; snoozed ones stay snoozed', () => {
  const pinned = ses(HOME, 1000, { pinned: true });
  const snoozed = ses(HOME, 1000, { snoozedUntil: now.getTime() + H });
  assert.deepEqual(group([pinned, snoozed]).map((g) => g.kind), ['pinned', 'active', 'snoozed']);
  assert.deepEqual(groupSessions([pinned, snoozed], { now: new Date(now.getTime() + ACTIVE_MS), byFolder: false, spaces: [], unpicked }).map((g) => g.kind), ['pinned', 'snoozed']);
});

test('the order: pinned, active, spaces and folders by their newest session, the days, snoozed', () => {
  n = 0;
  const gs = group(
    [
      ses(`${HOME}/Naget/2026-11-02-a`, 1 * H),
      ses(`${HOME}/code/old`, 50 * H),
      ses(`${HOME}/code/old`, 60 * H),
      ses(`${HOME}/code/new`, 2 * H),
      ses(`${HOME}/code/new`, 3 * H),
      ses(`${HOME}/Naget/2026-11-01-b`, 26 * H),
    ],
    { spaces: [] },
  );
  assert.deepEqual(
    gs.map((g) => g.label),
    ['new', 'old', 'Today', 'Yesterday'],
  );
});

test('spaces and folders you dragged keep their places, after the ones you never moved, which go by their newest session', () => {
  n = 0;
  const list = [
    ses(`${HOME}/code/new`, 1 * H),
    ses(`${HOME}/code/new`, 2 * H),
    ses(`${HOME}/code/old`, 50 * H),
    ses(`${HOME}/code/old`, 60 * H),
    ses(`${HOME}/somewhere`, 3 * H, { extra: { space: 'sp1' } }),
    ses(`${HOME}/code/fresh`, 0.5 * H),
    ses(`${HOME}/code/fresh`, 0.6 * H),
  ];
  const sorted = [...list].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
  const at = (places?: string[]) =>
    groupSessions(sorted, { now, byFolder: true, spaces: [space('sp1', 'Thesis')], unpicked, places })
      .filter((g) => g.kind === 'space' || g.kind === 'folder')
      .map((g) => g.label);
  assert.deepEqual(at(), ['fresh', 'new', 'Thesis', 'old'], 'by their newest session');
  assert.deepEqual(at([`dir:${HOME}/code/old`, 'space:sp1', `dir:${HOME}/code/new`]), ['fresh', 'old', 'Thesis', 'new'], 'the one never moved first, then as dragged');
  assert.deepEqual(at([`dir:${HOME}/gone`, `dir:${HOME}/code/fresh`, 'space:sp1', `dir:${HOME}/code/old`, `dir:${HOME}/code/new`]), ['fresh', 'Thesis', 'old', 'new'], 'a group no longer there is passed over');
});

test('two folders of the same name show the folder each is in', () => {
  n = 0;
  const gs = group([ses(`${HOME}/client/app`, H), ses(`${HOME}/client/app`, 2 * H), ses(`${HOME}/server/app`, 3 * H), ses(`${HOME}/server/app`, 4 * H), ses('/app', 5 * H), ses('/app', 6 * H)]);
  assert.deepEqual(
    gs.map((g) => g.label),
    ['client/app', 'server/app', '/app'],
  );
});

test('ChatGPT projects\' folders (named by an id) get no group, unless Codex names the project; same-named folders go up until they differ', () => {
  n = 0;
  const gp = `${HOME}/.codex/.chatgpt-projects/g-p-6a8f480744908191a58f758776c01519`;
  const gq = `${HOME}/.codex/.chatgpt-projects/g-p-6a8f2b6112e481`;
  const list = [ses(gp, 1 * H), ses(gp, 2 * H), ses(gq, 3 * H), ses(gq, 4 * H), ses(`${HOME}/a/projects/readable990`, 5 * H), ses(`${HOME}/a/projects/readable990`, 6 * H), ses(`${HOME}/b/projects/readable990`, 7 * H), ses(`${HOME}/b/projects/readable990`, 8 * H)];
  const sorted = [...list].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
  const gs = groupSessions(sorted, { now, byFolder: true, spaces: [], unpicked, names: { [gp]: 'Thesis notes' } });
  assert.deepEqual(
    gs.filter((g) => g.kind === 'folder').map((g) => g.label),
    ['Thesis notes', 'a/projects/readable990', 'b/projects/readable990'],
  );
  assert.equal(gs.filter((g) => g.kind === 'day').flatMap((g) => g.items).length, 2, 'the unnamed ChatGPT project\'s sessions go by day');
});

test('a folder whose first session was started outside Hydor says where its sessions came from, by agent and account', () => {
  n = 0;
  const gs = group([
    // Codex in VS Code and a terminal, and Claude Code in its desktop app under an added account.
    ses(`${HOME}/code/shop`, 1 * H, { agent: 'codex', source: 'vscode' }),
    ses(`${HOME}/code/shop`, 2 * H, { agent: 'codex', source: 'cli' }),
    ses(`${HOME}/code/shop`, 3 * H, { agent: 'codex', source: 'vscode' }),
    ses(`${HOME}/code/shop`, 4 * H, { source: 'claude-desktop', account: 'work' }),
    // A sub-agent's thread counts for its parent.
    ses(`${HOME}/code/shop`, 5 * H, { agent: 'codex', source: 'subagent' }),
    // Begun in Hydor, then worked on from a terminal too: Hydor's.
    ses(`${HOME}/code/blog`, 6 * H, { source: 'cli' }),
    ses(`${HOME}/code/blog`, 7 * H, { source: 'sdk-cli', createdByApp: true }),
    // Begun in VS Code, then worked on from Hydor (now, so it is in Active): from VS Code still.
    ses(`${HOME}/code/notes`, 1000, { createdByApp: true }),
    ses(`${HOME}/code/notes`, 8 * H, { source: 'claude-vscode' }),
    ses(`${HOME}/code/notes`, 9 * H, { source: 'claude-vscode' }),
    // An agent that did not say where it was started.
    ses(`${HOME}/code/old`, 10 * H),
    ses(`${HOME}/code/old`, 11 * H),
  ]);
  const at = (dir: string) => gs.find((g) => g.path === `${HOME}/code/${dir}`)!;
  assert.deepEqual(at('shop').from, [
    { agent: 'codex', account: undefined, sessions: 3, apps: ['VS Code', 'Terminal'] },
    { agent: 'claude', account: 'work', sessions: 1, apps: ['Claude desktop'] },
  ]);
  assert.equal(at('blog').from, undefined);
  assert.deepEqual(at('notes').from, [{ agent: 'claude', account: undefined, sessions: 2, apps: ['VS Code'] }]);
  assert.deepEqual(at('old').from, [{ agent: 'claude', account: undefined, sessions: 2, apps: [] }]);
  // A space is Hydor's own.
  n = 0;
  const sp = group([ses(`${HOME}/code/x`, H, { extra: { space: 's1' } }), ses(`${HOME}/code/x`, 2 * H, { extra: { space: 's1' } })], { spaces: [space('s1', 'Shop')] });
  assert.equal(sp[0].kind, 'space');
  assert.equal(sp[0].from, undefined);
});

test('the server, which knows the sessions the list has not loaded, says where a folder began; the list decides for one it did not know', () => {
  n = 0;
  const list = [
    ses(`${HOME}/code/shop`, 1 * H, { agent: 'codex', source: 'vscode' }),
    ses(`${HOME}/code/shop`, 2 * H, { agent: 'codex', source: 'vscode' }),
    ses(`${HOME}/code/blog`, 3 * H, { createdByApp: true }),
    ses(`${HOME}/code/blog`, 4 * H, { createdByApp: true }),
    ses(`${HOME}/code/new`, 5 * H, { source: 'cli' }),
    ses(`${HOME}/code/new`, 6 * H, { source: 'cli' }),
  ];
  const gs = group(list, {
    origins: {
      // Its first session, long ago, was started in Hydor.
      [`${HOME}/code/shop`]: [],
      // Begun in Codex: VS Code most, and codex exec; Claude Code's desktop app's names collapse into one.
      [`${HOME}/code/blog`]: [
        { agent: 'codex', sources: ['vscode', 'exec'], sessions: 9 },
        { agent: 'claude', account: 'work', sources: ['sdk-cli', 'sdk-ts'], sessions: 2 },
      ],
    },
  });
  const at = (dir: string) => gs.find((g) => g.path === `${HOME}/code/${dir}`)!;
  assert.equal(at('shop').from, undefined);
  assert.deepEqual(at('blog').from, [
    { agent: 'codex', account: undefined, sessions: 9, apps: ['VS Code', 'codex exec'] },
    { agent: 'claude', account: 'work', sessions: 2, apps: ['Another app'] },
  ]);
  assert.deepEqual(at('new').from, [{ agent: 'claude', account: undefined, sessions: 2, apps: ['Terminal'] }]);
});

test('with grouping off, everything but active, pinned and snoozed goes by day, as before', () => {
  n = 0;
  const gs = group([ses(`${HOME}/code/shop`, H), ses(`${HOME}/code/shop`, 2 * H, { extra: { space: 'sp1' } })], { byFolder: false, spaces: [space('sp1', 'Thesis')] });
  assert.deepEqual(shape(gs), ['Today: Session 1, Session 2']);
});

test('a group shows folded as you left it, else folded: each starts as its heading', () => {
  n = 0;
  const fresh = group([ses(`${HOME}/code/a`, H), ses(`${HOME}/code/a`, 2 * H)])[0];
  const old = group([ses(`${HOME}/code/b`, 30 * 24 * H), ses(`${HOME}/code/b`, 31 * 24 * H)])[0];
  assert.equal(isFolded(fresh, {}), true, 'a group with a session from an hour ago starts folded too');
  assert.equal(isFolded(old, {}), true);
  assert.equal(isFolded(fresh, { [fresh.id]: false }), false, 'one you opened stays open');
  assert.equal(isFolded(old, { [old.id]: true }), true);
});

test('a folder you made is a group of its own, after Pinned and before the projects and folders on disk, by name', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const folders = [box('sfb', 'Zeta'), box('sfa', 'alpha 10'), box('sfc', 'alpha 2')];
  const gs = group(
    [
      ses(`${HOME}/code/x`, 3 * H, { pinned: true }),
      inBox(undefined, 4 * H, 'sfb'),
      inBox(undefined, 5 * H, 'sfc'),
      inBox(undefined, 6 * H, 'sfc'),
      inBox(undefined, 7 * H, undefined, 'shop'),
      ses(`${HOME}/code/y`, 8 * H),
      ses(`${HOME}/code/y`, 9 * H),
      ses(undefined, 30 * H),
    ],
    { spaces: [shop], folders },
  );
  assert.deepEqual(shape(gs), ['Pinned: Session 1', 'alpha 2: Session 3, Session 4', 'alpha 10: ', 'Zeta: Session 2', 'Shop: Session 5', 'y: Session 6, Session 7', 'Yesterday: Session 8']);
  assert.deepEqual(gs.map((g) => g.kind), ['pinned', 'box', 'box', 'box', 'space', 'folder', 'day']);
  assert.equal(gs[1].id, 'box:sfc');
  assert.equal(gs[1].box?.name, 'alpha 2');
  assert.equal(gs[1].space, undefined);
  assert.deepEqual(gs[1].keys, []);
});

test('a folder with no session listed still shows, empty, so it can take sessions', () => {
  n = 0;
  const gs = group([], { folders: [box('sfa', 'Ideas')] });
  assert.deepEqual(shape(gs), ['Ideas: ']);
  assert.equal(gs[0].kind, 'box');
  assert.equal(gs[0].items.length, 0);
});

test("a project's folders are on its group, by name, with the group made by a session in one of them", () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const blog = space('blog', 'Blog');
  const folders = [box('sf2', 'Two', 'shop'), box('sf1', 'One', 'shop'), box('sf3', 'Empty', 'shop'), box('sf4', 'Top')];
  const gs = group([inBox(undefined, 2 * H, 'sf2', 'shop'), inBox(undefined, 3 * H, 'sf2', 'shop'), inBox(undefined, 4 * H, undefined, 'shop'), inBox(undefined, 5 * H, undefined, 'blog')], { spaces: [shop, blog], folders });
  assert.deepEqual(shape(gs), ['Top: ', 'Shop: Session 3', 'Blog: Session 4']);
  const g = gs[1];
  assert.equal(g.kind, 'space');
  assert.deepEqual(g.boxes?.map((b) => `${b.label}: ${b.items.map((s) => s.title).join(', ')}`), ['Empty: ', 'One: ', 'Two: Session 1, Session 2']);
  assert.ok(g.boxes?.every((b) => b.kind === 'box' && b.id === `box:${b.box!.id}` && b.space === shop));
  assert.equal(gs[2].boxes, undefined);
  assert.equal(groupCount(g), 3);
  assert.deepEqual(groupItems(g).map((s) => s.title), ['Session 3', 'Session 1', 'Session 2']);
  assert.equal(groupCount(gs[0]), 0);
  // The project whose only listed session is in a folder comes by it, among the others by their newest session.
  const only = group([inBox(undefined, 2 * H, undefined, 'blog'), inBox(undefined, H, 'sf1', 'shop')], { spaces: [shop, blog], folders });
  assert.deepEqual(only.filter((x) => x.kind === 'space').map((x) => x.label), ['Shop', 'Blog']);
  assert.deepEqual(only[1].items, []);
  assert.equal(groupCount(only[1]), 1);
});

test('a project with folders and no session listed still has its group; one dragged into a place keeps it', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const blog = space('blog', 'Blog');
  const list = [inBox(undefined, 2 * H, undefined, 'blog')];
  const gs = group(list, { spaces: [shop, blog], folders: [box('sf1', 'One', 'shop')] });
  assert.deepEqual(gs.map((g) => g.id), ['space:blog', 'space:shop']);
  assert.deepEqual(gs[1].items, []);
  assert.deepEqual(gs[1].boxes?.map((b) => b.label), ['One']);
  const placed = groupSessions(list, { now, byFolder: true, spaces: [shop, blog], unpicked, folders: [box('sf1', 'One', 'shop')], places: ['space:shop'] });
  assert.deepEqual(placed.map((g) => g.id), ['space:blog', 'space:shop']);
  const first = groupSessions(list, { now, byFolder: true, spaces: [shop, blog], unpicked, folders: [box('sf1', 'One', 'shop')], places: ['space:shop', 'space:blog'] });
  assert.deepEqual(first.map((g) => g.id), ['space:shop', 'space:blog']);
});

test('a session pinned or snoozed stays in Pinned or Snoozed alone though it is in a folder; one at work is in Active and its folder', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const folders = [box('sfa', 'Top'), box('sfb', 'In', 'shop')];
  const gs = group(
    [inBox(undefined, 1000, 'sfa'), inBox(undefined, H, 'sfa', undefined, { pinned: true }), inBox(undefined, 2 * H, 'sfa', undefined, { snoozedUntil: now.getTime() + H }), inBox(undefined, 3 * H, 'sfb', 'shop', { pinned: true }), inBox(undefined, 4 * H, 'sfb', 'shop')],
    { spaces: [shop], folders },
  );
  assert.deepEqual(shape(gs), ['Pinned: Session 2, Session 4', 'Active: Session 1', 'Top: Session 1', 'Shop: ', 'Snoozed: Session 3']);
  assert.deepEqual(gs[3].boxes?.map((b) => b.items.map((s) => s.title)), [['Session 5']]);
});

test('a folder that does not exist, or one of another project, is ignored: the session goes where it would without it', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const blog = space('blog', 'Blog');
  const folders = [box('sfa', 'Top'), box('sfs', 'Of shop', 'shop'), box('sfx', 'Of nowhere', 'gone')];
  const gs = group(
    [
      inBox(undefined, 2 * H, 'sfmissing'), // no such folder
      inBox(undefined, 3 * H, 'sfs'), // a project's folder, the session in none
      inBox(undefined, 4 * H, 'sfs', 'blog'), // another project's
      inBox(undefined, 5 * H, 'sfa', 'blog'), // a top folder, the session in a project
      inBox(undefined, 6 * H, 'sfx', 'shop'), // a folder of a project that is gone
    ],
    { spaces: [shop, blog], folders },
  );
  assert.deepEqual(shape(gs), ['Top: ', 'Blog: Session 3, Session 4', 'Shop: Session 5', 'Today: Session 1, Session 2']);
  assert.deepEqual(gs[2].boxes?.map((b) => groupCount(b)), [0]);
  assert.equal(gs.some((g) => g.id === 'box:sfx') || gs[2].boxes?.some((b) => b.id === 'box:sfx'), false, 'a folder of a project that is not there is not shown');
  assert.equal(sessionFolderId(inBox(undefined, 0, 'sfa')), 'sfa');
  assert.equal(sessionFolderId(ses(undefined, 0, { extra: { folder: 3 as unknown as string } })), undefined);
  assert.equal(sessionFolderId(ses(undefined, 0)), undefined);
});

test('with grouping by folder off, folders are ignored', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const gs = group([inBox(undefined, 2 * H, 'sfa'), inBox(undefined, 3 * H, 'sfb', 'shop')], { byFolder: false, spaces: [shop], folders: [box('sfa', 'Top'), box('sfb', 'In', 'shop')] });
  assert.deepEqual(shape(gs), ['Today: Session 1, Session 2']);
});

test('a session put in a folder no longer counts for its folder on disk: two sessions there needed one more', () => {
  n = 0;
  const dir = `${HOME}/code/shop`;
  assert.equal(FOLDER_MIN, 2);
  const one = [ses(dir, H), inBox(dir, 2 * H, 'sfa')];
  assert.deepEqual(shape(group(one, { folders: [] })), ['shop: Session 1, Session 2']);
  const gs = group(one, { folders: [box('sfa', 'Mine')] });
  assert.deepEqual(shape(gs), ['Mine: Session 2', 'Today: Session 1']);
  const three = group([...one, ses(dir, 3 * H)], { folders: [box('sfa', 'Mine')] });
  assert.deepEqual(shape(three), ['Mine: Session 2', 'shop: Session 1, Session 3']);
  assert.deepEqual(three.map((g) => g.kind), ['box', 'folder']);
});

test("a found project's group says where its sessions came from, those in its folders too", () => {
  n = 0;
  const found = { ...space('old', 'Old'), found: ['claude'] } as unknown as SpaceView;
  const gs = group([inBox(undefined, 2 * H, 'sfa', 'old')], { spaces: [found], folders: [box('sfa', 'In', 'old')] });
  assert.equal(gs[0].kind, 'space');
  assert.ok(gs[0].from?.length);
  assert.equal(gs[0].from?.[0].agent, 'claude');
});

test('an active session is also in its project, its folder you made, or its folder on disk; never in a day', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const folders = [box('sfa', 'Top'), box('sfb', 'In', 'shop')];
  const live = { status: 'idle' } as unknown as SessionSummary['live'];
  const gs = group(
    [
      inBox(undefined, 1000, undefined, 'shop'), // 1: in a project
      inBox(undefined, 2000, 'sfb', 'shop'), // 2: in a project's folder
      inBox(undefined, 3000, 'sfa'), // 3: in a top folder
      ses(`${HOME}/code/blog`, 4000, { live }), // 4: in a folder on disk with another listed
      ses(`${HOME}/code/blog`, 3 * H), // 5
      ses(`${HOME}/code/lone`, 5000), // 6: a folder on disk of its own session alone
      ses(undefined, 6000), // 7: no place
    ],
    { spaces: [shop], folders },
  );
  assert.deepEqual(shape(gs), ['Active: Session 1, Session 2, Session 3, Session 4, Session 6, Session 7', 'Top: Session 3', 'Shop: Session 1', 'blog: Session 4, Session 5']);
  assert.deepEqual(gs[2].boxes?.map((b) => b.items.map((s) => s.title)), [['Session 2']]);
  assert.equal(gs.some((g) => g.kind === 'day'), false);
});

test('an active session counts for its folder on disk as before: it needs one more to make the group, and the group stays with two', () => {
  n = 0;
  const live = { status: 'idle' } as unknown as SessionSummary['live'];
  const two = group([ses(`${HOME}/code/shop`, 1000, { live }), ses(`${HOME}/code/shop`, 2000, { live })]);
  assert.deepEqual(shape(two), ['Active: Session 1, Session 2', 'shop: Session 1, Session 2']);
  n = 0;
  const one = group([ses(`${HOME}/code/shop`, 1000, { live })]);
  assert.deepEqual(shape(one), ['Active: Session 1']);
});

test('an active session that is pinned is in Active and Pinned (not its project or folder), a snoozed one in Snoozed alone, and one with no place in Active alone', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const gs = group(
    [
      inBox(undefined, 1000, undefined, 'shop', { pinned: true }),
      inBox(undefined, 2000, undefined, 'shop', { snoozedUntil: now.getTime() + H }),
      ses(undefined, 3000),
      inBox(undefined, 4000, 'sfa', undefined, { pinned: true }),
      ses(HOME, H, { pinned: true }),
    ],
    { spaces: [shop], folders: [box('sfa', 'Top')] },
  );
  assert.deepEqual(shape(gs), ['Pinned: Session 1, Session 4, Session 5', 'Active: Session 1, Session 3, Session 4', 'Top: ', 'Snoozed: Session 2']);
});

test('with grouping off, an active session is in Active alone', () => {
  n = 0;
  const shop = space('shop', 'Shop');
  const gs = group([inBox(undefined, 1000, undefined, 'shop')], { spaces: [shop], byFolder: false });
  assert.deepEqual(shape(gs), ['Active: Session 1']);
});

for (const [name, fn] of tests) {
  try {
    fn();
    passed++;
    console.log(`ok   ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}\n     ${(e as Error).message.split('\n').join('\n     ')}`);
  }
}
console.log(`\n${passed}/${tests.length} passed`);
if (passed !== tests.length) process.exit(1);


test('scheduled runs leave Active only, stay in their project or date, and can be included again', () => {
  const project = space('qa', 'BulkLoads QA');
  const scheduled = ses(HOME, 1, { extra: { space: 'qa', automations: { task: 'review-loop' } } });
  const manual = ses(HOME, 1);
  const blank = ses(HOME, 1, { extra: { automations: { task: '' } } });
  const dateRun = ses(HOME, 1, { extra: { automations: { task: 'daily' } } });
  const options = { now, byFolder: true, spaces: [project], unpicked };
  const groups = groupSessions([scheduled, manual, blank, dateRun], options);
  assert.deepEqual(groups.find(g => g.kind === 'active')?.items.map(s => s.key), [manual.key, blank.key]);
  assert.ok(groups.find(g => g.id === 'space:qa')?.items.some(s => s.key === scheduled.key));
  assert.ok(groups.find(g => g.kind === 'day')?.items.some(s => s.key === dateRun.key));
  const visible = groupSessions([scheduled, manual, dateRun], { ...options, hideScheduledRunsInActive: false });
  assert.equal(visible.find(g => g.kind === 'active')?.items.length, 3);
  assert.ok(visible.find(g => g.id === 'space:qa')?.items.some(s => s.key === scheduled.key));
});


test('imported companion and guardian work stays out of Active without hiding manual titles', () => {
  const companion = ses(HOME, 1, { agent: 'codex', source: 'vscode', title: 'Codex Companion Task: review' });
  const guardian = ses(HOME, 1, { agent: 'codex', source: 'subagent', model: 'codex-auto-review', title: 'Guardian review' });
  const manual = ses(HOME, 1, { agent: 'codex', source: 'web', title: 'Guardian review' });
  const gs = groupSessions([companion, guardian, manual], { now, byFolder: false, hideScheduledRunsInActive: false, spaces: [], unpicked });
  assert.deepEqual(gs.find(g => g.kind === 'active')?.items.map(s => s.key), [manual.key]);
  assert.deepEqual(gs.find(g => g.kind === 'day')?.items.map(s => s.key), [companion.key, guardian.key]);
});
