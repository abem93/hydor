// One fixed native operation, with the caller's exact descriptor inherited as FD 3 and no file-path argument.
import crypto from 'node:crypto';
import path from 'node:path';
import {spawn} from 'node:child_process';
import type {FileHandle} from 'node:fs/promises';
import {desktop} from '../desktop.ts';
import {UncertainGrabRelease} from './owned-grab-engine.ts';
const ERROR = 'The download could not be protected.';
const aborted = () => new DOMException('The download was stopped', 'AbortError');
export interface DownloadMarkerOptions {
  executable: string;
  authorize(): void;
  timeoutMs?: number;
  killGraceMs?: number;
}
export function downloadMarker(o: DownloadMarkerOptions) {
  const timeout = o.timeoutMs ?? 10_000, grace = o.killGraceMs ?? 1000;
  if (!path.isAbsolute(o.executable) || !Number.isInteger(timeout) || timeout < 10 || timeout > 30_000 || !Number.isInteger(grace) || grace < 10 || grace > 2000) throw new Error(ERROR);
  return async (file: FileHandle, raw: string, signal: AbortSignal): Promise<void> => {
    o.authorize();
    if (signal.aborted) throw aborted();
    if (!Number.isInteger(file.fd) || file.fd < 0 || raw.length > 4000) throw new Error(ERROR);
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error(ERROR);
    url.search = ''; url.hash = '';
    const id = crypto.randomUUID();
    const child = spawn(o.executable, ['--mark-owned-download'], {stdio: ['pipe', 'pipe', 'ignore', file.fd], windowsHide: true});
    await new Promise<void>((resolve, reject) => {
      let finished = false, problem: Error | undefined, bytes = Buffer.alloc(0);
      let killTimer: NodeJS.Timeout | undefined, hardTimer: NodeJS.Timeout | undefined;
      const finish = (error?: Error) => {
        if (finished) return;
        finished = true; clearTimeout(deadline); clearTimeout(killTimer); clearTimeout(hardTimer);
        signal.removeEventListener('abort', stop);
        if (error) reject(error); else {try {o.authorize(); resolve();} catch (caught) {reject(caught);}}
      };
      const terminate = (error: Error) => {
        if (finished || problem) return;
        problem = error;
        child.kill('SIGTERM');
        killTimer = setTimeout(() => {child.kill('SIGKILL');}, grace);
        hardTimer = setTimeout(() => {
          child.stdout?.destroy(); child.stdin?.destroy(); child.unref();
          finish(new UncertainGrabRelease('The download protection helper did not exit.'));
        }, grace + 2000);
      };
      const stop = () => terminate(aborted());
      const deadline = setTimeout(() => terminate(new Error(ERROR)), timeout);
      signal.addEventListener('abort', stop, {once: true});
      child.once('error', () => {if (child.pid) terminate(new Error(ERROR)); else finish(new Error(ERROR));});
      child.stdin!.on('error', () => terminate(new Error(ERROR)));
      child.stdout!.on('data', (chunk: Buffer) => {
        if (bytes.length + chunk.length > 4096) {terminate(new Error(ERROR)); return;}
        bytes = Buffer.concat([bytes, chunk]);
      });
      child.once('close', (code, killed) => {
        if (problem) {finish(problem); return;}
        if (code !== 0 || killed || signal.aborted) {finish(signal.aborted ? aborted() : new Error(ERROR)); return;}
        try {
          const answer = JSON.parse(bytes.toString('utf8'));
          if (!answer || typeof answer !== 'object' || Array.isArray(answer) || Object.keys(answer).length !== 3 || answer.type !== 'download-mark-reply' || answer.id !== id || answer.marked !== true) throw new Error(ERROR);
          finish();
        } catch {finish(new Error(ERROR));}
      });
      if (signal.aborted) stop();
      child.stdin!.end(JSON.stringify({id, url: url.href}) + '\n');
    });
  };
}
export async function markOwnedDownload(file: FileHandle, url: string, signal: AbortSignal): Promise<void> {
  const executable = process.env.HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE;
  const authorize = () => {
    if (typeof executable !== 'string' || !path.isAbsolute(executable) || process.env.HYDOR_DESKTOP_DOWNLOAD_EXECUTABLE !== executable || process.platform !== 'darwin' || desktop?.platform !== 'mac' || process.env.HYDOR_DESKTOP_FLAVOR !== 'tauri' || process.env.HYDOR_OWNED_BROWSER !== 'streamed' || process.env.HYDOR_DESKTOP_DOWNLOAD_MARKER !== 'fd-v1' || process.connected !== true) throw new Error('Download protection requires the owned desktop backend.');
  };
  authorize();
  await downloadMarker({executable: executable!, authorize})(file, url, signal);
}
