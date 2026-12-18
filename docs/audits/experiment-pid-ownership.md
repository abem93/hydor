# macOS experiment PID ownership

A generated stale PID file naming the test process reproduced an incorrect positive aliveLocal result on macOS: /tmp/hydor-node22-g4hbs4qc/run.log. No stop call or termination signal was used for that reproduction.

The old /proc fallback accepted any live PID. stopLocal uses aliveLocal before signaling, so a stale or replaced record could authorize the wrong process. The fork now uses the existing bounded per-PID processInfo command lookup on macOS and refuses unavailable/empty metadata. Linux and other platform branches are unchanged. Existing run/folder command matching remains; this is not a complete birth-identity redesign or proof against all metadata races.

The positive regression starts a generated bash wrapper waiting on a pipe and recognizes it, ends only that owned child through stdin, then rejects the exited wrapper. Types and identity/sweep suites pass: /tmp/hydor-node22-0oxaffjx/run.log. Teardown can signal only that child handle. Full experiment workflows must be rerun before acceptance.

The same live-PID-only fallback is present in the inspected immutable upstream comparison 9fa3433522cc0033e7bc72408d9bbf10a583bbd7. Retain this independent correction; no whole upstream release has been integrated. No installed app, actual run record, review process, vault or connection was touched.

The later macOS types/identity/sweep/guide/search check also passed (/tmp/hydor-node22-2s2uv5qc/run.log). The source-only Linux snapshot passed types, identity, platform runner, both candidate-build tests and guide/search after its documented runner prerequisite was built (/tmp/hydor-linux-validation-3f2ylccu/qualified-check-full.log). Full macOS Experiments remains an independent running check, not a waived gate.

## Stop during startup

A real private tmux fixture deliberately delays the generated wrapper before PID publication. The ordinary ready-PID stop passed; stopping during the delay failed before the correction (/tmp/hydor-node22-pstt9oe8/run.log). The fixed launcher assigns a new random start marker before launch. Stop waits at most five seconds for a PID while that marker remains current; an unavailable identity reports a retry error rather than silently succeeding. Every later signal and tmux-session cleanup checks the marker again. Existing known-PID runs without a marker retain their legacy path. The positive delayed-start regression passed (/tmp/hydor-node22-o35w4k63/run.log); the replacement-marker refusal also passed (/tmp/hydor-node22-zcgl3txc/run.log). The marker is excluded from user-output discovery and retention; the unchanged snapshot/deletion/output assertions pass (/tmp/hydor-node22-1tdtaer9/run.log). All signals and cleanup are confined to generated runs on the fixture’s own socket.

## Retry state after an unavailable identity

The timeout initially left stopping set even though the UI disables its Stop control while that flag is present. A generated no-PID run record reproduced the actual API defect without launching any process (/tmp/hydor-node22-lcj2c3lc/run.log). The correction uses a specific LocalIdentityPending error and clears only its matching stop/grace state, broadcasts the updated run, and rethrows the retry message. Other stop errors retain their previous state. The corrected API regression passed (/tmp/hydor-node22-vs7hx92l/run.log). No nonexistent PID is guessed or signaled.
