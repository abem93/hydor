# Workstation fork: safety gate and implementation plan

### Owned-browser shutdown persistence correction

The corrected shield now passes actual native normal/private blocking, allowance/reenabling, statistics reset and WebKit reload. Its remaining post-quit disk assertion exposed a separate backend lifecycle bug: the browser capability stopped watches but never closed its browser registry, and the final process-exit guard killed Chromium without running its synchronous cleanup. The generated latest tab snapshot was also absent.

Normal capability stop now closes owned browsers so their existing profile/state writers finish; the final exit guard runs synchronous cleanup and statistics flush before retaining forced process termination. The global shutdown time bound, permissions, request guards and credential storage are unchanged. Genuine IPC/Chromium regressions verify both paths before fixture cleanup, with a generated persistent cookie retained across graceful browser-process restart. Exact-package post-quit counters and normal-tab persistence still require a rebuilt candidate and complete acceptance. No real data, connections, Keychain, installed app or reviews were changed. See [shutdown evidence](owned-browser-shutdown.json).


### Development-preview blocker allowance correction

The actual native-window filtering case confirmed normal/private blocking, then exposed a shared shield defect: the UI saved a preview host with its port, while both the retained Electron blocker and owned backend accept hostname allowances. The shield now uses a dedicated hostname helper for its allowance value and lookup; address display, credential origins, task guards and blocker rules keep their existing helpers. Generated URL cases verify preview ports, subdomain/private-tenant preservation, www/trailing-dot/IDN normalization and the actual retained desktop acceptance contract.

The failed `352542f59` native case and generated saved preference are retained as before-state evidence. This source correction needs a fresh package and complete native acceptance; the last accepted nine-case package remains `c751c6f40`. Real data, Keychain, reviews and the installed app remain untouched. See [preview allowance evidence](adblock-preview-allowance.json).


### Ordinary owned-browser filtering startup connected

Opening the owned Tauri personal browser now starts its existing filtering lifecycle with the saved preferences and private backend cache. The scope remains the owned personal host: headless/shared/Electron/task contexts gain no new startup permission, and no HTTP route or native capability is added. A genuine private-IPC regression now uses ordinary `ensureBrowser` startup, with no private filter-start call; fixed-catalog synthetic responses verify actual normal/private request blocking, private counters, durable reset and idle updates. The previously missing startup fails before the change and passes afterward. A further regression confirms that opening normal/private tabs during an idle list update previously left their frame network hooks unattached. Those hooks and counters are now installed before waiting; both already-open tab sets filter their later requests once the update completes.

A new native fixture is prepared to verify actual shield allowance/reenabling, statistics reset and reload against generated local pages and a fresh synthetic catalog cache. Source-matched package acceptance for this startup change is pending; the last accepted nine-case package remains `c751c6f40`. Remaining performance/Linux/physical/provider and human recovery/backup/fresh-idle handoff gates stay open. Real data, Keychain, reviews and the installed app are untouched. See [source evidence](owned-filter-default-startup.json).


### Internal browser-page loss verified

Generated actual Chromium checks now close the exact normal and private filtering helper roots while an original feature reply is held. Each destructive case has a separate genuine backend IPC child and fresh profile. Both verify owned-process exit, stale document-capability refusal, no later filter refresh and retention of the generated persistent profile. The existing ownership guard and product code are unchanged. The first profile-reuse refusal and later assertion-wording mismatch remain recorded. This strengthens failure-path evidence for the unchanged runtime of package `c751c6f40`; it does not activate ordinary filtering or clear physical/provider/live-data handoff gates. See [root-loss evidence](owned-filter-root-loss.json).


### Current standalone package: nine isolated checks passed

Standalone package `c751c6f40` passes exact source/server/web/license/signature verification and nine generated-data scenarios: package integrity, headless HTTP, core workspace, engineering, tablet workspace, Personal Browser, file choices, Files and incoming links. The native workspace verifies Scheduled editing/history, calendar-last placement, saved Active filtering, parent/internal visibility, pinned ordering, directory-correct terminals and session browser controls. The 834-pixel tablet check retains terminal output and reattachment, resized-panel persistence and a usable browser. Git discovery, diffs, worktree isolation, stash/restore and selected commits pass without an external remote. Actual filtering statistics/reset UI and private-scope controls also pass. The archived self-contained app and evidence are recorded in [package evidence](native-storage-package.json).

These are hidden native WebKit checks with generated data, not physical-device or protected live-vault acceptance. The package is ad-hoc signed, not notarized. Ordinary filtering activation, remaining browser/performance/Linux/device/provider gates and human recovery/backup/fresh-idle handoff remain open. The installed app, real data, saved connections, Keychain and reviews were untouched; no installation or handoff occurred.


### Native filtering controls and first-launch storage checkpoint

Actual hidden native WebKit checks now cover the existing filtering shield/statistics/reset UI and real private IPC: generated persisted counts appear, reset requires the shared confirmation and is read back from disk, Settings query routes work, and captured/direct calls are denied from forwarded/shared contexts. The earlier package workspace probe stopped at an outdated bridge allowlist; it now includes the new four-action frozen filtering interface and checks its narrow scope. These preflight UI checks used packaged product source `13aaa9f70` with updated fixture code, not a claim that the current package is accepted.

A reproduced cold-start bug is also fixed: statistics reset or an initial filter-list write could create `browser` parents with nonprivate defaults, preventing the first owned browser launch. Both writers now create new directories as private (`0700`) without changing existing directories or weakening the profile validator. Genuine private-IPC checks reset before the first real Chromium launch and verify the lifecycle succeeds; cache/statistics checks cover private new parents and unchanged existing modes. A new source-matched package and complete packaged acceptance remain required. Ordinary filtering activation, remaining browser/performance/device/provider checks and human recovery/backup/idle handoff remain open. No installed app or real data changed. See [native preflight and storage evidence](native-filter-storage-preflight.json).


### Owned browser feature batching source checkpoint

The private owned-browser runtime now splits valid page features into sequential requests bounded by the existing per-kind count and encoded JSON size. Queue heads and compaction retain pending values without array-argument overflow, and rotating kind order gives classes, IDs and links a turn. Mutations arriving during a request stay queued; stopping clears the queue and prevents later sends. Existing Electron IPC remains unbatched unless a host explicitly supplies transport limits.

Generated normal/private Chromium checks deliver all 5,200 unique short features and 1,000 near-limit features while retaining the helper's 5,000-per-kind and 262,144-character message limits, with no scriptlet replay. Generated runtime checks cover 150,000-value Electron compatibility, JSON escaping, exact delivery, unsupported-value isolation, pending mutations and stop. The existing Electron handler also filters individual values of 400 or more characters. The native adapter preserves that per-value boundary while isolating these values so valid neighbors survive. This boundary is not an additional migration parity gap; the actual desktop handler and real engine are checked in the [desktop parity evidence](owned-filter-feature-parity.json). Queue saturation/fairness under sustained multi-frame load, other performance/ownership/target-loss cases, ordinary activation, current package/Linux/device/provider acceptance and human recovery/backup/idle handoff remain open. No installed app or real data changed. See [feature batching evidence](owned-filter-feature-batches.json).


### Owned filter worker recovery source checkpoint

The private owned-filter path now detects real worker replacement, restores current normal/private document observers with fresh tokens, and fences replies from older worker runs. A native monitor resumes only the fixed worker after checking its URL, type and exact browser context; it also handles a restarted private worker that reuses its inspector target. Retirement drains temporary attachments, and terminal shutdown issues no late commands. Expired feature requests retry their original values; stale replies do not close a healthy browser.

Generated native checks confirm normal/private stops and recovery without document reload or scriptlet replay, including genuine feature acknowledgements held across restart. Two further cases use the real 20-second expiry and observe fresh request sequences for the same features. Protocol checks cover foreign-context refusal, duplicate-start coalescing, retirement, terminal silence and failed-resume cleanup. These checks do not clear backlog/large-page performance, all target-loss/ownership transitions, ordinary filtering activation, current packaged/Linux/physical/provider/iPad acceptance, or human recovery/backup/fresh-idle handoff. No installed app, user data, connections, Keychain or reviews changed. See [worker recovery evidence](owned-filter-worker-recovery.json).


### Owned filtering controls source checkpoint

The owned Tauri window now connects the existing shield, page counts, statistics, reset and manual list update through four fixed operations on its private backend pipe. Requests are restricted to the owned local Browser or Settings page and current backend generation; per-page reads also require a live personal tab under user control. Shared, forwarded, foreign, agent-driven and headless contexts do not gain these controls. No HTTP route or Electron native page-view capability was added.

Generated real private-channel and Chromium checks verify normal/private counts, private timestamp/site-total zero, durable reset retaining the current page's counts, and metadata/manual refresh after closing the browser without reopening it. Explicit refresh works while blocking is off without activating page filtering, and a failed network refresh does not claim success merely because a cache remains usable. Rust tests/release compilation and the shared web/server build pass. These are source and generated-data checks: ordinary filtering activation, native-window visual acceptance, worker recovery/performance, a source-matched accepted package, current Linux/physical/provider/iPad checks and human recovery/backup/idle handoff remain open. The installed app, user data, saved connections and reviews were not changed. See [filtering control evidence](owned-filter-controls.json).


Audit date: 16 December 2026. Status: **audit incomplete; standalone Tauri candidate under verification; live handoff not performed**.

## Current checkpoint

The private owned-browser integration now connects document/list/network/statistics and the shared procedural/DOM runtime. Types and all 123 isolated browser/preparation scripts pass. Normal/private native cases verify USER styles, mutation/procedural rules, policy retirement and held genuine feature/startup acknowledgements without scriptlet replay. Ordinary activation, authenticated controls, worker/performance recovery, root-target-loss handling and current package acceptance remain open; see [owned runtime evidence](owned-page-filter-runtime.json).

The latest verified review package is `f205a9192`, based on reviewed upstream 0.162.0 at `cdbb036f9d7fc74107bf39e75a8a3acc3a1050c8`. Exact source, compiled server, web assets, strict ad-hoc signature and bundled licenses match. Seven scoped generated-data package/headless/native cases pass; see [current package acceptance](helper-host-package.json). It is archived under `~/Hydor/tauri-review-builds/upstream-0.162/helper-host-f205a919`. Subsequent shared filter calculations pass types, 117 explicit isolated browser/preparation scripts and three native runtime tests, but are not yet a new accepted package; see [calculation evidence](shared-filter-calculations.json). The Linux build/typecheck/812 default-suite result belongs to the older `bbaaa4e2` source, with twelve optional NEEDS suites excluded; see [historical Linux evidence](linux-complete-bbaaa4e2.json). It is not current-source Linux acceptance.

Reviewed fixed extension copies now work in named task profiles only after explicit default-off task consent. Running profiles unload withdrawn copies, including peers when another controller fails. Fresh browsers and private contexts remain excluded. The native task workflow, popup/Options/storage/reload/removal, Scheduled tasks, parent/pinned/filter organization, worktree terminals, session browser, file workflows and incoming links pass their scoped checks. Normal Chromium shutdown now permits profile-state writes after protocol closure; immediate security stops remain. The Linux generated cookie restart regression passes after the fix. The stale guide-search vector is regenerated.

Earlier 834×768 and 999×570 hidden-WebKit workspace checks remain separately scoped to their recorded source. They do not prove physical iPad, Stage Manager or external-display behavior. The installation-source and tracked-source reviews remain bounded evidence, not a full security clearance. The prior password-reveal timing timeout is retained without a verified timing cause; subsequent native runs passed it. No product permission, visibility or acceptance deadline was relaxed.

Installation remains gated on the remaining browser operations and visible/physical/provider checks, current dependency-advisory verification, complete human recovery import, consistent cold backup and fresh idle-review handoff. The signed Electron app, real data, connections and Keychain remain untouched. No live startup marker, install, release or handoff was performed. This is Abraham Mejia’s personal fork, independent of BulkLoads.

The private owned-browser path now connects the shared procedural/DOM runtime, exact-document feature relay, real engine and USER styles. Normal/private genuine backend cases verify mutation rules, policy stop/reenable and held native feature/install acknowledgements without scriptlet replay. Types and 123 isolated browser/preparation scripts pass. Ordinary activation, authenticated controls, performance and a current accepted package remain pending. See [owned runtime evidence](owned-page-filter-runtime.json).

## Historical candidate checkpoints

The following checkpoints retain their original source boundaries and test results. They do not replace the current checkpoint or prove current installation readiness.

The clean35a459d74 reading-workflow package passes four exact-package native scenarios: core workspace/scheduling, personal browser, media and local engineering. Mac types/93 affected suites and Linux build/types/93 affected suites passed at8f4ee71f; the only later change scopes a translation-dialog fixture assertion. Source/assets/signature/244 notices match. The initial exact-package personal run timed out opening Reading menu before an action request; an unchanged diagnostic and clean rerun pass. This intermittent readiness is unresolved, not a verified production fix. The archive preserves both outcomes, the earlier quote geometry failure/control and the actual hidden-WebKit column correction. Full777/777 remains the e76b4712 baseline. See docs/audits/streamed-reading-acceptance.json. No install, live-data handoff or release promotion occurred.

The supplementary ab7471d4c review build adds streamed audio/video controls. All85 affected suites/types pass on Mac and Linux; Linux build, four packaged native scenarios and exact source/signature/assets/notices checks pass. Its20-artifact archive is retained. The complete777-suite baseline below belongs to e76b4712b. No live handoff or release promotion occurred.

The current0.162 integration is not promoted: clean e76b4712b passes Linux build/types and777/777 default suites,11 corrected-batch checks,9 generated packaged checks and exact source/signature/license verification. The18 phone-card pictures and six guide pictures were inspected. Its exact review package and65 checksummed artifacts are archived separately; the earlier771/777 result and all six failures remain historical evidence. Wider source-security, physical/provider/iPad and complete human recovery/idle handoff gates remain open. This is Abraham Mejia’s personal fork of the original Hydor work.

This is Abraham Mejia’s personal `abem93/hydor` fork of `algoprog/hydor`, maintained independently of BulkLoads. The BulkLoads production-read-only restriction remains a safety boundary for any external QA; its issue and reviewer workflow does not define this fork’s release process.

Frozen source `439f96003465b49f694047162b535d9a66a32899` passes clean Linux build/types and all754 default suites. The12 repository NEEDS suites remain excluded. All7 packaged generated-data scenarios pass, covering private sign-in, provider protocols, per-session worktree terminals and browsers, Scheduled tasks, calendar ordering, filter persistence, parent/internal/pinned organization and compact WebKit layouts. These fixtures do not establish real-provider, physical permission, iPad or external-monitor acceptance.

Static package verification matches14 critical runtime hashes,7255 corresponding source files,600 web assets,36 tool files and244 native license entries with no missing notice text. The exact ARM64 ad-hoc-signed review package and38 checksummed artifacts are preserved under `/Users/abrahammejia/Hydor/tauri-review-builds/final-fixes/439f9600`. It is not notarized or installation-ready. The release-check ledger retains every earlier failure and its resolution evidence rather than rewriting old results.

Installed Electron was last observed at0.162.0, beyond the published tested fork0.156.0. The separate feature branch now stages the pinned0.162.0 source candidate for verification. The immutable upstream assessment records50 commits/802 files and an added sessions.acp_agent column. A generated schema-only probe verifies additive migration and column retention after an older open; it does not verify usage indexing, transcripts, run recovery or full data compatibility. Review and integrate the shared changes before live handoff. Preserve Electron, existing reviews/data/connections and all archives; require complete human recovery import, an idle handoff and consistent backups.

Fresh root npm audit reports0 vulnerabilities; fresh Rust audit reports0 vulnerabilities/warnings across424 dependencies. These are dependency results, not a manual security clearance of every source file. Legacy Electron tooling is retained separately and is not included in the Tauri runtime. The historical dependency findings below remain historical evidence.

## Dependency refresh ·22December2026

Fresh read-only audits report seven high affected packages in each of the root and retained Electron tooling graphs. Earlier zero-root/eight-moderate results below are historical, not current clearance. The shared HTML/email parser dependency paths are verified and remediation/compatibility validation is in progress; see parser-dependency-refresh-2026-12-22.md. The clean e82815cc iframe milestone passed macOS workspace/Personal Browser/Quick Ask/compact tests, with source/signature proofs retained externally; it is not promoted or install-ready.

## Dependency checkpoint · 17 December 2026

The refreshed root npm audit reports zero advisories (`npm-root-2026-12-17.json`). Legacy desktop build tooling decreased from eleven to eight moderate audit entries after scoped, pinned ASAR/universal/minimatch/glob updates (`npm-desktop-after-2026-12-17.json`). Clean installation and generated packaging compatibility tests passed; no Electron app or fixture executable was launched. This does not complete the repository safety audit.

The eight remaining entries propagate one glob advisory through the Windows installer's temp/rimraf dependency. The reviewed cleanup callers pass retry options and glob defaults without an ignore option, so the advisory's ignore-pattern precondition is absent in that reviewed path. The old library remains in the retained tooling graph; do not report zero desktop advisories or waive unreviewed callers. Native license, supply-chain/static review and the other release gates remain open. See the current checkpoint for exact logs, lock hashes and acceptance scope.

## Fork policy

Keep `origin` (`abem93/hydor`) and `upstream` (`algoprog/hydor`). Preserve upstream history,
AGPL-3.0-only licensing, copyright notices and bundled third-party licenses. Retain the existing
Electron distribution until the replacement passes its parity matrix. Keep host service changes,
Tauri shell changes and frontend improvements separate so upstream updates remain reviewable.
Never merge a PR automatically. Test upstream updates on an integration branch before a human merge.
Source distribution and network-use license obligations must be addressed before distribution.

## Initial audit evidence and limits

The clean starting checkout contains 6,907 tracked files. Inventory covered tracked paths and both
lockfiles; this is not a completed manual security review of every file. No tracked symlinks or
files named `.env`, `auth.json`, `id_rsa`, `id_ed25519`, or ending in `.pem`, `.key`, `.p12`
were found. This filename check does not prove absence of embedded secrets.

The root lockfile contains 714 package entries and desktop contains 284. All recorded resolved
package URLs use the npm registry. Root lifecycle-script packages include better-sqlite3,
cbor-extract, esbuild, fsevents, node-pty, protobufjs and zeromq; desktop marks electron-winstaller.
Their downloaded artifacts and lifecycle scripts have not been reviewed or executed.

The root npm advisory query reports 10 affected dependencies: one critical, five high, three
moderate and one low. See `npm-root-2026-12-16.json` for exact paths, ranges and advisory URLs.
The critical finding concerns network-exposed Vite development servers. Reachability and
deployment-specific impact remain unverified. Do not expose a development server while resolving it.
Do not run `npm audit fix --force`; evaluate compatible updates and verify changed dependency paths.

Static inspection confirms loopback binding by default (`server/config.ts`), scrypt password hashing
and timing-safe comparison (`server/auth.ts`), HTTP-only strict cookies, API authentication and
write/WebSocket origin checks (`server/index.ts`). This establishes existing controls, not their
completeness. Public routes, bearer/internal bypasses, proxy trust, file access, process execution,
agent approvals, plugins and desktop IPC still require targeted review and tests.

No application code, agent, dependency lifecycle script or installation has been run during this
initial inspection. Rust/Cargo and tmux were not found on PATH; Node is v24.17.0. Xcodebuild exists,
but SDK availability is unverified. No existing user database or agent configuration was opened.

## Reuse map

| Requirement | Existing foundation | Remaining work |
| --- | --- | --- |
| Independent backend | `npm start`, Fastify, SQLite, `server/service.ts`, CLI | Prove lifecycle independence and Mac service operation |
| Shared frontend | React/Vite web client | WebKit compatibility and explicit native capability boundaries |
| Remote iPad | `server/phone`, push, responsive web, Tailscale origins | Real iPad PWA, reconnect, notification and Stage Manager validation |
| Engineering | git, worktrees, pullrequests, terminals, preview modules | Inventory UI gaps before adding replacements |
| Session hierarchy | subagents, children, sidebar, projects | Verify collapse, ordering and status semantics across devices |
| Integrations | catalog entries for GitHub, Linear, Slack and Postgres | [Source/tool evaluation recorded](../workstation-integrations.md); selected client setup and least-privilege live acceptance remain pending |

Module presence is verified; end-to-end behavior and feature completeness are not yet verified.
Electron supplies a large browser/native bridge including Chromium automation, passwords,
notifications, file paths and automatic sign-in. WKWebView is not a drop-in replacement for it.

## Milestones and gates

Each milestone requires a recorded passing check before the next starts. Estimates are engineering
budgets, not elapsed-time promises; findings may change scope.

| Phase | Changes and dependencies | Acceptance and proof | Main risks / budget |
| --- | --- | --- | --- |
| 0. Safety | Finish tracked-file classification, secret and static review, both dependency audits; remediate verified risks in an isolated branch | Reviewed findings ledger; no unexplained critical/high reachable findings; lifecycle scripts reviewed; baseline checks pass | Supply chain and powerful local tools; 2–5 days |
| 1. Headless host | Reuse Node entry point; verify configuration, shutdown and reconnect; add explicit Mac service lifecycle only if missing | Scratch server serves web/API without Electron; authenticated requests pass and unauthenticated writes fail; UI disconnect leaves backend alive; Linux checks pass | Accidental autostart/data reuse; 1–3 days |
| 2. Tauri 2 Mac | Package the shared frontend with an owned Node backend and runtime; private desktop sign-in; validate scratch lifecycle before the live handoff | Self-contained Apple Silicon app builds and launches without Electron resources; automatic sign-in, streaming and reconnect work; closing hides the app while its backend continues; explicit quit stops only owned processes; remote content receives no privileged IPC | WKWebView origins/cookies/CSP, packaging, signing and updates; 3–7 days |
| 3. Agent parity | Test existing adapters and approvals; implement required native bridges with narrow capabilities | Start, stream, stop, resume, approve/deny, attachment, terminal and preview matrix passes in web and shell; approval boundaries preserved | Chromium-only browser features need explicit adapter/fallback decisions; 3–7 days |
| 4. iPad | Responsive panels, touch/pointer/keyboard and reconnect refinements | Real iPad Safari/PWA and external monitor tests at narrow and desktop widths; keyboard navigation, session persistence, Tailscale HTTPS and opt-in notifications pass | iPad background suspension and notification constraints; 3–6 days |
| 5–6. Organization and Git | Improve hierarchy/status and existing Git UI; validate existing integrations first | Parent/subagent collapse and running/completed/blocked states persist; branch/worktree/diff/PR workflows pass in scratch repositories | Status races, destructive Git actions and integration permissions; 4–8 days |

Keep Node and SQLite in the host, never WKWebView. Tauri is the complete managed app, not a client attached to Electron. Reuse the reviewed private desktop authentication channel; never put its token or vault key in web JavaScript. Keep a separately launchable headless Node entry point for Linux and service use.
Do not replace remote desktop protocols. Jump Desktop and ThinLinc remain external fallbacks.

## Validation and rollout

Build only in an isolated worktree under the configured Codex worktree root and attach it to the chat.
Use `scripts/verify-env` with separate HOME, DATA_DIR, CLAUDE_CONFIG_DIR and CODEX_HOME, its environment
allowlist, development mode and `CUDA_VISIBLE_DEVICES` empty. Never copy production sessions or account
credentials. Stop scratch processes after each check. Production `v2.bulkloads.com` remains read-only.

Run `npm run check` after changes and prescribed broader milestone checks. Add meaningful regression
tests for behavior, with before/after evidence. Update guide translations, feature documentation,
catalog/vectors and screenshots when the relevant user-visible features change. Use Dia for interactive
browser validation; physical iPad and external-display evidence is required before calling phase 4 done.
Keep Electron as a rollback option until parity and packaging are proven; never migrate the user's
database as part of a shell smoke test.

## Priority patch: Hide scheduled runs in Active

Requested on 16 December 2026; implemented and verified in the separate Tauri scratch package. Final live handoff is pending. Include in the session-organization
milestone, with a separately reviewable patch for the installed Mac release.

1. Identify the installed Hydor version, actual backend root and web assets served to the desktop
   app. Match its source release; do not deploy this migration branch over a different release.
2. Add **Hide scheduled runs in Active** to the sidebar filter menu, enabled by default, with a
   persisted browser/device preference. A scheduled run has a nonempty `extra.automations.task`.
   Apply the exclusion only to Active. Preserve project/date grouping, including PR reviews under
   **BulkLoads QA**, and keep manual sessions eligible for Active.
3. Update the matching release's required documentation, translations, device settings and search
   metadata as applicable. Verify filtering and persistence with isolated fixtures before deployment.
4. Back up the actual served web assets with a checksum manifest and explicit restore instructions.
   Install only the verified matching web build outside the signed macOS bundle, without restarting
   agents, the backend or ongoing reviews. If the app serves only signed-bundle assets, stop and
   design a supported external asset path before installation.
5. Verify in the live client: switch appears; a scheduled review is absent from Active and present
   under BulkLoads QA; a manual session remains in Active; the choice survives reload. Do not create
   test sessions or mutate review state in the live installation. Record rollback commands and explain
   that an upstream update may replace external patched assets; retain a small source patch to reapply.

Acceptance requires all five live checks plus a verified backup and restore path. Live validation must
not alter production BulkLoads data or interrupt existing reviews. The earlier broad safety audit and
Tauri milestones remain outstanding; this request does not mark those gates complete.

### Dedicated Scheduled section

Extend the priority patch with a permanent **Scheduled** sidebar entry, using the attached screenshots
as visual references only. Reuse Hydor's existing scheduled-task management, forms and run history
currently reached through Settings → Scheduled tasks, rather than building another scheduler.

- Show all tasks, grouped by active, paused and completed state, with task name, schedule and next run.
- Open task details to view and edit its name, instructions, schedule and existing supported options.
- Show run history with status and links into the corresponding sessions; preserve existing session
  permissions and allow returning to the task from its history.
- Keep this section accessible regardless of the **Hide scheduled runs in Active** preference. Keep
  scheduled sessions in their normal project/date groups, including **BulkLoads QA**.
- Verify list completeness, saved edits and task-to-session navigation in scratch data, then verify
  existing tasks read-only in the live installation. Do not run, pause, delete or edit real schedules
  merely to validate the interface. Match the installed release and preserve the web backup/rollback gate.

The Scheduled tasks shortcut, editing and run-history navigation are implemented and verified in the separate Tauri scratch package. Final live handoff remains pending. Keep the existing Settings entry and upstream links intact.

## Historical client direction: reuse the installed server (superseded)

This earlier client-only direction is superseded by the standalone managed-backend checkpoint below. Preserve the current server until an idle, verified handoff. The earlier direction was:

Keep the existing Hydor backend at http://127.0.0.1:8790 running. The separate client must use its
existing sessions, tasks, accounts and connection state. Do not start a second backend against the
same data directory, copy the database or vault, request a recovery key, or quit the signed app as
part of the client rollout. Reusing the backend is now preferred over the previously proposed
idle-time backend handoff.

A Tauri window that opens port 8790 directly receives the stock frontend, so that alone does not
activate the Scheduled tasks shortcut. A patched external frontend requires a narrowly scoped local
frontend gateway or backend-supported asset override. Any gateway must preserve authentication,
validate incoming origins before forwarding writes/WebSockets, bind only to loopback, and expose no
privileged desktop IPC. Use normal browser sign-in; never transfer privileged desktop cookies.

Validate the separate client with scratch services first, then use existing live tasks read-only to
verify navigation. Keep the signed Electron app running while its backend owns the live state and
any Keychain-dependent services. Quitting a separate thin client must not stop that server. Rollback
is closing the separate client/gateway and returning to the original app; no database restore.

The reported seven paused task records, two Claude agents, memory preview and Keychain behavior are
user-supplied context, not independently verified by this chat. Do not change task states, import
memory notes or unlock a vault merely to validate the shortcut. Tauri code and toolchain availability
must be checked before claiming a working Tauri application.

## Parent tasks versus internal helpers

- Separately tracked tasks the user asks a parent to create appear nested under that parent.
- Internal support work, including Codex adversarial reviews, stays accessible in the parent conversation and Subagents tray without a separate sidebar task row.
- Use recorded sidebar_role intent when starting new child work. Do not infer intent from titles or agent names. Keep legacy unclassified children grouped and never promote a child to a root row when its parent is filtered out.
- Preserve existing child messaging, approval boundaries, spending caps, and native subagent read-only restrictions.
- Verify explicit task, internal review, native helper, missing parent and filtered parent cases in tests and native Tauri before marking parity complete.

## Standalone candidate checkpoint · 16 December 2026

The actual macOS bundle contains its own verified Node 22, tmux, server, web assets, production dependencies and corresponding modified source. Native scratch proof `/private/tmp/hydor-native-workspace-9GfBhZ/proof.json` passed terminal input in an actual Git worktree whose repository cwd differs, second-session isolation, reattachment after reload, per-session browser controls, scheduled filtering/persistence, schedule editing/history, parent/internal visibility and Pinned above Active. This does not verify the live vault or all Electron features.

Normal owned-backend startup is implemented behind a private release-matched completed-handoff marker; no marker was created on this Mac. Native vault preflight refuses missing/older keys, and port/host-lock refusal leaves the current owner untouched. Separate Tauri startup ownership and own-app CLI routing passed scratch tests. Native hide/reopen and keep-awake handling are implemented; the inhibitor lifecycle uses disposable-process tests. Remaining native bridge, agent, release and live-handoff gates are listed in `tauri-client/PARITY.md`.

Pinned sessions always precede Active, and their child task trees stay with the pinned parent. User-requested separately tracked children remain nested; internal review helpers never become standalone sidebar tasks. The Signed Electron app is retained as rollback, and removal is a human action after final Tauri acceptance.

## Fork update durability · 17 December 2026

Installed asset patches were overwritten by an Electron update. Keep customizations in reviewed fork source and release artifacts, never as the release mechanism. Added a pinned source/update policy, read-only candidate assessment, guarded upstream Electron workflow and manual Tauri review-artifact workflow. Public 0.159.0 comparison:32 commits/675 files, all dispositions pending; no candidate changes applied. Applicability/reproduction/dependencies, regression proof, license review, source provenance and idle rollback handoff are mandatory. Automatic fork updates remain pending; see docs/fork-updates.md.


## Canonical session-awareness fixtures and update durability status

Session-awareness before `/tmp/hydor-node22-7utmdxqn/run.log` used lexical /tmp roots while Git wrote canonical /private/tmp worktree metadata. Generated fixture roots now use real paths; existing runtime memory scope keys and policy are unchanged. Existing tests/types pass `/tmp/hydor-node22-9pfuw0m5/run.log`. Original release ledger640/673 passed,33unresolved. Paper-route rerun `/tmp/hydor-node22-rqqpyo7z/run.log` passed; prior cause remains unverified and its original failure is not waived.

Fork update safeguards are implemented locally: dedicated app identity, manual reviewed-source channel, stock updater refusal for GUI and headless backend, separate guarded CI candidate build and pinned source provenance. Only the independently reproduced Codex turn-event slice has been backported from the0.159candidate; no wholesale source-baseline advance. Full license texts are recorded for244native packages; broader obligations, full audit, unresolved tests, platform/device acceptance and protected-vault idle handoff remain open. Source changes are still local and need atomic reviewed fork commits before any distribution. No remote workflow, artifact publication, installation or real data handoff occurred.


## Portable cloud bundle and macOS adopted-task parity

Cloud before `/tmp/hydor-node22-olywl9sl/run.log`: no return payload. Generated standalone Git/base64 probe confirmed macOS accepts standard input but rejects the positional bundle filename. The remote bundle encoder now reads standard input, preserving the Linux command’s content. The fixture root uses canonical paths and its assertion exposes the existing failure reason. All19cloud cases pass `/tmp/hydor-node22-wnjlir1_/run.log`; fake provider only, no cloud resources or real credentials. Plugin fixture canonicalization also passed all16cases in that log. Local machine-back tunnel passed `/tmp/hydor-node22-7_v388hd/run.log`, but the prior failure cause remains unverified; not waived.

Jobs before `/tmp/hydor-node22-wh5wwlep/run.log`:37/38 passed; adopted Claude task appears twice on Mac because stdout discovery only used Linux /proc. Added bounded, stdout-only /usr/sbin/lsof lookup on macOS with NUL fields, one regular file, task-path validation and canonical path; invalid PIDs return no result. Linux discovery retained; ownership, log boundaries and approvals unchanged. All38cases/types, including non-task stdout refusal, pass `/tmp/hydor-node22-htiw51s5/run.log`. All8Jobs guides, examples, README/features/development and CPU vectors updated (`/tmp/hydor-node22-y_rpx8xy/run.log`). Guide/search/Jobs/cloud/license checks pass `/tmp/hydor-node22-rr3swkjy/run.log`. No UI layout changed, so existing screenshots remain accurate.

Original release ledger643/673 passed,30unresolved, including unexplained paper-route/tunnel reruns. The last shared build `/tmp/hydor-node22-uiraaxjc/run.log` includes the cloud fix but predates the later Jobs runtime change and guides. Refresh shared build and candidate before packaged acceptance. Full audit/parity, stable release signing, actual hardware/iPad, vault recovery and idle handoff remain open. Installed app, data, connections and reviews untouched.


## Web-app compatibility fixes and paused checker investigation

Accepted fixes: macOS source export omits the unsupported GNU-only tar flag while keeping NUL separators and literal ./ prefixes. New generated source regression before `/tmp/hydor-node22-xslxtlo_/run.log` failed unsupported flag (its optional-data type error was corrected too); after `/tmp/hydor-node22-39tya7nv/run.log` passes literal option-like, spaced, newline filenames and extras through actual system tar. Simple download route also passes in that log. Flows resolve physical folder paths before ancestry checks; prior alias move produced500/EINVAL (`/tmp/hydor-node22-u2m5dupg/run.log`), after passes409refusal and no-half-state assertions in the same passing log. All8app guides/examples, README/features/development and CPU vectors synchronized.

Host/contract fixtures account only for SHLVL and __CF_USER_TEXT_ENCODING added by macOS at exec, retaining exact other environment names, cookie/key isolation and credential canaries. Both suites pass `/tmp/hydor-node22-x_w1c4ov/run.log`. The key suite originally enumerated /proc on Mac; its Mac branch now lists only PID/parent metadata globally and reads command lines for its own fixture app tree alone, using the existing portable processInfo. Key hashing, per-place/test/live-key restrictions and log masking remain tested. Passed `/tmp/hydor-node22-irfcdyao/run.log`; no real keys or system services used.

Contract-check alternate HOST/socket inspection remains open. An IPv6 probe experiment passed the new HOST/BIND scenario but subsequent complete verification still failed its everywhere-bind check. Per the three-attempt rule, paused: the doubtful assumption is that the existing socket-inspection code handles macOS/IPv6 correctly. Removed the unaccepted runtime probe, two test regex changes, generated checker change and related guide claims. No system network aliases were configured. The original checker remains unchanged and failed; not waived.

Original release ledger648/673 passed,25unresolved. Latest installed app read-only version remains0.156.0; deep/strict codesign passed. Last review package `/tmp/hydor-node22-11k6i377/run.log`, sourceSHA712b0dccc3cba41fbe197a1010c5fe18eeddeeb8548c007b01209111752541ff, passed seven critical hashes and244native records with0missingtexts, plus native workspace `/tmp/hydor-node22-8qtd_oiz/run.log`. That package predates the later web-app fixes; refresh shared build and package before accepting them in a candidate. All current work remains local; no install, publication, real vault access/data copy, app stop or review handoff.

Native recovery controls checkpoint: the Tauri candidate now has separate owned-window vault storage/recovery commands, bounded generation-bound private IPC, new-only private recovery files and native confirmation for key/storage changes. A packaged generated-data UI scenario passed; complete retained-ring recovery was independently reproduced and fixed with fake stores, preserving older encrypted values. All eight guides and dark/light illustrations are updated. The expanded two-key packaged scenario and the exact final clean bundle must still be accepted. Real Keychain/dialog behavior, complete live recovery preparation and idle handoff remain unverified. The legacy CLI recovery path is a separate outstanding retained-key audit item; this checkpoint does not clear that path or the full release ledger.

Password-form transport checkpoint: the canonical Electron DOM detector now acknowledges successful fills without changing its Electron behavior. A private isolated-world adapter forwards bounded form metadata only; submission/password/username capture is not forwarded. The owned-CDP driver restricts installation and calls to a supplied ownership predicate, filters form state to the exact top-level origin, targets system-unique execution contexts, and refuses replacement documents rather than retrying there. Generated real-Chromium tests cover login/signup, native input/change events, no automatic submission, isolated-world visibility, stale documents and owner refusal. This is an internal foundation: it is not yet wired into personal-tab lifecycle or native password commands, does not enable the frontend password bridge, and does not clear Personal Browser parity. OOP frames, lifecycle wiring, pending-save questions, suggestions and passkeys remain open.

Owned personal-browser password lifecycle milestone: Tauri personal tabs install the canonical detector before debugger resume; private/agent tabs receive no detector. New-tab callers wait for setup, failed setup closes the unadopted tab, and password contexts are discarded on sleep/close and rebuilt on wake. Cross-site and nested out-of-process frames are initialized before resume and checked against the exact top-level origin. A real regression exposed the first scan occurring before iframe layout; the shared preload now observes layout and resizing as well as DOM changes. Generated real-Chromium proofs cover same-origin nested filling, an untouched foreign-origin frame, navigation, ownership refusal, sleep and a fresh-target wake. Generated executable/CDP proofs separately cover actual coordinator ordering, private/agent exclusion and failed setup cleanup. The preload is now a required tenth checksummed runtime resource. Full native password tab/fill commands, pending saves, suggestions, passkeys and frontend Personal Browser acceptance remain open; this does not enable the partial password UI or clear the release gate. The real Tauri browser sleep command/history path still needs its own parity work; the lifecycle proof exercises Tab wake/cleanup with a generated fresh target.

Failure-path review also reproduced last-tab replacement being notified for an unadopted failed tab. Cleanup now notifies only adopted tabs, closes the new physical target on a failed wake, and reports a closed wake as failure. Generated coordinator tests verify no replacement notification and exactly one physical-target close.

Startup acceptance now includes a real Chromium target confirmed paused for the debugger: password setup completes before resume, then the generated form fills. Coordinator fixtures also close an unadopted tab when its owner exits during resume. Separate fixes make quiz progress tests observe actual change notifications and stop delayed/in-flight record vector writes after database closure. The broader apps flow suite still has its previously recorded macOS/bubblewrap and agent-stand-in failures; it is not cleared by these focused tests.

Private personal-tab password command milestone: native tab/fill actions now use fixed, bounded broker operations and private server handlers. Only a live, owned, nonprivate personal Tauri tab driven by the user is eligible; Electron and agent tabs are refused. A saved origin is checked without opening encrypted values, and filling requires the same HTTPS origin or the same loopback HTTP origin (including port). The password stays inside the backend-to-owned-CDP path; replies contain tab metadata or a fill count only, and used-at changes only after a confirmed fill. Every frame's document is captured before the first asynchronous fill, so replacement documents are not added midway through an action. Generated real-Chromium and real-child-IPC tests use the normal personal-browser registry and launcher, with a discovered test-only wrapper adding mock-Keychain flags; no production launch policy or desktop gate is weakened. Native field/reply validators and packaged absence/foreign-context refusal are checked separately. Full frontend passwords and Personal Browser bridges remain gated. Positive packaged personal-tab filling still needs the real Personal Browser startup/view capability; pending-save questions, suggestions, passkeys and the rest of the browser operations remain open.

Shared per-tab live-view milestone: the existing CDP/WebSocket picture path now supports independent viewer leases and input targets for each logical tab. Legacy viewers still follow the active tab and receive only active-tab frame messages; inactive pane pictures use a separate tab-frame event. Per-tab state combines requested picture sizes, stops/reclaims leases independently, fences old capture callbacks and expires inactive viewers after 45 seconds. Input checks user control and membership in the selected browser before and during each batch; typed-field privacy bookkeeping completes before the request returns. React caches pictures by browser/tab, filters pointer events by tab, clears closed/sleeping pictures, hides mismatched old pictures immediately and drops unsent input when a view changes. This is a prerequisite for the owned Personal Browser startup/view path, which remains gated: no fake DesktopBrowserBridge methods or new remote desktop protocol are introduced. Actual two-tab Chromium tests and pure lease/cache tests cover the behavior; packaged WebKit QA now asserts every input batch names the pictured logical tab. Full Personal Browser operations, positive packaged personal-password fill and all other replacement gates remain open.

Owned-tab lifecycle prerequisite: replace unsupported Electron sleep/wake commands with standard Chromium freezing for the Tauri personal engine, preserve live document/history/typed privacy without replay, and load saved blank tabs once. Verify real freeze/resume and POST non-replay plus concurrent/uncertain failures. Full browser entry, automatic eligibility facts, native credential UI integration and remaining release gates stay open.

Personal Browser entry milestone: the owned native supervisor advertises standard Chromium streaming to the trusted local root UI, never headless/shared/forwarded contexts. Validate actual native entry, real pixels, scoped fit/find, private native form fill and reload on generated data. Full browser/password bridge, suggestions/passkeys/extensions, native tools, automatic sleeping facts and all broader release/handoff gates remain open. Hidden-window fixture watches prove rendering, not visible-window heartbeat or layout acceptance.

Password UI milestone: connect the existing React password chip and question bar through real private native actions, add bounded captured-sign-in memory and explicit save/dismiss/never, canonical worker-isolated generation and document fencing, and route streamed browser shortcuts. Verify actual packaged UI, encrypted rows, no automatic saves or HTTP passwords and failed/foreign context guards. Complete physical authenticator, OS dialog/clipboard and other broader parity/handoff acceptance remain open.

### Owned browser page exports

The shared Browser menu now uses supervised Chromium for visible/whole-page PNG and PDF exports. The authenticated user-only route accepts a target and fixed export kind, never a destination path; it fences tab ownership/document changes, serializes capture with pane sizing, bounds dimensions/bytes/deadlines, closes PDF streams on failures and exclusively writes mode-0600 files in Downloads. Private exports are explicit files without history entries; screenshots truthfully report `copied: false`. Generated unit and packaged native UI acceptance cover these operations. Full Electron parity, physical clipboard/printing and installation remain open; no live application or data handoff has occurred.

Export acceptance passed in the rebuilt ad-hoc native preview: actual WebKit menu actions produced two valid PNG files (distinct viewport/full-page heights) and a valid streamed PDF under generated HOME/Downloads, mode 0600, without clipboard use; foreign target and non-native host refusals passed. Personal browser proof: `/tmp/hydor-node22-hx1nfxgy/run.log`. The same fixture retained all password/save/generator and scope checks and confirmed port 8790 unchanged. Change-wide check: `/tmp/hydor-node22-qjcz9cxn/run.log` (types +13 selected suites). This is local preview acceptance, not installation/signing/physical OS clearance.

### Supervised personal browser layout zoom

Implemented menu/keyboard zoom using standard Chromium device metrics: CSS pane dimensions divide by the factor while DPR multiplies by it, preserving physical output, true layout reflow and scoped input. No page CSS rewrite or pinch simulation. Per-site choices live in the owned Chromium instance; private choices are isolated and cleared on last private close. Saved defaults, resets, navigation and pane resize use the serialized metrics path. Agent/native Electron viewport inheritance remains unchanged. Types and53selected suites passed (`/tmp/hydor-node22-gnvms13q/run.log`), including actual Chromium reflow/DPR/physical-raster/input and resize/default reset regressions; native WebKit menu/keyboard acceptance on the rebuilt preview is next. Browser restart intentionally starts site choices from the saved default; physical printing/audio/passkeys and full parity remain open.

The rebuilt preview passed native WebKit zoom acceptance (`/tmp/hydor-node22-o6ys3k_9/run.log`, `/private/tmp/hydor-native-personal-uqpLDG/proof.json`): real menu/⌘+/⌘0, site-sharing, pane resize, saved default/reset, private isolation and last-private-close reset. All prior PNG/PDF, password chip/manual save/dismiss/Never/generator, find and reload/scope checks passed in the same run; port 8790 and generated key stayed unchanged. Guide/search checks and CPU vectors passed before that build. This remains a preview; visible-window/split-pane focus acceptance, OS media/printing/audio, physical passkeys, distribution signing and the full parity matrix remain open.

### Streamed split focus

Reproduced in the packaged native preview: the right pane received real DOM focus while the active tab stayed left (`/tmp/hydor-node22-q6rqfi84/run.log`, generated before-state fixture). Split pages now select on focus using a bounded latest-target selector; normal headers share that selector, native Electron focus remains unchanged, foreign/agent panes are excluded and unmount discards pending changes. Immediate find shortcuts carry their originating pane so a delayed selection cannot search the other page. Types and frontend tests passed (`/tmp/hydor-node22-ixra7k2a/run.log`); rebuilt native focus/address/find/rapid-switch acceptance is next. All eight guides updated.

Native split acceptance now passes end to end (`/tmp/hydor-node22-fkk7uv7o/run.log`, `/private/tmp/hydor-native-personal-rZMQaF/proof.json`): actual context-menu split, right-page DOM focus, immediate Bravo-only find, selected-tab/address-bar update, rapid left/right/left selection and split closure. Prior zoom/private/default, PNG/PDF, password/save/dismiss/Never/generator and reload/scope checks passed in the same run. The first after-run reached all split assertions but then clicked a detached image in the fixture; selecting the current image fixed that test reference. Full changed checks `/tmp/hydor-node22-ax6kuw11/run.log` and final frontend/type checks `/tmp/hydor-node22-721wzjne/run.log` passed. No installed app, real data, Keychain or reviews changed. Final clean-commit packaging/provenance remains separate from this acceptance result.

### Linux code-step memory limit

A fresh no-host-mount Debian ARM64 VM with strict bubblewrap reproduced the shared Python cap bug without allocating memory. The old `2 << 30` becomes -2147483648; the kernel reports 18446744071562067968 bytes. The actual sandboxed Python regression failed before the fix (`/tmp/hydor-linux-validation-3f2ylccu/memory-before.log`) and passed with the positive 2 GiB value (`memory-after.log`, guest `/tmp/hydor-linux-proof-1hnz_p72/run.log`). macOS still refuses unsupported code execution and its types/code checks pass (`/tmp/hydor-node22-1edtut1m/run.log`). The inspected immutable upstream 0.159.0 snapshot retains the bug; keep this independent fork fix. No VM is added to the app and no sandbox is weakened. Remaining Linux suites are being validated separately.

Environment isolation correction: project commands no longer inherit server-only DATA_DIR, HYDOR_APPS_DIR, HOST or PORT. Agent profile and intentional CLI backend routing variables are retained. The cold regression failed before the change and passed afterwards on macOS; Linux goals/checks also passed. The selected macOS types and six suites passed (/tmp/hydor-node22-qorgx3uv/run.log). Linux original twenty-suite investigation passed seventeen unchanged suites plus the three corrected failures; fixtures now pin their own calendar date, use platform-specific drag modifiers, avoid a bc dependency and keep editor clipboard assertions in RAM. These are platform-qualified results, not full physical OS acceptance or permission to hand off live data.

Standalone Tauri candidate builds discard previous hashed web chunks before compiling the current UI. Ordinary upstream development builds still retain old chunks for open tabs. A failed source build preserves the previously staged candidate runtime and notices. The build flag is confined to the compiler child and does not change the caller or runtime environment.

Candidate asset regression: a real Vite fixture reproduced accumulation before the scoped compiler flag (/tmp/hydor-node22-uxcjhean/run.log). Types, actual Vite ordinary/fresh modes, staging failure preservation and guide/search checks passed after it (/tmp/hydor-node22-2l_7fr_y/run.log). The earlier expanded macOS check remains failed: experiments82/96, fourteen failures involving night scheduling, stopping, remote fixture output and a formatted time; retained at /tmp/h55b8bd/hydor-check/20261218-074059-40495.log. Eight other selected suites and types passed. Do not report the full macOS gate green from the Linux result.

On macOS, a saved process number alone does not identify a running experiment. Hydor checks that process’s command against the run before treating it as alive or sending stop signals; unavailable process metadata does not authorize a signal.

If you stop a run while it is still starting, Hydor waits up to five seconds for that attempt’s process identity. A later attempt is left alone. If the identity is still unavailable, it asks you to try stopping again. That timeout restores the Stop control rather than leaving it disabled. Stop escalation and private tmux cleanup are fenced by the start marker as well as the PID, so callbacks from an earlier attempt cannot affect a replacement. Existing runs without the new marker retain their known-PID path.

A plain SSH host still needs Bash. If it has no tmux, Hydor uses setsid when that command is available; otherwise Bash job control and nohup keep the run in its own process group. Hosts without setsid can therefore start, stop and resume these runs too.

Backend parity checkpoint5d7b8e56: macOS types plus19affected suites passed (/tmp/hydor-node22-9j3poxbf/run.log), and Linux types plus7affected suites passed (/tmp/hydor-linux-validation-3f2ylccu/startup-final-check-full.log). Exact-source/signed native workspace, owned browser, compact layout, generated Claude/Codex approval/deny/stream/stop/continue/reload and local Git engineering proofs all passed on that candidate. A newly reproduced timeout-state regression is corrected separately: /tmp/hydor-node22-lcj2c3lc/run.log failed before, /tmp/hydor-node22-vs7hx92l/run.log passed after the specific no-identity error rollback. Complete release, physical OS/iPad, license review and live recovery/idle handoff remain open.

The owned personal-browser site-data action is implemented in source with confirmed-URL/document/ownership fences. Generated real Chromium context-isolation and native packaged UI Cancel/Delete, normal/private/peer retention and encrypted-login preservation checks pass; live data handoff remains pending. No live data deletion or handoff is authorized by these fixtures.

Verified source-control token persistence gap: a generated token was stored as plaintext account metadata. The source fix reuses the existing vault, preserves failed/locked legacy migrations and covers rotation/recovery and redaction. Generated vault, native protected-account recovery/provider/retry and Linux checks pass; the direct138-case connection self-test passes on Mac and Linux. Final source-matching packaging follows the validation-record correction; physical Keychain, live connections and idle handoff remain pending. No actual accounts, data or keys are migrated before the explicit idle-handoff/recovery/backup gates.

Browser markup parity: reuse the existing annotation editor in the owned Tauri Personal Browser, with bounded capture, tab-bound five-minute tokens, canonical element picking and document/control/scroll/zoom/geometry fences. Isolated boundary tests pass; packaged WebKit and isolated Linux checks now pass (see `owned-browser-markup.md`). Real provider submission and physical browser features remain release gates.

Extension parity foundation: the owned Personal Browser now uses private inherited Chromium pipes, retaining profile, sandbox, environment and cleanup guards. Generated protocol acceptance covers the supported extension API and scoped contexts; user-visible extension permission review, synchronization and toolbar operations remain pending. See `docs/audits/owned-browser-private-pipe.md`. This does not close the full extension or installation gate.

Extension execution prerequisite: CRX2/CRX3 package signatures and the copied archive are authenticated before staging or registry replacement, in bounded workers. Generated and pinned independent Chromium verification vectors pass. This closes the reproduced unsigned-package acceptance gap after final validation; it does not yet enable the Tauri extension controller or toolbar. See `docs/audits/extension-package-authentication.md`.

Upstream source review now has32 pending dispositions. The complete three-file header change is retained after reading the layout diff and inspecting both screenshots. A separate partial parser/start-page review found the retained upstream full-sidebar illustration still puts Pinned below Active and lacks Scheduled tasks. Refresh that guide image from an isolated generated fixture before final documentation acceptance; current runtime grouping/pinned/schedule behavior already passes packaged workspace checks. See upstream-header-review.json.

The start-guide follow-up is resolved: eight generated/inspected dark/light images now show the fork Scheduled tasks shortcut and Pinned above Active. Exact hashes, Linux Chromium harness scope and the retained teardown warning are in start-guide-refresh.json. Two more original changes are source-reviewed (async-question display and account-plan display caching);30 upstream dispositions remain pending. This does not assert real-provider, physical-device or installation readiness.

Program-update review: the shared executable selection/version/handshake/manual-retry change is retained after complete source/test/translation review. The fresh generated updater suite and types pass; no installed program is updated. App release updates remain fork-review-only. There are29 pending upstream dispositions; registry freshness, physical/provider and recovery/idle handoff gates remain open. See upstream-program-update-review.json.

Download everything transport foundation: the generated10MB experiment showed Network.loadNetworkResource returning only after6998ms, while response-paused Fetch returned headers in27ms and stopped after65536bytes. The new internal resource requester passes types and102 Mac browser suites, including the explicit local selftest and actual Chromium GET/HEAD/Range/attachment/redirect/cancellation/nonexecution tests. It is not connected to application routes. Managed hidden-target ownership, job lifecycle/macOS marking, existing scanner/prober/route reuse, Linux and rendered native acceptance remain required. No installed app, real profile, credentials or data were changed. See owned-resource-streaming.json.

The first explicit Linux browser run built successfully and passed101/102 suites, exposing an uncaught ENOTEMPTY during temporary-profile shutdown. A deterministic regression reproduces it. Cleanup now waits for process exit, retries asynchronously within bounds, contains final failure and is awaited by explicit close. Fresh instances use unique directories; named/personal profiles are preserved. All103 Mac browser suites/types pass, including the local selftest. Clean dbff2da4a Linux build/types and103/103 browser suites now pass; the original101/102 failure remains preserved. The separate generated native-download experiment confirms macOS quarantine metadata, which the future streamed job engine must preserve before completion. No live app, data, connections or reviews changed.

Transport/cleanup checkpoint dbff2da4a is verified on Linux build/types/103 browser suites and Mac types/103 browser suites (plus the final test-only scratch-DATA_DIR guard check). The25-artifact source/evidence archive retains the generated network/marking experiments and every relevant before failure. This is not a new packaged native installer or completed Download everything feature. Next: bounded ownership of hidden transfer targets, job pause/resume/restart/cancel, native marking and existing scanner/prober/routes/UI integration, followed by exact-package acceptance. Wider source-security, physical/provider/iPad and recovery/idle handoff gates remain open.

The owned resource host now manages bounded hidden transfer targets and signals browser loss to requests before/after headers. A real Chromium trace exposed hidden targets as type other; exact ownership is now checked before type filtering. Concurrent normal tabs remain separate, generated cookies stay in Chromium, scripts are disabled before resume, and ordinary network guards retain their original path. The confirmed-destruction/close-acknowledgement race is corrected while unknown state still fails closed. Types and all106 Mac browser suites pass, including the local selftest. Clean-source Linux acceptance now passes as recorded below; exact-package acceptance remains pending and no job/UI route is connected yet. The separately committed translation fixture teardown correction preserves every assertion. See owned-resource-targets.json.

Clean8a35792ae now passes Linux build/types and all106 browser suites, including the generated local selftest. Mac types/all106 browser suites pass for the same recorded source/test hashes. The23-artifact archive preserves exact changes, the hidden-target type trace, the close-acknowledgement before failure and the unchanged-assertion translation teardown correction. No dependency lock, HTTP route or native permission changed. This is source acceptance; native packaging and complete download job/marking/scanner/prober/route/UI integration remain required. See docs/audits/owned-resource-targets.json.

Download implementation checkpoint: the existing scheduler interface has an internal owned-browser adapter with serialized part leases; its transfer writer validates Range resumes and requires successful platform marking before completion. Generated unit and Chromium checks cover pause/resume/cancel/reset and failed marking. Next implement the production part-file grant and native origin/quarantine marker, then reuse the scanner/prober and current human-only/private-tab route gates. These modules currently have no production route caller and do not close the download parity milestone.

Clean68feee025 now passes Linux build/types/all109 browser suites and Mac types/all109 browser suites, including the local selftest. The23-artifact review archive retains exact source, successful logs, the earlier108/109 Mac startup timeout and all three generated Foundation marking experiments. These are internal modules: native path/marking/scanner/prober/routes/UI/exact-package integration is still open. No dependency lock or installed/live resources changed. See docs/audits/owned-resource-transfers.json.

Part-file lifecycle checkpoint: Mac types/all111 browser suites pass, including the local selftest. The two before signals are preserved: scheduler unlink before the owned writer closes, and replacement after lstat before discard. The ownership flag delegates cancellation cleanup to the owned engine; file grants validate exact key/name, canonical owned directory and inode identity. Private holding claims restore or preserve a replacement instead of deleting it. Default engine cleanup is retained. Linux clean-source acceptance remains next; production job-row capture/coalescing, legacy/shared-directory adoption, crash-holding recovery, native marking and route/package integration are still open. No installed/live resources changed. See owned-download-part-leases.json.

Clean5af363f62 now passes Linux build/types/all111 browser suites and Mac types/all111 browser suites, including the local selftest. The37-artifact source archive preserves both before failures, exact implementation/tests, successful runs and the paused standalone native experiments plus actual app feature graph. No native source/dependency lock or installed/live resources changed. Production grant capture/coalescing, legacy/shared-directory adoption, crash-holding recovery, native marking and scanner/prober/routes/UI/exact-package integration remain open. See docs/audits/owned-download-part-leases.json.

Native download-protection component: actual locked-app release build and five native tests pass. Real inherited-descriptor CLI acceptance verifies quarantine/origin metadata, token stripping, unchanged bytes and unsafe-file/protocol refusal without creating backend/vault data. Mac types/all112 browser plus four affected host suites pass (116 total). A versioned capability and pinned actual parent executable prevent older/display-path binaries being selected. This is not a new packaged app or a connected job/UI feature. Next: clean-source Linux acceptance, then trusted job/grant lifecycle and existing scanner/prober/route integration. See owned-download-marking.json.

Clean646431415 passes Linux build/types/all112 browser and four affected host suites (116 total), plus matching Mac regressions, five native tests and real clean-source descriptor CLI acceptance. The30-artifact source/evidence archive retains both test diagnostics and exact Cargo provenance. The helper is not connected to job/UI routes and no new app is packaged. A scope supplement explicitly withholds broader personal-Chromium credential-store isolation clearance: its isolated launch flags need correction before more personal-browser QA. The fixed native helper itself has no vault/Keychain calls. See docs/audits/owned-download-marking.json.

Clean87affcb15 passes Linux build/types/116 browser and host suites and matching Mac checks; the default affected check also passes86 suites. Generated personal-browser launch flags are now centralized and guarded by scratch home/data/profile validation; normal personal credentials and sandbox remain unchanged. Existing fixture wrappers already supplied mock flags, and actual prior OS credential-store access/change was not established. Exact source and before/after evidence are archived in browser-isolation-87affcb1; fresh packaged GUI acceptance remains required. See browser-test-credential-isolation.json.

The Tauri candidate now connects Download everything to the owned personal browser through the existing scan list, filters, probes, previews and job queue. The human-only route and private-tab restrictions remain. Jobs capture exact database-backed file grants, retain page referrers, stream decoded responses, require native quarantine marking and pause for size approval or lost disk space. Generated component checks cover the queue and transfer behavior; the new native-owned-grabs fixture exercises the actual packaged controls, but fresh package acceptance and legacy-part/shared-folder recovery remain pending.

Download job-grant and response-metadata components at clean5de14e3bd pass Linux build/types/all116 browser/host checks. The25-artifact archive preserves exact separate grant/metadata source snapshots, before failures and three native runtime checks. The subsequent owned-route candidate passes Mac types/all116 suites, including generated decoded-response, size approval and low-disk regressions; actual fresh-package acceptance remains pending. See owned-download-route-integration.json.

Cleanfb07be450 is archived with native Download everything and per-session workspace acceptance, plus Linux743216330 build/types/all116 browser/host suites for identical product sources. Native core proof rechecks worktree/fallback terminals, session-browser isolation, grouping, pins, Scheduled tasks editor/history/session links and persisted Active filtering; live port8790 remains unchanged. The39-artifact archive is owned-download-native-fb07be45 and is not installation clearance. Its scanProbePreview field only establishes the list; the next fixture adds explicit probe size/dimension and PNG delivery checks.

Clean cf04aea03 passes Linux build/types/116 suites and matching Mac checks, with exact-package native probe sizes, picture dimensions, PNG preview and cold legacy Range adoption all verified. The compact768x1024 native workspace passes worktree terminal reattachment/resizing and browser layout; physical iPad/external-display acceptance remains open. The28-artifact archive is legacy-native-cf04aea0. Upstream prior-card changes fbbcd604/f4c87ad9 have complete shared UI/schema/doc dispositions and three passing schema/guide/search suites, reducing original runtime reviews from29 to27. Shared writable folders, cancelled-part holding recovery, other browser/source/physical gates and human recovery/idle handoff remain open.

Upstream usage attribution and native transcript/plan rendering changes460e5795/ac273662 are fully dispositioned for shared-backend/UI retention. Nine relevant isolated suites pass; raw image delivery keeps its existing path permission, machine/portal scope and sandbox CSP. Original runtime reviews remaining:25. The complete default Linux suite is running independently on clean cf04aea03; its result is not yet claimed.

Personal-browser startup: retain original Electron preload, start the workstation’s separate engine on explicit Browser entry. Twelve isolated suites and types pass; fresh packaged native before-entry/entry/download/reload acceptance is next. The larger upstream sidebar commit remains under review.

Clean3cadab577 passes native on-demand Browser startup and complete core workspace acceptance, with exact-source/signature/assets/licenses verified. Its21-artifact archive is browser-on-demand-3cadab57. Upstream session completion3f0a9b0e has a full scoped disposition with11 passing current suites;24 original runtime reviews remain. Physical-device/provider checks and human recovery/consistent backup/idle handoff remain open.

Clean c7de6b5d4 full Linux regression:792/792 default suites pass;12 NEEDS exclusions remain. Immutable evidence: full-regression-c7de6b5d. Newer folder/plugin identity defenses have passing affected checks; do not attribute this full run to those later commits.22 original upstream reviews and the remaining native/browser/distribution/physical/provider/iPad/recovery/idle-handoff gates remain.

Long-source preparation22b339bc53 has a complete retain disposition with existing folder identity defense. Five current Mac suites and unchanged-source Linux flow evidence cover the shared implementation;21 original upstream reviews remain. No live provider billing, full parity or handoff clearance is implied.

Clean2d10375aa package/source/plugin verification and native core workspace pass;78 plugin files match and15 tests run from the actual bundle. Compact controls/tour source review29231f8c is complete, with short-height/landscape and physical-device acceptance still open.20 original upstream reviews remain.

Image-copy markupfbe0a78a has a complete shared-source disposition and five passing affected suites. Captured-session draft routing and existing attachment limits remain; actual native canvas-to-draft/touch/visual acceptance is still required.19 original upstream reviews remain.

Verified generated image-feedback draft flow in exact package2d10375aa at two window sizes, using separate scratch backends: zoom retains full PNG dimensions, original rendered pixels stay unchanged, feedback text remains editable, no turn is sent, and live8790 is unchanged. Added repeatable native fixture; no physical pointer/OS-file-picker acceptance claimed.

Reviewed original679588dd6a session activity changes: retain separate queue/background disclosures, next-message preview, readable internal notices, unsaved editor preservation and explicit stop/resume semantics. Types and12 affected suites pass; no new native permission or server endpoint. Actual queue/work UI interactions remain a separate native acceptance gate.18 upstream runtime reviews remain.

Native paused-queue acceptance now passes actual package2d10375aa with generated sessions/protocol responses and private data: edit across fold, Save, Send now retaining the other held message, reload and explicit Resume queue. Added repeatable fixture; no live installation changed. Six affected suites pass including server queue delivery. Physical drag/attachments/background-work menus remain unverified.

Reviewed originala58e4c272f experiment overview: retain status/project grouping, project/search counts, run progress/queue reasons and existing comparison/history/cards. Types and10 affected suites pass; no job execution, backend route or native capability change. Actual native overview interactions and later redesign remain separate gates.17 upstream runtime reviews remain.

Reviewed original2fef570754 optional paid fallback: retain shared behavior, default off, same-program key separation, readable exhausted usage and verified temporary login. Added refusal/revocation/non-admin regression checks; types and7 suites pass with generated credentials only. No runtime behavior, billing setting, installed app or real account changed.16 upstream runtime reviews remain; provider/OS/distribution/handoff gates stay open.

Completed the run-recovery core portion of079c908862 with added repeated-restart and advisory-hint retry regressions. Cleanf22625f38 passes types and7 Linux suites under containment; supported Mac lifecycle/guide/find pass. Actual packaged managed backend2d10375aa recovers from a real private PID crash with sign-in, original run, confirmation and one saved data record retained, then completes after confirmation. Native app-run UI and remaining original UI/template/form/view changes are unverified. Count remains16 pending upstream dispositions; no installation/live data changed.


The new shared browser code now also passes Linux typechecking and all 108 affected suites on clean `a039813b`, using the prescribed `npm run check -- --base 9746daf1d5da4cc85dbc5e19d05c2c70ac2481b6 --jobs=2`. Its runtime source is identical to package `6606c78c`; the four intervening files are acceptance documentation only. The network-dependent browser self-test was excluded by the runner. This is a focused result, separate from the earlier full 804-suite run. The VM had no Mac mounts or outbound route; the original QA driver was restored and the owned VM stopped.


Fresh native dependency review passes against RustSec commit `bc59f0e1a3b483937cc168f612e1fee83e0216ec` (2026-12-24T13:07:25+01:00): 424 dependencies, zero advisories and zero warnings. The lock hash matches package `6606c78c`. The public database was downloaded and scanned locally; no dependency graph was uploaded. This does not clear the separate npm advisory lookup, which remains pending explicit permission.


## Flat file compatibility acceptance

Standalone candidate `da8f6d99` passes package integrity and all seven isolated native checks. Flat uploads use the supplied FileList bytes, without the earlier test-only items mask; directory traversal preserves nested files and empty folders. Actual saved bytes are independently checked on disk at desktop and compact sizes. Per-page file choices, Scheduled editing/history/filter persistence, pinned/parent organization, working-directory terminals, session browser, Personal Browser and incoming links also pass their generated-data scenarios. These are hidden WebKit checks; visible and physical/device/provider acceptance, approved npm metadata lookup and human recovery/backup/idle handoff remain pending. This package has not replaced the installed app. See [scoped evidence](native-flat-files-da8f6d99.json).


## Complete current Linux regression

808/808 default suites, build and typecheck passed at `4ced0e26`; the twelve optional NEEDS suites remain excluded. The isolated VM driver was restored and the owned VM stopped. This replaces the earlier focused 108-suite result as current shared-code regression evidence, without extending physical/provider or live-data claims. See [evidence](linux-complete-4ced0e26.json).


## Additional local browser acceptance

Two previously excluded suites now pass explicitly against generated local sites using preinstalled Linux Chromium: the browser workflow self-test (32 checks) and page-check runner (53 checks). Neither skipped for a missing browser. The default suite remains 808/808 with twelve configured optional exclusions; this supplement executes two of those, without changing the test configuration or claiming the other ten. Fresh HOME/data/profiles, loopback-only networking and read-only cgroup isolation were enforced; no packages were downloaded or Mac windows opened. The QA driver was restored and the owned VM stopped. Physical/provider and protected-data handoff gates remain pending. See [scoped evidence](linux-browser-supplement-4ced0e26.json).


## Local app walkthrough acceptance

The local app walkthrough passes its workflow assertions across 16 shared React views, 21 decisions and 1,187 rendered words: app creation, automatic check state after build/save, reported-problem handling, undo and local launch. It uses a stand-in model and static view rendering, with a real generated local app lifecycle. The initial fixture quality result is retained: 36 of 39 lines passed, one path-portability line failed and two were notes. The fixture uses root-relative asset links; no warning was suppressed and a real agent correction was not proved. Remote-server deployment stayed disabled. Private folders, offline npm, loopback-only networking and read-only cgroup isolation were enforced; no packages were downloaded or Mac windows opened. Cleanup restored the driver and stopped the owned QA VM. See [scoped evidence](linux-local-walk-4ced0e26.json).


## Current tracked-source safety checkpoint

The source audit now covers immutable fork source `7fff02e6`: all 7,683 tracked files (242,928,842 bytes; 6,826 text and 857 binary) were read and hashed, and every byte matched its indexed Git blob. No symlinks, submodules or unmerged entries were found. The previous 6,907-file inventory remains historical. Selected lexical API indicators produce 1,901 rows for contextual review; these are not vulnerability findings. Root and retained-desktop lockfiles contain 714 and 268 entries, with registry.npmjs.org resolved hosts and no resolved URL userinfo. Their seven and one install-script packages are inventoried, not semantically cleared by that metadata.

The existing Gitleaks 8.30.1 scanner passed synthetic positive/negative calibration and ran offline against the exact tracked snapshot and 3,344 reachable commits. Its 40 snapshot and 42 history candidates are retained with nonzero finding statuses. All 21 new snapshot and 22 new history candidates were verified as source-provenance digests; the 19 prior code/test blocks are unchanged, and all 20 prior history identities are retained. The password-request candidate with modified surrounding context remains an in-process broker unit fixture with mock children, clock and transport. No newly established credential exposure was found by this bounded review; no provider token validity was tested and no matched values were exported. Source ignore files and inline allow comments were disabled, while the tool’s default rule allowlists remained active. Archive traversal was disabled and the per-file size bound was 64 MB.

These source-only checks exclude dependency/build trees, do not prove semantic or malware safety, and do not replace current advisory clearance, lifecycle-hook source review, physical/provider checks or the recovery/backup/idle handoff. No source scripts ran in the scanner, no registry upload or package installation occurred, and no real data, profiles, Keychain or signed application changed. The QA driver was restored and the owned VM stopped. See [scoped audit evidence](current-source-audit-7fff02e6.json).

## Helper-host package checkpoint

The clean f205a9192 arm64 review package passes exact source/server/web integrity, strict ad-hoc signature, headless HTTP and five hidden native workspace/browser/file/link suites. Generated workspace checks confirm Scheduled editing/history/session navigation and calendar-last layout, persistent Active filtering with manual eligibility and project history retained, pinned/parent organization, worktree/working-files terminal directories and session-browser input/reload. The archive is separate from the installed app; no real data or Keychain was used. See [exact acceptance scope](helper-host-package.json). Automatic filtering, current Linux/older-browser, physical/provider/iPad and human recovery/backup/idle handoff remain unfinished.

## Exact main-world and early-frame checkpoint

Immutable native main/isolated-world leases and internal trusted script execution now pass types, 117 explicit isolated browser/preparation checks, and final native same-URL/reload assertions. Six generated normal/private HTTP scenarios prove scriptlets and USER styles before earliest inline scripts under CSP/Trusted Types in shared-renderer siblings, cross-process nested and sandboxed frames. A reproduced unpublished in-flight teardown gap is fixed and cleanup retains its admission bounds. Failed effects preparation closes without resuming a frame. See [exact evidence and limits](owned-filter-main-world.json). Automatic filtering, inherited-document timing, once-per-native-document coordination across rebindings, procedural effects, statistics and final release/handoff gates remain open. The latest accepted package remains f205a9192; this source has not been packaged or installed.

## Native-document script replay checkpoint

A private exact snapshot of02d144b4b reproduces duplicate script initialization for concurrent batches on separate bindings. The corrected controller reserves an initialization attempt atomically in the attested isolated world with a frozen symbol marker bound to native document/tab identity and frame nonce. Types and117 explicit isolated checks pass. Native normal/private cases verify concurrent batches, rebind, owner transfer and new-document reload; normal freeze/wake passes, and private sleep retains its existing refusal. Page-owned symbols and DOM names cannot access the app marker. History navigation loaded new documents, so cached-document restoration remains unverified. Interrupted attempts are not replayed automatically. See [exact replay evidence](owned-filter-document-once.json). The automatic coordinator remains unconnected; source is not packaged or installed, and all physical/recovery/idle handoff gates remain.

Preference-change source milestone: settings notifications now retire effects on disable and site allowances for an explicitly configured engine. Types and eight affected scripts pass, including actual settings-route notification and native normal/private/frozen/rapid-policy checks. A hostname-versus-port mismatch was reproduced and corrected without changing approval matching. See [policy evidence](owned-filter-policy.json). This supplements the earlier full118 milestone; no new package or live handoff is claimed.
