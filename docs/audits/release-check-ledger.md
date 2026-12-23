# Linux release-check discovery ledger

The ordinary-checkout run on d3a5c395 reports726/744 passing,18 failures;12 repository NEEDS suites were not run. These original counts are retained, not rewritten as a current full-suite pass. Historical no-default-route evidence does not prove Unix-broker isolation; see linux-network-brokers.md.

Ten initial failures have targeted resolution evidence; the output-budget correction has passing modified-source runtime checks pending clean acceptance, and seven other failures remain open. This is triage of that run, not a complete security audit or parity acceptance. Source-specific native, full release, provider/OS/iPad, upstream/data compatibility and recovery/idle handoff gates still apply.

| Original failing suite | Targeted status and evidence |
|---|---|
| browser/browsing | Application history-order correction; clean77a1729e Linux build/17 checks and six native scenarios. See history-navigation-order.md and history review archive. |
| confidential/confidential | Verified Linux Unix-broker gap corrected; clean624516d8 build/types/50 checks and six native scenarios, retained network-cut review archive. |
| documents/pdf/pdf | Pass on unchanged d3a5c395 after VM-only QA utilities installed. |
| files | Pass on unchanged d3a5c395 after VM-only QA utilities installed. |
| media/media | Pass on unchanged d3a5c395 after VM-only QA utilities installed. |
| signatures/signatures | Pass on unchanged d3a5c395 after VM-only QA utilities installed. |
| wiki/document | Pass on unchanged d3a5c395 after VM-only QA utilities installed. |
| images/local | Pass unchanged on d3a5c395 with disk-backed scratch; fake installers only, no GPU. |
| voice/whisper | Pass unchanged on d3a5c395 with disk-backed scratch; fake build tools only, no GPU. |
| clients | Fixture assumes no CLAUDE_BIN override; unchanged Linux control passes, corrected fixture passes Mac/Linux under original sentinel. Clean620cbbb3 Linux build/types/test also passes. See clients-fixture-environment.md. |
| agent-tools | Verified report-cap overflow corrected; full tool suites pass Mac/Linux diagnostics. Instruction budget retained after shortening the new note. Clean acceptance pending; see waitfor-output-budget.md. |
| agentchecks/bench | OPEN: scratch server readiness timeout; original server log was removed by fixture cleanup, so reproduce with retained diagnostics before fixing. |
| experiments/local-stop | OPEN: same-owned-start early-stop assertion on Linux. |
| items/endpoint | OPEN: file signature ordering and dependent skill-transfer assertions; verify before changing serialization or filesystem logic. |
| pages/doc-files | OPEN: generated two-column paragraph ordering. |
| resources | OPEN: systemd scope memory-accounting assertion. |
| webapps/webapps | OPEN: assertion after19 checks; verify exact state transition. |
| wiki/areas/rebuild | OPEN: source-order mismatch in rebuild estimate. |

The five VM-tool passes are from /tmp/hydor-linux-release-rerun-j8tfhxfa/tmp/hydor-check/20261223-022654-123263.log; that rerun reports5/17 and does not waive its12 failures. The two disk controls are /tmp/hydor-qa-disk/hydor-release-disk-uby5mi8u/proof.json. Host-side logs are retained under the private linux-qa tools folder. No real user profiles, production destination or live backend was used.

A further Mac worktree/link association bug found during wider app checking was reproduced independently on Linux and fixed in32c34250. Its clean Linux build/11 selected suites and six actual bundled native scenarios pass; it was not one of the original18 Linux failures. The worklog/32c34250 archive retains that distinction.
