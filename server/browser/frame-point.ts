/** Map a top-frame CSS point into the unit content square of a transformed iframe. */
export function framePoint(quad:unknown,x:unknown,y:unknown):{x:number;y:number}|null {
  if(!Array.isArray(quad)||quad.length!==8||typeof x!=='number'||typeof y!=='number'||![...quad,x,y].every(n=>typeof n==='number'&&Number.isFinite(n)&&Math.abs(n)<=1e8))return null;
  const scale=Math.max(...quad.map((n,i)=>Math.abs(n-quad[i%2])));
  if(scale<1e-8)return null;
  const p=Array.from({length:4},(_,i)=>({x:(quad[2*i]-quad[0])/scale,y:(quad[2*i+1]-quad[1])/scale}));
  const epsilon=1e-10;
  const crosses=p.map((a,i)=>{const b=p[(i+1)%4],c=p[(i+2)%4];return (b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x);});
  if(!crosses.every(n=>n>epsilon)&&!crosses.every(n=>n< -epsilon))return null;
  const dx1=p[1].x-p[2].x,dx2=p[3].x-p[2].x,dx3=p[0].x-p[1].x+p[2].x-p[3].x;
  const dy1=p[1].y-p[2].y,dy2=p[3].y-p[2].y,dy3=p[0].y-p[1].y+p[2].y-p[3].y;
  let g=0,h=0;
  if(Math.abs(dx3)>epsilon||Math.abs(dy3)>epsilon){
    const determinant=dx1*dy2-dx2*dy1;if(Math.abs(determinant)<epsilon)return null;
    g=(dx3*dy2-dx2*dy3)/determinant;h=(dx1*dy3-dx3*dy1)/determinant;
  }
  if(Math.min(1+g,1+h,1+g+h)<=epsilon)return null;
  const a=p[1].x*(1+g),b=p[3].x*(1+h),d=p[1].y*(1+g),e=p[3].y*(1+h);
  const px=(x-quad[0])/scale,py=(y-quad[1])/scale;
  const aa=a-px*g,bb=b-px*h,dd=d-py*g,ee=e-py*h,determinant=aa*ee-bb*dd;
  if(Math.abs(determinant)<epsilon)return null;
  const u=(px*ee-bb*py)/determinant,v=(aa*py-px*dd)/determinant;
  return Number.isFinite(u)&&Number.isFinite(v)&&u>=0&&u<1&&v>=0&&v<1?{x:u,y:v}:null;
}
