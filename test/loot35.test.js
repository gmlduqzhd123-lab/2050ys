import test from 'node:test'
import assert from 'node:assert/strict'
import {Texture} from 'three'
import {T,group,textures} from '../src/art.js'
import {makeSurfaces} from '../src/batching.js'
import {begin35,at35,height35,props35} from '../src/street35.js'
import {startRoad35} from '../src/route35.js'
import {newCoast,prepare25} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {heroFight35} from '../src/fight35.js'
import {loot35} from '../src/loot35.js'
import {steps35} from '../src/needs35.js'

const paint=t=>{
 const old=globalThis.document,ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>({addColorStop(){},data:new Uint8ClampedArray(4)}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const names='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road denim skin hair'.split(' ').filter(k=>!textures[k])
 for(const k of names)textures[k]=new Texture()
 makeSurfaces(textures,true)
 t.after(()=>{for(const k of names){textures[k].dispose();delete textures[k]}if(old===undefined)delete globalThis.document;else globalThis.document=old})
}
// 뼈대만 있는 주인공. 관절의 길이는 실제 인물과 같다.
const body=()=>{
 const rig=group(null),waist=group(rig,0,.9,0),chest=group(rig,0,.95,0),head=group(chest,0,.55,0)
 const parts=[-1,1].map(d=>{
  const arm=group(chest,d*.18,.42,0),elbow=group(arm,0,-.28,0),wrist=group(elbow,0,-.27,0),hip=group(waist,d*.1,0,0),knee=group(hip,0,-.435,0),ankle=group(knee,0,-.394,0)
  wrist.userData.bend={digits:[group(wrist),group(wrist),group(wrist),group(wrist)],thumb:group(wrist)}
  return {arm,elbow,wrist,hip,knee,ankle,d}
 })
 return {rig,puppet:{rig,waist,body:chest,head,parts,jaw:group(head)}}
}
test('35 던지고 나면 왼손이 다시 두 손 무기의 자루를 잡는다',t=>{
 paint(t)
 for(const id of [13,5,6]){
  const hero=body(),joints=hero.puppet.parts.flatMap(p=>[p.arm,p.elbow,p.wrist,p.hip,p.knee,p.ankle]).concat(hero.puppet.waist,hero.puppet.body,hero.puppet.head).map(o=>[o,o.position.clone()])
  const fight=heroFight35(hero),palm=new T.Vector3()
  const step=(n,o={})=>{for(let i=0;i<n;i++){for(const [q,p] of joints){q.position.copy(p);q.rotation.set(0,0,0)}fight.hide();fight({id,cap:0,pitch:0,aim:false,time:1,pace:0,phase:0,toss:null,cock:false,...o},1/60)}}
  const apart=()=>{hero.rig.updateMatrixWorld(true);const mount=hero.rig.children.find(c=>c.children.some(q=>q.mechanism)),gun=mount.children.find(q=>q.mechanism);hero.puppet.parts[0].wrist.localToWorld(palm.set(0,-.092,0));gun.worldToLocal(palm);return Math.hypot(palm.x,palm.z)}
  step(60);assert(apart()<.1,'처음 '+id+' '+apart())
  step(20,{cock:true});for(let i=0;i<13;i++)step(1,{toss:i});step(90);assert(apart()<.1,'던진 뒤 '+id+' '+apart())
 }
})
test('35 연막 네 개를 한꺼번에 피워도 가까운 연기가 빠지지 않는다',t=>{
 paint(t)
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),p=at35(begin35+60,1.6);Object.assign(d,{x:p.x,z:p.z,yaw:p.yaw,clock:300})
 const scene=new T.Scene();scene.fog=new T.FogExp2(0x999999,.01)
 const loot=loot35(scene),cam=new T.PerspectiveCamera(60,1,.05,500),light=new T.PointLight();cam.position.set(d.x,height35(d.x,d.z)+1.9,d.z);cam.rotation.y=-d.yaw;cam.updateMatrixWorld(true)
 const at=r=>({key:'smoke',x:d.x+Math.sin(d.yaw)*r,z:d.z-Math.cos(d.yaw)*r,at:d.clock-60,until:d.clock+200})
 const count=n=>{d.areas35=[4,7,10,13].slice(0,n).map(at);loot.draw(d,{t:d.clock/30,moment:d.clock,cam,light,stressed:false,reduced:false,flying:false,cock:null,hand:null,aim:null,shot:null});return scene.children.filter(o=>o.isMesh&&o.renderOrder===4)[0].geometry.drawRange.count/6}
 const one=count(1);assert(one>=18);assert.equal(count(4),one*4)
})
test('35 학교에 전한 구호품은 배급 탁자에 한 묶음으로 쌓이고 도착하기 전에는 그리지 않는다',t=>{
 paint(t)
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=props35.find(q=>q.look==='table'),scene=new T.Scene();scene.fog=new T.FogExp2(0x999999,.01);Object.assign(d,{x:q.x+6,z:q.z,clock:300})
 const loot=loot35(scene),cam=new T.PerspectiveCamera(60,1,.05,500),light=new T.PointLight();cam.position.set(d.x,height35(d.x,d.z)+1.9,d.z);cam.updateMatrixWorld(true)
 const show=()=>{loot.draw(d,{t:d.clock/30,moment:d.clock,cam,light,stressed:false,reduced:false,flying:false,cock:null,hand:null,aim:null,shot:null});return scene.children.filter(o=>o.isGroup&&o.visible&&Math.hypot(o.position.x-q.x,o.position.z-q.z)<.01)}
 d.road33.relief35=60;assert.equal(show().length,0);d.road33.arrived=true
 let last=0;for(const n of steps35){
  d.road33.relief35=n;const list=show();assert.equal(list.length,1);let faces=0,draws=0;list[0].traverse(o=>{if(o.isMesh){draws++;faces+=o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count}})
  assert(faces>last&&draws<=4,n+' '+draws+' '+faces);last=faces;const box=new T.Box3().setFromObject(list[0]);assert(box.max.y-list[0].position.y<1.28,'천막 아래에 들어간다');assert(box.max.x-box.min.x<3.6)
 }
 delete d.road33.relief35;assert.equal(show().length,0)
})
