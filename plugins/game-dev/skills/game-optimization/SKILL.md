---
name: game-optimization
description: Use when investigating frame hitches, memory growth or slow loading against a game performance budget.
triggers: [game performance, frame time budget, game profiling, game stutter]
---

# Game optimization

Read platform and performance targets in `GAME.md`. Specify device, renderer, resolution, build configuration and budgets before tracing. A 60 Hz target allows about 16.7 ms per frame. Set separate limits for peak memory and loading where those matter.

1. Choose a fixed workload such as traversing a crowded level with the same camera, seed and inputs. Use the saved browser playtest or the project's native replay. Time cold startup separately from warmed play. Record enough repeated frames to capture the reported hitch.
2. Collect frame intervals, p95, worst frame and count over budget. Use the available browser or engine profiler to identify time in simulation, rendering submission, allocation or loading. For memory growth, repeat a load/unload cycle and measure retained memory after each cycle. State which timings were actually available.
3. Show representative measured frames, including the worst, in `game-profile`. Put the budget and frame durations in milliseconds. Include subsystem parts only when measured on a consistent timeline. Use the full trace for percentile calculations.
4. Change one identified cost and rerun the same workload on the same device and settings. Report before/after with run count, frame percentiles, quality checks and any device still untested. Check that the original replay still reaches its expected state.

## Pitfalls

- The **Play** FPS strip smooths over short stalls. Use individual frame intervals around the input that triggered the hitch.
- CPU submission and GPU execution can overlap. Adding both durations can exceed elapsed frame time and misidentify the bottleneck.
- A headless run with graphics disabled can measure simulation cost. Use a rendered target run for a graphics-budget verdict.
