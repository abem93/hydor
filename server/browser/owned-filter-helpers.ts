import {isFilterPartition, type FilterPartition} from './owned-filter-partition.ts';
import {OwnedFilterWorkers} from './owned-filter-workers.ts';
import type {Cdp} from './cdp.ts';
import {OwnedFilterDocuments} from './owned-filter-documents.ts';
import {verifyFilterHelper, type FilterHelperResource} from './owned-filter-resource.ts';
import type {OwnedResourceTargets, ResourceContext} from './owned-resource-targets.ts';
import type {ResourceTarget} from './owned-resource-request.ts';
interface Helper {
  partition: FilterPartition;
  context?: ResourceContext;
  accepting: boolean;
  opening?: Promise<OwnedFilterDocuments>;
  documents?: OwnedFilterDocuments;
  target?: ResourceTarget;
  offClose?: () => void;
  cleaning?: Promise<void>;
  workers?:OwnedFilterWorkers;
}
interface HelperOptions {
  current(): boolean;
  partition(id?: string): FilterPartition;
  disposeContext(id: string): Promise<void>;
  fatal(error: Error): void;
  now?: () => number;
  workers?:Pick<Cdp,'send'>;
}
/** Owns the fixed helper's normal/private leases. Context IDs come only from this host's native allocations. */
export class OwnedFilterHelpers {
  private normal: Helper;
  private contexts = new Map<string, Helper>();
  private disposals = new Map<string, Promise<void>>();
  private closed = false;
  private terminal = false;
  private closing?: Promise<void>;
  constructor(private targets: Pick<OwnedResourceTargets, 'open' | 'context' | 'disposeContext'>, private resource: FilterHelperResource, private options: HelperOptions) {
    verifyFilterHelper(resource);
    const partition = options.partition();if (!isFilterPartition(partition)) throw new Error('Invalid normal filter partition');
    this.normal = {accepting: true, partition};
  }
  private stop(error: Error) {if (!this.terminal) {this.shutdown();try {this.options.fatal(error);} catch {}}}
  private check(helper?: Helper) {
    if (this.closed || !this.options.current() || helper?.accepting === false) throw new Error('The browser filter helper has closed');
    try {verifyFilterHelper(this.resource);} catch (error) {this.stop(error as Error);throw error;}
  }
  hasContext(id: string): boolean {return this.contexts.has(id) || this.disposals.has(id);}
  registerContext(id: string, current: () => boolean) {
    this.check();
    if (typeof id !== 'string' || !id || id.length > 256 || this.hasContext(id) || this.contexts.size >= 8) throw new Error('Invalid or excessive private helper context');
    const partition = this.options.partition(id);
    if (!isFilterPartition(partition) || partition === this.normal.partition || [...this.contexts.values()].some(helper => helper.partition === partition)) throw new Error('Invalid private filter partition');
    const context = this.targets.context(id, current);this.contexts.set(id, {context, partition, accepting: true});
  }
  private clean(helper: Helper): Promise<void> {
    helper.accepting = false;helper.offClose?.();helper.offClose = undefined;
    return helper.cleaning ??= (async () => {
      await helper.workers?.close();helper.workers=undefined;
      if (helper.documents) await helper.documents.close();
      else await helper.target?.close();
      helper.documents = undefined;helper.target = undefined;
    })();
  }
  open(id?: string): Promise<OwnedFilterDocuments> {
    let helper: Helper;
    try {
      helper = id === undefined ? this.normal : this.contexts.get(id)!;
      if (!helper) throw new Error('Unknown private helper context');this.check(helper);
    } catch (error) {return Promise.reject(error);}
    if (helper.documents) return Promise.resolve(helper.documents);
    if (helper.opening) return helper.opening;
    const opening = (async () => {
      try {
        const target = await this.targets.open(helper.context);helper.target = target;
        helper.offClose = target.onClose(() => {if (!this.closed && helper.accepting) this.stop(new Error('The browser filter helper disconnected'));});
        this.check(helper);await target.send('Page.enable', {}, 2000);this.check(helper);
        const navigation = await target.send('Page.navigate', {url: 'chrome-extension://' + this.resource.id + '/helper.html'}, 5000);
        this.check(helper);if (navigation.errorText) throw new Error('The browser filter helper could not load');
        const now = this.options.now ?? Date.now, end = now() + 5000;
        for (;;) {
          this.check(helper);if (now() >= end) throw new Error('The browser filter helper did not become ready');
          const result = await target.send('Runtime.evaluate', {
            expression: `location.href===${JSON.stringify('chrome-extension://' + this.resource.id + '/helper.html')}&&chrome.runtime?.id===${JSON.stringify(this.resource.id)}&&chrome.extension?.inIncognitoContext===${!!helper.context}&&typeof chrome.scripting?.insertCSS==='function'&&typeof chrome.scripting?.removeCSS==='function'`,
            returnByValue: true,
          }, Math.max(1, Math.min(2000, end - now())));
          this.check(helper);
          if (!result.exceptionDetails && result.result?.value === true) break;
          await new Promise(resolve => setTimeout(resolve, 10));
        }
        if(this.options.workers)helper.workers=await OwnedFilterWorkers.start(target,this.options.workers,this.resource.id,id,()=>!this.closed&&helper.accepting&&this.options.current(),error=>this.stop(error));
        helper.documents = new OwnedFilterDocuments(this.resource.id, !!helper.context, target, error => this.stop(error), helper.partition);
        this.check(helper);return helper.documents;
      } catch (error) {
        const retiring = !helper.accepting || this.closed;
        await this.clean(helper).catch(cleanup => this.stop(cleanup as Error));
        if (!retiring) this.stop(error as Error);throw error;
      }
    })();
    helper.opening = opening;void opening.catch(() => {});return opening;
  }
  disposeContext(id: string): Promise<void> {
    const previous = this.disposals.get(id);if (previous) return previous;
    const helper = this.contexts.get(id);
    if (!helper) return Promise.reject(new Error('Unknown private helper context'));
    helper.accepting = false;
    const operation = (async () => {
      try {
        await helper.opening?.catch(() => {});await this.clean(helper);
        await this.targets.disposeContext(helper.context!);
        await this.options.disposeContext(id);
        this.contexts.delete(id);
      } catch (error) {this.stop(error as Error);throw error;}
    })();
    this.disposals.set(id, operation);
    for (const key of this.disposals.keys()) {
      if (this.disposals.size <= 64) break;
      if (!this.contexts.has(key)) this.disposals.delete(key);
    }
    void operation.catch(() => {});return operation;
  }
  close(): Promise<void> {
    if (this.terminal) return Promise.resolve();
    if (this.closing) return this.closing;
    this.closed = true;const helpers = [this.normal, ...this.contexts.values()];
    for (const helper of helpers) helper.accepting = false;
    this.closing = (async () => {
      try {
        await Promise.all(helpers.map(async helper => {await helper.opening?.catch(() => {});await this.clean(helper);}));
        await Promise.all(helpers.filter(helper => helper.context).map(helper => this.targets.disposeContext(helper.context!)));
        this.contexts.clear();this.terminal = true;
      } catch (error) {this.stop(error as Error);throw error;}
    })();
    return this.closing;
  }
  shutdown() {
    if (this.terminal) return;this.closed = true;this.terminal = true;
    for (const helper of [this.normal, ...this.contexts.values()]) {
      helper.accepting = false;helper.offClose?.();helper.offClose = undefined;helper.workers?.shutdown();helper.workers=undefined;helper.documents?.shutdown();helper.documents = undefined;helper.target = undefined;
    }
    this.contexts.clear();this.disposals.clear();
  }
}
