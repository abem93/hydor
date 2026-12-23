# Agent updater fixture and an inherited CLI override

The full Linux release run fails the clients test when it expects the verified stable command to replace the old pinned command. The same test reproduces on Mac at /tmp/hydor-check-9krb2crk/run.log. Both isolated runners deliberately set CLAUDE_BIN to a nonexistent scratch sentinel so no real agent is selected.

The production updater intentionally leaves an explicitly named CLI alone: ownCopy returns null when the variable is set, and pin clearing preserves that choice. The test calls updateOwn directly on its generated executable, bypassing that selection policy, then incorrectly expects the no-override behavior. Do not change production override behavior to satisfy this fixture.

A clean-source Linux control with CLAUDE_BIN absent passes unchanged: /tmp/hydor-qa-disk/hydor-clients-env-control-b4vkss7m/proof.json and private clients-env-control.log. The generated profile, filesystem/network containment and CODEX_BIN sentinel are retained.

The fixture now clears CLAUDE_BIN only during the generated own-copy update cases and restores its original presence/value in finally before the later discovery checks. Updater, version, handshake and stable-command assertions are unchanged. All executable calls in that block name generated stand-ins. No application behavior, account, profile, installed agent or dependency changes.

The corrected fixture passes under the original sentinel environment on Mac (/tmp/hydor-check-ectrkm8w/run.log) and actual Linux (/tmp/hydor-qa-disk/hydor-clients-after-nlua9ht3/proof.json, private clients-after.log). The Linux result is a recorded test-only overlay on clean32c34250, not an unmodified commit acceptance. There is no production behavior change.
