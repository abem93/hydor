# Check GUI isolation without requiring a staged desktop runtime

The complete clean Linux checkout fails only the explicit-flag branch of the GUI guard unit test: the runtime is deliberately not staged, so the application refuses its missing manifest before reaching the intercepted temporary-folder allocation. Missing/invalid flag refusals still occur before filesystem setup. The unit test incorrectly assumes desktop staging exists.

Intercept the earlier filesystem existence check as well as refusing allocation. Require the explicit flag to reach that first runtime check, and invalid flags to fail before it. The unit test now needs no desktop runtime or native library load, and never creates GUI fixture data or launches anything. The actual native workspace guard and its acceptance scenarios are unchanged. Clean Linux recheck remains required.
