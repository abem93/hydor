# Close the scratch browser before removing its profile

The completed clean Linux 40d1ae229 run passes every browser-grab case, then exits with ENOTEMPTY while deleting the generated Chromium profile's Default directory. The fixture kills the main process with SIGKILL and waits for its exit event before removal. The original proof does not identify the remaining writer; do not claim a particular descendant was measured.

Request Browser.close through that fixture's own fresh-profile CDP connection, and wait for the child process's close event. Keep a five-second graceful-close bound and a separately bounded five-second forced-exit confirmation when needed. Refuse deletion if the generated browser does not confirm closure. Keep the existing removal retries and every scan/download/performance assertion. No installed or user browser, production browser lifecycle or application behavior changes.

Mac typecheck and the complete fixture pass: /tmp/hydor-check-_txq2bc3/run.log. A separately compiled diagnostic retains every assertion and fails if the forced-exit branch is needed; all 48 cases pass through graceful shutdown: /tmp/hydor-check-wvbqlrre/run.log. This demonstrates the new graceful path, not the exact original profile writer. Clean Linux and a full default repeat remain required.
