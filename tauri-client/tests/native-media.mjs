// Uses only the owned generated-data workspace harness and excludes Keychain access.
process.env.HYDOR_MEDIA_ONLY='1';
await import('./native-workspace.mjs');
