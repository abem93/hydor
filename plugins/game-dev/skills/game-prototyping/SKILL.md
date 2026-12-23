---
name: game-prototyping
description: Use when turning a game idea into a playable prototype or a small vertical slice for a decision.
triggers: [game prototype, playable prototype, vertical slice, first playable level]
---

# Game prototyping

Use the playtest goal in `GAME.md` to pick one uncertainty, such as whether the player can steer around a hazard after seeing its cue.

1. Reuse the project’s engine, input bindings and launch path. For a new browser slice, **Game → Play** offers Phaser (2D) and Three.js (3D) starters. Keep the created HTML filename so saved tests can reopen it. For an existing bundled web project, use its normal dev server and **Preview dev server**.
2. Implement the action, consequence and restart in one space with placeholder art. Give each interactive object an inspectable name. Expose just the parameters needed for the question, with bounds, units and defaults. Preserve the starter’s input recording and fixed simulation step.
3. In **Play**, reach the scenario, checkpoint, try an input, restore and try again. Pause and step to inspect the first frame that differs. Save a short test with its observed outcome. For a custom build without Hydor state reporting, exercise the same route with its own input and debug tools.
4. If a tuned starter value should become a default, save the change and reopen the build from a clean start. Record the chosen value and the playtest decision in `GAME.md`.

## Pitfalls

- The starter loads its engine from a CDN. Check which renderer actually started before judging engine features or promising offline play.
- A successful restore can hide a broken reset. Restart the round after collecting an item and check its visibility, score and input state.
