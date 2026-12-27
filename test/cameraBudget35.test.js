import test from 'node:test'
import assert from 'node:assert/strict'
import {cameraBudget35} from '../src/cameraBudget35.js'
import {motionFrames} from '../src/motionFrame.js'
import {newCoast,prepare25,walkable,cameraClear29,lensSpace35} from '../src/drive23.js'
import {startRoad35} from '../src/route35.js'
import {nightShift24} from '../src/handover24.js'
import {blocks35,height35} from '../src/street35.js'

test('벽은 바로 피하고 기둥 사이 틈에서는 멀어졌다 돌아오지 않는다',()=>{
 for(const hz of [24,30,60,90,120]){
  const c=cameraBudget35(),dt=1/hz
  let r=c.follow(null,4,4,dt)
  r=c.follow(r,1.2,4,dt)
  assert.equal(r,1.2)
  for(let i=0;i<Math.floor(hz*.06);i++)assert.equal(c.follow(r,4,4,dt),1.2)
  for(let i=0;i<hz*2;i++){
   const old=r;r=c.follow(r,4,4,dt);assert(r>=old&&r-old<=5.6*dt+.0001)
  }
  assert(Math.abs(r-4)<.001)
  assert.equal(c.follow(r,.3,4,dt),.3)
 }
})
test('렌즈 검사는 같은 자리에서만 재사용하고 차량·기어오르기·차단기·줌·시선 변화를 반영한다',()=>{
 const c=cameraBudget35(),d=newCoast();d.road33={jam35:0}
 let n=0,yaw=0,dist=4,stop=2
 const clear=k=>{n++;return k<stop}
 const cast=(hill=true)=>c.trace(d,hill,0,0,yaw,dist,clear)
 assert(cast()<stop)
 n=0;cast();assert.equal(n,0)
 for(const run of [()=>d.cars[1].x++,()=>d.cars[0].yaw+=.01,()=>d.road33.jam35++,()=>d.high29={id:1,tx:0,tz:0},()=>yaw+=.001,()=>dist+=.01,()=>c.reset()]){
  run();n=0;cast();assert(n>0)
 }
 stop=1;assert(cast(false)<1)
 stop=3;assert(cast(false)>2)
})
test('학교의 말뚝을 넘겨 보되 발·낮은 시점·자동차·키 큰 장애물은 그대로 막는다',()=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)),0,62623)
 const poles=blocks35.filter(q=>q.look==='bollard')
 assert(poles.length>=2)
 for(const {x,z,height} of poles){
  const floor=height35(x,z)
  assert(!walkable(d,x,z));assert(!cameraClear29(d,x,z))
  assert(!lensSpace35(d,x,z,floor+height-.01))
  assert(lensSpace35(d,x,z,floor+height+.14))
 }
 const {x,z}=poles[0]
 Object.assign(d.cars[0],{x,z})
 assert(!lensSpace35(d,x,z,height35(x,z)+2))
 for(const q of blocks35.filter(q=>q.height>1.05))assert(!lensSpace35(d,q.x,q.z,height35(q.x,q.z)+3))
})
test('달리면서 승합차·방벽·버스 옆을 스칠 때 시점만 갑자기 당겨지지 않는다',()=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)),0,62623)
 // 주행 시험에서 실제로 시점 거리가 2m 이상 줄었던 다섯 곳이다.
 const shots=[[-977.325,-1418.113,-1.55],[-410.984,-1118.913,.038],[-1782.128,-1623.14,-1.232],[-519.506,-1371.499,-1.139],[-1910.887,-1682.83,-1.025]]
 for(const [x,z,yaw] of shots){
  const beam=height35(x,z)+.975
  const aim=(a,narrow)=>cameraBudget35().trace(d,true,x,z,a,3.85,k=>{
   const px=x-Math.sin(a)*k,pz=z+Math.cos(a)*k
   return cameraClear29(d,px,pz)||narrow&&lensSpace35(d,px,pz,beam)
  },beam)
  assert(aim(yaw,false)<2.1)
  assert.equal(aim(yaw,true),3.85)
  if(x===shots[0][0]){
   const van=blocks35.find(q=>q.kind==='van'&&Math.hypot(x-q.x,z-q.z)<4)
   assert(aim(Math.atan2(x-van.x,van.z-z),true)<1.5)
  }
 }
})
test('방향 전환과 옆걸음은 벽에 닿기 전에 거리를 줄이고 단단한 벽은 넘지 않는다',()=>{
 for(const hz of [30,60,90,120,144]){
  const dt=1/hz,c=cameraBudget35()
  for(const side of [-1,1]){
   for(const rotate of [true,false]){
    let probes=0
    const clear=(x,z)=>{probes++;return x*side<.18||z<1.22}
    c.reset()
    assert.equal(c.anticipate(0,0,0,3,3,dt,clear),3)
    assert.equal(c.anticipate(0,-3*dt,0,3,3,dt,clear),3)
    assert.equal(probes,0)
    const x=rotate?0:side*dt*3,yaw=rotate?-side*dt*3:0
    const near=c.anticipate(x,-3*dt,yaw,3,3,dt,clear)
    assert(near<3&&near>=3-13*dt)
    assert(c.anticipate(x*2,-3*dt,yaw*2,near,.45,dt,clear)<=.45)
    assert.equal(c.anticipate(x*2,-3*dt,yaw*2,near,3,0,clear),3)
   }
  }
 }
})
test('시점 높이가 달라지면 정지한 상태에서도 장애물 높이를 다시 검사한다',()=>{
 const d=newCoast(),c=cameraBudget35()
 d.road33={}
 const cast=y=>c.trace(d,true,0,0,0,3,k=>k<1||y>1,y)
 assert.equal(cast(1.5),3);assert(cast(.7)<1);assert.equal(cast(1.5),3)
})
test('작은 단차는 부드럽게, 불러오기와 큰 이동은 즉시 반영한다',()=>{
 const c=cameraBudget35()
 assert.equal(c.height(2,false,.016,false),2)
 const next=c.height(2.08,false,.016,false)
 assert(next>=2.02&&next<2.08)
 assert.equal(c.height(5,false,.016,true),5)
 assert(c.height(5,true,.016,true)>4.64)
 c.reset();assert.equal(c.height(7,false,.016,false),7)
})
test('차량과 보행자 모두 ±π 경계에서 짧은 쪽으로 이어진다',()=>{
 const m=motionFrames(),d=newCoast(),s={harbor23:d,pitch:0}
 d.seat=0;d.yaw=d.cars[0].yaw=Math.PI-.05
 m.capture(s,2);d.yaw=d.cars[0].yaw=-Math.PI+.05;m.finish(s);m.begin(s,.5)
 assert(Math.abs(m.yaw(d.yaw)+Math.PI)<.00001)
 assert(Math.abs(m.pose(d.cars[0]).yaw+Math.PI)<.00001)
})
