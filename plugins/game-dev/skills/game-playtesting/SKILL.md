---
name: game-playtesting
description: Use when reproducing a gameplay defect, automating a browser replay or observing a player using a game.
triggers: [game playtest, playtest session, replay a game, player feedback]
---

# Game playtesting

Pick one assertion from `GAME.md`, the build revision and a reproducible start state. Write the expected result before playing, for example “collecting the last item increases the score exactly once.”

1. For an instrumented browser build, open **Game → Play**, set the seed and parameters, record the shortest inputs that reach the assertion, stop, add a note and choose **Save test**. Keep the resulting `*.playtest.json` with the HTML at the project-relative path in its `build` field.
2. Replay from **Game → Tests**. If `game_playtest` and its Playwright Chromium runtime are available, pass the absolute `project` folder, project-relative HTML `build` and saved `replay` path. It supports trusted, instrumented single-file builds. Check the returned `frame`, `scene_match` and `errors`. An unavailable browser or a blocked dependency leaves the result unverified.
   For a new boundary probe, supply `inputs` instead of a replay, for example `[{"keys":["right"],"frames":20},{"keys":[],"frames":2}]`. Inspect the resulting position against the expected boundary. Use up to 64 segments and 600 frames total. Set `screenshot` to a fresh project-relative PNG path when visual evidence matters.
3. At the recorded final frame compare the expected objects with those actually reported. Inspect the capture for visual defects. Shorten a failure to its first divergent input or checkpoint and run the same case after the fix. Present real frames in `game-replay` with input, evidence and a failure message on the affected frame.
4. For an uninstrumented build or native game, use its documented input harness or replay the route manually. For human testing, give a neutral task and observe without prompting. Record build, device, task completion and the first point of confusion. Get consent before recording a participant.

## Pitfalls

- A scene match can coexist with a missing sprite or a broken sound cue. Inspect the image or listen at the event frame.
- Re-recording the expected state from a failing build can bless the regression. Keep the original case and derive any changed expectation from the intended rule.
