import assert from 'node:assert/strict';
import { passkeyWords } from './passkeyWords';

assert.equal(passkeyWords(null), 'Checking…', 'Loading must not advertise security keys');
for (const platformAuth of ['none', 'touch-id-off', 'windows-hello'] as const) {
  assert.equal(passkeyWords({ securityKeys: false, platformAuth }), 'Passkeys are not available in this browser.', 'Unavailable capabilities take precedence over platform labels');
}
assert.match(passkeyWords({ securityKeys: true, platformAuth: 'windows-hello' }), /^Windows Hello and security keys work\./);
assert.match(passkeyWords({ securityKeys: true, platformAuth: 'touch-id-off' }), /^Security keys work\. Touch ID is off:/);
assert.match(passkeyWords({ securityKeys: true, platformAuth: 'none' }), /^Security keys work\. Passkeys kept on your phone/);
console.log('Passkey capability descriptions passed');

const windowWords = 'Complete passkey sign-in in the browser window. Your browser determines which methods are available.';
for (const platformAuth of ['none', 'touch-id-off', 'windows-hello'] as const) {
  assert.equal(passkeyWords({securityKeys: true, platformAuth, browserWindow: true}), windowWords, 'A full browser owns its authenticator choices');
  assert.equal(passkeyWords({securityKeys: false, platformAuth, browserWindow: true}), 'Passkeys are not available in this browser.', 'Unavailable wins over inconsistent window metadata');
}
