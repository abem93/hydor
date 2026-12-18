// What the padlock of the address bar opens: whether the connection to the site is secure, and what the site may use
// (the answers you gave it, each with a way to forget it), with the switches for dark pages and the site's cookies. Its
// ads are the shield's (AdBlock.tsx), beside the padlock.
import { useEffect, useState, type RefObject } from 'react';
import { Cookie, Lock, LockOpen, Moon, MoonStar, TextCursorInput, Wand2 } from 'lucide-react';
import type { BrowserTab } from '@shared/browser';
import { siteOfAddress } from '@shared/browser-site';
import type { TweakInfo } from '@shared/tweaks';
import { Badge, Button, MenuItem, Popover, Switch, useConfirm } from '../../components/ui';
import { MoreMenu } from '../settings/kit';
import { deleteSiteData, desktopBrowser, forgetSitePermission, loadSitePermissions, permissionWords, savePrefs, streamedBrowserHere, useSitePermissions, usePrefs } from './browsing';
import { AiSiteRows } from './AiSites';
import { ReadsSiteRow } from './ReadsSettings';
import { useFormSite } from './Forms';
import { SeenIcon, useSeenSite } from './Seen';
import { MoreChips } from './PageChips';
import { hostOf } from './store';
import { canChange, changeTweak, listTweaks, openTweaks, removeTweak, useTweakChanges } from './tweaks';

/** The state of a page's connection, for the padlock. */
export const connectionOf = (url: string): 'secure' | 'insecure' | 'other' => (/^https:/i.test(url) ? 'secure' : /^http:/i.test(url) ? 'insecure' : 'other');

export function SiteInfo({ anchor, open, onClose, tab, compact }: { anchor: RefObject<HTMLElement | null>; open: boolean; onClose: () => void; tab: BrowserTab; compact?: boolean }) {
  const list = useSitePermissions((s) => s.list);
  const prefs = usePrefs((s) => s.prefs);
  useEffect(() => {
    if (open) void loadSitePermissions();
  }, [open]);
  const host = hostOf(tab.url);
  const dataSite = siteOfAddress(tab.url);
  // The site as tweaks name it: no port.
  const tweakSite = host.replace(/:\d+$/, '');
  const conn = connectionOf(tab.url);
  const mine = (list ?? []).filter((p) => hostOf(p.origin) === host);
  const [confirm, confirmNode] = useConfirm();
  const web = /^https?:/i.test(tab.url);
  // Dark pages is on in the browser: this site can be shown as it is.
  const darkHere = !(prefs?.darkExcept ?? []).includes(host);
  const setDark = (on: boolean) => {
    if (!prefs) return;
    const rest = (prefs.darkExcept ?? []).filter((h) => h !== host);
    void savePrefs({ darkExcept: on ? rest : [...rest, host] });
  };
  // Tweaks this site has (yours, hiding results you chose to hide, and what other features add): yours listed, and a switch for the site,
  // only when there are some. A private tab is only counted for the switch: nothing of yours is listed or changed from it.
  const [tweaks, setTweaks] = useState<TweakInfo[]>([]);
  const changes = useTweakChanges((s) => s.n);
  useEffect(() => {
    if (!open || !/^https?:/i.test(tab.url)) return;
    let live = true;
    listTweaks(tweakSite).then(
      (r) => live && setTweaks(r.tweaks),
      () => live && setTweaks([]),
    );
    return () => void (live = false);
  }, [open, tweakSite, tab.url, changes]);
  const own = tab.private ? [] : tweaks.filter((t) => t.source === 'words' || t.source === 'picker');
  const changeable = canChange(tab);
  const change = (mode: 'new' | 'words' | 'rewrite', id?: string) => {
    onClose();
    openTweaks(tab, mode, id);
  };
  const tweaksHere = !(prefs?.tweaksOffSites ?? []).some((h) => tweakSite === h || tweakSite.endsWith(`.${h}`));
  const setTweaksHere = (on: boolean) => {
    if (!prefs) return;
    // Switching on again also takes away a parent site that switched it off.
    const rest = (prefs.tweaksOffSites ?? []).filter((h) => !(tweakSite === h || tweakSite.endsWith(`.${h}`)));
    void savePrefs({ tweaksOffSites: on ? rest : [...rest, tweakSite] });
  };
  // Put unused tabs to sleep is on: this site's tabs can be kept awake (a chat, a mail page, a dashboard).
  const sleepsHere = !(prefs?.sleepNever ?? []).includes(host);
  const setSleeps = (on: boolean) => {
    if (!prefs) return;
    const rest = (prefs.sleepNever ?? []).filter((h) => h !== host);
    void savePrefs({ sleepNever: on ? rest : [...rest, host] });
  };
  // Fill this form's chip: a switch for the site, on a page with a long form or where you turned it off. Not in a private tab.
  const forms = useFormSite(open && web && !tab.private ? tab : undefined);
  // You've seen this before: a switch for the site while it is on in Browser settings. Not in a private tab.
  const seen = useSeenSite(open && web && !tab.private ? tab : undefined);
  const deleteData = async () => {
    const site = dataSite, address = tab.url;
    if (!site) return;
    const ok = await confirm({ title: 'Delete cookies and site data', body: streamedBrowserHere() ? `Delete cookies for ${site} and its subdomains, plus stored data for this page? You’ll be signed out.` : `Delete the cookies and site data of ${site}, its subdomains too? You’ll be signed out of it.`, confirm: 'Delete', danger: true });
    if (ok) await deleteSiteData(tab.id, address);
  };
  return (
    <Popover anchor={anchor} open={open} onClose={onClose} width={310} title={host}>
      <div className="space-y-3 p-2.5">
        <div className="flex items-start gap-2.5">
          {conn === 'secure' ? <Lock size={16} className="mt-0.5 shrink-0 text-ok" /> : <LockOpen size={16} className="mt-0.5 shrink-0 text-warn" />}
          <div className="min-w-0">
            <div translate="no" className="truncate text-[14px] font-medium">
              {host}
            </div>
            <div className="text-[12.5px] leading-snug text-fg-3">{conn === 'secure' ? 'The connection is secure' : conn === 'insecure' ? 'The connection is not secure: what you send here can be read on the way' : 'This page is not on the web'}</div>
          </div>
        </div>
        {mine.length > 0 && (
          <div className="space-y-1.5">
            {mine.map((p) => (
              <div key={`${p.origin}|${p.permission}|${p.media?.join('+') ?? ''}`} className="flex items-center gap-2 text-[13px]">
                <span className="min-w-0 flex-1 leading-snug">wants {permissionWords({ id: '', tab: '', origin: p.origin, permission: p.permission, media: p.media })}</span>
                <Badge tone={p.allow ? 'ok' : 'err'}>{p.allow ? 'Allowed' : 'Blocked'}</Badge>
                <Button size="sm" variant="ghost" onClick={() => void forgetSitePermission(p)}>
                  Forget
                </Button>
              </div>
            ))}
          </div>
        )}
        <MoreChips tab={tab} compact={compact} onPick={onClose} />
        <AiSiteRows tab={tab} />
        {web && <ReadsSiteRow tab={tab} />}
        {prefs?.darkPages && web && (
          <div className="flex items-center gap-2.5 border-t border-line pt-2.5 text-[13px] text-fg-2">
            <Moon size={15} className="shrink-0 text-fg-3" />
            <span className="min-w-0 flex-1">Dark pages on this site</span>
            <Switch on={darkHere} label="Dark pages on this site" onChange={setDark} />
          </div>
        )}
        {(changeable || own.length > 0) && (
          <div className="space-y-2 border-t border-line pt-2.5">
            {changeable && (
              <button type="button" onClick={() => change('new')} className="flex w-full items-center gap-2.5 rounded-lg py-1 text-left text-[13px] text-fg-2 hover:bg-bg-3">
                <Wand2 size={15} className="shrink-0 text-fg-3" />
                <span className="min-w-0 flex-1 truncate">Change this site…</span>
              </button>
            )}
            {own.map((t) => (
              <div key={t.id} className="flex items-start gap-2 pl-[25px] text-[13px]">
                <div className="min-w-0 flex-1 py-0.5">
                  <div translate="no" className="line-clamp-2 break-words leading-snug text-fg" title={t.words || t.name}>
                    {t.name}
                  </div>
                  {t.stale.length > 0 && (
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <Badge tone="warn">Stopped matching</Badge>
                      {changeable && (
                        <button type="button" className="text-[12px] text-accent hover:underline" onClick={() => change('rewrite', t.id)}>
                          Write it again
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <Switch on={t.enabled !== false} label={t.name ?? 'Tweak'} onChange={(v) => void changeTweak(t.id, { enabled: v })} className="mt-0.5" />
                <MoreMenu label="Tweak" width={200}>
                  {(close) => (
                    <>
                      {changeable && (
                        <>
                          <MenuItem onClick={() => (close(), change('words', t.id))}>Change the words</MenuItem>
                          <MenuItem onClick={() => (close(), change('rewrite', t.id))}>Write it again</MenuItem>
                        </>
                      )}
                      <MenuItem danger onClick={() => (close(), void removeTweak(t.id))}>
                        Delete
                      </MenuItem>
                    </>
                  )}
                </MoreMenu>
              </div>
            ))}
          </div>
        )}
        {prefs?.siteTweaks && web && tweaks.length > 0 && (
          <div className="flex items-center gap-2.5 border-t border-line pt-2.5 text-[13px] text-fg-2">
            <Wand2 size={15} className="shrink-0 text-fg-3" />
            <span className="min-w-0 flex-1">Tweaks on this site</span>
            <Switch on={tweaksHere} label="Tweaks on this site" onChange={setTweaksHere} />
          </div>
        )}
        {prefs?.sleepTabs && web && (
          <div className="flex items-center gap-2.5 border-t border-line pt-2.5 text-[13px] text-fg-2">
            <MoonStar size={15} className="shrink-0 text-fg-3" />
            <span className="min-w-0 flex-1">Never put this site to sleep</span>
            <Switch on={!sleepsHere} label="Never put this site to sleep" onChange={(v) => setSleeps(!v)} />
          </div>
        )}
        {forms.shown && (
          <div data-i18n="forms" className="flex items-center gap-2.5 border-t border-line pt-2.5 text-[13px] text-fg-2">
            <TextCursorInput size={15} className="shrink-0 text-fg-3" />
            <span className="min-w-0 flex-1">Offer Fill this form on this site</span>
            <Switch on={forms.on} label="Offer Fill this form on this site" onChange={forms.set} />
          </div>
        )}
        {seen.shown && (
          <div data-i18n="seen" className="flex items-center gap-2.5 border-t border-line pt-2.5 text-[13px] text-fg-2">
            <SeenIcon size={15} className="shrink-0 text-fg-3" />
            <span className="min-w-0 flex-1">Show matches from my things on this site</span>
            <Switch on={seen.on} label="Show matches from my things on this site" onChange={seen.set} />
          </div>
        )}
        {web && (!!desktopBrowser()?.clearSite || streamedBrowserHere()) && (
          <div className="flex items-center gap-2.5 border-t border-line pt-2.5 text-[13px] text-fg-2">
            <Cookie size={15} className="shrink-0 text-fg-3" />
            <span className="min-w-0 flex-1">Cookies and site data</span>
            <Button size="sm" variant="secondary" disabled={!dataSite} onClick={() => void deleteData()}>
              Delete
            </Button>
          </div>
        )}
      </div>
      {confirmNode}
    </Popover>
  );
}
