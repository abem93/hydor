// Actual BrowserMarkup and React StrictMode, with generated HTTP replies and unused UI dependencies stubbed.
// This checks effect lifetime, not native authority; packaged native acceptance remains separate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {build} from 'esbuild';
import {Browser} from '../../scripts/guide-shots/cdp.mjs';
const chrome=process.argv[process.argv.indexOf('--chrome')+1];assert(process.argv.includes('--chrome')&&path.isAbsolute(chrome)&&fs.existsSync(chrome),'Pass the configured headless Chromium executable');process.env.CHROME=chrome;
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'../..');
const stubs={
 '../../i18n/runtime':'export const tr=value=>value;',
 '../../lib/store':'export const toast=()=>{};export const toastError=error=>window.fixture.errors.push(error.message);',
 '../guide/ask':'export const useAskRun=()=>{};',
 '../markup/MarkupLayer':'export const MarkupLayer=()=>null;',
 '../markup/send':'export const sendToSession=()=>{};export const startWithMarkup=()=>{};export const WORDS={};',
 './BrowserAsk':'export const useBrowserAsk=()=>{};',
 './PageView':'export const desktopBrowser=()=>undefined;',
 './browsing':'export const streamedBrowserHere=()=>true;',
 '../../lib/api':`export const enc=encodeURIComponent;export const post=async(url,body)=>{const response=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});const value=await response.json();if(!response.ok)throw new Error(value.error);return value;};`,
};
const entry=`import React from 'react';import {createRoot} from 'react-dom/client';import {BrowserMarkup} from './web/src/features/browser/BrowserMarkup.tsx';
window.fixture={errors:[],closes:0};let root;
window.mountFixture=id=>{if(root)root.unmount();root=createRoot(document.querySelector('#app'));root.render(React.createElement(React.StrictMode,null,React.createElement(BrowserMarkup,{tab:{id,title:'Generated',url:'https://generated.example/'},area:null,onClose:()=>window.fixture.closes++,onSent:()=>{throw Error('No fixture may send');}})));};window.mountFixture('one');`;
const result=await build({stdin:{contents:entry,resolveDir:root,sourcefile:'generated-markup-replay.tsx',loader:'tsx'},bundle:true,write:false,platform:'browser',format:'iife',define:{'process.env.NODE_ENV':'"development"'},plugins:[{name:'unused-ui-fixtures',setup(plugin){plugin.onResolve({filter:/.*/},args=>args.importer.endsWith('/BrowserMarkup.tsx')&&Object.hasOwn(stubs,args.path)?{path:args.path,namespace:'generated-ui-stub'}:undefined);plugin.onLoad({filter:/.*/,namespace:'generated-ui-stub'},args=>({contents:stubs[args.path],loader:'js'}));}}]});
const javascript=result.outputFiles[0].text;assert(javascript.includes('Each child in a list should have a unique'),'Use genuine React development/StrictMode behavior');
let calls=[],completed=0,busy=false,reject=false;
const server=http.createServer((req,res)=>{
 if(req.url==='/fixture.js'){res.setHeader('content-type','text/javascript');res.end(javascript);return;}
 if(req.method==='POST'&&req.url.endsWith('/markup')){
  calls.push(req.url);if(busy){res.writeHead(409,{'content-type':'application/json'});res.end(JSON.stringify({error:'Mark up is busy'}));return;}
  busy=true;setTimeout(()=>{busy=false;completed++;res.writeHead(reject?409:200,{'content-type':'application/json'});res.end(JSON.stringify(reject?{error:'Generated refusal'}:{picture:'data:image/png;base64,generated',w:700,h:500,url:'https://generated.example/',title:'Generated',scrollY:0,token:'generated'}));},25);return;
 }
 res.setHeader('content-type','text/html');res.end('<div id="app"></div><script src="/fixture.js"></script>');
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));assert.notEqual(server.address().port,8790);
let browser;
const wait=async(predicate,label)=>{const end=Date.now()+5000;while(Date.now()<end){if(await predicate())return;await new Promise(r=>setTimeout(r,20));}throw Error('Timeout '+label);};
try{
 browser=await Browser.launch();const page=await browser.page();await page.goto(`http://127.0.0.1:${server.address().port}/`,{settle:0});await wait(()=>completed>=1,'first capture reply');
 assert.equal(calls.length,1,'StrictMode effect replay must share one pending capture');assert.deepEqual(await page.eval('window.fixture'),{errors:[],closes:0});
 await page.eval('window.mountFixture("two")');await wait(()=>completed>=2,'fresh mount capture');assert.equal(calls.length,2,'A genuine remount gets a fresh capture');assert(calls[1].includes('/two/markup'));assert.deepEqual(await page.eval('window.fixture'),{errors:[],closes:0});
 reject=true;await page.eval('window.mountFixture("refused")');await wait(async()=>completed>=3&&(await page.eval('window.fixture.closes'))===1,'single live refusal');assert.equal(calls.length,3);assert.deepEqual(await page.eval('window.fixture'),{errors:['Generated refusal'],closes:1});assert.equal(page.errors.length,0,JSON.stringify(page.errors));
 console.log('PASS real React StrictMode: one pending capture per mount, fresh capture on remount, one live refusal, no send or native capability.');
}finally{await browser?.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
