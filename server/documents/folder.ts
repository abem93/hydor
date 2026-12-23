import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parse, type DefaultTreeAdapterMap } from 'parse5';
import { canRead, readDocument } from './extract.ts';
import { docText } from './model.ts';

const MAX_FILES = 100;
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_TEXT = 28_000;
const MAX_TOTAL_BYTES = 100 * 1024 * 1024;
const MAX_REPORT = 18_000;

class SourceError extends Error {}

function htmlText(text: string): string {
  const chunks: string[] = [];
  const visit = (node: DefaultTreeAdapterMap['node']) => {
    if (['head', 'script', 'style', 'noscript', 'template'].includes(node.nodeName)) return;
    if (node.nodeName === '#text' && 'value' in node) chunks.push(node.value);
    if ('childNodes' in node) for (const child of node.childNodes) visit(child);
  };
  visit(parse(text));
  return chunks.join(' ').replace(/\s+/g, ' ').trim();
}

export interface FolderNotes {
  budget: number;
  parallel: number;
  signal: AbortSignal;
  condense: (name: string, text: string, room: number) => Promise<string | null>;
}

/** Read the usable documents in a source folder without following links. */
export async function readSourceFolder(root: string, t: (s: string) => string = (s) => s, mode?: 'preview' | FolderNotes) {
  const notes = mode === 'preview' ? undefined : mode;
  const lines: string[] = [];
  const sources: { name: string; text: string; line: number; room: number }[] = [];
  let files = 0;
  let count = 0;
  let totalBytes = 0;
  let totalText = 0;
  let blocked = false;
  let reportOverflow = false;
  let reportLength = 0;
  let scratch: string | undefined;
  let rootPath = '';
  let rootIdentity: fs.Stats | undefined;
  const same = (a: fs.Stats, b: fs.Stats) => a.dev === b.dev && a.ino === b.ino;
  const checkSource = async (file: string, opened: fs.Stats) => {
    const [real, current, root] = await Promise.all([fs.promises.realpath(file), fs.promises.lstat(file), fs.promises.lstat(rootPath)]);
    if (real !== file || !current.isFile() || !same(current, opened) || !rootIdentity || !root.isDirectory() || !same(root, rootIdentity))
      throw new SourceError('file changed while reading');
  };
  // Keep one plain-text report line per file. The review escapes Markdown separately.
  const safe = (s: string) => s.replace(/[\x00-\x1f\x7f]/g, ' ');
  const addLine = (line: string) => {
    reportLength += line.length + 1;
    if (reportLength > MAX_REPORT - 100) {
      reportOverflow = true;
      blocked = true;
    } else lines.push(line);
  };
  const skipped = (name: string, why: string) => `${t('Skipped')} · ${safe(name)} (${safe(t(why))})`;
  const skip = (name: string, why: string) => addLine(skipped(name, why));
  async function walk(dir: string, prefix: string): Promise<void> {
    let entries: fs.Dirent[];
    try { entries = await fs.promises.readdir(dir, { withFileTypes: true }); }
    catch { skip(prefix || '.', 'cannot read folder'); blocked = true; return; }
    entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    for (const entry of entries) {
      notes?.signal.throwIfAborted();
      const name = prefix ? `${prefix}/${entry.name}` : entry.name;
      const file = path.join(dir, entry.name);
      if (entry.isSymbolicLink()) { skip(name, 'symbolic link'); continue; }
      if (entry.isDirectory()) {
        // Refuse a directory replaced by a link between listing and traversal.
        const real = await fs.promises.realpath(file).catch(() => '');
        if (!real || real !== file) { skip(name, 'folder changed or is a symbolic link'); continue; }
        await walk(file, name);
        continue;
      }
      if (!entry.isFile()) { skip(name, 'not a regular file'); continue; }
      if (++count > MAX_FILES) { skip(name, `file limit of ${MAX_FILES} reached`); blocked = true; continue; }
      const ext = path.extname(name).toLowerCase();
      const plain = ['.txt', '.md', '.html', '.htm'].includes(ext);
      if (!plain && !canRead(name)) { skip(name, 'unsupported format'); continue; }
      try {
        const handle = await fs.promises.open(file, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0) | (fs.constants.O_NONBLOCK || 0));
        let data: Buffer;
        try {
          const stat = await handle.stat();
          if (!stat.isFile()) throw new SourceError('not a regular file');
          await checkSource(file, stat);
          if (stat.size > MAX_FILE_BYTES) { blocked = true; throw new SourceError(`file exceeds ${MAX_FILE_BYTES / 1048576} MB limit`); }
          if (totalBytes + stat.size > MAX_TOTAL_BYTES) { blocked = true; throw new SourceError('aggregate file size exceeds 100 MB limit'); }
          totalBytes += stat.size;
          const buffer = Buffer.alloc(stat.size + 1);
          let used = 0;
          while (used < buffer.length) {
            const { bytesRead } = await handle.read(buffer, used, buffer.length - used, used);
            if (!bytesRead) break;
            used += bytesRead;
          }
          if (used !== stat.size) throw new SourceError('file changed while reading');
          await checkSource(file, stat);
          data = buffer.subarray(0, used);
        } finally { await handle.close(); }
        let text: string;
        let warning = '';
        if (plain) {
          try { text = new TextDecoder('utf-8', { fatal: true }).decode(data); }
          catch { throw new SourceError('invalid UTF-8'); }
          if (ext === '.html' || ext === '.htm') text = htmlText(text);
        } else {
          // Snapshot each binary document before handing its path to a parser. The parser
          // may reopen it or pass it to another process, so never give it the original path.
          scratch ??= await fs.promises.mkdtemp(path.join(os.tmpdir(), 'hydor-source-'));
          const copy = path.join(scratch, `document-${count}${ext}`);
          await fs.promises.writeFile(copy, data);
          // Keep the normal document preview limit out of a full folder read.
          const doc = await readDocument(copy, mode ? { maxChars: MAX_FILE_BYTES } : {});
          if (!doc) throw new SourceError('unsupported format');
          // The PDF reader also flags short pages as possible scans. Keep the
          // extracted text when there is any, and flag blank pages in the report.
          const blank = doc.format === 'pdf' && doc.parts.some((part) => !part.blocks.length);
          if (blank && doc.parts.every((part) => !part.blocks.length)) {
            skip(name, 'scanned or blank pages without text');
            continue;
          }
          if (blank) warning = ' · ' + t('scanned or blank pages without text');
          const severe = doc.notes.filter((note) => !/^(Converted from \.|Read with pdf\.js|This PDF has no text layer|Pages? .* (?:has|have) no text:)/i.test(note));
          if (!doc.parts.length) { skip(name, severe[0] || 'no readable content'); continue; }
          if (severe.length) {
            blocked = true;
            throw new SourceError(doc.format === 'rtf' ? 'document extraction may be truncated' : 'document extraction is incomplete or has unreadable pages');
          }
          text = docText(doc);
        }
        if (!text.trim()) { skip(name, 'no extractable text (possibly scanned)'); continue; }
        const label = safe(name);
        totalText += label.length + 1 + text.length + (files ? 2 : 0);
        files++;
        if (notes || (!mode && totalText <= MAX_TEXT)) sources.push({ name: label, text, line: lines.length, room: text.length });
        addLine(`${t('Included')} · ${safe(name)} (${t(`${text.length} characters`)})${warning}`);
      } catch (e) {
        skip(name, e instanceof SourceError ? e.message : 'could not read file');
      }
    }
  }
  try {
    if (!path.isAbsolute(root)) throw new Error();
    const stat = await fs.promises.lstat(root);
    if (!stat.isDirectory()) throw new Error();
    const realRoot = await fs.promises.realpath(root);
    rootPath = realRoot; rootIdentity = await fs.promises.lstat(realRoot);
    if (!rootIdentity.isDirectory() || !same(rootIdentity, stat)) throw new Error();
    await walk(realRoot, '');
  } catch {
    notes?.signal.throwIfAborted();
    return { files: 0, characters: 0, text: '', report: lines.join('\n'), error: t('The source folder is missing, unreadable or a symbolic link. Choose a regular folder in the project.') };
  } finally { if (scratch) await fs.promises.rm(scratch, { recursive: true, force: true }); }
  const counts = { files, characters: totalText };
  if (mode === 'preview') return { ...counts, text: '', report: '', error: undefined };
  if (notes && totalText > notes.budget) {
    // Allocate space for every source name first. Small sources stay verbatim,
    // leaving the rest of their share for longer ones. Preserve traversal order.
    let free = notes.budget - (files - 1) * 2 - sources.reduce((n, s) => n + s.name.length + 1, 0);
    const sorted = [...sources].sort((a, b) => a.text.length - b.text.length);
    for (const [i, source] of sorted.entries()) {
      source.room = Math.min(source.text.length, Math.floor(free / (sorted.length - i)));
      free -= source.room;
    }
    let next = 0;
    const worker = async () => {
      while (next < sources.length) {
        notes.signal.throwIfAborted();
        const source = sources[next++];
        if (source.text.length <= source.room) continue;
        const result = source.room > 0 ? await notes.condense(source.name, source.text, source.room) : null;
        if (source.line < lines.length) {
          if (result) lines[source.line] += ' · ' + t('Condensed');
          else lines[source.line] = skipped(source.name, 'could not make notes for this file');
        }
        source.text = result ?? '';
      }
    };
    await Promise.all(Array.from({ length: Math.min(notes.parallel, files) }, worker));
  }
  const text = sources.filter((s) => s.text).map((s) => `${s.name}\n${s.text}`).join('\n\n');
  if (reportOverflow) lines.push(t('Report is too large to display in full. Reduce the number or length of file names and try again.'));
  const report = lines.join('\n');
  if (blocked && !notes) return { ...counts, text: '', report, error: t('Some sources could not be read completely or exceeded a limit. Review the report and try again.') };
  if (!notes && totalText > MAX_TEXT) return { ...counts, text: '', report, error: t(`The files contain ${totalText.toLocaleString('en-US')} characters including filenames. The instructions and sources must fit in 28,000 characters. Remove or shorten documents and try again.`) };
  if (!text && notes && files) return { ...counts, text: '', report, error: t('The helper model could not make notes for any file. Check the helper model in Settings and try again.') };
  if (!text) return { ...counts, text: '', report, error: t('No usable text found in the source folder. Add readable text documents and try again.') };
  return { ...counts, text, report, error: undefined };
}
