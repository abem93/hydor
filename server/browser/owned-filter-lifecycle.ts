import type {BrowsingPrefs} from '../../shared/browser.ts';
import {OwnedAdblockEngine, type OwnedAdblockOptions} from './owned-adblock-engine.ts';

type Prefs = Pick<BrowsingPrefs, 'adblock' | 'cookieBanners' | 'adLists'>;
/** Backend-owned list/worker lifecycle. Browser authority stays in the host's changed callback. */
export class OwnedFilterLifecycle {
  readonly source: OwnedAdblockEngine;
  private closed = false;
  private timer: ReturnType<typeof setInterval>;
  private operations = new Set<Promise<boolean>>();
  private closing?: Promise<void>;
  constructor(options: OwnedAdblockOptions, private prefs: () => Prefs, private changed: (source: OwnedAdblockEngine) => Promise<void>) {
    this.source = new OwnedAdblockEngine(options);
    this.timer = setInterval(() => {void this.refresh().catch(error => options.log?.('The browser filter refresh could not finish', error));}, 60_000);
    this.timer.unref();
  }
  refresh(force = false): Promise<boolean> {
    if (this.closed) return Promise.resolve(false);
    const operation = this.update(force);this.operations.add(operation);
    void operation.then(() => this.operations.delete(operation), () => this.operations.delete(operation));return operation;
  }
  private async update(force: boolean): Promise<boolean> {
    this.source.configure(this.prefs());
    await this.changed(this.source);
    if (this.closed) return false;
    const ready = await this.source.refresh(force);
    if (this.closed) return false;
    await this.changed(this.source);return ready;
  }
  close(): Promise<void> {
    if (this.closing) return this.closing;
    this.closed = true;clearInterval(this.timer);
    this.closing = (async () => {try {await this.source.close();} finally {await Promise.allSettled([...this.operations]);}})();return this.closing;
  }
}
