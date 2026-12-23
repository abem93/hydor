import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test, type TestContext } from 'node:test';
import { gameTask } from './intent.ts';

async function fixture(t: TestContext) {
  const root = await fs.mkdtemp(path.join(await fs.realpath(os.tmpdir()), 'hydor-game-intent-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}

test('recognizes development requests without an existing project', async () => {
  for (const prompt of [
    'Build me a 2D puzzle game', 'Modify our 3D game', 'Prototype a roguelike',
    'Build a 3D shooter', 'Help with making a tower defense prototype', 'Create an endless runner',
    'Balance this roguelite', 'Fix a hitbox', 'Make a low-poly tree in Blender', 'Set up Roblox Studio',
    'Design game art for the forest level', 'Can you playtest this build?', 'Draw a sprite sheet', 'Add a high score to my game',
    'I need a game developer', 'Fix this UE5 Blueprint', 'Create a new Unity scene', 'Debug a Godot signal', 'Make the rig in Blender', 'Prototype movement in Three.js',
    'Fix the respawn point', 'Reimport forest.tscn', 'Open the arena.uproject', 'Read GAME.md',
    'Help me make a playable first level.', 'Use game-release. Verify exports, controls, assets and saves.',
    'Inspect this.\n' + '0'.repeat(9000) + '\nFollow the game development skills that apply.',
    'Erstelle ein 2D-Spiel', 'Kannst du unser Spiel verbessern?',
    'Φτιάξε ένα παιχνίδι 2D', 'Πρόσθεσε ένα επίπεδο στο παιχνίδι',
    'Crea un videojuego 3D', 'Añade un nivel al juego',
    'Crée un jeu vidéo', 'Modifie les contrôles du jeu',
    'Crie um jogo 3D', 'Adicione uma fase ao jogo',
    '２Ｄゲームを作ってください', 'このゲームにステージを追加',
    '做一个3D游戏', '修改游戏中的角色', '請開發一個遊戲',
  ]) assert.equal(await gameTask(prompt, ''), true, prompt);
});

test('recognizes editor and asset work without an explicit game or marker', async () => {
  for (const prompt of [
    'Build a level in Unreal', 'Animate a character in Blender', 'Move the terrain mesh into Unity',
    'Export the animation from Blender', 'Import these textures into Three.js', 'Open the Blender project',
    'Retarget the Blender rig', 'Adjust the Unreal shader', 'Inspect the Unity scene', 'Fix the Three.js scene',
  ]) assert.equal(await gameTask(prompt, ''), true, prompt);
});

test('ordinary prose, entertainment and unrelated development leave game tools idle', async () => {
  for (const prompt of [
    undefined, '', 'Recommend a platformer', 'Make a list of video games', 'Build a game recommendation app',
    'What was the score of the game on TV?', 'Compile results for the games last night',
    'Make a game plan for our launch', 'Recommend an arcade shooter',
    'Make a UI for our designer', 'Design a blender for fruit smoothies', 'Blend two colors',
    'Which blender model can handle frozen fruit?', 'Which TV program is the game on?',
    'Develop unity of purpose in the group', 'Build an unreal looking landing page',
    'Fix our CSS grid', 'Fix index.html and package.json', 'Open image.png and mesh.glb',
    'Empfiehl mir ein Spiel', 'Πρότεινέ μου ένα παιχνίδι', 'Recomiéndame un videojuego',
    'Quels jeux me conseilles-tu ?', 'Recomende um jogo', 'おすすめのゲームは？', '推荐几款游戏',
  ]) assert.equal(await gameTask(prompt, ''), false, prompt);
});

test('root metadata suffices for vague follow-ups in existing game projects', async t => {
  const root = await fixture(t);
  for (const name of [
    'GAME.md', 'project.godot', 'game.project', 'phaser-game.html', 'three-game.html',
    'Maze.uproject', 'Farm.yyp', 'demo.rbxlx', 'test.c3p', 'level.tscn', 'knight.blend',
  ]) {
    const file = path.join(root, name);
    await fs.writeFile(file, '');
    assert.equal(await gameTask('Continue', root), true, name);
    await fs.unlink(file);
  }
  await fs.mkdir(path.join(root, 'ProjectSettings'));
  await fs.writeFile(path.join(root, 'ProjectSettings', 'ProjectVersion.txt'), '');
  assert.equal(await gameTask(undefined, root), true);
});

test('recognizes GAME.md and Unity settings independently in a root with over 128 entries', async t => {
  const root = await fixture(t);
  for (let i = 0; i < 150; i++) await fs.writeFile(path.join(root, 'item-' + i), '');
  assert.equal(await gameTask(undefined, root), false);
  await fs.writeFile(path.join(root, 'GAME.md'), '');
  assert.equal(await gameTask(undefined, root), true);
  await fs.unlink(path.join(root, 'GAME.md'));
  await fs.mkdir(path.join(root, 'ProjectSettings'));
  await fs.writeFile(path.join(root, 'ProjectSettings', 'ProjectVersion.txt'), '');
  assert.equal(await gameTask(undefined, root), true);
});

test('does not descend into unrelated directories or read manifests', async t => {
  const root = await fixture(t);
  await fs.mkdir(path.join(root, 'GAME.md'));
  await fs.writeFile(path.join(root, 'GAME.md', 'arena.uproject'), '');
  await fs.writeFile(path.join(root, 'package.json'), '{"dependencies":{"phaser":"3"}}');
  assert.equal(await gameTask(undefined, root), false);
  assert.equal(await gameTask(undefined, path.join(root, 'missing')), false);
});

test('ignores linked markers, Unity settings, project roots and their symlinked parents', async t => {
  const base = await fixture(t);
  const root = path.join(base, 'workspace');
  const target = path.join(base, 'target');
  await fs.mkdir(root);
  await fs.mkdir(path.join(target, 'project'), { recursive: true });
  await fs.writeFile(path.join(target, 'project', 'GAME.md'), '');
  await fs.writeFile(path.join(target, 'ProjectVersion.txt'), '');
  await fs.writeFile(path.join(target, 'arena.uproject'), '');
  try {
    await fs.symlink(path.join(target, 'project', 'GAME.md'), path.join(root, 'GAME.md'), 'file');
    await fs.symlink(path.join(target, 'arena.uproject'), path.join(root, 'ship.blend'), 'file');
    await fs.symlink(target, path.join(root, 'ProjectSettings'), 'dir');
    await fs.symlink(target, path.join(base, 'link'), 'dir');
  } catch (e) {
    if (process.platform === 'win32' && (e as NodeJS.ErrnoException).code === 'EPERM') return t.skip('Windows symlink creation requires permission');
    throw e;
  }
  assert.equal(await gameTask(undefined, root), false);
  assert.equal(await gameTask(undefined, path.join(base, 'link', 'project')), false);
  assert.equal(await gameTask(undefined, path.join(root, 'ProjectSettings')), false);
  await fs.unlink(path.join(root, 'ProjectSettings'));
  await fs.mkdir(path.join(root, 'ProjectSettings'));
  await fs.symlink(path.join(target, 'ProjectVersion.txt'), path.join(root, 'ProjectSettings', 'ProjectVersion.txt'), 'file');
  assert.equal(await gameTask(undefined, root), false);
});
