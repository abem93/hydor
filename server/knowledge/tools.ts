// What every session's agent has for the knowledge bases it searches (the shared ones, and its space's own):
// knowledge_search (passages about a question, each with its source to cite), knowledge_read (more of a
// document) and knowledge_list (what is in them).
import { citation } from '../../shared/knowledge.ts';
import type { DB } from '../db.ts';
import type { RunTool } from '../features/types.ts';
import { meaningOn } from '../memory/embed.ts';
import { basesFor, basesOfCall } from './scope.ts';
import { searchKnowledge, type SearchMode } from './search.ts';
import { baseRow, baseRows, baseView, chunkById, chunksOf, docByPath, docById, docsOf, type BaseRow } from './store.ts';
import { isWikiBase, wikiDocumentVisible } from '../wiki/knowledge/bindings.ts';
import { countUses } from './marks.ts';
import { otherProject } from '../memory/across.ts';

const MAX_READ = 14_000;
const NONE = 'There are no knowledge bases for this session yet (the user adds documents in Projects: shared knowledge for every session, or a project’s own).';

/** The bases with documents in them, as agents are told of them. */
export function filled(db: DB, bases: (BaseRow & { own?: boolean; from?: string })[]): { id: string; name: string; own: boolean; from?: string; docs: number }[] {
  return bases
    .map((b) => ({ id: b.id, name: b.name, own: !!b.own, from: b.from, docs: (db.prepare("select count(*) as n from kb_docs where base = ? and status = 'indexed'").get(b.id) as { n: number }).n }))
    .filter((b) => b.docs > 0);
}

/** What a session in `space` (or in none) is told of the bases it searches. */
export function knowledgeInstructions(db: DB, space: string | null = null, includeWiki = true): string | null {
  const bases = filled(db, basesFor(db, space, includeWiki));
  if (!bases.length) return null;
  const whose = (b: { own: boolean; from?: string }) => (space ? (b.from ? `, from the ${b.from} project` : b.own ? ', this project’s own' : ', shared') : '');
  return [
    `Knowledge bases: the user added their own documents for you to search: ${bases.map((b) => `${b.name} (${b.docs} document${b.docs === 1 ? '' : 's'}${whose(b)})`).join(', ')}.`,
    'When a question may be answered from them, search there first with knowledge_search, before the web or memory, and read more of a document with knowledge_read.',
    'Answer from what the passages say, and cite each one you use as [file, page or part] with its path; say so when they do not answer it.',
    'A large data file (a CSV, a spreadsheet, JSON data) is better analysed with code than read passage by passage: when you can run commands, load it from its path in a script (Python, with pandas or the csv module).',
  ].join(' ');
}

/** Data files, whose content is analysed better with code than read as passages. */
const DATA_FORMATS = new Set(['csv', 'tsv', 'json', 'jsonl', 'ndjson', 'xlsx', 'xls', 'ods']);

// With no topic, sample the opening passages of different documents before taking more from any one.
function projectOverview(db: DB, bases: BaseRow[], limit: number) {
  const docs = bases.flatMap((b) => docsOf(db, b.id))
    .filter((d) => d.status === 'indexed' && d.passages > 0)
    .sort((a, b) => b.indexed_at - a.indexed_at || b.id - a.id);
  const selected = [];
  for (const doc of docs) {
    if (!wikiDocumentVisible(db, doc.base, doc.path)) continue;
    selected.push(doc);
    if (selected.length >= limit) break;
  }
  const passages = [];
  for (let i = 0; i < limit && passages.length < limit; i++) {
    for (const d of selected) {
      if (i >= d.passages) continue;
      const [chunk] = chunksOf(db, d.id, i, 1);
      if (chunk) passages.push({ file: citation({ title: d.title, part: chunk.part ?? undefined }), text: chunk.text });
      if (passages.length >= limit) break;
    }
  }
  return passages;
}

const SEARCH: RunTool = {
  name: 'knowledge_search',
  description: [
    "Search the user's knowledge bases (documents and folders they added: the shared knowledge, and this session's project's own) for passages about a question.",
    'mode: auto (by words and by meaning, the default), words (the words themselves), meaning (what it means, in other words or languages), exact (this exact text, or a /regular expression/, as grep would).',
    'Each passage comes with its file, page or part, and path: cite them. knowledge_read gives more of a document around a passage.',
  ].join(' '),
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'The question or the words to find; in quotes or as /pattern/ for exact text.' },
      mode: { type: 'string', enum: ['auto', 'words', 'meaning', 'exact'] },
      base: { type: 'string', description: 'Only this knowledge base (its name); all of them when left out.' },
      limit: { type: 'number', description: 'How many passages (default 8, at most 25).' },
    },
    required: ['query'],
  },
  annotations: { readOnlyHint: true },
  async run(a, ctx) {
    const db = ctx.deps.db;
    const query = String(a.query ?? '').trim();
    // App steps can ask for structured passages from their chosen project only. A group member's bases
    // also count as "own" in a normal session, so check actual ownership here.
    const projectOnly = ctx.step && a.projectOnly === true;
    if (!query && !projectOnly) throw new Error('query is empty');
    const scope = basesOfCall(db, ctx).filter((b) => !projectOnly || (ctx.project && b.space === ctx.project));
    if (!scope.length) return projectOnly ? JSON.stringify({ passages: [] }) : NONE;
    const limit = Math.max(1, Math.min(Math.floor(Number(a.limit) || 8), 25));
    if (!query) return JSON.stringify({ passages: projectOverview(db, scope, limit) });
    const mode = (['auto', 'words', 'meaning', 'exact'] as const).includes(a.mode) ? (a.mode as SearchMode) : undefined;
    const r = await searchKnowledge(db, { query, mode, bases: a.base ? [String(a.base)] : undefined, within: scope.map((b) => b.id), limit });
    if (projectOnly) return JSON.stringify({ passages: r.hits.map((h) => ({ file: citation(h), text: h.text })) });
    const byWordsOnly = mode !== 'exact' && mode !== 'words' && !r.meaning ? ` (by words only: search by meaning is ${meaningOn(db) ? 'not running yet' : 'off'})` : '';
    if (!r.hits.length) return `Nothing in the knowledge bases matches that${byWordsOnly}. Try other words${mode === 'exact' ? '' : ', or mode: "exact" for a name or a number'}.`;
    // What agents find is what the wiki reads first when a project has more documents than its limit.
    countUses(db, r.hits.filter((h) => !isWikiBase(db, h.base)));
    const head = `${r.hits.length} passage${r.hits.length === 1 ? '' : 's'} from the user's knowledge bases${byWordsOnly}. Cite each one you use as [file, page or part] with its path.`;
    const body = r.hits.map((h, i) => `[${i + 1}] ${citation(h)} · ${h.baseName} · ${h.ref}\n${h.path}\n${h.text}`);
    return [head, ...body].join('\n\n');
  },
};

const READ: RunTool = {
  name: 'knowledge_read',
  description: [
    'Read more of a document in a knowledge base: the passages around one knowledge_search found (give its ref, like kb:123),',
    'or a document by its path, from its start or from a passage number. Each passage is marked with its number and its page or part.',
    'With `project` it reads a document of another project’s own knowledge (read only), by the ref memory_search gave.',
    'A large data file (CSV, spreadsheet, JSON) is better analysed with code from its path, when you can run commands.',
  ].join(' '),
  inputSchema: {
    type: 'object',
    properties: {
      ref: { type: 'string', description: 'A passage knowledge_search found, like kb:123: the passages around it.' },
      path: { type: 'string', description: 'A document by its path, to read from the start (or from `from`).' },
      from: { type: 'number', description: 'The passage number to start at (1 is the first).' },
      count: { type: 'number', description: 'How many passages (default 6, at most 30).' },
      project: { type: 'string', description: 'Another project’s own documents, by that project’s name (memory_search gives the ref and says which project): read only; a project that keeps itself to itself is refused.' },
    },
  },
  annotations: { readOnlyHint: true },
  async run(a, ctx) {
    const db = ctx.deps.db;
    // Another project's own documents (not its wiki: wiki_read with project), when it is open to this session.
    const other = otherProject(db, ctx.key, ctx.cwd, a.project);
    const within = (other ? baseRows(db).filter((b) => b.space === other.id && !isWikiBase(db, b.id)) : basesOfCall(db, ctx)).map((b) => b.id);
    let doc: ReturnType<typeof docById>;
    let from = Math.max(0, (Number(a.from) || 1) - 1);
    const count = Math.max(1, Math.min(Number(a.count) || 6, 30));
    if (a.ref) {
      const c = chunkById(db, Number(String(a.ref).replace(/^kb:/, '')));
      if (!c) throw new Error('No such passage: knowledge_search gives the refs');
      doc = docById(db, c.doc);
      if (!a.from) from = Math.max(0, c.seq - 1);
    } else if (a.path) doc = docByPath(db, String(a.path), within);
    else throw new Error('Give a ref (from knowledge_search) or a path');
    if (!doc || !within.includes(doc.base) || !wikiDocumentVisible(db, doc.base, doc.path)) throw new Error(other ? `That document is not in the own documents of the project “${other.name}” (memory_search gives refs; a wiki article is opened with wiki_read and project)` : 'That document is not in a knowledge base this session searches');
    const rows = chunksOf(db, doc.id, from, count);
    // Reading another project's documents leaves its marks as they are.
    if (!other && !isWikiBase(db, doc.base)) countUses(db, [doc]);
    if (!rows.length) return `${doc.title} has ${doc.passages} passages; there is nothing from passage ${from + 1}.`;
    let out = `${doc.title} (${doc.path}), passages ${from + 1}–${from + rows.length} of ${doc.passages}:\n`;
    let part: string | null = null;
    for (const r of rows) {
      const head = r.part && r.part !== part ? ` · ${r.part}` : '';
      part = r.part;
      out += `\n[${r.seq + 1}${head}]\n${r.text}\n`;
      if (out.length > MAX_READ) break;
    }
    const next = from + rows.length;
    if (next < doc.passages) out += `\n(More from passage ${next + 1}: knowledge_read with path and from: ${next + 1}.)`;
    // A data file of many passages: its numbers are read better by code than by eye.
    if (DATA_FORMATS.has(String(doc.format ?? '').toLowerCase()) && doc.passages > count)
      out += '\n(This is a data file: to count, sum or compare across it, load it from its path with code (Python: pandas or the csv module) instead of reading it passage by passage.)';
    return out.slice(0, MAX_READ + 400);
  },
};

const LIST: RunTool = {
  name: 'knowledge_list',
  description: "The user's knowledge bases this session searches, and what is in them: their folders and documents.",
  inputSchema: { type: 'object', properties: { base: { type: 'string', description: 'A knowledge base by its name: its documents.' } } },
  annotations: { readOnlyHint: true },
  async run(a, ctx) {
    const db = ctx.deps.db;
    const rows = basesOfCall(db, ctx);
    if (!rows.length) return NONE;
    if (a.base) {
      const b = rows.find((x) => x.name.toLowerCase() === String(a.base).toLowerCase() || x.id === a.base);
      if (!b) return `No knowledge base is called that. There are: ${rows.map((x) => x.name).join(', ')}.`;
      const docs = docsOf(db, baseRow(db, b.id).id, { limit: 300 }).filter((d) => d.status === 'indexed' && wikiDocumentVisible(db, d.base, d.path));
      return `${b.name}: ${docs.length} document${docs.length === 1 ? '' : 's'}${docs.length >= 300 ? ' (the first 300)' : ''}\n${docs.map((d) => `- ${d.path} (${d.passages} passages)`).join('\n')}`;
    }
    return rows
      .map((r) => {
        const v = baseView(db, r);
        const folders = v.sources.filter((s) => s.kind === 'folder').map((s) => s.path);
        return `- ${v.name}: ${v.docs} documents, ${v.passages} passages${folders.length ? `; folders: ${folders.join(', ')}` : ''}${v.description ? ` (${v.description})` : ''}`;
      })
      .join('\n');
  },
};

export function knowledgeTools(step = false): RunTool[] {
  if (!step) return [SEARCH, READ, LIST];
  const projectOnly = { type: 'boolean', description: 'Return data.passages (file, text) from the selected project’s own bases only. A blank query samples documents.' };
  const inputSchema = { ...SEARCH.inputSchema, properties: { ...SEARCH.inputSchema.properties as object, projectOnly } };
  return [{ ...SEARCH, inputSchema }, READ, LIST];
}
