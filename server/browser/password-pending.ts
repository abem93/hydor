// Captured sign-ins live only in this bounded memory queue until an explicit native action.
import {randomBytes} from 'node:crypto';
import {BROWSING_KEY,BROWSING_PROFILE} from '../../shared/browser.ts';
import {siteOf,type PendingSignin,type TabFields,type LoginView} from '../../shared/passwords.ts';
import {HttpError} from '../auth.ts';
import {fillable} from './password-url.ts';
import type {FormEvent} from './password-events.ts';
import type {Tab} from './tab.ts';
const CANDIDATE_MS=120000,PENDING_MS=1800000,MAX=64;
type Candidate={tab:Tab;document:string;mainDocument:string;url:string;username:string;password:string;at:number};
type Question=Candidate&{id:string;kind:'save'|'update';loginId?:string};
type Check={kind:string;id?:string};
interface Services {check:(fields:{url:string;username:string;password:string})=>Check;save:(fields:{id?:string;url?:string;username?:string;password:string})=>LoginView;never:(host:string)=>void;enabled?:()=>boolean;now?:()=>number;}
export class PendingPasswords {
  private tabs=new Map<Tab,{mainDocument:string}>();
  private candidates=new Map<Tab,Candidate>();
  private usernames=new Map<Tab,{origin:string;username:string;at:number}>();
  private questions=new Map<string,Question>();
  private now:()=>number;
  constructor(private services:Services){this.now=services.now??Date.now;}
  private eligible(tab:Tab){
    const owner=tab.owner as unknown as {key:string;closed:boolean;driver:string;chromium:{native:boolean;profile:string}};
    return process.env.HYDOR_DESKTOP_FLAVOR==='tauri'&&!tab.closed&&!tab.asleep&&!tab.incognito&&tab.hasPasswordForms&&owner.key===BROWSING_KEY&&!owner.closed&&owner.driver==='user'&&!owner.chromium.native&&owner.chromium.profile===BROWSING_PROFILE;
  }
  private clear(c:Candidate){c.password='';c.username='';}
  private drop(id:string){const q=this.questions.get(id);if(q)this.clear(q);this.questions.delete(id);}
  private forget(tab:Tab){const c=this.candidates.get(tab);if(c)this.clear(c);this.candidates.delete(tab);this.usernames.delete(tab);this.tabs.delete(tab);for(const [id,q] of this.questions)if(q.tab===tab)this.drop(id);}
  prune(){
    const now=this.now();
    if(this.services.enabled?.()===false){for(const c of this.candidates.values())this.clear(c);this.candidates.clear();this.usernames.clear();for(const id of this.questions.keys())this.drop(id);}
    for(const tab of this.tabs.keys())if(!this.eligible(tab))this.forget(tab);
    for(const [tab,c] of this.candidates)if(now-c.at>=CANDIDATE_MS){this.clear(c);this.candidates.delete(tab);}
    for(const [tab,u] of this.usernames)if(now-u.at>=CANDIDATE_MS)this.usernames.delete(tab);
    for(const [id,q] of this.questions)if(now-q.at>=PENDING_MS||!this.eligible(q.tab))this.drop(id);
  }
  receive(tab:Tab,event:FormEvent){
    this.prune();if(event.kind==='closed'||!this.eligible(tab)){this.forget(tab);return;}
    if(!this.tabs.has(tab)){if(this.tabs.size>=MAX)return;this.tabs.set(tab,{mainDocument:''});}
    const state=this.tabs.get(tab)!;
    if(event.kind==='fields'){
      if(!event.main)return;
      state.mainDocument=event.document;
      const c=this.candidates.get(tab);
      if(c&&event.document!==c.mainDocument){this.candidates.delete(tab);if(!event.password)this.offer(c);else this.clear(c);}
      return;
    }
    if(event.kind==='gone'){
      const c=this.candidates.get(tab);
      if(c&&event.document===c.document&&state.mainDocument===c.mainDocument){this.candidates.delete(tab);this.offer(c);}return;
    }
    let topOrigin='';try{topOrigin=new URL(tab.url).origin;}catch{}
    if(event.origin!==topOrigin||!fillable(tab.url))return;
    if(this.services.enabled?.()===false)return;
    if(event.kind==='username'){if(event.username)this.usernames.set(tab,{origin:event.origin,username:event.username,at:this.now()});return;}
    if(this.services.enabled?.()===false)return;
    if(!fillable(event.url)||new URL(event.url).origin!==topOrigin||!event.password)return;
    let username=event.username;
    const previous=this.usernames.get(tab);if(!username&&previous?.origin===topOrigin&&this.now()-previous.at<CANDIDATE_MS)username=previous.username;
    const old=this.candidates.get(tab);if(old)this.clear(old);
    this.candidates.set(tab,{tab,document:event.document,mainDocument:state.mainDocument||event.document,url:event.url,username,password:event.password,at:this.now()});
  }
  private offer(c:Candidate){
    if(!this.eligible(c.tab)||this.now()-c.at>=CANDIDATE_MS){this.clear(c);return;}
    let check:Check;try{check=this.services.check({url:c.url,username:c.username,password:c.password});}catch{this.clear(c);return;}
    if(check.kind!=='save'&&check.kind!=='update'){this.clear(c);return;}
    const host=siteOf(c.url);
    for(const [id,q] of this.questions)if(siteOf(q.url)===host&&q.username===c.username)this.drop(id);
    if(this.questions.size>=MAX){const id=this.questions.keys().next().value;if(id)this.drop(id);}
    const id='pq_'+randomBytes(16).toString('base64url');
    this.questions.set(id,{...c,id,kind:check.kind,loginId:check.id,at:this.now()});this.clear(c);
  }
  private question(id:unknown){this.prune();const q=typeof id==='string'&&this.questions.get(id);if(!q)throw new HttpError(409,'That sign-in question has gone');return q;}
  state():{tabs:TabFields[];pending:PendingSignin[]}{
    this.prune();return {tabs:[...this.tabs.keys()].map(tab=>({target:tab.targetId,host:siteOf(tab.url),...tab.passwordForm()})),pending:[...this.questions.values()].map(q=>({id:q.id,target:q.tab.targetId,host:siteOf(q.url),username:q.username,kind:q.kind}))};
  }
  show(id:unknown){return {password:this.question(id).password};}
  save(id:unknown,username?:unknown,password?:unknown){
    const q=this.question(id);
    if(username!==undefined&&(typeof username!=='string'||username.length>500))throw new HttpError(400,'Invalid username');
    if(password!==undefined&&(typeof password!=='string'||password.length>4096))throw new HttpError(400,'Invalid password');
    const user=typeof username==='string'?username.trim():q.username,secret=typeof password==='string'&&password?password:q.password;
    const login=this.services.save(q.kind==='update'&&q.loginId&&user===q.username?{id:q.loginId,password:secret}:{url:q.url,username:user,password:secret});this.drop(q.id);return {login};
  }
  never(id:unknown){const q=this.question(id),host=siteOf(q.url);this.services.never(host);for(const [key,p] of this.questions)if(siteOf(p.url)===host)this.drop(key);return {ok:true};}
  dismiss(id:unknown){const q=this.question(id);this.drop(q.id);return {ok:true};}
  close(){for(const tab of this.tabs.keys())this.forget(tab);for(const id of this.questions.keys())this.drop(id);}
}
