# Owned Tauri Browser markup

This is an isolated preview milestone, not a full Electron-parity or installation claim. The installed application, actual data, connections, Keychain, OS clipboard and reviews are untouched.

## Verified gap and adaptation

The existing Browser markup component required Electron’s page bridge and the toolbar required a native Electron page. The exact 3365c1af candidate failed the generated native acceptance assertion `owned Tauri exposes the real Mark up button` (`/tmp/hydor-node22-7ds2pe0s/run.log`). It had already passed its other packaged core, vault and Personal Browser scenarios. This change reuses the existing annotation editor, canonical read-only page picker and bounded PNG capture. It does not fabricate an Electron bridge or use the computer/OS screenshot capability.

The supervised IPC-backed Tauri host gate and normal owned browsing profile are required. A five-minute, opaque, tab-bound capture token selects the snapshot; there are at most eight live entries and one running markup operation. Captures and element reads share the tab’s resize/capture queue. Ownership, browser identity, user control, tab/session/document, URL, pending navigation, private state, scroll, dimensions, zoom and device-scale geometry are checked. Points and ancestor levels are bounded. Capture uses the existing PNG byte/pixel limits. Private and agent-controlled tabs are refused. No URL, JavaScript, filesystem output path, profile or CDP method is accepted from a request.

The browser remains alive under a still image, as in Electron; dynamic DOM changes within the same stationary document are possible. This is annotation, not a deterministic DOM snapshot. Nothing goes to an agent until the user explicitly sends the existing editor’s output. Capture images stay in frontend memory; no screenshot file or clipboard write is introduced. A stale capture requires starting markup again. Full QA-note submission to a real provider, physical OS features, SDK/license review and live data handoff remain separate gates.

## Validation

The initial boundary regression caught a viewport-only change not covered by the pane snapshot; both actual viewport and pane geometry are now fenced. `/tmp/hydor-node22-6ib6x0o7/run.log` passes types and the markup, shared picker and guide suites after that correction. Final native and cross-platform proof is recorded after the candidate build; it is not inferred from unit tests.

The 42268d36 candidate passed packaged Personal Browser acceptance (`/tmp/hydor-node22-yyd7xnkw/run.log`, generated proof `/private/tmp/hydor-native-personal-cDqUqW/proof.json`): actual rendered toolbar/editor, real Chromium capture and canonical pick, invalid-point/private/foreign-token refusal, zoom invalidation, existing browser/password/export workflows, reload and forwarded-context refusal. It does not claim a real-provider annotation submission or full Personal Browser parity.

The prescribed macOS check passed types and 19 affected suites (`/tmp/hydor-node22-6tsih3uy/run.log`). Isolated Linux passed server build, types and six relevant suites (`/tmp/hydor-linux-validation-3f2ylccu/owned-markup-check-full.log`), using a clean 42268d36 source-overlay manifest and the existing locked dependencies. Linux was stopped afterward. Source archive, eleven critical resource hashes and strict/deep ad-hoc signature passed (`/tmp/hydor-preview-42268d36-source-proof.json`); this remains an unsigned-for-distribution preview.

The repository guide-shot harness regenerated the Browser’s dark/light demonstration images (`/tmp/hydor-markup-guide-1phn4n2_/run.log`), both visually inspected. These use the guide’s existing generated-page/native-bridge stand-in, not a claim about a physical Tauri window. The harness emitted one `evaluation: fetch failed` warning during teardown after saving both images; native app acceptance above is independent of these illustrations.
