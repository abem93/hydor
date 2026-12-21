import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { allSteps, evalRule, fillRefs, valueOf } from '../../shared/app-manifest.ts';
import { readSourceFolder } from '../documents/folder.ts';
import { templateById } from './templates.ts';

const app = templateById('podcast-studio')!;
const steps = allSteps(app.flow!.steps);
const step = (id: string): any => {
  const found = steps.find((s) => s.id === id);
  assert.ok(found, `missing ${id} step`);
  return found;
};
const scope = (inputs: Record<string, unknown> = {}, results: Record<string, Record<string, unknown> | null> = {}, vars: Record<string, unknown> = {}) => ({ inputs, steps: results, vars });
const args = (s: any, context: ReturnType<typeof scope>) => valueOf(s.with, context) as Record<string, unknown>;
const call = (name: string, arguments_: Record<string, unknown>) => {
  const request = { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: arguments_ } };
  const child = spawnSync('python3', ['plugins/podcast-studio/server/podcast_studio_server.py'], { input: JSON.stringify(request) + '\n', encoding: 'utf8' });
  assert.equal(child.status, 0, child.stderr);
  const response = JSON.parse(child.stdout);
  assert.ok(response.result, child.stdout);
  return response.result;
};
const prepareSources = (s: any, context: ReturnType<typeof scope>) => call('prepare_sources', args(s, context));
const files = step('files'), notes = step('notes'), sources = step('sources');
const script = step('script'), prepared = step('prepared'), review = step('review'), voice = step('voice');
const folderSource = 'Files in the podcast folder', knowledgeSource = 'Indexed knowledge of the project';
assert.equal(files.tool, 'read_document');
assert.equal(sources.tool, 'plugin:podcast-studio/prepare_sources');
assert.equal(notes.tool, 'knowledge_search');
assert.deepEqual(notes.with, { query: '{{topic}}', projectOnly: true, limit: 12 });
assert.equal(prepared.tool, 'plugin:podcast-studio/prepare_script');
assert.deepEqual(prepared.with, { lines: '{{script.lines}}', voice_a: '{{voice_a}}', voice_b: '{{voice_b}}' });
assert.deepEqual(script.tools, []);
assert.ok(!script.outputs.some((o: any) => o.id === 'dialogue'));

if (spawnSync('python3', ['--version']).status !== 0) {
  console.log('Skipping the Podcast Studio plugin tests without Python 3');
  process.exit(0);
}
const dir = mkdtempSync(join(tmpdir(), 'podcast-sources-'));
try {
  mkdirSync(join(dir, 'podcast'));
  writeFileSync(join(dir, 'podcast', 'long.txt'), 'a'.repeat(15000) + 'END_MARKER');
  writeFileSync(join(dir, 'podcast', 'short.txt'), 'short source survives');
  const fileScope = scope({ source: folderSource, topic: 'normal topic' }, {}, { project_folder: dir });
  assert.equal(evalRule(files.if, fileScope), true);
  assert.equal(evalRule(notes.if, fileScope), false);
  assert.deepEqual(args(files, fileScope), { path: 'podcast', folder: true, condenseFor: 'script', topic: 'normal topic' });
  writeFileSync(join(dir, 'podcast', 'ignore.bin'), 'noise');
  const fileResult = await readSourceFolder(join(dir, 'podcast'));
  const fileValues = { text: fileResult.report, data: { text: fileResult.text, sourceReview: fileResult.report } };
  const prompt = fillRefs(script.instructions, scope({ topic: 'normal topic' }, { files: fileValues, sources: {} }));
  assert.match(prompt, /a{15000}END_MARKER/);
  assert.doesNotMatch(prompt, /ignore.bin/);
  assert.equal(valueOf(app.flow!.outputs!.report, scope({}, { files: fileValues })), fileResult.report);
  assert.ok(prompt.length < 28000, `prompt has ${prompt.length} characters`);
  assert.match(prompt, /short source survives/);
  assert.match(prompt, /a{1000}/);
  assert.match(prompt, /normal topic/);

  const knowledgeScope = scope({ source: knowledgeSource, topic: 'normal topic', project: 'internal-project-id' }, { notes: { data: { passages: [{ file: 'notes.md', text: 'knowledge passage' }] } } });
  assert.equal(evalRule(notes.if, knowledgeScope), true);
  assert.equal(evalRule(sources.if, knowledgeScope), true);
  assert.deepEqual(args(notes, knowledgeScope), { query: 'normal topic', projectOnly: true, limit: 12 });
  assert.deepEqual(args(notes, scope({ topic: '', project: 'internal-project-id' })), { query: '', projectOnly: true, limit: 12 });
  assert.ok(!JSON.stringify(args(notes, scope({ topic: '', project: 'internal-project-id' }))).includes('internal-project-id'));
  assert.deepEqual(args(sources, knowledgeScope), { passages: [{ file: 'notes.md', text: 'knowledge passage' }] });
  const knowledgeResult = prepareSources(sources, knowledgeScope);
  assert.match(knowledgeResult.structuredContent.text, /knowledge passage/);
  const overview = fillRefs(script.instructions, scope({ topic: '', project: 'internal-project-id' }, { sources: { data: knowledgeResult.structuredContent } }), { max: 100001 });
  assert.match(overview, /knowledge passage/);
  assert.match(overview, /pick the most interesting focus/i);
  assert.ok(!overview.includes('internal-project-id'));
  const emptyKnowledge = scope({ source: knowledgeSource }, { notes: { data: { passages: [] } } });
  assert.equal(prepareSources(sources, emptyKnowledge).isError, true);
  writeFileSync(join(dir, 'podcast', 'long.txt'), '  ');
  writeFileSync(join(dir, 'podcast', 'short.txt'), '');
  assert.ok((await readSourceFolder(join(dir, 'podcast'))).error);

  const lines = [
    { speaker: 'Ada', text: 'First. ' + 'x'.repeat(21000), manner: 'calm', source: 'secret-source.md' },
    { speaker: 'Bob', text: 'The final line is visible.', manner: 'warm', source: 'other.md' },
  ];
  const scriptScope = scope({ voice_a: 'Kore – female, firm', voice_b: 'Puck – male, upbeat' }, { script: { lines } });
  const result = call('prepare_script', args(prepared, scriptScope));
  assert.ok(!result.isError, JSON.stringify(result));
  const data = result.structuredContent;
  assert.deepEqual(data.turns, [{ text: lines[0].text, voice: 'Kore', instructions: 'calm' }, { text: lines[1].text, voice: 'Puck', instructions: 'warm' }]);
  assert.match(review.question, /OpenRouter/);
  assert.match(review.question, /\{\{prepared\.data\.review\}\}/);
  const reviewScope = scope({}, { files: fileValues, prepared: { data }, script: { title: 'Episode', lines } });
  const question = fillRefs(review.question, reviewScope, { max: 100001 });
  assert.match(question, /The final line is visible\./);
  assert.match(question, /Skipped.*ignore.bin/);
  assert.match(question, /Included.*long.txt/);
  assert.ok(question.length > 20000);
  assert.equal(voice.tool, 'voice_dialogue');
  const voiceArgs = args(voice, reviewScope);
  assert.deepEqual(voiceArgs.turns, data.turns);
  assert.doesNotMatch(JSON.stringify(voiceArgs), /ignore.bin|long.txt/);
  assert.ok(!JSON.stringify(voiceArgs).includes('secret-source.md'));
  assert.ok(!JSON.stringify(voiceArgs).includes('other.md'));

  const approval = step('approval');
  for (const audio of ['Yes', 'No']) for (const auto of ['Yes', 'No']) for (const yes of [true, false]) {
    const context = scope({ audio, auto }, { review: { yes } }, { run: { source: 'web' } });
    const asks = evalRule(approval.rule, context) && evalRule(review.if, context);
    const makesAudio = evalRule(voice.if, context);
    assert.equal(asks, audio === 'Yes' && auto === 'No', `review: ${audio}/${auto}/${yes}`);
    assert.equal(makesAudio, audio === 'Yes' && (auto === 'Yes' || yes), `audio: ${audio}/${auto}/${yes}`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log('Podcast source tests passed');
