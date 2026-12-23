// Writes an owned-browser response into a caller-held part file. The job adapter owns path validation and the fd.
import type {FileHandle} from 'node:fs/promises';
import type {GrabResume} from '../desktop.ts';
import {ownedGrabHelpers} from './owned-grab-helpers.ts';
import type {ResourceOptions} from './owned-resource-request.ts';

export interface TransferProgress {
  name: string;
  received: number;
  total?: number;
  etag: string;
  lastModified: string;
  urlChain: string[];
  restarted: boolean;
}
export interface TransferOptions {
  url: string;
  file: FileHandle;
  request(url: string, options: ResourceOptions): Promise<Response>;
  signal: AbortSignal;
  resume?: GrabResume;
  had?: boolean;
  /** Applies the platform download protection to this same open file. Failure prevents completion. */
  mark(file: FileHandle, url: string, signal: AbortSignal): Promise<void>;
  progress(value: TransferProgress): void;
}
const stopped = () => new DOMException('The download was stopped', 'AbortError');
const integer = (raw: string | null): number | undefined => {
  if (raw === null) return undefined;
  if (!/^\d+$/.test(raw)) throw new Error('Invalid download length');
  const n = Number(raw);
  if (!Number.isSafeInteger(n)) throw new Error('Invalid download length');
  return n;
};
const check = (signal: AbortSignal) => {if (signal.aborted) throw stopped();};
const web = (raw: string) => {
  const url = new URL(raw);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Invalid download address');
  return url.href;
};

/** No completion result is returned until bytes, length, fsync and platform marking have all succeeded. */
export async function transferResource(o: TransferOptions): Promise<TransferProgress> {
  if (typeof o.mark !== 'function') throw new Error('Download protection is required');
  check(o.signal);
  const url = web(o.url), stat = await o.file.stat();
  if (!stat.isFile() || !Number.isSafeInteger(stat.size)) throw new Error('Invalid download part');
  const r = o.resume;
  const offset = r && r.etag && !r.etag.startsWith('W/') && r.lastModified &&
    Number.isSafeInteger(r.total) && r.total > stat.size && stat.size > 0 &&
    Array.isArray(r.urlChain) && r.urlChain[0] === url ? stat.size : 0;
  let response = await o.request(url, {signal: o.signal, headers: offset ? {Range: `bytes=${offset}-`, 'If-Range': r!.etag} : {}});
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  let complete = false;
  try {
    check(o.signal);
    const describe = (answer: Response, from: number) => {
      if (![200, 206].includes(answer.status) || !answer.body) throw new Error(`The download returned HTTP ${answer.status}`);
      const encoding = (answer.headers.get('content-encoding') ?? 'identity').trim().toLowerCase();
      const encoded = encoding !== 'identity';
      if (encoded && (!encoding || !encoding.split(',').every(value => ['gzip', 'x-gzip', 'deflate', 'br', 'zstd'].includes(value.trim())))) throw new Error('Unsupported download encoding');
      // Chromium supplies decoded bytes; representation lengths and Range validators cannot describe that saved file.
      if (encoded && answer.status === 206) throw new Error('Encoded partial downloads cannot be resumed');
      const final = web(answer.url || url), length = encoded ? undefined : integer(answer.headers.get('content-length'));
      const etag = encoded ? '' : answer.headers.get('etag') ?? '', lastModified = encoded ? '' : answer.headers.get('last-modified') ?? '';
      if (answer.status === 206) {
        const match = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(answer.headers.get('content-range') ?? '');
        if (!match) throw new Error('Invalid partial download range');
        const [start, end, size] = match.slice(1).map(x => integer(x)!);
        if (!from || start !== from || end < start || end !== size - 1 || size !== r!.total ||
            length !== end - start + 1 || etag !== r!.etag || lastModified !== r!.lastModified ||
            final !== r!.urlChain.at(-1)) throw new Error('The partial download does not match the saved file');
        return {received: from, total: size, etag, lastModified, final};
      }
      return {received: 0, total: length, etag, lastModified, final};
    };
    let description;
    try {description = describe(response, offset);}
    catch (error) {
      if (!offset || response.status !== 206) throw error;
      // Invalid resume metadata gets one clean request, never an append or an unbounded retry loop.
      await response.body?.cancel();
      check(o.signal);
      response = await o.request(url, {signal: o.signal, headers: {}});
      check(o.signal);
      description = describe(response, 0);
    }
    let {received, total} = description;
    const {etag, lastModified, final} = description;
    // A complete response replaces the old entity only after its headers have been accepted.
    if (!received) await o.file.truncate(0);
    let fallback: string;
    try {fallback = decodeURIComponent(new URL(final).pathname.split('/').at(-1) ?? '');} catch {fallback = new URL(final).pathname.split('/').at(-1) ?? '';}
    const name = (ownedGrabHelpers().dispositionName(response.headers.get('content-disposition') ?? '') || fallback).slice(0, 300);
    const restarted = (stat.size > 0 || o.had === true) && received === 0;
    const state = (): TransferProgress => ({name, received, total, etag, lastModified, urlChain: final === url ? [url] : [url, final], restarted});
    const progress = state;
    o.progress(progress());
    check(o.signal);
    reader = response.body!.getReader();
    while (true) {
      check(o.signal);
      const chunk = await reader.read();
      check(o.signal);
      if (chunk.done) break;
      if (!Number.isSafeInteger(received + chunk.value.byteLength) || (total !== undefined && received + chunk.value.byteLength > total)) throw new Error('The download exceeds its declared length');
      let written = 0;
      while (written < chunk.value.byteLength) {
        check(o.signal);
        const result = await o.file.write(chunk.value, written, chunk.value.byteLength - written, received + written);
        if (result.bytesWritten <= 0) throw new Error('The download could not be written');
        written += result.bytesWritten;
      }
      received += written;
      o.progress(progress());
    }
    if (total !== undefined && received !== total) throw new Error('The file did not arrive whole');
    if (total === undefined) {total = received; o.progress(progress());}
    check(o.signal);
    await o.file.sync();
    check(o.signal);
    await o.mark(o.file, final, o.signal);
    check(o.signal);
    await o.file.sync();
    check(o.signal);
    complete = true;
    return {...progress(), total: total ?? received};
  } finally {
    // The caller closes the fd only after this promise settles, including pause/cancel and failed marking.
    if (!complete) {
      if (reader) await reader.cancel().catch(() => {});
      else await response.body?.cancel().catch(() => {});
    }
    reader?.releaseLock();
  }
}
