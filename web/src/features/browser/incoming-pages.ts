/** Opens accepted desktop links sequentially so navigation cannot coalesce a batch. */
export class IncomingPages {
  private queue: string[] = [];
  private running = false;
  private work: Promise<void> = Promise.resolve();
  constructor(
    private here: () => boolean,
    private open: (url: string) => Promise<unknown>,
    private show: () => void,
    private failed: (error: unknown) => void,
  ) {}
  enqueue(url: string): boolean {
    if (!this.here() || !/^(https?|file):\/\//i.test(url)) return true;
    if (this.queue.length + Number(this.running) >= 32) return false;
    this.queue.push(url);
    if (!this.running) { this.running = true; this.work = this.drain(); }
    return true;
  }
  private async drain() {
    try {
      while (this.queue.length) {
        if (!this.here()) { this.queue = []; return; }
        const url = this.queue.shift()!;
        try { await this.open(url); if (this.here()) this.show(); }
        catch (error) { try { this.failed(error); } catch {} }
      }
    } finally { this.running = false; }
  }
  settled() { return this.work; }
}
