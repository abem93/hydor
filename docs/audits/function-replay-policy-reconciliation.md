# Keep the adopted trusted replay policy

The full0.162 Linux run and independent macOS check (`/tmp/hydor-check-7pfinnt4/run.log`) agree: the old function test expects three calls but gets one. Upstream hardened shared replay/restart classification: an arbitrary provider's readOnlyHint no longer establishes replay safety. The function test was not updated with that security change.

Preserve the hardened runtime. Require the generated function's read-only hint to remain present, and verify it is still called once, with failure status retained. Known safe shared reads and method-limited HTTP replay remain covered by the sturdy suite; failed writes still must not repeat. No replay permission is broadened and no failure assertion is removed. Clean Linux and complete acceptance remain required.

The corrected functions suite passes on macOS (`/tmp/hydor-check-we2q_iuu/run.log`). In that same run the sturdy suite passes11/14 cases; its three program-step cases refuse because macOS lacks the required Linux bubblewrap sandbox. Do not waive or weaken that policy. The preceding complete Linux source passes sturdy unchanged; the current corrected batch still requires a clean Linux rerun.
