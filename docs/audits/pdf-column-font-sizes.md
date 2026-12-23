# PDF column font sizes

The original clean Linux document-file suite reports98/99 assertions, failing the generated two-column PDF round trip. Retained exports: /tmp/hydor-qa-disk/hydor-doc-files-proof-ui6c82h2/proof.json. Unchanged Mac runs99/99 at /tmp/hydor-check-mejjrjuj/run.log.

A scratch parser probe of only that generated PDF shows an extracted line combining the large title with smaller text from the adjacent column. The line’s dominant size is11, and the column splitter reuses that size for both pieces. Text order and whole body paragraphs are intact; the title becomes a plain paragraph and creates the extra paragraph the original assertion rejects. Geometry proof: /tmp/hydor-qa-disk/hydor-pdf-lines-proof-51w4_ys1/proof.json and its retained lines.json. No user PDF was used. The compared pinned0.156.0 and fetched v0.162.0 parser snapshots are byte-identical before this correction.

Retain font size per character alongside existing horizontal positions. Recalculate each column piece’s dominant non-space font size from its own characters, and retain the metadata when raised text is inserted. Existing optional-metadata callers stay compatible. Do not change column detection thresholds, heading thresholds, page text, font rendering or any original round-trip assertion.

The independent mixed-size fixture fails before correction at /tmp/hydor-check-9ju8xxsa/run.log (100 pass, title-style assertion fails); its smaller right column remains body text. An earlier fixture draft lacked the detector’s eight-line minimum and did not exercise splitting; it was corrected before the runtime change. The final Mac prescribed document suite passes at /tmp/hydor-check-bf04f2dm/run.log, including both new assertions and every original assertion. Actual Linux modified-source acceptance subsequently passes types and all three selected PDF/wiki/resource suites: /tmp/hydor-qa-disk/hydor-pdf-wiki-after-dg1opgmw/proof.json. A direct run with retained exports confirms101/101 assertions, including the real browser-generated PDF: /tmp/hydor-qa-disk/hydor-doc-files-after-proof-e8ewp0yp/proof.json. Clean-source packaging and release checks remain required.

All eight library guides and feature/architecture/fork-update docs describe the intended formatting. There is no new UI label, route or setting. No installed app, user data, vault, Keychain, connection, review or production destination changed.

The final prescribed Mac changed-file selection also passes types, the complete document suite and translated guide validation at /tmp/hydor-check-5h5jj4dm/run.log.
