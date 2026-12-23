---
name: game-art
description: Use when creating or reviewing sprite sheets, tiles, skinned models or animation clips for a game.
triggers: [game art, sprite sheet, sprite pivot, game assets, character rig]
---

# Game art

Start with the approved references and generation preferences in `GAME.md`. Agree on dimensions, pivot, timing, world scale, export path and texture or triangle budget. For generated art, use a connected PixelLab (sprites) or Meshy (models) tool only when the brief permits it and the cost is authorized. Import one representative asset before producing variants.

1. For sprites, keep the layered source and its frame tags. Call `game_inspect` with the absolute project folder. If Aseprite is present, `game_export` with engine `aseprite` exports a sheet PNG to a new filename in an existing project directory. Keep frame timing and pivot metadata from the source.
2. In **Game → Assets**, set the sheet grid and frame count, scrub the cycle and onion-skin the planted foot against the previous frame. For review in chat, `sprite-inspector` takes equal grid cells or individual frame images with durations in milliseconds. Check alpha edges against both a bright and a dark in-game background.
3. Keep the editable Blender file. With `game_run`, engine `blender`, and `file` set to its .blend path, use `check` to open it or `build` to render frame 1 with Cycles on the CPU. Export the game mesh and clips through the project's asset pipeline. Open a self-contained GLB or embedded glTF in **Assets** and inspect wireframe, triangle count and clips.
4. Pose a bent elbow or knee, check for stray weights, then play a looping walk across its seam. In the engine check foot contact, facing and collider alignment beside a prop of known size. `game-animation` can show the state IDs, clips and triggers used in the controller. Verify each transition and interruption in the running character.

## Pitfalls

- A trimmed atlas with variable rectangles will jitter in an equal-cell preview. Use individual frames aligned to a common pivot or export an untrimmed grid.
- Hydor fits a model to the preview camera. A centimetre/metre import error can look correct there. Measure the character in the destination scene.
- Blender’s still render samples one pose. Exercise root motion and skinned bounds during the widest pose before accepting the rig.
