# Keep the local run wrapper at the process-group root

The clean0.162 full Linux run reports an experiment local-stop failure; its complete output is still pending. An independent macOS run of the original test passes. A generated control forcing a shell to retain a parent process reproduces a missing recorded exit after Stop, although its late diagnostic `ps` then finds the already-killed wrapper and masks the final assertion (`/tmp/hydor-check-6_ep7_aq/run.log`). Do not attribute the entire Linux failure to this control without the full output.

A permanent fixture keeps an outer shell alive unless explicitly replaced. Before the runtime change it deterministically fails the process-group-leader contract: wrapper37748 versus group37747 (`/tmp/hydor-check-4hxza26x/run.log`). All jobs and process queries are generated and private. An earlier fixture template had a shell/TypeScript interpolation error; that run is not reproduction evidence.

Launch tmux runs with `exec bash` so the wrapper replaces the group-leading shell. Detached launches and SSH wrapper defaults stay unchanged. The delayed-start fixture retains its publication pause and replacement-marker refusal, and now verifies the wrapper actually leads the group before Stop. No process-discovery or signaling authorization is broadened. Clean platform, packaged and full-repeat acceptance remain required.

After the runtime correction, macOS types and all five selected suites pass, including the complete experiment suite and original delayed/replaced-start assertions: `/tmp/hydor-check-v18uuciq/run.log`. Linux and complete package/full-repeat acceptance remain pending.
