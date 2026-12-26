import type {FilterPause} from './owned-adblock-network.ts';

export interface RequestApproval {
  current(): boolean;
  /** Ownership after an acknowledged effect; never authorizes a new request. */
  finishing?(): boolean;
  check(): Promise<string | null>;
  blocked(why: string): void;
}
interface RequestFilter {
  respond(pause: FilterPause, session: string | undefined, approved: () => boolean, finishing?: () => boolean): Promise<boolean>;
}
interface DispatcherOptions {
  resourceOwns(session?: string): boolean;
  approval(pause: FilterPause, session?: string): RequestApproval;
  send(method: string, params: {requestId: string; errorReason?: string}, session?: string): Promise<unknown>;
  fatal(error: Error): void;
}
/** One guarded response path; transfer sessions keep their own responder. No application route exposes this object. */
export class OwnedRequestDispatcher {
  private pending = new Map<string, Promise<void>>();
  private filtering?: RequestFilter;
  private closed = false;
  constructor(private options: DispatcherOptions, private limit = 4096) {
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 4096) throw new Error('Invalid request admission limit');
  }
  setFilter(filtering?: RequestFilter) {
    if (this.closed) throw new Error('The request dispatcher has closed');
    this.filtering = filtering;
  }
  private stop(error: Error) {
    if (this.closed) return;
    this.close();try {this.options.fatal(error);} catch {}
  }
  dispatch(pause: FilterPause, session?: string): Promise<void> {
    if (this.closed || this.options.resourceOwns(session)) return Promise.resolve();
    const response = pause.responseStatusCode !== undefined || pause.responseErrorReason !== undefined;
    const key = JSON.stringify([session ?? null, pause.requestId, response]);
    const existing = this.pending.get(key);if (existing) return existing;
    if (this.pending.size >= this.limit) {this.stop(new Error('Too many browser requests are paused'));return Promise.resolve();}
    const operation = Promise.resolve().then(() => this.run(pause, session, response)).finally(() => this.pending.delete(key));
    this.pending.set(key, operation);return operation;
  }
  private async run(pause: FilterPause, session: string | undefined, response: boolean) {
    if (this.closed || this.options.resourceOwns(session)) return;
    let approval: RequestApproval | undefined, why: string | null = null;
    const changed = 'The browser request ownership or approval policy changed';
    try {
      approval = this.options.approval(pause, session);
      if (!approval.current()) why = changed;
      else {why = await approval.check();if (!approval.current()) why = changed;}
    } catch {why = 'The browser request approval check could not finish';}
    if (this.closed) return;
    const deny = async (reason: string) => {
      try {approval?.blocked(reason);} catch {}
      try {await this.options.send('Fetch.failRequest', {requestId: pause.requestId, errorReason: 'BlockedByClient'}, session);} catch {}
    };
    if (why) {await deny(why);return;}
    try {
      if (await this.filtering?.respond(pause, session, () => {try {return !this.closed && approval?.current() === true;} catch {return false;}}, () => {try {return !this.closed && (approval?.finishing ? approval.finishing() : approval?.current()) === true;} catch {return false;}})) return;
    } catch (error) {
      // A filter may already have fulfilled the request or taken its body. Never answer it again.
      this.stop(error instanceof Error ? error : new Error('The browser filter response failed'));return;
    }
    if (this.closed) return;
    let current = false;try {current = approval?.current() === true;} catch {}
    if (!current) {await deny(changed);return;}
    try {await this.options.send(response ? 'Fetch.continueResponse' : 'Fetch.continueRequest', {requestId: pause.requestId}, session);} catch {}
  }
  close() {this.closed = true;this.filtering = undefined;this.pending.clear();}
}
