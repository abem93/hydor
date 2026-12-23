import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test, type TestContext } from 'node:test';
import { createStarter, gameProject } from './project.ts';

async function fixture(t: TestContext) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'hydor-game-project-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}

async function put(root: string, file: string, text = '') {
  const full = path.join(root, file);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, text);
}

test('discovers engine markers and versions, including manifests in nested projects', async (t) => {
  const root = await fixture(t);
  const files = {
    'GAME.md': '# Design',
    'games/island/project.godot': 'config/features=PackedStringArray("4.3", "GL Compatibility")',
    'racing/ProjectSettings/ProjectVersion.txt': 'm_EditorVersion: 2022.3.50f1',
    'arena/Arena.uproject': '{"EngineAssociation":"5.4"}',
    'rust/Cargo.toml': '[dependencies]\nbevy = "0.15"',
    'browser/package.json': JSON.stringify({ dependencies: { phaser: '^3.90.0' }, devDependencies: { three: '0.170.0' } }),
    'levels/overworld.tmj': '{}',
    'art/ship.blend': '',
    'art/ship.PNG': '',
    'playtests/landing.playtest.json': '{}',
  };
  await Promise.all(Object.entries(files).map(([file, text]) => put(root, file, text)));
  const info = await gameProject(root, false);
  assert.equal(info.canEdit, false);
  assert.equal(info.hasDesign, true);
  assert.equal(info.partial, false);
  assert.deepEqual(Object.fromEntries(info.engines.map(({ name, ...source }) => [name, source])), {
    Godot: { file: 'games/island/project.godot', version: '4.3' },
    Unity: { file: 'racing/ProjectSettings/ProjectVersion.txt', version: '2022.3.50f1' },
    'Unreal Engine': { file: 'arena/Arena.uproject', version: '5.4' },
    Bevy: { file: 'rust/Cargo.toml' },
    Phaser: { file: 'browser/package.json', version: '^3.90.0' },
    'Three.js': { file: 'browser/package.json', version: '0.170.0' },
    Tiled: { file: 'levels/overworld.tmj' },
    Blender: { file: 'art/ship.blend' },
  });
  assert.deepEqual(info.assets, [
    { file: 'art/ship.blend', kind: 'Model' },
    { file: 'art/ship.PNG', kind: 'Image' },
    { file: 'levels/overworld.tmj', kind: 'Map' },
    { file: 'playtests/landing.playtest.json', kind: 'Replay' },
  ]);
});

test('ignores generated and hidden directories and tolerates broken or oversized package manifests', async (t) => {
  const root = await fixture(t);
  for (const dir of ['.cache', 'demo/node_modules', 'Library', 'Saved', 'target']) {
    await put(root, dir + '/level.tmj');
  }
  await put(root, 'broken/package.json', '{"dependencies":{"phaser":');
  await put(root, 'large/package.json', ' '.repeat(65536) + '{"dependencies":{"three":"1"}}');
  await put(root, 'null/package.json', 'null');
  await put(root, 'docs/GAME.md');
  await put(root, 'game/intro.ogg');
  const info = await gameProject(root, true);
  assert.equal(info.canEdit, true);
  assert.equal(info.hasDesign, false);
  assert.deepEqual(info.engines, []);
  assert.deepEqual(info.assets, [{ file: 'game/intro.ogg', kind: 'Audio' }]);
});

test('skips symlinked marker files and asset directories', async (t) => {
  const root = await fixture(t);
  const other = await fixture(t);
  await put(other, 'level.tmj');
  await put(other, 'engine.txt', '[application]');
  try {
    await fs.symlink(path.join(other, 'engine.txt'), path.join(root, 'project.godot'), 'file');
    await fs.symlink(other, path.join(root, 'art'), 'dir');
  } catch (error) {
    if (process.platform !== 'win32' || (error as NodeJS.ErrnoException).code !== 'EPERM') throw error;
    return t.skip('Creating symlinks requires Windows developer mode or elevated privileges');
  }
  const info = await gameProject(root, true);
  assert.deepEqual(info.engines, []);
  assert.deepEqual(info.assets, []);
  assert.equal(info.partial, false);
});

test('marks an inventory partial if directories extend beyond the depth limit', async (t) => {
  const root = await fixture(t);
  const deepest = 'one/two/three/four/five/six/seven/eight';
  await put(root, deepest + '/visible.tscn');
  assert.equal((await gameProject(root, true)).partial, false);
  await put(root, deepest + '/nine/deeper.tscn');
  const info = await gameProject(root, true);
  assert.deepEqual(info.assets, [{ file: deepest + '/visible.tscn', kind: 'Scene' }]);
  assert.equal(info.partial, true);
});

test('bounds the regular asset inventory and signals truncation', async (t) => {
  const root = await fixture(t);
  for (let start = 0; start < 1600; start += 50) {
    await Promise.all(Array.from({ length: 50 }, (_, i) => fs.writeFile(path.join(root, start + i + '.png'), '')));
  }
  const full = await gameProject(root, true);
  assert.equal(full.assets.length, 1600);
  assert.equal(full.partial, false);
  await put(root, 'extra.png');
  const limited = await gameProject(root, true);
  assert.equal(limited.assets.length, 1600);
  assert.equal(limited.partial, true);
});

test('refuses unknown starter kinds without creating files', async (t) => {
  const root = await fixture(t);
  for (const kind of [null, {}, 'unity', '']) {
    await assert.rejects(createStarter(root, kind), { status: 400 });
  }
  assert.deepEqual(await fs.readdir(root), []);
});

for (const [kind, engine, file] of [
  ['phaser', 'Phaser', 'phaser-game.html'],
  ['three', 'Three.js', 'three-game.html'],
]) {
  test('creates the ' + engine + ' build at an unused path and preserves an existing file', async (t) => {
    const root = await fixture(t);
    assert.deepEqual(await createStarter(root, kind), { file });
    assert.deepEqual(await fs.readdir(root), [file]);
    assert.match(await fs.readFile(path.join(root, file), 'utf8'), /<!doctype html>/i);
    const info = await gameProject(root, true);
    assert.deepEqual(info.assets, [{ file, kind: 'Build' }]);
    assert.deepEqual(info.engines, [{ name: engine, file }]);

    await put(root, file, 'my edited game');
    await assert.rejects(createStarter(root, kind), { status: 409 });
    assert.deepEqual(await fs.readdir(root), [file]);
    assert.equal(await fs.readFile(path.join(root, file), 'utf8'), 'my edited game');
  });
}
