/** Bounded metadata for a context menu in a streamed browser pane. Never field values or HTML. */
export interface BrowserPageContext {url:string;title:string;link:string;image:string;selection:string;back:boolean;forward:boolean;editing?:{copy:boolean;writable:boolean};}
export type BrowserContextAction='open-link'|'copy-link'|'open-image'|'copy-image-address'|'copy'|'back'|'forward'|'reload'|'paste'|'select-all'|'undo'|'redo'|'cut';
