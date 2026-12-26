# Renderer-crash cleanup proposal

Status: approval required to resume cleanup changes. This proposal is not implemented. The verified isolated diagnostics are separate from the proposed behavior change.

## Verified problem

The native stylesheet regression reports a not-ready frame. Chrome also reports a renderer crash for the exact captured session and target that owns that document. Navigation metadata can still call that frame active, so neither that metadata nor debugger detachment is a destruction witness. [Native evidence](native-renderer-crash-evidence.json) records the matching events and bounded probes.

The original full Personal Browser workflow has a separate unresolved retirement result: all three attempts reach a different iframe/document and explicitly refuse effects. This proposal does not claim to solve that full workflow or complete Electron parity.

## Proposed bounded change

1. Record an actual `Inspector.targetCrashed` event against only the physically current captured contexts for that session. Mark both captured worlds before retiring their leases. Navigation, cached older worlds, session detachment, ownership changes and registry shutdown must not create this witness.
2. Let cleanup recognize completed, original-document-confirmed effects as destroyed with that renderer. Keep worker-relay closure and helper-release checks. Pending insertions, unconfirmed styles, existing in-flight cleanup and unrelated helper errors retain their current checks.
3. Keep replacement-document nonce guards and positive native acknowledgement checks. A crash witness must not transfer to a newer document after reload or be inferred for an older cached document.

## Required proof before promotion

1. Unit lifetime checks cover current-world crashes, old navigation generations, fresh reloads, session loss and registry closure; metadata-only tests are labelled as unit evidence.
2. Unit cleanup checks prove that pending or unconfirmed work and helper-release failures cannot be accepted by this witness.
3. A genuine isolated renderer-crash regression confirms old effects disappear, an unaffected keeper remains usable, and reload creates a fresh document without the retired styles or runtime.
4. Run the existing identity, host, private IPC, guide, build and relevant Linux checks without changing their original assertions or deadlines.
5. Rebuild the exact source and rerun full native browser/workspace acceptance. The known main-document retirement failure and remaining platform/provider/recovery/backup/idle handoff gates still require independent completion.

## Risk and approval boundary

Crediting a crash to the wrong navigation generation could acknowledge effects that still exist. The implementation must require a positive native witness for the captured renderer and completed document-confirmed work; unknown state continues to fail. No production permission, public API, signed installation, real data, connection or review is changed by this proposal.

Automatic approval review rejected the attempted cleanup implementation under the supplied `AGENTS.md` instruction: “After three failed fixes, stop and name the doubtful assumption.” The rejected command did not run. Explicit approval is required before applying this proposal; existing diagnostics and evidence publication remain within the already-authorized work.
