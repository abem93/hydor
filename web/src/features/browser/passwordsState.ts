// Passwords for your own browsing, for the page: the list and its changes over the routes (no route ever carries a
// password), and everything with a password's value through the desktop app's bridge (desktop/preload.cjs
// `hydorDesktop.passwords`), on this computer's own page only: Show, Copy, filling a tab, Add or edit, Save from the bar.
// The bar's questions and each tab's sign-in fields come from the app (desktop/passwords.cjs); the vault key's switch and
// recovery key too (`hydorDesktop.vault`). Passwords.tsx draws the panel, the bar, the key chip and the settings.
import { useEffect } from 'react';
import { BROWSING_KEY, type BrowserEvent } from '@shared/browser';
import { create } from 'zustand';
import type { ImportCounts, LoginView, PasskeyState, PasswordsList, PendingSignin, TabFields, VaultKeyState } from '@shared/passwords';
import { api, del, enc, patch, post } from '../../lib/api';
import { onFeatureEvent } from '../../lib/featureEvents';
import { live } from '../../lib/ws';
import { machineId } from '../../lib/machine';
import { toast } from '../../lib/store';

interface Bridge {
  tab(target: string): Promise<TabFields | null>;
  onTab(fn: (t: TabFields) => void): () => void;
  pending(): Promise<PendingSignin[]>;
  onPending(fn: (p: PendingSignin) => void): () => void;
  onPendingGone(fn: (p: { id: string }) => void): () => void;
  pendingShow(id: string): Promise<string>;
  pendingSave(id: string, username?: string, password?: string): Promise<{ login: LoginView }>;
  pendingNever(id: string): Promise<boolean>;
  pendingDismiss(id: string): Promise<boolean>;
  fill(target: string, id: string): Promise<{ filled: number }>;
  suggest(target: string): Promise<{ filled: number }>;
  reveal(id: string): Promise<string>;
  copy(id: string, what?: 'username' | 'password'): Promise<boolean>;
  save(fields: { id?: string; url?: string; username?: string; password?: string; note?: string }): Promise<{ login: LoginView }>;
  importPick(): Promise<{ token: string; name: string } | null>;
  importTrash(token: string): Promise<boolean>;
  passkeys(): Promise<PasskeyState>;
}
interface VaultBridge {
  state(): Promise<{ state: VaultKeyState }>;
  setSwitch(on: boolean): Promise<{ state: VaultKeyState }>;
  newKey(): Promise<{ state: VaultKeyState }>;
  saveRecoveryKey(): Promise<{ path: string } | null>;
  useRecoveryKey(text?: string): Promise<{ state: VaultKeyState } | null>;
}
const desk = () => (window as unknown as { hydorDesktop?: { passwords?: Bridge; vault?: VaultBridge } }).hydorDesktop;

/** Passwords work here: the desktop app's window, on this computer's own pages (another machine's pages get nothing). */
export const passwordsHere = (): boolean => !!desk()?.passwords && !machineId;
export const vaultHere = (): boolean => !!desk()?.vault && !machineId;

/** The app's words, without Electron's "Error invoking remote method …" in front. */
export const bridgeError = (e: unknown): string => String(e instanceof Error ? e.message : e).replace(/^Error invoking remote method '[^']+': (?:\w*Error: )?/, '');
const bridge = (): Bridge => {
  const b = desk()?.passwords;
  if (!b || machineId) throw new Error('Saved passwords are in the Hydor desktop app, on this computer');
  return b;
};
const vault = (): VaultBridge => {
  const b = desk()?.vault;
  if (!b || machineId) throw new Error('The vault’s key is set in the Hydor desktop app, on this computer');
  return b;
};
/** A bridge call, its error said in a line; null when it failed. */
async function call<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (e) {
    toast(bridgeError(e), 'error');
    return null;
  }
}

export const usePasswords = create<{
  list: PasswordsList | null;
  /** The vault's key, also without the list (the bar's recovery offer). */
  vault: VaultKeyState | null;
  /** Each of your tabs' sign-in fields, by the tab's id. */
  tabs: Record<string, TabFields>;
  /** The bar's questions waiting. */
  pending: PendingSignin[];
  passkeys: PasskeyState | null;
}>(() => ({ list: null, vault: null, tabs: {}, pending: [], passkeys: null }));

const BASE = '/api/browser/browsing/passwords';

export async function loadPasswords(): Promise<PasswordsList | null> {
  try {
    const list = await api<PasswordsList>(BASE);
    usePasswords.setState({ list, vault: list.vault });
    return list;
  } catch {
    return null;
  }
}
export async function loadVault(): Promise<VaultKeyState | null> {
  try {
    const v = await api<VaultKeyState>(`${BASE}/vault`);
    usePasswords.setState({ vault: v });
    return v;
  } catch {
    return null;
  }
}
const takeVault = (r: { state: VaultKeyState } | null) => {
  if (r?.state) usePasswords.setState((s) => ({ vault: r.state, list: s.list ? { ...s.list, vault: r.state } : s.list }));
  return r?.state ?? null;
};

/**
 * Listens while the Browser page is open: the list's changes (any device's), and from the desktop app each tab's fields
 * and the bar's questions. Reads the list, the vault's state and the questions waiting once.
 */
export function usePasswordsLive(on: boolean) {
  usePasskeysLive(on);
  useEffect(() => {
    if (!on) return;
    void loadPasswords();
    const offs = [onFeatureEvent('passwords', () => void loadPasswords())];
    if (passwordsHere()) {
      const b = bridge();
      void b.pending().then((pending) => usePasswords.setState({ pending }), () => {});
      offs.push(
        b.onTab((t) => usePasswords.setState((s) => ({ tabs: { ...s.tabs, [t.target]: t } }))),
        b.onPending((p) => usePasswords.setState((s) => ({ pending: [...s.pending.filter((x) => x.id !== p.id), p] }))),
        b.onPendingGone((g) => usePasswords.setState((s) => ({ pending: s.pending.filter((x) => x.id !== g.id) }))),
      );
    }
    return () => offs.forEach((f) => f());
  }, [on]);
}

/** Subscribe only to personal-browser ownership/open changes, never its frames or page updates. */
export function listenPasskeys(): () => void {
  if (!passwordsHere()) return () => {};
  let mode: string | undefined;
  const off = onFeatureEvent('browser', (event) => {
    const data = event.data as BrowserEvent;
    if (event.key !== BROWSING_KEY || data.type !== 'state') return;
    const next = data.view.open ? data.view.driver : 'closed';
    if (mode === next) return;
    mode = next;
    void loadPasskeys(true);
  });
  const offStatus = live.onStatus((up) => {
    mode = undefined;
    if (up) void loadPasskeys(true);
    else {++passkeyRead; usePasswords.setState({passkeys: null});}
  });
  const offSocket = live.sub(BROWSING_KEY);
  void loadPasskeys(true);
  return () => {off(); offStatus(); offSocket();};
}

export function usePasskeysLive(on = true) {
  useEffect(() => {if (on) return listenPasskeys();}, [on]);
}

let passkeyRead = 0;
/** The latest native read wins across browser restarts and control handoffs. */
export async function loadPasskeys(force = false) {
  if (!passwordsHere() || (!force && usePasswords.getState().passkeys)) return;
  const read = ++passkeyRead;
  if (force) usePasswords.setState({ passkeys: null });
  try {
    const passkeys = await bridge().passkeys();
    if (read === passkeyRead) usePasswords.setState({ passkeys });
  } catch {}
}

/** A tab's fields, asked again (a tab that came to the front: the app sends changes only). */
export async function loadTabFields(target: string) {
  if (!passwordsHere()) return;
  try {
    const t = await bridge().tab(target);
    if (t) usePasswords.setState((s) => ({ tabs: { ...s.tabs, [t.target]: t } }));
  } catch {}
}

/** The saved sign-ins for a site (exact host). */
export const loginsFor = (list: PasswordsList | null, host: string): LoginView[] => (list ? list.logins.filter((l) => l.host === host) : []);

// ---- what the routes do ---------------------------------------------------------------------------------------------

export const setAgentUse = (id: string, agent: boolean) => patch<{ login: LoginView }>(`${BASE}/${enc(id)}`, { agent }).then(() => loadPasswords());
export const setNote = (id: string, note: string) => patch<{ login: LoginView }>(`${BASE}/${enc(id)}`, { note }).then(() => loadPasswords());
export const deleteLogin = (id: string) => del(`${BASE}/${enc(id)}`).then(() => loadPasswords());
export const removeNever = (host: string) => del(`${BASE}/never/${enc(host)}`).then(() => loadPasswords());
export async function checkBreaches(): Promise<{ id: string; count: number }[]> {
  const r = await post<{ results: { id: string; count: number }[] }>(`${BASE}/breaches`, {});
  await loadPasswords();
  return r.results;
}
export const importCounts = (token: string, dry: boolean) => post<ImportCounts>(`${BASE}/import`, { token, dry });
export const retryVault = () => post<VaultKeyState>(`${BASE}/vault/retry`).then((v) => (takeVault({ state: v }), void loadPasswords(), v));
export const dismissRecoveryOffer = () => post<VaultKeyState>(`${BASE}/vault/offer`, { action: 'dismiss' }).then((v) => takeVault({ state: v }));

// ---- what goes through the desktop app ------------------------------------------------------------------------------

export const revealPassword = (id: string) => call(() => bridge().reveal(id));
export async function copyLogin(id: string, what: 'username' | 'password') {
  if (await call(() => bridge().copy(id, what))) toast(what === 'password' ? 'Password copied. It leaves the clipboard in 30 seconds.' : 'Username copied');
}
export async function saveLogin(fields: { id?: string; url?: string; username?: string; password?: string; note?: string }): Promise<LoginView | null> {
  const r = await call(() => bridge().save(fields));
  if (r) void loadPasswords();
  return r?.login ?? null;
}
export async function fillLogin(target: string, id: string) {
  const r = await call(() => bridge().fill(target, id));
  if (r && !r.filled) toast('No sign-in field of this site is on the page', 'error');
}
export async function suggestPassword(target: string) {
  if (await call(() => bridge().suggest(target))) toast('A strong password is in the form. Hydor offers to save it when you sign up.');
}
export const pendingShow = (id: string) => call(() => bridge().pendingShow(id));
export async function answerPending(p: PendingSignin, how: 'save' | 'never' | 'no', username?: string) {
  const b = bridge();
  const r = await call<unknown>(() => (how === 'save' ? b.pendingSave(p.id, username) : how === 'never' ? b.pendingNever(p.id) : b.pendingDismiss(p.id)));
  usePasswords.setState((s) => ({ pending: s.pending.filter((x) => x.id !== p.id) }));
  if (r && how === 'save') toast(p.kind === 'update' ? 'Password updated' : 'Password saved');
  if (how !== 'no') void loadPasswords();
}
export const pickImport = () => call(() => bridge().importPick());
export const trashImport = (token: string) => call(() => bridge().importTrash(token));

export const vaultSwitch = async (on: boolean) => takeVault(await call(() => vault().setSwitch(on)));
export const vaultNewKey = async () => {
  const s = takeVault(await call(() => vault().newKey()));
  void loadPasswords();
  return s;
};
export async function saveRecoveryKey() {
  const r = await call(() => vault().saveRecoveryKey());
  if (r) {
    toast('Recovery key saved. Keep it somewhere other than this computer.');
    void loadVault();
  }
  return r;
}
export async function openWithRecoveryKey() {
  const s = takeVault(await call(() => vault().useRecoveryKey()));
  if (s) {
    toast('The vault is open again');
    void loadPasswords();
  }
  return s;
}
