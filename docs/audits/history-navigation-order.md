# Committed browser navigation and delayed history views

The parallel Mac check failed a typed-visit count on the d3a5c395 predecessor. The full offline Linux run of that same source also reports a browsing failure. Those original logs remain retained; a serial pass was not treated as proof the problem disappeared.

A generated real-browser test suppresses coalesced view notifications while two loopback pages load. Before the correction, the first committed page is lost: `/tmp/hydor-check-61tc2z95/run.log`. Linux reproduced the missing page and the original typed-count failure in `/Users/abrahammejia/Hydor/tauri-build-tools/linux-qa/history-before.log`. This verifies an application ordering gap, not merely a timing assertion.

The address-bar navigation path now records the current view before it marks and starts another navigation. This consumes an earlier typed marker on its own committed page. The same guard runs for ordinary navigation, without marking an ordinary new tab as typed. Same-address reload and private-tab exclusions remain unchanged. The change uses the existing history recorder and no new route or stored format.

Both immutable baseline0.156.0 (`b069fdf14a75d6989e84cceca81bc53006180ed4`) and compared upstream0.159.1 (`cef380f296b69d36046526bbc630ba0813bdc172`) have the identical1003-character go function before this correction: SHA256 `80ae56e45810afdb357b148064370592872b9c274f230f327ec2c4b16dfec222`. Tauri alone does not remove this shared backend gap.

Mac acceptance: browsing/history pass (`/tmp/hydor-check-go0ev12d/run.log`); all100 explicitly selected local browser/guide/search/input suites pass for the first correction (`/tmp/hydor-check-oyfxb73v/run.log`). The final ordinary-new-tab coverage and generalized flush pass with guide/search checks (`/tmp/hydor-check-ilpucjfv/run.log`). The normal checker had narrowed this patch to two suites; its pass alone was not used as broad browser coverage. External-network selftest remains omitted.

The first Linux after-run passed both history cases but failed an unrelated favicon assertion: Page.getNavigationHistory finishes before the asynchronous favicon evaluation in readNav. The fixture waited for the former and immediately asserted the latter. It now awaits the same required icon with the existing bounded wait. No production favicon logic or assertion was weakened. The corrected Linux browsing/history diagnostic passes at `/tmp/hydor-linux-history-diagnostic-8sscj1i6/proof.json`. Final two-case Linux before/after logs are `history-before-final.log` and `history-after-final.log` in the private QA tools directory; these are explicitly dirty-source diagnostics until a clean committed checkout is verified.

Clean-source Linux and exact-source package acceptance remain required. No installed app, live data, history, Keychain, connection, real clipboard, agent profile or review changed. Full release/OS/provider/iPad/handoff gates remain open.
