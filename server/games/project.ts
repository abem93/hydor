import fs from 'node:fs/promises';
import path from 'node:path';
import type { GameAsset, GameProject, Starter } from '../../shared/games.ts';
import { STARTERS } from '../../shared/games.ts';
import { HttpError } from '../auth.ts';
import { starterHtml } from './starters.ts';

const skip = new Set([
  'node_modules',
  'vendor',
  'Library',
  'Temp',
  'Logs',
  'Binaries',
  'Intermediate',
  'Saved',
  'DerivedDataCache',
  'obj',
  'target',
  '__pycache__',
  'venv',
  'Pods',
  'UserSettings',
]);
const formats: [GameAsset, RegExp][] = [
  ['Build', /\.html?$/i],
  ['Image', /\.(png|gif|jpe?g|webp|avif|aseprite|ase|psd|kra|tga|exr|dds)$/i],
  ['Model', /\.(blend|fbx|obj|glb|gltf|dae|stl|usdz|vox|vrm)$/i],
  ['Audio', /\.(wav|flac|ogg|mp3|m4a|aiff)$/i],
  ['Video', /\.(mp4|webm|mov)$/i],
  ['Shader', /\.(shader|glsl|vert|frag|gdshader|hlsl|wgsl|usf)$/i],
  ['Scene', /\.(unity|tscn|scn|umap|prefab|uasset|rbxlx?|scene|collection|rpy|tres)$/i],
  ['Map', /\.(tmx|tmj|ldtk|tileset|tilemap)$/i],
  ['Animation', /\.(anim|controller|animtree|bvh)$/i],
  ['Replay', /\.playtest\.json$/i],
];
const markers: [RegExp, string][] = [
  [/^project\.godot$/i, 'Godot'],
  [/\.uproject$/i, 'Unreal Engine'],
  [/\.blend$/i, 'Blender'],
  [/\.yyp$/i, 'GameMaker'],
  [/\.c3p$/i, 'Construct'],
  [/^game\.project$/i, 'Defold'],
  [/\.rbxlx?$|^default\.project\.json$/i, 'Roblox'],
  [/\.rpy$/i, 'Ren’Py'],
  [/\.love$/i, 'LÖVE'],
  [/\.cryproject$/i, 'CRYENGINE'],
  [/\.ase(prite)?$/i, 'Aseprite'],
  [/\.(tmx|tmj)$/i, 'Tiled'],
  [/\.ldtk$/i, 'LDtk'],
  [/\.p8$/i, 'PICO-8'],
  [/\.rmmzproject$|\.rpgproject$/i, 'RPG Maker'],
  [/^phaser-game\.html$/, 'Phaser'],
  [/^three-game\.html$/, 'Three.js'],
];
const deps: Record<string, string> = {
  phaser: 'Phaser',
  three: 'Three.js',
  '@react-three/fiber': 'React Three Fiber',
  babylonjs: 'Babylon.js',
  '@babylonjs/core': 'Babylon.js',
  'pixi.js': 'PixiJS',
  playcanvas: 'PlayCanvas',
  kaplay: 'KAPLAY',
  kaboom: 'Kaboom',
  cc: 'Cocos Creator',
};
async function header(filename: string) {
  const file = await fs.open(filename, 'r');
  try {
    const buf = Buffer.alloc(65536);
    const { bytesRead } = await file.read(buf, 0, buf.length, 0);
    return buf.toString('utf8', 0, bytesRead);
  } finally {
    await file.close();
  }
}
/** A bounded, breadth-first inventory only when the tab is opened. Never traverse a symlink or run project code. */
export async function gameProject(root: string, canEdit: boolean): Promise<GameProject> {
  const result: GameProject = { canEdit, engines: [], assets: [], partial: false, hasDesign: false };
  const queue = [''];
  let seen = 0;
  let reads = 0;
  const add = (name: string, file: string, version?: string) => {
    if (!result.engines.some((e) => e.name === name)) result.engines.push({ name, file, ...(version ? { version: version.slice(0, 60) } : {}) });
  };
  while (queue.length) {
    const sub = queue.shift()!;
    const dir = await fs.opendir(path.join(root, sub)).catch(() => null);
    if (!dir) {
      result.partial = true;
      continue;
    }
    for await (const ent of dir) {
      if (++seen > 12000) {
        result.partial = true;
        queue.length = 0;
        break;
      }
      if (ent.name.startsWith('.') || ent.isSymbolicLink()) continue;
      const file = sub ? sub + '/' + ent.name : ent.name;
      if (ent.isDirectory()) {
        if (!skip.has(ent.name)) {
          if (queue.length < 450 && file.split('/').length < 9) queue.push(file);
          else result.partial = true;
        }
        continue;
      }
      if (!ent.isFile()) continue;
      if (file === 'GAME.md') result.hasDesign = true;
      const kind = formats.find(([, re]) => re.test(file))?.[0];
      if (kind) {
        if (result.assets.length < 1600 || kind === 'Replay' || (!sub && kind === 'Build')) result.assets.push({ file, kind });
        else result.partial = true;
      }
      let text = '';
      if (/^(ProjectVersion\.txt|project\.godot|Cargo\.toml|package\.json|game\.json|project\.json|[^/]+\.uproject)$/i.test(ent.name) && reads++ < 40) {
        text = await header(path.join(root, file)).catch(() => '');
      }
      if (/ProjectSettings\/ProjectVersion\.txt$/i.test(file)) add('Unity', file, /m_EditorVersion:\s*(\S+)/.exec(text)?.[1]);
      if (/\.uproject$/i.test(file)) add('Unreal Engine', file, /"EngineAssociation"\s*:\s*"([^"]+)"/.exec(text)?.[1]);
      if (ent.name === 'project.godot') add('Godot', file, /config\/features\s*=\s*PackedStringArray\("([\d.]+)"/.exec(text)?.[1]);
      if (ent.name === 'Cargo.toml' && /^\s*bevy\s*=/m.test(text)) add('Bevy', file);
      if (ent.name === 'package.json') {
        try {
          const pkg = JSON.parse(text);
          for (const [dep, name] of Object.entries(deps)) {
            const version = pkg?.dependencies?.[dep] ?? pkg?.devDependencies?.[dep];
            if (typeof version === 'string') add(name, file, version);
          }
          if (pkg?.creator?.version) add('Cocos Creator', file, String(pkg.creator.version));
        } catch {
          /* partial manifest */
        }
      }
      if (/"(gdVersion|gdevelopVersion|firstLayout)"\s*:/.test(text)) add('GDevelop', file);
      for (const [pattern, engine] of markers) if (pattern.test(ent.name)) add(engine, file);
    }
  }
  result.assets.sort((a, b) => a.file.localeCompare(b.file));
  return result;
}
export async function createStarter(root: string, kind: unknown) {
  if (kind !== 'phaser' && kind !== 'three') throw new HttpError(400, 'Choose a 2D or 3D starter');
  const file = STARTERS[kind as Starter];
  try {
    await fs.writeFile(path.join(root, file), starterHtml(kind), { flag: 'wx' });
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'EEXIST') throw new HttpError(409, 'A file with that name already exists');
    throw e;
  }
  return { file };
}
