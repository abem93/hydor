// Generated fixed-catalog cache only; never fetches a public URL or reads a user profile.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
export async function seedFilterCache(root,data,rules){
 assert.equal(process.env.HYDOR_ISOLATED,'1');assert.equal(process.env.HYDOR_TEST_NO_KEYCHAIN,'1');const actual=fs.realpathSync(data);assert(actual.startsWith('/private/tmp/')||actual.startsWith('/tmp/'));assert.equal(fs.statSync(actual).mode&0o077,0);assert(typeof rules==='string'&&rules.length<65536);
 const read=spawnSync(process.execPath,['--experimental-strip-types','--input-type=module','-e','import {adListsToUse} from '+JSON.stringify(pathToFileURL(path.join(root,'shared/browser.ts')).href)+';process.stdout.write(JSON.stringify(adListsToUse({adblock:true,cookieBanners:true,adLists:[]})));'],{encoding:'utf8'});assert.equal(read.status,0,read.stderr);const lists=JSON.parse(read.stdout);
 const {createListStore,RESOURCES_URL}=createRequire(import.meta.url)(path.join(root,'desktop/adblock-lists.cjs')),catalog=new Set(lists.flatMap(list=>list.urls));let writes=0;
 const store=createListStore({dir:path.join(actual,'browser/adblock'),fetch:async url=>{assert(catalog.has(String(url))||String(url)===RESOURCES_URL);writes++;return new Response(String(url)===RESOURCES_URL?JSON.stringify({scriptlets:[],redirects:[]}):'! Expires: 4 days\n'+rules+'\n');}});
 await store.sync(lists);await store.resources.refresh();assert(lists.every(list=>!store.due(list.id))&&!store.resources.due());assert.equal(fs.statSync(path.join(actual,'browser')).mode&0o077,0);return writes;
}
