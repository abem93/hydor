# Preserve annotation capability in the adopted browser toolbar

The original fork exposed Mark up when `canMarkUp()` was available. The adopted upstream toolbar additionally required the Electron-native browser engine, hiding the button in Tauri despite its owned-page annotation support. The unchanged-package generated diagnostic confirms streamed mode, no Electron bridge, and a missing button (`/tmp/hydor-check-pcwae9xj/run.log`).

Use the existing annotation capability check in the shared toolbar. Keep private/asleep/split/ownership restrictions and the canonical annotation routes unchanged. Existing packaged personal-browser assertions require the real button, editor, capture, picker, exact-tab binding and stale-capture refusal. Final packaged acceptance is still required; a diagnostic is not a release pass. No new text or capability is introduced.
