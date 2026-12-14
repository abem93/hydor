// App steps use this only after the complete dialogue has been approved.
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { noKeyText, openRouterKey } from '../connections/openrouter-key.ts';
import type { RunTool } from '../features/types.ts';
import { ffmpegBin } from '../media/frames.ts';
import { OPENROUTER_URL } from '../models/openrouter.ts';
import { generateSpeech, saveAudio, type Turn } from './audio.ts';

const MODEL = 'google/gemini-3.8-flash-tts';
const BATCH = 25;
const LIMIT = 40_000;
const TIMEOUT = 240_000;

export const dialogueTool: RunTool = {
  name: 'voice_dialogue',
  description: 'Make an already approved dialogue into one MP3, preserving each turn and voice.',
  annotations: { readOnlyHint: false, openWorldHint: true },
  inputSchema: {
    type: 'object',
    properties: {
      turns: { type: 'array', minItems: 1, maxItems: 200, items: { type: 'object', properties: { text: { type: 'string' }, voice: { type: 'string' }, instructions: { type: 'string' } }, required: ['text', 'voice'] } },
      name: { type: 'string' },
    },
    required: ['turns'],
  },
  async run(args, ctx) {
    const error = (text: string) => ({ isError: true as const, text });
    if (!ctx.step) return error('voice_dialogue is available only to app steps.');
    if (!Array.isArray(args.turns) || !args.turns.length || args.turns.length > 200 || (args.name !== undefined && typeof args.name !== 'string')) return error('Give 1–200 dialogue turns and an optional name.');
    let length = 0;
    const turns: Turn[] = [];
    for (const t of args.turns) {
      if (!t || typeof t !== 'object' || typeof t.text !== 'string' || !t.text.trim() || typeof t.voice !== 'string' || !t.voice.trim() || (t.instructions !== undefined && typeof t.instructions !== 'string')) return error('Every turn needs nonempty text and voice; instructions must be a string.');
      length += t.text.length + (t.instructions?.length ?? 0);
      if (length > LIMIT) return error('Dialogue text and instructions together must be at most 40,000 characters.');
      turns.push({ text: t.text, voice: t.voice, ...(t.instructions !== undefined ? { instructions: t.instructions } : {}) });
    }
    if (ctx.signal?.aborted) return error('Dialogue generation was stopped.');
    const bin = await ffmpegBin();
    if (!bin && turns.length > BATCH) return error('This dialogue needs multiple parts; install ffmpeg before generating it.');
    if (ctx.signal?.aborted) return error('Dialogue generation was stopped.');
    const k = await openRouterKey(ctx, { why: 'Generate the approved dialogue with Gemini speech through OpenRouter.' });
    if (k.key === null) return error(noKeyText(k, 'Dialogue generation'));
    let tmp: string | undefined;
    let completed = 0;
    const timeout = AbortSignal.timeout(TIMEOUT);
    const signal = ctx.signal ? AbortSignal.any([ctx.signal, timeout]) : timeout;
    try {
      if (bin) tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'hydor-dialogue-'));
      const files: string[] = [];
      for (let i = 0; i < turns.length; i += BATCH) {
        signal.throwIfAborted();
        const made = await generateSpeech({ base: OPENROUTER_URL, key: k.key, model: MODEL, input: turns.slice(i, i + BATCH), format: bin ? 'pcm' : 'mp3', signal });
        completed++;
        if (!bin) {
          if (made.ext !== 'mp3') return error('The provider returned audio that needs ffmpeg to make an MP3; this part may have been billed.');
          signal.throwIfAborted();
          const saved = await saveAudio(made, path.resolve(ctx.cwd, 'audio'), args.name ?? 'dialogue');
          return saved.path;
        }
        const file = path.join(tmp!, `part-${files.length}.${made.ext}`);
        await fs.writeFile(file, made.data);
        files.push(file);
      }
      const output = path.join(tmp!, 'dialogue.mp3');
      const inputs = files.flatMap((file) => ['-i', file]);
      const filter = `${files.map((_, i) => `[${i}:a]`).join('')}concat=n=${files.length}:v=0:a=1[out]`;
      await new Promise<void>((resolve, reject) => {
        execFile(bin!, ['-nostdin', '-v', 'error', ...inputs, '-filter_complex', filter, '-map', '[out]', '-c:a', 'libmp3lame', '-y', output], { timeout: TIMEOUT, signal, maxBuffer: 1024 * 1024, env: { ...process.env, CUDA_VISIBLE_DEVICES: '' } }, (err) => err ? reject(err) : resolve());
      });
      signal.throwIfAborted();
      const data = await fs.readFile(output);
      signal.throwIfAborted();
      const saved = await saveAudio({ data, ext: 'mp3' }, path.resolve(ctx.cwd, 'audio'), args.name ?? 'dialogue');
      return saved.path;
    } catch {
      return error(`Dialogue generation ${signal.aborted ? 'was stopped or timed out' : 'failed'}. ${completed ? `${completed} completed part(s), and any failed request that reached the provider, may have been billed; no parts were retried.` : 'A request may have been billed if it reached the provider.'}`);
    } finally {
      if (tmp) await fs.rm(tmp, { recursive: true, force: true });
    }
  },
};
