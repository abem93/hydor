// Generated silent loopback media only; Chromium is muted and all profiles are disposable.
import assert from 'node:assert/strict';
import {withPage} from './reading/page-for-tests.ts';
import {Tab} from './tab.ts';
const wav=Buffer.alloc(44+8000*60*2);wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(8000,24);wav.writeUInt32LE(16000,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(wav.length-44,40);
const video='<video tabindex="0" controls muted loop src="/silent.wav" style="position:fixed;left:20px;top:20px;width:300px;height:160px"></video>';
const result=await withPage('media-context',{'/':`<style>body{margin:0;height:2000px}</style>${video}<iframe src="/child" style="position:fixed;left:400px;top:20px;width:350px;height:200px;border:0"></iframe>`,'/child':video,'/silent.wav':()=>({type:'audio/wav',body:wav})},async page=>{
 const session=page.session!,frame=(await session.send('Page.getFrameTree')).frameTree.frame.id;
 const owner={newId:()=>1,forget:()=>{},changed:()=>{},dialog:()=>{},opening:()=>0},tab=new Tab(owner,'generated-media',session,'');
 tab.url=page.url;tab.loaderId='generated-media-a';Object.assign(tab,{liveId:frame});
 await page.evaluate(`new Promise((resolve,reject)=>{const v=document.querySelector('video');if(v.readyState>=2)return resolve(true);v.addEventListener('loadeddata',()=>resolve(true),{once:true});v.addEventListener('error',()=>reject(Error('Generated WAV did not load')),{once:true});})`);
 const at=()=>tab.pageContext(.1,.1,()=>{if(tab.owner!==owner)throw Error('ownership changed');});
 const menu=await at();assert.deepEqual(menu.context.media,{kind:'video',paused:true,muted:true,loop:true,controls:true,error:false},'Selected video controls');assert(menu.media);await menu.valid();
 await menu.media.run('media-unmute');await assert.rejects(menu.media.run('media-mute'),/media changed/);assert.equal(await page.evaluate(`document.querySelector('video').muted`),false,'One-use action changes the actual video');
 for(const [action,property,expected]of [['media-loop','loop',false],['media-controls','controls',false],['media-mute','muted',true]] as const){const capture=await at();await capture.media!.run(action);assert.equal(await page.evaluate(`document.querySelector('video').${property}`),expected);await capture.dispose?.();}
 const playing=await at();await playing.media!.run('media-play');assert.equal(await page.evaluate(`document.querySelector('video').paused`),false,'Actual silent media playback');
 const paused=await at();await paused.media!.run('media-pause');assert.equal(await page.evaluate(`document.querySelector('video').paused`),true,'Actual pause');
 const invalid=await at();await assert.rejects(invalid.media!.run('shell'),/supported media/);await invalid.dispose?.();
 const changedState=await at();await page.evaluate(`document.querySelector('video').loop=true`);await assert.rejects(changedState.media!.run('media-controls'),/media changed/);assert.equal(await page.evaluate(`document.querySelector('video').controls`),false);
 const moved=await at();await page.evaluate(`scrollTo(0,100)`);await assert.rejects(moved.valid(),/page moved/);await assert.rejects(moved.media!.run('media-controls'),/frame changed/);await page.evaluate('scrollTo(0,0)');
 const covered=await at();await page.evaluate(`const cover=document.createElement('div');cover.id='cover';cover.style='position:fixed;inset:0;z-index:1000';document.body.append(cover);`);await assert.rejects(covered.media!.run('media-controls'),/media changed/);await page.evaluate(`document.querySelector('#cover').remove()`);
 const source=await at();await page.evaluate(`document.querySelector('video').src='/silent.wav?replacement'`);await assert.rejects(source.media!.run('media-controls'),/media changed/);
 const old=await at();await page.evaluate(`const v=document.querySelector('video');v.replaceWith(v.cloneNode(true))`);await assert.rejects(old.media!.run('media-controls'),/media changed/);
 const navigation=await at();tab.loaderId='generated-media-b';await assert.rejects(navigation.media!.run('media-controls'),/page changed/);
 const revoked=await at();tab.owner={...owner};await assert.rejects(revoked.media!.run('media-controls'),/ownership changed/);tab.owner=owner;
 await page.evaluate(`document.querySelector('video').focus()`);const keyboard=await tab.pageContext(.5,.5,()=>{},true);assert.equal(keyboard.context.media?.kind,'video');await keyboard.media!.run('media-controls');assert.equal(await page.evaluate(`document.querySelector('video').controls`),true);
 const child=await tab.pageContext(.5,.1,()=>{});assert.equal(child.context.media?.kind,'video');await child.valid();await child.media!.run('media-unmute');assert.equal(await page.evaluate(`document.querySelector('iframe').contentDocument.querySelector('video').muted`),false,'Captured child frame receives the action');assert.equal(await page.evaluate(`document.querySelector('video').muted`),true,'Parent media is unchanged by child action');
 const noMedia=await tab.pageContext(.9,.7,()=>{});assert.equal(noMedia.context.media,undefined);assert.equal(noMedia.media,undefined);await noMedia.dispose?.();
});
assert.notEqual(result,null,'Real Chromium required');console.log('PASS actual streamed-media controls: playback, pause, mute, loop, controls, keyboard/iframe targeting, one-use and document/source/state/position/ownership refusals.');
