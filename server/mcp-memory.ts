// The external MCP server's project-bound view. Its scope comes from the token, with no session or shared bases.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { isGroup, type Space } from '../shared/spaces.ts';
import type { MemoryEntry } from '../shared/memory.ts';
import type { DB } from './db.ts';
import { spaceById, allSpaces } from './spaces/index.ts';
import { findNotes } from './memory/search.ts';
import { memoryOn, repoRoot, visibleEntry, type Place } from './memory/store.ts';
import { excerpt, searchKnowledge } from './knowledge/search.ts';
import { baseRows, chunkById, docById } from './knowledge/store.ts';
import { wikiKnowledgeSchema, wikiDocumentVisible } from './wiki/knowledge/bindings.ts';
import { wikiMemoryOn, wikiRoot } from './wiki/roots.ts';

export const MEMORY_UNAVAILABLE = 'Project memory is unavailable';
const MAX_RESULTS = 50;
const MAX_PAGE = 20;
const READ_CHARS = 4000;
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

function realDirectory(folder: string): string | null {
  try {
    const real = fs.realpathSync(folder);
    return fs.statSync(real).isDirectory() ? real : null;
  } catch {
    return null;
  }
}

function memoryFolder(project: Space): string | null {
  if (isGroup(project) || project.memoryShared === false || !project.folder || !path.isAbsolute(project.folder)) return null;
  return realDirectory(project.folder);
}

export function memoryProjects(db: DB) {
  return memoryOn(db) ? allSpaces(db).filter(memoryFolder).map(({ id, name }) => ({ id, name })) : [];
}

export function memoryProject(db: DB, id: string) {
  const project = spaceById(db, id);
  const folder = memoryOn(db) && project && memoryFolder(project);
  if (!project || !folder) throw new Error(MEMORY_UNAVAILABLE);
  const key = repoRoot(project.folder);
  return { folder, key, repo: key && realDirectory(key) };
}

const isInside = (root: string, file: string) => {
  const relative = path.relative(root, file);
  return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
};

interface WikiBinding { base: string; source: string; root: string; space: string | null; active: number }

function accessibleMemory(db: DB, id: string, folder: string, repo: string | null) {
  const current = memoryProject(db, id);
  if (current.folder !== folder) throw new Error(MEMORY_UNAVAILABLE);
  const { key } = current;
  // Notes are keyed by repository, so their ownership is ambiguous when projects share a repo or a worktree.
  const unique = repo && current.repo === repo && !allSpaces(db).some((other) => {
    if (other.id === id || !other.folder) return false;
    const otherKey = repoRoot(other.folder);
    return otherKey && realDirectory(otherKey) === repo;
  });
  const places: Place[] = unique && key ? [{ scope: 'repo', scopeKey: key }] : [];

  wikiKnowledgeSchema(db);
  const bindings = db.prepare('select base, source, root, space, active from kb_wiki_bindings').all() as WikiBinding[];
  const managed = new Set(bindings.map((b) => b.base));
  const owned = baseRows(db).filter((base) => base.space === id);
  const documents = owned.filter((base) => !managed.has(base.id)).map((base) => base.id);
  const candidate = bindings.find((b) => b.active && b.space === id && owned.some((base) => base.id === b.base));
  let wiki: WikiBinding | undefined;
  if (candidate && wikiMemoryOn(db, id)) {
    try {
      const root = wikiRoot(db, id);
      // Also refuse a wiki root that aliases another project's managed wiki.
      if (root === candidate.root && !bindings.some((b) => b.space !== id && (
        b.root === root || (b.space && (isInside(b.root, root) || isInside(root, b.root)))
      ))) wiki = candidate;
    } catch {
      // An unavailable or invalid wiki binding has no results.
    }
  }
  return { folder, places, documents, wiki, bindings };
}

type Scope = ReturnType<typeof accessibleMemory>;
type Kind = 'note' | 'wiki' | 'document';

function noteVisible(db: DB, entry: MemoryEntry, project: string) {
  if (!entry.session) return true;
  // A repository-wide note may have been written from another project or a confidential session.
  const origin = db.prepare('select extra from app_sessions where key = ?');
  try {
    let key = entry.session;
    for (let depth = 0; depth < 8; depth++) {
      const row = origin.get(key) as { extra: string | null } | undefined;
      if (!row) return false;
      const extra = JSON.parse(row.extra ?? '{}');
      if (extra.confidential === true || extra.memory === false || (extra.space != null && extra.space !== project)) return false;
      if (typeof extra.parent !== 'string') return true;
      key = extra.parent;
    }
  } catch {
    return false;
  }
  return false;
}

function indexedPassage(db: DB, scope: Scope, id: number) {
  const chunk = chunkById(db, id);
  const doc = chunk && docById(db, chunk.doc);
  if (!chunk || !doc || doc.status !== 'indexed' || !path.isAbsolute(doc.path) || path.normalize(doc.path) !== doc.path) return null;
  const wiki = scope.wiki;
  let kind: Kind;
  let file: string;
  if (wiki?.base === doc.base) {
    if (doc.source !== wiki.source || !wikiDocumentVisible(db, wiki.base, doc.path)) return null;
    kind = 'wiki';
    file = path.relative(wiki.root, doc.path);
  } else {
    if (!scope.documents.includes(doc.base)) return null;
    const source = db.prepare('select path from kb_sources where base = ? and id = ?').get(doc.base, doc.source) as { path: string } | undefined;
    if (!source || !isInside(source.path, doc.path)) return null;
    try {
      const root = fs.realpathSync(source.path);
      const actual = fs.realpathSync(doc.path);
      const expected = path.join(root, path.relative(source.path, doc.path));
      if (actual !== expected || !fs.statSync(actual).isFile()) return null;
      // A managed wiki stays governed by its own binding even when a document source covers its files.
      if (scope.bindings.some((b) => isInside(b.root, actual))) return null;
    } catch {
      return null;
    }
    kind = 'document';
    file = isInside(scope.folder, doc.path) ? path.relative(scope.folder, doc.path) : doc.path;
  }
  // Knowledge chunk IDs can be reused on re-index. Tie the reference to the passage that was actually cited.
  const version = crypto.createHash('sha256').update(JSON.stringify([doc.base, doc.path, chunk.seq, chunk.part, chunk.text])).digest('hex').slice(0, 24);
  const title = doc.title.slice(0, 240);
  const part = chunk.part?.slice(0, 240);
  return {
    kind, ref: `kb:${id}:${version}`, citation: part ? `${title}, ${part}` : title,
    path: file, part, passage: chunk.seq + 1, text: chunk.text,
  };
}

function numberArg(value: unknown, fallback: number, min: number, max: number) {
  if (value === undefined) return fallback;
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < min || value > max) throw new Error(`Expected a whole number from ${min} to ${max}`);
  return value;
}

const notePassage = (entry: MemoryEntry) => ({ kind: 'note' as const, ref: `note:${entry.id}`, citation: `Memory note #${entry.id}`, text: entry.text });

export function projectMemoryTools(db: DB, projectId: string, folder: string, repo: string | null) {
  return [
    {
      name: 'search_project_memory',
      description: 'Search this token’s project notes, wiki and documents by words. Returns citations and references for read_project_memory. Up to 50 results across pages.',
      annotations,
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', minLength: 1, maxLength: 500, description: 'Words to find in the project’s memory.' },
          kind: { type: 'string', enum: ['note', 'wiki', 'document'], description: 'Search only this kind. Omit to search all three.' },
          offset: { type: 'integer', minimum: 0, maximum: MAX_RESULTS - 1, description: 'The nextOffset from a previous result for the same query and kind.' },
          limit: { type: 'integer', minimum: 1, maximum: MAX_PAGE, description: 'Results per page, default 10.' },
        },
        required: ['query'],
      },
      async run(args: Record<string, unknown>) {
        if (typeof args.query !== 'string' || !args.query.trim() || args.query.length > 500) throw new Error('Enter a query of 1 to 500 characters');
        if (args.kind !== undefined && args.kind !== 'note' && args.kind !== 'wiki' && args.kind !== 'document') throw new Error('Invalid memory kind');
        const query = args.query.replaceAll('/', ' ').trim(); // The shared excerpt helper also accepts /regex/ inputs.
        const offset = numberArg(args.offset, 0, 0, MAX_RESULTS - 1);
        const limit = numberArg(args.limit, 10, 1, MAX_PAGE);
        const scope = accessibleMemory(db, projectId, folder, repo);
        const notes = scope.places.length && (!args.kind || args.kind === 'note')
          ? await findNotes(db, { places: scope.places, query, limit: MAX_RESULTS + 1, vector: null })
          : [];
        const search = async (bases: string[]) => bases.length
          ? (await searchKnowledge(db, { query, within: bases, mode: 'words', limit: MAX_RESULTS })).hits
          : [];
        const docs = !args.kind || args.kind === 'document' ? await search(scope.documents) : [];
        const wiki = scope.wiki && (!args.kind || args.kind === 'wiki') ? await search([scope.wiki.base]) : [];
        const current = accessibleMemory(db, projectId, folder, repo);
        const noteHits = notes.flatMap(({ entry }) => {
          const visible = visibleEntry(db, entry.id, current.places);
          return visible?.text === entry.text && noteVisible(db, visible, projectId)
            ? [{ ...notePassage(visible), text: excerpt(visible.text, query) }]
            : [];
        });
        const docHits = (hits: typeof docs, kind: Kind) => hits.flatMap((hit) => {
          const passage = indexedPassage(db, current, Number(hit.ref.slice(3)));
          if (!passage || passage.kind !== kind) return [];
          return [{ ...passage, text: excerpt(passage.text, query) }];
        });
        const buckets = [noteHits, docHits(wiki, 'wiki'), docHits(docs, 'document')];
        // Keep the order within a kind, giving each kind a chance to appear on the first page.
        const ranked = Array.from({ length: MAX_RESULTS + 1 }, (_, i) => buckets.flatMap((bucket) => bucket[i] ? [bucket[i]] : [])).flat();
        const results = ranked.slice(offset, Math.min(offset + limit, MAX_RESULTS));
        const nextOffset = offset + results.length < Math.min(ranked.length, MAX_RESULTS) ? offset + results.length : null;
        return JSON.stringify({ results, nextOffset, capped: ranked.length > MAX_RESULTS || wiki.length === MAX_RESULTS || docs.length === MAX_RESULTS });
      },
    },
    {
      name: 'read_project_memory',
      description: 'Read a project note or an indexed wiki or document passage using the reference returned by search_project_memory.',
      annotations,
      inputSchema: {
        type: 'object',
        properties: {
          ref: { type: 'string', description: 'The note:… or kb:… reference returned by search.' },
          offset: { type: 'integer', minimum: 0, description: 'The nextOffset from the previous read of this reference.' },
        },
        required: ['ref'],
      },
      async run(args: Record<string, unknown>) {
        const match = typeof args.ref === 'string' && /^(?:note:([1-9]\d{0,15})|kb:([1-9]\d{0,15}):[0-9a-f]{24})$/.exec(args.ref);
        const id = match ? Number(match[1] ?? match[2]) : NaN;
        if (!match || !Number.isSafeInteger(id)) throw new Error('Invalid reference');
        const offset = numberArg(args.offset, 0, 0, Number.MAX_SAFE_INTEGER);
        const scope = accessibleMemory(db, projectId, folder, repo);
        const entry = match[1] && visibleEntry(db, id, scope.places);
        const passage = match[1] ? (entry && noteVisible(db, entry, projectId) ? notePassage(entry) : null) : indexedPassage(db, scope, id);
        if (!passage || passage.ref !== args.ref) throw new Error('Memory reference not found');
        let end = Math.min(offset + READ_CHARS, passage.text.length);
        if (/[\uDC00-\uDFFF]/.test(passage.text[end] ?? '')) end--;
        return JSON.stringify({ ...passage, text: passage.text.slice(offset, end), nextOffset: end < passage.text.length ? end : null });
      },
    },
  ];
}
