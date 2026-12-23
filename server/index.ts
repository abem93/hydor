import './env-compat.ts';
import './net/app-proxy-boot.ts';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PassThrough, Readable } from 'node:stream';
import Fastify, { type FastifyReply, type FastifyRequest } from 'fastify';
import cookie from '@fastify/cookie';
import compress from '@fastify/compress';
import fastifyStatic from '@fastify/static';
import websocket from '@fastify/websocket';
import type { WebSocket } from 'ws';
import type { AccountAgent, AcpAgentDef, Agent, AgentUsage, ClientEvent, FileChange, KernelOp, LimitResetResult, LoginFlow, MachineCounts, McpSpec, ModelOption, NotifyEvent, ServerEvent, SessionSummary, TaskSchedule, TimelineItem, ToolItem } from '../shared/types.ts';
import { isSubscription } from '../shared/types.ts';
import type { SessionExtra } from '../shared/features.ts';
import { AuthManager, clientAddress, HttpError, SESSION_COOKIE } from './auth.ts';
import { isInternal } from './internal.ts';
import { delegate } from './suggestions/tracking.ts';
import { config, ensureDirs, paths } from './config.ts';
import { kvGet, kvSet, openDb } from './db.ts';
import { agentBaseEnv } from './env.ts';
import { fetchForAccount } from './net/proxy.ts';
import { ClaudeControl, CodexControl, ensureProbeDir, newerUsage, publicFlow } from './agents/control.ts';
import * as files from './files.ts';
import { viewRoutes } from './view.ts';
import { fileThumbRoutes } from './file-thumbs.ts';
import { tableRoutes } from './tables/routes.ts';
import { zipPlan, zipStream } from './zip.ts';
import { previewItem } from './history/common.ts';
import { findSessions, Indexer } from './indexer/index.ts';
import { SessionManager, type CreateOpts } from './sessions.ts';
import { GitRepos } from './git.ts';
import { installIpykernel } from './notebook/envs.ts';
import { Push } from './push.ts';
import { imagesIn, readLineAt, sweepUploads, type FoundImage } from './retention.ts';
import { noticeText } from '../shared/notice.ts';
import { cleanTheme, isBuiltIn, MAX_THEMES, type AppTheme } from '../shared/themes.ts';
import { priceOverrides, rateFor, refreshOpenRouterPrices, setPriceOverrides } from './prices.ts';
import { Scheduler } from './scheduler.ts';
import { noticeGoesOut } from './notify-level.ts';
import { parseNotifyBody } from '../shared/notify-level.ts';
import { MAX_TITLE_RULES } from './titles.ts';
import { CHIP_LIMIT } from '../shared/link-chips.ts';
import { accountViews, createPr, ghToken, linkChips, prDescribe, prDraft, prFromUrl, refreshPr, removeAccount, reviewChanges, saveAccount, writeGuide } from './pullrequests.ts';
import { askCommands, commandHistory, complete, migrateTermHistory, recordCommand } from './termsuggest.ts';
import { repoInfo, WORKTREES_ROOT } from './worktrees.ts';
import { DEFAULT_TASK_ROOT, taskRoot } from './assistants/store.ts';
import { teamOf, tiersOf } from './assistants/tiers.ts';
import { WORK_DIR as APPS_WORK_DIR } from './apps/runs.ts';
import { FRAME_CSP, FRAME_HTML } from './notebook/frame.ts';
import { useCloudMachines } from './cloud/index.ts';
import { accessOk, accessTokenOf, accessTokens, bearerOf, createAccessToken, machineId, machineInfo, Machines, revokeAccessToken } from './machines.ts';
import { MachineClients } from './machine-clients.ts';
import { useTransferClients, useTransferMachines } from './spaces/transfer/endpoints.ts';
import { briefOf, newsOf } from './machine-news.ts';
import { createMcpToken, mcpRoutes, mcpTokenSettings, OFFLINE_PAGE_CSP, PAGE_CSP, PAGE_FRAME_HTML, revokeMcpToken, runOf } from './mcp.ts';
import { ModelManager } from './models/manager.ts';
import { initPlans, planChat, planModels } from './models/subscription.ts';
import { ContextOverflow, setPlanGateway, StreamCut, type ChatMessage, type ToolSchema } from './agent/llm.ts';
import { clients as agentClients, clientUpdates, ensureCommand, install as installClient, setClientAutoUpdate, startClientUpdates, watchClients } from './clients.ts';
import { MODES as CONSOLE_MODES } from './agent/prompt.ts';
import { describeAsk, imageSize } from './agent/media.ts';
import { createGuestLink, guestItem, guestLinks, openGuestLink, revokeGuestLink } from './guests.ts';
import { checkUpdates, installUpdateNow, laterUpdate, noteUserMessage, setAutoUpdate, startUpdate, updateState, watchUpdates } from './updates.ts';
import { accountById, accountEnv, accountList, accountEnvVars, accountPool, addAccount, addedAccounts, setAccountUserEnv, apiCreditOn, autoSwitchOn, clearRefused, hasApiKey, setApiKey, removeAccount as removeAgentAccount, renameAccount, syncRoots } from './accounts.ts';
import { grokFlows } from './agents/grok.ts';
import { antigravityControl, antigravityFlows } from './agents/antigravity.ts';
import { acpControl, dropAcpControls, type AcpAccountAgent, type AcpAccountControl } from './agents/acp-accounts.ts';
import { ACCOUNT_AGENT_NAMES, isAcpAccountAgent, OWN_ACCOUNT } from '../shared/account-agents.ts';
import { ACP_PRESETS, acpAgents, CONSOLE_ID, findCommand, removeAcpAgent, saveAcpAgent } from './agents/acp.ts';
import { acpSetUp, acpStatus, setUpAcp } from './agents/acp-setup.ts';
import { buildCsp } from './csp.ts';
import { webapps, webappsOptionsFromEnv } from './webapps/index.ts';
import { hasLevel, type AuthStateUser } from '../shared/users.ts';
import { collabHub, registerCollabRoutes } from './collab/index.ts';
import { createCollabAuthorizer } from './collab/authorize.ts';
import { registerUserRoutes } from './users/index.ts';
import { registerIsolatedRunGuard } from './users/agent-isolation.ts';
import { isAdmin, OWNER_USER, pagePermission, pathPermission, projectPermission, sessionPermission } from './users/rbac.ts';
import { evaluateRoutePolicy, hasPathLevel, mayFollowSocketKey, SYSTEM_CHANNEL } from './users/route-policy.ts';
import { getRequestUser, setRequestUser } from './users/request.ts';
import { getUser, hasUsers, initUsers, setSessionOwner, touchUser, userWorkspaceDir, verifyUserPassword } from './users/store.ts';
import { assertSessionAccess, catalogForUser, checkSessionBudgetBeforeSend, formatSharedSenderText, isIsolatedKey, isolatedModelChoice, isSharedParticipant, validateUserSessionCreate } from './users/agent-isolation.ts';
import { carryPathWay } from './webapps/proxy.ts';
import { browserOf, previewKey } from './browser/session.ts';
import { carryPreviewPort, devServerShot, listDevServers, livePreview, PREVIEW_CF_PORT, PREVIEW_ORIGIN, PREVIEW_PORT, previewOriginFor, previewToken, startPreviewServer } from './preview.ts';
import { Kernels } from './notebook/kernels.ts';
import { moveFileComments } from './pages/filecomments.ts';
import { keepPicture, markdownDoc } from './pages/index.ts';
import { PART_FRAME_HTML } from './pages/slides.ts';
import { movedPdfNotes } from './pdfnotes/index.ts';
import { annotateKept, keptFilesDeleted, keptFilesMoved } from './spaces/kept-files.ts';
import * as setup from './setup.ts';
import * as customMcp from './mcpservers/index.ts';
import { switchSkill } from './skillpack/codexOff.ts';
import { standAll } from './openForms.ts';
import { setStartup, startupDefault, startupState } from './startup.ts';
import { answerDesktop, desktop, onDesktop, tellDesktop } from './desktop.ts';
import { KeepAwake, setAwakeMode } from './awake.ts';
import { linkBase, loadOrigins, originListed } from './origins.ts';
import { Phone, phoneRoutes } from './phone/index.ts';
import { isAbsPath, trimSep, WIN, within } from './platform.ts';
import { startSettings, updateStartSettings } from './startSettings.ts';
import { claudeRetention, setClaudeRetention } from './claudeHistory.ts';
import { computeStats, periodKey } from './stats.ts';
import { SystemMonitor } from './system.ts';
import { readTaskLog, taskOutputPath } from './tasklog.ts';
import * as terms from './terminals.ts';
import { FEATURES } from './features/index.ts';
import { suggestService } from './suggest/index.ts';
import { quickRoutes } from './quick.ts';
import { shareRoutes } from './share-target.ts';
import { eventSent, featureContext, featureDeps, inboxItems, registerFeatures, startFeatures, stopFeatures } from './features/registry.ts';
import { registerAway } from './away/index.ts';
import { arenaOf, debateOf } from '../shared/arena.ts';
import { startMatch } from './arena/index.ts';
import { helper, helperOptions, helperSees, setHelperModel, setHelperModels } from './helper.ts';
import { setOneShotAccounts } from './oneshot.ts';
import { dismissSignIn, initSignIn, markSignedIn, signInNeeds, verifyNeed } from './signin.ts';
import { initPrograms, notePrograms, programsChanged, programsSoon, programStatus, signedInBefore } from './agents/programs.ts';
import { isProgram } from '../shared/programs.ts';
import { limitsOf, limitSupport, oomKills, SessionMeter, setLimits, wrapRunner } from './resources.ts';
import { setRunnerWrap } from './runner/client.ts';
import { appWords } from './language/index.ts';
import { noteEvents, notesOf } from './notes.ts';
import { sessionExtra, setSessionExtra } from './sessionExtra.ts';
import { memoryTouchRoutes, windowOf } from './memory/deliver.ts';
import { endRoutes } from './memory/end.ts';
import { triggerRoutes } from './memory/triggers.ts';
import { exportRoutes } from './session-export.ts';
import { executionReplay } from './replay/replay.ts';
import { isConfidential } from '../shared/confidential.ts';
import { makeOf } from '../shared/content-asks.ts';
import { checkExtraChange, confidentialKey, privateHelper, privateNotice } from './confidential/index.ts';
import { checkBrowserOnlyChange } from './browser/handoff.ts';
import { localNow, setUserTimezone, userTimezone } from './userPrefs.ts';
import { codexFolderNames } from './codex-projects.ts';
import { claimSessions, syncFoundProjects } from './spaces/found.ts';
import { sidebarPlaces, sidebarTools } from './sidebar/index.ts';
import { ClaudeDesktopParents } from './sidebar/claude-desktop.ts';
import { folderOrigins } from './sidebar/origins.ts';
import { goalDefaults, setGoalDefaults } from './goals/settings.ts';
import { parseGoalAction } from './goals/validate.ts';
import { loadGoal } from './goals/store.ts';
import { goalOver } from '../shared/goals.ts';
import { cleanReport, type DeviceReport } from '../shared/device.ts';
import { sessionExtraRoutes } from './sessions-extra.ts';
import { deleteSession, setSessionFlags } from './sidebar/bulk.ts';
import { copyAsked, noteAsked } from './children/asked.ts';
import { commandSubagent } from './children/index.ts';
import { planCopies } from './children/mentions.ts';
import { alsoSentText } from '../shared/mentions.ts';
import { useMachines } from './experiments/remote.ts';
import { BROWSING_KEY } from '../shared/browser.ts';
import { desktopSealer, startVaultKey, vaultKeyAnswers } from './connections/vault-key.ts';
import { nativeVaultHost } from './desktop.ts';
import { checkHeadlessPort, requireNativeBackendHost } from './native-host.ts';

await checkHeadlessPort(config.host, config.port);
requireNativeBackendHost();
ensureDirs();
ensureProbeDir();
const db = openDb();
initUsers(db);
// The vault's key, before anything reads the vault: in the desktop app from the system's key store, else from its file
// (server/connections/vault-key.ts). A prompt of the store's is waited for 20 s at most: the vault opens once it is answered.
vaultKeyAnswers();
await Promise.race([startVaultKey(db, desktopSealer()), new Promise((r) => setTimeout(r, 20_000).unref())]);
const auth = new AuthManager(db);
const indexer = new Indexer();
const claude = new ClaudeControl(() => accountEnv(db, 'claude', undefined));
const codex = new CodexControl(() => accountEnv(db, 'codex', undefined));
setup.initSetupEnv((agent) => accountEnv(db, agent, undefined));
const sessions = new SessionManager(db, indexer, claude, codex);
const claudeDesktopParents = process.platform === 'darwin'
  ? new ClaudeDesktopParents(path.join(config.home, 'Library', 'Application Support'), updateClaudeDesktopParents)
  : undefined;
let claudeDesktopParentsReady: Promise<void> | undefined;

function sidebarSession(s: SessionSummary): SessionSummary {
  const parent = s.agent === 'claude' && s.source === 'claude-desktop' && !s.subagentOf
    ? claudeDesktopParents?.parentOf(s.key)
    : undefined;
  return parent ? { ...s, claudeDesktopParent: parent } : s;
}
const scheduler = new Scheduler(db, sessions);
sessions.onLimited = (key, at, opts) => scheduler.resumeAt(key, at, undefined, opts);
/** In the desktop apps: keeps the computer from sleeping while agents work and before scheduled runs (server/awake.ts). */
const keepAwake = new KeepAwake({ db, lives: sessions.lives });
const gitRepos = new GitRepos(db);
const system = new SystemMonitor();
const kernels = new Kernels();
const push = new Push(db, config.dataDir);
const machines = new Machines(db);
// Experiments sends jobs to other machines and lists their runs.
useMachines(machines);
// Projects are sent to and kept in step with other machines' (spaces/transfer).
useTransferMachines(machines);
// Cloud boxes join as machines and go with them (server/cloud).
useCloudMachines(machines);
// The machines that use this one and are connected to it now: projects can be sent to them from its own pages.
const machineClients = new MachineClients();
useTransferClients(machineClients);
// Those that let this one open them are machines here too, reached through connections they open back (machine-back.ts).
machines.useClients(machineClients);

agentBaseEnv(); // capture the login environment once, up front

const app = Fastify({
  logger: { level: process.env.LOG_LEVEL ?? 'warn' },
  bodyLimit: 40 * 1024 * 1024,
  // Closing ends every open request too (an agent's tool call waiting on a form, a long download), rather than waiting for them.
  forceCloseConnections: true,
  trustProxy: '127.0.0.1',
  // Projects' API was /api/spaces until 5 November 2026: pages open from before, agents' notes and other machines still call it.
  rewriteUrl: (req) => (req.url ?? '/').replace(/^\/api\/spaces(?=[/?]|$)/, '/api/projects'),
});

// Web apps at Hydor's own address, /w/<token>/… (server/webapps/proxy.ts): handed to the apps' server before anything here sees them.
carryPathWay(app.server, () => webapps.parts().proxy);

await app.register(cookie);
await app.register(compress, { global: true, threshold: 2048, encodings: ['br', 'gzip'] });
await app.register(websocket, { options: { maxPayload: 4 * 1024 * 1024 } });

// Raw bodies for uploads: the handler streams them to disk.
app.addContentTypeParser('application/octet-stream', (_req, payload, done) => done(null, payload));
// JSON, but an empty body is an empty object (action endpoints like /stop take no body).
app.removeContentTypeParser('application/json');
app.addContentTypeParser('application/json', { parseAs: 'string' }, (_req, body, done) => {
  const s = String(body ?? '').trim();
  if (!s) return done(null, {});
  try {
    done(null, JSON.parse(s));
  } catch {
    done(new HttpError(400, 'Invalid JSON'), undefined);
  }
});

// Webhook deliveries also come as forms.
app.addContentTypeParser('application/x-www-form-urlencoded', { parseAs: 'string' }, (_req, body, done) => done(null, Object.fromEntries(new URLSearchParams(String(body ?? '')))));

// This computer's own addresses; the extra ones (ALLOWED_ORIGINS, and those the app added, such as its Tailscale address) are in server/origins.ts.
loadOrigins(db);
const allowed = new Set([`http://127.0.0.1:${config.port}`, `http://localhost:${config.port}`]);

/** The visitor's address, as a proxy on this computer or a private network passes it on (server/auth.ts). */
function clientIp(req: FastifyRequest): string {
  return clientAddress(req.socket.remoteAddress ?? '', req.headers['x-forwarded-for']);
}

function isHttps(req: FastifyRequest): boolean {
  return req.headers['x-forwarded-proto'] === 'https' || String(req.headers['cf-visitor'] ?? '').includes('https');
}

function originOk(req: FastifyRequest): boolean {
  const origin = req.headers.origin;
  if (!origin) return false;
  if (allowed.has(origin) || originListed(origin)) return true;
  // Same host as the request (e.g. reached through another hostname of the tunnel).
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function resolveSessionUser(req: FastifyRequest): AuthStateUser | null {
  const info = auth.sessionInfo(req.cookies[SESSION_COOKIE]);
  if (!info) return null;
  if (!info.userId) return OWNER_USER;
  const u = getUser(db, info.userId);
  if (!u || u.disabled) return null;
  return {
    id: u.id,
    username: u.username,
    displayName: u.displayName,
    role: u.role,
    capabilities: u.capabilities,
    isOwner: false,
  };
}

function setSessionCookie(req: FastifyRequest, reply: FastifyReply, token: string) {
  reply.setCookie(SESSION_COOKIE, token, {
    path: '/',
    httpOnly: true,
    sameSite: 'strict',
    secure: isHttps(req),
    maxAge: 30 * 24 * 3600,
  });
}

const PUBLIC = new Set(['/api/health', '/api/auth/state', '/api/auth/login', '/api/auth/setup', '/api/auth/captcha']);

app.addHook('onRequest', async (req, reply) => {
  reply.header('X-Content-Type-Options', 'nosniff');
  reply.header('Referrer-Policy', 'no-referrer');
  reply.header('X-Frame-Options', 'SAMEORIGIN');
  reply.header('Permissions-Policy', 'camera=(), microphone=(self), geolocation=()');
  let url = req.url.split('?')[0];
  // Another machine's API and sockets (/m/<id>/…, forwarded by machines.ts) need this server's sign-in.
  const other = /^\/m\/[a-z0-9-]+(\/.*)$/.exec(url);
  if (other) url = other[1];
  if (!url.startsWith('/api/') && !url.startsWith('/ws')) return;
  // The app's own calls from inside the server (an agent's app_api): their secret stands in for the sign-in.
  if (!other && isInternal(req)) {
    setRequestUser(req, OWNER_USER);
    return;
  }
  // Another Hydor using this machine, with an access token: not a browser, so no origin to check.
  const token = other ? null : bearerOf(req.headers.authorization);
  // An app's API key (server/apps) opens only its run endpoints (start one, ask about one) and, for a web app, the embed route (its search), the ai route (its model) and the mail route (its mail), which check the key themselves.
  const appRun =
    (req.method === 'POST' && /^\/api\/apps\/[^/]+\/run(\/[^/]+\/(answer|stop))?$/.test(url)) || (req.method === 'GET' && /^\/api\/apps\/[^/]+\/run(\/[^/]+(\/events)?)?$/.test(url)) || (req.method === 'POST' && /^\/api\/apps\/[^/]+\/(embed|ai|mail)$/.test(url));
  if (!other && appRun && /^Bearer\s+napp_\S+$/i.test(String(req.headers.authorization ?? ''))) return;
  if (token) {
    if (!accessOk(db, token)) return reply.code(401).send({ error: 'That access token is not valid here' });
    setRequestUser(req, OWNER_USER);
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD' && !originOk(req)) {
    return reply.code(403).send({ error: 'Cross-origin request refused' });
  }
  if (url.startsWith('/ws') && !originOk(req)) return reply.code(403).send({ error: 'Cross-origin socket refused' });
  if (!other && PUBLIC.has(url)) return;
  // Collaborative room sockets accept either a signed-in user cookie OR a `/p/<token>` share token;
  // `registerCollabRoutes` authorizes both paths itself.
  if (!other && url === '/ws/collab') {
    const q = (req.query ?? {}) as Record<string, string | undefined>;
    if (q.shareToken || q.token) return;
  }
  const user = resolveSessionUser(req);
  if (!user) return reply.code(401).send({ error: 'Sign in required' });
  setRequestUser(req, user);
  // A non-admin account reaches only the routes listed for it (server/users/route-policy.ts), by the route that matched; another machine's API (/m/…) never.
  if (!isAdmin(user) && evaluateRoutePolicy(db, user, req.method, req.routeOptions?.url, req.params, req.query) === 'deny') {
    return reply.code(403).send({ error: 'Permission denied' });
  }
});

app.setErrorHandler((err: Error & { statusCode?: number }, _req, reply) => {
  const status = err instanceof HttpError ? err.status : err.statusCode && err.statusCode < 600 ? err.statusCode : 500;
  if (status >= 500) app.log.error(err);
  reply.code(status).send({ ...(err instanceof HttpError ? err.extra : undefined), error: err.message || 'Error' });
});

// ---- auth ---------------------------------------------------------------------------

app.get('/api/health', async () => ({ ok: true, version: config.version }));

// `desktop`: this page is the desktop app's own window, which the app signs in by itself and which needs no password (a
// browser's page shows the sign-in instead). `app`: there is no password yet and this server runs in a desktop app, so a
// browser's page says to choose one there, in Settings → Password.
app.get('/api/auth/state', async (req) => {
  const info = auth.sessionInfo(req.cookies[SESSION_COOKIE]);
  const user = resolveSessionUser(req);
  const setup = auth.isSetup();
  const multiUser = hasUsers(db);
  return {
    setup,
    authenticated: user !== null,
    desktop: info?.kind === 'desktop',
    multiUser,
    ...(user ? { user } : {}),
    ...(!setup && desktop ? { app: true } : {}),
  };
});

app.post('/api/auth/setup', async (req, reply) => {
  const b = (req.body ?? {}) as { token?: string; password?: string };
  // Once there is a password nothing here can be guessed, so nothing is counted either (it would only help a bot
  // stop everyone's sign-ins without reading a picture).
  if (auth.isSetup()) throw new HttpError(409, 'Password is already set');
  const ip = clientIp(req);
  // Counted like a password; a wrong token stays counted.
  const at = auth.beginTry(ip, null, false);
  await auth.setup(b.token ?? '', b.password ?? '');
  auth.rightTry(ip, at);
  setSessionCookie(req, reply, auth.createSession(ip, String(req.headers['user-agent'] ?? '')));
  return { ok: true };
});

// What the sign-in page shows besides the password: a picture to read once an address has had wrong passwords
// (server/auth.ts). A POST, so another site can't use up an address's pictures from a visitor's browser.
app.post('/api/auth/captcha', async (req, reply) => {
  reply.header('Cache-Control', 'no-store');
  return auth.picture(clientIp(req));
});

app.post('/api/auth/login', async (req, reply) => {
  const ip = clientIp(req);
  const b = (req.body ?? {}) as { username?: string; password?: string; captcha?: { id?: string; answer?: string } };
  const at = auth.beginTry(ip, b.captcha);
  const username = typeof b.username === 'string' ? b.username.trim() : '';
  let userId: string | null = null;
  if (username) {
    const matched = await verifyUserPassword(db, username, b.password ?? '');
    if (matched) {
      userId = matched.id;
      touchUser(db, matched.id);
    } else if ((username.toLowerCase() === 'owner' || username.toLowerCase() === 'admin') && (await auth.verifyPassword(b.password ?? ''))) {
      userId = null;
    } else {
      auth.wrongTry(ip);
    }
  } else {
    if (!(await auth.verifyPassword(b.password ?? ''))) auth.wrongTry(ip);
  }
  auth.rightTry(ip, at);
  setSessionCookie(req, reply, auth.createSession(ip, String(req.headers['user-agent'] ?? ''), 'browser', userId));
  return { ok: true };
});

app.post('/api/auth/logout', async (req, reply) => {
  auth.revokeSession(req.cookies[SESSION_COOKIE]);
  reply.clearCookie(SESSION_COOKIE, { path: '/' });
  return { ok: true };
});

// The desktop app's own window chooses or changes the password without the current one; a browser needs it (server/auth.ts).
app.post('/api/auth/password', async (req) => {
  const user = getRequestUser(req);
  if (!user.isOwner) throw new HttpError(403, 'Use POST /api/users/me/password to change your account password');
  const b = (req.body ?? {}) as { current?: string; next?: string };
  const token = req.cookies[SESSION_COOKIE];
  if (auth.sessionKind(token) === 'desktop') await auth.setPassword(b.next ?? '');
  else await auth.changePassword(b.current ?? '', b.next ?? '', token);
  return { ok: true };
});

// Multi-user account management, self-service password/profile, and resource grants (server/users).
registerUserRoutes(app, db, {
  currentUser: (req) => resolveSessionUser(req) ?? (isInternal(req) ? OWNER_USER : null),
  revokeUserSessions: (uid) => auth.revokeUserSessions(uid),
});
registerIsolatedRunGuard(app, { db, runOf, liveByRun: (id) => sessions.liveByRun(id) });

// The desktop app signs its own window in, before the window loads and whenever its page finds itself signed out
// (desktop/main.cjs): over its private channel, which no browser reaches, and never with the password.
answerDesktop('sign-in', (m) => ({ token: auth.desktopSession(m.token) }));

// ---- sessions ---------------------------------------------------------------------------

/** Where the app makes folders by itself: task folders, apps' runs and worktrees. */
const madeRoots = () => [taskRoot(db), APPS_WORK_DIR, WORKTREES_ROOT];

/** What a non-admin account's pages need to start: its own workspace as home, and Custom as the only agent; nothing of the owner's. */
function scopedBootstrap(user: AuthStateUser) {
  const ws = userWorkspaceDir(user.id);
  return {
    version: config.version,
    home: ws,
    defaultCwd: ws,
    prefs: {},
    indexing: { done: 0, total: 0, running: false },
    tourSeen: 1,
    themes: customThemes(),
    accounts: [],
    // Custom by its name only: its command, arguments and environment name the owner's folders.
    acpAgents: acpAgents(db)
      .filter((a) => a.id === CONSOLE_ID)
      .map((a) => ({ id: a.id, name: a.name, command: '', args: [], builtin: true })),
    programs: { claude: false, codex: false },
  };
}

app.get('/api/bootstrap', async (req) => {
  const user = getRequestUser(req);
  if (!isAdmin(user)) return scopedBootstrap(user);
  return {
    version: config.version,
    home: config.home,
    dataDir: config.dataDir.startsWith(config.home + '/') ? `~${config.dataDir.slice(config.home.length)}` : config.dataDir,
    defaultCwd: config.defaultCwd,
    // Folders no one picked: the sidebar groups sessions by the folders people pick, never by these.
    autoFolders: [...new Set([...madeRoots(), DEFAULT_TASK_ROOT, config.dataDir, os.tmpdir(), '/tmp'].map((r) => r.replace(/\/+$/, '')))],
    // Names for folders Codex keeps projects in (its ChatGPT projects' folders are named only by an id).
    folderNames: codexFolderNames(),
    // Where each folder's work began: the sidebar marks those that began outside Hydor with where their sessions came from.
    folderOrigins: folderOrigins(db),
    prefs: { claude: sessions.defaults('claude'), codex: sessions.defaults('codex') },
    start: startSettings(db),
    indexing: indexer.progress,
    host: os.hostname(),
    tourSeen: Number(kvGet(db, 'tour.seen') ?? 0),
    themes: customThemes(),
    update: updateState() ?? undefined,
    accounts: addedAccounts(db),
    acpAgents: acpAgents(db),
    // The start page offers Automatic by them.
    tiers: tiersOf(db),
    team: teamOf(db),
    // Whether Claude Code and Codex are signed in here: the start page and Settings offer only those that are.
    programs: await programsSoon(),
  };
});

/** Checks for a newer version now (Settings → About). */
app.post('/api/update-check', async () => ({ update: await checkUpdates() }));
/** Pulls, builds and restarts now; progress arrives as update events. */
app.post('/api/update', async () => ({ update: startUpdate(false) }));
app.put('/api/update/auto', async (req) => ({ update: setAutoUpdate(!!(req.body as { on?: boolean } | undefined)?.on) }));
/** The Mac app: Restart now (the version downloaded and waiting installs at once), and Later (it asks again in 4 hours). */
app.post('/api/update/install', async () => ({ update: installUpdateNow() }));
app.post('/api/update/later', async () => ({ update: laterUpdate() }));
app.get('/api/startup', async () => startupState());
/** The start page's picks as they change (the agent, model, folder, assistant…), so it opens that way next time, on any device. */
app.put('/api/start', async (req) => {
  const start = updateStartSettings(db, req.body);
  broadcast({ t: 'feature', id: 'start', data: start });
  return start;
});
app.put('/api/startup', async (req) => setStartup(!!(req.body as { on?: boolean } | undefined)?.on));
/** In the desktop apps: whether the computer is kept from sleeping while agents work and before scheduled runs. */
app.get('/api/keep-awake', async () => keepAwake.state());
app.put('/api/keep-awake', async (req) => {
  try {
    setAwakeMode(db, ((req.body ?? {}) as { mode?: unknown }).mode);
  } catch (e) {
    throw new HttpError(400, (e as Error).message);
  }
  keepAwake.evaluate();
  return keepAwake.state();
});
watchUpdates(db, (update) => broadcast({ t: 'update', update }));

/** The web build the server hands out (its entry script), so open pages notice a newer one. */
let webBuild: { mtime: number; id?: string } | null = null;
function currentBuild(): string | undefined {
  try {
    const f = path.join(config.webDist, 'index.html');
    const mtime = fs.statSync(f).mtimeMs;
    if (webBuild?.mtime !== mtime) webBuild = { mtime, id: /assets\/(index-[\w-]+\.js)/.exec(fs.readFileSync(f, 'utf8'))?.[1] };
    return webBuild.id;
  } catch {
    return undefined;
  }
}

/** Themes the user made (the built-in ones ship with the app), shared by every device. */
function customThemes(): AppTheme[] {
  try {
    const list: unknown[] = JSON.parse(kvGet(db, 'themes') ?? '[]');
    return list.map(cleanTheme).filter((t): t is AppTheme => !!t?.id);
  } catch {
    return [];
  }
}

app.get('/api/themes', async () => ({ themes: customThemes() }));

/** Replaces the user's themes with the list sent. */
app.put('/api/themes', async (req) => {
  const list = (req.body as any)?.themes;
  if (!Array.isArray(list) || list.length > MAX_THEMES) throw new HttpError(400, `Send a list of up to ${MAX_THEMES} themes`);
  const themes: AppTheme[] = [];
  for (const x of list) {
    const t = cleanTheme(x);
    if (!t?.id || isBuiltIn(t.id)) throw new HttpError(400, 'One of the themes is not valid');
    if (themes.some((y) => y.id === t.id)) throw new HttpError(400, 'Two themes share an id');
    themes.push(t);
  }
  kvSet(db, 'themes', JSON.stringify(themes));
  broadcast({ t: 'themes', themes });
  return { themes };
});

/** The welcome tour was finished or skipped (its version), so it does not open again on any device. */
app.post('/api/tour', async (req) => {
  const v = Number((req.body as any)?.version);
  if (!Number.isInteger(v) || v < 0 || v > 1000) throw new HttpError(400, 'Bad tour version');
  kvSet(db, 'tour.seen', String(v));
  return { ok: true };
});

app.get('/api/sessions', async (req) => {
  const q = req.query as Record<string, string>;
  const user = getRequestUser(req);
  if (isAdmin(user) && (!q.agent || q.agent === 'claude')) {
    await (claudeDesktopParentsReady ??= claudeDesktopParents?.refresh());
  }
  const res = sessions.list({ agent: q.agent, archived: q.archived === '1', limit: Number(q.limit) || 300, offset: Number(q.offset) || 0, cwd: q.cwd });
  if (isAdmin(user)) {
    const listed = res.sessions.map(sidebarSession);
    if (q.sidebar === '1' && !q.archived && !q.agent && !q.cwd && !Number(q.offset)) {
      const seen = new Set(listed.map((s) => s.key));
      const indexed = db.prepare("select 1 from sessions where key = ? and source = 'claude-desktop' and hidden = 0");
      for (const child of listed) {
        const key = child.claudeDesktopParent;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        if (!indexed.get(key)) continue;
        const parent = sessions.summary(key);
        if (parent?.source === 'claude-desktop' && !parent.archived && !parent.subagentOf) listed.push(sidebarSession(parent));
      }
    }
    return { ...res, sessions: listed };
  }
  const filtered = res.sessions.filter((s) => sessionPermission(db, user, s.key) !== null);
  return { ...res, sessions: filtered, total: filtered.length };
});

app.get('/api/search', async (req) => {
  const q = String((req.query as Record<string, string>).q ?? '').trim();
  return { hits: q ? await findSessions(db, q) : [] };
});

/** A start's id, as the page makes one for each press of Start (web/src/lib/starting.ts). */
const START_ID = /^new-[a-z0-9]{8,40}$/;

app.post('/api/sessions', async (req) => {
  const b = req.body as any;
  noteUserMessage();
  if (b?.agent !== 'claude' && b?.agent !== 'codex' && b?.agent !== 'acp') throw new HttpError(400, 'Pick an agent');
  if (b.agent === 'acp' && typeof b.acpAgent !== 'string') throw new HttpError(400, 'Pick which agent');
  const extra = b.extra && typeof b.extra === 'object' && !Array.isArray(b.extra) ? (b.extra as SessionExtra) : undefined;
  // What it is asked to make (Pages' gallery, Turn it into), kept as checked: kinds, places and words of their sizes.
  if (extra && 'make' in extra) extra.make = makeOf(extra.make) ?? undefined;
  const prompt = typeof b.prompt === 'string' ? b.prompt : undefined;
  // Other models picked for the arena: the same prompt goes to each, in a match (server/arena).
  const others = arenaOf(extra);
  if (others && isConfidential(extra)) throw new HttpError(400, 'The arena sends your message to other models, so it is off in a confidential session.');
  const user = getRequestUser(req);
  // A non-admin account: Custom only, in its workspace or a project folder it may edit, inside its monthly budget (null for admins).
  const policy = validateUserSessionCreate(db, user, { agent: b.agent, acpAgent: typeof b.acpAgent === 'string' ? b.acpAgent : undefined, cwd: typeof b.cwd === 'string' ? b.cwd : undefined });
  if (policy && others) throw new HttpError(403, 'Non-admin accounts cannot start an arena');
  const opts: CreateOpts = {
    acpAgent: b.agent === 'acp' ? b.acpAgent : undefined,
    agent: b.agent,
    cwd: files.resolvePath(b.cwd),
    prompt,
    images: Array.isArray(b.images) ? b.images : [],
    files: Array.isArray(b.files) ? b.files : [],
    paths: Array.isArray(b.paths) ? b.paths : [],
    model: b.model || undefined,
    effort: b.effort || undefined,
    mode: b.mode || undefined,
    title: b.title || undefined,
    worktree: !!b.worktree,
    account: typeof b.account === 'string' && b.account ? b.account : undefined,
    extra: others ? { ...extra, arena: undefined } : extra,
    // A question asked on Help (or from a page in Pages, or a file in Files) leaves the agent's remembered model, effort and permissions as they were.
    remember: extra?.help || extra?.page || extra?.file ? false : undefined,
    // The start page says a person started it (nothing else does): in a project with no wiki memory it may ask to build it first.
    askMemory: b.askMemory === true && !others,
    // A person's start (the page, the terminal app): not an agent's, which comes from inside the server (its app_api).
    person: !isInternal(req),
  };
  if (policy) {
    opts.cwd = policy.cwd;
    opts.worktree = false;
    opts.isolatedUser = policy;
    opts.account = undefined;
    // Only what the account may read goes in by path, and the only setting it brings is the project it works in (one it may edit).
    opts.paths = (opts.paths ?? []).filter((p) => typeof p === 'string' && hasPathLevel(db, user, p, 'view'));
    const space = (extra as { space?: unknown } | undefined)?.space;
    opts.extra = typeof space === 'string' && space && hasLevel(projectPermission(db, user, space), 'edit') ? ({ space } as SessionExtra) : undefined;
    opts.remember = false;
  }
  // `hydor run` in an agent's session, which it names by its run's signed token: that session's Hydor subagent, an agent's start.
  if (!policy && b.from !== undefined) {
    try {
      if (commandSubagent({ db, sessions }, b.from, opts)) opts.person = false;
    } catch (e) {
      throw new HttpError(409, (e as Error).message);
    }
  }
  // The page's own id for this press of Start: sent again (its answer lost on the way), it makes no second session.
  const startId = typeof b.startId === 'string' && START_ID.test(b.startId) ? b.startId : undefined;
  const key = await sessions.startOnce(startId, async () => {
    // Only a person starting a reviewed draft can link a task. Confidential sessions never feed the Inbox.
    const task = b.suggestion;
    if (task && (policy || !opts.person || isConfidential(extra) || typeof task.id !== 'string' || !prompt?.trim())) {
      throw new HttpError(400, 'Start this suggestion as a regular session with a message.');
    }
    const start = () => sessions.create(opts);
    const key = task ? await delegate(featureDeps(), task.id, task.rule, start) : await start();
    if (policy) setSessionOwner(db, key, user.id);
    // What a person typed names the programs its Hydor subagents may run on besides its own (server/children/asked.ts).
    if (opts.person) noteAsked(db, key, prompt);
    if (others) await startMatch({ db, sessions, broadcast }, { key, agent: b.agent, ...(opts.acpAgent ? { acpAgent: opts.acpAgent } : {}), ...(opts.model ? { model: opts.model } : {}) }, opts, others, debateOf(extra));
    return key;
  });
  return { key };
});
/** What came of a start whose answer the page never got: the session it made, or whether it is still being made. */
app.get('/api/sessions/start/:id', async (req) => {
  const id = String((req.params as { id: string }).id);
  if (!START_ID.test(id)) throw new HttpError(400, 'Bad start id');
  return sessions.startState(id);
});
/** Whether a folder is in a git repository (and on which branch): the home page offers a worktree then. */
app.get('/api/git/repo-info', async (req) => ({ info: await repoInfo(files.resolvePath(String((req.query as Record<string, string>).path ?? ''))).catch(() => null) }));
app.get('/api/sessions/:key/worktree', async (req) => sessions.worktreeState(K(req)));
app.post('/api/sessions/:key/worktree/remove', async (req) => {
  const b = (req.body ?? {}) as any;
  return sessions.dropWorktree(K(req), { force: !!b.force, deleteBranch: !!b.deleteBranch });
});
/** "Edit from here": continue from just before one of your messages, with new text (and the files as they were). */
app.post('/api/sessions/:key/rewind', async (req) => {
  access(req, 'manage');
  const b = (req.body ?? {}) as any;
  noteUserMessage();
  return { key: await sessions.rewind(K(req), { itemId: String(b.itemId ?? ''), text: String(b.text ?? ''), restoreFiles: !!b.restoreFiles }) };
});

const K = (req: FastifyRequest) => {
  const key = decodeURIComponent((req.params as { key: string }).key);
  if (!/^(claude|codex|acp):[A-Za-z0-9._-]{4,80}$/.test(key)) throw new HttpError(400, 'Bad session key');
  return sessions.conversationKey(key);
};
/** The signed-in account needs at least `level` on the session (admins always do); `spend`: and budget left for what costs money. */
const access = (req: FastifyRequest, level: 'view' | 'edit' | 'manage', spend = false) => {
  const u = getRequestUser(req);
  assertSessionAccess(db, u, K(req), level);
  if (spend) checkSessionBudgetBeforeSend(db, u);
};
/** A message from someone who does not own the session carries their name, so everyone watching the live session sees who wrote it. */
const sharedText = (req: FastifyRequest, text: string) => {
  const u = getRequestUser(req);
  return formatSharedSenderText(u, text, isSharedParticipant(db, u, K(req)));
};
/** Carrying a conversation to a new session on another agent would leave the sandbox a non-admin is kept in. */
const adminOnly = (req: FastifyRequest, what: string) => {
  if (!isAdmin(getRequestUser(req))) throw new HttpError(403, `Non-admin accounts cannot ${what}`);
};

/** Carries the conversation to a new session on the other agent (see server/handoff.ts). */
app.post('/api/sessions/:key/fork', async (req) => {
  access(req, 'manage');
  adminOnly(req, 'fork a session onto another agent');
  const b = (req.body ?? {}) as any;
  const key = await sessions.fork(K(req), {
    prompt: String(b.text ?? ''),
    images: Array.isArray(b.images) ? b.images : [],
    files: Array.isArray(b.files) ? b.files : [],
    at: typeof b.at === 'string' && b.at ? b.at : undefined,
  });
  // The fork goes on with the conversation: what the person asked its subagents to run on holds there, with what they typed now.
  copyAsked(db, K(req), key);
  if (!isInternal(req)) noteAsked(db, key, b.text);
  return { key };
});
app.post('/api/sessions/:key/compact', async (req) => {
  await sessions.compact(K(req));
  return { ok: true };
});
app.post('/api/sessions/:key/seen', async (req) => {
  sessions.markSeen(K(req));
  return { ok: true };
});

/** Changes the agent of this conversation, keeping its Hydor session key. */
app.post('/api/sessions/:key/handoff', async (req) => {
  access(req, 'manage');
  adminOnly(req, 'hand a session over to another agent');
  const b = req.body as any;
  noteUserMessage();
  const acpAgent = b?.agent === 'acp' && typeof b?.acpAgent === 'string' && b.acpAgent.trim() ? b.acpAgent.trim() : undefined;
  if (b?.agent !== 'claude' && b?.agent !== 'codex' && !acpAgent) throw new HttpError(400, 'Pick Claude Code, Codex, Custom or another configured agent');
  const fromKey = K(req);
  const key = await sessions.handoff(fromKey, {
    agent: b.agent,
    acpAgent,
    account: typeof b.account === 'string' && b.account ? b.account : undefined,
    prompt: typeof b.text === 'string' ? b.text : undefined,
    images: Array.isArray(b.images) ? b.images : [],
    files: Array.isArray(b.files) ? b.files : [],
    model: b.model || undefined,
    effort: b.effort || undefined,
    mode: b.mode || undefined,
    person: !isInternal(req),
  });
  if (!isInternal(req)) noteAsked(db, key, b.text);
  return { key };
});

app.get('/api/sessions/:key', async (req) => {
  access(req, 'view');
  const key = K(req);
  const summary = sessions.summary(key);
  if (!summary && !sessions.lives.has(key)) throw new HttpError(404, 'Session not found');
  return { summary: summary && isAdmin(getRequestUser(req)) ? sidebarSession(summary) : summary, ...sessions.liveSnapshot(key) };
});

/** The subagents the session's own program ran (Claude Code's, Codex's): each is a session of its own, read-only, oldest first. */
app.get('/api/sessions/:key/subagents', async (req) => {
  access(req, 'view');
  const key = K(req);
  if (!sessions.summary(key) && !sessions.lives.has(key)) throw new HttpError(404, 'Session not found');
  return { sessions: sessions.subagentsOf(key) };
});

/** The last thing the agent wrote in the session: a Codex subagent's reply is there, not in its lead's transcript. */
app.get('/api/sessions/:key/last-reply', async (req) => {
  access(req, 'view');
  const key = K(req);
  if (!sessions.summary(key) && !sessions.lives.has(key)) throw new HttpError(404, 'Session not found');
  return { text: await sessions.lastText(key) };
});

app.get('/api/sessions/:key/replay', async (req, reply) => {
  access(req, 'view');
  const summary = sessions.summary(K(req));
  if (!summary) throw new HttpError(404, 'Session not found');
  reply.header('Cache-Control', 'private, no-store');
  return executionReplay(db, sessions, summary, getRequestUser(req));
});

app.get('/api/sessions/:key/timeline', async (req) => {
  access(req, 'view');
  const key = K(req);
  const q = req.query as Record<string, string>;
  const tl = await sessions.timeline(key);
  return tl.page(q.before != null ? Number(q.before) : undefined, Math.min(Number(q.limit) || 300, 2000), q.whole === '1');
});

// The conversation out of the chat: a Markdown file, or a document in the Library (server/session-export.ts).
exportRoutes(app, { db, sessions, saveDoc: (o) => markdownDoc(featureDeps(), o), keepPicture: (b) => keepPicture(db, b) }, K);

/** Messages in one session that contain the text (any case), oldest first: for find in the session. */
app.get('/api/sessions/:key/find', async (req) => {
  access(req, 'view');
  const q = String((req.query as Record<string, string>).q ?? '').trim().toLowerCase();
  if (q.length < 2) return { matches: [] };
  const tl = await sessions.timeline(K(req));
  const matches: { seq: number; kind: string; snippet: string }[] = [];
  for (const it of tl.items) {
    if ((it.kind !== 'user' && it.kind !== 'assistant') || (it.kind === 'user' && it.meta === 'note')) continue;
    const text = it.text;
    const at = text.toLowerCase().indexOf(q);
    if (at < 0) continue;
    const from = Math.max(0, at - 50);
    matches.push({ seq: it.seq, kind: it.kind, snippet: `${from ? '…' : ''}${text.slice(from, at)}\u0001${text.slice(at, at + q.length)}\u0002${text.slice(at + q.length, at + q.length + 70)}`.replace(/\s+/g, ' ') });
    if (matches.length >= 500) break;
  }
  return { matches };
});

/** Image types served inline; anything else could be read as a page (an SVG or HTML with scripts). */
const SAFE_IMAGES = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp']);

/** The n-th image of a message, read from its transcript line (no copy is kept for showing it). */
app.get('/api/sessions/:key/image', async (req, reply) => {
  access(req, 'view');
  const q = req.query as Record<string, string>;
  const at = Number(q.at);
  const n = Number(q.n ?? 0);
  const key = K(req);
  const file = q.item ? await sessions.itemTranscript(key, q.item, at) : sessions.transcriptOf(key);
  if (!file || !Number.isInteger(at) || at < 0 || !Number.isInteger(n) || n < 0) throw new HttpError(400, 'Bad image request');
  const line = await readLineAt(file, at).catch(() => null);
  let img: FoundImage | undefined;
  try {
    img = line ? imagesIn(JSON.parse(line))[n] : undefined;
  } catch {}
  let data = img?.data;
  // A local path (Codex) is served only while its upload is kept.
  if (!data && img?.path && path.resolve(img.path).startsWith(paths.uploads + path.sep)) data = await fs.promises.readFile(img.path).catch(() => undefined);
  if (!img || !data || !SAFE_IMAGES.has(img.mime)) throw new HttpError(404, 'That image is no longer available');
  return reply.header('Content-Type', img.mime).header('X-Content-Type-Options', 'nosniff').header('Cache-Control', 'private, max-age=604800, immutable').send(data);
});

app.get('/api/sessions/:key/items/:id', async (req) => {
  access(req, 'view');
  const key = K(req);
  const tl = await sessions.timeline(key);
  const it = tl.item(decodeURIComponent((req.params as { id: string }).id));
  if (!it) throw new HttpError(404, 'Item not found');
  return it;
});

/** Every file change in the session, grouped by path, oldest first. */
app.get('/api/sessions/:key/changes', async (req) => {
  access(req, 'view');
  const tl = await sessions.timeline(K(req));
  const byPath = new Map<string, { path: string; added: number; removed: number; edits: { itemId: string; ts?: number; change: FileChange }[] }>();
  for (const it of tl.items) {
    if (it.kind !== 'tool' || !it.tool.files || it.tool.status === 'error' || it.tool.status === 'declined') continue;
    for (const f of it.tool.files) {
      const e = byPath.get(f.path) ?? { path: f.path, added: 0, removed: 0, edits: [] };
      e.added += f.added;
      e.removed += f.removed;
      e.edits.push({ itemId: it.id, ts: it.ts, change: f.diff && f.diff.length > 60_000 ? { ...f, diff: f.diff.slice(0, 60_000), diffTruncated: true } : f });
      byPath.set(f.path, e);
    }
  }
  return { files: [...byPath.values()].sort((a, b) => b.added + b.removed - (a.added + a.removed)) };
});

/**
 * What a turn's breakdown needs beyond its items: how long each card waited for the user (approvals, questions, forms),
 * and the price per million tokens of the models asked for (`models=a,b`), for its cost by kind of token.
 */
app.get('/api/sessions/:key/breakdown', async (req) => {
  access(req, 'view');
  const key = K(req);
  const q = req.query as { models?: string };
  const waits = (db.prepare('select kind, asked_at as at, answered_at as until from approval_waits where key = ? order by asked_at desc limit 2000').all(key) as { kind: string; at: number; until: number }[]).reverse();
  const rates: Record<string, { input: number; output: number; cacheRead: number } | null> = {};
  for (const m of (q.models ?? '').split(',').map((x) => x.trim()).filter(Boolean).slice(0, 10)) {
    const r = rateFor(db, m);
    rates[m] = r ? { input: r.input, output: r.output, cacheRead: r.cacheRead ?? r.input } : null;
  }
  return { waits, rates };
});

/**
 * What each live session's programs use now (its agent's program, the commands it runs, the servers it starts), the
 * limits sessions start under, and whether limits work on this computer.
 */
app.get('/api/sessions/resources', async () => {
  const runs = sessions.liveRuns();
  const usage = await meter.measure(runs.map((r) => r.pid));
  const list = runs
    .map((r) => {
      const u = usage.get(r.pid);
      if (!u) return null;
      const s = sessions.summary(r.key);
      const ooms = r.scope ? oomKills(r.pid) : null;
      return { key: r.key, title: s?.title || 'Untitled', agent: s?.agent, ...u, ...(r.limits ? { limits: r.limits } : {}), ...(ooms ? { stopped: ooms } : {}) };
    })
    .filter(Boolean)
    .sort((a, b) => b!.memory - a!.memory);
  return { sessions: list, limits: limitsOf(db), support: limitSupport(), measured: process.platform === 'linux' || process.platform === 'darwin' };
});

/** The limits sessions start under from now on: Settings → General → Limit each session. */
app.put('/api/sessions/limits', async (req) => {
  const b = (req.body ?? {}) as { memoryMb?: unknown; cpus?: unknown };
  const num = (v: unknown) => (v === null ? null : v === undefined ? undefined : Number(v));
  try {
    return { limits: setLimits(db, { memoryMb: num(b.memoryMb), cpus: num(b.cpus) }), support: limitSupport() };
  } catch (e) {
    throw new HttpError(400, (e as Error).message);
  }
});

/** Every command the agent ran, newest last. */
app.get('/api/sessions/:key/commands', async (req) => {
  access(req, 'view');
  const tl = await sessions.timeline(K(req));
  const out: TimelineItem[] = [];
  for (const it of tl.items) if (it.kind === 'tool' && it.tool.category === 'command') out.push(previewItem(it) as ToolItem);
  return { commands: out };
});

app.post('/api/sessions/:key/start', async (req) => {
  access(req, 'edit', true);
  const b = (req.body ?? {}) as any;
  // A non-admin's session starts again only on a model its account may use, whoever presses Start.
  if (b.model && isIsolatedKey(db, K(req))) isolatedModelChoice(models.agentModels(), String(b.model));
  await sessions.start(K(req), { model: b.model, effort: b.effort, mode: b.mode });
  return { ok: true };
});
app.post('/api/sessions/:key/stop', async (req) => {
  access(req, 'edit');
  await sessions.stop(K(req));
  return { ok: true };
});
app.post('/api/sessions/:key/interrupt', async (req) => {
  access(req, 'edit');
  await sessions.interrupt(K(req));
  return { ok: true };
});
app.post('/api/sessions/:key/alert/dismiss', async (req) => {
  access(req, 'edit');
  return { ok: true, dismissed: sessions.dismissAlert(K(req)) };
});
app.post('/api/sessions/:key/stop-all', async (req) => ({ ok: true, ...(await sessions.stopAll(K(req))) }));
/** The page's own id for a message it sends: sent again (its answer lost on the way), the message goes once. */
const SEND_ID = /^send-[a-z0-9]{8,40}$/;
const sendIdOf = (b: { sendId?: unknown }) => (typeof b.sendId === 'string' && SEND_ID.test(b.sendId) ? b.sendId : undefined);
app.post('/api/sessions/:key/message', async (req) => {
  access(req, 'edit', true);
  const b = (req.body ?? {}) as any;
  noteUserMessage();
  // A person's message, not an agent's (its app_api): it may ask for subagents on another program by name, and the chain of
  // messages between sessions starts again.
  if (!isInternal(req)) {
    noteAsked(db, K(req), b.text);
    sessions.peerLog?.personWrote(K(req));
  }
  // Sessions the person addressed with &: checked before anything goes; a copy goes to each once the message did.
  const copies = isInternal(req) ? null : await planCopies(featureDeps(), K(req), b.mentions, String(b.text ?? ''));
  const r = await sessions.sendOnce(sendIdOf(b), async () => {
    const r = await sessions.send(K(req), sharedText(req, String(b.text ?? '')) + alsoSentText(copies?.sent ?? []), Array.isArray(b.images) ? b.images : [], Array.isArray(b.files) ? b.files : []);
    await copies?.go();
    return r;
  });
  // Put in the queue instead (the agent takes one message at a time): the page shows it there.
  return { ok: true, ...(r === 'queued' ? { queued: true } : {}) };
});
// ---- scheduled and webhook tasks ------------------------------------------------------------

app.get('/api/tasks', async () => ({ tasks: scheduler.list() }));
app.post('/api/tasks', async (req) => ({ task: scheduler.save((req.body ?? {}) as any) }));
app.delete('/api/tasks/:id', async (req) => {
  const id = (req.params as { id: string }).id;
  // A board card's refreshes go with the card's setting: stopped there, its task goes too.
  if (scheduler.isBoard(id)) throw new HttpError(400, 'This is a board card’s refresh: stop it on its board (the card’s … menu → Stop refreshing).');
  scheduler.remove(id);
  return { ok: true };
});
app.post('/api/tasks/:id/run', async (req) => ({ key: await scheduler.runNow((req.params as { id: string }).id) }));
app.post('/api/tasks/:id/rotate', async (req) => ({ task: scheduler.rotate((req.params as { id: string }).id) }));
/** Continue a session when its usage limit resets; the time then follows the reset as it moves (scheduler.syncResumes). */
app.post('/api/sessions/:key/resume-at', async (req) => {
  const at = Number(((req.body ?? {}) as any).at);
  if (!Number.isFinite(at) || at < Date.now() - 60_000) throw new HttpError(400, 'Pick a time in the future');
  scheduler.resumeAt(K(req), at);
  return { ok: true };
});
app.delete('/api/sessions/:key/resume-at', async (req) => {
  scheduler.cancelResume(K(req));
  return { ok: true };
});
/** App-wide switches kept on the server (they act while no browser is open). */
const appSettings = () => ({ autoResume: kvGet(db, 'auto_resume') === '1', autoSwitch: autoSwitchOn(db), apiCredit: apiCreditOn(db), titleRules: kvGet(db, 'title_rules') ?? '' });
app.get('/api/app-settings', async () => appSettings());
app.put('/api/app-settings', async (req) => {
  const b = (req.body ?? {}) as any;
  if (typeof b.autoResume === 'boolean') kvSet(db, 'auto_resume', b.autoResume ? '1' : '0');
  if (typeof b.autoSwitch === 'boolean') kvSet(db, 'auto_switch', b.autoSwitch ? '1' : '0');
  if (typeof b.apiCredit === 'boolean') kvSet(db, 'api_credit', b.apiCredit ? '1' : '0');
  // Rules in words for the titles of new sessions (a date in front, a ticket number, a language); empty: none.
  if (typeof b.titleRules === 'string') kvSet(db, 'title_rules', b.titleRules.trim().slice(0, MAX_TITLE_RULES));
  return appSettings();
});
// A webhook task's address, /hooks/<secret>, is served by the automations (server/automations/hooks.ts).

/** Your own model prices (dollars per million tokens) for the Usage page's cost estimates. */
app.get('/api/prices', async () => ({ prices: priceOverrides(db) }));
app.put('/api/prices', async (req) => {
  setPriceOverrides(db, ((req.body ?? {}) as any).prices ?? {});
  return { prices: priceOverrides(db) };
});

// Share to Hydor: what another app shares with the installed web app, into the start page's message box (server/share-target.ts).
// The phone's share sheet fills the owner's start page: an admin's sign-in only.
quickRoutes(app, db);
shareRoutes(app, { signedIn: (req) => isAdmin(resolveSessionUser(req)), uploads: paths.uploads });

/** Attachments saved ahead of the message or answer that will name them (answers to agent questions). */
app.post('/api/uploads', async (req) => {
  const b = (req.body ?? {}) as any;
  return { files: sessions.saveUploads(Array.isArray(b.images) ? b.images : [], Array.isArray(b.files) ? b.files : []) };
});
app.post('/api/sessions/:key/queue', async (req) => {
  access(req, 'edit', true);
  const b = (req.body ?? {}) as any;
  noteUserMessage();
  if (!isInternal(req)) {
    noteAsked(db, K(req), b.text);
    sessions.peerLog?.personWrote(K(req));
  }
  const copies = isInternal(req) ? null : await planCopies(featureDeps(), K(req), b.mentions, String(b.text ?? ''));
  await sessions.sendOnce(sendIdOf(b), async () => {
    await sessions.enqueue(K(req), sharedText(req, String(b.text ?? '')) + alsoSentText(copies?.sent ?? []), Array.isArray(b.images) ? b.images : [], Array.isArray(b.files) ? b.files : []);
    await copies?.go();
  });
  return { ok: true };
});
app.post('/api/sessions/:key/queue/resume', async (req) => {
  sessions.resumeQueue(K(req));
  return { ok: true };
});
app.post('/api/sessions/:key/queue/:id/send', async (req) => {
  await sessions.sendQueuedNow(K(req), (req.params as { id: string }).id);
  return { ok: true };
});
app.post('/api/sessions/:key/queue/:id/edit', async (req) => {
  const b = (req.body ?? {}) as any;
  if (!isInternal(req)) noteAsked(db, K(req), b.text);
  await sessions.takeBack(K(req), (req.params as { id: string }).id);
  sessions.editQueued(K(req), (req.params as { id: string }).id, {
    text: String(b.text ?? ''),
    keep: Array.isArray(b.keep) ? b.keep.map(String) : undefined,
    images: Array.isArray(b.images) ? b.images : [],
    files: Array.isArray(b.files) ? b.files : [],
  });
  return { ok: true };
});
app.post('/api/sessions/:key/queue/order', async (req) => {
  const ids = ((req.body ?? {}) as any).ids;
  sessions.reorderQueued(K(req), Array.isArray(ids) ? ids.map(String) : []);
  return { ok: true };
});
app.get('/api/sessions/:key/queue/:id/attachment', async (req, reply) => {
  const a = sessions.queuedAttachment(K(req), (req.params as { id: string }).id, String((req.query as Record<string, string>).ref ?? ''));
  const data = await fs.promises.readFile(a.path).catch(() => null);
  if (!data) throw new HttpError(404, 'That attachment is gone');
  const inline = !!a.mediaType && SAFE_IMAGES.has(a.mediaType);
  return reply
    .header('Content-Type', inline ? a.mediaType! : 'application/octet-stream')
    .header('Content-Disposition', `${inline ? 'inline' : 'attachment'}; filename="${a.name.replace(/[^\w.-]/g, '_')}"`)
    .header('X-Content-Type-Options', 'nosniff')
    .header('Cache-Control', 'private, no-cache')
    .send(data);
});
app.post('/api/sessions/:key/queue/:id/delete', async (req) => {
  await sessions.takeBack(K(req), (req.params as { id: string }).id);
  sessions.dropQueued(K(req), (req.params as { id: string }).id);
  return { ok: true };
});
// ---- messages set to send later (Send later in the message box) ------------------------------

/** The body of a message to send later: its text, its schedule (once, or every day, week or month) and the day a repeat ends. */
const laterOf = (req: FastifyRequest) => {
  const b = (req.body ?? {}) as any;
  return { text: String(b.text ?? ''), schedule: b.schedule as TaskSchedule, until: b.until === undefined || b.until === null ? undefined : Number(b.until) };
};
app.post('/api/sessions/:key/scheduled', async (req) => {
  access(req, 'manage');
  const m = laterOf(req);
  if (!isInternal(req)) noteAsked(db, K(req), m.text);
  return { message: scheduler.scheduleMessage(K(req), m) };
});
app.post('/api/sessions/:key/scheduled/:id/edit', async (req) => {
  access(req, 'manage');
  return { message: scheduler.editMessage(K(req), (req.params as { id: string }).id, laterOf(req)) };
});
app.post('/api/sessions/:key/scheduled/:id/send', async (req) => {
  access(req, 'manage', true);
  await scheduler.sendMessageNow(K(req), (req.params as { id: string }).id);
  return { ok: true };
});
app.post('/api/sessions/:key/scheduled/:id/delete', async (req) => {
  access(req, 'manage');
  scheduler.removeMessage(K(req), (req.params as { id: string }).id);
  return { ok: true };
});
app.post('/api/sessions/:key/takeover', async (req) => {
  access(req, 'manage');
  const b = (req.body ?? {}) as any;
  noteUserMessage();
  const r = await sessions.takeover(K(req), String(b.text ?? ''), Array.isArray(b.images) ? b.images : [], Array.isArray(b.files) ? b.files : []);
  return { ok: true, ...(r === 'queued' ? { queued: true } : {}) };
});
app.post('/api/sessions/:key/approvals/:id', async (req) => {
  access(req, 'edit', true);
  const b = (req.body ?? {}) as any;
  // An app's long answers (meeting notes pasted into its card) take up to 60,000 characters, as its own form does.
  const form = b.form && typeof b.form === 'object' ? Object.fromEntries(Object.entries(b.form as Record<string, unknown>).map(([k, v]) => [k, String(v ?? '').slice(0, 60_000)])) : undefined;
  const done = await sessions.answer(K(req), decodeURIComponent((req.params as { id: string }).id), { decision: String(b.decision ?? ''), message: b.message, answers: b.answers, form });
  // The card of a session that could not start again answers with the new session that has its first message.
  return { ok: true, ...(done?.key ? { key: done.key } : {}) };
});
app.post('/api/sessions/:key/config', async (req) => {
  access(req, 'manage');
  // A non-admin changes only a session of its own kind: configuring any other would also save the owner's remembered defaults.
  if (!isAdmin(getRequestUser(req)) && !isIsolatedKey(db, K(req))) throw new HttpError(403, 'Permission denied');
  const b = (req.body ?? {}) as any;
  await sessions.configure(K(req), { model: b.model, effort: b.effort, mode: b.mode });
  return { ok: true };
});
// The account a Claude Code, Codex or Grok Build session runs as (an added one's id, or "own" for the program's own sign-in): its
// history moves there, and its agent starts there with the next message. Antigravity CLI has its own sign-in only.
app.post('/api/sessions/:key/account', async (req) => {
  const id = String((req.body as { account?: unknown } | undefined)?.account || OWN_ACCOUNT);
  const key = K(req);
  const acct = sessions.acpAccountAgentOf(key);
  const program = sessions.summary(key)?.agent;
  const agent = program === 'codex' || program === 'claude' ? program : acct === 'grok' ? 'grok' : null;
  if (!agent) throw new HttpError(400, 'Only a Claude Code, Codex or Grok Build session runs as an account');
  if (id !== OWN_ACCOUNT && accountById(db, id)?.agent !== agent) throw new HttpError(404, `No such ${ACCOUNT_AGENT_NAMES[agent]} account`);
  await sessions.pickAccount(key, id);
  return { ok: true };
});
app.post('/api/sessions/:key/rename', async (req) => {
  access(req, 'manage');
  await sessions.rename(K(req), String((req.body as any)?.title ?? ''));
  return { ok: true };
});
/** The order of a sidebar group after a drag: `keys` top to bottom. */
app.post('/api/sessions/order', async (req) => {
  const keys = (req.body as { keys?: unknown } | undefined)?.keys;
  if (!Array.isArray(keys) || keys.length > 1000 || !keys.every((k) => typeof k === 'string' && /^(claude|codex|acp):[A-Za-z0-9._-]{4,80}$/.test(k))) {
    throw new HttpError(400, 'Bad session order');
  }
  sessions.setOrder(keys as string[]);
  return { ok: true };
});
app.post('/api/sessions/:key/flags', async (req) => {
  access(req, 'manage');
  const b = (req.body ?? {}) as any;
  return setSessionFlags(sessions, K(req), b);
});
/** A session's Notifications: All, Only when it needs me or None, for an hour, until tomorrow morning or until changed (shared/notify-level.ts). */
app.put('/api/sessions/:key/notify', async (req) => {
  access(req, 'manage');
  const choice = parseNotifyBody(req.body);
  if (!choice) throw new HttpError(400, 'level: all, needs or none; for: hour, tomorrow or changed (or until: a time ahead, in ms)');
  if (!sessions.exists(K(req))) throw new HttpError(404, 'Session not found');
  sessions.setNotify(K(req), choice);
  return { ok: true, notify: sessions.summary(K(req))?.notify ?? null };
});
/** A goal the app's own loop drives towards (server/goals): set it, agree its checks, answer it, steer it, pause or stop it. */
app.post('/api/sessions/:key/goal', async (req) => {
  const action = parseGoalAction(req.body);
  // A goal the person typed (and their answers and rules for it) names programs for its Hydor subagents, a swarm's members too.
  if (!isInternal(req)) {
    const said = action.action === 'set' ? [action.objective] : action.action === 'answer' ? [action.other, action.note] : action.action === 'rule' ? [action.text] : [];
    for (const t of said) noteAsked(db, K(req), t);
  }
  return { goal: await sessions.goal(K(req), action) };
});
/** What a new goal starts from (Settings → Capabilities → Goals): rounds, how much it asks, minutes before it goes on with its own pick. */
app.get('/api/goal-settings', async () => goalDefaults(db));
app.put('/api/goal-settings', async (req) => setGoalDefaults(db, req.body ?? {}));

app.post('/api/sessions/:key/settle', async (req) => {
  await sessions.settle(K(req));
  return { ok: true };
});
app.delete('/api/sessions/:key', async (req) => {
  access(req, 'manage');
  return deleteSession(sessions, K(req), req.query as Record<string, string>);
});
app.get('/api/sessions/:key/tasks/:taskId/log', async (req) => {
  const s = sessions.summary(K(req));
  if (!s) throw new HttpError(404, 'Session not found');
  const file = s.agent === 'claude' ? taskOutputPath(s.id, decodeURIComponent((req.params as { taskId: string }).taskId)) : null;
  if (!file) throw new HttpError(404, 'This task has no output to show.');
  return readTaskLog(file);
});
app.post('/api/sessions/:key/tasks/:taskId/stop', async (req) => {
  await sessions.stopTask(K(req), decodeURIComponent((req.params as { taskId: string }).taskId));
  return { ok: true };
});

app.get('/api/catalog/:agent', async (req) => {
  const agent = (req.params as { agent: string }).agent as Agent;
  if (agent !== 'claude' && agent !== 'codex' && agent !== 'acp') throw new HttpError(404, 'Unknown agent');
  const acp = (req.query as Record<string, string>).acp;
  const user = getRequestUser(req);
  // A non-admin sees Custom's menu only (the route policy lets nothing else through), with the models its account may use.
  if (!isAdmin(user)) {
    if (agent !== 'acp' || acp !== CONSOLE_ID) throw new HttpError(403, 'Permission denied');
    return { ...catalogForUser(user, await sessions.catalog(agent, acp), models.agentModels()), prefs: {} };
  }
  return { ...(await sessions.catalog(agent, acp)), prefs: agent === 'acp' ? {} : sessions.defaults(agent) };
});

// ---- ACP agents (Settings → More agents) ----------------------------------------------------------

// ---- the agents' programs: installed when missing, kept current ------------------------------------

// Once a day (and on Update now) each is brought up to its newest version and checked; an updated
// Claude Code or Codex reaches the account processes too.
watchClients(db, (ids) => sessions.programsUpdated(ids));
const clientsState = async () => ({ clients: await agentClients(), updates: clientUpdates() });
app.get('/api/clients', clientsState);
/** Looks up the newest versions and updates every program that is behind, in the background; check only looks. */
app.post('/api/clients/update', async () => {
  startClientUpdates('now');
  return clientsState();
});
app.post('/api/clients/check', async () => {
  startClientUpdates('check');
  return clientsState();
});
app.put('/api/clients/auto', async (req) => {
  setClientAutoUpdate(!!(req.body as { on?: boolean } | undefined)?.on);
  return clientsState();
});
app.post('/api/clients/:id/install', async (req) => {
  await installClient((req.params as { id: string }).id);
  return clientsState();
});

// ---- models for Console, the app's own agent -------------------------------------------------------

const models = new ModelManager((state) => broadcast({ t: 'models', state }));
setHelperModels(models);
// One-off questions to Claude or Codex (and a Grok plan's model steps) go to the next signed-in account when one is at its limit, as sessions do (unless switching is off).
// Accounts found signed out and the prompts to sign in again (server/signin.ts) reach every page, and are named as people know them.
initSignIn({ broadcast, nameOf: (agent, account) => sessions.accountName(agent, account), signedInBefore: (agent) => !isProgram(agent) || signedInBefore(agent) });
// Whether Claude Code and Codex are signed in here (server/agents/programs.ts): read now, so the first page and the first
// session's tools know.
initPrograms({ db, accounts: (p) => accountPool(db, p), account: (p, id) => sessions.controlFor(p, id).account(), changed: (programs) => broadcast({ t: 'programs', programs }) });
void programStatus().catch(() => {});
// Those signed in with usage left first: a question does not first wait for another's refusal.
const accountsToAsk = (agent: 'claude' | 'codex' | 'grok') => sessions.accountsInOrder(agent).map((id) => ({ ...(id ? { account: id } : {}), env: accountEnv(db, agent, id) }));
setOneShotAccounts(accountsToAsk);
/**
 * Grok Build's side of your Grok plan's models: not set up here (no agent of it in Settings → More agents, no added account)
 * and no program is started at all; else whether its program is here, whether an account is signed in to a Grok plan (an
 * xAI API key is no plan), and the models that account lists. Kept five minutes, as it costs a program started for a moment
 * or two; forgotten when that changes (a Grok sign-in or sign-out, an account added or removed, Grok Build set up).
 */
let grokPlan: { at: number; read: Promise<{ setUp: boolean; installed: boolean; signedIn: boolean; models: ModelOption[] }> } | null = null;
const readGrokPlan = async () => {
  if (!acpSetUp(db, 'grok')) return { setUp: false, installed: false, signedIn: false, models: [] };
  const installed = !!findCommand('grok', agentBaseEnv());
  if (!installed) return { setUp: true, installed, signedIn: false, models: [] };
  for (const id of accountPool(db, 'grok')) {
    const control = acpControl(db, 'grok', id);
    const status = await control.account().catch(() => null);
    if (status?.loggedIn && status.method === 'Grok') return { setUp: true, installed, signedIn: true, models: await control.models() };
  }
  return { setUp: true, installed, signedIn: false, models: [] };
};
const forgetGrokPlan = () => {
  grokPlan = null;
  void models.refresh();
};
// Custom's models of your Claude, ChatGPT and Grok plans: asked through Claude Code's, Codex's and Grok Build's sign-ins,
// the accounts in the same order (server/models/subscription.ts), by the helper and the app here and by Custom's sessions
// through their run's address (/agent/run/:token/model).
initPlans({
  accounts: accountsToAsk,
  codexToken: (account, refresh) => sessions.controlFor('codex', account).authToken(refresh),
  claudeModels: () => sessions.modelsOf('claude'),
  codexModels: () => sessions.modelsOf('codex'),
  grok: () => {
    if (!grokPlan || Date.now() - grokPlan.at > 5 * 60_000) {
      const mine = { at: Date.now(), read: readGrokPlan() };
      // One that failed is asked again next time, not kept.
      mine.read.catch(() => grokPlan === mine && (grokPlan = null));
      grokPlan = mine;
    }
    return grokPlan.read;
  },
});
setPlanGateway(planChat);
models.setPlans(planModels);
// Each session started from now on runs within the limits set in Settings → General (server/resources.ts).
setRunnerWrap((runId, cmd, args) => {
  const limits = limitsOf(db);
  const w = wrapRunner(limits, runId, cmd, args);
  return w.scope ? { ...w, limits } : w;
});
const meter = new SessionMeter();
sessions.consoleOffers = () => ({ models: models.options(), modes: CONSOLE_MODES.map((m) => ({ value: m.id, label: m.name, description: m.description })), defaultMode: 'ask' });
app.get('/api/models', async () => models.state());
app.put('/api/models', async (req) => models.configure((req.body ?? {}) as Parameters<ModelManager['configure']>[0]));
app.get('/api/models/openrouter', async (req) => {
  const q = req.query as Record<string, string>;
  const f = new Set(String(q.f ?? '').split(','));
  const sort = (['match', 'new', 'price', 'context'] as const).find((s) => s === q.sort);
  return { models: await models.search({ q: String(q.q ?? ''), sort, tools: f.has('tools'), vision: f.has('vision'), reasoning: f.has('reasoning'), free: f.has('free') }) };
});
app.get('/api/models/hf', async (req) => {
  const q = req.query as Record<string, string>;
  const f = new Set(String(q.f ?? '').split(','));
  const sort = (['downloads', 'trending', 'likes', 'new'] as const).find((s) => s === q.sort);
  return { models: await models.searchHf({ q: String(q.q ?? ''), sort, gguf: f.has('gguf'), safetensors: f.has('safetensors'), vision: f.has('vision'), fits: f.has('fits') }) };
});
/** The models suggested to run on this computer, as they would run here (shared/model-picks.ts). */
app.get('/api/models/picks', async () => ({ picks: await models.picks() }));
/** The OpenRouter models suggested for Custom, before any search: each with why (shared/model-picks.ts). */
app.get('/api/models/openrouter/picks', async () => ({ models: await models.openRouterPicks() }));
/** What a Hugging Face model is, and whether (and how) it would run here, before anything downloads. */
app.post('/api/models/inspect', async (req) => models.inspect(String((req.body as { input?: string } | undefined)?.input ?? '')));
app.post('/api/models/install', async (req) => {
  await models.install((req.body ?? {}) as { repo?: string; ollama?: string });
  return models.state();
});
app.post('/api/models/cancel', async (req) => {
  models.cancel(String((req.body as { key?: string } | undefined)?.key ?? ''));
  return models.state();
});
app.post('/api/models/remove', async (req) => {
  await models.uninstall(String((req.body as { id?: string } | undefined)?.id ?? ''));
  return models.state();
});
app.post('/api/models/start', async (req) => {
  const b = (req.body ?? {}) as { repo?: string; gpu?: number; maxLen?: number };
  await models.start(String(b.repo ?? ''), { gpu: b.gpu, maxLen: b.maxLen });
  return models.state();
});
app.post('/api/models/stop', async (req) => {
  models.stop(String((req.body as { repo?: string } | undefined)?.repo ?? ''));
  return models.state();
});
/** Console asks for its model to be ready (a vLLM server started and up); its run's token is the permission. */
app.post('/agent/run/:token/ensure', async (req, reply) => {
  if (!runOf((req.params as { token: string }).token)) return reply.code(403).send({ error: 'Not a running agent' });
  return { model: await models.ensure(String((req.body as { id?: string } | undefined)?.id ?? '')) };
});
/**
 * Custom asks a model of your Claude, ChatGPT or Grok plan (server/models/subscription.ts); its run's token is the permission.
 * The reply streams back a JSON object a line: pieces of text and reasoning, then the reply or what went wrong.
 */
app.post('/agent/run/:token/model', async (req, reply) => {
  const run = runOf((req.params as { token: string }).token);
  if (!run) return reply.code(403).send({ error: 'Not a running agent' });
  const b = (req.body ?? {}) as { id?: string; messages?: ChatMessage[]; tools?: ToolSchema[]; toolChoice?: 'auto' | 'none'; maxTokens?: number; cacheKey?: string; effort?: string };
  const m = models.agentModels().find((x) => x.id === b.id);
  if (!m || !isSubscription(m.provider)) return reply.code(404).send({ error: `${b.id ?? 'That model'} is not one of your plans' models here: Claude Code, Codex or Grok Build may be signed out (Settings → Models)` });
  if (!Array.isArray(b.messages) || !b.messages.length) return reply.code(400).send({ error: 'No conversation to answer' });
  // A confidential session uses only models on this computer (its agent offers no others, and the app refuses them too).
  const live = sessions.liveByRun(run);
  if (live && confidentialKey(db, live.key)) return reply.code(409).send({ error: 'A confidential session uses only models on this computer' });
  const out = new PassThrough();
  const ac = new AbortController();
  const line = (o: object) => {
    if (!out.writableEnded) out.write(JSON.stringify(o) + '\n');
  };
  // The session stopped (its agent closed the request): the program stops too.
  reply.raw.on('close', () => {
    if (!out.writableEnded) ac.abort();
  });
  const ping = setInterval(() => line({ t: 'ping' }), 15_000);
  void planChat(m, {
    messages: b.messages,
    tools: Array.isArray(b.tools) ? b.tools : undefined,
    toolChoice: b.toolChoice === 'none' ? 'none' : 'auto',
    maxTokens: typeof b.maxTokens === 'number' ? b.maxTokens : undefined,
    cacheKey: typeof b.cacheKey === 'string' ? b.cacheKey : undefined,
    effort: typeof b.effort === 'string' ? b.effort : undefined,
    signal: ac.signal,
    onText: (v) => line({ t: 'text', v }),
    onReasoning: (v) => line({ t: 'reasoning', v }),
  })
    .then((r) => line({ t: 'reply', reply: r }))
    .catch((e) => line({ t: 'error', kind: e instanceof ContextOverflow ? 'overflow' : e instanceof StreamCut ? 'cut' : 'error', message: (e as Error)?.message ?? String(e), ...(e instanceof ContextOverflow ? { limit: e.limit, prompt: e.prompt } : {}) }))
    .finally(() => {
      clearInterval(ping);
      out.end();
    });
  return reply.header('content-type', 'application/x-ndjson; charset=utf-8').header('cache-control', 'no-store').send(out);
});
/** Custom asks the helper model to put images into words, for a model that does not see them; its run's token is the permission. */
app.post('/agent/run/:token/describe', async (req, reply) => {
  if (!runOf((req.params as { token: string }).token)) return reply.code(403).send({ error: 'Not a running agent' });
  const b = (req.body ?? {}) as { images?: { data?: unknown; mimeType?: unknown }[]; hint?: unknown; screen?: unknown };
  const images = (Array.isArray(b.images) ? b.images : [])
    .filter((i) => typeof i?.data === 'string' && /^image\/(png|jpeg|gif|webp)$/.test(String(i.mimeType)))
    .slice(0, 6)
    .map((i) => ({ data: String(i.data), mimeType: String(i.mimeType) }));
  if (!images.length) return reply.code(400).send({ error: 'No image to describe' });
  // A confidential session's images go only to a helper model on this computer that sees them.
  const live = sessions.liveByRun(runOf((req.params as { token: string }).token)!);
  const conf = !!live && confidentialKey(db, live.key);
  const model = conf ? privateHelper({ db, sessions }, live!.key, { sees: true }) : undefined;
  if (conf && !model) return reply.code(409).send({ error: 'in a confidential session only a helper model on this computer that sees images may describe them (Settings → Models → Helper model)' });
  if (!conf && !helperSees(db)) return reply.code(409).send({ error: 'no helper model that sees images is set (pick one in Settings → Models)' });
  // A screenshot of computer use: where its controls are, in its pixels, which the agent clicks.
  const screen = b.screen === true && images.length === 1 ? imageSize(Buffer.from(images[0].data, 'base64')) : null;
  const ask = describeAsk(images.length, typeof b.hint === 'string' ? b.hint : '', screen);
  const text = await helper(db, { ...(model ? { model } : {}), system: ask.system, prompt: ask.prompt, images, maxTokens: screen ? 3000 : 1500, timeoutMs: 110_000 });
  return { text };
});

app.get('/api/acp-agents', async () => {
  const env = agentBaseEnv();
  const mark = (a: AcpAgentDef) => ({ ...a, installed: !!findCommand(a.command, { ...env, ...(a.env ?? {}) }) });
  const mine = acpAgents(db);
  return { agents: mine.map(mark), presets: ACP_PRESETS.filter((p) => !mine.some((a) => a.id === p.id)).map(mark) };
});
app.post('/api/acp-agents', async (req) => {
  const a = saveAcpAgent(db, (req.body ?? {}) as Partial<AcpAgentDef>);
  broadcast({ t: 'acpAgents', agents: acpAgents(db) });
  forgetGrokPlan();
  // Its program installs now (when the app knows how), so the first session need not wait for it.
  void ensureCommand(a.command)
    .then(() => broadcast({ t: 'acpAgents', agents: acpAgents(db) }))
    .catch(() => {});
  return a;
});
app.delete('/api/acp-agents/:id', async (req) => {
  removeAcpAgent(db, (req.params as { id: string }).id);
  broadcast({ t: 'acpAgents', agents: acpAgents(db) });
  forgetGrokPlan();
  return { ok: true };
});

// ---- usage & accounts -----------------------------------------------------------------

let usageAt = 0;
const extraUsage: Record<string, AgentUsage> = {};

/** The ACP agents with accounts that are set up (server/agents/acp-setup.ts), whose usage the Usage page shows. */
const acpAccountAgents = (): AcpAccountAgent[] => (['grok', 'antigravity'] as const).filter((a) => acpSetUp(db, a));

/**
 * An ACP agent's plan usage costs a process started for a second, so a reading stands for 4 minutes (the page asks every 5,
 * and Claude and Codex are read every 2) unless the Usage page's Refresh asks for a new one.
 */
const acpUsageOf = (c: AcpAccountControl, force: boolean) => (!force && c.lastUsage && Date.now() - c.lastUsage.fetchedAt < 4 * 60_000 ? c.lastUsage : c.usage());

/** The usage of each set-up ACP agent's own sign-in, by the agent ({ grok, antigravity }). */
async function acpUsage(force: boolean): Promise<Partial<Record<AcpAccountAgent, AgentUsage>>> {
  return Object.fromEntries(await Promise.all(acpAccountAgents().map(async (a) => [a, await acpUsageOf(acpControl(db, a), force)] as const)));
}

/** Usage of every added account (each through its own control process). */
async function addedUsage(force = false): Promise<Record<string, AgentUsage>> {
  const list = addedAccounts(db);
  const got = await Promise.all(
    list.map(
      async (a) =>
        [a.id, isAcpAccountAgent(a.agent) ? await acpUsageOf(acpControl(db, a.agent, a.id), force) : a.agent === 'claude' ? await sessions.controlFor('claude', a.id).usage(sessions.liveClaudeUsage(a.id)) : await sessions.controlFor('codex', a.id).usage()] as const,
    ),
  );
  for (const k of Object.keys(extraUsage)) if (!list.some((a) => a.id === k)) delete extraUsage[k];
  for (const [id, u] of got) extraUsage[id] = u;
  return { ...extraUsage };
}

/**
 * Each added account's usage as it stands: its own control's reading, which what its sessions hear from the provider keeps
 * current (a limit one just hit), or the last full reading when that is newer (one that failed says why). The copy kept
 * from the last full reading alone would show an account with usage left that its sessions were just turned away from.
 */
function addedNow(): Record<string, AgentUsage> {
  const out: Record<string, AgentUsage> = {};
  for (const a of addedAccounts(db)) {
    const live = isAcpAccountAgent(a.agent) ? acpControl(db, a.agent, a.id).lastUsage : sessions.controlFor(a.agent, a.id).lastUsage;
    const u = newerUsage(live, extraUsage[a.id]);
    if (u) out[a.id] = u;
  }
  return out;
}

/** Reads every account's usage now, tells the open pages, and keeps sessions waiting out a limit on its reset. */
async function readUsage(force = false) {
  usageAt = Date.now();
  const [c, x, acp, accounts] = await Promise.all([claude.usage(sessions.liveClaudeUsage()), codex.usage(), acpUsage(force), addedUsage(force)]);
  broadcast({ t: 'usage', claude: c, codex: x, ...acp, accounts });
  scheduler.syncResumes();
  return { claude: c, codex: x, ...acp, accounts };
}

app.get('/api/usage', async (req) => {
  const refresh = (req.query as Record<string, string>).refresh === '1';
  const stale = Date.now() - usageAt > 120_000;
  const acp = acpAccountAgents().map((a) => [a, acpControl(db, a).lastUsage] as const);
  if (refresh || stale || !claude.lastUsage || !codex.lastUsage || acp.some(([, u]) => !u)) return readUsage(refresh);
  return { claude: claude.lastUsage, codex: codex.lastUsage, ...Object.fromEntries(acp), accounts: addedNow() };
});

// While a session waits to continue after a usage limit, usage is read now and then, more often as the
// reset nears and once more just before it: the provider can move the reset, and a reset used or another
// sign-in lifts the limit early. The session continues on whatever it says then.
setInterval(() => {
  const next = scheduler.nextResume();
  if (next === undefined) return;
  const left = next - Date.now();
  const age = Date.now() - usageAt;
  if (age > Math.min(30 * 60_000, Math.max(2 * 60_000, left / 6)) || (left < 3 * 60_000 && age > 60_000)) readUsage().catch(() => {});
}, 60_000).unref();

const acctOf = (req: FastifyRequest) => {
  const a = (req.query as Record<string, string>).account || (req.body as any)?.account;
  return typeof a === 'string' && a && a !== OWN_ACCOUNT ? a : undefined;
};

/**
 * Antigravity CLI's plan usage, read because a person looks: the Usage page opens (a reading of the last two minutes stands) or
 * its Refresh is pressed (`now`), or Check again on the prompt to verify the account (`continue`). Google asks apps not to read it
 * by themselves, so GET /api/usage only gives out the last one.
 */
app.post('/api/usage/antigravity/read', async (req) => {
  if (!acpSetUp(db, 'antigravity')) throw new HttpError(400, 'Antigravity CLI is not set up here: sign in to it in Settings → Agents → Accounts');
  const c = antigravityControl(db);
  const b = req.body as { now?: unknown; continue?: unknown } | undefined;
  // Check again on the prompt to verify the account: the person's own call, so the sessions that waited continue.
  const cont = b?.continue === true && !isInternal(req);
  return { usage: b?.now === true || cont || c.readAt === undefined || Date.now() - c.readAt > 120_000 ? await c.readUsage({ continue: cont }) : await c.usage() };
});

/** Uses a limit reset (a Codex reset credit or a Claude reset grant), then reports the fresh usage. */
app.post('/api/usage/:agent/reset', async (req) => {
  const agent = (req.params as { agent: string }).agent;
  if (agent !== 'claude' && agent !== 'codex') throw new HttpError(404, 'Unknown agent');
  const id = (req.body as { id?: unknown } | undefined)?.id;
  if (id != null && (typeof id !== 'string' || !/^[\w-]{1,120}$/.test(id))) throw new HttpError(400, 'Bad reset id');
  if (agent === 'claude' && !id) throw new HttpError(400, 'Pick a reset to use');
  const account = acctOf(req);
  const r = agent === 'claude' ? await sessions.controlFor('claude', account).useReset(id as string) : await sessions.controlFor('codex', account).useReset((id as string | undefined) ?? undefined);
  const usage = agent === 'claude' ? await sessions.controlFor('claude', account).usage(sessions.liveClaudeUsage(account)) : await sessions.controlFor('codex', account).usage();
  if (account) extraUsage[account] = usage;
  broadcast(account ? { t: 'usage', accounts: { [account]: usage } } : { t: 'usage', [agent]: usage });
  // Usage back: a session waiting for the reset continues now, also one that tried lately and was turned away.
  scheduler.syncResumes({ usageBack: r.outcome === 'reset' });
  return { ok: r.outcome === 'reset', ...r, usage } satisfies LimitResetResult;
});

/** The accounts without their sign-in status: answers at once, starting no program, so the page can draw its rows and the Environment variables boxes while the statuses (GET /api/accounts) are read. */
app.get('/api/accounts/list', async () => accountList(db));

app.get('/api/accounts', async () => {
  const added = addedAccounts(db);
  // Grok Build and Antigravity CLI are always there: one that is not set up yet says so without starting its program, and signing in sets it up.
  const [c, x, acp, extra] = await Promise.all([
    claude.account(),
    codex.account(),
    Promise.all((['grok', 'antigravity'] as const).map(async (a) => [a, await acpStatus(db, a)] as const)),
    Promise.all(added.map(async (a) => ({ ...a, status: await accountStatus(a.agent, a.id) }))),
  ]);
  const { apiKeys } = accountList(db);
  notePrograms({ claude: [c, ...extra.filter((a) => a.agent === 'claude').map((a) => a.status)], codex: [x, ...extra.filter((a) => a.agent === 'codex').map((a) => a.status)] });
  // The environment variables set for each account, by `<agent>:own` or `<agent>:<id>` (Settings → Agents → Accounts).
  return { claude: c, codex: x, ...Object.fromEntries(acp), extra, apiKeys, env: accountEnvVars(db) };
});

/**
 * One account's sign-in status, read again (a row of Settings → Agents → Accounts after its variables are saved): `account` is "own"
 * for the program's own sign-in or an added account's id. The same answer GET /api/accounts gives for it, without waiting for the others.
 */
app.get('/api/accounts/:agent/status/:account', async (req) => {
  const p = req.params as { agent: string; account: string };
  const agent = loginAgent(p.agent);
  if (p.account === OWN_ACCOUNT) return isAcpAccountAgent(agent) ? acpStatus(db, agent) : accountStatus(agent, undefined);
  const a = accountById(db, p.account);
  if (!a) throw new HttpError(404, 'That account was removed');
  if (a.agent !== agent) throw new HttpError(400, `That is a ${ACCOUNT_AGENT_NAMES[a.agent]} account`);
  return accountStatus(agent, a.id);
});

/** A Claude account's Anthropic API key, the API credit its sessions use when every account is at its limit (Settings → Accounts). */
// Claude Code's own sign-in was named "main" in these addresses until it became one account among the others.
const isOwnKey = (id: string) => id === OWN_ACCOUNT || id === 'main';
app.put('/api/accounts/claude/api-keys/:account', async (req) => {
  const id = (req.params as { account: string }).account;
  const acct = isOwnKey(id) ? undefined : accountById(db, id);
  if (!isOwnKey(id) && acct?.agent !== 'claude') throw new HttpError(404, 'No such Claude Code account');
  const key = String((req.body as { key?: string })?.key ?? '').trim();
  if (!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(key)) throw new HttpError(400, 'That is not an Anthropic API key (they start with sk-ant-)');
  // Through the proxy the account's variables name, if any, as its sessions go.
  const r = await fetchForAccount({ ...agentBaseEnv(), ...accountEnv(db, 'claude', acct?.id) }, 'https://api.anthropic.com/v1/models?limit=1', { headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' }, signal: AbortSignal.timeout(15_000) }).catch(() => null);
  if (r && (r.status === 401 || r.status === 403)) throw new HttpError(400, 'Anthropic refused that key');
  setApiKey(db, acct?.id, key, acct?.name ?? sessions.accountName('claude', undefined));
  broadcastAccounts();
  return { ok: true, checked: !!r?.ok };
});
app.delete('/api/accounts/claude/api-keys/:account', async (req) => {
  const id = (req.params as { account: string }).account;
  setApiKey(db, isOwnKey(id) ? undefined : id, null, '');
  broadcastAccounts();
  return { ok: true };
});

app.put('/api/accounts/codex/api-keys/:account', async (req) => {
  const id = (req.params as { account: string }).account;
  const acct = id === OWN_ACCOUNT ? undefined : accountById(db, id);
  if (id !== OWN_ACCOUNT && acct?.agent !== 'codex') throw new HttpError(404, 'No such Codex account');
  const key = String((req.body as { key?: string })?.key ?? '').trim();
  if (!/^sk-[A-Za-z0-9_-]{20,}$/.test(key) || key.startsWith('sk-ant-')) throw new HttpError(400, 'That is not an OpenAI API key');
  const r = await fetchForAccount({ ...agentBaseEnv(), ...accountEnv(db, 'codex', acct?.id) }, 'https://api.openai.com/v1/models', { headers: { authorization: `Bearer ${key}` }, redirect: 'manual', signal: AbortSignal.timeout(15_000) }).catch(() => null);
  if (r && (r.status === 401 || r.status === 403)) throw new HttpError(400, 'OpenAI refused that key');
  setApiKey(db, acct?.id, key, acct?.name ?? sessions.accountName('codex', undefined), 'codex');
  broadcastAccounts();
  return { ok: true, checked: !!r?.ok };
});
app.delete('/api/accounts/codex/api-keys/:account', async (req) => {
  const id = (req.params as { account: string }).account;
  const acct = id === OWN_ACCOUNT ? undefined : accountById(db, id);
  if (id !== OWN_ACCOUNT && acct?.agent !== 'codex') throw new HttpError(404, 'No such Codex account');
  setApiKey(db, acct?.id, null, '', 'codex');
  broadcastAccounts();
  return { ok: true };
});

/**
 * The environment variables for an account's programs (a proxy for Codex behind one, say): `account` is "own" for the
 * program's own sign-in or an added account's id; none clears them. They apply to what starts after this.
 */
app.put('/api/accounts/:agent/env/:account', async (req) => {
  const p = req.params as { agent: string; account: string };
  const agent = loginAgent(p.agent);
  const own = p.account === OWN_ACCOUNT;
  const env = setAccountUserEnv(db, agent, own ? undefined : p.account, (req.body as { env?: unknown } | null)?.env);
  // Idle processes of the account (a Codex app server, the models read) start again with them; running sessions keep what they began with.
  sessions.accountEnvChanged(agent, own ? undefined : p.account);
  if (agent === 'grok') forgetGrokPlan();
  broadcastAccounts();
  return { ok: true, env };
});

/** Another account for an agent: its own folder, signed in on its own. */
app.post('/api/agent-accounts', async (req) => {
  const b = (req.body ?? {}) as any;
  const a = addAccount(db, b.agent, String(b.name ?? ''));
  indexer.rootsChanged();
  broadcastAccounts();
  if (a.agent === 'grok') forgetGrokPlan();
  return a;
});
app.patch('/api/agent-accounts/:id', async (req) => {
  renameAccount(db, (req.params as { id: string }).id, String((req.body as any)?.name ?? ''));
  broadcastAccounts();
  return { ok: true };
});
app.delete('/api/agent-accounts/:id', async (req) => {
  const id = (req.params as { id: string }).id;
  if ([...sessions.lives.values()].some((l) => l.account === id)) throw new HttpError(409, 'Sessions are running as this account: stop them first');
  sessions.dropControl(id);
  dropAcpControls(id);
  sessions.forgetAccount(id);
  const wasGrok = accountById(db, id)?.agent === 'grok';
  removeAgentAccount(db, id, (req.query as Record<string, string>).wipe === '1');
  delete extraUsage[id];
  indexer.rootsChanged();
  broadcastAccounts();
  programsChanged();
  if (wasGrok) forgetGrokPlan();
  return { ok: true };
});
function broadcastAccounts() {
  broadcast({ t: 'accounts', accounts: addedAccounts(db) });
}

/** An account's sign-in state, as GET /api/accounts reads it. */
const accountStatus = (agent: AccountAgent, account: string | undefined) => (isAcpAccountAgent(agent) ? acpControl(db, agent, account).account() : sessions.controlFor(agent, account).account());

/** The accounts the app found signed out and asks the user to sign in to again (Settings → Agents → Accounts shows them too). */
app.get('/api/accounts/sign-in', async () => ({ needs: signInNeeds() }));
/** Not now: the prompt stays hidden for an hour. */
app.delete('/api/accounts/sign-in/:agent', async (req) => {
  const agent = loginAgent((req.params as { agent: string }).agent);
  const account = acctOf(req);
  if (account && accountById(db, account)?.agent !== agent) throw new HttpError(404, `No such ${ACCOUNT_AGENT_NAMES[agent]} account`);
  dismissSignIn(agent, account);
  return { needs: signInNeeds() };
});
/** Reads the account's sign-in now: signed in again clears the prompt and continues the sessions it stopped. */
app.post('/api/accounts/sign-in/:agent/check', async (req) => {
  const agent = loginAgent((req.params as { agent: string }).agent);
  const account = acctOf(req);
  if (account && accountById(db, account)?.agent !== agent) throw new HttpError(404, `No such ${ACCOUNT_AGENT_NAMES[agent]} account`);
  const signedIn = !!(await accountStatus(agent, account)).loggedIn;
  // An account that is to be verified is signed in already: that clears nothing (a finished sign-in does, onFlow).
  // The sign-in dialog calls this when the person has finished in it.
  if (signedIn && !verifyNeed(agent, account)) markSignedIn(agent, account, { byPerson: !isInternal(req) });
  if (isProgram(agent)) programsChanged();
  return { signedIn, needs: signInNeeds() };
});

/** The sign-in calls of an agent's accounts: Claude Code, Codex, Grok Build and Antigravity CLI have them; any other agent is unknown. */
const loginAgent = (agent: string): AccountAgent => {
  if (agent !== 'claude' && agent !== 'codex' && agent !== 'grok' && agent !== 'antigravity') throw new HttpError(404, 'Unknown agent');
  return agent;
};

app.post('/api/accounts/:agent/login', async (req) => {
  const agent = loginAgent((req.params as { agent: string }).agent);
  const method = String((req.body as any)?.method ?? '');
  const account = acctOf(req);
  if (isAcpAccountAgent(agent)) {
    // Not set up here yet, but already signed in from a terminal: nothing to sign in to, it only has to be set up.
    if (!account && !acpSetUp(db, agent) && (await acpControl(db, agent).account()).loggedIn) {
      if (setUpAcp(db, agent)) broadcast({ t: 'acpAgents', agents: acpAgents(db) });
      broadcastAccounts();
      if (agent === 'grok') forgetGrokPlan();
      else void antigravityControl(db).readUsage().catch(() => {});
      return publicFlow({ id: crypto.randomBytes(8).toString('hex'), agent, method: 'saved', state: 'done', message: 'Already signed in' });
    }
    return publicFlow(await acpControl(db, agent, account).startLogin());
  }
  const flow = agent === 'claude' ? await sessions.controlFor('claude', account).startLogin(method === 'console' ? 'console' : 'claudeai') : await sessions.controlFor('codex', account).startLogin(method === 'browser' ? 'browser' : 'device');
  return publicFlow(flow);
});

app.post('/api/accounts/:agent/login/:flow', async (req) => {
  const { agent: a, flow } = req.params as { agent: string; flow: string };
  const agent = loginAgent(a);
  if (agent === 'grok') throw new HttpError(400, 'Grok Build’s sign-in needs nothing pasted: confirm the code in your browser');
  const b = (req.body ?? {}) as { code?: string; url?: string };
  const account = acctOf(req);
  // Antigravity CLI's sign-in ends with the code Google's page shows, pasted back.
  if (agent === 'antigravity') return publicFlow(acpControl(db, agent, account).submitCode!(flow, String(b.code ?? '')));
  const f = agent === 'claude' ? sessions.controlFor('claude', account).submitCode(flow, String(b.code ?? '')) : await sessions.controlFor('codex', account).submitRedirect(flow, String(b.url ?? ''));
  return publicFlow(f);
});

app.delete('/api/accounts/:agent/login/:flow', async (req) => {
  const { agent: a, flow } = req.params as { agent: string; flow: string };
  const agent = loginAgent(a);
  const account = acctOf(req);
  if (isAcpAccountAgent(agent)) acpControl(db, agent, account).cancelLogin(flow);
  else if (agent === 'claude') sessions.controlFor('claude', account).cancelLogin(flow);
  else await sessions.controlFor('codex', account).cancelLogin(flow);
  return { ok: true };
});

app.post('/api/accounts/:agent/logout', async (req) => {
  const agent = loginAgent((req.params as { agent: string }).agent);
  const account = acctOf(req);
  if (isAcpAccountAgent(agent)) {
    await acpControl(db, agent, account).logout();
    if (agent === 'grok') forgetGrokPlan();
  } else if (agent === 'claude') await sessions.controlFor('claude', account).logout();
  else await sessions.controlFor('codex', account).logout();
  if (isProgram(agent)) programsChanged();
  return { ok: true };
});

// ---- files ------------------------------------------------------------------------------

const requirePathPerm = (req: FastifyRequest, p: string | undefined, level: 'view' | 'edit') => {
  const user = getRequestUser(req);
  if (isAdmin(user)) return;
  const resolved = files.resolvePath(p);
  if (!hasLevel(pathPermission(db, user, resolved), level)) {
    throw new HttpError(403, 'You do not have permission for this path');
  }
};

app.get('/api/fs/list', async (req) => {
  const q = req.query as Record<string, string>;
  requirePathPerm(req, q.path, 'view');
  const list = await files.listDir(q.path, { hidden: q.hidden === '1', dirsOnly: q.dirs === '1' });
  // The files that are kept things' own say so: they open as the things they are (spaces/kept-files.ts).
  annotateKept(db, list.path, list.entries);
  return list;
});
app.get('/api/fs/read', async (req) => {
  const p = (req.query as Record<string, string>).path;
  requirePathPerm(req, p, 'view');
  return files.readFile(p);
});
app.get('/api/fs/stat', async (req) => {
  const p = (req.query as Record<string, string>).path;
  requirePathPerm(req, p, 'view');
  const st = await fs.promises.stat(files.resolvePath(p)).catch(() => null);
  return st ? { exists: true, size: st.size, mtime: Math.floor(st.mtimeMs), dir: st.isDirectory() } : { exists: false };
});
app.get('/api/fs/raw', async (req, reply) => {
  const q = req.query as Record<string, string>;
  requirePathPerm(req, q.path, 'view');
  const p = files.resolvePath(q.path);
  const st = await fs.promises.stat(p).catch(() => null);
  if (!st || !st.isFile()) throw new HttpError(404, 'Not found');
  reply.header('Content-Type', q.download === '1' ? 'application/octet-stream' : files.mimeFor(p));
  // User files never run as part of this app: no scripts, unique origin.
  reply.header('Content-Security-Policy', 'sandbox; default-src \'none\'; img-src \'self\' data:; media-src \'self\'; style-src \'unsafe-inline\'');
  reply.header('Cache-Control', 'private, no-cache');
  if (q.download === '1') reply.header('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(path.basename(p))}`);
  // A part of the file, as a video player asks for one to seek (and Safari to play at all).
  reply.header('Accept-Ranges', 'bytes');
  const range = files.byteRange(req.headers.range, st.size);
  if (range === 'bad') return reply.code(416).header('Content-Range', `bytes */${st.size}`).send();
  if (range !== 'all') {
    reply.code(206).header('Content-Range', `bytes ${range.start}-${range.end}/${st.size}`).header('Content-Length', range.end - range.start + 1);
    return reply.send(fs.createReadStream(p, { start: range.start, end: range.end }));
  }
  reply.header('Content-Length', st.size);
  return reply.send(fs.createReadStream(p));
});
// The small picture of a file (a picture scaled, a video's frame, a PDF's first page, a document's first page…).
fileThumbRoutes(app, db);
// A data file (Parquet, Arrow, JSON Lines, CSV, TSV) as a table: its shape, a page of rows, a column's stats (server/tables/).
tableRoutes(app, (req, p) => requirePathPerm(req, p, 'view'));
// An HTML file shown as a page, with a link that lets it load the files next to it (server/view.ts).
viewRoutes(app, db);
app.put('/api/fs/write', async (req) => {
  const b = (req.body ?? {}) as any;
  if (typeof b.content !== 'string') throw new HttpError(400, 'Missing content');
  requirePathPerm(req, b.path, 'edit');
  const res = await files.writeFile(b.path, b.content, { expectedMtime: b.expectedMtime, create: !!b.create });
  let canonical = res.path;
  try {
    canonical = fs.realpathSync(res.path);
  } catch {}
  // The file's live room takes the words as saved, and its other editors hear it was saved (its new mtime).
  collabHub.notifyExternalText(`file:${canonical}`, b.content, { mtime: res.mtime, fromRoom: b.live === true });
  return res;
});
app.post('/api/fs/mkdir', async (req) => {
  requirePathPerm(req, (req.body as any)?.path, 'edit');
  return files.makeDir((req.body as any)?.path);
});
app.post('/api/fs/rename', async (req) => {
  requirePathPerm(req, (req.body as any)?.from, 'edit');
  requirePathPerm(req, (req.body as any)?.to, 'edit');
  const r = await files.renamePath((req.body as any)?.from, (req.body as any)?.to);
  // The comments the app keeps on LaTeX files go with them (and with a folder's files), and the notes on PDFs.
  moveFileComments(db, files.resolvePath((req.body as any)?.from), r.path);
  movedPdfNotes(db, files.resolvePath((req.body as any)?.from), r.path);
  // Kept things whose files these are follow them, into another project too.
  keptFilesMoved({ db, broadcast }, files.resolvePath((req.body as any)?.from), r.path);
  return r;
});
app.post('/api/fs/delete', async (req) => {
  requirePathPerm(req, (req.body as any)?.path, 'edit');
  const r = await files.deletePath((req.body as any)?.path, { forGood: (req.body as any)?.forGood === true });
  // Kept things whose files these were leave their project; they are not deleted.
  keptFilesDeleted({ db, broadcast }, files.resolvePath((req.body as any)?.path));
  return r;
});
app.post('/api/fs/copy', async (req) => {
  const b = (req.body ?? {}) as Record<string, unknown>;
  requirePathPerm(req, String(b.from ?? ''), 'view');
  requirePathPerm(req, typeof b.to === 'string' ? b.to : typeof b.into === 'string' ? b.into : undefined, 'edit');
  return files.copyPath(String(b.from ?? ''), { to: typeof b.to === 'string' ? b.to : undefined, into: typeof b.into === 'string' ? b.into : undefined });
});
// The trash: what was deleted, where it came from, putting it back.
app.get('/api/fs/trash', async () => files.listTrash());
app.post('/api/fs/trash/restore', async (req) => {
  const b = (req.body ?? {}) as Record<string, unknown>;
  return files.restoreFromTrash(String(b.path ?? ''), typeof b.into === 'string' && b.into ? b.into : undefined);
});
app.post('/api/fs/trash/delete', async (req) => files.deleteForGood(String(((req.body ?? {}) as Record<string, unknown>).path ?? '')));
app.post('/api/fs/trash/empty', async () => files.emptyTrash());
/** Files and folders as one .zip (?path= once for each), made as it downloads; with check=1, whether it can be (its name and size). */
app.get('/api/fs/zip', async (req, reply) => {
  const q = req.query as Record<string, string | string[] | undefined>;
  const list = ([] as string[]).concat(q.path ?? []).slice(0, 500).map((p) => files.resolvePath(p));
  const { entries, name } = await zipPlan(list);
  if (q.check === '1') return { name, files: entries.filter((e) => !e.dir).length, bytes: entries.reduce((n, e) => n + e.size, 0) };
  reply.header('Content-Type', 'application/zip');
  reply.header('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(name)}`);
  reply.header('Cache-Control', 'private, no-cache');
  return reply.send(Readable.from(zipStream(entries)));
});
/** The folders pinned in Files, among its places: the same on every device. */
const filePins = (): string[] => {
  try {
    const v = JSON.parse(kvGet(db, 'files.pins') ?? '[]');
    return Array.isArray(v) ? v.filter((p): p is string => typeof p === 'string') : [];
  } catch {
    return [];
  }
};
app.get('/api/fs/pins', async () => ({ pins: filePins() }));
app.put('/api/fs/pins', async (req) => {
  const v = ((req.body ?? {}) as Record<string, unknown>).pins;
  const pins = [...new Set((Array.isArray(v) ? v : []).filter((p): p is string => typeof p === 'string' && isAbsPath(p) && p.length <= 4096))].slice(0, 30);
  kvSet(db, 'files.pins', JSON.stringify(pins));
  return { pins };
});
app.post('/api/fs/exists', async (req) => {
  const paths: unknown[] = Array.isArray((req.body as any)?.paths) ? (req.body as any).paths.slice(0, 10_000) : [];
  const user = getRequestUser(req);
  // Whether a path exists is itself something to read: a non-admin account only asks about paths it may read.
  if (!isAdmin(user) && !paths.every((p) => typeof p === 'string' && hasPathLevel(db, user, p, 'view'))) throw new HttpError(403, 'You do not have permission for this path');
  return { existing: await files.existing(paths as string[]) };
});
app.get('/api/fs/search', async (req) => {
  const q = req.query as Record<string, string>;
  if (!q.q) return { matches: [], truncated: false };
  return files.searchText(q.root, q.q, { regex: q.regex === '1', caseSensitive: q.case === '1', glob: q.glob, hidden: q.hidden === '1' });
});
app.get('/api/fs/find', async (req) => {
  const q = req.query as Record<string, string>;
  return { files: await files.findFiles(q.root, q.q ?? '') };
});
app.get('/api/fs/diff', async (req) => ({ diff: await files.gitDiff((req.query as Record<string, string>).path) }));
app.get('/api/fs/recent', async (req) => {
  if ((req.query as Record<string, string>).picked !== '1') return { dirs: sessions.recentDirs() };
  // The start page's recent folders: those picked, not the ones the app made for a task, an app's run or a worktree.
  const made = madeRoots();
  return { dirs: sessions.recentDirs(200).filter((d) => !made.some((r) => d !== trimSep(r) && within(d, r))).slice(0, 12) };
});

// ---- git -----------------------------------------------------------------------------------
/** The request's fields: the body's, else the query's (a DELETE's or GET's). */
const gitArgs = (req: FastifyRequest) => ({ ...((req.query ?? {}) as Record<string, unknown>), ...((req.body ?? {}) as Record<string, unknown>) });
const repoPath = (req: FastifyRequest) => {
  const p = String(gitArgs(req).path ?? '');
  if (!isAbsPath(p)) throw new HttpError(400, 'Which repository?');
  return p;
};
const gitStr = (req: FastifyRequest, k: string) => String(gitArgs(req)[k] ?? '').trim();
const gitMode = (v: unknown) => (v === 'rebase' || v === 'merge' ? v : undefined);
app.get('/api/git/repos', async (req) => ({ repos: await gitRepos.list((req.query as Record<string, string>).refresh === '1') }));
app.post('/api/git/repos', async (req) => {
  const dir = gitStr(req, 'path');
  if (!dir) throw new HttpError(400, 'Which folder?');
  return gitRepos.add(files.resolvePath(dir), !!gitArgs(req).init);
});
app.delete('/api/git/repos', async (req) => {
  gitRepos.remove(repoPath(req));
  return { repos: await gitRepos.list(true) };
});
app.post('/api/git/clone', async (req) => {
  const dest = gitStr(req, 'dest');
  if (!dest) throw new HttpError(400, 'Where should it go?');
  return gitRepos.clone(gitStr(req, 'url'), files.resolvePath(dest));
});
app.get('/api/git/clone/:id', async (req) => gitRepos.cloneJob((req.params as { id: string }).id));
app.get('/api/git/repo', async (req) => gitRepos.detail(repoPath(req)));
app.post('/api/git/fetch', async (req) => gitRepos.fetch(repoPath(req)));
app.post('/api/git/sync', async (req) => gitRepos.sync(repoPath(req), { mode: gitMode(gitArgs(req).mode), push: true }));
app.post('/api/git/pull', async (req) => gitRepos.sync(repoPath(req), { mode: gitMode(gitArgs(req).mode), push: false }));
app.post('/api/git/push', async (req) => gitRepos.push(repoPath(req), !!gitArgs(req).publish, gitStr(req, 'branch') || undefined));
app.post('/api/git/fetch-all', async () => ({ repos: await gitRepos.fetchAll() }));
app.post('/api/git/remote', async (req) => gitRepos.addRemote(repoPath(req), gitStr(req, 'name'), gitStr(req, 'url')));
app.get('/api/git/diff', async (req) => gitRepos.fileDiff(repoPath(req), gitStr(req, 'file'), gitStr(req, 'from') || undefined));
app.get('/api/git/show', async (req) => gitRepos.commitDetail(repoPath(req), gitStr(req, 'hash')));
app.get('/api/git/log', async (req) => {
  const a = gitArgs(req);
  return gitRepos.log(repoPath(req), { skip: Number(a.skip) || 0, limit: Number(a.limit) || 100, q: gitStr(req, 'q'), all: a.all === '1' || a.all === true });
});
app.post('/api/git/commit', async (req) => {
  const b = gitArgs(req);
  return gitRepos.commit(repoPath(req), Array.isArray(b.files) ? b.files.map(String) : [], String(b.message ?? ''), !!b.push, !!b.amend);
});
app.post('/api/git/message', async (req) => {
  const b = gitArgs(req);
  return gitRepos.suggestMessage(repoPath(req), Array.isArray(b.files) ? b.files.map(String) : []);
});
app.post('/api/git/discard', async (req) => {
  const b = gitArgs(req);
  return gitRepos.discard(repoPath(req), Array.isArray(b.files) ? b.files.map(String) : [String(b.file ?? '')]);
});
app.post('/api/git/discard-hunk', async (req) => gitRepos.discardHunk(repoPath(req), gitStr(req, 'file'), String(gitArgs(req).hunk ?? '')));
app.post('/api/git/ignore', async (req) => gitRepos.ignore(repoPath(req), gitStr(req, 'file')));
app.post('/api/git/revert', async (req) => gitRepos.revert(repoPath(req), gitStr(req, 'hash')));
app.post('/api/git/undo-commit', async (req) => gitRepos.undoCommit(repoPath(req), gitStr(req, 'hash')));
app.post('/api/git/continue', async (req) => gitRepos.continueOp(repoPath(req)));
app.post('/api/git/abort', async (req) => gitRepos.abortOp(repoPath(req)));
app.get('/api/git/branches', async (req) => gitRepos.branches(repoPath(req)));
app.post('/api/git/switch', async (req) => {
  const b = gitArgs(req);
  return gitRepos.switchBranch(repoPath(req), gitStr(req, 'branch'), !!b.create, { from: gitStr(req, 'from') || undefined, track: !!b.track });
});
app.post('/api/git/branch-delete', async (req) => gitRepos.deleteBranch(repoPath(req), gitStr(req, 'branch'), !!gitArgs(req).force));
app.post('/api/git/branch-rename', async (req) => gitRepos.renameBranch(repoPath(req), gitStr(req, 'from'), gitStr(req, 'to')));
app.post('/api/git/merge', async (req) => gitRepos.merge(repoPath(req), gitStr(req, 'branch')));
app.get('/api/git/compare', async (req) => gitRepos.compare(repoPath(req), gitStr(req, 'branch')));
app.get('/api/git/branch-only', async (req) => gitRepos.branchOnly(repoPath(req), gitStr(req, 'branch')));
app.post('/api/git/tag', async (req) => gitRepos.tag(repoPath(req), gitStr(req, 'name'), gitStr(req, 'hash'), gitStr(req, 'message') || undefined));
app.post('/api/git/push-tags', async (req) => gitRepos.pushTags(repoPath(req), gitStr(req, 'name') || undefined));
app.get('/api/git/tags', async (req) => gitRepos.tags(repoPath(req)));
app.get('/api/git/resolve', async (req) => ({ commit: await gitRepos.resolve(repoPath(req), gitStr(req, 'ref')) }));
app.post('/api/git/stash', async (req) => {
  const b = gitArgs(req);
  return gitRepos.stash(repoPath(req), String(b.message ?? ''), b.untracked !== false);
});
app.get('/api/git/stash/show', async (req) => gitRepos.stashShow(repoPath(req), gitStr(req, 'ref')));
app.post('/api/git/stash/:action', async (req) => {
  const action = (req.params as { action: string }).action;
  if (action !== 'apply' && action !== 'pop' && action !== 'drop') throw new HttpError(404, 'No such action');
  return gitRepos.stashAction(repoPath(req), gitStr(req, 'ref'), action);
});

// ---- agent setup: MCP servers, skills, plugins, instruction files ------------------------

/** Which program's files a setup page means: as asked, else Claude Code when signed in here, else Codex (its AGENTS.md is what Custom reads too). */
const agentOf = async (v: unknown): Promise<Agent> => (v === 'claude' || v === 'codex' ? v : (await programStatus()).claude ? 'claude' : 'codex');
const body = (req: FastifyRequest) => (req.body ?? {}) as Record<string, any>;
const query = (req: FastifyRequest) => req.query as Record<string, string | undefined>;

app.get('/api/setup/mcp', async (req) => {
  const cwd = query(req).cwd;
  // `programs`: which of Claude Code and Codex are set up here (a server is added only to those, unless asked).
  return { servers: [...(await setup.listMcp(cwd)), ...customMcp.listCustom(db, setup.folder(cwd))], programs: await programStatus() };
});
app.post('/api/setup/mcp', async (req) => ({ results: await setup.addMcp(body(req) as McpSpec) }));
app.put('/api/setup/mcp/custom/:name', async (req) => {
  const spec = { ...(body(req) as McpSpec), agents: ['custom' as const], name: String((req.params as { name: string }).name) };
  setup.checkSpec(spec);
  customMcp.updateCustom(db, spec.name, spec);
  return { ok: true };
});
app.post('/api/setup/mcp/remove', async (req) => {
  const b = body(req);
  const name = String(b.name ?? '');
  if (b.agent === 'custom') return customMcp.removeCustom(db, name);
  const agent = await agentOf(b.agent);
  return customMcp.removingTheirs(db, name, setup.folder(b.cwd), () => setup.removeMcp(agent, name, b.scope, b.cwd));
});
app.post('/api/setup/mcp/status', async (req) => {
  const b = body(req);
  return { servers: b.agent === 'custom' ? await customMcp.customStatus(db, setup.folder(b.cwd)) : await setup.mcpStatus(await agentOf(b.agent), codex, b.cwd) };
});
app.post('/api/setup/mcp/login', async (req) => {
  const b = body(req);
  // Custom's servers sign in in the browser (POST /api/setup/mcp/signin), not in a terminal.
  if (b.agent === 'custom') throw new HttpError(400, 'Custom signs in in the browser');
  const name = String(b.name ?? '');
  return terms.createTerminal({ cwd: b.cwd || config.home, name: `MCP login · ${name}`, command: setup.loginCommand(await agentOf(b.agent), name) });
});
app.get('/api/setup/skills', async (req) => setup.listSkills(codex, query(req).cwd));
app.post('/api/setup/skills', async (req) => {
  const b = body(req);
  return { path: setup.createSkill(await agentOf(b.agent), String(b.name ?? ''), String(b.description ?? ''), b.scope === 'project' ? 'project' : 'user', b.cwd, typeof b.body === 'string' ? b.body : undefined) };
});
app.post('/api/setup/skills/toggle', async (req) => {
  const b = body(req);
  await switchSkill(db, codex, await agentOf(b.agent), String(b.name ?? ''), String(b.path ?? ''), !!b.enabled);
  return { ok: true };
});
app.post('/api/setup/skills/delete', async (req) => {
  const b = body(req);
  setup.deleteSkill(await agentOf(b.agent), String(b.path ?? ''), b.cwd);
  return { ok: true };
});
app.get('/api/setup/plugins', async (req) => setup.listPlugins(query(req).q ?? '', Number(query(req).limit) || 60));
app.post('/api/setup/plugins/:action', async (req) => {
  const action = (req.params as { action: string }).action;
  if (action !== 'install' && action !== 'uninstall' && action !== 'enable' && action !== 'disable') throw new HttpError(404, 'Unknown action');
  return setup.pluginAction(action, String(body(req).id ?? ''), body(req).scope);
});
app.post('/api/setup/marketplaces/:action', async (req) => {
  const action = (req.params as { action: string }).action;
  if (action !== 'add' && action !== 'remove') throw new HttpError(404, 'Unknown action');
  return setup.marketplaceAction(action, String(body(req).target ?? '').trim());
});
app.get('/api/setup/codex-plugins', async (req) => setup.listCodexPlugins(query(req).q ?? '', Number(query(req).limit) || 60));
app.post('/api/setup/codex-plugins/:action', async (req) => {
  const action = (req.params as { action: string }).action;
  if (action !== 'add' && action !== 'remove') throw new HttpError(404, 'Not found');
  return setup.codexPluginAction(action, String(body(req).id ?? ''));
});
app.post('/api/setup/codex-marketplaces/:action', async (req) => {
  const action = (req.params as { action: string }).action;
  if (action !== 'add' && action !== 'remove' && action !== 'upgrade') throw new HttpError(404, 'Not found');
  return setup.codexMarketplaceAction(action, String(body(req).target ?? ''));
});
app.get('/api/setup/instructions', async (req) => ({ files: setup.instructionFiles(await agentOf(query(req).agent), query(req).cwd) }));
app.post('/api/setup/instructions', async (req) => {
  const b = body(req);
  return { path: setup.createInstructionFile(await agentOf(b.agent), String(b.path ?? ''), b.cwd) };
});
// ---- notifications: Web Push to devices that asked ---------------------------------------------

app.get('/api/push', async (req) => ({ publicKey: push.publicKey, subscribed: push.has(String(query(req).endpoint ?? '')) }));
app.post('/api/push/subscribe', async (req) => {
  const origin = String(req.headers.origin ?? `${req.protocol}://${req.headers.host}`);
  push.subscribe(body(req).subscription, origin, String(req.headers['user-agent'] ?? ''));
  return { ok: true };
});
app.post('/api/push/unsubscribe', async (req) => {
  push.unsubscribe(String(body(req).endpoint ?? ''));
  return { ok: true };
});
// A test notice: to every device that gets them, or only to one (its subscription's endpoint), as Use on your phone sends it.
app.post('/api/push/test', async (req) => {
  const only = String(body(req).endpoint ?? '') || undefined;
  return { sent: await push.send({ key: '', kind: 'done', title: 'Hydor', body: 'Notifications work on this device.', url: '/', at: Date.now() }, only) };
});

// ---- Use on your phone: the app on the person's own devices through Tailscale Serve (server/phone) ---------------------

const phone = new Phone(db, config.port);
phoneRoutes(app, phone);

// ---- notebooks: Jupyter kernels ------------------------------------------------------------

const kernelId = (req: FastifyRequest) => (req.params as { id: string }).id;

app.get('/api/kernels', async () => ({ kernels: kernels.all() }));
app.get('/api/kernels/envs', async (req) => kernels.envs(String(query(req).notebook ?? '')));
app.post('/api/kernels/envs/install', async (req) => installIpykernel(String(body(req).env ?? ''), body(req).notebook));
app.post('/api/kernels', async (req) => kernels.start(String(body(req).notebook ?? ''), body(req).env || undefined));
app.get('/api/kernels/:id', async (req) => kernels.snapshot(kernelId(req)));
app.post('/api/kernels/:id/execute', async (req) => {
  const cells = body(req).cells;
  if (!Array.isArray(cells) || !cells.length || cells.length > 2000) throw new HttpError(400, 'Nothing to run');
  return { seqs: kernels.execute(kernelId(req), cells) };
});
app.post('/api/kernels/:id/input', async (req) => {
  kernels.input(kernelId(req), String(body(req).cellId ?? ''), String(body(req).value ?? ''));
  return { ok: true };
});
app.post('/api/kernels/:id/complete', async (req) => kernels.complete(kernelId(req), String(body(req).code ?? ''), Number(body(req).cursor) || 0).catch(() => ({ matches: [], start: 0, end: 0 })));
app.post('/api/kernels/:id/interrupt', async (req) => {
  await kernels.interrupt(kernelId(req));
  return { ok: true };
});
app.post('/api/kernels/:id/restart', async (req) => kernels.restart(kernelId(req)));
app.post('/api/kernels/:id/shutdown', async (req) => {
  await kernels.shutdown(kernelId(req));
  return { ok: true };
});

app.put('/api/fs/upload', async (req) => {
  const q = req.query as Record<string, string>;
  return files.uploadChunk(req.body as any, {
    path: q.path,
    id: q.id,
    offset: Number(q.offset) || 0,
    total: q.total != null ? Number(q.total) : -1,
    final: q.final === '1',
    overwrite: q.overwrite === '1',
  });
});
app.delete('/api/fs/upload', async (req) => {
  const q = req.query as Record<string, string>;
  await files.cancelUpload(q.path, q.id);
  return { ok: true };
});

// ---- system & stats -------------------------------------------------------------------------

app.get('/api/system', async () => system.snapshot());

/** Whether Claude Code keeps its conversations (it deletes them after 30 days by default). */
app.get('/api/claude-retention', async () => claudeRetention());
app.put('/api/claude-retention', async (req) => {
  setClaudeRetention(!!(req.body as { keep?: boolean })?.keep);
  return claudeRetention();
});
app.get('/api/stats', async (req, reply) => {
  const q = req.query as Record<string, string>;
  const g = (['day', 'week', 'month', 'year'] as const).find((x) => x === q.granularity) ?? 'day';
  if (q.period && q.period !== 'current' && !periodKey(g, q.period))
    return reply.code(400).send({ error: 'The period is "current" or one that fits the granularity: a day (2026-11-18), any day of a week, a month (2026-11) or a year (2026).' });
  if (db.prepare("select 1 from sessions where model like 'openrouter/%' limit 1").get()) await refreshOpenRouterPrices();
  return computeStats(db, { granularity: g, tz: q.tz, agent: q.agent, model: q.model, project: q.project, count: q.count ? Number(q.count) : undefined, period: q.period || undefined });
});

// ---- pull requests --------------------------------------------------------------------------

app.get('/api/scm/accounts', async () => ({ accounts: accountViews(db), gh: !!(await ghToken()) }));
app.post('/api/scm/accounts', async (req) => ({ account: await saveAccount(db, (req.body ?? {}) as any) }));
app.delete('/api/scm/accounts/:id', async (req) => {
  removeAccount(db, (req.params as { id: string }).id);
  return { ok: true };
});

// Pull requests and issues as chips in messages: what the accounts know of the addresses and `#123`s a message holds.
app.post('/api/chips', async (req) => {
  const b = (req.body ?? {}) as { urls?: unknown; refs?: unknown; session?: unknown };
  const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.length < 600).slice(0, CHIP_LIMIT) : []);
  const key = typeof b.session === 'string' ? b.session : '';
  const s = key ? sessions.summary(key) : null;
  const chips = await linkChips(db, { urls: strings(b.urls), refs: strings(b.refs), session: s?.cwd ? { cwd: s.cwd, wt: sessions.worktreeOf(key) } : undefined });
  return { chips };
});

/** The folder a session works in (its worktree's, when it has one). */
function sessionDir(key: string) {
  const s = sessions.summary(key);
  if (!s?.cwd) throw new HttpError(404, 'That session has no folder');
  return { s, cwd: s.cwd, wt: sessions.worktreeOf(key) };
}

app.get('/api/sessions/:key/pr/draft', async (req) => {
  const { cwd, wt } = sessionDir(K(req));
  return prDraft(db, cwd, wt);
});
app.post('/api/sessions/:key/pr/describe', async (req) => {
  const { s, cwd, wt } = sessionDir(K(req));
  return prDescribe(db, await prDraft(db, cwd, wt), { task: s.firstPrompt ?? s.title }, sessions.defaults('codex').model);
});
app.post('/api/sessions/:key/pr', async (req) => {
  const b = (req.body ?? {}) as any;
  const { cwd, wt } = sessionDir(K(req));
  const pr = await createPr(db, cwd, wt, { title: String(b.title ?? ''), body: String(b.body ?? ''), draft: !!b.draft, commitAll: !!b.commitAll });
  sessions.setPr(K(req), pr);
  return { pr };
});
app.post('/api/sessions/:key/pr/link', async (req) => {
  const pr = await prFromUrl(db, String((req.body as any)?.url ?? ''));
  sessions.setPr(K(req), pr);
  return { pr };
});
app.post('/api/sessions/:key/pr/refresh', async (req) => {
  const pr0 = sessions.summary(K(req))?.pr;
  if (!pr0) throw new HttpError(404, 'No pull request is linked to that session');
  const pr = await refreshPr(db, pr0);
  sessions.setPr(K(req), pr);
  return { pr };
});
app.delete('/api/sessions/:key/pr', async (req) => {
  sessions.setPr(K(req), null);
  return { ok: true };
});
app.get('/api/sessions/:key/review', async (req) => {
  const { cwd, wt } = sessionDir(K(req));
  return reviewChanges(db, cwd, wt);
});
app.post('/api/sessions/:key/review/guide', async (req) => {
  const { cwd, wt } = sessionDir(K(req));
  return { guide: await writeGuide(db, await reviewChanges(db, cwd, wt), sessions.defaults('codex').model) };
});

// Open pull requests: their state and checks every few minutes, with a notice when one is merged or its checks finish.
const datedPrs = new Set<string>();
async function refreshPrs() {
  // A closed or merged one the app has no dates for is read once per run of the app (they never change after).
  for (const { key, pr } of sessions.openPrs(true)) {
    const closed = pr.state === 'merged' || pr.state === 'closed';
    if (closed) {
      if (datedPrs.has(pr.url)) continue;
      datedPrs.add(pr.url);
    }
    try {
      const next = await refreshPr(db, pr);
      if (JSON.stringify(next) === JSON.stringify(pr)) continue;
      sessions.setPr(key, next);
      if (closed) continue;
      const name = `PR #${next.number} ${next.title}`;
      if (next.state === 'merged') broadcast({ t: 'toast', level: 'info', text: `Merged · ${name}` });
      else if (next.checks !== pr.checks && next.checks === 'failure') broadcast({ t: 'toast', level: 'error', text: `Checks failed · ${name}` });
      else if (next.checks !== pr.checks && next.checks === 'success' && pr.checks === 'pending') broadcast({ t: 'toast', level: 'info', text: `Checks passed · ${name}` });
    } catch {}
  }
}
setInterval(refreshPrs, 3 * 60_000).unref();
setTimeout(refreshPrs, 30_000).unref();

// ---- terminals --------------------------------------------------------------------------

app.get('/api/terminals', async () => ({ terminals: await terms.listTerminals() }));
app.post('/api/terminals', async (req) => {
  const b = (req.body ?? {}) as any;
  return terms.createTerminal({ cwd: b.cwd, name: b.name });
});
app.post('/api/terminals/:id/rename', async (req) => {
  await terms.renameTerminal((req.params as { id: string }).id, String((req.body as any)?.name ?? ''));
  return { ok: true };
});
app.delete('/api/terminals/:id', async (req) => {
  await terms.killTerminal((req.params as { id: string }).id);
  return { ok: true };
});

// Command-line suggestions (web/src/features/terminal/suggest.ts).
migrateTermHistory(db);
const TID = (req: FastifyRequest) => (req.params as { id: string }).id;
app.get('/api/terminals/:id/context', async (req) => terms.paneContext(TID(req)));
app.get('/api/terminal-history', async () => ({ entries: commandHistory(db, sessions.loadedCommands()) }));
app.post('/api/terminal-history', async (req) => {
  const b = (req.body ?? {}) as any;
  if (typeof b.cmd === 'string' && typeof b.cwd === 'string') recordCommand(db, b.cmd, b.cwd);
  return { ok: true };
});
app.get('/api/terminals/:id/complete', async (req) => {
  const line = String((req.query as Record<string, string>).line ?? '').slice(0, 2000);
  const ctx = await terms.paneContext(TID(req));
  return { items: ctx.shell ? await complete(line, ctx.cwd) : [] };
});
app.post('/api/terminals/:id/ask', async (req) => {
  const ctx = await terms.paneContext(TID(req));
  return { commands: await askCommands(db, String((req.body as any)?.text ?? ''), { cwd: ctx.cwd, shell: ctx.shell ? ctx.program : 'bash', codexModel: sessions.defaults('codex').model }) };
});

// ---- live events ---------------------------------------------------------------------------

interface Client {
  ws: WebSocket;
  subs: Set<string>;
  user: AuthStateUser;
  /** Keys a non-admin was last found allowed (or not) to follow, for a few seconds (toSubscribers). */
  allowed: Map<string, { ok: boolean; at: number }>;
  /** The settings its page's browser keeps (theme, language, sound…), as the page last told them (shared/device.ts). */
  device?: DeviceReport & { at: number };
}
const clients = new Set<Client>();

/** The open pages that told their device's settings, the latest first; `showing`: the page has the session open. */
function devices(key?: string): (DeviceReport & { at: number; showing: boolean })[] {
  const out: (DeviceReport & { at: number; showing: boolean })[] = [];
  for (const c of clients) if (c.device && c.ws.readyState === c.ws.OPEN) out.push({ ...c.device, showing: !!key && c.subs.has(key) });
  return out.sort((a, b) => Number(b.showing) - Number(a.showing) || b.at - a.at);
}
/** To the page that told this device id; false when none is open. */
function toDevice(id: string, e: ServerEvent): boolean {
  const s = JSON.stringify(e);
  let sent = false;
  for (const c of clients)
    if (c.device?.id === id && c.ws.readyState === c.ws.OPEN) {
      c.ws.send(s);
      sent = true;
    }
  return sent;
}

function send(c: Client, e: ServerEvent) {
  if (c.ws.readyState === c.ws.OPEN) c.ws.send(JSON.stringify(e));
}
function updateClaudeDesktopParents(keys: string[]) {
  if (!clients.size) return;
  const upsert = keys.flatMap((key) => {
    const summary = sessions.summary(key);
    return summary?.source === 'claude-desktop' && !summary.archived ? [sidebarSession(summary)] : [];
  });
  if (!upsert.length) return;
  for (const c of clients) if (isAdmin(c.user)) send(c, { t: 'sessions', upsert, remove: [] });
}
function broadcast(e: ServerEvent) {
  const s = JSON.stringify(e);
  const adminMessage = e.t === 'sessions' && claudeDesktopParents
    ? JSON.stringify({ ...e, upsert: e.upsert.map(sidebarSession) })
    : s;
  for (const c of clients) {
    if (c.ws.readyState !== c.ws.OPEN) continue;
    if (isAdmin(c.user)) {
      c.ws.send(adminMessage);
      continue;
    }
    // Non-admins only receive scoped session summaries and safe feature refresh ticks (never owner-private notices/usage/accounts/machines).
    if (e.t === 'sessions') {
      const upsert = (e.upsert ?? []).filter((x) => sessionPermission(db, c.user, x.key) !== null);
      const remove = (e.remove ?? []).filter((k) => sessionPermission(db, c.user, k) !== null);
      if (upsert.length || remove.length) c.ws.send(JSON.stringify({ t: 'sessions', upsert, remove }));
    } else if (e.t === 'feature' && (e.id === 'pages' || e.id === 'spaces' || e.id === 'sharing')) {
      c.ws.send(s);
    }
  }
  eventSent(e);
  // Sessions, tasks, app runs and experiments changing may change whether the computer stays awake.
  if (e.t === 'sessions' || e.t === 'tasks' || (e.t === 'feature' && (e.id === 'apps' || e.id === 'experiments'))) keepAwake.poke();
}
/** Whether a non-admin account may follow a key on the socket (server/users/route-policy.ts). */
const mayFollowKey = (user: AuthStateUser, key: string) => mayFollowSocketKey(db, user, key);
/** The same, for a key the client follows already: asked again every few seconds, so a grant taken away stops what it hears. */
function stillFollows(c: Client, key: string): boolean {
  if (isAdmin(c.user)) return true;
  const hit = c.allowed.get(key);
  if (hit && Date.now() - hit.at < 5000) return hit.ok;
  const ok = mayFollowKey(c.user, key);
  c.allowed.set(key, { ok, at: Date.now() });
  return ok;
}
function toSubscribers(key: string, e: ServerEvent) {
  const s = JSON.stringify(e);
  for (const c of clients) if (c.subs.has(key) && c.ws.readyState === c.ws.OPEN && stillFollows(c, key)) c.ws.send(s);
}

sessions.on('sessions', (upsert: SessionSummary[], remove: string[]) => broadcast({ t: 'sessions', upsert, remove }));
// Not what a transcript held when first read: a page fetches its own part of that, and one already open was sent all of
// it (10 MB at once for a long session).
sessions.on('items', (key: string, items: TimelineItem[], total: number, reset: boolean, initial?: boolean) => {
  if (!initial) toSubscribers(key, { t: 'items', key, items: items.map(previewItem), total, reset });
});
sessions.on('live', (key: string, live, overlay) => toSubscribers(key, { t: 'live', key, live, overlay }));
sessions.on('usage', (u) => {
  broadcast({ t: 'usage', ...u });
  scheduler.syncResumes();
});
system.on('sample', (sample) => toSubscribers(SYSTEM_CHANNEL, { t: 'system', sample }));
kernels.on('op', (id: string, e: KernelOp) => toSubscribers(`kernel:${id}`, { t: 'kernel', id, e }));
sessions.on('toast', (t: { level: 'info' | 'error'; text: string }) => broadcast({ t: 'toast', ...t }));
scheduler.on('changed', () => broadcast({ t: 'tasks' }));
// A project's Notifications for a time ended: its page and the sidebar show it as it is now.
sessions.on('projects', () => broadcast({ t: 'feature', id: 'spaces', data: { changed: true } }));
/** A notice for a phone, in the language the user reads the app in: its status, and its Approve and Deny buttons. */
function pushed(n: NotifyEvent) {
  const tr = appWords(db);
  const a = n.approval;
  const approval = a && { ...a, title: tr(a.title), approve: { ...a.approve, label: tr(a.approve.label) }, deny: { ...a.deny, label: tr(a.deny.label) } };
  return { n: { ...n, approval }, t: noticeText(n, tr) };
}
sessions.on('notify', (event: NotifyEvent) => {
  // A confidential session's notices say only that it finished, needs you or failed, without its words.
  const n = privateNotice(db, event, appWords(db));
  // Notifications on Only when it needs me or None (the session's or its project's): nothing goes to the pages, phones or
  // the desktop app; the chat apps hear it marked quiet and tell only the chat that runs the session.
  if (n.quiet || !noticeGoesOut(db, n)) return void eventSent({ t: 'notify', n: { ...n, quiet: true } });
  broadcast({ t: 'notify', n });
  // A notification shows a title and a body: the session's name, then the status and the reply.
  const p = pushed(n);
  const url = n.url ?? `/s/${encodeURIComponent(n.key)}`;
  push.send({ ...p.n, ...p.t, url, api: '' }).catch(() => {});
  // In a desktop app, the system's own notification (desktop/main.cjs).
  tellDesktop({ type: 'notice', n, ...p.t, path: url });
});
// Other machines' notices come here too, so one device hears from all of them.
machines.on('notify', (n: NotifyEvent) => {
  broadcast({ t: 'notify', n });
  const p = pushed(n);
  const body = `${n.machine!.name} · ${p.t.body}`;
  // Its Approve and Deny go to that machine, through this server.
  push.send({ ...p.n, title: p.t.title, body, url: `/m/${n.machine!.id}/s/${encodeURIComponent(n.key)}`, api: `/m/${n.machine!.id}` }).catch(() => {});
  // Where the page opens it: that machine's page of it (web/src/lib/notify.ts).
  tellDesktop({ type: 'notice', n, title: p.t.title, body, path: `/m/${n.machine!.id}${n.url ?? `/s/${encodeURIComponent(n.key)}`}` });
});
// A machine this one reaches asks to open this one: its person is told where to say yes. The pages show it from /api/machines
// (they reload it on { t: 'machines' }), so no 'notify' goes to them.
machines.on('ask', ({ id, name }: { id: string; name: string }) => {
  const tr = appWords(db);
  const title = tr(`${name} asks to open this machine`);
  const body = tr('Say yes in Settings → Machines to let it use this machine as you can here.');
  const url = '/settings?s=machines';
  push.send({ key: `machine-ask:${id}`, kind: 'waiting', title, body, url, api: '' }).catch(() => {});
  const n: NotifyEvent = { key: `machine-ask:${id}`, kind: 'waiting', title, body, agent: 'claude', at: Date.now(), url };
  tellDesktop({ type: 'notice', n, title, body, path: url });
});
machines.on('changed', () => broadcast({ t: 'machines' }));
machineClients.on('changed', () => broadcast({ t: 'machines' }));

/**
 * This server's own sessions as the machine switcher shows them on a page of another machine: what needs you, what works
 * and what finished since you last looked at this server. Worked out at most every 2 s however often sessions change,
 * and told ({ t: 'machines' }) only when it differs.
 */
let selfCounts = JSON.stringify(newsOf([], Infinity));
let selfAt = 0;
let selfTimer: NodeJS.Timeout | null = null;
function selfStatus(): MachineCounts {
  if (Date.now() - selfAt > 2000) {
    selfAt = Date.now();
    selfCounts = JSON.stringify(newsOf(sessions.list({ limit: 500 }).sessions.map(briefOf), machines.looked.at('')));
  }
  return JSON.parse(selfCounts);
}
function refreshSelf() {
  if (selfTimer) return;
  selfTimer = setTimeout(
    () => {
      selfTimer = null;
      const before = selfCounts;
      selfAt = 0;
      selfStatus();
      if (selfCounts !== before) broadcast({ t: 'machines' });
    },
    Math.max(0, selfAt + 2000 - Date.now()),
  );
}
sessions.on('sessions', refreshSelf);
machines.on('self', refreshSelf);
/** A sign-in finished: with a session waiting out a limit, the new account's usage says when it continues. */
const onFlow = (f: LoginFlow, account?: string) => {
  broadcast({ t: 'login', flow: publicFlow(f) });
  if (f.state === 'done' && scheduler.nextResume() !== undefined) setTimeout(() => readUsage().catch(() => {}), 1500);
  // Signed in again: its prompt goes and the sessions its sign-out stopped continue. Only a finished sign-in proves it:
  // a sign-in the service revoked can still read as signed in on this computer, so the accounts list clears nothing.
  if (f.state === 'done') markSignedIn(f.agent, account, { byPerson: true });
  // Signed in afresh: a Claude subscription Claude Code refused before is tried again (a refusal marks it again).
  if (f.state === 'done' && f.agent === 'claude') clearRefused(db, account);
  if (f.state === 'done' && isProgram(f.agent)) programsChanged();
  // A sign-in to Grok Build or Antigravity CLI that was not set up yet sets it up: its agent joins Settings → More agents.
  if (f.state === 'done' && isAcpAccountAgent(f.agent)) {
    if (setUpAcp(db, f.agent)) broadcast({ t: 'acpAgents', agents: acpAgents(db) });
    broadcastAccounts();
  }
  // Grok's plan models appear (or go) with its sign-in.
  if (f.state === 'done' && f.agent === 'grok') forgetGrokPlan();
};
claude.on('flow', (f: LoginFlow) => onFlow(f));
codex.on('flow', (f: LoginFlow) => onFlow(f));
sessions.on('flow', onFlow);
grokFlows.on('flow', onFlow);
antigravityFlows.on('flow', onFlow);
antigravityFlows.on('usage', (u: AgentUsage) => broadcast({ t: 'usage', antigravity: u }));
// Projects found in Claude Code and Codex (server/spaces/found.ts): a session that works in a project's folder joins it as the
// indexer reads it, and the folders those programs work in become projects once the first pass is over, then as they change.
const foundSync = () => {
  try {
    const places = JSON.stringify(sidebarPlaces(db));
    const { made, claimed } = syncFoundProjects(db);
    if (made.length) {
      console.log(`[projects] found ${made.length} in Claude Code and Codex: ${made.map((s) => s.name).join(', ')}`);
      broadcast({ t: 'feature', id: 'spaces', data: { changed: true } });
    }
    for (const k of claimed) sessions.queueSummary(k);
    if (JSON.stringify(sidebarPlaces(db)) !== places) broadcast({ t: 'feature', id: 'sidebar', data: { tools: sidebarTools(db), places: sidebarPlaces(db) } });
  } catch (e) {
    console.warn('[projects] could not look for projects:', e instanceof Error ? e.message : e);
  }
};
let foundTimer: NodeJS.Timeout | undefined;
let foundSince = 0;
let foundAt = 0;
let foundFirst = false;
indexer.on('updated', ({ keys }: { keys: string[] }) => {
  try {
    // (the session manager queued these summaries 250 ms ahead: they go out with the project)
    if (keys.length) claimSessions(db, { keys });
  } catch (e) {
    console.warn('[projects] could not place sessions:', e instanceof Error ? e.message : e);
  }
  if (!foundFirst) return;
  // Ten seconds after the last update (a session at work updates all the time: at most a minute after the first), and at most once a minute.
  const now = Date.now();
  if (foundTimer) clearTimeout(foundTimer);
  else foundSince = now;
  foundTimer = setTimeout(
    () => {
      foundTimer = undefined;
      foundAt = Date.now();
      foundSync();
    },
    Math.max(Math.min(10_000, foundSince + 60_000 - now), foundAt + 60_000 - now, 0),
  );
  foundTimer.unref();
});
indexer.on('progress', (p) => {
  if (p.running || foundFirst) return;
  foundFirst = true;
  try {
    claimSessions(db);
  } catch (e) {
    console.warn('[projects] could not place sessions:', e instanceof Error ? e.message : e);
  }
  foundAt = Date.now();
  foundSync();
});
let lastProgress = 0;
let wasRunning = true;
indexer.on('progress', (p) => {
  // Idle passes run every few seconds; only a run in progress, and its end, are news.
  if (!p.running && !wasRunning) return;
  if (p.running && Date.now() - lastProgress < 1000) return;
  lastProgress = Date.now();
  wasRunning = p.running;
  broadcast({ t: 'index', ...p });
});

app.register(async (scope) => {
  // Real-time collaborative editing rooms (`/ws/collab` + `GET /api/collab/rooms`) for signed-in users and `/p/<token>` portals.
  registerCollabRoutes(scope, db, createCollabAuthorizer(db, resolveSessionUser), {
    isAuthenticated: (req) => !!resolveSessionUser(req) || isInternal(req),
  });

  scope.get('/ws', { websocket: true }, (ws: WebSocket, req) => {
    const user = getRequestUser(req);
    const c: Client = { ws, subs: new Set(), user, allowed: new Map() };
    clients.add(c);
    // A page showing this server is looking at it; one that shows another machine opens this socket only to hear
    // notices (?away=1), and so does another machine following this one (machines.ts).
    const stopLooking = (req.query as Record<string, string> | undefined)?.away || !isAdmin(user) ? null : machines.looked.enter('');
    ws.on('close', () => stopLooking?.());
    // Another Hydor that uses this one keeps this socket open (with its access token): this server can ask it to do things.
    const q = (req.query ?? {}) as Record<string, string>;
    const bearer = q.away ? bearerOf(req.headers.authorization) : null;
    const used = bearer ? accessTokenOf(db, bearer) : null;
    if (used) machineClients.add(ws, { tokenId: used.id, tokenName: used.name, id: q.from, host: q.host, version: q.v, can: String(q.can ?? '').split(',').filter(Boolean), lend: q.lend === '1' });
    send(c, { t: 'hello', version: config.version, build: currentBuild() });
    ws.on('message', async (raw) => {
      let m: ClientEvent;
      try {
        m = JSON.parse(String(raw));
      } catch {
        return;
      }
      // A non-admin account follows only what it may read (checked again for every event, in toSubscribers).
      if (m.t !== 'ping' && m.t !== 'unsub' && m.t !== 'device' && typeof m.key === 'string' && !mayFollowKey(c.user, m.key)) return;
      if (m.t === 'device') {
        // The page's browser and its settings: agents read them (app_api's GET /device) as they change them. Only the owner's and admins' pages tell.
        const r = isAdmin(c.user) ? cleanReport(m.device) : null;
        if (r) c.device = { ...r, at: Date.now() };
      } else if (m.t !== 'ping' && typeof m.key === 'string' && m.key.startsWith('kernel:')) {
        // A notebook page: the kernel's state now, then its changes.
        const id = m.key.slice('kernel:'.length);
        if (m.t === 'unsub') c.subs.delete(m.key);
        else {
          c.subs.add(m.key);
          try {
            send(c, { t: 'kernel', id, e: { op: 'snapshot', ...kernels.snapshot(id) } });
          } catch {
            send(c, { t: 'kernel', id, e: { op: 'gone' } });
          }
        }
      } else if (m.t !== 'ping' && typeof m.key === 'string' && (m.key.startsWith('preview:') || m.key.startsWith('page:') || m.key === BROWSING_KEY || m.key.startsWith('browser-profile:'))) {
        // A dev server's page streaming to Preview, a page of the Library open in its editor (an agent's save of it
        // shows as it comes: server/pages/drafts.ts), your own browsing (the Browser page), or a profile's browser you
        // sign in with: their news only, no session behind them.
        if (m.t === 'sub') c.subs.add(m.key);
        else if (m.t === 'unsub') c.subs.delete(m.key);
      } else if (m.t === 'sub' && m.key === SYSTEM_CHANNEL && !c.subs.has(m.key)) {
        c.subs.add(m.key);
        system.watch(1);
      } else if (m.t === 'unsub' && m.key === SYSTEM_CHANNEL && c.subs.delete(m.key)) {
        system.watch(-1);
      } else if (m.t === 'sub' && typeof m.key === 'string' && !c.subs.has(m.key)) {
        c.subs.add(m.key);
        await sessions.timeline(m.key).catch(() => {});
        if (c.subs.has(m.key)) sessions.subscribe(m.key, 1);
        const snap = sessions.liveSnapshot(m.key);
        send(c, { t: 'live', key: m.key, live: snap.live, overlay: snap.overlay });
      } else if (m.t === 'unsub' && c.subs.delete(m.key)) {
        sessions.subscribe(m.key, -1);
      }
    });
    ws.on('close', () => {
      for (const k of c.subs) {
        if (k === SYSTEM_CHANNEL) system.watch(-1);
        else if (!k.startsWith('kernel:') && !k.startsWith('preview:') && !k.startsWith('page:')) sessions.subscribe(k, -1);
      }
      clients.delete(c);
    });
  });

  // A machine that lets this one open it dials back, one socket for each connection this one makes to it (machine-back.ts): it must
  // come with the access token that machine is connected with, for a stream this one asked it for, once.
  scope.get('/ws/back/:stream', { websocket: true }, (ws: WebSocket, req) => {
    const bearer = bearerOf(req.headers.authorization);
    const used = bearer ? accessTokenOf(db, bearer) : null;
    if (!used || !machineClients.pair(String((req.params as { stream: string }).stream), ws, used.id)) ws.close(1008, 'Not a stream asked for');
  });

  scope.get('/ws/term/:id', { websocket: true }, async (ws: WebSocket, req) => {
    const id = (req.params as { id: string }).id;
    const q = req.query as Record<string, string>;
    let term: ReturnType<typeof terms.attachTerminal>;
    try {
      const history = await terms.terminalHistory(id);
      if (history) ws.send(history);
      term = terms.attachTerminal(id, Number(q.cols), Number(q.rows));
    } catch (e) {
      ws.send(`\r\n\x1b[31m${(e as Error).message}\x1b[0m\r\n`);
      ws.close();
      return;
    }
    term.onData((d) => {
      if (ws.readyState === ws.OPEN) ws.send(d);
    });
    term.onExit(() => ws.close(1000, 'detached'));
    ws.on('message', (raw, isBinary) => {
      if (isBinary) return term.write(Buffer.from(raw as Buffer).toString('utf8'));
      const s = String(raw);
      if (s.startsWith('{')) {
        try {
          const m = JSON.parse(s);
          if (m.t === 'resize') term.resize(Math.max(10, Math.min(Number(m.cols) || 80, 500)), Math.max(4, Math.min(Number(m.rows) || 24, 300)));
          else if (m.t === 'in' && typeof m.d === 'string') term.write(m.d);
          return;
        } catch {}
      }
      term.write(s);
    });
    ws.on('close', () => {
      try {
        term.kill();
      } catch {}
    });
  });
});

// ---- static web app ------------------------------------------------------------------------

const CSP = buildCsp({ previewPort: PREVIEW_PORT, previewOrigin: PREVIEW_ORIGIN, previewCfPort: PREVIEW_PORT ? PREVIEW_CF_PORT : 0, apps: webappsOptionsFromEnv() });

// ---- dev-server previews (server/preview.ts) -------------------------------------------------------

// Behind Cloudflare, previews come on Hydor's own name at PREVIEW_CF_PORT: handed to the preview server.
carryPreviewPort(app.server, startPreviewServer());
app.get('/api/preview', async (req) => ({ servers: await listDevServers(), port: PREVIEW_PORT || null, origin: previewOriginFor(req.headers) }));
app.post('/api/preview/link', async (req) => {
  const port = Number((req.body as any)?.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new HttpError(400, 'Pick a port');
  if (!PREVIEW_PORT) throw new HttpError(400, 'Previews are off (PREVIEW_PORT=0)');
  return { token: previewToken(port) };
});
/** Where the browser can't reach the preview port: the page opens in the app's own browser here and streams to Preview, which the user drives. */
app.post('/api/preview/live', async (req) => {
  const b = (req.body ?? {}) as Record<string, unknown>;
  const port = Number(b.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new HttpError(400, 'Pick a port');
  if (port === config.port) throw new HttpError(400, 'That is Hydor itself');
  const device = b.device === 'phone' || b.device === 'tablet' ? b.device : 'desktop';
  const at = typeof b.path === 'string' ? b.path.slice(0, 2000) : undefined;
  return livePreview(port, { path: at, device, w: b.w, h: b.h, scale: b.scale }).catch((e) => {
    throw e instanceof HttpError ? e : new HttpError(502, `Could not open port ${port} here: ${(e as Error).message}`);
  });
});
/** A dev server's page as a picture (PNG): Preview's pictures, and one to save or hand to an agent (live: as its live preview shows it now). */
const shotArgs = (q: Record<string, unknown>) => {
  const port = Number(q.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new HttpError(400, 'Pick a port');
  const at = typeof q.path === 'string' && q.path.startsWith('/') ? q.path.slice(0, 2000) : '/';
  const device = q.device === 'phone' || q.device === 'tablet' ? q.device : 'desktop';
  const live = q.live === true || q.live === '1' || q.live === 'true';
  // Mark up: the window the page was marked in (its size in CSS pixels, and how far down it was scrolled), so the picture is of what was in view.
  const w = Number(q.w);
  const h = Number(q.h);
  const size = Number.isFinite(w) && Number.isFinite(h) && w >= 200 && h >= 200 ? { width: w, height: h, ...(Number(q.sy) > 0 ? { scrollY: Number(q.sy) } : {}) } : undefined;
  return { port, at, device, live, size } as const;
};
app.get('/api/preview/shot', async (req, reply) => {
  const a = shotArgs(req.query as Record<string, unknown>);
  const png = await devServerShot(a.port, a.at, a.device, a.live, a.size).catch((e) => {
    throw new HttpError(502, `No picture of port ${a.port}: ${(e as Error).message}`);
  });
  return reply.header('Cache-Control', 'no-store').type('image/png').send(png);
});
/**
 * Mark up, in Preview's streamed page (the app's own browser here): what is at a point of the page (its selector, words, a piece of HTML,
 * size and place) and the page's size, read in an isolated world; nothing of the page is changed.
 */
app.post('/api/preview/markup/pick', async (req) => {
  const b = (req.body ?? {}) as Record<string, unknown>;
  const port = Number(b.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new HttpError(400, 'Pick a port');
  const t = browserOf(previewKey(port))?.active;
  if (!t || t.closed) throw new HttpError(409, 'The page is not open here.');
  const n = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  const lib = (await import('./markup/lib.ts')).MARKUP_LIB;
  const asks = b.x === undefined ? 'null' : `(${lib}).at(${n(b.x)}, ${n(b.y)}, ${Math.max(0, Math.min(12, Math.floor(n(b.level))))})`;
  const out = await t.evaluate<{ part: unknown; view: unknown }>(`({ part: ${asks}, view: (${lib}).view() })`).catch((e) => {
    throw new HttpError(502, `The page could not be read: ${(e as Error).message}`);
  });
  return out;
});
/** Mark up: where the parts picked in a dev server's page come from in its folder, by the source maps the dev server gives. */
app.post('/api/preview/markup/source', async (req) => {
  const b = (req.body ?? {}) as Record<string, unknown>;
  const port = Number(b.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new HttpError(400, 'Pick a port');
  const found = (await listDevServers()).find((d) => d.port === port);
  if (!found?.cwd) return { sources: [] };
  const { devGet, resolveParts } = await import('./markup/source.ts');
  return { sources: await resolveParts(b.parts, { folder: found.cwd, get: devGet(`http://127.0.0.1:${port}`) }) };
});
/** The same picture kept as a file, for a new session to start with (its path). */
app.post('/api/preview/shot', async (req) => {
  const a = shotArgs((req.body ?? {}) as Record<string, unknown>);
  const png = await devServerShot(a.port, a.at, a.device, a.live, a.size).catch((e) => {
    throw new HttpError(502, `No picture of port ${a.port}: ${(e as Error).message}`);
  });
  const dir = path.join(config.dataDir, 'shots', 'preview');
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  // Pictures handed to sessions are kept a week.
  for (const f of fs.readdirSync(dir)) {
    const at = path.join(dir, f);
    if (Date.now() - (fs.statSync(at, { throwIfNoEntry: false })?.mtimeMs ?? 0) > 7 * 86_400_000) fs.rmSync(at, { force: true });
  }
  const file = path.join(dir, `port-${a.port}-${new Date().toISOString().replace(/[:.]/g, '-')}.png`);
  fs.writeFileSync(file, png, { mode: 0o600 });
  return { path: file, size: png.length };
});

// ---- read-only links for guests ----------------------------------------------------------------

app.get('/api/sessions/:key/guest-links', async (req) => ({ links: guestLinks(db, K(req)) }));
app.post('/api/sessions/:key/guest-links', async (req) => {
  const days = Number((req.body as any)?.days);
  if (!sessions.summary(K(req))) throw new HttpError(404, 'No such session');
  return createGuestLink(db, K(req), Number.isFinite(days) && days > 0 ? Math.min(days, 365) : null);
});
app.delete('/api/guest-links/:id', async (req) => {
  revokeGuestLink(db, (req.params as { id: string }).id);
  return { ok: true };
});
/** A guest's view of the session: its title, whether the agent works now, and items from `from` on. */
app.get('/guest-api/:token', async (req, reply) => {
  const q = req.query as Record<string, string>;
  const key = openGuestLink(db, (req.params as { token: string }).token, q.visit === '1');
  if (!key) return reply.code(404).send({ error: 'This link has expired or was turned off' });
  const s = sessions.summary(key);
  if (!s) return reply.code(404).send({ error: 'The session is gone' });
  const tl = await sessions.timeline(key);
  const from = Math.max(0, Math.min(Number(q.from) || 0, tl.items.length));
  // Each with its place in the whole timeline (`pos`): the page asks again from a place, and thinking is left out here.
  const items = tl.items
    .slice(from)
    .map((it, i) => {
      const g = guestItem(previewItem(it));
      return g ? { ...g, pos: from + i } : null;
    })
    .filter(Boolean);
  reply.header('Cache-Control', 'no-store').header('X-Robots-Tag', 'noindex');
  return { title: s.title, agent: s.agent, acpName: s.acpName, status: s.live?.status ?? 'idle', from, total: tl.items.length, items };
});

// ---- MCP: other agents, and the pages sessions show -------------------------------------------

// The address links the app hands out start with: ALLOWED_ORIGINS's first, else the Tailscale one it is served at, else this computer's (server/origins.ts).
const publicBase = () => linkBase(config.allowedOrigins, phone.servedUrl(), config.port);

// ---- the app's capabilities (server/features): search, browser, memory, assistants… ------------------

registerFeatures(FEATURES, { app, db, sessions, scheduler, models, push, broadcast, toSubscribers, devices, toDevice, publicBase });

// Everything waiting on the user on this machine, newest first: the inbox (the page asks the other machines too).
// What is of your own browsing (a watch that fired) is left out of what agents read.
app.get('/api/inbox', async (req) => ({ items: [...sessions.inbox(), ...inboxItems()].filter((i) => !(i.yours && isInternal(req))).sort((a, b) => b.at - a.at) }));
// While you were away: what finished, what waits on you, what ran by itself and what runs next, since your last visit.
registerAway(app, {
  db,
  inbox: () => [...sessions.inbox(), ...inboxItems()],
  acpName: (id) => acpAgents(db).find((a) => a.id === id)?.name,
  atWork: (key) => sessions.atWork(key),
  markSeen: (key) => sessions.markSeen(key),
});

// Notes the app adds to conversations (memory updates, second opinions…), and each session's settings beyond its agent's own.
app.get('/api/sessions/:key/notes', async (req) => ({ notes: notesOf(db, (req.params as { key: string }).key) }));
noteEvents.on('note', (note) => toSubscribers(note.key, { t: 'note', key: note.key, note }));
noteEvents.on('removed', (note) => toSubscribers(note.key, { t: 'note', key: note.key, note, removed: true }));
// A session's own settings (server/sessions-extra.ts): what may not change once it started, and what goes with its goal.
sessionExtraRoutes(app, db, sessions);
// The helper model: small jobs outside sessions (memory notes, Auto mode's checks, second opinions).
app.get('/api/helper', async () => helperOptions(db));
app.put('/api/helper', async (req) => {
  setHelperModel(db, String((req.body as { model?: string } | undefined)?.model ?? 'auto'));
  return helperOptions(db);
});
// The browser's time zone, so agents and schedules speak in local time.
app.put('/api/me/timezone', async (req) => {
  setUserTimezone(db, String((req.body as { tz?: string } | undefined)?.tz ?? ''));
  return { tz: userTimezone(db) };
});

/**
 * Custom reads what the capabilities add to its instructions before each turn; its run's token is the permission.
 * `epoch` counts the times it condensed its conversation: memory's block stays the same within one. `lean=1`: its
 * model has a small context, and `window` its size in tokens. Each capability's part comes apart, and its tools'
 * guides, which Custom adds while one of their tools is offered. With `q`, the message that starts the turn, `turn` is
 * what goes with that message (memory newly relevant to it), '' for nothing. `goal` is true while the session has a goal of
 * the app's loop that is not over: Custom then always shows the goal's four tools, which the loop's messages tell it to call.
 */
app.get('/agent/run/:token/context', async (req, reply) => {
  const runId = runOf((req.params as { token: string }).token);
  const live = runId ? sessions.liveByRun(runId) : null;
  if (!runId || !live) return reply.code(403).send({ error: 'Not a running agent' });
  const q = req.query as { epoch?: string; lean?: string; window?: string; q?: string };
  const epoch = Number(q.epoch);
  const query = typeof q.q === 'string' ? q.q.slice(0, 4000) : undefined;
  const { parts, guides, turn } = await featureContext({
    key: live.key,
    cwd: live.cwd,
    extra: sessionExtra(db, live.key),
    runId,
    epoch: Number.isInteger(epoch) && epoch >= 0 ? epoch : 0,
    lean: q.lean === '1',
    window: windowOf(q.window),
    query,
  });
  // `text` for a Custom from before the parts: everything, as it was.
  const goal = loadGoal(db, live.key);
  return { text: [...parts.map((p) => p.text), ...guides.map((g) => g.text)].join('\n\n'), parts, guides, turn: turn.map((t) => t.text).join('\n\n'), now: localNow(db), tz: userTimezone(db), goal: !!goal && !goalOver(goal.status) };
});

// Custom's tools and Claude Code's hook: the notes about the files they read or change (server/memory/deliver.ts).
memoryTouchRoutes(app, { db, sessions });
// And before a command or tool call: the rules that name it (server/memory/triggers.ts).
triggerRoutes(app, { db, sessions });
// And when a turn is about to end: what a rule asks before it is done (server/memory/end.ts).
endRoutes(app, { db, sessions });
mcpRoutes(app, db, sessions, (key) => `${publicBase()}/s/${encodeURIComponent(key)}`);

// ---- machines -----------------------------------------------------------------------------------

/** This machine, as another Hydor sees it. */
app.get('/api/machine', async () => ({ ...machineInfo(), id: machineId(db) }));

/** The other machines this one uses (Settings → Machines); their pages are /m/<id>/… */
app.get('/api/machines', async () => ({
  self: { ...machineInfo(), id: machineId(db), status: selfStatus() },
  machines: machines.list(),
  // A machine that is in the list too (a `back` one, or one that says it is this machine) is named, so pages list it once.
  clients: machineClients.list().map((c) => ({ ...c, machine: machines.machineFor(c.ref) })),
}));
app.post('/api/machines', async (req) => ({ machine: await machines.add(req.body) }));
app.patch('/api/machines/:id', async (req) => ({ machine: await machines.update((req.params as { id: string }).id, req.body) }));
app.delete('/api/machines/:id', async (req) => {
  await machines.remove((req.params as { id: string }).id);
  return { ok: true };
});
// A machine this one reaches lets it open it (or not): see Machines.setLend.
app.put('/api/machines/:id/lend', async (req) => ({ machine: await machines.setLend((req.params as { id: string }).id, !!(req.body as { on?: unknown } | null)?.on) }));
// A machine that uses this one lets it open it, or stops (machine to machine: it comes with that machine's access token).
app.post('/api/machines/back', async (req) => ({ machine: await machines.addBack(bearerOf(req.headers.authorization), req.body) }));
app.delete('/api/machines/back/:id', async (req) => machines.removeBack(bearerOf(req.headers.authorization), (req.params as { id: string }).id));
// A machine that uses this one is asked to let it open it, and its person says not now (see MachineClients.askToOpen, Machines.notNow).
app.post('/api/machines/clients/:id/ask', async (req) => {
  const client = await machineClients.askToOpen((req.params as { id: string }).id);
  return { client: { ...client, machine: machines.machineFor(client.ref) } };
});
app.delete('/api/machines/:id/ask', async (req) => machines.notNow((req.params as { id: string }).id));
app.post('/api/machines/:id/reconnect', async (req) => {
  machines.reconnect((req.params as { id: string }).id);
  return { ok: true };
});

/** Tokens other machines use to reach this one (full access: they can do all you can here). */
app.get('/api/access-tokens', async () => ({ tokens: accessTokens(db).map(({ hash: _h, ...t }) => t) }));
app.post('/api/access-tokens', async (req) => createAccessToken(db, String((req.body as { name?: string })?.name ?? '')));
app.delete('/api/access-tokens/:id', async (req) => {
  revokeAccessToken(db, (req.params as { id: string }).id);
  machines.tokensChanged();
  return { ok: true };
});

// Another machine's API, file views and sockets, forwarded as they are: bodies stay unparsed here.
app.register(async (scope) => {
  scope.removeAllContentTypeParsers();
  scope.addContentTypeParser('*', (_req, payload, done) => done(null, payload));
  // Projects' API by its old name (above), which a machine still on a version from before 5 November 2026 knows alone.
  const rest = (req: FastifyRequest) => req.raw.url!.slice(`/m/${(req.params as { id: string }).id}`.length).replace(/^\/api\/projects(?=[/?]|$)/, '/api/spaces');
  // Answers come compressed (or not) as the machine sent them.
  scope.route({
    method: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'],
    url: '/m/:id/api/*',
    compress: false,
    handler: (req, reply) => machines.forward(req, reply, (req.params as { id: string }).id, rest(req)),
  });
  // Signed links to files (HTML previews) and read-only session links: the machine checks them, as it does for itself.
  scope.get('/m/:id/view/*', { compress: false }, (req, reply) => machines.forward(req, reply, (req.params as { id: string }).id, rest(req)));
  scope.get('/m/:id/guest-api/:token', { compress: false }, (req, reply) => machines.forward(req, reply, (req.params as { id: string }).id, rest(req)));
  // A project shared from that machine (its people's own links): the machine checks the token.
  scope.route({ method: ['GET', 'HEAD', 'POST'], url: '/m/:id/p-api/*', compress: false, handler: (req, reply) => machines.forward(req, reply, (req.params as { id: string }).id, rest(req)) });
  scope.get('/m/:id/ws', { websocket: true }, (ws: WebSocket, req) => machines.relay(ws, (req.params as { id: string }).id, rest(req)));
  scope.get('/m/:id/ws/term/:tid', { websocket: true }, (ws: WebSocket, req) => machines.relay(ws, (req.params as { id: string }).id, rest(req)));
});
app.get('/api/mcp/tokens', async () => mcpTokenSettings(db));
app.post('/api/mcp/tokens', async (req) => {
  const { name, access, projectId } = (req.body ?? {}) as Record<string, unknown>;
  return createMcpToken(db, String(name ?? ''), access, projectId);
});
app.delete('/api/mcp/tokens/:id', async (req) => {
  revokeMcpToken(db, (req.params as { id: string }).id);
  return { ok: true };
});
// Pages agents show (show_html) render here, sandboxed like notebook outputs.
// ?offline=1: a confidential session's pages, which load nothing from anywhere.
app.get('/htmlframe', async (req, reply) =>
  reply
    .header('Content-Security-Policy', (req.query as Record<string, string>).offline === '1' ? OFFLINE_PAGE_CSP : PAGE_CSP)
    .header('Cache-Control', 'no-cache')
    .type('text/html; charset=utf-8')
    .send(PAGE_FRAME_HTML),
);

// A live part of a slide (custom code, a web page, 3D) runs here in the app, sandboxed as pages are, its page sent once by
// the slides that show it (server/pages/slides.ts); ?offline=1: in a confidential session, loading nothing from anywhere.
app.get('/partframe', async (req, reply) =>
  reply
    .header('Content-Security-Policy', (req.query as Record<string, string>).offline === '1' ? OFFLINE_PAGE_CSP : PAGE_CSP)
    .header('Cache-Control', 'no-cache')
    .type('text/html; charset=utf-8')
    .send(PART_FRAME_HTML),
);

// Notebook HTML outputs render here, in a sandboxed frame with its own (permissive) policy.
app.get('/nbframe', async (_req, reply) => reply.header('Content-Security-Policy', FRAME_CSP).header('Cache-Control', 'no-cache').type('text/html; charset=utf-8').send(FRAME_HTML));

if (fs.existsSync(config.webDist)) {
  await app.register(fastifyStatic, {
    root: config.webDist,
    prefix: '/',
    index: 'index.html',
    wildcard: true,
    setHeaders(reply, file) {
      reply.header('Content-Security-Policy', CSP);
      if (file.includes(`${path.sep}assets${path.sep}`)) reply.header('Cache-Control', 'public, max-age=31536000, immutable');
      else reply.header('Cache-Control', 'no-cache');
      // The app's fonts, for the pages agents make (their frames have an origin of their own) to look like the app.
      if (file.endsWith('.woff2')) reply.header('Access-Control-Allow-Origin', '*');
    },
  });
}

app.setNotFoundHandler((req, reply) => {
  const isAsset = req.url.startsWith('/assets/');
  if (req.method === 'GET' && !isAsset && !req.url.startsWith('/api/') && !req.url.startsWith('/ws') && fs.existsSync(path.join(config.webDist, 'index.html'))) {
    reply.header('Content-Security-Policy', CSP);
    reply.header('Cache-Control', 'no-cache');
    return reply.type('text/html; charset=utf-8').sendFile('index.html');
  }
  reply.code(404).send({ error: 'Not found' });
});

// ---- start ------------------------------------------------------------------------------------

// The first page chooses the password, with this token, except in a desktop app: its window needs none, and one is
// chosen there, in Settings → Password, to open the app in a browser or on another device.
const token = desktop ? null : auth.setupToken();
if (token) {
  // A wildcard listen address is not one a browser can open; localhost is (Docker publishes the port there).
  const host = config.host === '0.0.0.0' || config.host === '::' ? 'localhost' : config.host;
  console.log(`[hydor] No password set yet. Open http://${host}:${config.port}/setup?token=${token} to choose one (token also in ${config.dataDir}/setup-token).`);
} else if (desktop && !auth.isSetup()) {
  console.log('[hydor] No password set yet: the app’s window needs none. To open Hydor in a browser or on another device, choose one in Settings → Password.');
}

await sessions.restore();
await kernels.restore().catch((e) => console.error('[kernels] could not reattach:', e));
// Added accounts' history folders join the default ones before the indexer looks.
syncRoots(db);
// Forms agents asked that were still open when the app last stopped: their steps went with it, so they stand now.
standAll(db);
indexer.start();
terms.ensureTmuxConf();
setInterval(() => files.sweepParts([config.home]), 6 * 3600_000).unref();
// Attachments are kept UPLOAD_KEEP_DAYS (14) and at most UPLOAD_MAX_MB (2048) in all.
const sweep = () => {
  const r = sweepUploads(paths.uploads, Number(process.env.UPLOAD_KEEP_DAYS) || 14, (Number(process.env.UPLOAD_MAX_MB) || 2048) * 1024 * 1024);
  if (r.removed) console.log(`[uploads] removed ${r.removed} old attachments (${(r.freed / 1e6).toFixed(1)} MB)`);
};
sweep();
setInterval(sweep, 6 * 3600_000).unref();

await app.listen({ host: config.host, port: config.port });
if (claudeDesktopParents) {
  setInterval(() => {
    if (claudeDesktopParentsReady) void claudeDesktopParents.refresh().catch(() => {});
  }, 30_000).unref();
}
startFeatures();
console.log(`[hydor] listening on http://${config.host}:${config.port}`);
// How the accounts stand, for the first session that starts: read once where a program has several to pick from.
if ((['claude', 'codex', 'grok'] as const).some((a) => accountPool(db, a).length > 1)) setTimeout(() => void readUsage().catch(() => {}), 3000).unref();
// The desktop app signs its window in (sign-in, above) and opens it now.
tellDesktop({ type: 'ready', url: `http://127.0.0.1:${config.port}` });
machines.start();
// Starting with this computer is on by default (Settings → General).
setTimeout(() => startupDefault(db), 3000).unref();
// SSH tunnels end with the server (the service stops only its main process).
process.on('exit', () => machines.shutdown());

const shutdown = async () => {
  // Runners, tmux and notebook kernels keep going; they are picked up again on the next start, so nothing is lost by
  // not waiting: a socket that no longer answers (a phone asleep, a tunnel gone) held a stop for 30 s, and a request
  // still open for ever, until the service manager killed the server. Two seconds at most, whatever is still open.
  setTimeout(() => process.exit(0), 2000).unref();
  await collabHub.flushAll().catch(() => {});
  machines.shutdown();
  kernels.flush();
  indexer.stop();
  codex.shutdown();
  // Word suggestions' programs (the worker, llama-server, a run of personalising) end with the server.
  suggestService()?.stop();
  // The capabilities end what they keep running (web apps' servers); it goes on while the sockets close.
  const stopping = stopFeatures();
  for (const ws of app.websocketServer?.clients ?? []) ws.terminate();
  await app.close().catch(() => {});
  await stopping;
  process.exit(0);
};
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
// The Windows app asks over its channel (Windows has no SIGTERM a program can catch).
onDesktop('quit', () => void shutdown());
// An orphaned Tauri backend must release its listener; detached runners remain recoverable.
if ((desktop && process.env.HYDOR_DESKTOP_FLAVOR === 'tauri') || nativeVaultHost) process.once('disconnect', () => void shutdown());
