# Agent environment isolation

Status: verified and corrected in the fork; repository-wide audit remains incomplete.

## Finding

The fallback and isolated-host paths clone the server environment before constructing agent environments. The shared filter omitted `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` and `PORT`. A project command therefore inherited the server data directory and listen address, which can direct a child development service at the wrong data or port. This is an environment separation defect, not proof that a secret was disclosed or that existing data was changed.

The cold regression failed before the fix on macOS (`/tmp/hydor-node22-yzysv8yx/run.log`). The Linux goal-check regression independently observed the scratch server DATA_DIR in its project command. Only generated folders were involved.

## Correction and boundaries

Remove those four names in the existing shared filter. Keep the supplied HOME, Claude/Codex profile locations and user connection environment. Retain intentional `HYDOR_DATA_DIR` and `HYDOR_SERVER_PORT` routing for the Hydor CLI. Do not change the parent server environment or strip arbitrary provider credentials. This does not restrict an explicitly configured per-command override or prevent a person's shell startup files setting their own values.

The inspected immutable upstream comparison `9fa3433522cc0033e7bc72408d9bbf10a583bbd7` still lacks these exclusions in `server/env.ts`. Keep this independent fix; no newer upstream release or whole-release integration is implied.

## Evidence and limits

- macOS types plus six selected suites passed: `/tmp/hydor-node22-qorgx3uv/run.log`.
- Linux environment and goals/checks passed: `/tmp/hydor-linux-validation-3f2ylccu/three-after-full.log`.
- Native workspace acceptance requires real shell output showing the three data/port names unset and HOST different from the backend loopback value. macOS zsh assigns HOST itself even when launched with an empty environment; the cold module regression separately checks all four names are absent before shell startup. The expected output is constructed by printf so echoed terminal input cannot satisfy it.
- Calendar and drag fixtures use their generated date and actual platform modifiers. Copy-event tests use an in-memory clipboard; this is not physical clipboard acceptance.

These results authorize neither a live vault transfer nor an installation. Preserve the signed app and existing backend until recovery, compatibility, signing and idle handoff are verified.
