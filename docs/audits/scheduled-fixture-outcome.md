# Use the recorded-run outcome the application actually writes

The3cc53793f native workspace passes terminal/browser editing, grouping, pinning, task editing and recorded-session navigation, then fails when opening Schedules. Its generated SQL row uses status `ok`, which is not a RunOutcome in either the old or new shared schema. The redesigned inspector tries to render that unsupported value.

An unchanged-package diagnostic gets200 from the week/tasks APIs but reports React error130 (/tmp/hydor-check-9mlos9jg/run.log). Changing only the generated row to the canonical `done` outcome renders the full list/calendar/inspector with no page error (/tmp/hydor-check-ivm5j1_n/run.log). Both are diagnostic-only controls with native vault access disabled, not full acceptance.

Correct only the fixture outcome, then assert its canonical API status and original scheduled-session link before launching the UI. Preserve every task history, filter, parent, terminal, browser and calendar layout assertion. No production behavior, real records, routes or deadline changes are made. Complete packaged acceptance remains required.
