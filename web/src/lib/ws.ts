import type { ServerEvent } from '@shared/types';
import { machineBase, machineId } from './machine';

type Handler = (e: ServerEvent) => void;

/** An event socket (the app has one per machine it hears from). Reconnects with backoff and re-subscribes. */
class LiveSocket {
  constructor(private path: string) {}

  private ws: WebSocket | null = null;
  private subs = new Map<string, number>();
  private handlers = new Set<Handler>();
  private statusHandlers = new Set<(up: boolean) => void>();
  private backoff = 500;
  private timer: number | null = null;
  private stopped = true;
  /** The settings this page's browser keeps (lib/device.ts), told again each time the socket opens. */
  private report: unknown = null;
  private detach: (() => void) | null = null;
  private lastActivity = 0;
  private visible = () => {
    const quiet = Date.now() - this.lastActivity;
    if (document.visibilityState === 'visible' && !this.stopped && (!this.up || quiet >= 30_000 || quiet < 0)) this.reconnectNow();
  };
  private online = () => { if (!this.stopped) this.reconnectNow(); };
  up = false;

  start() {
    if (!this.stopped) return;
    this.stopped = false;
    this.connect();
    document.addEventListener('visibilitychange', this.visible);
    window.addEventListener('online', this.online);
  }

  stop() {
    this.stopped = true;
    document.removeEventListener('visibilitychange', this.visible);
    window.removeEventListener('online', this.online);
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
    this.replace();
  }

  private replace() {
    const previous = this.ws;
    this.ws = null;
    this.detach?.();
    this.detach = null;
    this.setUp(false);
    previous?.close();
  }

  private reconnectNow() {
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
    this.backoff = 500;
    this.replace();
    this.connect();
  }

  private connect() {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;
    if (this.stopped) return;
    const url = `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}${this.path}`;
    const ws = new WebSocket(url);
    this.ws = ws;
    let pinger: number | null = null;
    const current = () => this.ws === ws && !this.stopped;
    let deadline: number | null = window.setTimeout(() => { if (current()) this.reconnectNow(); }, 15_000);
    const cleanup = () => {
      if (pinger !== null) window.clearInterval(pinger);
      if (deadline !== null) window.clearTimeout(deadline);
      pinger = deadline = null;
    };
    this.detach = cleanup;
    ws.onopen = () => {
      if (!current()) return;
      if (deadline !== null) window.clearTimeout(deadline);
      deadline = null;
      this.lastActivity = Date.now();
      this.backoff = 500;
      this.setUp(true);
      if (!current()) return;
      for (const key of this.subs.keys()) ws.send(JSON.stringify({ t: 'sub', key }));
      if (this.report) ws.send(JSON.stringify({ t: 'device', device: this.report }));
      pinger = window.setInterval(() => ws.readyState === WebSocket.OPEN && ws.send('{"t":"ping"}'), 25_000);
    };
    ws.onmessage = (m) => {
      if (!current()) return;
      this.lastActivity = Date.now();
      let e: ServerEvent;
      try {
        e = JSON.parse(m.data);
      } catch {
        return;
      }
      for (const h of this.handlers) h(e);
    };
    ws.onclose = () => {
      cleanup();
      if (!current()) return;
      this.ws = null;
      this.detach = null;
      this.setUp(false);
      if (this.stopped) return;
      this.timer = window.setTimeout(() => this.connect(), this.backoff);
      this.backoff = Math.min(this.backoff * 1.8, 10_000);
    };
  }

  private setUp(up: boolean) {
    if (this.up === up) return;
    this.up = up;
    for (const h of this.statusHandlers) h(up);
  }

  on(h: Handler) {
    this.handlers.add(h);
    return () => {
      this.handlers.delete(h);
    };
  }

  onStatus(h: (up: boolean) => void) {
    this.statusHandlers.add(h);
    return () => {
      this.statusHandlers.delete(h);
    };
  }

  /** Tells the server the settings this page's browser keeps (lib/device.ts), now and whenever the socket opens again. */
  device(report: unknown) {
    this.report = report;
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ t: 'device', device: report }));
  }

  /** Reference-counted subscription to a session (or '@system'). */
  sub(key: string) {
    const n = (this.subs.get(key) ?? 0) + 1;
    this.subs.set(key, n);
    if (n === 1 && this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ t: 'sub', key }));
    return () => {
      const left = (this.subs.get(key) ?? 1) - 1;
      if (left <= 0) {
        this.subs.delete(key);
        if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ t: 'unsub', key }));
      } else this.subs.set(key, left);
    };
  }
}

/** The socket of the machine this page shows. */
export const live = new LiveSocket(`${machineBase}/ws`);

/** On another machine's pages: this server's own socket too, for notices from every machine (away: it only listens, so this server is not being looked at). */
export const ownLive = machineId ? new LiveSocket('/ws?away=1') : null;
