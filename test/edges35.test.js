import test from 'node:test'
import assert from 'node:assert/strict'
import {Ray,Scene,Texture,Vector3} from 'three'
import {textures} from '../src/art.js'
import {makeSurfaces} from '../src/batching.js'
import {portal35,places35,rotary35,plazas35,alleys35,begin35,finish35,at35,where35,ground35,left35,right35,field35,clearance35} from '../src/street35.js'
import {startRoad35} from '../src/route35.js'
import {buildTown35,plan35Town} from '../src/town35.js'
import {newCoast,prepare25,walkable} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'

const CELL=4,cell=(x,z)=>Math.floor(x/CELL)*1e5+Math.floor(z/CELL)
const paint=t=>{
 const old=globalThis.document,ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>({addColorStop(){},data:new Uint8ClampedArray(4)}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const names='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road denim skin hair'.split(' ').filter(k=>!textures[k])
 for(const k of names)textures[k]=new Texture()
 makeSurfaces(textures,true)
 t.after(()=>{for(const k of names){textures[k].dispose();delete textures[k]}if(old===undefined)delete globalThis.document;else globalThis.document=old})
}
const hill=()=>startRoad35(prepare25(nightShift24(newCoast(),8)))
// 그 둘레에 그려진 삼각형을 4 m 칸에 나눠 담아 두고 짧은 거리만 빠르게 살핀다.
function painted(){
 const scene=new Scene(),builder=buildTown35(scene,true),d=hill();scene.userData.light35={sun:0,sky:0,back:0}
 let step=builder.next(),grid=new Map(),key=null;while(!step.done)step=builder.next()
 const town=step.value,ray=new Ray(),spot=new Vector3()
 const go=s=>{
  const k=Math.floor(s/24);if(k===key)return;key=k
  const p=at35(k*24+12,0);for(let i=0;i<90;i++)town.visit33(d,p,{rain:0,power:1},false);scene.updateMatrixWorld(true);grid=new Map()
  for(const t of town.tiles)if(t.p&&t.a<s+45&&t.b>s-45)t.p.traverse(o=>{
   if(!o.isMesh||o.material.transparent)return
   const P=o.geometry.attributes.position.array,I=o.geometry.index.array,n=Math.min(I.length,o.geometry.drawRange.count)
   for(let i=0;i<n;i+=3){
    const [a,b,c]=[I[i]*3,I[i+1]*3,I[i+2]*3],x=[P[a],P[b],P[c]],z=[P[a+2],P[b+2],P[c+2]],q=[a,b,c].map(j=>new Vector3(P[j],P[j+1],P[j+2]));q.two=o.material.side===2
    for(let u=Math.floor(Math.min(...x)/CELL);u<=Math.floor(Math.max(...x)/CELL);u++)for(let v=Math.floor(Math.min(...z)/CELL);v<=Math.floor(Math.max(...z)/CELL);v++){const c=u*1e5+v,l=grid.get(c);l?l.push(q):grid.set(c,[q])}
   }
  })
 }
 const hit=(x,z,nx,nz,far,heights)=>{
  const y=ground35(x,z),cells=new Set();for(let t=0;t<=far+.4;t+=.4)cells.add(cell(x+nx*t,z+nz*t));ray.direction.set(nx,0,nz)
  for(const h of heights){ray.origin.set(x,y+h,z);for(const c of cells)for(const q of grid.get(c)||[])if(ray.intersectTriangle(q[0],q[1],q[2],!q.two,spot)&&spot.distanceTo(ray.origin)<far)return true}
  return false
 }
 return {d,go,hit}
}
test('35 거리를 준비하는 단계마다 안내 문구를 넘겨 불러오기가 중간에 끝나지 않는다',t=>{
 paint(t)
 const scene=new Scene(),builder=buildTown35(scene,true);scene.userData.light35={sun:0,sky:0,back:0};let n=0
 for(let step=builder.next();!step.done;step=builder.next()){n++;assert(typeof step.value==='string'&&step.value,'빈 단계 '+n)}
 assert(n>4)
})
test('35 둘레 담과 방호책은 걸을 수 있는 쪽이 아니라 막힌 쪽을 등진다',()=>{
 let n=0
 for(const q of [...rotary35,...plazas35,...alleys35])for(const {a:[a,b],b:[c,e],face} of plan35Town.rim(q)){
  const m=Math.hypot(c-a,e-b),x=(a+c)/2,z=(b+e)/2,ox=(b-e)/m*face*.4,oz=(c-a)/m*face*.4
  n++;assert(field35(x+ox,z+oz)<field35(x-ox,z-oz),'뒤집힌 담 '+x.toFixed(1)+','+z.toFixed(1))
 }
 assert(n>400)
})
test('35 막힌 가장자리에는 담이나 건물이 보이고 사람이 지나갈 만한 빈틈이 없다',t=>{
 paint(t)
 const {go,hit}=painted(),spots=[],G=.05
 for(let s=begin35+1;s<finish35-1;s+=.25){
  if(s>portal35[0]-2&&s<portal35[1]+2||s>places35.bridge[0]-2&&s<places35.bridge[1]+2)continue
  for(const d of [-1,1])spots.push([at35(s,d*((d>0?right35(s):left35(s))-.42)),'길'+d,s,s])
 }
 for(const [i,q] of alleys35.entries())for(const d of [-1,1])for(let t=.25;t<q.to-.2;t+=.25)spots.push([q.road.at(t,d*(q.half-.42)),'샛길'+i+'/'+d,t])
 for(const [i,q] of rotary35.entries())for(let a=0;a<720;a++)spots.push([{x:q.x+Math.cos(a*Math.PI/360)*(q.outer-.42),z:q.z+Math.sin(a*Math.PI/360)*(q.outer-.42)},'로터리'+i,a/4])
 for(const q of spots)q[3]??=where35(q[0].x,q[0].z).s
 spots.sort((a,b)=>Math.floor(a[3]/24)-Math.floor(b[3]/24))
 let seen=0;const bare=new Map()
 for(const [{x,z},name,t,s] of spots){
  if(field35(x,z)<.36)continue
  let nx=field35(x-G,z)-field35(x+G,z),nz=field35(x,z-G)-field35(x,z+G);const n=Math.hypot(nx,nz);if(n<.02)continue
  nx/=n;nz/=n;if(field35(x+nx*.87,z+nz*.87)>-.02)continue
  seen++;go(s);if(!hit(x,z,nx,nz,2.2,[.3,.6,.75,1.05,1.5])){const l=bare.get(name)||[];l.push(t);bare.set(name,l)}
 }
 const gaps=[];for(const [name,l] of bare){l.sort((a,b)=>a-b);let from=0;for(let i=1;i<=l.length;i++)if(i===l.length||l[i]-l[i-1]>.3){if(l[i-1]-l[from]>.6)gaps.push(name+' '+l[from].toFixed(1)+'~'+l[i-1].toFixed(1));from=i}}
 assert(seen>30000);assert.deepEqual(gaps,[])
})
test('35 로터리에서 걸을 수 있는 자리를 담이 가로지르지 않는다',t=>{
 paint(t)
 const {d,go,hit}=painted(),bad=[];let steps=0;d.foes.forEach(e=>{e.down=1})
 const free=(x,z)=>clearance35(x,z)>=.4&&walkable(d,x,z)
 for(const r of rotary35)for(let s=r.s-46;s<r.s+46;s+=.8)for(let u=-34;u<=34;u+=.8){
  const p=at35(s,u);if(!free(p.x,p.z))continue
  for(const [x,z] of [[1,0],[0,1]]){
   if(![.3,.6,.9].every(t=>free(p.x+x*t,p.z+z*t)))continue
   steps++;go(s);if(hit(p.x,p.z,x,z,.9,[.5,.9])||hit(p.x+x*.9,p.z+z*.9,-x,-z,.9,[.5,.9]))bad.push(p.x.toFixed(1)+','+p.z.toFixed(1))
  }
 }
 // 가는 표지판 기둥 몇 개는 그대로 지나간다.
 assert(steps>10000);assert(bad.length<=3,bad.join(' '))
})
