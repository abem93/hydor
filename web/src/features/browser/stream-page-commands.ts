// Fixed reading actions only. No window bridge, native capability, file path or automatic submission.
import type {BrowserReadingCommand} from '@shared/browser-context';
import type {BrowserTab,BrowserView} from '@shared/browser';
const listeners=new Set<(command:BrowserReadingCommand)=>Promise<void>>();
export function onStreamPageCommand(fn:(command:BrowserReadingCommand)=>Promise<void>){listeners.add(fn);return()=>{listeners.delete(fn);};}
export async function deliverStreamPageCommand(command:BrowserReadingCommand){for(const fn of [...listeners])await fn(command);}
interface Environment{
 here():boolean;
 view():Pick<BrowserView,'open'|'driver'|'tabs'>|undefined;
 select(target:string):Promise<void>;
 perform(command:BrowserReadingCommand):void;
}
export class StreamPageCommands{
 private alive=true;
 private pending=0;
 private tail=Promise.resolve();
 constructor(private env:Environment){}
 private tab(command:BrowserReadingCommand):BrowserTab|undefined{
  if(!this.alive||!this.env.here()||!Number.isSafeInteger(command.loadedAt)||command.loadedAt<=0||!['ask','translate-text','bookmark','later'].includes(command.cmd))return;
  const view=this.env.view(),tab=view?.tabs.find(t=>t.id===command.target);
  if(!view?.open||view.driver!=='user'||!tab||tab.loading||tab.asleep||tab.url!==command.url||tab.loadedAt!==command.loadedAt)return;
  if((command.cmd==='ask'||command.cmd==='translate-text')&&((command.cmd==='ask'&&tab.private)||typeof command.text!=='string'||!command.text||command.text.length>(command.cmd==='ask'?4000:5000)))return;
  return tab;
 }
 run(value:BrowserReadingCommand):Promise<void>{
  if(this.pending>=8)return Promise.reject(Error('Close an earlier browser menu first'));
  const command={...value};this.pending++;
  const result=this.tail.then(async()=>{
   const tab=this.tab(command);if(!tab)return;
   if(!tab.active)await this.env.select(tab.id);
   if(this.tab(command)?.active)this.env.perform(command);
  }).finally(()=>{this.pending--;});
  this.tail=result.catch(()=>{});return result;
 }
 dispose(){this.alive=false;}
}
