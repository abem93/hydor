---
name: game-balancing
description: Use when tuning game difficulty, combat, resource flows or progression against a target.
triggers: [game balance, difficulty curve, game economy, balance combat]
---

# Game balancing

Read the target experience in `GAME.md`. Express it as a range for a named scenario, for example turns to defeat the first boss with starting gear.

1. Capture the current build, parameter defaults, rounding rules, seeds and player strategy. Log the inputs to each outcome. For an economy, reconcile opening balance plus sources minus sinks with the closing balance.
2. Use `game-tuner` for a small set of candidate values with a name, unit, min, max and step. Use `game-balance` to explore its level, attack growth, defense and health model when that model fits the encounter. Confirm rounded outcomes against the actual game formula before applying a choice.
3. Run the original and proposed settings on the same seeds at early, middle and late progression. Include a low-resource start and the strongest repeatable strategy. Compare outcome distributions and failure counts, then check a fresh set of seeds.
4. Play the hardest affected encounter and measure retries and duration. Report the values, observed range and number of trials. Save accepted defaults in the project and replay the scenario after reload.

## Pitfalls

- A one-point defense change can cross a rounding threshold or produce zero damage. Test just below, at and above the threshold.
- Averages hide players stranded without enough currency to progress. Inspect the lowest ending balances and whether the next mandatory purchase is still reachable.
