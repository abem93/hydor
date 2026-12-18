// Passwords for your own browsing (passwords.ts has what they do): the Passwords panel (/browser?panel=passwords, Menu →
// Passwords), the bar's Save password? and its recovery-key offer, the Passwords chip in the address bar (one of PageChips'), and the Passwords group
// of Settings → Browser. A password shows only on a press (Show), through the desktop app; what people saved (sites,
// usernames, notes) is theirs and is not translated.
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Bot, Copy, Eye, EyeOff, FileKey, Fingerprint, KeyRound, Lock, Pencil, Plus, Save, Search, ShieldAlert, ShieldCheck, Sparkles, Trash2, Upload, X } from 'lucide-react';
import { siteOf, storeName, type ImportCounts, type LoginView, type PendingSignin, type VaultKeyState } from '@shared/passwords';
import type { BrowserTab } from '@shared/browser';
import { Badge, Button, cx, Dialog, IconButton, inputCls, Popover, Switch, Throbber, useConfirm } from '../../components/ui';
import { LOCALE } from '../../i18n/locale';
import { go } from '../../lib/nav';
import { toast } from '../../lib/store';
import { Group, Row } from '../settings/kit';
import { BarRow } from './BarQueue';
import { savePrefs, usePrefs } from './browsing';
import { Note, Panel } from './Panel';
import {
  answerPending,
  checkBreaches,
  copyLogin,
  deleteLogin,
  dismissRecoveryOffer,
  fillLogin,
  importCounts,
  loadPasskeys,
  loadVault,
  loginsFor,
  openWithRecoveryKey,
  passwordsHere,
  vaultHere,
  pendingShow,
  pickImport,
  removeNever,
  retryVault,
  revealPassword,
  saveLogin,
  saveRecoveryKey,
  setAgentUse,
  setNote,
  suggestPassword,
  trashImport,
  usePasswords,
  vaultNewKey,
  vaultSwitch,
} from './passwordsState';

const day = (ms: number) => new Date(ms).toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });

/** Where the vault's key is, in a sentence. */
export function vaultWords(v: VaultKeyState | null): string {
  if (!v) return '';
  if (v.mode === 'locked') return v.message ?? 'The vault is locked.';
  if (v.mode === 'opening') return v.message ?? 'The vault is opening.';
  const store = storeName(v.store);
  if (v.mode === 'sealed') return `The vault’s key is kept in ${store}.`;
  if (v.why === 'no-app') return 'The vault’s key is in a file next to the database (vault.key): this server runs without the desktop app.';
  if (v.why === 'no-store') return 'The vault’s key is in a file next to the database (vault.key): this computer has no key store Hydor can use.';
  if (v.why === 'off') return 'The vault’s key is in a file next to the database (vault.key), as you chose.';
  if (v.why === 'headless' && v.headlessAt) return `The vault’s key is in a file next to the database (vault.key): a server without the desktop app used this data folder on ${day(v.headlessAt)}, so Hydor left it there.`;
  if (v.why === 'failed') return `The vault’s key is in a file next to the database (vault.key): it could not be put in ${store} (${v.error ?? 'no reason given'}).`;
  return 'The vault’s key is in a file next to the database (vault.key).';
}

/** A strong password made in the page (Add a password): 20 characters, each kind at least once. */
function makePassword(): string {
  const sets = ['abcdefghijkmnopqrstuvwxyz', 'ABCDEFGHJKLMNPQRSTUVWXYZ', '23456789', '-_.!@#$%?'];
  const all = sets.join('');
  /** A whole number below n, from the browser's random numbers, without a bias. */
  const below = (n: number) => {
    const r = new Uint32Array(1);
    const lim = Math.floor(0x100000000 / n) * n;
    do crypto.getRandomValues(r);
    while (r[0] >= lim);
    return r[0] % n;
  };
  const out = sets.map((s) => s[below(s.length)]);
  while (out.length < 20) out.push(all[below(all.length)]);
  for (let i = out.length - 1; i > 0; i--) {
    const j = below(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.join('');
}

// ---- the panel ----------------------------------------------------------------------------------------------------------

export function PasswordsPanel({ onClose }: { onClose: () => void }) {
  const list = usePasswords((s) => s.list);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const [edit, setEdit] = useState<LoginView | 'new' | null>(null);
  const [checking, setChecking] = useState(false);
  const [importing, setImporting] = useState<{ token: string; name: string } | null>(null);
  const [confirm, confirmNode] = useConfirm();
  const here = passwordsHere();
  const v = list?.vault ?? null;
  const locked = v?.mode === 'locked' || v?.mode === 'opening';
  const shown = useMemo(() => {
    const words = q.trim().toLowerCase();
    const all = list?.logins ?? [];
    return words ? all.filter((l) => l.host.includes(words) || (l.username ?? '').toLowerCase().includes(words) || l.note.toLowerCase().includes(words)) : all;
  }, [list, q]);
  const breached = (list?.logins ?? []).filter((l) => (l.breached ?? 0) > 0).length;

  const check = async () => {
    setChecking(true);
    try {
      const r = await checkBreaches();
      const found = r.filter((x) => x.count > 0).length;
      toast(found ? `${found} of your passwords were found in data breaches` : 'None of your passwords were found in known data breaches', found ? 'error' : 'info');
    } catch (e) {
      toast(e instanceof Error ? e.message : String(e), 'error');
    } finally {
      setChecking(false);
    }
  };
  const startImport = async () => {
    const f = await pickImport();
    if (f) setImporting(f);
  };

  return (
    <Panel
      title="Passwords"
      onClose={onClose}
      actions={
        here && !locked ? (
          <IconButton label="Add a password" size="sm" onClick={() => setEdit('new')}>
            <Plus size={16} />
          </IconButton>
        ) : undefined
      }
    >
      {!here && <Note>Saved passwords are kept and filled by the Hydor desktop app, on this computer. Open the Browser page there.</Note>}
      {v && locked && <VaultLockedBox v={v} />}
      {here && !locked && (
        <>
          <div className="space-y-2 px-4 pt-3 pb-2">
            <label className="relative block">
              <Search size={14} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-fg-3" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search passwords" aria-label="Search passwords" className={cx(inputCls, 'h-8.5 pl-8 text-[13.5px]')} />
            </label>
            <div className="-ml-2 flex flex-wrap items-center gap-1">
              <Button size="sm" variant="ghost" icon={checking ? <Throbber size={13} /> : <ShieldCheck size={14} />} disabled={checking || !list?.logins.length} onClick={() => void check()}>
                Check for breaches
              </Button>
              <Button size="sm" variant="ghost" icon={<Upload size={14} />} onClick={() => void startImport()}>
                Import…
              </Button>
            </div>
            {breached > 0 && (
              <div className="flex items-start gap-2 rounded-lg bg-err/8 px-2.5 py-2 text-[12.5px] leading-snug text-err">
                <ShieldAlert size={14} className="mt-0.5 shrink-0" />
                <span>{breached === 1 ? 'One of your passwords was found in a data breach: change it on its site, then here.' : `${breached} of your passwords were found in data breaches: change them on their sites, then here.`}</span>
              </div>
            )}
          </div>
          {list && !list.logins.length && <Note>No passwords saved yet. When you sign in on a site, a bar above the page offers to save it; Import… brings in the ones you exported from another browser or password manager.</Note>}
          {list && list.logins.length > 0 && !shown.length && <Note>No password matches.</Note>}
          <div>
            {shown.map((l) => (
              <LoginRow key={l.id} l={l} open={open === l.id} onToggle={() => setOpen(open === l.id ? null : l.id)} onEdit={() => setEdit(l)} confirm={confirm} />
            ))}
          </div>
          {!!list?.never.length && (
            <div className="border-t border-line px-4 pt-3 pb-2">
              <div className="mb-1.5 text-[12.5px] font-medium text-fg-2">Never offered for</div>
              {list.never.map((n) => (
                <div key={n.host} className="flex h-8 items-center gap-2 text-[13px]">
                  <span translate="no" className="min-w-0 flex-1 truncate">
                    {n.host}
                  </span>
                  <IconButton size="sm" label="Offer to save again on this site" onClick={() => void removeNever(n.host)}>
                    <X size={14} />
                  </IconButton>
                </div>
              ))}
            </div>
          )}
        </>
      )}
      {v && <VaultFooter v={v} />}
      {edit && <LoginDialog login={edit === 'new' ? null : edit} onClose={() => setEdit(null)} />}
      {importing && <ImportDialog file={importing} onClose={() => setImporting(null)} />}
      {confirmNode}
    </Panel>
  );
}

function LoginRow({ l, open, onToggle, onEdit, confirm }: { l: LoginView; open: boolean; onToggle: () => void; onEdit: () => void; confirm: ReturnType<typeof useConfirm>[0] }) {
  const [pw, setPw] = useState<string | null>(null);
  const [note, setNoteText] = useState(l.note);
  useEffect(() => setNoteText(l.note), [l.note]);
  // A password shown goes away when the row closes.
  useEffect(() => {
    if (!open) setPw(null);
  }, [open]);
  const remove = async () => {
    if (!(await confirm({ title: 'Delete this password?', body: `Hydor forgets your password for ${l.host}${l.agent ? ', and agents can no longer use it' : ''}.`, confirm: 'Delete', danger: true }))) return;
    await deleteLogin(l.id);
  };
  return (
    <div className="border-b border-line">
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-bg-2">
        <KeyRound size={15} className="shrink-0 text-fg-3" />
        <span className="min-w-0 flex-1">
          <span translate="no" className="block truncate text-[13.5px]">
            {l.host}
          </span>
          <span translate="no" className="block truncate text-[12px] text-fg-3">
            {l.username || '—'}
          </span>
        </span>
        {(l.breached ?? 0) > 0 && <Badge tone="err">Breached</Badge>}
        {l.agent && (
          <span title="Agents may use it" className="text-fg-3">
            <Bot size={14} />
          </span>
        )}
      </button>
      {open && (
        <div className="space-y-2.5 px-4 pb-3 pl-11 text-[13px]">
          <div className="flex items-center gap-1.5">
            <span className="w-20 shrink-0 text-fg-3">Username</span>
            <span translate="no" className="min-w-0 flex-1 truncate">
              {l.username || '—'}
            </span>
            {!!l.username && (
              <IconButton size="sm" label="Copy username" onClick={() => void copyLogin(l.id, 'username')}>
                <Copy size={14} />
              </IconButton>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-20 shrink-0 text-fg-3">Password</span>
            <span translate="no" className={cx('min-w-0 flex-1 truncate', pw !== null ? 'font-mono text-[12.5px]' : 'tracking-widest text-fg-2')}>
              {pw ?? '••••••••••'}
            </span>
            <IconButton size="sm" label={pw !== null ? 'Hide password' : 'Show password'} onClick={async () => setPw(pw !== null ? null : await revealPassword(l.id))}>
              {pw !== null ? <EyeOff size={14} /> : <Eye size={14} />}
            </IconButton>
            <IconButton size="sm" label="Copy password" onClick={() => void copyLogin(l.id, 'password')}>
              <Copy size={14} />
            </IconButton>
          </div>
          {(l.breached ?? 0) > 0 ? (
            <div className="text-[12.5px] leading-snug text-err">{`Seen ${l.breached!.toLocaleString(LOCALE)} times in data breaches. Change it on the site, then here.`}</div>
          ) : l.checkedAt ? (
            <div className="text-[12.5px] text-fg-3">{`Not found in known data breaches (checked ${day(l.checkedAt)})`}</div>
          ) : null}
          <label className="block">
            <span className="mb-1 block text-fg-3">Note</span>
            <textarea
              translate="no"
              value={note}
              onChange={(e) => setNoteText(e.target.value)}
              onBlur={() => note !== l.note && void setNote(l.id, note)}
              rows={2}
              maxLength={2000}
              className={cx(inputCls, 'h-auto py-2 text-[13px]')}
            />
          </label>
          <div className="flex items-start gap-2.5">
            <Bot size={15} className="mt-0.5 shrink-0 text-fg-3" />
            <div className="min-w-0 flex-1">
              <div>Agents may use it</div>
              <div className="text-[12px] leading-snug text-fg-3">{l.agent ? `Agents type it on ${l.host} only, by name; they never see it.` : 'Off: agents cannot type it anywhere.'}</div>
              {l.agent && l.agentNames && (
                <div translate="no" className="mt-1 space-y-0.5 font-mono text-[11.5px] text-fg-2">
                  {l.agentNames.username && <div>{l.agentNames.username}</div>}
                  <div>{l.agentNames.password}</div>
                </div>
              )}
            </div>
            <Switch on={l.agent} label="Agents may use it" onChange={(on) => void setAgentUse(l.id, on)} />
          </div>
          <div className="-ml-2 flex items-center gap-1">
            <Button size="sm" variant="ghost" icon={<Pencil size={13} />} onClick={onEdit}>
              Edit
            </Button>
            <Button size="sm" variant="ghost" icon={<Trash2 size={13} />} onClick={() => void remove()}>
              Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Add a password, or change one: the site, the username, the password (blank keeps it) and a note. */
function LoginDialog({ login, onClose }: { login: LoginView | null; onClose: () => void }) {
  const [url, setUrl] = useState(login?.origin ?? '');
  const [username, setUsername] = useState(login?.username ?? '');
  const [password, setPassword] = useState('');
  const [note, setNoteText] = useState(login?.note ?? '');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    const saved = await saveLogin({ ...(login ? { id: login.id } : {}), url, username, ...(password ? { password } : {}), note });
    setBusy(false);
    if (saved) onClose();
  };
  return (
    <Dialog
      open
      onClose={onClose}
      title={login ? 'Edit password' : 'Add a password'}
      width={440}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" disabled={busy || !url.trim() || (!login && !password)} onClick={() => void save()}>
            Save
          </Button>
        </>
      }
    >
      <div className="space-y-3 text-[13px]">
        <label className="block">
          <span className="mb-1 block font-medium">Site</span>
          <input translate="no" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" className={inputCls} autoFocus={!login} />
        </label>
        <label className="block">
          <span className="mb-1 block font-medium">Username</span>
          <input translate="no" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="off" className={inputCls} />
        </label>
        <div>
          <span className="mb-1 block font-medium">Password</span>
          <div className="flex items-center gap-1">
            <input translate="no" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" placeholder={login ? 'Leave empty to keep it' : undefined} aria-label="Password" className={cx(inputCls, 'flex-1')} />
            <IconButton size="sm" label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>
              {show ? <EyeOff size={14} /> : <Eye size={14} />}
            </IconButton>
            <IconButton size="sm" label="Suggest a strong password" onClick={() => (setPassword(makePassword()), setShow(true))}>
              <Sparkles size={14} />
            </IconButton>
          </div>
        </div>
        <label className="block">
          <span className="mb-1 block font-medium">Note</span>
          <textarea translate="no" value={note} onChange={(e) => setNoteText(e.target.value)} rows={2} maxLength={2000} className={cx(inputCls, 'h-auto py-2')} />
        </label>
      </div>
    </Dialog>
  );
}

/** Import…: what the file holds first, then Import, then the offer to move the file (plain text) to the trash. */
function ImportDialog({ file, onClose }: { file: { token: string; name: string }; onClose: () => void }) {
  const [counts, setCounts] = useState<ImportCounts | null>(null);
  const [done, setDone] = useState<ImportCounts | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    importCounts(file.token, true).then(setCounts, (e) => setError(e instanceof Error ? e.message : String(e)));
  }, [file.token]);
  const run = async () => {
    setBusy(true);
    try {
      setDone(await importCounts(file.token, false));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  const trash = async () => {
    if (await trashImport(file.token)) toast('The file is in the trash');
    onClose();
  };
  const c = done ?? counts;
  return (
    <Dialog
      open
      onClose={onClose}
      title="Import passwords"
      width={440}
      footer={
        done ? (
          <>
            <Button variant="ghost" onClick={onClose}>
              Keep the file
            </Button>
            <Button variant="primary" onClick={() => void trash()}>
              Move the file to the trash
            </Button>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" disabled={busy || !counts || !counts.added} onClick={() => void run()}>
              Import
            </Button>
          </>
        )
      }
    >
      <div className="space-y-2 text-[13.5px] leading-relaxed">
        <div translate="no" className="truncate font-medium">
          {file.name}
        </div>
        {error && <div className="text-err">{error}</div>}
        {!c && !error && <Throbber />}
        {c && (
          <>
            <div>{done ? `${c.added} imported` : `${c.added} new`}</div>
            {c.same > 0 && <div className="text-fg-2">{`${c.same} already saved (left as they are)`}</div>}
            {c.skipped > 0 && <div className="text-fg-2">{`${c.skipped} skipped: no site, username or password, or not a web sign-in`}</div>}
            {c.otp > 0 && <div className="text-fg-2">{`${c.otp} with a one-time code, which is not imported`}</div>}
            {done && <div className="pt-1 text-fg-3">The file is plain text: anyone who opens it can read your passwords.</div>}
          </>
        )}
      </div>
    </Dialog>
  );
}

/** Where the vault's key is, and a recovery key: under the list. */
function VaultFooter({ v }: { v: VaultKeyState }) {
  return (
    <div className="border-t border-line px-4 py-3 text-[12px] leading-relaxed text-fg-3">
      <div className="flex items-start gap-2">
        <Lock size={13} className="mt-0.5 shrink-0" />
        <div className="min-w-0 flex-1">
          {v.mode !== 'locked' && v.mode !== 'opening' && <div>{vaultWords(v)}</div>}
          {v.mode === 'file' && <div>Other programs running as you can read that file.</div>}
          {v.mode === 'sealed' && v.recovery !== 'current' && vaultHere() && (
            <button className="mt-1 text-accent hover:underline" onClick={() => void saveRecoveryKey()}>
              Save a recovery key…
            </button>
          )}
          <button className="mt-1 block text-accent hover:underline" onClick={() => go('/settings?s=browser&find=Passwords')}>
            Password settings
          </button>
        </div>
      </div>
    </div>
  );
}

/** A locked vault: its line (the cause and the fix), with Try again, Use a recovery key and Start with a new key. */
function VaultLockedBox({ v }: { v: VaultKeyState }) {
  const [confirm, confirmNode] = useConfirm();
  return (
    <div className="m-3 space-y-2 rounded-xl border border-warn/40 bg-warn/8 p-3 text-[13px] leading-snug">
      <div className="flex items-start gap-2">
        <Lock size={15} className="mt-0.5 shrink-0 text-warn" />
        <span>{vaultWords(v)}</span>
      </div>
      {v.mode === 'locked' && <VaultLockedActions confirm={confirm} />}
      {confirmNode}
    </div>
  );
}
function VaultLockedActions({ confirm }: { confirm: ReturnType<typeof useConfirm>[0] }) {
  const here = vaultHere();
  const startOver = async () => {
    const ok = await confirm({
      title: 'Start with a new key?',
      body: 'What the vault kept with the old key cannot be read again: agents’ keys, your connections’ sign-ins, saved passwords and signatures. Use a recovery key instead if you have one.',
      confirm: 'Start with a new key',
      danger: true,
    });
    if (ok) await vaultNewKey();
  };
  return (
    <div className="-ml-2 flex flex-wrap items-center gap-1">
      <Button size="sm" variant="ghost" onClick={() => void retryVault()}>
        Try again
      </Button>
      {here && (
        <>
          <Button size="sm" variant="ghost" onClick={() => void openWithRecoveryKey()}>
            Use a recovery key…
          </Button>
          <Button size="sm" variant="ghost" onClick={() => void startOver()}>
            Start with a new key
          </Button>
        </>
      )}
    </div>
  );
}

// ---- the bar ------------------------------------------------------------------------------------------------------------

/** Save password? (or Update password?) for a sign-in that went through in this tab: the site and username; Show asks for the password. */
export function PasswordBar({ p }: { p: PendingSignin }) {
  const [shown, setShown] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const answer = async (how: 'save' | 'never' | 'no') => {
    setBusy(true);
    await answerPending(p, how);
    setBusy(false);
  };
  const text = p.kind === 'update' ? (p.username ? `Update the password for ${p.username} on ${p.host}?` : `Update the password for ${p.host}?`) : p.username ? `Save the password for ${p.username} on ${p.host}?` : `Save the password for ${p.host}?`;
  return (
    <BarRow
      icon={<KeyRound size={16} />}
      actions={
        <>
          <Button size="sm" variant="ghost" onClick={async () => setShown(shown !== null ? null : await pendingShow(p.id))}>
            {shown !== null ? 'Hide' : 'Show'}
          </Button>
          {p.kind === 'save' && (
            <Button size="sm" variant="ghost" disabled={busy} onClick={() => void answer('never')}>
              Never for this site
            </Button>
          )}
          <Button size="sm" variant="ghost" disabled={busy} onClick={() => void answer('no')}>
            Not now
          </Button>
          <Button size="sm" variant="primary" disabled={busy} onClick={() => void answer('save')}>
            {p.kind === 'update' ? 'Update' : 'Save'}
          </Button>
        </>
      }
    >
      <span>{text}</span>
      {shown !== null && (
        <span translate="no" className="mt-0.5 block font-mono text-[12.5px] text-fg-2">
          {shown}
        </span>
      )}
    </BarRow>
  );
}

/** Once the vault's key is in the system's key store: save a recovery key (Not now puts the offer away; the panel and the settings keep it). */
export function RecoveryBar({ v }: { v: VaultKeyState }) {
  const store = storeName(v.store);
  return (
    <BarRow
      icon={<Lock size={16} />}
      actions={
        <>
          <Button size="sm" variant="ghost" onClick={() => void dismissRecoveryOffer()}>
            Not now
          </Button>
          <Button size="sm" variant="primary" onClick={() => void saveRecoveryKey()}>
            Save a recovery key…
          </Button>
        </>
      }
    >
      <span>{v.recovery === 'old' ? `Your vault has a new key in ${store}: save a new recovery key, the one you saved opens only the old one.` : `Your vault’s key is now kept in ${store}. Save a recovery key, so you can open the vault if ${store} ever loses it.`}</span>
    </BarRow>
  );
}

/** Whether the recovery-key offer wants the bar. */
export const offersRecovery = (v: VaultKeyState | null) => !!v && vaultHere() && v.mode === 'sealed' && v.recovery !== 'current' && !v.offerDismissed;

// ---- the key chip -------------------------------------------------------------------------------------------------------

/**
 * What the address bar's key offers on this tab: the saved sign-ins of its site (host and port) on a page with a password
 * field, and a strong password on a sign-up form; null when nothing, and always in a private tab. The chip itself is one
 * of the page's chips (PageChips.tsx, under the arbiter of chips.ts), of the kind of page.
 */
export function useKeyChip(tab: BrowserTab | undefined): { host: string; logins: LoginView[]; canSuggest: boolean } | null {
  const fields = usePasswords((s) => (tab ? s.tabs[tab.id] : undefined));
  const list = usePasswords((s) => s.list);
  const suggestOn = usePrefs((s) => s.prefs?.passwordsSuggest ?? true);
  if (!tab || tab.private || !passwordsHere()) return null;
  // The site with its port, as the app reports the tab's fields (not the store's hostOf, which drops www.).
  const host = siteOf(tab.url);
  if (!fields || fields.host !== host || !fields.password) return null;
  const logins = loginsFor(list, host);
  const canSuggest = !!fields.signup && suggestOn;
  return logins.length || canSuggest ? { host, logins, canSuggest } : null;
}

/** The key chip's list, under the chip or under the padlock: fill one of the site's sign-ins, or suggest a strong password. */
export function KeyPopover({ tab, anchor, open, onClose }: { tab: BrowserTab; anchor: RefObject<HTMLElement | null>; open: boolean; onClose: () => void }) {
  const k = useKeyChip(tab);
  if (!k) return null;
  return (
    <Popover anchor={anchor} open={open} onClose={onClose} align="end" width={300} title={k.host}>
      <div className="p-1.5">
        {k.logins.map((l) => (
          <button key={l.id} onClick={() => (onClose(), void fillLogin(tab.id, l.id))} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] hover:bg-bg-2">
            <KeyRound size={14} className="shrink-0 text-fg-3" />
            <span translate="no" className="min-w-0 flex-1 truncate">
              {l.username || '—'}
            </span>
          </button>
        ))}
        {k.canSuggest && (
          <button onClick={() => (onClose(), void suggestPassword(tab.id))} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] hover:bg-bg-2">
            <Sparkles size={14} className="shrink-0 text-fg-3" />
            <span className="min-w-0 flex-1">Suggest a strong password</span>
          </button>
        )}
        <div className="mt-1 border-t border-line px-2.5 pt-2 pb-1 text-[12px] leading-snug text-fg-3">Fills the form; the page’s own button sends it.</div>
        <button onClick={() => (onClose(), go('/browser?panel=passwords'))} className="w-full rounded-lg px-2.5 py-1.5 text-left text-[12.5px] text-accent hover:bg-bg-2">
          Manage passwords
        </button>
      </div>
    </Popover>
  );
}

// ---- Settings → Browser → Passwords -------------------------------------------------------------------------------------

/** What passkeys can do here, in a line. */
function passkeyWords(p: { platformAuth: string } | null): string {
  if (!p) return 'Security keys work on sites that offer passkeys.';
  if (p.platformAuth === 'windows-hello') return 'Windows Hello and security keys work. Passkeys kept on your phone or in another app are not reachable here.';
  if (p.platformAuth === 'touch-id-off') return 'Security keys work. Touch ID is off: it needs Apple’s signing for this app, which this copy of Hydor does not have.';
  return 'Security keys work. Passkeys kept on your phone or in another app are not reachable here.';
}

export function PasswordsSettings({ vaultOnly = false }: { vaultOnly?: boolean } = {}) {
  const prefs = usePrefs((s) => s.prefs);
  const v = usePasswords((s) => s.vault);
  const passkeys = usePasswords((s) => s.passkeys);
  const [confirm, confirmNode] = useConfirm();
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    void loadVault();
    void loadPasskeys();
  }, []);
  const sealed = v?.mode === 'sealed';
  const flip = async (on: boolean) => {
    if (!v) return;
    const store = storeName(v.store);
    const ok = on
      ? await confirm({
          title: `Keep the vault’s key in ${store}?`,
          body:
            v.why === 'headless' && v.headlessAt
              ? `A server without the desktop app used this data folder on ${day(v.headlessAt)}. Once the key is in ${store}, such a server cannot open the vault (agents’ keys, connections’ sign-ins, saved passwords) until you open the app, turn this off, or run hydor vault recover with a recovery key.`
              : `Hydor moves the key from its file into ${store} and deletes the file. A server started without the desktop app cannot open the vault then.`,
          confirm: 'Move the key',
        })
      : await confirm({ title: 'Put the key back in a file?', body: 'The vault’s key goes back to vault.key next to the database, where other programs running as you can read it.', confirm: 'Put it back' });
    if (!ok) return;
    setBusy(true);
    await vaultSwitch(on);
    setBusy(false);
  };
  return (
    <Group title={vaultOnly ? "Recovery key" : "Passwords"} hint={vaultOnly ? "Keep the vault’s key in the system’s key store" : "Saved sign-ins for your own browsing, kept in the vault"}>
      {!vaultOnly && <>
        <Row icon={<KeyRound size={16} />} label="Passwords" hint="Search, show, copy, edit, import and check them for breaches" onClick={() => go('/browser?panel=passwords')} />
        <Row icon={<Save size={16} />} label="Offer to save passwords" hint="A bar above the page asks once you sign in on a site" control={<Switch on={prefs?.passwordsSave ?? true} disabled={!prefs} label="Offer to save passwords" onChange={(on) => void savePrefs({ passwordsSave: on })} />} />
        <Row icon={<Sparkles size={16} />} label="Offer a strong password" hint="On a sign-up form, the Passwords chip in the address bar suggests one" control={<Switch on={prefs?.passwordsSuggest ?? true} disabled={!prefs} label="Offer a strong password" onChange={(on) => void savePrefs({ passwordsSuggest: on })} />} />
        <Row icon={<Fingerprint size={16} />} label="Passkeys" hint={passkeyWords(passkeys)} />
      </>}
      <Row
        icon={<Lock size={16} />}
        label="Keep the vault’s key in the system’s key store"
        hint={vaultWords(v)}
        control={v && v.mode !== 'locked' && v.mode !== 'opening' ? <Switch on={sealed} disabled={busy || (!sealed && !v.canSeal)} label="Keep the vault’s key in the system’s key store" onChange={(on) => void flip(on)} /> : undefined}
      >
        {v?.mode === 'locked' && <VaultLockedActions confirm={confirm} />}
      </Row>
      <Row
        icon={<FileKey size={16} />}
        label="Recovery key"
        hint={!v || v.mode !== 'sealed' ? 'A file that opens your vault if the key store loses its key, for when the key is kept there' : v.recovery === 'current' && v.recoveryAt ? `Saved on ${day(v.recoveryAt)}` : v.recovery === 'old' ? 'The one you saved opens an earlier key: save a new one' : 'None saved yet'}
        control={
          sealed ? (
            <Button size="sm" variant="secondary" onClick={() => void saveRecoveryKey()}>
              Save…
            </Button>
          ) : undefined
        }
      />
      {confirmNode}
    </Group>
  );
}
