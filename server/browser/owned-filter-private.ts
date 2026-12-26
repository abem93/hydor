// Registered only on the existing private desktop pipe, never on HTTP.
import type {DB} from '../db.ts';
import {answerDesktop} from '../desktop.ts';
import {BROWSING_KEY} from '../../shared/browser.ts';
import {ownedFilterControls} from './owned-filter-controls.ts';
import {browsingPrefs} from './browsing.ts';
import {browserOf} from './session.ts';
export function registerFilterControls(db:DB){
 const service=ownedFilterControls(db,()=>browsingPrefs(db));
 answerDesktop('browser-filtering',message=>service.action(message.op,message.fields,browserOf(BROWSING_KEY)));
}
