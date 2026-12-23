// Internal scheduler adapter. The platform adapter must grant/open each exact part and provide native marking.
import type {FileHandle} from 'node:fs/promises';
import type {GrabNews} from '../desktop.ts';
import type {GrabAnswer, GrabEngine, GrabOrder} from './grabs.ts';
import {transferResource, type TransferOptions, type TransferProgress} from './owned-resource-transfer.ts';
export class UncertainGrabRelease extends Error {}
export interface GrabPart {
  file: FileHandle;
  mark: TransferOptions['mark'];
  /** Releases the path lease and closes its fd. It must settle before another attempt starts. */
  close(): Promise<void>;
}
export interface OwnedGrabGrant {
  request?: TransferOptions['request'];
  open(signal: AbortSignal): Promise<GrabPart>;
  discard(): Promise<void>;
}
export interface OwnedGrabOptions {
  request: TransferOptions['request'];
  now?(): number;
  /** Captures the exact job authority before order returns and the scheduler can remove its row. */
  prepare(order: GrabOrder): OwnedGrabGrant;
  ask(url: string, page: string): Promise<GrabAnswer>;
  /** Closes the owned browser when a file lease cannot be released with certainty. */
  fatal(error: unknown): void;
}
interface Attempt {stop: AbortController; want?: 'pause' | 'cancel' | 'reset' | 'fatal';}
interface Lane {tail: Promise<void>; attempts: Set<Attempt>;}
export class OwnedGrabEngine implements GrabEngine {
  readonly discardsParts = true;
  private lanes = new Map<string, Lane>();
  private grants = new Map<string, {file: string; grant: OwnedGrabGrant}>();
  private listeners = new Set<(e: GrabNews) => void>();
  private closed = false;
  private failClosed(error: unknown) {
    if (this.closed) return;
    this.closed = true;
    for (const lane of this.lanes.values()) for (const a of lane.attempts) {a.want = 'fatal'; a.stop.abort();}
    try {this.options.fatal(error);} catch {console.warn('[browser] The download shutdown callback failed');}
  }
  constructor(private options: OwnedGrabOptions) {}
  ask(url: string, page: string) {return this.closed ? Promise.reject(new Error('The download engine has closed')) : this.options.ask(url, page);}
  listen(fn: (e: GrabNews) => void) {this.listeners.add(fn); return () => {this.listeners.delete(fn);};}
  private emit(value: GrabNews) {
    for (const fn of [...this.listeners]) {try {fn(value);} catch {console.warn('[browser] A download listener failed');}}
  }
  private queue(key: string, lane: Lane, run: () => Promise<void>) {
    const tail = lane.tail.then(run).catch(error => {this.failClosed(error); this.emit({key, state: 'failed', gone: true, error: 'The download could not be released.'});});
    lane.tail = tail;
    void tail.then(() => {if (lane.tail === tail) this.lanes.delete(key);});
  }
  private granted(order: GrabOrder): OwnedGrabGrant {
    const key = order.key!, file = order.file!;
    const previous = this.grants.get(key);
    if (previous) {
      if (previous.file !== file) throw new Error('The download part grant changed');
      return previous.grant;
    }
    const grant = this.options.prepare(order);
    this.grants.set(key, {file, grant});
    return grant;
  }
  order(m: GrabOrder): void {
    if (this.closed) {if (m.key && (m.op === 'start' || m.op === 'resume')) this.emit({key: m.key, state: 'failed', gone: true, error: 'The download engine has closed.'}); return;}
    if (m.op === 'reset') {
      for (const [key] of this.grants) if (!this.lanes.has(key)) this.grants.delete(key);
      for (const lane of this.lanes.values()) for (const a of lane.attempts) {a.want = 'reset'; a.stop.abort();}
      return;
    }
    const key = m.key;
    if (!key) return;
    let lane = this.lanes.get(key);
    if (m.op === 'pause' || m.op === 'cancel') {
      if (lane) for (const a of lane.attempts) {a.want = m.op; a.stop.abort();}
      if (m.op === 'cancel' && m.file) {
        if (!lane) {lane = {tail: Promise.resolve(), attempts: new Set()}; this.lanes.set(key, lane);}
        let grant: OwnedGrabGrant;
        try {grant = this.granted(m);} catch (error) {if (!lane.attempts.size) this.lanes.delete(key); this.failClosed(error); return;}
        this.queue(key, lane, async () => {await grant.discard(); this.grants.delete(key);});
      }
      return;
    }
    if (m.op !== 'start' && m.op !== 'resume') return;
    if (!m.file || !m.url) {this.emit({key, state: 'failed', gone: true, error: 'The download has no file or address.'}); return;}
    if (!lane) {lane = {tail: Promise.resolve(), attempts: new Set()}; this.lanes.set(key, lane);}
    // Duplicate resume notifications cannot create simultaneous writers for the same part.
    if ([...lane.attempts].some(a => !a.stop.signal.aborted)) return;
    let grant: OwnedGrabGrant;
    try {grant = this.granted(m);} catch (error) {
      if (error instanceof UncertainGrabRelease) this.failClosed(error);
      if (!lane.attempts.size) this.lanes.delete(key);
      this.emit({key, state: 'failed', gone: true, error: 'The download part could not be granted.'});
      return;
    }
    const attempt: Attempt = {stop: new AbortController()};
    lane.attempts.add(attempt);
    const current = lane;
    this.queue(key, current, async () => {
      let reported: number | undefined, reportedTotal: number | undefined, reportedBytes = false;
      let part: GrabPart | undefined, latest: TransferProgress | undefined, result: TransferProgress | undefined, error: unknown;
      try {
        if (this.closed) throw new Error('The download engine has closed');
        if (attempt.stop.signal.aborted) throw new DOMException('The download was stopped', 'AbortError');
        part = await grant.open(attempt.stop.signal);
        if (this.closed) throw new Error('The download engine has closed');
        if (attempt.stop.signal.aborted) throw new DOMException('The download was stopped', 'AbortError');
        result = await transferResource({url: m.url!, file: part.file, request: grant.request ?? this.options.request, signal: attempt.stop.signal, resume: m.op === 'resume' ? m.resume : undefined, had: m.had, mark: part.mark,
          progress: value => {
            latest = value;
            const now = (this.options.now ?? Date.now)();
            if (reported === undefined || (!reportedBytes && value.received > 0) || value.total !== reportedTotal || now - reported >= 500) {
              reported = now; reportedTotal = value.total; reportedBytes ||= value.received > 0; this.emit({key, state: 'progress', ...value});
            }
          },
        });
      } catch (caught) {error = caught; if (caught instanceof UncertainGrabRelease) this.failClosed(caught);}
      finally {
        try {
          // A pause may interrupt a short write before the progress callback; the actual fd size is authoritative.
          if (part && !result) {
            const size = (await part.file.stat()).size;
            if (latest) latest = {...latest, received: size};
          }
        } catch (caught) {error = caught;}
        try {await part?.close();} catch (caught) {error = caught; result = undefined; this.failClosed(caught);}
        current.attempts.delete(attempt);
      }
      if (attempt.want === 'reset' && !current.attempts.size) this.grants.delete(key);
      if (attempt.want === 'cancel' || attempt.want === 'reset') return;
      if (attempt.want === 'pause' && !error) {this.emit({key, state: 'paused', ...latest}); return;}
      if (attempt.want === 'pause' && (error as Error)?.name === 'AbortError') {this.emit({key, state: 'paused', ...latest}); return;}
      if (result && !error) {this.grants.delete(key); this.emit({key, state: 'done', ...result}); return;}
      this.emit({key, state: 'failed', ...latest, gone: true, error: 'The file could not be downloaded or protected.'});
    });
  }
  /** Tests and orderly backend shutdown can wait for all current file leases to settle. */
  async settled(): Promise<void> {while (this.lanes.size) await Promise.all([...this.lanes.values()].map(lane => lane.tail));}
}
