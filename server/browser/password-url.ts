/** Saved credentials fill only HTTPS or this machine's HTTP sites. */
export function fillable(url:string){try{const u=new URL(url);return u.protocol==='https:'||(u.protocol==='http:'&&/^(localhost|127\.\d+\.\d+\.\d+|\[::1\]|::1)$/.test(u.hostname));}catch{return false;}}
