# Updating the workstation fork

This is Abraham Mejia’s personal workstation fork, [abem93/hydor](https://github.com/abem93/hydor), based on [algoprog/hydor](https://github.com/algoprog/hydor). It is maintained independently of BulkLoads. Original licensing and attribution remain intact.

The installed application is a build output. An upstream desktop update can replace patched assets, so installed-file patches are not a durable customization mechanism. Keep changes in the fork source, commit reviewed work before a release, and build the Node backend, React UI and Tauri host together. Never install an original Electron artifact over the Tauri fork.

## Current source and channels

The current npm registry advisory check for source `6d2091b07` reports zero advisories in the root production dependencies, root full dependency set and retained Electron dependency set. Exact copied lockfiles were queried with installation and scripts disabled. This point-in-time result does not clear Rust dependencies, native binaries, package behavior or unreported vulnerabilities. Browser cleanup approval and full parity/handoff gates remain open. See [dependency advisory evidence](audits/dependency-advisories-6d2091b0.json).

The tracked-source audit now covers immutable source `cc5ff3ef3`: all 7,822 files (244,311,864 bytes) were read and matched to indexed Git blobs. The calibrated offline scanner reported 43 snapshot and 45 history candidates. All are accounted for as unchanged reviewed code/test blocks, immutable prior findings, public extension identity metadata or independently verified source digests. No newly established credential exposure was found in this bounded review; no provider credential validity was tested and no matched values were exported. Root/desktop/native dependency locks and manifests plus the license are unchanged since the prior checkpoint. This is not semantic, binary, dependency-advisory or installation clearance. The QA driver was restored, the VM stopped and the cleanup approval gate remains intact. See [current source-audit scope](audits/current-source-audit-cc5ff3ef.json).


The latest isolated response capture confirms three explicit nonce refusals, not a hidden native exception. The separate stylesheet failure now has matching native renderer-crash events for its exact captured session and target. No cleanup behavior or production permission was changed. Automatic review rejected a proposed cleanup change under the supplied three-failed-fixes stop rule; [the bounded proposal](audits/renderer-crash-cleanup-proposal.md) awaits explicit approval. See [verified native evidence](audits/native-renderer-crash-evidence.json).


The latest rebuilt source `865bbf536` still fails the original native Personal Browser workflow at Save password: retired main-document cleanup receives a different iframe/document result and is refused. Its package integrity, source/server/web matching, arm64 architecture, strict ad-hoc signature and 244-entry native notices pass; that does not establish workflow parity. Three later Linux restart diagnostic attempts pass, but do not clear the earlier intermittent failure. A copied cache-flag experiment reaches a later popup assertion, while a separate copied stylesheet regression still fails. The failing stylesheet tab is complete and not discarded. No cache flag, unknown-error waiver, installation or handoff was adopted. See [latest lifecycle evidence](audits/browser-lifecycle-checkpoint-865bbf53.json).


`origin` is `abem93/hydor`; `upstream` is `algoprog/hydor`. The reviewed upstream baseline remains 0.162.0 at `cdbb036f9d7fc74107bf39e75a8a3acc3a1050c8`. The last fully accepted nine-case package is `c751c6f40`, covering Scheduled tasks, persistent Active filtering, pinned/parent grouping, directory-correct terminals, session browser, engineering, tablet layout, Personal Browser, Files and incoming links. That historical package does not accept newer source.

The current candidate confirms initial USER styles before scripts resume and retains exact original-document cleanup guards. Source `1fa741fda` passed types and seven focused Mac checks and built a separate Tauri package, but the original Personal Browser workflow still failed on a native removed-frame error. Its focused Linux subset passed nine of ten checks; restart counter timeout remains unresolved. The dedicated QA driver was restored and VM stopped.

The newer exact removed-frame handling has actual normal/private pending-injection evidence and four passing focused checks. Its expanded eight-check run passes seven; final stylesheet cleanup fails when a native frame is not ready. Eight bounded original-target diagnostic probes did not resolve that state. Not-ready, debugger-session loss and wrong-document replies are not accepted as destruction. See [refusal evidence](audits/runtime-cleanup-refusal.json) and [native removal and stylesheet failure](audits/native-frame-removal.json).

The last completely accepted nine-case package remains `c751c6f40`; it is historical acceptance. Current packaged browser, stylesheet lifecycle, intermittent badge, full Linux regression, physical/device/provider checks and human recovery/backup/fresh-idle handoff remain open. No installed app, real data, connections, Keychain or reviews changed. No installation, release promotion or handoff occurred.

Normal Tauri startup disables the stock desktop updater. Automatic Tauri updates are not implemented: updates currently go through manual fork review and matched builds, preserving the fork changes in source. Never install an original Electron artifact over this application.

Earlier checkpoints below retain review history, including the previous clock-dependent fixture failure and its correction; the full green run supersedes that partial result. Other evidence covers [native parity](audits/native-parity-b65c0b11.json) and [completed original workspace review](audits/upstream-eight-workspaces-review.json). The manual review workflow includes project parent grouping at both widths plus parent/Home/hierarchy regressions.

On 17 December 2026, public upstream `main` resolved to `9fa3433522cc0033e7bc72408d9bbf10a583bbd7` (0.159.0). The fetched comparison contains 32 commits and 675 changed files. `docs/audits/upstream-0.159.0-assessment.json` records all commits with pending decisions. Fetching and reporting did not apply candidate code or run its scripts. This snapshot is not a claim about later upstream releases.

## Review an upstream candidate

1. Fetch public upstream source, resolve its immutable commit and generate the read-only report: `node tauri-client/scripts/assess-upstream.mjs --candidate <fetched-commit>`. The tool does not fetch, apply, build, install or publish. Its path categories are review hints, not proof that a fix applies.
2. For each commit, inspect the actual diff and dependencies. Record **adopt**, **adapt**, **already covered**, **not applicable**, or **defer**, with a reason and test evidence. Prioritize shared security, agent lifecycle, authentication, data and connection fixes. Reproduce relevant defects safely before fixing them. A mixed commit must be reviewed by changed behavior, not accepted because its title sounds useful.
3. Stage a source update on an isolated integration branch under `abraham/`, preserving upstream history. Prefer an audited source integration over a long series of unrelated cherry-picks; use an atomic backport for an urgent independent fix. Retain upstream attribution and record dependencies. Never modify the installed app or real data during this step. Only a human may merge a PR.
4. Validate the exact candidate with typecheck, applicable shared tests, locked native tests, dependency/license review and a self-contained build. Run the native acceptance matrix below with private data. Compare candidate behavior with the pinned base; do not waive failing tests simply because Tauri uses another shell. Advance the recorded upstream baseline only when the source integration and remaining differences are accounted for.
5. Commit and review the fork release, then build immutable fork artifacts with source provenance, checksums and notices. Verify reviews are idle, make consistent data/config/login-item backups, check vault recovery and prepare rollback before the real handoff. Publish only through a fork release process. Installation and physical OS acceptance remain separate from a successful CI build.

## Applicability examples from this candidate

| Upstream change | Required decision |
|---|---|
| Session command/subagent/queued-turn completion (`3f0a9b0e6`) | Inspect shared lifecycle code and reproduce against the fork; Tauri still uses this Node backend. |
| Current Codex plan/account/model fixes (`2b89f34e1`, `44fafe55e`) | Inspect provider and account behavior; assess dependencies and tests before adopting. |
| Dock close behavior (`c719043cd`) | Reviewed runtime hunk: Electron-only removal of `app.dock.hide()`, so do not import it into Tauri. Tauri already prevents close, hides its owned window and handles macOS Reopen separately. Physical Dock acceptance and upstream documentation reconciliation remain open. |
| Schedules, terminal tabs and sidebar redesign (`227627c39`, `4c4278e3d`, `cba5538d2`) | Compare against our requested UI and reuse compatible upstream features while preserving our tests; these commits touch shared UI and may conflict. |
| Optional paid API fallback (`2fef57075`) | Treat as a product/billing decision; do not enable paid fallback as a migration side effect. |

Except for the explicitly scoped Dock runtime decision, these are review priorities, not completed commit dispositions or approval to run billable work. The ledger distinguishes a runtime-hunk decision from acceptance of the whole commit.

## Required fork acceptance

The update must preserve Scheduled tasks shortcut/editor/history, default-on persistent scheduled-run filtering only in Active, manual sessions, BulkLoads QA history, parent grouping, internal-helper hiding and pinned-above-Active ordering. It must preserve per-session terminal worktree precedence/input/resize/reconnect and browser-tab isolation. The host must retain private automatic sign-in, exclusive backend/data ownership, vault completeness and existing connections, native capability isolation, crash recovery and rollback. Validate agent streaming/approvals/deny/stop/continue and WebKit layouts. Real OS and iPad/external-display checks remain release gates.

`.github/workflows/desktop.yml` is restricted to the original upstream repository so fork tags cannot accidentally publish stock Electron builds. `.github/workflows/tauri-candidate.yml` is manual and read-only to repository contents: it builds an ad-hoc signed review artifact with isolated profiles, not a published release or automatic update. The packaging policy check rejects an unreviewed source-version change, mismatched server/Tauri/Cargo/supervisor versions, loss of the separate fork app identity, an automatic updater endpoint in a manual-review build, or removal of the stock-release guards. Advancing the source release requires updating all matching version pins and validating the resulting native app. CI workflow execution has not been claimed from local source tests.

## Future automatic fork updates

Use a dedicated fork-only endpoint and signing identity, separate from upstream Electron feeds. A real updater must verify authenticated signed release metadata and artifact identity, require the Tauri product/platform/architecture, and reject upstream Electron assets. Keep production signing secrets outside Git. Promote only a validated fork build; scheduling or fetching upstream must never auto-merge, publish or replace a running backend. Data migrations need an explicit compatibility and restore plan: rolling back only the application is insufficient when a new version changed the database.

For the current preview, keep the previous verified Tauri build and signed Electron app. Do not start both hosts on the same data. No automatic update feed, live migration or handoff is enabled by these scripts.

The Tauri GUI and headless backend now report `channel: fork-review`, skip stock feed checks and timers, refuse update/install/later through the stock routes, and keep automatic updates off without rewriting the saved Electron rollback preference. General displays fork build review status rather than a stock update offer. The guide's update image uses generated local metadata; native-workspace verifies the actual packaged backend/UI separately.

The generated comparison remains a metadata snapshot. Later scoped decisions and evidence are recorded separately in `docs/audits/upstream-decisions.json`, so regenerating the report does not erase them. The Codex turn-event slice of `3f0a9b0e6` reproduced three races in the pinned fork and was selected as an independent backport; this does not accept the whole commit or advance the upstream baseline.

At the real handoff, re-check the installed Electron/server release and the data format against the packaged fork. The old app may have updated while development continued. An older fork must not open newer data merely because the folder and port match. Rebuild against the newly reviewed source or prove data compatibility first; keep a consistent versioned backup and both application identities. A future fork update must also advance the private release-matched startup marker only after that acceptance and an idle handoff.

The CI artifact upload also requires the native notice inventory to have no missing license texts. The local inventory now includes full texts for all244native packages, preserving exact crate provenance, later maintainer notice provenance where necessary, and the unmodified locked selectors source archive. This text-presence check does not replace review of the actual license obligations. Local private inspection builds remain available; no remote workflow or artifact publication has occurred.

The local macOS candidate builder now runs the shared source build before replacing staged runtime resources. A failed build stops packaging and preserves the previous staged runtime. Source archive provenance alone is insufficient: verify the compiled server and web resources too. A generated stale-output regression exercises both fresh compilation and failed-build preservation.

The private request-ID collision and first-key-only desktop recovery are shared code defects, not Electron window behavior. Read-only inspection of the pinned comparison commit `9fa3433522cc0033e7bc72408d9bbf10a583bbd7` (0.159.0) confirmed both patterns are still present there. Keep the independently reproduced fork fixes and regression tests when integrating that snapshot; this observation does not advance the upstream baseline or assess later releases.

The Python code-step address-space limit is another independently reproduced shared-backend bug: the pinned 0.156.0 base and inspected 0.159.0 comparison both use a signed bit shift that produces a negative argument. Linux interprets it as a huge limit. Keep the fork’s positive 2 GiB correction and actual-child regression when integrating that snapshot; this is unrelated to the Electron/Tauri shell and does not advance the reviewed baseline.

Retain the four server-only environment exclusions (DATA_DIR, HYDOR_APPS_DIR, HOST and PORT) in the shared backend. The isolated cold-start regression and project-command tests verify that agent/check commands do not inherit the server data folder or listen address, while HYDOR_DATA_DIR/HYDOR_SERVER_PORT retain intentional CLI routing. The inspected immutable 0.159.0 comparison still lacks these exclusions. This applies to both shells; review incoming upstream changes against the regression before dropping it.

Standalone Tauri candidate builds discard previous hashed web chunks before compiling the current UI. Ordinary upstream development builds still retain old chunks for open tabs. A failed source build preserves the previously staged candidate runtime and notices. The build flag is confined to the compiler child and does not change the caller or runtime environment.

The macOS experiment PID fallback is a shared-backend safety issue: both the pinned base and immutable 0.159.0 comparison accept any live PID without checking its command. Keep the fork’s per-PID command check and unrelated/owned/exited-process regression when integrating upstream. This fixes a reproduced ownership gap; it is not a claim of a complete PID-reuse or repository-wide audit.

Retain the independently reproduced early-stop correction in the shared experiment launcher: the old stop path snapshots a missing PID once and never signals the wrapper after it starts. The fork waits for a bounded same-attempt PID and fences all subsequent signals and tmux cleanup with a per-start marker. A real private tmux fixture fails before the fix (/tmp/hydor-node22-pstt9oe8/run.log) and passes after it (/tmp/hydor-node22-o35w4k63/run.log). This is a backend race independent of Electron/Tauri. GNU-only sed flags and od spacing are fixture portability corrections, not snapshot-policy changes.

The inspected immutable 0.159.0 comparison still unconditionally invokes setsid for plain SSH hosts without tmux. Keep the independently verified optional-setsid fallback; retain the original setsid path on Linux hosts that provide it. Both generated SSH lifecycle fixtures pass on macOS after the correction (/tmp/hydor-node22-igbao2aw/run.log). No actual SSH account or service was contacted.

Retain the specific startup-identity timeout rollback alongside the stop wait: an error asking for a retry must clear its matching pending stop state so the existing UI can offer Stop again. Its regression uses only a generated no-PID record and no process launch. Other errors must not be treated as this pre-signal timeout.

## Reviewed shared child-session update

The child-session slice from immutable upstream commit `8ca9b501779d9474fda3a4531def1b3e42be6faf` reproduces in this Tauri fork: a registered child can be double-counted while create is sending, and a Codex plan ID can be misrouted to Custom and rejected. The adapted fix retains the fork’s task/internal sidebar roles, parent links and existing program-permission tests. The ledger records before/after proof; packaging and native acceptance must follow. This does not advance the pinned baseline or adopt the entire upstream release.

The fork protects saved source-control accounts with the existing vault. A first unlocked read migrates a legacy account record atomically; failure preserves it. Older Electron/backend versions do not understand this protected account store. Before a handoff, retain a compatible cold backup and complete recovery file; rollback restores the matching data and key material before starting the old app. Do not run both versions on the same data folder. Migration does not sanitize earlier database history or existing backups.

## Installed 0.159.1 comparison

A read-only inspection of the installed macOS bundle now reports 0.159.1. Public tag `v0.159.1` resolves to `cef380f296b69d36046526bbc630ba0813bdc172`; the separate assessment records 34 commits and 675 changed files from the pinned 0.156.0 baseline. No candidate code was applied or executed. The two commits after the previous 0.159.0 comparison are its release and the session-controls/welcome-tour small-screen layout change. That layout code is shared by Tauri and web, so it requires reproduction and WebKit review rather than dismissal as Electron-specific.

The compared database, vault, vault-key and session-extra modules are byte-identical at those two source releases. This is limited source evidence, not proof that older code can safely open the current installation: persisted optional fields, settings, agent CLI/transcript changes and rollback still require review and generated-data tests. No live database, seal or recovery file was opened for this comparison. The fork remains on its pinned reviewed baseline and must not take over port 8790 merely because these files match. Keep the complete current-release cold backup and recovery gates.

The Composer-only slice of `29231f8c8426c34a84f9dc4c0188a10962ba4b79` reproduced in this fork at a 300-pixel native WebKit viewport: Options shrank to 26 pixels during streaming with an unsent draft. The reviewed backport keeps the context meter separate, uses the icon in narrow space and permits action controls to wrap. Actual generated Claude and Codex UI proofs pass after the change, retaining approval/denial/Stop/continue/reload. The ledger records evidence and scope. Its welcome-tour/CSS changes remain pending separate review; the upstream baseline is unchanged.

Retain the background iframe input regression when integrating upstream: controlled streamed input must activate its own Chromium tab before dispatch, abort on activation failure and stop unsent events after ownership loss. The bug was reproduced with generated two-tab Chromium input and confirmed through the packaged Tauri browser. This concerns the shared streamed-input backend; switching from Electron alone does not fix it. Native iframe tests must explicitly allow only their generated cross-origin loopback fixture port rather than weakening the production network guard.

Keep the reviewed parser pins while integrating source updates: parse5 8.1.1 also covers its transitive HTML-rendering users, and domutils 4.1.0 is tested with the existing mail-parser DOM and Node22 CommonJS/ESM path. These shared backend dependencies apply to Tauri. Reassess incoming versions and remove overrides only with a fully fixed resolved tree and functional checks. Do not automatically downgrade mailparser or replace Electron tooling because an audit summary suggests a broad change.

A second scoped slice from `3f0a9b0e6` is reproduced and adapted: unfinished program command items keep an idle session working for its parent, completion checks and sidebar background activity. Resting transcript handling also waits for those items. Failed/exited programs ignore stale counts. This does not import the queued-turn/report-delivery changes or advance the baseline. Retain the independent command-accounting and sidebar regressions when integrating source updates.

Keep the independent history-ordering guard when integrating upstream: record the current browser view before starting another address-bar navigation and assigning its typed marker. The compared0.156.0 and0.159.1 go functions are byte-identical and retain the reproduced gap. Retain rapid-navigation, ordinary-new-tab counting, reload and private-history tests; do not replace this with a longer arbitrary sleep. Evidence is in docs/audits/history-navigation-order.md.

Retain the reproduced Linux Unix-socket broker correction when reviewing shared backend updates. A network namespace alone leaves pathname Unix sockets reachable; the fork also filters socket and io_uring operations while preserving private pipes and mediated code-step RPC. Keep the actual-kernel positive-control relay, lifecycle and JavaScript/Python callback regressions. Ordinary network-enabled commands and the deliberate registry proxy retain their existing paths. See docs/audits/linux-network-brokers.md for scope and historical offline-proof limitations.

## Installed 0.162.0 comparison

The installed signed app now reports0.162.0. Fetched public tag v0.162.0 resolves to cdbb036f9d7fc74107bf39e75a8a3acc3a1050c8. The read-only source assessment records50 commits and802 changed files from the pinned0.156.0 baseline; previously reviewed slices remain in the separate decisions ledger. A Git-only merge preview reports conflicts in fork workspace/navigation, session controls, shared backend tests and documentation. No candidate code was applied or executed.

The database source now adds sessions.acp_agent, with shared usage/indexing/retirement changes. The compared vault, vault-key and session-extra modules remain byte-identical at these upstream snapshots. Neither fact proves live data compatibility: app run recovery, persisted optional fields, agent transcripts, settings and rollback need generated-data review. The data review records source hashes only; no live database or key material was read. Do not advance the release pin or handoff marker from a tag/version check.

The current624516d8 candidate separately passes a clean Linux build/types/50 selected suites and six actual bundled generated-data native scenarios. It remains a0.156.0-based review candidate. Preserve its archive and installed Electron rollback while reviewing later source; source acceptance must precede matching backend/UI/native packaging and an idle handoff.

Retain the independent work-log directory-link regression when integrating upstream. Linked project folders must include the repository’s real worktrees in reports and project/run filters; caches must not outlive a request. The compared source is recorded in docs/audits/worklog-linked-projects.md.

Retain the independent waitfor total-output-budget regressions during upstream integration. Header and filename costs must not exceed --max-chars, including tiny limits and Unicode boundaries. Keep long absolute-path coverage separate from the stricter relative-path budget-sharing fixture; the runtime fix is independent of Electron/Tauri.

Retain the long-path runner regressions during shared backend updates: native Unix socket limits are measured in bytes, including UTF-8 paths. Keep legacy short sockets and named pipes compatible, and keep long-path connection records private with reconnect and cleanup checks. The original full stand-in benchmark now passes on the clean f57c1c886 candidate without shortening its scratch paths.

Retain the mixed-font PDF column regression during shared backend integration. The compared0.156.0 and fetched0.162.0 document parser snapshots are byte-identical before the correction. A generated Linux PDF combines a large title with smaller adjacent-column text on one extracted line; splitting must retain each part’s font sizes. Keep the original complete round-trip assertions and the independent mixed-size fixture. This behavior belongs to the shared document backend, so changing desktop shells does not remove the need for the correction.

Keep the SSH stand-in’s short private tmux base when integrating the test suite. Its generated home and data stay isolated, and all metrics, deadline and stop assertions remain. The compared0.156.0 and fetched0.162.0 helper slices retain the same long-socket assumption; this is a test-fixture correction, not a change to production SSH behavior. See ssh-fixture-tmux-paths.md in the audit records.

Keep terminal sockets reachable for long data-folder paths without changing the legacy short address. Retain private atomic records, restart persistence and physical-directory copy isolation; rerun the real tmux and platform checks. See [terminal path evidence](audits/terminal-long-paths.md).

Keep local experiment tmux servers separate across data folders, including long paths and a shared temporary base. Preserve the two-live-job/stop-one control and review any legacy fallback adoption separately. See [experiment socket isolation](audits/experiment-socket-isolation.md).

Temporary-file cleanup fixtures must inspect the exact files used by their own request and preserve concurrent request files. Keep the generated unrelated-file control; see [request file fixture evidence](audits/request-temporary-file-fixture.md).

Store fixtures that expect a particular app's name must select its recorded identity rather than incidental creation order. Retain the valid different-first-row control and exact duplicate-folder assertions; see [store fixture identity](audits/store-fixture-identity.md).

A fixture asserting one notification batch must supply one batch; retain separate streaming/rate-limit checks and the original line/event caps. See [notice batch fixture](audits/notice-batch-fixture.md).

Scratch browser teardown requests graceful closure on its own profile connection and confirms the process close event before deleting that profile. Keep the bounded forced-exit fallback and original scan/download assertions; see [browser teardown evidence](audits/browser-profile-teardown.md).

Local process identity must be published only after the wrapper's signal handlers and foreground shell are ready. Preserve the shared SSH wrapper default and the delayed-publication/replacement-start regression; see [local stop readiness](audits/local-stop-readiness.md).

Check normalized known-project evidence references for secrets while retaining filename, label and outside-project refusals. Do not relax detector patterns or thresholds; keep the token-shaped generated-checkout regression. See [finding evidence normalization](audits/finding-evidence-normalization.md).

The webapp manifest cache failure is reproduced with unchanged runtime by restoring valid content while preserving its modification time. Cache keys and parsing now use the same content snapshot; original manifest validation and refusal checks remain. Mac lifecycle checks pass. See audits/webapp-manifest-cache.md; clean Linux and full-repeat acceptance remain required.

Frozen source `439f96003465b49f694047162b535d9a66a32899` passes clean Linux build/types and all 754 default suites, plus all seven packaged generated-data scenarios. Twelve repository NEEDS suites remain excluded. The exact review package, source and 38 checksummed evidence artifacts are retained locally under `tauri-review-builds/final-fixes/439f9600`. Dependency audits report zero root npm vulnerabilities and zero Rust advisories/warnings across 424 dependencies. This is a tested checkpoint, not installation or complete safety clearance: reviewed current-upstream/data integration, physical OS/iPad and real-provider acceptance, native recovery and an idle handoff remain required. No original app or live data was modified.


## Repeatable package verification

After building a clean committed fork revision on macOS, run `python3 -B tauri-client/scripts/verify-macos-package.py` with Python 3.9 or newer. It checks the staged source contract, corresponding source, compiled server, complete web file set, reviewed parser pins, bundled tools, native license inventory, architecture and signature. Runtime files must stay inside their package roots. The tool launches no app, contacts no registry and changes no installation or protected data. Its checks remain active with Python optimization enabled. The manual review workflow runs it before native acceptance and artifact upload. An integrity pass leaves the separate vault, review-idle, backup and physical acceptance gates in force.


The new shared browser code now also passes Linux typechecking and all 108 affected suites on clean `a039813b`, using the prescribed `npm run check -- --base 9746daf1d5da4cc85dbc5e19d05c2c70ac2481b6 --jobs=2`. Its runtime source is identical to package `6606c78c`; the four intervening files are acceptance documentation only. The network-dependent browser self-test was excluded by the runner. This is a focused result, separate from the earlier full 804-suite run. The VM had no Mac mounts or outbound route; the original QA driver was restored and the owned VM stopped.


Fresh native dependency review passes against RustSec commit `bc59f0e1a3b483937cc168f612e1fee83e0216ec` (2026-12-24T13:07:25+01:00): 424 dependencies, zero advisories and zero warnings. The lock hash matches package `6606c78c`. The public database was downloaded and scanned locally; no dependency graph was uploaded. This does not clear the separate npm advisory lookup, which remains pending explicit permission.


## Flat file compatibility acceptance

Standalone candidate `da8f6d99` passes package integrity and all seven isolated native checks. Flat uploads use the supplied FileList bytes, without the earlier test-only items mask; directory traversal preserves nested files and empty folders. Actual saved bytes are independently checked on disk at desktop and compact sizes. Per-page file choices, Scheduled editing/history/filter persistence, pinned/parent organization, working-directory terminals, session browser, Personal Browser and incoming links also pass their generated-data scenarios. These are hidden WebKit checks; visible and physical/device/provider acceptance, approved npm metadata lookup and human recovery/backup/idle handoff remain pending. This package has not replaced the installed app. See [scoped evidence](audits/native-flat-files-da8f6d99.json).


## Complete current Linux regression

808/808 default suites, build and typecheck passed at `4ced0e26`; the twelve optional NEEDS suites remain excluded. The isolated VM driver was restored and the owned VM stopped. This replaces the earlier focused 108-suite result as current shared-code regression evidence, without extending physical/provider or live-data claims. See [evidence](audits/linux-complete-4ced0e26.json).


## Existing service and database integrations

The [workstation integration evaluation](workstation-integrations.md) records the existing GitHub, Linear, Slack and PostgreSQL paths and the decision to use established MySQL/database clients before building replacements. Client setup and live-provider acceptance remain pending. Review dynamically resolved stdio tools separately from locked application dependencies: existing catalog probe dates are not current provenance or advisory clearance, and a future MySQL catalog entry requires reviewed version selection and generated-database tests. No tools were installed or connected during this evaluation.


## Additional local browser acceptance

Two previously excluded suites now pass explicitly against generated local sites using preinstalled Linux Chromium: the browser workflow self-test (32 checks) and page-check runner (53 checks). Neither skipped for a missing browser. The default suite remains 808/808 with twelve configured optional exclusions; this supplement executes two of those, without changing the test configuration or claiming the other ten. Fresh HOME/data/profiles, loopback-only networking and read-only cgroup isolation were enforced; no packages were downloaded or Mac windows opened. The QA driver was restored and the owned VM stopped. Physical/provider and protected-data handoff gates remain pending. See [scoped evidence](audits/linux-browser-supplement-4ced0e26.json).


## Local app walkthrough acceptance

The local app walkthrough passes its workflow assertions across 16 shared React views, 21 decisions and 1,187 rendered words: app creation, automatic check state after build/save, reported-problem handling, undo and local launch. It uses a stand-in model and static view rendering, with a real generated local app lifecycle. The initial fixture quality result is retained: 36 of 39 lines passed, one path-portability line failed and two were notes. The fixture uses root-relative asset links; no warning was suppressed and a real agent correction was not proved. Remote-server deployment stayed disabled. Private folders, offline npm, loopback-only networking and read-only cgroup isolation were enforced; no packages were downloaded or Mac windows opened. Cleanup restored the driver and stopped the owned QA VM. See [scoped evidence](audits/linux-local-walk-4ced0e26.json).


## Current tracked-source safety checkpoint

The source audit now covers immutable fork source `7fff02e6`: all 7,683 tracked files (242,928,842 bytes; 6,826 text and 857 binary) were read and hashed, and every byte matched its indexed Git blob. No symlinks, submodules or unmerged entries were found. The previous 6,907-file inventory remains historical. Selected lexical API indicators produce 1,901 rows for contextual review; these are not vulnerability findings. Root and retained-desktop lockfiles contain 714 and 268 entries, with registry.npmjs.org resolved hosts and no resolved URL userinfo. Their seven and one install-script packages are inventoried, not semantically cleared by that metadata.

The existing Gitleaks 8.30.1 scanner passed synthetic positive/negative calibration and ran offline against the exact tracked snapshot and 3,344 reachable commits. Its 40 snapshot and 42 history candidates are retained with nonzero finding statuses. All 21 new snapshot and 22 new history candidates were verified as source-provenance digests; the 19 prior code/test blocks are unchanged, and all 20 prior history identities are retained. The password-request candidate with modified surrounding context remains an in-process broker unit fixture with mock children, clock and transport. No newly established credential exposure was found by this bounded review; no provider token validity was tested and no matched values were exported. Source ignore files and inline allow comments were disabled, while the tool’s default rule allowlists remained active. Archive traversal was disabled and the per-file size bound was 64 MB.

These source-only checks exclude dependency/build trees, do not prove semantic or malware safety, and do not replace current advisory clearance, lifecycle-hook source review, physical/provider checks or the recovery/backup/idle handoff. No source scripts ran in the scanner, no registry upload or package installation occurred, and no real data, profiles, Keychain or signed application changed. The QA driver was restored and the owned VM stopped. See [scoped audit evidence](audits/current-source-audit-7fff02e6.json).
