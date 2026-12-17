// Computer use on the Mac: the desktop app captures its main display in memory and osascript runs CoreGraphics
// actions and reads display points, the pointer and the app in front. Screencapture and sips are the fallback.
// macOS checks the app's Screen Recording and Accessibility permissions.
import { execFile } from 'node:child_process';
import { addAbortListener } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DRIVER, DRIVER_LOOP, type DriverOut } from './driver.ts';
import { Helper } from './helper.ts';
import { askDesktop, desktop } from '../desktop.ts';
import { withoutGlow } from './glow.ts';
import type { Machine, Shot } from './machine.ts';
import { driverTimeout, fitSize, jpegSize, MAX_SIDE, pngSize, type Geometry, type Op } from './plan.ts';

/** Runs a program; its error is the last line it wrote (osascript's "execution error: …" without the code). */
function exec(cmd: string, args: string[], timeout: number, signal?: AbortSignal): Promise<string> {
  if (signal?.aborted) return Promise.reject(new Error('Stopped'));
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { timeout, signal, maxBuffer: 8 << 20, killSignal: 'SIGKILL' }, (err, stdout, stderr) => {
      if (!err) return resolve(String(stdout));
      if (signal?.aborted) return reject(new Error('Stopped'));
      if ((err as { code?: string }).code === 'ENOENT') return reject(new Error(`${path.basename(cmd)} is not on this computer (computer use needs macOS)`));
      const last = String(stderr || '').trim().split('\n').pop() || err.message;
      reject(new Error(last.replace(/^.*execution error:\s*/, '').replace(/^Error:\s*/, '').replace(/\s*\(-?\d+\)\s*$/, '').slice(0, 300)));
    });
  });
}

const helper = new Helper({
  name: 'The Mac helper',
  command: () => ({ cmd: '/usr/bin/osascript', args: ['-l', 'JavaScript', '-e', DRIVER_LOOP] }),
  startMs: 5_000,
});

async function driveOnce(ops: Op[], signal?: AbortSignal, started?: () => void): Promise<DriverOut> {
  const run = exec('/usr/bin/osascript', ['-l', 'JavaScript', '-e', DRIVER, JSON.stringify(ops)], driverTimeout(ops), signal);
  started?.();
  const out = (await run).trim();
  try {
    return JSON.parse(out);
  } catch {
    throw new Error(`the driver answered “${out.slice(0, 120)}”`);
  }
}

/** A startup failure may use the old driver; a sent operation is never repeated. */
export async function drive(
  ops: Op[],
  signal?: AbortSignal,
  started?: () => void,
  persistent: Pick<Helper, 'start' | 'call' | 'stop'> = helper,
  once = driveOnce,
): Promise<DriverOut> {
  if (signal?.aborted) throw new Error('Stopped');
  try {
    await persistent.start();
  } catch {
    if (signal?.aborted) throw new Error('Stopped');
    return once(ops, signal, started);
  }

  if (signal?.aborted) {
    persistent.stop();
    throw new Error('Stopped');
  }
  // Helper.call rechecks the signal before writing and kills the child on abort.
  const out = await persistent.call({ ops }, { signal, timeoutMs: driverTimeout(ops), sent: started });
  if (signal?.aborted) throw new Error('Stopped');
  return out as unknown as DriverOut;
}

type Capture = { jpeg?: string; displayId?: string; display?: Omit<Geometry, 'width' | 'height'> };

/** Pair an Electron capture with CoreGraphics metadata for the same display and mode. */
function desktopShot(shot: Capture, out: DriverOut): Shot | null {
  const d = out.info?.display;
  const captured = shot.display;
  const id = out.displayId;
  if (!d || !captured || id === undefined || !Number.isSafeInteger(id) || id <= 0 || String(id) !== shot.displayId) return null;
  if (![d.x, d.y, d.w, d.h].every(Number.isFinite)) return null;
  if (!(d.w > 0 && d.h > 0) || d.x !== captured.x || d.y !== captured.y || d.w !== captured.w || d.h !== captured.h) return null;
  if (typeof shot.jpeg !== 'string') return null;
  const jpeg = Buffer.from(shot.jpeg, 'base64');
  if (jpeg.at(-2) !== 0xff || jpeg.at(-1) !== 0xd9) return null;
  const size = jpegSize(jpeg);
  if (!size || !(size.width > 0 && size.height > 0) || Math.max(size.width, size.height) > MAX_SIDE) return null;
  // Electron may round the thumbnail edges to whole pixels.
  if (Math.abs(size.width * d.h - size.height * d.w) > 2 * Math.max(d.w, d.h)) return null;
  return { jpeg, geo: { ...size, ...d }, app: out.info?.app, pos: out.info?.pos, displays: out.info?.displays };
}

async function untilStopped<T>(work: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return work;
  let abort: ReturnType<typeof addAbortListener> | undefined;
  const stopped = new Promise<never>((_, reject) => {
    abort = addAbortListener(signal, () => reject(new Error('Stopped')));
  });
  try {
    return await Promise.race([work, stopped]);
  } finally {
    abort?.[Symbol.dispose]();
  }
}

/** Wait for the capture to restore the glow before starting the fallback. */
export async function captureMac(
  signal: AbortSignal | undefined,
  capture: (() => Promise<Capture>) | undefined,
  metadata: () => Promise<DriverOut>,
  fallback: () => Promise<Shot>,
): Promise<Shot> {
  if (signal?.aborted) throw new Error('Stopped');
  if (capture) {
    const [shot, out] = await untilStopped(Promise.allSettled([capture(), metadata()]), signal);
    if (signal?.aborted) throw new Error('Stopped');
    if (shot.status === 'fulfilled' && out.status === 'fulfilled') {
      const matched = desktopShot(shot.value, out.value);
      if (matched) return matched;
    }
  }
  return fallback();
}

// An Electron request already in flight can finish after Stop. Let it restore the glow before the next shot.
let desktopCaptureIdle: Promise<void> = Promise.resolve();

/** The main display, scaled down to MAX_SIDE on its longer side, as a JPEG; and where it is in points. */
export async function screenshot(signal?: AbortSignal): Promise<Shot> {
  const metadata = () => drive([{ op: 'info' }], signal);
  let capture: (() => Promise<Capture>) | undefined;
  if (desktop?.platform === 'mac') {
    await untilStopped(desktopCaptureIdle, signal);
    capture = () => {
      const shot = askDesktop<Capture>({ what: 'screenshot', max: MAX_SIDE, quality: 70 }, 30_000);
      desktopCaptureIdle = shot.then(() => {}, () => {});
      return shot;
    };
  }
  return captureMac(signal, capture, metadata, () => screenshotOnDisk(metadata, signal));
}

async function screenshotOnDisk(metadata: () => Promise<DriverOut>, signal?: AbortSignal): Promise<Shot> {
  const dir = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'hydor-screen-'));
  try {
    const png = path.join(dir, 'screen.png');
    const [pngResult, out] = await Promise.allSettled([
      withoutGlow(() => exec('/usr/sbin/screencapture', ['-x', '-m', '-t', 'png', png], 20_000, signal)),
      metadata(),
    ]);
    if (signal?.aborted) throw new Error('Stopped');
    if (pngResult.status === 'rejected') throw pngResult.reason;
    if (out.status === 'rejected') throw out.reason;
    const head = Buffer.alloc(24);
    let size: { width: number; height: number } | null = null;
    try {
      const fd = await fs.promises.open(png, 'r');
      await fd.read(head, 0, 24, 0);
      await fd.close();
      size = pngSize(head);
    } catch {}
    if (!size) throw new Error('screencapture made no picture (is the screen locked or asleep?)');
    const fit = fitSize(size.width, size.height);
    const jpg = path.join(dir, 'screen.jpg');
    const scale = fit.width !== size.width || fit.height !== size.height ? ['-Z', String(MAX_SIDE)] : [];
    await exec('/usr/bin/sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '70', ...scale, png, '--out', jpg], 20_000, signal);
    const jpeg = await fs.promises.readFile(jpg);
    const dims = jpegSize(jpeg) ?? fit;
    if (signal?.aborted) throw new Error('Stopped');
    const info = out.value.info;
    const d = info?.display;
    if (!d || !(d.w > 0 && d.h > 0)) throw new Error('could not read the size of the main display');
    return { jpeg, geo: { ...dims, ...d }, app: info?.app, pos: info?.pos, displays: info?.displays };
  } finally {
    fs.promises.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

/** Opens (or brings forward) an app by its name. */
export async function openApp(name: string, signal?: AbortSignal): Promise<void> {
  await exec('/usr/bin/open', ['-a', name], 20_000, signal);
}

export const macMachine: Machine = { drive, screenshot, openApp };
