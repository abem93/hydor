// Fixed Chromium editing primitives. The caller guards field/document/user control and, for deletion, the original nonempty selection.
import {HttpError} from '../auth.ts';
import type {CdpSession} from './cdp.ts';
const COMMANDS={'select-all':'selectAll',undo:'undo',redo:'redo','delete-selection':'deleteBackward'} as const;
export type PageEditCommand=keyof typeof COMMANDS|'paste';
export async function pageEditCommand(session:CdpSession,action:unknown,text:unknown,guard:()=>void,markTyped:()=>Promise<void>):Promise<void>{
 if(typeof action!=='string'||action!=='paste'&&!Object.hasOwn(COMMANDS,action))throw new HttpError(400,'Choose a supported page edit');
 if(action==='paste'&&(typeof text!=='string'||text.length>16000))throw new HttpError(400,'Paste text must be at most 16000 characters');
 guard();
 if(action!=='select-all'){await markTyped();guard();}
 if(action==='paste')await session.send('Input.insertText',{text},5000);
 else await session.send('Input.dispatchKeyEvent',{type:'rawKeyDown',commands:[COMMANDS[action as keyof typeof COMMANDS]]},5000);
 guard();
}
