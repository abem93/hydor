# Explain refused socket creation

## Verified gap and correction

The clean runner candidate's selected Linux platform suite successfully reaches its generated loopback server outside the confidential sandbox. The protected command fails without receiving the fixture response, but prints `/bin/bash: socket: Operation not permitted`. The existing network-refusal classifier recognizes connection-time EPERM, not socket-creation EPERM, so the existing explanation is omitted. Evidence: /tmp/hydor-qa-disk/hydor-runner-ipc-after-y0ghdqso/proof.json and the retained runner-ipc-after.log.

The narrow added unit regression fails before the runtime correction: /tmp/hydor-check-zrlr8chs/run.log. Extend only the existing connect/socket EPERM wording alternatives. Keep unrelated file-permission errors and successful socket output false. This changes the explanatory context given to a confidential command's caller, not the sandbox, approval policy, network filter or ability to connect.

The prescribed Mac changed-file check passes types, classifier and guide tests at /tmp/hydor-check-1ucprl7r/run.log. All eight guide languages explain the existing behavior, including an Ask example. There are no new on-screen strings, API routes or settings; CPU-only shipped-vector generation reports zero missing vectors.

Actual Linux modified-source acceptance passes types and all six platform, confidential, classifier and process/socket isolation suites: /tmp/hydor-qa-disk/hydor-refusal-after-d6jhicqr/proof.json. Clean-source acceptance remains required. Retain the original generated loopback positive control, require protected failure/no response, and keep the original explanation assertion. No user profiles, real connections, live backend, Keychain, installed app or production system may be used.

The actual Mac platform, classifier and guide selection also passes: /tmp/hydor-check-zk6y6wwt/run.log (types and three suites).
