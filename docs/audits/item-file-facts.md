# Current file facts after timestamp-preserving edits

A generated same-size edit with its original modification time restored returns stale file facts on the clean31bd40bf9 runtime: /tmp/hydor-check-okefagp2/run.log. Size and mtime remain equal while change time differs. The deterministic repository regression also fails before correction: /tmp/hydor-check-n19zkbsg/run.log. This is a cache invalidation defect; no hash algorithm, signature format or cryptographic assumption is changed or assessed.

An intermediate descriptor-metadata correction passed the focused Mac and Linux regression but did not fix the original Linux endpoint suite. A diagnostic probe proves an unchanged cache key despite changed bytes, including equal nanosecond modification and change times: /tmp/hydor-qa-disk/hydor-item-cache-hit-probe-y__hda3z/proof.json and item-cache-hit-probe.log. The original assertion remains unchanged. Metadata alone cannot establish current contents on this filesystem.

Read the current file bytes and compute the existing hash for every check. Reuse only the text scan when that digest is unchanged; otherwise refresh both facts. Keep the original20000-entry cache bound and exact hash/transfer formats. This deliberately costs extra file reads rather than relying on timestamp granularity for correctness. Callers no longer supply a path stat snapshot.

Regressions cover unchanged text-scan cache reuse, rapid same-size edits, same-size edits with restored mtime, refreshing the secret decision, atomic replacement and removal. Generated secret-like text is made at runtime, not a real credential. The original endpoint suite must still run with every assertion intact; the diagnostic cache-hit probe establishes the unchanged-metadata cause, and the final full Linux suite passes. Keep those original assertions intact in future updates.

All eight guide languages and machine/feature/architecture docs describe the refreshed checks. No new UI string, API route or setting is added. Mac/Linux prescribed checks, original endpoint acceptance and clean-source packaging remain required. No live data, user profile, connection, vault, Keychain or production destination is used.

Final modified-source Linux acceptance passes types and all three item suites, including every original endpoint assertion: /tmp/hydor-qa-disk/hydor-item-cache-final-0r20d5r6/proof.json. Mac types and all three item suites plus the translated guide check also pass: /tmp/hydor-check-duak2u9j/run.log. These do not replace clean-source release and native acceptance.
