export interface StreamedBadge {extension:string;text:string;color?:string;title?:string;}
interface Options {
 ids:readonly string[];
 read:(id:string,signal:AbortSignal)=>Promise<StreamedBadge>;
 publish:(badges:Record<string,StreamedBadge>)=>void;
 visible:()=>boolean;
 visibility:(fn:()=>void)=>()=>void;
 schedule?:(fn:()=>void)=>()=>void;
}
/** One immediate read per selected document; only visible pages keep polling. Old generations never publish. */
export function watchExtensionBadges(o:Options):()=>void{
 let stopped=false,running=false,cancelTimer:(()=>void)|undefined,controller:AbortController|undefined;
 const schedule=o.schedule??(fn=>{const timer=setTimeout(fn,1000);return()=>clearTimeout(timer);});
 const refresh=async()=>{
  if(stopped||running)return;running=true;cancelTimer?.();cancelTimer=undefined;controller=new AbortController();const signal=controller.signal,next:Record<string,StreamedBadge>={};
  try{
   for(const id of o.ids){
    if(stopped)break;
    try{const badge=await o.read(id,signal);if(!stopped&&badge?.extension===id&&typeof badge.text==='string'&&(badge.color===undefined||typeof badge.color==='string')&&(badge.title===undefined||typeof badge.title==='string'))next[id]=badge;}catch{}
   }
   if(!stopped)o.publish(next);
  }finally{
   controller=undefined;running=false;if(!stopped&&o.ids.length&&o.visible())cancelTimer=schedule(()=>{cancelTimer=undefined;if(o.visible())void refresh();});
  }
 };
 o.publish({});
 const off=o.visibility(()=>{cancelTimer?.();cancelTimer=undefined;if(!stopped&&o.visible())void refresh();});
 if(o.ids.length)void refresh();
 return()=>{if(stopped)return;stopped=true;cancelTimer?.();cancelTimer=undefined;controller?.abort();off();};
}
