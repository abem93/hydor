import assert from 'node:assert/strict';
import {PageContextMenus} from './page-context.ts';
import {pageReadingCommand,personalPage,READING_ACTIONS} from './page-reading-actions.ts';
import type {BrowserPageContext} from '../../shared/browser-context.ts';
const owner={},tab={},menus=new PageContextMenus();
const personal={private:false,url:'https://generated.example/',title:'Generated page',loadedAt:1234};
const context:BrowserPageContext={url:'https://embedded.example/',title:'Embedded frame',link:'',image:'',selection:'Generated selected words',back:false,forward:false,personal};
try{
 for(const action of READING_ACTIONS){const ticket=menus.prepare(owner,tab,{context,valid:async()=>{}});const claimed=await menus.claim(owner,tab,ticket.token,action);const command=pageReadingCommand(claimed.context,action,'owned-tab');assert.equal(command.url,personal.url,'Use the containing page, never a child frame URL');assert.equal(command.target,'owned-tab');assert.equal(command.loadedAt,1234);await assert.rejects(menus.claim(owner,tab,ticket.token,action),/again/);}
 assert.deepEqual(pageReadingCommand(context,'bookmark','owned-tab'),{cmd:'bookmark',target:'owned-tab',url:personal.url,loadedAt:1234,title:'Generated page'});
 assert.equal(pageReadingCommand(context,'read-later','owned-tab').cmd,'later');
 const quote=pageReadingCommand(context,'ask-selection','owned-tab');assert.equal(quote.cmd,'ask');assert('text'in quote&&quote.text===context.selection);
 for(const [action,limit]of [['ask-selection',4000],['translate-selection',5000]] as const){const command=pageReadingCommand({...context,selection:'x'.repeat(16000)},action,'owned-tab');assert('text'in command);assert.equal(command.text.length,limit);}
 const privateContext={...context,personal:{...personal,private:true}};assert.throws(()=>pageReadingCommand(privateContext,'ask-selection','owned-tab'),/page changed/);assert.equal(pageReadingCommand(privateContext,'translate-selection','owned-tab').cmd,'translate-text','Explicit selected-text translation follows the existing private-page workflow');assert.equal(pageReadingCommand(privateContext,'bookmark','owned-tab').cmd,'bookmark','Explicit private bookmark preserves the existing workflow');
 for(const invalid of [{...context,personal:undefined},{...context,personal:{...personal,url:'file:///tmp/generated'}},{...context,personal:{...personal,url:'https://user:generated@example.invalid/'}},{...context,personal:{...personal,loadedAt:0}}])assert.throws(()=>pageReadingCommand(invalid,'bookmark','owned-tab'));
 assert.throws(()=>pageReadingCommand({...context,editing:{copy:true,writable:true}},'ask-selection','owned-tab'),/page changed/);assert.throws(()=>pageReadingCommand({...context,selection:'  '},'ask-selection','owned-tab'),/page changed/);assert.throws(()=>pageReadingCommand(context,'shell','owned-tab'),/menu action/);
 for(const url of ['javascript:alert(1)','data:text/plain,generated','file:///tmp/generated','https://user:generated@example.invalid/','https://generated.example/'+'x'.repeat(4000)])assert.equal(personalPage(url,'Generated',false,1234),undefined);
 assert.equal(personalPage(personal.url,'x'.repeat(2000),false,1234)?.title.length,500);
}finally{await menus.close();}
console.log('PASS fixed personal reading actions: one-use menus, original page identity, explicit private bookmarks/translations, private Ask refusal, text bounds, no field reads, invalid targets and URLs.');
