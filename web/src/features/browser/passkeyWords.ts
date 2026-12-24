import type { PasskeyState } from '@shared/passwords';

/** Describe the desktop's capability report without assuming an authenticator is available. */
export function passkeyWords(p: Pick<PasskeyState, 'securityKeys' | 'platformAuth' | 'browserWindow'> | null): string {
  if (!p) return 'Checking…';
  if (!p.securityKeys) return 'Passkeys are not available in this browser.';
  if (p.browserWindow) return 'Complete passkey sign-in in the browser window. Your browser determines which methods are available.';
  if (p.platformAuth === 'windows-hello') return 'Windows Hello and security keys work. Passkeys kept on your phone or in another app are not reachable here.';
  if (p.platformAuth === 'touch-id-off') return 'Security keys work. Touch ID is off: it needs Apple’s signing for this app, which this copy of Hydor does not have.';
  return 'Security keys work. Passkeys kept on your phone or in another app are not reachable here.';
}
