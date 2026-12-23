// Installed plugins, given to another machine and taken from it. A built-in plugin travels as its name, one from a Git link as
// its link (the other machine gets it itself), one from a file or made here as a .zip of its files. A plugin used from a folder
// of yours is given like the others but is never overwritten on its own machine. Whether a plugin is on or off stays each
// machine's own; one that is new there is on, as a plugin added there would be.
import fs from 'node:fs';
import path from 'node:path';
import type { MachineItem } from '../../shared/machine-items.ts';
import { validPluginName, type PluginSource } from '../../shared/plugins.ts';
import { HttpError } from '../auth.ts';
import { dropPending, exportZip, inspectSource, install, packPaths, parseGitLink, updateJob } from '../plugins/index.ts';
import { builtins, installedOne, installedList, isManifest, load, loadedPlugins, rootOf, type Installed } from '../plugins/store.ts';
import { bytesOf, fileFacts, isObject, SECRET_STAYS, sigOf, type ItemKindImpl, type ItemsCtx } from './common.ts';
import type { PluginJob } from '../../shared/plugins.ts';

export const MAX_ZIP = 40 << 20;
const TOO_BIG = 'Too big to keep in step';
const WAIT_MS = 100_000;

/** What a plugin's files come to as `exportZip` packs them: the same on every machine that has the same files. */
function filesOf(root: string): { sig: string; at: number; bytes: number; secret: boolean } {
  const lines: string[] = [];
  let at = 0;
  let bytes = 0;
  let secret = false;
  for (const f of packPaths(root)) {
    try {
      const st = fs.statSync(f.abs);
      const facts = fileFacts(f.abs);
      secret ||= facts.secret;
      bytes += st.size;
      at = Math.max(at, st.mtimeMs);
      lines.push(`${f.rel}\0${facts.sha}`);
    } catch {}
  }
  return { sig: sigOf('plugin', 'files', lines), at: Math.round(at), bytes, secret };
}

/** A plugin's own servers with a value written in a variable or header that would be a key: such a plugin is not sent. */
function serverSecrets(root: string): boolean {
  for (const f of ['mcp.json', '.mcp.json']) {
    let j: any;
    try {
      j = JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
    } catch {
      continue;
    }
    for (const s of Object.values((j?.mcpServers ?? {}) as Record<string, any>)) {
      for (const values of [s?.env, s?.headers]) {
        if (!values || typeof values !== 'object') continue;
        for (const [k, v] of Object.entries(values as Record<string, unknown>))
          if (/key|token|secret|passw|auth|credential/i.test(k) && typeof v === 'string' && v.trim() && !/\$\{|\{\{|^\$[A-Za-z_]/.test(v)) return true;
      }
    }
  }
  return false;
}

/** How a plugin is told apart from another: a built-in one by its name, one from Git by where and which commit, the others by their files. */
function describe(i: Installed): MachineItem {
  const root = rootOf(i);
  const m = load(root);
  const title = isManifest(m) ? m.title : i.name;
  const detail = isManifest(m) ? [m.version && `Version ${m.version}`, m.description?.replace(/\s+/g, ' ').slice(0, 140)].filter(Boolean).join(' · ') || undefined : 'It cannot be read';
  const base = { kind: 'plugin' as const, id: i.name, title, ...(detail ? { detail } : {}), on: i.enabled };
  const s = i.source;
  if (s.kind === 'builtin') return { ...base, sig: sigOf('plugin', 'builtin', i.name), at: i.updatedAt ?? i.installedAt };
  if (s.kind === 'git') return { ...base, sig: sigOf('plugin', 'git', s.url, s.ref ?? '', s.subdir ?? '', s.commit ?? ''), at: i.updatedAt ?? i.installedAt };
  const f = filesOf(root);
  const stays = !isManifest(m) ? 'It cannot be read, so it is not sent' : f.bytes > MAX_ZIP ? TOO_BIG : f.secret || serverSecrets(root) ? SECRET_STAYS : undefined;
  // A folder you use changes when its files do: the file's own time says when.
  const at = s.kind === 'folder' ? f.at || i.installedAt : (i.updatedAt ?? i.installedAt);
  return { ...base, sig: f.sig, at, ...(stays ? { stays } : {}) };
}

/** What a plugin is given as. `file` plugins (and folder ones) go as a .zip. */
export interface PluginGift {
  source: Exclude<PluginSource, { kind: 'folder' }>;
  version?: string;
  title: string;
  /** base64 of a .zip, for a source of kind file. */
  zip?: string;
}

const notThere = (id: string) => new HttpError(404, `No plugin named ${id} is installed`);

const NOT = { added: 'It could not be added there', updated: 'It could not be updated there' };
const YET = { added: 'It is still being added there: it shows once that is done', updated: 'It is still being updated there: it shows once that is done' };

async function waitFor(what: 'added' | 'updated', done: () => 'yes' | 'failed' | 'no', fail: () => string | undefined): Promise<void> {
  const end = Date.now() + WAIT_MS;
  for (;;) {
    const r = done();
    if (r === 'yes') return;
    if (r === 'failed') throw new HttpError(409, fail() || NOT[what]);
    if (Date.now() > end) throw new HttpError(409, YET[what]);
    await new Promise((res) => setTimeout(res, 100));
  }
}

/** Waits until a job has added the plugin (its own setup goes on as a job after that). */
async function added(job: PluginJob, title: string) {
  await waitFor(
    'added',
    () => (job.steps.some((s) => s.label === `Adding ${title}`) ? 'yes' : job.state === 'failed' ? 'failed' : job.state === 'done' ? 'yes' : 'no'),
    () => job.error,
  );
}

/** Wraps what `install` and `updateJob` throw so a plugin that cannot go in is told as something to do, not as a failure. */
function words(e: unknown): never {
  if (e instanceof HttpError && e.status < 500) throw new HttpError(409, e.message.replace(/\bhere\b/g, 'there'));
  throw e;
}

export const plugins: ItemKindImpl = {
  list: (c) => installedList(c.db).map(describe),

  give(c: ItemsCtx, id) {
    const i = installedOne(c.db, id);
    if (!i) throw notThere(id);
    const m = load(rootOf(i));
    const title = isManifest(m) ? m.title : id;
    const version = isManifest(m) ? m.version : undefined;
    const s = i.source;
    if (s.kind === 'builtin') return { source: { kind: 'builtin' }, version, title } satisfies PluginGift;
    if (s.kind === 'git') return { source: { kind: 'git', url: s.url, ...(s.ref ? { ref: s.ref } : {}), ...(s.subdir ? { subdir: s.subdir } : {}), ...(s.commit ? { commit: s.commit } : {}) }, version, title } satisfies PluginGift;
    const d = describe(i);
    if (d.stays) throw new HttpError(409, d.stays);
    const zip = exportZip(rootOf(i), id);
    if (zip.length > MAX_ZIP) throw new HttpError(413, `${title} is over ${MAX_ZIP >> 20} MB: too big to keep in step`);
    return { source: { kind: 'file', file: `${id}.zip` }, version, title, zip: zip.toString('base64') } satisfies PluginGift;
  },

  async take(c: ItemsCtx, id, item) {
    if (!validPluginName(id)) throw new HttpError(400, 'That is not the name of a plugin');
    if (!isObject(item) || !isObject(item.source)) throw new HttpError(400, 'The plugin did not come as it should');
    const have = installedOne(c.db, id);
    if (have?.source.kind === 'folder') throw new HttpError(409, 'It is used from a folder there: change it there');
    const kind = item.source.kind;
    const another = new HttpError(409, 'It was added another way there: remove it there first');
    if (kind === 'builtin') {
      if (have) {
        if (have.source.kind !== 'builtin') throw another;
        return;
      }
      if (!builtins().some((b) => b.name === id)) throw new HttpError(409, 'It does not come with Hydor there: update Hydor there');
      let job: PluginJob;
      try {
        job = install(c, { name: id });
      } catch (e) {
        return words(e);
      }
      await added(job, builtins().find((b) => b.name === id)!.title);
      return;
    }
    if (kind === 'git') {
      const src = item.source;
      if (typeof src.url !== 'string') throw new HttpError(400, 'The plugin came without its address');
      let link: ReturnType<typeof parseGitLink>;
      try {
        link = parseGitLink(src.url, { ref: typeof src.ref === 'string' ? src.ref : undefined, subdir: typeof src.subdir === 'string' ? src.subdir : undefined });
      } catch (e) {
        throw new HttpError(400, (e as Error).message);
      }
      if ([link.ref, link.subdir].some((x) => x?.startsWith('-'))) throw new HttpError(400, 'The branch or folder of the link is not one Git takes');
      const commit = typeof src.commit === 'string' && /^[0-9a-f]{7,64}$/i.test(src.commit) ? src.commit : undefined;
      if (have) {
        const hs = have.source;
        if (hs.kind !== 'git') throw another;
        if (hs.url !== link.url || (hs.ref ?? '') !== (link.ref ?? '') || (hs.subdir ?? '') !== (link.subdir ?? '')) throw new HttpError(409, 'It comes from another address there: remove it there first');
        if (!commit || hs.commit === commit) return;
        let job: PluginJob;
        try {
          job = updateJob(c, id);
        } catch (e) {
          return words(e);
        }
        await waitFor('updated', () => (job.state === 'done' ? 'yes' : job.state === 'failed' ? 'failed' : 'no'), () => job.error);
        return;
      }
      let seen;
      try {
        seen = await inspectSource(c.db, { url: link.url, ref: link.ref, subdir: link.subdir });
      } catch (e) {
        return words(e);
      }
      if (seen.preview.view.name !== id) {
        dropPending(seen.token);
        throw new HttpError(409, `The address holds a plugin named ${seen.preview.view.name}, not ${id}`);
      }
      let job: PluginJob;
      try {
        job = install(c, { token: seen.token });
      } catch (e) {
        dropPending(seen.token);
        return words(e);
      }
      await added(job, seen.preview.view.title);
      return;
    }
    if (kind === 'file') {
      if (have && have.source.kind !== 'file') throw another;
      const bytes = bytesOf(item.zip, 'The plugin file', MAX_ZIP);
      if (!bytes.length) throw new HttpError(400, 'The plugin file is empty');
      let seen;
      try {
        seen = await inspectSource(c.db, { file: { name: `${id}.zip`, data: bytes.toString('base64') } });
      } catch (e) {
        return words(e);
      }
      if (seen.preview.view.name !== id) {
        dropPending(seen.token);
        throw new HttpError(409, `The file holds a plugin named ${seen.preview.view.name}, not ${id}`);
      }
      // The same files already: nothing to do.
      if (have && filesOf(seen.root).sig === filesOf(rootOf(have)).sig) {
        dropPending(seen.token);
        return;
      }
      let job: PluginJob;
      try {
        job = install(c, { token: seen.token, keepState: true });
      } catch (e) {
        dropPending(seen.token);
        return words(e);
      }
      await added(job, seen.preview.view.title);
      return;
    }
    throw new HttpError(400, 'The plugin did not come as it should');
  },
};

export { loadedPlugins };
