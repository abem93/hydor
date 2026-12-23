# Keep generated GUI runs independent of saved window restoration

The personal-browser diagnostic stalled before any page-load proof was written. A one-second stack sample of only the owned test process showed AppKit blocked in `promptToIgnorePersistentStateWithCrashHistory` and `NSAlert runModal`, before webview startup. No heap or other application was inspected.

The unchanged packaged app launched with the process arguments `-ApplePersistenceIgnoreState YES` reaches the generated Browser page and writes its proof: `/tmp/hydor-check-pcwae9xj/run.log`, `/private/tmp/hydor-native-personal-LI8Frp/proof.json`. That diagnostic also exposes a separate missing annotation button; it is not acceptance.

Pass those arguments to the thirteen generated GUI harnesses only. This uses per-process defaults, changes no global preferences or saved state, and leaves normal application launches and backend-only tests unchanged. Native acceptance must still run against the final clean package.
