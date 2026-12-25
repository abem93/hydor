import {READING_ACTIONS,pageReadingCommand,personalPage} from './page-reading-actions.ts';
import {fileChoiceRoutes} from './file-choice-routes.ts';
import {PageCutTickets} from './page-cut-tickets.ts';
import {PageContextMenus,releaseContextCapture} from './page-context.ts';
// The browser's API for the pages: Settings → Browser, and each session's browser (its live view, the
// user taking over and handing back, answering what waits for them). All under /api/, signed in.
import fs from 'node:fs';
import type { FastifyRequest } from 'fastify';
import { BROWSING_KEY, type BrowserInput, type BrowserSettingsState } from '../../shared/browser.ts';
import { HttpError } from '../auth.ts';
import { config } from '../config.ts';
import type { Deps } from '../features/types.ts';
import { requireDesktop } from './browsing.ts';
import { downloadChrome, downloadState, findChromes, pickChrome, sandboxOff, forgetChromes } from './chrome.ts';
import { hostPort, isPrivate, refusal } from './guard.ts';
import { normalizeUrl } from './ops.ts';
import { browserOf, emitView, ensureBrowser, openBrowsers, outsideSessions, profileKey, viewOf } from './session.ts';
import { addProfile, browserSettings, profiles, removeProfile, renameProfile, sessionOptions, setBrowserSettings, setSessionOptions } from './settings.ts';
import { readMarks, stepFile } from './steps.ts';

const P = (req: FastifyRequest) => req.params as Record<string, string>;
const B = (req: FastifyRequest) => (req.body ?? {}) as Record<string, any>;

export function browserRoutes(d: Deps) {
  const { app, db } = d;

  const state = (): BrowserSettingsState => {
    const settings = browserSettings(db);
    return { settings, chromes: findChromes(), chrome: pickChrome(settings.chrome), download: downloadState(), profiles: profiles(db), noSandbox: sandboxOff() || undefined, open: openBrowsers().length };
  };

  app.get('/api/browser/settings', async () => state());
  app.put('/api/browser/settings', async (req) => {
    setBrowserSettings(db, B(req));
    return state();
  });
  app.post('/api/browser/download', async () => {
    void downloadChrome((dl) => {
      if (dl.state === 'done') forgetChromes();
      d.broadcast({ t: 'feature', id: 'browser', data: { type: 'download', download: dl } });
    });
    return state();
  });

  // Named profiles: a browser folder each, logged in by the user from Settings.
  app.post('/api/browser/profiles', async (req) => ({ profile: addProfile(db, String(B(req).name ?? '')), ...state() }));
  app.patch('/api/browser/profiles/:id', async (req) => {
    renameProfile(db, P(req).id, String(B(req).name ?? ''));
    return state();
  });
  app.delete('/api/browser/profiles/:id', async (req) => {
    const id = P(req).id;
    for (const b of openBrowsers()) if (b.profile === id) await b.close('its profile was removed');
    removeProfile(db, id);
    return state();
  });
  /** Opens a profile's own browser (outside any session) for the user to log in; its live view uses the returned key. */
  app.post('/api/browser/profiles/:id/open', async (req) => {
    const id = P(req).id;
    if (!profiles(db).some((p) => p.id === id)) throw new HttpError(404, 'No such profile');
    const key = profileKey(id);
    const b = await ensureBrowser(key, config.defaultCwd, id);
    const url = normalizeUrl(String(B(req).url ?? ''));
    if (url && /^https?:$/.test(url.protocol)) {
      const t = await b.tab();
      await t.navigate(url.href).catch(() => {});
    }
    await b.takeOver(true);
    return { key, view: b.view() };
  });

  // ---- a session's browser ----

  const key = (req: FastifyRequest) => decodeURIComponent(P(req).key);
  const own = (req: FastifyRequest) => {
    const b = browserOf(key(req));
    if (!b) throw new HttpError(404, 'The browser is not open');
    return b;
  };
  fileChoiceRoutes(app,key,browserOf);
  const cwdOf = (k: string) => d.sessions.summary(k)?.cwd || config.defaultCwd;

  app.get('/api/browser/sessions/:key', async (req) => ({ view: viewOf(key(req)), options: outsideSessions(key(req)) ? {} : sessionOptions(db, key(req)) }));
  app.patch('/api/browser/sessions/:key/options', async (req) => {
    const k = key(req);
    const before = sessionOptions(db, k).profile;
    const options = setSessionOptions(db, k, B(req));
    // Another profile: the browser starts again in it on next use.
    if ((options.profile ?? '') !== (before ?? '')) await browserOf(k)?.close('its profile changed');
    return { options, view: viewOf(k) };
  });

  /** The user opens the session's browser themselves (to log in before the agent starts, say). */
  app.post('/api/browser/sessions/:key/open', async (req) => {
    const k = key(req);
    if (!browserSettings(db).enabled) throw new HttpError(409, 'The browser is turned off in Settings → Browser');
    // Your own browsing runs in the desktop app only.
    if (k === BROWSING_KEY) requireDesktop();
    const b = await ensureBrowser(k, cwdOf(k));
    const url = normalizeUrl(String(B(req).url ?? ''));
    if (url && /^https?:$/.test(url.protocol)) await userNavigate(k, url);
    return { view: b.view() };
  });
  app.post('/api/browser/sessions/:key/close', async (req) => {
    await browserOf(key(req))?.close('closed by the user');
    emitView(key(req));
    return { ok: true };
  });
  app.post('/api/browser/sessions/:key/watch', async (req) => {
    const b = browserOf(key(req));
    if (!b) return { view: viewOf(key(req)) };
    const { w, h, viewer, target, off } = B(req);
    if (target !== undefined && (typeof target !== 'string' || !target.length || target.length > 128)) throw new HttpError(400, 'Invalid browser tab');
    if (off === true) await b.unwatch(String(viewer ?? '').slice(0, 20), target);
    else await b.watch(Number(w) || 1280, Number(h) || 800, String(viewer ?? '').slice(0, 20), target);
    return { view: b.view() };
  });
  app.post('/api/browser/sessions/:key/takeover', async (req) => {
    const b = own(req);
    const { on, fit } = B(req);
    await b.takeOver(!!on, fit && typeof fit === 'object' ? { w: Number(fit.w), h: Number(fit.h), scale: Number(fit.scale) || 2 } : undefined);
    return { view: b.view() };
  });
  const contextMenus=new PageContextMenus(),cutTickets=new PageCutTickets();
  let contextPreparing=0;
  app.addHook('onClose',async()=>{await contextMenus.close();await cutTickets.close();});
  app.post('/api/browser/sessions/:key/context',async(req)=>{
    const b=own(req),body=B(req);
    if(key(req)===BROWSING_KEY)requireDesktop();
    const t=b.tabs.find(tab=>tab.targetId===body.target);
    if(!t)throw new HttpError(404,'The browser tab is not open');
    const owns=()=>{if(b.closed||browserOf(key(req))!==b||b.driver!=='user'||t.owner!==b||!b.tabs.includes(t)||b.chromium.native)throw new HttpError(409,'Take over the browser first');};
    if(body.op==='cut-cancel')return cutTickets.finish(b,t,body.token,false);
    owns();
    if(body.op==='cut-commit'){const result=await cutTickets.finish(b,t,body.token,true);b.changed();return result;}
    if(body.op==='prepare'){
      if(contextPreparing>=8)throw new HttpError(429,'The browser menu is busy');
      contextPreparing++;try{const capture=await t.pageContext(body.x,body.y,owns,body.keyboard??false);const page=key(req)===BROWSING_KEY?personalPage(t.url,t.title,t.incognito,t.loadedAt):undefined;if(page)capture.context.personal=page;return contextMenus.prepare(b,t,capture);}finally{contextPreparing--;}
    }
    if(body.op!=='pick')throw new HttpError(400,'Choose prepare or pick');
    const capture=await contextMenus.claim(b,t,body.token,body.action);
    try{owns();
    const {context}=capture,action=body.action;
    if(READING_ACTIONS.includes(action)){if(key(req)!==BROWSING_KEY)throw new HttpError(409,'Your own browser is in the desktop app');return {command:pageReadingCommand(context,action,t.targetId)};}
    if(action.startsWith('media-')){if(!capture.media)throw new HttpError(409,'The media changed; open its menu again');await capture.media.run(action);b.changed();return {view:b.view()};}
    if(action==='copy-link'||action==='copy-image-address'||action==='copy'){
      if(action==='copy'&&capture.field)return await capture.field.run('copy');
      const text=action==='copy-link'?context.link:action==='copy-image-address'?context.image:context.selection;
      if(!text)throw new HttpError(409,'There is nothing to copy here');return {text};
    }
    if(action==='cut'){
      if(!capture.field)throw new HttpError(409,'The selected field changed; open its menu again');
      const cut=await capture.field.prepareCut();const receipt=await cutTickets.prepare(b,t,cut,capture.valid);capture.dispose=undefined;return receipt;
    }
    if(['paste','select-all','undo','redo'].includes(action)){
      if(!capture.field)throw new HttpError(409,'The selected field changed; open its menu again');
      await capture.field.run(action,body.text);b.changed();return {view:b.view()};
    }
    if(action==='open-link'||action==='open-image'){
      const url=action==='open-link'?context.link:context.image;if(!url)throw new HttpError(409,'There is no web address here');
      const fresh=await b.newTab({private:t.incognito});
      try{await capture.valid();owns();const error=await fresh.navigate(url);if(error)throw new HttpError(502,`Could not open it: ${error}`);}catch(error){await b.closeTab(fresh);throw error;}
    }else if(action==='back')await t.back();else if(action==='forward')await t.forward();else if(action==='reload')await t.reload();
    b.changed();return {view:b.view()};
    }finally{await releaseContextCapture(capture);}
  });

  app.post('/api/browser/sessions/:key/input', { bodyLimit: 512 * 1024 }, async (req) => {
    const b = own(req);
    const events = B(req).events;
    if (!Array.isArray(events)) throw new HttpError(400, 'events must be a list');
    if (b.driver !== 'user') throw new HttpError(409, 'Take over the browser first');
    const target = B(req).target;
    if (target !== undefined && (typeof target !== 'string' || !target.length || target.length > 128)) throw new HttpError(400, 'Invalid browser tab');
    await b.input(events as BrowserInput[], target);
    return { ok: true };
  });

  /** The user goes somewhere (they drive): an address on this machine is theirs to allow, for the session. */
  async function userNavigate(k: string, url: URL) {
    const b = browserOf(k)!;
    const policy = b.policy();
    const why = await refusal(url.href, 'Document', policy, config.port);
    if (why) {
      if (!why.endsWith('is on this machine or its network') || !(await isPrivate(url))) throw new HttpError(403, `Not opened: ${why}`);
      if (!outsideSessions(k)) setSessionOptions(db, k, { local: [...(sessionOptions(db, k).local ?? []), hostPort(url)] });
      else throw new HttpError(403, `Not opened: ${why}`);
    }
    const t = await b.tab();
    const err = await t.navigate(url.href);
    if (err) throw new HttpError(502, `Could not open it: ${err}`);
  }
  app.post('/api/browser/sessions/:key/navigate', async (req) => {
    const b = own(req);
    if (b.driver !== 'user') throw new HttpError(409, 'Take over the browser first');
    const url = normalizeUrl(String(B(req).url ?? ''));
    if (!url || !/^https?:$/.test(url.protocol)) throw new HttpError(400, 'That is not a web address');
    await userNavigate(key(req), url);
    return { view: b.view() };
  });
  app.post('/api/browser/sessions/:key/nav', async (req) => {
    const b = own(req);
    if (b.driver !== 'user') throw new HttpError(409, 'Take over the browser first');
    const t = await b.tab();
    const what = String(B(req).do ?? '');
    if (what === 'back') await t.back();
    else if (what === 'forward') await t.forward();
    else if (what === 'reload') await t.reload();
    else if (what === 'stop') await t.stop();
    else throw new HttpError(400, 'back, forward, reload or stop');
    return { view: b.view() };
  });
  app.post('/api/browser/sessions/:key/tab', async (req) => {
    const b = own(req);
    const t = b.tabs.find((x) => x.targetId === String(B(req).id ?? ''));
    if (!t) throw new HttpError(404, 'No such tab');
    // Your own browsing is never left without a tab: closing its last one opens a blank one (session.ts tabGone).
    if (B(req).close === true && outsideSessions(key(req))) {
      await b.closeTab(t);
      return { view: b.view() };
    }
    await b.select(t);
    b.changed();
    return { view: b.view() };
  });
  app.post('/api/browser/sessions/:key/dialog', async (req) => {
    const b = own(req);
    const { accept, text } = B(req);
    await b.answerDialog(!!accept, text === undefined ? undefined : String(text));
    return { view: b.view() };
  });
  app.post('/api/browser/sessions/:key/asks/:id', async (req) => {
    const k = key(req);
    const b = browserOf(k);
    const outcome = B(req).outcome === 'skipped' ? 'skipped' : 'done';
    const ask = b?.asks.find((a) => a.id === P(req).id);
    if (!b || !ask) throw new HttpError(404, 'That is no longer waiting');
    // Allowing an address on this machine: the session may reach it from now on.
    if (ask.kind === 'local' && outcome === 'done') setSessionOptions(db, k, { local: [...(sessionOptions(db, k).local ?? []), ask.text] });
    await b.answer(ask.id, outcome);
    return { view: b.view() };
  });

  /** A step's small picture, for its row in the conversation; N.json says where the step acted on it ({ marks }). */
  app.get('/api/browser/sessions/:key/steps/:n', async (req, reply) => {
    const raw = String(P(req).n);
    const n = Number(raw.replace(/\.(jpg|json)$/, ''));
    const f = stepFile(key(req), n);
    if (!f) return reply.code(404).send({ error: 'No picture for that step' });
    reply.header('Cache-Control', 'private, max-age=604800, immutable');
    if (raw.endsWith('.json')) return { marks: readMarks(stepFile(key(req), n, 'json')) };
    return reply.type('image/jpeg').send(fs.createReadStream(f));
  });
}
