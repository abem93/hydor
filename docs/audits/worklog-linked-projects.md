# Work-log project matching through directory links

The wider Mac app check on624516d8 fails the worktree project assertion. The two isolated work-log fixtures reproduce1/2 passing at /tmp/hydor-check-mcikk9yw/run.log; canonicalizing only the fixture path passes2/2 at /tmp/hydor-check-60ys41zs/run.log. Those controls isolate a pathname identity gap rather than app code execution support.

An independent generated Git repository/link/worktree regression fails on both Mac (/tmp/hydor-check-9fzwjlgj/run.log) and actual Linux (private worklog-before.log, /tmp/hydor-qa-disk/hydor-worklog-before-x072pgm6/proof.json). The real worktree disappears from a project whose folder is a directory link.

Project and run comparisons now resolve existing directory links. The cache lasts only for one work-log request so a retargeted link is observed by the next request. Original display paths and fallback matching for deleted folders remain unchanged. The regression also checks project groups, sibling exclusion and separate run filtering. It creates no real session, profile, model, GPU use or remote request.

The focused Mac check passes types and the regression at /tmp/hydor-check-lftz5bxl/run.log. Wider Mac/Linux and clean-source package validation remain separate. The previously verified624516d8 bundle is preserved at /Users/abrahammejia/Hydor/tauri-review-builds/network-cut/624516d8 and predates this fix. Installed Electron/data/connections/reviews remain untouched.

Pinned and compared0.162.0 worklog source byte equality: true. Compared source SHA256: a76a23908b3fee3f89a8add93b88c33263413fe0923f0ff82e7aa1f3660d4117.

The original two Mac work-log cases now pass without canonicalizing their fixture: /tmp/hydor-check-dk2ytnnd/run.log. The prescribed changed-file checker passes types and two suites at /tmp/hydor-check-y09pqi8n/run.log. Actual Linux passes types, the independent regression and the complete Lab suite at /tmp/hydor-qa-disk/hydor-worklog-after-ebuiea93/proof.json (private worklog-after.log). This Linux result is a documented modified-source diagnostic until clean-commit acceptance follows. No assertion or isolation policy was weakened.
