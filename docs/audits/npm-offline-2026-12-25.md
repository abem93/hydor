# Offline npm advisory checkpoint · 25 December 2026

The three tracked npm lockfiles at `a79b9c16606d02559c12b49a3d4f93232716040b` have zero known-advisory matches in the retained OSV npm snapshot, last modified 25 December 2026 at 15:18:55 UTC. This is a dependency-advisory checkpoint, not a blanket source or application safety clearance. [Structured evidence](npm-offline-2026-12-25.json).

| Lockfile | Extracted unique package versions | Missing or extra versions | Matches |
|---|---:|---:|---:|
| Root | 710 | 0 | 0 |
| Desktop | 261 | 0 | 0 |
| Generated crews fixture | 65 | 0 | 0 |

Counts are per lockfile, including development/optional entries; overlapping versions are counted in each lockfile. Exact extraction sets were compared with each lockfile, not inferred from a success exit code.

OSV-Scanner 2.8.1 ran with `scan source --offline --no-resolve --all-packages --config=<empty generated configuration> -L <manifest-only copy>`. It ran as UID1000 in the existing isolated QA VM, with a loopback-only network namespace, no IP default route, no Mac filesystem mounts, private home/data folders and read-only cgroups. No dependency code, install/fix command, call analysis or `npm audit` request ran. No project information was uploaded. The existing QA driver was restored and the VM independently confirmed stopped.

The public database has 234,864 records. Generated lodash 4.17.20 / 4.17.21 controls prove that the selected advisory `GHSA-35jh-r3h4-6jhm` is detected before its recorded fix and absent afterward. The latter control still reports other advisories; it is not a general safe-version assertion.

The Linux ARM64 scanner digest matches the official release API, checksum file and provenance subject. The provenance signature was not cryptographically verified. Scanner/database hashes, reports, controls and exact driver scripts are retained outside the app. Downloaded tools and data are not application runtime resources.

[OSV public database](https://google.github.io/osv.dev/data/), [official offline-mode instructions](https://google.github.io/osv-scanner/usage/offline-mode/) and [scanner release](https://github.com/google/osv-scanner/releases/tag/v2.8.1) document the sources and offline command. Exact npm-name/version matching does not prove absence of unreported bugs, exploitability or native binary vulnerabilities. Existing Rust/source/runtime audits and physical/idle recovery handoff remain separately scoped.
