// The persisted half of a session view: closed transcripts and an active transcript parsed as it grows.
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { joinedNews } from '../shared/children.ts';
import type { Agent, TimelineItem, TimelinePage } from '../shared/types.ts';
import { agentRoots, config } from './config.ts';
import { ClaudeParser } from './history/claude.ts';
import { CodexParser } from './history/codex.ts';
import { AcpParser } from './history/acp.ts';
import { previewItem } from './history/common.ts';
import { LineSplitter } from './runner/frames.ts';

const CHUNK = 4 << 20;
const WHOLE_CAP = 1500;

type TranscriptPart = { key: string; agent: Agent; path: string | null };
type ItemLocation = TranscriptPart & { item: TimelineItem; originalId: string; active: boolean; acpAgent?: string };

/** A message from the user, which opens a turn (as the timeline groups them); not a Hydor subagent's news that came in the middle of one. */
const startsTurn = (it: TimelineItem | undefined) => !!it && it.kind === 'user' && it.meta !== 'note' && it.meta !== 'command-output' && !joinedNews(it);

/** Assign IDs in transcript order so that adding a part cannot rename an item from an earlier one. */
function uniqueId(originalId: string, part: number, taken: (id: string) => boolean): string {
  if (!taken(originalId)) return originalId;
  const scoped = `part:${part}:${JSON.stringify(originalId)}`;
  let id = scoped;
  for (let n = 2; taken(id); n++) id = `${scoped}:${n}`;
  return id;
}

/** Where Claude Code keeps the transcript for a session started in `cwd` (by the account whose history is `projectsDir`). */
export function claudeTranscriptPath(cwd: string, sessionId: string, projectsDir = config.claudeProjectsDir): string {
  return path.join(projectsDir, cwd.replace(/[^a-zA-Z0-9]/g, '-'), `${sessionId}.jsonl`);
}

export function findClaudeTranscript(sessionId: string): string | null {
  for (const root of agentRoots.claudeProjects) {
    try {
      for (const dir of fs.readdirSync(root)) {
        const p = path.join(root, dir, `${sessionId}.jsonl`);
        if (fs.existsSync(p)) return p;
      }
    } catch {}
  }
  return null;
}

/**
 * Emits 'items' (changed items) whenever new transcript lines were parsed.
 */
export class Timeline extends EventEmitter {
  /** The active transcript's parser, with native IDs and sequence numbers. Use items for combined history. */
  parser: ClaudeParser | CodexParser | AcpParser;
  private closedItems: TimelineItem[] = [];
  private closedLocations = new Map<string, ItemLocation>();
  private partsLoaded = false;
  /** The active part's displayed IDs, by native ID, and their local sequence numbers. */
  private activeIdByNative = new Map<string, string>();
  private activeSeqById = new Map<string, number>();
  private offset = 0;
  private splitter = new LineSplitter();
  private watcher: fs.FSWatcher | null = null;
  private poll: NodeJS.Timeout | null = null;
  private reading: Promise<void> | null = null;
  private again = false;
  private finished = false;
  /** Retain a completed live turn while its transcript is still catching up. */
  private turnClosed = false;
  private disposed = false;
  /** When a missing transcript was last looked for elsewhere. */
  private lookedAt = 0;
  loaded = false;
  lastUsed = Date.now();
  subscribers = 0;

  constructor(
    public readonly key: string,
    public readonly agent: Agent,
    public filePath: string | null,
    private readonly previousParts: readonly TranscriptPart[] = [],
  ) {
    super();
    this.parser = this.newParser();
  }

  /** A Claude Code subagent's transcript (claude:agent-<id>) is all sidechain entries: its own conversation. */
  private newParser(): ClaudeParser | CodexParser | AcpParser {
    const o = { retain: true, collectChunks: false };
    if (this.agent === 'claude') return new ClaudeParser({ ...o, sidechain: this.key.startsWith('claude:agent-') });
    return this.agent === 'codex' ? new CodexParser(o) : new AcpParser(o);
  }

  /** The session's goal as its transcript tells it, while one is set and not met or cleared. */
  goal() {
    return this.parser.goal;
  }

  /** Reads everything written so far and starts following the file. */
  async load(live: boolean): Promise<void> {
    await this.readMore();
    if (this.disposed) return;
    this.loaded = true;
    if (!live) this.finish();
    this.follow();
  }

  private async readPreviousParts() {
    const items: TimelineItem[] = [];
    const locations = new Map<string, ItemLocation>();
    const taken = (id: string) => locations.has(id);
    for (const [index, part] of this.previousParts.entries()) {
      const old = new Timeline(part.key, part.agent, part.path);
      await old.readOnce(false);
      if (this.disposed) return;
      old.finish();
      const acpAgent = old.parser instanceof AcpParser ? old.parser.summary.acpAgent : undefined;
      for (const native of old.parser.items) {
        const id = uniqueId(native.id, index, taken);
        const item = id === native.id && items.length === native.seq ? native : { ...native, id, seq: items.length };
        items.push(item);
        locations.set(id, { ...part, path: old.filePath, item, originalId: native.id, active: false, acpAgent });
      }
    }
    this.closedItems = items;
    this.closedLocations = locations;
    this.partsLoaded = true;
  }

  setPath(p: string) {
    if (this.filePath === p) return;
    this.filePath = p;
    this.unfollow();
    this.follow();
    this.poke();
  }

  /** Closes the last turn once the session is no longer running. */
  finish() {
    if (this.finished) return;
    this.finished = true;
    this.turnClosed = true;
    this.parser.finish();
    this.flush();
  }

  /** New activity; the transcript may be about to change. */
  reopen() {
    this.finished = false;
    this.turnClosed = false;
  }

  endTurn() {
    this.turnClosed = true;
    if (this.parser instanceof ClaudeParser) {
      this.parser.endTurn();
      this.flush();
    }
  }

  private follow() {
    if (this.poll || this.disposed) return;
    // inotify catches appends immediately; the poll covers files that appear later or odd filesystems.
    this.poll = setInterval(() => this.poke(), 1500);
    this.tryWatch();
  }

  private tryWatch() {
    if (this.watcher || this.disposed || !this.filePath || !fs.existsSync(this.filePath)) return;
    try {
      this.watcher = fs.watch(this.filePath, { persistent: false }, () => this.poke());
      this.watcher.on('error', () => {
        this.watcher?.close();
        this.watcher = null;
      });
    } catch {
      this.watcher = null;
    }
  }

  unfollow() {
    this.watcher?.close();
    this.watcher = null;
    if (this.poll) clearInterval(this.poll);
    this.poll = null;
  }

  poke() {
    if (this.disposed) return;
    if (this.reading) {
      this.again = true;
      return;
    }
    this.readMore().catch(() => {});
  }

  readMore(): Promise<void> {
    if (this.disposed) return Promise.resolve();
    if (this.reading) {
      this.again = true;
      return this.reading;
    }
    this.reading = (async () => {
      if (this.previousParts.length && !this.partsLoaded) await this.readPreviousParts();
      do {
        this.again = false;
        if (this.disposed) return;
        await this.readOnce();
      } while (this.again);
    })().finally(() => {
      this.reading = null;
    });
    return this.reading;
  }

  private async readOnce(follow = true) {
    const file = this.filePath;
    if (!file) return;
    let st: fs.Stats;
    try {
      st = await fs.promises.stat(file);
    } catch {
      const found = this.relocatedPath(file);
      if (found && follow) this.setPath(found);
      else if (found) {
        this.filePath = found;
        await this.readOnce(false);
      }
      return;
    }
    if (follow) this.tryWatch();
    if (st.size < this.offset) {
      // Rewritten (e.g. deleted and recreated): start over.
      this.offset = 0;
      this.splitter = new LineSplitter();
      this.parser = this.newParser();
      this.activeIdByNative.clear();
      this.activeSeqById.clear();
      this.emit('reset');
    }
    if (st.size === this.offset) return;
    const fh = await fs.promises.open(file, 'r');
    try {
      const buf = Buffer.allocUnsafe(CHUNK);
      while (!this.disposed && this.offset < st.size) {
        const { bytesRead } = await fh.read(buf, 0, Math.min(CHUNK, st.size - this.offset), this.offset);
        if (bytesRead <= 0) break;
        const at = this.offset;
        this.offset += bytesRead;
        // Line offsets let a message's images be read back from the transcript when shown.
        this.splitter.pushAt(Buffer.from(buf.subarray(0, bytesRead)), at, (line, off) => this.parser.feed(line, off));
        // Let other requests run between chunks of a large transcript.
        await new Promise((r) => setImmediate(r));
      }
    } finally {
      await fh.close();
    }
    if (this.turnClosed && this.parser instanceof ClaudeParser) this.parser.endTurn();
    this.flush();
  }

  /**
   * A Claude session's transcript is followed from before the CLI writes it, where it is expected. Should it
   * turn up elsewhere (another account's folder, a folder named otherwise), it is found by its name there and
   * followed, so the page never waits on a file that will not come (its steps would show running forever).
   */
  private relocatedPath(file: string): string | null {
    if (this.agent !== 'claude' || Date.now() - this.lookedAt < 1000) return null;
    this.lookedAt = Date.now();
    const found = findClaudeTranscript(path.basename(file, '.jsonl'));
    return found !== file ? found : null;
  }

  /** What changed since the last time; `initial` while the transcript is first read (the server's own listeners hear
   * it, pages fetch what they show of it themselves). */
  private flush() {
    const changed = this.parser.takeDirty();
    if (!changed.length) return;
    this.indexActiveItems();
    this.emit('items', this.closedItems.length ? changed.map((item) => this.presentActive(item)) : changed, !this.loaded);
  }

  /** Dirty items can include updates to earlier rows. Assign IDs in seq order, independent of those events. */
  private indexActiveItems() {
    if (!this.closedItems.length) return;
    for (let seq = this.activeIdByNative.size; seq < this.parser.items.length; seq++) {
      const nativeId = this.parser.items[seq].id;
      const id = this.availableActiveId(nativeId);
      this.activeIdByNative.set(nativeId, id);
      this.activeSeqById.set(id, seq);
    }
  }

  private availableActiveId(nativeId: string): string {
    return uniqueId(nativeId, this.previousParts.length, (id) => this.closedLocations.has(id) || this.activeSeqById.has(id));
  }

  /** The displayed ID for an active item or a live overlay entry awaiting its transcript line. */
  activeItemId(nativeId: string): string {
    if (!this.closedItems.length) return nativeId;
    this.indexActiveItems();
    return this.activeIdByNative.get(nativeId) ?? this.availableActiveId(nativeId);
  }

  private presentActive(item: TimelineItem): TimelineItem {
    return this.closedItems.length ? { ...item, id: this.activeIdByNative.get(item.id) ?? item.id, seq: this.closedItems.length + item.seq } : item;
  }

  /** The active transcript's items in native order, with native IDs and sequence numbers. */
  get activeItems(): TimelineItem[] {
    return this.parser.items;
  }

  /** All items in transcript order, with IDs and sequence numbers as published to the session view. */
  get items(): TimelineItem[] {
    if (!this.closedItems.length) return this.activeItems;
    this.indexActiveItems();
    return this.closedItems.concat(this.parser.items.map((item) => this.presentActive(item)));
  }

  get total(): number {
    return this.closedItems.length + this.parser.items.length;
  }

  /**
   * Items before `before` (the end when not given): `limit` of them, or with `whole`, reaching back to
   * the message that began the turn they start in, so a page holds whole turns and shows as more
   * conversation rather than more hidden steps (within WHOLE_CAP, for turns of thousands of steps).
   */
  page(before: number | undefined, limit: number, whole = false): TimelinePage {
    this.indexActiveItems();
    const offset = this.closedItems.length;
    const total = this.total;
    const end = Math.max(0, Math.min(before ?? total, total));
    let start = Math.max(0, end - limit);
    if (whole) {
      const floor = Math.max(0, end - WHOLE_CAP);
      while (start > floor && !startsTurn(this.closedItems[start] ?? this.parser.items[start - offset])) start--;
    }
    const items = this.closedItems.slice(start, end).map(previewItem);
    for (const item of this.parser.items.slice(Math.max(0, start - offset), Math.max(0, end - offset))) items.push(previewItem(this.presentActive(item)));
    return { items, total, start };
  }

  item(id: string): TimelineItem | undefined {
    return this.itemLocation(id)?.item;
  }

  /** Look up a displayed ID for images or native actions. key identifies the closed part, or this Timeline when active. */
  itemLocation(id: string): ItemLocation | undefined {
    const closed = this.closedLocations.get(id);
    if (closed) return closed;
    this.indexActiveItems();
    const seq = this.activeSeqById.get(id);
    const native = this.closedItems.length
      ? (seq === undefined ? undefined : this.parser.items[seq])
      : this.parser.items.find((item) => item.id === id);
    return native && { item: this.presentActive(native), key: this.key, agent: this.agent, path: this.filePath, originalId: native.id, active: true };
  }

  /** Has the active parser seen this native ID? Used to prune optimistic items from the live adapter. */
  has(id: string): boolean {
    return this.parser.has(id);
  }

  /** Recent user prompts, used to match optimistic messages with the stored ones. */
  userTexts(sinceTs: number): string[] {
    const out: string[] = [];
    const items = this.activeItems;
    for (let i = items.length - 1; i >= 0 && out.length < 20; i--) {
      const it = items[i];
      if (it.kind === 'user') {
        if ((it.ts ?? 0) < sinceTs) break;
        out.push(it.text);
      }
    }
    return out;
  }

  dispose() {
    this.disposed = true;
    this.unfollow();
    this.removeAllListeners();
  }
}
