# Linux network isolation and local brokers

## Verified gap

The Linux network namespace blocked a generated TCP request but permitted the same confidential Full access command to reach a generated Unix-socket relay that forwarded to that TCP fixture. No real account, production service or user data was involved. The before probe is retained in the private QA directory as confidential-probe.log. The before regression in netcut-before.log fails the relay-refusal assertion after successful outside controls and child readiness.

A resolver trace separately found /run/systemd/resolve/io.systemd.Resolve. No-default-route evidence alone is insufficient to establish offline execution. Historical Linux QA records saying externalNetworkAvailable:false checked IP routing only; read them with this correction. Original raw records and archived checksums remain unchanged. No credential or profile was copied into the VM.

## Correction and scope

Confidential and restricted-account bubblewrap commands combine the existing network namespace with a native-ABI seccomp filter. It refuses new sockets, connection/listener operations and io_uring entry points; only private Unix stream/seqpacket socket pairs remain available. Datagram pairs are refused because they can address other sockets. A private PID namespace restricts visibility of outside process handles. Unknown or incompatible architectures fail closed. The probe tests the real wrapper, not just bubblewrap's presence.

The filter is piped to bubblewrap without a writable policy file. Original stdin and the code-step RPC descriptor remain available; bubblewrap consumes and closes the temporary filter descriptor. Arguments stay literal. Code steps and isolated TeX commands use the wrapper. Ordinary network-enabled commands retain their behavior.

The web-app registry build deliberately runs a bounded local registry proxy and listener. Applying the blanket filter there broke its approved registry path; that attempted change was reverted and the existing build-box test passes again. This remains a boundary for separate proxy/project-socket review, not coverage of every bubblewrap caller. Intentional ctx callbacks remain mediated by the existing host callback and approvals.

A network cut is not a filesystem confidentiality boundary: Full access retains existing file writes, and other trusted host programs may react to those files. Inherited authorized pipes and existing model-endpoint trust remain relevant. Unsupported owner environments retain existing per-command approval fallback; restricted accounts cannot silently fall back.

## Evidence and limits

Actual ARM64 Debian passes the 12-suite isolation/app/TeX/goals/Lean run in netcut-after.log (types plus 12 tests, 261 seconds). Four further suites in netcut-rpc.log pass real JavaScript/Python ctx replies and rejection propagation, app flow, process lifecycle, and TCP/Unix refusal (103 seconds). These are modified-source diagnostics, not clean-commit release acceptance.

Process tests require child readiness, preserve stdin/fd3, exercise child spawning and private stream/seqpacket pairs, refuse datagram pairs, keep metacharacters literal, refuse malformed policies before execution and verify descendant stopping. Missing isolation fails with HYDOR_REQUIRE_NETCUT_TEST=1. Mac owner Seatbelt separately passes controlled TCP/Unix refusal with outside positive controls; Linux-only code execution is explicitly skipped on Mac.

The pure filter interpreter checks x64 and ARM64 layouts. Only ARM64 has actual Linux-kernel evidence; x64 kernel execution is unverified. No actual GPU or real provider was used. The VM has no host mounts and now also has a guest-wide outbound guard; the relay's positive controls are essential because an outbound guard alone could hide this bug.

Clean-source Linux, exact-source Tauri packaging/native acceptance, remaining full-suite failures, provider/OS/iPad tests, recovery and idle handoff remain release gates. No installed bundle, live backend, vault, connection, review or production system changed.

The prescribed Mac changed-file check passes types and 12 selected suites at /tmp/hydor-check-807v7x_5/run.log. The broader Mac run is retained at /tmp/hydor-check-9fdhddtl/run.log: 40/48 passed, eight app suites failed. Several exercise code steps that the unchanged Mac path explicitly refuses without bubblewrap. The lab suite also reports a repository/worktree project assertion; this remains untriaged and is not waived as an environment failure. Full app execution requires wider real Linux acceptance before this patch is promoted.

Separately, generated image and voice installer suites pass unchanged on the clean d3a5c395 baseline using disk-backed scratch storage: /tmp/hydor-qa-disk/hydor-release-disk-uby5mi8u/proof.json and the private release-disk.log. Their earlier RAM-backed temp space failures need no application-code change. This resolves only those two prior release findings.
