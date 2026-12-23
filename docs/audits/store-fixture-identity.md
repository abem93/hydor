# Select the named duplicate-folder fixture

The completed clean Linux 40d1ae229 full run fails the store assertion expecting Club Notes, but the selected row is My own name. Production sorts by creation time and ID; the fixture chooses the first row while expecting one particular name. The original database was cleaned after the run, so its exact timestamp ordering is not retained.

Give another generated row an earlier timestamp without changing runtime code. With the original first-row selection, this produces the exact same refusal mismatch: /tmp/hydor-check-v9snhqh9/run.log. The backend reports the correct name for the selected folder.

Select Club Notes by its existing slug. Keep the deliberately earlier different row and assert the production order still puts it first. Retain the original 409/error wording, canonical-folder/symlink checks and all other store assertions; restore the control timestamp before later cases. No app behavior change and no production ordering change.

Mac types and the complete store suite pass with the control retained: /tmp/hydor-check-8fqp1h2j/run.log. Clean Linux and the next full run remain required; the original 749/753 result remains archived.
