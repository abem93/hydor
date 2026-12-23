# Give the upstream retry case its generated program selection

The adopted manual-retry assertion fails under the isolated runner: `/tmp/hydor-check-1z0gg446/run.log`. That runner deliberately selects a nonexistent scratch program through CODEX_BIN. Production clients() suppresses update offers for an explicitly named program; changing that policy would violate user selection. The upstream test assumes an ordinary available program instead.

Within the retry fixture only, verify override suppression, clear the selection override and select the already-generated protocol stand-in. Preserve the latest/failed retry assertions, metadata-only wrapper refusal, lookup stub and every updater assertion. Restore both the override's presence/value and config selection in finally. No installed program, provider, account, update policy or dependencies change. Complete clean-source Linux acceptance remains required.
