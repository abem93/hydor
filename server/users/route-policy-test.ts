// Tests for the non-admin route policy (server/users/route-policy.ts): the table's shape and its entries against the routes
// the server really registers, default deny, the checks (pages, sessions, projects, paths), project folder confinement through
// the real projects routes, the session cap, share/apps/find routes, the main socket's keys, the collab rooms and reserved names.
//   OUTDIR=dist/dev node scripts/build-server.mjs server/users/route-policy-test.ts
//   DATA_DIR=/tmp/ht-rp HOME=/tmp/ht-rp-home TMPDIR=/tmp/ht-rp-tmp node dist/dev/route-policy-test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import Fastify from 'fastify';
import type { FastifyRequest } from 'fastify';
import { BROWSING_KEY } from '../../shared/browser.ts';
import type { AuthStateUser } from '../../shared/users.ts';
import { createCollabAuthorizer } from '../collab/authorize.ts';
import { config, ensureDirs } from '../config.ts';
import { openDb } from '../db.ts';
import type { Deps } from '../features/types.ts';
import { pages } from '../pages/index.ts';
import { createPage, initPages } from '../pages/store.ts';
import { setSessionExtra } from '../sessionExtra.ts';
import { createSpace, spaces } from '../spaces/index.ts';
import { sharing } from '../spaces/share.ts';
import { isAdmin, OWNER_USER, sessionPermission } from './rbac.ts';
import { evaluateRoutePolicy, mayFollowSocketKey, ROUTE_POLICY, SYSTEM_CHANNEL } from './route-policy.ts';
import { getRequestUser, setRequestUser } from './request.ts';
import { createUser, getUserMonthSpend, initUsers, removeGrantByTarget, setGrant, setSessionOwner, userWorkspaceDir } from './store.ts';

if (!config.dataDir.startsWith('/tmp/')) {
  console.error('Run with DATA_DIR=/tmp/… so nothing touches real data.');
  process.exit(2);
}

ensureDirs();
const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-route-policy-test-')));
const db = openDb(path.join(tmp, 'test.db'));
initUsers(db);
initPages(db);

const auth = (u: Awaited<ReturnType<typeof createUser>>): AuthStateUser => ({ id: u.id, username: u.username, displayName: u.displayName, role: u.role, capabilities: u.capabilities, isOwner: false });
const alice = auth(await createUser(db, { username: 'alice', displayName: 'Alice', password: 'alice-password-123', role: 'member', capabilities: { canUseAgents: true, canCreateProjects: true } }));
const bob = auth(await createUser(db, { username: 'bob', displayName: 'Bob', password: 'bob-password-1234', role: 'viewer' }));
const carol = auth(await createUser(db, { username: 'carol', displayName: 'Carol', password: 'carol-password-123', role: 'admin' }));
const noProjects = auth(await createUser(db, { username: 'dan', displayName: 'Dan', password: 'dan-password-12345', role: 'member', capabilities: { canCreateProjects: false } }));

// ---- 1. The table's shape, and its entries against the routes the server registers --------------------------------------
const entries = Object.entries(ROUTE_POLICY);
assert.ok(entries.length > 60, 'the table lists the routes non-admin pages use');
for (const [key, check] of entries) {
  assert.match(key, /^(GET|POST|PUT|PATCH|DELETE) \/(api|ws)(\/|$)/, `${key} is METHOD /pattern`);
  assert.equal(typeof check, 'function', `${key} names a check`);
}
// Nothing owner-private is listed (a prefix of any of these in the table would open the owner's data).
for (const key of Object.keys(ROUTE_POLICY)) {
  assert.ok(!/ \/api\/(shares|share|find|apps|settings|secrets|vault|connections|machines|terminals|memory|wiki|tasks|mcp|plugins|accounts|models|browser|mail|grants|users\/:id|library|boards|sites|media)(\/|$)/.test(key) && !/\/shares\b/.test(key), `${key} must stay admin-only`);
}

// Each entry is a route the server registers (a renamed or removed route leaves no stale allowance behind).
const repoServer = path.resolve('server');
const sources: string[] = [];
const walk = (dir: string) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (e.name !== 'node_modules' && !e.name.startsWith('.')) walk(path.join(dir, e.name));
    } else if (e.name.endsWith('.ts') && !/-test\.ts$|^tests\.ts$|^selftest\.ts$/.test(e.name)) sources.push(fs.readFileSync(path.join(dir, e.name), 'utf8'));
  }
};
if (fs.existsSync(repoServer) && fs.existsSync(path.join(repoServer, 'index.ts'))) {
  walk(repoServer);
  const text = sources.join('\n');
  for (const key of Object.keys(ROUTE_POLICY)) {
    const [method, pattern] = key.split(' ');
    const q = `['"\`]${pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"\`]`;
    const direct = new RegExp(`\\.${method.toLowerCase()}(<[^>]*>)?\\(\\s*${q}`);
    const routed = new RegExp(`url:\\s*${q}`);
    assert.ok(direct.test(text) || routed.test(text), `${key} is not a route the server registers`);
  }
}

// ---- 2. Default deny ------------------------------------------------------------------------------------------------
const policy = (user: AuthStateUser, method: string, pattern: string | undefined, params: Record<string, string> = {}, query: Record<string, unknown> = {}) => evaluateRoutePolicy(db, user, method, pattern, params, query);
assert.equal(policy(alice, 'GET', undefined), 'deny', 'no matched route');
assert.equal(policy(alice, 'GET', '/api/never/heard/of'), 'deny');
assert.equal(policy(alice, 'POST', '/api/sessions/:key/fork', { key: 'acp:aaaa' }), 'deny');
assert.equal(policy(alice, 'GET', '/m/:id/api/*', { id: 'x' }), 'deny', 'another machine is never reached');
assert.equal(policy(alice, 'GET', '/ws/term/:id'), 'deny');
assert.equal(policy(OWNER_USER, 'GET', undefined), 'allow', 'the owner is never limited');
assert.equal(policy(carol, 'GET', '/api/never/heard/of'), 'allow', 'admin accounts are never limited');
assert.equal(policy(alice, 'HEAD', '/api/pages'), 'allow', 'HEAD follows its GET route');
assert.equal(policy(alice, 'DELETE', '/api/pages'), 'deny', 'the method is part of the key');
for (const [m, p] of [
  ['GET', '/api/find'],
  ['GET', '/api/find/scope'],
  ['POST', '/api/find/usage'],
  ['GET', '/api/apps'],
  ['POST', '/api/apps/:id/run'],
  ['GET', '/api/shares'],
  ['GET', '/api/projects/:id/shares'],
  ['POST', '/api/projects/:id/shares'],
  ['GET', '/api/pages/:id/shares'],
  ['GET', '/api/files/shares'],
  ['POST', '/api/files/shares'],
  ['PUT', '/api/projects/sharing'],
  ['GET', '/api/projects/suggestions'],
  ['GET', '/api/projects/activity'],
  ['GET', '/api/projects/:id/skills'],
  ['POST', '/api/auth/password'],
  ['GET', '/api/collab/rooms'],
  ['POST', '/api/pages/:id/link'],
  ['GET', '/api/library/search'],
  ['POST', '/api/boards/pin'],
  ['GET', '/api/sites'],
  ['GET', '/api/media'],
  ['GET', '/api/fs/trash'],
  ['GET', '/api/fs/diff'],
  ['GET', '/api/fs/recent'],
  ['PUT', '/api/fs/pins'],
  ['POST', '/api/me/timezone'],
  ['GET', '/api/usage'],
  ['PUT', '/api/app-settings'],
  ['PUT', '/api/accounts/claude/api-keys/:account'],
  ['DELETE', '/api/accounts/claude/api-keys/:account'],
  ['PUT', '/api/accounts/codex/api-keys/:account'],
  ['DELETE', '/api/accounts/codex/api-keys/:account'],
  ['POST', '/api/sessions/stop-all'],
  ['PUT', '/api/sessions/limits'],
  ['POST', '/api/sessions/order'],
  ['POST', '/api/sessions/bulk'],
  ['POST', '/api/sessions/:key/account'],
  ['POST', '/api/sessions/:key/handoff'],
  ['POST', '/api/sessions/:key/settle'],
  ['GET', '/api/sessions/:key/worktree'],
  ['GET', '/api/sessions/:key/tasks/:taskId/log'],
  ['POST', '/api/sessions/:key/guest-links'],
  ['PATCH', '/api/sessions/:key/extra'],
] as const) {
  for (const u of [alice, bob]) assert.equal(policy(u, m, p, { id: 'x', key: 'acp:aaaa' }, { path: tmp }), 'deny', `${u.username} denied ${m} ${p}`);
}
// Apps stay shut whatever the capability says.
const appRunner = { ...alice, capabilities: { ...alice.capabilities, canRunApps: true } };
assert.equal(policy(appRunner, 'GET', '/api/apps'), 'deny');
assert.equal(policy(appRunner, 'POST', '/api/apps/:id/run'), 'deny');

// ---- 3. Checks on pages, projects, sessions and paths ---------------------------------------------------------------
const wsAlice = fs.realpathSync(userWorkspaceDir(alice.id));
const ownerDir = path.join(tmp, 'owner-home');
fs.mkdirSync(path.join(ownerDir, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ownerDir, 'secret.txt'), 'owner secret');
fs.writeFileSync(path.join(wsAlice, 'mine.txt'), 'mine');
fs.symlinkSync(ownerDir, path.join(wsAlice, 'escape'));

const ownerProject = createSpace(db, { name: 'Owner project', folder: path.join(ownerDir, 'docs') });
const ownerPage = createPage(db, { title: 'Owner page', html: '<p>owner</p>', by: 'agent' });
const projPage = createPage(db, { title: 'In project', html: '<p>proj</p>', by: 'agent', space: ownerProject.id });

for (const [pattern, level] of [
  ['GET /api/pages/:id', 'view'],
  ['PATCH /api/pages/:id', 'edit'],
  ['DELETE /api/pages/:id', 'manage'],
  ['POST /api/pages/:id/versions', 'edit'],
  ['POST /api/pages/:id/comments', 'comment'],
] as const) {
  const [m, p] = pattern.split(' ');
  removeGrantByTarget(db, alice.id, 'page', ownerPage.id);
  assert.equal(policy(alice, m, p, { id: ownerPage.id }), 'deny', `no grant: ${pattern}`);
  setGrant(db, { userId: alice.id, resourceKind: 'page', resourceId: ownerPage.id, level, grantedBy: 'owner' });
  assert.equal(policy(alice, m, p, { id: ownerPage.id }), 'allow', `${level} grant: ${pattern}`);
  setGrant(db, { userId: alice.id, resourceKind: 'page', resourceId: ownerPage.id, level: level === 'view' ? 'view' : level === 'comment' ? 'view' : level === 'edit' ? 'comment' : 'edit', grantedBy: 'owner' });
  assert.equal(policy(alice, m, p, { id: ownerPage.id }), level === 'view' ? 'allow' : 'deny', `one level less: ${pattern}`);
}
removeGrantByTarget(db, alice.id, 'page', ownerPage.id);

// Projects: viewing needs a grant; nothing about suggestions, activity, skills or sharing is open.
assert.equal(policy(alice, 'GET', '/api/projects/:id', { id: ownerProject.id }), 'deny');
assert.equal(policy(noProjects, 'POST', '/api/projects'), 'deny', 'canCreateProjects is needed');
assert.equal(policy(alice, 'POST', '/api/projects'), 'allow');
assert.equal(policy(bob, 'POST', '/api/projects'), 'deny', 'a viewer cannot create projects');
setGrant(db, { userId: alice.id, resourceKind: 'project', resourceId: ownerProject.id, level: 'edit', grantedBy: 'owner' });
assert.equal(policy(alice, 'GET', '/api/projects/:id', { id: ownerProject.id }), 'allow');
assert.equal(policy(alice, 'PATCH', '/api/projects/:id', { id: ownerProject.id }), 'deny', 'edit is not manage');
assert.equal(policy(alice, 'DELETE', '/api/projects/:id', { id: ownerProject.id }), 'deny');
assert.equal(policy(alice, 'GET', '/api/pages/:id', { id: projPage.id }), 'allow', 'a page of a granted project');

// Paths in queries.
assert.equal(policy(alice, 'GET', '/api/fs/read', {}, { path: path.join(wsAlice, 'mine.txt') }), 'allow');
assert.equal(policy(alice, 'GET', '/api/fs/read', {}, { path: path.join(ownerDir, 'secret.txt') }), 'deny');
assert.equal(policy(alice, 'GET', '/api/fs/read', {}, { path: '/etc/passwd' }), 'deny');
assert.equal(policy(alice, 'GET', '/api/fs/read', {}, { path: path.join(wsAlice, 'escape', 'secret.txt') }), 'deny', 'a symlink out of the workspace');
assert.equal(policy(alice, 'GET', '/api/fs/read', {}, {}), 'deny', 'no path');
assert.equal(policy(alice, 'GET', '/api/fs/zip', {}, { path: [path.join(wsAlice, 'mine.txt'), path.join(ownerDir, 'secret.txt')] }), 'deny', 'every path of a zip is checked');
assert.equal(policy(alice, 'GET', '/api/fs/zip', {}, { path: [path.join(wsAlice, 'mine.txt')] }), 'allow');
assert.equal(policy(alice, 'GET', '/api/fs/find', {}, { root: ownerDir }), 'deny');
assert.equal(policy(alice, 'PUT', '/api/fs/upload', {}, { path: path.join(ownerDir, 'x') }), 'deny');
assert.equal(policy(alice, 'PUT', '/api/fs/upload', {}, { path: path.join(wsAlice, 'x') }), 'allow');
assert.equal(policy(alice, 'GET', '/api/pdf/info', {}, { path: path.join(ownerDir, 'a.pdf') }), 'deny');

// Sessions: the owner's session is read-only for everyone else, whatever they were granted; an account's own can be edited.
setSessionExtra(db, 'claude:ownersess1', {});
setGrant(db, { userId: alice.id, resourceKind: 'session', resourceId: 'claude:ownersess1', level: 'edit', grantedBy: 'owner' });
assert.equal(sessionPermission(db, alice, 'claude:ownersess1'), 'view', 'a session of the owner, granted edit: view');
setGrant(db, { userId: alice.id, resourceKind: 'session', resourceId: 'claude:ownersess1', level: 'manage', grantedBy: 'owner' });
assert.equal(sessionPermission(db, alice, 'claude:ownersess1'), 'view', 'granted manage: still view');
setSessionExtra(db, 'claude:viaproject1', { space: ownerProject.id });
assert.equal(sessionPermission(db, alice, 'claude:viaproject1'), 'view', 'through a project: view');
assert.equal(policy(alice, 'POST', '/api/sessions/:key/message', { key: 'claude:ownersess1' }), 'deny');
assert.equal(policy(alice, 'POST', '/api/sessions/:key/queue', { key: 'claude:ownersess1' }), 'deny');
assert.equal(policy(alice, 'POST', '/api/sessions/:key/approvals/:id', { key: 'claude:ownersess1', id: 'a' }), 'deny');
assert.equal(policy(alice, 'POST', '/api/sessions/:key/stop', { key: 'claude:ownersess1' }), 'deny');
assert.equal(policy(alice, 'DELETE', '/api/sessions/:key', { key: 'claude:ownersess1' }), 'deny');
assert.equal(policy(alice, 'GET', '/api/sessions/:key/timeline', { key: 'claude:ownersess1' }), 'allow', 'reading is open');
assert.equal(policy(alice, 'GET', '/api/sessions/:key', { key: 'claude:ownersess1' }), 'allow');
// Self-made projects do not open the owner's sessions that run in their folder.
const selfProject = createSpace(db, { name: 'Alice project', folder: wsAlice });
setGrant(db, { userId: alice.id, resourceKind: 'project', resourceId: selfProject.id, level: 'manage', grantedBy: alice.id });
setSessionExtra(db, 'claude:inselfproj1', { space: selfProject.id });
assert.equal(sessionPermission(db, alice, 'claude:inselfproj1'), null, 'a project the account made itself does not open the owner\'s sessions');
// A session an account made itself (a sandboxed Custom one) keeps its levels.
setSessionExtra(db, 'acp:alicesess1', {});
setSessionOwner(db, 'acp:alicesess1', alice.id);
assert.equal(sessionPermission(db, alice, 'acp:alicesess1'), 'manage');
assert.equal(policy(alice, 'POST', '/api/sessions/:key/message', { key: 'acp:alicesess1' }), 'allow', 'its owner types in it');
assert.equal(policy(alice, 'POST', '/api/sessions/:key/rename', { key: 'acp:alicesess1' }), 'allow');
assert.equal(policy(bob, 'POST', '/api/sessions/:key/message', { key: 'acp:alicesess1' }), 'deny', 'someone with no grant');
setGrant(db, { userId: bob.id, resourceKind: 'session', resourceId: 'acp:alicesess1', level: 'edit', grantedBy: alice.id });
assert.equal(sessionPermission(db, bob, 'acp:alicesess1'), 'edit', 'an account-owned session shared with edit: edit works');
assert.equal(policy(bob, 'POST', '/api/sessions/:key/message', { key: 'acp:alicesess1' }), 'allow');
assert.equal(policy(bob, 'POST', '/api/sessions/:key/rename', { key: 'acp:alicesess1' }), 'deny', 'rename needs manage');
assert.equal(policy(bob, 'DELETE', '/api/sessions/:key', { key: 'acp:alicesess1' }), 'deny');
assert.equal(policy(alice, 'POST', '/api/sessions'), 'allow');
assert.equal(policy(bob, 'POST', '/api/sessions'), 'deny', 'no canUseAgents');
assert.equal(policy(bob, 'POST', '/api/uploads'), 'deny');
// An account that is an admin owns a session: the cap treats it as the owner's.
setSessionExtra(db, 'acp:carolsess1', {});
setSessionOwner(db, 'acp:carolsess1', carol.id);
setGrant(db, { userId: alice.id, resourceKind: 'session', resourceId: 'acp:carolsess1', level: 'edit', grantedBy: carol.id });
assert.equal(sessionPermission(db, alice, 'acp:carolsess1'), 'view', 'an admin account\'s session is the owner\'s kind');

// ---- 4. The main socket's keys --------------------------------------------------------------------------------------
for (const key of ['kernel:abc', 'preview:3000', 'browser-profile:p1', BROWSING_KEY, SYSTEM_CHANNEL]) {
  assert.equal(mayFollowSocketKey(db, alice, key), false, `${key} refused to a non-admin`);
  assert.equal(mayFollowSocketKey(db, carol, key), true, `${key} open to an admin`);
}
setGrant(db, { userId: bob.id, resourceKind: 'page', resourceId: ownerPage.id, level: 'view', grantedBy: 'owner' });
assert.equal(mayFollowSocketKey(db, bob, `page:${ownerPage.id}`), true, 'a page it may read');
assert.equal(mayFollowSocketKey(db, bob, `page:${projPage.id}`), false, 'a page it may not');
assert.equal(mayFollowSocketKey(db, bob, 'claude:ownersess1'), false);
assert.equal(mayFollowSocketKey(db, alice, 'claude:ownersess1'), true, 'a session it was granted');

// ---- 5. The real routes behind the same hook: project folders, pages, shares --------------------------------------------
const app = Fastify({ bodyLimit: 12 * 1024 * 1024 });
app.setErrorHandler((err: Error & { status?: number; statusCode?: number }, _req, reply) => reply.code(err.status ?? err.statusCode ?? 500).send({ error: err.message }));
const users: Record<string, AuthStateUser> = { alice, bob, carol, owner: OWNER_USER, dan: noProjects };
// The same step as the server's onRequest hook (server/index.ts).
app.addHook('onRequest', async (req: FastifyRequest, reply) => {
  const who = users[String(req.headers['x-test-user'] ?? '')];
  if (!who) return reply.code(401).send({ error: 'Sign in required' });
  setRequestUser(req, who);
  if (!isAdmin(who) && evaluateRoutePolicy(db, who, req.method, req.routeOptions?.url, req.params, req.query) === 'deny') return reply.code(403).send({ error: 'Permission denied' });
});
const queued: string[] = [];
const deps = {
  app,
  db,
  sessions: { summary: () => null, queueSummary: (k: string) => queued.push(k), timeline: async () => ({ parser: { items: [] } }), emit: () => {}, deliverOrQueue: async () => {} },
  broadcast: () => {},
  toSubscribers() {},
  publicBase: () => 'https://hydor.example',
} as unknown as Deps;
pages.routes!(deps);
spaces.routes!(deps);
sharing.routes!(deps);
// Routes the table does not know (the owner's search and apps).
app.get('/api/find', async () => ({ hits: ['owner data'] }));
app.post('/api/apps/:id/run', async () => ({ ran: true }));
app.get('/api/apps', async () => ({ apps: ['owner apps'] }));
await app.ready();

const call = (as: string, method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE', url: string, body?: unknown) =>
  app.inject({ method, url, payload: body === undefined ? undefined : JSON.stringify(body), headers: { 'x-test-user': as, ...(body !== undefined ? { 'content-type': 'application/json' } : {}) } });

// Project folders: create.
for (const bad of ['/home/x', '/', ownerDir, path.join(ownerDir, 'docs'), '~', path.join(wsAlice, 'escape'), path.join(wsAlice, 'escape', 'docs'), '../../../etc', path.join(wsAlice, '..', '..')]) {
  const r = await call('alice', 'POST', '/api/projects', { name: 'Sneaky', folder: bad });
  assert.equal(r.statusCode, 403, `create with folder ${bad}: ${r.body}`);
}
assert.equal((await call('alice', 'POST', '/api/projects', { name: 'Sneaky', folders: [ownerDir] })).statusCode, 403, 'create with an outside folders entry');
assert.equal((await call('alice', 'POST', '/api/projects', { name: 'Group', members: ['nonexistent'] })).statusCode, 403, 'members must be projects it can see');
assert.equal((await call('dan', 'POST', '/api/projects', { name: 'No' })).statusCode, 403, 'canCreateProjects off');
assert.equal((await call('bob', 'POST', '/api/projects', { name: 'No' })).statusCode, 403, 'viewer');
const inside = path.join(wsAlice, 'work');
fs.mkdirSync(inside);
const okInside = await call('alice', 'POST', '/api/projects', { name: 'Inside', folder: inside });
assert.equal(okInside.statusCode, 200, `inside the workspace: ${okInside.body}`);
const insideId = okInside.json().id as string;
const noFolder = await call('alice', 'POST', '/api/projects', { name: 'No folder given' });
assert.equal(noFolder.statusCode, 200, noFolder.body);
const madeFolder = noFolder.json().folder as string;
assert.ok(fs.realpathSync(madeFolder).startsWith(wsAlice + path.sep), `a folder made inside the workspace: ${madeFolder}`);
const second = await call('alice', 'POST', '/api/projects', { name: 'No folder given' });
assert.notEqual(second.json().folder, madeFolder, 'a second one gets its own folder');
assert.equal((await call('alice', 'POST', '/api/projects', { name: 'Again', folder: path.join(ownerDir, 'docs') })).statusCode, 403);
// The folder of a project the owner has (even one an account may edit through a grant) is not taken over by making another.
setGrant(db, { userId: alice.id, resourceKind: 'folder', resourceId: path.join(ownerDir, 'docs'), level: 'edit', grantedBy: 'owner' });
const take = await call('alice', 'POST', '/api/projects', { name: 'Take over', folder: path.join(ownerDir, 'docs') });
assert.equal(take.statusCode, 403, `an owner project's folder: ${take.body}`);
// ...but another folder it may edit is fine.
fs.mkdirSync(path.join(ownerDir, 'shared'));
setGrant(db, { userId: alice.id, resourceKind: 'folder', resourceId: path.join(ownerDir, 'shared'), level: 'edit', grantedBy: 'owner' });
assert.equal((await call('alice', 'POST', '/api/projects', { name: 'Shared folder', folder: path.join(ownerDir, 'shared') })).statusCode, 200, 'a folder it may edit');
// A folder it may only read is not enough.
fs.mkdirSync(path.join(ownerDir, 'readonly'));
setGrant(db, { userId: alice.id, resourceKind: 'folder', resourceId: path.join(ownerDir, 'readonly'), level: 'view', grantedBy: 'owner' });
assert.equal((await call('alice', 'POST', '/api/projects', { name: 'Readonly', folder: path.join(ownerDir, 'readonly') })).statusCode, 403, 'view is not enough for a project folder');

// Project folders: PATCH.
assert.equal((await call('alice', 'PATCH', `/api/projects/${insideId}`, { folders: ['/home/x'] })).statusCode, 403);
assert.equal((await call('alice', 'PATCH', `/api/projects/${insideId}`, { folders: ['/'] })).statusCode, 403);
assert.equal((await call('alice', 'PATCH', `/api/projects/${insideId}`, { folders: [path.join(wsAlice, 'escape')] })).statusCode, 403, 'a symlink out of the workspace');
assert.equal((await call('alice', 'PATCH', `/api/projects/${insideId}`, { folders: [ownerDir] })).statusCode, 403);
fs.mkdirSync(path.join(wsAlice, 'more'));
assert.equal((await call('alice', 'PATCH', `/api/projects/${insideId}`, { folders: [path.join(wsAlice, 'more')] })).statusCode, 200, 'a folder inside the workspace');
assert.equal((await call('alice', 'PATCH', `/api/projects/${insideId}`, { name: 'Renamed' })).statusCode, 200);
assert.equal((await call('alice', 'PATCH', `/api/projects/${ownerProject.id}`, { name: 'Mine now' })).statusCode, 403, 'a project it only edits');
assert.equal((await call('bob', 'PATCH', `/api/projects/${insideId}`, { name: 'X' })).statusCode, 403);
assert.equal((await call('alice', 'GET', '/api/projects')).json().spaces.every((s: { id: string }) => s.id !== 'nope'), true);

// Shares, suggestions, activity, skills: closed to a member even with manage on the project.
for (const [m, u] of [
  ['GET', `/api/projects/${insideId}/shares`],
  ['POST', `/api/projects/${insideId}/shares`],
  ['GET', `/api/pages/${ownerPage.id}/shares`],
  ['GET', '/api/shares'],
  ['GET', '/api/files/shares'],
  ['POST', '/api/files/shares'],
  ['PUT', '/api/projects/sharing'],
  ['GET', '/api/projects/suggestions'],
  ['GET', '/api/projects/activity'],
  ['GET', `/api/projects/${insideId}/skills`],
  ['GET', '/api/find'],
  ['GET', '/api/apps'],
  ['POST', '/api/apps/x/run'],
] as const) {
  const r = await call('alice', m, u, m === 'GET' ? undefined : {});
  assert.equal(r.statusCode, 403, `${m} ${u} is closed to a member: ${r.statusCode} ${r.body}`);
  assert.equal((await call('carol', m, u, m === 'GET' ? undefined : {})).statusCode === 403, false, `${m} ${u} stays open to an admin account`);
}
assert.equal((await call('owner', 'GET', '/api/find')).statusCode, 200);

// Pages through the real routes: an owner's page is closed without a grant; the creator manages what it makes.
assert.equal((await call('bob', 'GET', `/api/pages/${projPage.id}`)).statusCode, 403);
assert.equal((await call('alice', 'GET', `/api/pages/${projPage.id}`)).statusCode, 200, 'edit on the project');
assert.equal((await call('alice', 'PATCH', `/api/pages/${projPage.id}`, { title: 'Renamed' })).statusCode, 403, 'rename needs manage');
assert.equal((await call('alice', 'PATCH', `/api/pages/${projPage.id}`, { description: 'About it' })).statusCode, 200, 'edit may describe');
assert.equal((await call('alice', 'DELETE', `/api/pages/${projPage.id}`)).statusCode, 403);
assert.equal((await call('alice', 'POST', '/api/pages', { title: 'Where', space: ownerProject.id, html: '<p>x</p>' })).statusCode, 200, 'edit on the project may add pages');
assert.equal((await call('alice', 'POST', '/api/pages', { title: 'Elsewhere', space: 'nonexistent', html: '<p>x</p>' })).statusCode === 200, false);
assert.equal((await call('bob', 'POST', '/api/pages', { title: 'Viewer page', html: '<p>x</p>' })).statusCode, 403, 'a viewer makes no page');
const mine = await call('alice', 'POST', '/api/pages', { title: 'Mine', html: '<p>mine</p>' });
assert.equal(mine.statusCode, 200, mine.body);
const minePage = mine.json().page.id as string;
assert.equal((await call('alice', 'PATCH', `/api/pages/${minePage}`, { title: 'Mine, renamed' })).statusCode, 200, 'its creator manages it');
assert.equal((await call('alice', 'PATCH', `/api/pages/${minePage}`, { space: ownerProject.id })).statusCode, 200, 'moved into a project it may edit');
assert.equal((await call('alice', 'PATCH', `/api/pages/${minePage}`, { space: 'nonexistent' })).statusCode === 200, false);
// A page cannot be moved into a project the account only reads.
const readOnlyProject = createSpace(db, { name: 'Read only', folder: path.join(ownerDir, 'readonly') });
setGrant(db, { userId: alice.id, resourceKind: 'project', resourceId: readOnlyProject.id, level: 'view', grantedBy: 'owner' });
assert.equal((await call('alice', 'PATCH', `/api/pages/${minePage}`, { space: readOnlyProject.id })).statusCode, 403, 'into a read-only project');
// A session it only reads cannot take a page's edits or notes.
assert.equal((await call('alice', 'POST', '/api/pages', { title: 'Note', html: '<p>x</p>', sessionKey: 'claude:ownersess1' })).statusCode, 403, 'a session it can only read');
assert.equal((await call('alice', 'PUT', '/api/pages/file', { path: path.join(ownerDir, 'secret.txt'), kind: 'doc', model: {} })).statusCode, 403, 'a file it cannot write');
assert.equal((await call('alice', 'POST', '/api/pages/file-edit', { sessionKey: 'claude:ownersess1', path: path.join(ownerDir, 'secret.txt'), before: 'a', after: 'b' })).statusCode, 403);
assert.equal((await call('alice', 'POST', '/api/pages/:id/copy'.replace(':id', ownerPage.id), {})).statusCode, 403, 'copying is closed');

// ---- 6. Collab rooms -----------------------------------------------------------------------------------------------
const roomUser: Record<string, AuthStateUser | null> = {};
const authorize = createCollabAuthorizer(db, (req) => roomUser[(req as unknown as { who: string }).who] ?? null);
const join = (who: string, room: string) => authorize(room, { rawRequest: { who } as unknown as FastifyRequest } as never) as { ok: boolean; role: string };
Object.assign(roomUser, { alice, bob, carol, nobody: null });
const roomPage = createPage(db, { title: 'Room page', html: '<p>x</p>', by: 'agent' });
assert.equal(join('nobody', `page:${roomPage.id}`).ok, false, 'signed out');
assert.equal(join('alice', `page:${roomPage.id}`).ok, false, 'a page it has no grant on');
setGrant(db, { userId: bob.id, resourceKind: 'page', resourceId: roomPage.id, level: 'view', grantedBy: 'owner' });
setGrant(db, { userId: alice.id, resourceKind: 'page', resourceId: roomPage.id, level: 'edit', grantedBy: 'owner' });
assert.deepEqual([join('bob', `page:${roomPage.id}`).ok, join('bob', `page:${roomPage.id}`).role], [true, 'view'], 'view grant joins to read');
assert.deepEqual([join('alice', `page:${roomPage.id}`).ok, join('alice', `page:${roomPage.id}`).role], [true, 'edit'], 'edit grant edits');
assert.equal(join('alice', `tex:${roomPage.id}:main.tex`).ok, true);
assert.equal(join('bob', `tex:${ownerPage.id}:main.tex`).ok, true, 'bob has a view grant on that page');
assert.equal(join('bob', `tex:${projPage.id}:main.tex`).ok, false, 'a tex room of a page it may not read');
assert.equal(join('alice', `file:${path.join(wsAlice, 'mine.txt')}`).role, 'edit', 'its workspace');
assert.equal(join('alice', `file:${path.join(ownerDir, 'secret.txt')}`).ok, false, 'a file outside');
assert.equal(join('alice', `file:${path.join(wsAlice, 'escape', 'secret.txt')}`).ok, false, 'a symlink out of the workspace');
assert.equal(join('alice', `file:${path.join(ownerDir, 'readonly', 'f.txt')}`).role === 'edit', false, 'a read-only folder is not edit');
assert.equal(join('bob', `file:${path.join(wsAlice, 'mine.txt')}`).ok, false, 'another account\'s workspace');
assert.equal(join('carol', `file:${path.join(ownerDir, 'secret.txt')}`).ok, true, 'an admin');

// ---- 7. Names, spend ------------------------------------------------------------------------------------------------
await assert.rejects(createUser(db, { username: 'admin', displayName: 'Admin', password: 'admin-password-123', role: 'member' }), /reserved/);
await assert.rejects(createUser(db, { username: 'owner', displayName: 'Owner', password: 'owner-password-123', role: 'member' }), /reserved/);
assert.equal(getUserMonthSpend(db, alice.id), 0);
assert.equal(getRequestUser({} as FastifyRequest), OWNER_USER, 'internal calls fall back to the owner');

await app.close();
db.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log('route policy tests passed');
