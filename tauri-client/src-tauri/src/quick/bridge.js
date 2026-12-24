(() => {
 const origin='__OWNED_ORIGIN__';
 const own=()=>window.top===window&&location.origin===origin&&['/quick','/quick/'].includes(location.pathname);
 if(!own()||!window.__TAURI_INTERNALS__?.invoke)return;
 const invoke=(op,value)=>own()?window.__TAURI_INTERNALS__.invoke('quick_window',{op,value:value??null}):Promise.reject(new Error('Quick ask context changed'));
 const failureText=why=>Array.from(String(why||''),c=>c.length===1&&c.charCodeAt(0)>=0xd800&&c.charCodeAt(0)<=0xdfff?'\ufffd':c).slice(0,200).join('');
 const quick=Object.freeze({ready:()=>invoke('ready'),onShow:fn=>{const handler=e=>{if(own())fn(e.detail);};window.addEventListener('__hydorQuickShow',handler);return()=>window.removeEventListener('__hydorQuickShow',handler);},onHide:fn=>{const handler=()=>{if(own())fn();};window.addEventListener('__hydorQuickHide',handler);return()=>window.removeEventListener('__hydorQuickHide',handler);},clipboard:()=>invoke('clipboard'),files:()=>invoke('files'),chooseFile:()=>invoke('chooseFile'),screens:()=>invoke('screens'),capture:id=>invoke('capture',String(id)),drag:()=>invoke('drag'),resize:height=>invoke('resize',Number(height)),hide:()=>invoke('hide'),again:()=>invoke('again'),failed:why=>invoke('failed',failureText(why)),openSession:at=>invoke('openSession',String(at))});
 Object.defineProperty(window,'hydorDesktop',{value:Object.freeze({quick,signIn:()=>invoke('signIn')}),writable:false,configurable:false});
})();
