# Linux release-check discovery ledger

The ordinary-checkout run on d3a5c395 reports726/744 passing,18 failures;12 repository NEEDS suites were not run. These original counts are retained, not rewritten as a current full-suite pass. Historical no-default-route evidence does not prove Unix-broker isolation; see linux-network-brokers.md.

Twelve initial failures have targeted resolution evidence, including clean-source acceptance for the output budget and long-path runner corrections. Four other failures reproduce on the clean f57c1c886 rerun; two previously failing suites pass there but their earlier failures remain unexplained. This is triage of that run, not a complete security audit or parity acceptance. Source-specific native, full release, provider/OS/iPad, upstream/data compatibility and recovery/idle handoff gates still apply.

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
| agent-tools | Verified report-cap overflow corrected; full tool suites pass Mac/Linux diagnostics. Instruction budget retained after shortening the new note. Clean a7c6f1ef Linux build/11 selected checks and seven packaged native/tool scenarios pass; see waitfor-output-budget.md. |
| agentchecks/bench | Long-path native IPC failure reproduced and corrected. Clean f57c1c886 build/types/15 selected suites, including the original complete stand-in benchmark, and seven packaged scenarios pass. See runner-long-paths.md. |
| experiments/local-stop | Passes on the clean f57c1c886 six-suite rerun; prior early-stop failure remains unexplained, so repeat and investigate before final release. |
| items/endpoint | OPEN: file signature ordering and dependent skill-transfer assertions; verify before changing serialization or filesystem logic. |
| pages/doc-files | OPEN: generated two-column paragraph ordering. |
| resources | OPEN: systemd scope memory-accounting assertion. |
| webapps/webapps | Passes on the clean f57c1c886 six-suite rerun; prior failure after19 checks remains unexplained, so repeat and investigate before final release. |
| wiki/areas/rebuild | OPEN: source-order mismatch in rebuild estimate. |

The five VM-tool passes are from /tmp/hydor-linux-release-rerun-j8tfhxfa/tmp/hydor-check/20261223-022654-123263.log; that rerun reports5/17 and does not waive its12 failures. The two disk controls are /tmp/hydor-qa-disk/hydor-release-disk-uby5mi8u/proof.json. Host-side logs are retained under the private linux-qa tools folder. No real user profiles, production destination or live backend was used.

A further Mac worktree/link association bug found during wider app checking was reproduced independently on Linux and fixed in32c34250. Its clean Linux build/11 selected suites and six actual bundled native scenarios pass; it was not one of the original18 Linux failures. The worklog/32c34250 archive retains that distinction.

The clean f57c1c886 remaining-failure rerun is /tmp/hydor-qa-disk/hydor-release-after-runner-1m4r45t3/proof.json: two of six suites pass, while items/endpoint, pages/doc-files, resources and wiki/areas/rebuild still fail. No assertions were waived. A separately selected platform suite exposes an additional network-refusal classifier gap after socket creation is correctly refused; see network-refusal-wording.md.
