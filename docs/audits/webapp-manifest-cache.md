# Refresh web app manifests by their contents

The frozen d51c8897f full run passes 751/754 suites. The webapps lifecycle test still reports a broken shape after restoring its valid hydor.json. The cache compares only modification times. An unchanged-runtime control explicitly assigns the same modification time to the broken and restored files and reproduces the exact failure after 19 checks (/tmp/hydor-check-thjqlzzm/run.log).

Read the existing checked manifest once, derive the cache key from its contents and parse those same captured bytes only on a cache miss. Keep the plain-file restriction, size limit, error messages and contract validation. File metadata is no longer the cache identity. No dependencies, permissions, authentication or routes change.

The permanent lifecycle fixture preserves the same timestamp on both writes and retains all list, state, build and open assertions. The store fixture verifies a captured manifest still parses its original bytes after the file changes, with a different key for the new contents. Existing invalid, oversized and missing-file refusals stay intact.

Mac typecheck and lifecycle suite pass (/tmp/hydor-check-2bumhb6y/run.log). Store, lifecycle, guide and fork-policy checks also pass with the permanent regressions (/tmp/hydor-check-q5g5vsgl/run.log); shipped search vectors are current. Clean Linux, full-default and current-package acceptance are still required. All fixtures use generated data and private profiles. No installed application, live data, connections or production services are modified.

Frozen439f96003 now passes the complete clean Linux build/types and754/754 default suites, plus all7 packaged generated-data scenarios. Proof: `/tmp/hydor-qa-disk/hydor-full-final-fixes-kn9srai2/proof.json`; exact package/evidence retained in `final-fixes/439f9600`. Twelve NEEDS suites and the upstream/data, physical/provider, recovery and idle-handoff gates remain open.
