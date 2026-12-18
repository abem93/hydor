// Each pane owns its queue; replacing it drops unsent input instead of moving it to another tab.
import type {BrowserInput} from '@shared/browser';
export class BrowserInputQueue {
  private queue: BrowserInput[] = [];
  private busy = false;
  private closed = false;
  constructor(private deliver: (events: BrowserInput[]) => Promise<unknown>) {}
  open() { this.closed = false; }
  close() { this.closed = true; this.queue = []; }

  push(e: BrowserInput) {
    if (this.closed) return;
    const last = this.queue[this.queue.length - 1];
    if (e.t === 'mouse' && e.type === 'move' && last?.t === 'mouse' && last.type === 'move') this.queue[this.queue.length - 1] = e;
    else if (e.t === 'wheel' && last?.t === 'wheel') {
      last.dx += e.dx;
      last.dy += e.dy;
    } else this.queue.push(e);
    void this.flush();
  }

  private async flush() {
    if (this.closed || this.busy || !this.queue.length) return;
    this.busy = true;
    const batch = this.queue.splice(0, 100);
    try {
      await this.deliver(batch);
    } catch {
      // Taken back meanwhile, or the browser closed: what was typed is dropped.
      this.queue = [];
    } finally {
      this.busy = false;
      if (this.queue.length) void this.flush();
    }
  }
}

