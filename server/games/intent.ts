import fs from 'node:fs/promises';
import path from 'node:path';
import { STARTERS } from '../../shared/games.ts';

const namedFiles = ['GAME.md', 'project.godot', 'game.project', 'default.project.json', ...Object.values(STARTERS)];
const mentionNames = new Set(namedFiles.map(name => name.toLowerCase()));
const engineExtension = /\.(?:uproject|uasset|umap|unity|prefab|tscn|tres|gdshader|gd|yyp|c3p|rbxlx?|rpy|love|cryproject|p8|rmmzproject|rpgproject|ldtk|tmx|tmj|aseprite|blend|playtest\.json)$/i;

// A development verb and a game or genre in the same clause. An engine-specific file,
// handoff or development term also works when the request has no imperative verb.
const gameRequests: [RegExp, RegExp][] = [
  [
    /\b(?:games?|gameplay|video[ -]?games?|platformers?|rogueli[kt]es?|metroidvanias?|side[- ]scrollers?|rpgs?|shooters?|tower[- ]defen[cs]e|endless runners?|racing sim(?:ulator)?s?|visual novels?|deck[- ]?builders?|match[- ](?:3|three))\b/,
    /\b(?:build(?:ing)?|make|making|create|creating|code|coding|develop(?:ing)?|implement|prototype|design|modify|update|edit|change|add|fix|debug|test|tune|balance|improve|port|optimize|animate|draw|generate|export|work(?:ing)? on)\b/,
  ],
  [/\b(?:video|computer)?spiel(?:e|s)?\b/, /\b(?:bau(?:e|en)?|erstell\w*|entwick\w*|programmier\w*|ander\w*|verbesser\w*|fuge|test(?:e|en)?)\b/],
  [/\b(?:video)?juegos?\b/, /\b(?:crea\w*|desarroll\w*|modifi\w*|program\w*|implement\w*|arregl\w*|disen\w*|anad\w*|agreg\w*|mejor\w*|prueba|probar|haz|hacer)\b/],
  [/\bjeux?\b/, /\b(?:cre(?:e|er|ez)|developp\w*|concoi\w*|concevoir|modifi\w*|ajout\w*|corrig\w*|amelior\w*|test(?:e|er|ez)|fais|faire)\b/],
  [/\b(?:video)?jogos?\b/, /\b(?:cri(?:e|a|ar)|faca|fazer|desenvolv\w*|alter\w*|modifi\w*|adicion\w*|melhor\w*|otimiz\w*|corrij\w*|teste|testar)\b/],
  [/παιχνιδ/u, /φτια[ξχ]|κανε |δημιουργ|αναπτυ[ξσ]|τροποποι|προσθε|αλλα[ξζ]|βελτιω|διορθω|δοκιμα/u],
  [/ゲーム/u, /作[るりろっ成]|開発|制作|改[造善]|修正|実装|追加|テスト/u],
  [/游戏|遊戲/u, /创[建作]|創[建作]|開發|开发|製作|制作|做|编写|修改|添加|优化|測試|测试/u],
];

const consumerTask = /\b(?:games? (?:recommendations?|reviews?|results?|plans?)|list of (?:video )?games|game of thrones|wishlist|recommend(?:s|ed)? (?:me )?(?:a |some |good |new |video )*games? to play)\b|游戏推荐|ゲーム紹介/i;
// Match the asset on either side of the editor name, as in "Blender rig" or "rig into Blender".
const editor = String.raw`(?:blender|unity|unreal|three\.js)`;
const asset = String.raw`(?:projects?|levels?|scenes?|meshes|mesh|rigs?|animations?|characters?|prefabs?|blueprints?|shaders?|textures?|assets?|3d models?)`;
const developerTerms = [
  /\b(?:game[ -](?:dev(?:elop(?:ers?|ment))?|design(?:ers?)?|art|assets?|playtesting|balancing|optimization|release|mechanics?|engine|project)|play[- ]?test(?:s|ing|ed)?|sprite[ -]?(?:sheets?|animation)|pixel art|tilesets?|level design|playable (?:first )?level)\b/,
  /\b(?:godot|gdscript|phaser(?:js)?|defold|gamemaker|gdevelop|cocos creator|construct 3|ren[’' -]?py|pico-8|unity3d|ue[45]|unreal engine|aseprite|ldtk)\b/,
  /\b(?:unity|unreal)\s+(?:[456]|20\d\d|editor|engine|project|scenes?|prefabs?|shaders?|blueprints?|game|plugin|build)\b|\b(?:use|using|with) (?:the )?(?:unity|unreal)\b(?! (?:of|with|against|and|to)\b)/,
  /\b(?:build|create|fix|prototype|implement|animate|make|code|debug|develop)\b.{0,64}\bin (?:unity|unreal|blender)\b(?! of\b)/,
  /\b(?:three\.js|babylon\.js|pixi\.?js|playcanvas|bevy)\s+(?:game|scene|project|engine|plugin|physics|starter)\b|\b(?:using|with|in) (?:three\.js|babylon\.js|pixi\.?js|bevy)\b/,
  /\b(?:player controller|respawn (?:point|timer)|jump physics|tile ?maps?|hitbox(?:es)?|double jump|2d sprites?|roblox studio)\b/,
  new RegExp(String.raw`\b${editor} ${asset}\b|\b${asset}\b.{0,48}\b(?:in|into|to|from|for|using|with) (?:my |our |the )?${editor}\b`),
  /\b(?:rig|animate|sculpt|model)\b.{0,48}\bblender\b/,
  /spiel(?:entwicklung|design|grafik|mechanik)|(?:arte|assets) (?:de|do|del|para) (?:un |el |o )?(?:video)?(?:juegos?|jogos?)\b|assets? de jeu|γραφικα παιχνιδ|ゲーム(?:開発|制作|素材|アート)|プレイテスト|游[戏戲](?:开发|美术|素材|测试)|遊戲(?:開發|美術|素材|測試)/u,
];

function gamePrompt(prompt: string): boolean {
  // The Game tab can put a long scene snapshot between the action and its handoff.
  const excerpt = prompt.length > 8192 ? prompt.slice(0, 4096) + '\n' + prompt.slice(-4096) : prompt;
  const text = excerpt.normalize('NFKC').toLowerCase().normalize('NFD').replace(/([a-zα-ω])\p{M}+/gu, '$1').normalize('NFC');
  for (const token of text.match(/[\w.-]+/g) ?? []) {
    const name = token.endsWith('.') ? token.replace(/\.+$/, '') : token;
    if (mentionNames.has(name) || engineExtension.test(name)) return true;
  }
  return text.split(/(?:\.(?=\s|$)|[!?;。！？\n])/u).some(clause => {
    if (consumerTask.test(clause)) return false;
    return developerTerms.some(term => term.test(clause)) || gameRequests.some(([game, verb]) => game.test(clause) && verb.test(clause));
  });
}

async function hasProjectMarker(cwd: string): Promise<boolean> {
  if (!cwd) return false;
  const root = path.resolve(cwd);
  // lstat on the final component alone would traverse a symlink in its parent path.
  let parent = path.parse(root).root;
  const parts = root.slice(parent.length).split(path.sep).filter(Boolean);
  if (parts.length > 48) return false;
  for (const part of parts) {
    parent = path.join(parent, part);
    if (!(await fs.lstat(parent)).isDirectory()) return false;
  }
  const settings = path.join(root, 'ProjectSettings');
  if ((await fs.lstat(settings).catch(() => null))?.isDirectory()) {
    if ((await fs.lstat(path.join(settings, 'ProjectVersion.txt')).catch(() => null))?.isFile()) return true;
  }

  const dir = await fs.opendir(root);
  let seen = 0;
  for await (const entry of dir) {
    if (entry.isFile() && (namedFiles.includes(entry.name) || engineExtension.test(entry.name))) return true;
    if (++seen === 128) {
      // Directory order is arbitrary. Exact marker names remain cheap to check in a large root.
      for (const name of namedFiles) {
        if ((await fs.lstat(path.join(root, name)).catch(() => null))?.isFile()) return true;
      }
      break;
    }
  }
  return false;
}

/** Cheap startup hint. Read directory entries only, and tolerate missing or inaccessible projects. */
export async function gameTask(prompt: string | undefined, cwd: string): Promise<boolean> {
  return gamePrompt(prompt ?? '') || hasProjectMarker(cwd).catch(() => false);
}
