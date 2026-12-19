import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,docks,walkable,coastTick,wave23,use23,board23,leave23,drive23,supplies24,validCoast,clear23,action23} from '../src/drive23.js'
import {begin26} from '../src/rain26.js'
import {nightShift24} from '../src/handover24.js'
import {ready24,reload24} from '../src/arsenal24.js'
import {curve24,position24} from '../src/shore24.js'
import {trim24,trail24} from '../src/swell24.js'
import {gait24,takeHold} from '../src/life24.js'
import {Group,Vector3} from 'three'
import {readArchive,makeStore} from '../src/storage20.js'

const night=()=>nightShift24(newCoast())
function wait(d,n){
 for(let k=0;k<n;k++)coastTick(d,0,0,true,d.weather==='rain')
}
function restore(d){
 const key=d.rain26?'rain26':'handover24',data={[key]:d}
 return readArchive(JSON.stringify({format:'ys2050-1',data}))[key]
}
test('24.0 실제 이동량에 따른 보행, 벽에 멈춘 발과 순간 이동',()=>{
 const p={},v={x:0,z:0,yaw:0}
 gait24(p,v,.03)
 v.z=-.15;gait24(p,v,.03)
 const phase=p.stride
 assert(phase>0);gait24(p,v,.03);assert.equal(p.stride,phase)
 v.z=50;gait24(p,v,.03);assert.equal(p.stride,0)
})
test('24.0 팔의 길이를 유지하며 손잡이에 도달한다',()=>{
 for(const d of [-1,1]){
  const root=new Group(),arm=new Group(),elbow=new Group(),wrist=new Group()
  root.add(arm);arm.add(elbow);elbow.add(wrist)
  elbow.position.y=-.302;wrist.position.y=-.262
  const goal=new Vector3(d*.14,-.21,-.32)
  takeHold({arm,elbow,wrist,d},goal,1)
  assert(wrist.getWorldPosition(new Vector3()).distanceTo(goal)<.03)
 }
})
test('24.1 감염자 도보 인지와 하차 직후 수색 및 부상 상태 보전 20회',()=>{
 for(let k=0;k<20;k++){
  const d=night(),e=d.foes[3]
  Object.assign(d,{x:-106,z:1});Object.assign(e,{x:-103,z:1,arm:true})
  wait(d,24);assert(e.x< -103)
  Object.assign(d,{x:-131,z:3})
  Object.assign(e,{x:-128,z:3});board23(d,0)
  wait(d,4);leave23(d);assert(e.target&&e.arm)
  assert.deepEqual(restore(d).foes,d.foes)
 }
})
test('24.2 부두 투영의 연속성, 시장 내부와 좌우 벽',()=>{
 const d=night()
 assert(walkable(d,-56,-24));assert(!walkable(d,-59,-24));assert(!walkable(d,-56,-27))
 assert(new Set(docks.map(x=>curve24(x,16))).size===5)
 for(let x=-151;x<210;x+=30)assert(Math.abs(curve24(x-.0001)-curve24(x+.0001))<.001)
 assert.equal(position24({x:105,z:78,yaw:0}).z,78)
})
test('24.3 엄폐물, 즉시 재입력, 장전 중 교체와 탄약 보존 100회',()=>{
 for(let i=0;i<100;i++){
  const d=night()
  Object.assign(d,{x:-105,z:2,yaw:Math.PI*.5})
  const e=d.foes[0];Object.assign(e,{x:-97,z:2})
  wave23(d);wave23(d);assert(!e.down&&!e.hit)
  assert.equal(d.kit.clip[2],8)
  reload24(d);wait(d,8);ready24(d,3);wait(d,45)
  assert.equal(d.kit.clip[2],8)
  ready24(d,2);reload24(d);wait(d,36)
  assert.equal(d.kit.clip[2],9);assert.equal(d.kit.reserve[2],17)
 }
})
test('24.3 공격 위치에 따른 부상과 처치, 탄약 소진 후 근접무기 전환',()=>{
 for(const [pitch,zone] of [[-.22,'leg'],[.15,'head'],[0,'chest']]){
  const d=night(),e=d.foes[0]
  Object.assign(d,{x:-90,z:0,yaw:Math.PI/2});Object.assign(e,{x:-87,z:0})
  wave23(d,pitch);assert.equal(e.zone,zone)
  if(zone==='head')assert(e.down)
  else{d.kit.clip[2]=0;d.kit.reserve[2]=0;wait(d,11);assert.match(wave23(d),/없음/)
   ready24(d,4);e.x=-88.6;wave23(d);assert(e.down)}
 }
})
test('24.4 자동차 3종의 날씨와 적재량별 제동 12조건',()=>{
 const fuel=[]
 for(let i=0;i<3;i++){
  const stop=(rain,cargo)=>{
   const d=newCoast();d.seat=i
   const v=d.cars[i]
   Object.assign(v,{x:-85,z:0,v:10,cargo})
   for(let k=0;k<80;k++)drive23(d,0,0,true,rain)
   assert.equal(v.v,0);assert(validCoast(d))
   if(!cargo&&!rain)fuel.push((100-v.fuel)/(v.x+85))
   return v.x
  }
  const dry=stop(false,0),wet=stop(true,0)
  assert(wet>dry);assert(stop(false,2)>dry);assert(stop(true,2)>wet)
 }
 assert(fuel[0]<fuel[1]&&fuel[1]<fuel[2])
})
test('24.5 선박 3종 × 부두 5개 × 주야 30조건 정박·승선·저장',()=>{
 for(let i=3;i<6;i++)for(const x of docks)for(const nightTime of [true,false]){
  const d=night();d.night=nightTime
  const v=d.cars[i];Object.assign(v,{x:x-4.1,z:16})
  assert(clear23(d,i,v.x,v.z,v.yaw))
  d.seat=i
  assert.match(leave23(d),/내렸/);assert.equal(d.seat,-1)
  d.x=x-1.2;assert(board23(d,i));assert.equal(d.seat,i)
  assert.deepEqual(restore(d),d)
  assert(Object.values(trim24(v,33,true,2)).every(Number.isFinite))
 }
 const wake=[]
 for(let i=0;i<100;i++)trail24(wake,{x:i,z:12,yaw:0},i*.07)
 assert.equal(wake.length,36);trail24(wake,{x:0,z:5,yaw:0},10);assert.equal(wake.length,1)
})
test('24.5 조명탄 없이 90틱간 조사, 속도 초과 시 중단',()=>{
 const d=night();d.seat=3;d.items.flare=0
 Object.assign(d.cars[3],{x:98,z:89})
 use23(d);use23(d);wait(d,89);assert.equal(d.done.length,0)
 d.cars[3].v=5;wait(d,1);assert(!d.hoist24)
 d.cars[3].v=0;use23(d);wait(d,90)
 assert.deepEqual(d.done,['폐선'])
})
test('24.6 장비 회수 → 차량 → 종포 → 구조정 → 인양 → 인계, 중복 입력 및 복원 50회',()=>{
 for(let trial=0;trial<50;trial++){
  let d=night()
  d.x=-56;d.z=-23;assert.equal(action23(d)[0],'winch');use23(d);use23(d)
  assert.equal(d.run24.winch,-1)
  d.x=-56;d.z=3;use23(d);assert.equal(d.run24.winch,1)
  d=restore(d)
  Object.assign(d.cars[1],{x:24,z:1});use23(d)
  assert.equal(d.run24.winch,-1)
  d.x=32;d.z=6;supplies24(d,'radio');assert(d.run24.sent)
  d.x=31;d.z=16;use23(d);assert.equal(d.run24.winch,5)
  Object.assign(d.cars[5],{x:-112,z:49})
  use23(d);use23(d);wait(d,11);d=restore(d);wait(d,27)
  assert.equal(d.passengers24,2);supplies24(d,'med')
  Object.assign(d.cars[5],{x:19,z:111});use23(d)
  const fuel=d.items.fuel
  Object.assign(d.cars[5],{x:98,z:89});use23(d);use23(d)
  Object.assign(d.cars[5],{x:186,z:16});use23(d)
  assert.equal(d.finish,true);assert.equal(d.run24.reward,225)
  use23(d);use23(d);assert.equal(d.run24.reward,225)
  assert.equal(d.items.fuel,fuel);assert.deepEqual(restore(d),d)
 }
})
test('24.6 서로 독립적인 구버전과 새 임무 저장 및 악성 상태 거부',()=>{
 const db=new Map(),store=makeStore(()=>({getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)}))
 const old=newCoast(),d=night()
 store.write('harbor23',old);store.write('handover24',d)
 const data=readArchive(store.exportFile())
 assert.deepEqual(data.harbor23,old);assert.deepEqual(data.handover24,d)
 d.kit.slot=22;assert.throws(()=>restore(d))
 assert(!store.replace({handover24:d}));assert.deepEqual(store.get('harbor23'),old)
})

function travel24(d,prepared){
 // Use only ordinary controls. Coordinates below are steering waypoints, not warps.
 const tick=(steer,throttle,brake=false)=>coastTick(d,steer,throttle,brake,true)
 function walk(x,z){
  assert.equal(d.seat,-1)
  for(let n=0;n<900;n++){
   if(Math.hypot(d.x-x,d.z-z)<.17)return
   const close=d.foes.find(e=>!e.down&&Math.hypot(e.x-d.x,e.z-d.z)<3.5)
   if(close){
    d.yaw=Math.atan2(close.x-d.x,d.z-close.z)
    wave23(d)
   }
   d.yaw=Math.atan2(x-d.x,d.z-z)
   tick(0,1)
  }
  throw Error('보행 실패 '+[x,z,d.x,d.z])
 }
 function sail(x,z,stop=true,r=3){
  const v=d.cars[d.seat]
  for(let k=0;k<1400;k++){
   const diff=Math.atan2(x-v.x,v.z-z)-v.yaw
   const turn=Math.atan2(Math.sin(diff),Math.cos(diff))
   const dist=Math.hypot(x-v.x,v.z-z)
   if(dist<r&&(!stop||v.v<.24))return
   const slow=stop&&dist<r*.59+v.v*v.v/(prepared?9.5:11.2)
   tick(Math.min(1,Math.max(-1,turn*2.72)),slow?0:1,slow)
  }
  throw Error('항해 실패 '+[x,z,v.x,v.z,v.yaw,v.v,v.hp,v.fuel])
 }
 if(prepared){
  ready24(d,0)
  walk(-133,5.6);walk(-51.35,5.6);walk(-51.35,-9);walk(-56,-9);walk(-56,-23)
  use23(d);assert.equal(d.run24.winch,-1)
  walk(-56,-2);use23(d);assert.equal(d.seat,1)
  for(let n=0;n<470;n++){
   const v=d.cars[1],slow=24-v.x<v.v*v.v/13.44+.37
   tick(0,slow?0:1,slow)
   if(v.x>23&&v.v<.24)break
  }
  use23(d);assert.equal(d.seat,-1)
  walk(25,6.7);walk(32,6.7);supplies24(d,'radio')
  walk(32,15);walk(31,16);use23(d);assert.equal(d.seat,5)
  sail(16,33,false,5);sail(-38,35,false,6)
 }else{
  walk(-132,7);walk(-132,16);use23(d);assert.equal(d.seat,3)
 }
 sail(-112,53,true,4.5);use23(d);wait(d,126)
 assert.equal(d.passengers24,prepared?2:1)
 sail(-111,92,false,7);sail(19,111,true,4.6);use23(d)
 sail(103,98,true,3);use23(d);use23(d)
 sail(131,85,false,6);sail(179,62,false,7);sail(186,16,true,1.05);use23(d)
 assert(d.finish);assert.equal(d.run24.reward,prepared?200:100)
 assert.deepEqual(restore(d),d)
}
for(const equipped of [false,true])test('24.6 출발부터 인계까지 실제 보행과 조향으로 완주 · '+(equipped?'시장·SUV·구조정':'기본 어선'),()=>travel24(night(),equipped))

import {prepare25} from '../src/drive23.js'
for(const equipped of [false,true])test('25.6 새 이동·감염자 동작으로 실제 경로 완주 · '+(equipped?'시장과 구조정':'광장과 어선'),()=>travel24(prepare25(night()),equipped))

for(const equipped of [false,true])test('26.6 비가 그치기 전에 · 실조작 완주 · '+(equipped?'시장과 구조정':'직행과 어선'),()=>travel24(begin26(prepare25(night())),equipped))
