import test from 'node:test'
import assert from 'node:assert/strict'
import {mouseGesture29,mousePrefs29} from '../src/mouse29.js'
import {cameraDefaults} from '../src/follow25.js'
test('29.0 기존 설정에서도 기본은 좌클릭 드래그, 직접 선택한 이전 방식만 유지',()=>{
 assert.equal(cameraDefaults.mouseLook,false)
 const p=mousePrefs29({mouseLook:true,sens:1.4})
 assert.equal(p.mouseLook,false);assert.equal(p.sens,1.4)
 p.mouseLook=true;assert.equal(mousePrefs29(p).mouseLook,true)
})
test('29.0 짧은 클릭, 6px 경계, 되돌린 드래그, 조준 중 회전, 포인터 취소',()=>{
 const g=mouseGesture29(),at=(x,buttons=1,timeStamp=10)=>({clientX:x,clientY:1,buttons,button:0,timeStamp})
 assert.equal(g.move(at(80,0)),undefined)
 g.start(at(1));assert.equal(g.move(at(6)),undefined)
 assert.ok(g.release(at(6,0,145)));assert.ok(!g.release(at(6,0,146)))
 g.start(at(1));assert.equal(g.move(at(90,2)),undefined)
 assert.equal(g.move(at(7,3)).dx,6);assert.equal(g.move(at(1)).dx,-6)
 assert.ok(!g.release(at(1,0,110)))
 g.start(at(1));g.cancel();assert.ok(!g.release(at(1)))
 g.start(at(1));assert.ok(!g.release(at(1,0,500)))
})

import {jumpCoast29,newCoast,coastTick,prepare25,validCoast,walkable} from '../src/drive23.js'
import {jumpPose29,launch29,height29,advance29} from '../src/leap29.js'
const harbor=()=>prepare25(newCoast())
test('29.1 제자리 도약 20틱, 재도약 방지와 제동',()=>{
 const p={}
 launch29(p);let peak=0,land=0
 for(let i=0;i<27;i++){
  assert.equal(launch29(p),false)
  if(advance29(p))land++
  peak=Math.max(peak,height29(p))
 }
 assert.equal(peak,.94);assert.equal(land,1);assert.equal(p.air29,undefined)
 for(const seat of [0,3]){
  const d=harbor();d.seat=seat;d.cars[seat].v=4
  jumpCoast29(d);coastTick(d,0,0,true,false)
  assert(!d.air29);assert(d.cars[seat].v<4)
 }
})
test('29.1 차량 앞과 적재함, 낮은 구조물에 착지 후 안전하게 하강하고 매 틱 복원',()=>{
 for(let i=0;i<4;i++){
  const d=harbor()
  if(i===3)Object.assign(d,{x:13,z:5.6,yaw:Math.PI})
  else Object.assign(d,{x:d.cars[i].x+(i===2?-1.1:1.27),z:2.68,yaw:0})
  assert(walkable(d,d.x,d.z))
  const {x,z}=d
  for(const down of [false,true]){
   jumpCoast29(d);assert.equal(d.high29?.id,i)
   for(let n=0;n<27;n++){
    coastTick(d,0,0,false,false)
    assert(validCoast(d),i+' '+n)
    const q=prepare25(structuredClone(d));assert(validCoast(q))
   }
   if(!down){assert.equal(height29(d),i===3?.49:1.035);assert(!validCoast({...d,x:0}))}
  }
  assert.equal(d.x,x);assert.equal(d.z,z);assert.equal(height29(d),0)
 }
})
test('29.1 점프 중 닫힌 셔터·상가·난간 통과 금지와 방호벽 넘기 유지',()=>{
 for(const [x,z,yaw] of [[-56,-14,0],[-38,-11,0],[-36,8,Math.PI]]){
  const d=harbor();Object.assign(d,{x,z,yaw,rain26:{closed:true}})
  jumpCoast29(d)
  for(let n=0;n<28;n++){coastTick(d,0,1,false,false);assert(walkable(d,d.x,d.z))}
  assert(Math.abs(z-d.z)<1.1)
 }
 const d=harbor();Object.assign(d,{x:-101,z:4,yaw:0})
 jumpCoast29(d);assert(d.jump25&&!d.air29)
})

test('29.2 화면 주사율에 관계없이 한 번만 상승하고 착지 반동이 없다',()=>{
 for(const hz of [30,60,90,120,144]){
  for(const [ui,max] of [[{},.39],[{steadyView:true},.23],[{reduced:true},.09]]){
   let prev=0,peak=0
   for(let j=0;j<=hz;j++){
    const age=30*j/hz
    const model={air29:{age:Math.ceil(age)}}
    const {cameraRise,rise}=jumpPose29(model,{time:()=>age},ui)
    assert(cameraRise>=0&&cameraRise<=rise)
    if(age<=12)assert(cameraRise>=prev)
    if(age>=12+30/hz)assert(cameraRise<=prev)
    peak=Math.max(peak,cameraRise)
    prev=cameraRise
   }
   assert.equal(prev,0)
   assert(Math.abs(peak-.94*max)<.001)
  }
 }
})
test('29.6 잘못된 저장 좌표와 공중 상태를 거부하고 안전한 지면으로 재개',()=>{
 const d=harbor()
 Object.assign(d,{x:13,z:5.6,yaw:Math.PI})
 jumpCoast29(d)
 for(let n=0;n<13;n++)coastTick(d,0,0,false,false)
 for(const air of [{age:NaN},{age:-1},{age:27},{vx:9},{vz:Infinity},{down:'true'}])
  assert(!validCoast({...d,air29:{...d.air29,...air}}))
 for(const bad of [{x:NaN},{id:4},{h:3},{tz:6}])
  assert(!validCoast({...d,high29:{...d.high29,...bad}}))
 const q=prepare25(structuredClone(d))
 assert.equal(q.z,5.6);assert(!q.air29&&!q.high29&&validCoast(q))
})
