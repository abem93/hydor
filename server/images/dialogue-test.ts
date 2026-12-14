import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { RunCtx } from '../features/types.ts';
import { ffmpegBin, forgetFfmpeg } from '../media/frames.ts';
import { loadConfig, saveConfig } from '../models/config.ts';
import { dialogueTool } from './dialogue.ts';

assert.ok(process.env.DATA_DIR?.startsWith(os.tmpdir() + path.sep));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dialogue-test-'));
const config = loadConfig();
config.openrouter.apiKey = 'test-key';
saveConfig(config);
const ctx = { step: true, cwd: dir } as RunCtx;
const turn = { text: ' Exact "words". ', voice: 'Kore', instructions: '  calmly  ' };
const calls: any[] = [];
let failAt = 0;
const originalFetch = globalThis.fetch;
globalThis.fetch = (async (_url, init) => {
  calls.push(JSON.parse(String(init?.body)));
  if (calls.length === failAt) return new Response('failure', { status: 500 });
  return new Response(Buffer.alloc(4800), { headers: { 'content-type': 'audio/pcm; rate=24000; channels=1' } });
}) as typeof fetch;
try {
  for (const args of [
    { turns: [] }, { turns: Array(201).fill(turn) }, { turns: [turn, { ...turn, voice: '' }] },
    { turns: [{ ...turn, text: 'a'.repeat(40001) }] }, { turns: [{ ...turn, instructions: 12 }] },
  ]) {
    const result = await dialogueTool.run(args, ctx);
    assert.ok(typeof result === 'object' && result.isError);
  }
  assert.equal(calls.length, 0);
  if (await ffmpegBin() && spawnSync('ffprobe', ['-version']).status === 0) {
    const result = await dialogueTool.run({ turns: Array(26).fill(turn), name: 'test' }, ctx);
    assert.equal(typeof result, 'string');
    const audio = result as string;
    assert.ok(path.isAbsolute(audio));
    assert.equal(calls.length, 2);
    assert.deepEqual(calls.map((c) => c.input.length), [25, 1]);
    assert.deepEqual(calls[0].input[0], turn);
    assert.ok(calls.every((c) => c.model === 'google/gemini-3.8-flash-tts'));
    const duration = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', audio], { encoding: 'utf8' }));
    assert.ok(duration > 0.19 && duration < 0.4, `joined duration ${duration}`);
    calls.length = 0;
    failAt = 2;
    const failed = await dialogueTool.run({ turns: Array(51).fill(turn) }, ctx);
    assert.ok(typeof failed === 'object' && failed.isError && failed.text.includes('1 completed'));
    assert.equal(calls.length, 2);
    calls.length = 0;
  } else console.log('Skipping audio concatenation without ffmpeg and ffprobe');
  const stopped = await dialogueTool.run({ turns: [turn] }, { ...ctx, signal: AbortSignal.abort() });
  assert.ok(typeof stopped === 'object' && stopped.isError);
  assert.equal(calls.length, 0);
  const oldPath = process.env.PATH;
  const oldBin = process.env.HYDOR_FFMPEG;
  try {
    process.env.PATH = dir;
    process.env.HYDOR_FFMPEG = path.join(dir, 'missing-ffmpeg');
    forgetFfmpeg();
    const missing = await dialogueTool.run({ turns: Array(26).fill(turn) }, ctx);
    assert.ok(typeof missing === 'object' && missing.isError && missing.text.includes('ffmpeg'));
    assert.equal(calls.length, 0);
  } finally {
    if (oldPath === undefined) delete process.env.PATH; else process.env.PATH = oldPath;
    if (oldBin === undefined) delete process.env.HYDOR_FFMPEG; else process.env.HYDOR_FFMPEG = oldBin;
    forgetFfmpeg();
  }
  console.log('dialogue tests passed');
} finally {
  globalThis.fetch = originalFetch;
  fs.rmSync(dir, { recursive: true, force: true });
}
