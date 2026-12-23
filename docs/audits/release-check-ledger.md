# Linux release-check discovery ledger

The ordinary-checkout run on d3a5c395 reports726/744 passing,18 failures;12 repository NEEDS suites were not run. These original counts are retained, not rewritten as a current full-suite pass. Historical no-default-route evidence does not prove Unix-broker isolation; see linux-network-brokers.md.

Sixteen initial failures have targeted correction/control evidence, including the PDF title-size correction and wiki fixture chronology checks; clean candidate acceptance for those latest changes remains separate. Two previously failing suites pass repeated selected reruns but their earlier failures remain unexplained. The later default-suite attempt is incomplete because its private disk filled, so it supplies no final full-suite count. This is triage of that run, not a complete security audit or parity acceptance. Source-specific native, full release, provider/OS/iPad, upstream/data compatibility and recovery/idle handoff gates still apply.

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
| items/endpoint | Verified stale file-facts cache on equal timestamps corrected without changing hash or transfer formats. Clean df2ce8c85 build/types/six selected suites and seven bundled scenarios pass, including every original endpoint assertion; see item-file-facts.md. |
| pages/doc-files | Verified mixed-size title misclassification after column splitting corrected. Whole body paragraphs and order were intact. Candidate Mac/Linux document suites pass101/101 assertions, including every original round trip; see pdf-column-font-sizes.md. Clean-source acceptance remains required. |
| resources | Original five checks pass unchanged with a private read-only cgroup2 view. The QA network namespace hid that filesystem; no production PID or limit change is needed. See qa-capacity-and-cgroups.md. |
| webapps/webapps | Passes on the clean f57c1c886 six-suite rerun; prior failure after19 checks remains unexplained, so repeat and investigate before final release. |
| wiki/areas/rebuild | Runtime path tie-breaker is correct; fixture creation order assumed distinct timestamps. Equal-time control reproduces the mismatch; distinct generated times pass all ten original checks on unchanged Mac/Linux runtime. See wiki-rebuild-fixture-times.md; committed-fixture acceptance remains separate. |

The five VM-tool passes are from /tmp/hydor-linux-release-rerun-j8tfhxfa/tmp/hydor-check/20261223-022654-123263.log; that rerun reports5/17 and does not waive its12 failures. The two disk controls are /tmp/hydor-qa-disk/hydor-release-disk-uby5mi8u/proof.json. Host-side logs are retained under the private linux-qa tools folder. No real user profiles, production destination or live backend was used.

A further Mac worktree/link association bug found during wider app checking was reproduced independently on Linux and fixed in32c34250. Its clean Linux build/11 selected suites and six actual bundled native scenarios pass; it was not one of the original18 Linux failures. The worklog/32c34250 archive retains that distinction.

The clean f57c1c886 remaining-failure rerun is /tmp/hydor-qa-disk/hydor-release-after-runner-1m4r45t3/proof.json: two of six suites pass, while items/endpoint, pages/doc-files, resources and wiki/areas/rebuild still fail. No assertions were waived. A separately selected platform suite exposes an additional network-refusal classifier gap after socket creation is correctly refused; see network-refusal-wording.md.

The separate network-refusal wording correction passes clean31bd40bf9 Linux build/types/nine selected platform/isolation/policy/guide suites. The later df2ce8c85 package passes seven generated native/tool scenarios, including a stronger retained-backend-URL check and the original exact browser address/navigation assertions with bounded field readiness. The original immediate-address failure remains archived; see native-browser-address-readiness.md. Full default Linux rerun on df2ce8c85 is still pending and cannot be inferred from selected passes.

The incomplete clean df2ce8c85 default-suite attempt records552 pass and13 failure status lines before ENOSPC aborts it; see qa-capacity-and-cgroups.md. On adequate storage with a read-only cgroup view, a clean six-suite recheck passes bench, nested-frame context, reader-view, local-stop and webapps; experiments/experiments still fails its plain-SSH-with-tmux metrics wait (96/97 case assertions). That new verified failure remains open. Earlier incomplete-run statuses are not all dismissed as capacity effects. Recheck proof: /tmp/hydor-qa-disk/hydor-known-failures-recheck-2vme158j/proof.json.

The plain-SSH tmux failure is subsequently isolated to the stand-in’s overlong private socket: a179-byte same-command control refuses startup, while a44-byte owned socket starts and cleans up. The fixture-only correction passes all97 experiment cases on Mac/Linux modified-source checks; see ssh-fixture-tmux-paths.md. Production SSH code and every original assertion remain unchanged. Clean-source and full-suite acceptance are still required.

The adequate-space five-suite recheck passes images/local, models/subscription, voice/whisper and wiki/plans/tools, but exposes a production terminal tmux socket pathname failure. A separate private persistent-address correction then passes Mac types/three selected suites and Linux types/two terminal/platform suites at the original long scratch paths. See terminal-long-paths.md. These selected passes do not replace clean-source package/native acceptance or a completed full default run.

The next complete default attempt on clean 40d1ae229 is still in progress under /tmp/hydor-qa-disk/hydor-full-terminal-clean-ji3u2cjk. It has reported browser/grab, experiments/rules and models/subscription failures, so no full-suite clearance is established. Independent generated Mac controls reproduce a production shared experiment fallback socket across data folders. The local correction passes affected checks; see experiment-socket-isolation.md. The full-run rules failure is not yet attributed to that defect.

The clean 40d1ae229 full default run completed with build/types passing and 749/753 test suites passing, with the 12 repository NEEDS suites excluded. Final proof: /tmp/hydor-qa-disk/hydor-full-terminal-clean-ji3u2cjk/proof.json. Failures are browser/grab (profile teardown ENOTEMPTY), experiments/rules (first notification contains 43 of the eventual 105 lines), models/subscription (global temporary-file assertion), and webapps/store (first listed app differs from the named Club Notes fixture). Exact assertions remain preserved. These signals need verified fixes/controls; the separate experiment server-isolation correction is not claimed to explain them.

The subscription cleanup assertion is independently reproduced by an unrelated generated temporary file. The targeted fixture now checks every actual consumed instruction file and preserves that unrelated file, with all original provider assertions retained. Mac checks pass; see request-temporary-file-fixture.md. The exact entry behind the original full-run global scan was not recorded and remains unidentified. No production cleanup change is made.

The store refusal mismatch is reproduced against unchanged runtime by giving another generated app an earlier timestamp. The fixture now selects the intended Club Notes identity while preserving the earlier different row and all original refusal assertions. See store-fixture-identity.md; clean Linux/full-run acceptance remains required.

The experiment notice assertion is reproduced with a slower 105-append writer: the first notice contains a partial packet while the total/count caps pass. The batch fixture now makes one complete append, retaining every original notice/count/rule assertion and the separate streaming case. Runtime notification behavior and deadlines stay unchanged; see notice-batch-fixture.md. Clean Linux and a full repeat remain required.

Clean Linux 616735443 passes build/types and all 12 selected experiment, terminal, lifecycle, guide and fork suites, including the full 97-case experiment script: /tmp/hydor-qa-disk/hydor-exp-isolation-clean-x8m8mf64/proof.json. This source precedes the later four full-run fixture corrections.

Browser-grab's original full-run failure occurs only during generated profile removal after all its cases pass. The fixture now requests graceful closure and confirms the close event before removal, retaining bounded forced-exit handling and every assertion. Mac checks and a no-forced-fallback diagnostic pass all 48 cases; see browser-profile-teardown.md. The original remaining writer is not identified. The complete 749/753 result remains historical; clean current-source and full-repeat evidence is still required.
