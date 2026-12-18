/** Coalesces focus changes while selection is in flight; at most one later target is retained. */
export class SplitFocus {
  private wanted: string | undefined;
  private running = false;
  private alive = true;
  private work: Promise<void> = Promise.resolve();
  constructor(
    private active: () => string | undefined,
    private valid: (id: string) => boolean,
    private select: (id: string) => Promise<void>,
    private failed: (error: unknown) => void,
  ) {}
  focus(id: string) {
    if (!this.alive || !this.valid(id)) return;
    this.wanted = id;
    if (!this.running) {
      this.running = true;
      this.work = this.drain();
    }
  }
  private async drain() {
    try {
      while (this.alive && this.wanted !== undefined) {
        const id = this.wanted;
        this.wanted = undefined;
        if (!this.valid(id) || this.active() === id) continue;
        try { await this.select(id); } catch (error) { this.failed(error); }
      }
    } finally { this.running = false; }
  }
  settled() { return this.work; }
  dispose() { this.alive = false; this.wanted = undefined; }
}
