---
name: unreal-development
description: Use when changing Unreal actors or Blueprints, validating assets or troubleshooting a cooked Unreal build.
triggers: [unreal game, unreal blueprint, unreal packaging, cooked build]
---

# Unreal development

Give `game_inspect` the absolute project folder. Read the .uproject's EngineAssociation, enabled plugins and target modules. Match the engine and target SDK before loading the trusted project or running its commandlets.

1. Trace the interaction in the affected map from GameMode and pawn through controller input and Blueprint or C++ event. Keep one owner per binary .umap and .uasset. Check the placed actor’s overrides and the defaults used for newly spawned actors.
2. With a connected editor, call `game_editor_bridge` with editor `unreal` and operation `test`. If callable, query `get_actors_in_level` and verify the expected actors in the loaded level. Use Play In Editor to exercise the affected interaction.
3. Call `game_run` with absolute `project`, engine `unreal`, and `file` pointing to the .uproject. Use `check` for DataValidation and `test` for automation matching `Project`. Read the matched names and outcomes. If a required test is outside that filter, use the project’s documented automation command.
4. Operation `build` needs `RunUAT.sh` on PATH and the Linux target SDK. It builds, cooks, stages and archives a Linux Development build. Open the staged game from the archive, travel to the changed map and check spawned assets and materials there.

## Pitfalls

- NullRHI skips rendered output. Validate materials and Blueprint-driven visual effects during rendered play.
- A soft-referenced map can open in the editor yet be absent from the cook. Verify the package's map inclusion rules and travel to it in the archived game.
