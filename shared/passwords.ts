// Passwords and passkeys for your own browsing (the Browser page of the desktop app), as the server and the pages share
// them. A password's value is never in any of these: no route returns one. Values move only between the desktop app's
// main process and the server over their private channel, and from main to this computer's own page through the window's
// bridge (desktop/preload.cjs), on a press: Show, Copy, filling, saving from the bar.

/** The kinds of key store the desktop app can seal the vault's key with (Electron's names on Linux), or none. */
export type VaultStore = 'keychain' | 'dpapi' | 'gnome_libsecret' | 'kwallet' | 'kwallet5' | 'kwallet6' | 'basic_text' | 'unknown' | 'none';

/** How a key store is named in what people read (the server's locked lines and the page say the same). */
export function storeName(s: VaultStore | undefined): string {
  if (s === 'keychain') return 'the macOS Keychain';
  if (s === 'dpapi') return 'Windows’ key store (DPAPI)';
  if (s === 'gnome_libsecret') return 'your GNOME keyring';
  if (s === 'kwallet' || s === 'kwallet5' || s === 'kwallet6') return 'KWallet';
  return 'the system’s key store';
}

/** Where the vault's key is (server/connections/vault-key.ts), for the Passwords panel's footer and its settings. */
export interface VaultKeyState {
  /** In the system's key store, in vault.key, locked, or waiting for the store's answer. */
  mode: 'sealed' | 'file' | 'locked' | 'opening';
  /** The store that holds the key (sealed, locked), or the one the app has (file). */
  store?: VaultStore;
  /**
   * Why the key is in a file: no desktop app (`no-app`), no key store the app can use (`no-store`), the switch is off
   * (`off`), a server without the app used this folder lately (`headless`), or sealing failed (`failed`, see `error`).
   */
  why?: 'no-app' | 'no-store' | 'off' | 'headless' | 'failed';
  /** When a server without the app last used this data folder (ms). */
  headlessAt?: number;
  /** Why sealing failed, or what the store said when it refused. */
  error?: string;
  /** In the desktop app with a real key store: the switch can seal the key. */
  canSeal: boolean;
  /** The switch: on, off, or deciding by itself (auto). */
  switch: 'on' | 'off' | 'auto';
  /** A recovery key saved for the current key, for an earlier one (the key was replaced since), or none. */
  recovery: 'none' | 'current' | 'old';
  recoveryAt?: number;
  /** The offer to save one was put away. */
  offerDismissed?: boolean;
  /** A locked vault's line: the cause and the fix. */
  message?: string;
}

/** A saved sign-in as pages see it: never its password. */
export interface LoginView {
  id: string;
  /** The site it is for: its host, with the port when not its scheme's own (siteOf); it fills nowhere else. */
  host: string;
  /** Where it was saved (https://host[:port]). */
  origin: string;
  /** Null while the vault is locked. */
  username: string | null;
  note: string;
  /** Agents may use it: two keys in the vault, by name only (`agentNames`). */
  agent: boolean;
  agentNames?: { username?: string; password: string };
  createdAt: number;
  updatedAt: number;
  usedAt?: number;
  /** The last breach check: how many times the password was seen in breaches (0: not found), and when. */
  breached?: number;
  checkedAt?: number;
}

export interface PasswordsList {
  logins: LoginView[];
  /** Sites you said never to offer for (Never for this site). */
  never: { host: string; at: number }[];
  vault: VaultKeyState;
}

/** What an import found in a file, or did (`dry`: counted only). */
export interface ImportCounts {
  /** The program the file looks like it came from (chrome, edge, firefox, safari, bitwarden, 1password), or csv. */
  format: string;
  /** New sign-ins (to add, or added). */
  added: number;
  /** Already saved (the same site and username): left as they are. */
  same: number;
  /** Rows without an address, a username or a password, or not a web sign-in. */
  skipped: number;
  /** Rows with a one-time code (TOTP), which is not imported. */
  otp: number;
  total: number;
  dry: boolean;
}

/** A sign-in the bar offers to save (`save`) or to update (`update`): its site and username, never its password. */
export interface PendingSignin {
  id: string;
  /** The tab it was typed in (the id the page knows it by). */
  target: string;
  host: string;
  username: string;
  kind: 'save' | 'update';
}

/** A tab's sign-in fields, as the desktop app saw them: for the key chip. */
export interface TabFields {
  target: string;
  /** The page's site (its main frame's host). */
  host: string;
  /** A password field shows somewhere in the page. */
  password: boolean;
  /** A sign-up form (a new-password field): the chip offers a strong password. */
  signup: boolean;
}

/** What passkeys can do in this app (desktop/passwords.cjs): only what Chromium offers, said plainly. */
export interface PasskeyState {
  platform: 'mac' | 'windows' | 'linux';
  /** Security keys reported as available by the desktop browser. */
  securityKeys: boolean;
  /** The computer's own: Windows Hello; on a Mac, Touch ID is off (it needs Apple's signing, which this Hydor does not have). */
  platformAuth: 'windows-hello' | 'touch-id-off' | 'none';
  /** Direct app integration with another provider: none. A full browser window handles its own methods. */
  synced: false;
  /** A full browser window handles sign-in; Hydor does not read its passkeys. */
  browserWindow?: boolean;
}

/** The longest password, username and note kept. */
/**
 * A sign-in's site: the address's host with its port, as `URL.host` (and a page's `location.host`) gives it, so two apps
 * on this computer on different ports never share a sign-in; a site on its scheme's own port (https on 443) is its host
 * name alone. '' for an address that is not http or https.
 */
export function siteOf(url: string): string {
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    const h = u.hostname.toLowerCase().replace(/\.$/, '');
    return h && u.port ? `${h}:${u.port}` : h;
  } catch {
    return '';
  }
}

export const LOGIN_LIMITS = { password: 4096, username: 500, note: 2000 } as const;
