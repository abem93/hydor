# Runner IPC with long data paths

## Verified failure

The generated Linux Claude benchmark starts its server but cannot connect to its runner: /tmp/hydor-qa-disk/hydor-claude-bench-fza4n014/bench-proof.json. Its expected socket path is 138 bytes and is absent. The same unmodified benchmark with only its generated data root shortened passes all 11 checks, including approval/denial/stop/resume/fork: /tmp/hydor-qa-disk/hydor-claude-bench-short-g1gobptq/bench-proof.json. A minimal real server start/restart/health/cleanup also passes independently.

Node 22 documents IPC pathname truncation at typically 107 bytes on Linux and 103 on macOS: https://nodejs.org/download/release/v22.23.0/docs/api/net.html#identifying-paths-for-ipc-connections. Do not connect to truncated paths or treat a runner PID alone as endpoint readiness.

## Scoped implementation

Keep existing short Unix sockets and Windows named pipes. For an overlong Unix path, create a fresh owned 0700 directory beneath the canonical system /tmp, bind a short 0600 socket there, and publish a private 0600 bounded address record in the original run folder only after listening. Reuse the existing Windows-style random-key handshake and framing; no TCP listener, new remote protocol or vault changes.

Require a trusted sticky/shared or private temporary base, native ownership/private modes, no symlink endpoint/directory/metadata substitution, exact short endpoint shape and bounded metadata. Fail closed before starting an agent when the private endpoint cannot be prepared. Keep legacy address reads working. Guard malformed authentication input before passing it to the established comparison library.

Keep metadata with the exited run so an old process cannot remove a replacement record. Close peer connections and the listening socket before removing only the newly created empty endpoint directory, with its identity checked. Never recursively remove paths from an address record. A forced process crash can leave a private socket as with the existing Unix transport; assess cleanup separately rather than deleting an unverified endpoint.

## Acceptance and dependencies

1. A real generated long-path runner must fail before the correction and pass after it on Mac/Linux; short-path behavior stays compatible.
2. Authenticated input/output, replay/reconnect, wrong/no-key refusal and normal/orphan cleanup must pass without real agents, credentials or profiles.
3. Ownership, symlink, malformed/oversized metadata and unsafe-base refusals must be verified; no real Keychain, data or review may be used.
4. The original generated Claude benchmark and full stand-in benchmark must run with their original long scratch roots; do not waive their assertions by shortening test data.
5. Run prescribed and affected checks, clean Linux acceptance, exact-source package/native scenarios and current-release compatibility gates before promotion. The a7c6f1ef review archive is preserved and predates this correction.

Risk: an older backend cannot read the new fallback address record for an overlong-path runner; that path previously did not function. Existing short-path running sessions keep their format. Handoff remains idle-only with compatible cold data backup and complete human native vault recovery.


## Current diagnostic results

The final Mac prescribed checks pass types and ten runner/guide/language/search suites at /tmp/hydor-check-llu9oi8b/run.log. The ordinary changed-file selection also passed nine suites at /tmp/hydor-check-0w60qccl/run.log. Real long/UTF-8/short runners, authenticated I/O, replay/reconnect, wrong/no-key refusal, owner/mode/symlink policy, normal/orphan cleanup and fail-closed unavailable temporary storage are covered. The latter uses a child-only filesystem stub and proves no work process starts. Native Windows execution is not established by the pipe-format unit test.

The initial Linux modified-source build passes eight of nine selected suites, including the original complete workflow benchmark and five runner suites: /tmp/hydor-qa-disk/hydor-runner-ipc-after-y0ghdqso/proof.json. The additional platform suite fails because its network-refusal classifier does not recognize the actual socket-creation EPERM wording; the protected request itself fails and the ordinary positive connection succeeds. Keep that failure open rather than claiming a nine-suite pass. The final runner test additions and clean-source acceptance still need their own results.

The new startup error is translated into all seven additional languages and extracted into the shipped UI catalog. CPU-only shipped-vector generation found no missing vectors; no catalog action, route, setting or visual layout was added. No installed app, real provider, vault, Keychain, connection, review or production system was used.

Clean f57c1c886 acceptance subsequently passes build/types and all 15 selected Linux suites, including the complete original workflow benchmark and final runner regressions: /tmp/hydor-qa-disk/hydor-runner-clean-97mjzkp8/proof.json. Exact-source packaging plus six actual bundled native scenarios and one packaged-tool scenario pass. The review archive is /Users/abrahammejia/Hydor/tauri-review-builds/runner-paths/f57c1c88 (34 checksummed artifacts). It is not install-ready; the original Linux full-suite count is not replaced by these selected passes.
