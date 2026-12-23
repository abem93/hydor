---
name: game-dev-2d
description: Use when implementing 2D movement, tile collision, camera scrolling or level layouts.
triggers: [2d game, tile map, tile collision, platformer movement]
---

# 2D game development

Take the camera, controls and pixel density from `GAME.md`. Build one room with a spawn point, a solid edge, a trigger and a reachable goal. Specify tile dimensions, sprite origin and collision layers before placing the tiles.

1. Follow the manifest and the project's runner. In Phaser, mount input and colliders in the scene that owns them and remove listeners on shutdown. In PixiJS, connect the ticker to the project's simulation and collision code. In GameMaker, check the room, instance creation order and collision mask. For GDevelop or Construct, trace the triggering conditions in the level's event sheet. For Defold, verify collection input focus and collision groups. In Cocos Creator, verify the scene's Canvas scale and component lifecycle. For Ren’Py, exercise labels, choices and save/load in the existing SDK.
2. Use `game-level` for a draft of up to 32 × 32 cells. Give every tile a single-character ID and keep the spawn and goal connected. For an existing Tiled map, run `game_export` with an absolute `project`, engine `tiled`, the `.tmx` or `.tmj` source and a new `.json` or `.tmj` destination. Verify tileset image paths from the exported map and load its collision layer by the actual name.
3. Keep movement and collision in world units. Convert touch or mouse input through the camera before hit testing. For a pixel-art camera, apply pixel rounding at presentation. Check corners, high-speed movement, restart, and resizing at the narrowest supported viewport.
4. Play the room in the target runtime. For an instrumented browser build, record the boundary case in **Game → Play** and replay it after a camera or physics change.

## Pitfalls

- A tile can look solid while its collision property was lost on export. Walk into one solid tile and through one decorative tile from the same tileset.
- A high-DPI canvas and a letterboxed viewport can offset touch targets. Test a target near each corner after resizing.
