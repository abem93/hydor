# Require explicit isolation before GUI fixture setup

The environment allowlist intentionally drops inherited flags. One private diagnostic incorrectly supplied its no-Keychain flag outside that allowlist. Its owned process tree was stopped. It used generated scratch data; the native supervisor routes scratch vault requests to a separate test service. No sealed metadata file was created. This does not establish whether a test-service item was created; no system Keychain was queried to investigate or clean it. The scope and limits are recorded in gui-fixture-keychain-guard.json.

Make every GUI workspace invocation require HYDOR_TEST_NO_KEYCHAIN=1 before filesystem setup and always set nativeVault=false. Protected-vault acceptance remains a separate native-headless fixture with the production namespace compiled out. Production vault behavior is unchanged.

The regression preload refuses fixture-folder creation, preventing any native launch even against the old code. Missing, zero and invalid flags must fail at the explicit isolation guard; only the exact flag reaches the deliberately blocked setup. It fails before the fix (/tmp/hydor-check-m1itpj6l/run.log) and passes after it, with environment/host checks (/tmp/hydor-check-qns4pc0d/run.log). No private values are recorded.
