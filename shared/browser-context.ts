/** Bounded metadata for a context menu in a streamed browser pane. Never field values or HTML. */
export interface BrowserMediaContext {kind:'video'|'audio';paused:boolean;muted:boolean;loop:boolean;controls:boolean;error:boolean;}
export interface BrowserPersonalContext {url:string;title:string;private:boolean;loadedAt:number;}
export type BrowserReadingCommand={target:string;url:string;loadedAt:number}&({cmd:'ask';text:string}|{cmd:'translate-text';text:string}|{cmd:'bookmark';title:string}|{cmd:'later';title:string});
export interface BrowserPageContext {personal?:BrowserPersonalContext;media?:BrowserMediaContext;url:string;title:string;link:string;image:string;selection:string;back:boolean;forward:boolean;editing?:{copy:boolean;writable:boolean};}
export type BrowserContextAction='open-link'|'copy-link'|'open-image'|'copy-image-address'|'copy'|'back'|'forward'|'reload'|'paste'|'select-all'|'undo'|'redo'|'cut'|'media-play'|'media-pause'|'media-mute'|'media-unmute'|'media-loop'|'media-controls'|'bookmark'|'read-later'|'ask-selection'|'translate-selection';
