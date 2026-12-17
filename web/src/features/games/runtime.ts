import type { GameState } from '@shared/games';

// The sender is a sandboxed game. Keep its data out of markup, commands, URLs and filenames.
const plain = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const label = (v: unknown) => (typeof v === 'string' ? v.slice(0, 120) : '');
function screenshot(value: unknown) {
  if (typeof value !== 'string' || value.length > 450000) return;
  const data = /^data:image\/(?:jpeg|png|webp);base64,([a-z\d+/]+={0,2})$/i.exec(value);
  if (data && data[1].length % 4 === 0) return value;
}
export function runtimeState(s: unknown): GameState | null {
  if (
    !plain(s) ||
    typeof s.paused !== 'boolean' ||
    typeof s.frame !== 'number' ||
    !Number.isSafeInteger(s.frame) ||
    s.frame < 0 ||
    !Array.isArray(s.objects) ||
    !Array.isArray(s.params)
  )
    return null;
  const props = (obj: Record<string, unknown>) =>
    Object.fromEntries(
      Object.entries(obj)
        .slice(0, 32)
        .filter(([, v]) => typeof v === 'string' || Number.isFinite(v))
        .map(([k, v]) => [label(k), typeof v === 'number' ? v : label(v)]),
    );
  const objects = s.objects.slice(0, 150).flatMap((o) => (plain(o) && plain(o.properties) ? [{ name: label(o.name), properties: props(o.properties) }] : []));
  const params = s.params
    .slice(0, 32)
    .flatMap((p) =>
      plain(p) && [p.min, p.max, p.step, p.value].every(Number.isFinite) && Number(p.step) > 0 && Number(p.max) >= Number(p.min)
        ? [{ key: label(p.key), label: label(p.label), value: Number(p.value), min: Number(p.min), max: Number(p.max), step: Number(p.step) }]
        : [],
    );
  return {
    paused: s.paused,
    frame: s.frame,
    fps: typeof s.fps === 'number' && Number.isFinite(s.fps) ? Math.round(s.fps) : 0,
    objects,
    params,
    recordingActive: s.recordingActive === true,
    recording: s.recording,
    error: label(s.error),
    capture: screenshot(s.capture),
  };
}
export interface TestCase {
  build: string;
  recording: unknown;
  expected: GameState['objects'];
  frame: number;
  note: string;
  capture?: string;
  fps: number;
}
export function readTest(data: unknown, build: string): TestCase {
  if (
    !plain(data) ||
    data.build !== build ||
    !plain(data.recording) ||
    !Array.isArray(data.recording.inputs) ||
    !data.recording.inputs.length ||
    data.recording.inputs.length > 36000
  )
    throw Error('Invalid replay file');
  const state = runtimeState({ objects: data.expected, params: [], frame: data.frame, capture: data.capture, fps: data.fps, paused: true });
  if (!state) throw Error('Invalid replay state');
  return { build, recording: data.recording, expected: state.objects, frame: state.frame, capture: state.capture, note: label(data.note), fps: state.fps };
}

// Only edit a starter's explicit, unique numeric defaults. Never insert a string
// from the sandbox into executable source or rewrite an arbitrary game.
export function tunedSource(source: string, params: GameState['params']): string | undefined {
  const speed = params.find((p) => p.key === 'speed')?.value;
  const seed = params.find((p) => p.key === 'seed')?.value;
  if (speed === undefined || seed === undefined || !Number.isInteger(speed * 2) || speed < 1 || speed > 8 || !Number.isInteger(seed) || seed < 1 || seed > 9999)
    return;
  const pattern = /^  const defaults = \/\* hydor-tuning \*\/ \{"speed":[\d.]+,"seed":\d+\};$/gm;
  if (source.match(pattern)?.length !== 1) return;
  return source.replace(pattern, '  const defaults = /* hydor-tuning */ ' + JSON.stringify({ speed, seed }) + ';');
}
