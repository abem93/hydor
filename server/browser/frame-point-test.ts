import assert from 'node:assert/strict';
import {framePoint} from './frame-point.ts';
// Independent forward transforms cover translation, scale, rotation, skew, reflection and perspective.
for(const [a,b,c,d,e,f,g,h] of [[300,0,20,0,200,100,0,0],[0,-200,400,300,0,10,0,0],[280,80,-500,-40,170,250,0,0],[-300,0,400,0,200,10,0,0],[350,50,40,25,240,90,.25,.4]]){
 const project=(u:number,v:number)=>({x:(a*u+b*v+c)/(g*u+h*v+1),y:(d*u+e*v+f)/(g*u+h*v+1)});
 const quad=[[0,0],[1,0],[1,1],[0,1]].flatMap(([u,v])=>{const p=project(u,v);return[p.x,p.y];});
 for(const u of [.01,.2,.5,.8,.99])for(const v of [.01,.3,.7,.99]){
  const point=project(u,v),local=framePoint(quad,point.x,point.y);assert(local);assert(Math.abs(local.x-u)<1e-8&&Math.abs(local.y-v)<1e-8);
 }
 const outside=project(-.1,.5);assert.equal(framePoint(quad,outside.x,outside.y),null,'Never clamp an outside point into a child frame');
}
for(const quad of [null,[],[0,0,1,0,1,1,0],[0,0,0,0,0,0,0,0],[0,0,100,100,100,0,0,100],[0,0,100,0,50,10,0,100],[0,0,1,0,1,NaN,0,1],[0,0,1e9,0,1e9,1,0,1]])assert.equal(framePoint(quad,.5,.5),null);
for(const [x,y]of [[NaN,0],[0,Infinity],['1',0],[0,null]])assert.equal(framePoint([0,0,100,0,100,100,0,100],x,y),null);
assert.deepEqual(framePoint([20,100,320,100,320,300,20,300],170,200),{x:.5,y:.5});
console.log('PASS frame content mapping: affine/projective round trips, reflections, outside and malformed/degenerate rejection.');
