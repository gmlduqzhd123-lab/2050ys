import {T} from './art.js'
import {slot35} from './batching.js'
// 상자 하나하나를 객체로 만들지 않고 꼭짓점을 바로 적는다. 가까운 구간만
// 만들었다 지우기를 되풀이해도 화면이 끊기지 않게 하는 데 필요하다.
const tints=new Map(),probe=new T.Color()
export function tint35(hex){
 if(!tints.has(hex)){probe.setHex(hex);tints.set(hex,[probe.r,probe.g,probe.b])}
 return tints.get(hex)
}
const slots=new Map([['',-1],['lit',-2]])
const slot=name=>{if(!slots.has(name))slots.set(name,slot35(name));return slots.get(name)}
export class Pen35{
 constructor(size=2048,split=false){
  this.details=split?[]:null
  this.count=0;this.items=0;this.size=size
  this.position=new Float32Array(size*3);this.normal=new Float32Array(size*3)
  this.uv=new Float32Array(size*2);this.color=new Float32Array(size*3)
  this.tile=new Float32Array(size);this.index=new Uint32Array(size*2)
  this.at(0,0,0,0)
 }
 clear(){this.count=this.items=0;if(this.details)this.details.length=0}
 at(x,y,z,yaw=0,lean=0){this.ox=x;this.oy=y;this.oz=z;this.c=Math.cos(yaw);this.s=Math.sin(yaw);this.lean=lean;return this}
 grow(n){
  while(this.count+n>this.size)this.size*=2
  for(const [key,k] of [['position',3],['normal',3],['uv',2],['color',3],['tile',1]])if(this[key].length<this.size*k){const a=new Float32Array(this.size*k);a.set(this[key]);this[key]=a}
  if(this.index.length<this.size*2){const a=new Uint32Array(this.size*2);a.set(this.index);this.index=a}
 }
 vertex(x,y,z,nx,ny,nz,u,v,c,f,t){
  if(this.count+1>this.size)this.grow(1)
  const i=this.count++,k=i*3
  this.position[k]=x;this.position[k+1]=y;this.position[k+2]=z
  this.normal[k]=nx;this.normal[k+1]=ny;this.normal[k+2]=nz
  this.uv[i*2]=u;this.uv[i*2+1]=v
  this.color[k]=c[0]*f;this.color[k+1]=c[1]*f;this.color[k+2]=c[2]*f;this.tile[i]=t
  return i
 }
 triangle(a,b,c){
  if(this.items+3>this.index.length)this.grow(this.size)
  this.index[this.items++]=a;this.index[this.items++]=b;this.index[this.items++]=c
 }
 // 세계 좌표 네 점. 바깥에서 볼 때 반시계 방향으로 준다.
 face(p,color,name='',scale=3,shade,uv,normal){
  const [a,b,c,d]=p
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2]
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,n=Math.hypot(nx,ny,nz)
  if(n<1e-9){
   const wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2]
   nx=uy*wz-uz*wy;ny=uz*wx-ux*wz;nz=ux*wy-uy*wx;n=Math.hypot(nx,ny,nz)||1
  }
  nx/=n;ny/=n;nz/=n
  if(normal)[nx,ny,nz]=normal
  const w=Math.hypot(ux,uy,uz)/scale,h=Math.hypot(vx,vy,vz)/scale
  const q=uv||[[0,0],[w,0],[w,h],[0,h]],t=slot(name),k=Array.isArray(color)?color:tint35(color)
  const i=this.vertex(...a,nx,ny,nz,...q[0],k,shade?shade[0]:1,t)
  this.vertex(...b,nx,ny,nz,...q[1],k,shade?shade[1]:1,t)
  this.vertex(...c,nx,ny,nz,...q[2],k,shade?shade[2]:1,t)
  this.vertex(...d,nx,ny,nz,...q[3],k,shade?shade[3]:1,t)
  this.triangle(i,i+1,i+2)
  if(c!==d)this.triangle(i,i+2,i+3)
 }
 point(a,b,c){return [this.ox+a*this.c-c*this.s,this.oy+b-c*this.lean,this.oz+a*this.s+c*this.c]}
 // 지금 자리 기준 상자. x는 오른쪽, z는 뒤쪽이다.
 box(color,x,y,z,w,h,d,name='',scale=3,under=false,low=1){
  const start=this.items
  const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z-d/2,k=z+d/2,P=(a,b,c)=>this.point(a,b,c),s=low===1?null:[low,low,1,1]
  this.face([P(l,b,k),P(r,b,k),P(r,t,k),P(l,t,k)],color,name,scale,s)
  this.face([P(r,b,f),P(l,b,f),P(l,t,f),P(r,t,f)],color,name,scale,s)
  this.face([P(r,b,k),P(r,b,f),P(r,t,f),P(r,t,k)],color,name,scale,s)
  this.face([P(l,b,f),P(l,b,k),P(l,t,k),P(l,t,f)],color,name,scale,s)
  this.face([P(l,t,k),P(r,t,k),P(r,t,f),P(l,t,f)],color,name,scale)
  if(under)this.face([P(l,b,f),P(r,b,f),P(r,b,k),P(l,b,k)],color,name,scale)
  if(this.details&&w*h+w*d+h*d<.16&&Math.max(w,h,d)<1)this.details.push(start,this.items)
 }
 // 정면(뒤쪽 z+)을 향한 판 하나. 창과 문, 표지에 쓴다.
 panel(color,x,y,z,w,h,name='',scale=3,uv){
  const P=(a,b)=>this.point(a,b,z)
  this.face([P(x-w/2,y-h/2),P(x+w/2,y-h/2),P(x+w/2,y+h/2),P(x-w/2,y+h/2)],color,name,scale,null,uv)
 }
 tube(color,x,y,z,r0,r1,h,sides=8,name='',cap=true){
  const start=this.items
  const ring=(r,b)=>Array.from({length:sides},(_,i)=>{const a=i*2*Math.PI/sides;return this.point(x+r*Math.cos(a),b,z-r*Math.sin(a))})
  const a=ring(r0,y-h/2),b=ring(r1,y+h/2),top=this.point(x,y+h/2,z)
  for(let i=0;i<sides;i++){
   const j=(i+1)%sides
   this.face([a[i],a[j],b[j],b[i]],color,name)
   if(cap)this.face([b[i],b[j],top,top],color,name)
  }
  if(this.details&&h<1.6&&Math.max(r0,r1)<.11)this.details.push(start,this.items)
 }
 geometry(){
  const g=new T.BufferGeometry(),cut=(a,n)=>a.slice(0,this.count*n)
  g.setAttribute('position',new T.BufferAttribute(cut(this.position,3),3))
  g.setAttribute('normal',new T.BufferAttribute(cut(this.normal,3),3))
  g.setAttribute('uv',new T.BufferAttribute(cut(this.uv,2),2))
  g.setAttribute('color',new T.BufferAttribute(cut(this.color,3),3))
  g.setAttribute('atlasIndex',new T.BufferAttribute(cut(this.tile,1),1))
  // 본체와 자잘한 장식을 같은 버퍼에 둔다. 거리가 바뀌면 인덱스 범위만 바꾼다.
  const order=this.count<65536?new Uint16Array(this.items):new Uint32Array(this.items)
  let end=0,at=0,trim=this.items
  if(this.details)for(let i=0;i<this.details.length;i+=2){
   const a=this.details[i],b=this.details[i+1]
   for(;end<a;end++)order[at++]=this.index[end]
   trim-=b-a
   for(let j=a;j<b;j++)order[trim+j-a]=this.index[j]
   end=b
  }
  order.set(this.index.subarray(end,this.items),at)
  if(trim<this.items)g.userData.far35=trim
  g.setIndex(new T.BufferAttribute(order,1))
  return g
 }
}
