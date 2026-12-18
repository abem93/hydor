import {HttpError} from '../auth.ts';
import type {CdpSession} from './cdp.ts';
import {siteOfAddress} from '../../shared/browser-site.ts';

/** Mutations use the selected page; cookie enumeration uses its actual browser context. */
export async function clearOwnedSite(session:CdpSession,address:string,guard:()=>void):Promise<{cleared:true;site:string}> {
  const url=new URL(address),site=siteOfAddress(address);
  if(!/^https?:$/.test(url.protocol)||!site)throw new HttpError(409,'This page has no site data to delete');
  const deadline=performance.now()+45_000;
  const check=()=>{guard();if(performance.now()>deadline)throw new HttpError(504,'Deleting site data took too long');};
  const send=async(method:string,params:object={})=>{check();const result=await session.send(method,params,Math.max(1,Math.min(10_000,Math.ceil(deadline-performance.now()))));check();return result;};
  const frame=(await send('Page.getFrameTree')).frameTree?.frame;
  if(!frame||frame.url!==address)throw new HttpError(409,'The tab changed before deleting site data');
  const info=(await send('Target.getTargetInfo')).targetInfo;
  if(!info||info.type!=='page'||typeof info.targetId!=='string')throw new HttpError(409,'The browser page context is unavailable');
  check();
  const result=await session.cdp.send('Storage.getCookies',info.browserContextId?{browserContextId:info.browserContextId}:{},undefined,10_000);
  check();
  if(!Array.isArray(result.cookies)||result.cookies.length>10_000)throw new HttpError(502,'The browser returned an invalid cookie list');
  const cookies=result.cookies.filter((c:any)=>{
    const domain=String(c.domain||'').replace(/^\./,'').toLowerCase();
    return domain===site||domain.endsWith('.'+site);
  }).map((c:any)=>{
    if(typeof c.name!=='string'||typeof c.domain!=='string'||typeof c.path!=='string'||c.partitionKeyOpaque)throw new HttpError(409,'The browser cannot safely select a site cookie');
    return {name:c.name,domain:c.domain,path:c.path,...(c.partitionKey?{partitionKey:c.partitionKey}:{})};
  });
  // Recheck the real document after enumeration and before the first destructive command.
  const current=(await send('Page.getFrameTree')).frameTree?.frame;
  if(current?.id!==frame.id||current?.loaderId!==frame.loaderId||current?.url!==address)throw new HttpError(409,'The tab changed before deleting site data');
  for(const cookie of cookies)await send('Network.deleteCookies',cookie);
  const origins=new Set([url.origin,`http://${url.hostname}`,`https://${url.hostname}`,`http://${site}`,`https://${site}`]);
  for(const origin of origins)await send('Storage.clearDataForOrigin',{origin,storageTypes:'local_storage,indexeddb,service_workers,cache_storage,file_systems,websql'});
  check();
  return {cleared:true,site};
}
