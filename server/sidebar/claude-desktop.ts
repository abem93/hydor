import { constants } from 'node:fs';
import { lstat, open, readdir } from 'node:fs/promises';
import path from 'node:path';

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const metadataName = /^local_[\w-]+\.json$/;
const MAX_METADATA = 4 * 1024 * 1024;

interface Reference {
  transcript: string;
  parent?: string;
}

async function entries(dir: string) {
  return readdir(dir, { withFileTypes: true }).catch(() => []);
}

/** Claude Desktop's side sessions are full conversations. Their links live outside the transcripts. */
export class ClaudeDesktopParents {
  private files = new Map<string, { stamp: string; reference?: Reference }>();
  private parents = new Map<string, string>();
  private pending?: Promise<void>;
  private loaded = false;

  constructor(private support: string, private changed: (keys: string[]) => void) {}

  parentOf(key: string): string | undefined {
    return this.parents.get(key);
  }

  refresh(): Promise<void> {
    return this.pending ??= this.scan().finally(() => {
      this.pending = undefined;
    });
  }

  private async reference(file: string, id: string): Promise<Reference | undefined> {
    try {
      const st = await lstat(file);
      if (!st.isFile()) return;
      const stamp = `${st.ino}:${st.size}:${st.mtimeMs}:${st.ctimeMs}`;
      const cached = this.files.get(file);
      if (cached?.stamp === stamp) return cached.reference;
      const handle = await open(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
      let reference: Reference | undefined;
      try {
        const actual = await handle.stat();
        if (!actual.isFile() || actual.size > MAX_METADATA) return;
        const bytes = Buffer.allocUnsafe(actual.size + 1);
        let length = 0;
        while (length < bytes.length) {
          const read = await handle.read(bytes, length, bytes.length - length, length);
          if (!read.bytesRead) break;
          length += read.bytesRead;
        }
        if (length > actual.size) return;
        const data = JSON.parse(bytes.subarray(0, length).toString('utf8'));
        if (data?.sessionId === id && typeof data.cliSessionId === 'string' && uuid.test(data.cliSessionId)) {
          const from = data.spawnedFrom;
          reference = {
            transcript: `claude:${data.cliSessionId.toLowerCase()}`,
            parent: from?.sideSession === true && typeof from.sessionId === 'string' ? from.sessionId : undefined,
          };
        }
      } finally {
        await handle.close();
      }
      this.files.set(file, { stamp, reference });
      return reference;
    } catch {
      return undefined;
    }
  }

  private async scan() {
    const profiles = path.join(this.support, 'Claude-profiles');
    const folders = [path.join(this.support, 'Claude'),
      ...(await entries(profiles)).filter((entry) => entry.isDirectory()).map((entry) => path.join(profiles, entry.name))];
    const seen = new Set<string>();
    const parents = new Map<string, string>();
    const conflicts = new Set<string>();
    for (const folder of folders) {
      const root = path.join(folder, 'claude-code-sessions');
      for (const account of (await entries(root)).filter((entry) => entry.isDirectory())) {
        const accountDir = path.join(root, account.name);
        for (const profile of (await entries(accountDir)).filter((entry) => entry.isDirectory())) {
          const dir = path.join(accountDir, profile.name);
          const names = (await entries(dir)).filter((entry) => entry.isFile() && metadataName.test(entry.name)).map((entry) => entry.name);
          const references = new Map<string, Reference>();
          // Keep disk reads bounded even when there are thousands of conversations.
          for (let i = 0; i < names.length; i += 8) {
            await Promise.all(names.slice(i, i + 8).map(async (name) => {
              const file = path.join(dir, name);
              const id = name.slice(0, -5);
              seen.add(file);
              const reference = await this.reference(file, id);
              if (reference) references.set(id, reference);
            }));
          }
          for (const { transcript, parent } of references.values()) {
            const key = parent && references.get(parent)?.transcript;
            if (!key || key === transcript) continue;
            const previous = parents.get(transcript);
            if (previous && previous !== key) conflicts.add(transcript);
            parents.set(transcript, key);
          }
        }
      }
    }
    for (const file of this.files.keys()) if (!seen.has(file)) this.files.delete(file);
    for (const key of conflicts) parents.delete(key);
    const changed = new Set<string>();
    for (const [key, parent] of parents) if (parent !== this.parents.get(key)) changed.add(key);
    for (const key of this.parents.keys()) if (!parents.has(key)) changed.add(key);
    this.parents = parents;
    if (this.loaded && changed.size) this.changed([...changed]);
    this.loaded = true;
  }
}
