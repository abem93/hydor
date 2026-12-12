import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import Fastify from 'fastify';
import { kvGet, kvSet, openDb } from './db.ts';
import { addSource, createBase, saveDoc, updateBase } from './knowledge/store.ts';
import { accessOk, bearerOf, createAccessToken } from './machines.ts';
import { createMcpToken, mcpRoutes, mcpTokenSettings, revokeMcpToken } from './mcp.ts';
import { addEntry, archiveEntry, deleteEntry } from './memory/store.ts';
import { setSessionExtra } from './sessionExtra.ts';
import type { SessionManager } from './sessions.ts';
import { createSpace, deleteSpace, updateSpace } from './spaces/index.ts';
import { ensureWikiKnowledge } from './wiki/knowledge/bindings.ts';
import { wikiRoot } from './wiki/roots.ts';

type Hit = { kind: string; ref: string; citation: string; text: string; path?: string; nextOffset?: number | null };
type Page = { results: Hit[]; nextOffset: number | null; capped: boolean };

test('external project-memory MCP credentials', async (t) => {
  const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-mcp-memory-test-')));
  const db = openDb(path.join(tmp, 'test.db'));
  const app = Fastify();
  t.after(async () => {
    await app.close();
    db.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  });
  mcpRoutes(app, db, {} as SessionManager, () => '');
  const mkdir = (name: string) => {
    const folder = path.join(tmp, name);
    fs.mkdirSync(folder);
    // These independent fixture projects live inside the checkout when the runner uses a local TMPDIR.
    fs.writeFileSync(path.join(folder, '.naget-memory'), '');
    return folder;
  };
  const a = createSpace(db, { name: 'Alpha', folder: mkdir('alpha') });
  const b = createSpace(db, { name: 'Beta', folder: mkdir('beta') });
  const empty = createSpace(db, { name: 'Empty', folder: mkdir('empty') });
  const closed = createSpace(db, { name: 'Closed', folder: mkdir('closed'), memoryShared: false });
  const group = createSpace(db, { name: 'Group', folder: mkdir('group'), members: [a.id, b.id] });
  const addNote = (text: string, props: { scope?: 'global' | 'repo'; folder?: string; session?: string; expiresAt?: number } = {}) =>
    addEntry(db, { scope: props.scope ?? 'repo', scopeKey: props.folder ?? a.folder, text, expiresAt: props.expiresAt }, { source: 'user', session: props.session });
  const note = addNote('Telescope own note');
  setSessionExtra(db, 'claude:normal', { space: a.id });
  const sessionNote = addNote('Telescope note from an ordinary session in Alpha', { session: 'claude:normal' });
  setSessionExtra(db, 'claude:private', { space: a.id, confidential: true });
  setSessionExtra(db, 'claude:other', { space: b.id });
  setSessionExtra(db, 'claude:foreign-child', { parent: 'claude:other' });
  setSessionExtra(db, 'claude:private-child', { parent: 'claude:private' });
  const excluded = [
    addNote('Telescope confidential', { session: 'claude:private' }),
    addNote('Telescope foreign session', { session: 'claude:other' }),
    addNote('Telescope missing session', { session: 'claude:deleted' }),
    addNote('Telescope foreign note', { folder: b.folder }),
    addNote('Telescope global', { scope: 'global' }),
    addNote('Telescope expired', { expiresAt: 1 }),
    addNote('Telescope archived'),
    addNote('Telescope deleted'),
    addNote('Telescope foreign child', { session: 'claude:foreign-child' }),
    addNote('Telescope confidential child', { session: 'claude:private-child' }),
  ];
  archiveEntry(db, excluded[6].id, { source: 'user' });
  deleteEntry(db, excluded[7].id, { source: 'user' });

  const ownBase = createBase(db, { name: 'Alpha documents', space: a.id });
  const foreignBase = createBase(db, { name: 'Beta documents', space: b.id });
  const sharedBase = createBase(db, { name: ownBase.id, space: null });
  const ownSource = addSource(db, ownBase.id, 'folder', mkdir('alpha-documents'));
  const foreignSource = addSource(db, foreignBase.id, 'folder', mkdir('beta-documents'));
  const sharedSource = addSource(db, sharedBase.id, 'folder', mkdir('shared-documents'));
  const savePassage = (base: string, source: string, file: string, text: string, title = path.basename(file)) =>
    saveDoc(db, { base, source, path: file, title, format: 'md', size: text.length, mtime: 0, status: 'indexed', chunks: [{ part: 'Section One', text }] });
  const writePassage = (base: string, source: string, file: string, text: string, title?: string) => {
    fs.writeFileSync(file, text);
    savePassage(base, source, file, text, title);
    return file;
  };
  const longText = 'Telescope own passage. ' + 'x'.repeat(4100);
  const ownFile = writePassage(ownBase.id, ownSource.id, path.join(ownSource.path, 'own.md'), longText, 'Own manual');
  const foreignFile = writePassage(foreignBase.id, foreignSource.id, path.join(foreignSource.path, 'foreign.md'), 'Telescope foreign passage', 'Foreign manual');
  writePassage(sharedBase.id, sharedSource.id, path.join(sharedSource.path, 'shared.md'), 'Telescope shared passage', 'Shared manual');
  savePassage(ownBase.id, ownSource.id, foreignFile, 'Telescope outside source');
  savePassage(ownBase.id, foreignSource.id, path.join(ownSource.path, 'mismatched.md'), 'Telescope mismatched source');
  savePassage(ownBase.id, ownSource.id, `${ownSource.path}/../beta-documents/foreign.md`, 'Telescope traversal');
  const symlink = path.join(ownSource.path, 'secret-link.md');
  fs.symlinkSync(foreignFile, symlink);
  savePassage(ownBase.id, ownSource.id, symlink, 'Telescope symlink');
  const goneFile = writePassage(ownBase.id, ownSource.id, path.join(ownSource.path, 'gone.md'), 'Telescope missing document');
  fs.unlinkSync(goneFile);

  kvSet(db, 'wiki.hubPath', mkdir('wiki-hub'));
  const root = wikiRoot(db, a.id, { create: true })!;
  const binding = ensureWikiKnowledge(db, { root, space: a.id });
  const article = writePassage(binding.base, binding.source, path.join(root, 'wiki', 'article.md'), 'Telescope own wiki article', 'Observatory');
  const retired = path.join(root, 'wiki', 'retired.md');
  writePassage(binding.base, binding.source, retired, '---\ndocument_status: retired\n---\nTelescope retired wiki article');
  const linkArticle = path.join(root, 'wiki', 'linked.md');
  fs.symlinkSync(foreignFile, linkArticle);
  savePassage(binding.base, binding.source, linkArticle, 'Telescope linked wiki article');
  const otherRoot = wikiRoot(db, b.id, { create: true })!;
  const otherWiki = ensureWikiKnowledge(db, { root: otherRoot, space: b.id });
  writePassage(otherWiki.base, otherWiki.source, path.join(otherRoot, 'wiki', 'foreign.md'), 'Telescope foreign wiki article');

  const alpha = createMcpToken(db, 'Alpha reader', 'project_memory', a.id);
  const beta = createMcpToken(db, 'Beta reader', 'project_memory', b.id);
  const emptyToken = createMcpToken(db, 'Empty reader', 'project_memory', empty.id);
  const legacy = createMcpToken(db, 'Old client');
  const saved = () => JSON.parse(kvGet(db, 'mcp_tokens') ?? '[]') as { id: string; access?: string; projectId?: string }[];
  const rewrite = (edit: (rows: ReturnType<typeof saved>) => void) => {
    const rows = saved();
    edit(rows);
    kvSet(db, 'mcp_tokens', JSON.stringify(rows));
  };
  rewrite((rows) => { delete rows.find((row) => row.id === legacy.id)!.access; });
  const rpc = async (token: string, method: string, params?: unknown) => app.inject({
    method: 'POST', url: '/mcp', headers: { authorization: `Bearer ${token}` }, payload: { jsonrpc: '2.0', id: 1, method, params },
  });
  const call = async (token: string, name: string, args: Record<string, unknown>) => {
    const r = await rpc(token, 'tools/call', { name, arguments: args });
    assert.equal(r.statusCode, 200);
    return r.json();
  };
  const search = async (token: string, args: Record<string, unknown> = {}): Promise<Page> => {
    const r = await call(token, 'search_project_memory', { query: 'telescope', ...args });
    return JSON.parse(r.result.content[0].text);
  };
  const read = async (token: string, ref: string, offset?: number) => (await call(token, 'read_project_memory', { ref, offset })).result;
  let documentHit: Hit;
  let wikiHit: Hit;

  await t.test('credential issuance, discovery and legacy isolation', async () => {
    const settings = mcpTokenSettings(db);
    assert.deepEqual(new Set(settings.projects.map((p) => p.id)), new Set([a.id, b.id, empty.id]));
    assert.equal(settings.tokens.find((row) => row.id === legacy.id)?.access, 'sessions');
    assert.deepEqual(settings.tokens.find((row) => row.id === alpha.id), {
      id: alpha.id, name: 'Alpha reader', access: 'project_memory', createdAt: settings.tokens[0].createdAt, lastUsed: undefined,
      projectId: a.id, projectName: 'Alpha', available: true,
    });
    assert.doesNotMatch(JSON.stringify(settings), /"hash"|"projectFolder"|"projectRepo"|ac_mem_/);
    assert.throws(() => createMcpToken(db, 'bad', null), /Invalid access/);
    assert.throws(() => createMcpToken(db, 'bad', 'project_memory'), /project is required/);
    assert.throws(() => createMcpToken(db, 'bad', undefined, a.id), /requires project memory access/);
    for (const id of [group.id, closed.id, 'spmissing']) assert.throws(() => createMcpToken(db, 'bad', 'project_memory', id), /unavailable/);

    const listing = (await rpc(alpha.token, 'tools/list')).json().result.tools as { name: string; annotations: { readOnlyHint: boolean } }[];
    assert.deepEqual(listing.map((tool) => tool.name), ['search_project_memory', 'read_project_memory']);
    assert.ok(listing.every((tool) => tool.annotations.readOnlyHint));
    for (const name of ['start_session', 'list_sessions', 'read_session', 'send_message', 'list_models', 'show_html', 'run_app']) {
      assert.equal((await call(alpha.token, name, {})).error.code, -32602);
    }
    const oldTools = (await rpc(legacy.token, 'tools/list')).json().result.tools as { name: string }[];
    assert.ok(oldTools.some((tool) => tool.name === 'start_session'));
    assert.ok(!oldTools.some((tool) => tool.name === 'search_project_memory'));
    const machine = createAccessToken(db, 'Machine test credential');
    assert.equal(bearerOf(`Bearer ${alpha.token}`), null);
    assert.equal(accessOk(db, alpha.token), false);
    assert.equal((await rpc(machine.token, 'tools/list')).statusCode, 401);
    assert.equal((await app.inject({ method: 'POST', url: `/mcp/run/${alpha.token}`, payload: {} })).statusCode, 404);

    const stripped = createMcpToken(db, 'Broken scoped credential', 'project_memory', a.id);
    rewrite((rows) => { delete rows.find((row) => row.id === stripped.id)!.access; });
    assert.equal((await rpc(stripped.token, 'tools/list')).statusCode, 401);
  });

  await t.test('returns verifiable note, wiki and document citations only inside the token project', async () => {
    const result = await search(alpha.token);
    assert.deepEqual(result.results.map((h) => h.kind).sort(), ['document', 'note', 'note', 'wiki']);
    assert.deepEqual((await search(emptyToken.token)).results, []);
    const notes = result.results.filter((h) => h.kind === 'note');
    assert.deepEqual(notes.map((h) => h.ref).sort(), [`note:${note.id}`, `note:${sessionNote.id}`].sort());
    assert.equal(JSON.parse((await read(alpha.token, `note:${note.id}`)).content[0].text).text, note.text);
    for (const entry of excluded) assert.equal((await read(alpha.token, `note:${entry.id}`)).isError, true);
    documentHit = result.results.find((h) => h.kind === 'document')!;
    assert.equal(documentHit.citation, 'Own manual, Section One');
    assert.equal(documentHit.path, ownFile);
    assert.ok(documentHit.text.length < 1000);
    const first = JSON.parse((await read(alpha.token, documentHit.ref)).content[0].text) as Hit;
    const last = JSON.parse((await read(alpha.token, documentHit.ref, first.nextOffset!)).content[0].text) as Hit;
    assert.equal(first.citation, documentHit.citation);
    assert.equal(first.text + last.text, longText);
    assert.equal(last.nextOffset, null);
    wikiHit = result.results.find((h) => h.kind === 'wiki')!;
    assert.equal(wikiHit.path, 'wiki/article.md');
    assert.equal(JSON.parse((await read(alpha.token, wikiHit.ref)).content[0].text).text, 'Telescope own wiki article');
    const other = await search(beta.token);
    for (const hit of other.results) {
      assert.equal((await read(alpha.token, hit.ref)).isError, true);
    }
    assert.equal((await read(beta.token, wikiHit.ref)).isError, true);
    assert.equal((await read(alpha.token, '../beta/wiki/foreign.md')).isError, true);
    const override = await search(alpha.token, { projectId: b.id, project: 'Beta', bases: [foreignBase.id] });
    assert.deepEqual(override, result);
  });

  await t.test('bounds and pages search results and rejects malformed input', async () => {
    for (let i = 0; i < 55; i++) addNote(`Nebula note ${i}`);
    const refs = new Set<string>();
    let offset: number | null = 0;
    for (const expected of [20, 20, 10]) {
      const page: Page = await search(alpha.token, { query: 'nebula', kind: 'note', offset, limit: 20 });
      assert.equal(page.results.length, expected);
      assert.equal(page.capped, true);
      page.results.forEach(({ ref }) => refs.add(ref));
      offset = page.nextOffset;
    }
    assert.equal(offset, null);
    assert.equal(refs.size, 50);
    for (const args of [{ query: '' }, { query: 'x'.repeat(501) }, { query: 'nebula', offset: -1 }, { query: 'nebula', limit: 21 }]) {
      assert.equal((await call(alpha.token, 'search_project_memory', args)).result.isError, true);
    }
  });

  await t.test('checks current source visibility on every invocation', async () => {
    updateSpace(db, a.id, { wikiMemory: false });
    assert.deepEqual((await search(alpha.token, { kind: 'wiki' })).results, []);
    assert.equal((await read(alpha.token, wikiHit.ref)).isError, true);
    updateSpace(db, a.id, { wikiMemory: null });
    assert.equal((await read(alpha.token, wikiHit.ref)).isError, undefined);
    fs.writeFileSync(article, '---\ndocument_status: retired\n---\nTelescope own wiki article');
    assert.equal((await read(alpha.token, wikiHit.ref)).isError, true);
    updateBase(db, ownBase.id, { space: b.id });
    assert.equal((await read(alpha.token, documentHit.ref)).isError, true);
    updateBase(db, ownBase.id, { space: a.id });
    assert.equal((await read(alpha.token, documentHit.ref)).isError, undefined);
    savePassage(ownBase.id, ownSource.id, ownFile, 'Telescope replacement');
    assert.equal((await read(alpha.token, documentHit.ref)).isError, true);
    assert.match((await search(alpha.token, { kind: 'document' })).results[0].text, /replacement/);

    const alias = createSpace(db, { name: 'Same repository folder', folder: a.folder });
    assert.equal((await read(alpha.token, `note:${note.id}`)).isError, true);
    deleteSpace(db, alias.id);
    assert.equal((await read(alpha.token, `note:${note.id}`)).isError, undefined);
  });

  await t.test('rejects disabled, moved, deleted and revoked scopes without falling through', async () => {
    kvSet(db, 'memory.enabled', '0');
    assert.equal((await rpc(alpha.token, 'tools/call', { name: 'read_project_memory', arguments: { ref: `note:${note.id}` } })).statusCode, 403);
    assert.equal((await rpc(legacy.token, 'tools/list')).statusCode, 200);
    kvSet(db, 'memory.enabled', '1');
    updateSpace(db, a.id, { memoryShared: false });
    assert.equal((await rpc(alpha.token, 'tools/list')).statusCode, 403);
    updateSpace(db, a.id, { memoryShared: true });
    fs.renameSync(a.folder, path.join(tmp, 'changed'));
    fs.symlinkSync(path.join(tmp, 'changed'), a.folder);
    assert.equal((await rpc(alpha.token, 'tools/list')).statusCode, 403);
    deleteSpace(db, a.id);
    assert.equal((await rpc(alpha.token, 'tools/list')).statusCode, 403);
    revokeMcpToken(db, alpha.id);
    assert.equal((await rpc(alpha.token, 'tools/list')).statusCode, 401);
    assert.equal((await rpc(beta.token, 'tools/list')).statusCode, 200);
  });
});
