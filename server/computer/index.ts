// Computer use, in the desktop apps (Mac, Windows, Linux on X11): agents see the computer's screen and use its mouse and
// keyboard, in any app, beside the browser (which stays the way for websites). Off at first (Settings → Capabilities
// → Computer use, which on a Mac also asks macOS for its two permissions); each session asks the user before its agent
// starts. While an agent acts, a glow lines the screen's edges (desktop/glow.cjs), with a note that Esc stops it, and a
// ring with an "Agent" tag circles the pointer it moves (each step's picture marks where it acted); Esc,
// Stop in the menu bar or tray (⌘⇧Esc too on a Mac), Settings or the session's line ends it. Elsewhere than the
// desktop apps it is not offered.
import fs from 'node:fs';
import type { FastifyRequest } from 'fastify';
import { HttpError } from '../auth.ts';
import { answerDesktop, askDesktop, onDesktop } from '../desktop.ts';
import type { Deps, Feature } from '../features/types.ts';
import { clearActive, computerSettings, computerState, forgetSession, hooks, setComputerDeps, setComputerSettings, stopAll, waitForInputRelease, wordsHere } from './access.ts';
import { dropSteps, pruneSteps, readMarks, stepFile } from './steps.ts';
import { computerInstructions, computerTools, forgetGeometry } from './tools.ts';
import type { DB } from '../db.ts';

const usable = (db: DB) => !!hooks.system() && computerSettings(db).enabled;

function routes(d: Deps) {
  const { app, db } = d;
  const P = (req: FastifyRequest) => req.params as Record<string, string>;
  app.get('/api/computer', async () => computerState(db));
  app.put('/api/computer/settings', async (req) => {
    setComputerSettings(db, (req.body ?? {}) as { enabled?: unknown });
    await waitForInputRelease();
    return computerState(db);
  });
  /** Asks macOS for a permission: its own prompt the first time, then its System Settings at the right place. */
  app.post('/api/computer/permissions/:which', async (req) => {
    const which = P(req).which;
    if (which !== 'accessibility' && which !== 'screen') throw new HttpError(400, 'Which permission: accessibility or screen');
    if (hooks.system() !== 'mac') throw new HttpError(400, 'Only the Mac app asks macOS for permissions');
    try {
      await askDesktop({ what: 'request', which }, 15_000);
    } catch (e) {
      throw new HttpError(502, `The Mac app could not ask macOS: ${(e as Error).message}`);
    }
    return computerState(db, true);
  });
  app.post('/api/computer/stop', async () => {
    stopAll();
    await waitForInputRelease();
    return computerState(db);
  });
  /** A step's picture of the screen, for its row in the conversation; N.json says where its actions were on it ({ marks }). */
  app.get('/api/computer/sessions/:key/steps/:n', async (req, reply) => {
    const key = decodeURIComponent(P(req).key);
    const raw = String(P(req).n);
    const n = Number(raw.replace(/\.(jpg|json)$/, ''));
    const f = stepFile(key, n);
    if (!f) return reply.code(404).send({ error: 'No picture for that step' });
    reply.header('Cache-Control', 'private, max-age=604800, immutable');
    if (raw.endsWith('.json')) return { marks: readMarks(stepFile(key, n, 'json')) };
    return reply.type('image/jpeg').send(fs.createReadStream(f));
  });
}

export const computer: Feature = {
  id: 'computer',
  routes(d) {
    setComputerDeps(d);
    routes(d);
  },
  tools: (ctx) => (usable(ctx.deps.db) ? computerTools(ctx) : []),
  spawn: (s, d) => (usable(d.db) ? { guides: [{ tools: ['computer_screenshot', 'computer_act'], text: computerInstructions(undefined, s?.agent) }] } : undefined),
  // A turn's end: the agent is no longer at the computer.
  turnEnd: async (t) => { clearActive(t.key); await waitForInputRelease(); },
  async stop() { stopAll(); await waitForInputRelease(); },
  start(d) {
    setComputerDeps(d);
    pruneSteps();
    // Esc, Stop in the desktop app's menu bar or tray, or ⌘⇧Esc on a Mac.
    const stop = async () => {
      const stopped = stopAll();
      await waitForInputRelease();
      if (stopped) d.broadcast({ t: 'toast', level: 'info', text: wordsHere().stopped });
      return { stopped };
    };
    onDesktop('computer-stop', stop);
    answerDesktop('computer-stop', stop);
    d.sessions.on('live', (key: string, live: unknown) => {
      if (!live) {
        forgetSession(key);
        forgetGeometry(key);
      }
    });
    d.sessions.on('sessions', (_upsert: unknown, removed: string[] = []) => {
      for (const key of removed) {
        forgetSession(key);
        forgetGeometry(key);
        dropSteps(key);
      }
    });
  },
};
