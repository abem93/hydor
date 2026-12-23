import assert from 'node:assert/strict';
import {StreamPageCommands,onStreamPageCommand,deliverStreamPageCommand} from './stream-page-commands.ts';
import type {BrowserReadingCommand} from '@shared/browser-context';
import type {BrowserTab} from '@shared/browser';
const command:BrowserReadingCommand={cmd:'ask',target:'right',url:'https://generated.example/right',loadedAt:1234,text:'Generated selected text'};
const tabs=():BrowserTab[]=>[{id:'left',title:'Left',url:'https://generated.example/left',loadedAt:1234,active:true},{id:'right',title:'Right',url:command.url,loadedAt:1234,active:false}];
let view={open:true,driver:'user' as 'user'|'agent',tabs:tabs()},here=true,selected:string[]=[],performed:BrowserReadingCommand[]=[];
let select=async(id:string)=>{selected.push(id);view={...view,tabs:view.tabs.map(t=>({...t,active:t.id===id}))};};
const env={here:()=>here,view:()=>view,select:(id:string)=>select(id),perform:(c:BrowserReadingCommand)=>{performed.push(c);}};
const router=new StreamPageCommands(env);await router.run(command);assert.deepEqual(selected,['right']);assert.equal(performed[0].target,'right','The inactive pane is selected before the existing workflow runs');
const reset=()=>{view={open:true,driver:'user',tabs:tabs()};selected=[];performed=[];here=true;};
for(const mutate of [()=>{here=false;},()=>{view.driver='agent';},()=>{view.open=false;},()=>{view.tabs[1].private=true;},()=>{view.tabs[1].url+='?changed';},()=>{view.tabs[1].loadedAt=(view.tabs[1].loadedAt??0)+1;},()=>{view.tabs[1].asleep=true;}]){reset();mutate();await router.run(command);assert.equal(performed.length,0);assert.equal(selected.length,0);}
reset();view.tabs[1].private=true;await router.run({...command,cmd:'translate-text'});assert.equal(performed.length,1,'Explicit selected-text translation can use its existing private workflow');
reset();select=async id=>{view.tabs[1].loadedAt=(view.tabs[1].loadedAt??0)+1;view.tabs=view.tabs.map(t=>({...t,active:t.id===id}));};await router.run(command);assert.equal(performed.length,0,'A reload at the same address during selection is refused');
reset();select=async id=>{view.driver='agent';view.tabs=view.tabs.map(t=>({...t,active:t.id===id}));};await router.run(command);assert.equal(performed.length,0,'Control loss during selection is refused');
reset();let release!:()=>void;select=async id=>{await new Promise<void>(resolve=>{release=resolve;});view.tabs=view.tabs.map(t=>({...t,active:t.id===id}));};const pending=router.run(command);await Promise.resolve();router.dispose();release();await pending;assert.equal(performed.length,0,'Unmount cannot deliver an action after an awaited selection');
reset();select=async id=>{await new Promise<void>(resolve=>{release=resolve;});view.tabs=view.tabs.map(t=>({...t,active:t.id===id}));};const bounded=new StreamPageCommands(env);const held=Array.from({length:8},()=>bounded.run(command));await assert.rejects(bounded.run(command),/earlier browser menu/);await Promise.resolve();release();await Promise.all(held);assert.equal(performed.length,8);bounded.dispose();
let heard=0;const off=onStreamPageCommand(async()=>{heard++;});await deliverStreamPageCommand(command);off();await deliverStreamPageCommand(command);assert.equal(heard,1,'Page listeners are removed on unmount');
console.log('PASS streamed reading delivery: exact pane, load identity, control/private/forwarded refusals, stale asynchronous work, bounded queue and listener cleanup.');
