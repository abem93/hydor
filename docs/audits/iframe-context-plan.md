# Streamed browser iframe context parity

Status: menu integration and nested-frame source tests pass; packaged iframe acceptance remains pending. Runtime baseline: a3be120701c68eb87f33e4e2b33c5d43e4db82e1. The accepted review archive remains a3be1207; this plan does not establish iframe parity or authorize a live handoff.

A generated loopback-page probe clicked and verified focus on an INPUT inside both a same-origin iframe and an iframe in a separate Chromium process. Both pointer and keyboard context captures omitted editing metadata. No application source or live data was changed by the probe. The proof and harness are retained with the review archive.

## Implementation sequence and acceptance

1. Reuse Tab's existing frame sessions and isolated CDP worlds. Resolve pointer hits through DOM.getNodeForLocation and keyboard focus through the active frame chain. The observed same-process hit identifies the inner node and child frame; a separate-process hit identifies the outer iframe, whose child session must resolve the inner hit. Accept main-page, same-origin, cross-origin and nested frames, including shadow-root focus. Add no caller-selected frame, arbitrary script endpoint or new remote desktop protocol.
2. Preserve coordinate correctness across frame content boxes, borders, scrolling, scaling and transforms. Capture and validate the relevant frame-owner chain and document instances. Refuse stale, detached, replaced, navigated or degenerate targets. A ticket must never fall back to another frame or the top page after its frame changes.
3. Reuse existing field leases and clipboard-success cut receipts in the resolved frame. Keep password/payment/OTP/masked copying refusal, bounded text, one-use expiry, DOM/selection/focus fences and cleanup. Private markers must use the same session key as outline snapshots; direct human typing must resolve the same editing host. Test that both field values and content-derived names remain hidden from agent outlines.
4. Audit recursive frame attachment before changing it. Existing nested attachment is conditional on password configuration. Any extension must install existing network guards before resuming paused frame targets and preserve agent approvals, private-browser restrictions and lifecycle cleanup. Test frame removal, process swaps, nested frames and refused ownership without broadening capabilities.
5. Validate with generated local pages first: reproduce the missing signal, implement and run prescribed affected checks, then actual packaged Tauri tests in Personal Browser and per-session QA views. Cover copy/paste/select/undo/redo, cut refusal/cancellation/completion, reload and isolation between sessions. Run relevant Linux backend regressions. Physical clipboard and iPad acceptance remain separate gates.

## Dependencies and risks

This depends on the existing CDP frame map, owner lookup, context tickets, field leases and outline privacy markers. Separate-process coordinates cannot be treated as top-page coordinates. Frame URLs alone do not identify a document instance. Remote DOM references and isolated-world observers need bounded cleanup on every failure and replacement path. Unknown or unsupported geometry must be reported honestly while complete transform support is developed; it must not be counted as full parity.

No schema migration, vault access, service connection change, production write or installed-app modification is required for this work. Reviews and the signed rollback application remain untouched.

## Coordinate mapping checkpoint

`server/browser/frame-point.ts` maps a parent CSS point into the unit content square using the iframe content quadrilateral. Independent affine/projective tests cover rotation, skew, reflection, perspective and malformed/outside/degenerate rejection. An actual Chromium test verifies that mapped coordinates hit the generated child input through borders and CSS scale, rotation, skew and perspective. Prescribed checks pass types and both tests. This component is not yet wired into menus and does not establish iframe editing parity. Frame/session selection, geometry/document-instance fencing, private markers and full packaged acceptance above remain required.

## Frame resolver checkpoint

`server/browser/context-frame.ts` resolves focused pointer and keyboard targets through existing CDP sessions and isolated worlds. Captured routes include document-world identities, viewport/scroll state and frame-owner geometry. Actual generated Chromium tests pass same-origin and separate-process fields, movement, navigation/process swap, removal and ownership revocation. Unattached iframe pointer targets fail rather than reinterpret child coordinates in the parent. The resolver is not yet wired into the context endpoint.

Next integration must connect Tab.pageContext and field leases to the resolved world/session, use matching outline privacy session keys, and update direct human typing. Recursive frame attachment must retain network guards before resume. Nested frames, srcdoc/base-relative links, transformed frame integration, clipboard/cut behavior and actual packaged tests remain required; these component tests do not establish full iframe parity.

## Menu integration checkpoint

Tab context capture and field leases now use the resolved frame world/session. Direct typing resolves the same frame and records canonical outline session keys. Actual generated tests pass focused same-origin and separate-process paste/select/copy, cut cancellation/completion/undo, password-copy refusal and private outlines. Existing main-page context and rich-editor regressions pass. This source has not been packaged or installed; nested attachment, srcdoc/base URLs, transform integration and full native acceptance remain open.

Integration verification: types and 11 change-selected suites pass, including actual child-process editing/privacy and guide/find checks. Existing main-page context, field, rich-editor and edit-command regressions also pass explicitly. UI extraction adds one error string, translated into all seven non-English dictionaries. Vector regeneration was initially blocked by removal of the temporary Python/ONNX runtime; the restored-tooling checkpoint below resolves that step. No packaged build or installation has been performed for this integration.

## Nested attachment checkpoint

The actual two-level cross-process regression first failed with only one attached frame. Recursive attachment now runs without password configuration, with existing Fetch guards installed before paused children resume. Guard or setup failure removes the child, disposes any password driver and attempts to close its target without resuming it. Real nested pointer/keyboard editing and outline privacy pass; transport fixtures verify guard ordering and failure closure. Packaged, transformed/srcdoc and Linux integration acceptance remain open. Vector tooling has been restored privately using a checksum-verified official uv artifact, managed Python and pinned ONNX/tokenizer/NumPy packages. The prescribed vector command succeeds with all1343 existing vectors and zero new texts. No installed app, live data or profiles changed.

The final compatibility run passes types and nine explicitly selected suites, including password-frame browser/lifecycle, owned sessions, browsing, guide and find checks. The installed application and accepted a3be1207 ZIP remain unchanged.

## Integrated layout and srcdoc checkpoint

Real integrated tests cover bordered, scaled, rotated/skewed and perspective iframe editing. Native fixture clicks now await compositor paint; initial collapsed-selection and unpainted-transform fixture failures required no application changes. The srcdoc regression reproduced empty relative links. URL resolution now uses document.baseURI with protocol/credential restrictions retained. A nested fixture focus race also now waits for paint. Packaged acceptance remains pending; the accepted app is unchanged.

## Background iframe input regression

The packaged Personal Browser test exposed a separate input problem: a streamed tab behind another Chromium tab received clicks on the outer iframe without focusing its embedded textarea. A generated two-tab probe reproduced BODY/hidden/no-focus before activation and TEXTAREA/visible/focus after Page.bringToFront. The real SessionBrowser.input regression failed before the correction (/tmp/hydor-check-0he0tp4k/run.log) and passed afterward with multi-tab and zoom input tests (/tmp/hydor-check-s3lik7n4/run.log). Non-native controlled input now activates its own target before dispatch; ownership checks still stop unsent events. Activation failure aborts input.

Native privacy assertions previously inspected readable-page export metadata rather than an agent outline. Those assertions are removed instead of counted as privacy proof. Actual Tab.snapshot source regressions remain the outline-privacy evidence. Packaged iframe editing acceptance and the rebuilt exact-source candidate remain pending; no installed app or live backend changed.

Verification checkpoint: prescribed change-selected check passes types and all72 selected suites (/tmp/hydor-check-755cwdwm/run.log); the network/browser selftest is explicitly not run. Eight focused frame/input/guide/search suites also pass (/tmp/hydor-check-67kmkzua/run.log), as do CPU vectors (1343, zero new) and UI extraction (zero new text; inherited non-German translation debt remains187). A mistakenly broad pages selection found unrelated home-folder and design-drag failures (/tmp/hydor-check-s8g61ly_/run.log); those remain release findings, not waived by the browser check.

## Packaged iframe checkpoint

Committed7e426804 built successfully with exact source,600web assets,13critical runtime hashes, strict signature and244native license texts verified (/tmp/hydor-source-proof-7e426804.json). Actual Personal Browser iframe paste/select/copy/cut/undo/redo passed (/tmp/hydor-check-86rlb0zj/run.log; /private/tmp/hydor-native-personal-mT79aU/proof.json).

The initial session fixture failed because its cross-origin localhost child was not allowed by the session's private-network policy. Diagnostic proof showed chrome-error://chromewebdata/ and zero child requests (/tmp/hydor-check-86x4u_c8/run.log), rather than an editable document. The fixture now grants only its exact generated127.0.0.1 and localhost port, leaving production guards unchanged. Actual session iframe paste/copy/undo/redo, rich editing, terminal worktree/working-folder input/reconnect, Scheduled tasks/editor/history, parent/internal grouping, pins and calendar ordering pass (/tmp/hydor-check-jjf083pe/run.log; /private/tmp/hydor-native-workspace-FDaKse/proof.json). Four generated child loads are confirmed. These fixture changes require a final clean-source rebuild/rerun before archive promotion.

Final-fixture follow-up: the clean10271c32workspace package passed all session iframe/sidebar/terminal checks (/tmp/hydor-check-tnc9w_fz/run.log; /private/tmp/hydor-native-workspace-NOVISy/proof.json) and its source/signature proof passed. Personal Browser hit an older fixed-fraction private-link fixture assumption at a731pxviewport (/tmp/hydor-check-pg04eucw/run.log). That fixture now computes the generated70,235CSS point from the reported viewport rather than assuming an800pxheight. Diagnostic Personal Browser, Quick Ask and compact768pxWebKit passes are axhp5_ai, gaho7ov_ and i2r7iim0; these are not clean-source acceptance until the corrected fixture is committed and rebuilt. No runtime or network-policy change was needed for this fixture correction.

## First-click readiness checkpoint

A stricter generated regression exposed a first-click race after activating a hidden tab: the iframe stayed unfocused although the top-level document was visible. The failing Mac check is `/tmp/hydor-check-on6qaqh0/run.log`. Streamed input now checks visibility in an isolated world and, for a hidden tab, waits for two animation frames after activation. Preparation has a five-second deadline, reads no field values, and stops if the document, session, owner or user control changes. A page that fails the readiness check is refused rather than receiving delayed input. Native Electron input is unchanged.

Mac source acceptance passes types and all76 selected suites serially (`/tmp/hydor-check-t4wqg74y/run.log`). Seven focused browser/guide/search suites pass (`/tmp/hydor-check-7ffic344/run.log`), as do extraction and CPU vectors (1343, zero new). The offline Linux diagnostic passes build, types and four browser suites with the same four source files; this dirty diagnostic is not clean-source package acceptance.

The initial parallel run passed75 of76 suites but failed the browsing-history typed-visit assertion (`/tmp/hydor-check-dncxcvdr/run.log`). Both unchanged baseline and patched isolated history runs pass (`/tmp/hydor-check-9ywzmod8/run.log`, `/tmp/hydor-check-b7q6bh2n/run.log`); baseline reproduction of the parallel failure is not established. Keep the intermittent failure as a release finding; a serial pass does not prove it fixed. The older raw-click negative assertion was not portable to Linux and was replaced with the actual requirement: an initially hidden embedded field must receive its first controlled click.

Clean-source Linux and packaged native acceptance are required next. No installed app, live data, Keychain, connection, real clipboard, agent profile or review changed. Full parity and live handoff remain open.
