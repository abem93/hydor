# Shared child-session upstream applicability

Reviewed immutable upstream8ca9b501779d9474fda3a4531def1b3e42be6faf changes four shared backend/test files. Before-state generated regressions fail in6atsy079; moving the schema assertion behind the real model-selection calls demonstrates actual Custom misrouting/rejection in dzr298h8. Tests use fake sessions and a tiny local fake model server; no real agent/provider starts.

The adapted patch uses one reservation object per launching child and records its key after parent metadata is visible, before the first send. A busy registered child is excluded from the second count while its reservation remains. Native subscription IDs/labels are normalized for the selected program; explicit Custom routing and the existing user-request permission gate remain. The API constructs CreateOpts explicitly, so the internal callback is not accepted from HTTP JSON. Parent permission checks remain after registration.

The fork-specific sidebarRole line was retained rather than replaced by the upstream context. Added regressions require both explicit task and internal roles to survive overlapping creation and require the parent/task metadata before first send. Initial affected suites pass8kmx0s7f; expanded checks and packaging remain pending. No UI layout or API route changed, so existing screenshots remain representative. Attribution is retained in the local commit record and decision ledger.

The separate Electron Dock patch c719043cd2d718dcbaebd9b89a67776a7e112952 removes app.dock.hide on close. Tauri already hides only its window and handles RunEvent::Reopen; no ActivationPolicy or Dock-hide call was found. That Electron line is not applied. Physical Dock acceptance and any documentation adaptation remain pending; this observation does not approve the whole commit.

Expanded role-preservation suites passed /tmp/hydor-node22-7so3x1nm/run.log. Types and all15 prescribed affected suites passed /tmp/hydor-node22-93the23z/run.log. Final documentation consistency and refreshed candidate/platform acceptance remain pending.
