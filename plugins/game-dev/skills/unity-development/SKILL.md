---
name: unity-development
description: Use when editing Unity prefabs or scenes, diagnosing import failures or testing a Unity player build.
triggers: [unity game, unity scene, unity prefab, unity build]
---

# Unity development

Read `ProjectSettings/ProjectVersion.txt`, `Packages/manifest.json`, the render pipeline and the configured startup scenes. Give `game_inspect` the absolute project folder and match the installed editor to the project version. Use a trusted scratch copy for batch runs if the interactive editor has the project open.

1. Trace the scene instance to its prefab and check serialized component references and overrides. Preserve asset GUIDs by moving .meta files with their assets. Exercise the configured input actions from a fresh scene load.
2. If the bridge needs setup, `game_editor_bridge` operation `discover` shows the expected connection. For a connected editor, use `game_editor_bridge` with editor `unity` and operation `test`. If `manage_scene` is callable, query with `{"action":"get_hierarchy"}` and confirm the expected scene and object names. Use the Unity Inspector for serialized details the bridge doesn't expose.
3. Call `game_run` with absolute `project`, engine `unity` and `check` for batch import and compilation. Run `test` for EditMode. Read the returned `TestResults.xml` for the named test, count, failures and skipped tests. Use the project's PlayMode suite or run the scene to exercise lifecycle, physics and player input.
4. With a valid editor license, configured scenes and Linux build support, `build` makes a Linux x86-64 player in a fresh directory. Launch it alongside its data folder. Switch scenes and exercise the affected prefab and shader at the target quality level.

## Pitfalls

- A prefab override can hide a corrected default. Test both a new instance and a scene instance with existing overrides.
- Starting Play Mode from the active level can bypass bootstrap objects. Start the built player at its configured first scene and follow the normal route.
