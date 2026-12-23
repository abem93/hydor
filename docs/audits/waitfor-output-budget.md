# waitfor total output budget

A short-path output-budget subtest passes unchanged (/tmp/hydor-check-pp7xgjq4/run.log). Under a generated longer temporary path, the utility emits663 characters despite --max-chars450 (/tmp/hydor-check-vofblept/run.log). A new independent regression fails before the fix: /tmp/hydor-check-g3aynvp0/run.log,635 characters for450. This is a verified runtime bug.

The reporter now budgets every header and newline before tail allocation. Tail metadata cannot overspend its share, its actual kept-line count determines the heading cost, missing/empty tails keep their original kind, and displayed lines stay within300 characters. Unicode clipping avoids a trailing high surrogate. Very small limits shorten status headers; exit codes remain unchanged.

All three output-cap tests pass after the runtime correction under the short path (/tmp/hydor-check-qted0wym/run.log). Under an extremely long root the old sharing case then satisfies the strict cap but cannot show every full filename/header as its regex assumes (/tmp/hydor-check-gl81_pgn/run.log). That case now uses relative paths and a stricter300-character budget, retaining the two-tail, dropped-count, last-line,800/5000 limits and300-character line assertions. Separate regressions retain450-character absolute-path coverage and limits1/2/50/800/5000. No assertion was removed or relaxed.

The final short-path three-test run passes (/tmp/hydor-check-304m71d1/run.log), and the long-root original sharing case passes with the stricter fixture (/tmp/hydor-check-j0bw02a9/run.log). Full prescribed tools/launcher, real Linux, clean-source and package checks remain required. Only generated files and processes are used. Installed app/data/connections/reviews remain unchanged.

The new regression also fails on actual Linux before the fix: /tmp/hydor-qa-disk/hydor-waitfor-before-pw8chlp4/proof.json,704 characters for450. The first wider Mac check (/tmp/hydor-check-jm_wbx14/run.log) passes the full agent-tools suite and guide, but reports the new agent instruction at2936 characters against the existing2900 limit. The equivalent Linux run passes agent-tools, guide and search (3/4), with the same instruction failure: /tmp/hydor-qa-disk/hydor-waitfor-after-sbiqrath/proof.json. These failures are retained.

The note was shortened without raising the instruction limit. Mac types plus launcher/guide/search pass (/tmp/hydor-check-1g_nqcqm/run.log); actual Linux types plus those three suites pass (/tmp/hydor-qa-disk/hydor-waitfor-instructions-_89pe4rr/proof.json). These Linux results are recorded modified-source diagnostics, not clean-commit acceptance.

Pinned0.156.0 and compared0.162.0 utility sources are byte-identical before this independent fix. Compared source SHA256: a909aa6c9d2cc75db7d8925520cf845427306c01aac883b6e1596266a31a1f16. Keep the regression during shared-source integration; changing desktop shells does not remove it.
