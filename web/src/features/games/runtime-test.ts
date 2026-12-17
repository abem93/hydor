import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readTest, runtimeState, tunedSource } from './runtime.ts';

const build = 'demo/phaser-game.html';
const capture = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z/D/PwAG/gL+DHWJ3gAAAABJRU5ErkJggg==';
const object = { name: 'Player', properties: { x: 1.25, state: 'moving' } };
const parameter = { key: 'speed', label: 'Speed', value: 3, min: 0, max: 10, step: 0.5 };
const recording = {
  version: 1,
  initial: {
    frame: 0,
    player: { x: 0, y: 0 },
    stars: Array.from({ length: 6 }, (_, i) => ({ name: 'star-' + (i + 1), x: i, y: 1, collected: false })),
    score: 0,
    params: [3, 42],
  },
  inputs: [{ right: true, left: false, down: false, up: false }],
};
const state = { paused: false, frame: 1, fps: 59.6, objects: [object], params: [parameter], recordingActive: true, recording, capture };
const replay = { build, expected: [object], frame: 1, fps: 59.6, recording, note: 'after one step', capture };

test('writes only known numeric starter settings at one explicit marker', () => {
  const line = '  const defaults = /* hydor-tuning */ {"speed":3,"seed":42};';
  const params = [parameter, { ...parameter, key: 'seed', value: 7 }];
  assert.equal(tunedSource(line, params), line.replace('42', '7'));
  assert.equal(tunedSource(line + '\n' + line, params), undefined);
  assert.equal(tunedSource('custom game', params), undefined);
  assert.equal(tunedSource(line, [{ ...parameter, value: Infinity }, params[1]]), undefined);
  assert.equal(tunedSource(line, [parameter, { ...params[1], value: 1.5 }]), undefined);
});

test('accepts a runtime snapshot, rounds FPS and keeps the PNG capture', () => {
  assert.deepEqual(runtimeState(state), { ...state, fps: 60, error: '' });
});

test('rejects malformed snapshots and frames outside the safe integer range', () => {
  for (const data of [null, [], {}, { ...state, paused: 1 }, { ...state, params: {} }, { ...state, objects: null }]) {
    assert.equal(runtimeState(data), null);
  }
  for (const frame of [-1, 0.5, '1', NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(runtimeState({ ...state, frame }), null);
  }
  for (const frame of [0, Number.MAX_SAFE_INTEGER]) {
    assert.equal(runtimeState({ ...state, frame })?.frame, frame);
  }
});

test('keeps scalar properties, bounded labels and valid numeric parameters', () => {
  const long = 'x'.repeat(121);
  const result = runtimeState({
    ...state,
    fps: Infinity,
    recordingActive: 'true',
    error: long,
    objects: [null, {}, { name: long, properties: { ...object.properties, [long]: long, nested: {}, list: [], flag: true, empty: null } }],
    params: [null, [], parameter, { ...parameter, value: '3' }, { ...parameter, min: NaN }, { ...parameter, step: 0 }, { ...parameter, max: -1 }],
  });
  assert.ok(result);
  const clipped = 'x'.repeat(120);
  assert.deepEqual(result.objects, [{ name: clipped, properties: { ...object.properties, [clipped]: clipped } }]);
  assert.deepEqual(result.params, [parameter]);
  assert.equal(result.error, clipped);
  assert.equal(result.fps, 0);
  assert.equal(result.recordingActive, false);
});

test('excludes non-finite numbers from object properties saved in replays', () => {
  const properties = { score: 4, invalid: NaN, above: Infinity, below: -Infinity };
  const result = runtimeState({ ...state, objects: [{ name: 'Player', properties }] });
  assert.ok(result);
  assert.deepEqual(result.objects, [{ name: 'Player', properties: { score: 4 } }]);
});

test('caps the counts of objects, properties and parameters', () => {
  const properties = Object.fromEntries(Array.from({ length: 33 }, (_, i) => ['p' + i, i]));
  const objects = Array.from({ length: 151 }, (_, i) => ({ name: String(i), properties }));
  const params = Array.from({ length: 33 }, (_, i) => ({ ...parameter, key: String(i) }));
  const result = runtimeState({ ...state, objects, params });
  assert.ok(result);
  assert.deepEqual(
    result.objects.map((o) => o.name),
    objects.slice(0, 150).map((o) => o.name),
  );
  assert.deepEqual(Object.keys(result.objects[0].properties), Object.keys(properties).slice(0, 32));
  assert.deepEqual(result.params, params.slice(0, 32));
});

test('discards remote URLs, unsupported image types, and oversized or malformed captures', () => {
  for (const invalid of [
    'https://example.invalid/snapshot.png',
    'data:image/svg+xml;base64,PHN2Zy8+',
    'data:text/plain;base64,YQ==',
    'data:image/png,YQ==',
    'data:image/png;base64,',
    'data:image/png;base64,YQ!!',
    'data:image/png;base64,' + 'A'.repeat(450000),
  ]) {
    const result = runtimeState({ ...state, capture: invalid });
    assert.ok(result);
    assert.equal(result.capture, undefined);
  }
});

test('discards an image capture whose base64 payload contains only padding', () => {
  const result = runtimeState({ ...state, capture: 'data:image/png;base64,====' });
  assert.ok(result);
  assert.equal(result.capture, undefined);
});

test('loads the replay for the requested build and normalizes the saved snapshot', () => {
  assert.deepEqual(readTest(replay, build), { ...replay, fps: 60 });
  const filtered = readTest(
    {
      ...replay,
      expected: [null, { ...object, properties: { ...object.properties, nested: {} } }],
      note: 'a'.repeat(121),
      capture: 'https://example.invalid/frame.png',
      fps: '60',
    },
    build,
  );
  assert.deepEqual(filtered, { ...replay, expected: [object], capture: undefined, fps: 0, note: 'a'.repeat(120) });
});

test('rejects a replay for a different build, including the same filename in another directory', () => {
  assert.throws(() => readTest(replay, 'other/phaser-game.html'), /Invalid replay file/);
});

test('accepts a replay of 36,000 frames and rejects a longer input list', () => {
  const inputs = Array.from({ length: 36000 }, () => recording.inputs[0]);
  const atLimit = { ...replay, frame: 36000, recording: { ...recording, inputs } };
  assert.equal(readTest(atLimit, build).frame, 36000);
  const overLimit = { ...atLimit, frame: 36001, recording: { ...recording, inputs: [...inputs, recording.inputs[0]] } };
  assert.throws(() => readTest(overLimit, build), /Invalid replay file/);
});

test('rejects missing recordings, empty or malformed input lists, and invalid expected states', () => {
  for (const data of [
    null,
    [],
    {},
    { ...replay, recording: null },
    { ...replay, recording: {} },
    { ...replay, recording: { inputs: 'right' } },
    { ...replay, recording: { inputs: [] } },
  ]) {
    assert.throws(() => readTest(data, build), /Invalid replay file/);
  }
  for (const data of [
    { ...replay, expected: {} },
    { ...replay, frame: -1 },
    { ...replay, frame: 0.5 },
  ]) {
    assert.throws(() => readTest(data, build), /Invalid replay state/);
  }
});
