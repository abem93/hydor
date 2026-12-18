// One owned personal-tab CDP session. Dispose when its document/session is discarded, closed or transferred.
import {randomBytes} from 'node:crypto';
import type {CdpSession} from './cdp.ts';
import {passwordFrameScript} from './password-frame.ts';
import type {FormEvent} from './password-events.ts';
interface DocumentForm { uniqueId: string; doc: string; origin: string; password: boolean; signup: boolean; rules?:{minlength:number;maxlength:number;pattern:string}; }
const originOf=(value:string)=>{try {const u=new URL(value);return /^https?:$/.test(u.protocol)?u.origin:'';}catch{return '';}};
export class PasswordForms {
  private readonly world='hydor_pw_'+randomBytes(16).toString('hex');
  private readonly binding='hydor_pw_'+randomBytes(16).toString('hex');
  private readonly delivery='hydor_pw_'+randomBytes(16).toString('hex');
  private contexts=new Map<number,{uniqueId:string;form?:DocumentForm}>();
  private offs:(()=>void)[]=[];
  private scriptId:string|undefined;
  private closed=false;
  private revision=0;
  get version(){return this.revision;}
  private constructor(private session:Pick<CdpSession,'send'|'on'>,private allowed:()=>boolean,private topUrl:()=>string,private changed:()=>void,private event?: (message:Exclude<FormEvent,{kind:'closed'}>)=>void) {}
  static async attach(session:Pick<CdpSession,'send'|'on'>,preload:string,allowed:()=>boolean,topUrl:()=>string,changed:()=>void,event?: (message:Exclude<FormEvent,{kind:'closed'}>)=>void):Promise<PasswordForms> {
    const driver=new PasswordForms(session,allowed,topUrl,changed,event);
    try {await driver.install(preload);return driver;}catch(error){await driver.dispose();throw error;}
  }
  private eligible(){return !this.closed&&this.allowed();}
  private async install(preload:string){
    if(!this.eligible()) throw new Error('Password forms require an owned personal tab');
    const source=passwordFrameScript(preload,this.binding,this.delivery,!!this.event);
    this.offs.push(this.session.on('Runtime.executionContextCreated',({context}:any)=>{
      if(!this.eligible()||context?.name!==this.world||context.auxData?.isDefault!==false||typeof context.uniqueId!=='string'||!Number.isInteger(context.id))return;
      this.contexts.set(context.id,{uniqueId:context.uniqueId});this.revision++;
    }),this.session.on('Runtime.executionContextDestroyed',({executionContextId,executionContextUniqueId}:any)=>{
      const entry=this.contexts.get(executionContextId);
      if(entry&&(!executionContextUniqueId||executionContextUniqueId===entry.uniqueId)){this.contexts.delete(executionContextId);this.revision++;this.changed();}
    }),this.session.on('Runtime.executionContextsCleared',()=>{this.contexts.clear();this.revision++;this.changed();}),
    this.session.on('Runtime.bindingCalled',({name,payload,executionContextId}:any)=>{
      if(!this.eligible()||name!==this.binding||typeof payload!=='string'||payload.length>65536)return;
      const entry=this.contexts.get(executionContextId);if(!entry)return;
      try {
        const m=JSON.parse(payload);
        if(typeof m.doc!=='string'||!m.doc||m.doc.length>128||typeof m.origin!=='string'||originOf(m.origin)!==m.origin)return;
        const document=JSON.stringify([entry.uniqueId,m.doc]);
        if(m.kind==='submit'||m.kind==='username'||m.kind==='gone') {
          if(!entry.form||entry.form.doc!==m.doc||entry.form.origin!==m.origin||m.origin!==originOf(this.topUrl()))return;
          if(m.kind==='submit'&&typeof m.url==='string'&&m.url.length<=8192&&originOf(m.url)===m.origin&&typeof m.username==='string'&&m.username.length<=500&&typeof m.password==='string'&&m.password.length>0&&m.password.length<=4096)this.event?.({kind:'submit',document,origin:m.origin,main:false,url:m.url,username:m.username,password:m.password});
          if(m.kind==='username'&&typeof m.username==='string'&&m.username.length<=500)this.event?.({kind:'username',document,origin:m.origin,main:false,username:m.username});
          if(m.kind==='gone')this.event?.({kind:'gone',document,origin:m.origin,main:false});
          return;
        }
        if(m.kind!==undefined||typeof m.password!=='boolean'||typeof m.signup!=='boolean')return;
        const r=m.rules;
        const rules=r&&Number.isInteger(r.minlength)&&r.minlength>=0&&r.minlength<=4096&&Number.isInteger(r.maxlength)&&r.maxlength>=0&&r.maxlength<=4096&&typeof r.pattern==='string'&&r.pattern.length<=1024?{minlength:r.minlength,maxlength:r.maxlength,pattern:r.pattern}:undefined;
        this.revision++;
        entry.form={rules,uniqueId:entry.uniqueId,doc:m.doc,origin:m.origin,password:m.password,signup:m.signup};this.changed();
        this.event?.({kind:'fields',document,origin:m.origin,main:false,password:m.password,signup:m.signup});
      }catch{}
    }));
    await this.session.send('Runtime.enable');
    await this.session.send('Runtime.addBinding',{name:this.binding,executionContextName:this.world});
    const reply=await this.session.send('Page.addScriptToEvaluateOnNewDocument',{source,worldName:this.world,runImmediately:true});
    this.scriptId=reply.identifier;
    if(!this.eligible())throw new Error('Password tab ownership changed');
  }
  form(){
    if(!this.eligible())return {password:false,signup:false};
    const origin=originOf(this.topUrl());const forms=[...this.contexts.values()].flatMap(c=>c.form&&c.form.origin===origin?[c.form]:[]);
    return {password:forms.some(f=>f.password),signup:forms.some(f=>f.signup)};
  }
  rules(){const origin=originOf(this.topUrl());return [...this.contexts.values()].find(c=>c.form?.origin===origin&&c.form.signup)?.form?.rules;}
  prepareFill(login:{url:string;username:string;password:string},signup=false):()=>Promise<number>{
    const origin=originOf(login.url), username=login.username, password=login.password;
    const documents=[...this.contexts].map(([id,entry])=>({id,entry,form:entry.form}));
    return async()=>{
      if(!this.eligible()||!origin||origin!==originOf(this.topUrl())||typeof password!=='string'||password.length>4096||
        typeof username!=='string'||username.length>500)return 0;
      let filled=0;
      for(const {id,entry,form} of documents){
        if(!form?.password||form.origin!==origin||!this.eligible()||originOf(this.topUrl())!==origin||
          this.contexts.get(id)!==entry||entry.form!==form)continue;
        const message={origin,doc:form.doc,username,password,signup};
        try {
          const result=await this.session.send('Runtime.evaluate',{uniqueContextId:entry.uniqueId,
            expression:`globalThis[${JSON.stringify(this.delivery)}](${JSON.stringify(message)})`,returnByValue:true});
          if(this.eligible()&&this.contexts.get(id)===entry&&entry.form===form&&originOf(this.topUrl())===origin&&!result.exceptionDetails&&result.result?.value===true)filled++;
        }catch{} // A navigation destroys its unique execution context; never retry in a replacement document.
      }
      return filled;
    };
  }
  fill(login:{url:string;username:string;password:string},signup=false):Promise<number>{
    return this.prepareFill(login,signup)();
  }
  async dispose(){
    if(this.closed)return;this.closed=true;
    for(const off of this.offs)off();this.offs=[];this.contexts.clear();
    if(this.scriptId)await this.session.send('Page.removeScriptToEvaluateOnNewDocument',{identifier:this.scriptId}).catch(()=>{});
    await this.session.send('Runtime.removeBinding',{name:this.binding}).catch(()=>{});
  }
}
