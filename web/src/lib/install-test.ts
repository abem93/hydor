// Generated browser identities only; no permission prompt, service worker or OS notifications.
import assert from 'node:assert/strict';
import {phoneKind,runningInstalled,needsAppleInstall} from './install';
const nav=Object.getOwnPropertyDescriptor(globalThis,'navigator'),win=Object.getOwnPropertyDescriptor(globalThis,'window');
const mac='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15';
const cases=[
 {name:'iPad desktop browser',ua:mac,touch:5,ios:true,home:false,legacy:false,need:true},
 {name:'iPad desktop legacy Home Screen',ua:mac,touch:5,ios:true,home:false,legacy:true,need:false},
 {name:'iPad desktop standalone display',ua:mac,touch:5,ios:true,home:true,legacy:false,need:false},
 {name:'Mac Safari',ua:mac,touch:0,ios:false,home:false,legacy:false,need:false},
 {name:'iPhone browser',ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)',touch:5,ios:true,home:false,legacy:false,need:true},
 {name:'iPad mobile identity',ua:'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)',touch:5,ios:true,home:false,legacy:false,need:true},
 {name:'Android tablet',ua:'Mozilla/5.0 (Linux; Android 14)',touch:5,ios:false,home:false,legacy:false,need:false},
 {name:'Mac installed web app',ua:mac,touch:0,ios:false,home:true,legacy:false,need:false},
];
try{for(const c of cases){Object.defineProperty(globalThis,'navigator',{configurable:true,value:{userAgent:c.ua,maxTouchPoints:c.touch,standalone:c.legacy}});Object.defineProperty(globalThis,'window',{configurable:true,value:{matchMedia:(q:string)=>({matches:q==='(display-mode: standalone)'&&c.home})}});assert.equal(phoneKind()==='ios',c.ios,c.name);assert.equal(!!runningInstalled(),c.home||c.legacy,c.name);assert.equal(needsAppleInstall(),c.need,c.name);}}
finally{if(nav)Object.defineProperty(globalThis,'navigator',nav);else Reflect.deleteProperty(globalThis,'navigator');if(win)Object.defineProperty(globalThis,'window',win);else Reflect.deleteProperty(globalThis,'window');}
console.log('PASS Apple install guidance: desktop-mode and mobile iPads/iPhones, both installed indicators, Mac/Android exclusion; no OS permissions used.');
