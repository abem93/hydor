# Standalone workstation fork (in development)

The release target is a full Tauri application with its own Node backend, web frontend,
SQLite access, agent integrations and runtime tools. Removing the old Electron app must
not remove anything the Tauri application needs. It remains a rollback until parity and
safe data handoff pass; do not remove it during development.

Until a verified handoff marker is installed, the default development window is setup-only. It neither attaches to the existing server
nor opens live data. Managed scratch mode owns an isolated backend, signs in over private
IPC and uses an HttpOnly, SameSite Strict cookie. Only known pages of the owned macOS app receive the folder-picker, Finder-reveal and sign-in commands. Forwarded/shared pages, file/API responses and other origins get no native commands. Sign-in returns only a boolean; credentials stay on private IPC.

Build the repository in its isolated worktree. The upstream desktop staging script creates
production server resources, checksum-verified Node and statically linked tmux. Then run
`node tauri-client/scripts/build-macos.mjs`. It refreshes the standalone runtime and modified-source archive before compiling Tauri. The staged runtime is ignored
by Git; its manifest verifies critical files before native startup. The candidate also
carries the corresponding modified source archive and upstream license/notice files.

`--scratch-backend <config.json>` requires temporary home/data directories, a port other
than 8790, and the staged runtime/server. No installed Electron runtime fallback is allowed.
The scratch supervisor refuses duplicate data ownership and busy ports, restarts failed
backends while retaining desktop sign-in and tmux sessions, and shuts down only its owned
processes. Normal window close hides a managed window rather than ending its backend.

Native vault storage uses a separate Tauri Keychain entry and reference file. It never
reads Electron's Keychain entry. Recovery import is a human file selection in the Vault
menu; never send recovery keys through chat. Live handoff remains blocked until that
import, complete key coverage, review idleness, rollback and the remaining parity gates are verified. A private release-matched managed-backend marker then enables normal owned-server startup on port 8790; development never creates that marker automatically.

The Scheduled tasks shortcut opens the existing editor/history. Separately tracked child
tasks nest beneath their parent; internal reviews stay in the parent conversation/tray.
Pinned precedes Active. See [PARITY.md](PARITY.md) for verified evidence and remaining work.

Default-browser state and Make default use scoped native actions on macOS12 or later. The native wrapper waits for AppKit’s completion and the UI reports the actual result; scratch uses generated state and counts zero OS reads/changes. Incoming macOS web links and HTML documents are validated and bounded before the shared Browser page receives them. Normal startup still requires the protected-data handoff marker. Generated AppKit-wrapper tests cover exact bundle matching, both URL schemes, rejected/cancelled choices and one completion without querying or changing real OS handlers. OS consent, launch registration and multi-link native acceptance remain separate checks.

The existing Full Disk Access action is also available in Tauri: it opens the fixed macOS privacy settings page only when chosen from an owned app page, without granting access or changing permissions. Scratch mode returns a generated acknowledgement and never opens System Settings; native proof records zero OS requests.

The native file bridge uses generated application-command permissions and a runtime capability for the exact owned origin and known app paths. Its JavaScript guard is checked again on every call after SPA navigation; Rust also checks the window and current page. No filesystem, shell or window-management plugin permissions are granted. Native access is disabled when the owned backend is unavailable. Folder/reveal scratch fixtures exercise real native IPC without opening dialogs or Finder while reviews continue; real OS dialog acceptance remains a final handoff check.

The native parent now holds a kernel lifetime lease for the canonical data directory. After a crash, verified stale metadata can be reclaimed; a live or ambiguous owner cannot be displaced. Inert lease files are kept, so do not delete one to force a second host. Normal shutdown retains managed terminals, and a recovered host reattaches them. Scratch fixtures add their own equivalent lifetime lease and clean only their generated processes.

For native crash acceptance, run `node tauri-client/tests/native-reopen.mjs` with the built bundle. It generates temporary home/data and a paused schedule, kills only its own native process, immediately reopens the same scratch server, and verifies private sign-in and task retention. It does not enable a Keychain provider, invoke an agent or use port 8790. The retained `.tauri-lease` file is expected after exit; do not delete it to bypass ownership.

A recovery import must cover every key listed in the original sealed metadata. If older keys are listed, a single-key file is refused before it creates any native seal or Keychain entry. Keep the original app and seals while complete key preservation is prepared.

The macOS build also generates `runtime/THIRD_PARTY_NOTICES/native/` from the locked Cargo metadata and available package notice files. Its index includes exact crate source URLs and hashes for copied texts. Any package missing license text is listed explicitly for review before distribution; declared SPDX metadata is not a license clearance. The current RustSec report and remaining audit gates are in `docs/audits/`.

Native web links and account/MCP sign-ins use the default browser. Only http/https URLs without embedded credentials are accepted; file, script, custom and command URLs are refused. The app stays authenticated and polls its existing OAuth flow. The external browser's callback never needs an app password and contains no token or sign-in cookie. Same-origin auxiliary windows share the WebKit data store but receive a fresh user-content controller and distinct IPC identity, without the main window's bridge or native command capability. Real OS browser launch remains a final idle acceptance check; scratch mode validates dispatch without opening other apps.

Native Computer → Stop and the owned-page `stopComputer()` bridge use a bounded private RPC to the backend's existing stop-all logic, returning how many session allowances were revoked. Native and backend queues are bounded, replies are correlated to the current backend generation, and stale requests cannot select arbitrary server operations. The global-shortcut plugin is invoked only from Rust; no frontend shortcut-registration permissions are granted. Scratch mode initializes the plugin but never registers actual OS keys. Unit fixtures check key ownership, temporary Escape lending and fail-closed registration conflicts. A failed/unconfirmed stop keeps registered keys armed for retry; backend death releases them. OS computer control remains gated until native overlay/readiness, private Escape-release acknowledgment, permissions and physical acceptance are complete. Notifications remain a separate open parity gate.

The protected windowless backend uses a native supervisor which forks its matching Node server and keeps vault requests on private IPC. It owns the data lease and validates signed resources before startup. Generic production vault/lease helpers are disabled; a path or environment flag cannot authorize access. The fixture-only Cargo build removes the production namespace and GUI/control modules; never package it as the user’s app. The historical generated-data private-host checks cover web authentication, saved-account decryption, ownership and crash recovery with a separate test-only Keychain provider; see PARITY.md for the evidence and its scope. Real Keychain/dialog acceptance, original-key migration and the idle live-data handoff remain pending.

Fork updates use a pinned upstream source baseline, per-change applicability review and separate Tauri review artifacts. Stock Electron publishing is disabled in the fork; automatic Tauri updates remain unimplemented. See [the fork update process](../docs/fork-updates.md).

Rebuilding the corresponding-source archive requires an isolated Git checkout with the recorded upstream-base commit available: the packaging policy verifies that commit's release, and staging records Git provenance. Clone the fork into a new build folder, check out the recorded source base, then overlay the checksum-verified `source.tar.gz` there. Never overlay it on the checkout used by a running installation. Run the documented Node22 dependency/build/stage steps and `node tauri-client/scripts/build-macos.mjs`. The candidate CI fetches history explicitly for the baseline check. Local detailed audit logs are not required to build and are not part of the source archive.

The existing React password chip, pending-sign-in bar and management panel now use scoped private native actions. Pending values expire in memory and require explicit Save. Strong signup generation runs in a bounded worker using the canonical desktop generator. The streamed view has no direct platform-authenticator bridge. **Show a window** hands passkey sign-in to the owned browser; physical authenticator acceptance and the remaining native/OS/installation gates stay open.

Native tour geometry uses private generated data and provider stand-ins. With a built review app, run `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-tour.mjs '[334,480]'`, then repeat with `[390,480]` and `[768,480]`. The fixture gives its child a separate HOME, data, provider profiles and temporary directory. It checks six initial steps’ heading and Next-button bounds; it does not click sign-in, import, permissions or installation controls. Actual content height excludes the macOS title bar. This is geometry coverage, not screenshot or physical-device acceptance.

Native image feedback: `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-image-draft.mjs '[768,480]'` uses a generated PNG and session to check viewer → markup → zoom → full-image PNG in an editable draft. It verifies unchanged original pixels and no sent turn, with a private backend and profiles. Repeat at `[334,480]` for the short narrow window. It does not simulate physical pointer drawing or OS file selection.

Native queue controls: `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-queue.mjs '[768,480]'` runs generated protocol responses, queues two follow-ups and stops the scratch session. It checks folded preview, unsaved text across fold/reopen, saved edits, Send now leaving the other message paused, reload and explicit Resume queue. No real provider or installation data is used.

Run `tauri-client/tests/backend-app-recovery.mjs` with the review bundle’s Node executable and `HYDOR_TEST_NO_KEYCHAIN=1`. It creates a generated app and record, waits for confirmation, kills only the backend PID received from its private supervisor pipe after checking its private listener, then verifies recovery, retained sign-in, one record and the result after confirmation. The supervisor and four recovery source files must match the package’s source commit. All data and profiles are private; this checks the packaged managed backend without opening a native window.

Native app launch: `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-app-run.mjs '[768,480]'` creates a data-only app in a private managed backend. It checks required-field refusal, typed input, a confirmation retained after reload, the explicit answer and result, and Run again opening earlier answers without submitting another run. Repeat at `[334,480]`. Relevant launch/result and recovery sources must match the review package. No real provider, Keychain, installed data, OS file picker or physical-device behavior is exercised.

Native experiment navigation: `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-experiments.mjs '[1280,800]'` runs three bounded local CPU jobs in a private backend (two successes and one intentional failure, `gpus: 0`). It verifies status/search counts, List/Table selection across reload, stacked narrow rows, run command/folder details, Findings lineage and parent navigation without starting more jobs. Repeat at `[334,480]`. Relevant source files must match the review bundle. No real project, GPU, provider, remote machine or Keychain is used.

Native setup loading: `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-tour-loading.mjs '[768,480]'` delays generated account/model reads in the packaged WebKit window. It checks that a manual choice survives a late response, Back reuses reads, an injected read failure offers Retry without resetting the choice, and the footer stays anchored. Repeat at `[334,480]`. The fixture refuses account/model/import writes and never clicks sign-in, installation or permission controls. This does not verify real-provider setup or physical-device behavior.

Scratch proof windows accept bounded resize requests only with `--scratch-resize`, an owned scratch backend, a validated temporary proof output and a temporary script. An unfinished proof may include `resizeWindow: { width, height }` with integer logical dimensions300–4096 by480–2160. Normal app mode and scratch runs without the explicit flag ignore requests. This changes the real native window; fixtures must observe its actual viewport rather than overriding browser size properties. No window-management plugin or page IPC permission is granted.

Native shared widths: run `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-navigation-width.mjs` against a source-matched review bundle. The fixture makes only a private generated project and local Git repository, checks navigation panes and keyboard events at saved widths180/560, resizes the real hidden window1280→768→1280, and verifies temporary clamping preserves and restores the chosen width across sections and reloads. It sends no session prompt and starts no session. Physical input and external monitors remain separate acceptance checks.

Scratch proof polling normalizes the result through JSON serialization before WebKit returns it to the native callback. Non-finite diagnostic numbers become null instead of aborting Foundation serialization. The width fixture includes non-finite sentinel diagnostics, treats Help’s below1024px column hiding as intentional, and requires all twelve measured wide sections plus the real clamp/restore snapshots.

Quick ask uses the shared dictation controls when speech recognition is available. Its private window receives a hide notification before normal dismissal or screenshot concealment, so unfinished recognition is cancelled and late transcripts cannot enter the draft. A completed transcript stays editable and never starts a session automatically. Scratch tests use generated recognition callbacks; real microphone, macOS permission prompts and physical shortcut/blur behavior still require OS acceptance.

The shared macOS input helper uses the runtime-managed Objective-C bridge lifetime and converts native byte counts before checking EOF. Native read-only regressions cover repeated requests, ordinary EOF and an unfinished final frame; they never post input or capture a screen. Computer control remains gated on the separate overlay, Escape, permissions and physical acceptance requirements above.

Project parent grouping: `HYDOR_TEST_NO_KEYCHAIN=1 node tauri-client/tests/native-projects.mjs '[1280,800]'` uses five inert generated sessions in a private owned backend. Repeat at `'[334,480]'`. It checks parent/manual roots, expandable child tasks, hidden internal helpers and opening the manual child without starting a program. Relevant sources must match the packaged source. These genuinely hidden fixtures measure native DOM behavior and bounds; they do not prove physical input or screenshots. The review-candidate workflow includes both sizes and the project, Home and hierarchy regressions.


Windowed passkey source support reports only the running owned personal browser’s actual mode and control. A full Chromium window handles its own sign-in methods; the headless stream remains unavailable. No passkey or provider secret is read by the native capability action. Fixed private metadata validation, stale-read and control/open event tests cover the path. `server/browser/passkey-window-test.ts` defaults to an isolated headless browser; `HYDOR_PASSKEY_HEADED=1` requires a Linux virtual display for the actual windowed regression. Matching package and hardware acceptance are recorded separately in PARITY.md.


Visible native System QA is opt-in: `HYDOR_TEST_NO_KEYCHAIN=1 HYDOR_ISOLATED=1 HYDOR_VISIBLE_SYSTEM=1 node tauri-client/tests/native-system.mjs`. It briefly shows the actual app on a private scratch backend and checks System loading, retry, real read-only host snapshots, polling, navigation and sidebar-marker geometry. Host metric values and process lists are not retained in the proof. Repeat with `--hidden-control` to verify that explicit hidden mode takes precedence. `--scratch-visible` only shows a window with both scratch mode and a private proof; ordinary fixtures remain hidden. This does not prove physical input, hardware permissions or perceived performance.


After building from a clean committed checkout, run `python3 -B tauri-client/scripts/verify-macos-package.py` on macOS. The check compares the source archive, compiled server, complete web asset set, runtime checksum contract, parser pins, bundled tools, native license inventory, architecture and signature. It launches no application and performs no network lookup or data handoff. Python 3.9 or newer is needed for this maintainer check. The manual review workflow runs the same check before its native scenarios and artifact upload.


The per-page streamed file picker uses the viewing device’s HTML file input and private bounded transfers, not arbitrary native paths. `tests/native-file-choices.mjs` verifies generated file/folder selections through the real WebKit UI and Chromium inputs, including cross-site frames, cancellation, navigation and reload. Its generated selections do not verify the physical system picker. Run with the same private profiles and `HYDOR_TEST_NO_KEYCHAIN=1 HYDOR_ISOLATED=1` as the existing native tests; it refuses a package whose feature source differs from the checkout.


The main and auxiliary app webviews use HTML file drops, allowing the shared upload controls to receive file bytes. Auxiliary views retain their separate IPC identity without application command capabilities. `tests/native-files.mjs` verifies generated drops and actual saved bytes. This does not establish physical OS-drop acceptance or Electron-style native-path import moves.

The generated drop fixture now uses an unmodified flat DataTransfer FileList, whose bytes do not require filesystem entries. A separate generated DirectoryEntry tree verifies nested paths and empty folders even when the drop also has a nonempty FileList. The fixture keeps `isTrusted` false, infers no native paths and does not test physical OS dragging.


For a genuinely visible generated-data Files check on macOS, run the normal isolated `tests/native-files.mjs '[1280,800]'` invocation with `--visible` last (`tauri-client/tests/native-files.mjs` from the repository root). It uses the existing native `--scratch-visible` mode, checks the real console before any fixture setup and after completion, and requires the actual WebKit document to report visible. A locked/asleep/unknown console is refused before any app launch; console probes read only selected readiness flags, with no screenshot, permission request or Keychain access. The default remains hidden and is asserted as such. Generated clicks and file lists remain generated; this does not replace physical keyboard, pointer, OS-drop, device or permission acceptance. Keep `HYDOR_TEST_NO_KEYCHAIN=1 HYDOR_ISOLATED=1`; no real profiles or data are used.

The same visible gate is available for the full per-session workflow: `node tauri-client/tests/native-workspace.mjs --visible`. It covers the existing generated Scheduled tasks, parent/pinned grouping, worktree terminals and session browser scenario. All scenario variants record the actual document visibility; the normal invocation remains hidden.


The native Personal Browser fixture also creates a generated local extension with a popup and Options page. It reviews and pins that fixed copy through the UI, opens the popup as the existing streamed tab fallback, checks actual decoded page pixels and browser-only content, writes a generated setting, reloads it, reads it from Options and removes the extension. Hidden fixture tabs use explicit scoped watch leases without changing document visibility; browser input is generated through the normal scoped API. No Web Store package, personal browser profile, physical pointer, OS dialog or real Keychain is used. Selected feature sources must match the packaged commit; the fixture records the package source separately from its own changed test code.


Approved extension copies also run in named task profiles of the standalone headless backend. Ordinary web authentication still applies; personal Browser/window capabilities are unchanged. `HYDOR_TEST_NO_KEYCHAIN=1 HYDOR_ISOLATED=1 node tauri-client/tests/headless-task-extensions.mjs` checks the real scratch supervisor and full HTTP backend with generated data, explicitly refuses native vault operations and verifies no plaintext key fallback. `HYDOR_TEST_RUNTIME` and `HYDOR_TEST_SERVER_ROOT` select matching packaged Node/server resources for acceptance. This fixture does not prove the native headless vault host, unlocked saved connections or a real data handoff.
