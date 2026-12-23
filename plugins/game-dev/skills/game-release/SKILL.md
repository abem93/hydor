---
name: game-release
description: Use when preparing a local game release candidate or checking whether an export is ready to distribute.
triggers: [game release, release candidate for a game, prepare game build, package game]
---

# Game release

Prepare the candidate locally. Record the revision, target, configuration, engine version, controls and performance budget from `GAME.md`. Publishing, uploading to a store and spending credits each need separate authorization.

1. Build the trusted revision in a clean project copy using its documented release pipeline. If using `game_run`, give the absolute project folder and a fresh output directory. It produces a Godot resource pack, a Linux x86-64 Unity player or a Linux Development Unreal archive. Match the artifact to the requested deliverable. Use the project's own pipeline for a shipping configuration or another target.
2. Inspect the returned artifact and surrounding data files. For a web build, open the distributed entry point with its actual asset paths and hosting assumptions. Check external fonts, engine scripts and textures under the intended network conditions. For native games, unpack or install into a fresh location and launch from there.
3. Run a first session, save, quit, relaunch and resume. Exercise input, scene transitions and the performance-critical route. Test migration on a copy of a prior save when applicable. Replay a saved regression where supported and verify the packaged game itself on each available target.
4. Hand over local artifact paths, checksums for the files to distribute, build configuration, target checks, known issues and the last usable revision or rollback package. State which target devices or signing steps still need verification. End at the local handoff.

## Pitfalls

- A failed or timed-out run can leave partial files. Use a fresh destination on retry and checksum only the completed candidate.
- A Godot .pck needs a compatible engine. Launch the intended player/pack combination from the release directory.
- Unity's executable depends on adjacent player files. Test the complete distribution after copying or unpacking it away from the editor project.
