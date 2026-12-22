# Parser dependency safety refresh

Status: root remediation and macOS source checks pass; Linux and rebuilt native acceptance pending. No installation or live-data handoff. The22December registry refresh reports seven high affected packages in the root graph and seven in retained Electron tooling. Counts include transitive effects and are not counts of independent vulnerabilities. The17December zero-root result is historical. Reports are retained alongside this plan.

## Verified applicability and scope

The shared Node backend imports parse5 for fetched web/product material, browser reading and page/document HTML. The locked7.3.0 is in the affected range of GHSA-wp8c-jm64-5g84; the published fixed version is8.1.1. The mail watcher and mail tools use mailparser; its HTML conversion chain resolves domutils3.2.2. The six published domutils advisories affect the locked range and identify4.1.0 as fixed. These are shared backend dependencies and remain relevant under Tauri. Do not reproduce denial-of-service payloads; verify dependency resolution and ordinary functional compatibility.

Published domutils4.1.0 requires Node20.19+ and uses ESM; the app requires22.12+ and bundles22.23.4. Review CommonJS mail-parser consumers and DOM node compatibility before accepting an override. Latest mailparser3.15.8 still pins htmlparser210.1.0; replacing the mail parser alone does not establish a fixed complete tree and introduces unrelated library changes.

The retained Electron graph reports plist3.1.0 under GHSA-rwwr-mcmf-whxp, described as binary-plist parsing. Its installed parser source currently exposes XML parsing, and Tauri does not use the Electron packaging path. Inspect all relevant consumers and exact feature applicability before a major tooling replacement; this observation is not a waiver or a zero-advisory claim. Keep the signed Electron app untouched.

## Implementation and acceptance

1. Pin direct parse5 to8.1.1, align its transitive copies to that direct pin and trial the minimal fixed domutils4.1.0 override. Generate the lock with lifecycle scripts disabled; reject unrelated lock churn. Do not use audit-fix force or suggested historical mail-parser downgrades.
2. Check the resolved tree, Node22 ESM/CommonJS interoperability and ordinary mail/text/HTML/document/browser functionality. Run prescribed type/affected checks, build server and web, and compare the refreshed advisory report. If compatibility breaks, investigate the concrete API rather than suppressing the advisory.
3. Validate committed source on the no-host-mount Linux QA guest and rebuild the exact-source Tauri candidate. Rerun native Scheduled/parent/pins/worktree-terminal/iframe browser, Personal Browser, Quick Ask and compact WebKit scenarios. Reassess license/runtime staging after changed dependencies. Retain the prior review artifact and matching source/evidence; do not install or migrate live data from this plan.

## Sources

- https://github.com/advisories/GHSA-wp8c-jm64-5g84
- https://github.com/advisories/GHSA-42h4-gpjh-8xhf
- https://github.com/advisories/GHSA-qx47-vpjg-465w
- https://github.com/advisories/GHSA-f3vc-4w2g-4762
- https://github.com/advisories/GHSA-5pwf-qwq7-cwxj
- https://github.com/advisories/GHSA-pvqx-4ghw-x6gp
- https://github.com/advisories/GHSA-67qx-9g9r-35qr
- https://github.com/advisories/GHSA-rwwr-mcmf-whxp

## Source remediation checkpoint

The root lock changes only parse5/entities/domutils and three new nested fixed-utility dependencies. The mailparser pin remains3.14.2. Lifecycle scripts were disabled. All resolved parse5 copies are8.1.1 and domutils is4.1.0; npm ls reports no invalid tree. The refreshed root audit reports zero entries (/tmp/hydor-check-opau15hp/run.log). MIT/BSD license texts exist for all six changed/new package records.

Four ordinary generated HTML-mail comparisons, plus the exact generated multipart message and separate full-document HTML conversion, match the previous e82815cc runtime (f766i6s3, ivrpyxsx, pw0c7bup). The new test initially confused multipart text with single-part conversion and expected title case; both old and new libraries leave the former text undefined and uppercase the single-part heading. The corrected fixture tests established text conversion and attachment preservation separately. No vulnerability payload was used.

Types plus14focused mail/web-reading/product/watch/document/guide/search/release suites pass (/tmp/hydor-check-0gvb257i/run.log); the prescribed default check passes types and2selected suites (/tmp/hydor-check-g8sxwqea/run.log). Full server/web build passes (/tmp/hydor-check-clwu1p2w/run.log). The current native bundle still has the previous runtime and must be rebuilt before this remediation is claimed for the packaged app.

Retained Electron advisory scope: the reviewed app-builder consumer reads UTF-8 XML and calls the installed plist3.1.0 XML parser; the named binary parser is absent there. No plist package record is present anywhere in the current Tauri runtime. Seven legacy tooling audit entries remain recorded, with no major Electron tooling update or registry suppression performed. This is a scoped runtime/applicability finding, not a full-repository safety clearance or a zero-desktop-advisory claim.
