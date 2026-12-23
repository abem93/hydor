# Explicit source chronology in the rebuild fixture

The original Linux rebuild suite fails because its first estimate expects four generated sources in creation order. The runtime contract orders by ingested day, file modification time, then path. Several rapid writes can share a timestamp, so the documented path tie-breaker correctly produces a different order.

A generated equal-timestamp control reproduces the exact mismatch on Mac without changing application source or assertions: /tmp/hydor-check-7ohoxshr/run.log. The same full suite with distinct generated source times passes all ten checks on Mac (/tmp/hydor-check-k8cmkpcv/run.log) and Linux (/tmp/hydor-qa-disk/hydor-wiki-order-proof-frvy6xhd/proof.json). Those controls use the clean df2ce8c85 runtime, no model calls or real profiles.

Give only those initial fixture sources fixed times one second apart, matching the chronology the existing assertions require. Preserve all estimate, rebuild, restore, retention, recovery, helper-failure, update, route, matching and deduplication assertions. No production ordering, hash, article content or helper behavior changes. No behavior change to the app.

The full default Linux run is pinned to df2ce8c85 and began before this fixture change; keep its result attributed to that source even if it still reports the old fixture failure. Actual committed-fixture checks remain separate from the unchanged-runtime controls. No installed bundle, data, connection, Keychain, review or production destination changed.
