---
name: godot-development
description: Use when changing a Godot scene, diagnosing GDScript behavior or checking a Godot export preset.
triggers: [godot game, godot scene, godot export, gdscript error]
---

# Godot development

Give `game_inspect` the absolute folder containing `project.godot`. Read the project features, main scene, input map and renderer. Check the installed executable’s version before importing a trusted project. Hydor's native runner uses Godot 4 flags.

1. Trace the affected node from its owning scene through instanced scenes, signals and scripts. Reuse named input actions. Move a physics body on the physics tick. Check collision layer and mask in both directions for a missed contact.
2. If an editor bridge is configured, call `game_editor_bridge` with editor `godot` and operation `test`. If `get_project_info` is in `callable`, query it with the absolute `projectPath`. For an unconnected editor, inspect scene resources and run the scene locally.
3. Use `game_run` with absolute `project`, engine `godot` and operation `check` for headless import. Operation `test` starts the configured main scene for two iterations. Run the project’s behavioral test or enter the affected scene and exercise its signal, collision and restart.
4. Read the exact preset name from `export_presets.cfg`. With `build` pass that `preset` to export `game.pck` into a fresh directory. Load the pack with a compatible engine and exercise the first scene transition. Use the project's platform exporter for a standalone player.

## Pitfalls

- A headless import that stalls with raw `.blend` sources can be waiting for Blender setup. Check the Godot editor setting `filesystem/import/blender/blender_path`. Verify the imported scene loads and contains the expected meshes, even after a zero exit code.
- Saving a child into the wrong scene owner can make it disappear after reopening the scene. Reload the saved scene and inspect the instance.
- Main-scene startup can succeed while a later scene fails to load a resource with differing filename case. Traverse the transition from the exported pack.
