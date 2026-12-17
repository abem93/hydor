# Private desktop request identifier collision

Verified defect: the desktop request builder spread business fields next to its correlation `id`, then overwrote a saved-login or recovery record ID with the correlation ID. Existing password tests called the answer handler directly and did not exercise that builder. `/tmp/hydor-node22-gunaadvn/run.log` reproduces the failure with generated identifiers using the actual builder function, without launching Electron or reading a vault.

The builder now puts business fields in an explicit `fields` object. The server captures correlation first, validates the optional field container, passes business fields to the selected handler and preserves the original message type and operation. Replies still use the outer correlation ID. Legacy flat messages remain supported for sign-in and other existing private callers. No HTTP endpoint, password disclosure or new Tauri UI capability is added.

Types and four applicable suites passed in `/tmp/hydor-node22-07bv857v/run.log`: real-builder/private-child protocol, saved logins, generated vault and desktop compatibility. The vault scenario now sends the exported generated recovery record ID back over actual private IPC and verifies recovery becomes current while the existing generated connection value remains readable. The sealer is a generated stand-in; no native key store, recovery file from a person, real credential, installed app or active review is accessed.

This is a shared protocol fix needed by the Tauri private controls. It does not implement their frontend or establish real-vault migration readiness. Desktop and server artifacts must be built from matching patched source; tests of handler functions alone do not prove transport correctness.
