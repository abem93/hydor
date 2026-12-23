import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { GameState } from '../../shared/games.ts';
import { starterHtml } from './starters.ts';

type Handler = (event: Record<string, unknown>) => void;
type Recording = {
  version: 1;
  initial: { frame: number; player: { x: number; y: number }; stars: { collected: boolean }[]; score: number; params: number[] };
  inputs: Record<string, boolean>[];
};

function target() {
  const handlers = new Map<string, Handler>();
  return {
    addEventListener: (event: string, fn: Handler) => handlers.set(event, fn),
    fire(event: string, values: Record<string, unknown> = {}) {
      const handler = handlers.get(event);
      assert.ok(handler, 'missing listener for ' + event);
      handler({ preventDefault() {}, ...values });
    },
  };
}

function game(kind: 'phaser' | 'three') {
  const html = starterHtml(kind);
  assert.ok(Buffer.byteLength(html) < 24_000, 'the generated source stays small and editable');
  const source = html.match(/<script>\s*([\s\S]*?)<\/script>/)?.[1];
  assert.ok(source);
  const window = target();
  const buttons = ['left', 'up', 'down', 'right'].map(key => ({
    ...target(), dataset: { key }, classList: { toggle() {} }, setPointerCapture() {},
  }));
  const element = { textContent: '', onclick: () => {} };
  const document = { ...target(), getElementById: () => element, querySelectorAll: () => buttons };
  let state: GameState;
  const parent = { postMessage: (m: { type: string; state: GameState }) => {
    assert.equal(m.type, 'hydor-game-state');
    state = structuredClone(m.state);
  } };
  let tick = (_now: number) => {};
  // Leave rendering asynchronous while driving the real message handler and clock.
  // Engine startup failure is handled by the page itself (the VM has no canvas or CDN).
  vm.runInNewContext(source, { window, document, parent, requestAnimationFrame: (cb: typeof tick) => { tick = cb; } });
  function command(op: string, extra = {}) {
    window.fire('message', { source: parent, data: { type: 'hydor-game', op, ...extra } });
    return state;
  }
  function key(down: boolean, key: string) { window.fire(down ? 'keydown' : 'keyup', { key }); }
  return { command, key, buttons, tick: (now: number) => tick(now), window, reset: () => element.onclick() };
}

for (const kind of ['phaser', 'three'] as const) {
  const { command, key, buttons, tick, window, reset } = game(kind);
  const state = () => command('snapshot');
  const position = () => state().objects[0].properties;
  command('pause');
  const first = command('restart');
  assert.equal(first.objects.length, 7);
  assert.deepEqual(first.params.map(p => [p.key, p.value]), [['speed', 3], ['seed', 42]]);
  assert.match(command('restore').error!, /No checkpoint/);
  window.fire('message', { source: {}, data: { type: 'hydor-game', op: 'step' } });
  assert.equal(state().frame, 0, 'only the parent can advance the frame');

  // Overlapping aliases, keyboard + touch, pointer cancellation and blur.
  key(true, 'D'); key(true, 'ArrowRight');
  key(false, 'D');
  buttons[1].fire('pointerdown', { button: 0, pointerId: 22 });
  command('step');
  assert.deepEqual(position(), { x: 0.05, y: 0.05, score: 0 });
  buttons[1].fire('pointercancel', { pointerId: 22 });
  key(true, 'ArrowLeft'); command('step');
  assert.equal(position().x, 0.05, 'opposite inputs cancel');
  window.fire('blur'); command('step');
  assert.deepEqual(position(), { x: 0.05, y: 0.05, score: 0 });
  window.fire('keydown', { target: buttons[2], key: 'Enter', code: 'Enter' });
  command('step');
  window.fire('keyup', { key: 'Enter', code: 'Enter', ctrlKey: true });
  command('step');
  assert.deepEqual(position(), { x: 0.05, y: 0, score: 0 }, 'focused direction buttons also work from the keyboard');

  command('restart'); command('record');
  assert.match(command('tune', { key: 'speed', value: 6 }).error!, /Stop/);
  key(true, 's'); key(true, 'd');
  command('resume');
  tick(0); tick(5); tick(55); tick(100);
  const recorded = command('stop');
  const recording = recorded.recording as Recording;
  assert.equal(recorded.frame, 6);
  assert.equal(recording.inputs.length, 6);
  assert.deepEqual(position(), { x: 0.3, y: -0.3, score: 0 });
  command('pause'); tick(5000);
  assert.equal(state().frame, 6);
  command('step');
  assert.equal(state().frame, 7);
  command('record');
  const playing = command('replay', { recording });
  assert.equal(playing.recordingActive, false, 'replaying ends any recording');
  assert.equal(playing.frame, 0);
  key(true, 'a');
  tick(6000); tick(6017); tick(6100); tick(6150);
  const end = state();
  assert.equal(end.frame, recorded.frame);
  assert.deepEqual(end.objects, recorded.objects);
  assert.equal(end.paused, true);
  command('step');
  assert.deepEqual(state().objects, end.objects, 'end-of-replay clears live and playback input');

  // Checkpoints save collection state and tuning, even when taken at nonzero frames.
  command('tune', { key: 'speed', value: 8 });
  command('tune', { key: 'seed', value: 99 });
  assert.notDeepEqual(state().objects, first.objects);
  const start = command('checkpoint');
  command('record');
  for (const star of start.objects.slice(1)) {
    let steps = 0;
    while (state().objects.find(s => s.name === star.name)?.properties.collected === 0) {
      const p = position();
      for (const [axis, neg, pos] of [['x', 'a', 'd'], ['y', 's', 'w']]) {
        const delta = Number(star.properties[axis]) - Number(p[axis]);
        key(delta < -0.08, neg); key(delta > 0.08, pos);
      }
      command('step');
      assert.ok(++steps < 150, 'every pickup is reachable');
    }
  }
  const complete = command('stop');
  assert.equal(position().score, 6);
  command('tune', { key: 'speed', value: 1 });
  assert.deepEqual(command('restore').params, start.params);
  assert.deepEqual(state().objects, start.objects);
  assert.equal(state().frame, start.frame);
  command('replay', { recording: complete.recording });
  // Vary the callback rate across the two runs. A deadline catches a stalled replay.
  for (let now = 7000; now < 27000 && !state().paused; now += 93) tick(now);
  assert.ok(state().paused);
  assert.deepEqual(state().objects, complete.objects);
  assert.equal(state().frame, complete.frame);

  // Invalid external recordings are rejected atomically, before any state is restored.
  for (const bad of [
    { ...recording, inputs: [{}] },
    { ...recording, initial: { ...recording.initial, player: { x: Infinity, y: 0 } } },
    { ...recording, initial: { ...recording.initial, stars: [] } },
    { ...recording, initial: { ...recording.initial, score: 5 } },
    { ...recording, inputs: Array(36001) },
  ]) {
    assert.match(command('replay', { recording: bad }).error!, /Invalid/);
    assert.deepEqual(state().objects, complete.objects);
  }
  assert.match(command('tune', { key: 'seed', value: 1.5 }).error!, /whole-number/);
  assert.match(command('tune', { key: 'speed', value: 100 }).error!, /Invalid/);
  assert.equal(command('replay', { recording: { ...recording, inputs: [] } }).paused, true);
  command('tune', { key: 'seed', value: 42 });
  reset();
  assert.equal(state().paused, false);
  assert.deepEqual(state().objects, first.objects);

  // Catch-up is bounded after a suspended tab. Long recordings stop at an exact, replayable frame.
  command('record');
  key(true, 'w'); key(true, 'd');
  tick(0); tick(60_000);
  assert.equal(state().frame, 15);
  for (let i = 1; i < 2400; i++) tick(60_000 + i * 250);
  const capped = state();
  assert.equal(capped.frame, 36_000);
  assert.equal(capped.recordingActive, false);
  assert.equal(capped.paused, true);
  assert.equal((capped.recording as Recording).inputs.length, 36_000);
  assert.equal(capped.objects[0].properties.x, 9);
  assert.equal(capped.objects[0].properties.y, 7);
}

// Optional software-rendered browser regression, using only local copies of the pinned engines.
// node --experimental-strip-types server/games/starters-test.ts --browser <phaser.min.js or -> <three.module.min.js>
if (process.argv[2] === '--browser') {
  const [, , , phaser, three] = process.argv;
  assert.ok(phaser && three, 'Pass two engine files. Use - for Phaser to test the offline canvas.');
  const engines = { phaser: phaser === '-' ? null : await fs.readFile(phaser), three: await fs.readFile(three) };
  const cdp = pathToFileURL(path.resolve('scripts/guide-shots/cdp.mjs')).href;
  const { Browser } = await import(cdp);
  const browser = await Browser.launch();
  try {
    for (const kind of ['phaser', 'three'] as const) {
      const page = await browser.page();
      const script = engines[kind];
      await page.route(/.*/, ({ url }: { url: string }) => {
        if (url === 'http://game.test/') return { body: starterHtml(kind), headers: { 'content-type': 'text/html' } };
        if (/^https:\/\/cdn\.jsdelivr\.net\/npm\//.test(url) && script) {
          return { body: script, headers: { 'content-type': 'text/javascript', 'access-control-allow-origin': '*' } };
        }
        return { status: 404 };
      });
      await page.viewport(640, 480, { scale: 1 });
      await page.initScript(`addEventListener('message', e => {
        if (e.data?.type === 'hydor-game-state') window.lastGameState = e.data.state;
      });`);
      await page.goto('http://game.test/');
      await page.waitFor('!!document.querySelector("#view canvas")');
      if (kind === 'phaser') assert.equal(await page.eval('window.Phaser?.VERSION ?? null'), script ? '3.90.0' : null);
      // The page is its own parent here. A snapshot response distinguishes the command from the FPS heartbeat.
      async function command(op: string, extra = {}): Promise<GameState> {
        return page.eval(`new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(Error('No response for ' + ${JSON.stringify(op)})), 3000);
          const op = ${JSON.stringify(op)};
          function receive(e) {
            if (e.data?.type !== 'hydor-game-state') return;
            const s = e.data.state;
            if (op === 'capture' ? !s.capture && !s.error : !s.recording) return;
            clearTimeout(timer);
            window.removeEventListener('message', receive);
            resolve(s);
          }
          window.addEventListener('message', receive);
          window.postMessage({ type: 'hydor-game', op, ...${JSON.stringify(extra)} }, '*');
          if (!['snapshot', 'stop', 'capture'].includes(op)) window.postMessage({ type: 'hydor-game', op: 'snapshot' }, '*');
        })`);
      }
      await command('pause'); await command('restart');
      const start = await command('capture');
      assert.match(start.capture!, /^data:image\/jpeg;base64,\/9j\//);
      assert.ok(start.capture!.length < 45_000);
      assert.equal(await page.eval(`(async () => {
        const image = new Image();
        image.src = ${JSON.stringify(start.capture)};
        await image.decode();
        return Math.max(image.naturalWidth, image.naturalHeight);
      })()`), 320);
      await command('record');
      await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'd', code: 'KeyD', windowsVirtualKeyCode: 68 });
      for (let i = 0; i < 18; i++) await command('step');
      await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'd', code: 'KeyD', windowsVirtualKeyCode: 68 });
      const end = await command('stop');
      assert.equal(end.objects[0].properties.x, 0.9);
      const moved = await command('capture');
      assert.notEqual(moved.capture, start.capture);
      await command('checkpoint'); await command('restart'); await command('restore');
      assert.equal((await command('capture')).capture, moved.capture);
      await command('replay', { recording: end.recording });
      await page.waitFor(`window.lastGameState?.paused && window.lastGameState.frame === ${end.frame}`);
      const replayed = await command('capture');
      assert.deepEqual(replayed.objects, end.objects);
      assert.equal(replayed.capture, moved.capture);
      assert.deepEqual(page.errors, []);
    }
  } finally { await browser.close(); }
}
