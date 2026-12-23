# Unfinished program command accounting

Reviewed source: upstream `3f0a9b0e67dd20aec492599b9ab9d2da2b206483`, https://github.com/algoprog/hydor/commit/3f0a9b0e67dd20aec492599b9ab9d2da2b206483 . Only the open-command accounting slice is adapted; the earlier Codex turn-order slice remains separately recorded.

Before: generated backend and sidebar regressions fail with types passing (`/tmp/hydor-check-4r8u4a_i/run.log`). An idle session with two unfinished program commands is counted idle, its parent sees it as finished, and the sidebar reports no background work.

After: open command items hold the backend completion gate and resting transcript handling, count the child as working, and contribute to idle sidebar/background counts. Failed/exited programs ignore stale command counts. Completed commands release the state. No command is launched by these regressions. Existing task/internal roles and approval rules are unchanged.

Validation: types plus eight focused suites pass (`/tmp/hydor-check-_y814yeo/run.log`); prescribed changed-file check passes types plus17 selected suites (`/tmp/hydor-check-0vb2jeoc/run.log`). Extraction adds no strings; CPU vectors retain1343 entries. The runner reports its dependency narrowing explicitly; this is not the full repository suite.

This deliberately does not adopt upstream queued-turn, delayed notification or report-delivery changes. Current-source package, native agent/workspace acceptance and Linux checks remain required before promotion. The reviewed d3a5c395 package is preserved separately at `/Users/abrahammejia/Hydor/tauri-review-builds/readiness/d3a5c395`; it predates this adaptation. The offline full Linux release run also tests d3a5c395, not this working tree. No installed app, data, Keychain, connections, real agents or reviews changed.
