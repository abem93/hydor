# Workstation integration evaluation

Reviewed against personal-fork source `0d802d877225dcba9ae3981297c2a7d6ed687629` on 24 December 2026. This is a source and tool-selection review, not live-service acceptance. No service messages, database connections, installations, account changes or production writes were made.

## Reuse decisions

| Integration | Existing source | Decision and remaining acceptance |
| --- | --- | --- |
| GitHub | `catalog/connections/github.json`: remote HTTP MCP, fine-grained personal token | Retain the existing connection and Git/PR UI. After vault recovery, verify read-only repository and review retrieval on an authorized test repository. Posting and merging are not part of that check; PR merges remain human-only. |
| Linear | `catalog/connections/linear.json`: remote HTTP MCP with OAuth | Retain the existing OAuth connection. Verify callback/reconnect and read-only issue retrieval after recovery; no replacement client or issue mutations are needed. |
| Slack | `catalog/connections/slack-bot.json`: stdio package using bot/workspace fields; `shared/chat-apps.ts`: separate chat-app setup | Keep connected Slack tools distinct from the chat transport. Retain explicit scopes and existing approval/delegation behavior. Validate a chosen test channel read-only; do not send messages as a migration test. |
| PostgreSQL | `catalog/connections/postgres.json`: `uvx postgres-mcp --access-mode=restricted`, vault-kept database URI | Reuse the existing connector for tool access and existing terminal for `psql`. The upstream maintainer documents restricted mode as read-only transactions with execution-time constraints. Verify the actual database role and approved target too; do not treat a client setting as a substitute for database permissions. [Connector access modes](https://github.com/crystaldba/postgres-mcp#access-mode), [PostgreSQL privileges](https://www.postgresql.org/docs/current/sql-grant.html). |
| MySQL | No MySQL catalog entry in the reviewed source; existing per-session terminal can host a separately installed SQL client | Prefer MySQL Shell for terminal access and DBeaver for an optional desktop database GUI. A new SQL editor, database protocol or unreviewed MCP adapter is unnecessary for this decision. MySQL Shell provides an SQL interface and Apple Silicon packages; DBeaver supports both MySQL and PostgreSQL with macOS/Linux distributions. [MySQL Shell](https://dev.mysql.com/downloads/shell/), [DBeaver MySQL](https://dbeaver.com/docs/dbeaver/Database-driver-MySQL/), [DBeaver PostgreSQL](https://dbeaver.com/docs/dbeaver/Database-driver-PostgreSQL/), [DBeaver platforms](https://dbeaver.io/download/). |

## Host, iPad and credentials

CLI clients run on the host through the existing per-session terminal, which already follows the worktree/working-directory location. The iPad uses that terminal through the shared web frontend. DBeaver is an optional desktop GUI; use the existing full-desktop fallbacks if its GUI is needed remotely. This choice adds no remote desktop protocol and does not imply DBeaver runs in an iPad browser.

The current shell PATH contains `psql` and `gh`; it does not resolve `mysql`, `mysqlsh` or `uvx`. This is a shell lookup only, not proof of the managed app's login environment or an installation failure. No missing tools were installed. PostgreSQL connector runtime availability and MySQL client installation remain explicit setup/acceptance items.

Retain the Node connection/vault infrastructure and private Tauri sign-in. Do not copy or export existing credentials to tools. Existing `run_with_secrets` accepts only keys allowed for commands, and connection delegation restricts exact connection/tool pairs; retain those boundaries. The real recovery import must complete before claiming saved integrations survived the handoff.

For database inspection, the database owner must provide a role limited to the approved read scope. Both PostgreSQL and MySQL distinguish read privileges from write/administrative privileges. A GUI read-only switch is additional protection, not our authorization boundary. No role creation or privilege changes are authorized on production by this evaluation. [PostgreSQL privileges](https://www.postgresql.org/docs/current/sql-grant.html), [MySQL privileges](https://dev.mysql.com/doc/refman/8.4/en/privileges-provided.html), [DBeaver read-only controls](https://dbeaver.com/docs/dbeaver/Managing-security-restrictions-for-database-connection/).

## Remaining gate

The Slack stdio package and PostgreSQL `uvx` target are unversioned in the existing catalog. Catalog probe dates do not establish current package provenance or advisory clearance. Review and pin an external tool's selected release before deployment; a root lockfile audit does not cover dynamically resolved tools. No package was fetched or silently substituted here. A future MySQL MCP entry needs the same review plus generated-database permission and lifecycle tests before it can be advertised as built in.

The shared source currently passes Linux build, typecheck and 808/808 default suites; the twelve optional NEEDS suites remain excluded. This provides shared-code regression evidence, not live-provider or database acceptance. After human recovery import and an idle, backed-up handoff, validate the retained connections using authorized read-only targets, with no production writes and no automatic message posting. See [current regression evidence](audits/linux-complete-4ced0e26.json) and the [workstation plan](audits/workstation-plan.md).
