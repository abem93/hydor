# Verify request-owned temporary files

The completed clean Linux 40d1ae229 run reports 12/13 subscription cases passing. The failed assertion scans every hydor-plan-* entry in the shared temporary directory, rather than the file passed to its own stand-in. The original failure did not record which entry caused it, so its exact identity is unproven.

A deterministic control leaves one unrelated generated request file in that directory. With the original assertion and unchanged production runtime, the same cleanup assertion fails: /tmp/hydor-check-ag79pkh_/run.log. No real profile, account or credential is used.

The stand-in now records the actual instruction-file arguments it consumed. Assert each belongs to the generated temporary base and is gone after the original request. Check all recorded instruction files again after the complete suite, and assert the separate request file stays unchanged. Retain every provider/message/tool/usage/sign-in/effort assertion. Do not delete another request's files or relax production cleanup.

Mac typecheck and the complete generated suite pass: /tmp/hydor-check-b877wahg/run.log. No app behavior change. Clean Linux and full-run acceptance remain separate requirements.
