# Give the batch-count fixture one batch

The clean 40d1ae229 Linux full run counts all 105 generated lines and keeps the expected 100 events, but its first notice contains line 43 rather than line 105. Production intentionally sends the first observed packet immediately and gathers later packets behind its existing rate limit. The fixture writes 105 separate shell appends while expecting them all to be observed together.

A controlled slower writer reproduces the same mismatch on unchanged runtime: the first notice is line 23, while all 105 lines are counted (/tmp/hydor-check-yhe_27g4/run.log, 12/13 cases pass). This is independent of the separately corrected experiment socket isolation issue.

Have the generated job append the complete small batch in one write. Keep the actual HYDOR_NOTIFY_FILE environment path, 105 total lines, 100-event retention cap, exact notice/title assertions, trial-file refusal, normal-job file behavior and all rule tests. Preserve the existing separate streaming/partial-line/rate-limit case. Do not change production notice timing, batching or bounds, and do not increase a test deadline. No app behavior change.

Mac types and all 13 rule cases pass: /tmp/hydor-check-wa83hixy/run.log. This does not substitute for clean Linux and full-default acceptance.
