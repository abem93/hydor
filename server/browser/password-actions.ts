// Native-only personal-tab actions. Passwords go directly from the vault to the owned CDP session.
import {BROWSING_KEY, BROWSING_PROFILE} from '../../shared/browser.ts';
import {siteOf, type TabFields, type PasskeyState} from '../../shared/passwords.ts';
import {HttpError} from '../auth.ts';
import type {DB} from '../db.ts';
import {fillable,loginOrigin,readLogin,touchLogin} from './logins.ts';
import {browserOf} from './session.ts';
import {strongPersonalPassword} from './password-strength.ts';
import type {Tab,TabOwner} from './tab.ts';
export interface PasswordBrowser extends TabOwner {
  key:string; driver:'user'|'agent'; closed:boolean; tabs:Tab[];
  chromium:{native:boolean;profile:string};
}
const targetId=(value:unknown):value is string=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(value);
const origin=(value:string)=>{try{return new URL(value).origin;}catch{return '';}};
function ownTab(target:unknown,browser:PasswordBrowser|undefined):Tab {
  const tab=browser?.tabs.find(tab=>tab.targetId===target);
  if(process.env.HYDOR_DESKTOP_FLAVOR!=='tauri'||!targetId(target)||!browser||browser.closed||browser.key!==BROWSING_KEY||
    browser.driver!=='user'||browser.chromium.native||browser.chromium.profile!==BROWSING_PROFILE||!tab||tab.owner!==browser||
    tab.closed||tab.asleep||tab.incognito||!tab.hasPasswordForms)throw new HttpError(409,'That is not an eligible personal browser tab');
  return tab;
}
export function personalTabFields(target:unknown,browser:PasswordBrowser|undefined=browserOf(BROWSING_KEY)):TabFields {
  const tab=ownTab(target,browser);
  const form=fillable(tab.url)?tab.passwordForm():{password:false,signup:false};
  return {target:tab.targetId,host:siteOf(tab.url),...form};
}
export async function fillPersonalLogin(db:DB,target:unknown,id:unknown,browser:PasswordBrowser|undefined=browserOf(BROWSING_KEY)):Promise<{filled:number}> {
  const tab=ownTab(target,browser);
  if(typeof id!=='string'||!/^lg_[A-Za-z0-9_-]{12}$/.test(id))throw new HttpError(400,'Invalid saved sign-in');
  const savedOrigin=loginOrigin(db,id);
  if(!fillable(tab.url)||!fillable(savedOrigin)||origin(tab.url)!==origin(savedOrigin))throw new HttpError(409,'That sign-in does not belong to this page');
  const login=readLogin(db,id);
  if(login.view.origin!==savedOrigin)throw new HttpError(409,'The saved sign-in changed');
  const filled=await tab.fillPassword({url:savedOrigin,username:login.username,password:login.password});
  if(ownTab(target,browser)!==tab||origin(tab.url)!==origin(savedOrigin))throw new HttpError(409,'The personal browser tab changed');
  if(filled>0)touchLogin(db,id);
  return {filled};
}

export async function suggestPersonalPassword(target:unknown,browser:PasswordBrowser|undefined=browserOf(BROWSING_KEY)):Promise<{filled:number}>{
 const tab=ownTab(target,browser),url=tab.url,document=tab.passwordDocument();
 if(!fillable(url)||!tab.passwordForm().signup)throw new HttpError(409,'Open a new-password form first');
 const password=await strongPersonalPassword(tab.passwordRules());
 if(ownTab(target,browser)!==tab||tab.url!==url||tab.passwordDocument()!==document)throw new HttpError(409,'The personal browser document changed');
 const filled=await tab.fillPassword({url,username:'',password},true);
 if(ownTab(target,browser)!==tab||tab.url!==url)throw new HttpError(409,'The personal browser tab changed');
 return {filled};
}

export interface PasskeyBrowser {
  key: string; driver: 'user' | 'agent'; closed: boolean;
  chromium: {native: boolean; profile: string; closed: boolean; headless: boolean; chrome: {shell?: boolean}};
}
/** Only the running owned full-browser window can offer its own authenticator UI. Does not start a browser. */
export function personalPasskeys(browser: PasskeyBrowser | undefined = browserOf(BROWSING_KEY)): PasskeyState {
  const browserWindow = process.env.HYDOR_DESKTOP_FLAVOR === 'tauri' && !!browser &&
    browser.key === BROWSING_KEY && browser.driver === 'user' && browser.closed === false &&
    browser.chromium.native === false && browser.chromium.profile === BROWSING_PROFILE &&
    browser.chromium.closed === false && browser.chromium.headless === false && !browser.chromium.chrome.shell;
  return {platform: process.platform === 'darwin' ? 'mac' : process.platform === 'win32' ? 'windows' : 'linux',
    securityKeys: browserWindow, platformAuth: 'none', synced: false, browserWindow};
}
