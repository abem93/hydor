---
name: game-design
description: Use when defining a game’s core loop, controls, art direction or next playable milestone in GAME.md.
triggers: [game design, game mechanics, core loop, game design brief]
---

# Game design

Open the root `GAME.md` from **Game → Design**. If the project lacks one, use **Create design**. Keep the player's decisions and their consequences concrete enough to play through on paper.

1. Describe one round. Give the starting state, player verb and input, feedback, win or loss condition, and how the next round begins. Specify the device, session length and what a first-time player should learn unaided.
2. Fill the art and platform sections with approved project-relative references, camera angle, palette, scale, target resolution and frame-time budget. Record which assets can be generated and any credit limit. Mark undecided references as candidates.
3. Walk through the smallest playable level. For dialogue, use `game-dialogue` with a start node, unique node IDs and choices leading to existing nodes. For a grid level, use `game-level` with equal-width rows and one character per tile. Use `find_ui` to get the card schema. Walk every branch or route to its intended exit before importing an accepted design.
4. Set one observable playtest goal per mechanic, such as reaching the exit without instructions. If parallel work is permitted, coordinate through Hydor agents only. Assign separate scene, code, asset and replay paths, agree on units and event names, and have one owner integrate and play the milestone. Otherwise follow that sequence in one session.

## Pitfalls

- “Make jumping feel good” gives QA no decision to make. Specify a ledge, approach speed and landing the player should be able to reach.
- A painted map or dialogue choice in a card is a draft. Transfer the accepted layout or graph into the project and check it in the running level.
