// Fixed, read-only page operations for the supervised personal browser.
import {HttpError} from '../auth.ts';
import {MARKUP_LIB} from '../markup/lib.ts';
import type {MarkPart} from '../../shared/markup.ts';
import type {Tab} from './tab.ts';
import {capturePageExport} from './owned-page-export.ts';

type View={w:number;h:number;scrollX:number;scrollY:number;url:string;title:string};
export async function beginOwnedMarkup(tab:Tab,guard:()=>void) {
  const session=tab.s,zoom=tab.pageZoom,pane={...tab.paneViewport},viewport={...tab.viewport};
  const expires=Date.now()+5*60_000;
  const check=()=>{
    guard();
    if(tab.incognito||Date.now()>expires||tab.pageZoom!==zoom||JSON.stringify(tab.paneViewport)!==JSON.stringify(pane)||JSON.stringify(tab.viewport)!==JSON.stringify(viewport))throw new HttpError(409,'The page changed; start Mark up again');
  };
  const read=async()=>{check();const view=await tab.evaluate<View>(`(${MARKUP_LIB}).view()`);check();
    if(!view||view.url!==tab.url||![view.w,view.h,view.scrollX,view.scrollY].every(Number.isFinite)||view.w<=0||view.h<=0)throw new HttpError(409,'The page has no size to mark up');
    return view;
  };
  if(!/^https?:\/\//.test(tab.url))throw new HttpError(409,'Open a web page to mark up');
  const view=await read();
  const unchanged=(current:View)=>{if(['w','h','scrollX','scrollY','url'].some(key=>current[key as keyof View]!==view[key as keyof View]))throw new HttpError(409,'The page moved; start Mark up again');};
  const png=await capturePageExport(session,'visible',tab.viewport.scale,check);
  unchanged(await read());
  return {
    begun:{picture:'data:image/png;base64,'+png.toString('base64'),w:view.w*zoom,h:view.h*zoom,url:view.url,title:view.title.slice(0,500),scrollY:view.scrollY*zoom},
    async pick(x:unknown,y:unknown,level:unknown):Promise<MarkPart|null>{
      if(typeof x!=='number'||typeof y!=='number'||typeof level!=='number'||![x,y,level].every(Number.isFinite)||x<0||y<0||x>=view.w*zoom||y>=view.h*zoom||!Number.isInteger(level)||level<0||level>12)throw new HttpError(400,'Choose a point inside the page and a level from 0 to 12');
      unchanged(await read());
      const result=await tab.evaluate<{part:MarkPart|null;view:View}>(`({part:(${MARKUP_LIB}).at(${x/zoom},${y/zoom},${level}),view:(${MARKUP_LIB}).view()})`);
      check();unchanged(result.view);
      if(!result.part)return null;
      const part=result.part;
      if(!part.rect||![part.rect.x,part.rect.y,part.rect.w,part.rect.h].every(Number.isFinite))throw new HttpError(502,'The page returned an invalid part');
      return {...part,rect:{x:part.rect.x*zoom,y:part.rect.y*zoom,w:part.rect.w*zoom,h:part.rect.h*zoom}};
    },
  };
}
