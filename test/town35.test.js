import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Scene,Texture,Vector3} from 'three'
import {textures} from '../src/art.js'
import {makeSurfaces} from '../src/batching.js'
import {portal35,begin35,finish35,at35,tunnel35,clearance35,height35,asphalt35} from '../src/street35.js'
import {startRoad35} from '../src/route35.js'
import {buildTown35} from '../src/town35.js'
import {newCoast,prepare25} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'

const put=(p,s,u=0,turn=0)=>{const q=at35(s,u);return Object.assign(p,{x:q.x,z:q.z,yaw:q.yaw+turn})}
const hill=()=>startRoad35(prepare25(nightShift24(newCoast(),8)))
const paint=t=>{
 const old=globalThis.document,ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>({addColorStop(){},data:new Uint8ClampedArray(4)}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const names='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road denim skin hair'.split(' ').filter(k=>!textures[k])
 for(const k of names)textures[k]=new Texture()
 makeSurfaces(textures,true)
 t.after(()=>{for(const k of names){textures[k].dispose();delete textures[k]}if(old===undefined)delete globalThis.document;else globalThis.document=old})
}
test('35 그려진 도로, 터널, 벽은 걷는 규칙과 같은 자리에 있고 지나온 거리는 치운다',t=>{
 paint(t)
 const scene=new Scene(),builder=buildTown35(scene,true);scene.userData.light35={sun:0,sky:0,back:0}
 let step=builder.next();while(!step.done)step=builder.next()
 const town=step.value,d=hill(),sky={rain:0,power:1},down=new Vector3(0,-1,0),up=new Vector3(0,1,0)
 const cast=(o,v,far)=>{const list=[];scene.traverse(q=>{if(q.isMesh&&!q.material.transparent)list.push(q)});return new Raycaster(o,v,0,far).intersectObjects(list,false)[0]}
 let most=0
 for(let s=begin35+20;s<finish35-12;s+=24){
  const p=put({},s);for(let i=0;i<400;i++)town.visit33(d,p,sky,false)
  scene.updateMatrixWorld(true);most=Math.max(most,town.tiles.filter(t=>t.p&&t.school===undefined).length);if(s<3700)assert(!town.tiles.some(t=>t.p&&t.school>=0),'너무 일찍 만든 학교 '+s)
  for(const u of [-2.6,0,2.6]){
   const q=at35(s,u);if(clearance35(q.x,q.z)<.4)continue
   const y=height35(q.x,q.z),hit=cast(new Vector3(q.x,y+1.6,q.z),down,4)
   assert(hit&&Math.abs(hit.point.y-y)<.05,'바닥 '+s+' '+u+' '+(hit?hit.point.y-y:'없음'))
   const roof=cast(new Vector3(q.x,y+1.6,q.z),up,30)
   if(tunnel35(q.x,q.z)>2)assert(roof&&roof.distance>2.6&&roof.distance<6,'천장 '+s);else if(!tunnel35(q.x,q.z))assert(!roof||roof.distance>(u<asphalt35(s,1)&&-u<asphalt35(s,-1)?2.9:.7),'표지판과 전선보다 낮게 길을 덮은 것 '+s+' '+u)
  }
  if(tunnel35(p.x,p.z)>2)for(const side of [-1,1]){
   const v=new Vector3(Math.cos(p.yaw)*side,0,Math.sin(p.yaw)*side),hit=cast(new Vector3(p.x,height35(p.x,p.z)+1.5,p.z),v,9)
   assert(hit&&hit.distance<4.85,'터널 벽 '+s)
  }
 }
 // 앞뒤 250m와 터널 위 산만 남는다. 전체는 84칸이다.
 assert(most<=16);assert(town.stats.removed>60)
 // 두 입구는 산이나 벽에 가려지지 않고 열려 있다.
 for(const [s,turn] of [[portal35[0]-8,0],[portal35[1]+8,Math.PI]])for(const u of [-1,1])for(const h of [2.4,4.4]){
  const p=at35(s,u);for(let i=0;i<400;i++)town.visit33(d,p,sky,false);scene.updateMatrixWorld(true)
  const yaw=p.yaw+turn,hit=cast(new Vector3(p.x,height35(p.x,p.z)+h,p.z),new Vector3(Math.sin(yaw),0,-Math.cos(yaw)),16);assert(!hit,'막힌 입구 '+s)
 }
})
